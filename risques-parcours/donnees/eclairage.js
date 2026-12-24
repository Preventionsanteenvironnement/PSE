window.RISQUE = {
 "titre": "Le risque lié à l’éclairage",
 "metier": "Logistique",
 "prenom": "Tristan",
 "metierCourt": "préparateur de commandes",
 "alt": "Une allée d’entrepôt sombre : un jeune homme penché plisse les yeux pour lire l’étiquette d’un carton ; deux des quatre tubes lumineux du plafond sont éteints ; au bout de l’allée, une ampoule nue éblouit.",
 "situation": [
  "Tristan a 26 ans. Il est préparateur de commandes depuis cinq mois dans un entrepôt de logistique.",
  "Dans son allée, deux tubes lumineux sur quatre sont grillés depuis des semaines. Toute la journée, il lit les petites étiquettes des cartons, penché en avant, les yeux plissés. Au bout de l’allée, une lampe nue l’éblouit à chaque passage. Le soir, ses yeux piquent et il a mal à la tête."
 ],
 "question": "Comment un simple éclairage peut-il me donner mal à la tête chaque soir ?",
 "zones": {
  "tristan": {
   "x": 47,
   "y": 52,
   "w": 10,
   "h": 33,
   "nom": "Tristan"
  },
  "tete": {
   "x": 54.5,
   "y": 39.5,
   "w": 5,
   "h": 9.5,
   "nom": "Penché, yeux plissés"
  },
  "carton": {
   "x": 58.5,
   "y": 43,
   "w": 6,
   "h": 9,
   "nom": "L’étiquette"
  },
  "tube2": {
   "x": 32,
   "y": 13,
   "w": 12,
   "h": 7,
   "nom": "Tube grillé"
  },
  "tube4": {
   "x": 67,
   "y": 8,
   "w": 12,
   "h": 7,
   "nom": "Tube grillé"
  },
  "lampe": {
   "x": 79,
   "y": 14,
   "w": 6,
   "h": 9,
   "nom": "La lampe nue"
  },
  "allee": {
   "x": 60,
   "y": 60,
   "w": 20,
   "h": 25,
   "nom": "L’allée sombre"
  },
  "tube1": {
   "x": 13,
   "y": 16,
   "w": 15,
   "h": 7,
   "nom": "Tube allumé"
  },
  "transpalette": {
   "x": 17,
   "y": 64,
   "w": 23,
   "h": 32,
   "nom": "Le transpalette"
  }
 },
 "ita": {
  "I": {
   "zone": "tristan",
   "txt": "Tristan, préparateur de commandes de 26 ans"
  },
  "T": {
   "zone": "carton",
   "txt": "Préparer les commandes en lisant les étiquettes des cartons"
  },
  "A": {
   "zone": "tete",
   "txt": "Il lit de petites étiquettes toute la journée, penché en avant, les yeux plissés"
  },
  "Ma": {
   "zone": "tube2",
   "txt": "Des cartons à petites étiquettes, des tubes grillés, une lampe nue"
  },
  "Mi": {
   "zone": "allee",
   "txt": "Une allée d’entrepôt mal éclairée, toute la journée"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur les trois éléments de l’éclairage qui gênent les yeux de Tristan.",
  "sources": [
   "tube2",
   "tube4",
   "lampe"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est l’éclairage insuffisant (deux tubes grillés) et la lampe nue qui éblouit.",
  "pieges": {
   "tube1": "Ce tube fonctionne : il éclaire bien.",
   "transpalette": "Le transpalette n’a rien à voir avec l’éclairage.",
   "tristan": "Tristan est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "L’éclairage insuffisant et la lampe nue éblouissante",
  "op": "Tristan",
  "sit": "Tristan lit de petites étiquettes toute la journée dans une allée mal éclairée",
  "evt": "Tristan force sur ses yeux pour lire, ébloui par la lampe à chaque passage",
  "dom": "Une fatigue visuelle : des yeux qui piquent et des maux de tête"
 },
 "padAnimation": "jours",
 "padJour": "des heures à forcer sur ses yeux…",
 "padFin": "Jour après jour, les yeux se fatiguent.",
 "effets": {
  "consigne": "**Choisir** pourquoi Tristan a mal à la tête le soir.",
  "options": [
   "Ses yeux se fatiguent à lire de petits détails sous un éclairage trop faible",
   "La lampe nue lui a abîmé les yeux pour toujours",
   "Il regarde trop les écrans le soir"
  ],
  "bonne": 0,
  "ok": "Oui. Un éclairage inadapté provoque une fatigue visuelle : yeux qui piquent, vision floue, maux de tête. Elle passe avec le repos. Une allée sombre favorise aussi les chutes et les heurts.",
  "ko": {
   "1": "La fatigue visuelle passe avec le repos : elle n’abîme pas les yeux pour toujours. Ici, Tristan force sur ses yeux toute la journée.",
   "2": "Ses maux de tête viennent du travail : il force sur ses yeux toute la journée sous un éclairage trop faible et éblouissant."
  }
 },
 "evaluer": {
  "aideGravite": "La fatigue visuelle passe avec le repos. Mais dans une allée mal éclairée, une chute ou un heurt contre un rayonnage peut entraîner un arrêt de travail : c’est ce dommage qu’on retient.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Tristan travaille toute la journée dans cette allée.",
  "gravite": 2,
  "proba": 4,
  "consGravite": "Une chute ou un heurt dans l’allée sombre peut entraîner un arrêt de travail : gravité 2.",
  "consProba": "Tristan est dans l’allée toute la journée (fréquente) et l’éclairage est mauvais depuis des semaines : probabilité 4.",
  "ok": "Gravité 2 × probabilité 4 : priorité 2. Il faut réduire ce risque, sans attendre que les tubes soient tous grillés."
 },
 "jaugePrevention": "Gêne pour les yeux",
 "mesures": {
  "sup": "Retirer du champ de vision de Tristan la lampe nue qui l’éblouit",
  "red": "Prévoir un éclairage de poste adapté à la lecture des petites étiquettes",
  "col": "Remplacer tout de suite les tubes grillés et entretenir l’éclairage de l’allée",
  "for": "Former l’équipe à signaler toute lampe grillée ou éblouissante"
 },
 "mesuresFixes": {
  "ind": "Aucun équipement de protection individuelle n’existe contre ce risque."
 },
 "priorite": {
  "consigne": "**Choisir** la mesure la plus efficace contre l’éblouissement de Tristan.",
  "options": [
   "Retirer la lampe nue du champ de vision de Tristan",
   "Faire des pauses pour reposer ses yeux",
   "Afficher une consigne sur l’éblouissement"
  ],
  "bonne": 0,
  "ok": "Oui : sans lampe nue dans son champ de vision, Tristan n’est plus ébloui. Supprimer le danger, c’est la mesure la plus efficace.",
  "ko": {
   "1": "Les pauses reposent les yeux, mais la lampe nue continue de l’éblouir.",
   "2": "Une consigne informe, mais la lampe nue reste dans son champ de vision."
  }
 },
 "reponse": "Tristan, tes yeux forcent toute la journée pour lire de petites étiquettes avec **deux tubes sur quatre grillés**, et la lampe nue t’éblouit. C’est une **fatigue visuelle**, qui donne mal à la tête. Te pencher pour lire fatigue aussi ton cou et ton dos. Il faut retirer la lampe nue de ton champ de vision, installer un éclairage adapté, remplacer tout de suite les tubes grillés, et signaler chaque lampe en panne.",
 "retenir": [
  "Un éclairage **insuffisant** ou **éblouissant** fatigue les yeux.",
  "La **fatigue visuelle** : yeux qui piquent, vision floue, maux de tête.",
  "Se pencher pour voir favorise les douleurs du cou et du dos (**TMS**).",
  "Une allée sombre favorise les **chutes** et les heurts.",
  "On adapte l’éclairage et on remplace vite les lampes grillées."
 ],
 "sources": "Sources : cours de PSE « Le risque lié à l’éclairage » (CAP, C4) ; INRS, dossier « Éclairage des locaux de travail » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro.",
 "slug": "eclairage",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/eclairage-1.jpg",
    "alt": "Une longue rampe lumineuse à LED suspendue",
    "nom": "Le luminaire adapté",
    "type": "col",
    "info": "Un éclairage suffisant et **entretenu** éclaire **toute l’allée**, sans zone d’ombre ni éblouissement."
   },
   {
    "img": "images/prev/eclairage-2.jpg",
    "alt": "Un appareil de mesure portatif avec un capteur de lumière rond",
    "nom": "Le luxmètre",
    "type": "org",
    "info": "Il **mesure l’éclairement** : on s’en sert pour vérifier régulièrement que le poste est assez éclairé."
   }
  ],
  "intrus": [
   "Le sonomètre"
  ],
  "formation": {
   "consigne": "**Choisir** l’unité qui mesure l’éclairement d’un poste de travail.",
   "options": [
    "Le lux",
    "Le décibel",
    "Le watt"
   ],
   "bonne": 0,
   "ok": "Oui : l’éclairement se mesure en **lux**, avec un luxmètre.",
   "ko": {
    "1": "Le décibel mesure le bruit, avec un sonomètre.",
    "2": "Le watt mesure la puissance d’une lampe, pas la lumière reçue au poste."
   }
  }
 },
 "image": "images/eclairage.jpg"
};
