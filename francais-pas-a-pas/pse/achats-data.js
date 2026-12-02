const WORDS = [
  {
    "word": "magasin",
    "level": 2,
    "theme": "Choisir un produit",
    "image": {
      "file": "images/d3/cap-d3-magasin.svg"
    },
    "alt": "Document pédagogique fictif : ESPACE DE VENTE ; Produits proposés ; Informations disponibles ; Une personne peut vous conseiller.",
    "definition": "Un lieu où des biens sont proposés à la vente.",
    "context": "Ce lieu propose plusieurs produits à acheter.",
    "supportLines": [
      "ESPACE DE VENTE",
      "Produits proposés",
      "Informations disponibles",
      "Une personne peut vous conseiller."
    ]
  },
  {
    "word": "vendeur",
    "level": 2,
    "theme": "Choisir un produit",
    "image": {
      "file": "images/d3/cap-d3-vendeur.webp"
    },
    "alt": "Deux adultes échangent autour de documents sur un bureau.",
    "definition": "Une personne qui propose des produits ou des services à la vente.",
    "context": "Dans ce scénario, cette personne explique le produit proposé à son client."
  },
  {
    "word": "client",
    "level": 2,
    "theme": "Choisir un produit",
    "image": {
      "file": "images/d3/cap-d3-client.webp"
    },
    "alt": "Deux adultes échangent autour de documents sur un bureau.",
    "definition": "Une personne qui achète ou envisage d’acheter un bien ou un service.",
    "context": "Dans ce scénario, cette personne se renseigne avant d’acheter."
  },
  {
    "word": "prix",
    "level": 2,
    "theme": "Acheter et payer",
    "image": {
      "file": "images/d3/cap-d3-prix.svg"
    },
    "alt": "Document pédagogique fictif : OFFRE POUR UN PRODUIT ; 12,50 € ; Montant à payer ; Exemple fictif",
    "definition": "La somme demandée en échange d’un bien ou d’un service.",
    "context": "L’affichage indique le montant à payer pour le produit.",
    "supportLines": [
      "OFFRE POUR UN PRODUIT",
      "12,50 €",
      "Montant à payer",
      "Exemple fictif"
    ]
  },
  {
    "word": "étiquette",
    "level": 2,
    "theme": "Acheter et payer",
    "image": {
      "file": "images/d3/cap-d3-etiquette.svg"
    },
    "alt": "Document pédagogique fictif : INFORMATIONS SUR UN PRODUIT ; Composition : ingrédients indiqués ; Quantité : 500 g ; À conserver au frais",
    "definition": "Un support qui donne des informations sur un produit.",
    "context": "Ce petit support indique la composition, la quantité et les conditions de conservation.",
    "supportLines": [
      "INFORMATIONS SUR UN PRODUIT",
      "Composition : ingrédients indiqués",
      "Quantité : 500 g",
      "À conserver au frais"
    ]
  },
  {
    "word": "achat",
    "level": 2,
    "theme": "Acheter et payer",
    "image": {
      "file": "images/d3/cap-d3-achat.svg"
    },
    "alt": "Document pédagogique fictif : UN PRODUIT POUR UN BESOIN ; Choisir le produit ; Lire ses caractéristiques ; Le payer et le recevoir",
    "definition": "L’action d’obtenir un bien ou un service en échange d’un paiement.",
    "context": "La personne choisit un produit et le paie. Cherche le nom de cette action.",
    "supportLines": [
      "UN PRODUIT POUR UN BESOIN",
      "Choisir le produit",
      "Lire ses caractéristiques",
      "Le payer et le recevoir"
    ]
  },
  {
    "word": "paiement",
    "level": 2,
    "theme": "Conserver les preuves",
    "image": {
      "file": "images/d3/cap-d3-paiement.svg"
    },
    "alt": "Document pédagogique fictif : MONTANT DEMANDÉ : 12,50 € ; Somme réglée : 12,50 € ; Reste dû : 0 € ; Exemple fictif",
    "definition": "L’action de régler une somme due.",
    "context": "La personne règle le montant demandé pour son produit.",
    "supportLines": [
      "MONTANT DEMANDÉ : 12,50 €",
      "Somme réglée : 12,50 €",
      "Reste dû : 0 €",
      "Exemple fictif"
    ]
  },
  {
    "word": "ticket de caisse",
    "level": 2,
    "theme": "Conserver les preuves",
    "image": {
      "file": "images/d3/cap-d3-ticket-de-caisse.svg"
    },
    "alt": "Document pédagogique fictif : EXEMPLE DE PREUVE DE VENTE ; Article A : 5 € ; Article B : 3 € ; Total réglé : 8 € · Date : 02/12/2026",
    "definition": "Un document remis après une vente qui détaille les achats.",
    "context": "Ce document indique les articles achetés, la date et le total réglé.",
    "supportLines": [
      "EXEMPLE DE PREUVE DE VENTE",
      "Article A : 5 €",
      "Article B : 3 €",
      "Total réglé : 8 € · Date : 02/12/2026"
    ]
  },
  {
    "word": "garantie",
    "level": 2,
    "theme": "Conserver les preuves",
    "image": {
      "file": "images/d3/cap-d3-garantie.svg"
    },
    "alt": "Document pédagogique fictif : PROTECTION DE L’ACHETEUR ; Produit non conforme ; Contacter le professionnel ; Conserver les preuves d’achat",
    "definition": "Une protection pouvant être mise en œuvre dans les conditions prévues.",
    "context": "Le document indique une protection applicable au produit dans certaines conditions.",
    "supportLines": [
      "PROTECTION DE L’ACHETEUR",
      "Produit non conforme",
      "Contacter le professionnel",
      "Conserver les preuves d’achat"
    ]
  },
  {
    "word": "réclamation",
    "level": 2,
    "theme": "Conserver les preuves",
    "image": {
      "file": "images/d3/cap-d3-reclamation.svg"
    },
    "alt": "Document pédagogique fictif : MESSAGE AU PROFESSIONNEL ; Le produit ne fonctionne pas. ; Je demande une solution. ; Je joins ma preuve d’achat.",
    "definition": "Une demande faite pour signaler un problème et chercher une solution.",
    "context": "Le produit reçu ne fonctionne pas ; la personne contacte le professionnel pour trouver une solution.",
    "supportLines": [
      "MESSAGE AU PROFESSIONNEL",
      "Le produit ne fonctionne pas.",
      "Je demande une solution.",
      "Je joins ma preuve d’achat."
    ]
  }
];
