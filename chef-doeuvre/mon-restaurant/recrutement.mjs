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

// ═════════ Le CV, la lettre de motivation et le contrat (demande de Brahim, 13/12/2026) ═════════
// CV : rubriques du manuel (Delagrave, Les Parcours Pros PSE CAP 2025, p. 200) : profil, formation, parcours professionnel,
// compétences, centres d'intérêt, langues. Établissements et entreprises fictifs.
// metier : 'cuisine' (commis, plongeur) ou 'salle' (serveur). apprenti : prépare un diplôme au CFA.
export const PROFILS = [
  { id: 'psr', metier: 'cuisine', titre: 'CAP PSR obtenu', profil: 'Titulaire du CAP PSR, à l’aise en production et en distribution des repas.',
    formation: [['2025', 'CAP PSR (Production et service en restaurations)', 'Lycée professionnel des Métiers de la table'], ['2024', 'SST : sauveteur secouriste du travail', 'Lycée professionnel des Métiers de la table']],
    parcours: [['2024 – 2025', 'Self d’entreprise « Le Comptoir du Parc » – Stage (PFMP)', 'Préparations froides, mise en place de la ligne de self, plonge.'], ['2023', 'Cafétéria « La Halte » – Stage (PFMP)', 'Réception des marchandises, rangement, nettoyage.']],
    competences: ['Hygiène et marche en avant', 'Travail en équipe', 'Ponctualité'], loisirs: 'Football en club', langues: 'Anglais : débutant',
    lettre: 'Je viens d’obtenir mon CAP PSR. Pendant mes stages, j’ai appris à préparer les entrées et à respecter les règles d’hygiène.', souhait: 'un emploi stable' },
  { id: 'cuisine', metier: 'cuisine', titre: 'CAP Cuisine, 3 ans d’expérience', profil: 'Commis de cuisine expérimenté, rapide et organisé.',
    formation: [['2021', 'CAP Cuisine', 'Lycée professionnel hôtelier du Centre']],
    parcours: [['2022 – 2025', 'Brasserie « Le Marché couvert » – CDI', 'Commis de cuisine : mise en place, cuissons, envoi.'], ['2021 – 2022', 'Restaurant « Les Tilleuls » – CDD', 'Commis : épluchage, taillage, plonge.']],
    competences: ['Taillage des légumes', 'Respect des fiches techniques', 'Gestion du stress'], loisirs: 'Pâtisserie, vélo', langues: 'Espagnol : intermédiaire',
    lettre: 'Je travaille depuis trois ans comme commis de cuisine. Je connais la mise en place, les cuissons et l’envoi.', souhait: 'un emploi stable' },
  { id: 'apprenti-cuisine', metier: 'cuisine', apprenti: true, titre: 'Apprenti : prépare le CAP PSR au CFA', profil: 'Je prépare le CAP PSR et je cherche une entreprise pour mon apprentissage.',
    formation: [['2025 – 2027', 'CAP PSR, en apprentissage', 'CFA des métiers de la restauration'], ['2025', 'Diplôme national du brevet', 'Collège du Lac']],
    parcours: [['2025', 'Restauration rapide « Croc’Midi » – Stage d’observation', 'Accueil, nettoyage de la salle.']],
    competences: ['Envie d’apprendre', 'Sérieux', 'Travail en équipe'], loisirs: 'Cuisine en famille, basket', langues: 'Anglais : débutant',
    lettre: 'Je prépare le CAP PSR au CFA. Je cherche une entreprise pour signer un contrat d’apprentissage et apprendre le métier à vos côtés.', souhait: 'un contrat d’apprentissage' },
  { id: 'reconversion', metier: 'cuisine', titre: 'Formation hygiène, 1 an en restauration rapide', profil: 'Équipier polyvalent, à l’aise avec le rythme du service.',
    formation: [['2024', 'Formation hygiène alimentaire (14 heures)', 'Organisme de formation agréé'], ['2019', 'Baccalauréat général', 'Lycée Victor-Hugo']],
    parcours: [['2024 – 2025', 'Restauration rapide « Burger Station » – CDD', 'Équipier : préparation, caisse, nettoyage.'], ['2020 – 2024', 'Magasin de sport – CDI', 'Vendeur.']],
    competences: ['Rapidité', 'Sens du contact', 'Adaptation'], loisirs: 'Randonnée', langues: 'Anglais : intermédiaire',
    lettre: 'Je travaille depuis un an en restauration rapide et j’ai suivi la formation en hygiène alimentaire. Je souhaite progresser en cuisine.', souhait: 'un emploi stable' },
  { id: 'cshcr', metier: 'salle', titre: 'CAP CSHCR, 2 saisons comme serveur', profil: 'Serveur souriant, à l’écoute des clients.',
    formation: [['2023', 'CAP CSHCR (Commercialisation et services en hôtel-café-restaurant)', 'Lycée professionnel hôtelier du Centre']],
    parcours: [['Été 2024 et 2025', 'Restaurant de plage « La Vague » – CDD saisonnier', 'Serveur : prise de commande, service, encaissement.'], ['2023 – 2024', 'Café « Le Square » – CDD', 'Service au comptoir et en terrasse.']],
    competences: ['Accueil des clients', 'Prise de commande', 'Port de plateau'], loisirs: 'Musique, natation', langues: 'Anglais : intermédiaire',
    lettre: 'Titulaire du CAP CSHCR, j’ai travaillé deux saisons comme serveur. J’aime accueillir les clients et les conseiller.', souhait: 'un emploi stable, à l’année' },
  { id: 'psr-salle', metier: 'salle', titre: 'CAP PSR obtenu, stages en cafétéria', profil: 'Polyvalent : service en salle et distribution des repas.',
    formation: [['2025', 'CAP PSR (Production et service en restaurations)', 'Lycée professionnel des Métiers de la table']],
    parcours: [['2024 – 2025', 'Cafétéria « La Halte » – Stage (PFMP)', 'Distribution des repas, encaissement, nettoyage de la salle.']],
    competences: ['Accueil', 'Encaissement', 'Hygiène'], loisirs: 'Danse', langues: 'Anglais : débutant',
    lettre: 'Je viens d’obtenir mon CAP PSR. J’ai aimé servir les clients pendant mes stages et je souhaite continuer en salle.', souhait: 'un emploi stable' },
  { id: 'apprenti-salle', metier: 'salle', apprenti: true, titre: 'Apprenti : prépare le CAP CSHCR au CFA', profil: 'Je prépare le CAP CSHCR et je cherche une entreprise pour mon apprentissage.',
    formation: [['2025 – 2027', 'CAP CSHCR, en apprentissage', 'CFA des métiers de la restauration']],
    parcours: [['2025', 'Brasserie « Le Marché couvert » – Stage d’observation', 'Mise en place de la salle.']],
    competences: ['Politesse', 'Envie d’apprendre', 'Ponctualité'], loisirs: 'Théâtre', langues: 'Anglais : débutant',
    lettre: 'Je prépare le CAP CSHCR au CFA. Je souhaite signer un contrat d’apprentissage dans votre restaurant pour apprendre le service.', souhait: 'un contrat d’apprentissage' },
];

// Les contrats (Delagrave, Les Parcours Pros PSE CAP 2025, p. 92-93 ; Gestion appliquée CAP, Delagrave 2025, p. 110-112).
export const CONTRATS = [
  { id: 'cdi', nom: 'CDI', long: 'Contrat à durée indéterminée', texte: 'Sans limite de durée : il indique seulement la date d’embauche.' },
  { id: 'cdd', nom: 'CDD', long: 'Contrat à durée déterminée', texte: 'Pour une tâche précise et temporaire (remplacer un salarié absent, une saison). À la fin, le salarié reçoit une indemnité de fin de contrat.' },
  { id: 'apprentissage', nom: 'Contrat d’apprentissage', long: 'Contrat d’apprentissage', texte: 'Pour un jeune de 16 à 29 ans : il travaille dans l’entreprise et prépare un diplôme au CFA.' },
];
export function avisContrat(type, c) {
  if (c.apprenti && type !== 'apprentissage') return `${c.prenom} prépare un diplôme au CFA : le contrat d’apprentissage lui permet de travailler chez toi et d’obtenir son CAP.`;
  if (!c.apprenti && type === 'apprentissage') return `Le contrat d’apprentissage sert à préparer un diplôme au CFA. ${c.prenom} ne prépare pas de diplôme : ce contrat ne convient pas.`;
  if (type === 'cdd') return `Un CDD sert pour une tâche précise et temporaire. Ton restaurant a besoin de ${c.prenom} toute l’année : on propose un CDI. Un CDD ne sert pas à « essayer » quelqu’un : pour cela, il y a la période d’essai.`;
  return '';
}
// Période d'essai d'un CDI : exemples des manuels (1 mois, 2 mois). Pour un employé, 2 mois au plus (Code du travail, art. L1221-19).
// Apprentissage : les 45 premiers jours de travail dans l'entreprise (Code du travail, art. L6222-18).
// Dans le jeu, la fin de la période d'essai arrive après quelques services.
export const ESSAIS = [
  { id: '1m', nom: '1 mois', services: 3, ok: true },
  { id: '2m', nom: '2 mois', services: 5, ok: true },
  { id: '3m', nom: '3 mois', services: 7, ok: false, pourquoi: 'Pour un ouvrier ou un employé, la période d’essai d’un CDI dure au plus 2 mois (Code du travail, article L1221-19). Elle ne peut être renouvelée qu’une fois, si un accord de branche le prévoit, si le contrat le dit et si le salarié l’accepte par écrit (article L1221-21).' },
];
export const ESSAI_APPRENTI = { nom: '45 jours de travail dans l’entreprise', services: 4 };
