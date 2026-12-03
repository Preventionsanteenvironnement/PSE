'use strict';
/* [LECTURE ÉPURÉE 03/12/2026] Charge les données d'un module PSE (?m=…) ou des verbes et phrases (?parcours=…),
   puis le moteur épuré. Seules les valeurs de ces listes sont acceptées. */
(function () {
  const MODULES = {
    sommeil: ['A2', 'Le sommeil'],
    'securite-travail': ['C2', 'La santé et la sécurité au travail'],
    prevention: ['C3', 'La démarche de prévention'],
    'risque-bruit': ['C4', 'Le risque lié au bruit'],
    'activite-metier': ['C5', 'Les risques liés à l’activité physique du métier'],
    'acteurs-prevention': ['C6', 'Les acteurs et les organismes de prévention'],
    'suivi-sante': ['C7', 'Le suivi médical des salariés et la vaccination'],
    urgence: ['C8', 'La gestion des situations d’urgence'],
    assurance: ['D1', 'L’assurance'],
    budget: ['D2', 'Le budget'],
    achats: ['D3', 'Les achats']
  };
  const PHRASES = { verbes: ['Les actions', 'Lire, prendre, ranger… Les verbes en images.'], phrases: ['Les petites phrases', 'Comprendre et écrire une phrase entière.'] };
  const q = new URLSearchParams(location.search), m = q.get('m'), p = q.get('parcours');
  let data;
  if (m && MODULES[m]) {
    window.LECTURE_SOURCE = { type: 'module', id: m, cle: MODULES[m][0], surtitre: 'Les mots de la PSE · Module ' + MODULES[m][0], titre: MODULES[m][1], soustitre: 'Une image, un mot. Un groupe après l’autre.', retour: '../pse/', retourTexte: '← Les modules' };
    data = '../pse/' + m + '-data.js?v=20261201';
    document.title = MODULES[m][1] + ' · Les mots de la PSE';
  } else if (p && PHRASES[p]) {
    window.LECTURE_SOURCE = { type: 'phrases', id: p, titre: PHRASES[p][0], soustitre: PHRASES[p][1] };
    data = '../phrases-data.js?v=20261124';
    document.title = PHRASES[p][0] + ' · MAPSE';
  } else { location.replace('./'); return; }
  const ajouter = (src, suite) => { const s = document.createElement('script'); s.src = src; s.onload = suite; document.body.append(s); };
  const suite = () => ajouter(data, () => ajouter('difficulte.js?v=1', () => ajouter('lecture.js?v=4')));
  /* Modules PSE : les phrases du Défi (pse/defi-data.js) sont chargées d'abord. */
  if (window.LECTURE_SOURCE.type === 'module') {
    ajouter('../pse/defi-data.js?v=20261201', suite);
    /* Sources et crédits des images (repris des anciennes pages) : une ligne du menu ☰, ouverte seulement si l'élève la touche. */
    ajouter('sources-pse.js?v=1', () => {
      const html = (window.PSE_SOURCES || {})[m], b = document.querySelector('[data-menu="sources"]'), boite = document.getElementById('sourcesBoite');
      if (!html || !b || !boite) return;
      document.getElementById('sourcesTexte').innerHTML = html;
      b.hidden = false;
      b.addEventListener('click', () => { document.getElementById('menu').hidden = true; boite.hidden = false; });
      document.getElementById('sourcesFermer').onclick = () => { boite.hidden = true; };
      boite.addEventListener('click', ev => { if (ev.target === boite) boite.hidden = true; });
      document.addEventListener('keydown', ev => { if (ev.key === 'Escape') boite.hidden = true; });
    });
  } else suite();
})();
