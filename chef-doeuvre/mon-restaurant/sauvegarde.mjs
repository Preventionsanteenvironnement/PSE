// sauvegarde.mjs — le restaurant de chaque élève : sur l'ordinateur (localStorage) et en ligne
// (Firebase devoirs-pse, resultats/{code}/stats/cdo-psr-2026-restaurant). Seul le code part, jamais un nom.
// Les codes ESSAI / PROF ne sont jamais envoyés.
import * as E from './economie.mjs';
import { fusionnerEcole } from './ecole.mjs';
import { CLE_PUBLIQUE } from './prof-noms.mjs?v=20261216o';
import { BY_ID } from './bibliotheque-3d/catalogue.mjs';
import { bilanPieces } from './liste-pieces.mjs?v=20261216o';
import { fusion3, copie, egalSansMaj } from './fusion.mjs';
const SPECIAUX = { ecole: (a, b) => fusionnerEcole(a, b), ecoleBadges: (a, b) => ({ ...b, ...a }), remarquesLues: (a, b) => [...new Set([...(a || []), ...(b || [])])] };

const CLE = 'cdo-psr-2026';
export const CODES_ESSAI = ['ESSAI', 'PROF', 'PROFPSE', 'PROFPSR'];
// Code d'essai qui s'enregistre VRAIMENT en ligne (n'appartient à aucun élève) : pour essayer la vue professeur (16/12/2026).
export const CODE_ESSAI_EN_LIGNE = 'TESTCDO';
const DOC = 'cdo-psr-2026-restaurant';

export function codeValide(c) {
  c = String(c || '').trim().toUpperCase();
  if (CODES_ESSAI.includes(c)) return c;
  if (c === CODE_ESSAI_EN_LIGNE) return c;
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
    v: E.VERSION, modele: modele || 'self', plan: 2, nom: '', genre: 'restaurant', pieces: essai ? E.PIECES_ESSAI : E.PIECES_DEPART, gagne: 0,
    sols: Object.fromEntries(E.PIECES.map(p => [p.id, p.sol])), mur: 'creme', solsAchetes: [], peinturesAchetees: ['creme'],
    objets: [], // scénario 1 : au départ, le restaurant est vide (Brahim, 13/12/2026)
    agrandi: [], exos: {}, quiz: { total: 0, jours: {} }, bonus3d: {}, controles: {}, objectifs: {},
    equipe: JSON.parse(JSON.stringify(E.EQUIPE_DEPART)), services: { total: 0, clients: 0, jours: {} }, incidents: {}, carte: {}, questionsM1: {}, pannes: {}, pannesVues: {}, salaries: [], missions: {}, ncVues: {}, niveauxPayes: {}, cadeauxRecus: {}, ecole: {}, ecoleBadges: {}, inspections: 0, livraisons: 0, ouverture: { autorisee: null, visites: 0 }, ouvertureMateriel: null,
    stats: { achats: 0, poses: 0, deco: 0 }, maj: '',
  };
}
// Réparer une sauvegarde lue (audit Codex lot 32, B2) : chaque champ est contrôlé, un objet inconnu
// est mis de côté (objetsInconnus) au lieu de faire planter le jeu. Renvoie null si rien n'est lisible.
const SORTE = v => Array.isArray(v) ? 'liste' : v === null ? 'vide' : typeof v;
const PEUT_ETRE_VIDE = new Set(['ouvertureMateriel']);
const nombre = (v, d = 0) => (Number.isFinite(v) ? v : d);
const nouvelUid = () => 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function reparer(s, code) {
  if (!s || SORTE(s) !== 'object') return null;
  if (typeof s.v === 'number' && s.v > E.VERSION) return null; // sauvegarde d'une version plus récente du jeu : on n'y touche pas
  s.v = E.VERSION;
  // Plans du 16/12/2026 (self et cafétéria refaits) : un restaurant commencé sur un ancien plan range ses objets dans le stock.
  const ancienPlan = s.plan !== 2;
  const n = etatNeuf(code);
  for (const k of Object.keys(n)) {
    if (s[k] === undefined) { s[k] = n[k]; continue; }
    if (PEUT_ETRE_VIDE.has(k) && (s[k] === null || SORTE(s[k]) === 'object')) continue;
    if (SORTE(s[k]) !== SORTE(n[k])) s[k] = n[k];
  }
  if (!E.MODELES.some(m => m.id === s.modele)) s.modele = 'self';
  s.plan = 2;
  for (const k of ['pieces', 'gagne', 'inspections', 'livraisons']) s[k] = nombre(s[k], n[k]);
  s.stats = { ...n.stats, ...s.stats }; s.quiz = { ...n.quiz, ...s.quiz }; s.services = { ...n.services, ...s.services };
  s.equipe = { chef: { ...n.equipe.chef, ...s.equipe?.chef }, serveur: { ...n.equipe.serveur, ...s.equipe?.serveur } };
  if (SORTE(s.ouverture) !== 'object') s.ouverture = n.ouverture;
  const inconnus = Array.isArray(s.objetsInconnus) ? s.objetsInconnus : [], uids = new Set();
  s.objets = s.objets.filter(o => {
    if (SORTE(o) !== 'object' || typeof o.type !== 'string') return false;
    if (!BY_ID[o.type]) { inconnus.push(o); return false; }
    if (typeof o.uid !== 'string' || uids.has(o.uid)) o.uid = nouvelUid();
    uids.add(o.uid);
    for (const k of ['x', 'z', 'r']) if (!Number.isFinite(o[k])) { o[k] = 0; o.place = false; }
    o.place = !!o.place && !ancienPlan; if (ancienPlan) o.piece = null; o.prix = nombre(o.prix);
    return true;
  });
  if (inconnus.length) s.objetsInconnus = inconnus; else delete s.objetsInconnus;
  s.salaries = s.salaries.filter(x => SORTE(x) === 'object' && typeof x.poste === 'string');
  if (s.journal !== undefined) s.journal = Array.isArray(s.journal) ? s.journal.filter(x => Array.isArray(x) && typeof x[0] === 'string') : [];
  for (const k of ['solsAchetes', 'peinturesAchetees', 'agrandi']) s[k] = s[k].filter(x => typeof x === 'string');
  return s;
}
const cleLocale = code => CLE + '-restaurant:' + code;
// Copie de secours d'une sauvegarde illisible, avant tout remplacement (3 dernières gardées).
function mettreDeCote(code, brut) {
  try {
    const k = CLE + '-secours:' + code, l = JSON.parse(localStorage.getItem(k) || '[]');
    l.push([new Date().toISOString(), brut]); localStorage.setItem(k, JSON.stringify(l.slice(-3)));
  } catch (e) {}
}
export function existeLocal(code) { try { return !!localStorage.getItem(cleLocale(code)); } catch (e) { return false; } }
// Renvoie l'état, ou null si la sauvegarde est absente ou illisible (elle est alors mise de côté, jamais effacée sans copie).
export function lireLocal(code) {
  let brut = null;
  try { brut = localStorage.getItem(cleLocale(code)); } catch (e) { return null; }
  if (!brut) return null;
  let s = null; try { s = reparer(JSON.parse(brut), code); } catch (e) { s = null; }
  if (!s) mettreDeCote(code, brut);
  return s;
}
// Écrire sur cet ordinateur. Si un AUTRE ONGLET a écrit depuis la dernière lecture de celui-ci,
// les deux versions sont réunies (fusion3) au lieu d'écraser son travail (audit Codex B3).
const memoire = {}; // code → { jeton, base } propre à cet onglet
const cleJeton = code => CLE + '-jeton:' + code;
const nouveauJeton = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export function retenirLecture(code, s) { try { memoire[code] = { jeton: localStorage.getItem(cleJeton(code)), base: copie(s) }; } catch (e) {} }
export function ecrireLocal(code, s) {
  let r = s, fusionne = false;
  try {
    const m = memoire[code], actuel = localStorage.getItem(cleJeton(code));
    if (m && actuel && actuel !== m.jeton) {
      const autre = lireLocal(code);
      const f = autre && fusion3(m.base, s, autre, SPECIAUX);
      if (f) { r = f; fusionne = !egalSansMaj(f, s); }
    }
    const j = nouveauJeton();
    localStorage.setItem(cleLocale(code), JSON.stringify(r)); localStorage.setItem(cleJeton(code), j);
    memoire[code] = { jeton: j, base: copie(r) };
    return { ok: true, s: r, fusionne };
  } catch (e) { return { ok: false, s: r, fusionne }; }
}
// Un autre onglet a-t-il écrit ce restaurant depuis notre dernière lecture ?
export function autreOngletAEcrit(code) { try { const m = memoire[code]; return !!(m && localStorage.getItem(cleJeton(code)) !== m.jeton); } catch (e) { return false; } }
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
// Essais automatiques seulement (faux serveur en mémoire) : jamais utilisé par le jeu.
export function __essaiServeur(faux) { fb = faux; }
const docEnLigne = (f, code) => f.fs.doc(f.db, 'resultats', code, 'stats', DOC);
// Dernière version commune avec le serveur (révision + contenu), gardée sur cet ordinateur.
const cleBase = code => CLE + '-base:' + code;
// La version commune est migrée comme les deux autres (plans du 16/12/2026, relecture Codex) : la fusion compare trois états au même format.
function lireBase(code) { try { const b = JSON.parse(localStorage.getItem(cleBase(code)) || 'null'); if (!(b && Number.isFinite(b.rev) && b.s)) return null; if (b.s.plan !== 2) b.s = reparer(b.s, code) || b.s; return b; } catch (e) { return null; } }
export function ecrireBase(code, rev, s) { try { localStorage.setItem(cleBase(code), JSON.stringify({ rev, s })); } catch (e) {} }
// La révision voyage DANS le texte « restaurant » (champ _rev) : le document en ligne garde exactement
// les mêmes champs qu'avant, pour ne rien changer aux règles du serveur ni au cockpit.
const lireDoc = (snap, code) => {
  if (!snap.exists()) return { s: null, rev: 0 };
  let brut = null; try { brut = JSON.parse(snap.data().restaurant || 'null'); } catch (e) { brut = null; }
  const rev = Number(brut?._rev) || 0; if (brut) delete brut._rev;
  const s = reparer(brut, code);
  return { s, rev, illisible: !s };
};
// Résumé lu par l'Atelier PSE (notes du chef-d'œuvre, 16/12/2026) : avancement de « Ma liste », croix, mission 1 validée et sa note sur 5.
// Un calcul raté n'empêche jamais l'enregistrement du restaurant.
function avancement(s) {
  try {
    const b = bilanPieces(s.objets || [], s, BY_ID), o = s.ouverture || {}, n = o.note;
    return JSON.stringify({ liste: 'v' + (o.regles || 1) + '-' + b.total, faits: b.faits, total: b.total, croix: b.res.reduce((k, r) => k + r.croix.length, 0), modele: s.modele || 'self',
      validee: o.autorisee && o.autorisee !== 'avant' ? o.autorisee : null, note5: n && Number.isFinite(n.total) ? n.total : null, maj: s.maj || '' });
  } catch (e) { return ''; }
}
const contenuDoc = (code, s, rev, f) => ({
  eleveCode: code, classe: 'C1PSR', type: 'cdo_restaurant', restaurant: JSON.stringify({ ...s, _rev: rev }), avancement: avancement(s),
  pieces: s.pieces, gagne: s.gagne, etoiles: E.etoiles(s.objets, s), maj: s.maj, updatedAt: f.fs.serverTimestamp(),
});
export async function lireEnLigne(code) {
  if (!enLigne(code)) return { ok: true, s: null };
  const f = await firebase(); if (!f) return { ok: false };
  try { const d = lireDoc(await f.fs.getDoc(docEnLigne(f, code)), code); return { ok: true, ...d }; } catch (e) { return { ok: false }; }
}
// Messages du professeur (vue professeur, 16/12/2026) : un document à part, écrit seulement par le professeur.
// La sauvegarde de l'élève n'y touche jamais. remarques = [{ id, quand, type: 'objet' | 'texte', uid, piece, nomObjet, texte }].
// Le serveur accepte toutes les écritures (règles inchangées) : la liste est donc SIGNÉE par le professeur (ECDSA, clé privée
// chiffrée avec son code) ; une liste sans signature valide est ignorée, ici comme dans la vue professeur (relecture Codex).
const DOC_REMARQUES = 'cdo-psr-2026-remarques';
const docRemarques = (f, code) => f.fs.doc(f.db, 'resultats', code, 'stats', DOC_REMARQUES);
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const aTexte = u => btoa(String.fromCharCode(...new Uint8Array(u)));
let clePublique = null;
async function verifier(code, texte, sig) {
  try {
    clePublique ||= crypto.subtle.importKey('spki', b64(CLE_PUBLIQUE), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await clePublique, b64(sig), new TextEncoder().encode(code + '|' + texte));
  } catch (e) { return false; }
}
const champ = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
async function lireListe(code, snap) {
  if (!snap.exists()) return [];
  const d = snap.data(); if (typeof d.remarques !== 'string' || typeof d.sig !== 'string' || !(await verifier(code, d.remarques, d.sig))) return [];
  try {
    const l = JSON.parse(d.remarques);
    return Array.isArray(l) ? l.filter(r => r && typeof r.id === 'string' && (r.type === 'objet' || r.type === 'texte'))
      .map(r => ({ id: champ(r.id, 40), quand: champ(r.quand, 40), type: r.type, uid: champ(r.uid, 60), piece: champ(r.piece, 40), nomObjet: champ(r.nomObjet, 120), texte: champ(r.texte, 300) })) : [];
  } catch (e) { return []; }
}
export async function lireRemarques(code) {
  if (!enLigne(code)) return { ok: true, remarques: [] };
  const f = await firebase(); if (!f) return { ok: false };
  try { return { ok: true, remarques: await lireListe(code, await f.fs.getDoc(docRemarques(f, code))) }; } catch (e) { return { ok: false }; }
}
// Le professeur change la liste : change(liste) renvoie la nouvelle liste ; signer(texte) renvoie la signature (base64).
export async function changerRemarques(code, change, signer) {
  if (!enLigne(code)) return { ok: false };
  const f = await firebase(); if (!f) return { ok: false };
  let liste = null;
  try {
    await f.fs.runTransaction(f.db, async t => {
      liste = change(await lireListe(code, await t.get(docRemarques(f, code))));
      const texte = JSON.stringify(liste), sig = await signer(code + '|' + texte);
      t.set(docRemarques(f, code), { eleveCode: code, classe: 'C1PSR', type: 'cdo_remarques', remarques: texte, sig, updatedAt: f.fs.serverTimestamp() });
    });
    return { ok: true, remarques: liste };
  } catch (e) { console.warn('Remarques', e); return { ok: false }; }
}
export const signatureEnTexte = aTexte;
// Synchroniser avec le serveur, dans une TRANSACTION (audit Codex B3, I2) : si personne n'a écrit depuis
// notre dernière version commune, on envoie ; sinon on réunit les deux versions, puis on envoie le résultat.
// Renvoie { ok, s (état à garder), fusionne (true si l'autre appareil a apporté des changements), envoye }.
export async function synchroniser(code, etat) {
  if (!enLigne(code)) return { ok: true, s: etat, fusionne: false };
  const f = await firebase(); if (!f) return { ok: false };
  const envoye = copie(etat), base = lireBase(code), ref = docEnLigne(f, code);
  // À partir de la version en ligne d : que faut-il écrire ? (null = rien de neuf)
  const calcul = d => {
    let s = envoye, fusionne = false;
    if (d.s && base && base.rev === d.rev && egalSansMaj(envoye, base.s)) return { s, rev: d.rev, fusionne, ecrire: false };
    if (d.s && !(base && base.rev === d.rev)) {
      const r = base ? fusion3(base.s, envoye, d.s, SPECIAUX) : fusionner(envoye, d.s);
      if (r) { s = r; fusionne = !egalSansMaj(r, envoye); }
    }
    return { s, rev: d.rev + 1, fusionne, ecrire: true };
  };
  let res = null;
  try {
    await f.fs.runTransaction(f.db, async t => {
      res = calcul(lireDoc(await t.get(ref), code));
      if (res.ecrire) t.set(ref, contenuDoc(code, res.s, res.rev, f), { merge: true });
    });
  } catch (e) {
    console.warn('Envoi (transaction)', e);
    if (e?.code !== 'permission-denied' && e?.code !== 'failed-precondition') return { ok: false };
    // Si le serveur refuse les transactions : même calcul, en lecture puis écriture simples.
    try {
      res = calcul(lireDoc(await f.fs.getDoc(ref), code));
      if (res.ecrire) await f.fs.setDoc(ref, contenuDoc(code, res.s, res.rev, f), { merge: true });
    } catch (e2) { console.warn('Envoi', e2); return { ok: false }; }
  }
  ecrireBase(code, res.rev, res.s);
  return { ok: true, s: res.s, fusionne: res.fusionne, envoye };
}
// Ancienne méthode, utilisée une seule fois quand aucune version commune n'est connue
// (restaurants créés avant le 13/12/2026) : on garde la plus récente, les gains de l'autre sont rajoutés.
const MAX_JOURNAL = 1500;
// cle : récompense unique (ex. « exo:12:2026-12-13 ») ; deux appareils qui la touchent ne la comptent qu'une fois.
export function noterGain(s, n, cle) {
  if (!n) return; s.journal = s.journal || [];
  const g = [Date.now().toString(36) + Math.random().toString(36).slice(2, 6), n, Date.now()]; if (cle) g.push(cle);
  s.journal.push(g);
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
  if (o.remarquesLues || r.remarquesLues) out.remarquesLues = [...new Set([...(o.remarquesLues || []), ...(r.remarquesLues || [])])]; // relecture Codex
  for (const k of ['inspections', 'livraisons']) out[k] = Math.max(o[k] || 0, r[k] || 0);
  return out;
}
export function reunir(base, a, b) { return fusion3(base, a, b, SPECIAUX); }
// Un autre onglet vient d'enregistrer ce restaurant : on reprend son travail sans perdre celui-ci.
// Pas de nouvelle écriture si cet onglet n'apporte rien (évite que deux onglets se répondent sans fin).
export function suivreAutreOnglet(code, etat) {
  const m = memoire[code]; if (!m || !autreOngletAEcrit(code)) return null;
  const autre = lireLocal(code); if (!autre) return null;
  const f = fusion3(m.base, etat, autre, SPECIAUX) || autre;
  if (egalSansMaj(f, autre)) { retenirLecture(code, autre); return { s: autre, change: !egalSansMaj(autre, etat) }; }
  const r = ecrireLocal(code, etat); return { s: r.s, change: !egalSansMaj(r.s, etat) };
}
export { egalSansMaj };
