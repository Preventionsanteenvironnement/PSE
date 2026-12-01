const WORDS = [
  {
    "word": "lit",
    "theme": "Le lit",
    "level": 2,
    "image": {
      "file": "images/lit.webp"
    },
    "alt": "Le meuble sur lequel on dort.",
    "definition": "Le meuble sur lequel on dort."
  },
  {
    "word": "oreiller",
    "theme": "Le lit",
    "level": 2,
    "image": {
      "file": "images/oreiller.webp"
    },
    "alt": "On pose sa tête dessus pour dormir.",
    "definition": "On pose sa tête dessus pour dormir."
  },
  {
    "word": "couverture",
    "theme": "Le lit",
    "level": 2,
    "image": {
      "file": "images/couverture.webp"
    },
    "alt": "Elle couvre le corps pour avoir chaud au lit.",
    "definition": "Elle couvre le corps pour avoir chaud au lit."
  },
  {
    "word": "matelas",
    "theme": "Le lit",
    "level": 2,
    "image": {
      "file": "images/matelas.webp"
    },
    "alt": "On se couche dessus. Il est posé sur le sommier.",
    "definition": "On se couche dessus. Il est posé sur le sommier."
  },
  {
    "word": "volet",
    "theme": "La chambre",
    "level": 2,
    "image": {
      "file": "images/volet.webp"
    },
    "alt": "On le ferme devant la fenêtre pour réduire la lumière.",
    "definition": "On le ferme devant la fenêtre pour réduire la lumière."
  },
  {
    "word": "lampe",
    "theme": "La chambre",
    "level": 2,
    "image": {
      "file": "images/lampe.webp"
    },
    "alt": "Elle éclaire la pièce quand on l’allume.",
    "definition": "Elle éclaire la pièce quand on l’allume."
  },
  {
    "word": "réveil",
    "theme": "La chambre",
    "level": 2,
    "image": {
      "file": "images/reveil.webp"
    },
    "alt": "Il sonne à l’heure choisie pour se réveiller.",
    "definition": "Il sonne à l’heure choisie pour se réveiller."
  },
  {
    "word": "chambre",
    "theme": "La chambre",
    "level": 2,
    "image": {
      "file": "images/chambre.webp"
    },
    "alt": "La pièce où l’on dort.",
    "definition": "La pièce où l’on dort."
  },
  {
    "word": "sommeil",
    "theme": "Les actions",
    "level": 2,
    "image": {
      "file": "images/sommeil.webp"
    },
    "alt": "Le temps pendant lequel on dort. Il aide le corps et le cerveau à récupérer.",
    "definition": "Le temps pendant lequel on dort. Il aide le corps et le cerveau à récupérer."
  },
  {
    "word": "dormir",
    "theme": "Les actions",
    "level": 2,
    "image": {
      "file": "images/dormir.webp"
    },
    "alt": "Pendant ce repos, on ne reste pas éveillé.",
    "definition": "Pendant ce repos, on ne reste pas éveillé."
  },
  {
    "word": "se coucher",
    "theme": "Les actions",
    "level": 2,
    "image": {
      "file": "images/se-coucher.webp"
    },
    "alt": "Aller au lit pour dormir.",
    "definition": "Aller au lit pour dormir."
  },
  {
    "word": "se réveiller",
    "theme": "Les actions",
    "level": 2,
    "image": {
      "file": "images/se-reveiller.webp"
    },
    "alt": "Arrêter de dormir et ouvrir les yeux.",
    "definition": "Arrêter de dormir et ouvrir les yeux."
  },
  {
    "word": "se lever",
    "theme": "Les actions",
    "level": 2,
    "image": {
      "file": "images/se-lever.webp"
    },
    "alt": "Quitter son lit et se mettre debout.",
    "definition": "Quitter son lit et se mettre debout."
  },
  {
    "word": "bâiller",
    "theme": "Les actions",
    "level": 2,
    "image": {
      "file": "images/bailler.webp"
    },
    "alt": "Ouvrir largement la bouche. Cela peut être un signe de sommeil.",
    "definition": "Ouvrir largement la bouche. Cela peut être un signe de sommeil."
  },
  {
    "word": "se reposer",
    "theme": "Les actions",
    "level": 2,
    "image": {
      "file": "images/se-reposer.webp"
    },
    "alt": "Faire une pause pour récupérer. On ne dort pas forcément.",
    "definition": "Faire une pause pour récupérer. On ne dort pas forcément."
  },
  {
    "word": "fatigue",
    "theme": "Les signes de fatigue",
    "level": 2,
    "image": {
      "file": "images/fatigue.webp"
    },
    "alt": "On manque d’énergie et on a besoin de repos.",
    "definition": "On manque d’énergie et on a besoin de repos.",
    "context": "Après une journée chargée, cette personne manque d’énergie."
  },
  {
    "word": "somnolence",
    "theme": "Les signes de fatigue",
    "level": 2,
    "image": {
      "file": "images/somnolence.webp"
    },
    "alt": "On a du mal à rester éveillé : on a envie de dormir.",
    "definition": "On a du mal à rester éveillé : on a envie de dormir.",
    "context": "Cette personne a du mal à rester éveillée."
  },
  {
    "word": "jour",
    "theme": "Les repères",
    "level": 2,
    "image": {
      "file": "images/jour.webp"
    },
    "alt": "La période où le soleil éclaire dehors.",
    "definition": "La période où le soleil éclaire dehors."
  },
  {
    "word": "nuit",
    "theme": "Les repères",
    "level": 2,
    "image": {
      "file": "images/nuit.webp"
    },
    "alt": "La période où il fait sombre dehors.",
    "definition": "La période où il fait sombre dehors."
  },
  {
    "word": "matin",
    "theme": "Les repères",
    "level": 2,
    "image": {
      "file": "images/matin.webp"
    },
    "alt": "Le début de la journée.",
    "definition": "Le début de la journée."
  },
  {
    "word": "soir",
    "theme": "Les repères",
    "level": 2,
    "image": {
      "file": "images/soir.webp"
    },
    "alt": "La fin de la journée, avant la nuit.",
    "definition": "La fin de la journée, avant la nuit."
  },
  {
    "word": "heure",
    "theme": "Les repères",
    "level": 2,
    "image": {
      "file": "images/heure.webp"
    },
    "alt": "Le réveil ou l’horloge permet de la lire.",
    "definition": "Le réveil ou l’horloge permet de la lire."
  },
  {
    "word": "température",
    "theme": "Les repères",
    "level": 2,
    "image": {
      "file": "images/temperature.webp"
    },
    "alt": "Elle indique si la pièce est plus chaude ou plus fraîche.",
    "definition": "Elle indique si la pièce est plus chaude ou plus fraîche."
  },
  {
    "word": "sieste",
    "theme": "Les habitudes",
    "level": 2,
    "image": {
      "file": "images/sieste.webp"
    },
    "alt": "Un temps de sommeil pendant la journée.",
    "definition": "Un temps de sommeil pendant la journée."
  },
  {
    "word": "écran",
    "theme": "Les habitudes",
    "level": 2,
    "image": {
      "file": "images/ecran.webp"
    },
    "alt": "La surface lumineuse où l’on voit des images sur un appareil.",
    "definition": "La surface lumineuse où l’on voit des images sur un appareil."
  },
  {
    "word": "téléphone",
    "theme": "Les habitudes",
    "level": 2,
    "image": {
      "file": "images/telephone.webp"
    },
    "alt": "Cet appareil permet notamment d’appeler et d’envoyer des messages.",
    "definition": "Cet appareil permet notamment d’appeler et d’envoyer des messages."
  },
  {
    "word": "café",
    "theme": "Les habitudes",
    "level": 2,
    "image": {
      "file": "images/cafe.webp"
    },
    "alt": "Une boisson qui contient généralement de la caféine. Elle peut gêner le sommeil.",
    "definition": "Une boisson qui contient généralement de la caféine. Elle peut gêner le sommeil."
  },
  {
    "word": "repas",
    "theme": "Les habitudes",
    "level": 2,
    "image": {
      "file": "images/repas.webp"
    },
    "alt": "Le moment où l’on mange.",
    "definition": "Le moment où l’on mange."
  },
  {
    "word": "activité physique",
    "theme": "Les habitudes",
    "level": 2,
    "image": {
      "file": "images/activite-physique.webp"
    },
    "alt": "Bouger son corps, par exemple marcher. Ce n’est pas seulement faire du sport.",
    "definition": "Bouger son corps, par exemple marcher. Ce n’est pas seulement faire du sport."
  },
  {
    "word": "lumière",
    "theme": "L’environnement",
    "level": 2,
    "image": {
      "file": "images/lumiere.webp"
    },
    "alt": "Elle permet de voir ce qui nous entoure.",
    "definition": "Elle permet de voir ce qui nous entoure."
  },
  {
    "word": "obscurité",
    "theme": "L’environnement",
    "level": 2,
    "image": {
      "file": "images/obscurite.webp"
    },
    "alt": "Il y a très peu ou pas de lumière. On dit aussi « le noir ».",
    "definition": "Il y a très peu ou pas de lumière. On dit aussi « le noir ».",
    "context": "Les volets sont fermés et toutes les lampes sont éteintes."
  },
  {
    "word": "bruit",
    "theme": "L’environnement",
    "level": 2,
    "image": {
      "file": "images/bruit.webp"
    },
    "alt": "Un son qui peut gêner, par exemple celui d’un aspirateur.",
    "definition": "Un son qui peut gêner, par exemple celui d’un aspirateur."
  },
  {
    "word": "calme",
    "theme": "L’environnement",
    "level": 2,
    "image": {
      "file": "images/calme.webp"
    },
    "alt": "Un endroit avec peu de bruit, où l’on peut se détendre.",
    "definition": "Un endroit avec peu de bruit, où l’on peut se détendre.",
    "context": "Dans cette pièce, il y a peu de bruit."
  },
  {
    "word": "chaleur",
    "theme": "L’environnement",
    "level": 2,
    "image": {
      "file": "images/chaleur.webp"
    },
    "alt": "Quand la température est élevée, on peut avoir trop chaud.",
    "definition": "Quand la température est élevée, on peut avoir trop chaud."
  }
];
