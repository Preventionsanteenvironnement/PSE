window.RISQUE = {
 "titre": "Le risque de chute de hauteur",
 "metier": "Maintenance",
 "prenom": "Mathéo",
 "metierCourt": "agent de maintenance",
 "alt": "Un couloir de résidence vu en coupe : un jeune homme debout sur la dernière marche d’un petit escabeau se penche pour peindre le haut du mur avec un rouleau ; plus loin, une plate-forme roulante à garde-corps et une perche à long manche ne servent pas ; le sol est carrelé.",
 "situation": [
  "Mathéo a 24 ans. Il est agent de maintenance depuis huit mois dans une résidence pour étudiants.",
  "Un lundi matin, il doit repeindre le haut d’un mur dans un couloir. Il prend un escabeau de trois marches, trop court pour atteindre le plafond. Il monte sur la dernière marche, sans rien pour se tenir, et se penche sur le côté avec son rouleau. L’escabeau bascule. Mathéo tombe sur le sol carrelé et se blesse au genou."
 ],
 "question": "Qu’est-ce qui aurait pu m’arriver, et comment travailler en hauteur sans danger ?",
 "zones": {
  "matheo": {
   "x": 35,
   "y": 17,
   "w": 17,
   "h": 43,
   "nom": "Mathéo"
  },
  "hautmur": {
   "x": 5,
   "y": 17,
   "w": 23,
   "h": 9,
   "nom": "Le haut du mur"
  },
  "escabeau": {
   "x": 31,
   "y": 60,
   "w": 15,
   "h": 25,
   "nom": "L’escabeau"
  },
  "rouleau": {
   "x": 28.5,
   "y": 17,
   "w": 6.5,
   "h": 7,
   "nom": "Le rouleau"
  },
  "sol": {
   "x": 52,
   "y": 68,
   "w": 22,
   "h": 20,
   "nom": "Le sol carrelé"
  },
  "plateforme": {
   "x": 71,
   "y": 29,
   "w": 15,
   "h": 34,
   "nom": "La plate-forme"
  },
  "perche": {
   "x": 86,
   "y": 18,
   "w": 6,
   "h": 37,
   "nom": "Le manche long"
  }
 },
 "ita": {
  "I": {
   "zone": "matheo",
   "txt": "Mathéo, agent de maintenance de 24 ans"
  },
  "T": {
   "zone": "hautmur",
   "txt": "Repeindre le haut d’un mur"
  },
  "A": {
   "zone": "escabeau",
   "txt": "Il monte sur la dernière marche d’un escabeau trop court et se penche sur le côté"
  },
  "Ma": {
   "zone": "rouleau",
   "txt": "Un escabeau de trois marches et un rouleau de peinture"
  },
  "Mi": {
   "zone": "sol",
   "txt": "Un couloir au sol carrelé, un lundi matin"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur ce qui place Mathéo en hauteur, au-dessus du vide.",
  "sources": [
   "escabeau"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est la hauteur de travail, le vide sous l’escabeau trop court.",
  "pieges": {
   "plateforme": "La plate-forme à garde-corps est un équipement sûr : c’est elle qu’il aurait fallu prendre.",
   "perche": "Avec ce manche long, Mathéo aurait pu peindre depuis le sol, sans monter.",
   "sol": "Le sol dur aggrave la chute, mais ce n’est pas lui qui met Mathéo en hauteur."
  }
 },
 "pad": {
  "dan": "La hauteur de travail : le vide sous l’escabeau",
  "op": "Mathéo",
  "sit": "Mathéo travaille debout sur la dernière marche d’un escabeau trop court",
  "evt": "L’escabeau bascule quand Mathéo se penche",
  "dom": "Une blessure au genou"
 },
 "padAnimation": "instant",
 "padFin": "En une seconde, l’escabeau bascule : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** la blessure la plus grave que Mathéo risquait en tombant.",
  "options": [
   "Un traumatisme crânien, si sa tête heurte le sol",
   "Une entorse de la cheville, en ratant une marche",
   "Une plaie au genou, en heurtant l’escabeau"
  ],
  "bonne": 0,
  "ok": "Oui. Une chute de hauteur provoque blessures, fractures et traumatismes, parfois mortels. Un choc à la tête peut atteindre le cerveau, qui commande tout le corps. Même d’une faible hauteur, la chute peut être grave.",
  "ko": {
   "1": "Une entorse est possible, mais ce n’est pas le plus grave : la tête peut heurter le sol.",
   "2": "Une plaie au genou est possible, mais ce n’est pas le plus grave : un choc à la tête peut toucher le cerveau."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : ici, une chute de hauteur peut être mortelle.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Donnée construite pour l’exercice : Mathéo travaille en hauteur sur cet escabeau trop court plusieurs fois par semaine.",
  "gravite": 4,
  "proba": 4,
  "consGravite": "Une chute de hauteur peut tuer : gravité 4.",
  "consProba": "Mathéo monte sur un escabeau plusieurs fois par semaine (fréquente), et sur la dernière marche, penché, la chute est probable : probabilité 4.",
  "ok": "Gravité 4 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Exposition au risque de chute",
 "mesures": {
  "sup": "Peindre depuis le sol avec un rouleau à long manche",
  "red": "Préparer le travail au sol pour passer le moins de temps possible en hauteur",
  "col": "Utiliser une plate-forme individuelle roulante avec garde-corps",
  "ind": "Porter un casque à jugulaire, qui limite les blessures à la tête",
  "for": "Être formé à l’utilisation des équipements de travail en hauteur"
 },
 "priorite": {
  "options": [
   "Peindre depuis le sol avec un rouleau à long manche",
   "Porter un casque",
   "Demander à un collègue de tenir l’escabeau"
  ],
  "bonne": 0,
  "ok": "Oui : sans travail en hauteur, pas de chute. C’est la mesure la plus efficace.",
  "ko": {
   "1": "Le casque protège seulement la tête : Mathéo peut toujours tomber.",
   "2": "Un collègue qui tient l’escabeau n’empêche pas Mathéo de se pencher et de tomber."
  }
 },
 "reponse": "Mathéo, une chute de hauteur peut être **mortelle**, même de quelques marches : ta tête aurait pu heurter le carrelage. L’escabeau était trop court et tu t’es penché depuis la dernière marche. Pour travailler sans danger : peindre **depuis le sol** avec un manche long, sinon utiliser une **plate-forme avec garde-corps**, et être formé à ces équipements.",
 "retenir": [
  "Le danger, c’est le **vide** : travailler en hauteur.",
  "Une chute de hauteur peut être **mortelle**, même de faible hauteur.",
  "Un escabeau n’est pas un poste de travail : seulement pour un travail court, si aucune plate-forme n’est possible.",
  "On évite d’abord de travailler en hauteur, puis on protège avec un **garde-corps**.",
  "Le casque réduit les conséquences, mais n’empêche pas la chute."
 ],
 "sources": "Sources : cours de PSE « Le risque de chute de hauteur » (CAP, C4) ; INRS, dossier « Chutes de hauteur » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "hauteur",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/hauteur-1.jpg",
    "alt": "Une petite plate-forme roulante en aluminium entourée de garde-corps",
    "nom": "La plate-forme individuelle roulante avec garde-corps",
    "type": "col",
    "info": "Ses **garde-corps** empêchent la chute : c’est une protection collective."
   },
   {
    "img": "images/prev/hauteur-2.jpg",
    "alt": "Un harnais antichute orange avec sa longe et son crochet",
    "nom": "Le harnais antichute",
    "type": "ind",
    "info": "Relié à un ancrage et à un absorbeur d’énergie, il fait partie du système qui arrête la chute de **celui qui le porte**, quand aucune protection collective n’est possible."
   },
   {
    "img": "images/prev/hauteur-3.jpg",
    "alt": "Un panneau triangulaire jaune montrant une personne qui tombe d’un bord",
    "nom": "Le panneau « danger : chute avec dénivellation »",
    "type": "sig",
    "info": "**Triangle jaune = avertissement.** Il signale un risque de chute dans le vide.",
    "officiel": "W008"
   }
  ],
  "intrus": [
   "L’escabeau"
  ],
  "formation": {
   "consigne": "**Choisir** ce que Mathéo doit recevoir avant d’utiliser une plate-forme roulante.",
   "options": [
    "Une formation à l’utilisation de cet équipement",
    "Le CACES PEMP (nacelle)",
    "L’habilitation électrique"
   ],
   "bonne": 0,
   "ok": "Oui : l’employeur doit **former** Mathéo à l’utilisation de la plate-forme et au travail en hauteur.",
   "ko": {
    "1": "Le CACES concerne la conduite de certains engins, comme les nacelles ; une plate-forme roulante n’est pas une nacelle.",
    "2": "L’habilitation électrique concerne les opérations sur les installations électriques, pas le travail en hauteur."
   }
  }
 },
 "image": "images/hauteur.jpg"
};
