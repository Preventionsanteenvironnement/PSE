// ecole-donnees.mjs — « L'École du chef » : thèmes et exercices (maquette du 13/12/2026).
// Le thème « Le froid » réutilise les banques déjà écrites (missions-contenus.mjs, banques-21.mjs).
// Le seul contenu NOUVEAU est l'exercice « Ranger le frigo » et les « Je retiens » :
// À VALIDER PAR BRAHIM (rédigé par Claude, à confronter aux consignes du lycée).
// 13/12 : les 5 autres thèmes, construits sur les banques existantes ; « Je retiens » rédigés par Claude (à valider).
import { TRIS, QUESTIONS, NON_CONFORMITES } from './missions-contenus.mjs';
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
  {
    id: 'hygiene', nom: 'Hygiène et propreté', emoji: '🧼', couleur: '#1f6f6b',
    texte: 'La plonge, les produits, les couleurs du ménage, les contaminations.',
    badge: 'Champion de l’hygiène',
    exercices: [
      {
        id: 'hyg-plonge', niveau: 1, type: 'qcm', emoji: '🍽️', titre: 'La plonge et les produits',
        consigne: 'Choisis la bonne réponse.',
        pool: () => [...QUESTIONS.plonge.items, ...QUESTIONS.produits.items],
        retenir: [
          'D’abord nettoyer (détergent), puis désinfecter : ou un produit qui fait les deux.',
          'La bonne dose est sur l’étiquette ; on ne mélange jamais deux produits.',
          'Un produit reste dans son emballage d’origine, jamais dans une bouteille de boisson.',
        ],
      },
      {
        id: 'hyg-codes', niveau: 1, type: 'tri', emoji: '🧽', titre: 'Les couleurs du ménage',
        consigne: TRIS.codes.consigne, cases: TRIS.codes.cases, pool: () => TRIS.codes.items,
        retenir: [
          'Chaque zone a son matériel de couleur : il ne sert jamais ailleurs.',
          'Le code couleur change d’un établissement à l’autre : on suit celui de son lieu de travail.',
        ],
      },
      {
        id: 'hyg-erreurs', niveau: 2, type: 'qcm', emoji: '🔍', titre: 'Ce qui ne va pas en cuisine',
        consigne: 'Regarde la scène et choisis ce que tu fais.',
        pool: () => NON_CONFORMITES.map(n => ({ q: n.titre + ' — ' + n.constat, choix: n.choix, retenir: n.retenir, modele: n.modele })),
        retenir: [
          'Je repère ce qui ne va pas, je mets en sécurité et je préviens le responsable.',
          'On ne cache jamais une erreur : on la signale.',
        ],
      },
      {
        id: 'hyg-contaminations', niveau: 3, type: 'tri', emoji: '🧫', titre: 'Repérer une contamination',
        consigne: TRIS.contaminations.consigne, cases: TRIS.contaminations.cases, pool: () => TRIS.contaminations.items,
        retenir: [
          'Biologique : des microbes. Chimique : un produit. Physique : un objet. Allergène : un aliment qui rend certaines personnes malades.',
          'On isole ce qui est touché, on prévient, puis on corrige la cause.',
        ],
      },
    ],
  },
  {
    id: 'aliments', nom: 'Les aliments', emoji: '🥗', couleur: '#d9971a',
    texte: 'Les familles, les saisons, les allergènes, la restauration collective.',
    badge: 'As de la nutrition',
    exercices: [
      {
        id: 'ali-familles', niveau: 1, type: 'tri', emoji: '🥕', titre: 'Les familles d’aliments',
        consigne: TRIS.equilibre.consigne, cases: TRIS.equilibre.cases, pool: () => TRIS.equilibre.items,
        retenir: [
          'Six familles : fruits et légumes, féculents, viande-poisson-œufs, produits laitiers, matières grasses, produits sucrés.',
          'Un repas équilibré mélange les familles ; l’eau est la seule boisson indispensable.',
        ],
      },
      {
        id: 'ali-saisons', niveau: 1, type: 'tri', emoji: '🍓', titre: 'Les fruits et légumes de saison',
        consigne: TRIS.saisons.consigne, cases: TRIS.saisons.cases, pool: () => TRIS.saisons.items,
        retenir: [
          'Un produit de saison a plus de goût et vient souvent de moins loin.',
          'Le calendrier des saisons aide à composer la carte.',
        ],
      },
      {
        id: 'ali-allergenes', niveau: 2, type: 'tri', emoji: '⚠️', titre: 'Trouver les allergènes',
        consigne: TRIS.allergenes.consigne, cases: TRIS.allergenes.cases, tous: true, pool: () => TRIS.allergenes.items,
        retenir: [
          'Il y a 14 allergènes à signaler aux clients.',
          'Le client doit pouvoir lire une information écrite et à jour ; dans le doute, on demande au responsable.',
        ],
      },
      {
        id: 'ali-self', niveau: 3, type: 'qcm', emoji: '🏫', titre: 'La restauration collective',
        consigne: 'Choisis la bonne réponse.',
        pool: () => [...QUESTIONS.self.items, ...QUESTIONS.froid.items.slice(0, 2), ...QUESTIONS.vente.items.filter(x => /allerg/i.test(x.q))],
        retenir: [
          'Liaison froide : cuire, refroidir vite, garder au froid, remettre en température. Liaison chaude : 63 °C ou plus jusqu’au service.',
          'Les plats témoins permettent l’enquête si des convives tombent malades.',
        ],
      },
    ],
  },
  {
    id: 'dechets', nom: 'Les déchets', emoji: '♻️', couleur: '#3c9a5f',
    texte: 'Trier en salle, en cuisine et avec les collectes professionnelles.',
    badge: 'Pro du tri',
    exercices: [
      {
        id: 'dec-tri', niveau: 1, type: 'tri', emoji: '🗑️', titre: 'Trier les déchets',
        consigne: TRIS.dechets.consigne, cases: TRIS.dechets.cases, pool: () => TRIS.dechets.items,
        retenir: [
          'Les biodéchets (épluchures, restes) se trient à part.',
          'Huiles, verre, cartons : chacun sa collecte.',
        ],
      },
      {
        id: 'dec-pro', niveau: 2, type: 'tri', emoji: '🚛', titre: 'Les collectes professionnelles',
        consigne: TRIS['dechets-pro'].consigne, cases: TRIS['dechets-pro'].cases, pool: () => TRIS['dechets-pro'].items,
        retenir: [
          'On suit la fiche du collecteur : c’est elle qui dit ce qui est accepté.',
          'La casse va dans un contenant sécurisé ; les produits dangereux ont leur propre filière.',
        ],
      },
    ],
  },
  {
    id: 'risques', nom: 'Risques et sécurité', emoji: '🦺', couleur: '#c94236',
    texte: 'Prendre son poste, porter moins lourd, prévenir les accidents.',
    badge: 'Gardien de la sécurité',
    exercices: [
      {
        id: 'ris-poste', niveau: 1, type: 'qcm', emoji: '🤝', titre: 'Prendre son poste en sécurité',
        consigne: 'Choisis la bonne réponse.', pool: () => QUESTIONS['accueil-securite'].items,
        retenir: [
          'Je ne comprends pas une consigne : je demande une explication et une démonstration.',
          'Un appareil abîmé ou une protection absente : je n’utilise pas et je préviens.',
        ],
      },
      {
        id: 'ris-manutention', niveau: 2, type: 'qcm', emoji: '📦', titre: 'Réduire les manutentions',
        consigne: 'Choisis la bonne réponse.', pool: () => QUESTIONS.manutention.items,
        retenir: [
          'Un chariot, un rangement à bonne hauteur, un trajet dégagé : on porte moins et moins loin.',
          'Une douleur au dos : on s’arrête et on le signale.',
        ],
      },
      {
        id: 'ris-prevention', niveau: 2, type: 'qcm', emoji: '🛡️', titre: 'Choisir une mesure de prévention',
        consigne: 'Choisis la bonne réponse.', pool: () => QUESTIONS.prevention.items,
        retenir: [
          'D’abord supprimer le danger, puis protéger tout le monde (protection collective), puis chacun (protection individuelle).',
          'Informer et former font aussi partie de la prévention.',
        ],
      },
      {
        id: 'ris-analyse', niveau: 3, type: 'tri', emoji: '⚠️', titre: 'Analyser un risque',
        consigne: TRIS['analyse-risque'].consigne, cases: TRIS['analyse-risque'].cases, pool: () => TRIS['analyse-risque'].items,
        retenir: [
          'Danger → situation dangereuse → événement déclencheur → dommage.',
          'Pour prévenir, on agit le plus tôt possible dans cette chaîne.',
        ],
      },
    ],
  },
  {
    id: 'clients', nom: 'Accueillir et vendre', emoji: '🤝', couleur: '#7a5bd6',
    texte: 'Accueillir tous les clients, vendre à emporter.',
    badge: 'Hôte parfait',
    exercices: [
      {
        id: 'cli-accueil', niveau: 1, type: 'qcm', emoji: '😊', titre: 'Accueillir et vendre',
        consigne: 'Choisis la bonne réponse.', pool: () => [...QUESTIONS.accueil.items, ...QUESTIONS.vente.items],
        retenir: [
          'Je demande au client ce qui lui convient : chacun est accueilli.',
          'Le chien guide est autorisé dans le restaurant.',
          'Je vérifie le montant affiché avant que le client paie.',
        ],
      },
      {
        id: 'cli-emporter', niveau: 2, type: 'tri', emoji: '🥡', titre: 'La vente à emporter',
        consigne: TRIS.emporter.consigne, cases: TRIS.emporter.cases, pool: () => TRIS.emporter.items,
        retenir: [
          'Le froid reste au froid, le chaud reste à 63 °C au moins, jusqu’au client.',
        ],
      },
    ],
  },
];
