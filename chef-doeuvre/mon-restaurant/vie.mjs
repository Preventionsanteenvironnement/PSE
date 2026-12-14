// vie.mjs — la vie du restaurant : l'équipe (cuisinier, serveur), le vestiaire, le service avec des clients,
// et les dangers qui surgissent pendant le service (séances 3 à 7). Aucun chronomètre : rien ne presse l'élève,
// le service s'arrête tant qu'un danger n'est pas écarté.
import { INCIDENTS, ETAPES } from './incidents.mjs';
import { PANNES, ETAPES_PANNE } from './pannes.mjs';
import { creerAnneauDanger } from './batiment/index.mjs';
import { modelePlat } from './recettes.mjs';
import { POSTES, ACCUEIL, CANDIDATS, PROFILS, CONTRATS, ESSAIS, ESSAI_APPRENTI, avisContrat } from './recrutement.mjs';
import { SKINS, HAIRS } from './bibliotheque-3d/personnages-core.mjs';
import { creerPersonneAnimee } from './bibliotheque-3d/restaurant8/personnes.mjs'; // lot 8 : visages et vêtements plus fins, mêmes options

const melanger = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const hasard = a => a[Math.floor(Math.random() * a.length)];
const angle = (de, vers, k) => { let d = vers - de; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return de + d * k; };

import { CUISSON, enEtoiles } from './economie.mjs';
const COULEURS = ['blue', 'yellow', 'red', 'green', 'white', 'wood'];
// Clients animés (lot 2 de Codex) : une personne différente à chaque fois, adultes de tous âges.
function optionsClient(fauteuil) {
  const sex = Math.random() < .5 ? 'femme' : 'homme', age = Math.random() < .22 ? 'age' : 'adulte';
  const styles = sex === 'femme' ? ['attache', 'long-attache', 'frise', 'court'] : ['court', 'frise', 'chauve', 'court'];
  return { role: 'client', sex, age, fauteuil, skin: hasard(SKINS), hair: age === 'age' ? HAIRS[3] : hasard(HAIRS.slice(0, 3)), hairStyle: hasard(styles),
    finish: hasard(['blue', 'yellow', 'red', 'green', 'white']), lunettes: Math.random() < .3, barbe: sex === 'homme' && Math.random() < .3, visage: Math.floor(Math.random() * 3) };
}
const POSTE_SERVEUR = [0.9, 0.85];

export function creerVie(ctx) {
  const { THREE, scene, BY_ID, E, fabriquer, gagner, toast, message, dire, son, esc, fmt, enregistrer, objets3d, aujourdhui } = ctx;
  const etat = () => ctx.etat();
  const anim = () => ctx.animations();
  const couche = document.getElementById('mr-bulles');
  const v3 = new THREE.Vector3();

  // ───────── Bulles au-dessus des personnes (HTML, suivent la 3D) ─────────
  const bulles = new Set();
  function bulle(cible, html, opt = {}) {
    const el = document.createElement(opt.bouton ? 'button' : 'div'); el.className = 'mr-bulle3d' + (opt.classe ? ' ' + opt.classe : ''); el.innerHTML = html;
    if (opt.bouton) el.onclick = opt.bouton;
    couche.append(el); const b = { el, cible, h: opt.h ?? 2.05 }; bulles.add(b); return b;
  }
  function oterBulle(b) { if (!b) return; b.el.remove(); bulles.delete(b); }
  function placerBulles() {
    const r = couche.getBoundingClientRect();
    for (const b of bulles) {
      const p = b.cible.isObject3D ? b.cible.getWorldPosition(v3) : v3.set(b.cible.x, 0, b.cible.z);
      v3.y = (b.cible.isObject3D ? p.y : 0) + b.h; v3.project(ctx.camera);
      const cache = v3.z > 1; b.el.style.display = cache ? 'none' : '';
      b.el.style.left = ((v3.x + 1) / 2 * r.width) + 'px'; b.el.style.top = ((1 - v3.y) / 2 * r.height) + 'px';
    }
  }

  // ───────── L'équipe ─────────
  const tenue = p => ({ ...p.tenue, skin: p.skin, hair: p.hair, hairStyle: p.hairStyle });
  const modelePersonne = p => fabriquer(p.sex === 'homme' ? 'personnage-homme' : 'personnage-femme', { outfit: tenue(p) });
  let chef = null, serveur = null;
  function posteChef() {
    const e = etat(), o = e.objets.find(x => x.place && x.piece === 'cuisine' && CUISSON.includes(x.type));
    if (!o) return { x: .4, z: -1.4, r: Math.PI };
    const d = BY_ID[o.type].size[2] / 2 + .42;
    const k = E.PIECES.find(p => p.id === 'cuisine'), x = Math.min(k.x1 - .3, Math.max(k.x0 + .3, o.x + Math.sin(o.r) * d)), z = Math.min(k.z1 - .35, Math.max(k.z0 + .3, o.z + Math.cos(o.r) * d));
    return { x, z, r: o.r + Math.PI };
  }
  function personne(p, pos) {
    const g = modelePersonne(p); g.position.set(pos.x, 0, pos.z); g.rotation.y = pos.r; scene.add(g);
    return { g, base: pos, chemin: [], vitesse: 1.8, marche: false };
  }
  function majEquipe() {
    const e = etat(); if (!e) return;
    if (chef) scene.remove(chef.g); if (serveur) scene.remove(serveur.g);
    chef = personne(e.equipe.chef, posteChef());
    serveur = personne(e.equipe.serveur, { x: POSTE_SERVEUR[0], z: POSTE_SERVEUR[1], r: 0 });
    serveur.taches = [];
    majSalaries(); majPannes();
  }

  // ───────── Déplacements ─────────
  function avancer(p, dt) {
    if (!p.chemin.length) { p.marche = false; return true; }
    const [tx, tz] = p.chemin[0], dx = tx - p.g.position.x, dz = tz - p.g.position.z, d = Math.hypot(dx, dz), pas = anim() ? p.vitesse * dt : Infinity;
    p.marche = true;
    if (d <= pas) { p.g.position.x = tx; p.g.position.z = tz; p.chemin.shift(); }
    else { p.g.position.x += dx / d * pas; p.g.position.z += dz / d * pas; }
    if (d > .02) p.g.rotation.y = angle(p.g.rotation.y, Math.atan2(dx, dz), Math.min(1, dt * 10));
    if (!p.chemin.length) p.marche = false;
    return !p.chemin.length;
  }
  function balancer(p, t) { // l'équipe n'a pas d'articulations : un petit pas souple
    const m = p.g.children[0]; if (!m) return;
    m.position.y = p.marche && anim() ? Math.abs(Math.sin(t * 9)) * .03 : 0;
    m.rotation.z = p.marche && anim() ? Math.sin(t * 9) * .03 : 0;
  }

  // ───────── Les places assises ─────────
  function hauteurTable(t) { const g = objets3d.get(t.uid); return g ? new THREE.Box3().setFromObject(g).max.y : .75; }
  function places() {
    const e = etat(), objs = e.objets.filter(o => o.place && (o.piece === 'salle' || o.piece === 'terrasse'));
    const tables = objs.filter(o => E.TABLES.includes(o.type)), res = [];
    for (const c of objs.filter(o => E.CHAISES.includes(o.type))) {
      let t = null, bd = 1.5; for (const x of tables) { const d = Math.hypot(x.x - c.x, x.z - c.z); if (d < bd) { bd = d; t = x; } }
      if (!t) continue;
      const pts = c.type === 'resto1-banquette' ? [-.35, .35].map(k => [c.x + Math.cos(c.r) * k, c.z - Math.sin(c.r) * k]) : [[c.x, c.z]];
      for (const [x, z] of pts) res.push({ x, z, table: t, piece: c.piece, r: Math.atan2(t.x - x, t.z - z), libre: true });
    }
    return res;
  }
  function placeFauteuil(pl) {
    const e = etat();
    for (const t of e.objets.filter(o => o.place && (o.piece === 'salle' || o.piece === 'terrasse') && E.TABLES.includes(o.type) && o.type !== 'resto1-table-haute')) {
      const s = BY_ID[t.type].size;
      for (let k = 0; k < 4; k++) {
        const a = t.r + k * Math.PI / 2, d = (k % 2 ? s[0] : s[2]) / 2 + .62, x = t.x + Math.sin(a) * d, z = t.z + Math.cos(a) * d;
        if (!ctx.pieceA(x, z)) continue;
        if (pl.some(p => Math.hypot(p.x - x, p.z - z) < .7)) continue;
        if (e.objets.some(o => o.place && o !== t && E.pose(BY_ID[o.type]) === 'sol' && Math.hypot(o.x - x, o.z - z) < .6)) continue;
        return { x, z, table: t, piece: t.piece, r: Math.atan2(t.x - x, t.z - z), libre: true, fauteuil: true };
      }
    }
    return null;
  }
  const platsCarte = () => (ctx.RECETTES || []).filter(r => etat().carte?.[r.id]);
  const bonusCarte = () => Math.min(3, platsCarte().length);
  function bonusDeco() {
    const n = etat().objets.filter(o => o.place && ['deco', 'terrasse'].includes(E.magasinDe(BY_ID[o.type]))).length;
    return Math.min(3, Math.floor(n / 2));
  }

  // ───────── Le service ─────────
  let service = null;
  const bandeau = document.getElementById('mr-service');
  function enService() { return !!service; }
  function ouvrir() {
    const e = etat(), pl = places(), manque = [];
    if (!pl.length) manque.push('🪑 une table avec des chaises dans la salle (ou sur la terrasse)');
    if (!E.CONTROLES.find(c => c.id === 'cuire').test(e.objets, e)) manque.push('🔥 un appareil de cuisson qui marche, dans la cuisine');
    if (Object.keys(e.pannes || {}).length) manque.push('🔧 un appareil est en panne : touche « En panne » pour le signaler');
    // Hygiène et sécurité : pas de service sans ces moyens essentiels (relecture Codex 10, point 13).
    if (!E.CONTROLES.find(c => c.id === 'mains').test(e.objets, e)) manque.push('🧼 un lave-mains avec savon et essuie-mains dans la cuisine (tout le monde se lave les mains avant de cuisiner)');
    if (!E.CONTROLES.find(c => c.id === 'froid').test(e.objets, e)) manque.push('❄️ une armoire froide positive dans la cuisine ou la réserve (pour garder les aliments au froid)');
    if (!E.tenueComplete(e.equipe?.chef?.tenue)) manque.push('👩‍🍳 la tenue complète du cuisinier : cheveux couverts, veste, pantalon, tablier, chaussures de travail (« Mon équipe »)');
    if (manque.length) {
      if (manque.length === 1 && manque[0].startsWith('🔧')) { /* une panne seule n'empêche pas d'ouvrir */ } else {
      message(`<h2>${son('Avant d’ouvrir, il manque : ' + manque.join(', '))}Avant d’ouvrir, il manque :</h2><ul class="mr-manques">${manque.map(m => `<li>${esc(m)}</li>`).join('')}</ul><div class="mr-haut">${manque.some(m => m.startsWith('👩‍🍳')) ? `<button class="mr-btn mr-vert" data-fermer onclick="document.querySelector('[data-panneau=equipe]').click()">👩‍🍳 Mon équipe</button>` : ''}<button class="mr-btn mr-brique" data-fermer onclick="document.querySelector('[data-panneau=magasins]').click()">🛍️ Aller aux magasins</button><button class="mr-btn mr-gris" data-fermer>Plus tard</button></div>`);
      return; }
    }
    ctx.avantService();
    const j = aujourdhui(), paye = (e.services.jours[j] || 0) < E.GAINS.servicesParJour;
    const fa = Math.random() < .5 ? placeFauteuil(pl) : null;
    const lesPlaces = fa ? [...pl, fa] : pl;
    const n = Math.min(8, lesPlaces.length);
    service = { places: lesPlaces, aVenir: n, total: n, servis: 0, recette: 0, clients: [], prochain: .3, paye, incident: null, incidentDeclenche: false, assiettes: [], fauteuilPrevu: !!fa, erreursIncident: 0, gainIncident: 0 };
    document.body.classList.add('en-service'); document.getElementById('mr-ouvrir').textContent = '🔒 Fermer';
    majBandeau();
    dire(paye ? 'Le restaurant est ouvert ! Les clients arrivent.' : 'Le restaurant est ouvert, pour le plaisir.');
  }
  function majBandeau() {
    if (!service) { bandeau.hidden = true; return; }
    bandeau.hidden = false;
    bandeau.innerHTML = `<span class="titre">🔔 Service en cours</span><span>😋 ${service.servis} / ${service.total} servis</span><span>${service.paye ? `⭐ +${enEtoiles(service.recette)}` : 'Pour le plaisir'}</span><button class="mr-btn mr-gris" id="mr-fermer-service">Fermer le restaurant</button>`;
    bandeau.querySelector('#mr-fermer-service').onclick = () => finir(true);
  }
  function personneAnimee(opts) {
    const g = new THREE.Group(); let p;
    try { p = creerPersonneAnimee(opts); } catch (e) { console.warn('Personne', e); p = creerPersonneAnimee({ role: 'client', fauteuil: !!opts.fauteuil }); }
    g.add(p); g.userData.p = p; g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    return g;
  }
  // Une personne toute faite du catalogue de Codex (lot 4 : technicien, candidats, salariés), qui sait faire les gestes.
  function personneCatalogue(id) {
    if (!BY_ID[id]) return null;
    const g = new THREE.Group(), m = ctx.fabriquer(id); let p = null;
    m.traverse(o => { if (!p && o.userData?.poser) p = o; });
    if (!p) return null;
    g.add(m); g.userData.p = p; return g;
  }
  const poser = (c, action, t) => c.g.userData.p?.userData.poser(action, anim() ? Math.max(.01, t) : .5);
  function nouveauClient() {
    const libres = service.places.filter(p => p.libre); if (!libres.length) { service.aVenir = 0; return; }
    let place = libres.find(p => p.fauteuil) && service.fauteuilPrevu ? libres.find(p => p.fauteuil) : hasard(libres.filter(p => !p.fauteuil).length ? libres.filter(p => !p.fauteuil) : libres);
    service.fauteuilPrevu = service.fauteuilPrevu && !place.fauteuil;
    place.libre = false;
    const opts = optionsClient(!!place.fauteuil), type = { fauteuil: !!place.fauteuil, lent: opts.age === 'age' };
    const g = personneAnimee(opts), cote = place.x < 0 ? -1 : 1;
    g.position.set(cote * 11.5, 0, 10.6); scene.add(g);
    const chemin = place.piece === 'terrasse' ? [[cote * 1.2, 10.3], [0, 9.4], [0, 8.4], [place.x, place.z]] : [[cote * 1.2, 10.3], [0, 9.2], [0, 5.9], [0, 4.2], [place.x, place.z]];
    const c = { g, type, opts, place, chemin, vitesse: type.lent ? .9 : type.fauteuil ? 1.1 : 1.3, etat: 'entre', t: 0 };
    service.clients.push(c); service.aVenir--;
  }
  function asseoir(c) {
    const g = c.g; g.position.set(c.place.x, 0, c.place.z); g.rotation.y = c.place.r; poser(c, 'assis', 1);
    const plats = platsCarte(); c.plat = plats.length ? hasard(plats) : null;
    c.etat = 'attend'; c.bulle = bulle(g, c.plat ? c.plat.emoji + '?' : '🍽️', { h: 1.55 });
    if (c.plat && chef) { const b = bulle(chef.g, '🔥 ' + c.plat.emoji, { h: 2.1 }); setTimeout(() => oterBulle(b), 2600); }
    serveur.taches.push(c);
  }
  function servir(c) { // le serveur pose l'assiette
    const t = c.place.table, h = hauteurTable(t), k = .42;
    const idPlat = modelePlat(c.plat), a = fabriquer(BY_ID[idPlat] ? idPlat : 'plate'); a.position.set(c.place.x + (t.x - c.place.x) * k, h, c.place.z + (t.z - c.place.z) * k); scene.add(a);
    c.assiette = a; c.etat = 'mange'; c.t = 0; oterBulle(c.bulle); c.bulle = bulle(c.g, c.plat ? '😋' + c.plat.emoji : '😋', { h: 1.55 });
  }
  function payer(c) {
    const gain = E.GAINS.client + bonusDeco() + bonusCarte() + bonusEquipe();
    service.servis++; if (service.paye) service.recette += gain;
    oterBulle(c.bulle); const b = bulle(c.g, service.paye ? '⭐' : '👋', { h: 1.7, classe: 'paie' }); setTimeout(() => oterBulle(b), 1600);
    if (c.assiette) { scene.remove(c.assiette); c.assiette = null; }
        const cote = c.place.x < 0 ? -1 : 1;
    c.chemin = c.place.piece === 'terrasse' ? [[0, 8.4], [0, 9.4], [cote * 1.2, 10.3], [cote * 11.5, 10.6]] : [[0, 4.2], [0, 5.9], [0, 9.2], [cote * 1.2, 10.3], [cote * 11.5, 10.6]];
    c.etat = 'part'; c.place.libre = true; majBandeau();
  }

  // ───────── Les dangers ─────────
  function pointLibre(piece) {
    const p = E.PIECES.find(x => x.id === piece), e = etat();
    for (let i = 0; i < 80; i++) {
      const x = p.x0 + .7 + Math.random() * (p.x1 - p.x0 - 1.4), z = p.z0 + .7 + Math.random() * (p.z1 - p.z0 - 1.4);
      const gene = e.objets.some(o => { if (!o.place || E.pose(BY_ID[o.type]) !== 'sol') return false; const [w, d] = ctx.empreinte(o); return Math.abs(o.x - x) < w / 2 + .35 && Math.abs(o.z - z) < d / 2 + .35; });
      if (!gene) return { x, z, y: 0 };
    }
    return null;
  }
  function trouverPlace(inc) {
    const e = etat();
    if (inc.sur) {
      const s = e.objets.find(o => o.place && o.piece === inc.piece && inc.sur.includes(o.type)); if (!s) return null;
      const g = objets3d.get(s.uid); if (!g) return null; const b = new THREE.Box3().setFromObject(g);
      return { x: s.x + (Math.random() - .5) * .3, z: s.z + (Math.random() - .5) * .2, y: b.max.y };
    }
    return pointLibre(inc.piece);
  }
  function declencher() {
    service.incidentDeclenche = true;
    const e = etat(), vus = e.incidents || {};
    const possibles = INCIDENTS.map(inc => ({ inc, pos: trouverPlace(inc) })).filter(x => x.pos && BY_ID[x.inc.objet]);
    if (!possibles.length) return;
    const neufs = possibles.filter(x => !vus[x.inc.id]), { inc, pos } = hasard(neufs.length ? neufs : possibles);
    const g = fabriquer(inc.objet), taille = Math.max(...BY_ID[inc.objet].size); if (taille < .45) g.scale.setScalar(1.8); g.position.set(pos.x, pos.y, pos.z); g.rotation.y = Math.random() * Math.PI * 2; scene.add(g);
    const anneau = creerAnneauDanger(.55); anneau.position.set(pos.x, pos.y + .02, pos.z); scene.add(anneau);
    service.incident = { inc, g, anneau, k: 0, erreurs: 0, fini: false };
    service.incident.bulle = bulle({ x: pos.x, z: pos.z }, '⚠️ Danger ! <small>Toucher ici</small>', { h: pos.y + 1.1, classe: 'danger', bouton: ouvrirIncident });
    ctx.viser(pos.x, pos.z);
    toast('⚠️ ' + esc(inc.titre) + ' ! Le service s’arrête.'); dire('Attention ! ' + inc.titre + '. Le service s’arrête. Touche le danger.');
  }
  function ouvrirIncident() {
    const I = service?.incident; if (!I) return;
    if (I.k >= ETAPES.length) { resume(); return; }
    const inc = I.inc, et = ETAPES[I.k], titre = et.id === 'moi' && inc.titreMoi ? inc.titreMoi : et.titre;
    const choix = melanger(inc[et.id].map((t, i) => ({ t, bon: i === 0 })));
    I.choix = choix;
    message(`<div class="mr-incident">
      <div class="mr-chaine">${ETAPES.map((x, i) => `<span class="${i < I.k ? 'fait' : i === I.k ? 'ici' : ''}">${x.icone} ${esc(x.id === 'moi' && inc.titreMoi ? inc.titreMoi : x.titre)}</span>`).join('<i>→</i>')}</div>
      <p class="mr-situation">${son(inc.situation)}<b>La situation :</b> ${esc(inc.situation)}</p>
      <h2>${son(et.question)}${et.icone} ${esc(et.id === 'moi' && inc.titreMoi ? 'Mon bon geste : que dois-je faire ?' : et.question)}</h2>
      <div class="mr-choix">${choix.map((c, i) => `<div style="display:flex;gap:.4rem;align-items:center"><button class="mr-btn" style="flex:1" data-inc="${i}">${esc(c.t)}</button>${son(c.t)}</div>`).join('')}</div>
      <p class="mr-retour" id="mr-inc-retour"></p>
      <p class="mr-sous">Pas de chrono : prends ton temps. Le service attend.</p></div>`);
    void titre;
  }
  document.getElementById('mr-message-contenu').addEventListener('click', ev => {
    const b = ev.target.closest('[data-inc]'); if (!b || !service?.incident) return;
    const I = service.incident, c = I.choix[+b.dataset.inc], r = document.getElementById('mr-inc-retour');
    if (c.bon) {
      b.classList.add('bon'); document.querySelectorAll('[data-inc]').forEach(x => { x.disabled = true; });
      r.textContent = '✅ Oui : ' + c.t; dire('Oui ! ' + c.t);
      I.k++; setTimeout(() => { if (!service || service.incident !== I) return; (I.k < ETAPES.length ? ouvrirIncident() : bilanIncident()); }, 1200);
    } else {
      b.classList.add('faux'); b.disabled = true; I.erreurs++;
      r.textContent = 'Pas tout à fait. Relis la situation, puis choisis une autre réponse.'; dire('Pas tout à fait. Essaie encore.');
    }
  });
  function bilanIncident() {
    const I = service.incident, inc = I.inc;
    message(`<div class="mr-incident"><h2>${son('Bravo, tu as cassé la chaîne ! ' + inc.explication)}🏅 Bravo, tu as cassé la chaîne !</h2>
      <div class="mr-bilan">${ETAPES.map(x => `<div><span>${x.icone}</span><small>${esc(x.id === 'moi' && inc.titreMoi ? inc.titreMoi : x.titre)}</small><b>${esc(inc[x.id][0])}</b></div>`).join('')}</div>
      <p class="mr-retenir">${esc(inc.explication)}</p>
      <div class="mr-haut"><button class="mr-btn mr-vert" data-fermer id="mr-ecarter">✨ Écarter le danger et reprendre le service</button></div></div>`);
    document.getElementById('mr-ecarter').onclick = resume;
  }
  function resume() {
    const I = service?.incident; if (!I) return;
    document.getElementById('mr-message').close();
    scene.remove(I.g); scene.remove(I.anneau); oterBulle(I.bulle);
    const e = etat(); e.incidents[I.inc.id] = (e.incidents[I.inc.id] || 0) + 1;
    const g = E.GAINS.incident + (I.erreurs ? 0 : 5);
    if (service.paye) { service.recette += g; toast(`✨ Danger écarté ! +${enEtoiles(g)} ⭐ à la fin du service${I.erreurs ? '' : ' (sans erreur !)'}`, true); }
    else toast('✨ Danger écarté !', true);
    service.incident = null; majBandeau(); enregistrer(); ctx.verifierObjectifs();
  }

  function finir(force) {
    if (!service) return;
    const s = service; service = null;
    for (const c of s.clients) { scene.remove(c.g); if (c.assiette) scene.remove(c.assiette); oterBulle(c.bulle); }
    if (s.incident) { scene.remove(s.incident.g); scene.remove(s.incident.anneau); oterBulle(s.incident.bulle); }
    serveur.taches = []; serveur.chemin = []; serveur.cible = null; serveur.g.position.set(POSTE_SERVEUR[0], 0, POSTE_SERVEUR[1]); serveur.g.rotation.y = 0; serveur.marche = false;
    document.body.classList.remove('en-service'); bandeau.hidden = true; document.getElementById('mr-ouvrir').textContent = '🔔 Ouvrir';
    const e = etat(), j = aujourdhui();
    if (s.servis > 0) e.services.total++; e.services.clients += s.servis;
    const gain = s.paye ? s.recette : 0;
    if (s.paye && (s.servis > 0 || s.recette > 0)) e.services.jours = { [j]: (e.services.jours[j] || 0) + 1 };
    const reste = E.GAINS.servicesParJour - (e.services.jours[j] || 0);
    message(`<h2>${son('Le service est fini. ' + s.servis + ' clients servis.')}${s.servis >= s.total && !force ? '🎉' : '🔔'} Le service est fini !</h2>
      <div class="mr-bilan"><div><span>😋</span><small>Clients servis</small><b>${s.servis}</b></div><div><span>⭐</span><small>Étoiles gagnées</small><b>${s.paye ? '+' + enEtoiles(gain) : '—'}</b></div><div><span>🪴</span><small>Bonus déco / client</small><b>+${bonusDeco()}</b></div><div><span>📜</span><small>Bonus carte / client</small><b>+${bonusCarte()}</b></div><div><span>👥</span><small>Bonus équipe / client</small><b>+${bonusEquipe()}</b></div></div>
      <p class="mr-sous">${s.paye ? `Services récompensés encore possibles aujourd’hui : ${Math.max(0, reste)}.` : 'Les services récompensés sont finis pour aujourd’hui : reviens demain ! Les exercices rapportent toujours.'} Plus de déco et plus de plats à ta carte = des clients plus contents.</p>
      ${blocEssai()}
      <div class="mr-haut"><button class="mr-btn mr-vert" data-fermer>Retour au restaurant</button></div>`);
    setTimeout(declencherPanne, 2500);
    if (gain) gagner(gain, 'Service : ' + s.servis + ' client' + (s.servis > 1 ? 's' : '') + ' servi' + (s.servis > 1 ? 's' : '')); else enregistrer();
    ctx.verifierObjectifs();
  }

  // La fin de la période d'essai : l'employeur décide (demande de Brahim, 13/12/2026).
  function finEssai(e) { return (e.salaries || []).find(s => s.contrat && !s.contrat.confirme && (e.services?.total || 0) - (s.contrat.debut || 0) >= (s.contrat.essaiServices || 3)); }
  function blocEssai() { const s = finEssai(etat()); if (!s) return '';
    return `<div class="mr-essai"><h3>${son('La période d’essai de ' + s.prenom + ' est terminée. Le garder ou arrêter le contrat ?')}⏳ La période d’essai de ${esc(s.prenom)} est terminée</h3>
      <p>${esc(s.prenom)} a fait ses services avec sérieux. L’employeur a vérifié ses compétences. Que décides-tu ?</p>
      <div class="mr-haut"><button class="mr-btn mr-vert" data-essaiok="${esc(s.poste)}">✅ Je garde ${esc(s.prenom)} : embauche définitive</button><button class="mr-btn mr-gris" data-essaistop="${esc(s.poste)}">J’arrête le contrat</button></div></div>`; }
  document.getElementById('mr-message-contenu').addEventListener('click', ev => {
    const t = ev.target.closest('[data-essaiok],[data-essaistop]'); if (!t) return; const e = etat();
    const s = (e.salaries || []).find(x => x.poste === (t.dataset.essaiok || t.dataset.essaistop)); if (!s) return;
    const bloc = t.closest('.mr-essai');
    if (t.dataset.essaiok) { s.contrat.confirme = true; bloc.innerHTML = `<p class="mr-retenir">✅ L’embauche de ${esc(s.prenom)} est définitive. ${s.contrat.type === 'apprentissage' ? 'Son apprentissage continue jusqu’au diplôme.' : 'Son CDI continue, sans limite de durée.'}</p>`; dire('L’embauche est définitive.'); }
    else { e.salaries = e.salaries.filter(x => x !== s); majSalaries(); bloc.innerHTML = `<p class="mr-retenir">Le contrat de ${esc(s.prenom)} s’arrête : pendant la période d’essai, l’employeur ou le salarié peut le rompre sans motif. Le poste est de nouveau libre : tu peux recruter.</p>`; }
    enregistrer(); ctx.verifierObjectifs();
  });

  // ───────── Boucle ─────────
  function tick(dt, t) {
    dt = Math.min(dt, .05);
    for (const s of salaries) s.g.userData.p?.userData.poser(s.action, anim() ? t : .5);
    if (tech) tickTech(dt, t);
    if (chef) { chef.g.rotation.y = chef.base.r + (anim() ? Math.sin(t * .7) * .35 : 0); const m = chef.g.children[0]; if (m) m.position.y = anim() ? Math.abs(Math.sin(t * 2.2)) * .012 : 0; }
    if (service && !service.incident) {
      service.prochain -= dt;
      if (service.aVenir > 0 && service.prochain <= 0) { nouveauClient(); service.prochain = 2.4; }
      for (const c of service.clients) {
        if (c.etat === 'entre') { if (avancer(c, dt)) asseoir(c); }
        else if (c.etat === 'mange') { c.t += dt; if (c.t > 6) payer(c); }
        else if (c.etat === 'part') { if (avancer(c, dt)) { scene.remove(c.g); c.etat = 'parti'; } }
        if (c.etat === 'entre' || c.etat === 'part') poser(c, 'marcher', t);
        else if (c.etat === 'mange') poser(c, 'manger', c.t);
        else if (c.etat === 'attend') poser(c, 'assis', 1);
      }
      // le serveur
      if (serveur.cible) { if (avancer(serveur, dt)) { if (serveur.cible.etat === 'attend') servir(serveur.cible); serveur.cible = null; serveur.chemin = [[0, .6], POSTE_SERVEUR]; } }
      else if (serveur.taches.length && !serveur.chemin.length) { const c = serveur.taches.shift(); const sx = c.place.x + Math.cos(c.place.r) * .6, sz = c.place.z - Math.sin(c.place.r) * .6; serveur.cible = c; serveur.chemin = [[0, .6], [sx, sz]]; }
      else if (serveur.chemin.length) { if (avancer(serveur, dt)) serveur.g.rotation.y = 0; }
      if (!service.incidentDeclenche && service.servis + service.clients.filter(c => c.etat === 'mange').length >= Math.max(1, Math.ceil(service.total / 2) - 1) && service.clients.some(c => c.etat === 'mange')) declencher();
      service.clients = service.clients.filter(c => c.etat !== 'parti');
      if (service.aVenir <= 0 && !service.clients.length && !serveur.cible) finir(false);
    }
    if (service?.incident) { const a = service.incident.anneau, s = 1 + (anim() ? Math.sin(t * 5) * .15 : 0); a.scale.set(s, s, s); }
    if (serveur) balancer(serveur, t);
    if (bulles.size) placerBulles();
  }

  // ───────── Le vestiaire « Mon équipe » ─────────
  const CHOIX_TENUE = [
    { slot: 'head', titre: 'Sur la tête', items: [[null, 'Rien'], ['epi-charlotte', 'Charlotte'], ['epi-calot', 'Calot'], ['epi-toque', 'Toque'], ['epi-casquette-cuisine', 'Casquette de cuisine']] },
    { slot: 'top', titre: 'La veste', items: [[null, 'Tee-shirt'], ['epi-veste', 'Veste de cuisine blanche'], ['epi-veste-cuisine-couleur', 'Veste de cuisine anthracite']] },
    { slot: 'bottoms', titre: 'Le pantalon', items: [[null, 'Jean'], ['epi-pantalon', 'Pantalon de cuisine'], ['epi-pantalon-pied-de-poule', 'Pantalon pied-de-poule']] },
    { slot: 'apron', titre: 'Le tablier', items: [[null, 'Pas de tablier'], ['epi-tablier', 'Tablier de cuisine'], ['epi-tablier-taille', 'Tablier à la taille']] },
    { slot: 'feet', titre: 'Les chaussures', items: [['repere-baskets', 'Baskets'], ['repere-tongs', 'Tongs'], ['epi-chaussures', 'Chaussures antidérapantes'], ['epi-chaussures-cuisine', 'Chaussures de cuisine'], ['epi-bottes', 'Bottes de protection']] },
  ];
  let quiEquipe = 'chef';
  function htmlEquipe() {
    const e = etat(), p = e.equipe[quiEquipe], chefOk = E.tenueComplete(e.equipe.chef.tenue);
    const rangee = (titre, cle, liste) => `<h3>${esc(titre)}</h3><div class="mr-nuances">${liste.map(([v, nom, style]) => `<button class="mr-nuance ${p[cle] === v ? 'choisie' : ''}" data-eq="${cle}:${v}">${style ? `<span class="pastille" style="${style}"></span>` : ''}${esc(nom)}</button>`).join('')}</div>`;
    const debut = `<h2>${son('Mon équipe. Toi, tu es le chef-gérant : choisis ton apparence et mets ta tenue professionnelle. Tes salariés sont d’autres personnes : tu ne choisis pas leur apparence, tu les équipes et tu les formes.')}Mon équipe</h2>
     <div class="mr-onglets"><button data-qui="chef" class="${quiEquipe === 'chef' ? 'actif' : ''}">👩‍🍳 Moi, le chef-gérant</button><button data-qui="serveur" class="${quiEquipe === 'serveur' ? 'actif' : ''}">🧑‍🍽 Le serveur</button><button data-qui="recruter" class="${quiEquipe === 'recruter' ? 'actif' : ''}">➕ Recruter</button></div>`;
    if (quiEquipe === 'recruter') return debut + htmlRecruter();
    return debut + `
     <div class="mr-portrait"><img data-perso="${quiEquipe}" alt="Aperçu du personnage"></div>
     ${quiEquipe !== 'chef' ? `<p class="mr-sous">🤝 Le serveur est un salarié, une autre personne que toi : tu ne choisis pas son apparence. Comme employeur, tu lui fournis sa tenue de travail et tu le formes à la sécurité.</p>` : `<p class="mr-sous">C’est toi ! Choisis ton apparence.</p>
     ${rangee('Personnage', 'sex', [['femme', 'Femme'], ['homme', 'Homme']])}
     ${rangee('Peau', 'skin', SKINS.map((c, i) => [c, 'Teinte ' + (i + 1), 'background:' + c]))}
     ${rangee('Cheveux', 'hair', HAIRS.map((c, i) => [c, ['Bruns', 'Châtains', 'Blonds', 'Gris'][i] || 'Couleur ' + (i + 1), 'background:' + c]))}
     ${rangee('Coiffure', 'hairStyle', [['court', 'Courts'], ['attache', 'Attachés'], ['libre', 'Libres']])}`}
     ${quiEquipe === 'chef' ? `<h2 style="margin-top:1rem">${son('Le vestiaire. Mets ta tenue professionnelle complète.')}🧥 Le vestiaire</h2>
       <div class="mr-liste">${E.TENUE_REGLES.map(r => { const ok = r.ok(p.tenue[r.slot]); return `<div class="mr-carte ${ok ? 'ok' : ''}"><div class="txt"><b>${ok ? '✅' : '⬜'} ${esc(r.titre)}</b><small>${esc(r.aide)}</small></div>${son(r.titre + '. ' + r.aide)}</div>`; }).join('')}</div>
       ${CHOIX_TENUE.map(c => `<h3>${esc(c.titre)}</h3><div class="mr-nuances">${c.items.map(([v, nom]) => `<button class="mr-nuance ${(p.tenue[c.slot] ?? null) === v ? 'choisie' : ''}" data-tenue="${c.slot}:${v ?? ''}">${esc(nom)}</button>`).join('')}</div>`).join('')}
       <p class="mr-sous">${chefOk ? '🏅 Tenue professionnelle complète !' : 'Complète la tenue pour réussir le contrôle « Tenue professionnelle ».'}</p>` : ''}`;
  }
  function apresRendu(racine) {
    racine.querySelectorAll('img[data-perso]').forEach(im => { const p = etat().equipe[im.dataset.perso]; ctx.vignettePerso(p.sex === 'homme' ? 'personnage-homme' : 'personnage-femme', tenue(p)).then(u => { im.src = u; }); });
  }
  function clicEquipe(t) {
    const e = etat(), p = e.equipe[quiEquipe], d = t.dataset;
    if (d.qui) { quiEquipe = d.qui; return true; }
    if (d.recruter) { lancerRecrutement(d.recruter); return false; }
    if (d.eq) { if (quiEquipe !== 'chef') return false; const [k, v] = d.eq.split(':'); p[k] = v; } // seul l'avatar de l'élève se personnalise
    else if (d.tenue) { const [k, v] = d.tenue.split(':'); p.tenue[k] = v || null; }
    else return false;
    majEquipe(); enregistrer(); ctx.verifierControles(); ctx.verifierObjectifs(); return true;
  }

  // ═════════ Les pannes et les signalements ═════════
  let bullesPannes = [], P = null, tech = null;
  const typePanne = type => PANNES.find(x => x.types.includes(type));
  function majPannes() {
    const e = etat(); e.pannes = e.pannes || {};
    for (const b of bullesPannes) oterBulle(b); bullesPannes = [];
    for (const [uid, pa] of Object.entries(e.pannes)) {
      const o = e.objets.find(x => x.uid === uid); if (!o) { delete e.pannes[uid]; continue; }
      o.panne = true; const g = ctx.objets3d.get(uid); if (!g || !o.place) continue;
      const enReparation = tech?.uid === uid;
      bullesPannes.push(bulle(g, enReparation ? '🔧 Réparation…' : `🔧 En panne <small>Signaler</small>`, { h: BY_ID[o.type].size[1] + .5, classe: 'danger', bouton: enReparation ? null : () => ouvrirPanne(uid) }));
    }
  }
  function declencherPanne() {
    const e = etat(); if (service || tech) return; e.pannes = e.pannes || {};
    if (Object.keys(e.pannes).length || (e.services.total || 0) < 2 || Math.random() > .5) return;
    const vues = e.pannesVues || {};
    const possibles = e.objets.filter(o => o.place && typePanne(o.type));
    if (!possibles.length) return;
    const neufs = possibles.filter(o => !vues[typePanne(o.type).id]), o = hasard(neufs.length ? neufs : possibles), pa = typePanne(o.type);
    e.pannes[o.uid] = { id: pa.id, depuis: aujourdhui() }; o.panne = true; ctx.afficherObjet(o);
    enregistrer(); majPannes(); ctx.verifierControles();
    ctx.viser(o.x, o.z);
    toast(`${pa.signe} ${esc(pa.titre)} ! Touche « En panne » pour le signaler.`); dire('Attention : ' + pa.titre + '. Touche « En panne » pour le signaler.');
  }
  function ouvrirPanne(uid) {
    const e = etat(), pa = PANNES.find(x => x.id === e.pannes[uid]?.id); if (!pa) return;
    if (!P || P.uid !== uid) P = { uid, pa, k: 0, erreurs: 0 };
    if (P.k >= ETAPES_PANNE.length) { bilanPanne(); return; }
    const et = ETAPES_PANNE[P.k]; P.choix = melanger(pa[et.id].map((t, i) => ({ t, bon: i === 0 })));
    message(`<div class="mr-incident">
      <div class="mr-chaine">${ETAPES_PANNE.map((x, i) => `<span class="${i < P.k ? 'fait' : i === P.k ? 'ici' : ''}">${x.icone} ${esc(x.titre)}</span>`).join('<i>→</i>')}</div>
      <p class="mr-situation">${son(pa.situation)}<b>${pa.signe} Ce que tu vois :</b> ${esc(pa.situation)}</p>
      <h2>${son(et.question)}${et.icone} ${esc(et.question)}</h2>
      <div class="mr-choix">${P.choix.map((c, i) => `<div style="display:flex;gap:.4rem;align-items:center"><button class="mr-btn" style="flex:1" data-panne="${i}">${esc(c.t)}</button>${son(c.t)}</div>`).join('')}</div>
      <p class="mr-retour" id="mr-panne-retour"></p></div>`);
  }
  document.getElementById('mr-message-contenu').addEventListener('click', ev => {
    const b = ev.target.closest('[data-panne]'); if (!b || !P || b.disabled) return;
    const c = P.choix[+b.dataset.panne], r = document.getElementById('mr-panne-retour');
    if (c.bon) {
      b.classList.add('bon'); document.querySelectorAll('[data-panne]').forEach(x => { x.disabled = true; });
      r.textContent = '✅ Oui : ' + c.t; dire('Oui ! ' + c.t); P.k++;
      const cur = P; setTimeout(() => { if (P === cur && document.getElementById('mr-message').open) (P.k < ETAPES_PANNE.length ? ouvrirPanne(P.uid) : bilanPanne()); }, 1200);
    } else { b.classList.add('faux'); b.disabled = true; P.erreurs++; r.textContent = 'Pas tout à fait. Relis ce que tu vois, puis choisis une autre réponse.'; dire('Pas tout à fait. Essaie encore.'); }
  });
  function bilanPanne() {
    const pa = P.pa;
    message(`<div class="mr-incident"><h2>${son('Bien signalé ! ' + pa.explication)}📣 Bien signalé !</h2>
      <div class="mr-bilan">${ETAPES_PANNE.map(x => `<div><span>${x.icone}</span><small>${esc(x.titre)}</small><b>${esc(pa[x.id][0])}</b></div>`).join('')}</div>
      <p class="mr-retenir">${esc(pa.explication)}</p>
      <p class="mr-sous">Le contrat d’entretien du restaurant paie la réparation. Pour éviter les pannes : l’entretien et les vérifications régulières.</p>
      <div class="mr-haut"><button class="mr-btn mr-vert" id="mr-technicien">🔧 Appeler le technicien</button></div></div>`);
    document.getElementById('mr-technicien').onclick = () => { document.getElementById('mr-message').close(); appelerTechnicien(); };
  }
  function devant(o, d = .75) {
    const x = o.x + Math.sin(o.r) * d, z = o.z + Math.cos(o.r) * d, k = E.PIECES.find(p => p.id === o.piece) || E.PIECES[0];
    return [Math.min(k.x1 - .3, Math.max(k.x0 + .3, x)), Math.min(k.z1 - .3, Math.max(k.z0 + .3, z))];
  }
  function appelerTechnicien() {
    const e = etat(), cur = P; P = null; if (!cur) return;
    const o = e.objets.find(x => x.uid === cur.uid); if (!o) { delete e.pannes[cur.uid]; majPannes(); return; }
    const cote = Math.random() < .5 ? -1 : 1, g = personneCatalogue(hasard(['resto4-maintenance-1', 'resto4-maintenance-2'])) || personneAnimee({ role: 'equipe', tenue: 'plonge', sex: Math.random() < .5 ? 'femme' : 'homme', skin: hasard(SKINS), hair: hasard(HAIRS.slice(0, 3)), hairStyle: 'court', finish: 'blue' });
    // Il apporte sa caisse à outils (lot 4) et la pose près de l'appareil.
    if (BY_ID['resto4-caisse-outils']) { const c = ctx.fabriquer('resto4-caisse-outils'); c.visible = false; scene.add(c); g.userData.caisse = c; }
    g.position.set(cote * 11.5, 0, 10.6); scene.add(g);
    const [fx, fz] = devant(o), dedans = o.z < 0 ? [[0, 4.2], [0, .6], [fx, Math.min(fz, -.3)]] : [[0, 4.2]];
    tech = { g, uid: o.uid, pa: cur.pa, erreurs: cur.erreurs, cote, chemin: [[cote * 1.2, 10.3], [0, 9.2], [0, 5.9], ...dedans, [fx, fz]], vitesse: 1.6, etat: 'va', t: 0, cible: o };
    tech.bulle = bulle(g, '🔧', { h: 2 }); majPannes(); ctx.viser(o.x, o.z);
    dire('Le technicien arrive pour réparer.');
  }
  function tickTech(dt, t) {
    const T = tech, p = T.g.userData.p?.userData;
    if (T.etat === 'va') { p?.poser('marcher', anim() ? t : .5); if (avancer(T, dt)) { T.etat = 'repare'; T.t = 0; T.g.rotation.y = Math.atan2(T.cible.x - T.g.position.x, T.cible.z - T.g.position.z); } }
    else if (T.etat === 'repare') {
      const c = T.g.userData.caisse; if (c && !c.visible) { c.visible = true; c.position.set(T.g.position.x + .35, 0, T.g.position.z); }
      p?.poser(p?.actions?.includes('reparer') ? 'reparer' : 'laver', anim() ? t : .5); T.t += dt; if (T.t > 4) finirReparation();
    }
    else if (T.etat === 'part') { p?.poser('marcher', anim() ? t : .5); if (avancer(T, dt)) { oterBulle(T.bulle); scene.remove(T.g); if (T.g.userData.caisse) scene.remove(T.g.userData.caisse); tech = null; } }
  }
  function finirReparation() {
    const T = tech, e = etat(), o = e.objets.find(x => x.uid === T.uid);
    delete e.pannes[T.uid]; if (o) { delete o.panne; ctx.afficherObjet(o); }
    e.pannesVues = e.pannesVues || {}; const premiere = !e.pannesVues[T.pa.id]; e.pannesVues[T.pa.id] = (e.pannesVues[T.pa.id] || 0) + 1;
    oterBulle(T.bulle); T.bulle = bulle(T.g, '✅ Réparé', { h: 2, classe: 'paie' });
    const g = premiere ? E.GAINS.incident + (T.erreurs ? 0 : 5) : 5;
    gagner(g, 'Panne signalée : ' + T.pa.titre);
    T.etat = 'part'; if (T.g.userData.caisse) T.g.userData.caisse.visible = false;
    T.chemin = (T.cible.z < 0 ? [[0, .6], [0, 4.2]] : [[0, 4.2]]).concat([[0, 5.9], [0, 9.2], [T.cote * 1.2, 10.3], [T.cote * 11.5, 10.6]]);
    majPannes(); ctx.verifierControles(); ctx.verifierObjectifs();
  }

  // ═════════ Recruter des salariés ═════════
  let salaries = [];
  const bonusEquipe = () => Math.min(3, (etat().salaries || []).length);
  function posteSalarie(s, i) {
    const e = etat(), po = POSTES.find(x => x.id === s.poste), k = E.PIECES.find(p => p.id === po.piece);
    const types = { commis: ['table', 'island', 'resto1-plan'], plongeur: ['double-sink', 'sink', 'dishwasher'], serveur2: [] }[po.id] || [];
    const o = e.objets.find(x => x.place && x.piece === po.piece && types.includes(x.type) && !x.panne);
    if (o) { const [x, z] = devant(o, BY_ID[o.type].size[2] / 2 + .4); return { x, z, r: o.r + Math.PI }; }
    if (po.id === 'serveur2') return { x: -POSTE_SERVEUR[0], z: POSTE_SERVEUR[1] + .2 + i * .1, r: 0 };
    return { x: (k.x0 + k.x1) / 2 + i * .5, z: (k.z0 + k.z1) / 2, r: Math.PI };
  }
  function majSalaries() {
    for (const s of salaries) scene.remove(s.g); salaries = [];
    (etat().salaries || []).forEach((s, i) => {
      const po = POSTES.find(x => x.id === s.poste); if (!po) return;
      const g = personneAnimee({ role: 'equipe', tenue: po.tenue, sex: s.sex, skin: s.skin, hair: s.hair, hairStyle: s.hairStyle, finish: s.finish || 'green', barbe: !!s.barbe, lunettes: !!s.lunettes });
      const pos = posteSalarie(s, i); g.position.set(pos.x, 0, pos.z); g.rotation.y = pos.r; scene.add(g);
      salaries.push({ g, action: po.action });
    });
  }
  function htmlRecruter() {
    const e = etat(), n = E.etoiles(e.objets, e), deja = e.salaries || [];
    return `<p class="mr-sous">${son('Recruter un salarié. Choisis un poste, remets-lui ses équipements de travail, puis fais-lui l’accueil sécurité.')}Chaque salarié travaille dans ton restaurant : avec une équipe, tes services rapportent plus d’étoiles.</p>
     ${deja.length ? `<h3>Mon équipe</h3><div class="mr-liste">${deja.map(s => { const po = POSTES.find(x => x.id === s.poste); return `<div class="mr-carte ok"><div class="txt"><b>${po.emoji} ${esc(s.prenom)}</b><small>${esc(po.nom)} · arrivé(e) le ${esc(s.depuis)}${s.contrat ? ' · ' + esc(CONTRATS.find(k => k.id === s.contrat.type)?.nom || '') + (s.contrat.confirme ? ' · embauche définitive' : ' · période d’essai : ' + esc(s.contrat.essai || '')) : ''}</small></div></div>`; }).join('')}</div>` : ''}
     <h3>Les postes</h3><div class="mr-liste">${POSTES.map(po => { const pris = deja.some(s => s.poste === po.id), ok = n >= po.etoiles;
       return `<div class="mr-carte ${pris ? 'ok' : ''}"><div class="txt"><b>${po.emoji} ${esc(po.nom)}</b><small>${esc(po.texte)}${ok ? '' : ` · ⭐ ${po.etoiles} étoiles au contrôle`}</small></div>${son(po.nom + '. ' + po.texte)}${pris ? '<span class="mr-badge">Recruté</span>' : `<button class="mr-btn ${ok ? 'mr-or' : 'mr-gris'}" data-recruter="${po.id}" ${ok ? '' : 'disabled'}>${ok ? 'Recruter' : '🔒'}</button>`}</div>`; }).join('')}</div>`;
  }
  let R = null;
  const posteGenre = (po, sex) => { const [m, f] = po.nom.toLowerCase().split(' ou '); return f && sex === 'femme' ? f : m; };
  function lancerRecrutement(id) {
    const po = POSTES.find(x => x.id === id); if (!po) return;
    const metier = po.piece === 'salle' ? 'salle' : 'cuisine', profils = melanger(PROFILS.filter(p => p.metier === metier)).slice(0, 3);
    const candidats = melanger(CANDIDATS).slice(0, profils.length).map((c, i) => ({ ...c, ...profils[i], prenom: c.prenom, skin: hasard(SKINS), hair: hasard(HAIRS.slice(0, 3)), finish: hasard(['blue', 'green', 'yellow', 'red']) }));
    R = { po, candidats, etape: 'choix', voir: null, contrat: null, essai: null, remis: new Set(), q: 0, erreurs: 0, ordre: ACCUEIL.map(a => melanger(a.choix.map((t, i) => ({ t, bon: i === 0 })))) };
    dessinerRecrutement();
  }
  function dessinerRecrutement() {
    const { po } = R, fil = ['Choisir', 'Le contrat', 'Équiper', 'Accueil sécurité', 'Bienvenue'], idx = { choix: 0, contrat: 1, signer: 1, equiper: 2, accueil: 3, fin: 4 }[R.etape];
    const chaine = `<div class="mr-chaine">${fil.map((f, i) => `<span class="${i < idx ? 'fait' : i === idx ? 'ici' : ''}">${f}</span>`).join('<i>→</i>')}</div>`;
    const nomResto = esc(etat().nom || 'Mon restaurant');
    if (R.etape === 'choix' && R.voir) { const c = R.candidats[R.voir.i];
      if (R.voir.quoi === 'cv') message(`<div class="mr-incident">${chaine}<div class="mr-cv"><div class="cv-tete"><b>${esc(c.prenom)}</b><span>${esc(c.titre)}</span></div>
        <h4>Profil professionnel</h4><p>${esc(c.profil)}</p>
        <h4>Formation</h4>${c.formation.map(([d, t, l]) => `<p><b>${esc(d)}</b> · ${esc(t)}<br><small>${esc(l)}</small></p>`).join('')}
        <h4>Parcours professionnel</h4>${c.parcours.map(([d, t, m]) => `<p><b>${esc(d)}</b> · ${esc(t)}<br><small>${esc(m)}</small></p>`).join('')}
        <h4>Compétences</h4><p>${c.competences.map(esc).join(' · ')}</p><h4>Langues</h4><p>${esc(c.langues)}</p><h4>Centres d’intérêt</h4><p>${esc(c.loisirs)}</p></div>
        <div class="mr-haut"><button class="mr-btn mr-gris" data-cvretour>← Les candidats</button><button class="mr-btn" data-cvlettre="${R.voir.i}">✉️ Sa lettre</button><button class="mr-btn mr-vert" data-cand="${R.voir.i}">Je choisis ${esc(c.prenom)}</button></div></div>`);
      else message(`<div class="mr-incident">${chaine}<div class="mr-lettre"><p>Madame, Monsieur,</p><p>Je souhaite rejoindre votre restaurant « ${nomResto} » comme ${esc(posteGenre(po, c.sex))}. ${esc(c.lettre)}</p><p>Mes points forts : ${c.competences.map(x => esc(x.toLowerCase())).join(', ')}. Je recherche ${esc(c.souhait)}.</p><p>Je me tiens à votre disposition pour un entretien.</p><p>Veuillez agréer, Madame, Monsieur, mes salutations distinguées.</p><p style="text-align:right"><b>${esc(c.prenom)}</b></p></div>
        <div class="mr-haut"><button class="mr-btn mr-gris" data-cvretour>← Les candidats</button><button class="mr-btn" data-cvvoir="${R.voir.i}">📄 Son CV</button><button class="mr-btn mr-vert" data-cand="${R.voir.i}">Je choisis ${esc(c.prenom)}</button></div></div>`);
    }
    else if (R.etape === 'choix') message(`<div class="mr-incident">${chaine}<h2>${son('Qui veux-tu recruter comme ' + po.nom + ' ? Lis le CV et la lettre de motivation de chaque candidat.')}${po.emoji} Recruter : ${esc(po.nom)}</h2><p class="mr-sous">${esc(po.texte)} Lis le CV et la lettre de motivation, puis choisis la personne.</p>
      <div class="mr-liste">${R.candidats.map((c, i) => `<div class="mr-carte"><div class="txt"><b>${c.sex === 'femme' ? '👩' : '👨'} ${esc(c.prenom)}</b><small>${esc(c.titre)}</small></div><button class="mr-btn mr-gris" data-cvvoir="${i}">📄 CV</button><button class="mr-btn mr-gris" data-cvlettre="${i}">✉️ Lettre</button><button class="mr-btn mr-vert" data-cand="${i}">Choisir</button></div>`).join('')}</div></div>`);
    else if (R.etape === 'contrat') message(`<div class="mr-incident">${chaine}<h2>${son('Quel contrat proposes-tu à ' + R.c.prenom + ' ?')}📝 Quel contrat pour ${esc(R.c.prenom)} ?</h2>
      <p class="mr-situation">${esc(R.c.prenom)} : ${esc(R.c.titre)}. Recherche ${esc(R.c.souhait)}.</p>
      <div class="mr-liste">${CONTRATS.map(k => `<div class="mr-carte"><div class="txt"><b>${esc(k.nom)}</b><small>${esc(k.long)} : ${esc(k.texte)}</small></div>${son(k.long + '. ' + k.texte)}<button class="mr-btn mr-brique" data-contrat="${k.id}">Proposer</button></div>`).join('')}</div>
      <p class="mr-retour" id="mr-rec-retour">${R.msg || ''}</p>
      ${R.contrat === 'cdi' ? `<h3>${son('La période d’essai. Au début du contrat, elle permet à l’employeur de vérifier les compétences du salarié, et au salarié de vérifier que le poste lui convient.')}La période d’essai</h3><p class="mr-sous">Au début du contrat, elle permet à l’employeur de vérifier les compétences du salarié, et au salarié de vérifier que le poste lui convient. Pendant l’essai, chacun peut arrêter le contrat sans donner de motif.</p>
        <div class="mr-choix">${ESSAIS.map(x => `<button class="mr-btn" data-essai="${x.id}">${esc(x.nom)}</button>`).join('')}</div>` : ''}
      <p class="mr-source">📚 Delagrave, Les Parcours Pros PSE CAP, p. 92-93 ; Gestion appliquée CAP, p. 110-112.</p></div>`);
    else if (R.etape === 'signer') { const k = CONTRATS.find(x => x.id === R.contrat), essai = R.contrat === 'apprentissage' ? ESSAI_APPRENTI.nom : ESSAIS.find(x => x.id === R.essai).nom;
      message(`<div class="mr-incident">${chaine}<div class="mr-contrat"><h3>Contrat de travail</h3>
        <p>Entre le restaurant « ${nomResto} », l’employeur, et <b>${esc(R.c.prenom)}</b>, le salarié.</p>
        <p><b>Article 1 – Nature du contrat :</b> ${esc(k.long)}${R.contrat === 'apprentissage' ? ', pour préparer le diplôme au CFA' : ''}, à compter du ${esc(aujourdhui().split('-').reverse().join('/'))}. Poste : ${esc(posteGenre(po, R.c.sex))}.</p>
        <p><b>Article 2 – Période d’essai :</b> ${esc(essai)}. Pendant cette période, le contrat peut être rompu par l’employeur ou le salarié sans justification.</p>
        <p><b>Article 3 – Durée du travail :</b> 35 heures par semaine.</p>
        <p><b>Article 4 – Rémunération :</b> selon la convention collective des hôtels, cafés, restaurants.</p>
        <p><b>Article 5 – Congés payés :</b> 2,5 jours ouvrables par mois de travail.</p>
        <div class="mr-signatures"><div>L’employeur<br>${R.signe ? '<i>✍️ signé</i>' : '…'}</div><div>${esc(R.c.prenom)}<br>${R.signe ? '<i>✍️ signé</i>' : '…'}</div></div></div>
        ${R.signe ? `<p class="mr-retenir">📌 Avant le premier jour, l’employeur fait la déclaration préalable à l’embauche (DPAE) à l’Urssaf.</p><div class="mr-haut" style="justify-content:flex-end"><button class="mr-btn mr-vert" data-versequiper>Suivant : les équipements →</button></div>`
          : `<div class="mr-haut" style="justify-content:flex-end"><button class="mr-btn mr-gris" data-recontrat>← Changer</button><button class="mr-btn mr-vert" data-signer>✍️ Signer le contrat</button></div>`}</div>`); }
    else if (R.etape === 'equiper') message(`<div class="mr-incident">${chaine}<h2>${son('Remets à ' + R.c.prenom + ' ses équipements de travail. Choisis tout ce qu’il faut, et seulement ce qu’il faut.')}🧥 Les équipements de ${esc(R.c.prenom)}</h2>
      <p class="mr-sous">L’employeur fournit les équipements de travail. Touche tout ce qu’il faut pour ce poste, puis « Remettre ».</p>
      <div class="mr-nuances">${po.equipements.map(q => `<button class="mr-nuance ${R.remis.has(q.id) ? 'choisie' : ''}" data-equip="${q.id}">${R.remis.has(q.id) ? '✅ ' : ''}${esc(q.nom)}</button>`).join('')}</div>
      <p class="mr-retour" id="mr-rec-retour">${R.msg || ''}</p><div class="mr-haut"><button class="mr-btn mr-vert" data-remettre>🎁 Remettre</button></div></div>`);
    else if (R.etape === 'accueil') { const a = ACCUEIL[R.q];
      message(`<div class="mr-incident">${chaine}<p class="mr-situation">Le premier jour, tu fais à ${esc(R.c.prenom)} l’<b>accueil sécurité</b> (${R.q + 1} / ${ACCUEIL.length}).</p><h2>${son(a.q)}${esc(a.q)}</h2>
      <div class="mr-choix">${R.ordre[R.q].map((c, i) => `<div style="display:flex;gap:.4rem;align-items:center"><button class="mr-btn" style="flex:1" data-acc="${i}">${esc(c.t)}</button>${son(c.t)}</div>`).join('')}</div><p class="mr-retour" id="mr-rec-retour"></p></div>`); }
    else message(`<div class="mr-incident" style="text-align:center">${chaine}<p style="font-size:3rem;margin:.2rem">${po.emoji}</p><h2>${son('Bienvenue à ' + R.c.prenom + ' dans ton équipe !')}Bienvenue à ${esc(R.c.prenom)} !</h2>
      <p class="mr-retenir">Un nouveau salarié reçoit ses équipements et un accueil sécurité dès le premier jour. On lui montre les gestes, les dangers et qui prévenir.</p>
      <div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-fermer>Au travail !</button></div></div>`);
  }
  document.getElementById('mr-message-contenu').addEventListener('click', ev => {
    if (!R) return; const t = ev.target.closest('button'); if (!t || t.disabled) return; const d = t.dataset;
    if (d.cvvoir) { R.voir = { i: +d.cvvoir, quoi: 'cv' }; dessinerRecrutement(); }
    else if (d.cvlettre) { R.voir = { i: +d.cvlettre, quoi: 'lettre' }; dessinerRecrutement(); }
    else if (d.cvretour !== undefined) { R.voir = null; dessinerRecrutement(); }
    else if (d.cand) { R.c = R.candidats[+d.cand]; R.voir = null; R.etape = 'contrat'; R.msg = ''; dessinerRecrutement(); }
    else if (d.contrat) { const avis = avisContrat(d.contrat, R.c);
      if (avis) { R.erreurs++; R.contrat = null; R.msg = '❌ ' + avis; dire(avis); dessinerRecrutement(); return; }
      R.contrat = d.contrat; R.msg = '✅ ' + (d.contrat === 'cdi' ? 'Un CDI : choisis maintenant la période d’essai.' : 'Le contrat d’apprentissage : la période d’essai dure les 45 premiers jours de travail dans l’entreprise.');
      if (d.contrat === 'apprentissage') { R.etape = 'signer'; R.msg = ''; } dessinerRecrutement(); }
    else if (d.essai) { const x = ESSAIS.find(y => y.id === d.essai);
      if (!x.ok) { R.erreurs++; R.msg = '❌ ' + x.pourquoi; dire(x.pourquoi); dessinerRecrutement(); return; }
      R.essai = x.id; R.etape = 'signer'; R.msg = ''; dessinerRecrutement(); }
    else if (d.recontrat !== undefined) { R.etape = 'contrat'; R.contrat = null; R.essai = null; dessinerRecrutement(); }
    else if (d.signer !== undefined) { R.signe = true; dire('Le contrat est signé.'); dessinerRecrutement(); }
    else if (d.versequiper !== undefined) { R.etape = 'equiper'; dessinerRecrutement(); }
    else if (d.equip) { R.remis.has(d.equip) ? R.remis.delete(d.equip) : R.remis.add(d.equip); R.msg = ''; dessinerRecrutement(); }
    else if (d.remettre !== undefined) {
      const manque = R.po.equipements.filter(q => q.bon && !R.remis.has(q.id)), trop = R.po.equipements.filter(q => !q.bon && R.remis.has(q.id));
      if (!manque.length && !trop.length) { R.etape = 'accueil'; R.msg = ''; dire('Bravo, tout est remis.'); dessinerRecrutement(); return; }
      R.erreurs++;
      R.msg = (trop.length ? '❌ À retirer : ' + trop.map(q => q.nom + ' (' + q.pourquoi + ')').join(' ; ') + '. ' : '') + (manque.length ? `Il manque encore ${manque.length} équipement${manque.length > 1 ? 's' : ''}.` : '');
      dire(R.msg); dessinerRecrutement();
    }
    else if (d.acc) {
      const c = R.ordre[R.q][+d.acc], r = document.getElementById('mr-rec-retour');
      if (!c.bon) { t.classList.add('faux'); t.disabled = true; R.erreurs++; r.textContent = 'Pas tout à fait. Essaie encore.'; dire('Pas tout à fait.'); return; }
      t.classList.add('bon'); document.querySelectorAll('[data-acc]').forEach(x => { x.disabled = true; }); dire('Oui ! ' + c.t);
      const cur = R; setTimeout(() => { if (R !== cur) return; R.q++; if (R.q >= ACCUEIL.length) embaucher(); else dessinerRecrutement(); }, 1000);
    }
  });
  document.getElementById('mr-message').addEventListener('close', () => { if (R && R.etape !== 'fin') R = null; else if (R?.etape === 'fin') { R = null; ctx.redessiner?.(); } P = null; });
  function embaucher() {
    const e = etat(), c = R.c; e.salaries = e.salaries || [];
    if (!e.salaries.some(s => s.poste === R.po.id)) e.salaries.push({ poste: R.po.id, prenom: c.prenom, sex: c.sex, skin: c.skin, hair: c.hair, hairStyle: c.hairStyle, barbe: !!c.barbe, lunettes: !!c.lunettes, finish: c.finish, depuis: aujourdhui(), diplome: c.titre, contrat: { type: R.contrat, essai: R.contrat === 'apprentissage' ? ESSAI_APPRENTI.nom : ESSAIS.find(x => x.id === R.essai)?.nom, essaiServices: R.contrat === 'apprentissage' ? ESSAI_APPRENTI.services : ESSAIS.find(x => x.id === R.essai)?.services || 3, debut: e.services?.total || 0, confirme: false } });
    R.etape = 'fin'; dessinerRecrutement(); majSalaries();
    gagner(E.GAINS.exoPremier + (R.erreurs ? 0 : 10), 'Nouveau salarié : ' + c.prenom);
    ctx.verifierObjectifs();
  }

  // Tout le monde dans la scène : sert à ouvrir les portes au passage.
  const personnes = () => [chef?.g, serveur?.g, tech?.g, ...salaries.map(s => s.g), ...(service?.clients || []).map(c => c.g)].filter(Boolean);
  return { personnes, majEquipe, ouvrir, finir, enService, tick, htmlEquipe, apresRendu, clicEquipe, declencherPanne };
}
