window.RISQUE = {
 "titre": "Le risque lié à l’électricité",
 "metier": "Électricité",
 "prenom": "Nathan",
 "metierCourt": "électricien",
 "alt": "Un local technique vu d’en haut : un jeune électricien intervient dans un tableau électrique ouvert avec un tournevis ordinaire ; l’interrupteur général est en marche ; des gants isolants, un casque isolant à écran facial et un vérificateur d’absence de tension (VAT) restent sur une table.",
 "situation": [
  "Nathan a 22 ans. Il est électricien depuis six mois dans une entreprise d’installation électrique.",
  "Un vendredi en fin de journée, il doit remplacer un disjoncteur défectueux dans le tableau électrique d’un local technique. Pressé de terminer, il ne coupe pas le courant et ne vérifie pas l’absence de tension. Il utilise un tournevis ordinaire, non isolé. En dévissant le disjoncteur, le tournevis touche un conducteur sous tension. Nathan ressent une violente secousse dans le bras et lâche l’outil."
 ],
 "question": "Qu’est-ce qui aurait pu m’arriver, et comment intervenir sans danger la prochaine fois ?",
 "zones": {
  "fenetre": {
   "x": 75,
   "y": 0,
   "w": 25,
   "h": 30,
   "nom": "Le local, en fin de journée"
  },
  "epi": {
   "x": 59,
   "y": 51,
   "w": 39,
   "h": 28,
   "nom": "Les protections"
  },
  "inter": {
   "x": 3,
   "y": 22,
   "w": 10,
   "h": 23,
   "nom": "L’interrupteur général"
  },
  "nathan": {
   "x": 36,
   "y": 15,
   "w": 12,
   "h": 77,
   "nom": "Nathan"
  },
  "tableau": {
   "x": 20,
   "y": 12,
   "w": 16,
   "h": 50,
   "nom": "Le tableau électrique"
  },
  "tournevis": {
   "x": 30.5,
   "y": 28,
   "w": 5,
   "h": 6,
   "nom": "Le tournevis"
  }
 },
 "ita": {
  "I": {
   "zone": "nathan",
   "txt": "Nathan, électricien de 22 ans"
  },
  "T": {
   "zone": "tableau",
   "txt": "Remplacer un disjoncteur défectueux"
  },
  "A": {
   "zone": "inter",
   "txt": "Il intervient sans couper le courant, avec un tournevis non isolé"
  },
  "Ma": {
   "zone": "tournevis",
   "txt": "Un tableau électrique et un tournevis ordinaire"
  },
  "Mi": {
   "zone": "fenetre",
   "txt": "Un local technique, un vendredi en fin de journée"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur ce qui peut électriser Nathan.",
  "sources": [
   "tableau"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est le tableau électrique sous tension. Le courant n’a pas été coupé.",
  "pieges": {
   "epi": "Les gants isolants, le casque isolant à écran facial et le vérificateur d’absence de tension (VAT) sont des équipements de sécurité, restés sur la table.",
   "inter": "L’interrupteur général sert à séparer l’installation du courant : pour consigner, on l’ouvre et on le bloque avec un cadenas. Ce n’est pas le danger.",
   "tournevis": "Le tournevis seul n’est pas dangereux : c’est le courant du tableau qui l’est. Non isolé, il le laisse passer."
  }
 },
 "pad": {
  "dan": "Le tableau électrique sous tension",
  "op": "Nathan",
  "sit": "Nathan intervient sur le tableau sous tension avec un outil non isolé",
  "evt": "Le tournevis touche un conducteur sous tension",
  "dom": "Une électrisation : une violente secousse dans le bras"
 },
 "padAnimation": "instant",
 "padFin": "Un seul contact suffit : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** ce qu’est une électrocution.",
  "options": [
   "Une électrisation qui entraîne la mort",
   "Une électrisation sans gravité",
   "Une simple brûlure de la peau"
  ],
  "bonne": 0,
  "ok": "Oui. L’électrisation, c’est le passage du courant dans le corps : contractions des muscles, brûlures, paralysie respiratoire, et parfois arrêt du cœur. Quand elle entraîne la mort, on parle d’électrocution.",
  "ko": {
   "1": "Une électrisation n’est jamais anodine : le courant peut arrêter le cœur.",
   "2": "Le courant peut brûler la peau, mais il atteint aussi les muscles, la respiration et le cœur."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : ici, le courant peut arrêter le cœur.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Donnée construite pour l’exercice : Nathan intervient chaque jour sur des tableaux électriques, et il ne coupe pas toujours le courant quand il est pressé.",
  "gravite": 4,
  "proba": 4,
  "consGravite": "Le courant peut provoquer un arrêt du cœur : c’est la mort possible (gravité 4).",
  "consProba": "Nathan intervient chaque jour sur des tableaux (fréquente), et sans couper le courant un contact est probable : probabilité 4.",
  "ok": "Gravité 4 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Exposition au courant",
 "mesures": {
  "sup": "Consigner l’installation avant d’intervenir",
  "red": "Utiliser un outillage alimenté en très basse tension de sécurité (TBTS)",
  "col": "Poser une nappe isolante sur les pièces sous tension",
  "ind": "Porter des gants isolants et un casque isolant à écran facial",
  "for": "Être formé au risque électrique, puis habilité par l’employeur"
 },
 "priorite": {
  "options": [
   "Consigner l’installation avant d’intervenir",
   "Porter des gants isolants",
   "Afficher la conduite à tenir"
  ],
  "bonne": 0,
  "ok": "Oui : sans tension, pas d’électrisation. Consigner, c’est séparer l’installation du courant, la condamner (verrouiller), l’identifier et vérifier l’absence de tension.",
  "ko": {
   "1": "Les gants isolants protègent du choc électrique, mais ne remplacent pas la consignation : le tableau reste sous tension.",
   "2": "Afficher informe, mais le courant reste là."
  }
 },
 "reponse": "Nathan, le courant aurait pu **arrêter ton cœur** et te tuer : une électrisation mortelle, c’est l’électrocution. Tu as eu une électrisation, une secousse, parce que ton tournevis a touché un conducteur sous tension. Après une électrisation, même sans blessure visible, il faut **appeler le 15 ou le 112**. La prochaine fois : **consigner** l’installation (séparer, condamner, identifier, vérifier l’absence de tension), utiliser des outils isolés, porter gants et casque à écran, et ne travailler qu’avec l’**habilitation électrique** délivrée par ton employeur, adaptée à ce travail.",
 "retenir": [
  "Le danger, c’est une installation **sous tension**.",
  "L’**électrisation** est le passage du courant dans le corps ; l’**électrocution** entraîne la mort.",
  "Le courant peut arrêter le **cœur** et la **respiration**.",
  "Avant toute intervention : **consigner** l’installation.",
  "Seul un salarié **habilité** intervient sur une installation électrique."
 ],
 "sources": "Sources : cours de PSE « Le risque lié à l’électricité » (CAP, C4) ; INRS, dossier « Électricité » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "electricite",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/electricite-1.jpg",
    "alt": "Un interrupteur général bloqué par un cadenas rouge",
    "nom": "Le cadenas de consignation",
    "type": "org",
    "info": "Il verrouille l’interrupteur général **en position ouverte** : personne ne peut remettre le courant pendant l’intervention."
   },
   {
    "img": "images/prev/electricite-2.jpg",
    "alt": "Des gants isolants jaunes et un casque blanc à écran facial",
    "nom": "Les gants isolants et le casque isolant à écran facial",
    "type": "ind",
    "info": "Les gants isolants protègent **les mains** du contact électrique ; le casque à écran facial protège **le visage** des effets d’un arc électrique."
   },
   {
    "img": "images/prev/electricite-3.jpg",
    "alt": "Un panneau triangulaire jaune avec un éclair noir",
    "nom": "Le panneau « danger électrique »",
    "type": "sig",
    "info": "**Triangle jaune = avertissement.** Il signale un danger électrique ; il ne dit pas si l’installation est sous tension.",
    "officiel": "W012"
   }
  ],
  "intrus": [
   "Les gants de manutention"
  ],
  "formation": {
   "consigne": "**Choisir** ce que Nathan doit obtenir avant d’intervenir sur un tableau électrique.",
   "options": [
    "L’habilitation électrique",
    "Le certificat de sauveteur secouriste du travail (SST)",
    "Le CACES"
   ],
   "bonne": 0,
   "ok": "Oui : l’**habilitation électrique** est délivrée par l’employeur après une formation. Elle doit correspondre aux opérations confiées : BR pour une intervention, BC pour une consignation…",
   "ko": {
    "1": "Le SST apprend à porter secours après un accident, pas à travailler sur une installation électrique.",
    "2": "Le CACES évalue les connaissances et le savoir-faire pour conduire certains engins (chariot élévateur, nacelle) ; il ne remplace pas l’habilitation électrique."
   }
  }
 },
 "image": "images/electricite.jpg"
};
