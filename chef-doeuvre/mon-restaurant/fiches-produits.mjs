// fiches-produits.mjs — la fiche de chaque produit des magasins (maquette du 13/12/2026).
// sert : à quoi il sert ; apporte : ce qu'il apporte au restaurant ; regle : la règle à retenir.
// À VALIDER PAR BRAHIM — rédigé par Claude pour le magasin « Le froid » ; les autres magasins suivront.
export const APPORTS = {
  hygiene: { emoji: '🧼', nom: 'Hygiène' },
  securite: { emoji: '🦺', nom: 'Sécurité' },
  qualite: { emoji: '⭐', nom: 'Qualité des plats' },
  organisation: { emoji: '⏱️', nom: 'Organisation' },
  clients: { emoji: '😊', nom: 'Clients' },
};

export const FICHES = {
  'fridge': { sert: 'Garder au froid positif les produits frais : viandes, laitages, préparations.', apporte: ['hygiene', 'qualite'], regle: 'Entre 0 et +4 °C pour la plupart des produits frais. Ne pas la surcharger : l’air froid doit circuler.' },
  'freezer': { sert: 'Garder les surgelés et les produits congelés au froid négatif.', apporte: ['hygiene', 'qualite'], regle: '−18 °C ou plus froid. Un produit décongelé ne se recongèle pas.' },
  'glass-fridge': { sert: 'Garder au froid des produits que l’on veut voir sans ouvrir la porte.', apporte: ['organisation', 'clients'], regle: 'La porte vitrée évite d’ouvrir pour chercher : le froid se perd moins.' },
  'blast-chiller': { sert: 'Refroidir très vite un plat cuit que l’on garde pour plus tard.', apporte: ['hygiene', 'securite'], regle: 'Un plat cuit ne refroidit jamais sur le plan de travail : les microbes se multiplient quand c’est tiède.' },
  'recorder': { sert: 'Enregistrer la température de l’enceinte froide, jour et nuit.', apporte: ['hygiene', 'organisation'], regle: 'On lit et on note les températures : c’est la preuve que le froid a été respecté.' },
  'resto7-enregistreur': { sert: 'Enregistrer la température d’une enceinte froide avec une sonde placée à l’intérieur.', apporte: ['hygiene', 'organisation'], regle: 'L’enregistreur mesure l’air de l’enceinte, pas le produit.' },
  'resto5-sonde-produit': { sert: 'Mesurer la température à cœur d’un produit livré.', apporte: ['hygiene', 'securite'], regle: 'On contrôle la température à la réception : trop chaud, on refuse.' },
  'resto3-saladette': { sert: 'Garder au froid les ingrédients des entrées et des salades, à portée de main.', apporte: ['organisation', 'hygiene'], regle: 'Les bacs restent couverts quand on ne s’en sert pas.' },
  'resto3-tour-patissiere': { sert: 'Travailler la pâte et la crème sur un plan froid, avec du froid en dessous.', apporte: ['qualite', 'organisation'], regle: 'Les produits fragiles (crème, beurre) restent au froid pendant qu’on travaille.' },
  'resto3-chariot-froid': { sert: 'Transporter des plats froids sans casser la chaîne du froid.', apporte: ['hygiene', 'organisation'], regle: 'Fermé pendant le trajet ; on ne laisse pas un plat froid attendre à l’air.' },
  'resto7-froid-positif': { sert: 'Stocker beaucoup de produits frais dans une pièce froide.', apporte: ['hygiene', 'organisation'], regle: 'On range : les dates les plus proches devant, rien au sol, le cru séparé du prêt à manger.' },
  'resto7-froid-negatif': { sert: 'Stocker beaucoup de surgelés dans une pièce froide.', apporte: ['hygiene', 'organisation'], regle: '−18 °C ou plus froid. On ferme vite la porte.' },
  'resto8-anime-chambre-froide': { sert: 'Une pièce froide dont la porte isolée garde le froid.', apporte: ['hygiene', 'securite'], regle: 'La porte doit pouvoir s’ouvrir de l’intérieur : personne ne doit rester enfermé.' },
  'resto9-froid-temoins': { sert: 'Garder au froid les plats témoins, en restauration collective.', apporte: ['hygiene', 'securite'], regle: 'Le plat témoin sert à trouver la cause si des clients tombent malades.' },
  'resto20-thermometre-froid': { sert: 'Lire d’un coup d’œil la température d’une enceinte froide.', apporte: ['hygiene'], regle: 'On le regarde à chaque ouverture du service.' },
  'resto20-rideau-lanieres': { sert: 'Limiter la sortie du froid quand la porte de la chambre froide est ouverte.', apporte: ['qualite', 'organisation'], regle: 'Moins de froid perdu : les produits restent à la bonne température.' },
  'resto20-timbre-tiroirs': { sert: 'Garder au froid, sous le plan de travail, ce dont on a besoin pendant le service.', apporte: ['organisation', 'hygiene'], regle: 'On sort le produit juste au moment de l’utiliser.' },
  'resto8-anime-froid-positif': { sert: 'Garder au froid positif les produits frais du service.', apporte: ['hygiene', 'qualite'], regle: 'Entre 0 et +4 °C pour la plupart des produits frais.' },
  'resto8-anime-froid-negatif': { sert: 'Garder les surgelés au froid négatif.', apporte: ['hygiene', 'qualite'], regle: '−18 °C ou plus froid.' },
  'sec-sonde': { sert: 'Mesurer la température à cœur d’un aliment.', apporte: ['hygiene', 'securite'], regle: 'On nettoie et on désinfecte la sonde avant et après chaque mesure.' },
  'resto3-sonde-support': { sert: 'Mesurer la température à cœur d’un aliment, et la ranger propre.', apporte: ['hygiene', 'securite'], regle: 'Sonde désinfectée entre deux produits.' },
};
