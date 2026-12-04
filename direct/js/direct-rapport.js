/* MaPSE Direct — rapport de compréhension par élève [04/12/2026]
   Pour le professeur seul : réussite par compétence (C1…C5, reprises du cours de l'Atelier),
   temps passé sur chaque activité, essais, réponses écrites et mots à vérifier.
   « Mots à vérifier » = mots absents du cours : une faute possible, à relire par le professeur
   (ce n'est pas un correcteur d'orthographe). */
(function (global) {
  'use strict';
  const D = global.MapseDirect;

  const PAR_DEFAUT = { C1: 'Traiter une information', C2: 'Appliquer une démarche d’analyse', C3: 'Expliquer un phénomène, un enjeu, une disposition réglementaire', C4: 'Proposer une solution pour résoudre un problème', C5: 'Argumenter un choix' };
  const MOT = /[A-Za-zÀ-ÖØ-öø-ÿŒœ]+(?:['’-][A-Za-zÀ-ÖØ-öø-ÿŒœ]+)*/g;
  const norm = m => m.toLowerCase().replace(/’/g, '\'');
  // petits mots courants qu'un élève peut employer sans qu'ils soient dans le cours
  const COURANTS = ('a à au aux avec ce ces cet cette c ça car comme dans de des du donc d elle elles en est et être eu il ils j je l la le les leur leurs lui m ma mais me mes moi mon n ne ni non nous on ou où par pas peu peut plus pour qu que qui quand s sa sans se ses si son sont sur t ta te tes toi ton tous tout toute toutes tu un une vos votre vous y oui très bien faut fait faire avoir a ont été parce aussi alors puis après avant même autre autres doit doivent peuvent quoi comment pourquoi chez entre sous').split(' ');

  const lexiques = new WeakMap();
  function lexique(seance) {
    if (lexiques.has(seance)) return lexiques.get(seance);
    const L = new Set(COURANTS);
    (JSON.stringify(seance.activites || []).match(MOT) || []).forEach(m => { L.add(norm(m)); m.split(/['’-]/).forEach(p => L.add(norm(p))); });
    Object.keys(seance.syllabes || {}).forEach(m => L.add(norm(m)));
    lexiques.set(seance, L);
    return L;
  }
  function motsAVerifier(seance, texte) {
    const L = lexique(seance), vus = new Set();
    (String(texte || '').match(MOT) || []).forEach(m => {
      const n = norm(m);
      if (L.has(n) || /^\d/.test(n)) return;
      if (n.split(/['-]/).every(p => !p || L.has(p))) return;
      // pluriel ou féminin d'un mot du cours
      if (L.has(n.replace(/(s|x|e|es)$/, ''))) return;
      vus.add(m);
    });
    return Array.from(vus);
  }
  function texteDe(rep) {
    if (!rep) return '';
    if (typeof rep.texte === 'string') return rep.texte;
    if (rep.cellules) return Object.values(rep.cellules).filter(v => typeof v === 'string').join(' · ');
    if (rep.mots) return Object.values(rep.mots).join(' · ');
    return '';
  }
  const ECRIT = a => a && (a.type === 'courte' || a.type === 'tableau' || a.type === 'trous');

  /* rapport(seance, e, validations, niveau, statutPour) */
  function rapport(seance, e, statutPour) {
    e = e || {};
    // [04/12/2026] les données viennent de l'appareil de l'élève : on ne fait confiance à aucun type
    const nombre = v => { const n = Number(v); return isFinite(n) && n > 0 ? n : 0; };
    const objet = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    const tempsE = objet(e.temps), essaisE = objet(e.tentatives), repsE = objet(e.reponses);
    const noms = Object.assign({}, PAR_DEFAUT, seance.competences || {});
    const comp = {}, ecrits = [], parAct = [];
    let tempsTotal = 0;
    (seance.activites || []).forEach((a, k) => {
      const t = nombre(tempsE[a.id]); tempsTotal += t;
      const rep = repsE[a.id] && typeof repsE[a.id] === 'object' ? repsE[a.id] : null;
      const st = rep ? statutPour(e, a) : null;
      const essais = Math.round(nombre(essaisE[a.id])) || (rep ? 1 : 0);
      parAct.push({ k, a, t, rep, st, essais });
      if (a.competence) {
        const c = comp[a.competence] = comp[a.competence] || { code: a.competence, nom: noms[a.competence] || '', total: 0, faites: 0, reussies: 0, partielles: 0, ratees: 0, aLire: 0, premierCoup: 0, temps: 0 };
        c.total++; c.temps += t;
        if (st) {
          c.faites++;
          if (st.statut === 'juste' || st.statut === 'fait') { c.reussies++; if (essais <= 1) c.premierCoup++; }
          else if (st.statut === 'partiel') c.partielles++;
          else if (st.statut === 'faux') c.ratees++;
          else c.aLire++;
        }
      }
      if (rep) {
        const ar = D.resoudre(a, rep.n);
        if (ECRIT(ar)) {
          const txt = texteDe(rep);
          if (txt.trim()) ecrits.push({ k, titre: a.titre || '', texte: txt, mots: motsAVerifier(seance, txt), statut: st && st.statut });
        }
      }
    });
    Object.values(comp).forEach(c => {
      // part réussie sur les questions faites (une réponse partielle compte pour moitié)
      // part réussie sur les réponses déjà évaluées : une réponse encore à lire n'est pas un échec
      c.evaluees = c.faites - c.aLire;
      c.taux = c.evaluees ? Math.round(100 * (c.reussies + c.partielles / 2) / c.evaluees) : null;
      c.avis = c.faites === 0 ? 'pas encore travaillée' : !c.evaluees ? 'réponses à lire' : (c.taux >= 75 ? 'acquise' : c.taux >= 50 ? 'en cours d’acquisition' : 'non acquise pour l’instant') + (c.aLire ? ' (+ ' + c.aLire + ' à lire)' : '');
    });
    const questions = parAct.filter(x => x.a.type !== 'etape');
    return {
      competences: Object.keys(comp).sort().map(k => comp[k]),
      ecrits, parAct, tempsTotal,
      faites: questions.filter(x => x.rep).length, questions: questions.length,
      essaisMoyens: (() => { const f = questions.filter(x => x.rep); return f.length ? Math.round(10 * f.reduce((s, x) => s + x.essais, 0) / f.length) / 10 : 0; })(),
      motsAVerifier: ecrits.reduce((s, x) => s + x.mots.length, 0),
      sorties: Array.isArray(e.sorties) ? e.sorties.length : 0,
      jours: Object.keys(objet(e.jours)).filter(j => /^\d{4}-\d{2}-\d{2}$/.test(j)).sort()
    };
  }
  function duree(s) { s = Math.round(s || 0); if (s < 60) return s + ' s'; const m = Math.round(s / 60); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); }
  function classeTaux(c) { return !c.faites ? 'vide' : !c.evaluees ? 'attente' : c.taux >= 75 ? 'juste' : c.taux >= 50 ? 'partiel' : 'faux'; }

  D.rapport = { rapport, motsAVerifier, duree, classeTaux, PAR_DEFAUT };
})(window);
