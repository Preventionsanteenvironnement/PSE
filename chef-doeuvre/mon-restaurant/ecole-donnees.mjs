// ecole-donnees.mjs — « L'École du chef » : thèmes et exercices (maquette du 13/12/2026).
// Le thème « Le froid » réutilise les banques déjà écrites (missions-contenus.mjs, banques-21.mjs).
// Le seul contenu NOUVEAU est l'exercice « Ranger le frigo » et les « Je retiens » :
// À VALIDER PAR BRAHIM (rédigé par Claude, à confronter aux consignes du lycée).
import { TRIS, QUESTIONS } from './missions-contenus.mjs';
import { TRIS_21, QUESTIONS_21 } from './banques-21.mjs';

const DATES_FACILES = ['psr21-da-dlc', 'psr21-da-ddm', 'psr21-da-depassee', 'psr21-da-rotation', 'psr21-da-arrivee', 'psr21-da-sans-date'];

export const NIVEAUX = {
  1: { nom: 'Commis', emoji: '🥄', couleur: '#3c9a5f' },
  2: { nom: 'Cuisinier', emoji: '🍳', couleur: '#e0a030' },
  3: { nom: 'Chef', emoji: '👨‍🍳', couleur: '#c94236' },
};

// Types : qcm (choix[0] juste), tri (cases), frigo (zones dessinées).
export const THEMES = [
  {
    id: 'froid', nom: 'Le froid', emoji: '🧊', couleur: '#3b8fd6',
    texte: 'Les températures, la livraison, le frigo et les dates.',
    badge: 'Expert du froid',
    exercices: [
      {
        id: 'froid-reflexes', niveau: 1, type: 'qcm', emoji: '❄️', titre: 'Les bons réflexes du froid',
        consigne: 'Choisis la bonne réponse.',
        pool: () => [...QUESTIONS.froid.items, ...QUESTIONS_21.dates.items.filter(x => DATES_FACILES.includes(x.id))],
        retenir: [
          'Froid positif : entre 0 et +4 °C pour la plupart des produits frais (lire l’étiquette).',
          'Froid négatif : −18 °C ou plus froid.',
          'On utilise d’abord le produit dont la date limite est la plus proche.',
        ],
      },
      {
        id: 'froid-frigo', niveau: 1, type: 'frigo', emoji: '🧊', titre: 'Ranger le frigo',
        consigne: 'Touche l’étage où tu ranges le produit.',
        zones: [
          { id: 'haut', nom: 'En haut', aide: 'Prêt à manger : cuit, desserts', emoji: '🍰' },
          { id: 'bas', nom: 'En bas', aide: 'Cru : viandes, poissons, sous film', emoji: '🥩' },
          { id: 'bac', nom: 'Le bac', aide: 'Fruits et légumes', emoji: '🥬' },
        ],
        // À VALIDER PAR BRAHIM : règle de rangement d'une enceinte commune (le cru en bas pour qu'il ne coule pas sur le prêt à manger).
        pool: () => [
          { nom: 'Crème dessert en pot fermé', emoji: '🍮', bonne: 'haut', pourquoi: 'Un dessert se mange sans cuisson : il va en haut, loin du cru.' },
          { nom: 'Taboulé préparé, en boîte fermée', emoji: '🥗', bonne: 'haut', pourquoi: 'Préparation prête à servir : en haut, couverte et étiquetée.' },
          { nom: 'Rôti cuit, filmé et étiqueté', emoji: '🍖', bonne: 'haut', pourquoi: 'Le cuit est prêt à manger : en haut, au-dessus du cru.' },
          { nom: 'Tarte aux pommes du jour', emoji: '🥧', bonne: 'haut', pourquoi: 'Dessert prêt à servir : en haut.' },
          { nom: 'Jambon cuit en barquette fermée', emoji: '🥓', bonne: 'haut', pourquoi: 'Le jambon cuit se mange tel quel : en haut.' },
          { nom: 'Filets de poulet crus, filmés', emoji: '🍗', bonne: 'bas', pourquoi: 'La viande crue peut couler : en bas, pour ne rien salir en dessous.' },
          { nom: 'Steaks hachés crus en barquette', emoji: '🥩', bonne: 'bas', pourquoi: 'Cru : tout en bas, dans un bac fermé.' },
          { nom: 'Poisson frais cru, filmé', emoji: '🐟', bonne: 'bas', pourquoi: 'Le poisson cru va en bas, couvert.' },
          { nom: 'Saucisses crues', emoji: '🌭', bonne: 'bas', pourquoi: 'Viande crue : en bas.' },
          { nom: 'Salades lavées en boîte', emoji: '🥬', bonne: 'bac', pourquoi: 'Les légumes vont dans le bac à légumes, à part.' },
          { nom: 'Tomates', emoji: '🍅', bonne: 'bac', pourquoi: 'Fruits et légumes : dans le bac.' },
          { nom: 'Citrons', emoji: '🍋', bonne: 'bac', pourquoi: 'Les fruits vont dans le bac.' },
        ],
        retenir: [
          'Le prêt à manger en haut, le cru en bas : le cru ne doit jamais couler sur ce qui ne sera pas cuit.',
          'Tout est couvert, filmé ou en boîte fermée, avec une étiquette.',
        ],
      },
      {
        id: 'froid-livraison', niveau: 2, type: 'tri', emoji: '🚚', titre: 'Réceptionner la livraison',
        consigne: TRIS.reception.consigne, cases: TRIS.reception.cases,
        pool: () => TRIS.reception.items,
        retenir: [
          'On range d’abord les surgelés, puis le frais, puis l’épicerie sèche.',
          'On refuse : température trop haute, surgelé mou ou givré, boîte bombée, produit sans étiquette, DLC dépassée.',
        ],
      },
      {
        id: 'froid-temperatures', niveau: 3, type: 'tri', emoji: '🌡️', titre: 'Contrôler les températures',
        consigne: TRIS_21['temperatures-produits'].consigne, cases: TRIS_21['temperatures-produits'].cases,
        pool: () => TRIS_21['temperatures-produits'].items,
        retenir: [
          'On compare la mesure du produit au repère indiqué : égal au maximum, c’est encore conforme.',
          'L’afficheur du frigo mesure l’air, pas le produit : sans mesure du produit, on signale.',
          'Un écart se signale au responsable : on ne décide pas seul.',
        ],
      },
    ],
  },
  { id: 'mains', nom: 'Hygiène et mains', emoji: '🧼', couleur: '#1f6f6b', texte: 'Bientôt.', bientot: true },
  { id: 'allergenes', nom: 'Les allergènes', emoji: '⚠️', couleur: '#d9971a', texte: 'Bientôt.', bientot: true },
  { id: 'dechets', nom: 'Les déchets', emoji: '♻️', couleur: '#3c9a5f', texte: 'Bientôt.', bientot: true },
  { id: 'risques', nom: 'Risques et sécurité', emoji: '🦺', couleur: '#c94236', texte: 'Bientôt.', bientot: true },
  { id: 'accueil', nom: 'Accueillir les clients', emoji: '🤝', couleur: '#7a5bd6', texte: 'Bientôt.', bientot: true },
];
