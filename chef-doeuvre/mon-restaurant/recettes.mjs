// recettes.mjs — « Ma carte » : cuisiner des plats pour les mettre à la carte du restaurant.
// Pour cuisiner, il faut le matériel posé dans la cuisine (on l'achète dans les magasins) ; puis l'élève remet
// les étapes dans l'ordre (hygiène d'abord) et répond à une question de technique (taillages, hygiène, froid).
// Un plat réussi entre à la carte : les clients le commandent pendant le service (recette un peu plus haute).
// Contenu proposé par Claude, à valider par Brahim.
// materiel : noms professionnels du catalogue (un objet de ce nom posé dans la cuisine) ;
// besoin : 'cuire' (appareil de cuisson) ou 'froid' (armoire frigorifique) — points du contrôle du restaurant.

export const RECETTES = [
  { id: 'julienne-carottes', nom: 'Carottes en julienne, vinaigrette', emoji: '🥕', sorte: 'Entrée',
    materiel: ['Planche à découper', 'Économe', 'Couteau de chef'],
    etapes: ['Se laver les mains', 'Laver les carottes', 'Éplucher les carottes à l’économe', 'Tailler les carottes en julienne', 'Assaisonner avec la vinaigrette', 'Dresser dans l’assiette'],
    question: { texte: 'La julienne, c’est tailler les légumes en…', choix: ['Filaments très fins', 'Petits dés', 'Grosses rondelles'], explication: 'La julienne : de longs filaments très fins.' } },
  { id: 'soupe', nom: 'Soupe de légumes', emoji: '🥣', sorte: 'Entrée', besoin: 'cuire',
    materiel: ['Planche à découper', 'Économe', 'Couteau de chef', 'Marmite à deux anses', 'Louche'],
    etapes: ['Se laver les mains', 'Laver les légumes', 'Éplucher les légumes', 'Tailler les légumes en paysanne', 'Cuire les légumes dans l’eau qui frémit', 'Servir à la louche'],
    question: { texte: 'La paysanne, c’est tailler les légumes en…', choix: ['Petites lamelles fines', 'Filaments très fins', 'Morceaux entiers'], explication: 'La paysanne : de petites lamelles fines et régulières.' } },
  { id: 'omelette', nom: 'Omelette nature', emoji: '🍳', sorte: 'Plat', besoin: 'cuire',
    materiel: ['Poêle', 'Fouet de cuisine'],
    etapes: ['Se laver les mains', 'Casser les œufs dans un récipient à part', 'Se laver les mains après les œufs', 'Battre les œufs au fouet', 'Cuire à la poêle', 'Plier l’omelette et la dresser'],
    question: { texte: 'Après avoir cassé des œufs crus, je…', choix: ['Me lave les mains', 'Continue sans rien faire', 'M’essuie sur mon tablier'], explication: 'La coquille peut porter des microbes : on se lave les mains.' } },
  { id: 'pates', nom: 'Pâtes à la sauce tomate', emoji: '🍝', sorte: 'Plat', besoin: 'cuire',
    materiel: ['Marmite à deux anses', 'Passoire à deux anses', 'Sauteuse', 'Planche à découper', 'Couteau de chef'],
    etapes: ['Se laver les mains', 'Ciseler l’oignon et cuire la sauce tomate', 'Faire bouillir l’eau salée', 'Cuire les pâtes', 'Égoutter les pâtes dans la passoire', 'Mélanger et servir'],
    question: { texte: 'Ciseler un oignon, c’est le couper en…', choix: ['Tout petits morceaux', 'Tranches épaisses', 'Deux moitiés'], explication: 'Ciseler : couper en tout petits morceaux réguliers.' } },
  { id: 'jardiniere', nom: 'Jardinière de légumes', emoji: '🥦', sorte: 'Garniture', besoin: 'cuire',
    materiel: ['Planche à découper', 'Économe', 'Couteau de chef', 'Casserole'],
    etapes: ['Se laver les mains', 'Laver les légumes', 'Éplucher les légumes', 'Tailler les légumes en jardinière', 'Cuire les légumes à l’eau', 'Égoutter et dresser'],
    question: { texte: 'La jardinière, ce sont des légumes taillés en…', choix: ['Bâtonnets', 'Filaments très fins', 'Purée'], explication: 'La jardinière : des bâtonnets de légumes.' } },
  { id: 'salade-fruits', nom: 'Salade de fruits frais', emoji: '🍓', sorte: 'Dessert', besoin: 'froid',
    materiel: ['Planche à découper', 'Couteau d’office', 'Bac gastronorme'],
    etapes: ['Se laver les mains', 'Laver les fruits', 'Éplucher les fruits', 'Tailler les fruits en petits dés', 'Arroser de jus de fruits', 'Garder au froid jusqu’au service'],
    question: { texte: 'Avant le service, la salade de fruits se garde…', choix: ['Au froid, dans l’armoire frigorifique', 'Sur le plan de travail', 'À côté du four'], explication: 'Les préparations froides restent au froid jusqu’au service.' } },
  { id: 'crepes', nom: 'Crêpes', emoji: '🥞', sorte: 'Dessert', besoin: 'cuire',
    materiel: ['Fouet de cuisine', 'Verre mesureur', 'Poêle'],
    etapes: ['Se laver les mains', 'Peser la farine et mesurer le lait', 'Casser les œufs, puis se laver les mains', 'Mélanger au fouet, sans grumeaux', 'Laisser reposer la pâte au froid', 'Cuire les crêpes à la poêle'],
    question: { texte: 'Pendant qu’elle repose, la pâte à crêpes se garde…', choix: ['Au froid, couverte', 'Sur le plan de travail', 'Près du fourneau'], explication: 'Une pâte avec des œufs et du lait se garde au froid, couverte.' } },
  { id: 'ratatouille', nom: 'Ratatouille', emoji: '🍆', sorte: 'Plat', besoin: 'cuire',
    materiel: ['Planche à découper', 'Couteau de chef', 'Sauteuse'],
    etapes: ['Se laver les mains', 'Laver les légumes', 'Émincer l’oignon', 'Tailler les légumes en cubes', 'Faire revenir puis cuire à couvert', 'Goûter, assaisonner et servir'],
    question: { texte: 'Émincer un oignon, c’est le couper en…', choix: ['Fines lamelles', 'Gros quartiers', 'Purée'], explication: 'Émincer : couper en fines lamelles régulières.' } },
  { id: 'puree', nom: 'Purée de pommes de terre', emoji: '🥔', sorte: 'Garniture', besoin: 'cuire',
    materiel: ['Économe', 'Planche à découper', 'Couteau de chef', 'Marmite à deux anses', 'Passoire à deux anses'],
    etapes: ['Se laver les mains', 'Laver les pommes de terre', 'Éplucher à l’économe', 'Tailler en morceaux de même taille', 'Cuire dans l’eau salée, départ à froid', 'Égoutter et écraser avec le lait et le beurre'],
    question: { texte: 'Pourquoi tailler les pommes de terre en morceaux de même taille ?', choix: ['Pour qu’elles cuisent toutes en même temps', 'Pour que ce soit plus joli dans la poubelle', 'Ça ne sert à rien'], explication: 'Des morceaux réguliers cuisent de façon régulière.' } },
  { id: 'compote', nom: 'Compote de pommes', emoji: '🍏', sorte: 'Dessert', besoin: 'cuire',
    materiel: ['Économe', 'Couteau d’office', 'Planche à découper', 'Casserole'],
    etapes: ['Se laver les mains', 'Laver les pommes', 'Éplucher et retirer le cœur', 'Couper en morceaux', 'Cuire doucement à couvert', 'Refroidir, puis garder au froid'],
    question: { texte: 'Après la cuisson, la compote se garde…', choix: ['Refroidie, couverte et étiquetée, au froid', 'Dans la casserole, sur le fourneau', 'À l’air libre toute la journée'], explication: 'On refroidit vite, on couvre, on étiquette et on garde au froid.' } },
  { id: 'salade-composee', nom: 'Salade composée', emoji: '🥗', sorte: 'Entrée', besoin: 'froid',
    materiel: ['Planche à découper', 'Couteau de chef', 'Bac gastronorme'],
    etapes: ['Se laver les mains', 'Laver la salade dans plusieurs eaux', 'Essorer la salade', 'Tailler les crudités', 'Assembler dans le bac', 'Garder au froid jusqu’au service'],
    question: { texte: 'Pourquoi laver la salade dans plusieurs eaux ?', choix: ['Pour enlever la terre et les microbes', 'Pour qu’elle soit plus lourde', 'Pour la faire cuire'], explication: 'La terre peut porter des microbes : on lave plusieurs fois.' } },
  { id: 'croque', nom: 'Croque-monsieur', emoji: '🥪', sorte: 'Plat', besoin: 'cuire',
    materiel: ['Planche à découper', 'Couteau d’office', 'Spatule coudée'],
    etapes: ['Se laver les mains', 'Sortir le jambon et le fromage du froid', 'Beurrer le pain', 'Garnir de jambon et de fromage', 'Cuire au four jusqu’à ce qu’il soit doré', 'Servir chaud'],
    question: { texte: 'Le jambon entamé se conserve…', choix: ['Au froid, entre 0 et 4 °C, couvert', 'Sur l’étagère de la réserve', 'Près du four'], explication: 'La charcuterie entamée reste au froid, couverte, avec sa date.' } },
];

// Le plat servi en 3D (lot 5 de Codex) pour chaque recette : c'est lui que le client voit arriver à table.
// La purée n'a pas d'assiette à elle seule dans la bibliothèque : on garde l'assiette simple.
export const PLAT_3D = { 'julienne-carottes': 'carottes-rapees', soupe: 'soupe-legumes', omelette: 'omelette', pates: 'pates-tomate', jardiniere: 'jardiniere', 'salade-fruits': 'salade-fruits',
  crepes: 'crepes', ratatouille: 'ratatouille', compote: 'compote', 'salade-composee': 'salade-composee', croque: 'croque' };
export const modelePlat = r => r && PLAT_3D[r.id] ? 'resto5-plat-' + PLAT_3D[r.id] : 'plate';
