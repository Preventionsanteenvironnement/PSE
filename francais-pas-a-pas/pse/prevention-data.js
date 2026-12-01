const WORDS = [
  {
    "word": "opérateur",
    "theme": "Le travail",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-operateur.webp"
    },
    "alt": "Une adulte travaille à un établi.",
    "definition": "La personne qui réalise une activité de travail.",
    "context": "Cherche le nom donné à la personne qui réalise le travail."
  },
  {
    "word": "tâche",
    "theme": "Le travail",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-tache.webp"
    },
    "alt": "Une salariée saisit un carton posé sur une palette.",
    "definition": "Le travail à réaliser, par exemple déplacer un carton.",
    "context": "Dans cet exemple, le travail demandé est de déplacer le carton. Comment nommer ce travail à réaliser ?"
  },
  {
    "word": "matériel",
    "theme": "Le travail",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-materiel.webp"
    },
    "alt": "Un établi avec des outils à portée de main.",
    "definition": "Les outils, les machines et les autres moyens utilisés pour travailler.",
    "context": "Les outils posés sur l’établi font partie de ces moyens de travail."
  },
  {
    "word": "milieu",
    "theme": "Le travail",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-milieu.webp"
    },
    "alt": "Un espace de travail avec un établi et des rangements.",
    "definition": "L’environnement dans lequel on travaille : les lieux, les ambiances et les personnes autour.",
    "context": "Le local, son éclairage et son bruit font partie de cet environnement de travail."
  },
  {
    "word": "poste de travail",
    "theme": "Le travail",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-poste-de-travail.webp"
    },
    "alt": "Une adulte travaille devant un établi aménagé.",
    "definition": "L’espace et les moyens utilisés par une personne pour réaliser son travail.",
    "context": "Cherche le nom de l’espace aménagé où cette personne travaille."
  },
  {
    "word": "couteau",
    "theme": "Les objets et les lieux",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-couteau.webp"
    },
    "alt": "Un outil de découpe avec une lame métallique et un manche.",
    "definition": "Un outil avec une lame et un manche, utilisé pour couper.",
    "context": "Cherche le nom de cet outil qui sert à découper."
  },
  {
    "word": "câble",
    "theme": "Les objets et les lieux",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-cable.webp"
    },
    "alt": "Un cordon électrique avec des connecteurs.",
    "definition": "Un ensemble de fils protégés par une gaine. Un cordon électrique relie des appareils.",
    "context": "Ce cordon électrique peut relier un appareil à une prise."
  },
  {
    "word": "produit d’entretien",
    "theme": "Les objets et les lieux",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-produit-d-entretien.webp"
    },
    "alt": "Une personne montre un bidon portant une étiquette de danger.",
    "definition": "Un produit utilisé pour nettoyer ou entretenir des surfaces ou du matériel.",
    "context": "Ce bidon contient un liquide utilisé pour nettoyer."
  },
  {
    "word": "sol mouillé",
    "theme": "Les objets et les lieux",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-sol-mouille.webp"
    },
    "alt": "Une flaque d’eau dans une allée de réserve.",
    "definition": "Une surface de circulation couverte d’eau ou d’un autre liquide. Elle peut faire glisser.",
    "context": "Il y a de l’eau sur la surface où l’on marche. Cherche les deux mots."
  },
  {
    "word": "danger",
    "theme": "Comprendre le risque",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-danger.webp"
    },
    "alt": "Une flaque d’eau sur le passage.",
    "definition": "Ce qui peut provoquer une blessure ou une atteinte à la santé.",
    "context": "Dans l’analyse du travail, cherche le terme général pour ce qui peut provoquer une blessure. Exemple : un sol mouillé."
  },
  {
    "word": "situation dangereuse",
    "theme": "Comprendre le risque",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-situation-dangereuse.webp"
    },
    "alt": "Un adulte marche dans une allée à proximité d’une flaque.",
    "definition": "Une situation dans laquelle une personne est exposée à un danger.",
    "context": "Une personne marche près de la flaque et peut y glisser. Cherche le nom de cette exposition."
  },
  {
    "word": "événement dangereux",
    "theme": "Comprendre le risque",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-evenement-dangereux.webp"
    },
    "alt": "Un adulte perd l’équilibre en glissant sur le sol humide.",
    "definition": "Un fait qui peut provoquer un dommage, par exemple le pied qui glisse.",
    "context": "Le pied glisse sur l’eau et déclenche la perte d’équilibre. Cherche le nom de cette étape."
  },
  {
    "word": "dommage",
    "theme": "Comprendre le risque",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-dommage.webp"
    },
    "alt": "Un adulte assis au sol tient son genou douloureux.",
    "definition": "Une blessure ou une autre atteinte à la santé.",
    "context": "Après la chute, le travailleur est blessé au genou. Cherche le nom général de cette atteinte à la santé."
  },
  {
    "word": "risque",
    "theme": "Comprendre le risque",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-risque.webp"
    },
    "alt": "Un adulte passe à proximité d’une flaque, avant toute chute.",
    "definition": "La possibilité de subir un dommage lorsqu’on est exposé à un danger. On évalue la probabilité et la gravité possibles.",
    "context": "Le travailleur pourrait tomber et se blesser. Cherche le mot qui désigne cette possibilité de subir un dommage."
  },
  {
    "word": "glisser",
    "theme": "Ce qui peut arriver",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-glisser.webp"
    },
    "alt": "Un pied dérape sur le sol humide tandis que l’adulte perd l’équilibre.",
    "definition": "Se déplacer involontairement sur une surface sans bien y adhérer.",
    "context": "Son pied dérape sur l’eau. Cherche le verbe qui décrit ce mouvement du pied."
  },
  {
    "word": "tomber",
    "theme": "Ce qui peut arriver",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-tomber.webp"
    },
    "alt": "Un adulte est en train de perdre l’équilibre.",
    "definition": "Perdre l’équilibre et aller vers le sol.",
    "context": "La personne perd l’équilibre et va vers le sol. Cherche le verbe."
  },
  {
    "word": "coupure",
    "theme": "Ce qui peut arriver",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-coupure.webp"
    },
    "alt": "Un professionnel a arrêté sa découpe et regarde son avant-bras.",
    "definition": "Une blessure provoquée par un objet tranchant.",
    "context": "La lame a entamé la peau du professionnel."
  },
  {
    "word": "brûlure",
    "theme": "Ce qui peut arriver",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-brulure.webp"
    },
    "alt": "Une professionnelle refroidit sa main sous l’eau d’un robinet.",
    "definition": "Une atteinte de la peau causée, par exemple, par la chaleur.",
    "context": "Dans cet exemple, la chaleur a abîmé la peau de la main."
  },
  {
    "word": "prévention",
    "theme": "Éviter l’accident",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-prevention.webp"
    },
    "alt": "Une professionnelle range un couteau dans un support dédié.",
    "definition": "Les actions menées avant qu’un dommage survienne pour éviter ou réduire les risques. On cherche d’abord à supprimer le danger.",
    "context": "Ranger les couteaux avant qu’un accident arrive fait partie de cette démarche."
  },
  {
    "word": "ranger",
    "theme": "Éviter l’accident",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-ranger.webp"
    },
    "alt": "Une personne place un couteau dans un support de rangement.",
    "definition": "Remettre un objet à sa place.",
    "context": "La professionnelle remet le couteau dans son support. Cherche le verbe."
  },
  {
    "word": "nettoyer",
    "theme": "Éviter l’accident",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-nettoyer.webp"
    },
    "alt": "Une personne racle la solution de lavage au sol ; une signalisation est en place.",
    "definition": "Enlever les salissures d’une surface ou d’un objet.",
    "context": "La personne enlève la solution de lavage et les salissures du sol. Cherche le verbe général."
  },
  {
    "word": "signaler",
    "theme": "Éviter l’accident",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-signaler.webp"
    },
    "alt": "Deux adultes échangent à propos d’une information sur un document.",
    "definition": "Faire connaître un problème ou un danger à une personne qui peut agir.",
    "context": "La salariée informe son responsable d’une anomalie repérée. Cherche le verbe."
  },
  {
    "word": "formation",
    "theme": "Éviter l’accident",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-formation.webp"
    },
    "alt": "Une responsable explique la sécurité à un travailleur.",
    "definition": "Un apprentissage pour acquérir les connaissances et les gestes utiles au travail.",
    "context": "La responsable apprend au salarié à travailler en sécurité. Comment nommer cet apprentissage ?"
  },
  {
    "word": "protection collective",
    "theme": "Se protéger",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-protection-collective.webp"
    },
    "alt": "Un compresseur est placé dans un caisson acoustique.",
    "definition": "Un dispositif qui protège les personnes exposées, sans être porté par chacune. Elle est prioritaire sur la protection individuelle.",
    "context": "Le caisson réduit le bruit à la source pour les personnes autour. Cherche le type de protection."
  },
  {
    "word": "protection individuelle",
    "theme": "Se protéger",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-protection-individuelle.webp"
    },
    "alt": "Un adulte ajuste un serre-tête antibruit sur ses oreilles.",
    "definition": "Un équipement porté par une personne pour la protéger d’un risque. Il complète les autres mesures nécessaires.",
    "context": "Cette personne porte un équipement qui protège ses oreilles. Cherche le type de protection."
  },
  {
    "word": "grille de protection",
    "theme": "Se protéger",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-grille-de-protection.webp"
    },
    "alt": "Un batteur-mélangeur avec une barrière métallique fermée autour de la cuve.",
    "definition": "Une barrière ajourée qui empêche d’atteindre une zone dangereuse d’une machine.",
    "context": "Cette barrière ajourée empêche les mains d’atteindre l’outil du batteur."
  },
  {
    "word": "gant",
    "theme": "Se protéger",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-gant.webp"
    },
    "alt": "Un équipement de protection de la main à manchette longue.",
    "definition": "Un équipement qui couvre la main. Il doit être adapté au risque à prévenir.",
    "context": "Cet équipement couvre la main et les doigts. Cherche le mot au singulier."
  },
  {
    "word": "lunettes de protection",
    "theme": "Se protéger",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-lunettes-de-protection.webp"
    },
    "alt": "Un équipement transparent de protection des yeux.",
    "definition": "Un équipement qui protège les yeux contre certains risques, par exemple des projections. Il doit être adapté au travail.",
    "context": "Cet équipement se porte devant les yeux pour les protéger."
  },
  {
    "word": "consigne",
    "theme": "Les consignes",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-consigne.webp"
    },
    "alt": "Une responsable montre un affichage de sécurité à un travailleur.",
    "definition": "Une instruction qui indique ce qu’il faut faire.",
    "context": "La responsable donne une instruction à respecter pour travailler en sécurité."
  },
  {
    "word": "pictogramme",
    "theme": "Les consignes",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-pictogramme.webp"
    },
    "alt": "Un disque bleu représentant des équipements de protection des mains.",
    "definition": "Un dessin simple qui transmet une information sans longue phrase.",
    "context": "Cherche le nom général de ce dessin qui transmet une information."
  },
  {
    "word": "interdiction",
    "theme": "Les consignes",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-interdiction.webp"
    },
    "alt": "Un symbole rouge barré avec une main.",
    "definition": "L’indication qu’une action n’est pas autorisée.",
    "context": "Le cercle rouge barré indique qu’on n’a pas le droit d’entrer. Cherche le nom de cette règle."
  },
  {
    "word": "obligation",
    "theme": "Les consignes",
    "level": 2,
    "image": {
      "file": "images/c3/cap-c3-obligation.webp"
    },
    "alt": "Un symbole bleu montrant la protection obligatoire des mains.",
    "definition": "L’indication qu’une action doit être réalisée.",
    "context": "Ce disque bleu indique qu’il faut porter des gants. Cherche le nom de cette règle."
  }
];
