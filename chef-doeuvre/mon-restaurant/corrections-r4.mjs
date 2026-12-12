// corrections-r4.mjs — applique au chargement les corrections de la relecture R4 (Codex, 12/12/2026), retenues par Claude.
// Chaque correction n'est appliquée que si le texte actuel est EXACTEMENT celui relu par Codex (« avant ») :
// si le contenu a changé entre-temps, elle est ignorée (et signalée dans la console). Rien n'est réécrit dans les fichiers.
import { TRIS, QUESTIONS, NON_CONFORMITES, QUESTIONS_INSPECTEUR } from './missions-contenus.mjs';
import { INCIDENTS } from './incidents.mjs';
import { PANNES } from './pannes.mjs';
import { SCENARIOS } from './scenarios.mjs';
import { SCENES_FICHES } from './scenes-fiches.mjs';
import { SCENARIOS_21, QUESTIONS_21 } from './banques-21.mjs';
import { SCENES_22 } from './scenes-22.mjs';
import { SCENES_23 } from './scenes-23.mjs';
import { CORRECTIONS_R4 } from './corrections-r4-donnees.mjs';

const RACINES = { TRIS, QUESTIONS, NON_CONFORMITES, QUESTIONS_INSPECTEUR, INCIDENTS, PANNES, SCENARIOS, SCENARIOS_21, QUESTIONS_21, SCENES_22, SCENES_23 };
const pareil = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export const BILAN_R4 = { appliquees: [], ignorees: [] };

function chemin(id) {
  const m = /\/(TRIS|QUESTIONS_INSPECTEUR|QUESTIONS_21|QUESTIONS|NON_CONFORMITES|INCIDENTS|PANNES|SCENARIOS_21|SCENARIOS|SCENES_22|SCENES_23)(\/.*)?$/.exec(id);
  return m ? [m[1], ...(m[2] || '').split('/').filter(Boolean)] : null;
}
for (const c of CORRECTIONS_R4) {
  const p = chemin(c.id); if (!p) { BILAN_R4.ignorees.push(c.n); continue; }
  let o = RACINES[p[0]];
  for (const k of p.slice(1)) o = o?.[k];
  const champ = c.champ.split('/'); let parent = o;
  for (const k of champ.slice(0, -1)) parent = parent?.[k];
  const cle = champ[champ.length - 1];
  if (!parent || !pareil(parent[cle], c.avant)) { BILAN_R4.ignorees.push(c.n); continue; }
  if (c.apres === null) { delete parent[cle]; if (cle === 'modele' && !parent.emoji) parent.emoji = '🧽'; }
  else parent[cle] = c.apres;
  BILAN_R4.appliquees.push(c.n);
  // Les fiches de scènes et les missions 21/22 sont recopiées ailleurs (premier niveau) : on y reporte la correction.
  if (p[0] === 'SCENES_22' || p[0] === 'SCENES_23') { const f = SCENES_FICHES.find(x => x.id === o.id); if (f && champ.length === 1) f[cle] = parent[cle]; }
  if (p[0] === 'SCENARIOS_21' && champ.length === 1 && p.length === 2) { const s = SCENARIOS.find(x => x.id === o.id.replace(/^perso-/, '')); if (s) s[cle] = parent[cle]; }
}
if (BILAN_R4.ignorees.length) console.info('Relecture R4 : corrections non appliquées (texte déjà changé) :', BILAN_R4.ignorees.join(', '));
