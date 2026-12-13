// fusion.mjs — réunir deux versions d'un même restaurant (deux ordinateurs, deux onglets) à partir de
// leur DERNIÈRE VERSION COMMUNE (audit Codex lot 32, B3 et I1, 13/12/2026).
// Principe : ce qui n'a changé que d'un côté est gardé ; les sommes d'argent et les compteurs
// additionnent les changements des deux côtés (un achat ici + un gain là-bas = les deux comptent) ;
// les objets sont suivis un par un (uid) ; une même récompense touchée des deux côtés ne compte qu'une fois.
// Module pur, sans dépendance : testable avec node.

const estObjet = v => v !== null && typeof v === 'object' && !Array.isArray(v);
export const copie = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

export function egal(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) return a.length === b.length && a.every((x, i) => egal(x, b[i]));
  const ka = Object.keys(a).filter(k => a[k] !== undefined), kb = Object.keys(b).filter(k => b[k] !== undefined);
  return ka.length === kb.length && ka.every(k => egal(a[k], b[k]));
}
export const egalSansMaj = (a, b) => egal({ ...a, maj: 0 }, { ...b, maj: 0 });

// Nombres qui s'additionnent (chemin dans l'état). Les autres nombres : on garde la version la plus récente.
const ADDITIFS = /^(pieces|gagne|inspections|livraisons|stats\.[^.]+|services\.(total|clients)|services\.jours\.[^.]+(\.[^.]+)?|quiz\.total|quiz\.jours\.[^.]+(\.[^.]+)?|ouverture\.visites)$/;

// Identifiant d'un élément de liste : objets (uid), salariés (poste), journal des gains ([id, montant, date, clé]).
const cleDe = x => Array.isArray(x) ? (typeof x[0] === 'string' && x.length >= 3 ? 'j:' + x[0] : null)
  : estObjet(x) ? (x.uid ?? x.id ?? x.poste ?? null) : null;

function m3(base, a, b, chemin, recentA, speciaux) {
  // Compteurs : toujours base + changement ici + changement là-bas (même si les deux changements sont égaux).
  if (typeof a === 'number' && typeof b === 'number' && ADDITIFS.test(chemin)) return a + b - (typeof base === 'number' ? base : 0);
  if (egal(a, b)) return copie(a);
  if (egal(base, a)) return copie(b);
  if (egal(base, b)) return copie(a);
  // Changé des deux côtés.
  if (speciaux[chemin]) return speciaux[chemin](a, b, base);
  if (estObjet(a) && estObjet(b)) {
    const b0 = estObjet(base) ? base : {}, out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const r = m3(b0[k], a[k], b[k], chemin ? chemin + '.' + k : k, recentA, speciaux);
      if (r !== undefined) out[k] = r;
    }
    return out;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    const b0 = Array.isArray(base) ? base : [], tous = [...b0, ...a, ...b];
    if (tous.every(x => cleDe(x) != null)) {
      const index = l => new Map(l.map(x => [cleDe(x), x]));
      const I0 = index(b0), IA = index(a), IB = index(b), out = [];
      for (const k of [...IA.keys(), ...[...IB.keys()].filter(k => !IA.has(k))]) {
        const r = m3(I0.get(k), IA.get(k), IB.get(k), chemin + '[]', recentA, speciaux);
        if (r !== undefined) out.push(r);
      }
      return out;
    }
    if (tous.every(x => x === null || typeof x !== 'object')) { // liste simple = ensemble (sols achetés, pièces agrandies…)
      const s0 = new Set(b0), sb = new Set(b), sa = new Set(a);
      return [...a.filter(x => sb.has(x) || !s0.has(x)), ...b.filter(x => !sa.has(x) && !s0.has(x))];
    }
  }
  // Valeur simple changée des deux côtés (nom, couleur, position…) : la version la plus récente l'emporte.
  return copie(recentA ? a : b);
}

// base = dernière version commune ; a, b = les deux versions. Renvoie la version réunie.
export function fusion3(base, a, b, speciaux = {}) {
  if (!a) return copie(b); if (!b) return copie(a);
  if (!base) return null; // pas de version commune connue : l'appelant choisit une autre méthode
  const recentA = (a.maj || '') >= (b.maj || '');
  const out = m3({ ...base, maj: 0 }, { ...a, maj: 0 }, { ...b, maj: 0 }, '', recentA, speciaux);
  out.maj = recentA ? a.maj : b.maj;
  // Une même récompense (même clé) touchée des deux côtés depuis la version commune : comptée une seule fois.
  const vus = new Set((base.journal || []).map(x => x[0]));
  const nouveaux = l => (l || []).filter(x => Array.isArray(x) && x[3] && !vus.has(x[0]));
  const na = nouveaux(a.journal), nb = nouveaux(b.journal);
  const enTrop = new Set(); let retrait = 0;
  for (const cle of new Set(na.map(x => x[3]).filter(c => nb.some(y => y[3] === c)))) {
    const lot = [...na, ...nb].filter(x => x[3] === cle).sort((x, y) => (y[1] || 0) - (x[1] || 0));
    for (const x of lot.slice(1)) { retrait += x[1] || 0; enTrop.add(x[0]); }
  }
  if (retrait) {
    out.pieces = (out.pieces || 0) - retrait; out.gagne = Math.max(0, (out.gagne || 0) - retrait);
    out.journal = (out.journal || []).filter(x => !enTrop.has(x[0]));
  }
  if (Array.isArray(out.journal)) out.journal.sort((x, y) => (x[2] || 0) - (y[2] || 0));
  return out;
}
