// sauvegarde.mjs — le restaurant de chaque élève : sur l'ordinateur (localStorage) et en ligne
// (Firebase devoirs-pse, resultats/{code}/stats/cdo-psr-2026-restaurant). Seul le code part, jamais un nom.
// Les codes ESSAI / PROF ne sont jamais envoyés.
import * as E from './economie.mjs';
import { fusionnerEcole } from './ecole.mjs';

const CLE = 'cdo-psr-2026';
export const CODES_ESSAI = ['ESSAI', 'PROF', 'PROFPSE', 'PROFPSR'];
const DOC = 'cdo-psr-2026-restaurant';

export function codeValide(c) {
  c = String(c || '').trim().toUpperCase();
  if (CODES_ESSAI.includes(c)) return c;
  const e = (window.BDD_ELEVES || []).find(x => String(x.userCode || '').toUpperCase() === c);
  return e && /^C1PSR$/i.test(String(e.classe || '')) ? c : null;
}
export function codeSession() {
  try { return codeValide(sessionStorage.getItem(CLE + '-session')); } catch (e) { return null; }
}
export function ouvrirSession(c) { try { sessionStorage.setItem(CLE + '-session', c); } catch (e) {} }

export function etatNeuf(code, modele) {
  const essai = CODES_ESSAI.includes(code);
  if (modele) E.appliquerModele(modele);
  return {
    v: E.VERSION, modele: modele || 'brasserie', nom: '', genre: 'restaurant', pieces: essai ? E.PIECES_ESSAI : E.PIECES_DEPART, gagne: 0,
    sols: Object.fromEntries(E.PIECES.map(p => [p.id, p.sol])), mur: 'creme', solsAchetes: [], peinturesAchetees: ['creme'],
    objets: [], // scénario 1 : au départ, le restaurant est vide (Brahim, 13/12/2026)
    agrandi: [], exos: {}, quiz: { total: 0, jours: {} }, bonus3d: {}, controles: {}, objectifs: {},
    equipe: JSON.parse(JSON.stringify(E.EQUIPE_DEPART)), services: { total: 0, clients: 0, jours: {} }, incidents: {}, carte: {}, pannes: {}, pannesVues: {}, salaries: [], missions: {}, ncVues: {}, niveauxPayes: {}, cadeauxRecus: {}, ecole: {}, ecoleBadges: {}, inspections: 0, livraisons: 0, ouverture: { autorisee: null, visites: 0 }, ouvertureMateriel: null,
    stats: { achats: 0, poses: 0, deco: 0 }, maj: '',
  };
}
function reparer(s, code) {
  const n = etatNeuf(code);
  if (!s || typeof s !== 'object' || s.v !== E.VERSION) return n;
  if (!s.modele) s.modele = 'brasserie'; // restaurants créés avant les 3 modèles
  for (const k of Object.keys(n)) if (s[k] === undefined) s[k] = n[k];
  s.stats = { ...n.stats, ...s.stats }; s.quiz = { ...n.quiz, ...s.quiz }; s.services = { ...n.services, ...s.services };
  s.equipe = { chef: { ...n.equipe.chef, ...s.equipe?.chef }, serveur: { ...n.equipe.serveur, ...s.equipe?.serveur } };
  return s;
}
export function existeLocal(code) { try { return !!localStorage.getItem(CLE + '-restaurant:' + code); } catch (e) { return false; } }
export function lireLocal(code) {
  try { return reparer(JSON.parse(localStorage.getItem(CLE + '-restaurant:' + code) || 'null'), code); } catch (e) { return etatNeuf(code); }
}
export function ecrireLocal(code, s) {
  try { localStorage.setItem(CLE + '-restaurant:' + code, JSON.stringify(s)); return true; } catch (e) { return false; }
}
// Notes des parcours du plateau 3D (lues dans le parcours du chef-d'œuvre, sur cet ordinateur).
export function notesParcours3d(code) {
  try {
    const p = JSON.parse(localStorage.getItem(CLE + ':' + code) || 'null');
    const out = {};
    for (const x of E.PARCOURS_3D) { const ev = p?.seances?.[x.id]?.evaluation; if (ev && Number.isFinite(ev.note)) out[x.id] = ev.note; }
    return out;
  } catch (e) { return {}; }
}

// ── En ligne ──
let fb = null;
async function firebase() {
  if (fb) return fb;
  try {
    const app = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js');
    const fs = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
    const a = app.initializeApp({ apiKey: 'AIzaSyAWdCMvOiAJln3eT9LIAQD3RWJUD0lQcLI', authDomain: 'devoirs-pse.firebaseapp.com', projectId: 'devoirs-pse', storageBucket: 'devoirs-pse.appspot.com', messagingSenderId: '614730413904', appId: '1:614730413904:web:a5dd478af5de30f6bede55' }, 'cdo-restaurant');
    fb = { db: fs.getFirestore(a), fs };
    return fb;
  } catch (e) { return null; }
}
export const enLigne = code => !CODES_ESSAI.includes(code);
export async function lireEnLigne(code) {
  if (!enLigne(code)) return { ok: true, s: null };
  const f = await firebase(); if (!f) return { ok: false };
  try {
    const snap = await f.fs.getDoc(f.fs.doc(f.db, 'resultats', code, 'stats', DOC));
    return { ok: true, s: snap.exists() ? reparer(JSON.parse(snap.data().restaurant || 'null'), code) : null };
  } catch (e) { return { ok: false }; }
}
export async function ecrireEnLigne(code, s) {
  if (!enLigne(code)) return true;
  const f = await firebase(); if (!f) return false;
  try {
    await f.fs.setDoc(f.fs.doc(f.db, 'resultats', code, 'stats', DOC), {
      eleveCode: code, classe: 'C1PSR', type: 'cdo_restaurant', restaurant: JSON.stringify(s),
      pieces: s.pieces, gagne: s.gagne, etoiles: E.etoiles(s.objets), maj: s.maj, updatedAt: f.fs.serverTimestamp(),
    }, { merge: true });
    return true;
  } catch (e) { return false; }
}
// Deux versions (ordinateur / en ligne) : on garde la plus récente ; les récompenses déjà
// touchées sont réunies, pour qu'aucune ne soit payée deux fois.
// Journal des gains : chaque gain porte un identifiant. À la fusion, un gain fait sur l'autre
// appareil (absent de la version gardée) est rajouté aux pièces : rien n'est perdu, rien n'est doublé.
const MAX_JOURNAL = 1500;
export function noterGain(s, n) {
  if (!n) return; s.journal = s.journal || [];
  s.journal.push([Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n, Date.now()]);
  if (s.journal.length > MAX_JOURNAL) s.journal.splice(0, s.journal.length - MAX_JOURNAL);
}
export function fusionner(a, b) {
  if (!a) return b; if (!b) return a;
  const r = (a.maj || '') >= (b.maj || '') ? a : b, o = r === a ? b : a;
  const out = JSON.parse(JSON.stringify(r));
  if (Array.isArray(o.journal) && o.journal.length) {
    const vus = new Set((out.journal || []).map(x => x[0]));
    const depuis = out.journal?.length >= MAX_JOURNAL ? out.journal[0][2] : 0; // trop ancien : déjà oublié ici
    const manquants = o.journal.filter(x => !vus.has(x[0]) && x[2] >= depuis);
    if (manquants.length) {
      const n = manquants.reduce((t, x) => t + (x[1] || 0), 0);
      out.pieces = (out.pieces || 0) + n; out.gagne = (out.gagne || 0) + n;
      out.journal = [...(out.journal || []), ...manquants].sort((x, y) => x[2] - y[2]).slice(-MAX_JOURNAL);
    }
  }
  for (const k of ['exos', 'bonus3d', 'controles', 'objectifs', 'incidents', 'carte', 'pannesVues', 'missions', 'ncVues', 'niveauxPayes', 'cadeauxRecus', 'ecoleBadges']) out[k] = { ...o[k], ...r[k] };
  out.ecole = fusionnerEcole(o.ecole, r.ecole);
  for (const k of ['inspections', 'livraisons']) out[k] = Math.max(o[k] || 0, r[k] || 0);
  return out;
}
