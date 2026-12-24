window.RISQUE = {
 "titre": "Le risque de brûlure",
 "metier": "Restauration",
 "prenom": "Noé",
 "metierCourt": "commis de cuisine",
 "alt": "Une cuisine de restaurant très chaude : un jeune commis sort une plaque brûlante du four ouvert avec un simple torchon plié ; des gants anti-brûlures sont accrochés loin du four ; un chariot vide attend à côté.",
 "situation": [
  "Noé a 22 ans. Il est commis de cuisine depuis trois mois dans un restaurant.",
  "Un vendredi soir, en plein service, la cuisine est très chaude. Noé doit sortir du four une plaque de légumes rôtis. Les gants anti-brûlures sont rangés loin du four : il saisit la plaque avec un torchon plié. Le torchon glisse et sa paume touche le métal brûlant. Sa peau devient rouge et gonflée, puis des cloques apparaissent."
 ],
 "question": "Comment un seul geste a-t-il pu me brûler la main aussi gravement ?",
 "zones": {
  "noe": {
   "x": 42,
   "y": 22,
   "w": 13,
   "h": 61,
   "nom": "Noé"
  },
  "plaque": {
   "x": 56,
   "y": 40,
   "w": 16,
   "h": 8.5,
   "nom": "La plaque brûlante"
  },
  "torchon": {
   "x": 59,
   "y": 48.5,
   "w": 4.5,
   "h": 8,
   "nom": "Le torchon"
  },
  "gants": {
   "x": 88,
   "y": 20,
   "w": 9,
   "h": 21,
   "nom": "Les gants anti-brûlures"
  },
  "chariot": {
   "x": 23,
   "y": 34,
   "w": 18,
   "h": 35,
   "nom": "Le chariot"
  },
  "cuisine": {
   "x": 27,
   "y": 1,
   "w": 33,
   "h": 27,
   "nom": "La cuisine très chaude"
  },
  "collegue": {
   "x": 11,
   "y": 58,
   "w": 16,
   "h": 30,
   "nom": "La collègue"
  }
 },
 "ita": {
  "I": {
   "zone": "noe",
   "txt": "Noé, commis de cuisine de 22 ans"
  },
  "T": {
   "zone": "plaque",
   "txt": "Sortir une plaque de légumes du four"
  },
  "A": {
   "zone": "torchon",
   "txt": "Il saisit la plaque brûlante avec un torchon plié, en plein service"
  },
  "Ma": {
   "zone": "gants",
   "txt": "Un four, une plaque brûlante, un torchon ; des gants rangés loin"
  },
  "Mi": {
   "zone": "cuisine",
   "txt": "Une cuisine très chaude, un vendredi soir en plein service"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur l’objet chaud que Noé saisit.",
  "sources": [
   "plaque"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est la plaque brûlante qui sort du four.",
  "pieges": {
   "gants": "Les gants anti-brûlures sont une protection, accrochée trop loin du four.",
   "chariot": "Le chariot sert à poser la plaque près du four : c’est un moyen de prévention.",
   "noe": "Noé est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "La plaque brûlante sortie du four",
  "op": "Noé",
  "sit": "Noé sort la plaque du four avec un torchon plié, sans gants anti-brûlures",
  "evt": "Le torchon glisse et sa paume touche le métal brûlant",
  "dom": "Une brûlure de la paume, avec des cloques"
 },
 "padAnimation": "instant",
 "padFin": "Un seul contact suffit : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** le degré de la brûlure de Noé.",
  "options": [
   "Deuxième degré, car des cloques sont apparues",
   "Premier degré, car la peau est rouge",
   "Troisième degré, car la brûlure fait mal"
  ],
  "bonne": 0,
  "ok": "Oui. Au premier degré, la peau est rouge, sans cloque ; au deuxième degré, des cloques apparaissent ; au troisième degré, la peau est détruite en profondeur, blanchâtre ou noirâtre, parfois sans douleur. Une cuisine très chaude fatigue aussi, fait transpirer et peut déshydrater.",
  "ko": {
   "1": "La peau rouge sans cloque, c’est le premier degré. Ici, des cloques sont apparues.",
   "2": "Au troisième degré, les nerfs sont détruits : la plaie fait peu mal en son centre. Ici, ce sont des cloques."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : une brûlure profonde (troisième degré) peut laisser des cicatrices et une main moins mobile.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Relevé du chef de cuisine : des plaques et des plats brûlants sortent du four plusieurs dizaines de fois par service.",
  "gravite": 3,
  "proba": 4,
  "consGravite": "Une brûlure du troisième degré peut laisser des séquelles définitives : incapacité permanente (gravité 3).",
  "consProba": "Noé sort des plats brûlants des dizaines de fois par service (fréquente), sans gants : probabilité 4.",
  "ok": "Gravité 3 × probabilité 4 : priorité 1. Il faut agir tout de suite, en sortant les plaques avec une pince et en les posant sur un chariot près du four."
 },
 "jaugePrevention": "Contact avec le métal brûlant",
 "mesures": {
  "red": "Sortir les plaques avec une pince à poignée isolante et les poser sur un chariot près du four",
  "col": "Ventiler la cuisine et laisser de l’eau à disposition",
  "ind": "Porter des gants anti-brûlures rangés près du four",
  "for": "Former Noé aux bons gestes pour manipuler les plats chauds"
 },
 "mesuresFixes": {
  "sup": "Aucune mesure possible pour ce geste : une plaque sort toujours brûlante du four."
 },
 "priorite": {
  "consigne": "**Choisir** l’outil qui aurait évité la brûlure de Noé.",
  "options": [
   "Utiliser une pince à poignée isolante",
   "Utiliser un torchon plié en quatre",
   "Utiliser des gants de ménage en caoutchouc"
  ],
  "bonne": 0,
  "ok": "Oui : la pince tient la plaque sans que la main touche le métal brûlant.",
  "ko": {
   "1": "Un torchon, même plié, peut glisser : c’est ce qui est arrivé.",
   "2": "Des gants de ménage ne protègent pas de la chaleur : le caoutchouc peut même fondre sur la peau."
  }
 },
 "reponse": "Noé, ta brûlure est du **deuxième degré** : des cloques sont apparues. Le torchon plié a glissé et ta paume a touché le métal brûlant. Une plaque sort toujours brûlante du four : il faut la saisir avec une **pince à poignée isolante**, la poser sur un chariot près du four, et garder les **gants anti-brûlures près du four**. En cas de brûlure : **refroidir tout de suite sous l’eau courante tempérée**, faire alerter les secours et continuer jusqu’à leur avis.",
 "retenir": [
  "Le danger, c’est une **source de chaleur** : plaque, flamme, liquide, vapeur.",
  "Trois **degrés** de brûlure : rougeur, **cloques**, destruction profonde de la peau.",
  "Les dommages sont **immédiats**.",
  "Les protections doivent être **à portée de main**.",
  "Une cuisine très chaude fatigue et déshydrate : boire de l’eau."
 ],
 "sources": "Sources : cours de PSE « Le risque de brûlure » (CAP, C4) ; INRS, ED 6490 (brûlures dans les métiers de bouche) ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "brulure",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/brulure-1.jpg",
    "alt": "Un chariot en inox à étagères",
    "nom": "Le chariot de dépose",
    "type": "red",
    "info": "Posé **près du four**, il évite de traverser la cuisine avec une plaque brûlante."
   },
   {
    "img": "images/prev/brulure-2.jpg",
    "alt": "Des gants de four épais gris",
    "nom": "Les gants anti-brûlures",
    "type": "ind",
    "info": "Ils protègent **les mains de celui qui les porte** du contact avec le métal chaud."
   },
   {
    "img": "images/prev/brulure-3.jpg",
    "alt": "Un panneau triangulaire jaune montrant une surface chaude",
    "nom": "Le panneau « danger : surface chaude »",
    "type": "sig",
    "info": "**Triangle jaune = avertissement.** Il signale une surface brûlante.",
    "officiel": "W017"
   }
  ],
  "intrus": [
   "Les gants de ménage en caoutchouc"
  ],
  "formation": {
   "consigne": "**Choisir** la formation qui apprend à refroidir une brûlure et à alerter les secours.",
   "options": [
    "Le SST (sauveteur secouriste du travail)",
    "La PRAP",
    "La formation d’équipier de première intervention incendie"
   ],
   "bonne": 0,
   "ok": "Oui : le **sauveteur secouriste du travail** sait refroidir une brûlure, alerter et surveiller la victime.",
   "ko": {
    "1": "La PRAP concerne les efforts et les postures.",
    "2": "L’équipier de première intervention agit sur un début d’incendie, pas sur une victime brûlée."
   }
  }
 },
 "image": "images/brulure.jpg"
};
