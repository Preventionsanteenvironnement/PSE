/* MaPSE Direct — écran de l'élève : accessibilité, calculatrice, surveillance de l'écran, chronomètre, suivi par jour.
 * [04/12/2026, demande de M. Mecheri]
 * - Accessibilité choisie par l'élève (gardée sur son appareil) : taille du texte, fond sombre, syllabes en couleur
 *   (LireCouleur, syllabes calculées par le moteur de l'Atelier), police, lecture automatique, vitesse de la voix, calculatrice.
 * - Surveillance (si le professeur l'active) : plein écran demandé quand l'appareil le permet ; chaque sortie
 *   (autre onglet, autre application, plein écran quitté) est notée avec son heure et sa durée, et signalée au professeur.
 *   Sur iPhone, le plein écran n'existe pas pour une page : les sorties sont seulement notées.
 * - Chronomètre lancé par le professeur, avec du temps en plus possible pour un élève.
 * - Jours de présence (jours) : le professeur retrouve, semaine après semaine, qui était là.
 */
(function (global) {
  'use strict';
  const D = global.MapseDirect, el = D.el;
  const CLE = 'mapse-direct-acces';
  const html = document.documentElement;
  let ctx = null;

  /* ================= Accessibilité ================= */
  const reglages = Object.assign({ taille: 0, sombre: false, couleurs: false, police: '', auto: false, vitesse: 1, calc: false }, (() => {
    try { return JSON.parse(localStorage.getItem(CLE) || '{}'); } catch (e) { return {}; }
  })());
  const VITESSES = [0.75, 0.92, 1.15];
  const TAILLES = ['Normale', 'Grande', 'Très grande'];
  const POLICES = [['', 'Normale'], ['od', 'OpenDyslexic'], ['luciole', 'Luciole']];
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(reglages)); } catch (e) {} }
  function appliquer() {
    html.dataset.taille = String(reglages.taille || 0);
    html.classList.toggle('sombre', !!reglages.sombre);
    if (reglages.police) html.dataset.police = reglages.police; else delete html.dataset.police;
    D.lecteur.vitesse = VITESSES[reglages.vitesse] || 0.92;
    const calc = document.getElementById('calc'), bc = document.getElementById('b-calc');
    if (bc) bc.hidden = !reglages.calc;
    if (calc && !reglages.calc) calc.hidden = true;
    colorer();
    dessinerPanneau();
  }
  function basculerPanneau(ouvrir) {
    const p = document.getElementById('acces');
    p.hidden = ouvrir === undefined ? !p.hidden : !ouvrir;
    document.getElementById('b-acces').setAttribute('aria-expanded', p.hidden ? 'false' : 'true');
  }
  function dessinerPanneau() {
    const p = document.getElementById('acces'); if (!p) return;
    p.innerHTML = '';
    const ligne = (titre, enfants) => p.appendChild(el('div', { classe: 'acces-ligne' }, [el('div', { classe: 'acces-titre', texte: titre }), el('div', { classe: 'acces-choix' }, enfants)]));
    const bouton = (txt, on, f, aria) => el('button', { type: 'button', classe: on ? 'on' : '', 'aria-pressed': on ? 'true' : 'false', 'aria-label': aria || txt, onclick: () => { f(); sauver(); appliquer(); } }, [txt]);
    p.appendChild(el('div', { classe: 'acces-tete' }, [el('strong', { texte: 'Accessibilité' }), el('button', { type: 'button', classe: 'acces-fermer', 'aria-label': 'Fermer', onclick: () => basculerPanneau(false) }, ['✕'])]));
    ligne('Taille du texte', TAILLES.map((t, i) => bouton(['A', 'A+', 'A++'][i], reglages.taille === i, () => { reglages.taille = i; }, 'Taille ' + t)));
    ligne('Fond', [bouton('☀️ Clair', !reglages.sombre, () => { reglages.sombre = false; }), bouton('🌙 Sombre', !!reglages.sombre, () => { reglages.sombre = true; })]);
    ligne('Syllabes en couleur', [bouton('Non', !reglages.couleurs, () => { reglages.couleurs = false; }), bouton('🎨 Oui', !!reglages.couleurs, () => { reglages.couleurs = true; })]);
    ligne('Police', POLICES.map(([k, n]) => bouton(n, (reglages.police || '') === k, () => { reglages.police = k; })));
    ligne('Lire tout seul chaque activité', [bouton('Non', !reglages.auto, () => { reglages.auto = false; }), bouton('🔊 Oui', !!reglages.auto, () => { reglages.auto = true; })]);
    ligne('Vitesse de la voix', ['🐢 Lente', 'Normale', '🐇 Rapide'].map((t, i) => bouton(t, reglages.vitesse === i, () => { reglages.vitesse = i; })));
    ligne('Calculatrice', [bouton('Fermée', !reglages.calc, () => { reglages.calc = false; }), bouton('🧮 Ouverte', !!reglages.calc, () => { reglages.calc = true; })]);
  }

  /* --- Syllabes en couleur (même méthode que les évaluations en ligne) --- */
  const MOT = /[A-Za-zÀ-ÖØ-öø-ÿŒœ]+/g;
  function enlever(racine) { racine.querySelectorAll('span[data-lc]').forEach(sp => sp.replaceWith(document.createTextNode(sp.textContent))); racine.normalize(); }
  function colorer() {
    const racine = document.getElementById('activite'); if (!racine) return;
    enlever(racine);
    const syl = ctx && ctx.seance() && ctx.seance().syllabes;
    if (!reglages.couleurs || !syl) return;
    const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), noeuds = []; let n, phase = 0;
    while ((n = w.nextNode())) if (n.nodeValue.trim() && !n.parentElement.closest('textarea,input,script,style,.ecoute-mini,.act-aide,.bouton-principal,.bouton-second,[data-lc]')) noeuds.push(n);
    noeuds.forEach(n => {
      const t = n.nodeValue, frag = document.createDocumentFragment(); let pos = 0, m;
      MOT.lastIndex = 0;
      while ((m = MOT.exec(t))) {
        const s = syl[m[0]]; if (!s) continue;
        if (m.index > pos) frag.append(document.createTextNode(t.slice(pos, m.index)));
        s.forEach(x => { const sp = document.createElement('span'); sp.dataset.lc = '1'; sp.className = 'lc' + (phase++ % 3); sp.textContent = x; frag.append(sp); });
        pos = m.index + m[0].length;
      }
      if (pos === 0) return;
      if (pos < t.length) frag.append(document.createTextNode(t.slice(pos)));
      n.replaceWith(frag);
    });
  }

  /* --- Calculatrice (celle des évaluations en ligne, sans eval) --- */
  function calculatrice() {
    const boite = el('div', { id: 'calc', role: 'dialog', 'aria-label': 'Calculatrice' });
    boite.hidden = true;
    boite.innerHTML = '<div class="calc-tete"><span>Calculatrice</span><button type="button" id="calc-fermer" aria-label="Fermer la calculatrice">✕</button></div>' +
      '<output id="calc-ecran" aria-live="polite">0</output><div class="calc-touches">' +
      ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', ',', 'C', '+'].map(c => '<button type="button" class="' + ('/*-+'.indexOf(c) >= 0 ? 'op' : c === 'C' ? 'eff' : '') + '" data-c="' + c + '">' + ({ '/': '÷', '*': '×', '-': '−' }[c] || c) + '</button>').join('') +
      '<button type="button" class="egal" data-c="=">=</button></div>';
    document.body.appendChild(boite);
    const ecran = boite.querySelector('#calc-ecran');
    let saisie = '0', garde = null, op = null, neuf = true;
    const fr = x => isFinite(x) ? String(Math.round(x * 1e6) / 1e6).replace('.', ',') : 'Erreur';
    const nombre = s => parseFloat(String(s).replace(',', '.'));
    const calculer = () => { if (op === null || garde === null) return nombre(saisie); const a = garde, b = nombre(saisie); return op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : (b === 0 ? NaN : a / b); };
    function touche(c) {
      if (c === 'C') { saisie = '0'; garde = null; op = null; neuf = true; }
      else if (c >= '0' && c <= '9') { saisie = (neuf || saisie === '0') ? c : saisie + c; neuf = false; }
      else if (c === ',') { if (neuf) { saisie = '0,'; neuf = false; } else if (saisie.indexOf(',') < 0) saisie += ','; }
      else if (c === '=') { saisie = fr(calculer()); garde = null; op = null; neuf = true; }
      else { saisie = fr(calculer()); garde = nombre(saisie); op = c; neuf = true; }
      ecran.textContent = saisie;
    }
    boite.addEventListener('click', e => { const b = e.target.closest('button[data-c]'); if (b) touche(b.dataset.c); });
    boite.querySelector('#calc-fermer').onclick = () => { boite.hidden = true; };
  }

  /* ================= Surveillance de l'écran ================= */
  // [04/12/2026, après relecture Codex] Une sortie n'est notée que si le professeur a mis la surveillance.
  // Seuls comptent : la page cachée (autre onglet, autre application, écran verrouillé) et le plein écran quitté.
  // La simple perte de focus (clavier, dictée, sélecteur de l'iPad) n'est pas une sortie.
  let dehorsDepuis = null, dehorsType = '', pleinRefuse = false;
  const pleinEcranPossible = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const enPleinEcran = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  function refusPleinEcran() { pleinRefuse = true; majPleinEcran(); if (ctx && ctx.pret()) ctx.ecrire({ pleinEcranRefuse: Date.now() }); }
  function demanderPleinEcran() {
    const e = document.documentElement;
    try {
      const r = e.requestFullscreen ? e.requestFullscreen() : (e.webkitRequestFullscreen ? e.webkitRequestFullscreen() : null);
      if (r && r.catch) r.catch(refusPleinEcran);
      else setTimeout(() => { if (!enPleinEcran()) refusPleinEcran(); }, 1500);
    } catch (x) { refusPleinEcran(); }
  }
  const surveille = () => !!(ctx && ctx.seance() && ctx.seance().surveillance);
  function sortir(type) {
    if (dehorsDepuis || !ctx || !ctx.pret() || !surveille()) return;
    dehorsDepuis = Date.now(); dehorsType = type;
    ctx.ecrire(Object.assign({ dehors: true, dehorsLe: dehorsDepuis, dehorsType: type }, paquet()));
  }
  function revenir() {
    if (!dehorsDepuis || !ctx || !ctx.pret()) return;
    const s = { de: dehorsDepuis, a: Date.now(), type: dehorsType };
    s.duree = Math.round((s.a - s.de) / 1000);
    dehorsDepuis = null;
    const avant = Array.isArray(ctx.moi().sorties) ? ctx.moi().sorties : [];
    const liste = avant.concat([s]).slice(-60);
    ctx.ecrire({ dehors: false, sorties: liste, vu: Date.now(), connecte: true });
    if (surveille() && s.duree >= 1) montrerRetour(liste.length);
  }
  function montrerRetour(n) {
    const v = document.getElementById('voile-sortie');
    v.querySelector('#sortie-n').textContent = n === 1 ? 'C’est ta première sortie.' : 'Tu es sorti ' + n + ' fois.';
    v.classList.remove('cache');
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') sortir('onglet ou application');
    else if (dehorsType !== 'plein écran quitté') revenir();
    else majPleinEcran(); // sorti par le plein écran : il revient en y retournant
  });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => {
    if (!ctx || !ctx.pret()) return;
    if (enPleinEcran()) { if (dehorsType === 'plein écran quitté') revenir(); }
    else if (document.visibilityState === 'visible') sortir('plein écran quitté'); // page cachée : déjà notée par visibilitychange
    majPleinEcran();
  }));
  function majPleinEcran() {
    const v = document.getElementById('voile-plein'); if (!v) return;
    const exige = surveille() && pleinEcranPossible() && !pleinRefuse && !enPleinEcran();
    v.classList.toggle('cache', !exige);
    if (!exige && dehorsType === 'plein écran quitté' && dehorsDepuis) revenir(); // surveillance arrêtée ou plein écran impossible
  }
  // Une page rechargée alors qu'elle était notée « dehors » : l'élève est là, on le remet « dedans ».
  let reconcilie = false;
  function reconcilier() {
    if (reconcilie || !ctx || !ctx.pret()) return;
    reconcilie = true;
    if (ctx.moi().dehors && document.visibilityState === 'visible' && !dehorsDepuis) ctx.ecrire({ dehors: false });
  }

  /* ================= Chronomètre ================= */
  // Fin commune à la classe : début donné par le professeur (seance.chrono.debut) + durée + temps en plus de cet élève
  // (consigne.chronoPlus = {id du chronomètre, ms} : il ne vaut que pour ce chronomètre-là).
  let tic = null;
  function debutDe(ch) {
    if (ch.debut && Math.abs(Date.now() - ch.debut) < 6 * 3600000) return ch.debut;
    // ancien chronomètre sans début, ou horloge très décalée : le décompte part de la réception sur cet appareil
    const k = 'mapse-direct-chrono:' + ch.id;
    let d = null; try { d = Number(sessionStorage.getItem(k)) || null; } catch (e) {}
    if (!d) { d = Date.now(); try { sessionStorage.setItem(k, String(d)); } catch (e) {} }
    return d;
  }
  function plusDe(ch) { const cp = (ctx.consigne() || {}).chronoPlus; return cp && typeof cp === 'object' && cp.id === ch.id ? Number(cp.ms) || 0 : 0; }
  function majChrono() {
    const z = document.getElementById('chrono-eleve'); if (!z || !ctx || !ctx.seance()) return;
    const ch = ctx.seance().chrono;
    if (!ch || !ch.duree) { z.classList.add('cache'); clearInterval(tic); tic = null; return; }
    const reste = Math.max(0, ch.duree + plusDe(ch) - (Date.now() - debutDe(ch)));
    const s = Math.ceil(reste / 1000);
    z.textContent = reste > 0 ? '⏱ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : '⏱ Temps écoulé';
    z.classList.remove('cache');
    z.classList.toggle('presque', reste > 0 && reste < 30000);
    z.classList.toggle('fini', reste <= 0);
    if (!tic) tic = setInterval(majChrono, 1000);
  }

  /* ================= Jours de présence et temps de travail ================= */
  // Rien n'est envoyé seul : jours et temps partent avec le signe de vie (paquet()), pour économiser les écritures en ligne.
  function jourDe(t) { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  let jours = null, temps = null, change = false, dernierJour = 0;
  function noterJour() {
    if (!ctx || !ctx.pret()) return;
    const t = Date.now(); if (t - dernierJour < 60000) return;
    dernierJour = t;
    if (!jours) jours = Object.assign({}, ctx.moi().jours || {});
    const j = jourDe(t);
    jours[j] = { de: (jours[j] && jours[j].de) || t, a: t };
    change = true;
  }
  function compterTemps() {
    noterJour();
    if (!ctx || !ctx.pret() || document.visibilityState !== 'visible' || dehorsDepuis) return;
    const se = ctx.seance(), moi = ctx.moi(); if (!se || !se.ouverte || !se.activites) return;
    if (se.fige || (ctx.consigne() || {}).fige) return;
    const a = se.activites[moi.actuelle || 0]; if (!a) return;
    if (!temps) temps = Object.assign({}, moi.temps || {});
    temps[a.id] = (temps[a.id] || 0) + 5;
    change = true;
  }
  setInterval(compterTemps, 5000);
  function paquet() {
    if (!change) return {};
    change = false;
    const p = {};
    if (temps) p.temps = Object.assign({}, temps);
    if (jours) p.jours = Object.assign({}, jours);
    return p;
  }

  /* ================= Branchement ================= */
  D.elevePlus = {
    // ctx : { seance(), consigne(), moi(), ecrire(patch), pret() }
    brancher(c) {
      ctx = c;
      const barre = document.querySelector('header.barre');
      const info = document.getElementById('info-eleve');
      barre.insertBefore(el('span', { id: 'chrono-eleve', classe: 'chrono-eleve cache', 'aria-live': 'polite' }), info);
      barre.insertBefore(el('button', { type: 'button', id: 'b-acces', classe: 'b-acces', 'aria-label': 'Accessibilité : taille du texte, fond, couleurs, voix', 'aria-expanded': 'false', onclick: () => basculerPanneau() }, ['Aa']), info);
      const p = el('div', { id: 'acces', classe: 'acces', role: 'dialog', 'aria-label': 'Accessibilité' }); p.hidden = true;
      document.body.appendChild(p);
      const bc = el('button', { type: 'button', id: 'b-calc', classe: 'b-acces', 'aria-label': 'Ouvrir ou fermer la calculatrice', onclick: () => { const c = document.getElementById('calc'); c.hidden = !c.hidden; } }, ['🧮']); bc.hidden = true;
      barre.insertBefore(bc, document.getElementById('b-acces'));
      // le panneau se ferme dès qu'on touche ailleurs ou qu'on appuie sur Échap : rien ne reste devant le travail
      document.addEventListener('pointerdown', e => { if (!p.hidden && !e.target.closest('#acces,#b-acces')) basculerPanneau(false); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') { basculerPanneau(false); const c = document.getElementById('calc'); if (c) c.hidden = true; } });
      document.body.appendChild(el('div', { id: 'voile-sortie', classe: 'voile voile-alerte cache' }, [el('div', {}, [
        el('div', { classe: 'grand-texte', texte: '⚠️ Tu es sorti du cours' }),
        el('p', { id: 'sortie-n' }),
        el('p', { texte: 'Ta sortie est notée et signalée à ton professeur.' }),
        el('button', { type: 'button', classe: 'bouton-principal', onclick: () => { document.getElementById('voile-sortie').classList.add('cache'); if (surveille() && pleinEcranPossible() && !enPleinEcran()) demanderPleinEcran(); } }, ['Je reviens dans mon cours'])])]));
      document.body.appendChild(el('div', { id: 'voile-plein', classe: 'voile cache' }, [el('div', {}, [
        el('div', { classe: 'grand-texte', texte: '🖥 Le cours se fait en plein écran' }),
        el('p', { texte: 'Touche le bouton pour commencer. Si tu sors du plein écran, ton professeur le verra.' }),
        el('button', { type: 'button', classe: 'bouton-principal', onclick: demanderPleinEcran }, ['Passer en plein écran'])])]));
      calculatrice();
      appliquer();
      noterJour();
    },
    // à chaque mise à jour de la séance ou de la consigne
    maj() { reconcilier(); majPleinEcran(); majChrono(); noterJour(); },
    // ce qui part avec le signe de vie (temps de travail, jours de présence)
    paquet,
    // après une reprise de travail (changement d'appareil) : relire temps et jours depuis la fiche fusionnée
    oublier() { temps = null; jours = null; },
    // après chaque dessin d'activité
    apresDessin() { colorer(); },
    lectureAuto: () => !!reglages.auto
  };
})(window);
