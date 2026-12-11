// scenarios-r3.mjs — 10 missions proposées par Codex (relecture R3, 12/12/2026), ajoutées par Claude
// après correction des banques (allergènes, températures, œufs, saisons, inspection). À VALIDER PAR BRAHIM.
// Les récits concernent une équipe adulte. Aucun barème ni note certificative.
export const SCENARIOS_R3 = [
 {officiel:true,aValider:true,id:'r3-reprise-poste',chapitre:7,emoji:'🧼',titre:'Reprendre un poste propre',
  texte:'La responsable prépare le poste froid avant la production.',etapes:[
   {type:'texte',titre:'Avant de commencer',texte:'La responsable arrive au poste froid. Elle vérifie les moyens de lavage des mains, la sonde et le plan de travail.'},
   {type:'inspection',nc:['lave-mains','sonde','plan']},
   {type:'texte',titre:'Retour au poste',texte:'Le poste est préparé. La responsable applique le plan de nettoyage du restaurant pendant le travail.'}]},
 {officiel:true,aValider:true,id:'r3-dates-fiables',chapitre:5,emoji:'🏷️',titre:'Des dates et des relevés fiables',
  texte:'À la réserve, une date pose problème et des relevés manquent.',etapes:[
   {type:'texte',titre:'Le contrôle de la réserve',texte:'La responsable vérifie les produits avant le service. Elle trouve un produit à la DLC dépassée et un cahier incomplet.'},
   {type:'inspection',nc:['dlc','cahier']},
   {type:'texte',titre:'Une trace fiable',texte:'Le produit à la DLC dépassée reste écarté. La responsable garde les relevés réellement faits et traite les mesures manquantes.'}]},
 {officiel:true,aValider:true,id:'r3-froid-interrompu',chapitre:5,emoji:'🌡️',titre:'Le froid ne fonctionne plus',
  texte:'L’équipe doit protéger les denrées et signaler la panne.',etapes:[
   {type:'texte',titre:'Une anomalie de froid',texte:'Pendant la préparation, la responsable constate que l’armoire froide ne fonctionne plus normalement.'},
   {type:'panne',id:'froid'},
   {type:'questions',banque:'froid',n:6},
   {type:'texte',titre:'Avant de reprendre',texte:'La réparation de l’armoire ne suffit pas à valider les aliments. Le responsable décide du devenir des denrées après les contrôles.'}]},
 {officiel:true,aValider:true,id:'r3-cru-pret',chapitre:6,emoji:'🥣',titre:'Protéger le prêt à consommer',
  texte:'L’équipe vérifie le rangement et la protection des préparations.',etapes:[
   {type:'texte',titre:'Le dessert du midi',texte:'La responsable prépare le service des desserts. Elle vérifie la séparation des aliments crus et des préparations prêtes à consommer.'},
   {type:'inspection',nc:['cru-dessert','denree']},
   {type:'texte',titre:'Le dessert reste protégé',texte:'Un rangement corrigé ne rend pas sain un aliment contaminé. Tout doute est signalé avant de servir.'}]},
 {officiel:true,aValider:true,id:'r3-passage-plonge',chapitre:7,emoji:'🍽️',titre:'La plonge garde un passage sûr',
  texte:'Le travail de plonge se poursuit avec une circulation organisée.',etapes:[
   {type:'texte',titre:'Fin du service',texte:'La plongeuse range son poste. L’équipe garde les accès libres pendant le lavage et le rangement.'},
   {type:'danger',id:'sol-mouille'},
   {type:'questions',banque:'plonge',n:5},
   {type:'texte',titre:'Un poste prêt à reprendre',texte:'L’équipe contrôle le passage et le rangement de la vaisselle propre avant de reprendre une activité.'}]},
 {officiel:true,aValider:true,id:'r3-produits-separes',chapitre:7,emoji:'🧴',titre:'Un produit clairement identifié',
  texte:'L’équipe organise le nettoyage sans exposer les aliments ni les personnes.',etapes:[
   {type:'texte',titre:'Préparer le nettoyage',texte:'L’agent d’entretien prépare son matériel. Un produit non identifié est resté près des aliments.'},
   {type:'danger',id:'produit'},
   {type:'questions',banque:'produits',n:8},
   {type:'texte',titre:'Le bon document',texte:'L’équipe applique la notice du produit identifié, sa fiche de données de sécurité et le plan de nettoyage du restaurant.'}]},
 {officiel:true,aValider:true,id:'r3-casse-et-tri',chapitre:7,emoji:'♻️',titre:'Une casse pendant le débarrassage',
  texte:'L’équipe sécurise le passage puis trie les déchets du service.',etapes:[
   {type:'texte',titre:'Un verre tombe',texte:'Un serveur débarrasse la salle. Un verre se casse dans une zone de passage.'},
   {type:'danger',id:'verre'},
   {type:'trier',banque:'dechets',n:10},
   {type:'texte',titre:'Le service peut reprendre',texte:'L’équipe vérifie que le passage ne contient plus de débris et utilise les filières de déchets prévues dans le restaurant.'}]},
 {officiel:true,aValider:true,id:'r3-accueil-et-info',chapitre:9,emoji:'🤝',titre:'Accueillir et informer sans deviner',
  texte:'Le serveur accueille deux clients ayant des demandes différentes.',etapes:[
   {type:'texte',titre:'Deux demandes à prendre en compte',texte:'Le serveur accueille un client accompagné de son chien guide. Une autre cliente demande des informations sur un dessert.'},
   {type:'client',id:'canne-chien'},{type:'client',id:'allergenes'},
   {type:'texte',titre:'Un accueil professionnel',texte:'Le serveur écoute les demandes et transmet des informations vérifiées. Il ne garantit pas la composition d’un plat de mémoire.'}]},
 {officiel:true,aValider:true,id:'r3-self-adapte',chapitre:8,emoji:'🥗',titre:'Préparer le service au self',
  texte:'L’équipe du self prépare les choix du repas et les informations utiles.',etapes:[
   {type:'texte',titre:'Avant l’arrivée des convives',texte:'La responsable du self prépare le service du midi avec l’équipe. Elle vérifie les informations disponibles sur les plats.'},
   {type:'trier',banque:'equilibre',n:8},
   {type:'questions',banque:'self',n:5},
   {type:'texte',titre:'Des choix sur la durée',texte:'Les familles alimentaires aident à varier les repas. Le classement seul ne prouve pas qu’un menu est équilibré.'}]},
 {officiel:true,aValider:true,id:'r3-livraison-sans-charge',chapitre:5,emoji:'🚚',titre:'Recevoir sans porter inutilement',
  texte:'L’équipe organise la réception et le rangement de la livraison.',etapes:[
   {type:'texte',titre:'La livraison arrive',texte:'Le magasinier prépare la réception. Il prévoit un passage dégagé et une aide de manutention avant de déplacer les colis.'},
   {type:'danger',id:'sac-lourd'},
   {type:'trier',banque:'reception',n:6},
   {type:'texte',titre:'Une réception organisée',texte:'L’équipe contrôle les denrées et limite le port manuel des charges. Le rangement suit les besoins des produits reçus.'}]},
];
