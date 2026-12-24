window.RISQUE = {
 "titre": "Le risque mécanique",
 "metier": "Logistique",
 "prenom": "Gaétan",
 "metierCourt": "préparateur de commandes",
 "alt": "Une zone d’emballage d’entrepôt : au bout d’un tapis roulant en marche, un jeune homme tend la main vers un carton coincé contre le rouleau, dont le carter de protection est posé au sol ; un arrêt d’urgence et un sectionneur sont sur un poteau.",
 "situation": [
  "Gaétan a 25 ans. Il est préparateur de commandes depuis cinq mois dans un entrepôt de logistique.",
  "Un lundi matin, un carton se coince au bout du convoyeur (le tapis roulant), contre le rouleau. Le carter qui protège ce rouleau n’a pas été remis en place après une réparation. Sans arrêter le tapis, Gaétan pousse le carton avec la main : ses doigts sont entraînés entre la bande et le rouleau. Deux doigts sont écrasés et il doit arrêter le travail."
 ],
 "question": "Comment un tapis qui avance lentement a-t-il pu m’écraser la main ?",
 "zones": {
  "entrepot": {
   "x": 21,
   "y": 0,
   "w": 78,
   "h": 27,
   "nom": "L’entrepôt, un lundi matin"
  },
  "arret": {
   "x": 4,
   "y": 16,
   "w": 7,
   "h": 29,
   "nom": "Arrêt et sectionneur"
  },
  "carter": {
   "x": 60,
   "y": 76,
   "w": 22,
   "h": 15,
   "nom": "Le carter au sol"
  },
  "gaetan": {
   "x": 80,
   "y": 29,
   "w": 18,
   "h": 56,
   "nom": "Gaétan"
  },
  "rouleau": {
   "x": 59,
   "y": 57,
   "w": 12,
   "h": 19,
   "nom": "Le rouleau sans carter"
  },
  "carton": {
   "x": 64.5,
   "y": 49,
   "w": 6,
   "h": 9,
   "nom": "Le carton coincé"
  },
  "main": {
   "x": 70.5,
   "y": 47.5,
   "w": 4.5,
   "h": 6,
   "nom": "La main"
  }
 },
 "ita": {
  "I": {
   "zone": "gaetan",
   "txt": "Gaétan, préparateur de commandes de 25 ans"
  },
  "T": {
   "zone": "carton",
   "txt": "Préparer les commandes : récupérer les cartons au bout du tapis roulant"
  },
  "A": {
   "zone": "main",
   "txt": "Un carton se coince : il le dégage avec la main, sans arrêter le tapis"
  },
  "Ma": {
   "zone": "rouleau",
   "txt": "Un tapis roulant en marche, un rouleau sans carter"
  },
  "Mi": {
   "zone": "entrepot",
   "txt": "L’entrepôt de logistique, un lundi matin"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur la partie du tapis qui peut entraîner la main de Gaétan.",
  "sources": [
   "rouleau"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est le rouleau du tapis en marche, sans son carter.",
  "pieges": {
   "carter": "Le carter est une protection : posé au sol, il n’empêche plus la main d’atteindre le rouleau.",
   "arret": "L’arrêt d’urgence et le sectionneur servent à arrêter et consigner le tapis : ce sont des sécurités.",
   "gaetan": "Gaétan est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "Le rouleau du tapis en marche, sans carter",
  "op": "Gaétan",
  "sit": "Gaétan pousse le carton avec la main près du rouleau, sans arrêter le tapis",
  "evt": "Les doigts de Gaétan sont entraînés entre la bande et le rouleau",
  "dom": "L’écrasement de deux doigts"
 },
 "padAnimation": "instant",
 "padFin": "En une fraction de seconde, la main est entraînée : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** le dommage le plus grave qu’un rouleau en marche peut causer à la main.",
  "options": [
   "L’amputation d’un ou de plusieurs doigts",
   "Une simple coupure, car la bande est souple",
   "Un bleu sans gravité, car le tapis avance lentement"
  ],
  "bonne": 0,
  "ok": "Oui. Le rouleau ne s’arrête pas quand une main est prise : il continue de l’entraîner. Écrasement, fracture, voire amputation d’un doigt : ces dommages sont immédiats et souvent définitifs.",
  "ko": {
   "1": "La bande est souple, mais le rouleau, lui, écrase : les doigts sont entraînés et broyés.",
   "2": "Même lentement, le rouleau entraîne la main sans s’arrêter : la blessure peut être très grave."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : ici, l’amputation d’un doigt.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Donnée construite pour l’exercice : des cartons se coincent au bout du tapis plusieurs fois par jour, et le carter n’est toujours pas remis.",
  "gravite": 3,
  "proba": 4,
  "consGravite": "Un doigt amputé ne repousse pas : c’est une incapacité permanente (gravité 3).",
  "consProba": "Les cartons se coincent plusieurs fois par jour (fréquente) et le rouleau reste sans carter : probabilité 4.",
  "ok": "Gravité 3 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Exposition au rouleau en marche",
 "mesures": {
  "sup": "Arrêter et consigner le tapis avant de dégager un carton",
  "red": "Faire vérifier et entretenir régulièrement le tapis et son rouleau",
  "col": "Remettre en place le carter du rouleau",
  "ind": "Porter les gants prévus par la notice pour manipuler les cartons, tapis arrêté",
  "for": "Former l’équipe à la consignation et à la notice du tapis"
 },
 "priorite": {
  "options": [
   "Arrêter et consigner le tapis",
   "Porter des gants",
   "Afficher une consigne"
  ],
  "bonne": 0,
  "ok": "Oui : sans mouvement, pas d’entraînement. C’est la mesure la plus efficace.",
  "ko": {
   "1": "Des gants n’empêchent pas la main d’être entraînée : ils peuvent même être happés.",
   "2": "Une consigne informe, mais le rouleau continue de tourner."
  }
 },
 "reponse": "Gaétan, même lent, un tapis en marche **ne s’arrête pas** quand ta main est prise : le rouleau continue d’entraîner tes doigts. Son **carter**, qui l’entoure, n’avait pas été remis. Avant de dégager un carton : **arrêter et consigner** le tapis. Et l’entreprise doit remettre le carter tout de suite.",
 "retenir": [
  "Le danger, ce sont les **pièces en mouvement** d’une machine.",
  "Une machine en marche ne s’arrête pas d’elle-même quand une main est prise : elle l’**entraîne**.",
  "Le **carter** empêche d’atteindre les pièces dangereuses : il doit toujours être en place.",
  "Avant d’intervenir : **arrêter et consigner** la machine.",
  "Une blessure de la main **peut laisser des séquelles** définitives."
 ],
 "sources": "Sources : cours de PSE « Le risque mécanique » (CAP, C4) ; INRS, dossier « Machines » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "mecanique",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/mecanique-1.jpg",
    "alt": "Le bout d’un convoyeur dont le rouleau est recouvert d’un capot jaune",
    "nom": "Le carter (protecteur fixe)",
    "type": "col",
    "info": "Il **empêche d’atteindre** le rouleau en mouvement, pour tous ceux qui travaillent au poste."
   },
   {
    "img": "images/prev/mecanique-2.jpg",
    "alt": "Un cadenas rouge accroché à un sectionneur en position arrêt",
    "nom": "Le cadenas de consignation",
    "type": "org",
    "info": "Il verrouille le sectionneur **en position ouverte** : personne ne peut remettre la machine en marche pendant l’intervention."
   },
   {
    "img": "images/prev/mecanique-3.jpg",
    "alt": "Un triangle jaune à bord noir montrant deux rouleaux qui tournent en sens contraire.",
    "nom": "Le panneau « danger : rouleaux contrarotatifs »",
    "type": "sig",
    "info": "**Triangle jaune = avertissement.** Il signale des rouleaux qui peuvent happer la main.",
    "officiel": "W025"
   }
  ],
  "intrus": [
   "Le casque antibruit"
  ],
  "formation": {
   "consigne": "**Choisir** qui doit former Gaétan au fonctionnement du convoyeur.",
   "options": [
    "L’employeur, lors de la formation au poste",
    "Le médecin du travail",
    "L’inspecteur du travail"
   ],
   "bonne": 0,
   "ok": "Oui : l’**employeur** doit former chaque salarié aux machines de son poste et à leurs consignes de sécurité.",
   "ko": {
    "1": "Le médecin du travail suit la santé des salariés ; il ne forme pas au fonctionnement des machines.",
    "2": "L’inspecteur du travail contrôle le respect du Code du travail ; il ne forme pas les salariés."
   }
  }
 },
 "image": "images/mecanique.jpg"
};
