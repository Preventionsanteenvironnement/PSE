/* MaPSE Direct — tableau de bord du professeur (prototype)
 * Lit la séance, les élèves et les consignes ; écrit seulement la séance et les consignes.
 * Les noms restent sur cet ordinateur (clé locale à part, jamais envoyée).
 */
(function () {
  'use strict';
  const D = window.MapseDirect, store = D.store, el = D.el;
  if (!D.moteur) { // direct-firebase.js ne s'est pas chargé : ne jamais basculer en mode essai sans le dire
    document.body.innerHTML = '<main class="page"><div class="carte"><h1>Connexion impossible</h1><p>La page n’a pas pu se charger entièrement. Vérifie Internet, puis recharge la page.</p></div></main>';
    return;
  }
  const $ = id => document.getElementById(id);
  const NOMS_LOCAUX = 'mapse-direct-noms-locaux';
  const ICONES = { juste: '✔', partiel: '◐', faux: '✗', en_cours: '…', a_valider: '✎', fait: '✔' };
  const LIBELLES = { juste: '✔ juste', partiel: '◐ à revoir', faux: '✗ à revoir', en_cours: '… en train de placer', a_valider: '✎ à lire', fait: '✔ fait' };

  let seance = null, eleves = {}, consignes = {}, choisi = null, vue = 'mosaique', modeleChoisi = D.catalogue[0].id;
  let noms = {};
  try { noms = JSON.parse(localStorage.getItem(NOMS_LOCAUX) || '{}'); } catch (e) {}
  const sauverNoms = () => { try { localStorage.setItem(NOMS_LOCAUX, JSON.stringify(noms)); } catch (e) {} };

  /* ================= Préparation ================= */
  function dessinerCatalogue() {
    const zone = $('liste-catalogue'); zone.innerHTML = '';
    D.catalogue.forEach(m => {
      const types = Array.from(new Set(m.activites.map(a => (D.types[a.type] || {}).nom || a.type)));
      zone.appendChild(el('button', { type: 'button', classe: 'choix-seance' + (m.id === modeleChoisi ? ' pris' : ''), onclick: () => { modeleChoisi = m.id; dessinerCatalogue(); } }, [
        el('div', {}, [el('strong', { texte: m.titre }),
          el('div', { classe: 'aide-clavier', texte: [m.niveau, m.module, m.theme, m.duree, m.activites.length + ' activités'].filter(Boolean).join(' · ') }),
          el('div', { classe: 'aide-clavier', texte: types.join(', ') })]),
        el('span', { texte: m.id === modeleChoisi ? '✔' : '' })
      ]));
    });
  }
  async function dessinerMesSeances() {
    const zone = $('liste-mes-seances');
    let liste = [];
    try { liste = await store.mesSeancesOuvertes(); } catch (e) { console.error(e); }
    zone.innerHTML = '';
    $('bloc-reprendre').classList.toggle('cache', !liste.length);
    liste.forEach(s => zone.appendChild(el('button', { type: 'button', classe: 'choix-seance', onclick: () => ouvrir(s.id) }, [
      el('div', {}, [el('strong', { texte: s.titre }), el('div', { classe: 'aide-clavier', texte: (s.classe || 'Toutes classes') + ' · code ' + s.codeSeance + ' · lancée le ' + new Date(s.creeLe).toLocaleDateString('fr-FR') + (s.majLe ? ' · dernière activité le ' + new Date(s.majLe).toLocaleDateString('fr-FR') : '') + ' · étape ' + ((s.etape || 0) + 1) })]),
      el('span', { texte: 'Reprendre →' })
    ])));
  }
  $('b-lancer').addEventListener('click', async () => {
    if ($('b-lancer').disabled) return;
    const modele = D.catalogue.find(m => m.id === modeleChoisi);
    const codes = $('p-codes').value.split(/[\s,;]+/).map(D.normaliserCode).filter(c => c.length === 4);
    $('p-noms').value.split('\n').forEach(l => { const m = l.trim().match(/^([A-Za-z0-9]{4})\s+(.+)$/); if (m) noms[D.normaliserCode(m[1])] = m[2].trim(); });
    sauverNoms();
    $('b-lancer').disabled = true;
    try {
      // Liste vide = tous les codes du lycée (les règles en ligne exigent une liste) ; le tableau de bord ne montre alors que les élèves venus.
      const tous = !codes.length;
      const liste = tous ? (window.BDD_ELEVES || []).map(x => D.normaliserCode(x.userCode)).filter(c => c.length === 4) : codes;
      const s = await store.creerSeance({ titre: modele.titre, modele: modele.id, classe: $('p-classe').value.trim() || 'Toutes classes', ouverteATous: tous, codesAutorises: Array.from(new Set(liste)), ajouts: {}, activites: modele.activites, syllabes: modele.syllabes || null, competences: modele.competences || null, prof: monProf() });
      ouvrir(s.id);
    } catch (e) {
      console.error(e);
      alert('La séance n’a pas pu être lancée : ' + (e.message || e) + '\nVérifie Internet et ta connexion Google, puis réessaie.');
    } finally { $('b-lancer').disabled = false; }
  });

  /* ================= Mon avatar (vu par les élèves quand je leur parle) ================= */
  const PROF = 'mapse-direct-prof';
  const AVATARS_PROF = ['🧑‍🏫', '👨‍🏫', '👩‍🏫', '🦉', '🦁', '🐻', '🦊', '🐼', '🐯', '🦅', '🐬', '🐢', '⭐', '🚀'];
  function monProf() { let p = {}; try { p = JSON.parse(localStorage.getItem(PROF) || '{}'); } catch (e) {} return { avatar: p.avatar || '🧑‍🏫', nom: String(p.nom || '').slice(0, 24) }; }
  function changerProf(patch) {
    const p = Object.assign(monProf(), patch);
    try { localStorage.setItem(PROF, JSON.stringify(p)); } catch (e) {}
    if (seance && seance.ouverte) maj({ prof: p });
    dessinerAvatarsProf();
  }
  function dessinerAvatarsProf() {
    const p = (seance && seance.prof) || monProf();
    [['prof-avatars-prep', 'prof-nom-prep'], ['prof-avatars', 'prof-nom']].forEach(([zid, nid]) => {
      const z = $(zid); if (!z) return;
      z.innerHTML = '';
      AVATARS_PROF.forEach(a => z.appendChild(el('button', { type: 'button', classe: 'avatar-choix' + (a === p.avatar ? ' pris' : ''), 'aria-label': 'Mon avatar ' + a, onclick: () => changerProf({ avatar: a }) }, [a])));
      const n = $(nid); if (n && document.activeElement !== n) n.value = p.nom || '';
    });
  }
  ['prof-nom-prep', 'prof-nom'].forEach(nid => $(nid).addEventListener('change', ev => changerProf({ nom: ev.target.value.replace(/[<>]/g, '').trim().slice(0, 24) })));
  dessinerAvatarsProf();

  /* ================= Séance ouverte ================= */
  /* [04/12/2026, relecture Codex] Les fiches viennent des appareils des élèves : on remet chaque champ au bon type
     avant de les afficher (une fiche abîmée ou trafiquée ne doit jamais bloquer le tableau de bord). */
  function eleveSurs(tous) {
    const objet = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    const texte = v => (typeof v === 'string' ? v : '');
    const res = {};
    Object.keys(objet(tous)).forEach(code => {
      const e = Object.assign({}, objet(tous[code]));
      ['reponses', 'tentatives', 'temps', 'jours', 'travail'].forEach(k => { e[k] = objet(e[k]); });
      const reps = {}; Object.keys(e.reponses).forEach(id => { if (e.reponses[id] && typeof e.reponses[id] === 'object') reps[id] = e.reponses[id]; }); e.reponses = reps;
      e.sorties = Array.isArray(e.sorties) ? e.sorties.filter(x => x && typeof x === 'object') : [];
      e.messagesLus = Array.isArray(e.messagesLus) ? e.messagesLus : [];
      e.pseudo = texte(e.pseudo).slice(0, 24); e.avatar = texte(e.avatar).slice(0, 8); e.dehorsType = texte(e.dehorsType).slice(0, 40);
      ['vu', 'actuelle', 'actuelleLe', 'arriveLe', 'dehorsLe', 'position', 'mainLe'].forEach(k => { if (e[k] != null && !isFinite(Number(e[k]))) delete e[k]; else if (e[k] != null) e[k] = Number(e[k]); });
      if (e.brouillon && (typeof e.brouillon !== 'object' || typeof e.brouillon.texte !== 'string')) delete e.brouillon;
      res[code] = e;
    });
    return res;
  }
  function ouvrir(id) {
    $('vue-preparer').classList.add('cache');
    $('vue-seance').classList.remove('cache');
    let premiere = true;
    store.ecouterSeance(id, s => { seance = s; if (premiere && s) { premiere = false; dessinerAvatarsProf(); } dessiner(); });
    store.ecouterEleves(id, e => { eleves = eleveSurs(e); dessiner(); });
    store.ecouterConsignes(id, c => { consignes = c; dessiner(); });
    try { history.replaceState(null, '', '?seance=' + id); } catch (e) {}
    setInterval(dessiner, 2000);
  }

  const etape = () => seance.etape || 0;
  const act = () => seance.activites[etape()];
  const maj = patch => store.majSeance(seance.id, patch);
  const etapeDe = e => (e && e.actuelle != null ? e.actuelle : null);
  const connecte = e => !!(e && e.vu && Date.now() - e.vu < D.PRESENCE_MS && e.connecte !== false);
  function statutPour(e, a) {
    const rep = e && e.reponses && e.reponses[a.id];
    if (!rep) return null;
    const v = D.validationPour((consignes[e.code] || {}).validations, a.id, rep);
    return D.statut(a, rep, v);
  }
  /* [NIVEAUX 04/12/2026] Le niveau de chaque élève est choisi ici (Standard par défaut) ; l'élève ne le voit jamais. */
  const niveauDe = code => { const n = (consignes[code] || {}).niveau; return D.NIVEAUX[n] ? n : 'standard'; };
  const lettreNiveau = n => ({ standard: 'S', adapte: 'A', essentiel: 'E' })[n] || 'S';
  // Réponse à lire et valider par le professeur (réponse rédigée, tableau à remplir)
  const aLire = (a, rep) => !!rep && D.aValider(D.resoudre(a, rep.n));
  function boutonsValidation(code, a) {
    return el('span', { classe: 'actions' }, [
      el('button', { type: 'button', classe: 'petit vert', title: 'Valider', onclick: () => valider(code, a.id, 'ok') }, ['✔ Valider']),
      el('button', { type: 'button', classe: 'petit orange', title: 'À compléter', onclick: () => valider(code, a.id, 'refaire') }, ['↺ À compléter'])]);
  }
  // Ce que le professeur attend (pour lire vite les réponses écrites)
  function attenduDe(a) {
    if (a.attendu) return a.attendu;
    if (a.type === 'tableau') return (a.lignes || []).map(l => l.map(c => typeof c === 'string' ? c : c.attendu || (c.options ? c.options[c.bonne] : '')).join(' · ')).join(' / ');
    return '';
  }
  function listeCodes() {
    const set = new Set(seance.ouverteATous ? Object.keys(seance.ajouts || {}) : (seance.codesAutorises || []));
    Object.keys(eleves).forEach(c => set.add(c));
    return Array.from(set).sort((a, b) => (typeAjout(a) ? 1 : 0) - (typeAjout(b) ? 1 : 0) || a.localeCompare(b));
  }
  const typeAjout = code => (seance.ajouts || {})[code] || null; // 'eleve' (autre classe) | 'invite'
  const voirNoms = () => $('voir-noms').checked;
  const nomDe = code => (voirNoms() && noms[code]) || '';
  function bloque(e) {
    if (!connecte(e) || e.main || e.fini) return false;
    const a = seance.activites[etapeDe(e) || 0];
    if (!a || a.type === 'etape') return false;
    const st = statutPour(e, a);
    if (st && (st.statut === 'juste' || st.statut === 'a_valider' || st.statut === 'fait')) return false;
    return Date.now() - Math.max(e.actuelleLe || 0, e.derniereAction || 0) > Number($('seuil').value) * 1000;
  }
  function enDifficulte(e, a) {
    const st = statutPour(e, a);
    return !!(st && (st.statut === 'faux' || st.statut === 'partiel') && ((e.tentatives || {})[a.id] || 0) >= 2);
  }
  function identite(code, e) {
    const bloc = el('div', { classe: 'identite' }, [
      el('span', { classe: 'avatar', 'aria-hidden': 'true', texte: (e && e.avatar) || (typeAjout(code) === 'invite' ? '🎟' : '·') }),
      el('div', {}, [
        el('div', { classe: 'pseudo', texte: (e && e.pseudo) || 'en attente' }),
        el('div', { classe: 'qui' }, [el('b', { texte: code }), nomDe(code) ? ' · ' + nomDe(code) : '', typeAjout(code) === 'invite' ? el('span', { classe: 'etiq inv', texte: 'invité' }) : typeAjout(code) === 'eleve' ? el('span', { classe: 'etiq aut', texte: 'autre classe' }) : null])
      ])
    ]);
    return bloc;
  }

  /* ================= Dessin ================= */
  function dessiner() {
    if (!seance) return;
    if (!seance.ouverte) { document.body.innerHTML = '<main class="page"><div class="carte"><h1>Séance terminée</h1><p>Les élèves voient l’écran de fin. <a href="prof.html">Lancer une autre séance</a></p></div></main>'; return; }
    const a = act(), n = seance.activites.length;
    $('titre-seance').textContent = seance.titre + ' — ' + seance.classe;
    const min = Math.floor((Date.now() - seance.creeLe) / 60000);
    $('chrono').textContent = '⏱ ' + (min >= 60 ? Math.floor(min / 60) + ' h ' + String(min % 60).padStart(2, '0') : min + ' min');
    $('etape-actuelle').textContent = 'Étape ' + (etape() + 1) + ' / ' + n + ' — ' + (a.titre || D.types[a.type].nom);
    $('c-prec').disabled = etape() === 0;
    $('c-suiv').disabled = etape() >= n - 1;
    $('c-fige').classList.toggle('on', !!seance.fige);
    $('c-fige').textContent = seance.fige ? '▶ J’ai fini de parler' : '📢 Je vous parle';
    $('c-mode').classList.toggle('on', seance.mode !== 'pilote');
    $('c-mode').textContent = seance.mode === 'pilote' ? '🚶 Rythme libre' : '🎯 Revenir au mode piloté';
    $('c-arret').classList.toggle('on', seance.arret != null);
    $('c-arret').textContent = seance.arret != null ? '🛑 Arrêt à l’étape ' + (seance.arret + 1) + ' (retirer)' : '🛑 Point d’arrêt ici';
    $('c-arret').disabled = seance.mode === 'pilote';
    $('c-projeter').classList.toggle('on', seance.projeter === a.id);
    const corr = !!(seance.corrections || {})[a.id];
    $('c-corr').classList.toggle('on', corr);
    $('c-corr').textContent = corr ? '✏️ Cacher la correction' : '✏️ Montrer la correction';
    $('c-surv').classList.toggle('on', !!seance.surveillance);
    $('c-surv').textContent = seance.surveillance ? '🛡 Surveillance : oui' : '🛡 Surveillance : non';
    majChronoProf();
    $('code-seance').textContent = seance.codeSeance;
    $('adresse-eleve').textContent = 'Les élèves vont sur mapse.fr/direct, tapent leur code, puis ce code.';
    const codes = listeCodes();
    dessinerFrise(codes);
    dessinerIndicateurs(codes, a);
    const zv = $('zone-vue'); zv.innerHTML = '';
    ['mosaique', 'suivi', 'question', 'fil', 'historique', 'competences'].forEach(v => $('v-' + v).classList.toggle('on', vue === v));
    if (vue === 'mosaique') dessinerMosaique(zv, codes);
    else if (vue === 'suivi') dessinerSuivi(zv, codes);
    else if (vue === 'question') dessinerQuestion(zv, a, codes);
    else if (vue === 'historique') dessinerHistorique(zv, codes);
    else if (vue === 'competences') dessinerCompetences(zv, codes);
    else dessinerFil(zv);
    dessinerPanneau(codes);
  }

  // Frise : chaque activité, avec la part de la classe qui l'a faite et réussie ; un clic y emmène toute la classe
  function dessinerFrise(codes) {
    const f = $('frise'); f.innerHTML = '';
    const presents = codes.filter(c => eleves[c]);
    seance.activites.forEach((a, k) => {
      let rep = 0, ok = 0;
      presents.forEach(c => { const st = statutPour(eleves[c], a); if (st) { rep++; if (st.statut === 'juste' || st.statut === 'fait') ok++; } });
      const tot = presents.length || 1;
      f.appendChild(el('button', { type: 'button', classe: 'frise-etape' + (k === etape() ? ' courante' : '') + (seance.arret === k ? ' arret' : ''), title: (a.titre || '') + ' — ' + rep + ' réponse(s), ' + ok + ' réussite(s)', onclick: () => maj({ etape: k, projeter: null }) }, [
        el('span', { classe: 'frise-num', texte: String(k + 1) }),
        el('span', { classe: 'frise-titre', texte: (a.titre || D.types[a.type].nom) }),
        el('span', { classe: 'frise-barre' }, [el('i', { classe: 'r', style: 'width:' + Math.round(100 * rep / tot) + '%' }), el('i', { classe: 'o', style: 'width:' + Math.round(100 * ok / tot) + '%' })])
      ]));
    });
  }

  function dessinerIndicateurs(codes, a) {
    const presents = codes.filter(c => connecte(eleves[c]));
    const ont = presents.filter(c => eleves[c].reponses && eleves[c].reponses[a.id]);
    const justes = ont.filter(c => { const st = statutPour(eleves[c], a); return st && (st.statut === 'juste' || st.statut === 'fait'); });
    const mains = presents.filter(c => eleves[c].main), bloques = presents.filter(c => bloque(eleves[c])), finis = presents.filter(c => eleves[c].fini);
    const z = $('indicateurs'); z.innerHTML = '';
    const anneau = (val, tot, txt, couleur) => {
      const p = tot ? val / tot : 0, R = 22, C = 2 * Math.PI * R;
      const svg = '<svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true"><circle cx="28" cy="28" r="' + R + '" fill="none" stroke="#e5e9f0" stroke-width="7"/><circle cx="28" cy="28" r="' + R + '" fill="none" stroke="' + couleur + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (C * p).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 28 28)"/></svg>';
      const b = el('div', { classe: 'indic anneau' }); b.innerHTML = svg;
      b.appendChild(el('div', {}, [el('b', { texte: val + ' / ' + tot }), el('span', { texte: txt })]));
      return b;
    };
    z.appendChild(anneau(presents.length, codes.length, 'connectés', '#0f766e'));
    z.appendChild(anneau(ont.length, presents.length, 'ont répondu', '#2563eb'));
    if (a.type !== 'etape' && a.type !== 'sondage') z.appendChild(anneau(justes.length, ont.length, 'réussissent', '#16a34a'));
    [['✋', mains.length, 'mains levées', 'rouge'], ['⏳', bloques.length, 'bloqués', 'orange'], ['✅', finis.length, 'ont fini', 'vert']].forEach(([i, v, t, c]) =>
      z.appendChild(el('div', { classe: 'indic chiffre ' + (v ? c : '') }, [el('span', { classe: 'i', texte: i }), el('b', { texte: String(v) }), el('span', { texte: t })])));
  }

  function dessinerMosaique(zone, codes) {
    const grille = el('div', { classe: 'mosaique' });
    codes.forEach(code => {
      const e = eleves[code], present = connecte(e), k = etapeDe(e);
      const aE = k != null ? seance.activites[k] : null;
      const st = aE ? statutPour(e, aE) : null;
      let classe = 'tuile';
      if (!present) classe += ' absent'; else if (st) classe += ' ' + st.statut;
      if (e && e.dehors && present) classe += ' dehors';
      if (choisi === code) classe += ' choisie';
      const am = consignes[code] || {};
      let etat = !e ? 'pas encore venu' : !present ? 'déconnecté' : !st ? (aE && aE.type === 'etape' ? 'lit' : 'pas encore répondu') : LIBELLES[st.statut] || st.statut;
      if (st && st.total > 1) etat += ' (' + st.bonnes + '/' + st.total + ')';
      grille.appendChild(el('button', { type: 'button', classe, onclick: () => { choisi = choisi === code ? null : code; dessiner(); } }, [
        el('div', { classe: 'badges' }, [
          e && e.dehors && present ? el('span', { classe: 'badge dehors', texte: '🚪', title: 'sorti de l’écran' }) : null,
          e && (e.sorties || []).length ? el('span', { classe: 'badge sorties', texte: '🚪' + e.sorties.length, title: e.sorties.length + ' sortie(s) de l’écran' }) : null,
          e && e.main && present ? el('span', { classe: 'badge main', texte: '✋' }) : null,
          present && bloque(e) ? el('span', { classe: 'badge bloque', texte: '⏳' }) : null,
          e && e.fini && present ? el('span', { classe: 'badge fini', texte: '✔' }) : null,
          el('span', { classe: 'badge ' + (present ? 'connecte' : 'deconnecte'), title: present ? 'connecté' : 'pas connecté' })
        ]),
        identite(code, e),
        el('div', { classe: 'ligne', texte: k != null ? 'Étape ' + (k + 1) + (k !== etape() && seance.mode === 'pilote' && !am.libere ? ' (en retard)' : '') : '' }),
        aE && present ? el('div', { classe: 'ligne ou', texte: (aE.titre || '') + ' · depuis ' + depuis(e.actuelleLe) }) : null,
        e && e.dehors && present ? el('div', { classe: 'ligne alerte', texte: '🚪 Sorti de l’écran depuis ' + depuis(e.dehorsLe) }) : null,
        el('div', { classe: 'etat', texte: etat }),
        el('div', { classe: 'ligne', texte: [D.NIVEAUX[niveauDe(code)], am.libere ? '🚶 libre' : '', am.grand ? '🔠' : '', am.audio ? '🔊' : ''].filter(Boolean).join(' · ') })
      ]));
    });
    zone.appendChild(grille);
  }

  // Suivi : élèves × activités, d'un seul coup d'œil
  function dessinerSuivi(zone, codes) {
    const t = el('table', { classe: 'suivi' });
    const tete = el('tr', {}, [el('th', { texte: 'Élève' })]);
    seance.activites.forEach((a, k) => {
      let rep = 0, ok = 0;
      codes.forEach(c => { const st = statutPour(eleves[c], a); if (st) { rep++; if (st.statut === 'juste' || st.statut === 'fait') ok++; } });
      tete.appendChild(el('th', { classe: k === etape() ? 'courante' : '', title: a.titre || '' }, [el('div', { texte: String(k + 1) }), el('small', { texte: rep ? Math.round(100 * ok / rep) + ' %' : '—' })]));
    });
    tete.appendChild(el('th', { texte: 'Score' }));
    t.appendChild(el('thead', {}, [tete]));
    const corps = el('tbody');
    codes.forEach(code => {
      const e = eleves[code];
      let points = 0, sur = 0;
      const ligne = el('tr', { classe: (choisi === code ? 'choisie' : '') + (connecte(e) ? '' : ' absent'), onclick: () => { choisi = code; dessiner(); } }, [el('td', {}, [identite(code, e)])]);
      seance.activites.forEach((a, k) => {
        const st = statutPour(e, a);
        if (a.type !== 'etape' && a.type !== 'sondage') { sur++; if (st && st.statut === 'juste') points++; else if (st && st.statut === 'partiel') points += 0.5; }
        const essais = ((e && e.tentatives) || {})[a.id] || 0;
        ligne.appendChild(el('td', { classe: 'case ' + (st ? st.statut : 'vide') + (k === etape() ? ' courante' : '') + (e && e.actuelle === k && connecte(e) ? ' ici' : ''),
          title: st ? (LIBELLES[st.statut] || st.statut) + (essais > 1 ? ' · ' + essais + ' essais' : '') : 'pas de réponse' }, [st ? ICONES[st.statut] || '·' : '']));
      });
      ligne.appendChild(el('td', { classe: 'score', texte: sur ? (Math.round(points * 10) / 10) + ' / ' + sur : '—' }));
      corps.appendChild(ligne);
    });
    t.appendChild(corps);
    zone.appendChild(el('div', { classe: 'suivi-cadre' }, [t]));
    zone.appendChild(el('p', { classe: 'aide-clavier', texte: 'Le contour bleu montre où est chaque élève. Le pourcentage sous chaque numéro = part des réponses justes. Clique sur une ligne pour ouvrir l’élève, sur un numéro de la frise pour y emmener la classe.' }));
  }

  function dessinerQuestion(zone, a, codes) {
    zone.appendChild(el('h3', { texte: (a.titre || '') + (a.question ? ' — ' + D.plat(a.question) : '') }));
    const reps = codes.map(c => ({ code: c, e: eleves[c] })).filter(x => x.e && x.e.reponses && x.e.reponses[a.id]);
    zone.appendChild(el('p', { classe: 'aide-clavier', texte: reps.length + ' réponse(s)' }));
    // Les barres comptent seulement les réponses du niveau Standard quand la question change de forme selon le niveau
    zone.appendChild(resultatsAnonymes(a, reps.map(x => x.e.reponses[a.id]).filter(r => !a.variantes || (r.n || 'standard') === 'standard')));
    // Réponses écrites (à lire et valider) ; les autres niveaux sont montrés à part, sous leur forme.
    const ecrits = reps.filter(x => aLire(a, x.e.reponses[a.id]));
    if (ecrits.length) {
      const liste = el('div', { classe: 'reponses-courtes' });
      const att = attenduDe(D.resoudre(a, 'standard'));
      if (att) liste.appendChild(el('p', { classe: 'attendu-prof', texte: 'Réponse attendue : ' + att }));
      ecrits.forEach(x => {
        const r = x.e.reponses[a.id];
        const v = D.validationPour((consignes[x.code] || {}).validations, a.id, x.reponses && x.reponses[a.id]);
        liste.appendChild(el('div', { classe: 'rep-courte' }, [
          identite(x.code, x.e), el('span', { classe: 'aide-clavier', texte: lettreNiveau(r.n) + ' · ' + (v === 'ok' ? '✔ validée' : v === 'refaire' ? '↺ à compléter' : 'à lire') }),
          el('div', { classe: 'rep-texte', texte: D.resumer(a, r) }),
          boutonsValidation(x.code, a)
        ]));
      });
      zone.appendChild(liste);
    }
    const autres = reps.filter(x => !aLire(a, x.e.reponses[a.id]) && a.variantes);
    if (autres.length) {
      const l2 = el('div', { classe: 'reponses-courtes' });
      autres.forEach(x => { const r = x.e.reponses[a.id], st = statutPour(x.e, a);
        l2.appendChild(el('div', { classe: 'rep-courte' }, [identite(x.code, x.e), el('span', { classe: 'aide-clavier', texte: lettreNiveau(r.n) + ' · ' + (st ? LIBELLES[st.statut] || st.statut : '') }), el('div', { classe: 'rep-texte', texte: D.resumer(a, r) })])); });
      zone.appendChild(l2);
    }
  }

  function resultatsAnonymes(a, reps) {
    const bloc = el('div', { classe: 'barres' });
    const ligne = (texte, nb, total, bonne) => el('div', { classe: 'barre-ligne' }, [
      el('div', { classe: 'barre-fond' }, [el('div', { classe: 'barre-plein' + (bonne ? ' bonne' : ''), style: 'width:' + (total ? Math.round(100 * nb / total) : 0) + '%' }), el('span', { classe: 'barre-texte', texte: texte })]),
      el('b', { texte: String(nb) })]);
    if (a.type === 'qcm' || a.type === 'sondage') a.choix.forEach((c, i) => bloc.appendChild(ligne((a.type === 'qcm' ? String.fromCharCode(65 + i) + '. ' : '') + c, reps.filter(r => r.choix === i).length, reps.length, a.type === 'qcm' && i === a.bonne)));
    else if (a.type === 'classer' || a.type === 'processus') {
      a.items.forEach(it => bloc.appendChild(ligne(it.texte + ' → ' + (a.cases.find(c => c.id === it.case) || {}).nom, reps.filter(r => r.placements && r.placements[it.id] === it.case).length, reps.length, true)));
      bloc.appendChild(el('p', { classe: 'aide-clavier', texte: 'Barre = nombre d’élèves qui ont bien placé l’étiquette.' }));
    } else if (a.type === 'etape') bloc.appendChild(el('p', { texte: reps.length + ' élève(s) ont ouvert cette étape.' }));
    else if (a.type === 'cocher') a.items.forEach(it => bloc.appendChild(ligne(D.plat(it.texte), reps.filter(r => r.coches && r.coches.indexOf(a.items.indexOf(it)) >= 0).length, reps.length, !!it.juste)));
    else if (a.type === 'courte' || a.type === 'tableau' || a.type === 'trous') bloc.appendChild(el('p', { classe: 'aide-clavier', texte: 'Les réponses sont ci-dessous.' }));
    return bloc;
  }

  function dessinerFil(zone) {
    const items = [];
    Object.values(eleves).forEach(e => Object.keys(e.reponses || {}).forEach(id => {
      const a = seance.activites.find(x => x.id === id); if (!a) return;
      items.push({ le: e.reponses[id].le || 0, e, a, r: e.reponses[id], st: statutPour(e, a) });
    }));
    items.sort((x, y) => y.le - x.le);
    const fil = el('div', { classe: 'fil' });
    items.slice(0, 80).forEach(x => fil.appendChild(el('div', { classe: 'entree-fil' }, [
      el('span', { classe: 'aide-clavier', texte: new Date(x.le).toLocaleTimeString('fr-FR') + ' ' }),
      el('span', { texte: (x.e.avatar || '') + ' ' }), el('b', { texte: x.e.code }), nomDe(x.e.code) ? ' (' + nomDe(x.e.code) + ')' : '',
      ' · ' + (x.a.titre || '') + ' : ' + String(D.resumer(x.a, x.r)).slice(0, 90) + (x.st && x.st.statut !== 'fait' ? '  [' + x.st.statut.replace('_', ' ') + ']' : '')
    ])));
    if (!items.length) fil.appendChild(el('p', { classe: 'aide-clavier', texte: 'Les réponses apparaîtront ici, une par une, dès qu’elles arrivent.' }));
    zone.appendChild(fil);
  }

  /* ================= Aides de temps ================= */
  function depuis(t) { if (!t) return '—'; const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? 'moins d’1 min' : m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); }
  const heure = t => new Date(t).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const dureeTxt = s => s == null ? '' : s < 60 ? s + ' s' : Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0') + ' s';
  const jourDe = t => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const jourCourt = j => { const p = j.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }); };

  /* ================= Chronomètre ================= */
  let chronoDebut = {};
  function majChronoProf() {
    const ch = seance && seance.chrono, z = $('chrono-prof');
    if (!ch || !ch.duree) { z.textContent = ''; $('c-chrono').textContent = '⏱ Lancer le chronomètre'; $('c-chrono').classList.remove('on'); return; }
    if (!chronoDebut[ch.id]) chronoDebut[ch.id] = ch.debut || Date.now();
    const reste = Math.max(0, ch.duree - (Date.now() - chronoDebut[ch.id])), s = Math.ceil(reste / 1000);
    z.textContent = reste > 0 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : 'Temps écoulé';
    $('c-chrono').textContent = '⏹ Arrêter le chronomètre'; $('c-chrono').classList.add('on');
  }
  setInterval(() => { if (seance) majChronoProf(); }, 1000);

  /* ================= Historique : la séance, jour après jour ================= */
  function dessinerHistorique(zone, codes) {
    const jours = new Set();
    const parEleve = {};
    codes.forEach(c => {
      const e = eleves[c] || {}, r = { present: new Set(Object.keys(e.jours || {})), reponses: {} };
      const travail = e.travail && typeof e.travail === 'object' ? e.travail : {};
      const question = id => { const a = seance.activites.find(x => x.id === id); return a && a.type !== 'etape'; };
      Object.keys(travail).forEach(j => { const n = (Array.isArray(travail[j]) ? travail[j] : []).filter(question).length; if (n) { r.reponses[j] = n; r.present.add(j); } });
      // réponses plus anciennes que le champ « travail » : comptées au jour de leur dernier envoi
      const dejaComptees = new Set([].concat(...Object.values(travail).filter(Array.isArray)));
      Object.keys(e.reponses || {}).forEach(id => { if (dejaComptees.has(id) || !question(id)) return; const j = jourDe(e.reponses[id].le || 0); r.reponses[j] = (r.reponses[j] || 0) + 1; r.present.add(j); });
      r.present.forEach(j => jours.add(j));
      parEleve[c] = r;
    });
    const liste = Array.from(jours).filter(j => j > '2000').sort();
    const questions = seance.activites.filter(a => a.type !== 'etape').length;
    const t = el('table', { classe: 'suivi historique' });
    t.appendChild(el('thead', {}, [el('tr', {}, [el('th', { texte: 'Élève' })].concat(liste.map(j => el('th', { texte: jourCourt(j) })), [el('th', { texte: 'Fait' }), el('th', { texte: 'Sorties' })]))]));
    const corps = el('tbody');
    codes.forEach(c => {
      const e = eleves[c] || {}, r = parEleve[c];
      const faites = seance.activites.filter(a => a.type !== 'etape' && e.reponses && e.reponses[a.id]).length;
      corps.appendChild(el('tr', { onclick: () => { choisi = c; dessiner(); } }, [el('td', {}, [identite(c, e)])].concat(liste.map(j => {
        const n = r.reponses[j] || 0, la = r.present.has(j);
        return el('td', { classe: 'case ' + (!la ? 'vide' : n ? 'juste' : 'partiel'), title: !la ? 'absent' : n + ' réponse(s)' }, [!la ? '—' : n ? '✍️ ' + n : 'là, 0']);
      }), [el('td', { classe: 'score', texte: faites + ' / ' + questions }), el('td', { classe: 'score', texte: String((e.sorties || []).length) })])));
    });
    t.appendChild(corps);
    zone.appendChild(el('div', { classe: 'suivi-cadre' }, [t]));
    zone.appendChild(el('p', { classe: 'aide-clavier', texte: 'Chaque colonne = un jour de cours. « ✍️ 5 » : présent, 5 réponses ce jour-là. « là, 0 » : présent sans avoir répondu. « — » : pas venu. « Fait » : questions répondues sur toute la séance. Clique sur un élève pour ouvrir son détail.' }));
  }

  /* [04/12/2026] Rapport de compréhension : compétences, temps, écrits */
  const rapportDe = code => D.rapport.rapport(seance, eleves[code] || {}, statutPour);
  function caseCompetence(c) {
    if (!c) return el('td', { classe: 'case vide', texte: '' });
    return el('td', { classe: 'case ' + D.rapport.classeTaux(c), title: c.code + ' — ' + c.nom + ' : ' + c.avis + ' (' + c.reussies + ' réussie(s), ' + c.partielles + ' en partie, ' + c.ratees + ' ratée(s), ' + c.aLire + ' à lire, sur ' + c.faites + ' faite(s) / ' + c.total + ')' },
      [c.taux == null ? '—' : c.aLire === c.faites ? '✎ à lire' : c.taux + ' %', el('div', { classe: 'mini', texte: c.faites + '/' + c.total })]);
  }
  function dessinerCompetences(zone, codes) {
    const noms = Object.assign({}, D.rapport.PAR_DEFAUT, seance.competences || {});
    const presentes = Array.from(new Set(seance.activites.map(a => a.competence).filter(Boolean))).sort();
    if (!presentes.length) { zone.appendChild(el('p', { classe: 'aide-clavier', texte: 'Les questions de cette séance ne sont pas reliées à des compétences : seul le temps et les écrits sont suivis.' })); }
    const t = el('table', { classe: 'suivi historique competences' });
    t.appendChild(el('thead', {}, [el('tr', {}, [el('th', { texte: 'Élève' })].concat(presentes.map(k => el('th', { title: noms[k] || '' }, [k, el('div', { classe: 'mini', texte: noms[k] || '' })])),
      [el('th', { texte: 'Fait' }), el('th', { texte: 'Temps' }), el('th', { texte: 'Essais moyens' }), el('th', { title: 'Mots absents du cours, dans ses réponses écrites : fautes possibles, à relire', texte: 'Mots à vérifier' })]))]));
    const corps = el('tbody');
    codes.forEach(c => {
      const e = eleves[c] || {}, r = rapportDe(c);
      const parCode = {}; r.competences.forEach(x => { parCode[x.code] = x; });
      corps.appendChild(el('tr', { onclick: () => { choisi = c; dessiner(); } }, [el('td', {}, [identite(c, e)])].concat(presentes.map(k => caseCompetence(parCode[k])),
        [el('td', { classe: 'score', texte: r.faites + ' / ' + r.questions }), el('td', { classe: 'score', texte: D.rapport.duree(r.tempsTotal) }), el('td', { classe: 'score', texte: r.faites ? String(r.essaisMoyens).replace('.', ',') : '—' }), el('td', { classe: 'score', texte: String(r.motsAVerifier) })])));
    });
    t.appendChild(corps);
    zone.appendChild(el('div', { classe: 'suivi-cadre' }, [t]));
    zone.appendChild(el('div', { classe: 'commandes', style: 'margin-top:8px' }, [el('button', { type: 'button', onclick: () => imprimerRapports(codes) }, ['🖨 Imprimer les rapports (un par élève)'])]));
    zone.appendChild(el('p', { classe: 'aide-clavier', texte: 'Chaque case = la part réussie des questions faites dans cette compétence (une réponse en partie compte pour moitié). Vert : acquise (75 % et plus) · orange : en cours · rouge : pas encore · « ✎ à lire » : réponses écrites que tu dois encore valider. « Temps » : temps passé le cours à l’écran. « Mots à vérifier » : mots absents du cours dans ses écrits (une faute possible : à relire, ce n’est pas un correcteur). Clique sur un élève pour son rapport.' }));
  }
  function rapportHtml(code) {
    // [04/12/2026, relecture Codex] TOUT ce qui est inséré est échappé : les données viennent des appareils des élèves.
    const e = eleves[code] || {}, r = rapportDe(code);
    const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x]);
    const dur = t => esc(D.rapport.duree(t));
    let h = '<section class="r"><h2>' + esc((typeof e.avatar === 'string' ? e.avatar : '') + ' ' + (typeof e.pseudo === 'string' ? e.pseudo : '') + ' · ' + code) + '</h2>';
    h += '<p>' + esc(seance.titre || '') + (seance.classe ? ' · ' + esc(seance.classe) : '') + ' · niveau ' + esc(D.NIVEAUX[niveauDe(code)]) + '</p>';
    h += '<p>Présent les : ' + esc(r.jours.map(jourCourt).join(', ') || '—') + ' · Questions faites : ' + esc(r.faites) + ' / ' + esc(r.questions) + ' · Temps de travail : ' + dur(r.tempsTotal) + ' · Essais moyens : ' + esc(String(r.essaisMoyens).replace('.', ',')) + ' · Sorties de l’écran : ' + esc(r.sorties) + '</p>';
    if (r.competences.length) {
      h += '<table><tr><th>Compétence</th><th>Faites</th><th>Réussies</th><th>En partie</th><th>Ratées</th><th>À lire</th><th>Temps</th><th>Bilan</th></tr>';
      r.competences.forEach(c => { h += '<tr><td><b>' + esc(c.code) + '</b> ' + esc(c.nom) + '</td><td>' + esc(c.faites) + ' / ' + esc(c.total) + '</td><td>' + esc(c.reussies) + (c.premierCoup ? ' (' + esc(c.premierCoup) + ' du 1er coup)' : '') + '</td><td>' + esc(c.partielles) + '</td><td>' + esc(c.ratees) + '</td><td>' + esc(c.aLire) + '</td><td>' + dur(c.temps) + '</td><td>' + esc(c.avis) + (c.taux != null ? ' — ' + esc(c.taux) + ' %' : '') + '</td></tr>'; });
      h += '</table>';
    }
    if (r.ecrits.length) {
      h += '<h3>Ses réponses écrites</h3>';
      r.ecrits.forEach(x => { h += '<div class="ecrit"><b>' + esc(x.titre) + '</b><br>' + esc(x.texte) + (x.mots.length ? '<br><span class="mots">Mots à vérifier : ' + esc(x.mots.join(', ')) + '</span>' : '') + '</div>'; });
    }
    const lents = r.parAct.filter(x => x.t >= 60 && x.a.type !== 'etape').sort((a, b) => b.t - a.t).slice(0, 5);
    if (lents.length) h += '<h3>Là où il a passé le plus de temps</h3><ul>' + lents.map(x => '<li>' + esc(x.a.titre) + ' : ' + dur(x.t) + (x.essais > 1 ? ' · ' + esc(x.essais) + ' essais' : '') + '</li>').join('') + '</ul>';
    return h + '</section>';
  }
  function imprimerRapports(codes) {
    const w = window.open('', '_blank'); if (!w) { alert('Autorise les fenêtres pour imprimer les rapports.'); return; }
    try { w.opener = null; } catch (e) {}
    w.document.write('<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><title>Rapports</title><style>body{font:14px system-ui,sans-serif;color:#222;margin:20px}section.r{page-break-after:always;margin-bottom:30px}h2{margin:0 0 4px}table{border-collapse:collapse;width:100%;margin:8px 0}td,th{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}.ecrit{border-left:3px solid #2b6cb0;padding:4px 8px;margin:6px 0}.mots{color:#b45309}</style></head><body>' + codes.map(rapportHtml).join('') + '</body></html>');
    w.document.close(); setTimeout(() => w.print(), 300);
  }

  /* ================= Panneau de droite ================= */
  const BANQUE = 'mapse-direct-banque-commentaires';
  const DEFAUT_COMMENTAIRES = ['Bon travail 👍', 'Bravo !', 'Continue comme ça', 'Relis la consigne', 'Relis le document', 'Développe ta réponse', 'Il manque un mot', "Vérifie l'orthographe", 'Fais une phrase complète', 'Lève la main si tu bloques'];
  let banque = DEFAUT_COMMENTAIRES.slice();
  try {
    const b = JSON.parse(localStorage.getItem(BANQUE));
    if (Array.isArray(b)) banque = Array.from(new Set(b.filter(t => typeof t === 'string').map(t => t.trim().slice(0, 80)).filter(Boolean)));
  } catch (e) {}
  const etatsReponses = {}, menusCommentaires = {};
  function sauverBanque() {
    try { localStorage.setItem(BANQUE, JSON.stringify(banque)); }
    catch (e) { alert('La banque reste disponible ici, mais cet appareil ne peut pas la garder après rechargement.'); }
  }
  function boutonsCommentaires(code, activiteId, gerer) {
    const zone = el('div', { classe: 'banque-commentaires' });
    banque.forEach(texte => {
      const envoyer = el('button', { type: 'button', classe: 'petit', texte,
        onclick: () => envoyerCommentaire(code, texte, activiteId, envoyer) });
      zone.appendChild(el('span', { classe: 'commentaire-choix' }, [envoyer, gerer ? el('button', {
        type: 'button', classe: 'petit retirer-commentaire', texte: '×', 'aria-label': 'Retirer « ' + texte + ' » de la banque',
        onclick: () => {
          if (!confirm('Retirer « ' + texte + ' » de la banque ?')) return;
          banque = banque.filter(t => t !== texte); sauverBanque(); dessiner();
        }
      }) : null]));
    });
    return zone;
  }
  async function envoyerCommentaire(code, texte, activiteId, bouton) {
    if (bouton.disabled || !texte.trim()) return;
    bouton.disabled = true;
    try {
      const resultat = await store.ajouterMessage(seance.id, code, texte.trim().slice(0, 80), 'aide', activiteId);
      if (!resultat) throw new Error('Envoi impossible');
      if (activiteId && choisi === code) {
        menusCommentaires[code] = null;
        $('panneau').querySelectorAll('.menu-commentaire[open]').forEach(x => { x.open = false; });
      }
      // Fermer le menu et actualiser la bulle, y compris si le champ libre avait le focus.
      if (activiteId && choisi === code && $('panneau').contains(document.activeElement)) document.activeElement.blur();
      dessiner();
    } catch (e) { alert('Le commentaire n’a pas pu être envoyé. Réessaie.'); }
    finally { bouton.disabled = false; }
  }
  const choixActivite = {}; // activité choisie dans « Agir pour lui seul », gardée quand le panneau se redessine
  function dessinerPanneau(codes) {
    const p = $('panneau');
    // ne pas reconstruire le panneau pendant qu'on y écrit un message ou qu'on choisit une activité
    if (p.contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    // Lire l'état du DOM avant de le remplacer (les événements toggle sont différés).
    const ancienCode = p.dataset.code, ancienneListe = p.querySelector('.detail-eleve');
    if (ancienCode && ancienneListe) {
      const ouvert = p.querySelector('.reponses-eleve').open;
      etatsReponses[ancienCode] = { ouvert, scroll: ouvert ? ancienneListe.scrollTop : (etatsReponses[ancienCode] || {}).scroll || 0 };
      const menu = p.querySelector('.menu-commentaire[open]');
      menusCommentaires[ancienCode] = menu ? menu.dataset.activite : null;
    }
    const focusCle = p.contains(document.activeElement) ? document.activeElement.dataset.focus : null;
    const scrollPanneau = p.scrollTop, scrollPage = window.scrollY;
    p.innerHTML = '';
    p.dataset.code = choisi || '';
    if (!choisi) return dessinerAider(p, codes);
    const code = choisi, e = eleves[code] || {}, c = consignes[code] || {};
    p.appendChild(el('div', { classe: 'tete-eleve' }, [identite(code, e), el('button', { type: 'button', classe: 'petit', onclick: () => { choisi = null; dessiner(); } }, ['✕'])]));
    p.appendChild(el('p', { classe: 'aide-clavier', texte: (connecte(e) ? '🟢 connecté' : '⚪ pas connecté') + (e.arriveLe ? ' · arrivé à ' + new Date(e.arriveLe).toLocaleTimeString('fr-FR') : '') }));
    const etat = etatsReponses[code] || { ouvert: false, scroll: 0 };
    const blocReponses = el('details', { classe: 'reponses-eleve' });
    blocReponses.open = etat.ouvert;
    blocReponses.appendChild(el('summary', { 'data-focus': 'reponses', texte: 'Ses réponses (' + seance.activites.filter(a => e.reponses && e.reponses[a.id]).length + ' / ' + seance.activites.length + ')' }));
    const det = el('div', { classe: 'detail-eleve' });
    seance.activites.forEach((a, k) => {
      const rep = e.reponses && e.reponses[a.id], st = statutPour(e, a);
      const commentaires = D.commentairesPour(c, a.id);
      const menu = el('details', { classe: 'menu-commentaire', 'data-activite': a.id });
      menu.open = menusCommentaires[code] === a.id;
      menu.appendChild(el('summary', { classe: 'bulle-commentaire' + (commentaires.length ? ' envoyee' : ''),
        'data-focus': 'bulle-' + k, 'aria-label': 'Commenter la question ' + (k + 1) + ' (' + commentaires.length + ' commentaire(s))', texte: '💬' + (commentaires.length ? ' ' + commentaires.length : '') }));
      const libre = el('input', { type: 'text', maxlength: '80', classe: 'act-texte', 'aria-label': 'Commentaire libre pour la question ' + (k + 1), placeholder: 'Un commentaire (80 caractères)' });
      const envoyer = el('button', { type: 'submit', classe: 'petit', texte: 'Envoyer' });
      menu.appendChild(el('div', { classe: 'choix-commentaire' }, [boutonsCommentaires(code, a.id, false),
        el('form', { classe: 'ligne-ajout', onsubmit: ev => { ev.preventDefault(); envoyerCommentaire(code, libre.value, a.id, envoyer); } }, [libre, envoyer])]));
      const contenu = el('div', { classe: 'contenu-reponse' }, [
        el('strong', { classe: 'titre-reponse', texte: (k + 1) + '. ' + (a.titre || (D.types[a.type] || {}).nom || a.type) }),
        el('div', { classe: 'texte-reponse', texte: rep ? D.resumer(a, rep) : 'Pas encore de réponse' }),
        el('div', { classe: 'aide-clavier', texte: ((e.tentatives || {})[a.id] > 1 ? e.tentatives[a.id] + ' essais' : '') + ((e.temps || {})[a.id] >= 30 ? ' · ⏱ ' + D.rapport.duree(e.temps[a.id]) : '') }),
        ...commentaires.map(m => el('div', { classe: 'note-prof', texte: '💬 ' + m.texte }))
      ]);
      det.appendChild(el('div', { classe: 'ligne-act' }, [el('span', { texte: rep ? ICONES[st.statut] || '·' : '·' }), contenu,
        el('div', { classe: 'actions-reponse' }, [menu,
          aLire(a, rep) ? el('span', {}, [el('button', { type: 'button', classe: 'petit vert', 'data-focus': 'valider-' + k, title: 'Valider', onclick: () => valider(code, a.id, 'ok') }, ['✔']), el('button', { type: 'button', classe: 'petit orange', 'data-focus': 'refaire-' + k, title: 'À compléter', onclick: () => valider(code, a.id, 'refaire') }, ['↺'])]) : null])]));
    });
    blocReponses.appendChild(det);
    p.appendChild(blocReponses);
    det.scrollTop = etat.scroll;
    // [04/12/2026] Son rapport de compréhension
    const rr = rapportDe(code);
    p.appendChild(el('h3', { texte: '📋 Son rapport', style: 'margin-top:14px' }));
    p.appendChild(el('p', { classe: 'aide-clavier', texte: 'Fait ' + rr.faites + ' / ' + rr.questions + ' · temps de travail ' + D.rapport.duree(rr.tempsTotal) + ' · ' + String(rr.essaisMoyens).replace('.', ',') + ' essai(s) en moyenne' }));
    rr.competences.forEach(cp => p.appendChild(el('div', { classe: 'ligne-comp ' + D.rapport.classeTaux(cp), title: cp.nom }, [el('b', { texte: cp.code }), el('span', { texte: ' ' + cp.nom + ' — ' + cp.avis + (cp.taux != null && cp.aLire < cp.faites ? ' (' + cp.taux + ' %, ' + cp.faites + '/' + cp.total + ')' : ' (' + cp.faites + '/' + cp.total + ')') })])));
    rr.ecrits.filter(x => x.mots.length).forEach(x => p.appendChild(el('div', { classe: 'aide-clavier', texte: '✍️ ' + x.titre + ' — mots à vérifier : ' + x.mots.join(', ') })));
    p.appendChild(el('div', { classe: 'commandes', style: 'margin-top:6px' }, [el('button', { type: 'button', classe: 'petit', onclick: () => imprimerRapports([code]) }, ['🖨 Imprimer son rapport'])]));
    // [04/12/2026] Ce qu'il a sous les yeux, ce qu'il tape, ses sorties, ses jours ; agir pour lui seul
    const ici = e.actuelle != null ? seance.activites[e.actuelle] : null;
    p.appendChild(el('h3', { texte: 'En ce moment', style: 'margin-top:14px' }));
    p.appendChild(el('p', { texte: ici ? '👁 ' + (e.actuelle + 1) + '. ' + (ici.titre || '') + ' — depuis ' + depuis(e.actuelleLe) : 'Pas encore dans le cours.' }));
    if (e.brouillon && ici && e.brouillon.id === ici.id && e.brouillon.texte && Date.now() - e.brouillon.le < 10 * 60000) {
      p.appendChild(el('div', { classe: 'brouillon' }, [el('div', { classe: 'aide-clavier', texte: '✍️ En train d’écrire (pas encore envoyé) :' }), el('div', { texte: e.brouillon.texte })]));
    }
    if (e.dehors) p.appendChild(el('p', { classe: 'alerte-texte', texte: '🚪 Sorti de l’écran depuis ' + depuis(e.dehorsLe) + ' (' + (e.dehorsType || '') + ')' }));
    p.appendChild(el('h3', { texte: 'Agir pour lui seul', style: 'margin-top:14px' }));
    const choixAct = el('select', { classe: 'act-texte', 'aria-label': 'Activité où l’emmener' }, seance.activites.map((a, k) => el('option', { value: String(k), texte: (k + 1) + '. ' + (a.titre || '') })));
    choixAct.value = choixActivite[code] != null ? choixActivite[code] : String(e.actuelle != null ? e.actuelle : etape());
    choixAct.addEventListener('change', () => { choixActivite[code] = choixAct.value; });
    p.appendChild(choixAct);
    const figeSeul = !!c.fige;
    const icId = ici ? ici.id : null, dev = !!(icId && (c.devoile || {})[icId]);
    p.appendChild(el('div', { classe: 'commandes', style: 'margin-top:6px' }, [
      el('button', { type: 'button', onclick: () => store.majConsigne(seance.id, code, { libere: true, allerA: { i: Number(choixAct.value), le: Date.now() } }) }, ['📍 L’emmener ici']),
      el('button', { type: 'button', classe: figeSeul ? 'on' : '', onclick: () => store.majConsigne(seance.id, code, { fige: !figeSeul }) }, [figeSeul ? '▶ Le libérer' : '⏸ Regarde-moi']),
      icId ? el('button', { type: 'button', classe: dev ? 'on' : '', title: 'La correction de son activité en cours apparaît chez lui seul', onclick: () => store.majConsigne(seance.id, code, { devoile: Object.assign({}, c.devoile || {}, { [icId]: !dev }) }) }, [dev ? '✏️ Cacher sa correction' : '✏️ Lui montrer la correction']) : null
    ]));
    if (seance.chrono && seance.chrono.duree) {
      const cp = c.chronoPlus, plus = cp && typeof cp === 'object' && cp.id === seance.chrono.id ? Number(cp.ms) || 0 : 0;
      const ajouter = ms => store.majConsigne(seance.id, code, { chronoPlus: { id: seance.chrono.id, ms } });
      p.appendChild(el('div', { classe: 'commandes', style: 'margin-top:6px' }, [
        el('span', { classe: 'aide-clavier', texte: '⏱ Temps en plus : ' + Math.round(plus / 60000) + ' min' }),
        el('button', { type: 'button', classe: 'petit', onclick: () => ajouter(plus + 60000) }, ['+1 min']),
        el('button', { type: 'button', classe: 'petit', onclick: () => ajouter(plus + 5 * 60000) }, ['+5 min']),
        plus ? el('button', { type: 'button', classe: 'petit', onclick: () => ajouter(0) }, ['Remettre à 0']) : null
      ]));
    }
    const sorties = e.sorties || [];
    p.appendChild(el('h3', { texte: 'Sorties de l’écran : ' + sorties.length, style: 'margin-top:14px' }));
    if (sorties.length) p.appendChild(el('ul', { classe: 'liste-sorties' }, sorties.slice(-8).reverse().map(s2 => el('li', { texte: heure(s2.de) + ' · ' + dureeTxt(s2.duree) + ' · ' + (s2.type || '') }))));
    const jrs = Object.keys(e.jours || {}).sort();
    p.appendChild(el('p', { classe: 'aide-clavier', texte: jrs.length ? 'Présent les : ' + jrs.map(jourCourt).join(', ') : 'Aucun jour de présence noté.' }));
    p.appendChild(el('h3', { texte: 'Lui écrire', style: 'margin-top:14px' }));
    const ta = el('textarea', { rows: '2', classe: 'act-texte', placeholder: 'Une aide, un indice… (lui seul le verra)' });
    p.appendChild(ta);
    p.appendChild(el('div', { classe: 'commandes', style: 'margin-top:6px' }, [
      el('button', { type: 'button', onclick: () => { if (ta.value.trim()) { store.ajouterMessage(seance.id, code, ta.value.trim(), 'aide'); ta.value = ''; ta.blur(); } } }, ['Envoyer l’aide']),
      e.main ? el('button', { type: 'button', onclick: () => jArrive(code) }, ['✋ J’arrive']) : null
    ]));
    p.appendChild(boutonsCommentaires(code, null, true));
    const ajout = el('input', { type: 'text', maxlength: '80', classe: 'act-texte', placeholder: 'Nouveau commentaire (80 caractères)', 'aria-label': 'Ajouter un commentaire à la banque' });
    p.appendChild(el('form', { classe: 'ligne-ajout', onsubmit: ev => {
      ev.preventDefault(); const t = ajout.value.trim().slice(0, 80); if (!t) return;
      if (!banque.includes(t)) banque.push(t);
      sauverBanque(); ajout.value = ''; ajout.blur(); dessiner();
    } }, [ajout, el('button', { type: 'submit', classe: 'petit', texte: 'Ajouter' })]));
    p.appendChild(el('h3', { texte: 'Son niveau', style: 'margin-top:14px' }));
    const nv = niveauDe(code);
    p.appendChild(el('div', { classe: 'commandes choix-niveau', role: 'radiogroup', 'aria-label': 'Niveau de l’élève' }, Object.keys(D.NIVEAUX).map(k =>
      el('button', { type: 'button', classe: 'petit' + (k === nv ? ' on' : ''), 'aria-pressed': String(k === nv), onclick: () => store.majConsigne(seance.id, code, { niveau: k }) }, [D.NIVEAUX[k]]))));
    p.appendChild(el('p', { classe: 'aide-clavier', texte: 'Standard : il écrit. Adapté : texte à trous, mots ou aides. Essentiel : il choisit et écoute chaque proposition (🔊). L’élève ne voit jamais son niveau.' }));
    p.appendChild(el('h3', { texte: 'Pour lui seul', style: 'margin-top:14px' }));
    const inter = el('div', { classe: 'interrupteurs' });
    [['libere', '🚶 Le laisser avancer à son rythme'], ['grand', '🔠 Texte agrandi'], ['audio', '🔊 Lecture automatique des consignes']].forEach(([cle, txt]) => {
      const cb = el('input', { type: 'checkbox' }); cb.checked = !!c[cle];
      cb.addEventListener('change', () => store.majConsigne(seance.id, code, { [cle]: cb.checked }));
      inter.appendChild(el('label', {}, [cb, txt]));
    });
    p.appendChild(inter);
    p.appendChild(el('div', { classe: 'commandes', style: 'margin-top:8px' }, [
      el('button', { type: 'button', classe: 'petit', onclick: () => { store.majConsigne(seance.id, code, { repseudo: Date.now() }); } }, ['🔁 Lui demander un autre pseudo']),
      el('button', { type: 'button', classe: 'petit', title: 'Si son code est bloqué sur un autre appareil (ordinateur changé, autre navigateur) : il pourra se reconnecter. Ses réponses sont gardées.', onclick: () => {
        if (confirm('Libérer la place de ' + code + ' ? Il pourra se reconnecter depuis un autre ordinateur. Ses réponses sont gardées : il les retrouve en se reconnectant.')) store.libererPlace(seance.id, code);
      } }, ['🔓 Libérer sa place'])
    ]));
    if (focusCle) {
      const cible = Array.from(p.querySelectorAll('[data-focus]')).find(x => x.dataset.focus === focusCle);
      if (cible) cible.focus({ preventScroll: true });
    }
    p.scrollTop = scrollPanneau;
    window.scrollTo(window.scrollX, scrollPage);
  }

  // « À aider maintenant » : qui a besoin de toi, par ordre d'urgence
  function dessinerAider(p, codes) {
    const a = act();
    const liste = [];
    codes.forEach(code => {
      const e = eleves[code];
      if (!connecte(e)) return;
      if (e.dehors) liste.push({ code, e, rang: 0, raison: '🚪 sorti de l’écran depuis ' + depuis(e.dehorsLe) });
      else if (e.main) liste.push({ code, e, rang: 0, raison: '✋ lève la main' });
      else if (bloque(e)) liste.push({ code, e, rang: 1, raison: '⏳ bloqué à l’étape ' + ((e.actuelle || 0) + 1) });
      else if (enDifficulte(e, seance.activites[e.actuelle || 0] || a)) liste.push({ code, e, rang: 2, raison: '↺ plusieurs essais sans réussir' });
    });
    const partis = codes.filter(c => eleves[c] && !connecte(eleves[c]));
    liste.sort((x, y) => x.rang - y.rang);
    p.appendChild(el('h3', { texte: 'À aider maintenant' }));
    if (!liste.length) p.appendChild(el('p', { classe: 'tout-va', texte: '🙂 Personne ne semble en difficulté pour l’instant.' }));
    liste.forEach(x => p.appendChild(el('div', { classe: 'aider rang' + x.rang }, [
      identite(x.code, x.e),
      el('div', { classe: 'raison', texte: x.raison }),
      el('div', { classe: 'actions' }, [
        x.rang === 0 ? el('button', { type: 'button', classe: 'petit', onclick: () => jArrive(x.code) }, ['J’arrive']) : el('button', { type: 'button', classe: 'petit', onclick: () => store.ajouterMessage(seance.id, x.code, 'Besoin d’un coup de main ? Relis la consigne avec 🔊, ou lève la main.', 'aide') }, ['Relancer']),
        el('button', { type: 'button', classe: 'petit', onclick: () => { choisi = x.code; dessiner(); } }, ['Ouvrir'])
      ])
    ])));
    if (partis.length) p.appendChild(el('p', { classe: 'aide-clavier', texte: '⚪ Déconnectés : ' + partis.join(', ') }));
  }

  function valider(code, actId, valeur) {
    const r = ((eleves[code] || {}).reponses || {})[actId];
    // la validation vaut pour CETTE réponse (son heure) : si l'élève la renvoie, elle repasse « à lire »
    const v = Object.assign({}, (consignes[code] || {}).validations || {}, { [actId]: { v: valeur, le: r ? r.le || 0 : 0 } });
    store.majConsigne(seance.id, code, { validations: v });
    if (valeur === 'ok') store.ajouterMessage(seance.id, code, 'Ta réponse est validée. Bravo !', 'bravo');
  }
  function jArrive(code) {
    store.majConsigne(seance.id, code, { baisserMain: Date.now() });
    store.ajouterMessage(seance.id, code, 'J’arrive pour t’aider.', 'aide');
  }

  /* ================= Ajouter un élève ou un invité ================= */
  function retour(t) { $('aj-retour').textContent = t; }
  $('aj-eleve').onclick = () => {
    const c = D.normaliserCode($('aj-code').value);
    if (c.length !== 4) return retour('Le code doit avoir 4 caractères.');
    if ((seance.codesAutorises || []).indexOf(c) >= 0) return retour(c + ' fait déjà partie de la séance.');

    // En ligne, le code sera vérifié dans la liste des codes du lycée (BDD_ELEVES)
    maj({ codesAutorises: (seance.codesAutorises || []).concat([c]), ajouts: Object.assign({}, seance.ajouts, { [c]: 'eleve' }) });
    $('aj-code').value = ''; retour('✔ ' + c + ' peut entrer dans la séance.');
  };
  $('aj-inv').onclick = () => {
    const pris = new Set(seance.codesAutorises || []);
    let c = '';
    for (let k = 1; k < 100 && !c; k++) { const x = 'IN' + String(k).padStart(2, '0'); if (!pris.has(x)) c = x; } // « IN » + 2 chiffres : jamais un vrai code (les vrais n'ont ni I ni O)
    if (!c) return retour('Trop d’invités.');
    const nom = $('aj-invite').value.trim();
    if (nom) { noms[c] = nom; sauverNoms(); }
    maj({ codesAutorises: (seance.codesAutorises || []).concat([c]), ajouts: Object.assign({}, seance.ajouts, { [c]: 'invite' }) });
    $('aj-invite').value = ''; retour('✔ Code d’invité : ' + c + ' — à lui donner avec le code de séance.');
  };

  /* ================= Commandes ================= */
  const commandes = {
    prec() { if (etape() > 0) maj({ etape: etape() - 1, projeter: null }); },
    suiv() { if (etape() < seance.activites.length - 1) maj({ etape: etape() + 1, projeter: null }); },
    fige() { maj({ fige: !seance.fige }); },
    mode() { maj(seance.mode === 'pilote' ? { mode: 'libre' } : { mode: 'pilote', arret: null }); },
    arret() { if (seance.mode !== 'pilote') maj({ arret: seance.arret != null ? null : etape() }); },
    projeter() { const a = act(); maj({ projeter: seance.projeter === a.id ? null : a.id }); },
    correction() { const a = act(); maj({ corrections: Object.assign({}, seance.corrections || {}, { [a.id]: !(seance.corrections || {})[a.id] }) }); },
    surveillance() { maj({ surveillance: !seance.surveillance }); },
    chrono() {
      if (seance.chrono && seance.chrono.duree) maj({ chrono: null });
      else maj({ chrono: { id: 'c' + Date.now().toString(36), duree: Number($('c-chrono-duree').value) * 60000, debut: Date.now() } });
    }
  };
  D.commandesProf = commandes;
  $('c-prec').onclick = commandes.prec; $('c-suiv').onclick = commandes.suiv; $('c-fige').onclick = commandes.fige;
  $('c-mode').onclick = commandes.mode; $('c-arret').onclick = commandes.arret; $('c-projeter').onclick = commandes.projeter;
  $('c-corr').onclick = commandes.correction; $('c-surv').onclick = commandes.surveillance; $('c-chrono').onclick = commandes.chrono;
  ['mosaique', 'suivi', 'question', 'fil', 'historique', 'competences'].forEach(v => $('v-' + v).onclick = () => { vue = v; dessiner(); });
  $('seuil').onchange = dessiner; $('voir-noms').onchange = dessiner;
  $('c-ouvrir-projection').onclick = () => window.open('projection.html?seance=' + seance.id, 'mapse-direct-projection');
  $('c-ouvrir-tele').onclick = () => window.open('telecommande.html?seance=' + seance.id, 'mapse-direct-tele', 'width=430,height=820');
  $('c-fermer').onclick = () => { if (confirm('Terminer la séance pour tous les élèves ?')) store.fermerSeance(seance.id); };
  $('c-bilan').onclick = telechargerBilan;
  $('c-simu').onclick = () => { if (D.simulation) { const m = D.simulation.basculer(seance.id); $('c-simu').textContent = m ? '⏹ Arrêter les élèves fictifs' : '🤖 Lancer des élèves fictifs'; } };

  document.addEventListener('keydown', ev => {
    if (!seance || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const k = ev.key;
    if (k === 'ArrowRight') { commandes.suiv(); ev.preventDefault(); }
    else if (k === 'ArrowLeft') { commandes.prec(); ev.preventDefault(); }
    else if (k === ' ' && !/^(BUTTON|SUMMARY)$/.test(document.activeElement.tagName)) { commandes.fige(); ev.preventDefault(); }
    else if (k === 'l' || k === 'L') commandes.mode();
    else if (k === 'a' || k === 'A') commandes.arret();
    else if (k === 'p' || k === 'P') commandes.projeter();
    else if (k >= '1' && k <= '6') { vue = ['mosaique', 'suivi', 'question', 'fil', 'historique', 'competences'][Number(k) - 1]; dessiner(); }
    else if (k === 'Escape') { choisi = null; dessiner(); }
  });

  /* ================= Bilan pour l'Atelier ================= */
  function telechargerBilan() {
    const lignes = [['code', 'pseudo', 'niveau', 'type', 'connecte_a', 'etape', 'jours_presents', 'sorties_ecran', 'temps_hors_ecran_s', 'temps_travail_min', 'essais_moyens', 'mots_a_verifier', 'competences'].concat(seance.activites.map((a, k) => (k + 1) + '. ' + (a.titre || a.type)))];
    listeCodes().forEach(code => {
      const e = eleves[code] || {};
      lignes.push([code, e.pseudo || '', D.NIVEAUX[niveauDe(code)], typeAjout(code) || 'classe', e.arriveLe ? new Date(e.arriveLe).toLocaleTimeString('fr-FR') : 'absent', e.actuelle != null ? e.actuelle + 1 : '',
        Object.keys(e.jours || {}).sort().join(' '), (e.sorties || []).length, (e.sorties || []).reduce((t, x) => t + (x.duree || 0), 0)].concat((r => [Math.round(r.tempsTotal / 60), r.essaisMoyens, r.ecrits.map(x => x.mots.join(' ')).filter(Boolean).join(' | '), r.competences.map(c => c.code + ' ' + (c.taux == null ? '—' : c.taux + '%') + ' ' + c.faites + '/' + c.total).join(' ; ')])(rapportDe(code)))
        .concat(seance.activites.map(a => { const r = e.reponses && e.reponses[a.id]; if (!r) return ''; const st = statutPour(e, a); return st.statut + (st.total > 1 ? ' ' + st.bonnes + '/' + st.total : ''); })));
    });
    // une cellule qui commence par = + - @ serait lue comme une formule par le tableur : on la neutralise
    const cellule = v => { let t = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
    const csv = '﻿' + lignes.map(l => l.map(cellule).join(';')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'MaPSE-Direct-' + (seance.classe || 'classe') + '-' + new Date().toISOString().slice(0, 10) + '.csv';
    a.click();
  }

  async function demarrer() {
    dessinerMesSeances();
    const id = new URLSearchParams(location.search).get('seance');
    if (!id) return;
    const s = await store.lireSeance(id);
    if (s && s.ouverte) ouvrir(id);
  }
  /* [04/12/2026] Les classes et leurs codes viennent de la liste du site (data_eleves.js : codes et classe, aucun nom). */
  (function listeClasses() {
    const base = (window.BDD_ELEVES || []).filter(e => e.classe && e.classe !== 'PROF');
    const parClasse = {};
    base.forEach(e => { (parClasse[e.classe] = parClasse[e.classe] || []).push(D.normaliserCode(e.userCode)); });
    const sel = $('p-liste-classes'); if (!sel) return;
    Object.keys(parClasse).sort().forEach(c => sel.appendChild(el('option', { value: c, texte: c + ' (' + parClasse[c].length + ' élèves)' })));
    sel.addEventListener('change', () => {
      const c = sel.value;
      $('p-classe').value = c;
      $('p-codes').value = c ? parClasse[c].join(' ') : '';
    });
  })();
  dessinerCatalogue();
  if (D.moteur !== 'firebase' && !$('p-codes').value) $('p-codes').value = 'TEST AB12 CD34 EF56 GH78 JK90 LM13 NP24'; // essai : codes fictifs
  if (D.moteur === 'firebase') {
    // En ligne : pas d'élèves fictifs (seuls de vrais appareils peuvent écrire une case d'élève).
    $('bloc-demo').classList.add('cache');
    D.porteProf(demarrer);
  } else demarrer();
})();
