// missions.mjs — le moteur des « Missions » : il joue un scénario (scenarios.mjs) étape par étape, dans le restaurant 3D.
// Une étape à la fois, jamais de chrono, tout est lu à voix haute ; une erreur n'enlève rien : on réessaie.
// Le panneau « Missions » liste la mission du jour, les missions officielles, et les scénarios créés (éditeur intégré).
import './corrections-r4.mjs'; // relecture R4 (Codex), à valider par Brahim
import { NON_CONFORMITES, QUESTIONS_INSPECTEUR, TRIS, QUESTIONS, CLIENTS } from './missions-contenus.mjs';
import { SCENARIOS, TYPES_ETAPE, missionDuJour, nettoyer, versLien, depuisLien, decrireEtape } from './scenarios.mjs';
import { INCIDENTS, ETAPES } from './incidents.mjs';
import { PANNES, ETAPES_PANNE } from './pannes.mjs';
import { creerAnneauDanger } from './batiment/index.mjs';
import { creerTheatre, K_EVENEMENT } from './theatre.mjs';
import { enEtoiles } from './economie.mjs'; // plus d'euros : des étoiles (Brahim, 14/12/2026)
import { SCENES_FICHES, EST_SCENE, CADRAGES } from './scenes-fiches.mjs';

const melanger = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const hasard = a => a[Math.floor(Math.random() * a.length)];
export const GAINS_MISSION = { officielle: 40, refaite: 10, jour: 25, perso: 5, sansErreur: 10 };
const CLE_PERSO = 'mr-scenarios-perso';
// Les niveaux du chef (feuille de route : « Niveau de chef »). Chaque nouveau niveau rapporte 20 points (2 étoiles) × son rang.
export const NIVEAUX = [
  { pts: 0, emoji: '🥄', nom: 'Apprenti', texte: 'Tu débutes : chaque mission t’apprend un geste du métier.' },
  { pts: 40, emoji: '🧑‍🍳', nom: 'Commis', texte: 'Tu connais les bases : l’hygiène, les dangers, le matériel.' },
  { pts: 110, emoji: '🍳', nom: 'Cuisinier', texte: 'Tu sais organiser ton poste et protéger ton équipe.' },
  { pts: 220, emoji: '🔪', nom: 'Chef de partie', texte: 'Tu gères un poste entier : produits, froid, sécurité.' },
  { pts: 380, emoji: '📋', nom: 'Second de cuisine', texte: 'Tu remplaces le chef : inspection, livraisons, équipe.' },
  { pts: 600, emoji: '👨‍🍳', nom: 'Chef de cuisine', texte: 'Tu diriges ton restaurant en sécurité, avec une équipe formée.' },
  { pts: 900, emoji: '🏆', nom: 'Chef étoilé', texte: 'Un restaurant exemplaire : sûr, propre, accueillant et bon !' },
];

export function creerMissions(ctx) {
  const { THREE, scene, BY_ID, E, fabriquer, gagner, toast, message, dire, son, esc, enregistrer, viser, vignette, aujourdhui } = ctx;
  const etat = () => ctx.etat(), anim = () => ctx.animations();
  const couche = document.getElementById('mr-bulles'), contenu = document.getElementById('mr-message-contenu'), dialogue = document.getElementById('mr-message');
  const v3 = new THREE.Vector3();
  let M = null; // la mission en cours
  let theatre = null; // la scène 3D de l'étape « Une scène », détruite en fin d'étape ou si on arrête
  function fermerTheatre() { if (theatre) { theatre.obs.disconnect(); theatre.th.detruire(); theatre = null; } }

  // ───────── Bulles, acteurs, bandeau ─────────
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
      const p = b.cible.isObject3D ? b.cible.getWorldPosition(v3) : v3.set(b.cible.x, b.cible.y || 0, b.cible.z);
      v3.y += b.h; v3.project(ctx.camera);
      b.el.style.display = v3.z > 1 ? 'none' : ''; b.el.style.left = ((v3.x + 1) / 2 * r.width) + 'px'; b.el.style.top = ((1 - v3.y) / 2 * r.height) + 'px';
    }
  }
  const acteurs = new Set();
  function personne(id) {
    const g = new THREE.Group(), m = fabriquer(id); let p = null;
    m.traverse(o => { if (!p && o.userData?.poser) p = o; }); g.add(m); g.userData.p = p;
    g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
  }
  function acteur(id, chemin, vitesse = 1.3) {
    const g = personne(id), [x, z] = chemin[0]; g.position.set(x, 0, z); ajouter(g);
    const a = { g, chemin: chemin.slice(1), vitesse, fin: null }; acteurs.add(a); return a;
  }
  const aller = (a, chemin) => new Promise(res => { a.chemin = chemin; a.fin = res; });
  function oterActeur(a) { if (!a) return; scene.remove(a.g); acteurs.delete(a); }
  const ENTREE = c => [[c * 11.5, 10.6], [c * 1.2, 10.3], [0, 9.2], [0, 5.9], [0, 4.2]];
  const SORTIE = c => [[0, 4.2], [0, 5.9], [0, 9.2], [c * 1.2, 10.3], [c * 11.5, 10.6]];
  // Confettis 3D (lot 10) à la réussite : 3,5 s, seulement si les animations sont permises.
  const effets = [];
  function confettis() {
    if (!anim() || !BY_ID['resto10-confettis']) return;
    try { const g = fabriquer('resto10-confettis'); const c = ctx.cible?.() || { x: 0, z: 0 }; g.position.set(c.x, .2, c.z); scene.add(g); effets.push({ g, t: 0 }); } catch (e) { /* décor seulement */ }
  }
  function tick(dt, t) {
    for (const f of [...effets]) { f.t += Math.min(dt, .05); f.g.userData.animer?.(f.t, { active: true }); if (f.t > 3.5) { f.g.userData.animer?.(0, { active: false }); scene.remove(f.g); effets.splice(effets.indexOf(f), 1); } }
    dt = Math.min(dt, .05);
    for (const a of acteurs) {
      const p = a.g.userData.p?.userData;
      if (!a.chemin.length) { p?.poser?.(a.pose || 'attendre', anim() ? t : .5); continue; }
      const [tx, tz] = a.chemin[0], dx = tx - a.g.position.x, dz = tz - a.g.position.z, d = Math.hypot(dx, dz), pas = anim() ? a.vitesse * dt : Infinity; // animations coupées : la personne arrive tout de suite
      if (d <= pas) { a.g.position.x = tx; a.g.position.z = tz; a.chemin.shift(); } else { a.g.position.x += dx / d * pas; a.g.position.z += dz / d * pas; }
      if (d > .02) a.g.rotation.y = Math.atan2(dx, dz);
      p?.poser?.('marcher', anim() ? t : .5);
      if (!a.chemin.length && a.fin) { const f = a.fin; a.fin = null; f(); }
    }
    for (const r of anneaux) { const s = 1 + (anim() ? Math.sin(t * 5) * .15 : 0); r.scale.set(s, s, s); }
    if (bulles.size) placerBulles();
  }
  const anneaux = new Set();
  function anneau(x, y, z) { const a = creerAnneauDanger(.55); a.position.set(x, y + .02, z); ajouter(a); anneaux.add(a); return a; }
  function oterAnneau(a) { if (!a) return; scene.remove(a); anneaux.delete(a); }

  let bandeau = null;
  function majBandeau() {
    if (!bandeau) { bandeau = document.createElement('div'); bandeau.className = 'mr-service mr-mission-bandeau'; document.querySelector('.mr-scene-boite').append(bandeau); }
    document.body.classList.toggle('en-mission', !!M);
    if (!M) { bandeau.hidden = true; return; }
    bandeau.hidden = false;
    bandeau.innerHTML = `<span class="titre">${esc(M.sc.emoji)} ${esc(M.sc.titre)}</span><span>Étape ${Math.min(M.k + 1, M.sc.etapes.length)} / ${M.sc.etapes.length}</span>${M.reprendre && !dialogue.open ? '<button class="mr-btn mr-or" data-m-reprendre>▶ Continuer</button>' : ''}<button class="mr-btn mr-gris" data-m-quitter>Arrêter</button>`;
    bandeau.querySelector('[data-m-quitter]').onclick = () => quitter(false);
    const r = bandeau.querySelector('[data-m-reprendre]'); if (r) r.onclick = () => M?.reprendre?.();
  }
  // Une fenêtre fermée par erreur pendant une étape : le bouton « Continuer » la rouvre.
  dialogue.addEventListener('close', () => { if (M?.reprendre) setTimeout(majBandeau, 0); });
  function montrer(html, reprendre) { if (M) M.reprendre = reprendre === null ? null : () => { if (!dialogue.open) dialogue.showModal(); majBandeau(); }; message(html); majBandeau(); }
  function ajouter(g) { g.userData.mission = true; scene.add(g); return g; }

  // ───────── Les briques : une question, une suite de questions, un tri ─────────
  // qcm : { entete, situation, emoji, q, choix:[bon,…], retenir } → Promise(erreurs)
  function qcm(o) {
    return new Promise(res => {
      let erreurs = 0; const ordre = melanger(o.choix.map((t, i) => ({ t, bon: i === 0 }))), faux = new Set(); let fini = false;
      const dessiner = () => montrer(`<div class="mr-incident">${o.entete || ''}
        ${o.situation ? `<p class="mr-situation">${son(o.situation)}${esc(o.situation)}</p>` : ''}
        <h2>${son(o.q)}${o.emoji ? o.emoji + ' ' : ''}${esc(o.q)}</h2>
        <div class="mr-choix">${ordre.map((c, i) => `<div style="display:flex;gap:.4rem;align-items:center"><button class="mr-btn ${faux.has(i) ? 'faux' : ''} ${fini && c.bon ? 'bon' : ''}" style="flex:1" data-mq="${i}" ${faux.has(i) || fini ? 'disabled' : ''}>${esc(c.t)}</button>${son(c.t)}</div>`).join('')}</div>
        <p class="mr-retour" id="mr-mq-retour">${fini ? '✅ Oui !' : faux.size ? 'Pas tout à fait. Relis, puis choisis une autre réponse.' : ''}</p>
        ${fini && o.retenir ? `<p class="mr-retenir">${son(o.retenir)}${esc(o.retenir)}</p>` : ''}
        ${fini ? '<div class="mr-haut"><button class="mr-btn mr-vert" data-mq-suite>Suivant ▶</button></div>' : '<p class="mr-sous">Pas de chrono : prends ton temps.</p>'}</div>`, dessiner);
      contenu.onclick = ev => {
        if (ev.target.closest('[data-mq-suite]')) { contenu.onclick = null; if (M) M.reprendre = null; res(erreurs); return; }
        const b = ev.target.closest('[data-mq]'); if (!b || b.disabled) return;
        const i = +b.dataset.mq, c = ordre[i];
        if (c.bon) { fini = true; dire('Oui ! ' + c.t + (o.retenir ? '. ' + o.retenir : '')); dessiner(); }
        else { faux.add(i); erreurs++; dire('Pas tout à fait. Essaie encore.'); dessiner(); }
      };
      dessiner();
    });
  }
  const chaine = (liste, k) => `<div class="mr-chaine">${liste.map((x, i) => `<span class="${i < k ? 'fait' : i === k ? 'ici' : ''}">${x.icone} ${esc(x.titre)}</span>`).join('<i>→</i>')}</div>`;
  async function questions(banque, n) {
    const B = QUESTIONS[banque], items = melanger(B.items).slice(0, n || 3); let err = 0;
    for (let i = 0; i < items.length; i++) err += await qcm({ entete: `<p class="mr-sous">${B.emoji} ${esc(B.titre)} · question ${i + 1} / ${items.length}</p>`, q: items[i].q, choix: items[i].choix, retenir: items[i].retenir });
    return err;
  }
  function trier(banque, n) {
    const B = TRIS[banque], items = melanger(B.items).slice(0, n || B.items.length);
    return new Promise(res => {
      let i = 0, erreurs = 0, faux = new Set(), bon = false, choisis = new Set();
      const tous = B.mode === 'tous'; // « trouve TOUS les … » : plusieurs cases à cocher, puis Valider
      const attendus = it => [].concat(it.bonne);
      const dessiner = () => {
        const it = items[i], img = it.modele && BY_ID[it.modele] ? `<img class="mr-tri-img" data-tri-vig="${esc(it.modele)}" alt="">` : `<span class="mr-tri-emoji">${it.emoji || '📦'}</span>`;
        montrer(`<div class="mr-incident mr-tri">
          <p class="mr-sous">${B.emoji} ${esc(B.titre)} · ${i + 1} / ${items.length}</p>
          ${i === 0 && !bon && !faux.size ? `<p class="mr-situation">${son(B.consigne)}${esc(B.consigne)}</p>` : ''}
          <div class="mr-tri-objet">${img}<b>${son(it.nom)}${esc(it.nom)}</b></div>
          ${tous && !bon ? `<p class="mr-sous">${son('Touche tous les allergènes de ce produit, puis valide.')}Touche <b>tous</b> les allergènes de ce produit (${attendus(it).length === 1 ? 'il y en a 1' : 'il y en a ' + attendus(it).length}), puis valide.</p>` : ''}
          <div class="mr-tri-cases ${B.cases.length > 6 ? 'mr-tri-serre' : ''}">${B.cases.map(c => `<button class="mr-btn ${faux.has(c.id) ? 'faux' : ''} ${choisis.has(c.id) && !bon ? 'choisi' : ''} ${bon && attendus(it).includes(c.id) ? 'bon' : ''}" data-tri="${c.id}" ${faux.has(c.id) || bon ? 'disabled' : ''} ${tous ? `aria-pressed="${choisis.has(c.id)}"` : ''}><span>${c.emoji}</span>${esc(c.nom)}</button>`).join('')}</div>
          ${tous && !bon ? `<div class="mr-haut"><button class="mr-btn mr-vert" data-tri-valider ${choisis.size ? '' : 'disabled'}>Valider ✔</button></div>` : ''}
          <p class="mr-retour">${bon ? '✅ Oui !' : tous && faux.size ? 'Il y a une erreur ou il en manque : les cases barrées ne conviennent pas. Relis la fiche, puis valide de nouveau.' : faux.size ? 'Pas là. Réfléchis, puis essaie une autre case.' : ''}</p>
          ${bon ? `<p class="mr-retenir">${son(it.pourquoi)}${esc(it.pourquoi)}</p><div class="mr-haut"><button class="mr-btn mr-vert" data-tri-suite>${i + 1 < items.length ? 'Suivant ▶' : 'Terminer ✔'}</button></div>` : ''}</div>`, dessiner);
        contenu.querySelectorAll('img[data-tri-vig]').forEach(im => vignette(im.dataset.triVig).then(u => { im.src = u; }));
      };
      contenu.onclick = ev => {
        if (tous && ev.target.closest('[data-tri-valider]')) {
          const att = attendus(items[i]), mauvais = [...choisis].filter(x => !att.includes(x)), manque = att.filter(x => !choisis.has(x));
          if (!mauvais.length && !manque.length) { bon = true; dire('Oui ! ' + items[i].pourquoi); }
          else { erreurs++; mauvais.forEach(x => { faux.add(x); choisis.delete(x); }); dire(manque.length && !mauvais.length ? 'Il en manque. Relis la fiche.' : 'Pas tout à fait. Essaie encore.'); }
          dessiner(); return;
        }
        if (ev.target.closest('[data-tri-suite]')) { i++; faux = new Set(); bon = false; choisis = new Set(); if (i >= items.length) { contenu.onclick = null; if (M) M.reprendre = null; res(erreurs); } else dessiner(); return; }
        const b = ev.target.closest('[data-tri]'); if (!b || b.disabled) return;
        if (tous) { const k = b.dataset.tri; choisis.has(k) ? choisis.delete(k) : choisis.add(k); dessiner(); return; }
        if ([].concat(items[i].bonne).includes(b.dataset.tri)) { bon = true; dire('Oui ! ' + items[i].pourquoi); } else { faux.add(b.dataset.tri); erreurs++; dire('Pas là. Essaie encore.'); }
        dessiner();
      };
      dessiner();
    });
  }

  // ───────── Où poser quelque chose dans le restaurant ─────────
  function pointLibre(piece, evite = []) {
    const p = E.PIECES.find(x => x.id === piece) || E.PIECES.find(x => x.id === 'cuisine'), e = etat();
    for (let i = 0; i < 120; i++) {
      const x = p.x0 + .7 + Math.random() * (p.x1 - p.x0 - 1.4), z = p.z0 + .7 + Math.random() * (p.z1 - p.z0 - 1.4);
      if (evite.some(v => Math.hypot(v.x - x, v.z - z) < 1.1)) continue;
      const gene = e.objets.some(o => { if (!o.place || E.pose(BY_ID[o.type]) !== 'sol') return false; const [w, d] = ctx.empreinte(o); return Math.abs(o.x - x) < w / 2 + .35 && Math.abs(o.z - z) < d / 2 + .35; });
      if (!gene) return { x, z, y: 0 };
    }
    return { x: (p.x0 + p.x1) / 2, z: (p.z0 + p.z1) / 2, y: 0 };
  }
  function surUnMeuble(piece, evite = []) { // un plan de travail ou une table de la pièce
    const e = etat(), cands = melanger(e.objets.filter(o => o.place && o.piece === piece && E.pose(BY_ID[o.type]) === 'sol' && !evite.some(v => Math.hypot(v.x - o.x, v.z - o.z) < .9)));
    for (const o of cands) { const g = ctx.objets3d.get(o.uid); if (!g) continue; const b = new THREE.Box3().setFromObject(g); if (b.max.y > .7 && b.max.y < 1.05 && BY_ID[o.type].size[0] > .5) return { x: o.x, z: o.z, y: b.max.y }; }
    return null;
  }

  // ───────── Les étapes ─────────
  async function etapeTexte(e) {
    await new Promise(res => {
      montrer(`<div class="mr-incident" style="text-align:center"><p style="font-size:3rem;margin:.2rem">${esc(e.emoji || '📖')}</p><h2>${son(e.titre + '. ' + e.texte)}${esc(e.titre)}</h2><p class="mr-retenir" style="text-align:left">${esc(e.texte)}</p><div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-mt-suite>Continuer ▶</button></div></div>`, true);
      contenu.onclick = ev => { if (ev.target.closest('[data-mt-suite]')) { contenu.onclick = null; if (M) M.reprendre = null; res(); } };
    });
    return 0;
  }
  async function etapeInspection(e) {
    let liste = e.nc ? e.nc.map(id => NON_CONFORMITES.find(x => x.id === id)).filter(Boolean) : melanger(NON_CONFORMITES).slice(0, e.n || 3);
    liste = liste.filter(x => BY_ID[x.modele]);
    dialogue.close();
    const cote = Math.random() < .5 ? -1 : 1, inspId = BY_ID['resto7-inspecteur'] ? 'resto7-inspecteur' : 'resto8-ddpp';
    const insp = acteur(inspId, ENTREE(cote), 1.4); insp.bulle = bulle(insp.g, '🕵️ Contrôle !', { h: 2.05 });
    viser(0, 3); dire('L’inspecteur arrive.');
    await aller(insp, insp.chemin);
    const poses = [], places = [];
    for (const nc of liste) {
      const modele = BY_ID[nc.modele], surTable = E.pose(modele) !== 'sol';
      const pos = (surTable && surUnMeuble(nc.piece, places)) || pointLibre(nc.piece, places); places.push(pos);
      const g = fabriquer(nc.modele); if (surTable && !pos.y) g.scale.setScalar(1.6);
      g.position.set(pos.x, pos.y, pos.z); g.rotation.y = Math.random() * Math.PI * 2; ajouter(g);
      let corr = null; g.traverse(o => { if (!corr && o.userData?.corriger) corr = o.userData.corriger; }); corr?.(false);
      poses.push({ nc, g, pos, corr, ring: anneau(pos.x, pos.y, pos.z), fait: false });
    }
    oterBulle(insp.bulle); insp.bulle = bulle(insp.g, `🕵️ ${poses.length} problème${poses.length > 1 ? 's' : ''} à corriger`, { h: 2.05 });
    insp.pose = 'montrer-consigne';
    let erreurs = 0;
    await new Promise(res => {
      const suivant = () => {
        const reste = poses.filter(p => !p.fait);
        oterBulle(insp.bulle); insp.bulle = bulle(insp.g, reste.length ? `🕵️ Encore ${reste.length}` : '🕵️ Très bien !', { h: 2.05 });
        if (!reste.length) { res(); return; }
        viser(reste[0].pos.x, reste[0].pos.z);
      };
      for (const p of poses) {
        p.bulle = bulle({ x: p.pos.x, y: p.pos.y, z: p.pos.z }, `🔎 <small>Toucher</small>`, { h: .9, classe: 'danger', bouton: async () => {
          if (p.fait || M?.occupe) return; M.occupe = true;
          erreurs += await qcm({ entete: '<p class="mr-sous">🕵️ L’inspecteur montre un problème</p>', situation: p.nc.constat, q: 'Que faut-il faire ?', choix: p.nc.choix, retenir: p.nc.retenir });
          M.occupe = false; dialogue.close();
          p.fait = true; p.corr?.(true); { const s2 = etat(); s2.ncVues = s2.ncVues || {}; s2.ncVues[p.nc.id] = (s2.ncVues[p.nc.id] || 0) + 1; } oterAnneau(p.ring); oterBulle(p.bulle); p.bulle = bulle({ x: p.pos.x, y: p.pos.y, z: p.pos.z }, '✅', { h: .8 });
          suivant();
        } });
      }
      M.reprendre = null; majBandeau(); toast('🔎 Touche chaque point rouge.'); dire('Touche chaque point rouge pour voir le problème.'); suivant();
    });
    const qf = hasard(QUESTIONS_INSPECTEUR);
    erreurs += await qcm({ entete: '<p class="mr-sous">🕵️ La dernière question de l’inspecteur</p>', q: qf.q, choix: qf.choix });
    dialogue.close();
    for (const p of poses) { scene.remove(p.g); oterBulle(p.bulle); oterAnneau(p.ring); }
    oterBulle(insp.bulle); insp.bulle = bulle(insp.g, erreurs ? '🕵️ C’est corrigé. Au revoir !' : '🕵️ Parfait ! Au revoir !', { h: 2.05 }); insp.pose = null;
    const e2 = etat(); e2.inspections = (e2.inspections || 0) + 1;
    aller(insp, SORTIE(cote)).then(() => { oterBulle(insp.bulle); oterActeur(insp); });
    return erreurs;
  }
  async function etapeTrier(e) {
    let livreur = null;
    if (e.banque === 'reception' && BY_ID['resto8-livreur']) {
      dialogue.close(); const c = Math.random() < .5 ? -1 : 1; livreur = acteur('resto8-livreur', ENTREE(c), 1.5); livreur.bulle = bulle(livreur.g, '🚚 Livraison !', { h: 2.05 }); livreur.cote = c;
      viser(0, 3); await aller(livreur, livreur.chemin); livreur.pose = 'recevoir';
    }
    const err = await trier(e.banque, e.n);
    if (livreur) { oterBulle(livreur.bulle); livreur.bulle = bulle(livreur.g, '👋 Merci !', { h: 2.05 }); livreur.pose = null; const l = livreur; aller(l, SORTIE(l.cote)).then(() => { oterBulle(l.bulle); oterActeur(l); }); }
    if (e.banque === 'reception') { const s = etat(); s.livraisons = (s.livraisons || 0) + 1; }
    return err;
  }
  async function etapeDanger(e) {
    const inc = e.id === 'hasard' || !INCIDENTS.find(x => x.id === e.id) ? hasard(INCIDENTS.filter(x => BY_ID[x.objet])) : INCIDENTS.find(x => x.id === e.id);
    dialogue.close();
    let pos = null; if (inc.sur) { const s = etat().objets.find(o => o.place && o.piece === inc.piece && inc.sur.includes(o.type)); const g = s && ctx.objets3d.get(s.uid); if (g) pos = { x: s.x, z: s.z, y: new THREE.Box3().setFromObject(g).max.y }; }
    pos = pos || pointLibre(inc.piece);
    const g = fabriquer(inc.objet); if (Math.max(...BY_ID[inc.objet].size) < .45) g.scale.setScalar(1.8); g.position.set(pos.x, pos.y, pos.z); ajouter(g);
    const ring = anneau(pos.x, pos.y, pos.z); viser(pos.x, pos.z); dire('Attention ! ' + inc.titre + '. Touche le danger.');
    await new Promise(res => { const b = bulle(pos, '⚠️ ' + esc(inc.titre) + ' <small>Toucher ici</small>', { h: pos.y + 1.1, classe: 'danger', bouton: () => { oterBulle(b); res(); } }); M.reprendre = null; majBandeau(); });
    let err = 0;
    for (let k = 0; k < ETAPES.length; k++) {
      const et = ETAPES[k], titre = et.id === 'moi' && inc.titreMoi ? 'Mon bon geste : que dois-je faire ?' : et.question;
      err += await qcm({ entete: chaine(ETAPES.map(x => ({ icone: x.icone, titre: x.id === 'moi' && inc.titreMoi ? inc.titreMoi : x.titre })), k), situation: inc.situation, emoji: et.icone, q: titre, choix: inc[et.id], retenir: k === ETAPES.length - 1 ? inc.explication : '' });
    }
    dialogue.close(); scene.remove(g); oterAnneau(ring);
    const s = etat(); s.incidents = s.incidents || {}; s.incidents[inc.id] = (s.incidents[inc.id] || 0) + 1;
    toast('✨ Danger écarté !');
    return err;
  }
  async function etapePanne(e) {
    const s = etat(), places = s.objets.filter(o => o.place && PANNES.some(p => p.types.includes(o.type)));
    let pa = e.id !== 'hasard' ? PANNES.find(x => x.id === e.id) : null, o = null;
    if (pa) o = places.find(x => pa.types.includes(x.type)); else { o = places.length ? hasard(places) : null; pa = o ? PANNES.find(p => p.types.includes(o.type)) : hasard(PANNES); }
    dialogue.close();
    let b = null;
    if (o && !o.panne) { o.panne = true; M.panne = o; ctx.afficherObjet(o); const g = ctx.objets3d.get(o.uid); viser(o.x, o.z); await new Promise(res => { b = bulle(g || o, `${pa.signe} En panne <small>Toucher ici</small>`, { h: (BY_ID[o.type].size[1] || 1) + .5, classe: 'danger', bouton: () => { oterBulle(b); res(); } }); M.reprendre = null; majBandeau(); }); }
    let err = 0;
    for (let k = 0; k < ETAPES_PANNE.length; k++) err += await qcm({ entete: chaine(ETAPES_PANNE, k), situation: pa.situation, emoji: ETAPES_PANNE[k].icone, q: ETAPES_PANNE[k].question, choix: pa[ETAPES_PANNE[k].id], retenir: k === ETAPES_PANNE.length - 1 ? pa.explication : '' });
    dialogue.close();
    if (o && o.panne && !s.pannes?.[o.uid]) { delete o.panne; ctx.afficherObjet(o); } if (M) M.panne = null;
    toast('🔧 Le technicien qualifié a réparé l’appareil.');
    return err;
  }
  async function etapeClient(e) {
    const C = CLIENTS.find(x => x.id === e.id) || hasard(CLIENTS), Q = QUESTIONS.accueil.items[C.question];
    dialogue.close();
    const c = Math.random() < .5 ? -1 : 1, a = acteur(BY_ID[C.modele] ? C.modele : 'resto8-client-presse', ENTREE(c), 1.1);
    viser(0, 3.5); await aller(a, a.chemin.concat([[c * .8, 2.6]])); a.pose = 'parler';
    await new Promise(res => { const b = bulle(a.g, `${C.bulle} <small>Toucher</small>`, { h: 2.1, classe: 'danger', bouton: () => { oterBulle(b); res(); } }); M.reprendre = null; majBandeau(); });
    const err = await qcm({ entete: `<p class="mr-sous">🤝 ${esc(C.titre)}</p>`, q: Q.q, choix: Q.choix, retenir: Q.retenir });
    dialogue.close(); a.pose = 'saluer'; a.bulle = bulle(a.g, '😊 Merci !', { h: 2.1 });
    setTimeout(() => { a.pose = null; aller(a, SORTIE(c)).then(() => { oterBulle(a.bulle); oterActeur(a); }); }, 1400);
    return err;
  }
  async function etapeCadeau(e) {
    const ok = e.objets.filter(id => BY_ID[id]);
    // Remis seulement à la fin, si la mission est réussie (voir remettreCadeaux)
    if (M) (M.cadeaux ||= []).push(...ok.map(id => ({ id, cle: M.sc.id + ':' + M.k })));
    const note = M?.sc.perso ? 'Dans un scénario créé, le cadeau est seulement montré.' : 'Tu le recevras dans « 📦 Mon stock » à la fin de la mission.';
    await new Promise(res => {
      montrer(`<div class="mr-incident" style="text-align:center"><p style="font-size:3rem;margin:.2rem">🎁</p><h2>${son(e.texte || 'Un cadeau pour ton restaurant !')}${esc(e.texte || 'Un cadeau pour ton restaurant !')}</h2>
        <div class="mr-tri-cadeaux">${ok.map(id => `<figure><img data-tri-vig="${esc(id)}" alt=""><figcaption>${esc(BY_ID[id].name)}</figcaption></figure>`).join('')}</div>
        <p class="mr-sous">${note}</p><div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-mt-suite>Merci ! ▶</button></div></div>`);
      contenu.querySelectorAll('img[data-tri-vig]').forEach(im => vignette(im.dataset.triVig).then(u => { im.src = u; }));
      contenu.onclick = ev => { if (ev.target.closest('[data-mt-suite]')) { contenu.onclick = null; res(); } };
    });
    return 0;
  }
  // Une scène à observer (lot 18 : situation → événement interrompu → mesures ; lot 16 : avant / après).
  async function etapeScene(e) {
    const it = BY_ID[e.id]; if (!it || !EST_SCENE(e.id)) return 0;
    const f = SCENES_FICHES.find(x => x.id === e.id) || {};
    const titre = e.titre || f.titre || it.name.replace(/\s*\/.*$/, '').replace(/\s+—\s+(bonne pratique|à risque)$/, ''), texte = e.texte || f.texte || '', observer = f.observer || 'Regarde bien la scène.';
    const q = e.q && e.choix?.length >= 2 ? { q: e.q, choix: e.choix, retenir: e.retenir } : f.question ? { q: f.question.q, choix: f.question.rep, retenir: f.question.pourquoi } : null;
    fermerTheatre();
    const th = creerTheatre(THREE, fabriquer(e.id), { animations: anim(), cadrage: CADRAGES[e.id] || null });
    const obs = new MutationObserver(() => { const p = contenu.querySelector('[data-theatre]'); if (p && th.canvas.parentNode !== p) p.appendChild(th.canvas); });
    obs.observe(contenu, { childList: true, subtree: true }); theatre = { th, obs };
    const place = '<div class="mr-theatre" data-theatre></div>', milieu = th.anime ? K_EVENEMENT : 0;
    let err = 0;
    th.jouer(milieu, 0);
    await new Promise(res => {
      const dessiner = () => montrer(`<div class="mr-incident">${place}<h2>${son(titre + '. ' + texte + ' ' + observer)}🎬 ${esc(titre)}</h2>${texte ? `<p class="mr-situation">${esc(texte)}</p>` : ''}<p class="mr-sous">${esc(observer)}</p>
        <div class="mr-haut" style="justify-content:center"><button class="mr-btn" data-th-revoir>🔁 Revoir</button><button class="mr-btn mr-vert" data-th-suite>J’ai observé ▶</button></div></div>`, dessiner);
      contenu.onclick = ev => {
        if (ev.target.closest('[data-th-revoir]')) th.jouer(milieu, 0);
        else if (ev.target.closest('[data-th-suite]')) { contenu.onclick = null; if (M) M.reprendre = null; res(); }
      };
      dessiner();
    });
    if (!M) return 0;
    if (q) err = await qcm({ entete: place, ...q });
    if (!M) return err;
    th.jouer(1);
    await new Promise(res => {
      const t = /-bonne$/.test(e.id) ? 'Les bonnes mesures' : 'La fin de la scène'; // R4 : une scène « à risque » ne finit pas forcément bien
      const dessiner = () => montrer(`<div class="mr-incident">${place}<h2>${son(t + '. ' + (q ? '' : f.question?.pourquoi || ''))}${/-bonne$/.test(e.id) ? '✅' : '🎬'} ${t}</h2>${!q && f.question?.pourquoi ? `<p class="mr-retenir">${esc(f.question.pourquoi)}</p>` : ''}
        <div class="mr-haut" style="justify-content:center"><button class="mr-btn" data-th-revoir>🔁 Revoir</button><button class="mr-btn mr-vert" data-th-suite>Suivant ▶</button></div></div>`, dessiner);
      contenu.onclick = ev => {
        if (ev.target.closest('[data-th-revoir]')) th.jouer(1, 0);
        else if (ev.target.closest('[data-th-suite]')) { contenu.onclick = null; if (M) M.reprendre = null; res(); }
      };
      dessiner();
    });
    fermerTheatre();
    return err;
  }
  async function etapeChercher(e) {
    if (!BY_ID[e.objet]) return qcm({ q: e.q, choix: e.choix, retenir: e.retenir });
    dialogue.close();
    const surTable = E.pose(BY_ID[e.objet]) !== 'sol', pos = (surTable && surUnMeuble(e.piece)) || pointLibre(e.piece);
    const g = fabriquer(e.objet); if (Math.max(...BY_ID[e.objet].size) < .45 && !pos.y) g.scale.setScalar(1.8); g.position.set(pos.x, pos.y, pos.z); g.rotation.y = Math.random() * Math.PI * 2; ajouter(g);
    const ring = anneau(pos.x, pos.y, pos.z); viser(pos.x, pos.z);
    const piece = { reserve: 'la réserve', cuisine: 'la cuisine', plonge: 'la plonge', salle: 'la salle', terrasse: 'la terrasse' }[e.piece] || 'le restaurant';
    toast('🔎 Quelque chose t’attend dans ' + piece + ' : touche le point rouge.'); dire('Regarde dans ' + piece + ', et touche le point rouge.');
    await new Promise(res => { const b = bulle(pos, '🔎 <small>Toucher</small>', { h: pos.y + .9, classe: 'danger', bouton: () => { oterBulle(b); res(); } }); M.reprendre = null; majBandeau(); });
    const err = await qcm({ entete: `<p class="mr-sous">🔎 ${esc(BY_ID[e.objet].name)}</p>`, q: e.q, choix: e.choix, retenir: e.retenir });
    dialogue.close(); scene.remove(g); oterAnneau(ring);
    return err;
  }
  const JOUEURS = { maquestion: e => qcm({ q: e.q, choix: e.choix, retenir: e.retenir }), chercher: etapeChercher, scene: etapeScene, texte: etapeTexte, inspection: etapeInspection, trier: etapeTrier, questions: e => questions(e.banque, e.n), danger: etapeDanger, panne: etapePanne, client: etapeClient, cadeau: etapeCadeau };

  // ───────── Jouer un scénario ─────────
  function remettreCadeaux(sc, liste) {
    if (sc.perso || !liste?.length) return 0;
    const s = etat(); s.cadeauxRecus = s.cadeauxRecus || {}; let n = 0;
    for (const c of liste) {
      if (s.cadeauxRecus[c.cle + ':' + c.id]) continue;
      s.cadeauxRecus[c.cle + ':' + c.id] = aujourdhui(); n++;
      s.objets.push({ uid: 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), type: c.id, x: 0, z: 0, r: 0, y: null, piece: null, place: false, prix: 0 });
    }
    if (n) ctx.majStock?.();
    return n;
  }
  function recompense(sc, erreurs) {
    if (sc.essai) return { g: 0, pourquoi: '', essai: true }; // « Essayer » dans l'éditeur : un aperçu, sans progression ni gains
    const s = etat(), j = aujourdhui(); s.missions = s.missions || {}; const m = s.missions[sc.id] || { fois: 0, meilleur: null, jours: {} };
    let g = 0, pourquoi = 'Mission : ' + sc.titre;
    if (sc.jour) g = m.fois ? 0 : GAINS_MISSION.jour;
    else if (sc.perso) g = m.jours[j] ? 0 : GAINS_MISSION.perso;
    else g = !m.fois ? GAINS_MISSION.officielle : m.jours[j] ? 0 : GAINS_MISSION.refaite;
    if (g && !erreurs) { g += GAINS_MISSION.sansErreur; pourquoi += ' (sans erreur !)'; }
    m.fois++; m.jours = { [j]: true }; m.meilleur = m.meilleur === null ? erreurs : Math.min(m.meilleur, erreurs); m.date = j; s.missions[sc.id] = m;
    return { g, pourquoi };
  }
  async function jouer(sc) {
    if (M) { toast('Une mission est déjà en cours.'); return; }
    if (ctx.enService()) { toast('Ferme d’abord le restaurant pour faire une mission.'); return; }
    ctx.avantMission();
    const go = await new Promise(res => {
      message(`<div class="mr-incident"><p style="font-size:2.6rem;margin:.1rem;text-align:center">${esc(sc.emoji)}</p><h2 style="text-align:center">${son(sc.titre + '. ' + (sc.texte || ''))}${esc(sc.titre)}</h2>
        ${sc.texte ? `<p class="mr-situation">${esc(sc.texte)}</p>` : ''}
        <ol class="mr-m-etapes">${sc.etapes.map(e => `<li>${esc(decrireEtape(e))}</li>`).join('')}</ol>
        <p class="mr-sous">Une étape à la fois, sans chrono. Si tu te trompes, tu réessaies.</p>
        <div class="mr-haut"><button class="mr-btn mr-vert" data-m-go>C’est parti ▶</button><button class="mr-btn mr-gris" data-fermer>Plus tard</button></div></div>`);
      const ferme = () => { contenu.onclick = null; res(false); };
      contenu.onclick = ev => { if (ev.target.closest('[data-m-go]')) { dialogue.removeEventListener('close', ferme); contenu.onclick = null; res(true); } };
      dialogue.addEventListener('close', ferme, { once: true });
    });
    if (!go) return;
    M = { sc, k: 0, erreurs: 0, arret: false }; majBandeau();
    try {
      for (; M && M.k < sc.etapes.length; M.k++) {
        majBandeau(); const e = sc.etapes[M.k];
        const err = await JOUEURS[e.type](e); if (!M || M.arret) return;
        M.erreurs += err || 0; enregistrer();
      }
    } catch (err) {
      console.warn('Mission', err);
      if (M) { quitter(true); message(`<div class="mr-incident" style="text-align:center"><p style="font-size:2.6rem;margin:.2rem">🛠️</p><h2>${son('Un petit souci technique a interrompu la mission. Tu peux la recommencer.')}Un petit souci technique</h2><p>La mission s’est interrompue. Rien n’est perdu : tu peux la recommencer.</p><div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-fermer>D’accord</button></div></div>`); }
      return;
    }
    if (!M) return;
    const erreurs = M.erreurs, cadeaux = M.cadeaux; for (const r of [...anneaux]) oterAnneau(r); contenu.onclick = null; M = null; majBandeau();
    const { g, pourquoi } = recompense(sc, erreurs); const nCadeaux = sc.essai ? 0 : remettreCadeaux(sc, cadeaux);
    message(`<div class="mr-incident" style="text-align:center"><p style="font-size:3rem;margin:.2rem">🏆</p><h2>${son('Mission réussie ! ' + sc.titre)}Mission réussie !</h2>
      <div class="mr-bilan"><div><span>${esc(sc.emoji)}</span><small>Mission</small><b>${esc(sc.titre)}</b></div><div><span>🎯</span><small>Erreurs</small><b>${erreurs}</b></div><div><span>⭐</span><small>Gagné</small><b>${g ? '+' + enEtoiles(g) : '—'}</b></div></div>
      <p class="mr-sous">${sc.essai ? 'C’était un essai : il ne rapporte pas d’étoiles.' : g ? '' : 'Déjà récompensée aujourd’hui : reviens demain, ou essaie une autre mission.'}${nCadeaux ? ' 🎁 Ton cadeau est dans « 📦 Mon stock ».' : ''}</p>
      <div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-fermer>Retour au restaurant</button></div></div>`);
    if (g) gagner(g, pourquoi, sc.essai ? null : 'mission:' + sc.id + ':' + aujourdhui()); else enregistrer();
    confettis(); ctx.verifierObjectifs(); ctx.redessiner();
  }
  function finirScene() { for (const o of scene.children.filter(c => c.userData?.mission)) scene.remove(o); for (const a of [...acteurs]) oterActeur(a); for (const b of [...bulles]) oterBulle(b); for (const r of [...anneaux]) oterAnneau(r); fermerTheatre(); contenu.onclick = null; }
  function quitter(silencieux) {
    if (!M) return; M.arret = true; const pa = M.panne; M = null; finirScene();
    if (pa && !etat().pannes?.[pa.uid]) { delete pa.panne; ctx.afficherObjet(pa); }
    // nettoyer ce qui a pu rester posé (objets d'inspection, dangers) : on reconstruit la scène des missions
    for (const o of scene.children.filter(c => c.userData?.mission)) scene.remove(o);
    if (dialogue.open) dialogue.close(); majBandeau(); if (silencieux !== true) toast('Mission arrêtée. Tu pourras la refaire quand tu veux.');
    ctx.rafraichirScene?.();
  }

  // ───────── Le panneau « Missions » et l'éditeur ─────────
  const perso = () => { try { return JSON.parse(localStorage.getItem(CLE_PERSO) || '[]').map(nettoyer).filter(Boolean); } catch { return []; } };
  const garderPerso = l => localStorage.setItem(CLE_PERSO, JSON.stringify(l));
  const duMois = sc => !sc.mois || sc.mois.includes(new Date().getMonth() + 1);
  const carteMission = (sc, cle) => { const m = etat().missions?.[sc.id];
    return `<div class="mr-carte ${m ? 'ok' : ''}"><span class="mr-m-emoji">${esc(sc.emoji)}</span><div class="txt"><b>${esc(sc.titre)}</b><small>${esc(sc.texte || '')}${m ? ` · réussie ${m.fois} fois${m.meilleur === 0 ? ' · ⭐ sans erreur' : ''}` : ''}</small></div>${son(sc.titre + '. ' + (sc.texte || ''))}<button class="mr-btn mr-vert" data-m-jouer="${esc(cle)}">${m ? 'Rejouer' : 'Jouer'}</button></div>`; };
  let vue = 'liste', brouillon = null;
  function html() {
    if (vue === 'editeur') return htmlEditeur();
    if (vue === 'album') return htmlAlbum();
    const jour = missionDuJour(aujourdhui());
    const off = SCENARIOS.filter(duMois), mes = perso();
    return `<h2>${son('Les missions. Chaque mission raconte une journée au restaurant. Une nouvelle mission chaque jour.')}Les missions</h2>
      <p class="mr-sous">Chaque mission raconte un moment au restaurant : livraison, inspection, plonge, clients… Elles rapportent des étoiles.</p>
      <button class="mr-niveau-carte mr-niveau-bouton" data-m-album>${(v => `<span>${v.n.emoji}</span><div><b>${esc(v.n.nom)}</b><small>${v.pts} points · 🏅 Ouvrir mon album</small></div>`)(niveau())}</button>
      <h3>📅 Aujourd’hui</h3><div class="mr-liste">${carteMission(jour, 'jour')}</div>
      <h3>🏅 Les missions du restaurant</h3>${[...new Set(off.map(sc => sc.chapitre))].sort((x, y) => x - y).map(c => {
        const l = off.filter(sc => sc.chapitre === c), n = l.filter(sc => etat().missions?.[sc.id]).length;
        return `<details class="mr-m-chap" ${n < l.length ? 'open' : ''}><summary>${esc(NOMS_CHAP[c] || 'Chapitre ' + c)} <small>${n} / ${l.length}</small></summary><div class="mr-liste">${l.map(sc => carteMission(sc, 'off:' + sc.id)).join('')}</div></details>`; }).join('')}
      <h3>✏️ Les scénarios créés</h3>
      ${mes.length ? `<div class="mr-liste">${mes.map((sc, i) => carteMission(sc, 'perso:' + i).replace('</div><button', `</div><button class="mr-btn mr-gris" data-m-modif="${i}" title="Modifier">✏️</button><button`)).join('')}</div>` : '<p class="mr-sous">Aucun pour l’instant.</p>'}
      <div class="mr-haut"><button class="mr-btn mr-brique" data-m-creer>➕ Créer un scénario</button><button class="mr-btn mr-gris" data-m-coller>🔗 J’ai reçu un lien</button></div>
      <p class="mr-sous">Les scénarios créés rapportent ${enEtoiles(GAINS_MISSION.perso)} ⭐ par jour. Le professeur peut en créer et les partager par un lien.</p>`;
  }
  const OPTIONS_ETAPE = {
    trier: () => Object.entries(TRIS).map(([k, b]) => [k, b.emoji + ' ' + b.titre]),
    questions: () => Object.entries(QUESTIONS).map(([k, b]) => [k, b.emoji + ' ' + b.titre]),
    danger: () => [['hasard', '🎲 Au hasard'], ...INCIDENTS.map(x => [x.id, x.titre])],
    panne: () => [['hasard', '🎲 Au hasard'], ...PANNES.map(x => [x.id, x.titre])],
    client: () => CLIENTS.map(x => [x.id, x.bulle + ' ' + x.titre]),
    scene: () => Object.values(BY_ID).filter(it => EST_SCENE(it.id)).map(it => [it.id, (it.id.startsWith('resto16-') ? '↔️ ' : '🎬 ') + it.name]),
  };
  function htmlEditeur() {
    const b = brouillon;
    return `<h2>${son('Créer un scénario. Donne un titre, puis ajoute les étapes dans l’ordre.')}✏️ ${b.index !== undefined ? 'Modifier' : 'Créer'} un scénario</h2>
      <label class="mr-champ">Titre <input data-ed="titre" maxlength="80" value="${esc(b.titre)}"></label>
      <label class="mr-champ">Emoji <input data-ed="emoji" maxlength="4" value="${esc(b.emoji)}" style="width:4rem"></label>
      <label class="mr-champ">Présentation <textarea data-ed="texte" maxlength="300" rows="2">${esc(b.texte)}</textarea></label>
      <h3>Les étapes</h3>
      <ol class="mr-ed-etapes">${b.etapes.map((e, i) => `<li><span>${esc(decrireEtape(e))}</span><button class="mr-btn mr-gris" data-ed-haut="${i}" ${i ? '' : 'disabled'} title="Monter">↑</button><button class="mr-btn mr-gris" data-ed-oter="${i}" title="Enlever">✕</button></li>`).join('') || '<li class="mr-sous">Ajoute une première étape ci-dessous.</li>'}</ol>
      <h3>Ajouter une étape</h3>
      <div class="mr-ed-ajout">
        <select data-ed-type>${Object.entries(TYPES_ETAPE).map(([k, t]) => `<option value="${k}" ${k === b.type ? 'selected' : ''}>${t.emoji} ${esc(t.nom)}</option>`).join('')}</select>
        ${htmlOptions(b.type)}
        <button class="mr-btn mr-vert" data-ed-ajouter>➕ Ajouter</button>
      </div>
      <div class="mr-haut"><button class="mr-btn mr-brique" data-ed-garder ${b.etapes.length ? '' : 'disabled'}>💾 Enregistrer</button><button class="mr-btn mr-or" data-ed-essayer ${b.etapes.length ? '' : 'disabled'}>▶ Essayer</button><button class="mr-btn mr-gris" data-ed-lien ${b.etapes.length ? '' : 'disabled'}>🔗 Lien à partager</button>${b.index !== undefined ? '<button class="mr-btn mr-gris" data-ed-suppr>🗑️ Supprimer</button>' : ''}<button class="mr-btn mr-gris" data-ed-annuler>Retour</button></div>
      <p class="mr-sous" id="mr-ed-info"></p>`;
  }
  let _liste = null;
  const listeObjets = () => (_liste ||= `<datalist id="mr-ed-objets">${Object.values(BY_ID).filter((it, i, a) => a.findIndex(x => x.name === it.name) === i).map(it => `<option value="${esc(it.id)}">${esc(it.name)}</option>`).join('')}</datalist>`);
  function htmlOptions(type) {
    if (type === 'texte') return `<input data-ed-o="titre" placeholder="Titre de la carte" maxlength="80"><textarea data-ed-o="texte" placeholder="Le récit (lu à voix haute)" maxlength="600" rows="3"></textarea>`;
    if (type === 'inspection') return `<div class="mr-ed-cases">${NON_CONFORMITES.map(x => `<label><input type="checkbox" data-ed-nc="${x.id}"> ${esc(x.titre)}</label>`).join('')}</div><small>Rien de coché : <input type="number" data-ed-o="n" min="1" max="13" value="3" style="width:3.5rem"> problèmes au hasard.</small>`;
    const champsQ = `<input data-ed-o="q" placeholder="La question" maxlength="200"><input data-ed-o="bon" placeholder="✅ La bonne réponse" maxlength="160"><input data-ed-o="f1" placeholder="❌ Une mauvaise réponse" maxlength="160"><input data-ed-o="f2" placeholder="❌ Une autre mauvaise réponse (facultatif)" maxlength="160"><input data-ed-o="retenir" placeholder="À retenir (facultatif, lu après la bonne réponse)" maxlength="400">`;
    if (type === 'maquestion') return champsQ;
    if (type === 'chercher') return `<input data-ed-o="objet" list="mr-ed-objets" placeholder="L’objet (tape un nom : flaque, couteau, extincteur…)">${listeObjets()}
      <select data-ed-o="piece">${[['cuisine', 'Cuisine'], ['reserve', 'Réserve'], ['plonge', 'Plonge'], ['salle', 'Salle'], ['terrasse', 'Terrasse (si ouverte)']].map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select>${champsQ}`;
    if (type === 'scene') { const liste = OPTIONS_ETAPE.scene(); return `<select data-ed-o="choix">${liste.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join('')}</select><small>Ta question (facultatif : sans question, l’élève regarde la scène puis les bonnes mesures).</small>${champsQ}`; }
    if (type === 'cadeau') return `<input data-ed-o="objets" list="mr-ed-objets" placeholder="L’objet offert (tape un nom : sapin, plante, tableau…)">${listeObjets()}<input data-ed-o="texte" placeholder="Message" maxlength="200">`;
    const liste = OPTIONS_ETAPE[type](), nb = type === 'trier' || type === 'questions';
    return `<select data-ed-o="choix">${liste.map(([k, t]) => `<option value="${esc(k)}">${esc(t)}</option>`).join('')}</select>${nb ? `<label>Nombre <input type="number" data-ed-o="n" min="1" max="20" value="${type === 'trier' ? 6 : 3}" style="width:3.5rem"></label>` : ''}`;
  }
  function lireAjout(racine) {
    const t = brouillon.type, o = k => racine.querySelector(`[data-ed-o="${k}"]`)?.value;
    if (t === 'texte') return o('titre') || o('texte') ? { type: 'texte', emoji: '📖', titre: o('titre'), texte: o('texte') } : null;
    if (t === 'inspection') { const nc = [...racine.querySelectorAll('[data-ed-nc]:checked')].map(x => x.dataset.edNc); return nc.length ? { type: 'inspection', nc } : { type: 'inspection', n: +o('n') || 3 }; }
    if (t === 'maquestion' || t === 'chercher') { const e = { type: t, q: o('q'), choix: [o('bon'), o('f1'), o('f2')].filter(Boolean), retenir: o('retenir') }; if (t === 'chercher') { e.objet = (o('objet') || '').trim(); e.piece = o('piece'); if (!BY_ID[e.objet]) return null; } return e; }
    if (t === 'scene') { const e = { type: 'scene', id: o('choix') }; const ch = [o('bon'), o('f1'), o('f2')].filter(Boolean); if (o('q') && ch.length >= 2) Object.assign(e, { q: o('q'), choix: ch, retenir: o('retenir') }); return e; }
    if (t === 'cadeau') return { type: 'cadeau', objets: (o('objets') || '').split(',').map(s => s.trim()).filter(s => BY_ID[s]), texte: o('texte') };
    if (t === 'trier' || t === 'questions') return { type: t, banque: o('choix'), n: +o('n') || 3 };
    return { type: t, id: o('choix') };
  }
  function clic(t, racine) {
    const d = t.dataset;
    if (d.mJouer) { const [k, v] = d.mJouer.split(':'); const sc = k === 'jour' ? missionDuJour(aujourdhui()) : k === 'off' ? SCENARIOS.find(s => s.id === v) : perso()[+v]; if (sc) jouer(sc); return false; }
    if (d.mCreer !== undefined) { brouillon = { titre: '', emoji: '⭐', texte: '', etapes: [], type: 'texte' }; vue = 'editeur'; return true; }
    if (d.mModif !== undefined) { const sc = perso()[+d.mModif]; brouillon = { ...sc, etapes: [...sc.etapes], type: 'texte', index: +d.mModif }; vue = 'editeur'; return true; }
    if (d.mColler !== undefined) { const l = prompt('Colle ici le lien du scénario :'); if (!l) return false; const m = /scenario=([\w-]+)/.exec(l) || [null, l.trim()]; const sc = depuisLien(m[1]); if (!sc) { toast('Ce lien n’est pas un scénario.'); return false; } garderPerso([...perso(), sc]); toast('✅ Scénario ajouté : ' + sc.titre); return true; }
    if (d.mAlbum !== undefined) { vue = 'album'; return true; }
    if (d.mRetour !== undefined) { vue = 'liste'; return true; }
    if (vue !== 'editeur') return false;
    const lire = () => { for (const k of ['titre', 'emoji', 'texte']) brouillon[k] = racine.querySelector(`[data-ed="${k}"]`)?.value ?? brouillon[k]; };
    lire();
    if (d.edAjouter !== undefined) { const e = lireAjout(racine); const n = e && nettoyer({ etapes: [e] }); if (n) brouillon.etapes.push(n.etapes[0]); else toast('Complète l’étape avant de l’ajouter.'); return true; }
    if (d.edOter !== undefined) { brouillon.etapes.splice(+d.edOter, 1); return true; }
    if (d.edHaut !== undefined) { const i = +d.edHaut; [brouillon.etapes[i - 1], brouillon.etapes[i]] = [brouillon.etapes[i], brouillon.etapes[i - 1]]; return true; }
    const propre = () => nettoyer({ id: brouillon.id || 'perso-' + Date.now().toString(36), titre: brouillon.titre || 'Mon scénario', emoji: brouillon.emoji, texte: brouillon.texte, etapes: brouillon.etapes });
    if (d.edGarder !== undefined) { const sc = propre(); if (!sc) return false; const l = perso(); if (brouillon.index !== undefined) l[brouillon.index] = sc; else l.push(sc); garderPerso(l); toast('💾 Scénario enregistré : ' + sc.titre); vue = 'liste'; return true; }
    if (d.edEssayer !== undefined) { const sc = propre(); if (sc) jouer({ ...sc, essai: true }); return false; }
    if (d.edLien !== undefined) { const sc = propre(); if (!sc) return false; const url = location.href.split(/[?#]/)[0] + '?scenario=' + versLien(sc); navigator.clipboard?.writeText(url).then(() => toast('🔗 Lien copié : colle-le où tu veux.'), () => {}); racine.querySelector('#mr-ed-info').innerHTML = `Lien du scénario (copié) :<br><input readonly value="${esc(url)}" style="width:100%" onclick="this.select()">`; return false; }
    if (d.edSuppr !== undefined) { if (!confirm('Supprimer ce scénario ?')) return false; const l = perso(); l.splice(brouillon.index, 1); garderPerso(l); vue = 'liste'; return true; }
    if (d.edAnnuler !== undefined) { vue = 'liste'; return true; }
    return false;
  }
  function changement(t) { if (t.matches('[data-ed-type]')) { for (const k of ['titre', 'emoji', 'texte']) brouillon[k] = document.querySelector(`[data-ed="${k}"]`)?.value ?? brouillon[k]; brouillon.type = t.value; return true; } return false; }
  // Un lien « ?scenario=… » ouvert : on propose de l'ajouter et de le jouer.
  function lienRecu() {
    const t = new URLSearchParams(location.search).get('scenario'); if (!t) return;
    const sc = depuisLien(t); if (!sc) return;
    const l = perso(); if (!l.some(x => x.id === sc.id)) { l.push(sc); garderPerso(l); }
    history.replaceState(null, '', location.pathname);
    setTimeout(() => jouer(sc), 600);
  }
  // ───────── Le niveau du chef (toques) et l'album ─────────
  function niveau() {
    const s = etat(), somme = o => Object.values(o || {}).reduce((a, n) => a + (+n || 0), 0);
    const pts = E.etoiles(s.objets, s) * 10 + Object.keys(s.carte || {}).length * 6 + Math.min(60, s.services?.total || 0) * 2
      + somme(s.incidents) * 3 + Object.keys(s.missions || {}).length * 8 + somme(s.missions && Object.fromEntries(Object.entries(s.missions).map(([k, m]) => [k, Math.min(m.fois, 5)])))
      + (s.inspections || 0) * 4 + (s.livraisons || 0) * 3 + (s.salaries || []).length * 6 + Object.keys(s.pannesVues || {}).length * 3;
    let i = NIVEAUX.length - 1; while (i > 0 && pts < NIVEAUX[i].pts) i--;
    return { pts, i, n: NIVEAUX[i], suivant: NIVEAUX[i + 1] || null };
  }
  let dernierNiveau = null;
  function majPastille() { const b = document.querySelector('.mr-dock-missions'); if (b && etat()) b.classList.toggle('a-faire', !etat().missions?.['jour-' + aujourdhui()]); }
  function majNiveau() {
    majPastille();
    const el = document.getElementById('mr-niveau'); if (!el || !etat()) return;
    const v = niveau(); el.innerHTML = v.n.emoji + '<span class="mr-niveau-nom"> ' + esc(v.n.nom) + '</span>'; el.title = `Niveau du chef : ${v.n.nom} (${v.pts} points${v.suivant ? `, prochain niveau à ${v.suivant.pts}` : ''})`;
    const s = etat(); s.niveauxPayes = s.niveauxPayes || {};
    if (v.i > 0 && !s.niveauxPayes[v.i]) {
      s.niveauxPayes[v.i] = aujourdhui();
      if (dernierNiveau !== null) {
        const g = 20 * v.i; s.pieces += g; s.gagne = (s.gagne || 0) + g; ctx.noterGain?.(s, g, 'niveau:' + v.i); // crédité tout de suite, dans la même sauvegarde que le marqueur
        ctx.majBourse?.(true); toast(`+${enEtoiles(g)} ⭐ <small style="display:block;font-weight:400">Nouveau niveau : ${esc(v.n.nom)}</small>`, true);
        const fete = () => { if (M || dialogue.open) { setTimeout(fete, 1200); return; } message(`<div class="mr-incident" style="text-align:center"><p style="font-size:3.4rem;margin:.2rem">${v.n.emoji}</p><h2>${son('Nouveau niveau ! Tu es ' + v.n.nom + '. ' + v.n.texte)}Nouveau niveau : ${esc(v.n.nom)} !</h2><p class="mr-retenir">${esc(v.n.texte)}</p><p class="mr-sous">+${enEtoiles(g)} ⭐</p><div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-vert" data-fermer>Bravo !</button></div></div>`); };
        setTimeout(fete, 900);
      }
    }
    dernierNiveau = v.i;
  }
  // Trophées et médailles en 3D (lot 10 de Codex) : ils se gagnent, ils ne s'achètent pas.
  const DOSSIER_VIG = new URL('./vignettes/', import.meta.url).href;
  const NOMS_CHAP = { 1: 'Ma cuisine', 2: 'Mon équipe', 3: 'Le service', 4: 'Ma carte', 5: 'Les courses', 6: 'L’inspection', 7: 'Plonge et entretien', 8: 'Le self', 9: 'L’accueil', 10: 'Les pannes', 11: 'Les saisons', 13: 'Vendre' };
  function trophees(s) {
    const fait = id => !!s.missions?.[id], chap = [...new Set(SCENARIOS.map(sc => sc.chapitre))].filter(c => NOMS_CHAP[c]).sort((x, y) => x - y);
    const nInc = Object.keys(s.incidents || {}).length, nPlats = Object.keys(s.carte || {}).length;
    return [
      ...chap.map(c => [SCENARIOS.some(sc => sc.chapitre === c && fait(sc.id)), 'resto10-medaille-' + c, 'Médaille : ' + NOMS_CHAP[c], 'Réussir une mission du chapitre « ' + NOMS_CHAP[c] + ' ».']),
      [nInc >= INCIDENTS.length, 'resto10-trophee-sur', 'Le restaurant le plus sûr', `Écarter les ${INCIDENTS.length} dangers (${nInc} / ${INCIDENTS.length}).`],
      [(ctx.etoiles?.() || 0) >= 5, 'resto10-trophee-beau', 'Le plus bel établissement', 'Avoir 5 étoiles au contrôle.'],
      [nPlats >= 6, 'resto10-trophee-equilibre', 'Le plus équilibré', `Mettre 6 plats à ta carte (${nPlats} / 6).`],
      [fait('accueil-clients') && (s.salaries?.length || 0) > 0, 'resto10-trophee-accueil', 'Le meilleur accueil', 'Réussir « Accueillir tous les clients » et embaucher une personne.'],
    ];
  }
  function htmlTrophees(s) {
    const l = trophees(s), n = l.filter(x => x[0]).length;
    return `<h3>🏆 Trophées et médailles <small>${n} / ${l.length}</small></h3><div class="mr-badges mr-trophees">${l.map(([ok, id, nom, comment]) =>
      `<div class="mr-badge ${ok ? 'ok' : ''}" title="${esc(nom + ' — ' + comment)}"><img src="${DOSSIER_VIG}${id}.webp?v=1" alt="" loading="lazy"><small>${esc(nom)}</small>${ok ? '' : `<em>${esc(comment)}</em>`}</div>`).join('')}</div>`;
  }
  function htmlAlbum() {
    const s = etat(), v = niveau(), k = v.suivant ? Math.round((v.pts - v.n.pts) / (v.suivant.pts - v.n.pts) * 100) : 100;
    const case_ = (ok, emoji, nom) => `<div class="mr-badge ${ok ? 'ok' : ''}" title="${esc(nom)}"><span>${ok ? emoji : '🔒'}</span><small>${esc(nom)}</small></div>`;
    const groupe = (titre, liste) => { const n = liste.filter(x => x[0]).length; return `<h3>${titre} <small>${n} / ${liste.length}</small></h3><div class="mr-badges">${liste.map(x => case_(...x)).join('')}</div>`; };
    return `<h2>${son('Mon album. Mon niveau de chef : ' + v.n.nom + '.')}🏅 Mon album</h2>
      <div class="mr-niveau-carte"><span>${v.n.emoji}</span><div><b>${esc(v.n.nom)}</b><small>${v.pts} points${v.suivant ? ` · prochain niveau : ${esc(v.suivant.nom)} à ${v.suivant.pts}` : ' · niveau maximum !'}</small><div class="mr-jauge"><i style="width:${k}%"></i></div></div></div>
      <p class="mr-sous">Les points viennent des étoiles du contrôle, des plats de ta carte, des services, des dangers écartés, des missions, des inspections, des livraisons, des pannes signalées et de ton équipe.</p>
      ${htmlTrophees(s)}
      ${groupe('📋 Missions', SCENARIOS.map(sc => [s.missions?.[sc.id], sc.emoji, sc.titre]))}
      ${groupe('🍽️ Plats', (ctx.RECETTES || []).map(r => [s.carte?.[r.id], r.emoji, r.nom]))}
      ${groupe('⚠️ Dangers écartés', INCIDENTS.map(x => [s.incidents?.[x.id], '✨', x.titre]))}
      ${groupe('🕵️ Inspection : problèmes corrigés', NON_CONFORMITES.map(x => [s.ncVues?.[x.id], '✅', x.titre]))}
      ${groupe('🔧 Pannes signalées', PANNES.map(x => [s.pannesVues?.[x.id], x.signe, x.titre]))}
      <div class="mr-haut"><button class="mr-btn mr-gris" data-m-retour>◀ Les missions</button></div>`;
  }
  return { voir: v => { vue = v; }, tick, html, clic, changement, jouer, lienRecu, majNiveau, enMission: () => !!M, personnes: () => [...acteurs].map(a => a.g) };
}
