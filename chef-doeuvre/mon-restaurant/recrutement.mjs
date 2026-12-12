// recrutement.mjs — embaucher un salarié (idée de Brahim, 11/12/2026) :
// choisir le poste → remettre les équipements → accueil sécurité → le salarié travaille dans le restaurant.
// Contenu proposé par Claude, à valider par Brahim.

export const POSTES = [
  { id: 'commis', nom: 'Commis de cuisine', emoji: '🧑‍🍳', tenue: 'cuisine', action: 'cuisiner', piece: 'cuisine', etoiles: 0,
    texte: 'Il aide le cuisinier : il épluche, taille, prépare.',
    equipements: [
      { id: 'veste', nom: 'Veste de cuisine', bon: true, pourquoi: 'Elle protège des brûlures et des projections.' },
      { id: 'pantalon', nom: 'Pantalon de cuisine', bon: true, pourquoi: 'Il protège les jambes.' },
      { id: 'calot', nom: 'Calot ou charlotte', bon: true, pourquoi: 'Les cheveux ne tombent pas dans les aliments.' },
      { id: 'tablier', nom: 'Tablier', bon: true, pourquoi: 'Il protège la tenue des salissures.' },
      { id: 'chaussures', nom: 'Chaussures de sécurité antidérapantes', bon: true, pourquoi: 'Contre les chutes et les objets qui tombent.' },
      { id: 'tongs', nom: 'Tongs', bon: false, pourquoi: 'Les pieds ne sont pas protégés : on glisse, on se brûle.' },
      { id: 'bijoux', nom: 'Bagues et bracelets', bon: false, pourquoi: 'Interdits en cuisine : microbes et risque d’accrochage.' },
    ] },
  { id: 'plongeur', nom: 'Plongeur ou plongeuse', emoji: '🫧', tenue: 'plonge', action: 'laver', piece: 'plonge', etoiles: 2,
    texte: 'Il lave la vaisselle et les ustensiles.',
    equipements: [
      { id: 'tablier', nom: 'Tablier imperméable', bon: true, pourquoi: 'Il protège de l’eau et des produits.' },
      { id: 'gants', nom: 'Gants de protection contre les produits', bon: true, pourquoi: 'Les produits de lavage irritent ou brûlent la peau.' },
      { id: 'bottes', nom: 'Bottes ou chaussures antidérapantes', bon: true, pourquoi: 'Le sol de la plonge est souvent mouillé.' },
      { id: 'lunettes', nom: 'Lunettes de protection pour les produits', bon: true, pourquoi: 'Contre les éclaboussures de produit dans les yeux.' },
      { id: 'toque', nom: 'Toque de chef', bon: false, pourquoi: 'Ce n’est pas l’équipement du plongeur.' },
      { id: 'baskets', nom: 'Baskets en toile', bon: false, pourquoi: 'L’eau passe et elles glissent.' },
    ] },
  { id: 'serveur2', nom: 'Serveur ou serveuse', emoji: '🧑‍🍽', tenue: 'service', action: 'porter-plateau', piece: 'salle', etoiles: 0,
    texte: 'Il accueille les clients et apporte les plats.',
    equipements: [
      { id: 'tenue', nom: 'Tenue de service propre', bon: true, pourquoi: 'L’image du restaurant et l’hygiène.' },
      { id: 'tablier', nom: 'Tablier de service', bon: true, pourquoi: 'Il protège la tenue.' },
      { id: 'chaussures', nom: 'Chaussures fermées antidérapantes', bon: true, pourquoi: 'Le serveur marche beaucoup, parfois sur un sol mouillé.' },
      { id: 'talons', nom: 'Chaussures à talons hauts', bon: false, pourquoi: 'Risque de chute et de douleurs aux pieds.' },
      { id: 'gants-chaleur', nom: 'Gants anti-chaleur', bon: false, pourquoi: 'Utiles au four, pas pour servir en salle.' },
    ] },
];

// L'accueil sécurité : ce que tout nouveau salarié doit savoir le premier jour.
export const ACCUEIL = [
  { q: 'Où sont l’extincteur et la sortie de secours ?', choix: ['Je lui montre l’extincteur et la sortie le premier jour', 'Il les trouvera tout seul', 'Ce n’est pas utile'] },
  { q: 'Il se coupe le doigt. Que doit-il faire ?', choix: ['Prévenir, et on utilise l’armoire à pharmacie', 'Continuer à travailler', 'Mettre le doigt sous la viande'] },
  { q: 'Il voit un appareil abîmé. Que doit-il faire ?', choix: ['Ne plus l’utiliser et le signaler au responsable', 'Le réparer lui-même', 'Ne rien dire'] },
  { q: 'Quand doit-il se laver les mains ?', choix: ['En arrivant, après les pauses, entre deux tâches et après avoir touché quelque chose de sale', 'Une fois par jour', 'Seulement s’il a les mains sales'] },
  { q: 'Il ne sait pas utiliser une machine. Que doit-il faire ?', choix: ['Demander qu’on lui montre, et lire la notice', 'Essayer tout seul', 'Regarder une vidéo pendant le service'] },
];

// Prénoms très variés, adultes (demande de Brahim, 13/12/2026). Laïcité : aucun foulard ni signe religieux sur les personnages.
export const CANDIDATS = [
  { prenom: 'Philippe', sex: 'homme', age: 'adulte', hairStyle: 'court', lunettes: true },
  { prenom: 'Victoria', sex: 'femme', age: 'adulte', hairStyle: 'long-attache' },
  { prenom: 'Mehdi', sex: 'homme', age: 'adulte', hairStyle: 'frise' },
  { prenom: 'Samia', sex: 'femme', age: 'adulte', hairStyle: 'long-attache' },
  { prenom: 'Lucas', sex: 'homme', age: 'adulte', hairStyle: 'court' },
  { prenom: 'Aminata', sex: 'femme', age: 'adulte', hairStyle: 'frise' },
  { prenom: 'Karim', sex: 'homme', age: 'adulte', hairStyle: 'court', barbe: true },
  { prenom: 'Julie', sex: 'femme', age: 'adulte', hairStyle: 'attache', lunettes: true },
  { prenom: 'Nathalie', sex: 'femme', age: 'adulte', hairStyle: 'attache' },
  { prenom: 'Thomas', sex: 'homme', age: 'adulte', hairStyle: 'court', barbe: true },
  { prenom: 'Inès', sex: 'femme', age: 'adulte', hairStyle: 'long-attache' },
  { prenom: 'Moussa', sex: 'homme', age: 'adulte', hairStyle: 'court' },
  { prenom: 'Camille', sex: 'femme', age: 'adulte', hairStyle: 'attache' },
  { prenom: 'Yanis', sex: 'homme', age: 'adulte', hairStyle: 'frise' },
  { prenom: 'Sophie', sex: 'femme', age: 'adulte', hairStyle: 'long-attache', lunettes: true },
  { prenom: 'Bruno', sex: 'homme', age: 'adulte', hairStyle: 'court' },
  { prenom: 'Fatou', sex: 'femme', age: 'adulte', hairStyle: 'frise' },
  { prenom: 'Nicolas', sex: 'homme', age: 'adulte', hairStyle: 'court', lunettes: true },
  { prenom: 'Léa', sex: 'femme', age: 'adulte', hairStyle: 'attache' },
  { prenom: 'Rachid', sex: 'homme', age: 'adulte', hairStyle: 'court', barbe: true },
  { prenom: 'Chloé', sex: 'femme', age: 'adulte', hairStyle: 'long-attache' },
  { prenom: 'Jean-Marc', sex: 'homme', age: 'adulte', hairStyle: 'court' },
  { prenom: 'Linh', sex: 'femme', age: 'adulte', hairStyle: 'attache' },
  { prenom: 'Kevin', sex: 'homme', age: 'adulte', hairStyle: 'frise' },
  { prenom: 'Mélissa', sex: 'femme', age: 'adulte', hairStyle: 'frise' },
  { prenom: 'Antoine', sex: 'homme', age: 'adulte', hairStyle: 'court' },
  { prenom: 'Sarah', sex: 'femme', age: 'adulte', hairStyle: 'long-attache' },
  { prenom: 'Diego', sex: 'homme', age: 'adulte', hairStyle: 'court', barbe: true },
];
