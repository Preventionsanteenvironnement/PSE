// liste-pieces.mjs — « Ma liste » pièce par pièce, commune au jeu de l'élève et à la vue du professeur (16/12/2026).
// Règles de Brahim : on valide la pièce, jamais l'emplacement exact ; un objet qui n'a pas sa place = simple croix rouge d'information.
import * as O from './ouverture.mjs';
import { magasinDe, estSecurite } from './economie.mjs';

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
