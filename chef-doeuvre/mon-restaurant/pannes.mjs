// pannes.mjs — les appareils s'usent et tombent en panne (idée de Brahim, 11/12/2026).
// L'élève repère l'appareil, arrête de l'utiliser, le signale, et c'est un technicien qualifié qui répare.
// Tant qu'il n'est pas réparé, l'appareil ne compte plus au contrôle du restaurant.
// Contenu proposé par Claude, à valider par Brahim. Dans chaque liste, la PREMIÈRE réponse est la bonne
// (le jeu mélange l'ordre d'affichage). Repères : INRS ED 6075 (restauration), maintenance par du personnel compétent.

// Les 3 étapes du signalement, les mêmes pour chaque panne : un réflexe à apprendre.
export const ETAPES_PANNE = [
  { id: 'geste', icone: '✋', titre: 'Mon premier geste', question: 'Que fais-tu tout de suite ?' },
  { id: 'qui',   icone: '📣', titre: 'Je signale', question: 'À qui le dis-tu, et comment ?' },
  { id: 'repare', icone: '🔧', titre: 'Qui répare ?', question: 'Qui doit réparer cet appareil ?' },
];
const SIGNALER = ['Au responsable, et je l’écris sur le cahier de signalement', 'À personne, ce n’est pas mon problème', 'À un client'];

export const PANNES = [
  { id: 'froid', types: ['fridge', 'freezer', 'glass-fridge', 'resto8-anime-froid-positif', 'resto8-anime-froid-negatif'], titre: 'L’armoire froide ne fait plus de froid', signe: '🌡️',
    situation: 'Le thermomètre de l’armoire froide positive indique 9 °C. Le restaurant la règle entre 0 et 4 °C.',
    geste: ['Ne plus l’utiliser et prévenir pour que les aliments soient vérifiés', 'Servir vite les aliments qui sont dedans', 'Baisser le thermostat et attendre'],
    qui: SIGNALER,
    repare: ['Un technicien frigoriste qualifié', 'Le commis, avec un tournevis', 'Personne : ça revient tout seul'],
    explication: 'Quand il fait plus chaud, les microbes se multiplient plus vite : c’est pour cela qu’on respecte la chaîne du froid. Le responsable décide quoi faire des aliments. Un frigoriste qualifié répare.' },
  { id: 'lave-vaisselle', types: ['dishwasher', 'resto8-anime-capot'], titre: 'Le lave-vaisselle fuit', signe: '💧',
    situation: 'Une flaque d’eau s’agrandit sous le lave-vaisselle, près d’une prise électrique.',
    geste: ['Arrêter la machine sans toucher la prise, éloigner tout le monde de la flaque et prévenir', 'Éponger tout de suite autour de la prise', 'Continuer la vaisselle en marchant à côté'],
    qui: SIGNALER,
    repare: ['Un technicien de maintenance qualifié', 'Le plongeur, en ouvrant la machine', 'Un client'],
    explication: 'L’eau près de l’électricité et un sol mouillé : deux dangers. On arrête la machine, on éloigne les personnes et on prévient. Une personne compétente met l’électricité en sécurité avant le nettoyage. Le technicien répare.' },
  { id: 'friteuse', types: ['fryer'], titre: 'Le cordon de la friteuse est abîmé', signe: '⚡',
    situation: 'Le cordon électrique de la friteuse est coupé : on voit les fils de cuivre.',
    geste: ['Ne plus l’utiliser, sans toucher le cordon, et prévenir', 'Mettre du ruban adhésif autour', 'Continuer la cuisson, la friteuse marche encore'],
    qui: SIGNALER,
    repare: ['Un électricien ou un technicien qualifié', 'Moi-même, je sais bricoler', 'Le serveur'],
    explication: 'Un cordon abîmé peut provoquer une électrisation ou un incendie. On ne bricole jamais un appareil électrique : une personne qualifiée le répare ou le remplace.' },
  { id: 'hotte', types: ['hood', 'island-hood'], titre: 'Les filtres de la hotte sont pleins de graisse', signe: '🔥',
    situation: 'Les filtres de la hotte sont noirs de graisse. La fumée ne part plus bien.',
    geste: ['Prévenir pour faire nettoyer les filtres et la hotte', 'Cuisiner encore plus fort pour que ça parte', 'Ouvrir la porte de la salle'],
    qui: SIGNALER,
    repare: ['Le nettoyage prévu, et une entreprise spécialisée pour les conduits', 'Personne, c’est normal', 'Un client'],
    explication: 'La graisse dans une hotte peut prendre feu. Les filtres se nettoient souvent, et les conduits sont nettoyés par une entreprise spécialisée.' },
  { id: 'fourneau', types: ['range', 'island'], titre: 'Un brûleur du fourneau fait une flamme jaune', signe: '🟡',
    situation: 'Un brûleur du fourneau fait une flamme jaune qui bouge. D’habitude, elle est bleue.',
    geste: ['Éteindre ce brûleur, ne plus l’utiliser et prévenir', 'Cuire quand même dessus', 'Le régler soi-même en démontant le brûleur'],
    qui: SIGNALER,
    repare: ['Un technicien gaz qualifié', 'Le commis', 'Personne'],
    explication: 'Une flamme jaune montre une mauvaise combustion : elle peut produire un gaz toxique. On éteint et on fait vérifier par un technicien gaz qualifié.' },
  { id: 'trancheuse', types: ['mach-trancheuse'], titre: 'Le protecteur de la trancheuse est fendu', signe: '🔪',
    situation: 'Le protecteur de la lame de la trancheuse est fendu. La lame dépasse.',
    geste: ['Ne plus l’utiliser, la débrancher et prévenir', 'Couper doucement en faisant attention', 'Enlever le protecteur, ce sera plus simple'],
    qui: SIGNALER,
    repare: ['Un technicien qualifié, avec une pièce d’origine', 'Le commis, avec du ruban adhésif', 'Personne'],
    explication: 'Une machine sans protection en bon état ne s’utilise pas. Le technicien remplace la pièce, puis on suit la notice.' },
  { id: 'extincteur', types: ['extinguisher'], titre: 'L’extincteur n’a pas été vérifié', signe: '🧯',
    situation: 'L’aiguille du manomètre de l’extincteur est dans le rouge, et l’étiquette de vérification est trop ancienne.',
    geste: ['Prévenir le responsable : l’extincteur doit être vérifié', 'Le laisser, on ne s’en sert jamais', 'Le vider pour voir s’il marche'],
    qui: SIGNALER,
    repare: ['Une entreprise de vérification qualifiée', 'Le serveur', 'Personne'],
    explication: 'Les extincteurs sont vérifiés chaque année par une entreprise qualifiée. Un extincteur qui ne marche pas ne protège personne.' },
  { id: 'lave-mains', types: ['handwash'], titre: 'La commande du lave-mains est cassée', signe: '🧼',
    situation: 'La commande au genou du lave-mains est cassée : l’eau ne coule plus.',
    geste: ['Prévenir, et se laver les mains à un autre lave-mains en attendant', 'Ne plus se laver les mains', 'S’essuyer les mains sur le tablier'],
    qui: SIGNALER,
    repare: ['Un plombier ou un technicien qualifié', 'Le commis', 'Personne'],
    explication: 'Sans lave-mains, l’hygiène des mains est impossible. On le signale tout de suite et on se lave les mains ailleurs en attendant.' },
  { id: 'chaise', types: ['psr-chair', 'chair', 'resto1-chaise', 'resto2-chaise-bistrot', 'resto2-chaise-scandinave', 'resto2-chaise-industrielle', 'resto2-chaise-rotin'], titre: 'Une chaise a un pied cassé', signe: '🪑',
    situation: 'Une chaise de la salle a un pied fendu. Elle bouge quand on s’assoit.',
    geste: ['La retirer de la salle et prévenir', 'La laisser, un client fera attention', 'La recoller vite fait'],
    qui: SIGNALER,
    repare: ['La faire réparer ou la remplacer', 'Un client', 'Personne'],
    explication: 'Une chaise cassée peut faire tomber un client. On la retire tout de suite de la salle, puis on la répare ou on la remplace.' },
];

// Lot 4 de Codex : l'appareil abîmé, dessiné en 3D, remplace l'appareil pendant la panne.
export const MODELE_EN_PANNE = { froid: 'resto4-froid-joint', 'lave-vaisselle': 'resto4-lave-vaisselle-fuite', friteuse: 'resto4-friteuse-cordon',
  hotte: 'resto4-hotte-graisse', fourneau: 'resto4-fourneau-flamme', trancheuse: 'resto4-trancheuse-protecteur', extincteur: 'resto4-extincteur-rouge',
  'lave-mains': 'resto4-lave-mains-casse', chaise: 'resto4-chaise-cassee' };
