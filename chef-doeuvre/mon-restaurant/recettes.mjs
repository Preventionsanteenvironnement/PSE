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
];
