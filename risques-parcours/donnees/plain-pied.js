window.RISQUE = {
 "titre": "Le risque de chute de plain-pied",
 "metier": "Restauration",
 "prenom": "Hugo",
 "metierCourt": "employé polyvalent",
 "alt": "Une cuisine de restaurant : un jeune homme avance avec une pile de plateaux qui lui cache le sol ; devant lui, une flaque d’eau d’un seau renversé et un carton dans l’allée ; une serpillière et un panneau « sol glissant » restent rangés contre le mur.",
 "situation": [
  "Hugo a 24 ans. Il est employé polyvalent depuis quatre mois dans un restaurant.",
  "Un samedi midi, en plein service, il traverse la cuisine en portant une pile de plateaux qui lui cache le sol. Un seau d’eau vient d’être renversé et un carton de livraison est posé dans l’allée. Hugo glisse, se tord la cheville et doit arrêter le travail."
 ],
 "question": "Comment une simple glissade peut-elle m’empêcher de travailler pendant trois semaines ?",
 "zones": {
  "yanis": {
   "x": 23,
   "y": 53,
   "w": 10,
   "h": 25,
   "nom": "Hugo"
  },
  "plateaux": {
   "x": 25.5,
   "y": 37,
   "w": 9.5,
   "h": 16,
   "nom": "La pile de plateaux"
  },
  "regard": {
   "x": 24.5,
   "y": 32,
   "w": 5,
   "h": 6,
   "nom": "La vue de Hugo cachée"
  },
  "seau": {
   "x": 37,
   "y": 69,
   "w": 7,
   "h": 8,
   "nom": "Le seau renversé"
  },
  "flaque": {
   "x": 35,
   "y": 78,
   "w": 16,
   "h": 10,
   "nom": "L’eau au sol"
  },
  "carton": {
   "x": 49,
   "y": 63,
   "w": 10,
   "h": 16,
   "nom": "Le carton"
  },
  "serpi": {
   "x": 3,
   "y": 34,
   "w": 9,
   "h": 33,
   "nom": "Serpillière et panneau"
  },
  "cuisinier": {
   "x": 75,
   "y": 20,
   "w": 9,
   "h": 38,
   "nom": "Le cuisinier"
  },
  "cuisine": {
   "x": 46,
   "y": 6,
   "w": 23,
   "h": 17,
   "nom": "La cuisine en plein service"
  }
 },
 "ita": {
  "I": {
   "zone": "yanis",
   "txt": "Hugo, employé polyvalent de 24 ans"
  },
  "T": {
   "zone": "plateaux",
   "txt": "Porter des plateaux à travers la cuisine"
  },
  "A": {
   "zone": "regard",
   "txt": "Il traverse la cuisine en plein service, la pile de plateaux lui cache le sol"
  },
  "Ma": {
   "zone": "seau",
   "txt": "Une pile de plateaux, un seau renversé, un carton"
  },
  "Mi": {
   "zone": "cuisine",
   "txt": "La cuisine au sol mouillé et encombré, un samedi midi"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur les trois éléments du sol qui peuvent faire tomber Hugo.",
  "sources": [
   "flaque",
   "carton",
   "seau"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est le sol mouillé, le seau renversé et le carton laissé dans l’allée.",
  "pieges": {
   "serpi": "La serpillière et le panneau servent à essuyer et à signaler : ce sont des moyens de prévention, restés rangés.",
   "cuisinier": "Le cuisinier travaille à son poste : il n’est pas le danger.",
   "yanis": "Hugo est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "Le sol mouillé et le carton dans l’allée",
  "op": "Hugo",
  "sit": "Hugo traverse la cuisine en portant des plateaux qui lui cachent le sol",
  "evt": "Hugo glisse sur l’eau renversée",
  "dom": "Une entorse de la cheville"
 },
 "padAnimation": "instant",
 "padFin": "Un seul pas sur l’eau suffit : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** ce qui s’est passé dans la cheville de Hugo.",
  "options": [
   "Un ligament a été étiré ou déchiré",
   "Un os a été cassé",
   "Un muscle a été contusionné par le carton"
  ],
  "bonne": 0,
  "ok": "Oui, le médecin a constaté une entorse : un ligament étiré ou déchiré lors d’une torsion. Une chute peut aussi causer une fracture ou une contusion, et certaines laissent des séquelles définitives.",
  "ko": {
   "1": "Un os cassé, c’est une fracture : une torsion peut en causer une. Mais ici, le médecin a constaté une entorse, qui touche un ligament.",
   "2": "Une contusion est un choc avec un bleu. Ici, c’est la cheville qui s’est tordue."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : une chute peut laisser des séquelles définitives (une fracture mal consolidée, un genou abîmé).",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Donnée construite pour l’exercice : à chaque service, du liquide est renversé ou un carton traîne dans l’allée.",
  "gravite": 3,
  "proba": 4,
  "consGravite": "Une chute peut causer une fracture qui laisse des séquelles définitives : c’est une incapacité permanente possible (gravité 3).",
  "consProba": "Hugo traverse la cuisine à chaque service (fréquente), et le sol est souvent mouillé ou encombré : probabilité 4.",
  "ok": "Gravité 3 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Risque de glisser",
 "mesures": {
  "sup": "Essuyer tout de suite l’eau renversée et ranger le carton hors de l’allée",
  "red": "Porter moins de plateaux à la fois pour voir le sol",
  "col": "Installer un sol de cuisine peu glissant et l’entretenir",
  "ind": "Porter des chaussures à semelle antidérapante",
  "for": "Former l’équipe à signaler et à essuyer tout liquide renversé"
 },
 "priorite": {
  "options": [
   "Essuyer l’eau et ranger le carton",
   "Porter des chaussures à semelle antidérapante",
   "Afficher une consigne"
  ],
  "bonne": 0,
  "ok": "Oui : sans eau ni carton, pas de glissade. C’est la mesure la plus efficace.",
  "ko": {
   "1": "Les chaussures à semelle antidérapante aident, mais l’eau et le carton restent là.",
   "2": "Une consigne informe, mais le sol reste mouillé."
  }
 },
 "reponse": "Hugo, ta cheville s’est tordue en glissant : un **ligament** a été étiré ou déchiré, c’est une **entorse**, qui peut nécessiter plusieurs semaines d’arrêt de travail. Tu ne voyais pas le sol à cause des plateaux, et il était mouillé et encombré. Il faut **essuyer tout de suite** chaque liquide renversé, ranger les cartons, porter moins de plateaux à la fois, et des chaussures antidérapantes.",
 "retenir": [
  "Le danger, c’est un **sol** mouillé, glissant ou encombré.",
  "Une chute de plain-pied cause **entorses**, **fractures** et contusions.",
  "Certaines chutes laissent des **séquelles** définitives.",
  "On supprime d’abord le danger : essuyer, ranger.",
  "On garde toujours la **vue sur le sol** quand on porte une charge."
 ],
 "sources": "Sources : cours de PSE « Le risque de chute de plain-pied » (CAP, C4) ; INRS, dossier « Chutes de plain-pied » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "plain-pied",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/plain-pied-1.jpg",
    "alt": "Une dalle de sol grise à relief antidérapant",
    "nom": "Le revêtement de sol antidérapant",
    "type": "col",
    "info": "Il limite les glissades **pour tous ceux qui passent** dans la cuisine."
   },
   {
    "img": "images/prev/plain-pied-2.jpg",
    "alt": "Une chaussure de cuisine noire montrant sa semelle crantée",
    "nom": "La chaussure à semelle antidérapante",
    "type": "ind",
    "info": "Sa semelle accroche le sol : elle protège **celui qui la porte**."
   },
   {
    "img": "images/prev/plain-pied-3.jpg",
    "alt": "Un panneau triangulaire jaune montrant une personne qui glisse",
    "nom": "Le panneau « danger : surface glissante »",
    "type": "sig",
    "info": "**Triangle jaune = avertissement.** Il signale un sol glissant.",
    "officiel": "W011"
   }
  ],
  "intrus": [
   "Le panneau « danger : chute avec dénivellation »"
  ],
  "formation": {
   "consigne": "**Choisir** la formation qui apprend à porter secours à Hugo après sa chute.",
   "options": [
    "Le SST (sauveteur secouriste du travail)",
    "La PRAP (prévention des risques liés à l’activité physique)",
    "La formation d’équipier de première intervention incendie"
   ],
   "bonne": 0,
   "ok": "Oui : le **sauveteur secouriste du travail** sait protéger, alerter et secourir une victime en attendant les secours.",
   "ko": {
    "1": "La PRAP apprend à prévenir les risques liés aux efforts et aux postures, pas à porter secours.",
    "2": "L’équipier de première intervention apprend à agir sur un début d’incendie, pas à secourir un blessé."
   }
  }
 },
 "image": "images/plain-pied.jpg"
};
