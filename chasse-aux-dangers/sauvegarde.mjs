// sauvegarde.mjs — progression de l'élève : sur l'ordinateur (localStorage) ET en ligne (Firebase devoirs-pse,
// resultats/{code}/stats/chasse-dangers-2026). Seul le code part, jamais un nom. Les codes d'essai restent sur l'ordinateur.
export const CODES_ESSAI = ['ESSAI', 'PROF', 'PROFPSE', 'PROFPSR'];
const CLE = 'chasse-dangers-2026', DOC = 'chasse-dangers-2026';

export function classeDe(c) {
  c = String(c || '').trim().toUpperCase();
  if (CODES_ESSAI.includes(c)) return 'ESSAI';
  if ((window.CODES_DAFI || []).includes(c)) return 'DAFI';
  const e = (window.BDD_ELEVES || []).find(x => String(x.userCode || '').toUpperCase() === c);
  return e && e.classe !== 'PROF' ? e.classe : null;
}
export const codeValide = c => { c = String(c || '').trim().toUpperCase(); return classeDe(c) ? c : null; };
export const enLigne = code => !CODES_ESSAI.includes(code);
export const neuf = () => ({ v: 1, lieux: {}, maj: null });

export function lireLocal(code) {
  try { const s = JSON.parse(localStorage.getItem(CLE + ':' + code) || 'null'); return s && s.v ? s : neuf(); } catch (e) { return neuf(); }
}
export function ecrireLocal(code, s) {
  try { localStorage.setItem(CLE + ':' + code, JSON.stringify(s)); return true; } catch (e) { return false; }
}
export function session(c) { try { if (c === undefined) return sessionStorage.getItem(CLE + '-session'); if (c) sessionStorage.setItem(CLE + '-session', c); else sessionStorage.removeItem(CLE + '-session'); } catch (e) { return null; } }

// Réunir deux progressions (deux ordinateurs) : pour chaque danger, on garde le meilleur résultat.
export function reunir(a, b) {
  if (!b) return a; if (!a) return b;
  const r = JSON.parse(JSON.stringify(a));
  for (const [lieu, L] of Object.entries(b.lieux || {})) {
    r.lieux[lieu] ||= {};
    for (const [n, N] of Object.entries(L)) {
      const R = r.lieux[lieu][n] ||= { trouves: {}, indices: 0, fini: false };
      for (const [d, x] of Object.entries(N.trouves || {})) if (!R.trouves[d] || (x.etoiles || 0) > (R.trouves[d].etoiles || 0)) R.trouves[d] = x;
      R.fini = R.fini || !!N.fini; R.indices = Math.max(R.indices || 0, N.indices || 0);
    }
  }
  r.maj = (a.maj || '') > (b.maj || '') ? a.maj : b.maj;
  return r;
}
export function totalEtoiles(s) {
  let t = 0; for (const L of Object.values(s.lieux || {})) for (const N of Object.values(L)) for (const x of Object.values(N.trouves || {})) t += x.etoiles || 0; return t;
}

let fb = null;
async function firebase() {
  if (fb) return fb;
  try {
    const app = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js');
    const fs = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
    const a = app.initializeApp({ apiKey: 'AIzaSyAWdCMvOiAJln3eT9LIAQD3RWJUD0lQcLI', authDomain: 'devoirs-pse.firebaseapp.com', projectId: 'devoirs-pse', storageBucket: 'devoirs-pse.appspot.com', messagingSenderId: '614730413904', appId: '1:614730413904:web:a5dd478af5de30f6bede55' }, 'chasse-dangers');
    fb = { db: fs.getFirestore(a), fs }; return fb;
  } catch (e) { return null; }
}
const ref = (f, code) => f.fs.doc(f.db, 'resultats', code, 'stats', DOC);
export async function lireEnLigne(code) {
  if (!enLigne(code)) return { ok: true, s: null };
  const f = await firebase(); if (!f) return { ok: false };
  try { const d = await f.fs.getDoc(ref(f, code)); return { ok: true, s: d.exists() ? JSON.parse(d.data().progression || 'null') : null }; }
  catch (e) { console.warn('Lecture en ligne', e); return { ok: false }; }
}
// Lire, réunir, écrire : un autre ordinateur ne fait jamais perdre une étoile.
export async function envoyer(code, s) {
  if (!enLigne(code)) return { ok: true, s };
  const f = await firebase(); if (!f) return { ok: false };
  try {
    const d = await f.fs.getDoc(ref(f, code));
    const r = d.exists() ? reunir(s, JSON.parse(d.data().progression || 'null')) : s;
    await f.fs.setDoc(ref(f, code), { eleveCode: code, classe: classeDe(code), type: 'chasse_dangers', progression: JSON.stringify(r),
      etoiles: totalEtoiles(r), maj: r.maj || new Date().toISOString(), updatedAt: f.fs.serverTimestamp() }, { merge: true });
    return { ok: true, s: r };
  } catch (e) { console.warn('Envoi', e); return { ok: false }; }
}
