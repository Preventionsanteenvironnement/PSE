'use strict';
/* [LECTURE ÉPURÉE 03/12/2026] Parcours de lecture épuré (règle de Brahim : une consigne, l'image, la réponse,
   les étoiles ; son au choix de l'élève ; jamais bloqué ; accents exigés ; du plus facile au plus difficile). */
(function () {
  const CLE = 'mapse-lecture-epuree-v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFC').replace(/[’ʼ]/g, "'").trim().replace(/\s+/g, ' ').toLocaleLowerCase('fr');
  /* Pour vérifier : accents exigés ; majuscule et point final d'une phrase non exigés. */
  const pareil = (a, b) => norm(a).replace(/\s*[.!?]+$/, '') === norm(b).replace(/\s*[.!?]+$/, '');
  const BRAVOS = ['Bravo !', 'Très bien !', 'Super !', 'Bien joué !', 'Excellent !', 'Continue comme ça !'];
  const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'î', 'ô', 'û', 'ç', 'ë', 'ï'];

  /* ---------- Données ---------- */
  const VOYELLES = ['A', 'E', 'I', 'O', 'U', 'Y'];
  const DIRE_LETTRE = { A: 'a', E: 'e', I: 'i', O: 'o', U: 'u', Y: 'i grec' };
  const CONSONNES = ['m', 'l', 'p', 't', 'r', 's', 'n', 'b', 'f', 'v', 'd'];
  const SYLLABES = [];
  CONSONNES.forEach(c => ['a', 'i', 'o', 'u'].forEach(v => SYLLABES.push(c + v)));

  /* Trois sources : le parcours de lecture (par défaut), un module PSE (?m=…), les verbes et phrases (?parcours=…). */
  const SRC = window.LECTURE_SOURCE || { type: 'lecture' };
  const LISTE = typeof WORDS !== 'undefined' ? WORDS : []; /* les fichiers de données déclarent « const WORDS » */
  let ETAPES;
  if (SRC.type === 'module') {
    const groupes = [...new Set(LISTE.map(w => w.theme))];
    ETAPES = groupes.map((g, k) => ({ id: 'g' + (k + 1), nom: g, niv: 3,
      items: LISTE.filter(w => w.theme === g && w.image && (w.image.file || w.image.sheet))
        .map(w => ({ cle: 'pse:' + SRC.id + ':' + w.word, mot: w.word, type: 'mot', img: w.image, base: '../pse/', def: w.definition || '' })) }));
  } else if (SRC.type === 'phrases') {
    const niveaux = SRC.id === 'verbes' ? [[1, '']] : [[2, 'Phrases courtes · '], [3, 'Phrases longues · ']];
    ETAPES = [];
    niveaux.forEach(([n, pref]) => [...new Set(LISTE.filter(w => w.level === n).map(w => w.theme))].forEach(t => ETAPES.push({
      id: 'p' + n + '-' + ETAPES.length, nom: pref + t, niv: 3 + n,
      items: LISTE.filter(w => w.level === n && w.theme === t && w.image).map(w => ({ cle: 'ph:' + (w.id || w.word), mot: w.word, type: 'mot', phrase: n > 1, img: w.image, base: '../images/' }))
    })));
  } else {
    ETAPES = [
      { id: 'voyelles', nom: 'Les voyelles', ex: 'A · E · I · O · U · Y' },
      { id: 'syllabes', nom: 'Les syllabes', ex: 'ma · li · to · ru' },
      { id: 'n1', nom: 'Les mots tout simples', niv: 1 },
      { id: 'n2', nom: 'Les sons à deux lettres', niv: 2 },
      { id: 'n3', nom: 'Les mots avec un accent', niv: 3 },
      { id: 'n4', nom: 'Les mots plus longs', niv: 4 },
      { id: 'n5', nom: 'Les grands mots', niv: 5 },
      { id: 'n6', nom: 'Deux mots ensemble', niv: 6 },
      { id: 'n7', nom: 'Les petites phrases', niv: 7 }
    ];
    ETAPES[0].items = VOYELLES.map(l => ({ cle: 'l:' + l, mot: l, type: 'lettre' }));
    ETAPES[1].items = SYLLABES.map(s => ({ cle: 's:' + s, mot: s, type: 'syllabe' }));
    const vus = new Set(), mots = [];
    LISTE.forEach(w => {
      if (!w.image || !w.image.sheet || vus.has(w.word)) return;
      vus.add(w.word);
      const d = window.LECTURE_DIFFICULTE(w.word);
      mots.push({ cle: 'm:' + w.word, mot: w.word, type: 'mot', img: w.image, base: '../images/', niv: d.niveau, score: d.score });
    });
    ETAPES.slice(2).forEach(e => { e.items = mots.filter(m => m.niv === e.niv).sort((a, b) => a.score - b.score || a.mot.localeCompare(b.mot, 'fr')); });
  }
  ETAPES = ETAPES.filter(e => e.items && e.items.length);
  ETAPES.forEach(e => { if (!e.ex) e.ex = e.items.slice(0, 3).map(m => m.mot).join(' · '); });
  const TOUS = ETAPES.flatMap(e => e.items);
  /* Séries de 5 (un reste de 1 ou 2 éléments rejoint la série précédente). */
  ETAPES.forEach(e => {
    e.series = [];
    for (let i = 0; i < e.items.length; i += 5) e.series.push(e.items.slice(i, i + 5));
    const der = e.series[e.series.length - 1];
    if (e.series.length > 1 && der.length <= 2) { e.series.pop(); e.series[e.series.length - 1].push(...der); }
  });
  /* [DÉFI 03/12/2026] Modules PSE : après la série guidée de chaque groupe, une série « Défi »
     (écrire le mot sans le voir, compléter une phrase, écrire la phrase) — phrases de pse/defi-data.js. */
  const DEFI = (SRC.type === 'module' && window.PSE_DEFI_DATA && window.PSE_DEFI_DATA[SRC.cle]) || null;
  if (DEFI) ETAPES.forEach(e => {
    const d = e.items.map(it => {
      const x = DEFI[it.mot]; if (!x || !x.sentence) return null;
      const pos = x.sentence.toLocaleLowerCase('fr').indexOf(it.mot.toLocaleLowerCase('fr'));
      return Object.assign({}, it, { cle: 'defi:' + it.cle, defi: true, phraseDefi: x.sentence, pos,
        ex: pos >= 0 ? ['ecrire', 'phraseTrou', 'phrase'] : ['ecrire', 'phrase'] });
    }).filter(Boolean);
    for (let i = 0; i < d.length; i += 5) e.series.push(d.slice(i, i + 5));
  });
  const nomSerie = (e, i) => e.series[i][0].defi ? 'Défi ⚡' + (e.series.filter(s => s[0].defi).length > 1 ? ' ' + (e.series.slice(0, i + 1).filter(s => s[0].defi).length) : '') : 'Série ' + (e.series.slice(0, i + 1).filter(s => !s[0].defi).length);
  const exercices = it => it.defi ? it.ex : it.type === 'mot' ? ['choisir', 'completer', 'ecrire'] : ['choisir', 'ecrire'];
  const maxSerie = s => s.reduce((n, it) => n + exercices(it).length, 0);

  /* ---------- Progrès (sur l'appareil) ---------- */
  let P;
  try { P = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { P = {}; }
  P.e = P.e || {}; P.pref = P.pref || { z: 1, auto: false };
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(P)); } catch (e) {} };
  const aEtoile = (it, ex) => !!(P.e[it.cle] && P.e[it.cle][ex]);
  const donnerEtoile = (it, ex) => { (P.e[it.cle] = P.e[it.cle] || {})[ex] = 1; sauver(); };
  const etoilesSerie = s => s.reduce((n, it) => n + exercices(it).filter(x => aEtoile(it, x)).length, 0);
  const etoilesEtape = e => e.series.reduce((n, s) => n + etoilesSerie(s), 0);
  const maxEtape = e => e.series.reduce((n, s) => n + maxSerie(s), 0);
  const medailles = () => ETAPES.reduce((n, e) => n + e.series.filter(s => etoilesSerie(s) === maxSerie(s)).length, 0);
  const totalEtoiles = () => ETAPES.reduce((n, e) => n + etoilesEtape(e), 0);
  function prochaine() {
    for (const e of ETAPES) for (let i = 0; i < e.series.length; i++) if (etoilesSerie(e.series[i]) < maxSerie(e.series[i])) return { e, i };
    return { e: ETAPES[0], i: 0 };
  }
  document.documentElement.style.setProperty('--z', P.pref.z);

  /* ---------- Son (seulement si l'élève le demande, ou s'il a choisi la lecture automatique) ---------- */
  function dire(t, btn) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = 0.85;
      const v = speechSynthesis.getVoices().find(x => /^fr/i.test(x.lang)); if (v) u.voice = v;
      if (btn) { btn.classList.add('parle'); u.onend = u.onerror = () => btn.classList.remove('parle'); }
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  const aDire = it => it.type === 'lettre' ? DIRE_LETTRE[it.mot] : it.mot;

  /* ---------- Visuels ---------- */
  function styleImage(it) {
    if (it.img.file) return `background-image:url('${esc(it.base + it.img.file)}')`;
    const c = it.img.cell;
    return `background-image:url('${esc(it.base + it.img.sheet)}');background-position:${(c % 4) * 100 / 3}% ${Math.floor(c / 4) * 100 / 3}%`;
  }
  function vign(it, cls) {
    if (it.type !== 'mot') return `<span class="vign sym ${cls || ''}" aria-hidden="true">${esc(it.type === 'lettre' ? it.mot : it.mot.toUpperCase())}</span>`;
    return `<span class="vign ${it.img.file ? 'fichier' : ''} ${cls || ''}" aria-hidden="true" style="${styleImage(it)}"></span>`;
  }
  function grandeImage(it) {
    if (it.type === 'lettre') return `<span class="lettre" aria-label="Lettre ${esc(it.mot)}">${esc(it.mot)} <small style="font-size:.55em">${esc(it.mot.toLowerCase())}</small></span>`;
    if (it.type === 'syllabe') return `<span class="lettre" aria-label="Syllabe ${esc(it.mot)}">${esc(it.mot)}</span>`;
    return `<div class="planche ${it.img.file ? 'fichier' : ''}" role="img" aria-label="Image" style="${styleImage(it)}"></div>`;
  }

  /* ---------- Accueil : mon chemin ---------- */
  const app = $('#app');
  function accueil() {
    document.body.classList.remove('jeu');
    const p = prochaine(), s = p.e.series[p.i], tout = totalEtoiles();
    app.innerHTML = `<main class="accueil">
      <a class="retour-site" href="${esc(SRC.retour || '../../lire_ecrire.html')}">${esc(SRC.retourTexte || '← Choisir un parcours')}</a>
      <header class="banniere"><div>${SRC.surtitre ? `<p style="margin:0 0 4px;opacity:.85;font-weight:700">${esc(SRC.surtitre)}</p>` : ''}<h1>${SRC.titre ? esc(SRC.titre) : 'Lire et écrire<br>pas à pas'}</h1><p>${esc(SRC.soustitre || 'Une étape après l’autre. À ton rythme.')}</p></div>
        <div class="bilan" aria-label="Mes étoiles et mes médailles"><b>★ ${tout}</b>étoiles<br><b>🏅 ${medailles()}</b>médailles</div></header>
      <button type="button" class="continuer" id="continuer">${vign(s[0])}
        <span><span class="t">${tout ? 'Continuer' : 'Commencer'}</span><span class="n" style="display:block">${esc(p.e.nom)} · ${esc(nomSerie(p.e, p.i))}</span></span>
        <span class="go">C’est parti ➜</span></button>
      <h2 class="titre">${SRC.type === 'module' ? 'Les groupes de mots' : 'Mon chemin'}</h2>
      <div class="chemin">${ETAPES.map((e, k) => {
        const n = etoilesEtape(e), m = maxEtape(e), fini = n === m, enc = e === p.e && !fini;
        return `<button type="button" class="etape ${fini ? 'fini' : ''} ${enc ? 'encours' : ''}" data-etape="${e.id}">
          <span class="num">${fini ? '★' : k + 1}</span>${vign(e.items[0])}
          <span class="info"><span class="nom" style="display:block">${esc(e.nom)}</span><span class="ex" style="display:block">${esc(e.ex)}</span>
          <span class="barre"><i style="width:${Math.round(100 * n / m)}%"></i></span></span>
          <span class="score">★ ${n}/${m}<br><span style="font-weight:400;color:var(--doux)">${e.series.length} série${e.series.length > 1 ? "s" : ""}</span></span></button>`;
      }).join('')}</div></main>`;
    $('#continuer').onclick = () => aller(`#s/${p.e.id}/${p.i}`);
    app.querySelectorAll('[data-etape]').forEach(b => b.onclick = () => aller('#e/' + b.dataset.etape));
  }

  function vueEtape(e) {
    document.body.classList.remove('jeu');
    const p = prochaine();
    app.innerHTML = `<main class="accueil">
      <a class="retour-site" href="#">← Mon chemin</a>
      <header class="banniere"><div><h1>${esc(e.nom)}</h1><p>${esc(e.ex)}</p></div>
        <div class="bilan"><b>★ ${etoilesEtape(e)}</b>sur ${maxEtape(e)}</div></header>
      <h2 class="titre">Choisir une série</h2>
      <div class="series">${e.series.map((s, i) => {
        const n = etoilesSerie(s), m = maxSerie(s);
        return `<button type="button" class="serie-c ${p.e === e && p.i === i ? 'encours' : ''}" data-i="${i}">
          <span class="nom">${n === m ? '🏅 ' : ''}${esc(nomSerie(e, i))}</span>
          <span class="vigs">${s.slice(0, 5).map(it => vign(it)).join('')}</span>
          <span class="et">${'★'.repeat(n)}<span class="vide">${'★'.repeat(m - n)}</span></span></button>`;
      }).join('')}</div></main>`;
    app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => aller(`#s/${e.id}/${b.dataset.i}`));
  }

  /* ---------- Une série ---------- */
  let J = null;
  function jouer(e, i) {
    document.body.classList.add('jeu');
    J = { e, i, s: e.series[i], k: 0, etape: 0, gagneMot: 0, nouv: -1 };
    rendre();
  }
  function etapesDe(it) { return it.defi ? exercices(it) : ['ecouter', ...exercices(it)]; }
  function etoilesHTML() {
    const s = J.s, m = maxSerie(s), n = etoilesSerie(s);
    let h = ''; for (let x = 0; x < m; x++) h += `<b class="${x < n ? 'on' : ''}${x === J.nouv ? ' neuf' : ''}" data-x="${x}">★</b>`;
    return h + `<span class="med ${n === m ? 'on' : ''}${J.nouv === m - 1 ? ' neuf' : ''}" aria-label="Médaille">🏅</span>`;
  }
  function majEtoiles() {
    const c = $('#colonne .et'), l = $('#ligne');
    if (c) c.innerHTML = etoilesHTML(); if (l) l.innerHTML = etoilesHTML();
    J.nouv = -1;
  }
  function haut() {
    const it = J.s[Math.min(J.k, J.s.length - 1)], et = J.k >= J.s.length ? [] : etapesDe(it);
    return `<div class="haut"><button type="button" class="rond" id="bMenu" aria-label="Menu">☰</button>
      <div class="pts" aria-label="Étape ${J.etape + 1} sur ${et.length}">${et.map((x, i) => `<i id="pt${i}" class="${i < J.etape ? 'ok' : i === J.etape ? 'ici' : ''}"></i>`).join('')}</div>
      <span class="compte">${J.k + 1}/${J.s.length}</span></div><div class="ligne" id="ligne" aria-label="Mes étoiles"></div>`;
  }
  function cadre(contenu) {
    app.innerHTML = `<div class="cadre"><div class="ecran" id="ecran">${haut()}${contenu}</div>
      <aside class="colonne" id="colonne" aria-label="Mes étoiles de la série"><span class="t">Ma série</span><div class="et"></div></aside></div>`;
    majEtoiles();
    $('#bMenu').onclick = ouvrirMenu;
  }
  function voler(depuis) {
    const n = etoilesSerie(J.s);
    const tel = matchMedia('(max-width:640px)').matches;
    const cible = (tel ? $('#ligne') : $('#colonne')).querySelector(`b[data-x="${n - 1}"]`);
    if (!cible) { J.nouv = n - 1; majEtoiles(); return; }
    const r = depuis.getBoundingClientRect(), c = cible.getBoundingClientRect();
    const v = document.createElement('div'); v.className = 'vol'; v.textContent = '★';
    v.style.left = (r.left + r.width / 2 - 17) + 'px'; v.style.top = (r.top + r.height / 2 - 17) + 'px';
    document.body.append(v);
    requestAnimationFrame(() => requestAnimationFrame(() => { v.style.left = (c.left + c.width / 2 - 17) + 'px'; v.style.top = (c.top + c.height / 2 - 17) + 'px'; v.style.transform = 'scale(.7)'; }));
    setTimeout(() => { v.remove(); J.nouv = n - 1; majEtoiles(); }, 720);
  }

  /* Choix proposés : des mots proches (même première lettre ou même longueur) de la même étape. */
  function intrus(it, nb) {
    let pool = J.e.items.filter(x => x.mot !== it.mot);
    if (pool.length < 4) pool = TOUS.filter(x => x.mot !== it.mot);
    const h = [...it.mot].reduce((a, c) => a + c.charCodeAt(0), 0);
    const tri = pool.map((x, i) => ({ x, d: (x.mot[0].toLowerCase() === it.mot[0].toLowerCase() ? 0 : 2) + Math.abs(x.mot.length - it.mot.length) + ((i * 7 + h) % 5) / 10 }))
      .sort((a, b) => a.d - b.d).slice(0, 6);
    const out = [];
    for (let i = 0; out.length < nb && i < tri.length; i++) out.push(tri[(i + h) % tri.length].x.mot);
    return [...new Set(out)].slice(0, nb);
  }
  /* Lettre à compléter : l'accent d'abord, sinon une voyelle au milieu du mot. */
  function trouDe(mot) {
    const L = [...mot];
    let k = L.findIndex(c => ACCENTS.includes(c.toLowerCase()));
    if (k < 0) {
      const cand = L.map((c, i) => i).filter(i => i > 0 && /[aeiouy]/i.test(L[i]) && L[i] !== ' ');
      k = cand.length ? cand[[...mot].reduce((a, c) => a + c.charCodeAt(0), 0) % cand.length] : Math.min(1, L.length - 1);
    }
    return k;
  }
  /* Correction : alignement lettre à lettre (lettres en trop ou fausses en rouge, lettres à retenir en vert). */
  function correction(ecrit, juste) {
    const a = [...norm(ecrit)], b = [...juste], A = a.map(c => c), B = b.map(c => c.toLocaleLowerCase('fr'));
    const D = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
    let i = a.length, j = b.length; const h1 = [], h2 = [];
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1)) {
        const ok = A[i - 1] === B[j - 1];
        h1.unshift(`<span class="${ok ? '' : 'ko'}">${esc(a[i - 1])}</span>`); h2.unshift(`<span class="${ok ? '' : 'ok2'}">${esc(b[j - 1])}</span>`); i--; j--;
      } else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { h1.unshift(`<span class="ko">${esc(a[i - 1])}</span>`); i--; }
      else { h2.unshift(`<span class="ok2">${esc(b[j - 1])}</span>`); j--; }
    }
    return `<div class="corr"><span class="l">Ce que tu as écrit</span><div class="w">${h1.join('') || '—'}</div><span class="l">${J.s[J.k].phrase || (/\s/.test(juste) && juste.length > 12) ? 'La phrase juste' : J.s[J.k].type === 'mot' ? 'Le mot juste' : 'La réponse'}</span><div class="w">${h2.join('')}</div></div>`;
  }

  const quoi = it => it.type === 'lettre' ? 'la lettre' : it.type === 'syllabe' ? 'la syllabe' : it.phrase ? 'la phrase' : 'le mot';
  const CONSIGNES = {
    ecouter: it => 'Écouter ' + quoi(it) + '.',
    choisir: it => 'Choisir ' + quoi(it) + '.',
    completer: it => 'Compléter ' + quoi(it) + '.',
    ecrire: it => 'Écrire ' + quoi(it) + '.',
    phraseTrou: () => 'Compléter la phrase.',
    phrase: () => 'Écrire la phrase.'
  };

  function rendre() {
    if (J.k >= J.s.length) return finSerie();
    const it = J.s[J.k], et = etapesDe(it);
    if (J.etape >= et.length) return finMot();
    const ex = et[J.etape], consigne = CONSIGNES[ex](it), lu = consigne + ' ' + (ex === 'phrase' || ex === 'phraseTrou' ? it.phraseDefi : aDire(it));
    let corps = '';
    if (ex === 'ecouter') corps = it.type === 'mot' ? `<div class="mot">${esc(it.mot)}</div>${it.def ? `<p class="def">${esc(it.def)}</p>` : ''}` : '';
    if (ex === 'choisir') {
      const nb = J.e.niv >= 4 || it.type !== 'mot' ? 2 : 1;
      const l = [it.mot, ...intrus(it, nb)];
      for (let x = l.length - 1; x > 0; x--) { const y = Math.floor(Math.random() * (x + 1)); [l[x], l[y]] = [l[y], l[x]]; }
      corps = `<div class="choix ${l.length === 3 ? 'trois' : ''} ${Math.max(...l.map(x => x.length)) > 10 ? 'long' : ''}">${l.map(m => `<button type="button" data-m="${esc(m)}">${esc(m)}</button>`).join('')}</div>`;
    }
    if (ex === 'completer') {
      const L = [...it.mot], t = trouDe(it.mot);
      corps = `<div class="trous">${L.map((c, i) => i === t ? '<input id="champ" maxlength="1" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Lettre manquante">' : c === ' ' ? '<span class="esp"></span>' : `<span>${esc(c)}</span>`).join('')}</div>${J.e.niv >= 3 ? accentsHTML() : ''}`;
    }
    if (ex === 'phraseTrou') {
      const a = it.phraseDefi.slice(0, it.pos), b = it.phraseDefi.slice(it.pos + it.mot.length);
      corps = `<div class="phrase-trou">${esc(a)}<input id="champ" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Mot manquant" style="width:${Math.max(4, it.mot.length + 1)}ch">${esc(b)}</div>${accentsHTML()}`;
    }
    if (ex === 'phrase') corps = `<div class="ecrire phrase-ecrire"><input id="champ" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Écrire la phrase"></div>${accentsHTML()}`;
    if (ex === 'ecrire') corps = `<div class="ecrire"><input id="champ" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Écrire ici"></div>${J.e.niv >= 3 ? accentsHTML() : ''}`;
    const montrerImage = !(it.type !== 'mot' && (ex === 'choisir' || ex === 'ecrire'));
    cadre(`<div class="consigne"><button type="button" class="hp" id="hp" aria-label="Écouter">🔊</button><p>${esc(consigne)}</p></div>
      <div class="image" id="img">${montrerImage ? grandeImage(it) : '<button type="button" class="ecoute-grand" id="ecouteGrand"><span>🔊</span>Toucher pour écouter</button>'}</div>
      <div id="zone">${corps}</div><div class="retour" id="r" role="status" aria-live="polite"></div>
      <div class="boutons" id="bts"><button type="button" class="action" id="go" ${ex === 'ecouter' ? '' : 'disabled'}>${ex === 'ecouter' ? 'Suivant ➜' : 'Vérifier'}</button></div>`);
    const hp = $('#hp'); hp.onclick = () => dire(lu, hp);
    if (!montrerImage) $('#ecouteGrand').onclick = () => dire(aDire(it), hp);
    if (P.pref.auto) setTimeout(() => dire(lu, hp), 300);
    const go = $('#go'), r = $('#r'), bts = $('#bts'), champ = $('#champ');
    let regle = false;
    const suivant = () => { J.etape++; rendre(); };
    if (ex === 'ecouter') { go.onclick = suivant; return; }
    if (ex === 'choisir') go.style.visibility = 'hidden';

    const juste = el => {
      regle = true; r.className = 'retour ok'; r.textContent = '✔ Oui !';
      const b = document.createElement('div'); b.className = 'encourage'; b.textContent = BRAVOS[Math.floor(Math.random() * BRAVOS.length)]; $('#img').append(b);
      if (!aEtoile(it, ex)) { donnerEtoile(it, ex); voler(el); }
      J.gagneMot++;
      bts.innerHTML = '<button type="button" class="action" id="go2">Suivant ➜</button>'; $('#go2').onclick = suivant; $('#go2').focus();
      if (P.pref.auto) dire('Oui !');
    };
    const faux = ecrit => {
      r.className = 'retour non'; r.textContent = '✖ Pas encore.';
      if (P.pref.auto) dire('Essaie encore.');
      bts.innerHTML = '<button type="button" class="second" id="vc">👁 Voir la correction</button><button type="button" class="action" id="re">Réessayer</button>';
      $('#re').onclick = () => { r.textContent = ''; bts.innerHTML = ''; bts.append(go); go.style.visibility = ex === 'choisir' ? 'hidden' : ''; go.disabled = !(champ && champ.value.trim()); if (champ) { champ.focus(); champ.select(); } };
      $('#vc').onclick = () => {
        regle = true;
        if (ex === 'choisir') $('#zone').innerHTML = `<div class="corr"><span class="l">${it.type === 'mot' ? 'Le mot juste' : 'La réponse'}</span><div class="w"><span class="ok2">${esc(it.mot)}</span></div></div>`;
        else if (ex === 'completer') {
          const L = [...it.mot], t = trouDe(it.mot);
          $('#zone').innerHTML = `<div class="corr"><span class="l">Ce que tu as écrit</span><div class="w">${L.map((c, i) => i === t ? `<span class="ko">${esc(norm(ecrit) || '?')}</span>` : `<span>${esc(c)}</span>`).join('')}</div><span class="l">Le mot juste</span><div class="w">${L.map((c, i) => `<span class="${i === t ? 'ok2' : ''}">${esc(c)}</span>`).join('')}</div></div>`;
        } else $('#zone').innerHTML = correction(ecrit, ex === 'phrase' ? it.phraseDefi : it.type === 'lettre' ? it.mot.toLowerCase() : it.mot);
        r.className = 'retour'; r.textContent = 'Pas d’étoile cette fois. On continue.';
        const pt = $('#pt' + J.etape); if (pt) pt.className = 'vu';
        bts.innerHTML = '<button type="button" class="action" id="go3">Suivant ➜</button>'; $('#go3').onclick = suivant; $('#go3').focus();
      };
    };
    app.querySelectorAll('.choix button').forEach(b => b.onclick = () => {
      if (regle) return;
      if (b.dataset.m === it.mot) { b.classList.add('bon'); juste(b); }
      else { b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 400); faux(null); }
    });
    if (champ) {
      champ.focus();
      champ.oninput = () => { go.disabled = !champ.value.trim(); };
      champ.onkeydown = ev => { if (ev.key === 'Enter' && !go.disabled && go.isConnected) go.click(); };
      app.querySelectorAll('.accents button').forEach(b => b.onclick = () => {
        const s = champ.selectionStart ?? champ.value.length, f = champ.selectionEnd ?? s;
        if (champ.maxLength === 1) champ.value = b.textContent; else champ.value = champ.value.slice(0, s) + b.textContent + champ.value.slice(f);
        champ.focus(); const p = s + 1; try { champ.setSelectionRange(p, p); } catch (e) {} champ.oninput();
      });
    }
    go.onclick = () => {
      if (regle) return;
      const attendu = ex === 'completer' ? [...it.mot][trouDe(it.mot)] : ex === 'phrase' ? it.phraseDefi : it.mot;
      if (pareil(champ.value, attendu)) { champ.classList.add('ok-champ'); champ.readOnly = true; juste(champ); }
      else faux(champ.value);
    };
  }
  const accentsHTML = () => `<div class="accents" aria-label="Lettres avec accent">${['é', 'è', 'ê', 'à', 'ç', 'ô', 'î', 'û'].map(a => `<button type="button" tabindex="-1">${a}</button>`).join('')}</div>`;

  function finMot() {
    const it = J.s[J.k], m = exercices(it).length, n = exercices(it).filter(x => aEtoile(it, x)).length;
    cadre(`<div class="bravo"><div><div class="g">${'★ '.repeat(n)}<span class="vide">${'★ '.repeat(m - n)}</span></div>
      <h2>${n === m ? 'Bravo !' : 'Bien travaillé !'}</h2><p>${quoi(it).replace(/^./, c => c.toUpperCase())} : <b>${esc(it.mot)}</b></p></div></div>
      <div class="boutons"><button type="button" class="action" id="go">${J.k + 1 < J.s.length ? 'Suivant ➜' : 'Voir ma série ➜'}</button></div>`);
    $('#go').onclick = () => { J.k++; J.etape = 0; J.gagneMot = 0; rendre(); };
    $('#go').focus();
    if (P.pref.auto) dire(n === m ? 'Bravo !' : 'Bien travaillé !');
  }
  function finSerie() {
    const n = etoilesSerie(J.s), m = maxSerie(J.s), med = n === m;
    const suiv = J.i + 1 < J.e.series.length ? `#s/${J.e.id}/${J.i + 1}` : (() => { const k = ETAPES.indexOf(J.e); return k + 1 < ETAPES.length ? `#s/${ETAPES[k + 1].id}/0` : '#'; })();
    cadre(`<div class="bravo"><div><div class="g" style="font-size:80px">${med ? '🏅' : '★'}</div>
      <h2>${med ? 'Médaille gagnée !' : 'Série terminée !'}</h2><p>★ ${n} sur ${m}</p>
      ${med ? '' : '<p style="color:var(--doux)">Tu peux refaire la série pour gagner toutes les étoiles.</p>'}</div></div>
      <div class="boutons">${med ? '' : '<button type="button" class="second" id="refaire">↺ Refaire</button>'}<button type="button" class="action" id="go">Série suivante ➜</button></div>`);
    $('#go').onclick = () => aller(suiv);
    const rf = $('#refaire'); if (rf) rf.onclick = () => jouer(J.e, J.i);
    if (P.pref.auto) dire(med ? 'Médaille gagnée !' : 'Série terminée !');
  }

  /* ---------- Menu ---------- */
  const menu = $('#menu');
  const libAuto = () => P.pref.auto ? '🔊 Lecture automatique : oui' : '🔈 Lecture automatique : non';
  function ouvrirMenu() { menu.hidden = false; menu.querySelector('[data-menu="auto"]').textContent = libAuto(); menu.querySelector('[data-menu="chemin"]').focus(); }
  menu.onclick = ev => {
    const b = ev.target.closest('[data-menu]'); if (!b) { if (ev.target === menu) menu.hidden = true; return; }
    const a = b.dataset.menu;
    if (a === 'fermer') menu.hidden = true;
    if (a === 'chemin') { menu.hidden = true; aller('#'); }
    if (a === 'taille') { P.pref.z = P.pref.z >= 1.3 ? 1 : +(P.pref.z + 0.15).toFixed(2); document.documentElement.style.setProperty('--z', P.pref.z); sauver(); }
    if (a === 'auto') { P.pref.auto = !P.pref.auto; b.textContent = libAuto(); sauver(); }
  };
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') menu.hidden = true; });

  /* ---------- Navigation ---------- */
  function aller(h) { if (location.hash === h || (h === '#' && !location.hash)) route(); else location.hash = h; }
  function route() {
    try { speechSynthesis.cancel(); } catch (e) {}
    menu.hidden = true; window.scrollTo(0, 0);
    const p = location.hash.replace(/^#/, '').split('/');
    const e = ETAPES.find(x => x.id === p[1]);
    if (p[0] === 's' && e && e.series[+p[2]]) jouer(e, +p[2]);
    else if (p[0] === 'e' && e) vueEtape(e);
    else accueil();
  }
  window.addEventListener('hashchange', route);
  route();
  window.LECTURE = { ETAPES, P };
})();
