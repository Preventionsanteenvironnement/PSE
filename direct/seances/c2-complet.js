/* [04/12/2026] Cours C2 complet, repris tel quel du cours de l’Atelier PSE (bibliothèque CAP), avec ses trois niveaux.
   Fichier fabriqué par scratchpad/c2/construire.py : ne pas réécrire le contenu à la main. */
(function (global) {
  'use strict';
  global.MapseDirect = global.MapseDirect || {};
  global.MapseDirect.seanceC2 = {
 "id": "cap-c2-complet",
 "titre": "Les enjeux de la santé et sécurité au travail — Enzo, aide-maçon (C2, tout le cours)",
 "theme": "Santé et sécurité au travail",
 "niveau": "CAP",
 "module": "C2",
 "duree": "3 séances",
 "activites": [
  {
   "id": "c2-1",
   "type": "etape",
   "titre": "S1 · Séance 1 : Les enjeux de la santé et sécurité au travail",
   "texte": "Objectif : Être capable d’identifier les enjeux de la santé et sécurité au travail."
  },
  {
   "id": "c2-2",
   "type": "etape",
   "titre": "S1 · La situation d’Enzo",
   "texte": "Enzo, 23 ans, est aide-maçon depuis trois mois dans une entreprise de construction. Mardi, vers 10 heures, sur un chantier, il porte un sac de ciment de 25 kg et glisse sur une planche mouillée : il tombe et se tord la cheville. Un collègue l’accompagne chez un médecin, qui constate une entorse et lui prescrit dix jours d’arrêt de travail. Pendant ce temps, l’entreprise doit trouver quelqu’un pour le remplacer sur le chantier. Enzo ne sait pas s’il doit prévenir son employeur, qui paiera ses soins, ni s’il perdra une partie de son salaire. Il se demande aussi comment éviter que cela recommence.",
   "image": "images/c2/enzo.webp",
   "imageAlt": "Illustration : Enzo, aide-maçon, porte un sac de ciment sur l’épaule et marche vers une planche mouillée, sur un chantier.",
   "credit": ""
  },
  {
   "id": "c2-3",
   "type": "tableau",
   "titre": "S1 · Question 1.1",
   "consigne": "À partir de la situation d’Enzo :\n**Identifier** les éléments de la situation en complétant le tableau.",
   "colonnes": [
    "Les éléments de la situation",
    "Réponses"
   ],
   "lignes": [
    [
     "Qui ?",
     {
      "attendu": "Enzo, 23 ans, aide-maçon depuis trois mois."
     }
    ],
    [
     "Quoi ?",
     {
      "attendu": "Une chute : il se tord la cheville."
     }
    ],
    [
     "Où ?",
     {
      "attendu": "Sur un chantier de l’entreprise de construction."
     }
    ],
    [
     "Quand ?",
     {
      "attendu": "Mardi, vers 10 heures, pendant son travail."
     }
    ],
    [
     "Comment ?",
     {
      "attendu": "Glissade sur une planche mouillée en portant un sac de ciment de 25 kg."
     }
    ],
    [
     "Quelles conséquences ?",
     {
      "attendu": "Une entorse et dix jours d’arrêt de travail."
     }
    ]
   ],
   "variantes": {
    "adapte": {
     "colonnes": [
      "Les éléments de la situation",
      "Réponses"
     ],
     "lignes": [
      [
       "Qui ?",
       "Enzo, 23 ans, aide-maçon depuis trois mois."
      ],
      [
       "Quoi ?",
       {
        "attendu": "Une chute : il se tord la cheville."
       }
      ],
      [
       "Où ?",
       {
        "attendu": "Sur un chantier de l’entreprise de construction."
       }
      ],
      [
       "Quand ?",
       {
        "attendu": "Mardi, vers 10 heures, pendant son travail."
       }
      ],
      [
       "Comment ?",
       {
        "attendu": "Glissade sur une planche mouillée en portant un sac de ciment de 25 kg."
       }
      ],
      [
       "Quelles conséquences ?",
       {
        "attendu": "Une entorse et dix jours d’arrêt de travail."
       }
      ]
     ]
    },
    "essentiel": {
     "colonnes": [
      "Les éléments de la situation",
      "Réponses"
     ],
     "lignes": [
      [
       "Qui ?",
       "Enzo, 23 ans, aide-maçon depuis trois mois."
      ],
      [
       "Quoi ?",
       {
        "options": [
         "Une chute : il se tord la cheville.",
         "Une coupure à la main."
        ],
        "bonne": "Une chute : il se tord la cheville."
       }
      ],
      [
       "Où ?",
       "Sur un chantier de l’entreprise de construction."
      ],
      [
       "Quand ?",
       {
        "options": [
         "Le dimanche, pendant un match de football.",
         "Mardi, vers 10 heures, pendant son travail."
        ],
        "bonne": "Mardi, vers 10 heures, pendant son travail."
       }
      ],
      [
       "Comment ?",
       "Il glisse sur une planche mouillée en portant un sac de ciment de 25 kg."
      ],
      [
       "Quelles conséquences ?",
       {
        "options": [
         "Une entorse et dix jours d’arrêt de travail.",
         "Aucune blessure."
        ],
        "bonne": "Une entorse et dix jours d’arrêt de travail."
       }
      ]
     ]
    }
   },
   "competence": "C2"
  },
  {
   "id": "c2-4",
   "type": "qcm",
   "titre": "S1 · Question 1.2",
   "consigne": "À partir de la situation d’Enzo :\n**Identifier** le problème posé dans la situation en cochant la proposition exacte.",
   "question": "Le problème d’Enzo est le suivant :",
   "choix": [
    "Enzo a un accident pendant son travail : il ne connaît ni les démarches à faire, ni ses droits, ni la façon d’éviter un nouvel accident.",
    "Enzo ne sait pas comment porter un sac de ciment sur un chantier.",
    "Enzo veut quitter son entreprise de construction pour un autre métier."
   ],
   "bonne": 0,
   "competence": "C2"
  },
  {
   "id": "c2-5",
   "type": "etape",
   "titre": "S1 · DOC. 1 — Les accidents du travail et les maladies professionnelles en 2024",
   "image": "images/c2/doc1-chiffres-2024.webp",
   "imageAlt": "Infographie « Les accidents du travail et les maladies professionnelles en 2024 ». 549 614 accidents du travail ; 94 654 accidents de trajet ; 50 598 maladies professionnelles reconnues ; 764 décès par accident du travail. 20,8 millions de salariés du régime général ; 79 millions de journées de travail perdues. Les deux premières causes des accidents du travail, sur une échelle de 0 à 100 % : les manutentions manuelles, environ 50 % ; les chutes de plain-pied et de hauteur, environ 30 %. Les troubles musculosquelettiques représentent 44 723 des 50 598 maladies professionnelles. Indemnités journalières versées pour les accidents du travail et les maladies professionnelles : 4,9 milliards d’euros.",
   "audio": "Infographie « Les accidents du travail et les maladies professionnelles en 2024 ». 549 614 accidents du travail ; 94 654 accidents de trajet ; 50 598 maladies professionnelles reconnues ; 764 décès par accident du travail. 20,8 millions de salariés du régime général ; 79 millions de journées de travail perdues. Les deux premières causes des accidents du travail, sur une échelle de 0 à 100 % : les manutentions manuelles, environ 50 % ; les chutes de plain-pied et de hauteur, environ 30 %. Les troubles musculosquelettiques représentent 44 723 des 50 598 maladies professionnelles. Indemnités journalières versées pour les accidents du travail et les maladies professionnelles : 4,9 milliards d’euros.",
   "credit": "",
   "grande": true,
   "source": "Source : Assurance Maladie, L’Essentiel 2024."
  },
  {
   "id": "c2-6",
   "type": "courte",
   "titre": "S1 · Question 2.1",
   "consigne": "À partir du document 1 :",
   "question": "**Relever** le nombre d’accidents du travail et le nombre de maladies professionnelles.",
   "attendu": "– Accidents du travail : 549 614.\n– Maladies professionnelles : 50 598.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir du document 1 :\n**Relever** le nombre d’accidents du travail et le nombre de maladies professionnelles.",
     "trous": "– Accidents du travail : [[549 614]].\n– Maladies professionnelles : [[50 598]].",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir du document 1 :\n**Compléter** avec les chiffres du document.",
     "trous": "En 2024 : [[549 614]] accidents du travail et [[50 598]] maladies professionnelles.",
     "banque": [
      "549 614",
      "50 598"
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-7",
   "type": "courte",
   "titre": "S1 · Question 2.2",
   "consigne": "À partir du document 1 :",
   "question": "**Citer** les deux premières causes des accidents du travail.",
   "attendu": "– Les manutentions manuelles.\n– Les chutes de plain-pied et de hauteur.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir du document 1 :\n**Citer** les deux premières causes des accidents du travail.",
     "trous": "– Les [[manutentions]] manuelles.\n– Les [[chutes]] de plain-pied et de hauteur.",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "cocher",
     "consigne": "À partir du document 1 :\n**Identifier** les deux premières causes des accidents du travail, en les cochant.",
     "items": [
      {
       "texte": "Les manutentions manuelles",
       "juste": true
      },
      {
       "texte": "Le bruit",
       "juste": false
      },
      {
       "texte": "Les chutes de plain-pied et de hauteur",
       "juste": true
      },
      {
       "texte": "Le travail sur écran",
       "juste": false
      }
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-8",
   "type": "etape",
   "titre": "S1 · DOC. 2 — Les enjeux de la santé et sécurité au travail",
   "texte": "1. La **santé et sécurité au travail** cherche à éviter les **accidents du travail** et les **maladies professionnelles**.\n2. Les **enjeux humains** concernent la santé de la personne : la **douleur**, la **blessure**, le **handicap**, parfois le **décès**.\n3. Les **enjeux socio-économiques** concernent l’argent et l’organisation du travail :\n– pour le salarié : une **perte de salaire**, parfois la perte de son emploi ;\n– pour l’entreprise : le salarié **absent** à remplacer, un travail désorganisé, des **coûts** ;\n– pour la société : les soins et les **indemnités** payés par l’Assurance Maladie.",
   "source": "D’après l’Assurance Maladie, L’Essentiel 2024."
  },
  {
   "id": "c2-9",
   "type": "classer",
   "titre": "S1 · Question 3.1",
   "consigne": "À partir du document 2 :\n**Classer** chaque conséquence d’un accident du travail en écrivant sa catégorie dans le tableau.",
   "cases": [
    {
     "id": "c0",
     "nom": "Enjeu humain"
    },
    {
     "id": "c1",
     "nom": "Enjeu socio-économique"
    }
   ],
   "items": [
    {
     "id": "e0",
     "texte": "Une douleur au dos",
     "case": "c0"
    },
    {
     "id": "e1",
     "texte": "Une perte de salaire",
     "case": "c1"
    },
    {
     "id": "e2",
     "texte": "Le remplacement du salarié absent",
     "case": "c1"
    },
    {
     "id": "e3",
     "texte": "Un handicap",
     "case": "c0"
    },
    {
     "id": "e4",
     "texte": "Des indemnités payées par l’Assurance Maladie",
     "case": "c1"
    },
    {
     "id": "e5",
     "texte": "Une fracture",
     "case": "c0"
    }
   ],
   "variantes": {
    "adapte": {
     "indice": "Se demander : la conséquence touche-t-elle la santé, ou l’argent et l’organisation ?"
    },
    "essentiel": {
     "indice": "Une blessure ou une douleur touche la santé : c’est un enjeu humain."
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-10",
   "type": "courte",
   "titre": "S1 · Question 3.2",
   "consigne": "À partir du document 2 :",
   "question": "**Expliquer** l’intérêt de la prévention des accidents du travail pour une entreprise.",
   "attendu": "Moins d’accidents, c’est moins de salariés absents à remplacer, un travail mieux organisé et moins de coûts pour l’entreprise.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir du document 2 :\n**Expliquer** l’intérêt de la prévention des accidents du travail pour une entreprise.",
     "trous": "Moins d’accidents, c’est moins de salariés [[absents]] à remplacer et moins de [[coûts]] pour l’entreprise.",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir du document 2 :\n**Expliquer** l’intérêt de la prévention des accidents pour l’entreprise.",
     "trous": "Moins d’accidents, c’est moins d’[[absences]] à remplacer et moins de [[coûts]] pour l’entreprise.",
     "banque": [
      "absences",
      "coûts",
      "blessures."
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C3"
  },
  {
   "id": "c2-11",
   "type": "courte",
   "titre": "S1 · Question 4.1",
   "consigne": "À partir de la situation d’Enzo et du document 2 :",
   "question": "**Indiquer** une conséquence humaine et une conséquence socio-économique de l’accident d’Enzo.",
   "attendu": "Conséquence humaine : une entorse de la cheville, avec de la douleur.\nConséquence socio-économique : dix jours d’absence ; l’entreprise doit le remplacer sur le chantier.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir de la situation d’Enzo et du document 2 :\n**Indiquer** une conséquence humaine et une conséquence socio-économique de l’accident d’Enzo.",
     "trous": "Conséquence humaine : une [[entorse]] de la cheville.\nConséquence socio-économique : dix jours d’absence ; l’entreprise doit le [[remplacer]].",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir de la situation d’Enzo et du document 2 :\n**Compléter**.",
     "trous": "Conséquence humaine : une [[entorse]] de la cheville.\nConséquence socio-économique : l’entreprise doit le [[remplacer]] sur le chantier.",
     "banque": [
      "entorse",
      "remplacer",
      "soigner."
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C3"
  },
  {
   "id": "c2-12",
   "titre": "S1 · Je vérifie mes acquis (1/5)",
   "type": "qcm",
   "question": "En 2024, la première cause des accidents du travail est :",
   "choix": [
    "le bruit",
    "les manutentions manuelles",
    "le travail sur écran"
   ],
   "bonne": 1
  },
  {
   "id": "c2-13",
   "titre": "S1 · Je vérifie mes acquis (2/5)",
   "type": "qcm",
   "question": "Une perte de salaire est un enjeu humain.",
   "choix": [
    "Vrai",
    "Faux"
   ],
   "bonne": 1
  },
  {
   "id": "c2-14",
   "titre": "S1 · Je vérifie mes acquis (3/5)",
   "type": "qcm",
   "question": "Un handicap après un accident est un enjeu :",
   "choix": [
    "humain",
    "socio-économique",
    "réglementaire"
   ],
   "bonne": 0
  },
  {
   "id": "c2-15",
   "titre": "S1 · Je vérifie mes acquis (4/5)",
   "type": "trous",
   "trous": "Le remplacement d’un salarié absent est un enjeu [[socio-économique]] .",
   "variantes": {
    "essentiel": {
     "type": "qcm",
     "question": "Le remplacement d’un salarié absent est un enjeu …………… .",
     "choix": [
      "humain",
      "socio-économique",
      "médical"
     ],
     "bonne": 1,
     "trous": null
    }
   }
  },
  {
   "id": "c2-16",
   "titre": "S1 · Je vérifie mes acquis (5/5)",
   "type": "trous",
   "trous": "Les chiffres qui mesurent les accidents du travail s’appellent des [[statistiques]] .",
   "variantes": {
    "essentiel": {
     "type": "qcm",
     "question": "Les chiffres qui mesurent les accidents du travail s’appellent des …………… .",
     "choix": [
      "lésions",
      "statistiques",
      "consignes"
     ],
     "bonne": 1,
     "trous": null
    }
   }
  },
  {
   "id": "c2-17",
   "type": "etape",
   "titre": "S1 · Je vérifie mes acquis : mon bilan",
   "points": [
    "🔴 0 à 2 réponses exactes sur 5 : reprendre les documents « Les accidents du travail et les maladies professionnelles en 2024 » et « Les enjeux de la santé et sécurité au travail ».",
    "🟠 3 réponses exactes sur 5 : revoir le document « Les enjeux de la santé et sécurité au travail ».",
    "🟢 4 ou 5 réponses exactes sur 5 : les enjeux de la santé et sécurité au travail sont identifiés."
   ]
  },
  {
   "id": "c2-18",
   "type": "etape",
   "titre": "S2 · Séance 2 : Accident du travail et maladie professionnelle",
   "texte": "Objectif : Être capable de différencier accident du travail et maladie professionnelle."
  },
  {
   "id": "c2-19",
   "type": "etape",
   "titre": "S2 · Rappel : la situation d’Enzo",
   "texte": "Enzo, 23 ans, est aide-maçon depuis trois mois dans une entreprise de construction. Mardi, vers 10 heures, sur un chantier, il porte un sac de ciment de 25 kg et glisse sur une planche mouillée : il tombe et se tord la cheville. Un collègue l’accompagne chez un médecin, qui constate une entorse et lui prescrit dix jours d’arrêt de travail. Pendant ce temps, l’entreprise doit trouver quelqu’un pour le remplacer sur le chantier. Enzo ne sait pas s’il doit prévenir son employeur, qui paiera ses soins, ni s’il perdra une partie de son salaire. Il se demande aussi comment éviter que cela recommence.",
   "image": "images/c2/enzo.webp",
   "imageAlt": "Illustration : Enzo, aide-maçon, porte un sac de ciment sur l’épaule et marche vers une planche mouillée, sur un chantier.",
   "credit": ""
  },
  {
   "id": "c2-20",
   "type": "etape",
   "titre": "S2 · DOC. 3 — Accident du travail, accident de trajet, accident de droit commun",
   "texte": "1. Un **accident du travail** arrive à un **salarié**, par le fait ou à l’occasion de son **travail**. C’est un **événement soudain**, qui provoque une **lésion** : une blessure du corps ou une atteinte psychique (une atteinte à la santé mentale).\n2. Un **accident de trajet** arrive sur le **trajet habituel** entre le domicile et le lieu de travail, ou entre le lieu de travail et le lieu du repas, sans **détour** pour un motif personnel ; un détour pour un besoin de la vie courante ou un covoiturage régulier reste permis.\n3. Un **accident de droit commun** n’a pas de lien avec le travail ni avec le trajet : par exemple, une chute pendant un match de football le dimanche.",
   "image": "images/c2/doc3-trajets.webp",
   "imageAlt": "Illustration « Les trajets protégés » : sur une même rue, le domicile, le lieu de travail et le lieu habituel du repas. Une double flèche « Trajet habituel » relie le domicile au lieu de travail, une autre relie le lieu de travail au lieu habituel du repas. Un salarié marche entre son domicile et son lieu de travail.",
   "audio": "Illustration « Les trajets protégés » : sur une même rue, le domicile, le lieu de travail et le lieu habituel du repas. Une double flèche « Trajet habituel » relie le domicile au lieu de travail, une autre relie le lieu de travail au lieu habituel du repas. Un salarié marche entre son domicile et son lieu de travail.",
   "credit": "",
   "grande": true,
   "source": "Code de la sécurité sociale, articles L. 411-1 et L. 411-2."
  },
  {
   "id": "c2-21",
   "type": "cocher",
   "titre": "S2 · Question 1.1",
   "consigne": "À partir du document 3 :\n**Cocher** les quatre critères d’un accident du travail.",
   "items": [
    {
     "texte": "La victime est salariée",
     "juste": true
    },
    {
     "texte": "La victime a plus de 25 ans",
     "juste": false
    },
    {
     "texte": "L’événement est soudain",
     "juste": true
    },
    {
     "texte": "L’événement arrive par le fait ou à l’occasion du travail",
     "juste": true
    },
    {
     "texte": "La victime est hospitalisée",
     "juste": false
    },
    {
     "texte": "L’événement provoque une lésion",
     "juste": true
    }
   ],
   "competence": "C1"
  },
  {
   "id": "c2-22",
   "type": "classer",
   "titre": "S2 · Question 1.2",
   "consigne": "À partir du document 3 :\n**Identifier** la catégorie de chaque accident, en l’écrivant dans le tableau.",
   "cases": [
    {
     "id": "c0",
     "nom": "Accident du travail"
    },
    {
     "id": "c1",
     "nom": "Accident de trajet"
    },
    {
     "id": "c2",
     "nom": "Accident de droit commun"
    }
   ],
   "items": [
    {
     "id": "e0",
     "texte": "Une serveuse se brûle avec une casserole pendant le service.",
     "case": "c0"
    },
    {
     "id": "e1",
     "texte": "Un cuisinier glisse sur le trottoir en allant de chez lui au restaurant.",
     "case": "c1"
    },
    {
     "id": "e2",
     "texte": "Un mécanicien se tord la cheville pendant un match de football, le dimanche.",
     "case": "c2"
    },
    {
     "id": "e3",
     "texte": "Une coiffeuse se coupe avec ses ciseaux en coupant les cheveux d’une cliente.",
     "case": "c0"
    },
    {
     "id": "e4",
     "texte": "Un livreur salarié tombe de vélo pendant un détour personnel, pour rendre visite à un ami.",
     "case": "c2"
    }
   ],
   "variantes": {
    "adapte": {
     "indice": "Pour chaque accident, chercher s’il arrive pendant le travail, sur le trajet habituel, ou en dehors des deux."
    },
    "essentiel": {
     "indice": "Un accident pendant un loisir ou pendant un détour personnel est un accident de droit commun."
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-23",
   "type": "etape",
   "titre": "S2 · DOC. 4 — La maladie professionnelle",
   "texte": "1. Une **maladie professionnelle** est la conséquence d’une **exposition** à un risque pendant le travail habituel.\n2. Le plus souvent, cette exposition est **chronique** : elle se répète ou elle dure pendant des mois ou des années. La maladie apparaît alors **lentement**, parfois après la fin de l’activité.\n3. Quand une maladie figure dans un **tableau de maladies professionnelles** et que les conditions du tableau sont remplies, elle est reconnue comme maladie professionnelle sans autre preuve à apporter. Les autres maladies peuvent être étudiées au cas par cas par la caisse.\n4. Le tableau ci-dessous est simplifié : la caisse vérifie aussi le diagnostic précis et le délai de prise en charge.\n**Exemple.** Un déménageur porte des meubles et des cartons lourds depuis douze ans. Son médecin constate une sciatique par hernie discale et la relie au port répété de charges.",
   "image": "images/c2/doc4-demenageur.webp",
   "imageAlt": "Illustration : un déménageur se redresse avec difficulté, la main sur le bas du dos, devant son camion de déménagement.",
   "audio": "Illustration : un déménageur se redresse avec difficulté, la main sur le bas du dos, devant son camion de déménagement.",
   "credit": "",
   "source": "D’après l’INRS, tableau n° 98 du régime général.",
   "tableau": [
    [
     "Tableau n° 98 (simplifié)",
     "Ce que dit le tableau"
    ],
    [
     "La maladie",
     "Une sciatique par hernie discale : un mal de dos avec une douleur qui descend dans la jambe."
    ],
    [
     "Les travaux qui peuvent la provoquer",
     "La manutention manuelle habituelle de charges lourdes, par exemple dans le bâtiment, le déménagement ou le ramassage des ordures."
    ],
    [
     "La durée d’exposition",
     "Au moins 5 ans."
    ]
   ]
  },
  {
   "id": "c2-24",
   "type": "courte",
   "titre": "S2 · Question 2.1",
   "consigne": "À partir des documents 3 et 4 :",
   "question": "**Expliquer** pourquoi le mal de dos du déménageur donné en exemple est une maladie professionnelle et non un accident du travail.",
   "attendu": "Son mal de dos ne vient pas d’un événement soudain : il est dû à une exposition chronique, le port répété de charges lourdes pendant des années.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir des documents 3 et 4 :\n**Expliquer** pourquoi le mal de dos du déménageur donné en exemple est une maladie professionnelle et non un accident du travail.",
     "trous": "Son mal de dos ne vient pas d’un événement [[soudain]] : il est dû à une exposition [[chronique]], le port répété de charges lourdes pendant des années.",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir des documents 3 et 4 :\n**Expliquer** pourquoi le mal de dos du déménageur est une maladie professionnelle.",
     "trous": "Son mal de dos ne vient pas d’un événement [[soudain]] : il est dû au port [[répété]] de charges lourdes pendant des années, une exposition [[chronique]] .",
     "banque": [
      "soudain",
      "répété",
      "chronique",
      "rapide."
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C3"
  },
  {
   "id": "c2-25",
   "type": "tableau",
   "titre": "S2 · Question 2.2",
   "consigne": "À partir des documents 3 et 4 :\n**Indiquer** si la maladie du déménageur remplit chaque condition du tableau des maladies professionnelles, en complétant le tableau.",
   "colonnes": [
    "La condition du tableau",
    "Dans le cas du déménageur",
    "Condition remplie ou non remplie ?"
   ],
   "lignes": [
    [
     "La maladie",
     {
      "attendu": "Sciatique par hernie discale : inscrite au tableau"
     },
     {
      "attendu": "Remplie."
     }
    ],
    [
     "Les travaux",
     {
      "attendu": "Port de charges lourdes dans le déménagement : travaux inscrits au tableau"
     },
     {
      "attendu": "Remplie."
     }
    ],
    [
     "La durée d’exposition",
     {
      "attendu": "Douze ans, soit plus de 5 ans."
     },
     {
      "attendu": "Remplie."
     }
    ]
   ],
   "variantes": {
    "adapte": {
     "colonnes": [
      "La condition du tableau",
      "Dans le cas du déménageur",
      "Condition remplie ou non remplie ?"
     ],
     "lignes": [
      [
       "La maladie",
       "Sciatique par hernie discale : inscrite au tableau",
       "Remplie."
      ],
      [
       "Les travaux",
       {
        "attendu": "Port de charges lourdes dans le déménagement : travaux inscrits au tableau"
       },
       {
        "attendu": "Remplie."
       }
      ],
      [
       "La durée d’exposition",
       {
        "attendu": "Douze ans, soit plus de 5 ans."
       },
       {
        "attendu": "Remplie."
       }
      ]
     ]
    },
    "essentiel": {
     "colonnes": [
      "La condition du tableau",
      "Dans le cas du déménageur",
      "Condition remplie ou non remplie ?"
     ],
     "lignes": [
      [
       "La maladie",
       "Sciatique par hernie discale : inscrite au tableau",
       "Remplie."
      ],
      [
       "Les travaux",
       "Port de charges lourdes dans le déménagement : travaux inscrits au tableau",
       {
        "options": [
         "Remplie.",
         "Non remplie."
        ],
        "bonne": "Remplie."
       }
      ],
      [
       "La durée d’exposition",
       {
        "options": [
         "Douze ans, soit plus de 5 ans.",
         "Deux ans, soit moins de 5 ans."
        ],
        "bonne": "Douze ans, soit plus de 5 ans."
       },
       {
        "options": [
         "Remplie.",
         "Non remplie."
        ],
        "bonne": "Remplie."
       }
      ]
     ]
    }
   },
   "competence": "C2"
  },
  {
   "id": "c2-26",
   "type": "tableau",
   "titre": "S2 · Question 3.1",
   "consigne": "À partir de la situation d’Enzo et du document 3 :\n**Indiquer** si la chute d’Enzo remplit chaque critère de l’accident du travail, en complétant le tableau.",
   "colonnes": [
    "Le critère de l’accident du travail",
    "Dans la situation d’Enzo"
   ],
   "lignes": [
    [
     "La victime est salariée.",
     {
      "attendu": "Enzo est aide-maçon dans une entreprise de construction."
     }
    ],
    [
     "L’événement est soudain.",
     {
      "attendu": "Il glisse et tombe."
     }
    ],
    [
     "L’événement arrive par le fait ou à l’occasion du travail.",
     {
      "attendu": "Sur le chantier, pendant son travail, en portant un sac de ciment."
     }
    ],
    [
     "L’événement provoque une lésion.",
     {
      "attendu": "Une entorse de la cheville."
     }
    ]
   ],
   "variantes": {
    "adapte": {
     "colonnes": [
      "Le critère de l’accident du travail",
      "Dans la situation d’Enzo"
     ],
     "lignes": [
      [
       "La victime est salariée.",
       "Enzo est aide-maçon dans une entreprise de construction."
      ],
      [
       "L’événement est soudain.",
       {
        "attendu": "Il glisse et tombe."
       }
      ],
      [
       "L’événement arrive par le fait ou à l’occasion du travail.",
       {
        "attendu": "Sur le chantier, pendant son travail, en portant un sac de ciment."
       }
      ],
      [
       "L’événement provoque une lésion.",
       {
        "attendu": "Une entorse de la cheville."
       }
      ]
     ]
    },
    "essentiel": {
     "colonnes": [
      "Le critère de l’accident du travail",
      "Dans la situation d’Enzo"
     ],
     "lignes": [
      [
       "La victime est salariée.",
       "Enzo est aide-maçon dans une entreprise de construction."
      ],
      [
       "L’événement est soudain.",
       {
        "options": [
         "Il glisse et tombe.",
         "Il a mal au dos depuis des années."
        ],
        "bonne": "Il glisse et tombe."
       }
      ],
      [
       "L’événement arrive par le fait ou à l’occasion du travail.",
       "Sur le chantier, pendant son travail, en portant un sac de ciment."
      ],
      [
       "L’événement provoque une lésion.",
       {
        "options": [
         "Aucune blessure.",
         "Une entorse de la cheville."
        ],
        "bonne": "Une entorse de la cheville."
       }
      ]
     ]
    }
   },
   "competence": "C2"
  },
  {
   "id": "c2-27",
   "titre": "S2 · Je vérifie mes acquis (1/5)",
   "type": "qcm",
   "question": "Un accident du travail est un événement :",
   "choix": [
    "lent",
    "soudain",
    "prévu"
   ],
   "bonne": 1
  },
  {
   "id": "c2-28",
   "titre": "S2 · Je vérifie mes acquis (2/5)",
   "type": "qcm",
   "question": "Une chute avec une blessure sur un chantier, pendant le travail, est un accident du travail.",
   "choix": [
    "Vrai",
    "Faux"
   ],
   "bonne": 0
  },
  {
   "id": "c2-29",
   "titre": "S2 · Je vérifie mes acquis (3/5)",
   "type": "qcm",
   "question": "Une exposition qui se répète pendant des années est :",
   "choix": [
    "soudaine",
    "occasionnelle",
    "chronique"
   ],
   "bonne": 2
  },
  {
   "id": "c2-30",
   "titre": "S2 · Je vérifie mes acquis (4/5)",
   "type": "trous",
   "trous": "Une blessure du corps s’appelle une [[lésion]] .",
   "variantes": {
    "essentiel": {
     "type": "qcm",
     "question": "Une blessure du corps s’appelle une …………… .",
     "choix": [
      "lésion",
      "exposition",
      "indemnité"
     ],
     "bonne": 0,
     "trous": null
    }
   }
  },
  {
   "id": "c2-31",
   "titre": "S2 · Je vérifie mes acquis (5/5)",
   "type": "trous",
   "trous": "Une maladie due à une exposition au travail est une maladie [[professionnelle]] .",
   "variantes": {
    "essentiel": {
     "type": "qcm",
     "question": "Une maladie due à une exposition au travail est une maladie …………… .",
     "choix": [
      "contagieuse",
      "professionnelle",
      "soudaine"
     ],
     "bonne": 1,
     "trous": null
    }
   }
  },
  {
   "id": "c2-32",
   "type": "etape",
   "titre": "S2 · Je vérifie mes acquis : mon bilan",
   "points": [
    "🔴 0 à 2 réponses exactes sur 5 : reprendre les documents « Accident du travail, accident de trajet, accident de droit commun » et « La maladie professionnelle ».",
    "🟠 3 réponses exactes sur 5 : revoir le document « La maladie professionnelle ».",
    "🟢 4 ou 5 réponses exactes sur 5 : accident du travail et maladie professionnelle sont différenciés."
   ]
  },
  {
   "id": "c2-33",
   "type": "etape",
   "titre": "S3 · Séance 3 : Réglementation et démarches",
   "texte": "Objectif : Être capable de décrire les démarches en cas d’accident du travail."
  },
  {
   "id": "c2-34",
   "type": "etape",
   "titre": "S3 · Rappel : la situation d’Enzo",
   "texte": "Enzo, 23 ans, est aide-maçon depuis trois mois dans une entreprise de construction. Mardi, vers 10 heures, sur un chantier, il porte un sac de ciment de 25 kg et glisse sur une planche mouillée : il tombe et se tord la cheville. Un collègue l’accompagne chez un médecin, qui constate une entorse et lui prescrit dix jours d’arrêt de travail. Pendant ce temps, l’entreprise doit trouver quelqu’un pour le remplacer sur le chantier. Enzo ne sait pas s’il doit prévenir son employeur, qui paiera ses soins, ni s’il perdra une partie de son salaire. Il se demande aussi comment éviter que cela recommence.",
   "image": "images/c2/enzo.webp",
   "imageAlt": "Illustration : Enzo, aide-maçon, porte un sac de ciment sur l’épaule et marche vers une planche mouillée, sur un chantier.",
   "credit": ""
  },
  {
   "id": "c2-35",
   "type": "etape",
   "titre": "S3 · DOC. 5 — Le cadre réglementaire : obligations et droits",
   "texte": "1. Le **Code du travail** fixe le **cadre réglementaire** de la santé et de la sécurité au travail.\n2. L’**employeur** est **responsable** de la sécurité de ses salariés : il prend les mesures pour assurer leur sécurité et protéger leur santé, par des actions de **prévention**, d’**information** et de **formation**.\n3. Le **salarié** prend soin de sa **sécurité** et de sa santé, et de celles des autres personnes concernées par son travail, selon sa formation et les **consignes** de l’employeur.\n4. Le salarié a un **droit d’alerte** et un **droit de retrait** : s’il pense, pour un motif raisonnable, qu’une situation présente un **danger grave et imminent**, il prévient l’employeur et peut s’en retirer, sans sanction, à condition de ne pas mettre d’autres personnes en danger.",
   "source": "Code du travail, articles L. 4121-1, L. 4122-1 et L. 4131-1."
  },
  {
   "id": "c2-36",
   "type": "classer",
   "titre": "S3 · Question 1.1",
   "consigne": "À partir du document 5 :\n**Classer** chaque action selon la personne qui doit la faire, en écrivant la catégorie dans le tableau.",
   "cases": [
    {
     "id": "c0",
     "nom": "L’employeur"
    },
    {
     "id": "c1",
     "nom": "Le salarié"
    }
   ],
   "items": [
    {
     "id": "e0",
     "texte": "Former les salariés à la sécurité",
     "case": "c0"
    },
    {
     "id": "e1",
     "texte": "Respecter les consignes de sécurité",
     "case": "c1"
    },
    {
     "id": "e2",
     "texte": "Prendre soin de la sécurité des autres personnes",
     "case": "c1"
    },
    {
     "id": "e3",
     "texte": "Prendre les mesures pour protéger la santé des salariés",
     "case": "c0"
    },
    {
     "id": "e4",
     "texte": "Informer les salariés sur les risques",
     "case": "c0"
    },
    {
     "id": "e5",
     "texte": "Prévenir l’employeur d’un danger grave et imminent",
     "case": "c1"
    }
   ],
   "variantes": {
    "adapte": {
     "indice": "Chercher dans le document ce que fait l’employeur (point 2) et ce que fait le salarié (points 3 et 4)."
    },
    "essentiel": {
     "indice": "Former et informer : c’est le rôle de celui qui dirige l’entreprise."
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-37",
   "type": "etape",
   "titre": "S3 · DOC. 6 — Le nouvel embauché et le jeune travailleur",
   "texte": "1. Tout **nouvel embauché** reçoit une **formation** pratique à la **sécurité** : les risques de son poste, les **consignes**, les **équipements de protection** et la conduite à tenir en cas d’accident.\n2. Un **jeune travailleur** a moins de **18 ans**.\n3. Certains travaux sont **interdits** aux jeunes travailleurs, car ils sont trop dangereux : ils restent toujours interdits.\n4. D’autres travaux sont **réglementés**, par exemple utiliser certaines machines ou monter un échafaudage. Un jeune de 15 à moins de 18 ans en formation professionnelle peut les faire seulement si l’employeur a déclaré une **dérogation**, a évalué les risques, le forme et l’**encadre**, et si un **avis médical** l’y autorise.",
   "image": "images/c2/doc6-nouvel-embauche.webp",
   "imageAlt": "Illustration : une responsable accueille un nouvel employé dans la réserve d’un supermarché, lui remet des gants et lui montre les pictogrammes de sécurité.",
   "audio": "Illustration : une responsable accueille un nouvel employé dans la réserve d’un supermarché, lui remet des gants et lui montre les pictogrammes de sécurité.",
   "credit": "",
   "source": "D’après le Code du travail, article L. 4141-2, et Service-Public."
  },
  {
   "id": "c2-38",
   "type": "courte",
   "titre": "S3 · Question 2.1",
   "consigne": "À partir du document 6 :",
   "question": "**Relever** trois éléments de la formation à la sécurité d’un nouvel embauché.",
   "attendu": "Trois éléments parmi :\n– les risques de son poste ;\n– les consignes ;\n– les équipements de protection ;\n– la conduite à tenir en cas d’accident.",
   "lignes": 4,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir du document 6 :\n**Relever** trois éléments de la formation à la sécurité d’un nouvel embauché.",
     "trous": "– Les [[risques]] de son poste.\n– Les [[consignes]].\n– Les [[équipements]] de protection.",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "cocher",
     "consigne": "À partir du document 6 :\n**Sélectionner** les éléments de la formation à la sécurité d’un nouvel embauché.",
     "items": [
      {
       "texte": "Les risques de son poste",
       "juste": true
      },
      {
       "texte": "Le prix des matériaux",
       "juste": false
      },
      {
       "texte": "Les consignes",
       "juste": true
      },
      {
       "texte": "Les équipements de protection",
       "juste": true
      },
      {
       "texte": "Les horaires des autres entreprises",
       "juste": false
      },
      {
       "texte": "La conduite à tenir en cas d’accident",
       "juste": true
      }
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-39",
   "type": "cocher",
   "titre": "S3 · Question 2.2",
   "consigne": "À partir du document 6 :\n**Cocher** les quatre conditions qui permettent à un jeune en formation de faire un travail réglementé.",
   "items": [
    {
     "texte": "L’employeur a déclaré une dérogation",
     "juste": true
    },
    {
     "texte": "Le jeune a l’accord de ses amis",
     "juste": false
    },
    {
     "texte": "L’employeur a évalué les risques",
     "juste": true
    },
    {
     "texte": "L’employeur forme et encadre le jeune",
     "juste": true
    },
    {
     "texte": "Le jeune reçoit un salaire plus élevé",
     "juste": false
    },
    {
     "texte": "Un avis médical l’y autorise",
     "juste": true
    }
   ],
   "competence": "C1"
  },
  {
   "id": "c2-40",
   "type": "courte",
   "titre": "S3 · Question 2.3",
   "consigne": "À partir du document 6 :",
   "question": "**Établir le lien** entre la formation à la sécurité d’un nouvel embauché et la prévention des accidents.",
   "attendu": "Formé, le nouvel embauché connaît les risques de son poste et les consignes : il les applique et risque moins d’avoir un accident.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir du document 6 :\n**Établir le lien** entre la formation à la sécurité d’un nouvel embauché et la prévention des accidents.",
     "trous": "Formé, le nouvel embauché connaît les [[risques]] de son poste et les consignes : il les applique et risque moins d’avoir un [[accident]].",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir du document 6 :\n**Établir le lien** entre la formation à la sécurité et la prévention des accidents.",
     "trous": "Formé, le nouvel embauché connaît les [[risques]] de son poste et les consignes : il risque moins d’avoir des [[accidents]] .",
     "banque": [
      "risques",
      "accidents",
      "salaires."
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C3"
  },
  {
   "id": "c2-41",
   "type": "etape",
   "titre": "S3 · DOC. 7 — Déclarer un accident du travail",
   "texte": "Dès qu’il est informé, l’employeur déclare l’accident dans les 48 heures. Ce délai ne compte ni les dimanches ni les jours fériés.",
   "image": "images/c2/doc7-declarer.webp",
   "imageAlt": "Schéma « Déclarer un accident du travail ». Le salarié informe son employeur dans la journée, au plus tard dans les 24 heures, et consulte un médecin. Deux branches en parallèle : le médecin constate les lésions, établit le certificat médical initial et l’envoie à la CPAM ; l’employeur, dès qu’il est informé, déclare l’accident à la CPAM (ou à la MSA) dans les 48 heures, hors dimanches et jours fériés, remet la feuille d’accident au salarié et envoie une attestation de salaire. La CPAM (ou la MSA) reçoit la déclaration et le certificat. La feuille d’accident : le salarié la présente au médecin, au pharmacien, au kinésithérapeute ; les soins liés à l’accident sont pris en charge à 100 % du tarif de base, sans avance de frais.",
   "audio": "Schéma « Déclarer un accident du travail ». Le salarié informe son employeur dans la journée, au plus tard dans les 24 heures, et consulte un médecin. Deux branches en parallèle : le médecin constate les lésions, établit le certificat médical initial et l’envoie à la CPAM ; l’employeur, dès qu’il est informé, déclare l’accident à la CPAM (ou à la MSA) dans les 48 heures, hors dimanches et jours fériés, remet la feuille d’accident au salarié et envoie une attestation de salaire. La CPAM (ou la MSA) reçoit la déclaration et le certificat. La feuille d’accident : le salarié la présente au médecin, au pharmacien, au kinésithérapeute ; les soins liés à l’accident sont pris en charge à 100 % du tarif de base, sans avance de frais.",
   "credit": "",
   "grande": true,
   "source": "D’après Service-Public."
  },
  {
   "id": "c2-42",
   "type": "tableau",
   "titre": "S3 · Question 3.1",
   "consigne": "À partir du document 7 :\n**Compléter** le tableau des démarches après un accident du travail.",
   "colonnes": [
    "Qui ?",
    "Que fait-il ?",
    "Dans quel délai ?"
   ],
   "lignes": [
    [
     "Le salarié",
     {
      "attendu": "Il informe son employeur."
     },
     {
      "attendu": "Dans la journée, au plus tard dans les 24 heures."
     }
    ],
    [
     "L’employeur",
     {
      "attendu": "Il déclare l’accident à la CPAM."
     },
     {
      "attendu": "Dans les 48 heures."
     }
    ]
   ],
   "variantes": {
    "adapte": {
     "colonnes": [
      "Qui ?",
      "Que fait-il ?",
      "Dans quel délai ?"
     ],
     "lignes": [
      [
       "Le salarié",
       "Il informe son employeur.",
       {
        "attendu": "Dans la journée, au plus tard dans les 24 heures."
       }
      ],
      [
       "L’employeur",
       {
        "attendu": "Il déclare l’accident à la CPAM."
       },
       {
        "attendu": "Dans les 48 heures."
       }
      ]
     ]
    },
    "essentiel": {
     "colonnes": [
      "Qui ?",
      "Que fait-il ?",
      "Dans quel délai ?"
     ],
     "lignes": [
      [
       "Le salarié",
       "Il informe son employeur.",
       {
        "options": [
         "Dans la journée, au plus tard dans les 24 heures.",
         "Dans le mois qui suit."
        ],
        "bonne": "Dans la journée, au plus tard dans les 24 heures."
       }
      ],
      [
       "L’employeur",
       {
        "options": [
         "Il déclare l’accident à la CPAM.",
         "Il paie les soins du salarié."
        ],
        "bonne": "Il déclare l’accident à la CPAM."
       },
       {
        "options": [
         "Dans les 15 jours.",
         "Dans les 48 heures."
        ],
        "bonne": "Dans les 48 heures."
       }
      ]
     ]
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-43",
   "type": "etape",
   "titre": "S3 · DOC. 8 — L’indemnisation d’un accident du travail",
   "texte": "1. Les **soins** (médecin, médicaments, radiographie, kinésithérapie) sont pris en charge à **100 %**, dans la limite des tarifs de l’Assurance Maladie, sans avance de frais grâce à la feuille d’accident.\n2. Pendant l’**arrêt de travail**, le salarié reçoit des **indemnités journalières**. Le jour de l’accident est payé par l’employeur. Les indemnités sont versées dès le lendemain, sans délai de carence :\n– du 1er au 28e jour d’arrêt : **60 %** du salaire journalier de base ;\n– à partir du 29e jour d’arrêt : **80 %** du salaire journalier de base.\n3. S’il garde des **séquelles** (des problèmes de santé qui restent), le salarié peut recevoir une indemnité ou une **rente** (une somme versée régulièrement).\n**Exemple.** Enzo a dix jours d’arrêt indemnisés, après le jour de l’accident. Son salaire journalier de base est de 60 €.",
   "source": "D’après ameli.fr."
  },
  {
   "id": "c2-44",
   "type": "courte",
   "titre": "S3 · Question 4.1",
   "consigne": "À partir de la situation d’Enzo et du document 8 :",
   "question": "**Calculer** les indemnités journalières d’Enzo pour son arrêt de travail.",
   "attendu": "Calcul : 60 × 60 % = 36 € par jour ; 36 × 10 = 360 €.\nRésultat : 360 €.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "question": "**Calculer** les indemnités journalières d’Enzo pour son arrêt de travail.\nRappel : indemnité d’un jour = salaire journalier de base × 60 % (60 % = 60/100)."
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir de la situation d’Enzo et du document 8 :\n**Calculer** les indemnités journalières d’Enzo pour son arrêt de travail.",
     "trous": "Indemnité d’un jour : 60 × 60/100 = [[36]] €\nPour dix jours : [[36]] × 10 = [[360]] €",
     "banque": [
      "36",
      "360"
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C1"
  },
  {
   "id": "c2-45",
   "type": "courte",
   "titre": "S3 · Question 5.1",
   "consigne": "À partir de la situation d’Enzo et du document 7 :",
   "question": "**Justifier** auprès d’Enzo l’intérêt de prévenir rapidement son employeur.",
   "attendu": "Prévenu rapidement, l’employeur déclare l’accident à la CPAM sous 48 h, hors dimanches et jours fériés, et remet la feuille d’accident : soins liés à l’accident pris en charge à 100 % du tarif de base ; indemnités journalières pendant l’arrêt.",
   "lignes": 4,
   "variantes": {
    "adapte": {
     "type": "trous",
     "consigne": "À partir de la situation d’Enzo et du document 7 :\n**Justifier** auprès d’Enzo l’intérêt de prévenir rapidement son employeur.",
     "trous": "Prévenu à temps, l’employeur [[déclare]] l’accident à la CPAM dans les 48 heures : les soins d’Enzo sont remboursés à [[100 %]] du tarif de base et il reçoit des indemnités journalières.",
     "question": null,
     "attendu": null,
     "lignes": null
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir de la situation d’Enzo et du document 7 :\n**Justifier** l’intérêt de prévenir rapidement l’employeur.",
     "trous": "Prévenu à temps, l’employeur [[déclare]] l’accident : les [[soins]] d’Enzo sont pris en charge à 100 % du tarif de base et il reçoit des [[indemnités]] journalières.",
     "banque": [
      "déclare",
      "soins",
      "indemnités",
      "horaires."
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C5"
  },
  {
   "id": "c2-46",
   "type": "courte",
   "titre": "S3 · Question 6.1",
   "consigne": "À partir de la situation d’Enzo et du document 6 :",
   "question": "**Proposer** deux actions de l’employeur pour qu’Enzo travaille en sécurité sur le chantier.",
   "attendu": "– Informer Enzo des risques et des consignes du chantier.\n– Lui assurer une formation pratique à la sécurité de son poste.",
   "lignes": 3,
   "variantes": {
    "adapte": {
     "question": "**Proposer** deux actions de l’employeur pour qu’Enzo travaille en sécurité sur le chantier.\nUne action pour informer, une action pour former."
    },
    "essentiel": {
     "type": "trous",
     "consigne": "À partir de la situation d’Enzo et du document 6 :\n**Proposer** deux actions de l’employeur.",
     "trous": "Action 1 : [[informer]] Enzo des risques et des consignes du chantier.\nAction 2 : [[former]] Enzo à la sécurité de son poste.",
     "banque": [
      "informer",
      "former",
      "accélérer."
     ],
     "question": null,
     "attendu": null,
     "lignes": null
    }
   },
   "competence": "C4"
  },
  {
   "id": "c2-47",
   "titre": "S3 · Je vérifie mes acquis (1/5)",
   "type": "qcm",
   "question": "L’employeur déclare l’accident du travail à la CPAM dans les :",
   "choix": [
    "24 heures",
    "48 heures",
    "15 jours"
   ],
   "bonne": 1
  },
  {
   "id": "c2-48",
   "titre": "S3 · Je vérifie mes acquis (2/5)",
   "type": "qcm",
   "question": "Un jeune travailleur a moins de 18 ans.",
   "choix": [
    "Vrai",
    "Faux"
   ],
   "bonne": 0
  },
  {
   "id": "c2-49",
   "titre": "S3 · Je vérifie mes acquis (3/5)",
   "type": "qcm",
   "question": "Former les salariés à la sécurité est une obligation :",
   "choix": [
    "de l’employeur",
    "du salarié",
    "du médecin"
   ],
   "bonne": 0
  },
  {
   "id": "c2-50",
   "titre": "S3 · Je vérifie mes acquis (4/5)",
   "type": "trous",
   "trous": "Le salarié prévient son employeur au plus tard dans les [[24]] heures.",
   "variantes": {
    "essentiel": {
     "type": "qcm",
     "question": "Le salarié prévient son employeur au plus tard dans les …… heures.",
     "choix": [
      "12",
      "24",
      "72"
     ],
     "bonne": 1,
     "trous": null
    }
   }
  },
  {
   "id": "c2-51",
   "titre": "S3 · Je vérifie mes acquis (5/5)",
   "type": "trous",
   "trous": "L’argent versé au salarié pendant son arrêt de travail s’appelle les indemnités [[journalières]] .",
   "variantes": {
    "essentiel": {
     "type": "qcm",
     "question": "L’argent versé au salarié pendant son arrêt de travail s’appelle les indemnités …………… .",
     "choix": [
      "journalières",
      "mensuelles",
      "annuelles"
     ],
     "bonne": 0,
     "trous": null
    }
   }
  },
  {
   "id": "c2-52",
   "type": "etape",
   "titre": "S3 · Je vérifie mes acquis : mon bilan",
   "points": [
    "🔴 0 à 2 réponses exactes sur 5 : reprendre le document « Déclarer un accident du travail ».",
    "🟠 3 réponses exactes sur 5 : revoir les documents « Le cadre réglementaire : obligations et droits » et « L’indemnisation d’un accident du travail ».",
    "🟢 4 ou 5 réponses exactes sur 5 : les démarches en cas d’accident du travail sont décrites."
   ]
  }
 ],
 "syllabes": {
  "Séance": [
   "Séan",
   "ce"
  ],
  "Les": [
   "Les"
  ],
  "enjeux": [
   "en",
   "jeux"
  ],
  "de": [
   "de"
  ],
  "la": [
   "la"
  ],
  "santé": [
   "san",
   "té"
  ],
  "et": [
   "et"
  ],
  "sécurité": [
   "sé",
   "cu",
   "ri",
   "té"
  ],
  "au": [
   "au"
  ],
  "travail": [
   "tra",
   "vail"
  ],
  "Objectif": [
   "Objec",
   "tif"
  ],
  "Être": [
   "Être"
  ],
  "capable": [
   "ca",
   "pa",
   "ble"
  ],
  "identifier": [
   "i",
   "den",
   "ti",
   "fier"
  ],
  "les": [
   "les"
  ],
  "La": [
   "La"
  ],
  "situation": [
   "si",
   "tu",
   "a",
   "tion"
  ],
  "Enzo": [
   "Enzo"
  ],
  "ans": [
   "ans"
  ],
  "est": [
   "est"
  ],
  "aide": [
   "ai",
   "de"
  ],
  "maçon": [
   "ma",
   "çon"
  ],
  "depuis": [
   "de",
   "puis"
  ],
  "trois": [
   "trois"
  ],
  "mois": [
   "mois"
  ],
  "dans": [
   "dans"
  ],
  "une": [
   "u",
   "ne"
  ],
  "entreprise": [
   "en",
   "tre",
   "pri",
   "se"
  ],
  "construction": [
   "cons",
   "truc",
   "tion"
  ],
  "Mardi": [
   "Mar",
   "di"
  ],
  "vers": [
   "vers"
  ],
  "heures": [
   "heu",
   "res"
  ],
  "sur": [
   "sur"
  ],
  "un": [
   "un"
  ],
  "chantier": [
   "chan",
   "tier"
  ],
  "il": [
   "il"
  ],
  "porte": [
   "por",
   "te"
  ],
  "sac": [
   "sac"
  ],
  "ciment": [
   "ci",
   "ment"
  ],
  "kg": [
   "kg"
  ],
  "glisse": [
   "gli",
   "sse"
  ],
  "planche": [
   "plan",
   "che"
  ],
  "mouillée": [
   "mou",
   "illée"
  ],
  "tombe": [
   "tom",
   "be"
  ],
  "se": [
   "se"
  ],
  "tord": [
   "tord"
  ],
  "cheville": [
   "che",
   "vi",
   "lle"
  ],
  "Un": [
   "Un"
  ],
  "collègue": [
   "co",
   "llè",
   "gue"
  ],
  "accompagne": [
   "a",
   "ccom",
   "pa",
   "gne"
  ],
  "chez": [
   "chez"
  ],
  "médecin": [
   "mé",
   "de",
   "cin"
  ],
  "qui": [
   "qui"
  ],
  "constate": [
   "cons",
   "ta",
   "te"
  ],
  "entorse": [
   "en",
   "tor",
   "se"
  ],
  "lui": [
   "lui"
  ],
  "prescrit": [
   "pres",
   "crit"
  ],
  "dix": [
   "dix"
  ],
  "jours": [
   "jours"
  ],
  "arrêt": [
   "a",
   "rrêt"
  ],
  "Pendant": [
   "Pen",
   "dant"
  ],
  "ce": [
   "ce"
  ],
  "temps": [
   "temps"
  ],
  "doit": [
   "doit"
  ],
  "trouver": [
   "trou",
   "ver"
  ],
  "quelqu": [
   "quelqu"
  ],
  "pour": [
   "pour"
  ],
  "le": [
   "le"
  ],
  "remplacer": [
   "rem",
   "pla",
   "cer"
  ],
  "ne": [
   "ne"
  ],
  "sait": [
   "sait"
  ],
  "pas": [
   "pas"
  ],
  "prévenir": [
   "pré",
   "ve",
   "nir"
  ],
  "son": [
   "son"
  ],
  "employeur": [
   "em",
   "plo",
   "yeur"
  ],
  "paiera": [
   "pai",
   "e",
   "ra"
  ],
  "ses": [
   "ses"
  ],
  "soins": [
   "soins"
  ],
  "ni": [
   "ni"
  ],
  "perdra": [
   "per",
   "dra"
  ],
  "partie": [
   "par",
   "tie"
  ],
  "salaire": [
   "sa",
   "lai",
   "re"
  ],
  "Il": [
   "Il"
  ],
  "demande": [
   "de",
   "man",
   "de"
  ],
  "aussi": [
   "au",
   "ssi"
  ],
  "comment": [
   "co",
   "mment"
  ],
  "éviter": [
   "é",
   "vi",
   "ter"
  ],
  "que": [
   "que"
  ],
  "cela": [
   "ce",
   "la"
  ],
  "recommence": [
   "re",
   "co",
   "mmen",
   "ce"
  ],
  "Illustration": [
   "Illus",
   "tra",
   "tion"
  ],
  "épaule": [
   "é",
   "pau",
   "le"
  ],
  "marche": [
   "mar",
   "che"
  ],
  "Question": [
   "Qu",
   "es",
   "tion"
  ],
  "partir": [
   "par",
   "tir"
  ],
  "Identifier": [
   "Iden",
   "ti",
   "fier"
  ],
  "éléments": [
   "é",
   "lé",
   "ments"
  ],
  "en": [
   "en"
  ],
  "complétant": [
   "com",
   "plé",
   "tant"
  ],
  "tableau": [
   "ta",
   "bleau"
  ],
  "Réponses": [
   "Ré",
   "pon",
   "ses"
  ],
  "Qui": [
   "Qui"
  ],
  "Quoi": [
   "Qu",
   "oi"
  ],
  "Une": [
   "Une"
  ],
  "chute": [
   "chu",
   "te"
  ],
  "Où": [
   "Où"
  ],
  "Sur": [
   "Sur"
  ],
  "Quand": [
   "Qu",
   "and"
  ],
  "pendant": [
   "pen",
   "dant"
  ],
  "Comment": [
   "Co",
   "mment"
  ],
  "Glissade": [
   "Gli",
   "ssa",
   "de"
  ],
  "portant": [
   "por",
   "tant"
  ],
  "Quelles": [
   "Qu",
   "e",
   "lles"
  ],
  "conséquences": [
   "con",
   "sé",
   "quen",
   "ces"
  ],
  "coupure": [
   "cou",
   "pu",
   "re"
  ],
  "main": [
   "main"
  ],
  "Le": [
   "Le"
  ],
  "dimanche": [
   "di",
   "man",
   "che"
  ],
  "match": [
   "match"
  ],
  "football": [
   "foot",
   "ball"
  ],
  "Aucune": [
   "Au",
   "cu",
   "ne"
  ],
  "blessure": [
   "ble",
   "ssu",
   "re"
  ],
  "problème": [
   "pro",
   "blè",
   "me"
  ],
  "posé": [
   "po",
   "sé"
  ],
  "cochant": [
   "co",
   "chant"
  ],
  "proposition": [
   "pro",
   "po",
   "si",
   "tion"
  ],
  "exacte": [
   "e",
   "xac",
   "te"
  ],
  "suivant": [
   "sui",
   "vant"
  ],
  "accident": [
   "ac",
   "ci",
   "dent"
  ],
  "connaît": [
   "co",
   "nnaît"
  ],
  "démarches": [
   "dé",
   "mar",
   "ches"
  ],
  "faire": [
   "fai",
   "re"
  ],
  "droits": [
   "droits"
  ],
  "façon": [
   "fa",
   "çon"
  ],
  "nouvel": [
   "nou",
   "vel"
  ],
  "porter": [
   "por",
   "ter"
  ],
  "veut": [
   "veut"
  ],
  "quitter": [
   "qui",
   "tter"
  ],
  "autre": [
   "au",
   "tre"
  ],
  "métier": [
   "mé",
   "tier"
  ],
  "accidents": [
   "ac",
   "ci",
   "dents"
  ],
  "du": [
   "du"
  ],
  "maladies": [
   "ma",
   "la",
   "dies"
  ],
  "professionnelles": [
   "pro",
   "fe",
   "ssio",
   "nne",
   "lles"
  ],
  "Infographie": [
   "Info",
   "gra",
   "phie"
  ],
  "trajet": [
   "tra",
   "jet"
  ],
  "reconnues": [
   "re",
   "co",
   "nnues"
  ],
  "décès": [
   "dé",
   "cès"
  ],
  "par": [
   "par"
  ],
  "millions": [
   "mi",
   "llions"
  ],
  "salariés": [
   "sa",
   "la",
   "riés"
  ],
  "régime": [
   "ré",
   "gi",
   "me"
  ],
  "général": [
   "gé",
   "né",
   "ral"
  ],
  "journées": [
   "jour",
   "nées"
  ],
  "perdues": [
   "per",
   "dues"
  ],
  "deux": [
   "deux"
  ],
  "premières": [
   "pre",
   "miè",
   "res"
  ],
  "causes": [
   "cau",
   "ses"
  ],
  "des": [
   "des"
  ],
  "échelle": [
   "é",
   "che",
   "lle"
  ],
  "manutentions": [
   "ma",
   "nu",
   "ten",
   "tions"
  ],
  "manuelles": [
   "ma",
   "nu",
   "e",
   "lles"
  ],
  "environ": [
   "en",
   "vi",
   "ron"
  ],
  "chutes": [
   "chu",
   "tes"
  ],
  "plain": [
   "plain"
  ],
  "pied": [
   "pied"
  ],
  "hauteur": [
   "hau",
   "teur"
  ],
  "troubles": [
   "trou",
   "bles"
  ],
  "musculosquelettiques": [
   "mus",
   "cu",
   "los",
   "que",
   "le",
   "tti",
   "ques"
  ],
  "représentent": [
   "re",
   "pré",
   "sen",
   "tent"
  ],
  "Indemnités": [
   "Indem",
   "ni",
   "tés"
  ],
  "journalières": [
   "jour",
   "na",
   "liè",
   "res"
  ],
  "versées": [
   "ver",
   "sées"
  ],
  "milliards": [
   "mi",
   "lliards"
  ],
  "euros": [
   "eu",
   "ros"
  ],
  "Source": [
   "Sour",
   "ce"
  ],
  "Assurance": [
   "Assu",
   "ran",
   "ce"
  ],
  "Maladie": [
   "Ma",
   "la",
   "die"
  ],
  "Essentiel": [
   "Essen",
   "tiel"
  ],
  "document": [
   "do",
   "cu",
   "ment"
  ],
  "Relever": [
   "Re",
   "le",
   "ver"
  ],
  "nombre": [
   "nom",
   "bre"
  ],
  "Accidents": [
   "Acci",
   "dents"
  ],
  "Maladies": [
   "Ma",
   "la",
   "dies"
  ],
  "Compléter": [
   "Com",
   "plé",
   "ter"
  ],
  "avec": [
   "a",
   "vec"
  ],
  "chiffres": [
   "chi",
   "ffres"
  ],
  "En": [
   "En"
  ],
  "Citer": [
   "Ci",
   "ter"
  ],
  "bruit": [
   "bruit"
  ],
  "écran": [
   "é",
   "cran"
  ],
  "cherche": [
   "cher",
   "che"
  ],
  "humains": [
   "hu",
   "mains"
  ],
  "concernent": [
   "con",
   "cer",
   "nent"
  ],
  "personne": [
   "per",
   "so",
   "nne"
  ],
  "douleur": [
   "dou",
   "leur"
  ],
  "handicap": [
   "han",
   "di",
   "cap"
  ],
  "parfois": [
   "par",
   "fois"
  ],
  "socio": [
   "so",
   "cio"
  ],
  "économiques": [
   "é",
   "co",
   "no",
   "mi",
   "ques"
  ],
  "argent": [
   "ar",
   "gent"
  ],
  "organisation": [
   "or",
   "ga",
   "ni",
   "sa",
   "tion"
  ],
  "salarié": [
   "sa",
   "la",
   "rié"
  ],
  "perte": [
   "per",
   "te"
  ],
  "emploi": [
   "em",
   "ploi"
  ],
  "absent": [
   "ab",
   "sent"
  ],
  "désorganisé": [
   "dé",
   "sor",
   "ga",
   "ni",
   "sé"
  ],
  "coûts": [
   "coûts"
  ],
  "société": [
   "so",
   "cié",
   "té"
  ],
  "indemnités": [
   "in",
   "dem",
   "ni",
   "tés"
  ],
  "payés": [
   "pa",
   "yés"
  ],
  "après": [
   "a",
   "près"
  ],
  "Classer": [
   "Cla",
   "sser"
  ],
  "chaque": [
   "cha",
   "que"
  ],
  "conséquence": [
   "con",
   "sé",
   "quen",
   "ce"
  ],
  "écrivant": [
   "é",
   "cri",
   "vant"
  ],
  "sa": [
   "sa"
  ],
  "catégorie": [
   "ca",
   "té",
   "go",
   "rie"
  ],
  "Enjeu": [
   "Enjeu"
  ],
  "humain": [
   "hu",
   "main"
  ],
  "économique": [
   "é",
   "co",
   "no",
   "mi",
   "que"
  ],
  "dos": [
   "dos"
  ],
  "remplacement": [
   "rem",
   "pla",
   "ce",
   "ment"
  ],
  "Des": [
   "Des"
  ],
  "payées": [
   "pa",
   "yées"
  ],
  "fracture": [
   "frac",
   "tu",
   "re"
  ],
  "Se": [
   "Se"
  ],
  "demander": [
   "de",
   "man",
   "der"
  ],
  "touche": [
   "tou",
   "che"
  ],
  "elle": [
   "e",
   "lle"
  ],
  "ou": [
   "ou"
  ],
  "enjeu": [
   "en",
   "jeu"
  ],
  "Expliquer": [
   "Expli",
   "quer"
  ],
  "intérêt": [
   "in",
   "té",
   "rêt"
  ],
  "prévention": [
   "pré",
   "ven",
   "tion"
  ],
  "Moins": [
   "Moins"
  ],
  "moins": [
   "moins"
  ],
  "absents": [
   "ab",
   "sents"
  ],
  "mieux": [
   "mieux"
  ],
  "organisé": [
   "or",
   "ga",
   "ni",
   "sé"
  ],
  "absences": [
   "ab",
   "sen",
   "ces"
  ],
  "blessures": [
   "ble",
   "ssu",
   "res"
  ],
  "Indiquer": [
   "Indi",
   "quer"
  ],
  "humaine": [
   "hu",
   "mai",
   "ne"
  ],
  "Conséquence": [
   "Con",
   "sé",
   "quen",
   "ce"
  ],
  "absence": [
   "ab",
   "sen",
   "ce"
  ],
  "soigner": [
   "soi",
   "gner"
  ],
  "Je": [
   "Je"
  ],
  "vérifie": [
   "vé",
   "ri",
   "fie"
  ],
  "mes": [
   "mes"
  ],
  "acquis": [
   "ac",
   "quis"
  ],
  "première": [
   "pre",
   "miè",
   "re"
  ],
  "cause": [
   "cau",
   "se"
  ],
  "Vrai": [
   "Vrai"
  ],
  "Faux": [
   "Faux"
  ],
  "réglementaire": [
   "ré",
   "gle",
   "men",
   "tai",
   "re"
  ],
  "médical": [
   "mé",
   "di",
   "cal"
  ],
  "mesurent": [
   "me",
   "su",
   "rent"
  ],
  "appellent": [
   "a",
   "ppe",
   "llent"
  ],
  "statistiques": [
   "sta",
   "tis",
   "ti",
   "ques"
  ],
  "lésions": [
   "lé",
   "sions"
  ],
  "consignes": [
   "con",
   "si",
   "gnes"
  ],
  "mon": [
   "mon"
  ],
  "bilan": [
   "bi",
   "lan"
  ],
  "réponses": [
   "ré",
   "pon",
   "ses"
  ],
  "exactes": [
   "e",
   "xac",
   "tes"
  ],
  "reprendre": [
   "re",
   "pren",
   "dre"
  ],
  "documents": [
   "do",
   "cu",
   "ments"
  ],
  "revoir": [
   "re",
   "voir"
  ],
  "sont": [
   "sont"
  ],
  "identifiés": [
   "i",
   "den",
   "ti",
   "fiés"
  ],
  "Accident": [
   "Acci",
   "dent"
  ],
  "maladie": [
   "ma",
   "la",
   "die"
  ],
  "professionnelle": [
   "pro",
   "fe",
   "ssio",
   "nne",
   "lle"
  ],
  "différencier": [
   "di",
   "ffé",
   "ren",
   "cier"
  ],
  "Rappel": [
   "Ra",
   "ppel"
  ],
  "droit": [
   "droit"
  ],
  "commun": [
   "co",
   "mmun"
  ],
  "arrive": [
   "a",
   "rri",
   "ve"
  ],
  "fait": [
   "fait"
  ],
  "occasion": [
   "o",
   "cca",
   "sion"
  ],
  "événement": [
   "é",
   "vé",
   "ne",
   "ment"
  ],
  "soudain": [
   "sou",
   "dain"
  ],
  "provoque": [
   "pro",
   "vo",
   "que"
  ],
  "lésion": [
   "lé",
   "sion"
  ],
  "corps": [
   "corps"
  ],
  "atteinte": [
   "a",
   "ttein",
   "te"
  ],
  "psychique": [
   "psy",
   "chi",
   "que"
  ],
  "mentale": [
   "men",
   "ta",
   "le"
  ],
  "habituel": [
   "ha",
   "bi",
   "tu",
   "el"
  ],
  "entre": [
   "en",
   "tre"
  ],
  "domicile": [
   "do",
   "mi",
   "ci",
   "le"
  ],
  "lieu": [
   "lieu"
  ],
  "repas": [
   "re",
   "pas"
  ],
  "sans": [
   "sans"
  ],
  "détour": [
   "dé",
   "tour"
  ],
  "motif": [
   "mo",
   "tif"
  ],
  "personnel": [
   "per",
   "so",
   "nnel"
  ],
  "besoin": [
   "be",
   "soin"
  ],
  "vie": [
   "vie"
  ],
  "courante": [
   "cou",
   "ran",
   "te"
  ],
  "covoiturage": [
   "co",
   "voi",
   "tu",
   "ra",
   "ge"
  ],
  "régulier": [
   "ré",
   "gu",
   "lier"
  ],
  "reste": [
   "res",
   "te"
  ],
  "permis": [
   "per",
   "mis"
  ],
  "lien": [
   "lien"
  ],
  "exemple": [
   "e",
   "xem",
   "ple"
  ],
  "trajets": [
   "tra",
   "jets"
  ],
  "protégés": [
   "pro",
   "té",
   "gés"
  ],
  "même": [
   "mê",
   "me"
  ],
  "rue": [
   "rue"
  ],
  "double": [
   "dou",
   "ble"
  ],
  "flèche": [
   "flè",
   "che"
  ],
  "Trajet": [
   "Tra",
   "jet"
  ],
  "relie": [
   "re",
   "lie"
  ],
  "Code": [
   "Co",
   "de"
  ],
  "sociale": [
   "so",
   "cia",
   "le"
  ],
  "articles": [
   "ar",
   "ti",
   "cles"
  ],
  "Cocher": [
   "Co",
   "cher"
  ],
  "quatre": [
   "qua",
   "tre"
  ],
  "critères": [
   "cri",
   "tè",
   "res"
  ],
  "victime": [
   "vic",
   "ti",
   "me"
  ],
  "salariée": [
   "sa",
   "la",
   "riée"
  ],
  "plus": [
   "plus"
  ],
  "hospitalisée": [
   "hos",
   "pi",
   "ta",
   "li",
   "sée"
  ],
  "serveuse": [
   "ser",
   "veu",
   "se"
  ],
  "brûle": [
   "brû",
   "le"
  ],
  "casserole": [
   "ca",
   "sse",
   "ro",
   "le"
  ],
  "service": [
   "ser",
   "vi",
   "ce"
  ],
  "cuisinier": [
   "cui",
   "si",
   "nier"
  ],
  "trottoir": [
   "tro",
   "ttoir"
  ],
  "allant": [
   "a",
   "llant"
  ],
  "restaurant": [
   "res",
   "tau",
   "rant"
  ],
  "mécanicien": [
   "mé",
   "ca",
   "ni",
   "cien"
  ],
  "coiffeuse": [
   "coi",
   "ffeu",
   "se"
  ],
  "coupe": [
   "cou",
   "pe"
  ],
  "ciseaux": [
   "ci",
   "seaux"
  ],
  "coupant": [
   "cou",
   "pant"
  ],
  "cheveux": [
   "che",
   "veux"
  ],
  "cliente": [
   "clien",
   "te"
  ],
  "livreur": [
   "li",
   "vreur"
  ],
  "vélo": [
   "vé",
   "lo"
  ],
  "rendre": [
   "ren",
   "dre"
  ],
  "visite": [
   "vi",
   "si",
   "te"
  ],
  "ami": [
   "a",
   "mi"
  ],
  "Pour": [
   "Pour"
  ],
  "chercher": [
   "cher",
   "cher"
  ],
  "dehors": [
   "deh",
   "ors"
  ],
  "loisir": [
   "loi",
   "sir"
  ],
  "exposition": [
   "ex",
   "po",
   "si",
   "tion"
  ],
  "risque": [
   "ris",
   "que"
  ],
  "souvent": [
   "sou",
   "vent"
  ],
  "cette": [
   "ce",
   "tte"
  ],
  "chronique": [
   "chro",
   "ni",
   "que"
  ],
  "répète": [
   "ré",
   "pè",
   "te"
  ],
  "dure": [
   "du",
   "re"
  ],
  "années": [
   "a",
   "nnées"
  ],
  "apparaît": [
   "a",
   "ppa",
   "raît"
  ],
  "alors": [
   "a",
   "lors"
  ],
  "lentement": [
   "len",
   "te",
   "ment"
  ],
  "fin": [
   "fin"
  ],
  "activité": [
   "ac",
   "ti",
   "vi",
   "té"
  ],
  "figure": [
   "fi",
   "gu",
   "re"
  ],
  "conditions": [
   "con",
   "di",
   "tions"
  ],
  "remplies": [
   "rem",
   "plies"
  ],
  "reconnue": [
   "re",
   "co",
   "nnue"
  ],
  "comme": [
   "co",
   "mme"
  ],
  "preuve": [
   "preu",
   "ve"
  ],
  "apporter": [
   "a",
   "ppor",
   "ter"
  ],
  "autres": [
   "au",
   "tres"
  ],
  "peuvent": [
   "peu",
   "vent"
  ],
  "être": [
   "ê",
   "tre"
  ],
  "étudiées": [
   "é",
   "tu",
   "diées"
  ],
  "cas": [
   "cas"
  ],
  "caisse": [
   "cai",
   "sse"
  ],
  "ci": [
   "ci"
  ],
  "dessous": [
   "de",
   "ssous"
  ],
  "simplifié": [
   "sim",
   "pli",
   "fié"
  ],
  "diagnostic": [
   "dia",
   "gnos",
   "tic"
  ],
  "précis": [
   "pré",
   "cis"
  ],
  "délai": [
   "dé",
   "lai"
  ],
  "prise": [
   "pri",
   "se"
  ],
  "charge": [
   "char",
   "ge"
  ],
  "Exemple": [
   "Exem",
   "ple"
  ],
  "déménageur": [
   "dé",
   "mé",
   "na",
   "geur"
  ],
  "meubles": [
   "meu",
   "bles"
  ],
  "cartons": [
   "car",
   "tons"
  ],
  "lourds": [
   "lourds"
  ],
  "douze": [
   "dou",
   "ze"
  ],
  "Son": [
   "Son"
  ],
  "sciatique": [
   "scia",
   "ti",
   "que"
  ],
  "hernie": [
   "her",
   "nie"
  ],
  "discale": [
   "dis",
   "ca",
   "le"
  ],
  "port": [
   "port"
  ],
  "répété": [
   "ré",
   "pé",
   "té"
  ],
  "charges": [
   "char",
   "ges"
  ],
  "redresse": [
   "re",
   "dre",
   "sse"
  ],
  "difficulté": [
   "di",
   "ffi",
   "cul",
   "té"
  ],
  "bas": [
   "bas"
  ],
  "devant": [
   "de",
   "vant"
  ],
  "camion": [
   "ca",
   "mion"
  ],
  "déménagement": [
   "dé",
   "mé",
   "na",
   "ge",
   "ment"
  ],
  "Tableau": [
   "Ta",
   "bleau"
  ],
  "Ce": [
   "Ce"
  ],
  "dit": [
   "dit"
  ],
  "mal": [
   "mal"
  ],
  "descend": [
   "des",
   "cend"
  ],
  "jambe": [
   "jam",
   "be"
  ],
  "travaux": [
   "tra",
   "vaux"
  ],
  "provoquer": [
   "pro",
   "vo",
   "quer"
  ],
  "manutention": [
   "ma",
   "nu",
   "ten",
   "tion"
  ],
  "manuelle": [
   "ma",
   "nu",
   "e",
   "lle"
  ],
  "habituelle": [
   "ha",
   "bi",
   "tu",
   "e",
   "lle"
  ],
  "lourdes": [
   "lour",
   "des"
  ],
  "bâtiment": [
   "bâ",
   "ti",
   "ment"
  ],
  "ramassage": [
   "ra",
   "ma",
   "ssa",
   "ge"
  ],
  "ordures": [
   "or",
   "du",
   "res"
  ],
  "durée": [
   "du",
   "rée"
  ],
  "Au": [
   "Au"
  ],
  "pourquoi": [
   "pour",
   "quoi"
  ],
  "donné": [
   "do",
   "nné"
  ],
  "non": [
   "non"
  ],
  "vient": [
   "vient"
  ],
  "dû": [
   "dû"
  ],
  "rapide": [
   "ra",
   "pi",
   "de"
  ],
  "si": [
   "si"
  ],
  "remplit": [
   "rem",
   "plit"
  ],
  "condition": [
   "con",
   "di",
   "tion"
  ],
  "Dans": [
   "Dans"
  ],
  "Condition": [
   "Con",
   "di",
   "tion"
  ],
  "remplie": [
   "rem",
   "plie"
  ],
  "Sciatique": [
   "Scia",
   "ti",
   "que"
  ],
  "inscrite": [
   "ins",
   "cri",
   "te"
  ],
  "Remplie": [
   "Rem",
   "plie"
  ],
  "Port": [
   "Port"
  ],
  "inscrits": [
   "ins",
   "crits"
  ],
  "Douze": [
   "Dou",
   "ze"
  ],
  "soit": [
   "soit"
  ],
  "Non": [
   "Non"
  ],
  "Deux": [
   "Deux"
  ],
  "critère": [
   "cri",
   "tè",
   "re"
  ],
  "lent": [
   "lent"
  ],
  "prévu": [
   "pré",
   "vu"
  ],
  "soudaine": [
   "sou",
   "dai",
   "ne"
  ],
  "occasionnelle": [
   "o",
   "cca",
   "sio",
   "nne",
   "lle"
  ],
  "appelle": [
   "a",
   "ppe",
   "lle"
  ],
  "indemnité": [
   "in",
   "dem",
   "ni",
   "té"
  ],
  "due": [
   "due"
  ],
  "contagieuse": [
   "con",
   "ta",
   "gieu",
   "se"
  ],
  "différenciés": [
   "di",
   "ffé",
   "ren",
   "ciés"
  ],
  "Réglementation": [
   "Ré",
   "gle",
   "men",
   "ta",
   "tion"
  ],
  "décrire": [
   "dé",
   "cri",
   "re"
  ],
  "cadre": [
   "ca",
   "dre"
  ],
  "obligations": [
   "o",
   "bli",
   "ga",
   "tions"
  ],
  "fixe": [
   "fi",
   "xe"
  ],
  "responsable": [
   "res",
   "pon",
   "sa",
   "ble"
  ],
  "prend": [
   "prend"
  ],
  "mesures": [
   "me",
   "su",
   "res"
  ],
  "assurer": [
   "a",
   "ssu",
   "rer"
  ],
  "leur": [
   "leur"
  ],
  "protéger": [
   "pro",
   "té",
   "ger"
  ],
  "actions": [
   "ac",
   "tions"
  ],
  "information": [
   "in",
   "for",
   "ma",
   "tion"
  ],
  "formation": [
   "for",
   "ma",
   "tion"
  ],
  "soin": [
   "soin"
  ],
  "celles": [
   "ce",
   "lles"
  ],
  "personnes": [
   "per",
   "so",
   "nnes"
  ],
  "concernées": [
   "con",
   "cer",
   "nées"
  ],
  "selon": [
   "se",
   "lon"
  ],
  "alerte": [
   "a",
   "ler",
   "te"
  ],
  "retrait": [
   "re",
   "trait"
  ],
  "pense": [
   "pen",
   "se"
  ],
  "raisonnable": [
   "rai",
   "so",
   "nna",
   "ble"
  ],
  "qu": [
   "qu"
  ],
  "présente": [
   "pré",
   "sen",
   "te"
  ],
  "danger": [
   "dan",
   "ger"
  ],
  "grave": [
   "gra",
   "ve"
  ],
  "imminent": [
   "i",
   "mmi",
   "nent"
  ],
  "prévient": [
   "pré",
   "vient"
  ],
  "peut": [
   "peut"
  ],
  "retirer": [
   "re",
   "ti",
   "rer"
  ],
  "sanction": [
   "sanc",
   "tion"
  ],
  "mettre": [
   "me",
   "ttre"
  ],
  "action": [
   "ac",
   "tion"
  ],
  "Former": [
   "For",
   "mer"
  ],
  "Respecter": [
   "Res",
   "pec",
   "ter"
  ],
  "Prendre": [
   "Pren",
   "dre"
  ],
  "Informer": [
   "Infor",
   "mer"
  ],
  "risques": [
   "ris",
   "ques"
  ],
  "Prévenir": [
   "Pré",
   "ve",
   "nir"
  ],
  "Chercher": [
   "Cher",
   "cher"
  ],
  "point": [
   "point"
  ],
  "points": [
   "points"
  ],
  "informer": [
   "in",
   "for",
   "mer"
  ],
  "rôle": [
   "rô",
   "le"
  ],
  "celui": [
   "ce",
   "lui"
  ],
  "dirige": [
   "di",
   "ri",
   "ge"
  ],
  "embauché": [
   "em",
   "bau",
   "ché"
  ],
  "jeune": [
   "jeu",
   "ne"
  ],
  "travailleur": [
   "tra",
   "va",
   "illeur"
  ],
  "Tout": [
   "Tout"
  ],
  "reçoit": [
   "re",
   "çoit"
  ],
  "pratique": [
   "pra",
   "ti",
   "que"
  ],
  "poste": [
   "pos",
   "te"
  ],
  "équipements": [
   "é",
   "qui",
   "pe",
   "ments"
  ],
  "protection": [
   "pro",
   "tec",
   "tion"
  ],
  "conduite": [
   "con",
   "dui",
   "te"
  ],
  "tenir": [
   "te",
   "nir"
  ],
  "Certains": [
   "Cer",
   "tains"
  ],
  "interdits": [
   "in",
   "ter",
   "dits"
  ],
  "aux": [
   "aux"
  ],
  "jeunes": [
   "jeu",
   "nes"
  ],
  "travailleurs": [
   "tra",
   "va",
   "illeurs"
  ],
  "car": [
   "car"
  ],
  "ils": [
   "ils"
  ],
  "trop": [
   "trop"
  ],
  "dangereux": [
   "dan",
   "ge",
   "reux"
  ],
  "restent": [
   "res",
   "tent"
  ],
  "toujours": [
   "tou",
   "jours"
  ],
  "réglementés": [
   "ré",
   "gle",
   "men",
   "tés"
  ],
  "utiliser": [
   "u",
   "ti",
   "li",
   "ser"
  ],
  "certaines": [
   "cer",
   "tai",
   "nes"
  ],
  "machines": [
   "ma",
   "chi",
   "nes"
  ],
  "monter": [
   "mon",
   "ter"
  ],
  "échafaudage": [
   "é",
   "cha",
   "fau",
   "da",
   "ge"
  ],
  "seulement": [
   "seu",
   "le",
   "ment"
  ],
  "déclaré": [
   "dé",
   "cla",
   "ré"
  ],
  "dérogation": [
   "dé",
   "ro",
   "ga",
   "tion"
  ],
  "évalué": [
   "é",
   "va",
   "lu",
   "é"
  ],
  "forme": [
   "for",
   "me"
  ],
  "encadre": [
   "en",
   "ca",
   "dre"
  ],
  "avis": [
   "a",
   "vis"
  ],
  "autorise": [
   "au",
   "to",
   "ri",
   "se"
  ],
  "accueille": [
   "a",
   "ccue",
   "ille"
  ],
  "employé": [
   "em",
   "plo",
   "yé"
  ],
  "réserve": [
   "ré",
   "ser",
   "ve"
  ],
  "supermarché": [
   "su",
   "per",
   "mar",
   "ché"
  ],
  "remet": [
   "re",
   "met"
  ],
  "gants": [
   "gants"
  ],
  "montre": [
   "mon",
   "tre"
  ],
  "pictogrammes": [
   "pic",
   "to",
   "gram",
   "mes"
  ],
  "article": [
   "ar",
   "ti",
   "cle"
  ],
  "Service": [
   "Ser",
   "vi",
   "ce"
  ],
  "Public": [
   "Pu",
   "blic"
  ],
  "Trois": [
   "Trois"
  ],
  "parmi": [
   "par",
   "mi"
  ],
  "Sélectionner": [
   "Sé",
   "lec",
   "tio",
   "nner"
  ],
  "prix": [
   "prix"
  ],
  "matériaux": [
   "ma",
   "té",
   "riaux"
  ],
  "horaires": [
   "ho",
   "rai",
   "res"
  ],
  "entreprises": [
   "en",
   "tre",
   "pri",
   "ses"
  ],
  "permettent": [
   "per",
   "me",
   "ttent"
  ],
  "réglementé": [
   "ré",
   "gle",
   "men",
   "té"
  ],
  "accord": [
   "a",
   "ccord"
  ],
  "amis": [
   "a",
   "mis"
  ],
  "élevé": [
   "é",
   "le",
   "vé"
  ],
  "Établir": [
   "Éta",
   "blir"
  ],
  "Formé": [
   "For",
   "mé"
  ],
  "applique": [
   "a",
   "ppli",
   "que"
  ],
  "avoir": [
   "a",
   "voir"
  ],
  "salaires": [
   "sa",
   "lai",
   "res"
  ],
  "Déclarer": [
   "Dé",
   "cla",
   "rer"
  ],
  "Dès": [
   "Dès"
  ],
  "informé": [
   "in",
   "for",
   "mé"
  ],
  "déclare": [
   "dé",
   "cla",
   "re"
  ],
  "compte": [
   "comp",
   "te"
  ],
  "dimanches": [
   "di",
   "man",
   "ches"
  ],
  "fériés": [
   "fé",
   "riés"
  ],
  "Schéma": [
   "Sché",
   "ma"
  ],
  "informe": [
   "in",
   "for",
   "me"
  ],
  "journée": [
   "jour",
   "née"
  ],
  "tard": [
   "tard"
  ],
  "consulte": [
   "con",
   "sul",
   "te"
  ],
  "branches": [
   "bran",
   "ches"
  ],
  "parallèle": [
   "pa",
   "ra",
   "llè",
   "le"
  ],
  "établit": [
   "é",
   "ta",
   "blit"
  ],
  "certificat": [
   "cer",
   "ti",
   "fi",
   "cat"
  ],
  "initial": [
   "i",
   "ni",
   "tial"
  ],
  "envoie": [
   "en",
   "voie"
  ],
  "dès": [
   "dès"
  ],
  "hors": [
   "hors"
  ],
  "feuille": [
   "feu",
   "ille"
  ],
  "attestation": [
   "a",
   "ttes",
   "ta",
   "tion"
  ],
  "déclaration": [
   "dé",
   "cla",
   "ra",
   "tion"
  ],
  "pharmacien": [
   "phar",
   "ma",
   "cien"
  ],
  "kinésithérapeute": [
   "ki",
   "né",
   "si",
   "thé",
   "ra",
   "peu",
   "te"
  ],
  "liés": [
   "liés"
  ],
  "pris": [
   "pris"
  ],
  "tarif": [
   "ta",
   "rif"
  ],
  "base": [
   "ba",
   "se"
  ],
  "avance": [
   "a",
   "van",
   "ce"
  ],
  "frais": [
   "frais"
  ],
  "Que": [
   "Que"
  ],
  "quel": [
   "quel"
  ],
  "suit": [
   "suit"
  ],
  "paie": [
   "paie"
  ],
  "indemnisation": [
   "in",
   "dem",
   "ni",
   "sa",
   "tion"
  ],
  "médicaments": [
   "mé",
   "di",
   "ca",
   "ments"
  ],
  "radiographie": [
   "ra",
   "dio",
   "gra",
   "phie"
  ],
  "kinésithérapie": [
   "ki",
   "né",
   "si",
   "thé",
   "ra",
   "pie"
  ],
  "limite": [
   "li",
   "mi",
   "te"
  ],
  "tarifs": [
   "ta",
   "rifs"
  ],
  "grâce": [
   "grâ",
   "ce"
  ],
  "jour": [
   "jour"
  ],
  "payé": [
   "pa",
   "yé"
  ],
  "lendemain": [
   "len",
   "de",
   "main"
  ],
  "carence": [
   "ca",
   "ren",
   "ce"
  ],
  "er": [
   "er"
  ],
  "journalier": [
   "jour",
   "na",
   "lier"
  ],
  "garde": [
   "gar",
   "de"
  ],
  "séquelles": [
   "sé",
   "que",
   "lles"
  ],
  "problèmes": [
   "pro",
   "blè",
   "mes"
  ],
  "recevoir": [
   "re",
   "ce",
   "voir"
  ],
  "rente": [
   "ren",
   "te"
  ],
  "somme": [
   "so",
   "mme"
  ],
  "versée": [
   "ver",
   "sée"
  ],
  "régulièrement": [
   "ré",
   "gu",
   "liè",
   "re",
   "ment"
  ],
  "indemnisés": [
   "in",
   "dem",
   "ni",
   "sés"
  ],
  "ameli": [
   "a",
   "me",
   "li"
  ],
  "fr": [
   "fr"
  ],
  "Calculer": [
   "Cal",
   "cu",
   "ler"
  ],
  "Calcul": [
   "Cal",
   "cul"
  ],
  "Résultat": [
   "Ré",
   "sul",
   "tat"
  ],
  "Indemnité": [
   "Indem",
   "ni",
   "té"
  ],
  "Justifier": [
   "Jus",
   "ti",
   "fier"
  ],
  "auprès": [
   "au",
   "près"
  ],
  "rapidement": [
   "ra",
   "pi",
   "de",
   "ment"
  ],
  "Prévenu": [
   "Pré",
   "ve",
   "nu"
  ],
  "sous": [
   "sous"
  ],
  "remboursés": [
   "rem",
   "bour",
   "sés"
  ],
  "Proposer": [
   "Pro",
   "po",
   "ser"
  ],
  "travaille": [
   "tra",
   "va",
   "ille"
  ],
  "Lui": [
   "Lui"
  ],
  "former": [
   "for",
   "mer"
  ],
  "Action": [
   "Action"
  ],
  "accélérer": [
   "ac",
   "cé",
   "lé",
   "rer"
  ],
  "obligation": [
   "o",
   "bli",
   "ga",
   "tion"
  ],
  "versé": [
   "ver",
   "sé"
  ],
  "mensuelles": [
   "men",
   "su",
   "e",
   "lles"
  ],
  "annuelles": [
   "a",
   "nnu",
   "e",
   "lles"
  ],
  "décrites": [
   "dé",
   "cri",
   "tes"
  ]
 },
 "competences": {
  "C1": "Traiter une information",
  "C2": "Appliquer une démarche d’analyse",
  "C3": "Expliquer un phénomène, un enjeu, une disposition réglementaire",
  "C4": "Proposer une solution pour résoudre un problème",
  "C5": "Argumenter un choix"
 }
};
})(window);
