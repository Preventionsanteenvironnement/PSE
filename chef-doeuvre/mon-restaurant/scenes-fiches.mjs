// scenes-fiches.mjs — textes des scènes à observer (étape « Une scène »).
// À remplir avec les fiches de Codex (commande 22), relues et validées par Brahim. Sans fiche : le nom du catalogue, sans question.
export const SCENES_FICHES = [];
// Les scènes utilisables : animations du lot 18 et avant/après du lot 16.
export const EST_SCENE = id => /^(resto18-scene-|resto16-nc-)[\w-]{1,50}$/.test(id || '');
