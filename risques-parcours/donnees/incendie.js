window.RISQUE = {
 "titre": "Le risque incendie",
 "metier": "Logistique",
 "prenom": "Maxime",
 "metierCourt": "agent de maintenance",
 "alt": "Une allée d’entrepôt vue d’en haut : un jeune homme à genoux coupe une petite étagère métallique vide, posée sur des tréteaux, avec une meuleuse ; des étincelles volent vers une pile de cartons vides ; un extincteur est accroché loin de lui ; une porte ouverte donne sur un atelier vide.",
 "situation": [
  "Maxime a 22 ans. Il est agent de maintenance depuis cinq mois dans un entrepôt de logistique.",
  "Il doit raccourcir une étagère métallique. Pour aller plus vite, il la meule sur place, dans une allée où sont empilés des cartons d’emballage vides. Les étincelles tombent sur les cartons, qui prennent feu en quelques secondes. Maxime essaie d’écarter un carton en flammes : le dos de sa main devient rouge, gonflé, avec une cloque. Une fumée noire envahit l’allée ; il tousse et respire mal en rejoignant la sortie."
 ],
 "question": "Comment quelques étincelles ont-elles pu provoquer un tel incendie ?",
 "zones": {
  "allee": {
   "x": 10,
   "y": 0,
   "w": 60,
   "h": 27,
   "nom": "L’allée de l’entrepôt"
  },
  "atelier": {
   "x": 73,
   "y": 3,
   "w": 25,
   "h": 34,
   "nom": "L’atelier"
  },
  "extincteur": {
   "x": 4,
   "y": 27,
   "w": 6,
   "h": 22,
   "nom": "L’extincteur"
  },
  "cartons": {
   "x": 76,
   "y": 40,
   "w": 24,
   "h": 52,
   "nom": "Les cartons"
  },
  "etagere": {
   "x": 22,
   "y": 63,
   "w": 37,
   "h": 19,
   "nom": "L’étagère"
  },
  "rayan": {
   "x": 36,
   "y": 27,
   "w": 22,
   "h": 36,
   "nom": "Maxime"
  },
  "meule": {
   "x": 48,
   "y": 52,
   "w": 14,
   "h": 13,
   "nom": "Meuleuse et étincelles"
  }
 },
 "ita": {
  "I": {
   "zone": "rayan",
   "txt": "Maxime, agent de maintenance de 22 ans"
  },
  "T": {
   "zone": "etagere",
   "txt": "Raccourcir une étagère métallique"
  },
  "A": {
   "zone": "cartons",
   "txt": "Il meule l’étagère sur place, sans éloigner les cartons"
  },
  "Ma": {
   "zone": "meule",
   "txt": "Une meuleuse, une étagère métallique, des cartons vides"
  },
  "Mi": {
   "zone": "allee",
   "txt": "Une allée d’entrepôt encombrée de cartons d’emballage"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur les deux éléments qui, ensemble, peuvent provoquer l’incendie.",
  "sources": [
   "meule",
   "cartons"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, ce sont les étincelles de la meuleuse près des cartons. Les étincelles sont la source d’inflammation, les cartons le combustible, et l’air apporte le comburant.",
  "pieges": {
   "extincteur": "L’extincteur sert à éteindre un début de feu : c’est un moyen de protection.",
   "atelier": "L’atelier est un endroit sans cartons : c’est là qu’il aurait fallu meuler.",
   "rayan": "Maxime est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "Les étincelles de la meuleuse près des cartons",
  "op": "Maxime",
  "sit": "Maxime meule l’étagère dans l’allée, à côté des cartons vides",
  "evt": "Les étincelles enflamment les cartons",
  "dom": "Une brûlure de la main et une intoxication par les fumées"
 },
 "padAnimation": "instant",
 "padFin": "En quelques secondes, le feu prend : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** pourquoi les fumées d’un incendie sont dangereuses.",
  "options": [
   "Elles contiennent des gaz toxiques, et le feu appauvrit l’air en oxygène",
   "Elles sont dangereuses seulement parce qu’elles sont très chaudes",
   "Elles gênent seulement la vue"
  ],
  "bonne": 0,
  "ok": "Oui. Les fumées contiennent des gaz toxiques (intoxication), et le feu consomme l’oxygène de l’air (asphyxie). Dans un incendie, ce sont elles qui tuent le plus souvent, avant les flammes.",
  "ko": {
   "1": "La chaleur brûle, mais le plus grave est ailleurs : les fumées manquent d’oxygène et contiennent des gaz toxiques.",
   "2": "Elles gênent la vue, mais surtout elles empêchent de respirer et intoxiquent."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : ici, les fumées d’un incendie peuvent tuer.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Donnée construite pour l’exercice : Maxime meule dans l’entrepôt environ une fois par mois ; à côté de cartons, les étincelles les enflamment très probablement.",
  "gravite": 4,
  "proba": 2,
  "consGravite": "Un incendie et ses fumées peuvent tuer : gravité 4.",
  "consProba": "Maxime meule rarement dans l’entrepôt (exposition rare), mais à côté des cartons le feu est probable : probabilité 2.",
  "ok": "Gravité 4 × probabilité 2 : priorité 2. Il faut réduire ce risque. Et comme le dommage possible est la mort, on n’attend pas : on interdit de meuler près des cartons."
 },
 "jaugePrevention": "Risque de départ de feu",
 "mesures": {
  "sup": "Meuler l’étagère à l’atelier, loin de tout carton",
  "red": "Limiter les cartons stockés dans l’allée ; meuler hors de l’atelier seulement avec un permis de feu",
  "col": "Installer un extincteur accessible et une alarme incendie",
  "ind": "Porter des gants et des vêtements de protection contre les flammes",
  "for": "Former l’équipe aux consignes incendie et à l’utilisation des extincteurs"
 },
 "priorite": {
  "options": [
   "Meuler à l’atelier, loin des cartons",
   "Porter des gants",
   "Afficher une consigne"
  ],
  "bonne": 0,
  "ok": "Oui : sans matière qui brûle près des étincelles, le feu ne peut pas prendre. C’est la mesure la plus efficace.",
  "ko": {
   "1": "Les gants protègent seulement les mains : ils n’empêchent pas le feu de prendre.",
   "2": "Une consigne informe, mais elle n’éloigne pas les étincelles des cartons."
  }
 },
 "reponse": "Maxime, il faut trois choses pour un feu : un **combustible** (les cartons), une **source d’inflammation** (les étincelles) et un **comburant** (l’oxygène de l’air). En meulant à côté des cartons, tu as tout réuni. Le plus dangereux, ce sont les **fumées** : elles contiennent des gaz toxiques, et le feu appauvrit l’air en oxygène. La bonne mesure : meuler à l’atelier, loin de tout combustible, garder l’allée dégagée et savoir utiliser l’extincteur.",
 "retenir": [
  "Un feu a besoin d’un **combustible**, d’une **source d’inflammation** et d’un **comburant** (l’oxygène de l’air).",
  "Les étincelles d’une meuleuse suffisent à enflammer des cartons.",
  "Les **fumées** tuent plus souvent que les flammes.",
  "On éloigne d’abord la source d’inflammation du combustible.",
  "On connaît les **consignes incendie** et l’emplacement des extincteurs."
 ],
 "sources": "Sources : cours de PSE « Le risque incendie » (CAP, C4) ; INRS, dossier « Incendie et explosion » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "incendie",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/incendie-1.jpg",
    "alt": "Un extincteur rouge",
    "nom": "L’extincteur",
    "type": "col",
    "info": "Il sert à éteindre **un début d’incendie**, pour protéger tout le monde."
   },
   {
    "img": "images/prev/incendie-2.jpg",
    "alt": "Une feuille de formulaire sur une planchette, avec une petite flamme",
    "nom": "Le permis de feu",
    "type": "org",
    "info": "Ce document **autorise et encadre** un travail par point chaud, comme meuler hors de l’atelier."
   },
   {
    "img": "images/prev/incendie-3.jpg",
    "alt": "Un panneau carré rouge montrant un extincteur",
    "nom": "Le panneau « extincteur »",
    "type": "sig",
    "info": "**Carré rouge = matériel incendie.** Il indique où se trouve l’extincteur.",
    "officiel": "F001"
   }
  ],
  "intrus": [
   "Le robinet d’incendie armé (RIA)"
  ],
  "formation": {
   "consigne": "**Choisir** la formation qui apprend à agir sur un début d’incendie.",
   "options": [
    "La formation d’équipier de première intervention",
    "La formation de sauveteur secouriste du travail",
    "La formation PRAP"
   ],
   "bonne": 0,
   "ok": "Oui : l’**équipier de première intervention** apprend à agir sur un début de feu. Et chaque salarié doit savoir donner l’alerte et utiliser les **moyens de première intervention**, comme l’extincteur.",
   "ko": {
    "1": "Le SST apprend à secourir une victime, pas à éteindre un feu.",
    "2": "La PRAP concerne les efforts et les postures, pas l’incendie."
   }
  }
 },
 "image": "images/incendie.jpg"
};
