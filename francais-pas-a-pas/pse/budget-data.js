const WORDS = [
  {
    "word": "salaire",
    "level": 2,
    "theme": "L’argent qui entre et qui sort",
    "image": {
      "file": "images/d2/cap-d2-salaire.webp"
    },
    "alt": "Une main indique un document financier ; une calculatrice et une carte sont à côté.",
    "definition": "La rémunération versée par un employeur à un salarié.",
    "context": "Cette somme est versée en échange du travail réalisé."
  },
  {
    "word": "revenu",
    "level": 2,
    "theme": "L’argent qui entre et qui sort",
    "image": {
      "file": "images/d2/cap-d2-revenu.svg"
    },
    "alt": "Document pédagogique fictif : ARGENT REÇU CE MOIS ; Travail : 1 400 € ; Autres sommes reçues : 100 € ; Total reçu : 1 500 €",
    "definition": "Une somme d’argent reçue au cours d’une période.",
    "context": "La personne reçoit de l’argent au cours du mois. Cherche le terme général.",
    "supportLines": [
      "ARGENT REÇU CE MOIS",
      "Travail : 1 400 €",
      "Autres sommes reçues : 100 €",
      "Total reçu : 1 500 €"
    ]
  },
  {
    "word": "dépense",
    "level": 2,
    "theme": "L’argent qui entre et qui sort",
    "image": {
      "file": "images/d2/cap-d2-depense.svg"
    },
    "alt": "Document pédagogique fictif : ARGENT UTILISÉ ; Un repas : 10 € ; Un trajet : 3 € ; Total payé : 13 €",
    "definition": "Une somme d’argent utilisée pour payer un bien ou un service.",
    "context": "La personne utilise de l’argent pour régler un achat.",
    "supportLines": [
      "ARGENT UTILISÉ",
      "Un repas : 10 €",
      "Un trajet : 3 €",
      "Total payé : 13 €"
    ]
  },
  {
    "word": "loyer",
    "level": 2,
    "theme": "Les dépenses du quotidien",
    "image": {
      "file": "images/d2/cap-d2-loyer.svg"
    },
    "alt": "Document pédagogique fictif : LOGEMENT LOUÉ ; Somme versée au propriétaire ; Chaque mois : 600 € ; Exemple fictif",
    "definition": "La somme versée pour utiliser un logement loué.",
    "context": "Cette somme est payée chaque mois pour le logement loué.",
    "supportLines": [
      "LOGEMENT LOUÉ",
      "Somme versée au propriétaire",
      "Chaque mois : 600 €",
      "Exemple fictif"
    ]
  },
  {
    "word": "facture",
    "level": 2,
    "theme": "Les dépenses du quotidien",
    "image": {
      "file": "images/d2/cap-d2-facture.svg"
    },
    "alt": "Document pédagogique fictif : ÉLECTRICITÉ ; Période : octobre ; Montant à payer : 42 € ; Date limite : indiquée sur le document",
    "definition": "Un document qui détaille un bien ou un service et la somme à payer.",
    "context": "Ce document détaille la consommation d’électricité et le montant à payer.",
    "supportLines": [
      "ÉLECTRICITÉ",
      "Période : octobre",
      "Montant à payer : 42 €",
      "Date limite : indiquée sur le document"
    ]
  },
  {
    "word": "courses",
    "level": 2,
    "theme": "Les dépenses du quotidien",
    "image": {
      "file": "images/d2/cap-d2-courses.svg"
    },
    "alt": "Document pédagogique fictif : LISTE POUR LA SEMAINE ; Pain ; Lait ; Légumes",
    "definition": "Des achats du quotidien, par exemple pour se nourrir.",
    "context": "La liste prévoit du pain, du lait et des légumes à acheter.",
    "supportLines": [
      "LISTE POUR LA SEMAINE",
      "Pain",
      "Lait",
      "Légumes"
    ]
  },
  {
    "word": "épargne",
    "level": 2,
    "theme": "Prévoir son budget",
    "image": {
      "file": "images/d2/cap-d2-epargne.webp"
    },
    "alt": "Un récipient en forme de cochon pour conserver de l’argent.",
    "definition": "Une somme d’argent mise de côté pour plus tard.",
    "context": "La personne met de l’argent de côté pour un projet ou un imprévu."
  },
  {
    "word": "budget",
    "level": 2,
    "theme": "Prévoir son budget",
    "image": {
      "file": "images/d2/cap-d2-budget.svg"
    },
    "alt": "Document pédagogique fictif : CE MOIS-CI ; Argent reçu : 1 500 € ; Sommes dépensées : 1 200 € ; Reste disponible : 300 €",
    "definition": "Une prévision ou un relevé des recettes et des dépenses sur une période.",
    "context": "Ce tableau rassemble l’argent reçu et les sommes dépensées pendant le mois.",
    "supportLines": [
      "CE MOIS-CI",
      "Argent reçu : 1 500 €",
      "Sommes dépensées : 1 200 €",
      "Reste disponible : 300 €"
    ]
  },
  {
    "word": "solde",
    "level": 2,
    "theme": "Prévoir son budget",
    "image": {
      "file": "images/d2/cap-d2-solde.svg"
    },
    "alt": "Document pédagogique fictif : ARGENT REÇU MOINS ARGENT DÉPENSÉ ; 1 500 € − 1 200 € ; Résultat : 300 € ; Exemple fictif",
    "definition": "La différence entre les recettes et les dépenses pour la période étudiée.",
    "context": "On retire les dépenses des recettes pour trouver ce qui reste.",
    "supportLines": [
      "ARGENT REÇU MOINS ARGENT DÉPENSÉ",
      "1 500 € − 1 200 €",
      "Résultat : 300 €",
      "Exemple fictif"
    ]
  },
  {
    "word": "crédit",
    "level": 2,
    "theme": "Prévoir son budget",
    "image": {
      "file": "images/d2/cap-d2-credit.svg"
    },
    "alt": "Document pédagogique fictif : EXEMPLE FICTIF ; Somme prêtée : 600 € ; Somme à rembourser : 660 € ; Conditions à lire avant de s’engager",
    "definition": "Une somme prêtée qu’il faut rembourser selon les conditions prévues.",
    "context": "L’organisme avance une somme que la personne devra rembourser.",
    "supportLines": [
      "EXEMPLE FICTIF",
      "Somme prêtée : 600 €",
      "Somme à rembourser : 660 €",
      "Conditions à lire avant de s’engager"
    ]
  }
];
