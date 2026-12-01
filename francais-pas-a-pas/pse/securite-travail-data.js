const WORDS = [
  {
    "word": "salarié",
    "theme": "Les personnes",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-salarie.webp"
    },
    "alt": "Un adulte en tenue de travail échange avec une responsable.",
    "definition": "Une personne qui travaille pour un employeur et reçoit un salaire.",
    "context": "Le travailleur à gauche est employé par cette entreprise."
  },
  {
    "word": "employeur",
    "theme": "Les personnes",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-employeur.webp"
    },
    "alt": "Une responsable reçoit un travailleur dans son bureau.",
    "definition": "La personne ou l’entreprise qui emploie les salariés.",
    "context": "Cette responsable dirige l’entreprise et emploie le travailleur."
  },
  {
    "word": "collègue",
    "theme": "Les personnes",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-collegue.webp"
    },
    "alt": "Deux adultes travaillent ensemble dans un rayon.",
    "definition": "Une personne avec qui on travaille.",
    "context": "Ces deux personnes travaillent dans la même équipe."
  },
  {
    "word": "médecin",
    "theme": "Les personnes",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-medecin.webp"
    },
    "alt": "Une professionnelle de santé examine un adulte en tenue de travail.",
    "definition": "Un professionnel de santé qui examine et soigne les personnes.",
    "context": "Cherche le nom du métier de la personne en blouse blanche."
  },
  {
    "word": "nouvel embauché",
    "theme": "Les personnes",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-nouvel-embauche.webp"
    },
    "alt": "Une responsable accueille un adulte à son arrivée dans l’entreprise.",
    "definition": "Un salarié qui vient de commencer à travailler dans une entreprise.",
    "context": "Le travailleur à gauche commence son premier jour dans cette entreprise."
  },
  {
    "word": "atelier",
    "theme": "Les lieux de travail",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-atelier.webp"
    },
    "alt": "Deux adultes sont devant un établi dans un local de réparation.",
    "definition": "Un lieu où l’on fabrique, entretient ou répare des objets.",
    "context": "Cherche le nom du lieu avec les outils et l’établi."
  },
  {
    "word": "chantier",
    "theme": "Les lieux de travail",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-chantier.webp"
    },
    "alt": "Un espace de construction avec des matériaux et du matériel.",
    "definition": "Un lieu où l’on réalise des travaux de construction ou de rénovation.",
    "context": "On construit un bâtiment dans ce lieu."
  },
  {
    "word": "poste de travail",
    "theme": "Les lieux de travail",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-poste-de-travail.webp"
    },
    "alt": "Une adulte travaille debout devant un établi.",
    "definition": "L’espace et le matériel utilisés par une personne pour faire son travail.",
    "context": "Cherche le nom de l’espace aménagé où cette personne travaille."
  },
  {
    "word": "accident du travail",
    "theme": "Les accidents",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-accident-du-travail.webp"
    },
    "alt": "Un travailleur perd l’équilibre sur un sol humide.",
    "definition": "Un événement soudain lié au travail qui provoque une blessure ou une atteinte à la santé.",
    "context": "Pendant son travail, cette personne tombe et se blesse. Cherche le nom de ce type d’accident."
  },
  {
    "word": "chute",
    "theme": "Les accidents",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-chute.webp"
    },
    "alt": "Un adulte perd l’équilibre dans une réserve.",
    "definition": "Le fait de tomber.",
    "context": "Cherche le nom de l’événement : cette personne tombe."
  },
  {
    "word": "coupure",
    "theme": "Les accidents",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-coupure.webp"
    },
    "alt": "Un professionnel a interrompu sa découpe et regarde son avant-bras.",
    "definition": "Une blessure faite par un objet tranchant.",
    "context": "La lame a entamé la peau du travailleur."
  },
  {
    "word": "blessure",
    "theme": "Les accidents",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-blessure.webp"
    },
    "alt": "Un adulte assis au sol tient son genou.",
    "definition": "Une atteinte au corps, par exemple une coupure ou une entorse.",
    "context": "Après être tombé, ce travailleur est atteint au genou. Cherche le mot général."
  },
  {
    "word": "douleur",
    "theme": "La santé",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-douleur.webp"
    },
    "alt": "Après avoir posé une caisse, un adulte porte une main au bas du dos.",
    "definition": "Une sensation désagréable dans une partie du corps : on a mal.",
    "context": "Cette personne a mal au bas du dos. Cherche le nom de ce qu’elle ressent."
  },
  {
    "word": "soins",
    "theme": "La santé",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-soins.webp"
    },
    "alt": "Une professionnelle de santé s’occupe du poignet bandé d’un adulte.",
    "definition": "Des gestes ou des traitements pour préserver ou améliorer la santé.",
    "context": "Examiner une blessure et faire un pansement font partie de ces gestes."
  },
  {
    "word": "arrêt de travail",
    "theme": "La santé",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-arret-de-travail.webp"
    },
    "alt": "Une professionnelle de santé remplit un document médical.",
    "definition": "Une période prescrite par un médecin pendant laquelle on ne travaille pas pour raison de santé.",
    "context": "Le médecin prescrit plusieurs jours sans travailler pour raison de santé."
  },
  {
    "word": "maladie professionnelle",
    "theme": "La santé",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-maladie-professionnelle.webp"
    },
    "alt": "Une travailleuse porte la main à son épaule ; le contexte précise l’origine de la maladie.",
    "definition": "Une maladie causée par le travail. Sa reconnaissance suit une démarche auprès de l’Assurance Maladie.",
    "context": "Dans cet exemple, une maladie liée aux gestes répétés a été reconnue par l’Assurance Maladie."
  },
  {
    "word": "prévenir",
    "theme": "Les démarches",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-prevenir.webp"
    },
    "alt": "Un travailleur au poignet bandé parle à une responsable.",
    "definition": "Informer une personne de ce qui s’est passé.",
    "context": "Le travailleur informe sa responsable de sa blessure. Cherche le verbe."
  },
  {
    "word": "déclarer",
    "theme": "Les démarches",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-declarer.webp"
    },
    "alt": "Une responsable remplit un document avec un travailleur.",
    "definition": "Transmettre officiellement les informations sur un événement.",
    "context": "L’employeur transmet officiellement les informations sur l’accident à l’Assurance Maladie. Cherche le verbe."
  },
  {
    "word": "formulaire",
    "theme": "Les démarches",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-formulaire.webp"
    },
    "alt": "Un document à cases et un stylo sont posés sur un bureau.",
    "definition": "Un document avec des cases ou des espaces à remplir.",
    "context": "Cherche le nom du document avec des cases que la responsable remplit."
  },
  {
    "word": "certificat médical",
    "theme": "Les démarches",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-certificat-medical.webp"
    },
    "alt": "Une professionnelle de santé écrit sur un document posé sur un porte-documents.",
    "definition": "Un document rédigé par un médecin pour attester des faits concernant la santé.",
    "context": "Le médecin écrit un document qui constate les blessures. Cherche le nom de ce document."
  },
  {
    "word": "salaire",
    "theme": "Les conséquences",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-salaire.webp"
    },
    "alt": "Une main désigne une zone de paiement sur un document, près d’une carte bancaire.",
    "definition": "L’argent versé par l’employeur en échange du travail réalisé.",
    "context": "Cette somme est versée par l’employeur en échange du travail."
  },
  {
    "word": "indemnités",
    "theme": "Les conséquences",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-indemnites.webp"
    },
    "alt": "Un document de paiement est placé à côté d’une carte bancaire et d’une calculatrice.",
    "definition": "Des sommes versées pour compenser une perte ou un dommage. Pendant un arrêt, elles peuvent compenser une partie du revenu.",
    "context": "Pendant l’arrêt, l’Assurance Maladie verse une somme pour compenser une partie du revenu."
  },
  {
    "word": "absence",
    "theme": "Les conséquences",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-absence.webp"
    },
    "alt": "Deux adultes échangent à un établi ; le contexte précise qu’un membre de l’équipe manque.",
    "definition": "Le fait de ne pas être présent, par exemple au travail.",
    "context": "Dans cet exemple, un membre de l’équipe ne peut pas venir travailler. Cherche le nom de cette situation."
  },
  {
    "word": "remplacement",
    "theme": "Les conséquences",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-remplacement.webp"
    },
    "alt": "Un adulte explique une tâche à une autre personne dans un local de réparation.",
    "definition": "Le fait de prendre la place d’une autre personne pour assurer son travail.",
    "context": "La personne en vert prend la place d’un travailleur absent pour assurer son travail."
  },
  {
    "word": "formation",
    "theme": "La prévention",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-formation.webp"
    },
    "alt": "Une responsable explique les règles de sécurité à un adulte.",
    "definition": "Un apprentissage pour acquérir des connaissances et des gestes utiles.",
    "context": "On apprend à un salarié à travailler en sécurité. Cherche le nom de cet apprentissage."
  },
  {
    "word": "consigne",
    "theme": "La prévention",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-consigne.webp"
    },
    "alt": "Une responsable montre un affichage de sécurité à un travailleur.",
    "definition": "Une instruction qui indique ce qu’il faut faire.",
    "context": "La responsable donne une instruction à respecter pour travailler en sécurité."
  },
  {
    "word": "protection collective",
    "theme": "La prévention",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-protection-collective.webp"
    },
    "alt": "Un compresseur est installé dans un caisson acoustique.",
    "definition": "Un dispositif qui protège les personnes exposées à un risque, sans être porté par chacune.",
    "context": "Le caisson réduit le bruit à la source pour les personnes qui travaillent autour."
  },
  {
    "word": "protection individuelle",
    "theme": "La prévention",
    "level": 2,
    "image": {
      "file": "images/c2/cap-c2-protection-individuelle.webp"
    },
    "alt": "Un adulte ajuste les deux coquilles d’un serre-tête antibruit.",
    "definition": "Un équipement porté par une personne pour la protéger d’un risque.",
    "context": "Cette personne porte un équipement qui protège ses oreilles."
  }
];
