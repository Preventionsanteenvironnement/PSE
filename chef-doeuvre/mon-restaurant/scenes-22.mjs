// scenes-22.mjs — fiches des scènes (commande 22 de Codex, 12/12/2026), relues par Claude ; « adulte » retiré des récits. À VALIDER PAR BRAHIM.
// Commande 22 — propositions CAP PSR, 12/12/2026.
// Données seules : aucun import, réseau, stockage, animation ou changement du jeu.
// Les récits décrivent les volumes existants ; les sources étayent les principes.
// Bonne réponse toujours en premier. Les intitulés de catalogue « bonne/risque »
// ne constituent pas une certification du poste ou de la denrée.

export const SOURCES_22 = {
  hygiene: {
    titre: 'GBPH Restaurateur — Hygiène du personnel, déconditionnement, assemblage, service',
    date: 'novembre 2015',
    url: 'https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf',
    reperes: 'Pages imprimées 13–15, 47–49, 53–58, 61–70 ; guide volontaire de restauration commerciale.'
  },
  alimentaire: {
    titre: 'Règlement (CE) 852/2004 — Hygiène des denrées alimentaires, annexe II',
    date: '29/04/2004, consolidation 24/03/2021',
    url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:02004R0852-20210324',
    reperes: 'Chapitres V, VI, VIII et IX : matériels, déchets, personnel, protection des denrées.'
  },
  analyse: {
    titre: 'INRS ED 4472 — TutoPrév’ pédagogie, Hôtellerie-Restauration',
    date: 'mai 2022',
    url: 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-4472.pdf',
    reperes: 'Pages imprimées 10, 13, 19–21, 38–39 : coupures, prévention, hauteur, chutes d’objets.'
  },
  chutes: {
    titre: 'INRS — Chutes de plain-pied, mesures de prévention', date: '05/01/2022',
    url: 'https://www.inrs.fr/risques/chutes-de-plain-pied/mesures-de-prevention.html',
    reperes: 'Organisation des déplacements, état du sol, encombrement, traitement et signalement.'
  },
  chaud: {
    titre: 'INRS ED 6490 — Prévenir les risques de brûlures dans les métiers de bouche et la restauration',
    date: 'juillet 2022', url: 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6490.pdf',
    reperes: 'Deux pages : circulation, équipements, prises protégées, formation.'
  },
  physique: {
    titre: 'INRS — Prévenir les risques liés à l’activité physique, prévention', date: '22/01/2015',
    url: 'https://www.inrs.fr/risques/activite-physique/prevention.html',
    reperes: 'Éviter ou réduire le port manuel, organiser le travail et utiliser les aides adaptées.'
  },
  nettoyage: {
    titre: 'GBPH Restaurateur — Nettoyage et désinfection, refroidissement', date: 'novembre 2015',
    url: 'https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf',
    reperes: 'Pages imprimées 17–24 et 95–97 ; notices et procédures propres au restaurant nécessaires.'
  },
  chimique: {
    titre: 'INRS — Prévenir les risques chimiques, ce qu’il faut retenir', date: '22/06/2026',
    url: 'https://www.inrs.fr/risques/chimiques/ce-qu-il-faut-retenir.html',
    reperes: 'Identifier les produits et organiser la prévention ; aucune incompatibilité déduite d’une couleur.'
  },
  electrique: {
    titre: 'INRS — Prévention du risque électrique', date: '20/05/2022',
    url: 'https://www.inrs.fr/risques/electriques/prevention-risque-electrique.html',
    reperes: 'Mise en sécurité et interventions par les personnes compétentes.'
  },
  incendie: {
    titre: 'INRS — Incendie sur le lieu de travail, ce qu’il faut retenir', date: '12/10/2022',
    url: 'https://www.inrs.fr/risques/incendie-lieu-travail/ce-qu-il-faut-retenir.html',
    reperes: 'Limiter le départ et la propagation, organiser alerte, évacuation et moyens adaptés.'
  },
  froid: {
    titre: 'INRS — Travail au froid, prévenir les risques', date: '28/10/2014',
    url: 'https://www.inrs.fr/risques/froid/prevenir-risques.html',
    reperes: 'Ouverture des chambres froides depuis l’intérieur et organisation de l’alerte.'
  },
  secours: {
    titre: 'INRS — Organisation des secours, matériel de premiers secours', date: '26/07/2016',
    url: 'https://www.inrs.fr/demarche/organisation-secours/materiel-premiers-secours.html',
    reperes: 'Contenu et contrôle définis selon les risques, avec l’avis du médecin du travail.'
  },
  dechets: {
    titre: 'Service Public Entreprendre — Tri à la source des déchets des entreprises', date: '17/03/2025',
    url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F37782',
    reperes: 'Séparation des flux ; contenants et collecte professionnelle à vérifier localement.'
  },
  casse: {
    titre: 'ADEME — Que faire de mes morceaux de verre ?', date: '26/10/2026',
    url: 'https://quefairedemesdechets.ademe.fr/categories/morceaux-de-verre/',
    reperes: 'Distinguer vaisselle cassée et emballages en verre ; pas d’attribution automatique d’une filière municipale à un restaurant.'
  },
  allergenes: {
    titre: 'Service Public Entreprendre — Quels allergènes doivent être mentionnés sur un produit alimentaire ?',
    date: '23/10/2025', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F32192',
    reperes: 'Information écrite directement et librement accessible ; composition réelle nécessaire.'
  },
  accueil: {
    titre: 'Ministères — Registre public d’accessibilité, plaquette Bien accueillir les personnes handicapées',
    date: 'mai 2025',
    url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/RPA-Guide%20aide_print%20MAJ%202025.pdf',
    reperes: 'Page PDF 10 : conseils généraux et mobilité réduite, s’adresser à la personne, proposer sans imposer.'
  },
  paiement: {
    titre: 'Banque de France, OSMP — Rapport annuel 2024, conseils de prudence', date: 'septembre 2025',
    url: 'https://www.banque-france.fr/system/files/2025-09/OSMP-2024_VF.pdf',
    reperes: 'Annexe A1 : garder secrets les codes confidentiels des moyens de paiement.'
  }
};

function fiche(id, titre, texte, observer, q, rep, pourquoi, chapitre, cleSource, portee = 'commerciale') {
  const s = SOURCES_22[cleSource];
  return {
    id, titre, texte, observer, question: { q, rep, pourquoi }, chapitre,
    source: `${s.titre} — ${s.date}`, sourceUrl: s.url, sourceRepere: s.reperes,
    portee, validation: portee === 'protocole-local' ? 'à valider par Brahim' : 'proposition à relire par Brahim'
  };
}

export const SCENES_22 = [
  // A — Travail en cuisine. Les textes permettent aussi de répondre sans animation.
  fiche('resto18-scene-a-reception-bonne', 'Contrôler la livraison',
    'Un commis réceptionne une denrée emballée. Il approche une sonde du produit avant de retirer le carton du poste.',
    'Regarde la sonde près du produit.', 'Identifier le contrôle préparé avec la sonde.',
    ['Contrôler la température du produit.', 'Contrôler la date sur l’emballage.', 'Contrôler la quantité du produit.'],
    'La sonde sert au contrôle thermique ; le clip ne donne aucune mesure.', 5, 'hygiene'),
  fiche('resto18-scene-a-reception-risque', 'Un carton sur le poste',
    'Un commis pousse un carton de livraison vers le plan de production. Il ne réalise pas le contrôle prévu.',
    'Regarde où arrive le carton.', 'Choisir la place du déconditionnement.',
    ['Dans la zone prévue avant production.', 'Sur le plan de dressage propre.', 'Dans la zone de vaisselle propre.'],
    'Retirer les emballages de transport avant la zone propre limite les contaminations.', 5, 'hygiene'),
  fiche('resto18-scene-a-rotation-bonne', 'Quel lot utiliser ?',
    'Un commis compare les lots A, B et C. Pour cet exercice, il doit utiliser l’échéance la plus proche, celle du lot B.',
    'Regarde les indications des lots.', 'Choisir le lot prioritaire selon la consigne.',
    ['Utiliser d’abord le lot B.', 'Utiliser d’abord le lot A.', 'Utiliser d’abord le lot C.'],
    'L’ordre des échéances peut différer de l’ordre des arrivées.', 5, 'hygiene', 'protocole-local'),
  fiche('resto18-scene-a-rotation-risque', 'Le nouvel arrivage',
    'Un commis avance le lot C, qui vient d’arriver. La consigne demande le lot B, dont l’échéance est la plus proche.',
    'Regarde le lot avancé par le commis.', 'Identifier l’erreur de choix du commis.',
    ['Il choisit l’arrivée la plus récente.', 'Il choisit l’échéance la plus proche.', 'Il choisit l’arrivée la plus ancienne.'],
    'Le lot C ne respecte pas la priorité donnée dans cet exercice.', 5, 'hygiene', 'protocole-local'),
  fiche('resto18-scene-a-mains-bonne', 'Au lave-mains',
    'Un commis se lave les mains au lave-mains. Du savon et du papier à usage unique sont disponibles.',
    'Regarde le matériel autour du lave-mains.', 'Choisir le matériel pour sécher les mains lavées.',
    ['Le papier à usage unique disponible.', 'La lavette utilisée sur le poste.', 'Le tablier porté pendant le travail.'],
    'Après rinçage, utiliser le système d’essuyage hygiénique prévu.', 2, 'hygiene'),
  fiche('resto18-scene-a-mains-risque', 'Un lavage interrompu',
    'Un commis écourte les frictions des mains. Il reprend le travail sans les sécher.',
    'Regarde le lavage écourté.', 'Identifier l’étape oubliée après le rinçage.',
    ['Le séchage avec un système hygiénique.', 'Le mouillage avant la prise de savon.', 'Le savonnage avant les premières frictions.'],
    'Le lavage comprend aussi un rinçage puis un essuyage hygiénique.', 2, 'hygiene'),
  fiche('resto18-scene-a-epluchage-bonne', 'Ranger les parures',
    'Un commis épluche une carotte sur le plan de travail. Les parures restent dans un récipient sur le poste.',
    'Regarde où se trouvent les épluchures.', 'Identifier ce qui évite d’encombrer le passage.',
    ['Garder les parures dans leur récipient.', 'Laisser les parures près des chaussures.', 'Pousser les parures sous le chariot.'],
    'Le passage reste libre quand les déchets restent contenus.', 4, 'chutes'),
  fiche('resto18-scene-a-epluchage-risque', 'Des parures au sol',
    'Un commis épluche une carotte. Des épluchures se trouvent au sol près de ses pieds.',
    'Regarde le sol devant le commis.', 'Identifier le danger dans le passage.',
    ['Les épluchures laissées sur le sol.', 'La carotte posée sur la planche.', 'L’économe utilisé sur le poste.'],
    'Des déchets au sol peuvent provoquer une perte d’équilibre.', 3, 'chutes'),
  fiche('resto18-scene-a-taillage-bonne', 'Une planche verte',
    'Un commis taille une carotte sur une planche verte. L’affiche de cet exemple local indique « vert = végétaux ».',
    'Regarde la planche et la convention affichée.', 'Associer la planche à l’usage indiqué ici.',
    ['La préparation des végétaux ici.', 'La préparation des poissons ici.', 'La préparation des viandes ici.'],
    'Cette association de couleur appartient à cet exemple local.', 4, 'alimentaire', 'protocole-local'),
  fiche('resto18-scene-a-taillage-risque', 'Au bord du plan',
    'Un commis taille une carotte sur une planche placée au bord du plan. Le couteau déborde vers le passage.',
    'Regarde le bord du plan de travail.', 'Choisir la correction du poste de taillage.',
    ['Recentrer la planche sur le poste.', 'Rapprocher la planche du bord libre.', 'Maintenir la planche dans le passage.'],
    'Un poste stable et dégagé réduit le risque de coupure.', 3, 'analyse', 'protocole-local'),
  fiche('resto18-scene-a-four-bonne', 'Sortir un plat chaud',
    'Une commise prépare la sortie d’un plat du four. Elle utilise les maniques sèches prévues pour cette tâche.',
    'Regarde les protections au niveau des mains.', 'Identifier la protection utilisée pour la prise.',
    ['Les maniques adaptées au plat chaud.', 'Les gants jetables de préparation froide.', 'Les lavettes utilisées sur les tables.'],
    'La protection thermique complète un trajet et une zone de dépose dégagés.', 4, 'chaud'),
  fiche('resto18-scene-a-four-risque', 'Préparer la dépose',
    'Une commise s’approche du four sans maniques. Un carton occupe la zone prévue pour déposer le plat chaud.',
    'Regarde la zone de dépose du plat.', 'Choisir la préparation de la zone de dépose.',
    ['Dégager la surface avant la sortie.', 'Garder le carton pour poser dessus.', 'Déposer le plat sur les emballages.'],
    'Préparer une dépose libre réduit les manipulations dangereuses du chaud.', 3, 'chaud'),
  fiche('resto18-scene-a-refroidissement-bonne', 'Vers la cellule',
    'Un commis transfère un plat vers la cellule de refroidissement. La fiche précise que le contrôle reste à renseigner.',
    'Regarde le plat et la fiche de contrôle.', 'Choisir ce qui permet de vérifier le refroidissement.',
    ['Un contrôle selon la procédure du plat.', 'Un regard sur la couleur du plat.', 'Un regard sur la porte de cellule.'],
    'Le transfert seul ne prouve aucun résultat de refroidissement.', 6, 'nettoyage', 'protocole-local'),
  fiche('resto18-scene-a-refroidissement-risque', 'Un plat en attente',
    'Un commis laisse un plat sur le plan puis s’éloigne. Aucun contrôle de refroidissement n’est renseigné.',
    'Regarde le plat qui reste en attente.', 'Choisir la suite adaptée pour ce plat.',
    ['Appliquer la procédure de refroidissement prévue.', 'Attendre la disparition de toute vapeur.', 'Attendre que le plat semble froid.'],
    'L’aspect du plat ne remplace pas le contrôle prévu.', 6, 'nettoyage', 'protocole-local'),
  fiche('resto18-scene-a-dressage-bonne', 'Dresser avec un outil',
    'Un commis dresse une assiette sur un plan dégagé. Il tient une pince de dressage.',
    'Regarde l’ustensile dans la main du commis.', 'Identifier l’outil utilisé pour dresser.',
    ['Une pince réservée au dressage.', 'Une lavette réservée au nettoyage.', 'Une sonde réservée au contrôle.'],
    'Un ustensile propre évite le contact direct des mains avec la préparation.', 4, 'hygiene'),
  fiche('resto18-scene-a-dressage-risque', 'Une main dans le plat',
    'Un commis approche sa main de la partie de l’assiette contenant les aliments. Un carton encombre aussi le poste.',
    'Regarde la main près des aliments.', 'Choisir la correction du geste de dressage.',
    ['Utiliser un ustensile propre pour dresser.', 'Prendre directement les aliments avec les doigts.', 'Replacer les aliments avec une lavette.'],
    'L’ustensile propre limite le transfert par les mains.', 4, 'alimentaire'),
  fiche('resto18-scene-a-service-bonne', 'Un trajet libre',
    'Un serveur apporte une assiette à un client. Le passage devant la table est dégagé.',
    'Regarde le trajet vers la table.', 'Identifier ce qui facilite le service.',
    ['Un passage libre jusqu’à la table.', 'Un carton posé devant la table.', 'Un chariot arrêté dans le passage.'],
    'Préparer la circulation limite les heurts pendant le service.', 3, 'chutes'),
  fiche('resto18-scene-a-service-risque', 'Un carton dans le trajet',
    'Un serveur apporte une assiette à un client. Un carton se trouve sur le trajet devant la table.',
    'Regarde le passage devant le serveur.', 'Choisir la correction du trajet.',
    ['Faire dégager le carton du passage.', 'Enjamber le carton avec l’assiette.', 'Contourner le carton contre le client.'],
    'Dégager le trajet évite de compter sur un contournement risqué.', 3, 'chutes'),
  fiche('resto18-scene-a-debar-bonne', 'Débarrasser avec un chariot',
    'Un serveur débarrasse une table. Il dirige la vaisselle utilisée vers un chariot.',
    'Regarde l’aide de transport disponible.', 'Identifier le moyen qui réduit le port à la main.',
    ['Le chariot disponible près du poste.', 'La pile tenue contre le corps.', 'Le plateau porté au-dessus des épaules.'],
    'Une aide adaptée réduit le transport manuel de vaisselle.', 7, 'physique'),
  fiche('resto18-scene-a-debar-risque', 'Une pile instable',
    'Un serveur transporte une pile d’assiettes qui penche. Un chariot reste disponible à côté du poste.',
    'Regarde la pile et le chariot.', 'Choisir le moyen de transport disponible.',
    ['Utiliser le chariot pour la vaisselle.', 'Garder la pile portée en équilibre.', 'Augmenter la pile pour éviter un trajet.'],
    'Le chariot réduit le port manuel et l’instabilité de la charge.', 7, 'physique'),
  fiche('resto18-scene-a-plonge-bonne', 'Séparer le propre du sale',
    'Un plongeur fait avancer un panier dans les zones de lavage. L’affiche prévoit ensuite un égouttage à l’air en zone propre.',
    'Regarde les zones et la dernière étape affichée.', 'Choisir la destination après le lavage prévu.',
    ['La zone propre prévue pour égoutter.', 'La zone sale prévue pour réceptionner.', 'La zone de retour des assiettes sales.'],
    'Séparer les zones évite de souiller de nouveau la vaisselle.', 7, 'alimentaire', 'protocole-local'),
  fiche('resto18-scene-a-plonge-risque', 'Une lavette déjà utilisée',
    'Un plongeur ramène le panier vers la zone sale en fin de séquence. Il utilise une lavette déjà employée pour essuyer.',
    'Regarde le retour du panier et la lavette.', 'Choisir le séchage prévu sur l’affiche.',
    ['Laisser égoutter à l’air en zone propre.', 'Essuyer avec la lavette déjà utilisée.', 'Poser le panier dans la zone sale.'],
    'Le circuit et le séchage doivent prévenir la recontamination.', 7, 'alimentaire', 'protocole-local'),
  fiche('resto18-scene-a-nettoyage-bonne', 'Libérer le plan',
    'Une agente d’entretien retire le bac de denrées du plan. Elle passe ensuite la lavette selon le plan local affiché.',
    'Regarde le bac au début du nettoyage.', 'Identifier la préparation du plan avant nettoyage.',
    ['Retirer les denrées du plan.', 'Couvrir les denrées avec la lavette.', 'Garder les denrées sur le plan.'],
    'Retirer les denrées évite leur exposition au nettoyage.', 7, 'nettoyage', 'protocole-local'),
  fiche('resto18-scene-a-nettoyage-risque', 'Nettoyer près des aliments',
    'Une agente passe une lavette sur le plan. Le bac de denrées reste dans la zone nettoyée.',
    'Regarde le bac pendant le passage de la lavette.', 'Choisir la préparation oubliée du plan.',
    ['Retirer les denrées avant le nettoyage.', 'Déplacer la lavette autour des denrées.', 'Garder les denrées jusqu’au rinçage.'],
    'Une denrée exposée doit être signalée ; la déplacer ne la décontamine pas.', 7, 'nettoyage', 'protocole-local'),
  fiche('resto18-scene-a-poubelle-bonne', 'Évacuer le sac',
    'Une agente déplace un sac de déchets vers un chariot. L’affiche prévoit l’hygiène des mains après cette tâche.',
    'Regarde l’aide utilisée pour le transport.', 'Identifier l’aide utilisée pour évacuer le sac.',
    ['Le chariot placé près du poste.', 'Le plan utilisé pour les denrées.', 'Le panier utilisé pour la vaisselle.'],
    'L’aide de transport réduit le port manuel du sac.', 7, 'physique'),
  fiche('resto18-scene-a-poubelle-risque', 'Ne pas comprimer le sac',
    'Une agente appuie avec sa main sur un sac de déchets. L’affiche demande de ne pas comprimer le sac.',
    'Regarde la main au-dessus du sac.', 'Identifier le geste à interrompre.',
    ['Comprimer les déchets avec la main.', 'Fermer le sac sans le comprimer.', 'Utiliser le chariot pour transporter.'],
    'La compression manuelle expose aux objets coupants cachés.', 7, 'analyse'),
  fiche('resto18-scene-a-tri-bonne', 'Vérifier les contenants',
    'Un agent sépare des parures, du carton et des débris de verre. L’affiche demande de confirmer les consignes du collecteur.',
    'Regarde les déchets séparés et la réserve de l’affiche.', 'Choisir la consigne à vérifier pour les contenants.',
    ['Les consignes du collecteur professionnel.', 'La seule couleur de chaque contenant.', 'La seule taille de chaque contenant.'],
    'La casse de vaisselle ne rejoint pas le verre d’emballage ; le bac « verre » représenté reste à valider localement.', 7, 'casse', 'protocole-local'),
  fiche('resto18-scene-a-tri-risque', 'Des déchets mélangés',
    'Un agent dirige plusieurs déchets dans le même contenant. Les consignes de collecte restent à valider par Brahim.',
    'Regarde le trajet des différents déchets.', 'Identifier l’erreur d’organisation représentée.',
    ['Mélanger les différents déchets sans les séparer.', 'Séparer les déchets selon la collecte prévue.', 'Prévoir les outils pour ramasser les débris.'],
    'Séparer les flux selon les consignes du collecteur ; la couleur seule ne fixe aucune filière.', 7, 'dechets', 'protocole-local'),

  // B — Situations dangereuses, avant l’événement symbolique puis mesures.
  fiche('resto18-scene-b-glissade', 'De l’eau dans le passage',
    'Un commis approche d’une flaque et perd l’équilibre sans tomber. Une agente dispose du matériel pour traiter la zone.',
    'Regarde la flaque dans le trajet.', 'Choisir la mesure sur le passage.',
    ['Protéger l’accès pendant le traitement du sol.', 'Laisser passer pendant le traitement du sol.', 'Rouvrir dès que le cône est posé.'],
    'Le balisage est temporaire ; traiter la cause et vérifier le sol avant réouverture.', 3, 'chutes'),
  fiche('resto18-scene-b-coupure', 'Un poste de coupe instable',
    'Un commis utilise un couteau manuel près d’une planche décentrée. Le geste s’interrompt avant toute blessure.',
    'Regarde la position de la planche.', 'Choisir la correction du poste.',
    ['Stabiliser la planche sur le plan.', 'Garder la planche au bord libre.', 'Rapprocher la planche du passage.'],
    'L’aménagement du poste précède la protection adaptée de la main de maintien.', 3, 'analyse'),
  fiche('resto18-scene-b-brulure', 'La poignée dépasse',
    'Un commis approche d’une casserole chaude. Sa poignée dépasse vers le passage.',
    'Regarde l’orientation de la poignée.', 'Choisir l’orientation sûre de la poignée.',
    ['Vers l’intérieur, hors d’un autre foyer.', 'Vers l’extérieur, au-dessus du passage.', 'Vers l’autre foyer, au-dessus des flammes.'],
    'La poignée ne doit pas exposer les personnes qui circulent.', 3, 'chaud'),
  fiche('resto18-scene-b-friteuse', 'Des flammes à la friteuse',
    'Un commis voit des flammes symboliques sur une friteuse. L’affiche demande d’alerter et de protéger les personnes.',
    'Regarde le foyer et la consigne d’alerte.', 'Choisir la première conduite du commis.',
    ['Alerter en restant à distance du foyer.', 'Déplacer la cuve pour éloigner le foyer.', 'Ajouter de l’eau pour réduire le foyer.'],
    'Ne jamais verser d’eau dans l’huile en feu ; intervention selon formation et consignes.', 3, 'chaud'),
  fiche('resto18-scene-b-charge', 'Réduire le port manuel',
    'Un commis tente de soulever une caisse déclarée lourde dans cet exercice. Un chariot adapté est disponible à côté.',
    'Regarde la caisse et l’aide disponible.', 'Choisir la mesure qui réduit le port manuel.',
    ['Organiser le transfert avec le chariot adapté.', 'Prévoir seulement de fléchir les jambes pour porter.', 'Demander seulement de bien redresser le dos.'],
    'La masse ne se lit pas sur la forme ; l’aide et le trajet se préparent.', 3, 'physique'),
  fiche('resto18-scene-b-escabeau', 'Un carton trop haut',
    'Un commis tend le bras vers un carton placé en hauteur. La scène présente ensuite un rangement plus accessible.',
    'Regarde la hauteur du carton.', 'Choisir l’organisation qui limite l’accès en hauteur.',
    ['Prévoir une place accessible pour le carton.', 'Garder le carton sur la tablette haute.', 'Placer le carton au-dessus du rayonnage.'],
    'Un rangement accessible évite des accès en hauteur inutiles.', 3, 'analyse'),
  fiche('resto18-scene-b-chimique', 'Deux produits incompatibles',
    'Une agente rapproche deux bidons sans les mélanger. L’affiche indique que leur mélange est interdit.',
    'Regarde l’interdiction affichée entre les bidons.', 'Choisir la conduite avant toute utilisation.',
    ['Garder les produits séparés selon leurs consignes.', 'Mélanger une petite quantité pour essayer.', 'Choisir le mélange d’après les couleurs.'],
    'Lire les étiquettes et fiches de sécurité ; ne pas essayer un mélange interdit.', 7, 'chimique'),
  fiche('resto18-scene-b-electrique', 'De l’eau près d’un câble',
    'Un commis voit une flaque près d’un câble électrique. Après le balisage, l’eau reste présente.',
    'Regarde la proximité de l’eau et du câble.', 'Choisir la conduite immédiate du commis.',
    ['Rester à distance et prévenir le responsable.', 'Débrancher le câble en traversant la flaque.', 'Éponger la flaque en soulevant le câble.'],
    'Le nettoyage attend la mise en sécurité par une personne compétente.', 3, 'electrique'),
  fiche('resto18-scene-b-froid', 'Sortir de la chambre froide',
    'Un salarié se trouve près de la porte intérieure de la chambre froide. Un poussoir intérieur est représenté.',
    'Regarde le dispositif sur la face intérieure.', 'Identifier le moyen d’ouverture représenté.',
    ['Le poussoir placé à l’intérieur.', 'Le voyant placé à l’extérieur.', 'Les lanières suspendues dans l’ouverture.'],
    'Le dispositif intérieur doit permettre la sortie ; son dessin ne prouve pas son fonctionnement réel.', 3, 'froid'),
  fiche('resto18-scene-b-passe', 'Deux trajets se croisent',
    'Deux salariés arrivent face à face au passe. Ils s’arrêtent avant de se heurter.',
    'Regarde les deux trajets au passe.', 'Choisir l’organisation du passage.',
    ['Prévoir une attente hors du trajet.', 'Attendre au milieu du trajet.', 'Accélérer pour passer avant le collègue.'],
    'L’organisation des flux complète l’annonce de son passage.', 3, 'chutes'),

  // C — Une seule vue de journée a un geste exploitable sans inventer un contrôle.
  fiche('resto18-scene-c-apres', 'Après le service',
    'Une agente passe une lavette sur le plan de travail après le service. Aucun résultat de désinfection n’est mesuré.',
    'Regarde le geste sur le plan.', 'Identifier l’action représentée.',
    ['Nettoyer la surface avec la lavette.', 'Mesurer la température d’un produit.', 'Contrôler la date d’un emballage.'],
    'Un geste d’essuyage ne prouve pas à lui seul une désinfection.', 7, 'nettoyage'),

  // D — Accueil, casse, livraison et paiement.
  fiche('resto18-scene-d-allergenes', 'Une question sur un plat',
    'Une cliente demande des informations sur les allergènes. Le serveur présente une fiche encore à renseigner.',
    'Regarde le support écrit proposé.', 'Choisir le support nécessaire pour répondre.',
    ['La fiche écrite à jour du plat.', 'Le nom du plat sur l’ardoise.', 'L’apparence du plat dans l’assiette.'],
    'Renseigner la fiche avec la composition réelle ; ne pas deviner une absence d’allergène.', 13, 'allergenes'),
  fiche('resto18-scene-d-verre', 'Un verre tombe',
    'Un verre tombe près d’un client et se brise. Le serveur dispose d’une pelle, d’une balayette et d’un collecteur.',
    'Regarde les débris dans la zone de passage.', 'Choisir la première mesure pour les clients.',
    ['Éloigner les clients de la zone cassée.', 'Ramasser avant de faire éloigner les clients.', 'Demander aux clients de contourner seuls les débris.'],
    'Isoler la zone avant le ramassage avec des outils adaptés.', 3, 'chutes'),
  fiche('resto18-scene-d-cargo', 'Une livraison à vélo',
    'Une livreuse décharge un vélo cargo arrêté. Le colis se déplace vers un chariot de réception.',
    'Regarde le trajet du colis vers le chariot.', 'Identifier l’aide pour poursuivre le transport.',
    ['Le chariot disponible à la réception.', 'Le colis gardé à bout de bras.', 'Le colis tenu contre le corps.'],
    'L’aide de transport se prépare avant le déplacement du colis.', 5, 'physique'),
  fiche('resto18-scene-d-fauteuil', 'Accueillir à la table',
    'Un serveur échange avec un client en fauteuil. L’affiche demande de proposer une aide avec son accord.',
    'Regarde l’échange avant l’installation.', 'Choisir la conduite du serveur.',
    ['Demander au client ce qui lui convient.', 'Décider pour le client sans lui demander.', 'Pousser le fauteuil sans prévenir le client.'],
    'Proposer sans imposer ; la personne choisit l’aide qui lui convient.', 9, 'accueil'),
  fiche('resto18-scene-d-paiement', 'Payer au comptoir',
    'Un client présente sa carte au terminal. Le serveur reste de l’autre côté du comptoir.',
    'Regarde la carte présentée par le client.', 'Choisir la conduite qui protège le code.',
    ['Laisser le client saisir son code seul.', 'Demander au client de dicter son code.', 'Noter le code pour un prochain passage.'],
    'Le code reste secret ; aucun code réel ne doit être demandé dans le jeu.', 13, 'paiement'),

  // Lot 16 — L’état initial est observable ; l’après reste une prise en charge partielle.
  fiche('resto16-nc-extincteur', 'Un emplacement vide',
    'Une salariée vérifie le poste avant l’ouverture. Le support prévu pour l’extincteur est vide.',
    'Regarde le support d’extincteur.', 'Choisir la suite du contrôle.',
    ['Signaler l’absence au responsable du site.', 'Attendre la prochaine visite pour prévenir.', 'Prendre un extincteur sans vérifier son adaptation.'],
    'Le responsable organise un équipement adapté et vérifié ; le support seul ne suffit pas.', 1, 'incendie'),
  fiche('resto16-nc-issue', 'Libérer la sortie',
    'Un salarié contrôle le passage vers une issue. Des cartons se trouvent devant la porte.',
    'Regarde le passage au pied de la porte.', 'Choisir la correction du passage.',
    ['Déplacer les cartons hors de l’accès.', 'Empiler les cartons contre la porte.', 'Laisser les cartons jusqu’au prochain service.'],
    'L’accès d’évacuation doit rester dégagé.', 3, 'incendie'),
  fiche('resto16-nc-cable', 'Un câble en travers',
    'Un salarié voit une rallonge qui traverse le passage. Le câble de démonstration est intact.',
    'Regarde le câble dans le trajet.', 'Choisir l’organisation du passage.',
    ['Prévoir le câble hors du trajet.', 'Demander à chacun d’enjamber le câble.', 'Laisser le câble sous les pieds.'],
    'Organiser le câble hors circulation réduit le trébuchement ; aucun geste électrique risqué à reproduire.', 3, 'chutes'),
  fiche('resto16-nc-sol', 'Le cône ne sèche pas',
    'Une agente constate un sol mouillé sans balisage. L’après ajoute un cône, mais laisse la flaque.',
    'Regarde la flaque avant et après le balisage.', 'Choisir le contrôle avant de rouvrir le passage.',
    ['Vérifier le sol après suppression de l’eau.', 'Vérifier seulement la présence du cône.', 'Vérifier seulement la couleur du cône.'],
    'Le cône avertit ; il ne supprime pas le danger.', 3, 'chutes'),
  fiche('resto16-nc-escabeau', 'Un appui trop haut',
    'Une salariée se tient trop haut sur un escabeau et se penche. Le choix du matériel dépend de la tâche et de sa notice.',
    'Regarde les appuis de la salariée.', 'Choisir ce qui doit guider le choix du matériel.',
    ['La tâche et la notice du matériel.', 'La seule hauteur de la dernière marche.', 'La seule place disponible entre les meubles.'],
    'Privilégier un rangement accessible et un équipement adapté ; le recentrage ne valide pas le travail en hauteur.', 3, 'analyse'),
  fiche('resto16-nc-trousse', 'Une trousse vide',
    'Une salariée ouvre une trousse dont les compartiments sont vides. Le contenu doit suivre la liste du site, établie selon ses risques.',
    'Regarde les compartiments de la trousse.', 'Choisir la vérification à organiser.',
    ['Contrôler le contenu prévu pour le site.', 'Vérifier uniquement la présence de quelques fournitures.', 'Vérifier uniquement la fermeture du couvercle.'],
    'Le contenu dépend de l’avis du médecin du travail ; les fournitures de l’après restent illustratives.', 10, 'secours', 'protocole-local'),
  fiche('resto16-nc-baes', 'Un bloc éteint',
    'Une salariée repère un bloc d’éclairage de sécurité éteint. Dans cet exercice, le responsable demande de signaler cette anomalie.',
    'Regarde le bloc d’éclairage représenté.', 'Choisir la conduite prévue pour cette anomalie.',
    ['Signaler au responsable pour un contrôle compétent.', 'Démonter le bloc sans formation électrique.', 'Attendre la panne générale pour le signaler.'],
    'L’allumage représenté ensuite ne prouve ni autonomie ni conformité.', 10, 'electrique'),
  fiche('resto16-nc-porte', 'Une porte calée',
    'Une salariée contrôle une porte coupe-feu. Une cale la maintient ouverte dans cette scène.',
    'Regarde la cale au pied de la porte.', 'Identifier ce qui empêche la fermeture.',
    ['La cale placée sous la porte.', 'Le repère affiché près de la porte.', 'Le sol dégagé devant la porte.'],
    'La cale gêne la fermeture ; elle ne représente pas un dispositif de retenue asservi autorisé.', 3, 'incendie'),
  fiche('resto16-nc-multiprise', 'Des prises en cascade',
    'Un salarié observe des multiprises branchées en cascade. Dans cet exercice, une surcharge est déclarée par le responsable.',
    'Regarde l’installation de fortune.', 'Choisir la suite sans intervention improvisée.',
    ['Alerter pour faire mettre l’installation en sécurité.', 'Ajouter une multiprise pour répartir les prises.', 'Changer les fiches sans vérifier le circuit.'],
    'La surcharge est donnée par le récit ; le dessin ne mesure aucune puissance.', 3, 'electrique')
];

export const SCENES_ECARTEES_22 = [
  { id: 'resto18-scene-c-matin', motif: 'Ambiance d’ouverture et mise en place ; aucun contrôle de poste ou document exploitable, hors identification décorative.' },
  { id: 'resto18-scene-c-midi', motif: 'Clients et service d’ambiance ; aucune difficulté professionnelle distincte de la scène de service déjà retenue.' },
  { id: 'resto18-scene-c-soir', motif: 'Extinction de luminaires et fermeture du volet ; aucune procédure de fermeture complète ni contrôle du froid à inventer.' },
  { id: 'resto18-scene-d-famille', motif: 'Installation de trois personnes ; aucun besoin d’accueil ni problème professionnel particulier documenté.' },
  { id: 'resto18-scene-d-anniversaire', motif: 'Décor et gâteau sans flamme ; aucune composition, consigne de service ou difficulté nouvelle documentée.' }
];

// Les banques ci-dessous existent dans le jeu relu le 12/12, après intégration du 21.
// Les étapes scene gardent EXACTEMENT la forme demandée ; Claude branche les fiches.
// Les deux décisions finales distinguent organisation collective et conduite individuelle.
const recit = (titre, texte) => ({ type: 'texte', titre, texte });
const decision = (q, choix, retenir) => ({ type: 'maquestion', q, choix, retenir });

export const SCENARIOS_22 = [
  {
    id: 'perso-psr22-passage', perso: true, chapitre: 3, emoji: '🚶',
    titre: 'Le passage de Nora', texte: 'Nora, serveuse, prépare un service sans obstacle.',
    etapes: [
      recit('Avant le service', 'Nora, serveuse, découvre de l’eau sur son trajet. Elle veut protéger le passage avant d’apporter les assiettes.'),
      { type: 'scene', id: 'resto16-nc-sol' },
      { type: 'scene', id: 'resto18-scene-b-glissade' },
      { type: 'questions', banque: 'prevention', n: 3 },
      recit('Retour au passage de Nora', 'Le cône a averti les collègues, mais il ne sèche pas le sol. Nora doit attendre le traitement et le contrôle du passage.'),
      decision('Choisir l’organisation du passage de Nora.',
        ['Protéger l’accès pendant le traitement du sol.', 'Rouvrir dès que le cône est visible.', 'Laisser chacun contourner librement la flaque.'],
        'Traiter la cause et vérifier le sol avant de rouvrir.'),
      decision('Choisir la conduite de Nora en attendant.',
        ['Respecter le balisage et le trajet sûr.', 'Enjamber la flaque avec les assiettes.', 'Retirer le cône pour gagner de la place.'],
        'Nora respecte l’organisation et porte les chaussures adaptées au poste.')
    ]
  },
  {
    id: 'perso-psr22-livraison', perso: true, chapitre: 5, emoji: '🚚',
    titre: 'La livraison de Samir', texte: 'Samir prépare le transport et le contrôle des colis.',
    etapes: [
      recit('À la réception', 'Samir, commis, reçoit une livraison. Il dispose d’un chariot adapté et d’une zone de contrôle libre.'),
      { type: 'scene', id: 'resto18-scene-d-cargo' },
      { type: 'scene', id: 'resto18-scene-a-reception-bonne' },
      { type: 'questions', banque: 'manutention', n: 3 },
      recit('Retour à la livraison de Samir', 'Le colis arrive au poste de contrôle avec une aide de transport. La sonde représentée n’a donné aucun résultat réel sur cette livraison.'),
      decision('Choisir l’organisation de la livraison de Samir.',
        ['Préparer le chariot et le trajet dégagé.', 'Prévoir tout le trajet à bout de bras.', 'Déposer les colis dans le passage client.'],
        'Préparer le transport réduit les manutentions inutiles.'),
      decision('Choisir la conduite de Samir après le transport.',
        ['Faire les contrôles prévus avant d’accepter.', 'Accepter les colis parce qu’ils sont rangés.', 'Accepter les colis parce qu’ils sont froids au toucher.'],
        'Contrôler selon le produit et signaler tout écart ; ne pas deviner une mesure.')
    ]
  },
  {
    id: 'perso-psr22-plan', perso: true, chapitre: 7, emoji: '🧽',
    titre: 'Le plan de Leïla', texte: 'Leïla prépare un nettoyage sans exposer les denrées.',
    etapes: [
      recit('Un bac oublié', 'Leïla, agente, trouve un bac de denrées sur le plan à nettoyer. Le plan local demande de retirer les denrées avant le nettoyage.'),
      { type: 'scene', id: 'resto18-scene-a-nettoyage-risque' },
      { type: 'scene', id: 'resto18-scene-a-nettoyage-bonne' },
      { type: 'trier', banque: 'contaminations', n: 4 },
      recit('Retour au plan de Leïla', 'Le bac doit être retiré avant le nettoyage selon le plan local à valider par Brahim. Si les denrées ont déjà été exposées, Leïla le signale.'),
      decision('Choisir l’organisation du poste de Leïla.',
        ['Prévoir une zone protégée pour les denrées.', 'Garder les denrées sur le plan nettoyé.', 'Poser les denrées au sol près du seau.'],
        'Organiser le retrait protège les denrées pendant le nettoyage.'),
      decision('Choisir la conduite de Leïla pour le produit.',
        ['Suivre le plan local et l’étiquette.', 'Choisir la dose d’après la couleur.', 'Choisir la dose d’après l’odeur.'],
        'Les conditions d’emploi et protections sont celles du produit et de la tâche ; à valider par Brahim.')
    ]
  },
  {
    id: 'perso-psr22-accueil', perso: true, chapitre: 9, emoji: '🤝',
    titre: 'Le service de Julie', texte: 'Julie accueille sans imposer et informe sans deviner.',
    etapes: [
      recit('Deux demandes pendant le service', 'Julie, serveuse, reçoit un client en fauteuil et une demande sur les allergènes. Elle veut répondre à chaque personne avec une information fiable.'),
      { type: 'scene', id: 'resto18-scene-d-fauteuil' },
      { type: 'scene', id: 'resto18-scene-d-allergenes' },
      { type: 'questions', banque: 'accueil', n: 3 },
      recit('Retour au service de Julie', 'Julie laisse le client choisir l’aide qui lui convient. Pour la demande sur le plat, la fiche représentée doit être complétée avec les informations réelles.'),
      decision('Choisir l’organisation de l’information sur les plats.',
        ['Tenir les fiches écrites à jour accessibles.', 'Se fier seulement à la mémoire du serveur.', 'Remplacer les fiches par la photo du plat.'],
        'Le client doit pouvoir accéder directement à l’information écrite sur les allergènes.'),
      decision('Choisir la conduite de Julie auprès du client.',
        ['Demander ce qui lui convient pour s’installer.', 'Déplacer son fauteuil sans demander son accord.', 'Choisir sa place sans lui adresser la parole.'],
        'Julie s’adresse au client et propose son aide sans l’imposer.')
    ]
  },
  {
    id: 'perso-psr22-alerte', perso: true, chapitre: 10, emoji: '⚠️',
    titre: 'La prise de poste de Marc', texte: 'Marc repère une anomalie et demande le bon relais.',
    etapes: [
      recit('Avant de commencer', 'Marc, salarié nouvellement arrivé, voit de l’eau près d’un câble. Il connaît le responsable à prévenir et reste hors de la zone.'),
      { type: 'scene', id: 'resto18-scene-b-electrique' },
      { type: 'scene', id: 'resto16-nc-baes' },
      { type: 'questions', banque: 'accueil-securite', n: 3 },
      recit('Retour à la prise de poste de Marc', 'La barrière ne supprime ni l’eau ni le risque électrique. Le bloc rallumé dans l’autre scène ne prouve pas non plus qu’un contrôle réel a réussi.'),
      decision('Choisir l’organisation de la mise en sécurité.',
        ['Faire intervenir la personne compétente prévue.', 'Faire intervenir le premier collègue disponible.', 'Faire démonter le matériel par le nouveau.'],
        'L’établissement organise le relais compétent avant toute remise en usage.'),
      decision('Choisir la conduite immédiate de Marc.',
        ['Rester à distance et signaler les faits.', 'Éponger la flaque autour du câble.', 'Soulever le câble pour dégager la flaque.'],
        'Marc ne répare pas et ne nettoie pas avant la mise en sécurité.')
    ]
  }
];
