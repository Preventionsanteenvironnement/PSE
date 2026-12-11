// vie.mjs — la vie du restaurant : l'équipe (cuisinier, serveur), le vestiaire, le service avec des clients,
// et les dangers qui surgissent pendant le service (séances 3 à 7). Aucun chronomètre : rien ne presse l'élève,
// le service s'arrête tant qu'un danger n'est pas écarté.
import { INCIDENTS, ETAPES } from './incidents.mjs';
import { SKINS, HAIRS } from './bibliotheque-3d/personnages-core.mjs';
import { creerPersonneAnimee } from './bibliotheque-3d/restaurant/animes.mjs';

const melanger = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const hasard = a => a[Math.floor(Math.random() * a.length)];
const angle = (de, vers, k) => { let d = vers - de; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return de + d * k; };

const CUISSON = ['range', 'island', 'island-hood', 'oven', 'convection', 'griddle', 'fryer'];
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
  }

  // ───────── Déplacements ─────────
  function avancer(p, dt) {
    if (!p.chemin.length) { p.marche = false; return true; }
    const [tx, tz] = p.chemin[0], dx = tx - p.g.position.x, dz = tz - p.g.position.z, d = Math.hypot(dx, dz), pas = p.vitesse * dt;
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
    if (!E.CONTROLES.find(c => c.id === 'cuire').test(e.objets, e)) manque.push('🔥 un appareil de cuisson dans la cuisine');
    if (manque.length) {
      message(`<h2>${son('Avant d’ouvrir, il manque : ' + manque.join(', '))}Avant d’ouvrir, il manque :</h2><ul class="mr-manques">${manque.map(m => `<li>${esc(m)}</li>`).join('')}</ul><div class="mr-haut"><button class="mr-btn mr-brique" data-fermer onclick="document.querySelector('[data-panneau=magasins]').click()">🛍️ Aller aux magasins</button><button class="mr-btn mr-gris" data-fermer>Plus tard</button></div>`);
      return;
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
    bandeau.innerHTML = `<span class="titre">🔔 Service en cours</span><span>😋 ${service.servis} / ${service.total} servis</span><span>${service.paye ? `🪙 +${fmt(service.recette)}` : 'Pour le plaisir'}</span><button class="mr-btn mr-gris" id="mr-fermer-service">Fermer le restaurant</button>`;
    bandeau.querySelector('#mr-fermer-service').onclick = () => finir(true);
  }
  function personneAnimee(opts) {
    const g = new THREE.Group(); let p;
    try { p = creerPersonneAnimee(opts); } catch (e) { console.warn('Personne', e); p = creerPersonneAnimee({ role: 'client', fauteuil: !!opts.fauteuil }); }
    g.add(p); g.userData.p = p; g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    return g;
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
    const a = fabriquer('plate'); a.position.set(c.place.x + (t.x - c.place.x) * k, h, c.place.z + (t.z - c.place.z) * k); scene.add(a);
    c.assiette = a; c.etat = 'mange'; c.t = 0; oterBulle(c.bulle); c.bulle = bulle(c.g, c.plat ? '😋' + c.plat.emoji : '😋', { h: 1.55 });
  }
  function payer(c) {
    const gain = E.GAINS.client + bonusDeco() + bonusCarte();
    service.servis++; if (service.paye) service.recette += gain;
    oterBulle(c.bulle); const b = bulle(c.g, service.paye ? `+${gain} 🪙` : '👋', { h: 1.7, classe: 'paie' }); setTimeout(() => oterBulle(b), 1600);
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
    const anneau = new THREE.Mesh(new THREE.RingGeometry(.45, .6, 40), new THREE.MeshBasicMaterial({ color: '#e03b2f', transparent: true, opacity: .8, depthWrite: false, side: THREE.DoubleSide }));
    anneau.rotation.x = -Math.PI / 2; anneau.position.set(pos.x, pos.y + .02, pos.z); scene.add(anneau);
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
      I.k++; setTimeout(() => (I.k < ETAPES.length ? ouvrirIncident() : bilanIncident()), 1200);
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
    if (service.paye) { service.recette += g; toast(`✨ Danger écarté ! +${g} 🪙 à la fin du service${I.erreurs ? '' : ' (sans erreur !)'}`, true); }
    else toast('✨ Danger écarté !', true);
    service.incident = null; majBandeau(); enregistrer(); ctx.verifierObjectifs();
  }

  function finir(force) {
    if (!service) return;
    const s = service; service = null;
    for (const c of s.clients) { scene.remove(c.g); if (c.assiette) scene.remove(c.assiette); oterBulle(c.bulle); }
    if (s.incident) { scene.remove(s.incident.g); scene.remove(s.incident.anneau); oterBulle(s.incident.bulle); }
    serveur.taches = []; serveur.chemin = []; serveur.g.position.set(POSTE_SERVEUR[0], 0, POSTE_SERVEUR[1]); serveur.g.rotation.y = 0; serveur.marche = false;
    document.body.classList.remove('en-service'); bandeau.hidden = true; document.getElementById('mr-ouvrir').textContent = '🔔 Ouvrir';
    const e = etat(), j = aujourdhui();
    e.services.total++; e.services.clients += s.servis;
    const gain = s.paye ? s.recette : 0;
    if (s.paye && (s.servis > 0 || s.recette > 0)) e.services.jours = { [j]: (e.services.jours[j] || 0) + 1 };
    const reste = E.GAINS.servicesParJour - (e.services.jours[j] || 0);
    message(`<h2>${son('Le service est fini. ' + s.servis + ' clients servis.')}${s.servis >= s.total && !force ? '🎉' : '🔔'} Le service est fini !</h2>
      <div class="mr-bilan"><div><span>😋</span><small>Clients servis</small><b>${s.servis}</b></div><div><span>🪙</span><small>Recette</small><b>${s.paye ? '+' + fmt(gain) : '—'}</b></div><div><span>🪴</span><small>Bonus déco / client</small><b>+${bonusDeco()}</b></div><div><span>📜</span><small>Bonus carte / client</small><b>+${bonusCarte()}</b></div></div>
      <p class="mr-sous">${s.paye ? `Services payés encore possibles aujourd’hui : ${Math.max(0, reste)}.` : 'Les services payés sont finis pour aujourd’hui : reviens demain ! Les exercices rapportent toujours.'} Plus de déco et plus de plats à ta carte = des clients plus contents.</p>
      <div class="mr-haut"><button class="mr-btn mr-vert" data-fermer>Retour au restaurant</button></div>`);
    if (gain) gagner(gain, 'Service : ' + s.servis + ' client' + (s.servis > 1 ? 's' : '') + ' servi' + (s.servis > 1 ? 's' : '')); else enregistrer();
    ctx.verifierObjectifs();
  }

  // ───────── Boucle ─────────
  function tick(dt, t) {
    dt = Math.min(dt, .05);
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
    return `<h2>${son('Mon équipe. Choisis l’apparence, puis habille ton cuisinier avec la tenue professionnelle.')}Mon équipe</h2>
     <div class="mr-onglets"><button data-qui="chef" class="${quiEquipe === 'chef' ? 'actif' : ''}">👩‍🍳 Le cuisinier</button><button data-qui="serveur" class="${quiEquipe === 'serveur' ? 'actif' : ''}">🧑‍🍽 Le serveur</button></div>
     <div class="mr-portrait"><img data-perso="${quiEquipe}" alt="Aperçu du personnage"></div>
     ${rangee('Personnage', 'sex', [['femme', 'Femme'], ['homme', 'Homme']])}
     ${rangee('Peau', 'skin', SKINS.map((c, i) => [c, 'Teinte ' + (i + 1), 'background:' + c]))}
     ${rangee('Cheveux', 'hair', HAIRS.map((c, i) => [c, ['Bruns', 'Châtains', 'Blonds', 'Gris'][i] || 'Couleur ' + (i + 1), 'background:' + c]))}
     ${rangee('Coiffure', 'hairStyle', [['court', 'Courts'], ['attache', 'Attachés'], ['libre', 'Libres']])}
     ${quiEquipe === 'chef' ? `<h2 style="margin-top:1rem">${son('Le vestiaire. Habille le cuisinier avec la tenue professionnelle complète.')}🧥 Le vestiaire</h2>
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
    if (d.eq) { const [k, v] = d.eq.split(':'); p[k] = v; }
    else if (d.tenue) { const [k, v] = d.tenue.split(':'); p.tenue[k] = v || null; }
    else return false;
    majEquipe(); enregistrer(); ctx.verifierControles(); ctx.verifierObjectifs(); return true;
  }

  return { majEquipe, ouvrir, finir, enService, tick, htmlEquipe, apresRendu, clicEquipe };
}
