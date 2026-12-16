// liste-pieces.mjs — « Ma liste » pièce par pièce, commune au jeu de l'élève et à la vue du professeur (16/12/2026).
// Règles de Brahim : on valide la pièce, jamais l'emplacement exact ; un objet qui n'a pas sa place = simple croix rouge d'information.
import * as O from './ouverture.mjs';
import { magasinDe, estSecurite, TABLES, CHAISES } from './economie.mjs';

// Rayons de magasin admis par pièce ; hygiène et sécurité vont partout (table validée par Brahim le 16/12/2026).
export const LIEUX = { reserve: 'rangement froid', legumerie: 'prepa lavage rangement froid', cuisine: 'cuisson prepa froid lavage rangement vaisselle service',
  plonge: 'lavage rangement vaisselle', poubelles: '', 'vestiaire-f': 'sanitaires rangement', 'vestiaire-h': 'sanitaires rangement', sas: 'sanitaires',
  entretien: 'rangement lavage', salle: 'salle deco service vaisselle sanitaires rangement froid terrasse', 'wc-f': 'sanitaires deco', 'wc-h': 'sanitaires deco' };
// Exceptions (relecture Codex) : ce que la liste demande dans cette pièce, ou accepte dans n'importe quelle pièce, n'a jamais de croix.
const PARTOUT = new Set([...O.T.biodechets, ...O.T.thermo, ...O.T.froidNeg, ...O.T.extincteur, ...O.T.secours, ...O.T.alarme]);
const ICI = { legumerie: [...O.T.plan, ...O.T.plonge] };

// Objets posés dans la pièce de la zone, qui n'y ont pas leur place.
export function intrus(objets, z, BY_ID) {
  if (z.id !== z.piece || LIEUX[z.piece] === undefined) return [];
  return objets.filter(o => {
    const it = BY_ID[o.type];
    if (!o.place || o.piece !== z.piece || !it || PARTOUT.has(o.type) || (ICI[z.piece] || []).includes(o.type)) return false;
    const m = magasinDe(it);
    return !estSecurite(it) && m !== 'hygiene' && m !== 'securite' && !LIEUX[z.piece].split(' ').includes(m);
  });
}
// Un point pas encore fait : l'objet existe-t-il ailleurs ? 'piece' (posé dans une autre pièce), 'stock' (pas encore posé) ou ''.
export function etatDe(objets, etat, z, p) {
  if (p.test(objets.map(o => o.place ? { ...o, piece: z.piece } : o), etat)) return 'piece';
  if (p.test(objets.map(o => ({ ...o, place: true, piece: z.piece })), etat)) return 'stock';
  return '';
}
// Le bilan pièce par pièce : pour chaque zone, les points (fait ou non), les compteurs et les croix.
export function bilanPieces(objets, etat, BY_ID) {
  const b = O.bilan(objets, etat);
  const res = b.res.map(r => ({ ...r,
    faits: r.pts.filter(x => x.p.obligatoire && x.ok).length,
    total: r.pts.filter(x => x.p.obligatoire).length,
    croix: intrus(objets, r.z, BY_ID) }));
  return { ...b, res };
}
export const sansFourni = aide => aide.replace(/\s*\((il est |elle est )?fourni[e]?s?\)/, '');

// ── Quantités limitées (Brahim, 16/12/2026 : « tout ce qui est équipement officiel, il faut limiter ; à eux de trouver où les mettre ») ──
// Le maximum vient de « Ma liste » : chaque point demande un ou plusieurs BESOINS (un groupe d'objets O.T, ou un objet précis).
// Ex. « laver et éplucher » = un évier ET une table (2 besoins) ; le froid : armoire positive + armoire négative = 2 frigos.
// Un équipement que la liste ne demande pas : un seul par modèle. Libres : tables, chaises, décoration, terrasse,
// vaisselle et mobilier de salle que la liste ne demande pas. Un objet en panne ne compte pas (on peut le remplacer).
// Relecture Codex : besoins lus dans le test de chaque point (groupes « T.xxx » ET identifiants écrits en clair).
const LIBRES = new Set(['deco', 'terrasse', 'salle', 'vaisselle']);
let PTS = null;
function pointsDe(type) {
  if (!PTS) {
    PTS = new Map();
    const ajoute = (t, besoin) => { if (!PTS.has(t)) PTS.set(t, new Set()); PTS.get(t).add(besoin); };
    for (const z of O.ZONES) for (const p of z.points) {
      const src = String(p.test), base = z.id + '/' + p.id + '/';
      for (const g of new Set([...src.matchAll(/\bT\.(\w+)/g)].map(m => m[1]))) for (const t of O.T[g] || []) ajoute(t, base + g);
      for (const id of new Set([...src.matchAll(/'([a-z0-9]+(?:-[a-z0-9]+)+)'/g)].map(m => m[1]))) ajoute(id, base + id);
    }
  }
  return PTS.get(type);
}
// Points déjà couverts par ce que l'élève possède (posé ou en stock). Un objet ne va que dans UNE pièce :
// il couvre les points d'une seule zone de la liste (celle où il en couvre le plus). Ex. un îlot de cuisson couvre
// « préparer », « cuire » et « hotte » de la cuisine, pas aussi la légumerie. Les objets les plus spécialisés passent d'abord.
function couverts(vivants) {
  const fait = new Set();
  const objs = vivants.map(o => pointsDe(o.type)).filter(Boolean).sort((a, b) => a.size - b.size);
  for (const q of objs) {
    const parZone = new Map();
    for (const x of q) if (!fait.has(x)) { const z = x.split('/')[0]; parZone.set(z, (parZone.get(z) || []).concat(x)); }
    const choix = [...parZone.values()].sort((a, b) => b.length - a.length)[0];
    if (choix) choix.forEach(x => fait.add(x));
  }
  return fait;
}
const zonesDe = pts => new Set([...pts].map(x => x.split('/')[0]));
// null = quantité libre ; sinon { max, deja, reste } (en nombre d'objets de cette sorte).
export function limite(type, objets, BY_ID) {
  const it = BY_ID[type]; if (!it) return null;
  if (TABLES.includes(type) || CHAISES.includes(type) || type === 'resto1-banquette') return null;
  const P = pointsDe(type), vivants = (objets || []).filter(o => !o.panne);
  if (!P) {
    if (LIBRES.has(magasinDe(it))) return null;
    const deja = vivants.filter(o => o.type === type).length;
    return { max: 1, deja, reste: Math.max(0, 1 - deja), seul: true };
  }
  const fait = couverts(vivants), max = zonesDe(P).size, reste = zonesDe([...P].filter(x => !fait.has(x))).size;
  return { max, deja: max - reste, reste, seul: false };
}
