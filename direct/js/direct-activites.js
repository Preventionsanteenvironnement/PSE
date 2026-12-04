/* MaPSE Direct — les types d'activités
 *
 * Chaque type d'activité est construit UNE fois et sert pour tous les modules.
 * Un type fournit :
 *   afficher(act, zone, etat, envoyer)  → dessine l'activité chez l'élève ; envoyer(reponse) la transmet
 *   corriger(act, reponse, validation)  → { statut: 'juste' | 'partiel' | 'faux' | 'en_cours' | 'a_valider' | 'fait', bonnes, total }
 *   resumer(act, reponse)               → texte court de la réponse, pour le tableau de bord
 *   texteALire(act)                     → ce que lit le bouton « Écouter »
 *
 * Types : etape, qcm, sondage, courte, classer (tri), processus (apparition du dommage),
 *         cocher (plusieurs cases), trous (texte à trous, écrit ou avec des mots proposés), tableau (à compléter).
 *
 * [NIVEAUX 04/12/2026] Une activité peut porter des variantes : { variantes: { adapte: {...}, essentiel: {...} } }.
 * Le niveau de l'élève (Standard, Adapté, Essentiel) est choisi par le professeur dans son tableau de bord ;
 * l'élève ne le voit jamais. Chaque réponse garde le niveau auquel elle a été donnée (champ n).
 * [ÉCOUTE 04/12/2026] Chaque proposition, étiquette ou mot proposé a son propre 🔊 : l'élève l'écoute seul.
 */
(function (global) {
  'use strict';

  function el(tag, attrs, enfants) {
    const n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(k => {
      if (attrs[k] == null) return;
      if (k === 'texte') n.textContent = attrs[k];
      else if (k === 'classe') n.className = attrs[k];
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (enfants || []).forEach(e => { if (e) n.appendChild(typeof e === 'string' ? document.createTextNode(e) : e); });
    return n;
  }

  /* Texte avec **gras** (comme dans l'Atelier) ; plat() l'enlève pour la lecture à voix haute. */
  function riche(tag, attrs, texte) {
    const n = el(tag, attrs);
    String(texte == null ? '' : texte).split('**').forEach((m, i) => { if (m) n.appendChild(i % 2 ? el('strong', { texte: m }) : document.createTextNode(m)); });
    return n;
  }
  const plat = t => String(t == null ? '' : t).replace(/\*\*/g, '').replace(/\[\[([^\]]*)\]\]/g, ' blanc ');

  /* [04/12/2026] Lecture à voix haute qui marche aussi sur téléphone (iPhone, Android) :
     - le texte est lu phrase par phrase (Chrome coupe les textes longs, et la pause devient possible partout) ;
     - une voix française est choisie quand elle existe ;
     - après un arrêt, la relance attend un instant (Safari ignore une relance immédiate) ;
     - pause, reprise et arrêt : lecteur.pause(), lecteur.reprendre(), lecteur.arreter() ; lecteur.surChange(f) prévient l'écran. */
  const lecteur = (function () {
    const ok = 'speechSynthesis' in global;
    let morceaux = [], k = 0, etat = 'arret', jeton = 0, voix = null, ecouteurs = [];
    function choisirVoix() {
      if (!ok) return;
      const v = speechSynthesis.getVoices() || [];
      voix = v.find(x => /^fr[-_]FR/i.test(x.lang) && x.localService) || v.find(x => /^fr[-_]FR/i.test(x.lang)) || v.find(x => /^fr/i.test(x.lang)) || null;
    }
    if (ok) { choisirVoix(); if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', choisirVoix); }
    const prevenir = () => ecouteurs.forEach(f => { try { f(etat); } catch (e) {} });
    function decouper(t) {
      const res = [];
      String(t).replace(/\s+/g, ' ').replace(/([.!?:;])\s+/g, '$1\n').split('\n').forEach(p => {
        p = p.trim(); if (!p) return;
        while (p.length > 220) { const c = p.lastIndexOf(',', 220) > 60 ? p.lastIndexOf(',', 220) + 1 : (p.lastIndexOf(' ', 220) > 60 ? p.lastIndexOf(' ', 220) : 220); res.push(p.slice(0, c).trim()); p = p.slice(c).trim(); }
        if (p) res.push(p);
      });
      return res;
    }
    function dire() {
      if (etat !== 'lecture') return;
      if (k >= morceaux.length) { etat = 'arret'; prevenir(); return; }
      const mon = jeton;
      const u = new SpeechSynthesisUtterance(morceaux[k]);
      u.lang = 'fr-FR'; u.rate = lecteur.vitesse || 0.92; if (voix) u.voice = voix;
      u.onend = () => { if (mon !== jeton || etat !== 'lecture') return; k++; dire(); };
      u.onerror = e => { if (mon !== jeton) return; if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; k++; dire(); };
      let parti = false;
      u.onstart = () => { parti = true; };
      speechSynthesis.speak(u);
      if (speechSynthesis.paused) speechSynthesis.resume(); // iOS : file parfois restée en pause
      // [04/12/2026] iPhone/iPad : sans geste de l'élève, la voix peut refuser de partir sans le dire ; on revient alors à « Écouter »
      setTimeout(() => { if (mon === jeton && etat === 'lecture' && !parti && !speechSynthesis.speaking) { etat = 'arret'; k = 0; prevenir(); } }, 2500);
    }
    function demarrer() {
      jeton++;
      if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); const mon = jeton; setTimeout(() => { if (mon === jeton) dire(); }, 120); }
      else dire();
    }
    return {
      possible: ok,
      lire(texte) {
        if (!ok || !texte) return;
        morceaux = decouper(plat(texte)); k = 0; etat = 'lecture'; prevenir(); demarrer();
      },
      pause() { if (!ok || etat !== 'lecture') return; etat = 'pause'; jeton++; speechSynthesis.cancel(); prevenir(); },
      reprendre() { if (!ok || etat !== 'pause') return; etat = 'lecture'; prevenir(); demarrer(); },
      arreter() { if (!ok) return; etat = 'arret'; jeton++; speechSynthesis.cancel(); k = 0; prevenir(); },
      etat: () => etat,
      surChange(f) { ecouteurs.push(f); }
    };
  })();
  function parler(texte) { lecteur.bouton = null; lecteur.lire(texte); }
  // Le 🔊 qui est en train de lire devient 🔇 : un appui dessus arrête la lecture.
  function majIcones() {
    document.querySelectorAll('.ecoute-mini').forEach(b => {
      const actif = b === lecteur.bouton && lecteur.etat() !== 'arret';
      b.textContent = actif ? '🔇' : '🔊';
      b.classList.toggle('en-lecture', actif);
      b.setAttribute('aria-pressed', actif ? 'true' : 'false');
    });
  }
  lecteur.surChange(() => { if (lecteur.etat() === 'arret') lecteur.bouton = null; majIcones(); });
  // Petit 🔊 posé devant une proposition : l'élève l'écoute seule, sans la choisir.
  function ecoute(texte) {
    return el('button', { type: 'button', classe: 'ecoute-mini', title: 'Écouter', 'aria-label': 'Écouter : ' + plat(texte),
      onclick: ev => {
        ev.stopPropagation(); ev.preventDefault();
        // un 2e appui pendant la lecture de ce même texte l'arrête
        if (lecteur.etat() !== 'arret' && lecteur.bouton === ev.currentTarget) { lecteur.arreter(); return; }
        parler(texte); lecteur.bouton = ev.currentTarget; majIcones();
      } }, ['🔊']);
  }

  // [04/12/2026] Un 🔊 devant chaque texte (paragraphe, consigne, question, ligne de tableau) : l'élève écoute morceau par morceau.
  function lu(noeud, texte) { return el('div', { classe: 'lu' }, [ecoute(texte), noeud]); }
  function ecouteDans(cellule, texte) { if (plat(texte).trim()) cellule.insertBefore(ecoute(texte), cellule.firstChild); return cellule; }

  const ARASAAC = 'Pictogramme : ARASAAC (Sergio Palao), licence CC BY-NC-SA';
  function entete(act) {
    const bloc = el('div', { classe: 'act-entete' + (act.grande ? ' act-entete-doc' : '') });
    const credit = act.credit !== undefined ? act.credit : ARASAAC;
    if (act.image && !act.grande) bloc.appendChild(el('img', { src: act.image, alt: act.imageAlt || '', classe: 'act-image' }));
    const txt = el('div', { classe: 'act-textes' });
    if (act.titre) txt.appendChild(el('h2', { texte: act.titre }));
    if (act.texte) String(act.texte).split('\n').forEach(p => txt.appendChild(p.trim() ? lu(riche('p', {}, p), p) : riche('p', {}, p)));
    if (act.image && act.grande) txt.appendChild(el('img', { src: act.image, alt: act.imageAlt || '', classe: 'act-image-grande' }));
    if (act.tableau) {
      const t = el('table', { classe: 'act-tableau-doc' });
      act.tableau.forEach((l, k) => t.appendChild(el('tr', {}, l.map((c, j) => { const n = riche(k === 0 ? 'th' : 'td', {}, c); return j === 0 ? ecouteDans(n, l.join(' : ')) : n; }))));
      txt.appendChild(t);
    }
    if (act.source) txt.appendChild(el('p', { classe: 'act-credit', texte: act.source }));
    if (act.consigne) { const b = el('div'); String(act.consigne).split('\n').forEach((p, i) => b.appendChild(riche('p', { classe: i ? 'act-consigne-suite' : 'act-consigne' }, p))); txt.appendChild(lu(b, act.consigne)); }
    if (act.indice) txt.appendChild(lu(riche('p', { classe: 'act-indice' }, '💡 ' + act.indice), act.indice));
    if (act.image && credit) txt.appendChild(el('p', { classe: 'act-credit', texte: credit }));
    bloc.appendChild(txt);
    return bloc;
  }
  const lectureEntete = act => [act.titre, act.texte, act.audio, (act.tableau || []).map(l => l.join(' : ')).join('. '), act.consigne, act.indice].filter(Boolean).map(plat);

  // Retour « essaie encore » ; après deux essais, « Voir la réponse » : l'élève n'est jamais bloqué.
  function retourCorrection(zone, juste, texteJuste, texteFaux, rep, envoyer) {
    zone.appendChild(el('p', { classe: 'act-retour ' + (juste ? 'ok' : 'ko'), texte: juste ? texteJuste : texteFaux }));
    if (!juste && rep && !rep.vu && (rep.essais || 0) >= 2) {
      zone.appendChild(el('div', { classe: 'act-ligne' }, [el('button', { type: 'button', classe: 'bouton-second', onclick: () => envoyer(Object.assign({}, rep, { vu: true })) }, ['👁 Voir la réponse'])]));
    }
  }

  // Mélange stable (le même à chaque affichage) : les mots ne sont jamais dans l'ordre des trous.
  function melanger(liste, graine) {
    let h = 0; String(graine).split('').forEach(c => { h = (h * 31 + c.charCodeAt(0)) >>> 0; });
    const t = liste.slice();
    for (let i = t.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [t[i], t[j]] = [t[j], t[i]]; }
    if (t.length > 1 && t.every((x, i) => x === liste[i])) t.push(t.shift());
    return t;
  }

  // Comparaison souple d'une réponse écrite : majuscules, accents, espaces, ponctuation finale, € et % ne comptent pas.
  function canon(s) {
    return plat(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`]/g, "'")
      .replace(/[.,;:!?]+$/g, '').replace(/[\s  €%]+/g, '').trim();
  }
  const pareil = (donne, attendu) => String(attendu).split('|').some(a => canon(a) === canon(donne)) && canon(donne) !== '';

  const TYPES = {};

  /* --- Étape de cours : on lit, on regarde --- */
  TYPES.etape = {
    nom: 'Étape de cours',
    afficher(act, zone, etat, envoyer) {
      zone.appendChild(entete(act));
      if (act.points) zone.appendChild(el('ul', { classe: 'act-points' }, act.points.map(p => ecouteDans(riche('li', {}, p), p))));
      if (!etat.reponse) envoyer({ vu: true });
    },
    corriger() { return { statut: 'fait' }; },
    resumer() { return 'lu'; },
    texteALire(act) { return lectureEntete(act).concat((act.points || []).map(plat)).join('. '); }
  };

  /* --- QCM : une seule bonne réponse --- */
  TYPES.qcm = {
    nom: 'Question à choix',
    afficher(act, zone, etat, envoyer) {
      zone.appendChild(entete(act));
      if (act.question) zone.appendChild(lu(riche('p', { classe: 'act-question' }, act.question), act.question));
      const rep = etat.reponse;
      const corr = rep ? TYPES.qcm.corriger(act, rep) : null;
      const liste = el('div', { classe: 'act-choix' });
      act.choix.forEach((c, i) => {
        let classe = 'choix';
        if (rep && rep.choix === i) classe += corr.statut === 'juste' ? ' choix-juste' : ' choix-faux';
        const b = el('button', { classe, type: 'button', onclick: () => envoyer({ choix: i }) }, [
          el('span', { classe: 'choix-lettre', texte: String.fromCharCode(65 + i) }), riche('span', {}, c)
        ]);
        liste.appendChild(el('div', { classe: 'choix-ligne' }, [ecoute(c), b]));
      });
      zone.appendChild(liste);
      if (rep) zone.appendChild(el('p', { classe: 'act-retour ' + (corr.statut === 'juste' ? 'ok' : 'ko'),
        texte: corr.statut === 'juste' ? 'Bravo, c’est juste.' + (act.explication ? ' ' + act.explication : '') : 'Pas tout à fait. Relis et choisis une autre réponse.' }));
    },
    corriger(act, rep) { return rep && rep.choix === act.bonne ? { statut: 'juste', bonnes: 1, total: 1 } : { statut: 'faux', bonnes: 0, total: 1 }; },
    resumer(act, rep) { return rep && act.choix[rep.choix] != null ? String.fromCharCode(65 + rep.choix) + '. ' + plat(act.choix[rep.choix]) : '—'; },
    texteALire(act) { return lectureEntete(act).concat([plat(act.question)], act.choix.map((c, i) => 'Réponse ' + String.fromCharCode(65 + i) + ' : ' + plat(c))).filter(Boolean).join('. '); }
  };

  /* --- Sondage : pas de bonne réponse, résultats anonymes --- */
  TYPES.sondage = {
    nom: 'Sondage',
    afficher(act, zone, etat, envoyer) {
      zone.appendChild(entete(act));
      zone.appendChild(riche('p', { classe: 'act-question' }, act.question));
      const liste = el('div', { classe: 'act-choix' });
      act.choix.forEach((c, i) => {
        const choisi = etat.reponse && etat.reponse.choix === i;
        liste.appendChild(el('div', { classe: 'choix-ligne' }, [ecoute(c), el('button', { classe: 'choix' + (choisi ? ' choix-pris' : ''), type: 'button', onclick: () => envoyer({ choix: i }) }, [el('span', { texte: c })])]));
      });
      zone.appendChild(liste);
      if (etat.reponse) zone.appendChild(el('p', { classe: 'act-retour ok', texte: 'Merci, ta réponse est envoyée. Tu peux la changer.' }));
    },
    corriger() { return { statut: 'fait' }; },
    resumer(act, rep) { return rep ? act.choix[rep.choix] : '—'; },
    texteALire(act) { return [plat(act.question)].concat(act.choix.map(plat)).join('. '); }
  };

  /* --- Réponse rédigée : le professeur valide --- */
  TYPES.courte = {
    nom: 'Réponse rédigée',
    aValider: () => true,
    afficher(act, zone, etat, envoyer) {
      zone.appendChild(entete(act));
      if (act.question) { const b = el('div'); String(act.question).split('\n').forEach((p, i) => b.appendChild(riche('p', { classe: i ? 'act-consigne-suite' : 'act-question' }, p))); zone.appendChild(lu(b, act.question)); }
      const ta = el('textarea', { classe: 'act-texte', rows: String(act.lignes || 4), 'aria-label': 'Ta réponse', placeholder: 'Écris ta réponse ici…' });
      ta.value = etat.reponse ? etat.reponse.texte : '';
      if (etat.brouillon) ta.addEventListener('input', () => etat.brouillon(ta.value));
      zone.appendChild(ta);
      const ligne = el('div', { classe: 'act-ligne' });
      ligne.appendChild(el('button', { classe: 'bouton-principal', type: 'button', onclick: () => { if (ta.value.trim()) envoyer({ texte: ta.value.trim() }); } }, ['J’envoie ma réponse']));
      if ('webkitSpeechRecognition' in global || 'SpeechRecognition' in global) {
        ligne.appendChild(el('button', { classe: 'bouton-second', type: 'button', onclick: () => dicter(ta) }, ['🎤 Je dicte']));
      }
      zone.appendChild(ligne);
      retourValidation(zone, etat);
    },
    corriger(act, rep, validation) {
      if (!rep) return { statut: 'faux' };
      if (validation === 'ok') return { statut: 'juste' };
      if (validation === 'refaire') return { statut: 'partiel' };
      return { statut: 'a_valider' };
    },
    resumer(act, rep) { return rep ? rep.texte : '—'; },
    texteALire(act) { return lectureEntete(act).concat([plat(act.question)]).filter(Boolean).join('. '); }
  };
  function retourValidation(zone, etat) {
    const v = etat.validation;
    if (v === 'ok') zone.appendChild(el('p', { classe: 'act-retour ok', texte: 'Ton professeur a validé ta réponse. Bravo !' }));
    else if (v === 'refaire') zone.appendChild(el('p', { classe: 'act-retour ko', texte: 'Ton professeur te demande de compléter ta réponse.' }));
    else if (etat.reponse) zone.appendChild(el('p', { classe: 'act-retour attente', texte: 'Réponse envoyée. Ton professeur va la lire.' }));
  }

  function dicter(ta) {
    const R = global.SpeechRecognition || global.webkitSpeechRecognition;
    const r = new R(); r.lang = 'fr-FR'; r.interimResults = false;
    r.onresult = e => { ta.value = (ta.value ? ta.value + ' ' : '') + e.results[0][0].transcript; };
    r.start();
  }

  /* --- Cocher : plusieurs bonnes réponses --- */
  TYPES.cocher = {
    nom: 'Cases à cocher',
    afficher(act, zone, etat, envoyer) {
      zone.appendChild(entete(act));
      if (act.question) zone.appendChild(lu(riche('p', { classe: 'act-question' }, act.question), act.question));
      const rep = etat.reponse, verifie = !!(rep && rep.verifie);
      const coches = new Set((rep && rep.coches) || []);
      const liste = el('div', { classe: 'act-choix' });
      act.items.forEach((it, i) => {
        const b = el('button', { type: 'button', classe: 'choix coche' + (coches.has(i) ? ' choix-pris' : ''), 'aria-pressed': coches.has(i) ? 'true' : 'false' },
          [el('span', { classe: 'case-coche', texte: coches.has(i) ? '✔' : '' }), riche('span', {}, it.texte)]);
        if (verifie && coches.has(i)) b.classList.add(it.juste ? 'choix-juste' : 'choix-faux');
        if (rep && rep.vu && it.juste && !coches.has(i)) b.classList.add('choix-manque');
        b.onclick = () => {
          if (coches.has(i)) coches.delete(i); else coches.add(i);
          b.classList.toggle('choix-pris', coches.has(i)); b.setAttribute('aria-pressed', coches.has(i) ? 'true' : 'false');
          b.firstChild.textContent = coches.has(i) ? '✔' : ''; b.classList.remove('choix-juste', 'choix-faux');
        };
        liste.appendChild(el('div', { classe: 'choix-ligne' }, [ecoute(it.texte), b]));
      });
      zone.appendChild(liste);
      zone.appendChild(el('div', { classe: 'act-ligne' }, [el('button', { classe: 'bouton-principal', type: 'button',
        onclick: () => envoyer({ coches: Array.from(coches).sort((a, b) => a - b), verifie: true, essais: ((rep && rep.essais) || 0) + 1 }) }, ['Je vérifie'])]));
      if (verifie) {
        const c = TYPES.cocher.corriger(act, rep);
        retourCorrection(zone, c.statut === 'juste', 'Bravo, c’est juste !' + (act.explication ? ' ' + act.explication : ''),
          rep.vu ? 'Les bonnes réponses sont entourées en vert.' : 'Pas encore : une case est en trop ou il en manque. Change tes cases, puis vérifie encore.', rep, envoyer);
      }
    },
    corriger(act, rep) {
      if (!rep) return { statut: 'faux' };
      if (!rep.verifie) return { statut: 'en_cours' };
      const c = rep.coches || [];
      let bonnes = 0;
      act.items.forEach((it, i) => { if (!!it.juste === (c.indexOf(i) >= 0)) bonnes++; });
      const total = act.items.length;
      return { statut: bonnes === total ? 'juste' : bonnes > 0 ? 'partiel' : 'faux', bonnes, total };
    },
    resumer(act, rep) { return rep ? (rep.coches || []).map(i => plat((act.items[i] || {}).texte)).join(' ; ') || 'rien coché' : '—'; },
    texteALire(act) { return lectureEntete(act).concat([plat(act.question)], act.items.map(it => plat(it.texte))).filter(Boolean).join('. '); }
  };

  /* --- Texte à trous : écrit au clavier, ou avec des mots proposés (banque) --- */
  const trousDe = act => { const t = []; String(act.trous).replace(/\[\[([^\]]*)\]\]/g, (m, a) => { t.push(a); return m; }); return t; };
  TYPES.trous = {
    nom: 'Texte à trous',
    afficher(act, zone, etat, envoyer) {
      zone.appendChild(entete(act));
      const rep = etat.reponse, verifie = !!(rep && rep.verifie);
      const attendus = trousDe(act);
      const mots = (rep && rep.mots ? rep.mots.slice() : attendus.map(() => ''));
      const banque = act.banque ? melanger(act.banque, act.id) : null;
      let choisi = mots.findIndex(m => !m); if (choisi < 0) choisi = 0;
      const texte = el('div', { classe: 'trous-texte' });
      const cases = [];
      const corr = k => verifie ? (pareil(mots[k], attendus[k]) ? ' trou-juste' : ' trou-faux') : '';
      function dessinerTexte() {
        texte.innerHTML = ''; cases.length = 0;
        let k = 0;
        String(act.trous).split('\n').forEach(ligne => {
          const p = el('p');
          let aLire = '';   // [04/12/2026] la ligne à écouter : le texte, avec les mots déjà mis (ou « blanc »)
          ligne.split(/(\[\[[^\]]*\]\])/).forEach(m => {
            if (!/^\[\[/.test(m)) { if (m) { aLire += m.replace(/\*\*/g, ''); String(m).split('**').forEach((x, i) => { if (x) p.appendChild(i % 2 ? el('strong', { texte: x }) : document.createTextNode(x)); }); } return; }
            const j = k++;
            aLire += ' ' + (mots[j] || 'blanc') + ' ';
            if (banque) {
              const b = el('button', { type: 'button', classe: 'trou' + (j === choisi ? ' trou-choisi' : '') + (mots[j] ? ' trou-plein' : '') + corr(j), 'aria-label': 'Trou ' + (j + 1) + (mots[j] ? ' : ' + mots[j] : ', vide') },
                [mots[j] || '……']);
              b.onclick = () => { if (j === choisi && mots[j]) mots[j] = ''; choisi = j; dessinerTexte(); dessinerBanque(); };
              cases.push(b); p.appendChild(b);
            } else {
              const inp = el('input', { type: 'text', classe: 'trou-saisie' + corr(j), size: String(Math.max(6, attendus[j].length + 2)), 'aria-label': 'Trou ' + (j + 1), autocomplete: 'off', spellcheck: 'false' });
              inp.value = mots[j] || '';
              inp.oninput = () => { mots[j] = inp.value; inp.classList.remove('trou-juste', 'trou-faux'); if (etat.brouillon) etat.brouillon(mots.map(m => m || '…').join(' / ')); };
              cases.push(inp); p.appendChild(inp);
            }
          });
          texte.appendChild(aLire.replace(/[–—\-:\s.…]/g, '') ? lu(p, aLire) : p);
        });
      }
      const zoneBanque = el('div', { classe: 'trous-banque' });
      function dessinerBanque() {
        if (!banque) return;
        zoneBanque.innerHTML = '';
        zoneBanque.appendChild(el('div', { classe: 'act-aide', texte: 'Mots proposés : touche un trou, puis touche un mot.' }));
        const ligne = el('div', { classe: 'trous-mots' });
        banque.forEach(m => {
          const utilise = mots.indexOf(m) >= 0;
          ligne.appendChild(el('span', { classe: 'mot-ligne' }, [ecoute(m), el('button', { type: 'button', classe: 'mot' + (utilise ? ' mot-utilise' : ''), onclick: () => {
            mots[choisi] = m;
            const suivant = mots.findIndex(x => !x); if (suivant >= 0) choisi = suivant;
            dessinerTexte(); dessinerBanque();
          } }, [m])]));
        });
        zoneBanque.appendChild(ligne);
      }
      dessinerTexte();
      zone.appendChild(texte);
      if (banque) { dessinerBanque(); zone.appendChild(zoneBanque); }
      zone.appendChild(el('div', { classe: 'act-ligne' }, [el('button', { classe: 'bouton-principal', type: 'button', onclick: () => {
        if (!mots.some(m => String(m || '').trim())) return;
        envoyer({ mots: mots.map(m => String(m || '').trim()), verifie: true, essais: ((rep && rep.essais) || 0) + 1 });
      } }, ['Je vérifie'])]));
      if (verifie) {
        const c = TYPES.trous.corriger(act, rep);
        retourCorrection(zone, c.statut === 'juste', 'Bravo, c’est juste !' + (act.explication ? ' ' + act.explication : ''),
          c.bonnes + ' sur ' + c.total + ' juste(s). Corrige les cases orange, puis vérifie encore.', rep, envoyer);
        if (rep.vu && c.statut !== 'juste') zone.appendChild(el('p', { classe: 'act-retour ok', texte: 'La réponse : ' + plat(String(act.trous).replace(/\[\[([^\]]*)\]\]/g, (m, a) => a.split('|')[0])).replace(/\n/g, ' ') }));
      }
    },
    corriger(act, rep) {
      if (!rep) return { statut: 'faux' };
      if (!rep.verifie) return { statut: 'en_cours' };
      const att = trousDe(act), m = rep.mots || [];
      let bonnes = 0; att.forEach((a, k) => { if (pareil(m[k] || '', a)) bonnes++; });
      return { statut: bonnes === att.length ? 'juste' : bonnes > 0 ? 'partiel' : 'faux', bonnes, total: att.length };
    },
    resumer(act, rep) { return rep ? (rep.mots || []).map(m => m || '…').join(' / ') : '—'; },
    texteALire(act) { return lectureEntete(act).concat([plat(act.trous)], act.banque ? ['Mots proposés : ' + melanger(act.banque, act.id).join(', ')] : []).filter(Boolean).join('. '); }
  };

  /* --- Tableau à compléter : cases données, cases à écrire (le professeur valide), cases à choisir --- */
  // act.colonnes : en-têtes ; act.lignes : [cellule, ...] ; cellule = texte donné | { attendu } (à écrire) | { options, bonne } (à choisir)
  const libres = act => { const t = []; act.lignes.forEach((l, i) => l.forEach((c, j) => { if (c && typeof c === 'object' && !c.options) t.push(i + '-' + j); })); return t; };
  const aChoisir = act => { const t = []; act.lignes.forEach((l, i) => l.forEach((c, j) => { if (c && typeof c === 'object' && c.options) t.push(i + '-' + j); })); return t; };
  const celluleDe = (act, cle) => { const p = cle.split('-'); return act.lignes[+p[0]][+p[1]]; };
  TYPES.tableau = {
    nom: 'Tableau à compléter',
    aValider: act => libres(act).length > 0,
    afficher(act, zone, etat, envoyer) {
      zone.appendChild(entete(act));
      const rep = etat.reponse, verifie = !!(rep && rep.verifie);
      const valeurs = Object.assign({}, (rep && rep.cellules) || {});
      const t = el('table', { classe: 'act-tableau' });
      if (act.colonnes) t.appendChild(el('tr', { classe: 'tete-colonnes' }, act.colonnes.map(h => riche('th', {}, h))));
      act.lignes.forEach((l, i) => {
        const tr = el('tr');
        l.forEach((c, j) => {
          const cle = i + '-' + j;
          if (c == null || typeof c !== 'object') { tr.appendChild(ecouteDans(riche(j === 0 ? 'th' : 'td', { classe: j === 0 ? 'ligne-titre' : 'donne' }, c == null ? '' : c), c == null ? '' : c)); return; }
          const td = el('td', { classe: 'a-remplir' });
          if (c.options) {
            const liste = el('div', { classe: 'act-choix serre' });
            c.options.forEach(o => {
              const pris = valeurs[cle] === o;
              let classe = 'choix petit-choix' + (pris ? ' choix-pris' : '');
              if (verifie && pris) classe += o === c.bonne ? ' choix-juste' : ' choix-faux';
              if (rep && rep.vu && o === c.bonne && !pris) classe += ' choix-manque';
              const b = el('button', { type: 'button', classe }, [riche('span', {}, o)]);
              b.onclick = () => { valeurs[cle] = o; liste.querySelectorAll('.choix').forEach(x => x.classList.remove('choix-pris', 'choix-juste', 'choix-faux')); b.classList.add('choix-pris'); };
              liste.appendChild(el('div', { classe: 'choix-ligne' }, [ecoute(o), b]));
            });
            td.appendChild(liste);
          } else {
            const ta = el('textarea', { classe: 'act-texte cellule', rows: '2', 'aria-label': (act.colonnes ? plat(act.colonnes[j]) + ' : ' : '') + plat(l[0]) });
            ta.value = valeurs[cle] || '';
            ta.oninput = () => { valeurs[cle] = ta.value; if (etat.brouillon) etat.brouillon(Object.keys(valeurs).map(k => valeurs[k]).filter(Boolean).join(' · ')); };
            td.appendChild(ta);
          }
          tr.appendChild(td);
        });
        t.appendChild(tr);
      });
      zone.appendChild(el('div', { classe: 'act-tableau-cadre' }, [t]));
      const ecrire = libres(act).length > 0;
      zone.appendChild(el('div', { classe: 'act-ligne' }, [el('button', { classe: 'bouton-principal', type: 'button', onclick: () => {
        const propre = {}; Object.keys(valeurs).forEach(k => { const v = String(valeurs[k] || '').trim(); if (v) propre[k] = v; });
        if (!Object.keys(propre).length) return;
        envoyer({ cellules: propre, verifie: true, essais: ((rep && rep.essais) || 0) + 1 });
      } }, [ecrire ? 'J’envoie mon tableau' : 'Je vérifie'])]));
      if (verifie) {
        const c = TYPES.tableau.corriger(act, rep, etat.validation);
        if (ecrire) retourValidation(zone, etat);
        else retourCorrection(zone, c.statut === 'juste', 'Bravo, tout est juste !', rep.vu ? 'Les bonnes réponses sont entourées en vert.' : c.bonnes + ' sur ' + c.total + ' juste(s). Change les cases orange, puis vérifie encore.', rep, envoyer);
      }
    },
    corriger(act, rep, validation) {
      if (!rep) return { statut: 'faux' };
      const ch = aChoisir(act), lib = libres(act), v = rep.cellules || {};
      let bonnes = 0; ch.forEach(k => { if (v[k] === celluleDe(act, k).bonne) bonnes++; });
      if (lib.length) {
        if (validation === 'ok') return { statut: bonnes === ch.length ? 'juste' : 'partiel' };
        if (validation === 'refaire') return { statut: 'partiel' };
        return { statut: 'a_valider' };
      }
      if (!rep.verifie) return { statut: 'en_cours' };
      return { statut: bonnes === ch.length ? 'juste' : bonnes > 0 ? 'partiel' : 'faux', bonnes, total: ch.length };
    },
    resumer(act, rep) {
      if (!rep) return '—';
      const v = rep.cellules || {};
      return act.lignes.map((l, i) => l.map((c, j) => (c && typeof c === 'object') ? (v[i + '-' + j] || '…') : null).filter(x => x != null).join(' · ')).filter(Boolean).join(' | ');
    },
    texteALire(act) {
      const lignes = act.lignes.map(l => l.map(c => c == null ? '' : typeof c !== 'object' ? plat(c) : c.options ? 'au choix : ' + c.options.map(plat).join(', ou ') : 'à compléter').join(' : '));
      return lectureEntete(act).concat(act.colonnes ? ['Colonnes : ' + act.colonnes.map(plat).join(', ')] : [], lignes).filter(Boolean).join('. ');
    }
  };

  /* --- Classer : glisser chaque étiquette dans la bonne case (tri, processus) --- */
  function afficherClasser(act, zone, etat, envoyer, enChaine) {
    zone.appendChild(entete(act));
    const placements = Object.assign({}, (etat.reponse && etat.reponse.placements) || {});
    const verifie = !!(etat.reponse && etat.reponse.verifie);
    let choisi = null;

    const aide = el('p', { classe: 'act-aide', texte: 'Fais glisser chaque étiquette dans sa case. Ou touche une étiquette, puis touche la case.' });
    zone.appendChild(aide);

    const reserve = el('div', { classe: 'classer-reserve', 'data-case': '' });
    const cases = el('div', { classe: 'classer-cases' + (enChaine ? ' en-chaine' : '') });
    const zonesParId = {};
    act.cases.forEach((c, i) => {
      if (enChaine && i > 0) cases.appendChild(el('div', { classe: 'chaine-fleche', 'aria-hidden': 'true', texte: c.lien || '→' }));
      const z = el('div', { classe: 'classer-case', 'data-case': c.id, style: c.couleur ? '--case:' + c.couleur : '' }, [
        el('div', { classe: 'case-titre' }, [ecoute(c.nom), ' ', c.nom])
      ]);
      if (c.aide) z.appendChild(el('div', { classe: 'case-aide', texte: c.aide }));
      z.appendChild(el('div', { classe: 'case-contenu' }));
      z.addEventListener('click', () => { if (choisi) { deposer(choisi, c.id); } });
      // [04/12/2026] au clavier : Tab jusqu'à la case, Entrée ou Espace pose l'étiquette choisie
      z.tabIndex = 0; z.setAttribute('role', 'button'); z.setAttribute('aria-label', 'Case ' + c.nom + ' : y poser l’étiquette choisie');
      z.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target === z) { ev.preventDefault(); if (choisi) { deposer(choisi, c.id); z.focus(); } } });
      zonesParId[c.id] = z;
      cases.appendChild(z);
    });
    reserve.addEventListener('click', ev => { if (choisi && ev.target === reserve) deposer(choisi, ''); });

    function etiquette(item) {
      const b = el('button', { classe: 'etiquette', type: 'button', 'data-item': item.id }, [item.texte]);
      if (verifie && placements[item.id]) b.classList.add(placements[item.id] === item.case ? 'etiquette-juste' : 'etiquette-fausse');
      if (choisi === item.id) b.classList.add('etiquette-choisie');
      b.addEventListener('click', ev => {
        ev.stopPropagation();
        if (choisi === item.id) { choisi = null; } else { choisi = item.id; }
        dessiner();
        const meme = zone.querySelector('[data-item="' + item.id + '"]'); if (meme) meme.focus();
      });
      activerGlisser(b, item.id);
      return el('span', { classe: 'etiquette-ligne' }, [ecoute(item.texte), b]);
    }

    function activerGlisser(b, itemId) {
      let fantome = null, depart = null, bouge = false;
      b.addEventListener('pointerdown', ev => {
        if (ev.button !== undefined && ev.button !== 0) return;
        depart = { x: ev.clientX, y: ev.clientY }; bouge = false;
        b.setPointerCapture && b.setPointerCapture(ev.pointerId);
      });
      b.addEventListener('pointermove', ev => {
        if (!depart) return;
        if (!bouge && Math.hypot(ev.clientX - depart.x, ev.clientY - depart.y) < 8) return;
        if (!bouge) {
          bouge = true;
          fantome = b.cloneNode(true); fantome.classList.add('etiquette-fantome');
          fantome.style.width = b.getBoundingClientRect().width + 'px';
          document.body.appendChild(fantome);
        }
        fantome.style.left = (ev.clientX - 20) + 'px'; fantome.style.top = (ev.clientY - 20) + 'px';
        document.querySelectorAll('.classer-case').forEach(z => z.classList.remove('survol'));
        const sous = zoneSous(ev.clientX, ev.clientY); if (sous) sous.classList.add('survol');
      });
      const fin = ev => {
        if (!depart) return;
        const etaitBouge = bouge; depart = null; bouge = false;
        if (fantome) { fantome.remove(); fantome = null; }
        document.querySelectorAll('.classer-case').forEach(z => z.classList.remove('survol'));
        if (etaitBouge) {
          const sous = zoneSous(ev.clientX, ev.clientY);
          if (sous) deposer(itemId, sous.getAttribute('data-case'));
          b.dataset.ignorerClic = '1'; setTimeout(() => { delete b.dataset.ignorerClic; }, 50);
        }
      };
      b.addEventListener('pointerup', fin);
      b.addEventListener('pointercancel', fin);
      b.addEventListener('click', ev => { if (b.dataset.ignorerClic) { ev.stopImmediatePropagation(); } }, true);
    }

    function zoneSous(x, y) {
      const n = document.elementFromPoint(x, y);
      if (!n) return null;
      const z = n.closest('.classer-case, .classer-reserve');
      return z && zone.contains(z) ? z : null;
    }

    function deposer(itemId, caseId) {
      choisi = null;
      if (caseId) placements[itemId] = caseId; else delete placements[itemId];
      envoyer({ placements: Object.assign({}, placements), verifie: false });
    }

    function dessiner() {
      reserve.innerHTML = '';
      Object.values(zonesParId).forEach(z => { z.querySelector('.case-contenu').innerHTML = ''; });
      act.items.forEach(item => {
        const e = etiquette(item);
        const ou = placements[item.id];
        if (ou && zonesParId[ou]) zonesParId[ou].querySelector('.case-contenu').appendChild(e);
        else reserve.appendChild(e);
      });
      if (!reserve.children.length) reserve.appendChild(el('span', { classe: 'reserve-vide', texte: 'Toutes les étiquettes sont placées.' }));
      Object.values(zonesParId).forEach(z => z.classList.toggle('cible', !!choisi));
    }

    zone.appendChild(reserve);
    zone.appendChild(cases);
    dessiner();

    const nbPlaces = Object.keys(placements).length;
    const ligne = el('div', { classe: 'act-ligne' });
    ligne.appendChild(el('button', { classe: 'bouton-principal', type: 'button',
      onclick: () => envoyer({ placements: Object.assign({}, placements), verifie: true }) }, ['Je vérifie']));
    if (nbPlaces < act.items.length) ligne.lastChild.setAttribute('disabled', 'disabled'); else ligne.lastChild.removeAttribute('disabled');
    zone.appendChild(ligne);
    if (verifie) {
      const c = corrigerClasser(act, etat.reponse);
      zone.appendChild(el('p', { classe: 'act-retour ' + (c.statut === 'juste' ? 'ok' : 'ko'),
        texte: c.statut === 'juste' ? 'Bravo, tout est bien placé !' + (act.explication ? ' ' + act.explication : '') : c.bonnes + ' sur ' + c.total + ' bien placées. Déplace les étiquettes orange, puis vérifie encore.' }));
    }
  }

  function corrigerClasser(act, rep) {
    const p = (rep && rep.placements) || {};
    let bonnes = 0;
    act.items.forEach(it => { if (p[it.id] === it.case) bonnes++; });
    const total = act.items.length;
    const nbPlaces = Object.keys(p).length;
    let statut = 'faux';
    if (!rep || nbPlaces === 0) statut = 'faux';
    else if (bonnes === total) statut = 'juste';
    else if (!rep.verifie) statut = 'en_cours';
    else statut = bonnes > 0 ? 'partiel' : 'faux';
    return { statut, bonnes, total };
  }

  TYPES.classer = {
    nom: 'Trier',
    afficher(act, zone, etat, envoyer) { afficherClasser(act, zone, etat, envoyer, false); },
    corriger: corrigerClasser,
    resumer(act, rep) { const c = corrigerClasser(act, rep); return c.bonnes + '/' + c.total; },
    texteALire(act) { return lectureEntete(act).concat(['Les cases : ' + act.cases.map(c => c.nom).join(', '), 'Les étiquettes : ' + act.items.map(i => i.texte).join('. ')]).filter(Boolean).join('. '); }
  };

  /* --- Processus d'apparition du dommage : même moteur, cases en chaîne --- */
  TYPES.processus = {
    nom: 'Processus d’apparition du dommage',
    afficher(act, zone, etat, envoyer) { afficherClasser(act, zone, etat, envoyer, true); },
    corriger: corrigerClasser,
    resumer(act, rep) { const c = corrigerClasser(act, rep); return c.bonnes + '/' + c.total; },
    texteALire: (act) => TYPES.classer.texteALire(act)
  };

  /* ---------- Niveaux ---------- */
  const NIVEAUX = { standard: 'Standard', adapte: 'Adapté', essentiel: 'Essentiel' };
  // L'activité vue à un niveau : la variante du niveau (l'Essentiel reprend l'Adapté s'il n'a pas la sienne).
  function resoudre(act, niveau) {
    if (!act || !act.variantes) return act;
    const v = act.variantes[niveau] || (niveau === 'essentiel' ? act.variantes.adapte : null);
    const r = Object.assign({}, act, v || {});
    delete r.variantes; r.id = act.id;
    return r;
  }
  // Statut et résumé d'une réponse, au niveau où elle a été donnée.
  function statut(act, rep, validation) {
    const a = resoudre(act, rep && rep.n);
    const t = TYPES[a.type];
    try { return t ? t.corriger(a, rep, validation) : { statut: 'fait' }; } catch (e) { return { statut: 'faux' }; }
  }
  function resumer(act, rep) {
    const a = resoudre(act, rep && rep.n);
    try { return TYPES[a.type].resumer(a, rep); } catch (e) { return '—'; }
  }
  // [04/12/2026] La correction d'une activité, au niveau de l'élève (le professeur la fait apparaître).
  function correction(a) {
    if (!a) return '';
    const sansCrochets = t => plat(String(t).replace(/\[\[([^\]]*)\]\]/g, (m, x) => x.split('|')[0]));
    switch (a.type) {
      case 'courte': return a.attendu || '';
      case 'qcm': return a.choix && a.choix[a.bonne] != null ? plat(a.choix[a.bonne]) : '';
      case 'cocher': return (a.items || []).filter(i => i.juste).map(i => plat(i.texte)).join(' ; ');
      case 'trous': return sansCrochets(a.trous);
      case 'tableau': return (a.lignes || []).map(l => l.map(c => c == null ? '' : typeof c === 'string' ? plat(c) : c.attendu || c.bonne || '').filter(Boolean).join(' : ')).join('\n');
      case 'classer': case 'processus': return (a.cases || []).map(c => c.nom + ' : ' + (a.items || []).filter(i => i.case === c.id).map(i => i.texte).join(' ; ')).join('\n');
      default: return '';
    }
  }
  // [04/12/2026] Une validation du professeur ne vaut que pour la réponse qu'il a lue : {v, le} ; une réponse renvoyée repasse « à lire ».
  // (ancienne forme : simple texte « ok » / « refaire », gardée telle quelle)
  function validationPour(validations, id, rep) {
    const v = (validations || {})[id];
    if (!v) return undefined;
    if (typeof v === 'string') return v;
    return rep && v.le === rep.le ? v.v : undefined;
  }
  const aValider = a => !!(TYPES[a.type] && TYPES[a.type].aValider && TYPES[a.type].aValider(a));

  global.MapseDirect = global.MapseDirect || {};
  Object.assign(global.MapseDirect, { types: TYPES, el, riche, plat, parler, lecteur, correction, ecoute, NIVEAUX, resoudre, statut, resumer, aValider, validationPour });
})(window);
