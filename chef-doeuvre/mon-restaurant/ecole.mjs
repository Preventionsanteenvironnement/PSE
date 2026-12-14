// ecole.mjs — « L'École du chef » (maquette du 13/12/2026) : exercices notés sur 10, à refaire.
// Gains (points, 10 points = 1 étoile) : 1er essai = 5 points par point de la note ; ensuite seulement les points AU-DELÀ de la meilleure note
// (on ne gagne rien à refaire la même note) ; 10/10 la première fois : +20 ; thème parfait : +50.
// Tout est gardé dans etat.ecole (essais, première note, meilleure note, dernières notes) :
// enregistré avec le restaurant, donc sur Firebase avec le code de l'élève.
import { THEMES, NIVEAUX } from './ecole-donnees.mjs';
import { enEtoiles } from './economie.mjs'; // plus d'euros : des étoiles (Brahim, 14/12/2026)

export const GAINS_ECOLE = { point: 5, parfait: 20, theme: 50 };
const N = 10;
const melanger = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const etoiles = n => n >= 10 ? 3 : n >= 8 ? 2 : n >= 6 ? 1 : 0;
const aujourdhui = () => new Date().toISOString().slice(0, 10);

export function creerEcole(ctx) {
  // ctx : { fc, entete(titre, retour), son, dire, esc, fmt, gagner, enregistrer, etat(), vignettes(el) }
  const { fc, son, dire, esc, fmt } = ctx;
  let theme = null, s = null; // s = séance en cours { ex, items, i, points, rep, erreurs }
  const E = () => { const e = ctx.etat(); e.ecole = e.ecole || {}; e.ecoleBadges = e.ecoleBadges || {}; return e; };
  const fiche = id => E().ecole[id];

  // ── Accueil : les thèmes ──
  function accueil() {
    const e = E();
    return `<div class="ec-intro">${son('L’École du chef. Choisis un thème. Chaque exercice est noté sur dix. Tu peux le refaire autant de fois que tu veux : tu gagnes des étoiles chaque fois que tu bats ta meilleure note.')}
      <div><b>Entraîne-toi, bats ton record, gagne des étoiles.</b><small>Chaque exercice est noté sur 10. 1er essai : <b>${enEtoiles(GAINS_ECOLE.point)} ⭐ par point</b>. Ensuite : ${enEtoiles(GAINS_ECOLE.point)} ⭐ par point gagné sur ta meilleure note.</small></div></div>
      <div class="ec-themes">${THEMES.map(t => {
        const ex = t.exercices || [], tot = ex.length * 3, got = ex.reduce((n, x) => n + etoiles(fiche(x.id)?.meilleure || 0), 0);
        return `<button class="ec-theme ${t.bientot ? 'bientot' : ''}" style="--c:${t.couleur}" ${t.bientot ? 'disabled' : `data-e="theme:${t.id}"`}>
          <span class="ico">${t.emoji}</span><b>${esc(t.nom)}</b><small>${esc(t.texte)}</small>
          ${t.bientot ? '<span class="ec-pastille">Bientôt</span>' : `<span class="ec-jauge"><i style="width:${tot ? got / tot * 100 : 0}%"></i></span><span class="ec-pastille">${got} / ${tot} ★${e.ecoleBadges[t.id] ? ' · 🏅' : ''}</span>`}</button>`;
      }).join('')}</div>`;
  }

  // ── Un thème : ses exercices par niveau ──
  function dessinerTheme() {
    const t = theme, e = E();
    fc.innerHTML = ctx.entete(`${t.emoji} ${esc(t.nom)}`, 'onglet:ecole') +
      (e.ecoleBadges[t.id] ? `<div class="ec-badge">🏅 Badge « ${esc(t.badge)} » obtenu !</div>` : `<p class="mr-sous">${son('Réussis tous les exercices à dix sur dix pour obtenir le badge ' + t.badge + ' et cinq étoiles.')}Tous les exercices à 10/10 : badge <b>« ${esc(t.badge)} »</b> et <b>+${enEtoiles(GAINS_ECOLE.theme)} ⭐</b>.</p>`) +
      [1, 2, 3].map(n => {
        const xs = t.exercices.filter(x => x.niveau === n); if (!xs.length) return '';
        const N_ = NIVEAUX[n];
        return `<h3 class="ec-niveau" style="--c:${N_.couleur}">${N_.emoji} Niveau ${N_.nom}</h3><div class="ec-exos">${xs.map(x => {
          const f = fiche(x.id), m = f?.meilleure ?? null, et = etoiles(m || 0);
          return `<button class="ec-exo" style="--c:${N_.couleur}" data-e="go:${x.id}"><span class="ico">${x.emoji}</span><b>${esc(x.titre)}</b>
            <span class="ec-et">${'★'.repeat(et)}<span>${'★'.repeat(3 - et)}</span></span>
            <small>${f ? `Record : <b>${m}/10</b> · ${f.essais} essai${f.essais > 1 ? 's' : ''}` : `Jusqu’à <b>+${enEtoiles(N * GAINS_ECOLE.point + GAINS_ECOLE.parfait)} ⭐</b>`}</small></button>`;
        }).join('')}</div>`;
      }).join('');
  }

  // ── Une partie ──
  function commencer(id) {
    const ex = theme.exercices.find(x => x.id === id);
    s = { ex, items: melanger(ex.pool()).slice(0, N), i: 0, points: 0, rep: null, erreurs: [] };
    if (ex.type === 'qcm') s.items = s.items.map(q => ({ ...q, ordre: melanger(q.choix) }));
    dessinerQuestion();
  }
  function barre() {
    return `<div class="ec-barre"><div class="ec-points">${s.items.map((x, k) => `<i class="${k < s.i ? (x.ok ? 'ok' : 'ko') : k === s.i ? 'ici' : ''}"></i>`).join('')}</div><span class="ec-score">${s.points} / ${N}</span></div>`;
  }
  function dessinerQuestion() {
    const ex = s.ex, it = s.items[s.i];
    let corps = '';
    if (ex.type === 'qcm') {
      corps = `<div class="ec-carte ec-entre ${it.modele ? 'ec-produit' : ''}">${it.modele ? `<img data-vig="${esc(it.modele)}" alt="">` : ''}<p class="ec-q">${son(it.q)}${esc(it.q)}</p></div>
        <div class="ec-choix">${it.ordre.map((c, k) => `<button class="ec-rep" data-e="qcm:${k}"><span class="l">${'ABC'[k]}</span>${esc(c)}</button>`).join('')}</div>`;
    } else if (ex.type === 'tri') {
      corps = `<div class="ec-carte ec-entre ec-produit">${it.modele ? `<img data-vig="${esc(it.modele)}" alt="">` : `<span class="emo">${ex.emoji}</span>`}<p class="ec-q">${son(it.nom)}${esc(it.nom)}</p></div>
        <div class="ec-cases">${ex.cases.map(c => `<button class="ec-case" data-e="${ex.tous ? 'coche' : 'tri'}:${c.id}"><span class="emo">${c.emoji}</span>${esc(c.nom)}</button>`).join('')}</div>${ex.tous ? '<button class="mr-btn mr-vert ec-suite" data-e="valider" style="margin-top:.7rem">✔ Valider mes choix</button>' : ''}`;
    } else if (ex.type === 'frigo') {
      corps = `<div class="ec-frigo-jeu"><div class="ec-carte ec-entre ec-produit"><span class="emo">${it.emoji}</span><p class="ec-q">${son(it.nom)}${esc(it.nom)}</p></div>
        <div class="ec-frigo">${ex.zones.map(z => `<button class="ec-etage ec-${z.id}" data-e="tri:${z.id}"><span class="nom">${z.emoji} ${esc(z.nom)}</span><small>${esc(z.aide)}</small><span class="poses">${s.items.slice(0, s.i).filter(x => x.ok && [].concat(x.bonne).includes(z.id)).map(x => x.emoji).join('')}</span></button>`).join('')}</div></div>`;
    }
    fc.innerHTML = ctx.entete(`${ex.emoji} ${esc(ex.titre)}`, 'ecole-theme') + barre() + `<p class="mr-sous">${son(ex.consigne)}${esc(ex.consigne)}</p>` + corps + '<div id="ec-retour"></div>';
    ctx.vignettes(fc);
  }
  function repondre(valeur) {
    if (s.rep != null) return;
    const ex = s.ex, it = s.items[s.i];
    let ok, juste, explication;
    if (ex.type === 'qcm') {
      const c = it.ordre[+valeur]; ok = c === it.choix[0]; juste = it.choix[0]; explication = it.retenir || '';
      fc.querySelectorAll('.ec-rep').forEach((b, k) => { b.disabled = true; if (it.ordre[k] === it.choix[0]) b.classList.add('bon'); else if (k === +valeur) b.classList.add('faux'); });
    } else if (ex.tous) {
      const bonnes = [].concat(it.bonne), choisis = [...fc.querySelectorAll('[data-e^="coche:"].coche')].map(b => b.dataset.e.slice(6));
      ok = choisis.length === bonnes.length && bonnes.every(b => choisis.includes(b)); juste = bonnes.map(id => ex.cases.find(c => c.id === id)?.nom).join(' + '); explication = it.pourquoi || '';
      fc.querySelectorAll('[data-e^="coche:"]').forEach(b => { b.disabled = true; const v = b.dataset.e.slice(6); if (bonnes.includes(v)) b.classList.add('bon'); else if (choisis.includes(v)) b.classList.add('faux'); });
      fc.querySelector('[data-e="valider"]')?.remove();
    } else {
      const bonnes = [].concat(it.bonne); ok = bonnes.includes(valeur); const cs = ex.cases || ex.zones; juste = bonnes.map(id => cs.find(c => c.id === id)?.nom).join(' ou '); explication = it.pourquoi || '';
      fc.querySelectorAll('[data-e^="tri:"]').forEach(b => { b.disabled = true; const v = b.dataset.e.slice(4); if (bonnes.includes(v)) b.classList.add('bon'); else if (v === valeur) b.classList.add('faux'); });
    }
    s.rep = valeur; it.ok = ok; if (ok) s.points++; else s.erreurs.push({ q: it.q || it.nom, juste, explication });
    fc.querySelector('.ec-carte')?.classList.add(ok ? 'ec-bravo' : 'ec-oups');
    const phrase = (ok ? 'Bravo ! ' : 'Pas tout à fait. La bonne réponse : ' + juste + '. ') + explication;
    dire(phrase);
    fc.querySelector('#ec-retour').innerHTML = `<div class="ec-explique ${ok ? 'ok' : 'ko'}"><b>${ok ? '✅ Bravo !' : '❌ Pas tout à fait.'}</b>${ok ? '' : ` La bonne réponse : <b>${esc(juste)}</b>.`} ${esc(explication)}</div>
      <button class="mr-btn mr-or ec-suite" data-e="suite">${s.i < N - 1 && s.i < s.items.length - 1 ? 'Question suivante →' : 'Voir ma note →'}</button>`;
    fc.querySelector('.ec-score').textContent = `${s.points} / ${N}`;
    fc.querySelector('.ec-suite').focus({ preventScroll: true });
    fc.querySelector('#ec-retour').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function suite() {
    s.i++; s.rep = null;
    if (s.i < s.items.length && s.i < N) dessinerQuestion(); else finir();
  }

  // ── Fin : note, argent, « Je retiens » ──
  function finir() {
    const e = E(), ex = s.ex, note = Math.round(s.points / Math.min(N, s.items.length) * 10);
    const f = e.ecole[ex.id] = e.ecole[ex.id] || { essais: 0, premiere: null, meilleure: 0, parfait: false, notes: [] };
    const avant = f.meilleure, premier = f.essais === 0;
    f.essais++; if (f.premiere == null) f.premiere = note; f.notes = [...(f.notes || []), [aujourdhui(), note]].slice(-20);
    const lignes = []; let gain = 0;
    const progres = Math.max(0, note - avant) * GAINS_ECOLE.point;
    if (progres) { gain += progres; lignes.push(premier ? `Premier essai : ${note} point${note > 1 ? 's' : ''} × ${enEtoiles(GAINS_ECOLE.point)} ⭐` : `Nouveau record : +${note - avant} point${note - avant > 1 ? 's' : ''} × ${enEtoiles(GAINS_ECOLE.point)} ⭐`); }
    f.meilleure = Math.max(avant, note);
    if (note === 10 && !f.parfait) { f.parfait = true; gain += GAINS_ECOLE.parfait; lignes.push(`Premier 10/10 : +${enEtoiles(GAINS_ECOLE.parfait)} ⭐`); }
    let badge = false;
    if (!e.ecoleBadges[theme.id] && theme.exercices.every(x => e.ecole[x.id]?.meilleure === 10)) { e.ecoleBadges[theme.id] = aujourdhui(); gain += GAINS_ECOLE.theme; badge = true; lignes.push(`Badge « ${theme.badge} » : +${enEtoiles(GAINS_ECOLE.theme)} ⭐`); }
    if (gain) ctx.gagner(gain, 'École du chef : ' + ex.titre, 'ecole:' + ex.id + ':' + avant + ':' + f.meilleure); else ctx.enregistrer();
    const et = etoiles(note), msg = note === 10 ? 'Parfait !' : note >= 8 ? 'Très bien !' : note >= 6 ? 'C’est réussi !' : 'Continue, tu progresses !';
    fc.innerHTML = ctx.entete(`${ex.emoji} ${esc(ex.titre)}`, 'ecole-theme') + `<div class="ec-fin">
      <div class="ec-note ec-entre"><span class="gros">${note}</span><span class="sur">/ 10</span></div>
      <div class="ec-et grand">${'★'.repeat(et)}<span>${'★'.repeat(3 - et)}</span></div>
      <h2>${son(msg + ' Tu as ' + note + ' sur 10.')}${msg}</h2>
      ${badge ? `<div class="ec-badge">🏅 Badge « ${esc(theme.badge)} » !</div>` : ''}
      <div class="ec-gains">${gain ? `<b class="total">+${enEtoiles(gain)} ⭐</b>${lignes.map(l => `<small>${esc(l)}</small>`).join('')}` : `<small>${avant >= note ? `Ton record est ${avant}/10 : bats-le pour gagner des étoiles.` : ''}</small>`}</div>
      <p class="mr-sous">Essai n° ${f.essais} · Première note : ${f.premiere}/10 · Record : ${f.meilleure}/10</p>
      <div class="ec-retenir"><b>${son('Je retiens. ' + ex.retenir.join(' '))}💡 Je retiens</b><ul>${ex.retenir.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
      ${s.erreurs.length ? `<details class="ec-erreurs"><summary>${s.erreurs.length > 1 ? `Revoir mes ${s.erreurs.length} erreurs` : 'Revoir mon erreur'}</summary>${s.erreurs.map(x => `<div><b>${esc(x.q)}</b><br>✅ ${esc(x.juste)}${x.explication ? `<br><small>${esc(x.explication)}</small>` : ''}</div>`).join('')}</details>` : ''}
      <div class="mr-haut" style="justify-content:center"><button class="mr-btn mr-or" data-e="go:${ex.id}">🔁 Recommencer</button><button class="mr-btn mr-gris" data-e="ecole-theme">Autres exercices</button><button class="mr-btn mr-gris" data-g="fermer">🏠 Mon restaurant</button></div></div>`;
    if (note >= 6) confettis();
  }
  function confettis() {
    const z = fc.querySelector('.ec-fin'); if (!z || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let k = 0; k < 28; k++) { const c = document.createElement('i'); c.className = 'ec-confetti'; c.style.left = Math.random() * 100 + '%'; c.style.background = ['#f2b632', '#3c9a5f', '#3b8fd6', '#e0703a', '#c94236'][k % 5]; c.style.animationDelay = Math.random() * .5 + 's'; z.append(c); setTimeout(() => c.remove(), 2600); }
  }

  fc.addEventListener('click', ev => {
    const b = ev.target.closest('[data-e],[data-g="ecole-theme"]'); if (!b || b.disabled) return;
    const v = b.dataset.e || b.dataset.g, a = v.split(':')[0], x = v.slice(v.indexOf(':') + 1);
    if (a === 'theme') { theme = THEMES.find(t => t.id === x); dessinerTheme(); }
    else if (a === 'ecole-theme') { s = null; dessinerTheme(); }
    else if (a === 'go') commencer(x);
    else if (a === 'qcm' || a === 'tri') repondre(x);
    else if (a === 'suite') suite();
    else if (a === 'coche') b.classList.toggle('coche');
    else if (a === 'valider') { if (fc.querySelector('[data-e^="coche:"].coche')) repondre('tous'); else dire('Touche au moins un allergène.'); }
  });
  return { accueil };
}

// Fusion de deux appareils : on garde le plus d'essais et la meilleure note.
export function fusionnerEcole(a = {}, b = {}) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) {
    const w = out[k]; if (!w) { out[k] = v; continue; }
    const r = (v.essais || 0) >= (w.essais || 0) ? { ...v } : { ...w };
    r.meilleure = Math.max(v.meilleure || 0, w.meilleure || 0); r.parfait = !!(v.parfait || w.parfait);
    out[k] = r;
  }
  return out;
}
