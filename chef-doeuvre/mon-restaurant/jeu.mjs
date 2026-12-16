// jeu.mjs — « Mon restaurant », jeu de construction du chef-d'œuvre CAP PSR (11/12/2026).
// Boucle : je fais des exercices → je gagne des étoiles (jamais dépensées) → elles débloquent le matériel des magasins → je construis → contrôle du restaurant.
import { MODELE_EN_PANNE } from './pannes.mjs';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { CATALOGUE, BY_ID } from './bibliotheque-3d/catalogue.mjs';
import { makeEquipment } from './bibliotheque-3d/models.mjs';
import * as H from './bibliotheque-3d/helpers.mjs';
import * as E from './economie.mjs';
import * as S from './sauvegarde.mjs?v=20261216o'; // version : clé du professeur à jour (relecture Codex)
import { creerVie } from './vie.mjs';
import { creerMissions } from './missions.mjs';
import { RECETTES } from './recettes.mjs';
import { creerEcole } from './ecole.mjs';
import { FICHES, APPORTS } from './fiches-produits.mjs';
import { FICHES_50 } from './bibliotheque-3d/restaurant50/fiches-produits.mjs';
import * as O from './ouverture.mjs';
import * as LP from './liste-pieces.mjs?v=20261216o';
import { QUESTIONS_M1, noteMission1 } from './questions-m1.mjs';
import { creerCiel } from './bibliotheque-3d/restaurant14/ciel.mjs';
import { creerBatimentModele, libererObjet, vignetteSol, creerMarquePose, creerCadreSelection } from './batiment/index.mjs';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(n).toLocaleString('fr-FR');
const aujourdhui = () => new Date().toISOString().slice(0, 10);
const HELP = { box: H.box, rod: H.rod, tube: H.tube, materials: H.materials, labelTexture: H.labelTexture, fridgeModel: H.fridgeModel, tableModel: H.tableModel, chairModel: H.chairModel };
if (BY_ID['sec-couverture']) BY_ID['sec-couverture'].name = 'Couverture anti-feu (boîtier mural)'; // nom affiché au magasin (16/12/2026)
// Lot 50 de Codex (16/12/2026) : noms simples ; une seule carte par modèle au magasin, la couleur se choisit dans la fiche.
for (const [id, f] of Object.entries(FICHES_50)) if (!FICHES[id]) FICHES[id] = f;
const K50 = { 'table-2': 'table deux places', 'table-4': 'table quatre places', 'table-ronde': 'table ronde', 'table-6': 'table six places', chaise: 'chaise', banquette: 'banquette', tabouret: 'tabouret haut' };
const C50 = { 'bois-clair': 'bois clair', 'bois-fonce': 'bois foncé' };
const VARIANTES = new Map();   // modèle → ids de ses couleurs
for (const it of CATALOGUE) if (/^resto50-/.test(it.id) && K50[it.kind]) {
  const style = it.name.split(' · ')[0], coul = it.colorName && it.colorName !== 'origine' ? it.colorName : '';
  it.style50 = style; it.name = style + ' · ' + K50[it.kind] + (coul ? ' · ' + (C50[coul] || coul) : '');
  if (coul) { const k = it.id.slice(0, -coul.length - 1); it.modele50 = k; it.couleur50 = C50[coul] || coul; if (!VARIANTES.has(k)) VARIANTES.set(k, []); VARIANTES.get(k).push(it.id); }
}
for (const it of CATALOGUE) if (/^resto50-deco-plante-/.test(it.id) && it.placement === 'table' && it.size[1] > .7) it.placement = 'sol'; // plantes de 80 cm : au sol
const EN_VENTE = []; { const vus = new Set(), vusM = new Set(); for (const it of CATALOGUE) if (E.enVente(it) && !vus.has(it.name)) { if (it.modele50) { if (vusM.has(it.modele50)) continue; vusM.add(it.modele50); } vus.add(it.name); EN_VENTE.push(it); } }

// Mode « regarder » (vue professeur, 16/12/2026) : index.html?voir=CODE, ouvert dans la page du professeur.
// Le restaurant de l'élève est LU en ligne et affiché ; rien n'est jamais enregistré, ni sur l'appareil ni en ligne.
const REGARD = (() => { const c = new URLSearchParams(location.search).get('voir'); return c && /^[A-Z0-9]{3,10}$/i.test(c) ? c.toUpperCase() : null; })();
if (REGARD) document.body.classList.add('mr-regard');
let code = null, etat = null, animations = !(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

// ───────────────────────── Voix ─────────────────────────
// La lecture automatique est une OPTION (bouton 🔇/🔊 en haut), coupée par défaut.
// Les boutons 🔊 « Écouter » lisent toujours quand on les touche.
let voixAuto = false;
try { voixAuto = localStorage.getItem('cdo-psr-2026-voix-auto') === 'oui'; } catch (e) {}
function lireVoix(t) {
  if (!t) return;
  try { if (window.CDO_AUDIO?.lire) { window.CDO_AUDIO.lire(t); return; } } catch (e) {}
  try { const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}
function dire(t) { if (voixAuto) lireVoix(t); }
const son = t => `<button class="mr-son" data-dire="${esc(t)}" title="Écouter" aria-label="Écouter">🔊</button>`;
document.addEventListener('click', ev => { const b = ev.target.closest('.mr-son'); if (b) { ev.stopPropagation(); lireVoix(b.dataset.dire); } });

// ───────────────────────── Récompenses et messages ─────────────────────────
function toast(html, gain) {
  const t = document.createElement('div'); t.className = 'mr-toast' + (gain ? ' gain' : ''); t.innerHTML = html;
  $('#mr-toasts').append(t); setTimeout(() => t.remove(), 3800);
}
function pluie(n) {
  if (!animations) return;
  const cible = $('.mr-bourse').getBoundingClientRect();
  for (let i = 0; i < Math.min(14, 3 + n / 10); i++) {
    const p = document.createElement('span'); p.className = 'mr-pluie'; p.textContent = '⭐';
    const x = innerWidth / 2 + (Math.random() - .5) * 300, y = innerHeight / 2 + (Math.random() - .5) * 200;
    p.style.left = x + 'px'; p.style.top = y + 'px';
    p.style.setProperty('--dx', (cible.left + 20 - x) + 'px'); p.style.setProperty('--dy', (cible.top + 10 - y) + 'px');
    p.style.animationDelay = (i * 45) + 'ms'; document.body.append(p); setTimeout(() => p.remove(), 1400 + i * 45);
  }
}
// Les étoiles gagnées (jamais dépensées). Les codes d'essai voient tout le magasin.
const mesEtoiles = () => E.etoilesGagnees(etat);
const debloque = it => S.CODES_ESSAI.includes(code) || mesEtoiles() >= E.seuil(it);
function gagner(n, pourquoi, cle) {
  if (!n) return;
  etat.pieces += n; etat.gagne += n; S.noterGain(etat, n, cle); majBourse(true); pluie(n);
  toast(`+${E.enEtoiles(n)} ⭐ <small style="display:block;font-weight:400">${esc(pourquoi)}</small>`, true);
  enregistrer(); verifierObjectifs();
}
function majBourse(saute) {
  $('#mr-pieces').textContent = fmt(mesEtoiles());
  if (saute) { const b = $('.mr-bourse'); b.classList.remove('saute'); void b.offsetWidth; b.classList.add('saute'); }
}
function message(html) { $('#mr-message-contenu').innerHTML = html; const d = $('#mr-message'); if (!d.open) d.showModal(); }
$('#mr-message').addEventListener('click', e => { if (e.target.closest('[data-fermer]') || e.target.id === 'mr-message') $('#mr-message').close(); });

// ───────────────────────── Enregistrement ─────────────────────────
let minuterie = null;
// Relecture R1 (B5) : on dit la vérité sur l'enregistrement, et un envoi raté est retenté tout seul.
let essaisEnvoi = 0;
const occupe = () => vie?.enService?.() || missions?.enMission?.();
function enregistrer() {
  if (REGARD) return; // mode regarder : jamais d'écriture
  etat.maj = new Date().toISOString();
  missions?.majNiveau();
  const r = S.ecrireLocal(code, etat);
  if (r.fusionne) appliquerEtat(r.s, '🔄 Ton restaurant a été réuni avec ce que tu as fait dans un autre onglet.');
  clearTimeout(minuterie);
  if (!S.enLigne(code)) { statut(r.ok ? 'Code d’essai : enregistré sur cet ordinateur seulement.' : '⚠️ Impossible d’enregistrer sur cet ordinateur (mémoire pleine ou navigation privée).', !r.ok); return; }
  statut('Enregistrement…');
  minuterie = setTimeout(envoyer, 1500);
}
// Audit Codex lot 32 (B3, I2) : l'envoi passe par une transaction ; si un autre ordinateur a écrit
// entre-temps, les deux versions sont réunies (achats, gains, objets) au lieu que la plus récente écrase l'autre.
let envoiEnCours = false;
async function envoyer(depart = false) {
  clearTimeout(minuterie);
  if (REGARD) return;
  if (!S.enLigne(code) || !etat) return;
  if (envoiEnCours || (!depart && occupe())) { minuterie = setTimeout(envoyer, 5000); return; }
  envoiEnCours = true;
  const r = await S.synchroniser(code, etat);
  envoiEnCours = false;
  if (r.ok) {
    essaisEnvoi = 0;
    if (r.fusionne) {
      // Ce qui a été fait ici pendant l'envoi est gardé aussi.
      const nouveau = S.egalSansMaj(etat, r.envoye) ? r.s : (S.reunir(r.envoye, etat, r.s) || r.s);
      appliquerEtat(nouveau, '🔄 Ton restaurant a été mis à jour avec ce que tu as fait sur un autre ordinateur.');
    }
    const w = S.ecrireLocal(code, etat); if (w.fusionne) appliquerEtat(w.s);
    if (!S.egalSansMaj(etat, r.s)) { statut('Enregistrement…'); minuterie = setTimeout(envoyer, 1500); return; }
    statut(depart ? '☁️ Ton restaurant est à jour.' : '☁️ Enregistré en ligne.');
    return;
  }
  essaisEnvoi++;
  statut(depart ? '⚠️ Pas de réseau : ton restaurant est sur cet ordinateur, il sera envoyé dès que possible.' : '⚠️ Pas encore envoyé : gardé sur cet ordinateur, nouvel essai bientôt.', true);
  minuterie = setTimeout(envoyer, Math.min(60000, 5000 * essaisEnvoi));
}
addEventListener('online', () => { if (code && S.enLigne(code)) envoyer(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && minuterie && code && S.enLigne(code) && !occupe()) envoyer(); });
// Un autre onglet a enregistré ce même restaurant : on reprend son travail ici.
addEventListener('storage', ev => {
  if (REGARD || !code || !etat || !ev.key || !ev.key.endsWith('-jeton:' + code) || occupe()) return;
  const r = S.suivreAutreOnglet(code, etat);
  if (r?.change) appliquerEtat(r.s, '🔄 Ton restaurant a été mis à jour depuis un autre onglet.');
});
function appliquerEtat(s, msg) {
  etat = s; E.appliquerModele(etat.modele);
  construireBatiment(); toutAfficher(); vie.majEquipe(); majAller(); majBourse(); majEtoiles(); majStock(); majGuide();
  if (panneau) dessinerPanneau();
  if (msg) toast(msg);
}
const statut = (t, alerte = false) => { const e = $('#mr-statut'); e.textContent = t; e.classList.toggle('alerte', alerte); };

// ───────────────────────── Scène 3D ─────────────────────────
const canvas = $('#mr-scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#cfe3e8');
const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55;
scene.add(new THREE.HemisphereLight('#fff6e6', '#a59c86', .95));
const soleil = new THREE.DirectionalLight('#fff3dc', 2.1); soleil.position.set(-8, 16, 10); soleil.castShadow = true;
Object.assign(soleil.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, far: 50 }); soleil.shadow.mapSize.set(2048, 2048); soleil.shadow.bias = -.0005;
scene.add(soleil);
// Ciel du lot 14 (Codex) : l'heure de l'appareil et une météo du jour, douce (beau le plus souvent, neige seulement l'hiver).
// Les lumières du restaurant restent allumées : de nuit, on voit l'intérieur éclairé sous les étoiles.
const hemiResto = scene.children.find(o => o.isHemisphereLight);
let ciel = null;
function meteoDuJour(d = new Date()) {
  const j = Math.floor(d.getTime() / 864e5), r = Math.abs(Math.sin(j * 12.9898) * 43758.5453) % 1, mois = d.getMonth();
  if (r < .55) return 'beau';
  if (r < .78) return 'nuageux';
  if (r < .9) return (mois === 11 || mois <= 1) ? 'neige-legere' : 'pluie-fine';
  return 'pluie-fine';
}
function reglerCiel(heure = new Date().getHours() + new Date().getMinutes() / 60, meteo = meteoDuJour()) {
  if (!ciel) return;
  try { ciel.regler(heure, meteo); } catch (e) { console.warn('Ciel', e); return; }
  const jour = Math.max(0, Math.min(1, ciel.etat().soleil / 2.5));
  soleil.intensity = .2 + .8 * jour; if (hemiResto) { hemiResto.intensity = .42 + .13 * jour; hemiResto.color.set(jour > .3 ? '#fff6e6' : '#ffe2b8'); }
  renderer.toneMappingExposure = .82; scene.environmentIntensity = .22 + .33 * jour;
}
try { ciel = creerCiel(scene, { ombres: false, animations: animations }); reglerCiel(); setInterval(() => reglerCiel(), 5 * 60 * 1000); } catch (e) { console.warn('Ciel indisponible', e); }
const camera = new THREE.PerspectiveCamera(38, 1, .1, 200); camera.position.set(9, 15, 17);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 0, 1); controls.enableDamping = true; controls.maxPolarAngle = 1.32; controls.minDistance = 4; controls.maxDistance = 42;
controls.screenSpacePanning = false;

function redimensionner() { const r = canvas.parentElement.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix(); }
new ResizeObserver(redimensionner).observe(canvas.parentElement);

// ───────────────────────── Bâtiment (lot 6 de Codex) ─────────────────────────
// Sols, murs, portes, rue, terrasse et enseigne viennent de batiment/ ; le jeu décide seulement du plan, des couleurs et de la coupe.
// Au milieu, le personnel passe de la cuisine à la salle : porte battante à hublot (et non un guichet).
// Portes pleines pour le personnel, les vestiaires, le sas, les locaux et les toilettes (plans du 16/12/2026).
const typePorte = nom => /personnel|vestiaire|sas|entretien|toilettes|épluchures|poubelles|déchets/i.test(nom) ? 'reserve' : /cuisine/i.test(nom) ? 'va-et-vient' : /livraison/i.test(nom) ? 'livraison' : /entrée/i.test(nom) ? 'entree' : /retour/i.test(nom) ? 'retour-vaisselle' : /réserve|légumerie/i.test(nom) ? 'reserve' : 'plonge';
let matDehors = null, batiment = null, mursBas = true, terrasseFermee = null;
const couleurMurs = () => (E.PEINTURES.find(p => p.id === etat.mur) || E.PEINTURES[0]).c;
function construireBatiment() {
  if (batiment) { scene.remove(batiment); libererObjet(batiment); }
  if (terrasseFermee) { scene.remove(terrasseFermee); terrasseFermee.geometry.dispose(); terrasseFermee.material.dispose(); terrasseFermee = null; }
  const ouverte = etat.agrandi.includes('terrasse');
  batiment = creerBatimentModele({ id: etat.modele, pieces: E.PIECES, murs: E.MURS }, { rue: !ville, nom: etat.nom || 'Mon restaurant', couleur: couleurMurs(), sols: etat.sols, terrasse: ouverte, deciderPorte: typePorte });
  scene.add(batiment);
  // Autour du restaurant : teinte pierre plus soutenue, pour que les murs clairs se détachent (matériau propre au jeu, pas partagé).
  batiment.traverse(o => { if (!o.isMesh) return; o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; if (b.max.x - b.min.x > 70) { matDehors ||= o.material.clone(); matDehors.color.set('#a3ab8d'); o.material = matDehors; } });
  const p = E.PIECES.find(x => x.id === 'terrasse');
  if (!ouverte && p) {   // emplacement de la future terrasse
    terrasseFermee = new THREE.Mesh(new THREE.PlaneGeometry(p.x1 - p.x0, p.z1 - p.z0), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .35, roughness: 1, depthWrite: false }));
    terrasseFermee.rotation.x = -Math.PI / 2; terrasseFermee.position.set((p.x0 + p.x1) / 2, .015, (p.z0 + p.z1) / 2); scene.add(terrasseFermee);
  }
  nommer(); construireQuartier();
  majNomsPieces();
}
// La ville autour du restaurant (lot 29 de Codex) : rue à double sens, passage piéton, boutiques, école, ruelle de livraison,
// voitures et passants (adultes en vêtements de ville, aucun signe religieux : règle de laïcité de Brahim).
// Chargée après le restaurant (fichiers lourds). Version complète partout : élèves sur les ordinateurs du lycée,
// Brahim sur iPad mini 2026 (puce A20 Pro) ; décision du 12/12/2026.
// Les passants vont à la boulangerie, à l'école, au supermarché, à la pharmacie, au bistrot voisin. Le jeu garde ses propres clients :
// les passants de la ville n'entrent jamais (restaurantOuvert: false), pour ne pas compter deux fois un client.
// Si la ville ne se charge pas, on garde l'ancienne rue et les boutiques du lot 7.
let quartier = null, ville = null, villeMod = null, villeEssai = false;
function construireQuartier() {
  if (quartier) { scene.remove(quartier); libererObjet(quartier); quartier = null; }
  if (ville) return;
  if (!villeEssai) { villeEssai = true; chargerVille(); }
  const ids = ['resto7-boutique-boulangerie', 'resto7-boutique-primeur', 'resto7-boutique-epicerie', 'resto7-boutique-poissonnerie'].filter(id => BY_ID[id]);
  if (ids.length < 4) return;
  const x0 = Math.min(...E.PIECES.filter(p => !p.achat).map(p => p.x0)), x1 = Math.max(...E.PIECES.filter(p => !p.achat).map(p => p.x1)), facade = 5;
  quartier = new THREE.Group(); quartier.name = 'Quartier';
  [[ids[0], x0 - .7 - 2.05 - 4.25], [ids[1], x0 - .7 - 2.05], [ids[2], x1 + .7 + 2.05], [ids[3], x1 + .7 + 2.05 + 4.25]].forEach(([id, x]) => {
    const g = fabriquer(id); g.position.set(x, 0, facade - BY_ID[id].size[2] / 2); quartier.add(g);
  });
  quartier.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
  scene.add(quartier);
}
async function chargerVille() {
  try {
    villeMod = await import('./bibliotheque-3d/quartier29/index.mjs');
    const v = villeMod.creerQuartier({ simple: false, porteRestaurant: [0, 5] });
    v.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
    ville = v; scene.add(ville); construireBatiment();
  } catch (e) { console.warn('Ville non chargée, ancienne rue gardée', e); }
}
// Ordinateurs du lycée (Windows 10, souvent sans carte graphique) : le jeu mesure sa propre fluidité pendant 5 s
// après l'arrivée de la ville. Sous 28 images par seconde, il passe à la ville allégée (moins d'arbres, 4 passants,
// 4 véhicules) et à une image un peu moins fine. Rien n'est demandé à l'élève.
let villeSimple = false; const fluidite = { t: 0, n: 0, fait: false };
function mesurerFluidite(dt) {
  if (!ville || fluidite.fait) return;
  if (document.visibilityState !== 'visible' || dt > .5) { fluidite.t = 0; fluidite.n = 0; return; }
  fluidite.t += dt; fluidite.n++;
  if (fluidite.t < 5) return;
  fluidite.fait = true; const ips = fluidite.n / fluidite.t;
  if ((ips >= 28 && !/[?&]leger\b/.test(location.search)) || villeSimple) return;   // ?leger : forcer la ville allégée (essai)
  try {
    const v = villeMod.creerQuartier({ simple: true, porteRestaurant: [0, 5] });
    v.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
    scene.remove(ville); villeMod.detruireQuartier(ville); ville = v; villeSimple = true; scene.add(ville);
    renderer.setPixelRatio(1); redimensionner();
    console.log(`Ville allégée : ${Math.round(ips)} images par seconde mesurées.`);
  } catch (e) { console.warn('Ville allégée impossible', e); }
}
function animerVille(dt) { mesurerFluidite(dt); if (ville && villeMod && animations) villeMod.animerQuartier(ville, Math.min(dt, .1), { restaurantOuvert: false }); }
// Les murs extérieurs face à la caméra s'abaissent toujours ; les cloisons, quand « Murs bas » est choisi. On ne recalcule que ce qui change.
function hauteurs() {
  if (!batiment) return; const cam = camera.position;
  for (const t of [...batiment.userData.troncons, ...batiment.userData.portes]) {
    const bas = t.ext ? (cam.x - t.centre[0]) * t.normale[0] + (cam.z - t.centre[1]) * t.normale[1] > 0 : mursBas;
    if (t.bas !== bas) { t.bas = bas; t.g.userData.abaisser(bas ? 1 : 0); }
  }
}
// Les portes s'ouvrent quand quelqu'un approche, puis se referment.
function portes(dt) {
  if (!batiment) return; const gens = [...vie.personnes(), ...missions.personnes()];
  for (const p of batiment.userData.portes) {
    if (p.g.userData.guichet) continue;
    const but = gens.some(g => g.visible && Math.hypot(g.position.x - p.centre[0], g.position.z - p.centre[1]) < 1.3) ? 1 : 0, k = p.k || 0;
    if (k === but) continue;
    p.k = animations ? (but > k ? Math.min(1, k + dt * 2.6) : Math.max(0, k - dt * 1.6)) : but; p.g.userData.ouvrir(p.k);
  }
}
function nommer() {
  batiment.userData.enseigne.userData.ecrire(etat.nom || 'Mon restaurant');
  const type = E.TYPES_RESTAURANT.find(t => t.id === etat.genre) || E.TYPES_RESTAURANT[0];
  $('#mr-nom').textContent = etat.nom || 'Mon restaurant'; $('#mr-icone').textContent = type.icone; majPanneaux();
}
// Devant le restaurant (demande de Brahim, 13/12/2026) : « Bienvenue chez … » et, à côté, « Ouverture prochainement »
// tant que l'inspecteur n'a pas donné l'autorisation d'ouvrir ; ensuite « Ouvert ».
let panneaux = null;
function panneauRue(lignes, fond, encre) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = fond; x.fillRect(0, 0, 512, 256); x.strokeStyle = encre; x.lineWidth = 10; x.strokeRect(12, 12, 488, 232);
  x.fillStyle = encre; x.textAlign = 'center'; x.textBaseline = 'middle';
  lignes.forEach(([t, taille], i) => { let px = taille; x.font = `700 ${px}px system-ui, sans-serif`; while (x.measureText(t).width > 450 && px > 18) { px -= 2; x.font = `700 ${px}px system-ui, sans-serif`; } x.fillText(t, 256, 128 + (i - (lignes.length - 1) / 2) * 78); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const g = new THREE.Group(), bois = new THREE.MeshStandardMaterial({ color: '#5b4a3a', roughness: .8 });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .8), new THREE.MeshStandardMaterial({ map: tex, roughness: .7 })); face.position.y = 1.35; g.add(face);
  const dos = new THREE.Mesh(new THREE.BoxGeometry(1.7, .9, .05), bois); dos.position.set(0, 1.35, -.03); g.add(dos);
  for (const px of [-.7, .7]) { const pied = new THREE.Mesh(new THREE.BoxGeometry(.07, 1.35, .07), bois); pied.position.set(px, .67, -.03); g.add(pied); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}
let dernierOuvert = null;
function majPanneaux() {
  if (panneaux) { scene.remove(panneaux); libererObjet(panneaux); }
  if (!etat) return;
  const ter = E.PIECES.find(p => p.id === 'terrasse'), z = (ter?.z1 ?? 8.6) + 1.1;
  panneaux = new THREE.Group(); panneaux.name = 'Panneaux de la rue';
  // 15/12/2026 : le panneau « Bienvenue chez … » répétait l'enseigne (Brahim voyait 3 panneaux) : il ne reste que l'enseigne et ce panneau.
  const ouvert = O.autorise(etat); dernierOuvert = ouvert;
  const o = ouvert ? panneauRue([['OUVERT', 84]], '#e7f6e9', '#1f6b35') : panneauRue([['Ouverture', 66], ['prochainement', 58]], '#fdeccc', '#9a4b0b');
  o.position.set(2.4, 0, z); panneaux.add(o); scene.add(panneaux);
}

// ───────────────────────── Objets ─────────────────────────
const objets3d = new Map(); // uid → groupe
function fabriquer(type, extra = {}) {
  const spec = BY_ID[type]; const g = new THREE.Group();
  try { g.add(makeEquipment({ ...spec, ...extra }, HELP)); } catch (e) { console.warn('Modèle', type, e); g.add(new THREE.Mesh(new THREE.BoxGeometry(...spec.size), H.materials.steel)); }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
const extraDe = o => o.outfit ? { outfit: o.outfit } : o.finish ? { finish: o.finish } : {};
function empreinte(o) { const s = BY_ID[o.type].size; const quart = Math.round(Math.abs(o.r) / (Math.PI / 2)) % 2; return quart ? [s[2], s[0]] : [s[0], s[2]]; }
function afficherObjet(o) {
  retirerObjet(o.uid); if (!o.place) return;
  const abime = o.panne && etat.pannes?.[o.uid] && MODELE_EN_PANNE[etat.pannes[o.uid].id];
  const g = abime && BY_ID[abime] ? fabriquer(abime) : fabriquer(o.type, extraDe(o)); g.userData.uid = o.uid;
  g.position.set(o.x, o.y ?? BY_ID[o.type].defaultY ?? 0, o.z); g.rotation.y = o.r; scene.add(g); objets3d.set(o.uid, g);
}
function retirerObjet(uid) { const g = objets3d.get(uid); if (g) { scene.remove(g); objets3d.delete(uid); } }
function toutAfficher() { for (const uid of [...objets3d.keys()]) retirerObjet(uid); for (const o of etat.objets) afficherObjet(o); }

const piecesOuvertes = () => E.PIECES.filter(p => !p.achat || etat.agrandi.includes(p.achat));
function pieceA(x, z) { return piecesOuvertes().find(p => x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1); }
const MARGE = .09, PAS = .25;
// Calcule la place d'un objet près du point visé. Renvoie {ok, x, z, r, y, piece, raison}.
function calculerPlace(o, px, pz, rVoulu) {
  const spec = BY_ID[o.type], mode = E.pose(spec), p = pieceA(px, pz);
  if (!p) return { ok: false, raison: 'Ici, ce n’est pas dans ton restaurant.', x: px, z: pz, r: rVoulu, y: spec.defaultY || 0 };
  let x = Math.round(px / PAS) * PAS, z = Math.round(pz / PAS) * PAS, r = rVoulu, y = spec.defaultY || 0;
  if (mode === 'dessus') { x = Math.round(px / .05) * .05; z = Math.round(pz / .05) * .05; }
  if (mode === 'mur') {
    const cotes = [{ d: pz - p.z0, r: 0, axe: 'z', v: p.z0 + MARGE }, { d: p.z1 - pz, r: Math.PI, axe: 'z', v: p.z1 - MARGE }, { d: px - p.x0, r: Math.PI / 2, axe: 'x', v: p.x0 + MARGE }, { d: p.x1 - px, r: -Math.PI / 2, axe: 'x', v: p.x1 - MARGE }].sort((a, b) => a.d - b.d);
    const c = cotes[0], [w, , d] = spec.size; r = c.r;
    if (c.axe === 'z') { z = c.v + (c.r === 0 ? d / 2 : -d / 2); x = Math.min(p.x1 - w / 2 - MARGE, Math.max(p.x0 + w / 2 + MARGE, x)); }
    else { x = c.v + (c.r > 0 ? d / 2 : -d / 2); z = Math.min(p.z1 - w / 2 - MARGE, Math.max(p.z0 + w / 2 + MARGE, z)); }
    // Relecture R1 (B6) : seulement sur un vrai mur plein, hors portes, passes et fenêtres, et sans chevaucher un autre objet mural.
    const horiz = c.axe === 'z', ligne = horiz ? (c.r === 0 ? p.z0 : p.z1) : (c.r > 0 ? p.x0 : p.x1), le = horiz ? x : z;
    if (!murPlein(horiz, ligne, le - w / 2, le + w / 2)) return { ok: false, raison: 'Il faut un mur plein ici (pas une porte, une passe ou une fenêtre).', x, z, r, y, piece: p.id };
    for (const a of etat.objets) {
      if (!a.place || a.uid === o.uid || E.pose(BY_ID[a.type]) !== 'mur' || Math.abs((a.r || 0) - r) > .01) continue;
      const aw = BY_ID[a.type].size[0], al = horiz ? a.x : a.z, ac = horiz ? a.z : a.x, ce = horiz ? z : x;
      if (Math.abs(ac - ce) < .3 && Math.abs(al - le) < (aw + w) / 2 - .02 && Math.abs((a.y ?? BY_ID[a.type].defaultY ?? 0) - y) < .5) return { ok: false, raison: 'Un autre objet est déjà accroché ici.', x, z, r, y, piece: p.id };
    }
    return { ok: true, x, z, r, y, piece: p.id };
  }
  const [w, d] = empreinte({ type: o.type, r });
  x = Math.min(p.x1 - w / 2 - MARGE, Math.max(p.x0 + w / 2 + MARGE, x)); z = Math.min(p.z1 - d / 2 - MARGE, Math.max(p.z0 + d / 2 + MARGE, z));
  if (w > p.x1 - p.x0 - 2 * MARGE || d > p.z1 - p.z0 - 2 * MARGE) return { ok: false, raison: 'Cet objet est trop grand pour cette pièce.', x, z, r, y };
  if (mode === 'dessus') { const h = hauteurSupport(x, z, o.uid); if (h < .3) return { ok: false, raison: 'Pose-le sur une table, un plan de travail ou une étagère.', x, z, r, y: 0, piece: p.id }; y = h - (spec.surfaceDrop || 0); return { ok: true, x, z, r, y, piece: p.id }; }
  if (mode === 'plafond') return { ok: true, x, z, r, y, piece: p.id };
  for (const a of etat.objets) {
    if (!a.place || a.uid === o.uid || E.pose(BY_ID[a.type]) !== 'sol') continue;
    const [aw, ad] = empreinte(a);
    if (Math.abs(a.x - x) < (aw + w) / 2 - .02 && Math.abs(a.z - z) < (ad + d) / 2 - .02) return { ok: false, raison: 'Pas assez de place : un autre objet est déjà là.', x, z, r, y, piece: p.id };
  }
  return { ok: true, x, z, r, y: 0, piece: p.id };
}
function murPlein(horiz, ligne, t0, t1) {
  for (const m of E.MURS) {
    const [ax, az] = m.a, [bx, bz] = m.b, h = az === bz;
    if (h !== horiz || Math.abs((h ? az : ax) - ligne) > .05) continue;
    const d0 = h ? Math.min(ax, bx) : Math.min(az, bz), d1 = h ? Math.max(ax, bx) : Math.max(az, bz);
    if (t0 < d0 - .01 || t1 > d1 + .01) continue;
    return ![...m.portes, ...(m.vitres || [])].some(([a, b]) => t1 > a + .01 && t0 < b - .01);
  }
  return false;
}
// Relecture R1 (B7) : les objets posés sur un meuble le suivent quand on le déplace, le tourne, le range ou le vend.
function posesDessus(o) {
  if (E.pose(BY_ID[o.type]) !== 'sol') return [];
  const [w, d] = empreinte(o);
  return etat.objets.filter(a => a !== o && a.place && E.pose(BY_ID[a.type]) === 'dessus' && Math.abs(a.x - o.x) <= w / 2 + .01 && Math.abs(a.z - o.z) <= d / 2 + .01);
}
function suivre(enfants, ancien, o) {
  const dr = (o.r || 0) - (ancien.r || 0), c = Math.cos(dr), s = Math.sin(dr);
  for (const a of enfants) { const ox = a.x - ancien.x, oz = a.z - ancien.z; a.x = o.x + ox * c + oz * s; a.z = o.z - ox * s + oz * c; a.r = (a.r || 0) + dr; a.piece = o.piece; afficherObjet(a); }
}
function rangerDessus(o) { const e = posesDessus(o); for (const a of e) { a.place = false; retirerObjet(a.uid); } if (e.length) toast(`📦 ${e.length} objet${e.length > 1 ? 's' : ''} posé${e.length > 1 ? 's' : ''} dessus : rangé${e.length > 1 ? 's' : ''} dans ton stock.`); }
function hauteurSupport(x, z, sauf) {
  let h = 0;
  for (const a of etat.objets) {
    if (!a.place || a.uid === sauf || E.pose(BY_ID[a.type]) !== 'sol') continue;
    const [aw, ad] = empreinte(a); if (Math.abs(a.x - x) > aw / 2 || Math.abs(a.z - z) > ad / 2) continue;
    const g = objets3d.get(a.uid); if (!g) continue;
    const b = new THREE.Box3().setFromObject(g); if (b.max.y < 1.4) h = Math.max(h, b.max.y);
  }
  return h;
}

// ───────────────────────── Souris : choisir, déplacer, poser ─────────────────────────
const ray = new THREE.Raycaster(), souris = new THREE.Vector2(), planSol = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function pointeur(ev) { const r = canvas.getBoundingClientRect(); souris.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(souris, camera); }
function pointSol() { const v = new THREE.Vector3(); return ray.ray.intersectPlane(planSol, v) ? v : null; }
function objetVise() {
  const hits = ray.intersectObjects([...objets3d.values()], true);
  for (const h of hits) { let o = h.object; while (o && !o.userData.uid) o = o.parent; if (o) return etat.objets.find(x => x.uid === o.userData.uid); }
  return null;
}
let choisi = null, pose = null, glisse = null; // pose = {o, r, place} ; glisse = {o, depart, bouge}
// Repères au sol (lot 6 de Codex) : cadre doré autour de l'objet choisi, empreinte verte ou rouge (avec une croix) pendant la pose.
const cadreSel = creerCadreSelection(1, 1); cadreSel.visible = false; scene.add(cadreSel);
const boiteSel = new THREE.Box3(), tailleSel = new THREE.Vector3(); let derniereTaille = '';
function cadrer(g) {
  boiteSel.setFromObject(g); boiteSel.getSize(tailleSel); const l = Math.max(.12, tailleSel.x + .08), p = Math.max(.12, tailleSel.z + .08), cle = l.toFixed(2) + '|' + p.toFixed(2);
  if (cle !== derniereTaille) { derniereTaille = cle; cadreSel.userData.taille(Math.min(50, l), Math.min(50, p)); }
  cadreSel.position.set((boiteSel.min.x + boiteSel.max.x) / 2, boiteSel.min.y + .012, (boiteSel.min.z + boiteSel.max.z) / 2);
}
const marque = creerMarquePose(); marque.visible = false; scene.add(marque); let derniereMarque = '';
function montrerMarque(o, pl) {
  const [w, d] = E.pose(BY_ID[o.type]) === 'mur' ? [BY_ID[o.type].size[0], .3] : empreinte({ type: o.type, r: pl.r });
  const cle = w.toFixed(2) + '|' + d.toFixed(2); if (cle !== derniereMarque) { derniereMarque = cle; marque.userData.taille(w + .1, d + .1); }
  marque.position.set(pl.x, .03, pl.z); marque.userData.etat(pl.ok); marque.visible = true;
}

let appui = null;
canvas.addEventListener('pointerdown', ev => {
  pointeur(ev); appui = [ev.clientX, ev.clientY];
  // Relecture R1 (U3) : pendant une pose, le doigt place l'objet et ne fait pas tourner la vue.
  if (pose) { controls.enabled = false; try { canvas.setPointerCapture(ev.pointerId); } catch {} return; }
  if (vie.enService()) return;
  if (REGARD) { const v = objetVise(); if (v) choisirRegard(v); else deselectionner(); return; }
  const o = objetVise();
  if (o) { choisir(o); glisse = { o, depart: [ev.clientX, ev.clientY], bouge: false, ancien: { x: o.x, z: o.z, y: o.y, r: o.r, piece: o.piece }, enfants: posesDessus(o) }; controls.enabled = false; canvas.setPointerCapture(ev.pointerId); }
});
canvas.addEventListener('pointermove', ev => {
  pointeur(ev);
  if (pose) {
    const p = pointSol(); if (!p) return; const pl = calculerPlace(pose.o, p.x, p.z, pose.r);
    pose.place = pl; pose.g.position.set(pl.x, pl.y, pl.z); pose.g.rotation.y = pl.r; pose.g.visible = true; montrerMarque(pose.o, pl);
    $('#mr-pose').classList.toggle('invalide', !pl.ok); $('#mr-pose-texte').textContent = pl.ok ? 'Toucher pour poser ici.' : pl.raison; return;
  }
  if (glisse) {
    if (!glisse.bouge && Math.hypot(ev.clientX - glisse.depart[0], ev.clientY - glisse.depart[1]) < 6) return;
    glisse.bouge = true; const p = pointSol(); if (!p) return; const o = glisse.o, pl = calculerPlace(o, p.x, p.z, o.r);
    glisse.place = pl; const g = objets3d.get(o.uid); g.position.set(pl.x, pl.y, pl.z); g.rotation.y = pl.r; montrerMarque(o, pl); cadrer(g); return;
  }
  const o = objetVise(), b = $('#mr-bulle');
  if (o) { b.hidden = false; b.textContent = BY_ID[o.type].name; const r = canvas.getBoundingClientRect(); b.style.left = (ev.clientX - r.left) + 'px'; b.style.top = (ev.clientY - r.top) + 'px'; canvas.style.cursor = 'grab'; }
  else { b.hidden = true; canvas.style.cursor = ''; }
});
canvas.addEventListener('pointerup', ev => {
  pointeur(ev);
  if (panneau === 'deco' && !pose && !glisse && appui && Math.hypot(ev.clientX - appui[0], ev.clientY - appui[1]) < 6) {
    const s = pointSol(), p = s && pieceA(s.x, s.z); if (p && p.id !== pieceDeco) { pieceDeco = p.id; dessinerPanneau(); }
  }
  if (pose) { controls.enabled = true; const p = pointSol(); if (p) { const pl = calculerPlace(pose.o, p.x, p.z, pose.r); if (pl.ok) terminerPose(pl); else toast('⚠️ ' + esc(pl.raison)); } return; }
  if (glisse) {
    const { o, place, bouge, ancien, enfants } = glisse; glisse = null; controls.enabled = true; marque.visible = false;
    if (bouge) {
      if (place?.ok) { Object.assign(o, { x: place.x, z: place.z, r: place.r, y: place.y, piece: place.piece }); suivre(enfants, ancien, o); enregistrer(); verifierControles(); vie.majEquipe(); }
      else { Object.assign(o, ancien); toast('⚠️ ' + esc(place?.raison || 'Place impossible.')); }
      afficherObjet(o); choisir(o);
    }
  }
});
canvas.addEventListener('pointerleave', () => { $('#mr-bulle').hidden = true; });
// Geste interrompu (appel, notification, perte du doigt) : on remet tout comme avant.
canvas.addEventListener('pointercancel', () => {
  controls.enabled = true; marque.visible = false;
  if (glisse) { const { o, ancien } = glisse; glisse = null; Object.assign(o, ancien); afficherObjet(o); choisir(o); }
});
addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && pose) annulerPose();
  if ((ev.key === 'r' || ev.key === 'R') && (pose || choisi) && !ev.target.closest('input')) tourner();
});

function choisir(o) {
  choisi = o; const g = objets3d.get(o.uid); if (g) { cadrer(g); cadreSel.visible = true; }
  const spec = BY_ID[o.type], mur = E.pose(spec) === 'mur';
  const s = $('#mr-selection'); s.hidden = false; $('#mr-guide').classList.add('cache');
  s.innerHTML = `<h3>${son(spec.name)}${esc(spec.name)}</h3>
   ${mur ? '' : '<button class="mr-btn" data-act="tourner">↻ Tourner</button>'}
   ${spec.finishes ? '<button class="mr-btn" data-act="couleur">🎨 Couleur</button>' : ''}
   <button class="mr-btn" data-act="deplacer">✋ Déplacer</button>
   <button class="mr-btn mr-gris" data-act="ranger">📦 Ranger</button>
   <button class="mr-btn mr-gris" data-act="vendre">🗑️ Retirer</button>
   <button class="mr-btn mr-rond mr-gris" data-act="fermer" aria-label="Fermer">✕</button>`;
}
function choisirRegard(o) {
  choisi = o; const g = objets3d.get(o.uid); if (g) { cadrer(g); cadreSel.visible = true; }
  const deja = remarquesProf.some(r => r.type === 'objet' && r.uid === o.uid && r.piece === o.piece);
  const nomP = E.PIECES.find(p => p.id === o.piece)?.nom || 'hors des pièces';
  const s = $('#mr-selection'); s.hidden = false;
  s.innerHTML = `<h3>${esc(BY_ID[o.type].name)} <small style="font-weight:400">· ${esc(nomP)}</small></h3>
   ${deja ? '<b style="color:#d64545">❗ Signalé à l’élève</b>' : o.place ? '<button class="mr-btn mr-brique" data-act="signaler">❗ Signaler à l’élève</button>' : ''}
   <button class="mr-btn mr-rond mr-gris" data-act="fermer" aria-label="Fermer">✕</button>`;
}
function deselectionner() { choisi = null; cadreSel.visible = false; $('#mr-selection').hidden = true; $('#mr-guide').classList.remove('cache'); }
$('#mr-selection').addEventListener('click', ev => {
  const a = ev.target.closest('[data-act]')?.dataset.act; if (!a || !choisi) return; const o = choisi;
  if (a === 'fermer') deselectionner();
  if (REGARD) {
    // La signature reste dans la page du professeur : le jeu lui transmet seulement l'objet touché.
    if (a === 'signaler' && parent !== window) { parent.postMessage({ type: 'cdo-signaler', code, uid: o.uid, piece: o.piece, nom: BY_ID[o.type].name }, location.origin); ev.target.closest('button').disabled = true; ev.target.closest('button').textContent = 'Envoi…'; }
    return;
  }
  if (a === 'tourner') tourner();
  if (a === 'couleur') { const f = BY_ID[o.type].finishes, i = f.indexOf(o.finish); o.finish = f[(i + 1) % f.length]; afficherObjet(o); choisir(o); enregistrer(); }
  if (a === 'deplacer') { deselectionner(); commencerPose(o); }
  if (a === 'ranger') { rangerDessus(o); o.place = false; retirerObjet(o.uid); deselectionner(); enregistrer(); verifierControles(); majStock(); toast('📦 Rangé dans ton stock.'); }
  if (a === 'vendre') { rangerDessus(o); etat.objets = etat.objets.filter(x => x !== o); retirerObjet(o.uid); deselectionner(); enregistrer(); verifierControles(); verifierObjectifs(); toast('🗑️ Retiré du restaurant.'); }
});
function tourner() {
  if (REGARD) return; // mode regarder : on ne touche à rien (relecture Codex)
  if (pose) { pose.r = (pose.r + Math.PI / 2) % (2 * Math.PI); if (pose.place) { const pl = calculerPlace(pose.o, pose.place.x, pose.place.z, pose.r); pose.place = pl; pose.g.rotation.y = pl.r; pose.g.position.set(pl.x, pl.y, pl.z); montrerMarque(pose.o, pl); } return; }
  const o = choisi; if (!o || E.pose(BY_ID[o.type]) === 'mur') return;
  const pl = calculerPlace(o, o.x, o.z, (o.r + Math.PI / 2) % (2 * Math.PI));
  if (!pl.ok) { toast('⚠️ ' + esc(pl.raison)); return; }
  const ancien = { x: o.x, z: o.z, r: o.r }, enfants = posesDessus(o);
  Object.assign(o, { x: pl.x, z: pl.z, r: pl.r, y: pl.y }); suivre(enfants, ancien, o); afficherObjet(o); choisir(o); enregistrer();
}
function commencerPose(o) {
  annulerPose(); fermerPanneau();
  const g = fabriquer(o.type, extraDe(o)); g.visible = false; g.traverse(m => { if (m.isMesh) m.castShadow = false; }); scene.add(g);
  if (o.place) retirerObjet(o.uid);
  pose = { o, g, r: o.r || 0, place: null, etaitPlace: o.place, enfants: o.place ? posesDessus(o) : [], ancien: { x: o.x, z: o.z, y: o.y, r: o.r, piece: o.piece } };
  $('#mr-pose').hidden = false; $('#mr-pose').classList.remove('invalide'); $('#mr-pose-texte').textContent = BY_ID[o.type].name + ' : touche l’endroit choisi.';
  $('#mr-guide').hidden = true;
}
function terminerPose(pl) {
  const o = pose.o, { enfants, ancien, etaitPlace } = pose; scene.remove(pose.g); pose = null; controls.enabled = true; marque.visible = false; $('#mr-pose').hidden = true; $('#mr-guide').hidden = false;
  Object.assign(o, { x: pl.x, z: pl.z, r: pl.r, y: pl.y, piece: pl.piece, place: true });
  if (etaitPlace && enfants.length) suivre(enfants, ancien, o);
  etat.stats.poses++; afficherObjet(o); enregistrer(); majStock(); verifierControles(); verifierObjectifs(); vie.majEquipe();
  setTimeout(() => poserQuestionM1(), 700);
  toast('✅ ' + esc(BY_ID[o.type].name) + ' : posé.');
  proposerEncore(o.type);
}
// Après une pose : reposer le même modèle sans retourner au magasin (demande de Brahim, 13/12/2026).
let minuteurEncore = null;
function proposerEncore(type) {
  let b = $('#mr-encore');
  if (!b) { b = document.createElement('div'); b.id = 'mr-encore'; b.className = 'mr-encore'; document.body.append(b);
    b.addEventListener('click', ev => { const t = ev.target.closest('button'); if (!t) return; b.hidden = true;
      if (t.dataset.encorePoser) { const o = etat.objets.find(x => !x.place && x.type === t.dataset.encorePoser); if (o) commencerPose(o); }
      else if (t.dataset.encoreFiche) ouvrirFiche(t.dataset.encoreFiche); }); }
  const it = BY_ID[type], enStock = etat.objets.filter(x => !x.place && x.type === type).length;
  b.innerHTML = enStock
    ? `<span>Encore ${enStock} dans ton stock</span><button class="mr-btn mr-vert" data-encore-poser="${type}">Poser le suivant</button><button class="mr-btn mr-gris">Non merci</button>`
    : `<span>${esc(it.name)}</span><button class="mr-btn mr-vert" data-encore-fiche="${type}">En prendre un autre</button><button class="mr-btn mr-gris">Non merci</button>`;
  b.hidden = false; clearTimeout(minuteurEncore); minuteurEncore = setTimeout(() => { b.hidden = true; }, 9000);
}
function annulerPose() {
  if (!pose) return; const { o, g, etaitPlace, ancien } = pose; scene.remove(g); pose = null; controls.enabled = true; marque.visible = false;
  $('#mr-pose').hidden = true; $('#mr-guide').hidden = false;
  if (etaitPlace) { Object.assign(o, ancien); afficherObjet(o); }
}
$('#mr-pose-annuler').onclick = annulerPose; $('#mr-pose-tourner').onclick = tourner;

// ───────────────────────── Vues ─────────────────────────
function pivoter(a) { const t = controls.target, v = camera.position.clone().sub(t); v.applyAxisAngle(new THREE.Vector3(0, 1, 0), a); camera.position.copy(t).add(v); }
function zoomer(f) { const t = controls.target, v = camera.position.clone().sub(t).multiplyScalar(f); if (v.length() > controls.minDistance && v.length() < controls.maxDistance) camera.position.copy(t).add(v); }
$('#mr-g').onclick = () => pivoter(Math.PI / 4); $('#mr-d').onclick = () => pivoter(-Math.PI / 4);
$('#mr-plus').onclick = () => zoomer(.8); $('#mr-moins').onclick = () => zoomer(1.25);
// Noms des pièces écrits au sol (Brahim, 15/12/2026) : bouton « 🏷️ Pièces ». Dans « Sols et murs »,
// la pièce choisie s'allume en jaune ; on la choisit aussi en la touchant dans le restaurant.
const nomsPieces = new THREE.Group(); nomsPieces.name = 'Noms des pièces'; scene.add(nomsPieces);
let nomsVisibles = true; const texNoms = new Map();
function texNom(t) {
  if (texNoms.has(t)) return texNoms.get(t);
  const c = document.createElement('canvas'); c.width = 1024; c.height = 192; const x = c.getContext('2d');
  let px = 96; x.font = `800 ${px}px system-ui, sans-serif`; while (x.measureText(t).width > 940 && px > 30) { px -= 4; x.font = `800 ${px}px system-ui, sans-serif`; }
  const w = Math.min(1004, x.measureText(t).width + 60);
  x.fillStyle = 'rgba(255,255,255,.88)'; x.beginPath(); x.roundRect((1024 - w) / 2, 26, w, 140, 40); x.fill();
  x.fillStyle = '#3b2a1c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, 512, 98);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; texNoms.set(t, tex); return tex;
}
function majNomsPieces() {
  for (const o of nomsPieces.children) { o.geometry.dispose(); o.material.dispose(); } // les textures restent partagées dans texNoms
  nomsPieces.clear(); if (!etat) return;
  const deco = panneau === 'deco';
  for (const p of piecesOuvertes()) {
    const cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2, lx = p.x1 - p.x0, lz = p.z1 - p.z0;
    if (deco && p.id === pieceDeco) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(lx - .1, lz - .1), new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: .35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }));
      m.rotation.x = -Math.PI / 2; m.position.set(cx, .03, cz); m.renderOrder = 12; m.raycast = () => {}; nomsPieces.add(m);
    }
    if (!nomsVisibles && !deco) continue;
    const w = Math.max(1.6, Math.min(4.6, lx * .9)), h = w * 192 / 1024;
    const mat = new THREE.MeshBasicMaterial({ map: texNom(p.nom), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.rotation.x = -Math.PI / 2; m.position.set(cx, .035, cz); m.renderOrder = 13; m.raycast = () => {}; nomsPieces.add(m);
  }
}
$('#mr-noms').onclick = () => { nomsVisibles = !nomsVisibles; $('#mr-noms').setAttribute('aria-pressed', String(nomsVisibles)); $('#mr-noms').textContent = nomsVisibles ? '🏷️ Cacher les pièces' : '🏷️ Noms des pièces'; majNomsPieces(); };
$('#mr-murs').onclick = () => { mursBas = !mursBas; $('#mr-murs').textContent = mursBas ? 'Murs bas' : 'Murs hauts'; };
function majAller() {
  $('#mr-aller').innerHTML = '<option value="">Tout voir</option>' + piecesOuvertes().map(p => `<option value="${p.id}">${esc(p.nom)}</option>`).join('');
}
$('#mr-aller').onchange = () => {
  const p = E.PIECES.find(x => x.id === $('#mr-aller').value);
  const c = p ? new THREE.Vector3((p.x0 + p.x1) / 2, 0, (p.z0 + p.z1) / 2) : new THREE.Vector3(0, 0, 1), dist = p ? 9 : 24;
  const dir = camera.position.clone().sub(controls.target).normalize(); controls.target.copy(c); camera.position.copy(c).add(dir.multiplyScalar(dist));
};
if (!animations) { document.body.classList.add('reduit'); $('#mr-anim').textContent = '▶'; $('#mr-anim').setAttribute('aria-pressed', 'true'); }
function majVoix() { const b = $('#mr-voix'); b.textContent = voixAuto ? '🔊' : '🔇'; b.setAttribute('aria-pressed', String(voixAuto)); b.title = voixAuto ? 'Lecture à voix haute : activée (toucher pour couper)' : 'Lecture à voix haute : coupée (toucher pour l’activer)'; }
majVoix();
$('#mr-voix').onclick = () => { voixAuto = !voixAuto; try { localStorage.setItem('cdo-psr-2026-voix-auto', voixAuto ? 'oui' : 'non'); } catch (e) {} if (!voixAuto) { try { speechSynthesis.cancel(); } catch (e) {} try { window.CDO_AUDIO?.arreter?.(); } catch (e) {} } majVoix(); toast(voixAuto ? '🔊 Lecture à voix haute activée' : '🔇 Lecture à voix haute coupée'); };
$('#mr-anim').onclick = () => { animations = !animations; document.body.classList.toggle('reduit', !animations); $('#mr-anim').textContent = animations ? '⏸' : '▶'; $('#mr-anim').setAttribute('aria-pressed', String(!animations)); };

// ───────────────────────── Vignettes 3D des objets ─────────────────────────
const vignettes = new Map(); let rendVig = null; const fileVig = [];
// Vignettes toutes prêtes (lot 10 de Codex, 200×200, WebP) : rien à calculer sur l'iPad.
// Le rendu 3D sur place ne sert plus que pour les grandes images, les variantes (couleur, tenue) et les objets sans vignette.
const DOSSIER_VIG = new URL('./vignettes/', import.meta.url).href;
let STATIQUES = new Set();
fetch(DOSSIER_VIG + 'liste.json?v=20261213a').then(r => r.ok ? r.json() : []).then(l => { STATIQUES = new Set(l); }).catch(() => {});
function vignette(type, taille = [240, 180], extra) {
  if (!extra && taille[0] <= 240 && STATIQUES.has(type)) return Promise.resolve(DOSSIER_VIG + encodeURIComponent(type) + '.webp?v=1');
  const cle = type + taille.join('x') + (extra ? JSON.stringify(extra) : ''); if (vignettes.has(cle)) return Promise.resolve(vignettes.get(cle));
  return new Promise(res => { fileVig.push({ type, taille, cle, res, extra }); if (fileVig.length === 1) setTimeout(traiterVig, 0); });
}
function traiterVig() {
  const t = fileVig[0]; if (!t) return;
  if (!rendVig) { rendVig = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); rendVig.outputColorSpace = THREE.SRGBColorSpace; rendVig.toneMapping = THREE.ACESFilmicToneMapping; rendVig.toneMappingExposure = 1; }
  rendVig.setSize(t.taille[0], t.taille[1]);
  const sc = new THREE.Scene(); sc.environment = scene.environment; sc.add(new THREE.HemisphereLight('#fff', '#ccc', 1.6)); const l = new THREE.DirectionalLight('#fff', 1.8); l.position.set(3, 5, 4); sc.add(l);
  const g = fabriquer(t.type, t.extra || {}); sc.add(g);
  const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
  const cam = new THREE.PerspectiveCamera(30, t.taille[0] / t.taille[1], .01, 60), d = Math.max(s.y, s.x / 1.33, s.z) * 2.3 + .05;
  cam.position.copy(c).add(new THREE.Vector3(1, .75, 1.35).normalize().multiplyScalar(d)); cam.lookAt(c);
  rendVig.render(sc, cam); const url = rendVig.domElement.toDataURL('image/png');
  if (!/^resto50-/.test(t.type)) g.traverse(o => { o.geometry?.dispose?.(); }); // lot 50 : formes partagées, ne pas les libérer
  vignettes.set(t.cle, url); fileVig.shift(); t.res(url); if (fileVig.length) setTimeout(traiterVig, 0);
}
function remplirVignettes(racine) { racine.querySelectorAll('img[data-vig]').forEach(im => vignette(im.dataset.vig, im.dataset.grand ? [480, 360] : [240, 180]).then(u => { im.src = u; })); }

// ───────────────────────── Panneaux ─────────────────────────
let panneau = null, magasinOuvert = null, pieceDeco = 'salle';
// Clé 1 « Je construis mon restaurant » (Brahim, 15/12/2026) : tant que l'inspecteur n'a pas validé
// l'installation, seule la construction est ouverte (magasins, stock, sols et murs, contrôle, enseigne).
const enConstruction = () => !!etat && !O.m1Validee(etat);
const FERMES_CLE1 = { missions: 'Les missions', agrandir: 'Agrandir', carte: 'Ma carte', equipe: 'Mon équipe', gagner: 'Gagner des étoiles', ouvrir: 'Ouvrir le restaurant' };
function verrouCle1(quoi) {
  if (!FERMES_CLE1[quoi] || !enConstruction()) return false;
  message(`<h2>🔒 Pas encore ouvert</h2><p>🔒 <b>${FERMES_CLE1[quoi]}</b> : cette partie s’ouvrira après la <b>clé 1 : je construis mon restaurant</b>.</p><p>Équipe chaque pièce avec ta liste 📋, puis demande la visite de l’inspecteur.</p><p><button class="mr-btn mr-vert" data-fermer data-suite="controle">📋 Voir ma liste</button></p>`);
  return true;
}
function majVerrous() {
  const f = enConstruction();
  document.querySelectorAll('.mr-dock button').forEach(b => b.classList.toggle('mr-ferme', f && !!FERMES_CLE1[b.dataset.panneau]));
  for (const k of ['gagner', 'ouvrir']) $('#mr-' + k)?.classList.toggle('mr-ferme', f);
  // Le compteur de « Ma liste » (Brahim, 15/12/2026) : un coup d'œil sur ce qui manque.
  const b = O.bilan(etat.objets, etat), n = $('#mr-liste-n');
  if (n) { n.textContent = `${b.faits} / ${b.total}`; $('#mr-liste').classList.toggle('complet', !b.manquent.length); }
}
$('#mr-liste').onclick = () => (panneau === 'controle' ? fermerPanneau() : ouvrirPanneau('controle'));
function ouvrirPanneau(nom) {
  if (verrouCle1(nom)) return;
  panneau = nom; annulerPose(); deselectionner();
  document.querySelectorAll('.mr-dock button').forEach(b => b.classList.toggle('actif', b.dataset.panneau === nom));
  $('#mr-panneau').hidden = false; dessinerPanneau(); requestAnimationFrame(redimensionner);
}
function fermerPanneau() { panneau = null; $('#mr-panneau').hidden = true; majNomsPieces(); document.querySelectorAll('.mr-dock button').forEach(b => b.classList.remove('actif')); requestAnimationFrame(redimensionner); }
document.querySelectorAll('.mr-dock button').forEach(b => b.onclick = () => panneau === b.dataset.panneau ? fermerPanneau() : (magasinOuvert = null, ouvrirPanneau(b.dataset.panneau)));
$('#mr-fermer-panneau').onclick = fermerPanneau;

function dessinerPanneau() {
  const c = $('#mr-panneau-contenu');
  if (panneau === 'magasins') c.innerHTML = magasinOuvert ? htmlMagasin(magasinOuvert) : htmlRue();
  if (panneau === 'stock') c.innerHTML = htmlStock();
  if (panneau === 'deco') c.innerHTML = htmlDeco();
  majNomsPieces();
  if (panneau === 'agrandir') c.innerHTML = htmlAgrandir();
  if (panneau === 'controle') c.innerHTML = htmlControle();
  if (panneau === 'nom') c.innerHTML = htmlNom();
  if (panneau === 'carte') c.innerHTML = htmlCarte();
  if (panneau === 'equipe') { c.innerHTML = vie.htmlEquipe(); vie.apresRendu(c); }
  if (panneau === 'missions') c.innerHTML = missions.html();
  remplirVignettes(c);
  c.querySelectorAll('canvas[data-sol]').forEach(cv => { const src = vignetteSol(cv.dataset.sol, 96); cv.width = cv.height = 96; cv.getContext('2d').drawImage(src, 0, 0); });
}
// Pendant la clé 1, le magasin ne montre que le matériel de la construction (rien sous cadenas).
let zoneListe = null; // pièce affichée dans « Ma liste »
const enVenteDans = id => EN_VENTE.filter(it => E.magasinDe(it) === id && (!enConstruction() || E.seuil(it) === 0));
function htmlRue() {
  return `<h2>${son('La rue des magasins. Choisis un magasin.')}La rue des magasins</h2><p class="mr-sous">${enConstruction() ? 'Clé 1 : je construis mon restaurant. Prends le matériel de chaque pièce : regarde ta liste 📋.' : 'Choisis un magasin et prends ce qu’il te faut. Le matériel marqué 🔒 se débloque avec tes étoiles ⭐.'}</p>
  <div class="mr-rue">${E.MAGASINS.filter(m => !m.cache && (!enConstruction() || (m.id !== 'terrasse' && enVenteDans(m.id).length))).map(m => `<button class="mr-boutique" data-magasin="${m.id}" style="--c:${m.couleur}"><div class="store">${m.icone}</div><b>${esc(m.nom)}</b><small>${esc(m.texte)}</small></button>`).join('')}</div>`;
}
// Rayons : des noms clairs pour l'élève (d'abord par nature d'objet, sinon la catégorie de l'Atelier nettoyée).
const RAYONS = [
  ['Incendie', /extincteur|couverture anti-feu|alarme incendie|détecteur de fumée/i],
  ['Premiers secours', /pharmacie|secours|défibrillateur/i],
  ['Protections individuelles', /\bgants?\b|moufle|lunettes de protection/i],
  ['Tables', /^table|guéridon|mange-debout/i],
  ['Chaises et bancs', /chaise|tabouret|banquette|\bbanc\b|transat|fauteuil/i],
  ['Luminaires', /lampe|lampadaire|suspension|applique|guirlande|luminaire/i],
  ['Plantes', /plante|cactus|olivier|monstera|herbes|fleur|jardinière/i],
  ['Murs et décor', /tableau|cadre|miroir|horloge|frise|rideau|bocaux|ardoise|paravent|claire-voie/i],
  ['Tapis et textiles', /tapis|nappe|serviette/i],
  ['Comptoirs et vitrines', /comptoir|bar à café|vitrine|présentoir|fontaine|accueil|desserte|banque/i],
  ['Ombre et abri', /parasol|auvent|store|pergola|voile/i],
  ['Panneaux et repères', /panneau|signal|sortie|étiquette|affich/i],
  ['Tri et déchets', /poubelle|conteneur|tri\b|déchets/i],
  ['Chariots', /chariot|diable|transpalette/i],
];
const rayonDe = it => {
  if (it.style50) return 'Style ' + it.style50;
  if (/^resto50-deco-/.test(it.id)) { const f = (it.category || '').split('·').pop().trim(); return /Plantes/.test(f) ? 'Plantes' : /Luminaires/.test(f) ? 'Luminaires' : /Saisons/.test(f) ? 'Fêtes et saisons' : /Tapis|Coussins|Rideaux|Stores/.test(f) ? 'Tapis et textiles' : /Cadres|Miroirs|Horloges|Reliefs|Panneaux|Ardoises|Lettres/.test(f) ? 'Murs et décor' : 'Objets de déco'; }
  for (const [r, re] of RAYONS) if (re.test(it.name)) return r;
  const c = it.category || ''; let r = (c.includes('·') ? c.split('·').pop().trim() : c).replace(/^[A-E] /, '');
  if (/^(Restaurant|Magasins|Salle|Service|D Décor|Décor)$/i.test(r)) r = 'Et aussi';
  if (/Incidents et prévention/.test(r)) r = 'Prévention';
  return r.charAt(0).toUpperCase() + r.slice(1);
};
function carteArticle(it) {
  const L = LP.limite(it.id, etat.objets, BY_ID), plein = !!L && L.reste <= 0;
  const ok = debloque(it), n = etat.objets.filter(o => it.modele50 ? BY_ID[o.type]?.modele50 === it.modele50 : BY_ID[o.type]?.name === it.name).length, conseil = (E.CONSEILLE[etat.genre] || []).includes(it.id);
  return `<div class="mr-article"><button class="vignette" data-fiche="${it.id}" aria-label="Voir la fiche : ${esc(it.name)}"><img data-vig="${it.id}" alt="">${n ? `<span class="mr-possede" title="Déjà pris">×${n}</span>` : ''}${FICHES[it.id] ? '<span class="mr-info">ℹ️ Fiche</span>' : ''}</button>
   <div class="ligne"><b>${esc(it.modele50 ? it.name.replace(/ · [^·]*$/, '') : it.name)}</b>${son(it.name)}</div>
   ${it.modele50 ? `<span class="mr-conseil">🎨 ${VARIANTES.get(it.modele50).length} couleurs au choix</span>` : ''}
   ${conseil ? '<span class="mr-conseil">👍 Conseillé pour ton restaurant</span>' : ''}
   <div class="ligne"><span class="mr-prix">${E.estSecurite(it) ? '🦺 Fourni' : ok ? '' : '🔒 ' + E.seuil(it) + ' ⭐'}</span><button class="mr-btn ${ok && !plein ? 'mr-vert' : 'mr-gris'}" data-fiche="${it.id}">${!ok ? '🔒' : plein ? '✋ Assez' : 'Prendre'}</button></div>
   ${ok ? '' : `<span class="mr-manque">Débloqué à ${E.seuil(it)} étoiles (tu en as ${mesEtoiles()})</span>`}</div>`;
}
// Fiche d'un produit : à quoi il sert, ce qu'il apporte, la règle, le prix, le crédit actuel et la quantité.
let ficheQte = 1;
function ligneCredit(it, q) {
  if (debloque(it)) return '';
  return `<div class="mr-credit-fiche"><div class="manque"><span>🔒 Débloqué à ${E.seuil(it)} étoiles</span><b>tu en as ${mesEtoiles()} ⭐</b></div><div><span>Gagne des étoiles avec les exercices (🎓).</span></div></div>`;
}
function ouvrirFiche(id) {
  const it = BY_ID[id]; if (!it) return; const f = FICHES[id]; ficheQte = 1;
  const lu = [it.name, f ? 'À quoi ça sert : ' + f.sert : '', f ? 'La règle : ' + f.regle : ''].filter(Boolean).join('. ');
  message(`<div class="mr-fiche"><div class="grande"><img data-vig="${it.id}" data-grand="1" alt=""></div>
    <h2>${son(lu)}${esc(it.name)}</h2>
    ${it.modele50 ? `<div class="bloc"><b>🎨 Choisis la couleur</b><p class="mr-couleurs50">${VARIANTES.get(it.modele50).map(v => `<button class="mr-btn ${v === it.id ? 'mr-vert' : 'mr-gris'}" data-variante="${v}"><span class="pastille" style="display:inline-block;width:1em;height:1em;border-radius:50%;vertical-align:-.15em;border:1px solid #0003;background:${BY_ID[v].color}"></span> ${esc(BY_ID[v].couleur50)}</button>`).join(' ')}</p></div>` : ''}
    ${f ? `<div class="bloc"><b>🔧 À quoi ça sert ?</b><p>${esc(f.sert)}</p></div>
    <div class="bloc"><b>➕ Ce que ça apporte à mon restaurant</b><p class="apports">${f.apporte.map(a => `<span>${APPORTS[a].emoji} ${esc(APPORTS[a].nom)}</span>`).join('')}</p></div>
    <div class="bloc regle"><b>💡 La règle à retenir</b><p>${esc(f.regle)}</p></div>` : `<p class="mr-sous">${it.use ? esc(it.use) : 'La fiche de ce produit arrive bientôt.'}</p>`}
    ${E.estSecurite(it) ? '<p class="mr-gratuit">🦺 Matériel de sécurité : l’employeur doit le mettre en place. Il est fourni, à toi de le poser au bon endroit.</p>' : ''}
    <div class="mr-qte"><span>Quantité</span><button class="mr-btn mr-gris" data-qte="-1" aria-label="Un de moins">−</button><b id="mr-qte">1</b><button class="mr-btn mr-gris" data-qte="1" aria-label="Un de plus">+</button></div>
    <div id="mr-credit-fiche">${ligneCredit(it, 1)}</div><p id="mr-limite" class="mr-sous" style="font-weight:700;color:#8a5a1e"></p>
    <div class="mr-haut" style="justify-content:flex-end;margin-top:.6rem">
    <button class="mr-btn mr-vert" data-fiche-acheter="${it.id}" id="mr-fiche-acheter">Prendre</button>
    <button class="mr-btn mr-gris" data-fermer>Fermer</button></div></div>`);
  majFicheAchat(it);
  remplirVignettes($('#mr-message-contenu'));
}
function majFicheAchat(it) {
  const L = LP.limite(it.id, etat.objets, BY_ID), plein = !!L && L.reste <= 0;
  if (L) ficheQte = Math.max(1, Math.min(ficheQte, L.reste || 1));
  const q = ficheQte, ok = debloque(it) && !plein, b = $('#mr-fiche-acheter');
  $('#mr-qte').textContent = q; $('#mr-credit-fiche').innerHTML = ligneCredit(it, q);
  const li = $('#mr-limite'); if (li) li.textContent = !L ? '' : plein ? texteLimite(it, L) : L.seul ? '☝️ Un seul exemplaire pour ton restaurant.' : `☝️ ${L.max} au maximum (un par pièce). Tu en as ${L.deja}.`;
  if (b) { b.disabled = !ok; b.classList.toggle('mr-gris', !ok); b.classList.toggle('mr-vert', ok); b.textContent = (ok ? 'Prendre' : plein ? '✋ Assez' : '🔒') + (q > 1 && ok ? ' ' + q : ''); }
}
$('#mr-message').addEventListener('click', e => {
  const va = e.target.closest('[data-variante]'); if (va) { ouvrirFiche(va.dataset.variante); return; }
  const su = e.target.closest('[data-suite]'); if (su) { setTimeout(() => actionGuide(su.dataset.suite), 50); }
  const qb = e.target.closest('[data-qte]');
  if (qb) { const id = $('#mr-fiche-acheter')?.dataset.ficheAcheter; if (!id) return; ficheQte = Math.max(1, Math.min(20, ficheQte + Number(qb.dataset.qte))); majFicheAchat(BY_ID[id]); return; }
  const b = e.target.closest('[data-fiche-acheter]'); if (b && !b.disabled) { $('#mr-message').close(); acheter(b.dataset.ficheAcheter, ficheQte); }
});
function htmlMagasin(id) {
  const m = E.MAGASINS.find(x => x.id === id), conseil = E.CONSEILLE[etat.genre] || [], rang = it => (debloque(it) ? 0 : 1000 + E.seuil(it)) - (conseil.includes(it.id) ? 100 : 0),
    items = enVenteDans(id).sort((a, b) => rang(a) - rang(b));
  let rayons = new Map(); for (const it of items) { const r = rayonDe(it); if (!rayons.has(r)) rayons.set(r, []); rayons.get(r).push(it); }
  // Un rayon d'un seul article rejoint « Et aussi » ; « Et aussi » en dernier.
  const aussi = []; for (const [r, its] of [...rayons]) if (r === 'Et aussi' || (its.length < 2 && rayons.size > 1)) { aussi.push(...its); rayons.delete(r); }
  if (aussi.length) rayons.set('Et aussi', aussi.sort((a, b) => rang(a) - rang(b)));
  const plusieurs = rayons.size > 1;
  return `<div class="mr-entete-magasin" style="--c:${m.couleur}"><button data-rue>← Rue</button><span style="font-size:1.8rem">${m.icone}</span><h2>${esc(m.nom)}</h2></div>
  <p class="mr-sous">${items.length} articles${plusieurs ? ' · ' + rayons.size + ' rayons' : ''}. Touche 🔊 pour entendre le nom professionnel.</p>` +
  [...rayons].map(([r, its]) => `${plusieurs ? `<h3 class="mr-rayon">${son('Rayon ' + r)}${esc(r)}</h3>` : ''}<div class="mr-articles">${its.map(carteArticle).join('')}</div>`).join('');
}
function htmlStock() {
  const dispo = etat.objets.filter(o => !o.place);
  return `<h2>${son('Mon stock : les objets pris au magasin mais pas encore posés.')}Mon stock</h2><p class="mr-sous">Les objets pris au magasin, pas encore posés.</p>` +
   (dispo.length ? `<div class="mr-liste">${dispo.map(o => `<div class="mr-carte"><img data-vig="${o.type}" alt=""><div class="txt"><b>${esc(BY_ID[o.type].name)}</b></div><button class="mr-btn mr-vert" data-poser="${o.uid}">Poser</button></div>`).join('')}</div>`
    : `<p class="mr-vide">Ton stock est vide.<br><button class="mr-btn mr-brique" data-ouvrir="magasins" style="margin-top:.6rem">🛍️ Aller aux magasins</button></p>`);
}
function htmlDeco() {
  const p = E.PIECES.find(x => x.id === pieceDeco) || E.PIECES.find(x => x.id === 'salle');
  return `<h2>${son('Sols et murs. Touche une pièce dans le restaurant, elle s’allume en jaune. Puis choisis son sol.')}Sols et murs</h2>
  <div class="mr-onglets">${piecesOuvertes().map(x => `<button data-piece="${x.id}" class="${x.id === p.id ? 'actif' : ''}">${esc(x.nom)}</button>`).join('')}</div>
  <p class="mr-sous">👆 Touche le sol d’une pièce, à un endroit libre : elle s’allume en jaune. Puis choisis <b>son</b> sol.</p>
  <h3 style="margin:.2rem 0 .4rem">Le sol : ${esc(p.nom)}</h3>
  <div class="mr-nuances">${E.SOLS.map(s => { const a = s.prix === 0 || etat.solsAchetes.includes(s.id), ch = etat.sols[p.id] === s.id; return `<button class="mr-nuance ${ch ? 'choisie' : ''}" data-sol="${s.id}"><canvas data-sol="${s.id}"></canvas>${esc(s.nom)}<small>${ch ? '✓ posé' : 'Gratuit'}</small></button>`; }).join('')}</div>
  <h3 style="margin:.2rem 0 .4rem">La couleur des murs <small style="font-weight:400">(tout le restaurant)</small></h3>
  <div class="mr-nuances">${E.PEINTURES.map(s => { const a = etat.peinturesAchetees.includes(s.id), ch = etat.mur === s.id; return `<button class="mr-nuance ${ch ? 'choisie' : ''}" data-peinture="${s.id}"><span class="pastille" style="background:${s.c}"></span>${esc(s.nom)}<small>${ch ? '✓ posée' : 'Gratuit'}</small></button>`; }).join('')}</div>`;
}
function htmlAgrandir() {
  const et = S.CODES_ESSAI.includes(code) ? 999 : mesEtoiles();
  return `<h2>${son('Agrandir mon restaurant.')}Agrandir</h2><p class="mr-sous">De nouveaux espaces s’ouvrent avec tes étoiles gagnées (tu en as ${mesEtoiles()} ⭐).</p><div class="mr-liste">` +
   E.AGRANDISSEMENTS.map(a => { const fait = etat.agrandi.includes(a.id), ok = et >= a.etoiles; return `<div class="mr-carte ${fait ? 'ok' : ''}"><div class="ico">⛱️</div><div class="txt"><b>${esc(a.nom)}</b><small>${esc(a.texte)} ${fait ? '' : `Il faut ${a.etoiles} ⭐.`}</small></div>${fait ? '✅' : `<button class="mr-btn ${ok ? 'mr-vert' : 'mr-gris'}" data-agrandir="${a.id}">${ok ? 'Ouvrir' : '🔒'}</button>`}</div>`; }).join('') +
   `<div class="mr-carte"><div class="ico">🏪</div><div class="txt"><b>Bientôt</b><small>Une deuxième salle, une boutique, un food truck… à venir.</small></div></div></div>`;
}
function htmlControle() {
  const b = O.bilan(etat.objets, etat), ok = O.m1Validee(etat), n = etat.ouverture?.note;
  const tete = ok ? `<div class="mr-autorisation">✅ <b>Mission d’installation validée</b>${etat.ouverture.autorisee !== 'avant' ? ' le ' + esc(etat.ouverture.autorisee.split('-').reverse().join('/')) : ''}${n ? ` · note : ${'⭐'.repeat(n.total)}${'☆'.repeat(5 - n.total)} ${n.total}/5` : ''}. Garde ton restaurant en ordre.</div>`
    : etat.ouverture?.autorisee ? `<div class="mr-chantier">⚠️ <b>Mission à reprendre</b> : il manque ${b.manquent.length} point${b.manquent.length > 1 ? 's' : ''} obligatoire${b.manquent.length > 1 ? 's' : ''}. Remets-le, puis redemande la visite.</div>`
    : `<div class="mr-chantier">🚧 <b>Restaurant en travaux</b> : ${b.faits} / ${b.total} points obligatoires. ${b.manquent.length ? 'Il en manque ' + b.manquent.length + '.' : 'Tout est prêt : demande la visite d’inspection !'}</div>`;
  // Liste épurée (Brahim, 16/12/2026) : une pièce à la fois, le nom de ce qu'il faut trouver, la case se coche toute seule.
  // Calcul commun avec la vue du professeur : liste-pieces.mjs. Plus de citations de manuels.
  const bp = LP.bilanPieces(etat.objets, etat, BY_ID);
  const cur = bp.res.find(r => r.z.id === zoneListe) || bp.res.find(r => r.faits < r.total) || bp.res[0];
  const AVERT = { piece: '⚠️ Tu l’as, mais pas dans la bonne pièce : déplace-le.', stock: '📦 Il est dans ton stock : pose-le dans la bonne pièce.' };
  const signale = uid => remarquesActives().some(r => r.type === 'objet' && r.uid === uid);
  const onglets = `<div class="mr-onglets">${bp.res.map(r => `<button data-zl="${r.z.id}" class="${r === cur ? 'actif' : ''}">${r.z.emoji} ${esc(r.z.nom.replace(/^(La |Le |Les |L’)/, '').replace(/^./, c => c.toUpperCase()))} <small>${r.faits}/${r.total}</small>${r.faits === r.total ? ' ✅' : ''}${r.croix.length ? ' ❌' : ''}</button>`).join('')}</div>`;
  const lignes = cur.pts.map(({ p, ok }) => { const mal = ok ? '' : LP.etatDe(etat.objets, etat, cur.z, p);
    return `<div class="mr-carte ${ok ? 'ok' : ''}"><div class="txt"><b>${ok ? '✅' : '⬜'} ${esc(LP.sansFourni(p.aide))}</b>${mal ? `<small style="color:#b3541e;font-weight:700">${AVERT[mal]}</small>` : ''}${p.obligatoire ? '' : '<small>Pour mieux faire (pas obligatoire)</small>'}${ok && p.conseil && p.conseil(etat.objets, etat) ? `<small style="color:#2f6f8f">💡 ${esc(p.conseil(etat.objets, etat))}</small>` : ''}</div>${son(p.aide)}${ok ? '' : mal === 'stock' ? '<button class="mr-btn mr-vert" data-ouvrir="stock">📦 Mon stock</button>' : mal ? '' : p.action ? `<button class="mr-btn mr-brique" data-ouvrir="${p.action}">Y aller</button>` : `<button class="mr-btn mr-brique" data-boutique="${p.magasin}">${p.magasin === 'securite' ? '🦺 Prendre' : '🔍 Chercher au magasin'}</button>`}</div>`; }).join('');
  const croix = cur.croix.map(o => `<div class="mr-carte" style="border:2px solid #d64545;background:#fff1f1"><div class="txt"><b style="color:#b02a2a">❌ ${esc(BY_ID[o.type].name)}</b><small>N’a pas sa place ici.${signale(o.uid) ? ' <b>👩‍🏫 Ton professeur te le signale.</b>' : ''}</small></div>${son(BY_ID[o.type].name + ' n’a pas sa place ici.')}</div>`).join('');
  return `<h2>${son('Ma liste. Choisis une pièce. Trouve chaque objet au magasin, puis pose-le dans la bonne pièce. La case se coche toute seule.')}📋 Ma liste</h2>${htmlRemarques()}${tete}${onglets}
  <h3 class="mr-rayon">${cur.z.emoji} ${esc(cur.z.nom)} · ${cur.faits} / ${cur.total}</h3><div class="mr-liste mr-liste-pieces">${lignes}${croix}</div>
  ${ok ? '' : `<div class="mr-haut" style="justify-content:center;margin-top:.8rem"><button class="mr-btn mr-vert" data-inspection style="font-size:1.1rem">🕵️ Demander la visite d’inspection</button></div>`}`;
}
// ── Messages du professeur (vue professeur sur iPad, 16/12/2026) ──
// Le professeur écrit dans un document à part (resultats/{code}/stats/cdo-psr-2026-remarques) : la sauvegarde de l'élève ne l'efface jamais.
// Un signalement d'objet disparaît tout seul quand l'objet n'est plus dans cette pièce ; un conseil écrit disparaît quand l'élève a lu.
let remarquesProf = [];
const remarquesVues = new Set();
function remarquesActives() {
  const lues = etat?.remarquesLues || [];
  return remarquesProf.filter(r => r.type === 'objet' ? etat.objets.some(o => o.uid === r.uid && o.place && o.piece === r.piece) : !lues.includes(r.id));
}
function htmlRemarques() {
  const a = remarquesActives(); if (!a.length) return '';
  const nomP = id => E.PIECES.find(p => p.id === id)?.nom || id;
  return `<div class="mr-chantier" style="border-color:#d64545;background:#fff4f2"><b>${son('Message de ton professeur.')}👩‍🏫 Ton professeur</b>${a.map(r => r.type === 'objet'
    ? `<p style="margin:.35rem 0">❌ <b>${esc(r.nomObjet || 'Un objet')}</b> (${esc(nomP(r.piece))}) : problème ici (rond rouge <b style="color:#d64545">!</b> dans ton restaurant). Cherche où il doit aller.</p>`
    : `<p style="margin:.35rem 0">💬 ${esc(r.texte)} <button class="mr-btn mr-gris" data-remlu="${esc(r.id)}">J’ai compris</button></p>`).join('')}</div>`;
}
async function lireRemarques() {
  if (!code || !S.enLigne(code) || !etat) return;
  const r = await S.lireRemarques(code); if (!r.ok) return;
  remarquesProf = r.remarques;
  const neuves = remarquesActives().filter(x => !remarquesVues.has(x.id));
  neuves.forEach(x => remarquesVues.add(x.id));
  $('#mr-liste').classList.toggle('mr-alerte-prof', remarquesActives().length > 0);
  if (REGARD) { if (choisi) choisirRegard(choisi); if (panneau === 'controle') dessinerPanneau(); return; }
  if (neuves.length) { toast('👩‍🏫 Ton professeur t’a laissé un message : regarde « 📋 Ma liste ».', true); if (panneau === 'controle') dessinerPanneau(); }
}
setInterval(lireRemarques, 30000);
// Rond rouge au-dessus de l'objet signalé par le professeur (16/12/2026) : il suit l'objet et disparaît quand l'objet change de pièce.
let texMarque = null;
const marquesProf = new Map(), boite = new THREE.Box3();
function texteMarque() {
  if (texMarque) return texMarque;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#d64545'; x.beginPath(); x.arc(64, 64, 58, 0, Math.PI * 2); x.fill(); x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
  x.fillStyle = '#fff'; x.font = 'bold 88px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('!', 64, 70);
  texMarque = new THREE.CanvasTexture(c); return texMarque;
}
function suivreMarquesProf(temps) {
  const voulus = new Set(etat ? remarquesActives().filter(r => r.type === 'objet').map(r => r.uid) : []);
  for (const [uid, sp] of marquesProf) if (!voulus.has(uid) || !objets3d.get(uid)) { scene.remove(sp); sp.material.dispose(); marquesProf.delete(uid); }
  for (const uid of voulus) {
    const g = objets3d.get(uid); if (!g) continue;
    let sp = marquesProf.get(uid);
    if (!sp) { sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: texteMarque(), depthTest: false, transparent: true })); sp.renderOrder = 999; sp.scale.set(.85, .85, 1); sp.name = 'Signalé par le professeur'; scene.add(sp); marquesProf.set(uid, sp); }
    sp.visible = g.visible;
    // Relecture Codex : la boîte de l'objet n'est recalculée que si l'objet a changé ou tous les 0,3 s (PC modestes).
    const u = sp.userData; if (u.g !== g || temps - (u.t || 0) > .3 || choisi?.uid === uid) { boite.setFromObject(g); u.g = g; u.t = temps; u.c = [(boite.min.x + boite.max.x) / 2, boite.max.y, (boite.min.z + boite.max.z) / 2]; }
    sp.position.set(u.c[0], u.c[1] + .6 + (animations ? Math.sin(temps * 3) * .08 : 0), u.c[2]);
  }
}
function htmlNom() {
  return `<h2>Mon enseigne</h2><div class="mr-form"><label for="mr-in-nom">Le nom de mon restaurant</label><input id="mr-in-nom" maxlength="22" value="${esc(etat.nom)}" placeholder="Chez Toque">
   <label>Le genre de restaurant</label><div class="mr-onglets">${E.TYPES_RESTAURANT.map(t => `<button data-genre="${t.id}" class="${etat.genre === t.id ? 'actif' : ''}">${t.icone} ${esc(t.nom)}</button>`).join('')}</div>
   <button class="mr-btn mr-vert" data-nommer style="margin-top:.6rem;width:100%">Poser l’enseigne</button><p class="mr-sous" style="margin-top:.6rem">Pas de vrai prénom ni de nom de famille.</p></div>`;
}
$('#mr-panneau').addEventListener('click', ev => {
  const t = ev.target.closest('button'); if (!t) return; const d = t.dataset;
  if (panneau === 'equipe' && !t.classList.contains('mr-son')) { if (vie.clicEquipe(t)) dessinerPanneau(); return; }
  if (panneau === 'missions' && !t.classList.contains('mr-son')) { if (missions.clic(t, $('#mr-panneau-contenu'))) dessinerPanneau(); return; }
  if (d.magasin) { magasinOuvert = d.magasin; dessinerPanneau(); }
  else if (d.rue !== undefined) { magasinOuvert = null; dessinerPanneau(); }
  else if (d.acheter) acheter(d.acheter);
  else if (d.fiche) ouvrirFiche(d.fiche);
  else if (d.poser) commencerPose(etat.objets.find(o => o.uid === d.poser));
  else if (d.ouvrir) ouvrirPanneau(d.ouvrir);
  else if (d.zl) { zoneListe = d.zl; dessinerPanneau(); }
  else if (d.remlu) { etat.remarquesLues = [...(etat.remarquesLues || []), d.remlu]; enregistrer(); $('#mr-liste').classList.toggle('mr-alerte-prof', remarquesActives().length > 0); dessinerPanneau(); }
  else if (d.boutique) { magasinOuvert = d.boutique; ouvrirPanneau('magasins'); }
  else if (d.cuisiner) cuisiner(d.cuisiner);
  else if (d.piece) { pieceDeco = d.piece; dessinerPanneau(); }
  else if (d.sol) choisirSol(d.sol);
  else if (d.peinture) choisirPeinture(d.peinture);
  else if (d.agrandir) agrandir(d.agrandir);
  else if (d.genre) { etat.genre = d.genre; dessinerPanneau(); }
  else if (d.inspection !== undefined) inspection();
  else if (d.nommer !== undefined) { etat.nom = $('#mr-in-nom').value.trim().slice(0, 22); nommer(); enregistrer(); verifierObjectifs(); fermerPanneau();
    const ob = E.OBJECTIFS.find(o => !etat.objectifs[o.id]);
    message(`<h2>🪧 Enseigne posée !</h2><p>« ${esc(etat.nom || 'Mon restaurant')} » est écrit sur ton enseigne.</p>${ob ? `<p><b>Ta prochaine étape :</b> ${esc(ob.texte)}</p><div class="mr-haut"><button class="mr-btn mr-vert" data-fermer data-suite="${ob.action}">${esc(ob.bouton)}</button><button class="mr-btn mr-gris" data-fermer>Plus tard</button></div>` : ''}`); }
});
function texteLimite(it, L) {
  return L.seul ? `✋ ${esc(it.name)} : un seul exemplaire, et tu l'as déjà. Pose-le dans la bonne pièce (📦 Mon stock).`
    : `✋ ${esc(it.name)} : ${L.max} au maximum (un par pièce où ta liste le demande), et tu les as déjà. À toi de trouver où les poser (📦 Mon stock).`;
}
function acheter(type, n = 1) {
  const it = BY_ID[type];
  const L = LP.limite(type, etat.objets, BY_ID);
  if (L && L.reste <= 0) { message(`<h2>✋ Tu en as assez</h2><p>${texteLimite(it, L)}</p>`); return; }
  if (L) n = Math.min(n, L.reste);
  if (!debloque(it)) { message(`<h2>🔒 Pas encore débloqué</h2><p>${esc(it.name)} se débloque à <b>${E.seuil(it)} étoiles</b>. Tu en as <b>${mesEtoiles()}</b>.</p><p>Fais des exercices pour gagner des étoiles ⭐.</p><div class="mr-haut"><button class="mr-btn mr-or" data-fermer onclick="document.querySelector('#mr-gagner').click()">🎓 Gagner des étoiles</button><button class="mr-btn mr-gris" data-fermer>Plus tard</button></div>`); return; }
  const p = 0;
  let premier = null;
  for (let i = 0; i < n; i++) {
    const o = { uid: 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5) + i, type, x: 0, z: 0, r: 0, y: null, piece: null, place: false, prix: p };
    etat.objets.push(o); etat.stats.achats++; if (!premier) premier = o;
  }
  enregistrer(); verifierObjectifs(); majStock();
  if (n > 1) toast(`🛒 ${n} × ${esc(it.name)} : dans ton stock. Pose le premier.`);
  dire(it.name); commencerPose(premier);
}
function choisirSol(id) {
  const s = E.SOLS.find(x => x.id === id), a = s.prix === 0 || etat.solsAchetes.includes(id);
  if (!a) etat.solsAchetes.push(id);
  etat.sols[pieceDeco] = id; etat.stats.deco++; construireBatiment(); enregistrer(); verifierObjectifs(); dessinerPanneau();
}
function choisirPeinture(id) {
  const s = E.PEINTURES.find(x => x.id === id);
  if (!etat.peinturesAchetees.includes(id)) etat.peinturesAchetees.push(id);
  etat.mur = id; batiment.userData.peindre(s.c); etat.stats.deco++; enregistrer(); verifierObjectifs(); dessinerPanneau();
}
function agrandir(id) {
  const a = E.AGRANDISSEMENTS.find(x => x.id === id);
  if (!S.CODES_ESSAI.includes(code) && mesEtoiles() < a.etoiles) { toast(`⭐ Il faut ${a.etoiles} étoiles : fais des exercices pour en gagner.`); return; }
  etat.agrandi.push(id); construireBatiment(); majAller(); enregistrer(); verifierObjectifs(); dessinerPanneau();
  toast('⛱️ ' + esc(a.nom) + ' est ouverte !', true);
}
function majStock() { const n = etat.objets.filter(o => !o.place).length, i = $('#mr-nb-stock'); i.hidden = !n; i.textContent = n; if (panneau === 'stock') dessinerPanneau(); }

// ───────────────────────── Ma carte : cuisiner des plats ─────────────────────────
const melanger = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const articleNomme = nom => EN_VENTE.find(it => it.name === nom);
const aDansCuisine = nom => etat.objets.some(o => o.place && o.piece === 'cuisine' && BY_ID[o.type]?.name === nom);
const besoinOk = r => !r.besoin || E.CONTROLES.find(c => c.id === r.besoin).test(etat.objets, etat);
function htmlCarte() {
  const n = Object.keys(etat.carte || {}).length;
  return `<h2>${son('Ma carte. Pour cuisiner un plat, pose le matériel dans ta cuisine, puis remets les étapes dans l’ordre.')}📜 Ma carte</h2>
   <p class="mr-sous">${n} plat${n > 1 ? 's' : ''} à la carte. Chaque plat réussi : <b>+${E.enEtoiles(E.GAINS.exoPremier)} ⭐</b>, et les clients sont plus contents pendant le service.</p><div class="mr-liste">` +
   RECETTES.map(r => {
     const fait = etat.carte?.[r.id], manque = r.materiel.filter(m => !aDansCuisine(m)), bOk = besoinOk(r);
     const besoin = r.besoin ? E.CONTROLES.find(c => c.id === r.besoin) : null;
     return `<div class="mr-plat ${fait ? 'ok' : ''}"><div class="tete"><span class="emoji">${r.emoji}</span><div><small>${esc(r.sorte)}</small><b>${esc(r.nom)}</b></div>${son(r.sorte + ' : ' + r.nom)}${fait ? '<span class="mr-badge">✅ À la carte</span>' : ''}</div>
      <div class="mr-materiel">${r.materiel.map(m => { const ok = aDansCuisine(m), it = articleNomme(m); return `<span class="${ok ? 'ok' : ''}">${ok ? '✅' : '⬜'} ${esc(m)}${!ok && it ? ` <button class="mr-mini" data-boutique="${E.magasinDe(it)}" title="Aller au magasin">🛍️</button>` : ''}</span>`; }).join('')}${besoin ? `<span class="${bOk ? 'ok' : ''}">${bOk ? '✅' : '⬜'} ${esc(besoin.aide)}</span>` : ''}</div>
      ${manque.length || !bOk ? `<p class="mr-sous" style="margin:.3rem 0 0">Pose ce matériel dans la <b>cuisine</b> pour cuisiner ce plat.</p>` : `<button class="mr-btn mr-or" data-cuisiner="${r.id}">👩‍🍳 ${fait ? 'Cuisiner encore' : 'Cuisiner ce plat'}</button>`}</div>`;
   }).join('') + '</div>';
}
let cuisine = null;
function cuisiner(id) {
  const r = RECETTES.find(x => x.id === id);
  cuisine = { r, faites: [], melange: melanger(r.etapes.map((t, i) => ({ t, i }))), erreurs: 0, phase: 'etapes' };
  dessinerCuisine();
}
function dessinerCuisine() {
  const { r, faites, melange, phase } = cuisine;
  const d = $('#mr-message'); d.classList.add('mr-large');
  if (phase === 'etapes') {
    message(`<div class="mr-cuisine"><h2>${son('Remets les étapes dans l’ordre. Touche d’abord ce qu’on fait en premier.')}${r.emoji} ${esc(r.nom)}</h2>
     <p class="mr-sous">Touche les étapes <b>dans l’ordre</b>. Pas de chrono.</p>
     <div class="mr-recette">${r.etapes.map((t, i) => `<div class="${i < faites.length ? 'fait' : ''}"><span>${i + 1}</span>${i < faites.length ? esc(t) : '…'}</div>`).join('')}</div>
     <div class="mr-choix">${melange.filter(x => !faites.includes(x.i)).map(x => `<div style="display:flex;gap:.4rem;align-items:center"><button class="mr-btn" style="flex:1" data-etape="${x.i}">${esc(x.t)}</button>${son(x.t)}</div>`).join('')}</div>
     <p class="mr-retour" id="mr-cuisine-retour"></p></div>`);
  } else if (phase === 'question') {
    const q = r.question; cuisine.choix = melanger(q.choix.map((t, i) => ({ t, bon: i === 0 })));
    message(`<div class="mr-cuisine"><h2>${son(q.texte)}${r.emoji} ${esc(q.texte)}</h2>
     <div class="mr-choix">${cuisine.choix.map((c, i) => `<div style="display:flex;gap:.4rem;align-items:center"><button class="mr-btn" style="flex:1" data-tech="${i}">${esc(c.t)}</button>${son(c.t)}</div>`).join('')}</div>
     <p class="mr-retour" id="mr-cuisine-retour"></p></div>`);
  } else {
    message(`<div class="mr-cuisine" style="text-align:center"><p style="font-size:3.4rem;margin:.2rem">${r.emoji}</p><h2>${son(r.nom + ' : réussi ! ' + r.question.explication)}Plat réussi : ${esc(r.nom)} !</h2>
     <p class="mr-retenir">${esc(r.question.explication)}</p><p>Il est sur ta carte : les clients vont le commander.</p>
     <div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-fermer>Super !</button></div></div>`);
  }
}
$('#mr-message-contenu').addEventListener('click', ev => {
  if (!cuisine) return;
  const e = ev.target.closest('[data-etape]'), t = ev.target.closest('[data-tech]'), ret = $('#mr-cuisine-retour');
  if (e && cuisine.phase === 'etapes') {
    const i = +e.dataset.etape, attendu = cuisine.faites.length;
    if (i === attendu) { cuisine.faites.push(i); dire(cuisine.r.etapes[i]); dessinerCuisine(); if (cuisine.faites.length === cuisine.r.etapes.length) { const tentative = cuisine; tentative.phase = 'attente'; setTimeout(() => { if (cuisine === tentative && $('#mr-message').open) { tentative.phase = 'question'; dessinerCuisine(); } }, 900); } }
    else { cuisine.erreurs++; e.classList.add('faux'); setTimeout(() => e.classList.remove('faux'), 600); ret.textContent = attendu === 0 ? 'Pas encore. En cuisine, qu’est-ce qu’on fait toujours en premier ?' : 'Pas encore : quelle étape vient juste après « ' + cuisine.r.etapes[attendu - 1] + ' » ?'; dire(ret.textContent); }
  }
  if (t) {
    const c = cuisine.choix[+t.dataset.tech];
    if (cuisine.phase !== 'question') return;
    if (c.bon) { t.classList.add('bon'); cuisine.phase = 'fini'; document.querySelectorAll('[data-tech]').forEach(b => b.disabled = true); const tentative = cuisine; recompenserPlat(tentative.r); setTimeout(() => { if (cuisine === tentative && $('#mr-message').open) dessinerCuisine(); }, 800); }
    else { t.classList.add('faux'); t.disabled = true; cuisine.erreurs++; ret.textContent = 'Pas tout à fait. Réessaie.'; dire('Pas tout à fait. Réessaie.'); }
  }
});
$('#mr-message').addEventListener('close', () => { cuisine = null; $('#mr-message').classList.remove('mr-large'); if (panneau === 'carte') dessinerPanneau(); });
function recompenserPlat(r) {
  etat.carte = etat.carte || {}; const f = etat.carte[r.id], j = aujourdhui();
  if (!f) { etat.carte[r.id] = { n: 1, jour: j }; gagner(E.GAINS.exoPremier, 'Nouveau plat à la carte : ' + r.nom, 'carte:' + r.id); }
  else if (f.jour !== j) { f.n++; f.jour = j; gagner(E.GAINS.exoRefait, 'Plat cuisiné : ' + r.nom, 'carte:' + r.id + ':' + j); }
  else { f.n++; enregistrer(); }
  verifierObjectifs();
}

// ───────────────────────── Contrôle, étoiles, guide ─────────────────────────
function verifierControles() {
  for (const c of E.CONTROLES) if (c.test(etat.objets, etat) && !etat.controles[c.id]) { etat.controles[c.id] = aujourdhui(); toast(`🏅 Badge : ${esc(c.titre)}`); gagner(E.GAINS.controle, 'Contrôle : ' + c.titre, 'controle:' + c.id); }
  majEtoiles(); majVerrous(); if (panneau === 'controle' || panneau === 'agrandir') dessinerPanneau();
  if (O.autorise(etat) !== dernierOuvert) majPanneaux();
}
function majEtoiles() { missions.majNiveau(); majBourse(); } // l'ancienne note du restaurant (★★★☆☆) est retirée : les étoiles sont celles gagnées (Brahim, 14/12/2026)
let dernierObjectif = null;
function verifierObjectifs() {
  if (!etat.ouvertureMateriel && O.bilan(etat.objets, etat).manquent.every(m => m.z.id === 'equipe')) etat.ouvertureMateriel = aujourdhui();
  for (const ob of E.OBJECTIFS) {
    if (etat.objectifs[ob.id]) continue;
    if (ob.test(etat)) { etat.objectifs[ob.id] = aujourdhui(); gagner(E.GAINS.objectif, 'Étape réussie : ' + ob.texte, 'objectif:' + ob.id); return; }
    break;
  }
  majGuide();
}
function majGuide() {
  const ob = E.OBJECTIFS.find(o => !etat.objectifs[o.id]);
  const g = $('#mr-guide');
  if (!ob) { const jourFait = etat.missions?.['jour-' + aujourdhui()];
    g.innerHTML = jourFait ? `<span class="chef">👩‍🍳</span><div class="txt"><small>Bravo !</small><b>Ton restaurant grandit. Continue à apprendre et à décorer.</b></div><button class="mr-btn mr-or" data-guide="gagner">🎓 Gagner des étoiles</button>`
      : `<span class="chef">📅</span><div class="txt"><small>Aujourd’hui</small><b>La mission du jour t’attend.</b></div><button class="mr-btn mr-brique" data-guide="missions">📋 Missions</button>`; return; }
  g.innerHTML = `<span class="chef">👩‍🍳</span><div class="txt"><small>Ma prochaine étape · +${E.enEtoiles(E.GAINS.objectif)} ⭐</small><b>${esc(ob.texte)}</b></div>${son(ob.texte)}<button class="mr-btn mr-brique" data-guide="${ob.action}">${esc(ob.bouton)}</button>`;
  if (ob.id !== dernierObjectif && dernierObjectif !== null && window.CDO_REGLAGES?.parlerRetours) dire(ob.texte);
  dernierObjectif = ob.id;
}
$('#mr-guide').addEventListener('click', ev => {
  const a = ev.target.closest('[data-guide]')?.dataset.guide; if (a) actionGuide(a);
});
function actionGuide(a) {
  if (a === 'gagner') ouvrirGagner(); else if (a === 'service') ouvrirRestaurant(); else if (a === 'inspection') inspection(); else ouvrirPanneau(a);
}
// Ouvrir le restaurant : seulement avec l'autorisation donnée par l'inspecteur (scénario 1).
function ouvrirRestaurant() {
  if (O.autorise(etat)) { vie.ouvrir(); return; }
  if (O.m1Validee(etat)) {
    const reste = O.ZONE_EQUIPE.points.filter(p => !p.test(etat.objets, etat));
    message(`<h2>${son('Mission 1 validée. Avant d’ouvrir, il te faut ton équipe : c’est la mission 2.')}👩‍🍳 Mission 2 : ton équipe</h2>
     <p>Ton restaurant est équipé. Avant d’accueillir les clients, il te faut ton équipe :</p>
     <ul class="mr-manques">${reste.map(p => `<li>${esc(p.titre)} — <small>${esc(p.aide)}</small></li>`).join('')}</ul>
     <div class="mr-haut"><button class="mr-btn mr-brique" data-fermer data-suite="equipe">👩‍🍳 Mon équipe</button><button class="mr-btn mr-gris" data-fermer>Fermer</button></div>`);
    return;
  }
  const b = O.bilan(etat.objets, etat);
  message(`<h2>${son('Ton restaurant n’est pas encore prêt à ouvrir.')}🚧 Pas encore prêt à ouvrir</h2>
   <p>Le restaurant ouvre quand l’inspecteur a validé la mission 1. ${b.manquent.length ? `Il manque encore <b>${b.manquent.length}</b> point${b.manquent.length > 1 ? 's' : ''} obligatoire${b.manquent.length > 1 ? 's' : ''} :` : 'Tout semble prêt : demande la visite !'}</p>
   ${b.manquent.length ? `<ul class="mr-manques">${b.manquent.slice(0, 8).map(m => `<li>${m.z.emoji} ${esc(m.p.titre)} — <small>${esc(m.p.aide)}</small></li>`).join('')}</ul>` : ''}
   <div class="mr-haut"><button class="mr-btn mr-brique" data-fermer data-suite="controle">📋 Ma liste</button>${b.manquent.length ? '' : '<button class="mr-btn mr-vert" data-fermer data-suite="inspection">🕵️ La visite</button>'}<button class="mr-btn mr-gris" data-fermer>Fermer</button></div>`);
}
// ── Mission 1 : une question simple après chaque gros équipement installé (Brahim, 14/12/2026) ──
const POINTS_M1 = Object.fromEntries(O.ZONES.flatMap(z => z.points.map(p => [p.id, p])));
let questionEnCours = null, apresQuestions = null;
function questionAttendue() { if (!etat) return null; etat.questionsM1 = etat.questionsM1 || {}; return QUESTIONS_M1.find(x => !etat.questionsM1[x.point] && POINTS_M1[x.point]?.test(etat.objets, etat)) || null; }
function poserQuestionM1(ensuite) {
  const x = questionAttendue();
  if (!x || $('#mr-message').open || pose || vie.enService() || missions.enMission()) { if (ensuite) ensuite(); return; }
  const ordre = x.r.map((t, i) => ({ t, i })).sort(() => Math.random() - .5);
  questionEnCours = x; apresQuestions = ensuite || null;
  message(`<div class="mr-question"><p class="mr-sous">❓ Une question sur ${esc(x.objet.charAt(0).toLowerCase() + x.objet.slice(1))} · bonne réponse : +1 ⭐</p>
    <h2>${son(x.q + ' ' + ordre.map(o => o.t).join('. Ou : '))}${esc(x.q)}</h2>
    <div class="mr-choix">${ordre.map(o => `<button class="mr-btn mr-gris" data-qm1="${o.i}">${esc(o.t)}</button>`).join('')}</div></div>`);
}
$('#mr-message').addEventListener('click', e => {
  if (e.target.closest('[data-qm1-suite]')) { $('#mr-message').close(); const f = apresQuestions; apresQuestions = null; setTimeout(() => poserQuestionM1(f), 50); return; }
  const b = e.target.closest('[data-qm1]'); if (!b || !questionEnCours) return;
  const x = questionEnCours; questionEnCours = null;
  const ok = b.dataset.qm1 === '0';
  etat.questionsM1[x.point] = { ok, date: aujourdhui() };
  message(`<h2>${son((ok ? 'Bravo ! ' : 'Pas tout à fait. ') + 'La bonne réponse : ' + x.r[0])}${ok ? '✅ Bravo !' : '❌ Pas tout à fait'}</h2><p>La bonne réponse : <b>${esc(x.r[0])}</b>.</p>
    <div class="mr-haut" style="justify-content:flex-end"><button class="mr-btn mr-vert" data-qm1-suite>Continuer →</button></div>`);
  if (ok) gagner(E.POINTS_PAR_ETOILE, 'Bonne réponse : ' + x.objet, 'qm1:' + x.point); else enregistrer();
});
// La visite d'inspection : l'inspecteur passe dans chaque pièce et regarde ce qui est en place.
let visite = null;
function inspection() {
  if (vie.enService() || missions.enMission()) { toast('Ferme d’abord le restaurant ou finis ta mission.'); return; }
  fermerPanneau();
  if ($('#mr-message').open) $('#mr-message').close();
  poserQuestionM1(lancerVisite);
}
function lancerVisite() {
  visite = { i: 0, b: O.bilan(etat.objets, etat) };
  etat.ouverture = etat.ouverture || { autorisee: null, visites: 0 }; etat.ouverture.visites = (etat.ouverture.visites || 0) + 1;
  etapeVisite();
}
function etapeVisite() {
  const { b } = visite, r = b.res[visite.i];
  if (!r) return finVisite();
  const piece = E.PIECES.find(p => p.id === r.z.piece); if (piece) viser((piece.x0 + piece.x1) / 2, (piece.z0 + piece.z1) / 2);
  const manque = r.pts.filter(x => x.p.obligatoire && !x.ok).length;
  // Les objets qui font réussir ce point : ceux sans lesquels le point ne serait plus réussi.
  const vus = p => { const types = [...new Set(etat.objets.filter(o => o.place).map(o => o.type))].filter(t => !p.test(etat.objets.filter(o => o.type !== t), etat));
    return types.slice(0, 3).map(t => `<img data-vig="${t}" alt="${esc(BY_ID[t]?.name || '')}" title="${esc(BY_ID[t]?.name || '')}">`).join(''); };
  const phrase = manque ? `Dans ${r.z.nom.toLowerCase()}, il manque ${manque} point${manque > 1 ? 's' : ''} obligatoire${manque > 1 ? 's' : ''}.` : `${r.z.nom} : c’est conforme.`;
  message(`<div class="mr-visite"><div class="mr-chaine">${b.res.map((x, k) => `<span class="${k < visite.i ? 'fait' : k === visite.i ? 'ici' : ''}">${x.z.emoji}</span>`).join('<i>→</i>')}</div>
    <h2>${son('L’inspecteur visite ' + r.z.nom + '. ' + phrase)}🕵️ L’inspecteur visite : ${esc(r.z.nom)}</h2>
    <div class="mr-liste">${r.pts.map(({ p, ok }) => `<div class="mr-carte ${ok ? 'ok' : p.obligatoire ? 'ko' : ''}"><div class="txt"><b>${ok ? '✅' : p.obligatoire ? '❌' : '☆'} ${esc(p.titre)}</b><small>${ok ? esc(p.regle) : esc(p.aide)}</small></div><div class="mr-vus">${ok ? vus(p) : ''}</div></div>`).join('')}</div>
    <p class="mr-inspecteur">« ${esc(phrase)} »</p>
    <div class="mr-haut" style="justify-content:flex-end"><button class="mr-btn mr-vert" data-visite-suite>${visite.i < b.res.length - 1 ? 'Pièce suivante →' : 'Voir la décision →'}</button></div></div>`);
  remplirVignettes($('#mr-message-contenu'));
}
function finVisite() {
  const { b } = visite; visite = null;
  if (!b.manquent.length) {
    let note = etat.ouverture.note, neuve = false;
    if (!etat.ouverture.autorisee) {
      etat.ouverture.autorisee = aujourdhui(); neuve = true;
      note = etat.ouverture.note = { ...noteMission1(etat, (etat.ouverture.visites || 1) === 1), date: aujourdhui() };
      gagner(note.total * E.POINTS_PAR_ETOILE, `Mission 1 validée : ${note.total} étoile${note.total > 1 ? 's' : ''} sur 5`, 'mission1');
    }
    majPanneaux(); majVerrous(); enregistrer(); verifierObjectifs();
    const ligne = (ok, n, t) => `<li>${ok ? '⭐'.repeat(n) : '☆'.repeat(n)} ${t}</li>`;
    message(`<div class="mr-certificat"><h2>${son('Mission d’installation validée. ' + (note ? 'Ta note : ' + note.total + ' étoiles sur 5.' : '') + ' Prochaine étape : recruter ton équipe.')}📜 Mission d’installation validée</h2>
      <p>L’inspecteur a vérifié chaque pièce de <b>« ${esc(etat.nom || 'Mon restaurant')} »</b> : tout le matériel obligatoire est en place.</p><p class="tampon">MISSION 1 VALIDÉE</p>
      ${note ? `<p style="font-size:1.4rem;text-align:center;margin:.3rem 0"><b>${'⭐'.repeat(note.total)}${'☆'.repeat(5 - note.total)}</b> ${note.total} / 5</p>
      <ul class="mr-note">${ligne(note.complet, 1, 'Le restaurant est complet.')}${ligne(note.visite, 1, note.visite ? 'Tout était bien placé dès la première visite.' : 'Il a fallu corriger après la première visite.')}${ligne(note.questions, 2, `Questions sur le matériel : ${note.justes} bonne${note.justes > 1 ? 's' : ''} réponse${note.justes > 1 ? 's' : ''} sur 10.`)}${ligne(note.exos, 1, `Exercices réussis : ${note.nbExos} (il en faut 3).`)}</ul>` : ''}
      ${neuve ? '' : '<p class="mr-sous">Ton restaurant est de nouveau en ordre.</p>'}
      <p class="mr-sous">Ce n’est pas une autorisation officielle : c’est la validation de ta mission dans le jeu. Prochaine étape : la mission 2, ton équipe.</p>
      <div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-fermer data-suite="equipe">👩‍🍳 Mission 2 : mon équipe</button></div></div>`);
  } else {
    enregistrer();
    message(`<h2>${son('Il faut corriger ' + b.manquent.length + ' points pour valider la mission.')}📝 Mission pas encore validée : à corriger</h2>
      <p>L’inspecteur reviendra quand tout sera corrigé. Voici ce qu’il demande :</p>
      <ul class="mr-manques">${b.manquent.map(m => `<li>${m.z.emoji} <b>${esc(m.p.titre)}</b> — ${esc(m.p.aide)}</li>`).join('')}</ul>
      <div class="mr-haut"><button class="mr-btn mr-brique" data-fermer data-suite="controle">📋 Ma liste</button><button class="mr-btn mr-gris" data-fermer>Fermer</button></div>`);
  }
}
$('#mr-message').addEventListener('click', e => { if (e.target.closest('[data-visite-suite]') && visite) { visite.i++; etapeVisite(); } });

// ───────────────────────── Gagner des étoiles ─────────────────────────
const fen = $('#mr-gagner-fenetre'), fc = $('#mr-gagner-contenu');
let ongletGagner = 'ecole';
function seances() { return (window.CDO_SEANCES || []).filter(s => Array.isArray(s.exercices) && s.exercices.some(b => window.CDO_EX?.TYPES[b.type])).sort((a, b) => (a.numero ?? 0) - (b.numero ?? 0)); }
function ouvrirGagner(onglet) { if (!etat || verrouCle1('gagner')) return; if (onglet) ongletGagner = onglet; dessinerGagner(); if (!fen.open) fen.showModal(); }
$('#mr-gagner').onclick = () => ouvrirGagner();
fen.addEventListener('close', () => { window.CDO_AUDIO?.arreter?.(); majGuide(); });
function enteteGagner(titre, retour) {
  return `<div class="mr-haut">${retour ? `<button class="mr-btn mr-gris" data-g="${retour}">← Retour</button>` : ''}<h2>${titre}</h2><div class="mr-bourse" style="font-size:1.1rem;min-width:0"><span>⭐</span><b>${fmt(mesEtoiles())}</b></div><button class="mr-btn mr-rond mr-gris" data-g="fermer" aria-label="Fermer">✕</button></div>`;
}
function dessinerGagner() {
  const onglets = `<div class="mr-onglets">${[['ecole', '🏫 L’École du chef'], ['exos', '📚 Exercices du cours'], ['quiz', '🔎 Quiz des équipements'], ['p3d', '🧊 Mes parcours 3D']].map(([k, t]) => `<button data-g="onglet:${k}" class="${ongletGagner === k ? 'actif' : ''}">${t}</button>`).join('')}</div>`;
  let corps = '';
  if (ongletGagner === 'ecole') corps = ecole.accueil();
  if (ongletGagner === 'exos') {
    corps = `<p class="mr-sous">${son('Choisis un exercice. La première réussite rapporte 3 étoiles. Commence par les exercices à une étoile : ce sont les plus faciles.')}Première réussite : <b>+${E.enEtoiles(E.GAINS.exoPremier)} ⭐</b>. Refait un autre jour : <b>+${E.enEtoiles(E.GAINS.exoRefait)} ⭐</b>. ★ = facile.</p>` +
     seances().map(s => {
       const exos = s.exercices.map((b, i) => ({ b, i })).filter(x => window.CDO_EX.TYPES[x.b.type]).sort((x, y) => (E.DIFFICULTE[x.b.type] || 2) - (E.DIFFICULTE[y.b.type] || 2));
       return `<div class="mr-seance"><h3>Séance ${s.numero ?? ''} · ${esc(s.titre)}</h3><button class="mr-btn mr-gris" data-g="cours:${s.id}">📖 Revoir le cours</button></div><div class="mr-exos">` +
        exos.map(({ b, i }) => { const k = s.id + '#' + i, f = etat.exos[k], niv = E.DIFFICULTE[b.type] || 2, deja = f && f.jour === aujourdhui();
          return `<button class="mr-exo ${f ? 'fait' : ''}" data-g="exo:${s.id}:${i}"><b>${esc(b.titre || 'Exercice')}</b><div class="bas"><span class="mr-niveau">${'★'.repeat(niv)}${'☆'.repeat(3 - niv)}</span><span class="mr-gain">${f ? (deja ? '✅ fait aujourd’hui' : `✅ +${E.enEtoiles(E.GAINS.exoRefait)} ⭐`) : `+${E.enEtoiles(E.GAINS.exoPremier)} ⭐`}</span></div></button>`; }).join('') + '</div>';
     }).join('');
  }
  if (ongletGagner === 'quiz') {
    const j = etat.quiz.jours[aujourdhui()] || 0;
    corps = `<div class="mr-quiz"><p style="font-size:1.1rem">${son('Le quiz des équipements. Regarde l’objet et choisis son nom professionnel.')}Regarde l’objet et choisis son <b>nom professionnel</b>.</p><p class="mr-sous">5 questions. +${E.enEtoiles(E.GAINS.quizBonne)} ⭐ par bonne réponse, +${E.enEtoiles(E.GAINS.quizParfait)} ⭐ si tout est juste. Manches récompensées aujourd’hui : ${j} / ${E.GAINS.quizParJour}.</p><button class="mr-btn mr-or" data-g="quiz-go" style="font-size:1.2rem;padding:.7rem 1.6rem">Commencer le quiz</button></div>`;
  }
  if (ongletGagner === 'p3d') {
    const notes = S.notesParcours3d(code);
    corps = `<p class="mr-sous">${son('Les parcours de Mon plateau 3D rapportent des étoiles une fois : une demi-étoile par point de la note sur vingt.')}Chaque parcours de « Mon plateau 3D » rapporte une fois : <b>${E.enEtoiles(E.GAINS.parcours3d)} ⭐ par point</b> de ta meilleure note.</p><div class="mr-liste">` +
     E.PARCOURS_3D.map(p => { const n = notes[p.id], pris = etat.bonus3d[p.id];
       return `<div class="mr-carte ${pris ? 'ok' : ''}"><div class="ico">🧊</div><div class="txt"><b>${esc(p.nom)}</b><small>${n != null ? 'Ma note : ' + n + ' / 20' : 'Pas encore fait sur cet ordinateur.'}</small></div>${pris ? `✅ +${E.enEtoiles(pris)} ⭐` : n != null ? `<button class="mr-btn mr-or" data-g="p3d:${p.id}">Récupérer +${E.enEtoiles(Math.round(n * E.GAINS.parcours3d))} ⭐</button>` : `<a class="mr-btn mr-gris" href="index.html#plateau" style="text-decoration:none;display:inline-flex;align-items:center">Y aller</a>`}</div>`; }).join('') + '</div>';
  }
  fc.innerHTML = enteteGagner('🎓 Gagner des étoiles') + onglets + corps;
}
const ecole = creerEcole({ fc, entete: enteteGagner, son, dire, esc, fmt, gagner, enregistrer: () => enregistrer(), etat: () => etat, vignettes: remplirVignettes });
function dessinerExo(sid, i) {
  const s = seances().find(x => x.id === sid), b = s.exercices[i];
  fc.innerHTML = enteteGagner(esc(s.titre), 'onglet:exos') +
   `<div class="mr-haut" style="margin-top:-.3rem"><span class="mr-sous" style="margin:0;flex:1">Tu bloques ? Relis le cours, puis réessaie : les essais sont illimités.</span><button class="mr-btn mr-gris" data-g="cours:${sid}:${i}">📖 Revoir le cours</button><a class="mr-btn mr-gris" target="_blank" rel="noopener" href="index.html#seance/${esc(sid)}/1" style="text-decoration:none;display:inline-flex;align-items:center">🌐 Le cours en ligne</a></div><div id="mr-zone-exo"></div>`;
  window.CDO_EX.rendre($('#mr-zone-exo'), b, { fini: () => recompenserExo(sid, i) });
}
function recompenserExo(sid, i) {
  const k = sid + '#' + i, f = etat.exos[k], j = aujourdhui();
  if (!f) { etat.exos[k] = { n: 1, jour: j }; gagner(E.GAINS.exoPremier, 'Exercice réussi !', 'exo:' + k); }
  else if (f.jour !== j) { f.n++; f.jour = j; gagner(E.GAINS.exoRefait, 'Exercice refait : bravo !', 'exo:' + k + ':' + j); }
  else { f.n++; enregistrer(); toast('✅ Bien joué ! Déjà récompensé aujourd’hui : reviens demain.'); }
  const z = $('#mr-zone-exo'); if (z) { const p = document.createElement('div'); p.className = 'mr-haut'; p.style.marginTop = '1rem'; p.innerHTML = `<button class="mr-btn mr-or" data-g="suivant:${sid}:${i}">Exercice suivant →</button><button class="mr-btn mr-gris" data-g="fermer">🏠 Retour au restaurant</button>`; z.after(p); }
}
function dessinerCours(sid, retourExo) {
  const s = seances().find(x => x.id === sid) || (window.CDO_SEANCES || []).find(x => x.id === sid);
  const cartes = (s.decouvrir || []).map(c => `<figure>${c.image ? `<img src="${esc(c.image)}" alt="">` : ''}<figcaption><b>${esc(c.titre || '')}</b> ${son([c.titre, c.texte].filter(Boolean).join('. '))}<br><small>${esc(c.texte || '')}</small></figcaption></figure>`).join('');
  fc.innerHTML = enteteGagner('📖 ' + esc(s.titre), retourExo != null ? `exo:${sid}:${retourExo}` : 'onglet:exos') +
   (s.objectif ? `<p class="mr-sous">${son(s.objectif)}${esc(s.objectif)}</p>` : '') + `<div class="mr-cours">${cartes}</div>` +
   (s.retenir ? `<div class="mr-retenir">${son(s.retenir)} À retenir : ${esc(s.retenir)}</div>` : '') +
   `<p><a href="index.html#seance/${esc(sid)}/1" target="_blank" rel="noopener">🌐 Ouvrir toute la séance sur mapse.fr</a></p>`;
}
// Quiz : 5 objets, 3 noms possibles, de préférence du même magasin.
let quiz = null;
function nouveauQuiz() {
  const pool = EN_VENTE.filter(it => !/—/.test(it.name)), tirer = a => a[Math.floor(Math.random() * a.length)];
  const qs = [], vus = new Set();
  while (qs.length < 5) {
    const it = tirer(pool); if (vus.has(it.name)) continue; vus.add(it.name);
    const memes = pool.filter(x => x.name !== it.name && E.magasinDe(x) === E.magasinDe(it)), autres = pool.filter(x => x.name !== it.name);
    const faux = new Set(); while (faux.size < 2) faux.add(tirer(memes.length >= 2 && faux.size < memes.length ? memes : autres).name);
    qs.push({ it, choix: [it.name, ...faux].sort(() => Math.random() - .5), rep: null });
  }
  quiz = { qs, i: 0, bonnes: 0 }; dessinerQuiz();
}
function dessinerQuiz() {
  const q = quiz.qs[quiz.i];
  fc.innerHTML = enteteGagner('🔎 Quiz des équipements', 'onglet:quiz') + `<div class="mr-quiz"><div class="mr-progres">${quiz.qs.map((x, k) => `<i class="${x.rep == null ? '' : x.rep ? 'ok' : 'ko'}"></i>`).join('')}</div>
   <p style="font-size:1.1rem">${son('Comment s’appelle cet équipement ?')}Comment s’appelle cet équipement ?</p><div class="grande"><img data-vig="${q.it.id}" data-grand="1" alt="Équipement à reconnaître"></div>
   <div class="mr-choix">${q.choix.map(c => `<div style="display:flex;gap:.4rem;align-items:center"><button class="mr-btn" style="flex:1" data-g="rep:${esc(c)}">${esc(c)}</button>${son(c)}</div>`).join('')}</div></div>`;
  remplirVignettes(fc);
}
function repondre(c) {
  const q = quiz.qs[quiz.i]; if (q.rep != null) return; q.rep = c === q.it.name; if (q.rep) quiz.bonnes++;
  fc.querySelectorAll('[data-g^="rep:"]').forEach(b => { const v = b.dataset.g.slice(4); if (v === q.it.name) b.classList.add('bon'); else if (v === c) b.classList.add('faux'); b.disabled = true; });
  dire(q.rep ? 'Oui ! ' + q.it.name : 'C’est : ' + q.it.name);
  const cur = quiz; setTimeout(() => { if (quiz !== cur || !fen.open || !fc.querySelector('.mr-quiz [data-g^="rep:"]')) return; cur.i++; if (cur.i < cur.qs.length) dessinerQuiz(); else finirQuiz(); }, 1500);
}
function finirQuiz() {
  const j = aujourdhui(), n = etat.quiz.jours[j] || 0, b = quiz.bonnes; etat.quiz.total++;
  let gain = 0; if (n < E.GAINS.quizParJour) { gain = b * E.GAINS.quizBonne + (b === 5 ? E.GAINS.quizParfait : 0); etat.quiz.jours = { [j]: n + 1 }; }
  fc.innerHTML = enteteGagner('🔎 Quiz des équipements', 'onglet:quiz') + `<div class="mr-quiz"><p style="font-size:2.4rem;margin:.4rem">${b === 5 ? '🏆' : b >= 3 ? '👏' : '💪'}</p><h2>${b} bonne${b > 1 ? 's' : ''} réponse${b > 1 ? 's' : ''} sur 5</h2>
   <p>${gain ? `+${E.enEtoiles(gain)} ⭐` : n >= E.GAINS.quizParJour ? 'Les manches récompensées sont finies pour aujourd’hui : reviens demain !' : 'Réessaie pour gagner des étoiles.'}</p>
   <div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-or" data-g="quiz-go">Rejouer</button><button class="mr-btn mr-gris" data-g="fermer">🏠 Retour au restaurant</button></div></div>`;
  if (gain) gagner(gain, 'Quiz des équipements'); else enregistrer();
}
fc.addEventListener('click', ev => {
  const g = ev.target.closest('[data-g]')?.dataset.g; if (!g) return;
  const [a, x, y] = g.split(':');
  if (a === 'fermer') fen.close();
  else if (a === 'onglet') { ongletGagner = x; dessinerGagner(); }
  else if (a === 'exo') dessinerExo(x, +y);
  else if (a === 'cours') dessinerCours(x, y);
  else if (a === 'suivant') { const s = seances().find(z => z.id === x), ordre = s.exercices.map((b, i) => i).filter(i => window.CDO_EX.TYPES[s.exercices[i].type]); const k = ordre.indexOf(+y); if (k >= 0 && k < ordre.length - 1) dessinerExo(x, ordre[k + 1]); else { ongletGagner = 'exos'; dessinerGagner(); } }
  else if (a === 'quiz-go') nouveauQuiz();
  else if (a === 'rep') repondre(g.slice(4));
  else if (a === 'p3d') { const n = S.notesParcours3d(code)[x]; if (n != null && !etat.bonus3d[x]) { const v = Math.round(n * E.GAINS.parcours3d); etat.bonus3d[x] = v; gagner(v, 'Parcours 3D : ' + E.PARCOURS_3D.find(p => p.id === x).nom, 'p3d:' + x); dessinerGagner(); } }
});

// ───────────────────────── Aide ─────────────────────────
function aide() {
  message(`<h2>${son('Comment jouer. Tu es le chef-gérant : tu cuisines et tu diriges ton équipe. Un : équipe ton restaurant : pose le matériel dans chaque pièce et réponds aux questions. Deux : l’inspecteur valide ta mission. Trois : fais des exercices pour gagner des étoiles : elles débloquent du nouveau matériel. Quatre : embauche ton équipe, puis tu ouvres.')}Comment jouer ?</h2>
  <p class="mr-sous" style="text-align:center"><b>👩‍🍳 Tu es le chef-gérant : tu cuisines et tu diriges ton équipe.</b></p><div class="mr-etapes"><div><span>🛍️</span><b>Clé 1 · Je construis</b><br>Je choisis les sols, je prends le matériel au magasin et je le pose dans chaque pièce. Ma liste 📋 me guide. À la fin, je réponds aux questions et l’inspecteur valide.</div><div><span>🎓</span><b>${enConstruction() ? '🔒 ' : ''}2. J’apprends</b><br>Je fais des exercices : je gagne des étoiles ⭐. Elles débloquent du nouveau matériel.</div><div><span>🤝</span><b>${enConstruction() ? '🔒 ' : ''}3. J’embauche</b><br>Un commis de cuisine et un serveur : je les équipe et je les forme.</div><div><span>🕵️</span><b>${enConstruction() ? '🔒 ' : ''}4. J’ouvre</b><br>Mon restaurant est équipé et mon équipe est prête : j’accueille mes clients.</div></div>
  <p class="mr-sous">Je bloque sur un exercice ? « 📖 Revoir le cours », puis je réessaie. Je ne perds jamais mes étoiles. Tout est enregistré avec mon code.</p>
  <div class="mr-haut"><button class="mr-btn mr-vert" data-fermer>C’est compris</button></div>`);
}
$('#mr-aide').onclick = aide;

// ───────────────────────── Démarrage ─────────────────────────
function demanderCode() {
  $('#mr-chargement').textContent = '';
  message(`<div class="mr-code"><h2>Mon restaurant</h2><p>Entre ton code du chef-d’œuvre.</p><input id="mr-in-code" maxlength="8" autocomplete="off" aria-label="Mon code"><button class="mr-btn mr-vert" id="mr-ok-code" style="width:100%">Entrer</button><p class="mr-sous" id="mr-err-code"></p></div>`);
  const go = () => { const c = S.codeValide($('#mr-in-code').value); if (!c) { $('#mr-err-code').textContent = 'Ce code n’est pas reconnu.'; return; } S.ouvrirSession(c); $('#mr-message').close(); lancer(c); };
  $('#mr-ok-code').onclick = go; $('#mr-in-code').onkeydown = e => { if (e.key === 'Enter') go(); };
}
let horloge = new THREE.Clock();
function boucle() {
  requestAnimationFrame(boucle); controls.update(); hauteurs(); const dt = horloge.getDelta(); vie.tick(dt, horloge.elapsedTime); missions.tick(dt, horloge.elapsedTime); portes(dt); animerVille(dt); if (ciel && animations) ciel.animer(horloge.elapsedTime); if (remarquesProf.length || marquesProf.size) suivreMarquesProf(horloge.elapsedTime);
  if (choisi && objets3d.get(choisi.uid) && !glisse) cadrer(objets3d.get(choisi.uid));
  renderer.render(scene, camera);
}
// Premier lancement : choisir son restaurant parmi les modèles (self, cafétéria) (plan dessiné à partir des pièces).
function planSVG(m) {
  const xs = m.pieces.flatMap(p => [p.x0, p.x1]), zs = m.pieces.flatMap(p => [p.z0, p.z1]), x0 = Math.min(...xs), z0 = Math.min(...zs), w = Math.max(...xs) - x0, h = Math.max(...zs) - z0;
  const coul = { reserve: '#c9c4ba', legumerie: '#bcd9a2', cuisine: '#f1d9a8', plonge: '#a9d3d0', poubelles: '#9aa39a', salle: '#e8b48a', terrasse: '#cfe3b5', cour: '#d8d8d2', 'vestiaire-f': '#d8c4e6', 'vestiaire-h': '#d8c4e6', sas: '#f3eec8', entretien: '#c7d3e0', 'wc-f': '#b9cce8', 'wc-h': '#b9cce8' };
  return `<svg viewBox="${x0 - .3} ${z0 - .3} ${w + .6} ${h + .6}" class="mr-plan">${m.pieces.map(p => `<rect x="${p.x0}" y="${p.z0}" width="${p.x1 - p.x0}" height="${p.z1 - p.z0}" fill="${coul[p.id]}" stroke="#5b4a3a" stroke-width=".08" ${p.exterieur ? 'stroke-dasharray=".3 .2" opacity=".75"' : ''}/>`).join('')}</svg>`;
}
function choisirModele() {
  return new Promise(res => {
    const dessiner = () => message(`<h2>${son('Tu es le chef-gérant de ton restaurant : tu cuisines et tu diriges ton équipe. Choisis ton restaurant. Le self, ou la cafétéria. Les pièces sont déjà construites : à toi de les équiper.')}Choisis ton restaurant</h2><p class="mr-sous"><b>Tu es le chef-gérant de ton restaurant : tu cuisines et tu diriges ton équipe.</b> Les murs sont là, mais le restaurant est vide : à toi de l’équiper, d’embaucher et d’obtenir l’autorisation d’ouvrir.</p><p class="mr-sous">Les pièces sont déjà construites et bien rangées (marche en avant) : à toi de les équiper.</p><p class="mr-legende"><i style="background:#e8b48a"></i>Salle <i style="background:#f1d9a8"></i>Cuisine <i style="background:#c9c4ba"></i>Réserve <i style="background:#bcd9a2"></i>Légumerie <i style="background:#a9d3d0"></i>Plonge <i style="background:#9aa39a"></i>Local poubelles <i style="background:#d8c4e6"></i>Vestiaires <i style="background:#f3eec8"></i>Sas <i style="background:#c7d3e0"></i>Entretien <i style="background:#b9cce8"></i>Toilettes <i style="background:#d8d8d2"></i>Cour</p>
      <div class="mr-modeles">${E.MODELES.map(m => `<button class="mr-modele" data-modele="${m.id}"><span class="ico">${m.icone}</span><b>${esc(m.nom)}</b>${planSVG(m)}<small>${esc(m.texte)}</small></button>`).join('')}</div>`);
    const d = $('#mr-message'); let fait = false; d.classList.add('mr-large');
    const clic = ev => { const b = ev.target.closest('[data-modele]'); if (!b) return; ev.stopPropagation(); fait = true; $('#mr-message-contenu').removeEventListener('click', clic, true); d.removeEventListener('close', rouvre); d.classList.remove('mr-large'); d.close(); dire(E.MODELES.find(m => m.id === b.dataset.modele).nom); res(b.dataset.modele); };
    const rouvre = () => { if (!fait) setTimeout(dessiner, 50); };
    $('#mr-message-contenu').addEventListener('click', clic, true); d.addEventListener('close', rouvre);
    dessiner();
  });
}
// Mode regarder : lecture seule, relue toutes les 30 s ; la page du professeur peut demander une relecture des messages.
async function regarder(c) {
  code = c; $('#mr-chargement').hidden = true; statut('Lecture du restaurant de l’élève…');
  let affiche = false;
  // Relecture Codex : sans réseau au départ, on réessaie toutes les 30 s ; le restaurant s'affiche dès que la lecture réussit.
  const lire = async () => {
    const n = await S.lireEnLigne(c);
    if (!n.ok || !n.s) { if (!affiche) { $('#mr-chargement').hidden = false; $('#mr-chargement').textContent = n.ok ? 'Cet élève n’a pas encore commencé son restaurant.' : 'Pas de réseau : nouvel essai dans 30 secondes.'; } return; }
    if (!affiche) {
      affiche = true; $('#mr-chargement').hidden = true;
      etat = n.s; E.appliquerModele(etat.modele);
      construireBatiment(); toutAfficher(); vie.majEquipe(); majAller(); majBourse(); majEtoiles(); majStock(); majVerrous();
      redimensionner(); boucle(); statut('👁️ Restaurant de l’élève (lecture seule, mis à jour toutes les 30 s)');
      await lireRemarques(); return;
    }
    if (n.s.maj !== etat.maj) { const u = choisi?.uid; appliquerEtat(n.s); majVerrous(); const o = u && etat.objets.find(x => x.uid === u && x.place); if (o) choisirRegard(o); else deselectionner(); }
  };
  await lire(); setInterval(lire, 30000);
  addEventListener('message', ev => { if (ev.origin === location.origin && ev.source === parent && ev.data?.type === 'cdo-relire') lireRemarques(); });
}
async function demarrer(c) {
  code = c; $('#mr-chargement').hidden = true;
  // Audit Codex lot 32 (B2) : une sauvegarde illisible est mise de côté (jamais effacée sans copie), puis on reprend en ligne.
  const abimee = S.existeLocal(code) && !(etat = S.lireLocal(code));
  if (etat) S.retenirLecture(code, etat);
  else {
    let enLigneTrouve = null;
    if (S.enLigne(code)) {
      statut('Lecture de ton restaurant en ligne…');
      const r = await S.lireEnLigne(code);
      if (r.ok && r.s) { enLigneTrouve = r.s; S.ecrireBase(code, r.rev, r.s); }
    }
    if (abimee) message(`<h2>Sauvegarde abîmée</h2><p>La sauvegarde de ton restaurant sur cet ordinateur était abîmée. Une copie a été mise de côté pour ton professeur.</p><p>${enLigneTrouve ? 'Ton restaurant a été repris depuis la sauvegarde en ligne.' : 'Aucune sauvegarde en ligne n’a été trouvée : préviens ton professeur avant de recommencer.'}</p><div class="mr-haut"><button class="mr-btn mr-vert" data-fermer>D’accord</button></div>`);
    etat = enLigneTrouve || S.etatNeuf(code, await choisirModele());
    if (enLigneTrouve) S.ecrireLocal(code, etat);
  }
  E.appliquerModele(etat.modele);
  if (!etat.ouverture) etat.ouverture = { autorisee: null, visites: 0 };
  if (!etat.ouverture.autorisee && (etat.services?.total || 0) > 0) etat.ouverture.autorisee = 'avant'; // déjà ouvert avant le scénario 1
  // Liste enrichie du 15/12/2026 (31 points) : un élève déjà validé avec l'ancienne liste garde sa validation (relecture Codex, point 2).
  if (etat.ouverture.regles !== 2) { if (etat.ouverture.autorisee) etat.ouverture.ancienne = true; etat.ouverture.regles = 2; }
  construireBatiment(); toutAfficher(); vie.majEquipe(); majAller();
  majBourse(); majEtoiles(); majStock(); verifierObjectifs();
  redimensionner(); $('#mr-chargement').hidden = true; boucle();
  if (!etat.maj) { for (const c of E.CONTROLES) if (c.test(etat.objets, etat)) etat.controles[c.id] = 'depart'; etat.maj = new Date(0).toISOString(); S.ecrireLocal(code, etat); setTimeout(aide, 400); }
  if (S.enLigne(code)) { statut('Lecture de ton restaurant en ligne…'); await envoyer(true); } // I2 : on envoie aussi ce qui n'était pas encore parti
  else statut('Code d’essai : enregistré sur cet ordinateur seulement.');
  verifierControles(); lireRemarques();
  if (!enConstruction()) missions.lienRecu(); // clé 1 : pas de mission par un lien (relecture Codex, point 1)
}
function viser(x, z) { if (!mursBas) $('#mr-murs').click(); /* sinon un mur haut peut cacher le danger */ const c = new THREE.Vector3(x, 0, z), dir = camera.position.clone().sub(controls.target).normalize(); controls.target.copy(c); camera.position.copy(c).add(dir.multiplyScalar(10)); }
const vie = creerVie({ RECETTES, THREE, scene, camera, BY_ID, E, fabriquer, afficherObjet, gagner, toast, message, dire, son, esc, fmt, enregistrer, objets3d, aujourdhui, pieceA, empreinte, viser,
  etat: () => etat, animations: () => animations, verifierControles, verifierObjectifs: () => verifierObjectifs(),
  vignettePerso: (type, outfit) => vignette(type, [300, 360], { outfit }),
  avantService: () => { annulerPose(); deselectionner(); fermerPanneau(); },
  redessiner: () => { if (panneau === 'equipe') dessinerPanneau(); } });
const missions = creerMissions({ RECETTES, THREE, scene, camera, BY_ID, E, fabriquer, afficherObjet, gagner, toast, message, dire, son, esc, enregistrer, objets3d, aujourdhui, empreinte, viser,
  etat: () => etat, animations: () => animations, verifierObjectifs: () => verifierObjectifs(), majStock: () => majStock(),
  vignette: type => vignette(type), enService: () => vie.enService(),
  avantMission: () => { annulerPose(); deselectionner(); fermerPanneau(); },
  majBourse, cible: () => controls.target, noterGain: S.noterGain, etoiles: () => E.etoiles(etat.objets, etat), redessiner: () => { if (panneau === 'missions') dessinerPanneau(); } });
$('#mr-niveau').onclick = () => { missions.voir('album'); ouvrirPanneau('missions'); };
$('#mr-panneau').addEventListener('change', ev => { if (panneau === 'missions' && missions.changement(ev.target)) dessinerPanneau(); });
$('#mr-ouvrir').onclick = () => verrouCle1('ouvrir') || (missions.enMission() ? toast('Finis d’abord ta mission (ou touche « Arrêter »).') : vie.enService() ? vie.finir(true) : ouvrirRestaurant());
// Audit Codex lot 32 (B1) : si le démarrage échoue, un message clair (index.html) au lieu d'un écran figé.
const lancer = c => demarrer(c).catch(e => { console.error('Démarrage', e); window.__mrPanne?.('Le jeu n’a pas pu ouvrir ton restaurant', 'Recharge la page. Si cela recommence, préviens ton professeur : ton restaurant n’est pas effacé.', 'Erreur au démarrage : ' + (e?.message || e)); });
if (REGARD) regarder(REGARD).catch(e => { console.error('Regarder', e); statut('⚠️ Impossible de lire ce restaurant.', true); });
else { const c0 = S.codeSession(); if (c0) lancer(c0); else demanderCode(); }
window.__mrPret = true;
window.__monRestaurant = { get etat() { return etat; }, E, objets3d, vie, missions, reglerCiel, calculerPlace, posesDessus };
