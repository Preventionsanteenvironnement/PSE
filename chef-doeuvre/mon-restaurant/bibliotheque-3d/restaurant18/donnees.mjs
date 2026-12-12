export const TRAVAUX=[
 ['reception','Réception et déconditionnement','Contrôle avec une sonde adaptée au produit, traitement selon protocole ; cartons retirés avant zone propre.','Réception sans contrôle et carton amené sur le plan de production.'],
 ['rotation','Rotation FIFO et FEFO','FIFO : ordre de réception ; FEFO : échéance la plus proche. Deux exemples fictifs distincts, sans confusion DLC/DDM.','Une nouvelle livraison masque les lots prioritaires.'],
 ['mains','Lavage des mains au lave-mains','Lavage et essuie-mains à usage unique ; gestes stylisés du lot8, sans durée sanitaire.','Le salarié écourte les frictions et reprend le poste sans séchage.'],
 ['epluchage','Épluchage des légumes','Poste dégagé, économe, récipient de parures et protection adaptée au couteau manuel.','Épluchures dans le passage et geste dirigé vers la main.'],
 ['taillage','Taillage sur planche de couleur','Planche stable, couteau entretenu, main de maintien protégée selon la tâche. Couleur : convention locale visible.','Planche au bord et couteau débordant ; aucun contact blessant.'],
 ['four','Cuisson et sortie du four','Ouvrir en se tenant à distance, trajet libre, prise avec deux maniques sèches. Aucun cycle thermique réel.','Approche du plat sans maniques et destination encombrée ; arrêt avant contact.'],
 ['refroidissement','Refroidissement rapide en cellule','Transfert en cellule avec relevé et procédure du produit à renseigner. Aucun seuil ou délai universel.','Plat laissé sur le plan et relevé omis ; sécurité alimentaire non déduite de l’aspect.'],
 ['dressage','Dressage du plat','Ustensiles dédiés, assiette sur poste dégagé et protégée jusqu’au service.','Main au contact de la zone alimentaire et poste encombré.'],
 ['service','Service à table','Trajet dégagé et dépose par le bord du support.','Passage encombré et portée trop longue au-dessus du convive.'],
 ['debar','Débarrassage de table','Transport modéré sur chariot, sale séparé du propre.','Pile instable portée à la main.'],
 ['plonge','Plonge : pré-lavage, lavage, rinçage, séchage','Quatre zones et phases : pré-lavage, cycle selon notice, rinçage selon méthode, égouttage à l’air en zone propre.','Retour sale sur la zone propre et essuyage avec une lavette utilisée.'],
 ['nettoyage','Nettoyage du plan de travail','Retirer les denrées ; suivre le plan local et l’étiquette, rinçage si prévu ; aucune dose inventée.','Denrée laissée sur le poste au passage de la lavette.'],
 ['poubelle','Vidage des poubelles','Fermer le sac sans le comprimer, chariot et trajet distinct ; hygiène des mains après la tâche.','Sac comprimé à la main et traversée de la zone propre.'],
 ['tri','Tri des déchets','Séparer biodéchets, cartons et verre cassé selon les filières locales ; outils de ramassage.','Déchets différents mélangés ; aucun ramassage à mains nues animé.']
];
export const DANGERS=[
 ['glissade','Sol mouillé : perte d’équilibre','Baliser, traiter la cause et nettoyer ; vérifier avant de rendre le passage.','Zone protégée puis asséchée ; chaussures adaptées en complément.'],
 ['coupure','Couteau : geste interrompu','Poste stable, rangement adapté, outil entretenu ; gant anticoupure adapté sur la main de maintien.','Aucun gant générique conseillé sur une machine tournante.'],
 ['brulure','Poignée de casserole extérieure','Poignée vers l’intérieur, hors autre foyer ; passage libre et protections pour la prise.','La main s’arrête avant le chaud ; aucune lésion.'],
 ['friteuse','Départ de feu sur friteuse','Alerte, arrêt d’énergie si accessible sans danger, protection des personnes ; couverture adaptée selon consigne et formation.','NE JAMAIS METTRE D’EAU. Le foyer reste symbolique ; aucune eau ni manipulation d’huile.'],
 ['charge','Charge lourde : effort interrompu','Organiser le stockage et le trajet ; aide à la manutention adaptée avant la posture individuelle.','Charge déclarée lourde dans le récit ; aucun poids déduit du volume.'],
 ['escabeau','Accès en hauteur','Objet redescendu sur une étagère accessible ; matériel adapté à la tâche et au sol.','Un escabeau n’est pas un poste de travail habituel ; pas de saut ni de chute.'],
 ['chimique','Deux produits incompatibles rapprochés','Ne pas mélanger ; rester à distance si émission, baliser et alerter ; étiquette/FDS avant utilisation.','L’animation s’arrête AVANT le mélange ; pas de recette chimique ni de transvasement.'],
 ['electrique','Câble au voisinage de l’eau','Cesser l’utilisation, éloigner les personnes et alerter ; mise en sécurité par personne compétente avant nettoyage.','Aucun geste de débranchement ni épongeage sous tension ; pas d’arc électrique.'],
 ['froid','Chambre froide : ouverture intérieure','Poussoir intérieur visible et porte articulée libérée ; moyen d’alerte et organisation du travail.','Pas d’enfermement complet ni de suffocation ; une ouverture ne certifie pas le bâtiment.'],
 ['passe','Bousculade évitée au passe','Organiser les sens et les zones d’attente ; annoncer son passage, ne pas courir.','Les deux adultes s’arrêtent avant collision.']
];
export const JOURNEE=[['matin','Ouverture du matin',8],['midi','Coup de feu du midi',12],['apres','Après-service',16],['soir','Fermeture du soir',22]];
export const CLIENTS=[
 ['allergenes','Demande d’information sur les allergènes','La cliente consulte une fiche écrite à jour avec le serveur. Le support 3D est un emplacement à renseigner, pas une composition de plat.'],
 ['verre','Verre tombé en salle','Éloigner les clients, isoler la zone, ramasser avec outils et collecteur adapté ; jamais à mains nues.'],
 ['cargo','Livraison à vélo cargo','Le vélo s’immobilise ; la livreuse dépose sur le chariot, puis contrôle de réception.'],
 ['famille','Une famille adulte s’installe','Trois générations ADULTES, sièges séparés ; aucun enfant du groupe famille08 réutilisé.'],
 ['fauteuil','Accueil d’une personne en fauteuil','Demander ce qui lui convient, dégager la table, laisser la personne choisir sa place ; ne pas pousser sans accord.'],
 ['paiement','Un client pressé paie','Vérification du montant, carte présentée au terminal ; aucun code ni donnée bancaire.'],
 ['anniversaire','Anniversaire entre adultes','Gâteau réemployé, décor festif, rideaux éloignés ; aucune bougie allumée.']
];
const scene=(key,name,part,more={})=>({id:'resto18-scene-'+key,key,name,part,kind:'scene',...more});
export const SCENES=[...TRAVAUX.flatMap(([key,n,good,risk])=>['bonne','risque'].map(v=>scene('a-'+key+'-'+v,n+' — '+(v==='bonne'?'bonne pratique':'à risque'),'A',{situation:key,variante:v,note:v==='bonne'?good:risk,phases:['Préparation',n,'Retour au poste']}))),...DANGERS.map(([key,n,mesure,note])=>scene('b-'+key,n,'B',{situation:key,mesure,note,phases:['Situation dangereuse','Événement symbolique interrompu','Mesures de prévention']})),...JOURNEE.map(([key,n,h])=>scene('c-'+key,n,'C',{situation:key,heure:h,note:'Temps visuel normalisé, sans cadence imposée.',phases:['Début',n,'État final']})),...CLIENTS.map(([key,n,note])=>scene('d-'+key,n,'D',{situation:key,note,phases:['Arrivée',n,'Situation prise en charge']}))];
// Formats séparés et démontables, absents comme objets autonomes des 2204 fiches.
export const DETAILS=[
 ['rail-bons','Rail porte-bons de commande', [1,.06,.035]],
 ['pince-bon','Pince de maintien de bon de commande',[.026,.055,.018]],
 ['bobine-caisse','Bobine thermique pour imprimante de caisse',[.080,.080,.080]],
 ['tiroir-monnaie','Tiroir-caisse à compartiments ouvert',[.40,.10,.46]],
 ['poussoir-froid','Poussoir de décondamnation intérieure de porte isotherme',[.12,.12,.08]],
 ['panier-siphon','Panier filtrant amovible de siphon de sol',[.16,.13,.16]],
 ['crepine','Crépine amovible de bonde d’évier',[.09,.025,.09]],
 ['surverse','Tube de surverse de plonge',[.045,.24,.045]],
 ['goupillon','Goupillon de nettoyage de canalisations démontées',[.055,.055,.40]],
 ['brosse-joint','Brosse étroite de nettoyage de joints',[.025,.035,.23]],
 ['filtre-chicane','Filtre à chicanes amovible de hotte',[.40,.40,.04]],
 ['cache-vis','Lot de quatre cache-vis de mobilier',[.10,.012,.10]],
 ['cle-trappe','Clé carrée de trappe technique — accessoire',[.065,.08,.018]],
 ['compteur-eau','Compteur d’eau à totalisateur fictif',[.20,.12,.12]],
 ['compteur-energie','Sous-compteur électrique fermé à afficheur fictif',[.12,.18,.07]],
 ['bac-condensats','Bac amovible de récupération des condensats',[.40,.05,.22]],
 ['sangle-roll','Sangle d’arrimage de roll avec boucle',[.60,.045,.02]],
 ['filet-roll','Filet de maintien de chargement pour roll',[.70,1.10,.014]],
 ['corniere-colis','Cornière de protection de colis',[.05,.40,.05]],
 ['cale-roue','Cale de roue de chariot',[.12,.07,.07]],
 ['tickets-vestiaire','Jeu de tickets numérotés de vestiaire — fictifs',[.20,.006,.12]],
 ['protection-clavier','Housse souple de protection de clavier de caisse',[.30,.025,.15]],
 ['grille-insectes','Grille moustiquaire amovible de fenêtre',[.60,.60,.025]],
 ['tampon-ardoise','Tampon effaceur pour ardoise',[.12,.04,.055]],
 ['couverture-deployee','Couverture anti-feu déployée — représentation',[1.10,.008,1.10]]
].map(([key,name,conception])=>({id:'resto18-'+key,key,name,kind:'detail',part:'E',conception,note:'Volume générique original ; dimensions indicatives, sans certification.'}));
export const OFFRE_18=[...SCENES,...DETAILS];
