// jeu.mjs — « Chasse aux dangers 3D » (mapse.fr, DAFI de Brahim, à partir du 15/12/2026).
// Moteur repris de « Mon restaurant » (Three.js, bibliothèque 3D du chef-d'œuvre) : on explore un lieu de travail,
// on touche ce qui est dangereux, on analyse (danger, dommage), on sécurise (prévention collective, puis individuelle).
// Aucun son ni animation ne démarre seul : les 🔊 lisent quand on les touche.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { BY_ID } from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/catalogue.mjs';
import { makeEquipment } from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/models.mjs';
import * as H from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/helpers.mjs';
import { LIEUX, NIVEAUX, DECOR, DANGERS, SOURCES } from './lieux.mjs';
import * as S from './sauvegarde.mjs';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HELP = { box: H.box, rod: H.rod, tube: H.tube, materials: H.materials, labelTexture: H.labelTexture, fridgeModel: H.fridgeModel, tableModel: H.tableModel, chairModel: H.chairModel };
const calme = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const melanger = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ───────── Voix : seulement quand on touche 🔊 ─────────
function lire(t) { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
const son = t => `<button class="cd-son" data-lire="${esc(t)}" title="Écouter" aria-label="Écouter">🔊</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-lire]'); if (b) { e.stopPropagation(); lire(b.dataset.lire); } });
function toast(t) { const d = document.createElement('div'); d.className = 'cd-toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); }

// ───────── Élève et sauvegarde ─────────
let code = null, etat = S.neuf(), minuterie = null, essais = 0;
const statut = t => { $('#cd-statut').textContent = t; };
function majEtoiles() { $('#cd-etoiles').textContent = S.totalEtoiles(etat); }
function enregistrer() {
  etat.maj = new Date().toISOString();
  S.ecrireLocal(code, etat); majEtoiles();
  if (!S.enLigne(code)) { statut(SANS_CODE ? 'Ta progression est gardée sur cet ordinateur.' : 'Code d’essai : enregistré sur cet ordinateur seulement.'); return; }
  statut('Enregistrement…'); clearTimeout(minuterie); minuterie = setTimeout(envoyer, 1500);
}
async function envoyer() {
  const r = await S.envoyer(code, etat);
  if (r.ok) { essais = 0; etat = r.s; S.ecrireLocal(code, etat); majEtoiles(); statut('☁️ Enregistré en ligne.'); return; }
  essais++; statut('⚠️ Pas encore envoyé : gardé sur cet ordinateur, nouvel essai bientôt.');
  minuterie = setTimeout(envoyer, Math.min(60000, 5000 * essais));
}
addEventListener('online', () => { if (code && S.enLigne(code)) envoyer(); });
async function entrer(c) {
  code = c; S.session(c); etat = S.lireLocal(c); majEtoiles();
  if (S.enLigne(c)) {
    statut('Lecture de ta progression…');
    const r = await S.lireEnLigne(c);
    if (r.ok) { etat = S.reunir(etat, r.s); S.ecrireLocal(c, etat); majEtoiles(); statut('☁️ Ta progression est à jour.'); if (r.s === null && S.totalEtoiles(etat)) envoyer(); }
    else statut('⚠️ Pas de réseau : ta progression est gardée sur cet ordinateur.');
  } else statut(SANS_CODE ? 'Ta progression est gardée sur cet ordinateur.' : 'Code d’essai : enregistré sur cet ordinateur seulement.');
  carteDesLieux();
}
const partie = (lieu, n) => ((etat.lieux[lieu] ||= {})[n] ||= { trouves: {}, indices: 0, fini: false });

// ───────── Écrans ─────────
function ecran(html) { const e = $('#cd-ecran'); e.innerHTML = `<div class="cd-boite">${html}</div>`; e.hidden = false; $('#cd-panneau').hidden = true; $('#cd-consigne').hidden = true; }
function accueil() {
  for (const b of ['#cd-indice', '#cd-lieux', '#cd-compteur']) $(b).hidden = true; $('#cd-lieu').textContent = '';
  ecran(`<h1>🦺 Chasse aux dangers 3D</h1>
    <p style="font-size:1.15rem">Tu entres dans des lieux de travail en 3D. Tu <b>repères</b> les dangers, tu les <b>analyses</b> et tu <b>sécurises</b> le lieu.</p>
    <p><label for="cd-in-code"><b>Mon code</b></label><br><input id="cd-in-code" class="cd-code" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false"></p>
    <p class="cd-erreur" id="cd-err"></p>
    <button class="cd-grand" id="cd-go">Entrer</button>`);
  const go = () => { const c = S.codeValide($('#cd-in-code').value); if (!c) { $('#cd-err').textContent = 'Ce code n’est pas reconnu. Regarde ta fiche.'; return; } entrer(c); };
  $('#cd-go').onclick = go; $('#cd-in-code').onkeydown = e => { if (e.key === 'Enter') go(); }; $('#cd-in-code').focus();
}
function carteDesLieux() {
  viderScene(); for (const b of ['#cd-indice', '#cd-compteur']) $(b).hidden = true; $('#cd-lieux').hidden = true; $('#cd-lieu').textContent = '';
  const cartes = LIEUX.map(L => {
    if (!L.ouvert) return `<div class="cd-carte"><div class="icone">${L.icone}</div><h3>${esc(L.nom)}</h3><p>${esc(L.metier)}</p><span class="cd-bientot">🔒 Bientôt</span></div>`;
    const niv = NIVEAUX.map(N => {
      const p = etat.lieux[L.id]?.[N.n], dangers = DANGERS[L.id]?.[N.n];
      const total = dangers?.length || 0, trouves = p ? Object.keys(p.trouves).length : 0, etoiles = p ? Object.values(p.trouves).reduce((t, x) => t + x.etoiles, 0) : 0;
      const precedent = N.n === 1 || etat.lieux[L.id]?.[N.n - 1]?.fini;
      if (!dangers) return `<button class="cd-niveau" disabled>${esc(N.nom)} <span>${precedent ? '🛠️ En préparation' : '🔒'}</span></button>`;
      if (!precedent) return `<button class="cd-niveau" disabled>${esc(N.nom)} <span>🔒 Finis le niveau ${N.n - 1}</span></button>`;
      return `<button class="cd-niveau ${p?.fini ? 'fini' : ''}" data-lieu="${L.id}" data-n="${N.n}">${esc(N.nom)} <span>${p?.fini ? '✅ ' : ''}${trouves}/${total} · ⭐ ${etoiles}/${total * 3}</span></button>`;
    }).join('');
    return `<div class="cd-carte ouvert"><div class="icone">${L.icone}</div><h3>${esc(L.nom)}</h3><p>${esc(L.metier)}</p>${niv}</div>`;
  }).join('');
  ecran(`<h1>🗺️ Mes lieux de travail</h1><p>${SANS_CODE ? '' : `Code <b>${esc(code)}</b> · `}⭐ ${S.totalEtoiles(etat)} étoiles${SANS_CODE ? '' : ' · <a href="#" id="cd-sortir">changer de code</a>'}</p><div class="cd-lieux">${cartes}</div>`);
  $('#cd-ecran').querySelectorAll('[data-lieu]').forEach(b => b.onclick = () => jouer(b.dataset.lieu, +b.dataset.n));
  if ($('#cd-sortir')) $('#cd-sortir').onclick = e => { e.preventDefault(); S.session(null); code = null; accueil(); };
}
function aide() {
  ecran(`<h1>Comment jouer ?</h1>
    <div class="cd-heure"><div><b>👀</b>J’explore : je tourne la vue avec la souris, la molette rapproche.</div><div><b>👆</b>Je touche ce qui est dangereux.</div>
    <div><b>🧠</b>Je réponds : le danger, puis le dommage.</div><div><b>🛡️</b>Je sécurise : pour tout le monde, puis pour moi.</div></div>
    <p>💡 L’indice aide, mais il coûte une étoile sur le danger. 3 ⭐ si tout est juste du premier coup.</p>
    <button class="cd-grand" id="cd-ok">J’ai compris</button>`);
  $('#cd-ok').onclick = () => { if (enJeu) { $('#cd-ecran').hidden = true; $('#cd-consigne').hidden = false; } else if (code) carteDesLieux(); else accueil(); };
}
$('#cd-aide').onclick = aide;
$('#cd-lieux').onclick = () => carteDesLieux();

// ───────── La scène 3D ─────────
const canvas = $('#cd-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#dfe6ec');
const pmrem = new THREE.PMREMGenerator(renderer); scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .45;
scene.add(new THREE.HemisphereLight('#fff7ea', '#8b8478', .9));
const soleil = new THREE.DirectionalLight('#ffffff', 1.1); soleil.position.set(4, 9, 6); scene.add(soleil);
const camera = new THREE.PerspectiveCamera(40, 1, .1, 100);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.maxPolarAngle = 1.32; controls.minDistance = 3; controls.maxDistance = 16; controls.screenSpacePanning = false; controls.enablePan = false;
function redim() { const r = canvas.parentElement.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix(); }
new ResizeObserver(redim).observe(canvas.parentElement);
document.querySelectorAll('[data-vue]').forEach(b => b.onclick = () => {
  const v = b.dataset.vue, off = camera.position.clone().sub(controls.target);
  if (v === 'gauche' || v === 'droite') off.applyAxisAngle(new THREE.Vector3(0, 1, 0), v === 'gauche' ? -Math.PI / 8 : Math.PI / 8);
  else off.multiplyScalar(v === 'plus' ? .82 : 1.2);
  const d = THREE.MathUtils.clamp(off.length(), controls.minDistance, controls.maxDistance); off.setLength(d);
  camera.position.copy(controls.target).add(off);
});

let monde = null;
function viderScene() {
  if (monde) { scene.remove(monde); monde.traverse(o => { if (o.isMesh) { o.geometry?.dispose(); } }); monde = null; }
  enJeu = null; $('#cd-panneau').hidden = true; $('#cd-consigne').hidden = true; anneau.visible = false;
}
function fabriquer(id) {
  const spec = BY_ID[id], g = new THREE.Group();
  if (!spec) { console.warn('Objet absent du catalogue', id); return g; }
  try { g.add(makeEquipment({ ...spec }, HELP)); } catch (e) { console.warn('Modèle', id, e); g.add(new THREE.Mesh(new THREE.BoxGeometry(...spec.size), H.materials.steel)); }
  return g;
}
function poser(g, o) { g.position.set(o.x, o.y ?? BY_ID[o.id]?.defaultY ?? 0, o.z); g.rotation.y = (o.r || 0) * Math.PI / 2; return g; }
function carrelage(couleur) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = couleur; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#00000022'; x.lineWidth = 3;
  for (let i = 0; i <= 256; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}
function piece(L) {
  const [w, d] = L.taille, g = new THREE.Group(), tex = carrelage(L.sol); tex.repeat.set(w / 1.2, d / 1.2);
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, roughness: .8 }));
  sol.rotation.x = -Math.PI / 2; g.add(sol);
  const mur = new THREE.MeshStandardMaterial({ color: L.mur, roughness: .9 }), bas = new THREE.MeshStandardMaterial({ color: '#cfc6b6', roughness: .9 });
  const m = (lx, h, lz, x, z, mat) => { const b = new THREE.Mesh(new THREE.BoxGeometry(lx, h, lz), mat); b.position.set(x, h / 2, z); g.add(b); };
  m(w + .2, 2.7, .1, 0, -d / 2 - .05, mur); m(.1, 2.7, d, -w / 2 - .05, 0, mur);        // murs du fond (hauts)
  m(w + .2, .35, .1, 0, d / 2 + .05, bas); m(.1, .35, d, w / 2 + .05, 0, bas);          // murs de devant (coupés, comme une maison de poupée)
  // Faïence derrière les postes de travail
  const fai = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.4), new THREE.MeshStandardMaterial({ map: carrelage('#f8fafc'), roughness: .5 }));
  fai.material.map.repeat.set(w / .6, 1.4 / .6); fai.position.set(0, .7, -d / 2 + .002); g.add(fai);
  return g;
}

// ───────── Une partie ─────────
let enJeu = null; // { lieu, n, dangers, groupes: Map id → groupe, cible (danger en cours), etape, erreurs, indiceSur }
const objetsCliquables = [];
function jouer(lieuId, n) {
  viderScene(); const L = LIEUX.find(x => x.id === lieuId), dangers = DANGERS[lieuId][n], p = partie(lieuId, n);
  monde = new THREE.Group(); monde.add(piece(L)); objetsCliquables.length = 0;
  for (const o of DECOR[lieuId] || []) { const g = poser(fabriquer(o.id), o); g.userData.nom = o.nom || BY_ID[o.id]?.name || 'Objet'; monde.add(g); objetsCliquables.push(g); }
  // Niveau 2 et plus : les dangers des niveaux précédents restent corrigés (sauf ceux que ce niveau remplace).
  const remplaces = new Set(dangers.map(d => d.remplace).filter(Boolean));
  for (let k = 1; k < n; k++) for (const d of DANGERS[lieuId][k] || []) {
    if (!d.correct || remplaces.has(d.id)) continue;
    const g = poser(fabriquer(d.correct.id), d.correct); g.userData.nom = '✅ Déjà sécurisé : ' + d.nom.charAt(0).toLowerCase() + d.nom.slice(1); monde.add(g); objetsCliquables.push(g);
  }
  const groupes = new Map();
  for (const dg of dangers) {
    const fait = !!p.trouves[dg.id];
    const o = fait ? dg.correct : dg.risque;
    if (!o) continue;
    const g = poser(fabriquer(o.id), o); g.userData = fait ? { nom: '✅ Déjà sécurisé : ' + dg.nom.charAt(0).toLowerCase() + dg.nom.slice(1) } : { danger: dg.id };
    monde.add(g); objetsCliquables.push(g); groupes.set(dg.id, g);
  }
  scene.add(monde);
  camera.position.set(5.2, 7.2, 8.2); controls.target.set(0, .6, -.3); controls.update();
  enJeu = { lieu: lieuId, n, L, dangers, groupes, cible: null, indiceSur: {}, indicesVus: {} };
  $('#cd-ecran').hidden = true; $('#cd-lieu').textContent = '· ' + L.nom + ' · ' + NIVEAUX[n - 1].nom;
  for (const b of ['#cd-indice', '#cd-lieux', '#cd-compteur']) $(b).hidden = false;
  majCompteur();
  const c = $('#cd-consigne'); c.hidden = false;
  c.innerHTML = Object.keys(p.trouves).length >= dangers.length ? '✅ Ce lieu est sécurisé. Tu peux revoir la scène.' : `👆 Trouver les ${dangers.length} dangers : toucher ce qui est dangereux. ${son('Trouver les ' + dangers.length + ' dangers. Toucher ce qui est dangereux.')}`;
}
function majCompteur() {
  if (!enJeu) return; const p = partie(enJeu.lieu, enJeu.n);
  $('#cd-compteur').textContent = `⚠️ ${Object.keys(p.trouves).length} / ${enJeu.dangers.length} dangers`;
}

// Toucher : un petit glissement fait tourner la vue ; un vrai « toucher » choisit l'objet.
const ray = new THREE.Raycaster(), souris = new THREE.Vector2(); let depart = null;
function vise(ev) {
  const r = canvas.getBoundingClientRect(); souris.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(souris, camera);
  for (const h of ray.intersectObjects(objetsCliquables, true)) { let o = h.object; while (o && !o.userData.danger && !o.userData.nom) o = o.parent; if (o) return o; }
  return null;
}
canvas.addEventListener('pointerdown', ev => { depart = [ev.clientX, ev.clientY]; });
canvas.addEventListener('pointermove', ev => { if (!enJeu) return; canvas.style.cursor = vise(ev) ? 'pointer' : ''; });
canvas.addEventListener('pointerup', ev => {
  if (!enJeu || !depart || Math.hypot(ev.clientX - depart[0], ev.clientY - depart[1]) > 6) return; depart = null;
  if (enJeu.cible) { toast('Termine d’abord le danger en cours →'); return; }
  const o = vise(ev); if (!o) return;
  if (o.userData.danger) commencer(o.userData.danger);
  else toast(o.userData.nom.startsWith('✅') ? o.userData.nom : `${o.userData.nom} : pas de danger ici. Cherche encore !`);
});

// Indice : 1) la zone ; 2) un anneau autour du danger. Chaque indice coûte une étoile sur ce danger.
const anneau = new THREE.Mesh(new THREE.TorusGeometry(.55, .045, 10, 40), new THREE.MeshBasicMaterial({ color: '#f59e0b' }));
anneau.rotation.x = -Math.PI / 2; anneau.visible = false; scene.add(anneau);
$('#cd-indice').onclick = () => {
  if (!enJeu || enJeu.cible) return; const p = partie(enJeu.lieu, enJeu.n);
  const dg = enJeu.dangers.find(d => !p.trouves[d.id]); if (!dg) return;
  const n = enJeu.indicesVus[dg.id] = (enJeu.indicesVus[dg.id] || 0) + 1; enJeu.indiceSur[dg.id] = n; p.indices++;
  if (n === 1) { $('#cd-consigne').innerHTML = `💡 Regarde ${esc(dg.zone)}. ${son('Regarde ' + dg.zone)}`; return; }
  const g = enJeu.groupes.get(dg.id), b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), t = b.getSize(new THREE.Vector3());
  anneau.position.set(c.x, b.min.y + .03, c.z); anneau.userData.base = Math.max(.6, Math.max(t.x, t.z) * .9); anneau.scale.setScalar(anneau.userData.base); anneau.visible = true;
  $('#cd-consigne').innerHTML = `💡 Le danger est dans le cercle orange. ${son('Le danger est dans le cercle orange.')}`;
};

// L'analyse d'un danger, étape par étape (une seule question à la fois).
const ETAPES_1 = [
  { cle: 'danger', q: 'Quel est le danger ?' },
  { cle: 'dommage', q: 'Quel dommage peut arriver ?' },
  { cle: 'collectif', q: 'Sécuriser pour tout le monde : que faire ?' },
  { cle: 'individuel', q: 'Et pour se protéger soi-même ?' },
];
// Niveau 2 : l'analyse complète, comme le schéma du processus d'apparition d'un dommage (pseCap p. 111-114).
const ETAPES_2 = [
  { cle: 'danger', q: 'Quel est le danger ?' },
  { cle: 'situationQ', q: 'Quelle est la situation dangereuse ?' },
  { cle: 'evenement', q: 'Quel événement peut déclencher l’accident ?' },
  { cle: 'dommage', q: 'Quel dommage peut arriver ?' },
  { cle: 'collectif', q: 'Sécuriser pour tout le monde : que faire ?' },
  { cle: 'individuel', q: 'Et pour se protéger soi-même ?' },
];
const etapes = () => enJeu.n >= 2 ? ETAPES_2 : ETAPES_1;
function commencer(id) {
  const dg = enJeu.dangers.find(d => d.id === id); anneau.visible = false;
  enJeu.cible = { dg, etape: 0, erreurs: enJeu.indiceSur[id] || 0 };
  $('#cd-consigne').innerHTML = '⚠️ Danger trouvé ! Réponds aux questions.';
  question();
}
function question() {
  const { dg, etape } = enJeu.cible, ETAPES = etapes(), E = ETAPES[etape], pan = $('#cd-panneau');
  const choix = melanger(dg[E.cle].map((t, i) => ({ t, ok: i === 0 })));
  pan.innerHTML = `<h2>⚠️ Danger trouvé !</h2>
    <div class="cd-situation">${esc(dg.situation)} ${son(dg.situation)}</div>
    <div class="cd-etapes">${ETAPES.map((_, i) => `<span class="${i < etape ? 'fait' : i === etape ? 'ici' : ''}"></span>`).join('')}</div>
    <div class="cd-question">${E.cle === 'collectif' ? '🛡️' : E.cle === 'individuel' ? '🧤' : '🧠'} ${esc(E.q)} ${son(E.q + ' ' + choix.map(c => c.t).join('. '))}</div>
    ${choix.map((c, i) => `<button class="cd-choix" data-i="${i}">${esc(c.t)}</button>`).join('')}
    <div class="cd-retour-msg" id="cd-msg"></div>`;
  pan.hidden = false; pan.scrollTop = 0;
  pan.querySelectorAll('.cd-choix').forEach(b => b.onclick = () => {
    if (b.classList.contains('faux') || b.classList.contains('juste')) return;
    const c = choix[+b.dataset.i], msg = $('#cd-msg');
    if (!c.ok) {
      enJeu.cible.erreurs++; b.classList.add('faux'); if (!calme) { b.classList.remove('secoue'); void b.offsetWidth; b.classList.add('secoue'); }
      msg.className = 'cd-retour-msg faux'; msg.textContent = 'Pas tout à fait. Regarde bien la scène et essaie encore.'; return;
    }
    b.classList.add('juste'); pan.querySelectorAll('.cd-choix').forEach(x => x.disabled = true);
    msg.className = 'cd-retour-msg juste'; msg.textContent = 'Oui !';
    if (E.cle === 'collectif') { securiser(dg); msg.textContent = '✔ ' + dg.geste; }
    setTimeout(() => { enJeu.cible.etape++; if (enJeu.cible.etape < ETAPES.length) question(); else fin(); }, E.cle === 'collectif' ? 1600 : 700);
  });
}
// Le geste dans la scène : l'objet à risque laisse la place à l'état corrigé (ou disparaît).
function securiser(dg) {
  const ancien = enJeu.groupes.get(dg.id); if (ancien) { monde.remove(ancien); const i = objetsCliquables.indexOf(ancien); if (i >= 0) objetsCliquables.splice(i, 1); }
  if (!dg.correct) { enJeu.groupes.delete(dg.id); return; }
  const g = poser(fabriquer(dg.correct.id), dg.correct); g.userData = { nom: '✅ Déjà sécurisé : ' + dg.nom.charAt(0).toLowerCase() + dg.nom.slice(1) };
  monde.add(g); objetsCliquables.push(g); enJeu.groupes.set(dg.id, g);
  if (!calme) { const t0 = performance.now(); g.scale.setScalar(.5); const pousse = () => { const k = Math.min(1, (performance.now() - t0) / 350); g.scale.setScalar(.5 + .5 * k); if (k < 1) requestAnimationFrame(pousse); }; pousse(); }
}
function fin() {
  const { dg, erreurs } = enJeu.cible, etoiles = erreurs === 0 ? 3 : erreurs <= 2 ? 2 : 1, p = partie(enJeu.lieu, enJeu.n);
  const avant = p.trouves[dg.id]; if (!avant || avant.etoiles < etoiles) p.trouves[dg.id] = { etoiles, erreurs, t: new Date().toISOString() };
  const tout = Object.keys(p.trouves).length >= enJeu.dangers.length; if (tout) p.fini = true;
  enregistrer(); majCompteur();
  const source = dg.source.replace(/\b(pseCap|saCap)\b/g, k => SOURCES[k]);
  $('#cd-panneau').innerHTML = `<h2>✅ Sécurisé : ${esc(dg.nom.charAt(0).toLowerCase() + dg.nom.slice(1))}</h2>
    <p style="font-size:2rem;margin:4px 0">${'⭐'.repeat(etoiles)}${'☆'.repeat(3 - etoiles)}</p>
    <div class="cd-retenir"><b>À retenir</b> ${son(dg.retenir)}<br>${esc(dg.retenir)}</div>
    <p class="cd-source">D’après : ${esc(source)}</p>
    <button class="cd-grand" id="cd-suite">${tout ? 'Voir mon résultat' : 'Continuer la chasse'}</button>`;
  $('#cd-suite').onclick = () => { enJeu.cible = null; $('#cd-panneau').hidden = true; if (tout) bilan(); else $('#cd-consigne').innerHTML = `👆 Encore ${enJeu.dangers.length - Object.keys(p.trouves).length} dangers à trouver.`; };
}
function bilan() {
  const p = partie(enJeu.lieu, enJeu.n), total = enJeu.dangers.length, et = Object.values(p.trouves).reduce((t, x) => t + x.etoiles, 0);
  const suivant = DANGERS[enJeu.lieu][enJeu.n + 1];
  $('#cd-consigne').innerHTML = '✅ Bravo ! Le lieu est sécurisé.';
  const pan = $('#cd-panneau'); pan.hidden = false;
  pan.innerHTML = `<h2>🏆 Lieu sécurisé : ${esc(enJeu.L.nom.charAt(0).toLowerCase() + enJeu.L.nom.slice(1))}</h2>
    <p style="font-size:1.3rem">Tu as trouvé les <b>${total}</b> dangers.<br>⭐ <b>${et}</b> étoiles sur ${total * 3}.</p>
    <p>${suivant ? `🔓 Le niveau ${enJeu.n + 1} est ouvert : des dangers moins visibles t’attendent.` : '🏁 Tu as fini ce lieu ! Le prochain lieu de travail arrive bientôt.'}</p>
    <p>Tu peux refaire le niveau plus tard pour gagner plus d’étoiles.</p>
    <button class="cd-grand" id="cd-retour-lieux">🗺️ Mes lieux</button>`;
  $('#cd-retour-lieux').onclick = () => carteDesLieux();
}

// ───────── Boucle d'affichage ─────────
renderer.setAnimationLoop(() => {
  if (anneau.visible && !calme) anneau.scale.setScalar(anneau.userData.base * (1 + Math.sin(performance.now() / 220) * .08));
  controls.update(); renderer.render(scene, camera);
});
redim();
// Essais automatiques (codes d'essai seulement) : ouvrir un danger sans viser à la souris.
window.__cdEssai = id => { if (enJeu && S.CODES_ESSAI.includes(code)) commencer(id); };
// Pour l'instant (décision de Brahim, 15/12/2026) : pas de code, on entre directement ; progression gardée sur cet ordinateur.
const SANS_CODE = true;
if (SANS_CODE) entrer('ESSAI'); else { const deja = S.codeValide(S.session()); if (deja) entrer(deja); else accueil(); }
