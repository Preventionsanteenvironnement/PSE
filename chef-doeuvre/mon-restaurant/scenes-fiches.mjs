// scenes-fiches.mjs — textes des scènes à observer (étape « Une scène »).
// Fiches de Codex (commande 22), à valider par Brahim. Sans fiche : le nom du catalogue, sans question.
import { SCENES_22 } from './scenes-22.mjs';
export const SCENES_FICHES = SCENES_22.map(f => ({ ...f, aValider: true }));
// Les scènes utilisables : animations du lot 18 et avant/après du lot 16.
export const EST_SCENE = id => /^(resto18-scene-|resto16-nc-)[\w-]{1,50}$/.test(id || '');
