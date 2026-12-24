'use strict';
/* Moteur commun des parcours illustrés (BD) : cps-stress, cps-refus, cps-colere et cps-pilotes.
   Chaque dossier garde son data.js :
   - const STORY = {…}  + const ALT = {…}       (BD à embranchements : stress, refus, colère) ;
   - const PILOTS = {…} + const PICTURES = {…}  (parcours « À toi d'essayer », choisis par ?parcours=…),
     transformés ici en STORY par fromPilot().
   Repères pour l'enseignant visibles seulement avec ?prof=1.
   Le carnet ne reçoit que les réponses « Et moi ? » : window.CPSMoi.carnet.noter({code, titre, fam}, label, valeur). */
(function () {
  const root = document.getElementById('app');
  const params = new URLSearchParams(location.search);
  const PROF = params.get('prof') === '1';
  const HOME_ANCHOR = 'cps-cap-parcours-illustres';

  /* ---------- petits outils ---------- */
  function el(tag, cls, text) { const x = document.createElement(tag); if (cls) x.className = cls; if (text !== undefined) x.textContent = text; return x; }
  function btn(text, fn, cls) { const b = el('button', cls || 'option', text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function shuffle(list) { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function join(parts) { return parts.filter(Boolean).map(t => String(t).trim()).filter(Boolean).map(t => /[.!?…:»]$/.test(t) ? t : t + '.').join(' '); }
  function lowerFirst(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
  function capable(t) { return 'être capable ' + (/^[aeiouéèêàâîôûh]/i.test(t) ? 'd’' : 'de ') + lowerFirst(t); }

  /* ---------- lecture à voix haute ---------- */
  let speaking = null;
  function stop() {
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) { /* rien */ }
    if (speaking) { speaking.textContent = 'Écouter'; speaking.setAttribute('aria-label', 'Écouter cette étape'); speaking = null; }
  }
  function audio(getText) {
    const b = btn('Écouter', () => {
      if (speaking === b) { stop(); return; }
      stop();
      if (!('speechSynthesis' in window)) { b.textContent = 'Lecture indisponible'; return; }
      try {
        const u = new SpeechSynthesisUtterance(getText());
        u.lang = 'fr-FR'; u.rate = 0.9;
        b.textContent = 'Arrêter'; b.setAttribute('aria-label', 'Arrêter la lecture'); speaking = b;
        u.onend = u.onerror = () => { if (speaking === b) { speaking = null; b.textContent = 'Écouter'; b.setAttribute('aria-label', 'Écouter cette étape'); } };
        speechSynthesis.speak(u);
      } catch (e) { stop(); }
    }, 'audio');
    b.setAttribute('aria-label', 'Écouter cette étape');
    return b;
  }
  /* Ce qui est affiché dans la zone de réponse, dans l'ordre de l'écran (choix mélangés compris). */
  function shown(area) {
    let n = 0;
    let w = 0;
    return Array.from(area.querySelectorAll('[data-say]')).filter(x => !x.hidden && x.textContent.trim() && (x.tagName === 'SUMMARY' || !(x.parentElement && x.parentElement.closest('details:not([open])')))).map(x => {
      const how = x.getAttribute('data-say');
      if (how === 'n') return 'Choix ' + (++n) + ' : ' + x.textContent.trim();
      if (how === 'w') return 'Mot ' + (++w) + ' : ' + x.textContent.trim();
      return (how ? how + ' ' : '') + x.textContent.trim();
    });
  }

  /* ---------- adaptateur : parcours « À toi d'essayer » → STORY ---------- */
  function fromPilot(p) {
    const nodes = {}, n = p.steps.length;
    p.steps.forEach((s, i) => {
      const id = 'e' + (i + 1);
      const node = {
        title: s.kind === 'moi' ? (s.title || 'Et moi ?') : '',
        phase: i, step: (i + 1) + ' / ' + n,
        image: s.image, text: s.text, condition: s.condition, q: s.q,
        next: i + 1 < n ? 'e' + (i + 2) : 'bilan',
        hints: s.hint ? [s.hint] : [],
        explanation: s.ex || ''
      };
      if (s.kind === 'choice') Object.assign(node, { type: 'choice', options: s.options, valid: [s.correct], whys: (s.whys || []).map(w => w || ''), reveal: 'La bonne réponse : ' + s.options[s.correct] + ' ' + s.ex });
      else if (s.kind === 'multi') Object.assign(node, { type: 'multi', options: s.options, valid: s.correct, reveal: 'Les deux indices : ' + s.correct.map(k => s.options[k]).join(' ') + ' ' + s.ex });
      else if (s.kind === 'families') Object.assign(node, { type: 'families', pairs: s.pairs, families: s.families, reveal: '' });
      else if (s.kind === 'order') Object.assign(node, { type: 'order', parts: s.parts, reveal: 'La phrase : ' + s.parts.join(' ') + ' ' + s.ex });
      else if (s.kind === 'compare') Object.assign(node, { type: 'compare', cards: s.cards, explanation: s.ex || 'Tu as vu les deux conséquences. Tu peux maintenant choisir.', reveal: '' });
      else if (s.kind === 'phrase') Object.assign(node, { type: 'text', prefix: s.prefix, suggestions: s.words });
      else if (s.kind === 'moi') Object.assign(node, { type: 'moi', questions: s.questions });
      nodes[id] = node;
    });
    return {
      title: p.title, objective: p.objective, code: p.code, fam: p.fam, theme: p.theme,
      anchor: HOME_ANCHOR, introImage: p.image, endImage: p.image,
      intro: 'Une étape à la fois. Tu peux demander un indice.',
      phases: p.steps.map(s => s.tag), reference: p.ref, teacher: p.teacher,
      transfer: p.transfer, takeaways: [], start: 'e1', score: true, nodes
    };
  }

  /* ---------- quel parcours ? ---------- */
  let D, PICS;
  if (typeof PILOTS !== 'undefined') {
    PICS = PICTURES;
    const key = params.get('parcours');
    if (!Object.prototype.hasOwnProperty.call(PILOTS, key)) { home(); return; }
    D = fromPilot(PILOTS[key]);
  } else {
    D = STORY; PICS = ALT;
  }
  const START = D.start || 'situation';
  if (D.theme) document.body.className = D.theme;
  document.title = D.title;

  let current = 'intro', history = [], drafts = {}, solved = {}, messageValues = {};
  let ui = {}, moiValues = {}; /* état de chaque étape (exercices composés, retour affiché) ; réponses « Et moi ? » par question */
  let helped = {}, missed = {}, scored = {}, noted = {};

  function picture(name) { const f = el('figure'), im = el('img'); im.src = 'images/' + name + '.jpg'; im.alt = PICS[name] || ''; im.width = 1200; im.height = 800; f.append(im); return f; }
  function isMain(speaker) { return !!D.character && String(speaker || '').startsWith(D.character); }
  function bubble(speaker, text) { const b = el('div', 'speech initial-speech ' + (isMain(speaker) ? 'lina' : 'other')); b.append(el('strong', 'speaker', speaker), el('p', null, text)); return b; }
  function spoken(speaker) { return String(speaker || '').replace(' — pensée', ' pense'); }
  function written(id) { const n = D.nodes[id]; return !!n && ['text', 'message', 'moi'].includes(n.type); }

  function go(id) { if (id === current) return; history.push(current); current = id; render(); }
  function back() { if (history.length) { current = history.pop(); render(); } }
  function replay() { const kept = {}; for (const [id, v] of Object.entries(drafts)) if (written(id)) kept[id] = v; drafts = kept; solved = {}; ui = {}; history = ['intro']; current = 'intro'; go('actions'); }
  function restart() { current = 'intro'; history = []; drafts = {}; solved = {}; ui = {}; messageValues = {}; moiValues = {}; helped = {}; missed = {}; scored = {}; render(); }

  function objective() { const p = el('p', 'objective'); p.append(el('strong', null, 'Ton objectif : '), document.createTextNode(capable(D.objective))); return p; }
  function base() {
    stop(); root.replaceChildren();
    const nav = el('nav'), a = el('a', null, '← Retour');
    a.href = '../index.html#' + (D.anchor || HOME_ANCHOR);
    nav.append(a, btn('A+', () => document.body.classList.toggle('large'), 'small'));
    root.append(nav);
    const h = el('h1', null, D.title); h.tabIndex = -1; root.append(h); return h;
  }
  function teacher() { if (!PROF) return; const d = el('details', 'teacher'); d.append(el('summary', null, 'Repères pour l’enseignant'), el('p', null, D.reference), el('p', null, D.teacher)); root.append(d); }
  function finish(heading) { teacher(); heading.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  function carnet(label, value) {
    const k = label + '\n' + value;
    if (noted[k]) return true;
    try { if (window.CPSMoi && window.CPSMoi.carnet) { window.CPSMoi.carnet.noter({ code: D.code || '', titre: D.title, fam: D.fam || '' }, label, value); noted[k] = true; return true; } } catch (e) { /* carnet absent */ }
    return false;
  }

  /* ---------- la case de BD : image + bulles ---------- */
  function scene(s) {
    const lines = s.dialogue || [];
    if (!s.image && !lines.length) return null;
    const frame = el('div', 'comic-frame');
    if (s.image) frame.append(picture(s.image));
    if (!lines.length && s.type !== 'bubbles') return frame;
    const dialogue = el('div', 'comic-dialogue');
    const chosen = solved[current] && drafts[current] && s.type === 'bubbles';
    const hideMain = chosen && current !== D.observationNode;
    for (const line of lines.filter(l => !(hideMain && isMain(l.speaker)))) dialogue.append(bubble(line.speaker, line.text));
    const selected = el('div', 'speech selected-speech'); selected.id = 'selected-speech'; selected.setAttribute('role', 'status');
    if (chosen) selected.append(el('strong', 'speaker', s.speaker || D.character), el('p', null, drafts[current])); else selected.hidden = true;
    dialogue.append(selected); frame.append(dialogue); return frame;
  }
  function showSpeech(s, text) {
    if (current !== D.observationNode) document.querySelectorAll('.comic-frame .initial-speech').forEach(b => { if (isMain(b.querySelector('.speaker')?.textContent)) b.hidden = true; });
    const b = document.getElementById('selected-speech'); if (!b) return;
    b.hidden = false; b.replaceChildren(el('strong', 'speaker', s.speaker || D.character), el('p', null, text));
  }
  function clearSpeech() {
    document.querySelectorAll('.comic-frame .initial-speech').forEach(b => { b.hidden = false; });
    const b = document.getElementById('selected-speech'); if (b) { b.replaceChildren(); b.hidden = true; }
  }
  function context(s) {
    if (!s.text) return null;
    if (current === START || !(s.dialogue && s.dialogue.length)) return el('p', 'context', s.text);
    const d = el('details', 'scene-context'); d.append(el('summary', null, 'Relire la situation'), el('p', 'context', s.text)); return d;
  }

  /* ---------- récapitulatif en BD (bilan) ---------- */
  function recap() {
    const panels = [];
    let number = 0;
    for (const id of history.filter(i => D.nodes[i])) {
      const node = D.nodes[id];
      if (!node.dialogue || !node.dialogue.length) continue;
      const panel = el('article', 'recap-panel');
      panel.append(el('h3', null, 'Case ' + (++number) + ' — ' + node.title), picture(node.image));
      const lines = el('div', 'comic-dialogue');
      const chosen = solved[id] ? drafts[id] : null;
      const said = (chosen && ['bubbles', 'branches'].includes(node.type) && id !== D.observationNode)
        ? [...node.dialogue.filter(l => !isMain(l.speaker)), { speaker: id === 'reactions' ? D.reactionSpeaker : (node.speaker || D.character), text: chosen }]
        : node.dialogue;
      for (const l of said) lines.append(bubble(l.speaker, l.text));
      if (id === D.observationNode && chosen) lines.append(el('p', 'emotion-note', D.observationLabel + chosen));
      panel.append(lines); panels.push(panel);
    }
    if (!panels.length) return null;
    const section = el('section', 'comic-recap');
    section.append(el('h2', null, 'Mon parcours en BD'), el('p', null, 'Voici le chemin que tu as suivi. Les suites sont des exemples : dans la vraie vie, cela peut se passer autrement.'), ...panels);
    return section;
  }

  /* ---------- « Et moi ? » ---------- */
  function moiStep(s) {
    const card = el('section', 'card moi-step'), feedback = el('p', 'feedback'), fields = [];
    feedback.setAttribute('role', 'status');
    card.append(el('h2', 'scene-title', s.title || 'Et moi ?'));
    if (s.text) card.append(el('p', 'context', s.text));
    card.append(audio(() => join([s.title || 'Et moi ?', s.text, ...s.questions.map(x => x.q + ' ' + (x.words || []).join(', ')), feedback.textContent])));
    s.questions.forEach((x, i) => {
      const lab = el('label', null, x.q), ta = el('textarea');
      ta.id = 'moi-' + i; ta.rows = 2; ta.maxLength = 300; lab.htmlFor = ta.id;
      const prev = (moiValues[current] || {})[i];
      if (prev) ta.value = prev;
      card.append(lab);
      if (x.words) { const w = el('div', 'moi-words'); x.words.forEach(t => w.append(btn(t, () => { ta.value = t; }, 'word-button'))); card.append(w); }
      card.append(ta); fields.push([x, ta]);
    });
    const keep = btn('Garder mes réponses', () => {
      const filled = fields.filter(([, ta]) => ta.value.trim());
      if (!filled.length) { feedback.textContent = 'Tu n’as rien écrit. Tu peux écrire une réponse ou passer.'; return; }
      moiValues[current] = fields.map(([, ta]) => ta.value.trim());
      drafts[current] = filled.map(([x, ta]) => x.q + ' ' + ta.value.trim()).join('\n');
      let saved = false;
      filled.forEach(([x, ta]) => { if (carnet(x.carnet || x.q, ta.value.trim())) saved = true; });
      feedback.textContent = saved ? 'C’est noté dans ton carnet, sur cet ordinateur. Personne d’autre ne le reçoit.' : 'C’est gardé dans cette page. Rien n’est envoyé.';
    }, 'option');
    card.append(keep, btn('Je préfère passer', () => go(s.next), 'help'), feedback, navigation(btn('Continuer →', () => go(s.next), 'next')), el('p', 'no-block', 'Ces questions sont facultatives. Rien n’est noté.'));
    return card;
  }
  function navigation(nextBtn) {
    const nav = el('div', 'story-navigation');
    if (history.length) nav.append(btn('Étape précédente', back, 'help'));
    if (nextBtn) nav.append(nextBtn);
    return nav;
  }

  /* ---------- écrans ---------- */
  function intro(heading) {
    const c = el('section', 'card');
    const freedom = 'Pour avancer, réponds à chaque choix. Les indices peuvent t’aider. Les phrases à écrire sont facultatives.';
    c.append(objective(), picture(D.introImage), el('p', null, D.intro), el('p', 'freedom', freedom),
      audio(() => join([D.title, 'Ton objectif : ' + capable(D.objective), D.intro, freedom])),
      btn('Commencer', () => go(START), 'next'));
    root.append(c); finish(heading);
  }

  function scoreLines() {
    if (!D.score) return [];
    const ids = Object.keys(scored), first = ids.filter(id => scored[id]).length, lines = [];
    if (ids.length) lines.push(first + ' / ' + ids.length + ' réponses trouvées du premier coup, sans indice.');
    lines.push((first < ids.length ? 'Tu as trouvé les autres avec les retours et les indices. ' : '') + 'Tes phrases personnelles ne sont pas notées.');
    const skipped = Object.keys(D.nodes).filter(id => D.nodes[id].type === 'text' && history.concat(current).includes(id) && (!drafts[id] || !drafts[id].trim() || drafts[id] === 'Je ne sais pas encore')).length;
    if (skipped) lines.push(skipped + (skipped > 1 ? ' propositions passées.' : ' proposition passée.') + ' Tu pourras y revenir avec ton professeur.');
    return lines;
  }

  function bilan(heading) {
    root.append(el('p', 'progress', 'Parcours terminé'));
    const c = el('section', 'card');
    c.append(objective(), picture(D.endImage));
    const said = ['Parcours terminé'];
    if (D.takeaways && D.takeaways.length) {
      const list = el('ul'); D.takeaways.forEach(t => list.append(el('li', null, t)));
      c.append(el('h2', null, 'Ce que je retiens'), list); said.push('Ce que je retiens', ...D.takeaways);
    }
    const lines = scoreLines(); lines.forEach(t => c.append(el('p', null, t))); said.push(...lines);
    if (D.nodes.actions) { const t = 'Il y a plusieurs façons d’agir. Tu peux revenir en essayer une autre.'; c.append(el('p', null, t)); said.push(t); }
    said.push('À essayer à deux', D.transfer);
    c.append(audio(() => join(said)));
    const kept = Object.entries(drafts).filter(([id, v]) => v && v.trim() && D.nodes[id]);
    if (kept.length) {
      const d = el('details', 'notes'); d.append(el('summary', null, 'Revoir mes réponses'));
      for (const [id, value] of kept) { const n = D.nodes[id]; d.append(el('h3', null, n.title || D.phases[n.phase]), el('p', null, (n.prefix ? n.prefix + ' ' : '') + value)); }
      c.append(d);
    }
    c.append(el('h2', null, 'À essayer à deux'), el('p', null, D.transfer), el('p', 'private', 'Tes réponses restent sur cet ordinateur. Le site ne les envoie à personne.'));
    if (D.nodes.actions) c.append(btn('Explorer une autre action', replay));
    c.append(btn('Recommencer', restart, 'next'));
    const r = recap(); if (r) root.append(r);
    root.append(c); finish(heading);
  }

  function step(heading, s) {
    const card = el('section', 'card');
    if (s.title) card.append(el('h2', 'scene-title', s.title));
    const sc = scene(s); if (sc) card.append(sc);
    const ctx = context(s); if (ctx) card.append(ctx);
    if (s.condition) card.append(el('p', 'condition', s.condition));
    const q = el('h2'), cut = s.q.indexOf(' ');
    q.append(el('strong', null, s.q.slice(0, cut)), document.createTextNode(s.q.slice(cut)));
    card.append(q);

    const area = el('div', 'answers'), feedback = el('p', 'feedback'), aid = el('p', 'feedback aid');
    feedback.setAttribute('role', 'status'); aid.setAttribute('role', 'status');
    const mustAnswer = ['choice', 'bubbles', 'multi', 'families', 'order', 'compare'].includes(s.type);
    const counts = ['choice', 'bubbles', 'multi', 'families', 'order'].includes(s.type);
    let wrong = 0;
    const st = ui[current] = ui[current] || {};
    function say(t) { feedback.textContent = t; st.fb = t; }
    const nextBtn = s.type === 'branches' ? null : btn('Continuer →', () => { if (mustAnswer && !solved[current]) return; go(s.next); }, 'next');
    if (nextBtn) nextBtn.disabled = mustAnswer && !solved[current];
    const id = current;
    function remember(v) { drafts[id] = v; }
    function unlock() {
      if (counts && !(id in scored)) scored[id] = !missed[id] && !helped[id];
      solved[id] = true; if (nextBtn) nextBtn.disabled = false;
    }
    function good(text) { say('Oui. ' + (text || s.explanation)); aid.textContent = ''; }
    function bad(text, again) { wrong++; missed[id] = true; say('Pas tout à fait : ' + (text || (s.hints && s.hints[Math.min(wrong - 1, s.hints.length - 1)]) || 'compare avec la situation.') + ' ' + (again || 'Essaie une autre réponse.')); }
    function press(b) { area.querySelectorAll('[aria-pressed]').forEach(x => x.setAttribute('aria-pressed', 'false')); b.classList.remove('is-wrong'); b.setAttribute('aria-pressed', 'true'); }
    function cross(b) { b.classList.add('is-wrong'); b.setAttribute('aria-pressed', 'false'); }

    card.append(audio(() => join([
      s.text,
      ...Array.from(card.querySelectorAll('.comic-dialogue .speech:not([hidden])')).map(b => spoken(b.querySelector('.speaker')?.textContent) + ' : ' + (b.querySelector('p')?.textContent || '')),
      s.condition, s.q, ...shown(area), feedback.textContent, aid.textContent
    ])));

    if (s.type === 'choice') {
      shuffle(s.options.map((text, i) => ({ text, i }))).forEach(({ text, i }) => {
        const b = btn(text, () => {
          if (s.valid.includes(i)) { press(b); remember(text); unlock(); good(); }
          else { cross(b); bad(s.whys && s.whys[i]); }
        }, 'option speech-choice');
        b.dataset.say = 'n';
        b.setAttribute('aria-pressed', String(!!solved[id] && drafts[id] === text));
        area.append(b);
      });
    }
    if (s.type === 'bubbles') {
      const opts = s.options.map(o => typeof o === 'string' ? { text: o } : o);
      shuffle(opts.filter(o => !o.aside)).concat(opts.filter(o => o.aside)).forEach(o => {
        const b = btn(o.text, () => {
          if (o.wrong) { cross(b); bad(o.why, 'Essaie une autre bulle.'); return; }
          press(b);
          if (o.aside) { delete drafts[id]; unlock(); clearSpeech(); good(o.why); return; }
          remember(o.text); unlock(); showSpeech(s, o.text); good(o.why || s.explanation);
        }, 'option speech-choice' + (o.aside ? ' aside-choice' : ''));
        b.dataset.say = 'n';
        b.setAttribute('aria-pressed', String(!!solved[id] && drafts[id] === o.text));
        area.append(b);
      });
    }
    if (s.type === 'branches') {
      shuffle(s.options).forEach(o => {
        const b = btn(o.label, () => {
          if (o.wrong) { cross(b); bad(o.why, 'Choisis une autre action.'); return; }
          remember(o.label); solved[id] = true; go(o.to);
        }, 'option branch speech-choice');
        b.dataset.say = 'n'; area.append(b);
      });
    }
    if (s.type === 'multi') {
      const selected = st.selected = st.selected || new Set();
      shuffle(s.options.map((text, i) => ({ text, i }))).forEach(({ text, i }) => {
        const b = btn(text, () => { if (selected.has(i)) selected.delete(i); else selected.add(i); b.classList.remove('is-wrong'); b.setAttribute('aria-pressed', String(selected.has(i))); }, 'option speech-choice');
        b.dataset.say = 'n'; b.setAttribute('aria-pressed', String(selected.has(i))); area.append(b);
      });
      area.append(btn('Vérifier', () => {
        const ok = selected.size === s.valid.length && s.valid.every(i => selected.has(i));
        if (ok) { remember(s.valid.map(i => s.options[i]).join(' ')); unlock(); good(); }
        else bad(selected.size !== s.valid.length ? 'il faut choisir ' + (s.valid.length === 2 ? 'deux' : s.valid.length) + ' propositions.' : null);
      }, 'option check'));
    }
    if (s.type === 'families') {
      if (!st.fam) st.fam = { item: 0, done: [] };
      const fam = st.fam;
      const count = el('p', 'subcount'), word = el('p', 'word'), opts = el('div', 'family-options');
      word.setAttribute('aria-live', 'polite'); word.dataset.say = 'Mot à classer :';
      area.append(count, word, opts);
      const done = fam.done;
      const draw = () => {
        const item = fam.item;
        if (item >= s.pairs.length) { word.textContent = 'Les ' + s.pairs.length + ' mots sont classés.'; word.dataset.say = ''; count.textContent = ''; opts.replaceChildren(); return; }
        count.textContent = 'Mot ' + (item + 1) + ' / ' + s.pairs.length;
        word.textContent = s.pairs[item][0];
        opts.replaceChildren();
        s.families.forEach(f => {
          const b = btn(f, () => {
            if (f !== s.pairs[item][1]) { cross(b); bad('« ' + s.pairs[item][0] + ' » n’est pas de cette famille.'); return; }
            done.push(s.pairs[item].join(' → ')); fam.item++;
            draw();
            if (fam.item === s.pairs.length) { remember(done.join(' ; ')); unlock(); good(); }
            else say('Oui.');
          });
          b.dataset.say = 'n'; opts.append(b);
        });
      };
      draw();
    }
    if (s.type === 'order') {
      if (!st.chosen) st.chosen = [];
      const line = el('p', 'sentence'), pool = el('div', 'chips');
      line.dataset.say = 'Ta phrase :';
      area.append(line, pool);
      const chips = st.chips = st.chips || shuffle(s.parts.map((text, i) => ({ text, i })));
      const update = () => {
        line.textContent = st.chosen.map(i => s.parts[i]).join(' ');
        pool.replaceChildren();
        chips.filter(x => !st.chosen.includes(x.i)).forEach(x => { const b = btn(x.text, () => { st.chosen.push(x.i); update(); }); b.dataset.say = 'n'; pool.append(b); });
      };
      update();
      area.append(btn('Recommencer la phrase', () => { st.chosen = []; update(); }, 'help'), btn('Vérifier', () => {
        const chosen = st.chosen;
        if (chosen.length === s.parts.length && chosen.every((x, i) => x === i)) { remember(s.parts.join(' ')); unlock(); good(); }
        else bad();
      }, 'option check'));
    }
    if (s.type === 'compare') {
      const seen = st.seen = st.seen || new Set();
      s.cards.forEach((c, i) => {
        const box = el('section', 'compare'), out = el('p');
        out.dataset.say = '';
        const b = btn(c.label, () => { out.textContent = c.effect; b.setAttribute('aria-expanded', 'true'); seen.add(i); if (seen.size === s.cards.length) { unlock(); say(s.explanation); } }, 'option speech-choice compare-card');
        b.dataset.say = 'n'; b.setAttribute('aria-expanded', String(seen.has(i)));
        if (seen.has(i)) out.textContent = c.effect;
        box.append(b, out); area.append(box);
      });
    }
    if (s.type === 'text') {
      const label = el('label', null, 'Ta proposition (facultative)' + (s.prefix ? ' : ' + s.prefix + '…' : '')), ta = el('textarea');
      ta.id = 'proposition'; ta.rows = 2; ta.maxLength = 400; ta.value = drafts[id] && drafts[id] !== 'Je ne sais pas encore' ? drafts[id] : ''; label.htmlFor = ta.id;
      ta.addEventListener('input', () => remember(ta.value));
      label.dataset.say = '';
      area.append(label, ta);
      if (s.suggestions) {
        const d = el('details', 'bank'), sum = el('summary', null, 'Des mots pour m’aider');
        sum.dataset.say = ''; d.append(sum);
        s.suggestions.forEach(t => { const w = btn(t, () => { ta.value = t; remember(t); say('Tu peux changer la phrase ou continuer.'); }, 'word-button'); w.dataset.say = 'w'; d.append(w); });
        area.append(d);
      }
      area.append(btn('Je ne sais pas encore', () => { remember('Je ne sais pas encore'); say('Ce n’est pas grave. Regarde les indices ou continue.'); }, 'help'));
    }
    if (s.type === 'message') {
      for (const [i, [label, placeholder]] of s.fields.entries()) {
        const lab = el('label', null, label), ta = el('textarea');
        ta.id = 'message-' + i; ta.rows = 1; ta.maxLength = 200; ta.placeholder = placeholder; ta.value = messageValues[i] || ''; lab.htmlFor = ta.id;
        lab.dataset.say = '';
        ta.addEventListener('input', () => { messageValues[i] = ta.value; remember(s.fields.map(([l], k) => messageValues[k] ? l + ' ' + messageValues[k] : '').filter(Boolean).join('\n')); });
        area.append(lab, ta);
      }
      area.append(el('p', 'private', 'Ta phrase n’est pas corrigée par l’ordinateur. Tu peux laisser des cases vides.'));
    }

    if (st.fb) feedback.textContent = st.fb;
    card.append(area, feedback);
    const hints = el('div', 'hints'), list = s.hints || [];
    list.forEach((h, i) => hints.append(btn(list.length > 1 ? 'Indice ' + (i + 1) : 'Indice', () => { helped[id] = true; aid.textContent = h; }, 'help')));
    const reveal = 'reveal' in s ? s.reveal : s.explanation;
    if (reveal) hints.append(btn('Voir une explication', () => { helped[id] = true; aid.textContent = reveal; }, 'help'));
    if (hints.childNodes.length) card.append(hints);
    card.append(aid);
    if (s.replay) card.append(btn('Essayer une autre action', replay, 'help'));
    card.append(navigation(nextBtn));
    const rule = {
      branches: 'Choisis une action pour voir la suite.',
      multi: 'Choisis deux propositions, puis clique sur « Vérifier ».',
      families: 'Classe chaque mot pour continuer.',
      order: 'Remets la phrase dans l’ordre pour continuer.',
      compare: 'Ouvre chaque carte pour continuer.'
    }[s.type] || (mustAnswer ? 'Choisis une réponse pour continuer.' : 'Cette étape est facultative.');
    card.append(el('p', 'no-block', rule));
    root.append(card); finish(heading);
  }

  function render() {
    const heading = base();
    root.dataset.etape = current;
    if (current === 'intro') return intro(heading);
    if (current === 'bilan') return bilan(heading);
    const s = D.nodes[current];
    root.append(el('p', 'progress', D.phases[s.phase] + (s.step ? ' · ' + s.step : '')));
    if (s.type === 'moi') { root.append(moiStep(s)); finish(heading); return; }
    step(heading, s);
  }

  /* ---------- accueil des parcours « À toi d'essayer » (sans ?parcours=) ---------- */
  function home() {
    document.title = 'À toi d’essayer';
    const nav = el('nav'), a = el('a', null, '← Retour');
    a.href = '../index.html#' + HOME_ANCHOR;
    nav.append(a, btn('A+', () => document.body.classList.toggle('large'), 'small'));
    root.replaceChildren(nav, el('h1', null, 'À toi d’essayer'), el('p', 'intro', 'Observe, essaie, puis utilise tes propres mots.'));
    const grid = el('div', 'tiles');
    for (const [id, v] of Object.entries(PILOTS)) {
      const t = el('a', 'tile ' + v.theme); t.href = '?parcours=' + id + (PROF ? '&prof=1' : '');
      const f = el('figure'), im = el('img'); im.src = 'images/' + v.image + '.jpg'; im.alt = PICTURES[v.image] || ''; im.width = 1200; im.height = 800; f.append(im);
      const o = el('p', 'objective'); o.append(el('strong', null, 'Ton objectif : '), document.createTextNode(capable(v.objective)));
      t.append(f, el('h2', null, v.title), o); grid.append(t);
    }
    root.append(grid);
  }

  window.addEventListener('pagehide', stop);
  render();
})();
