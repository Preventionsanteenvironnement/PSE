/* ecoute-continue.js — écoute continue d'un cours autonome (mapse.fr), pour un élève aveugle.
   Le cours reste affiché comme pour les autres (l'AESH le voit) ; ce mode ajoute seulement :
   - une lecture à voix haute de tout le cours, élément après élément ;
   - au clavier : Espace = lire / pause ; flèches = avancer ou revenir, et passer d'une proposition à l'autre ; Entrée = valider ;
   - pour chaque réponse, des propositions à choisir (window.ECOUTE_PROPOSITIONS pour les cases à écrire).
   Pas de micro, pas d'essai, rien d'envoyé : tout reste sur l'appareil. À charger APRÈS cours-autonome.js. */
(function () {
  'use strict';
  var C = window.COURS;
  if (!C || !('speechSynthesis' in window)) return;
  var synth = window.speechSynthesis;
  var PROPS = window.ECOUTE_PROPOSITIONS || {};
  var MEM = 'pse-ecoute-' + C.slug;
  var LETTRES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function lireMem() { try { return JSON.parse(localStorage.getItem(MEM)) || {}; } catch (e) { return {}; } }
  function ecrireMem(o) { try { localStorage.setItem(MEM, JSON.stringify(o)); } catch (e) { /* stockage refusé */ } }
  function propre(t) { return String(t || '').replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim(); }
  function texteDe(el) {
    if (!el) return '';
    var c = el.cloneNode(true);
    c.querySelectorAll('.actions, details, figure, .sr, script, style, [hidden], .no-ecoute, .acc-emo, .acc-barres, .ecoute-btn, button.audio, button.zoom, button[data-loupe]').forEach(function (x) { x.remove(); });
    c.querySelectorAll('h1, h2, h3, h4, .surtitre, .num, .theme, .acc-nom').forEach(function (x) { x.appendChild(document.createTextNode('. ')); });
    c.querySelectorAll('div, p, li, dt, dd, tr, td, th, br').forEach(function (x) { x.appendChild(document.createTextNode(' ')); });
    return propre(c.textContent).replace(/\s+([.,;:])/g, '$1').replace(/([.:;!?])\.\s/g, '$1 ').replace(/\.\s*\./g, '.');
  }
  function visible(el) { return !!el && !el.closest('[hidden]') && el.getClientRects().length > 0; }

  /* ───────────── voix ───────────── */
  var voix = null;
  function choisirVoix() {
    var fr = synth.getVoices().filter(function (v) { return /^fr/i.test(v.lang); });
    var reg = {}; try { reg = JSON.parse(localStorage.getItem('pse-cours-reglages')) || {}; } catch (e) { /* rien */ }
    voix = fr.filter(function (v) { return v.name === reg.voix; })[0] ||
      fr.filter(function (v) { return /Thomas|Amélie|Amelie|Audrey|Marie|Google/i.test(v.name); })[0] || fr[0] || null;
  }
  choisirVoix();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', choisirVoix);
  function vitesse() { try { return parseFloat((JSON.parse(localStorage.getItem('pse-cours-reglages')) || {}).vitesse) || 1; } catch (e) { return 1; } }
  function decouper(t) {
    var out = [];
    (String(t).match(/[^.!?;:]+[.!?;:]*/g) || []).forEach(function (p) {
      p = p.trim(); if (!p) return;
      while (p.length > 220) { var i = p.lastIndexOf(',', 220); if (i < 60) i = p.lastIndexOf(' ', 220); if (i < 60) i = 220; out.push(p.slice(0, i + 1)); p = p.slice(i + 1).trim(); }
      if (p) out.push(p);
    });
    return out;
  }
  function oral(t) {
    return String(t).replace(/\bDOC\.\s*/g, 'Document ').replace(/(\d)\.(\d)/g, '$1 point $2').replace(/(\d)\s(\d{3})/g, '$1$2').replace(/€/g, ' euros').replace(/%/g, ' pour cent').replace(/×/g, ' fois ')
      .replace(/\bkg\b/g, 'kilos').replace(/\bCPAM\b/g, 'C P A M').replace(/\bMSA\b/g, 'M S A').replace(/\bAESH\b/g, 'A E S H').replace(/–|—/g, ', ');
  }
  /* lecture : une file de phrases ; « pause » arrête et garde la place */
  var L = { segs: [], i: 0, jeton: 0, fin: null, enCours: false };
  function dire(textes, fin) {
    synth.cancel();
    L.jeton++; L.segs = []; L.i = 0; L.fin = fin || null; L.enCours = true;
    (Array.isArray(textes) ? textes : [textes]).forEach(function (t) { decouper(oral(t)).forEach(function (s) { L.segs.push(s); }); });
    suite(L.jeton);
  }
  function suite(j) {
    if (j !== L.jeton || !L.enCours) return;
    if (L.i >= L.segs.length) { L.enCours = false; var f = L.fin; L.fin = null; if (f) f(); return; }
    var u = new SpeechSynthesisUtterance(L.segs[L.i]);
    u.lang = 'fr-FR'; if (voix) u.voice = voix; u.rate = vitesse();
    u.onend = function () { if (j !== L.jeton) return; L.i++; suite(j); };
    u.onerror = function (e) { if (j !== L.jeton || (e && /interrupted|canceled/.test(e.error))) return; L.i++; suite(j); };
    synth.speak(u);
  }
  function pause() { L.jeton++; L.enCours = false; synth.cancel(); }
  function reprendre() { if (L.i < L.segs.length) { L.enCours = true; L.jeton++; suite(L.jeton); return true; } return false; }

  /* ───────────── les étapes du cours ───────────── */
  var etapes = [], pos = 0, actif = false, enPause = false;

  function etapeTexte(el, t) { if (t) etapes.push({ type: 'texte', el: el, t: t }); }
  function champsDe(zone, qid) {
    /* les réponses d'une question, dans l'ordre d'affichage */
    var vus = {}, out = [];
    zone.querySelectorAll('input, select, textarea').forEach(function (inp) {
      if (!visible(inp) || inp.disabled) return;
      if (inp.type === 'radio' || inp.type === 'checkbox') {
        if (vus[inp.name]) return; vus[inp.name] = 1;
        var groupe = [].slice.call(zone.querySelectorAll('input[name="' + CSS.escape(inp.name) + '"]'));
        out.push({ type: 'champ', sorte: inp.type, el: inp.closest('[role=group]') || inp.closest('.item') || inp.parentNode, groupe: groupe, qid: qid });
      } else if (inp.tagName === 'SELECT') {
        out.push({ type: 'champ', sorte: 'select', el: inp, qid: qid });
      } else if (inp.type === 'text' || inp.tagName === 'TEXTAREA') {
        out.push({ type: 'champ', sorte: 'ecrit', el: inp, qid: qid });
      }
    });
    return out;
  }
  function intituleChamp(ch) {
    var el = ch.el;
    if (ch.sorte === 'select') {
      var w = el.closest('.item'); if (w && w.getAttribute('data-oral')) return w.getAttribute('data-oral');
    }
    if (ch.sorte === 'radio' || ch.sorte === 'checkbox') {
      var it = el.closest('.item'); var en = it && it.querySelector('.enonce');
      return en && !el.closest('.q') ? texteDe(en) : '';
    }
    var lab = el.getAttribute('aria-label') || (el.id && document.querySelector('label[for="' + CSS.escape(el.id) + '"]') || {}).textContent || '';
    return propre(lab).replace(/\s—\s/g, ', ');
  }
  function construire() {
    var ancien = etapes[pos] && etapes[pos].el;
    etapes = [];
    var main = document.getElementById('contenu');
    var h = main.querySelector('header.cours');
    if (h) etapeTexte(h, 'Cours. ' + texteDe(h));
    main.querySelectorAll('section.seance').forEach(function (s) {
      [].forEach.call(s.children, function (b) {
        if (!visible(b)) return;
        var cl = b.classList;
        if (cl.contains('seance-tete')) { etapeTexte(b, texteDe(b)); return; }
        if (cl.contains('bandeau') || cl.contains('chapeau')) { etapeTexte(b, texteDe(b)); return; }
        if (b.tagName === 'ARTICLE' || (cl.contains('carte') && !cl.contains('eval') && !cl.contains('notions') && !b.querySelector('.q'))) {
          var parts = [];
          var et = b.querySelector('.etiq'); if (et) parts.push(texteDe(et) + '.');
          b.querySelectorAll('.corps').forEach(function (c) { var t = texteDe(c); if (t) parts.push(t); });
          b.querySelectorAll('tr[data-oral]').forEach(function (tr) { parts.push(tr.getAttribute('data-oral')); });
          b.querySelectorAll('figure').forEach(function (f) { var d = f.querySelector('figcaption p'); if (d) parts.push('Description de l’image : ' + propre(d.textContent)); });
          var src = b.querySelector('.src'); if (src) parts.push(texteDe(src));
          etapeTexte(b, parts.join(' '));
          return;
        }
        if (cl.contains('notions')) {
          var n = ['Notions à retenir.'];
          b.querySelectorAll('dl > div').forEach(function (d) { n.push(texteDe(d.querySelector('dt')) + ' : ' + texteDe(d.querySelector('dd'))); });
          etapeTexte(b, n.join(' '));
          return;
        }
        if (cl.contains('eval')) {
          var et2 = b.querySelector('.etiq'); if (et2) etapeTexte(et2, texteDe(et2) + '.');
          b.querySelectorAll('.item[data-item]').forEach(function (it) {
            if (!visible(it)) return;
            etapes.push({ type: 'texte', el: it, t: texteDe(it.querySelector('.enonce')), suite: true });
            champsDe(it, null).forEach(function (ch) { ch.item = it; ch.verif = it.querySelector('[data-verif-item]'); etapes.push(ch); });
          });
          return;
        }
        var q = cl.contains('q') ? b : b.querySelector('.q');
        if (q) {
          var tete = texteDe(q.querySelector('.q-num'));
          etapes.push({ type: 'texte', el: q, t: tete + '. ' + texteDe(q.querySelector('.q-txt')), suite: true });
          var champs = champsDe(q.querySelector('.saisie') || q, q.id);
          /* les blancs d'un texte à trous sont dans l'énoncé */
          q.querySelectorAll('.q-txt input[type=text]').forEach(function (inp) { if (visible(inp)) champs.unshift({ type: 'champ', sorte: 'ecrit', el: inp, qid: q.id }); });
          champs.forEach(function (ch, i) { ch.dernier = i === champs.length - 1; ch.verif = q.querySelector('[data-verifier]'); etapes.push(ch); });
        }
      });
    });
    etapes.push({ type: 'texte', el: main.querySelector('footer') || main, t: 'Fin du cours. Bravo, tu es allé jusqu’au bout.' });
    /* garder la place après un nouvel affichage */
    if (ancien) { var k = etapes.findIndex(function (e) { return e.el === ancien; }); if (k >= 0) pos = k; }
    if (pos >= etapes.length) pos = etapes.length - 1;
  }

  /* propositions d'une réponse */
  function propositions(ch) {
    if (ch.sorte === 'accueil') {
      return [].slice.call(ch.el.querySelectorAll('button')).filter(function (b) {
        return visible(b) && !b.classList.contains('ecoute-btn') && !/Retour|code/i.test(b.textContent);
      }).map(function (b) { return { t: texteDe(b), bouton: b }; });
    }
    if (ch.sorte === 'radio') {
      return ch.groupe.map(function (inp) { return { t: texteDe(inp.closest('label') || inp.parentNode), faire: function () { inp.checked = true; inp.dispatchEvent(new Event('change', { bubbles: true })); inp.dispatchEvent(new Event('input', { bubbles: true })); } }; });
    }
    if (ch.sorte === 'checkbox') {
      return ch.groupe.map(function (inp) { return { t: texteDe(inp.closest('label') || inp.parentNode), coche: inp }; })
        .concat([{ t: 'J’ai fini, je valide mes choix.', fini: true }]);
    }
    if (ch.sorte === 'select') {
      return [].slice.call(ch.el.options).filter(function (o) { return o.value !== ''; }).map(function (o) {
        return { t: o.textContent, faire: function () { ch.el.value = o.value; ch.el.dispatchEvent(new Event('change', { bubbles: true })); ch.el.dispatchEvent(new Event('input', { bubbles: true })); } };
      });
    }
    var p = PROPS[ch.el.id];
    if (p) {
      return p.options.map(function (t, i) { return { t: t, ecrit: (p.ecrit || [])[i] || t, bon: i === p.bonne, bonneT: p.options[p.bonne], bonneE: (p.ecrit || [])[p.bonne] || p.options[p.bonne] }; });
    }
    /* texte à trous avec « Mots proposés » */
    var q = ch.el.closest('.q');
    var m = q && texteDe(q.querySelector('.q-txt')).match(/Mots proposés\s*:\s*([^.]+)\./i);
    if (m) return m[1].split(/\s[–-]\s/).map(function (w) { return { t: w.trim(), ecrit: w.trim() }; });
    return [];
  }
  function ecrire(el, val) {
    el.value = val;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  /* ───────────── déroulé ───────────── */
  var ch = null, opts = [], sel = 0, essais = 0, fautes = {}, aides = 0;
  function marquer(el) {
    document.querySelectorAll('.ecoute-ici').forEach(function (x) { x.classList.remove('ecoute-ici'); });
    if (!el) return;
    el.classList.add('ecoute-ici');
    try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { el.scrollIntoView(); }
  }
  function memoriser() { var m = lireMem(); m.actif = actif; m.pos = pos; ecrireMem(m); }
  function aller(i, sansLire) {
    if (i < 0) { dire('Tu es au début du cours.'); return; }
    if (i >= etapes.length) { dire('Tu es à la fin du cours.'); return; }
    pos = i; enPause = false; memoriser();
    var e = etapes[pos];
    marquer(e.el);
    ch = null; opts = []; sel = 0; essais = 0;
    if (e.type === 'texte') {
      if (!sansLire) dire(e.t, function () { if (actif && !enPause) aller(pos + 1); });
      return;
    }
    ch = e; opts = propositions(e);
    if (e.sorte === 'ecrit' && e.el.value && PROPS[e.el.id]) {
      /* déjà répondu : on le dit et on propose de changer */
    }
    var intro = [];
    var p = PROPS[e.el.id];
    var nom = (p && p.dit) || e.dit || intituleChamp(e);
    if (nom) intro.push(nom);
    if (!opts.length) {
      intro.push('Cette réponse s’écrit. Demande à ton AESH de l’écrire avec toi. Flèche bas pour continuer.');
      if (!sansLire) dire(intro);
      return;
    }
    if (e.sorte === 'checkbox') intro.push('Plusieurs réponses. Entrée pour cocher ou décocher. À la fin, choisis : j’ai fini.');
    intro.push(opts.length + ' propositions.');
    opts.forEach(function (o, k) { intro.push((o.fini || o.passer ? '' : LETTRES[k] + ', ') + fin(o.t)); });
    if (aides < 3) { aides++; intro.push('Choisis avec les flèches, puis Entrée.'); }
    sel = 0;
    if (!sansLire) dire(intro, function () { marquerOpt(); });
  }
  function fin(t) { t = String(t).trim(); return /[.!?]$/.test(t) ? t : t + '.'; }
  function marquerOpt() {
    document.querySelectorAll('.ecoute-opt').forEach(function (x) { x.classList.remove('ecoute-opt'); });
    var o = opts[sel]; if (!o) return;
    var el = o.coche ? (o.coche.closest('label') || o.coche) : null;
    if (!el && ch.sorte === 'radio') el = ch.groupe[sel] && (ch.groupe[sel].closest('label') || ch.groupe[sel]);
    if (!el && ch.sorte === 'accueil') el = o.bouton;
    if (el) el.classList.add('ecoute-opt');
  }
  function annoncerOpt() {
    var o = opts[sel];
    var t = (o.fini || o.passer ? '' : LETTRES[sel] + ', ') + fin(o.t);
    if (o.coche) t += o.coche.checked ? ' Coché.' : ' Pas coché.';
    marquerOpt();
    dire(t);
  }
  function verdictPuisSuite(btn, idVerdict) {
    if (!btn) { aller(pos + 1); return; }
    btn.click();
    setTimeout(function () {
      var v = document.getElementById(idVerdict);
      var t = v ? texteDe(v) : '';
      var x = ch && ch.item ? document.getElementById(ch.item.getAttribute('data-item') + '-x') : null;
      var expl = x && visible(x) ? texteDe(x) : '';
      dire([t || 'Réponse enregistrée.', expl], function () { if (actif) aller(pos + 1); });
    }, 120);
  }
  function valider() {
    if (!ch) { aller(pos + 1); return; }
    if (!opts.length) { aller(pos + 1); return; }
    var o = opts[sel];
    if (ch.sorte === 'accueil') {
      /* l'écran d'accueil du cours : humeur, puis niveau ; chaque bouton se choisit comme une proposition */
      var titre = texteDe(document.querySelector('#accueil h2'));
      o.bouton.click();
      setTimeout(function () {
        var acc = document.getElementById('accueil');
        if (!acc || !visible(acc)) { pos = 0; construire(); pos = etapes[0] && etapes[0].sorte === 'accueil' ? 1 : 0; aller(pos); return; }
        if (texteDe(acc.querySelector('h2')) !== titre) { construire(); aller(0); return; }
        opts = propositions(ch);
        var k = opts.findIndex(function (x) { return /Continuer|Commencer/.test(x.t); });
        if (k >= 0) sel = k;
        marquerOpt();
        dire('Choisi : ' + fin(o.t) + (k >= 0 ? ' Pour continuer, appuie sur Entrée.' : ''));
      }, 250);
      return;
    }
    if (ch.sorte === 'checkbox') {
      if (!o.fini) { o.coche.click(); annoncerOpt(); return; }
      finQuestion(); return;
    }
    if (ch.sorte === 'radio' || ch.sorte === 'select') {
      o.faire();
      if (ch.item) { verdictPuisSuite(ch.verif, ch.item.getAttribute('data-item') + '-v'); return; }
      dire('Tu as choisi : ' + o.t + '.', finQuestion);
      return;
    }
    /* case à écrire : la proposition choisie s'écrit dans la case, l'AESH la voit */
    if (o.bonneT === undefined) { ecrire(ch.el, o.ecrit); dire('Tu as choisi : ' + o.t + '.', finQuestion); return; }
    if (ch.item) { ecrire(ch.el, o.ecrit); verdictPuisSuite(ch.verif, ch.item.getAttribute('data-item') + '-v'); return; }
    if (o.bon) { ecrire(ch.el, o.ecrit); if (essais) fautes[ch.qid] = 1; dire('Bonne réponse ! ' + o.t, finQuestion); return; }
    essais++;
    if (essais < 2) { dire('Ce n’est pas la bonne réponse. Essaie encore : choisis une autre proposition avec les flèches.'); return; }
    ecrire(ch.el, o.bonneE); fautes[ch.qid] = 1;
    dire('Ce n’est pas encore ça. La bonne réponse est : ' + o.bonneT, finQuestion);
  }
  function finQuestion() {
    if (!actif) return;
    if (ch && ch.dernier && ch.verif) { verdictPuisSuite(ch.verif, ch.qid + '-v'); return; }
    if (ch && ch.dernier && ch.qid && PROPS[ch.el.id]) {
      /* question sans « Vérifier » : on la compte dans la progression, juste ou à revoir */
      var b = document.querySelector('[data-q2="' + CSS.escape(ch.qid) + '"][data-pos="' + (fautes[ch.qid] ? 'revoir' : 'juste') + '"]');
      if (b && b.getAttribute('aria-pressed') !== 'true') b.click();
      delete fautes[ch.qid];
    }
    aller(pos + 1);
  }

  /* ───────────── clavier ───────────── */
  document.addEventListener('keydown', function (ev) {
    if (!actif || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var k = ev.key, fait = true;
    if (enConsigne && /^(Enter|ArrowRight|ArrowDown)$/.test(k)) {
      enConsigne = false; pause(); aller(pos); ev.preventDefault(); ev.stopImmediatePropagation(); return;
    }
    if (k === ' ' || k === 'Spacebar') {
      if (L.enCours) { pause(); enPause = true; }
      else {
        enPause = false;
        if (!reprendre()) {
          if (L.fin) { var f = L.fin; L.fin = null; f(); }
          else if (etapes[pos] && etapes[pos].type === 'texte') aller(pos + 1); else aller(pos);
        }
      }
    } else if (k === 'ArrowDown') { pause(); aller(pos + 1); }
    else if (k === 'ArrowUp') { pause(); aller(revenir()); }
    else if (k === 'ArrowRight') {
      pause();
      if (ch && opts.length) { sel = (sel + 1) % opts.length; annoncerOpt(); } else aller(pos + 1);
    } else if (k === 'ArrowLeft') {
      pause();
      if (ch && opts.length) { sel = (sel - 1 + opts.length) % opts.length; annoncerOpt(); } else aller(revenir());
    } else if (k === 'Enter') { pause(); valider(); }
    else fait = false;
    if (fait) { ev.preventDefault(); ev.stopImmediatePropagation(); }
  }, true);
  /* revenir : au début de la question en cours plutôt qu'à la case d'avant */
  function revenir() { return pos - 1; }

  /* ───────────── bouton et mise en route ───────────── */
  var style = document.createElement('style');
  style.textContent = '.ecoute-ici{outline:4px solid #e65100!important;outline-offset:4px;border-radius:6px}' +
    '.ecoute-opt{outline:3px dashed #e65100!important;outline-offset:2px}' +
    '.ecoute-btn{font:inherit;font-weight:700;border:2px solid #e65100;color:#e65100;background:#fff;border-radius:.5rem;padding:.35rem .7rem;cursor:pointer}' +
    '.ecoute-btn[aria-pressed=true]{background:#e65100;color:#fff}' +
    '.ecoute-bandeau{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#e65100;color:#fff;font-weight:700;text-align:center;padding:.5rem 1rem;font-size:1rem}' +
    '@media print{.ecoute-btn,.ecoute-bandeau{display:none!important}}';
  document.head.appendChild(style);
  var bandeau = null, boutons = [];
  function majBoutons() {
    boutons.forEach(function (b) { b.setAttribute('aria-pressed', actif ? 'true' : 'false'); b.textContent = actif ? '🎧 Arrêter l’écoute continue' : '🎧 Écoute continue'; });
    if (actif && !bandeau) {
      bandeau = document.createElement('div'); bandeau.className = 'ecoute-bandeau no-print'; bandeau.setAttribute('aria-hidden', 'true');
      bandeau.textContent = 'Écoute continue : Espace = lire / pause · Flèches = avancer, revenir, choisir · Entrée = valider';
      document.body.appendChild(bandeau);
    } else if (!actif && bandeau) { bandeau.remove(); bandeau = null; }
  }
  var CONSIGNE_COURTE = 'Écoute continue.';
  var CONSIGNE = 'Écoute continue. Pour passer les règles, appuie sur Entrée. Espace pour lire ou faire pause. Flèche droite ou flèche bas pour avancer ; flèche gauche ou flèche haut pour revenir. ' +
    'Pour répondre, tu entends des propositions : passe de l’une à l’autre avec les flèches gauche et droite, et appuie sur Entrée pour valider. Flèche bas pour passer une question.';
  /* l'écran d'accueil du cours (humeur, niveau) ne s'impose pas : on le passe, le niveau reste celui affiché */
  function passerAccueil(fin, n) {
    n = n || 0;
    var acc = document.getElementById('accueil');
    if (!acc || !visible(acc) || n > 4) { construire(); if (fin) fin(); return; }
    var b = [].slice.call(acc.querySelectorAll('button')).filter(function (x) { return visible(x) && /^\s*(Passer|Commencer|Continuer)/.test(x.textContent); });
    var go = b.filter(function (x) { return /Passer/.test(x.textContent); })[0] || b.filter(function (x) { return /Commencer/.test(x.textContent); })[0] || b[0];
    if (!go) { construire(); if (fin) fin(); return; }
    go.click();
    setTimeout(function () { passerAccueil(fin, n + 1); }, 200);
  }
  var enConsigne = false;
  function consigne(reprise) {
    var m = lireMem();
    /* aucune explication imposée : le cours commence tout de suite (règle de Brahim, 02/12/2026) */
    m.actif = actif; m.pos = pos; ecrireMem(m);
    return [reprise ? 'Tu reprends là où tu t’étais arrêté.' : ''];
  }
  function demarrer() {
    actif = true; majBoutons();
    passerAccueil(function () {
      var m = lireMem(); if (typeof m.pos === 'number' && m.pos > 0 && m.pos < etapes.length) pos = m.pos; else pos = 0;
      memoriser();
      enConsigne = true;
      dire(consigne(pos > 0), function () { enConsigne = false; if (actif) aller(pos); });
    });
  }
  function arreterMode() {
    pause(); actif = false; ch = null; majBoutons(); memoriser();
    document.querySelectorAll('.ecoute-ici,.ecoute-opt').forEach(function (x) { x.classList.remove('ecoute-ici', 'ecoute-opt'); });
    var u = new SpeechSynthesisUtterance('Écoute continue arrêtée.'); u.lang = 'fr-FR'; if (voix) u.voice = voix; synth.speak(u);
  }
  function bouton() {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ecoute-btn no-print'; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function (ev) { ev.stopPropagation(); if (actif) arreterMode(); else demarrer(); b.blur(); });
    boutons.push(b); return b;
  }
  function poser() {
    var r = document.querySelector('.barre .rangee');
    if (r && !r.querySelector('.ecoute-btn')) r.appendChild(bouton());
    var acc = document.querySelector('#accueil .acc-carte');
    if (acc && !acc.querySelector('.ecoute-btn')) { var b = bouton(); b.style.marginTop = '.8rem'; acc.appendChild(b); }
    majBoutons();
  }
  poser();
  /* le moteur peut redessiner le cours (changement de niveau) : on suit */
  var minut = null;
  new MutationObserver(function () {
    poser();
    if (!actif) return;
    clearTimeout(minut); minut = setTimeout(function () { var e = etapes[pos]; if (!e || !document.body.contains(e.el)) { construire(); } }, 300);
  }).observe(document.getElementById('contenu'), { childList: true, subtree: false });
  /* si l'écoute était active à la dernière visite : prête, elle démarre à la première touche Espace */
  if (lireMem().actif) {
    actif = true; majBoutons();
    setTimeout(function () {
      passerAccueil(function () {
        var m0 = lireMem(); pos = (typeof m0.pos === 'number' && m0.pos < etapes.length) ? m0.pos : 0;
        marquer(etapes[pos] && etapes[pos].el);
        L.segs = []; consigne(pos > 0).forEach(function (t) { decouper(oral(t)).forEach(function (x) { L.segs.push(x); }); }); L.i = 0;
        enConsigne = true;
        L.fin = function () { enConsigne = false; if (actif) aller(pos); };
      });
    }, 300);
  }
})();
