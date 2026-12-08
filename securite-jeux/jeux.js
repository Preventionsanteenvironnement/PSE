'use strict';
/* La sécurité au travail — jeux (mapse.fr), règle de Brahim du 08/12/2026.
   Mots, images et définitions : ceux de « Lire et écrire pas à pas » (francais-pas-a-pas/pse/<module>-data.js),
   donc ceux des cours. Rien n'est inventé ici.
   Écran épuré : consigne courte + 🔊 (jamais automatique sauf réglage), jamais bloqué (« Voir la correction »),
   accents exigés, étoiles qui s'allument, médaille quand la série est parfaite. */
(function () {
  const MODULES = [
    { id: 'securite-travail', c: 'C2', t: 'La santé et la sécurité au travail' },
    { id: 'prevention', c: 'C3', t: 'La démarche de prévention' },
    { id: 'risque-bruit', c: 'C4', t: 'Le risque lié au bruit' },
    { id: 'activite-metier', c: 'C5', t: 'L’activité physique au travail' },
    { id: 'acteurs-prevention', c: 'C6', t: 'Les acteurs de la prévention' },
    { id: 'suivi-sante', c: 'C7', t: 'Le suivi médical et la vaccination' },
    { id: 'urgence', c: 'C8', t: 'Les situations d’urgence' }
  ];
  const JEUX = [
    { id: 'flash', g: 'Apprendre', ico: '🃏', n: 'Les cartes', d: 'Une image, retourner la carte.' },
    { id: 'bonmot', g: 'Apprendre', ico: '🖼️', n: 'Le bon mot', d: 'Une image : toucher le bon mot.' },
    { id: 'retrouve', g: 'Apprendre', ico: '🔎', n: 'Retrouve le mot', d: 'Une phrase : toucher le bon mot.' },
    { id: 'memory', g: 'Apprendre', ico: '🧠', n: 'Le memory', d: 'Retrouver l’image et son mot.' },
    { id: 'fleches', g: 'Jouer avec les mots', ico: '➡️', n: 'Mots fléchés en images', d: 'L’image est dans la grille.' },
    { id: 'croises', g: 'Jouer avec les mots', ico: '🧩', n: 'Mots croisés en images', d: 'Chaque image cache un mot.' },
    { id: 'meles', g: 'Jouer avec les mots', ico: '🔍', n: 'Mots mêlés', d: 'Retrouver les mots cachés.' },
    { id: 'lettres', g: 'Jouer avec les mots', ico: '🔤', n: 'Les lettres mélangées', d: 'Remettre les lettres dans l’ordre.' },
    { id: 'mystere', g: 'Jouer avec les mots', ico: '❓', n: 'Le mot mystère', d: 'Trouver le mot, lettre par lettre.' },
    { id: 'quisuisje', g: 'Jouer avec les mots', ico: '🕵️', n: 'Qui suis-je ?', d: 'Moins d’indices, plus d’étoiles.' },
    { id: 'intrus', g: 'Jouer avec les mots', ico: '🚫', n: 'L’intrus', d: 'Trouver l’image qui n’est pas du groupe.' },
    { id: 'chrono', g: 'Jouer avec les mots', ico: '⏱️', n: 'Chrono 60 secondes', d: 'Le plus de mots en une minute.' },
    { id: 'ecrire', g: 'S’entraîner', ico: '✏️', n: 'Écrire le mot', d: 'Regarder l’image, écrire le mot.' },
    { id: 'vraifaux', g: 'S’entraîner', ico: '👍', n: 'Vrai ou faux ?', d: 'Le mot va-t-il avec l’image ?' },
    { id: 'tri', g: 'S’entraîner', ico: '📦', n: 'Le tri', d: 'Ranger chaque image dans son groupe.' }
  ];
  const NIV = {
    flash: ['6 cartes, l’image', '8 cartes, l’image', '8 cartes, la phrase'],
    bonmot: ['2 mots au choix, avec l’image', '3 mots au choix, avec l’image', 'La phrase seule, sans l’image'],
    retrouve: ['La phrase, 2 mots au choix', 'La phrase, 3 mots au choix', 'La phrase, 4 mots au choix'],
    lettres: ['La première lettre est placée', 'Toutes les lettres à placer', '2 lettres en trop'],
    ecrire: ['L’image, la première lettre et les cases', 'L’image et les cases', 'La phrase seule'],
    fleches: ['3 mots courts', '5 mots', '7 mots'],
    croises: ['3 mots courts', '5 mots', '7 mots, la phrase à la place de l’image'],
    meles: ['3 mots, de gauche à droite', '5 mots, en ligne et en colonne', '6 mots, dans tous les sens'],
    mystere: ['L’image et la première lettre', 'L’image', 'La phrase seule'],
    quisuisje: ['3 mots au choix', '4 mots au choix', '4 mots, une étoile au premier indice'],
    memory: ['3 paires', '5 paires', '6 paires'],
    chrono: ['L’image, 2 mots au choix', 'L’image, 3 mots au choix', 'La phrase, 3 mots au choix'],
    vraifaux: ['L’image et un mot', 'L’image et un mot du même groupe', 'La phrase et un mot'],
    tri: ['2 groupes, l’image et le mot', '3 groupes, l’image et le mot', '3 groupes, le mot seul'],
    intrus: ['Les images et les mots', 'Les images seules', 'Les mots seuls']
  };
  const NOM_NIV = ['Découverte', 'Entraînement', 'Défi'];
  const BRAVO = ['Bravo !', 'Très bien !', 'Super !', 'Bien joué !', 'Continue comme ça !'];
  const IMG = '../francais-pas-a-pas/pse/';
  const CLE = 'pse-securite-jeux-v1';

  const $app = document.getElementById('app');
  const q = new URLSearchParams(location.search);
  const MOD = MODULES.find(m => m.id === q.get('m')) || MODULES[1];
  let MOTS = [];

  /* ---------- Outils ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hasard = a => a[Math.floor(Math.random() * a.length)];
  const norm = s => String(s).normalize('NFC').replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim().toLocaleLowerCase('fr');
  const lettresDe = s => [...String(s).normalize('NFC').toLocaleUpperCase('fr')].filter(c => /\p{L}/u.test(c));
  const img = w => IMG + w.image.file;
  const bravo = () => hasard(BRAVO);

  /* Réglages et étoiles gardés sur l'appareil. */
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  const ecrire = o => { try { localStorage.setItem(CLE, JSON.stringify(o)); } catch (e) { /* navigation privée */ } };
  const memo = lire(); memo.scores = memo.scores || {};
  const garder = () => ecrire(memo);
  document.documentElement.style.setProperty('--z', memo.z || 1);
  const cleScore = (j, n) => MOD.id + '|' + j + '|' + n;
  function noter(j, n, e, max) {
    const k = cleScore(j, n), avant = memo.scores[k];
    if (!avant || e > avant[0]) memo.scores[k] = [e, max];
    garder();
  }
  const bilan = (filtre = () => true) => Object.entries(memo.scores).filter(([k]) => filtre(k))
    .reduce((t, [, v]) => ({ e: t.e + v[0], m: t.m + (v[0] === v[1] ? 1 : 0) }), { e: 0, m: 0 });

  /* Son : seulement quand l'élève touche 🔊 (ou si la lecture automatique est réglée sur oui). */
  function parler(t) {
    if (!t || !('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = 0.9; speechSynthesis.speak(u);
  }
  const auto = t => { if (memo.auto) parler(t); };

  /* ---------- Menu ---------- */
  const menu = document.getElementById('menu');
  const majMenu = () => { menu.querySelector('[data-menu="auto"]').textContent = '🔈 Lecture automatique : ' + (memo.auto ? 'oui' : 'non'); };
  majMenu();
  menu.addEventListener('click', ev => {
    const b = ev.target.closest('[data-menu]'); if (ev.target === menu) { menu.hidden = true; return; }
    if (!b) return;
    const a = b.dataset.menu;
    if (a === 'accueil') { menu.hidden = true; location.hash = ''; }
    if (a === 'fermer') menu.hidden = true;
    if (a === 'taille') { memo.z = memo.z >= 1.4 ? 1 : Math.round(((memo.z || 1) + 0.2) * 10) / 10; document.documentElement.style.setProperty('--z', memo.z); garder(); }
    if (a === 'auto') { memo.auto = !memo.auto; garder(); majMenu(); }
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') menu.hidden = true; });
  const ouvrirMenu = () => { menu.hidden = false; };

  /* ---------- Accueil ---------- */
  function accueil() {
    const b = bilan();
    $app.innerHTML = `<div class="accueil">
      <a class="retour-site" href="../">← mapse.fr</a>
      <header class="banniere"><div><h1>La sécurité au travail</h1><p>Des jeux pour apprendre les mots. Choisis un module, puis un jeu.</p></div>
        <div class="bilan" aria-label="Mes étoiles et mes médailles"><b>★ ${b.e}</b>étoiles<br><b>🏅 ${b.m}</b>médailles</div></header>
      <h2 class="titre">1. Le module</h2>
      <div class="modules">${MODULES.map(m => `<button type="button" class="module" data-m="${m.id}" aria-pressed="${m.id === MOD.id}"><span>${m.c}<small>${esc(m.t)}</small></span></button>`).join('')}</div>
      <h2 class="titre">2. Le jeu <button type="button" class="son" data-lire="Choisir un jeu." aria-label="Écouter">🔊</button></h2>
      ${[...new Set(JEUX.map(j => j.g))].map(g => `<h3 class="sous">${g}</h3><div class="jeux">${JEUX.filter(j => j.g === g).map(j => { const s = bilan(k => k.startsWith(MOD.id + '|' + j.id + '|')); return `<button type="button" class="jeu" data-j="${j.id}"><span class="ico" aria-hidden="true">${j.ico}</span><span class="n">${j.n}</span><span class="d">${j.d}</span><span class="et">${s.e ? '★ ' + s.e : ''}${s.m ? ' 🏅 ' + s.m : ''}</span></button>`; }).join('')}</div>`).join('')}
      <p style="margin-top:22px;color:var(--doux)"><button type="button" class="jeu" style="min-height:0;display:inline-flex;flex-direction:row;padding:10px 16px" data-menu-ouvrir>☰ Réglages : texte plus grand, lecture</button></p>
    </div>`;
    $app.querySelectorAll('.module').forEach(x => x.onclick = () => { location.search = '?m=' + x.dataset.m; });
    $app.querySelectorAll('.jeu[data-j]').forEach(x => x.onclick = () => { location.hash = x.dataset.j; });
    $app.querySelector('[data-lire]').onclick = e => parler(e.currentTarget.dataset.lire);
    $app.querySelector('[data-menu-ouvrir]').onclick = ouvrirMenu;
    document.title = 'La sécurité au travail — jeux · MAPSE';
  }

  /* ---------- Choix du niveau ---------- */
  function niveaux(j) {
    const J = JEUX.find(x => x.id === j);
    $app.innerHTML = `<div class="accueil">
      <div class="barre"><button type="button" class="rond" data-retour aria-label="Retour">←</button><span class="tt">${MOD.c} · ${esc(MOD.t)}</span><button type="button" class="rond" data-menu-ouvrir aria-label="Menu">☰</button></div>
      <div class="consigne"><span style="font-size:40px" aria-hidden="true">${J.ico}</span><p>${J.n}</p><button type="button" class="son" aria-label="Écouter">🔊</button></div>
      <p style="text-align:center;color:var(--doux)">Choisir un niveau.</p>
      <div class="niveaux">${[1, 2, 3].map(n => { const s = memo.scores[cleScore(j, n)]; return `<button type="button" class="niveau" data-n="${n}"><span class="s">${'★'.repeat(n)}</span><span><span class="n">${NOM_NIV[n - 1]}</span><br><span class="d">${NIV[j][n - 1]}</span></span><span class="r">${s ? (s[0] === s[1] ? '🏅 ' : '') + '★ ' + s[0] + '/' + s[1] : ''}</span></button>`; }).join('')}</div>
    </div>`;
    $app.querySelector('[data-retour]').onclick = () => { location.hash = ''; };
    $app.querySelector('[data-menu-ouvrir]').onclick = ouvrirMenu;
    $app.querySelector('.son').onclick = () => parler(J.n + '. Choisir un niveau.');
    $app.querySelectorAll('.niveau').forEach(b => b.onclick = () => { location.hash = j + '/' + b.dataset.n; });
  }

  /* ---------- Écran de jeu commun ---------- */
  function ecran(j, n, total) {
    const J = JEUX.find(x => x.id === j);
    $app.innerHTML = `<div class="ecran">
      <div class="barre"><button type="button" class="rond" data-retour aria-label="Retour">←</button>
        <span class="tt">${J.n} · ${'★'.repeat(n)}</span>
        <div class="etoiles" aria-label="Mes étoiles">${'<span>★</span>'.repeat(total)}</div>
        <button type="button" class="rond" data-menu-ouvrir aria-label="Menu">☰</button></div>
      <div class="consigne"><p id="consigne"></p><button type="button" class="son" id="son" aria-label="Écouter">🔊</button></div>
      <div class="zone" id="zone"></div>
      <div class="retour-msg" id="msg" aria-live="polite"></div>
      <div class="bas" id="bas"></div></div>`;
    $app.querySelector('[data-retour]').onclick = () => { speechSynthesis && speechSynthesis.cancel(); location.hash = j; };
    $app.querySelector('[data-menu-ouvrir]').onclick = ouvrirMenu;
    const E = {
      zone: $app.querySelector('#zone'), bas: $app.querySelector('#bas'), msg: $app.querySelector('#msg'),
      etoiles: [...$app.querySelectorAll('.etoiles span')], gagnees: 0, lu: '',
      consigne(t, lu) { $app.querySelector('#consigne').textContent = t; E.lu = lu || t; auto(E.lu); },
      dire(t, cls) { E.msg.textContent = t || ''; E.msg.className = 'retour-msg ' + (cls || ''); if (t && cls === 'bon') auto(t); },
      etoile(i, ok) { const s = E.etoiles[i]; if (!s) return; s.className = ok ? 'on' : 'vu'; if (ok) E.gagnees++; },
      bouton(txt, f, second) { const b = document.createElement('button'); b.type = 'button'; b.className = 'gros' + (second ? ' second' : ''); b.textContent = txt; b.onclick = f; E.bas.append(b); return b; },
      vider() { E.bas.innerHTML = ''; },
      fin() { finir(j, n, E.gagnees, total); }
    };
    $app.querySelector('#son').onclick = () => parler(E.lu);
    return E;
  }

  function finir(j, n, e, max) {
    noter(j, n, e, max);
    const parfait = e === max;
    $app.querySelector('.zone').innerHTML = `<div class="fin">
      ${parfait ? '<div class="medaille" aria-hidden="true">🏅</div>' : ''}
      <h2>${parfait ? 'Parfait !' : e >= max / 2 ? 'Bien joué !' : 'Continue, tu progresses !'}</h2>
      <div class="grosses" aria-label="${e} étoiles sur ${max}">${'★'.repeat(e)}<span style="color:#d8d2c2">${'★'.repeat(max - e)}</span></div>
      <p>${e} étoile${e > 1 ? 's' : ''} sur ${max}.${parfait ? ' Tu gagnes une médaille.' : ''}</p></div>`;
    $app.querySelector('#consigne').textContent = 'Série terminée';
    const E = { bas: $app.querySelector('#bas') }; E.bas.innerHTML = '';
    $app.querySelector('#msg').textContent = '';
    const b1 = document.createElement('button'); b1.className = 'gros second'; b1.textContent = 'Rejouer'; b1.onclick = () => lancer(j, n);
    const b2 = document.createElement('button'); b2.className = 'gros';
    if (n < 3) { b2.textContent = 'Niveau suivant ➜'; b2.onclick = () => { location.hash = j + '/' + (n + 1); }; }
    else { b2.textContent = 'Autres jeux'; b2.onclick = () => { location.hash = ''; }; }
    E.bas.append(b1, b2);
    auto((parfait ? 'Parfait ! ' : 'Bien joué ! ') + e + ' étoiles sur ' + max + '.');
  }

  /* Correction lettre à lettre : lettres fausses en rouge, bonnes lettres en vert. */
  function correctionHTML(tape, bon) {
    const a = [...String(tape)], b = [...String(bon)];
    const l1 = a.map((c, i) => `<span class="${norm(c) === norm(b[i] || '') ? '' : 'ko'}">${esc(c)}</span>`).join('');
    const l2 = b.map((c, i) => `<span class="${norm(c) === norm(a[i] || '') ? '' : 'ok'}">${esc(c)}</span>`).join('');
    return `<div style="text-align:center"><div style="color:var(--doux);font-size:16px">Tu as écrit</div><div class="correction">${l1 || '…'}</div>
      <div style="color:var(--doux);font-size:16px;margin-top:6px">La bonne réponse</div><div class="correction">${l2}</div></div>`;
  }

  /* Séries question par question (bon mot, lettres, écrire, intrus) : une étoile par bonne réponse du premier coup. */
  function serie(j, n, items, montrer) {
    const E = ecran(j, n, items.length);
    let i = 0;
    const suite = () => { i++; if (i < items.length) montrer(E, items[i], i, suite); else E.fin(); };
    montrer(E, items[0], 0, suite);
  }

  /* ---------- 1. Le bon mot ---------- */
  function bonmot(n) {
    const items = melange(MOTS).slice(0, 6);
    serie('bonmot', n, items, (E, w, i, suite) => {
      const autres = melange(MOTS.filter(x => x !== w && norm(x.word) !== norm(w.word))).slice(0, n === 1 ? 1 : 2);
      const choix = melange([w, ...autres]);
      E.vider(); E.dire('');
      E.zone.innerHTML = (n < 3 ? `<img class="grande-img" src="${img(w)}" alt="${esc(w.alt || '')}">` : `<div class="definition">${esc(w.definition)}</div>`) +
        `<div class="choix">${choix.map((c, k) => `<button type="button" data-k="${k}">${esc(c.word)}</button>`).join('')}</div>`;
      E.consigne(n < 3 ? 'Toucher le bon mot.' : 'Lire la phrase. Toucher le bon mot.',
        (n < 3 ? 'Toucher le bon mot. ' : 'Lire la phrase. Toucher le bon mot. ' + w.definition + '. ') + choix.map(c => c.word).join(', '));
      const bts = [...E.zone.querySelectorAll('.choix button')];
      bts.forEach(b => b.onclick = () => {
        const c = choix[+b.dataset.k], ok = c === w;
        bts.forEach(x => x.disabled = true);
        bts[choix.indexOf(w)].classList.add('bon');
        if (!ok) b.classList.add('faux');
        E.etoile(i, ok);
        E.dire(ok ? bravo() : 'Ce n’est pas ça. La bonne réponse est en vert.', ok ? 'bon' : 'faux');
        if (n === 3) E.zone.insertAdjacentHTML('afterbegin', `<img class="grande-img" style="max-height:24vh" src="${img(w)}" alt="">`);
        E.bouton('Continuer ➜', suite).focus();
      });
    });
  }

  /* ---------- 2. Les lettres mélangées ---------- */
  function lettres(n) {
    const ok = MOTS.filter(w => { const l = lettresDe(w.word).length; return l >= 3 && l <= (n === 1 ? 8 : 12); });
    const items = melange(ok).slice(0, 6);
    serie('lettres', n, items, (E, w, i, suite) => {
      const mot = [...w.word.normalize('NFC').toLocaleUpperCase('fr')];
      const pos = mot.map((c, k) => /\p{L}/u.test(c) ? k : -1).filter(k => k >= 0);
      const place = mot.map(c => /\p{L}/u.test(c) ? '' : c);
      let depart = 0;
      if (n === 1) { place[pos[0]] = mot[pos[0]]; depart = 1; }
      let tas = pos.slice(depart).map(k => mot[k]);
      if (n === 3) tas.push(hasard('AEIOURSTLN'), hasard('BCDMPVGF'));
      let ordre = melange(tas); let essais = 0;
      while (ordre.join('') === tas.join('') && essais++ < 5) ordre = melange(tas);
      const utilise = [], rang = [];
      E.vider(); E.dire('');
      E.consigne('Remettre les lettres dans l’ordre.', 'Remettre les lettres dans l’ordre. ' + w.definition);
      E.zone.innerHTML = `<img class="grande-img" style="max-height:30vh" src="${img(w)}" alt="${esc(w.alt || '')}"><div class="cases" id="cases"></div><div class="tuiles" id="tuiles"></div>`;
      const cases = E.zone.querySelector('#cases'), tuiles = E.zone.querySelector('#tuiles');
      const dessiner = () => {
        cases.innerHTML = mot.map((c, k) => /\p{L}/u.test(c) ? `<span>${esc(place[k])}</span>` : `<span class="fixe">${esc(c === ' ' ? '' : c)}</span>`).join('');
      };
      tuiles.innerHTML = ordre.map((c, k) => `<button type="button" data-k="${k}">${esc(c)}</button>`).join('');
      dessiner();
      const libre = () => pos.find(k => !place[k]);
      let effacer;
      const verifier = () => {
        const tape = place.join(''), bon = mot.join('');
        const juste = norm(tape) === norm(bon);
        tuiles.querySelectorAll('button').forEach(b => b.disabled = true); effacer.remove();
        E.etoile(i, juste);
        if (juste) { cases.querySelectorAll('span').forEach(s => s.classList.add('bon')); E.dire(bravo(), 'bon'); E.bouton('Continuer ➜', suite).focus(); }
        else {
          E.dire('Presque !', 'faux');
          E.bouton('Voir la correction', () => { E.vider(); tuiles.remove(); cases.outerHTML = correctionHTML(tape, bon); E.dire(''); E.bouton('Continuer ➜', suite).focus(); }).focus();
        }
      };
      tuiles.querySelectorAll('button').forEach(b => b.onclick = () => {
        const k = libre(); if (k === undefined) return;
        place[k] = ordre[+b.dataset.k]; b.disabled = true; utilise.push(b); rang.push(k); dessiner();
        if (libre() === undefined) verifier();
      });
      effacer = E.bouton('⌫ Effacer', () => { const b = utilise.pop(), k = rang.pop(); if (!b) return; b.disabled = false; place[k] = ''; dessiner(); }, true);
    });
  }

  /* ---------- 3. Écrire le mot ---------- */
  function ecrireMot(n) {
    const tri = MOTS.slice().sort((a, b) => a.word.length - b.word.length);
    const items = n === 1 ? melange(tri.slice(0, Math.max(8, Math.ceil(tri.length / 2)))).slice(0, 6) : melange(MOTS).slice(0, 6);
    serie('ecrire', n, items, (E, w, i, suite) => {
      const mot = [...w.word.normalize('NFC')];
      E.vider(); E.dire('');
      E.consigne(n < 3 ? 'Regarder l’image. Écrire le mot.' : 'Lire la phrase. Écrire le mot.',
        (n < 3 ? 'Regarder l’image. Écrire le mot. ' : 'Lire la phrase. Écrire le mot. ') + w.definition);
      E.zone.innerHTML = (n < 3 ? `<img class="grande-img" style="max-height:30vh" src="${img(w)}" alt="${esc(w.alt || '')}">` : `<div class="definition">${esc(w.definition)}</div>`) +
        (n < 3 ? '<div class="cases" id="cases"></div>' : '') +
        `<input class="saisie" id="saisie" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Écrire le mot">`;
      const champ = E.zone.querySelector('#saisie'), cases = E.zone.querySelector('#cases');
      const dessiner = () => {
        if (!cases) return;
        const t = [...champ.value];
        let p = 0;
        cases.innerHTML = mot.map((c, k) => {
          if (c === ' ') return '<span class="fixe"></span>';
          const v = t[k] !== undefined ? t[k] : (n === 1 && k === 0 ? c : '');
          return `<span style="${t[k] === undefined && n === 1 && k === 0 ? 'color:var(--doux)' : ''}">${esc(v)}</span>`;
        }).join('');
      };
      if (n === 1) champ.placeholder = mot[0] + '…';
      champ.oninput = dessiner; dessiner();
      champ.addEventListener('keydown', ev => { if (ev.key === 'Enter') valider(); });
      setTimeout(() => champ.focus(), 50);
      const valider = () => {
        const tape = champ.value.trim(); if (!tape) { E.dire('Écris le mot d’abord.', 'faux'); return; }
        const juste = norm(tape) === norm(w.word);
        champ.disabled = true; E.vider(); E.etoile(i, juste);
        if (juste) { E.dire(bravo(), 'bon'); E.bouton('Continuer ➜', suite).focus(); }
        else {
          E.dire('Presque ! Regarde bien les lettres et les accents.', 'faux');
          E.bouton('Voir la correction', () => { E.vider(); champ.remove(); if (cases) cases.remove(); E.zone.insertAdjacentHTML('beforeend', correctionHTML(tape, w.word)); E.dire(''); E.bouton('Continuer ➜', suite).focus(); }).focus();
        }
      };
      E.bouton('Valider', valider);
    });
  }

  /* ---------- 4. Mots croisés en images ---------- */
  function construireGrille(mots) {
    let meilleur = null;
    for (let essai = 0; essai < 80; essai++) {
      const ordre = essai === 0 ? mots.slice().sort((a, b) => b.L.length - a.L.length) : melange(mots);
      const g = new Map(), sens = new Map(), pl = [];
      const get = (r, c) => g.get(r + ',' + c);
      const poser = (m, r, c, d) => { m.L.forEach((x, k) => { const rr = r + (d ? k : 0), cc = c + (d ? 0 : k), cl = rr + ',' + cc; g.set(cl, x); sens.set(cl, (sens.get(cl) || '') + d); }); pl.push({ m, r, c, d }); };
      const peut = (m, r, c, d) => {
        if (get(r - (d ? 1 : 0), c - (d ? 0 : 1)) !== undefined) return -1;
        if (get(r + (d ? m.L.length : 0), c + (d ? 0 : m.L.length)) !== undefined) return -1;
        let x = 0;
        for (let k = 0; k < m.L.length; k++) {
          const rr = r + (d ? k : 0), cc = c + (d ? 0 : k), v = get(rr, cc);
          if (v !== undefined) { if (v !== m.L[k] || (sens.get(rr + ',' + cc) || '').includes(String(d))) return -1; x++; }
          else if (d ? (get(rr, cc - 1) !== undefined || get(rr, cc + 1) !== undefined) : (get(rr - 1, cc) !== undefined || get(rr + 1, cc) !== undefined)) return -1;
        }
        return x;
      };
      poser(ordre[0], 0, 0, 0);
      let reste = ordre.slice(1), avance = true;
      while (avance && reste.length) {
        avance = false;
        for (const m of reste.slice()) {
          const opts = [];
          for (const p of pl) for (let a = 0; a < p.m.L.length; a++) for (let b = 0; b < m.L.length; b++) {
            if (p.m.L[a] !== m.L[b]) continue;
            const d = p.d ? 0 : 1, pr = p.r + (p.d ? a : 0), pc = p.c + (p.d ? 0 : a);
            const r = pr - (d ? b : 0), c = pc - (d ? 0 : b), k = peut(m, r, c, d);
            if (k > 0) opts.push({ r, c, d, k });
          }
          if (opts.length) { const max = Math.max(...opts.map(o => o.k)); const o = hasard(opts.filter(x => x.k === max)); poser(m, o.r, o.c, o.d); reste = reste.filter(x => x !== m); avance = true; }
        }
      }
      let r0 = Infinity, c0 = Infinity, r1 = -Infinity, c1 = -Infinity;
      for (const k of g.keys()) { const [r, c] = k.split(',').map(Number); r0 = Math.min(r0, r); c0 = Math.min(c0, c); r1 = Math.max(r1, r); c1 = Math.max(c1, c); }
      const h = r1 - r0 + 1, l = c1 - c0 + 1, score = pl.length * 1000 - h * l - Math.abs(h - l) * 3;
      if (!meilleur || score > meilleur.score) meilleur = { score, h, l, pl: pl.map(p => ({ m: p.m, r: p.r - r0, c: p.c - c0, d: p.d })) };
      if (meilleur.pl.length === mots.length && essai > 20) break;
    }
    return meilleur;
  }

  function fleches(n) { croises(n, true); }
  function croises(n, fl) {
    const nb = [3, 5, 7][n - 1], lmax = [7, 10, 12][n - 1];
    const choisis = melange(MOTS.filter(w => { const l = lettresDe(w.word).length; return l >= 3 && l <= lmax; })).slice(0, nb + 2)
      .map(w => ({ w, L: lettresDe(w.word) }));
    const G = construireGrille(choisis);
    const pl = G.pl.slice(0, nb).sort((a, b) => a.r - b.r || a.c - b.c);
    // numéros
    const nums = new Map(); let no = 0;
    pl.forEach(p => { const k = p.r + ',' + p.c; if (!nums.has(k)) nums.set(k, ++no); p.no = nums.get(k); });
    if (fl) { // une case-indice avant chaque mot : on décale tout d'une case
      pl.forEach(p => { p.r += 1; p.c += 1; });
    }
    let h = 0, l = 0; pl.forEach(p => { h = Math.max(h, p.r + (p.d ? p.m.L.length : 1)); l = Math.max(l, p.c + (p.d ? 1 : p.m.L.length)); });
    const indicesGrille = new Map();
    if (fl) pl.forEach((p, i) => { const k = (p.r - (p.d ? 1 : 0)) + ',' + (p.c - (p.d ? 0 : 1)); indicesGrille.set(k, (indicesGrille.get(k) || []).concat(i)); });
    const J0 = fl ? 'fleches' : 'croises';
    const E = ecran(J0, n, pl.length);
    E.consigne('Toucher une image. Écrire le mot.', 'Toucher une image. Écrire le mot dans la grille.');
    if (fl && pl.length < 2) { E.zone.innerHTML = ''; return croises(n, fl); }
    const t = Math.floor(Math.min(46, (Math.min(innerWidth - 40, innerWidth > 900 ? 520 : innerWidth - 40)) / l - 3, (innerHeight * (innerWidth > 900 ? 0.62 : 0.4)) / h - 3));
    const cell = new Map(); pl.forEach((p, i) => p.m.L.forEach((x, k) => { const cl = (p.r + (p.d ? k : 0)) + ',' + (p.c + (p.d ? 0 : k)); cell.set(cl, (cell.get(cl) || []).concat(i)); }));
    let html = `<div class="plateau"><div class="grille" style="--t:${t}px;grid-template-columns:repeat(${l},${t}px)">`;
    for (let r = 0; r < h; r++) for (let c = 0; c < l; c++) {
      const cl = r + ',' + c, nn = nums.get(cl);
      if (fl && indicesGrille.has(cl)) { html += `<div class="c fleche">${indicesGrille.get(cl).map(i => `<button type="button" class="mini" data-i="${i}" aria-label="Mot ${i + 1}"><img src="${img(pl[i].m.w)}" alt=""><span>${pl[i].d ? '↓' : '→'}</span></button>`).join('')}</div>`; continue; }
      html += cell.has(cl) ? `<div class="c plein" data-cl="${cl}">${nn && !fl ? `<span class="no">${nn}</span>` : ''}<b></b></div>` : '<div class="c vide"></div>';
    }
    html += `</div>${fl ? '<div class="loupe"><img id="loupe" alt=""><span id="loupe-sens"></span></div>' : `<div class="indices">${pl.map((p, i) => n < 3
      ? `<button type="button" class="indice" data-i="${i}"><span class="no">${p.no}${p.d ? '↓' : '→'}</span><img src="${img(p.m.w)}" alt="${esc(p.m.w.alt || '')}"></button>`
      : `<button type="button" class="indice def" data-i="${i}"><span class="no">${p.no}${p.d ? '↓' : '→'}</span>${esc(p.m.w.definition)}</button>`).join('')}</div>`}</div>`;
    E.zone.innerHTML = html;
    const fait = new Set();
    let actif = -1;
    const cases = i => pl[i].m.L.map((x, k) => E.zone.querySelector(`[data-cl="${(pl[i].r + (pl[i].d ? k : 0)) + ',' + (pl[i].c + (pl[i].d ? 0 : k))}"]`));
    const remplir = (i, juste) => { cases(i).forEach((c, k) => { c.querySelector('b').textContent = pl[i].m.L[k]; c.classList.add('ok'); }); const ind = E.zone.querySelector(`.indice[data-i="${i}"]`); if (ind) { ind.classList.add('ok'); ind.insertAdjacentHTML('beforeend', (ind.classList.contains('def') ? `<img src="${img(pl[i].m.w)}" alt="" style="height:60px">` : '') + `<div class="mot">${esc(pl[i].m.w.word)}</div>`); } const mi = E.zone.querySelector(`.mini[data-i="${i}"]`); if (mi) mi.classList.add('ok'); fait.add(i); E.etoile(i, juste); };
    const choisir = i => {
      if (fait.has(i)) return;
      actif = i;
      E.zone.querySelectorAll('.indice,.mini').forEach(x => x.classList.toggle('actif', +x.dataset.i === i));
      E.zone.querySelectorAll('.c.actif').forEach(x => x.classList.remove('actif'));
      cases(i).forEach(c => c.classList.add('actif'));
      const p = pl[i];
      E.vider(); E.dire('');
      E.lu = p.m.w.definition;
      if (fl) { const lp = E.zone.querySelector('#loupe'); lp.src = img(p.m.w); lp.alt = p.m.w.alt || ''; E.zone.querySelector('#loupe-sens').textContent = p.d ? '↓ de haut en bas' : '→ de gauche à droite'; E.msg.innerHTML = `<span style="color:var(--doux);font-weight:400">${esc(p.m.w.definition)}</span>`; }
      auto(E.lu);
      const champ = document.createElement('input');
      champ.className = 'saisie'; champ.style.width = 'min(60vw,340px)'; champ.setAttribute('aria-label', 'Écrire le mot ' + p.no);
      champ.autocomplete = 'off'; champ.spellcheck = false; champ.setAttribute('autocapitalize', 'off');
      champ.placeholder = p.m.L.length + ' lettres';
      E.bas.append(champ);
      const valider = () => {
        const tape = champ.value.trim(); if (!tape) { E.dire('Écris le mot d’abord.', 'faux'); return; }
        const juste = norm(tape) === norm(p.m.w.word) || norm(tape) === norm(p.m.L.join(''));
        if (juste) { remplir(i, true); E.vider(); E.dire(bravo(), 'bon'); suivant(); }
        else {
          E.vider(); E.dire('Presque ! Regarde bien les lettres et les accents.', 'faux');
          E.bouton('Réessayer', () => choisir(i), true);
          E.bouton('Voir la correction', () => { remplir(i, false); E.vider(); E.zone.insertAdjacentHTML('beforeend', ''); E.dire('La bonne réponse : ' + p.m.w.word, ''); suivant(); });
        }
      };
      champ.addEventListener('keydown', ev => { if (ev.key === 'Enter') valider(); });
      E.bouton('Valider', valider);
      setTimeout(() => champ.focus(), 30);
    };
    const suivant = () => {
      if (fait.size === pl.length) { setTimeout(() => E.fin(), 1200); return; }
      const i = pl.findIndex((p, k) => !fait.has(k));
      E.bouton('Mot suivant ➜', () => choisir(i));
    };
    E.zone.querySelectorAll('.indice,.mini').forEach(b => b.onclick = () => choisir(+b.dataset.i));
    E.zone.querySelectorAll('.c.plein').forEach(c => c.onclick = () => { const l2 = cell.get(c.dataset.cl).filter(i => !fait.has(i)); if (l2.length) choisir(l2[0]); });
    choisir(0);
  }

  /* ---------- 5. Mots mêlés ---------- */
  function meles(n) {
    const nb = [3, 5, 6][n - 1], taille = [7, 9, 10][n - 1];
    const dirs = [[[0, 1]], [[0, 1], [1, 0]], [[0, 1], [1, 0], [1, 1], [-1, 1]]][n - 1];
    const cand = melange(MOTS.filter(w => { const l = lettresDe(w.word).length; return l >= 3 && l <= taille; }));
    const g = Array.from({ length: taille }, () => Array(taille).fill(''));
    const places = [];
    for (const w of cand) {
      if (places.length >= nb) break;
      const L = lettresDe(w.word);
      if (places.some(p => p.L.join('') === L.join(''))) continue;
      for (let e = 0; e < 200; e++) {
        const [dr, dc] = hasard(dirs), r = Math.floor(Math.random() * taille), c = Math.floor(Math.random() * taille);
        const rf = r + dr * (L.length - 1), cf = c + dc * (L.length - 1);
        if (rf < 0 || rf >= taille || cf < 0 || cf >= taille) continue;
        if (L.some((x, k) => { const v = g[r + dr * k][c + dc * k]; return v && v !== x; })) continue;
        L.forEach((x, k) => { g[r + dr * k][c + dc * k] = x; });
        places.push({ w, L, r, c, dr, dc }); break;
      }
    }
    const remp = 'AAEEIIOOUURRSSTTNNLLCDMPBGVF' + (places.some(p => p.L.some(x => /[ÉÈÊÀÇ]/.test(x))) ? 'ÉÈ' : '');
    for (let r = 0; r < taille; r++) for (let c = 0; c < taille; c++) if (!g[r][c]) g[r][c] = hasard([...remp]);
    const E = ecran('meles', n, places.length);
    E.consigne('Trouver les mots. Toucher la première lettre, puis la dernière.', 'Trouver les mots cachés. Toucher la première lettre, puis la dernière lettre du mot.');
    const t = Math.floor(Math.min(44, (Math.min(innerWidth - 30, 560)) / taille - 3, innerHeight * (innerWidth > 900 ? 0.62 : 0.42) / taille - 3));
    E.zone.innerHTML = `<div class="plateau"><div class="grille" style="--t:${t}px;grid-template-columns:repeat(${taille},${t}px)">${g.map((ligne, r) => ligne.map((x, c) => `<div class="c plein" data-r="${r}" data-c="${c}">${x}</div>`).join('')).join('')}</div>
      <div class="indices">${places.map((p, i) => `<div class="indice" data-i="${i}"><img src="${img(p.w)}" alt="${esc(p.w.alt || '')}">${n < 3 ? `<div class="mot">${esc(p.w.word)}</div>` : ''}</div>`).join('')}</div></div>`;
    const cellule = (r, c) => E.zone.querySelector(`.c[data-r="${r}"][data-c="${c}"]`);
    const trouves = new Set();
    let debut = null;
    const marquer = (i, juste) => {
      const p = places[i]; trouves.add(i);
      p.L.forEach((x, k) => cellule(p.r + p.dr * k, p.c + p.dc * k).classList.add('ok'));
      const ind = E.zone.querySelector(`.indice[data-i="${i}"]`); ind.classList.add('ok');
      if (n === 3) ind.insertAdjacentHTML('beforeend', `<div class="mot">${esc(p.w.word)}</div>`);
      E.etoile(i, juste);
      if (trouves.size === places.length) { E.vider(); setTimeout(() => E.fin(), 1200); }
    };
    E.zone.querySelectorAll('.grille .c').forEach(cel => cel.onclick = () => {
      const r = +cel.dataset.r, c = +cel.dataset.c;
      if (!debut) { debut = [r, c]; cel.classList.add('sel'); return; }
      const [r0, c0] = debut; cellule(r0, c0).classList.remove('sel'); debut = null;
      const dr = Math.sign(r - r0), dc = Math.sign(c - c0), lg = Math.max(Math.abs(r - r0), Math.abs(c - c0)) + 1;
      if (!(r === r0 || c === c0 || Math.abs(r - r0) === Math.abs(c - c0))) { E.dire('Les lettres doivent se suivre en ligne.', 'faux'); return; }
      let s = ''; for (let k = 0; k < lg; k++) s += g[r0 + dr * k][c0 + dc * k];
      const i = places.findIndex((p, k) => !trouves.has(k) && (p.L.join('') === s || [...p.L].reverse().join('') === s));
      if (i >= 0) { marquer(i, true); E.dire(bravo() + ' ' + places[i].w.word, 'bon'); }
      else E.dire('Ce n’est pas un mot de la liste. Essaie encore.', 'faux');
    });
    E.bouton('Voir la correction', () => { places.forEach((p, i) => { if (!trouves.has(i)) marquer(i, false); }); E.dire('Voici tous les mots.', ''); }, true);
  }

  /* ---------- 6. Le memory ---------- */
  function memory(n) {
    const nb = [3, 5, 6][n - 1];
    const mots = melange(MOTS).filter((w, k, a) => a.findIndex(x => norm(x.word) === norm(w.word)) === k).slice(0, nb);
    const cartes = melange(mots.flatMap((w, i) => [{ i, type: 'img', w }, { i, type: 'mot', w }]));
    const E = ecran('memory', n, nb);
    E.consigne('Retrouver l’image et son mot.', 'Retourner deux cartes. Retrouver l’image et son mot.');
    const col = cartes.length <= 6 ? 3 : 4, lignes = Math.ceil(cartes.length / col);
    const t = Math.floor(Math.min(150, (Math.min(innerWidth - 30, 700)) / col - 10, (innerHeight * 0.62) / lignes - 10));
    E.zone.innerHTML = `<div class="memory" style="--t:${t}px;grid-template-columns:repeat(${col},${t}px)">${cartes.map((c, k) => `<button type="button" class="carte" data-k="${k}" aria-label="Carte ${k + 1}">?</button>`).join('')}</div>`;
    const bts = [...E.zone.querySelectorAll('.carte')];
    let ouvertes = [], paires = 0, occupe = false;
    const montrer = k => { const c = cartes[k], b = bts[k]; b.classList.add('ouverte'); b.innerHTML = c.type === 'img' ? `<img src="${img(c.w)}" alt="${esc(c.w.alt || '')}">` : esc(c.w.word); if (c.type === 'mot') auto(c.w.word); };
    const cacher = k => { const b = bts[k]; b.classList.remove('ouverte'); b.textContent = '?'; };
    bts.forEach((b, k) => b.onclick = () => {
      if (occupe || b.classList.contains('ouverte') || b.classList.contains('trouvee')) return;
      montrer(k); ouvertes.push(k);
      if (ouvertes.length < 2) return;
      const [a, z] = ouvertes; ouvertes = [];
      if (cartes[a].i === cartes[z].i) {
        bts[a].classList.add('trouvee'); bts[z].classList.add('trouvee');
        E.etoile(paires, true); paires++; E.dire(bravo() + ' ' + cartes[a].w.word, 'bon');
        if (paires === nb) setTimeout(() => E.fin(), 1300);
      } else { occupe = true; E.dire(''); setTimeout(() => { cacher(a); cacher(z); occupe = false; }, 1100); }
    });
  }

  /* ---------- 7. Le tri ---------- */
  function groupes() {
    const g = {}; MOTS.forEach(w => { (g[w.theme] = g[w.theme] || []).push(w); });
    return Object.entries(g).filter(([, l]) => l.length >= 2);
  }
  function tri(n) {
    const gs = melange(groupes()).slice(0, n === 1 ? 2 : 3);
    const items = melange(gs.flatMap(([th, l]) => melange(l).slice(0, n === 1 ? 3 : 2).map(w => ({ w, th }))));
    const E = ecran('tri', n, items.length);
    E.consigne('Ranger dans le bon groupe.', 'Ranger chaque mot dans le bon groupe. Les groupes : ' + gs.map(g => g[0]).join(', ') + '.');
    E.zone.innerHTML = `<div class="objet" id="objet"></div><div class="bacs">${gs.map(([th], k) => `<button type="button" class="bac" data-k="${k}"><span class="lbl">${esc(th)}</span><span class="dedans"></span></button>`).join('')}</div>`;
    const objet = E.zone.querySelector('#objet'), bacs = [...E.zone.querySelectorAll('.bac')];
    let i = 0, attente = false;
    const montrer = () => { const it = items[i]; objet.innerHTML = (n < 3 ? `<img src="${img(it.w)}" alt="${esc(it.w.alt || '')}">` : '') + `<div>${esc(it.w.word)}</div>`; objet.classList.remove('secoue'); E.vider(); E.dire(''); attente = false; };
    const ranger = (k, juste) => { const it = items[i]; bacs[k].querySelector('.dedans').insertAdjacentHTML('beforeend', `<img src="${img(it.w)}" alt="${esc(it.w.word)}" title="${esc(it.w.word)}">`); E.etoile(i, juste); };
    const suite = () => { i++; if (i < items.length) montrer(); else { objet.remove(); E.vider(); setTimeout(() => E.fin(), 600); } };
    bacs.forEach((b, k) => b.onclick = () => {
      if (attente) return;
      const bon = gs.findIndex(g => g[0] === items[i].th);
      attente = true;
      if (k === bon) { ranger(k, true); E.dire(bravo(), 'bon'); setTimeout(suite, 900); }
      else {
        b.classList.add('secoue'); setTimeout(() => b.classList.remove('secoue'), 400);
        bacs[bon].classList.add('bon'); ranger(bon, false);
        E.dire('Il va dans : ' + gs[bon][0] + '.', 'faux');
        E.bouton('Continuer ➜', () => { bacs[bon].classList.remove('bon'); suite(); }).focus();
      }
    });
    montrer();
  }

  /* ---------- 8. L'intrus ---------- */
  function intrus(n) {
    const gs = groupes().filter(([, l]) => l.length >= 3);
    const items = [];
    for (let k = 0; k < 5 && gs.length; k++) {
      const [th, l] = hasard(gs);
      const autres = MOTS.filter(w => w.theme !== th);
      if (!autres.length) break;
      const x = hasard(autres);
      items.push({ th, x, quatre: melange([...melange(l).slice(0, 3), x]) });
    }
    serie('intrus', n, items, (E, it, i, suite) => {
      E.vider(); E.dire('');
      E.consigne('Trouver l’intrus.', 'Trouver l’intrus. Le groupe : ' + it.th + '. ' + (n !== 2 ? it.quatre.map(w => w.word).join(', ') : ''));
      E.zone.innerHTML = `<div class="definition" style="padding:8px 16px">Le groupe : <b>${esc(it.th)}</b></div><div class="intrus">${it.quatre.map((w, k) => `<button type="button" data-k="${k}">${n < 3 ? `<img src="${img(w)}" alt="${esc(n === 2 ? w.alt || '' : '')}">` : ''}${n !== 2 ? `<div>${esc(w.word)}</div>` : ''}</button>`).join('')}</div>`;
      const bts = [...E.zone.querySelectorAll('.intrus button')];
      bts.forEach(b => b.onclick = () => {
        const w = it.quatre[+b.dataset.k], juste = w === it.x;
        bts.forEach(x => x.disabled = true);
        bts[it.quatre.indexOf(it.x)].classList.add('bon'); if (!juste) b.classList.add('faux');
        if (n === 2) bts.forEach((x, k) => x.insertAdjacentHTML('beforeend', `<div>${esc(it.quatre[k].word)}</div>`));
        E.etoile(i, juste);
        E.dire(juste ? bravo() + ' « ' + it.x.word + ' » n’est pas dans ce groupe.' : 'L’intrus est en vert : « ' + it.x.word + ' ».', juste ? 'bon' : 'faux');
        E.bouton('Continuer ➜', suite).focus();
      });
    });
  }


  /* ---------- Les cartes (flashcards) ---------- */
  function flash(n) {
    const items = melange(MOTS).slice(0, n === 1 ? 6 : 8);
    serie('flash', n, items, (E, w, i, suite) => {
      E.vider(); E.dire('');
      E.consigne(n < 3 ? 'Regarder l’image. Dire le mot. Retourner la carte.' : 'Lire la phrase. Dire le mot. Retourner la carte.', (n < 3 ? 'Regarder l’image. Dire le mot. ' : 'Lire la phrase. ' + w.definition + '. Dire le mot. ') + 'Retourner la carte.');
      E.zone.innerHTML = n < 3 ? `<img class="grande-img" src="${img(w)}" alt="${esc(w.alt || '')}">` : `<div class="definition">${esc(w.definition)}</div>`;
      E.bouton('Retourner la carte', () => {
        E.vider();
        E.zone.innerHTML = `<img class="grande-img" style="max-height:28vh" src="${img(w)}" alt=""><div class="correction" style="font-size:calc(36px*var(--z))">${esc(w.word)}</div><div class="definition" style="font-size:calc(18px*var(--z))">${esc(w.definition)}</div>`;
        E.lu = w.word + '. ' + w.definition; auto(E.lu);
        E.bouton('À revoir', () => { E.etoile(i, false); suite(); }, true);
        E.bouton('Je savais ✓', () => { E.etoile(i, true); suite(); });
      });
    });
  }

  /* ---------- Retrouve le mot (la phrase, plusieurs mots) ---------- */
  function retrouve(n) {
    const items = melange(MOTS).slice(0, 6);
    serie('retrouve', n, items, (E, w, i, suite) => {
      const choix = melange([w, ...melange(MOTS.filter(x => norm(x.word) !== norm(w.word))).slice(0, n)]);
      E.vider(); E.dire('');
      E.zone.innerHTML = `<div class="definition">${esc(w.definition)}</div><div class="choix">${choix.map((c, k) => `<button type="button" data-k="${k}">${esc(c.word)}</button>`).join('')}</div>`;
      E.consigne('Lire la phrase. Toucher le bon mot.', 'Lire la phrase. ' + w.definition + '. Toucher le bon mot : ' + choix.map(c => c.word).join(', '));
      const bts = [...E.zone.querySelectorAll('.choix button')];
      bts.forEach(b => b.onclick = () => {
        const ok = choix[+b.dataset.k] === w;
        bts.forEach(x => x.disabled = true); bts[choix.indexOf(w)].classList.add('bon'); if (!ok) b.classList.add('faux');
        E.etoile(i, ok); E.dire(ok ? bravo() : 'La bonne réponse est en vert.', ok ? 'bon' : 'faux');
        E.zone.insertAdjacentHTML('afterbegin', `<img class="grande-img" style="max-height:22vh" src="${img(w)}" alt="">`);
        E.bouton('Continuer ➜', suite).focus();
      });
    });
  }

  /* ---------- Le mot mystère (lettre par lettre) ---------- */
  function mystere(n) {
    const items = melange(MOTS.filter(w => lettresDe(w.word).length >= 3)).slice(0, 5);
    serie('mystere', n, items, (E, w, i, suite) => {
      const mot = [...w.word.normalize('NFC').toLocaleUpperCase('fr')];
      const vu = new Set(); if (n === 1) vu.add(lettresDe(w.word)[0]);
      let erreurs = 0; const MAX = 6;
      const alphabet = [...new Set([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ...'ÉÈÊÀÇ', ...lettresDe(w.word)])];
      E.vider(); E.dire('');
      E.consigne('Trouver le mot. Toucher les lettres.', 'Trouver le mot. Toucher les lettres. ' + w.definition);
      E.zone.innerHTML = (n < 3 ? `<img class="grande-img" style="max-height:26vh" src="${img(w)}" alt="${esc(w.alt || '')}">` : `<div class="definition">${esc(w.definition)}</div>`) +
        `<div class="cases" id="cases"></div><div class="vies" id="vies"></div><div class="tuiles clavier" id="clavier">${alphabet.map(c => `<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
      const cases = E.zone.querySelector('#cases'), vies = E.zone.querySelector('#vies');
      const dessiner = () => {
        cases.innerHTML = mot.map(c => /\p{L}/u.test(c) ? `<span>${vu.has(c) ? c : ''}</span>` : `<span class="fixe">${c === ' ' ? '' : esc(c)}</span>`).join('');
        vies.innerHTML = 'Essais : ' + '●'.repeat(MAX - erreurs) + '<span style="opacity:.3">' + '●'.repeat(erreurs) + '</span>';
      };
      dessiner();
      const fini = juste => {
        E.zone.querySelectorAll('#clavier button').forEach(b => b.disabled = true);
        E.etoile(i, juste);
        if (juste) { cases.querySelectorAll('span').forEach(s => s.classList.add('bon')); E.dire(bravo(), 'bon'); E.bouton('Continuer ➜', suite).focus(); }
        else { E.dire('Le mot était :', 'faux'); mot.forEach(c => vu.add(c)); dessiner(); cases.querySelectorAll('span').forEach(s => s.classList.add('bon')); E.bouton('Continuer ➜', suite).focus(); }
      };
      E.zone.querySelectorAll('#clavier button').forEach(b => b.onclick = () => {
        const c = b.dataset.c; b.disabled = true;
        if (mot.includes(c)) { vu.add(c); b.style.borderColor = 'var(--vert)'; } else { erreurs++; b.style.borderColor = 'var(--rouge)'; }
        dessiner();
        if (lettresDe(w.word).every(x => vu.has(x))) fini(true);
        else if (erreurs >= MAX) fini(false);
      });
      E.bouton('Voir la correction', () => { E.vider(); fini(false); }, true);
    });
  }

  /* ---------- Qui suis-je ? (les indices arrivent un à un) ---------- */
  function quisuisje(n) {
    const items = melange(MOTS).slice(0, 5);
    serie('quisuisje', n, items, (E, w, i, suite) => {
      const choix = melange([w, ...melange(MOTS.filter(x => norm(x.word) !== norm(w.word))).slice(0, n === 1 ? 2 : 3)]);
      const indices = [w.context && norm(w.context) !== norm(w.definition) ? w.context : null, w.definition, 'IMAGE'].filter(Boolean);
      const seuil = n === 3 ? 1 : 2;
      let vus = 1, rate = false;
      E.vider(); E.dire('');
      const dessiner = () => {
        E.zone.innerHTML = indices.slice(0, vus).map((x, k) => x === 'IMAGE' ? `<img class="grande-img" style="max-height:24vh" src="${img(w)}" alt="${esc(w.alt || '')}">` : `<div class="definition" style="font-size:calc(19px*var(--z))"><b>Indice ${k + 1} :</b> ${esc(x)}</div>`).join('') +
          `<div class="choix">${choix.map((c, k) => `<button type="button" data-k="${k}">${esc(c.word)}</button>`).join('')}</div>`;
        E.lu = 'Qui suis-je ? ' + indices.slice(0, vus).filter(x => x !== 'IMAGE').join('. ') + '. ' + choix.map(c => c.word).join(', ');
        E.zone.querySelectorAll('.choix button').forEach(b => b.onclick = () => {
          const ok = choix[+b.dataset.k] === w;
          if (ok) { const etoile = !rate && vus <= seuil; E.etoile(i, etoile); b.classList.add('bon'); E.zone.querySelectorAll('.choix button').forEach(x => x.disabled = true); E.dire(bravo() + (etoile ? '' : ' (sans étoile cette fois)'), 'bon'); E.vider(); E.bouton('Continuer ➜', suite).focus(); }
          else {
            rate = true; b.classList.add('faux'); b.disabled = true;
            if (vus < indices.length) { vus++; E.dire('Non. Voici un autre indice.', 'faux'); setTimeout(dessiner, 700); }
            else { E.etoile(i, false); E.zone.querySelectorAll('.choix button').forEach(x => x.disabled = true); E.zone.querySelectorAll('.choix button')[choix.indexOf(w)].classList.add('bon'); E.dire('La bonne réponse est en vert.', 'faux'); E.vider(); E.bouton('Continuer ➜', suite).focus(); }
          }
        });
      };
      E.consigne('Qui suis-je ?', 'Qui suis-je ?');
      dessiner();
      E.bouton('Un autre indice', () => { if (vus < indices.length) { vus++; dessiner(); } }, true);
    });
  }

  /* ---------- Chrono 60 secondes ---------- */
  function chrono(n) {
    const MAXE = 10, E = ecran('chrono', n, MAXE);
    let reste = 60, bons = 0, minuteur = null, pile = melange(MOTS);
    E.consigne('Le plus de bons mots en une minute.', 'Trouver le plus de bons mots en une minute.');
    E.zone.innerHTML = `<div class="gros-chrono" id="ch">60</div><p style="color:var(--doux)">Touche « Partir » quand tu es prêt.</p>`;
    const question = () => {
      if (!pile.length) pile = melange(MOTS);
      const w = pile.pop(), choix = melange([w, ...melange(MOTS.filter(x => norm(x.word) !== norm(w.word))).slice(0, n === 1 ? 1 : 2)]);
      E.zone.innerHTML = `<div class="gros-chrono" id="ch">${reste}</div>` + (n < 3 ? `<img class="grande-img" style="max-height:28vh" src="${img(w)}" alt="${esc(w.alt || '')}">` : `<div class="definition">${esc(w.definition)}</div>`) +
        `<div class="choix">${choix.map((c, k) => `<button type="button" data-k="${k}">${esc(c.word)}</button>`).join('')}</div>`;
      E.zone.querySelectorAll('.choix button').forEach(b => b.onclick = () => {
        if (choix[+b.dataset.k] === w) { if (bons < MAXE) E.etoile(bons, true); bons++; E.dire(bravo(), 'bon'); }
        else E.dire('Non : ' + w.word, 'faux');
        question();
      });
    };
    E.bouton('Partir ➜', () => {
      E.vider(); question();
      minuteur = setInterval(() => {
        reste--; const ch = document.getElementById('ch'); if (ch) ch.textContent = reste;
        if (reste <= 0 || !document.getElementById('ch')) { clearInterval(minuteur); if (document.getElementById('ch')) { E.dire(bons + ' bonne' + (bons > 1 ? 's' : '') + ' réponse' + (bons > 1 ? 's' : '') + ' !', 'bon'); E.gagnees = Math.min(bons, MAXE); setTimeout(() => E.fin(), 900); } }
      }, 1000);
    });
  }

  /* ---------- Vrai ou faux ? ---------- */
  function vraifaux(n) {
    const items = melange(MOTS).slice(0, 8).map((w, k) => {
      if (k % 2 === 0) return { w, montre: w, vrai: true };
      let autres = MOTS.filter(x => norm(x.word) !== norm(w.word) && (n !== 2 || x.theme === w.theme));
      if (!autres.length) autres = MOTS.filter(x => norm(x.word) !== norm(w.word));
      return { w, montre: hasard(autres), vrai: false };
    });
    serie('vraifaux', n, melange(items), (E, it, i, suite) => {
      E.vider(); E.dire('');
      E.consigne(n < 3 ? 'Le mot va-t-il avec l’image ?' : 'Le mot va-t-il avec la phrase ?', (n < 3 ? 'Le mot va-t-il avec l’image ? ' : 'Le mot va-t-il avec la phrase ? ' + it.w.definition + '. ') + 'Le mot : ' + it.montre.word);
      E.zone.innerHTML = (n < 3 ? `<img class="grande-img" style="max-height:32vh" src="${img(it.w)}" alt="${esc(it.w.alt || '')}">` : `<div class="definition">${esc(it.w.definition)}</div>`) +
        `<div class="correction" style="font-size:calc(34px*var(--z))">${esc(it.montre.word)}</div><div class="choix"><button type="button" data-v="1">👍 Vrai</button><button type="button" data-v="0">👎 Faux</button></div>`;
      const bts = [...E.zone.querySelectorAll('.choix button')];
      bts.forEach(b => b.onclick = () => {
        const ok = (b.dataset.v === '1') === it.vrai;
        bts.forEach(x => x.disabled = true); b.classList.add(ok ? 'bon' : 'faux');
        E.etoile(i, ok);
        E.dire((ok ? bravo() + ' ' : '') + (it.vrai ? 'C’est vrai.' : 'C’est faux : le bon mot est « ' + it.w.word + ' ».'), ok ? 'bon' : 'faux');
        if (n === 3 || !it.vrai) E.zone.querySelector('.correction').insertAdjacentHTML('afterend', '');
        E.bouton('Continuer ➜', suite).focus();
      });
    });
  }

  /* ---------- Aiguillage ---------- */
  const LANCE = { flash, bonmot, retrouve, lettres, ecrire: ecrireMot, fleches, croises, meles, mystere, quisuisje, memory, chrono, vraifaux, tri, intrus };
  function lancer(j, n) { window.scrollTo(0, 0); LANCE[j](n); }
  function router() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const [j, n] = location.hash.replace('#', '').split('/');
    if (j && LANCE[j] && [1, 2, 3].includes(+n)) lancer(j, +n);
    else if (j && LANCE[j]) niveaux(j);
    else accueil();
  }

  /* Chargement des mots du module (mêmes données que « Lire et écrire pas à pas »). */
  const s = document.createElement('script');
  s.src = IMG + MOD.id + '-data.js?v=20261201';
  s.onload = () => {
    try { MOTS = (typeof WORDS !== 'undefined' ? WORDS : []).filter(w => w && w.word && w.image && w.image.file); } catch (e) { MOTS = []; }
    if (!MOTS.length) { $app.innerHTML = '<p style="padding:20px">Les mots de ce module ne sont pas disponibles.</p>'; return; }
    addEventListener('hashchange', router); router();
  };
  s.onerror = () => { $app.innerHTML = '<p style="padding:20px">Impossible de charger les mots. Vérifie la connexion.</p>'; };
  document.body.append(s);
})();
