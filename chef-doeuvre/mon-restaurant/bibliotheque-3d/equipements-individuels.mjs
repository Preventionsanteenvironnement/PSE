import {COMPLEMENTS} from './bibliotheque-vestiaire/catalogue-complements.mjs';
export const EQUIPEMENTS_INDIVIDUELS=[
  {
    "id": "epi-veste",
    "name": "Veste de cuisine",
    "category": "Équipements individuels · Tenue professionnelle",
    "family": "individual-equipment",
    "color": "#f4f0e6",
    "type": "Tenue de travail",
    "use": "Habillage professionnel au vestiaire.",
    "limits": "Une veste de cuisine ordinaire ne constitue pas automatiquement un EPI.",
    "sources": [
      "ED 6546"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#jacket",
    "keywords": "veste de cuisine tenue professionnelle restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "jacket",
    "size": [
      0.85,
      0.65,
      0.23
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "ED 6546",
        "titre": "ED 6546",
        "local": "/Users/brahms/Documents/INRS/Les-vetements-protection.pdf",
        "sha256": "897c4b0dbef7f68bed128cf51295b99d55c2d95706fd6f90e4b9d6d41d76f129",
        "pages": 60
      }
    ]
  },
  {
    "id": "epi-pantalon",
    "name": "Pantalon de cuisine",
    "category": "Équipements individuels · Tenue professionnelle",
    "family": "individual-equipment",
    "color": "#29364d",
    "type": "Tenue de travail",
    "use": "Tenue professionnelle de cuisine.",
    "limits": "La protection dépend du vêtement réel et de ses caractéristiques.",
    "sources": [
      "ED 6546"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#trousers",
    "keywords": "pantalon de cuisine tenue professionnelle restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "trousers",
    "size": [
      0.4,
      0.9,
      0.22
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "ED 6546",
        "titre": "ED 6546",
        "local": "/Users/brahms/Documents/INRS/Les-vetements-protection.pdf",
        "sha256": "897c4b0dbef7f68bed128cf51295b99d55c2d95706fd6f90e4b9d6d41d76f129",
        "pages": 60
      }
    ]
  },
  {
    "id": "epi-tablier",
    "name": "Tablier de cuisine",
    "category": "Équipements individuels · Tenue professionnelle",
    "family": "individual-equipment",
    "color": "#f0eadc",
    "type": "Tenue de travail",
    "use": "Protection de la tenue contre les salissures.",
    "limits": "Ne pas confondre avec un tablier certifié contre un risque donné.",
    "sources": [
      "ED 6546"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#apron",
    "keywords": "tablier de cuisine tenue professionnelle restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "apron",
    "size": [
      0.7,
      0.95,
      0.12
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "ED 6546",
        "titre": "ED 6546",
        "local": "/Users/brahms/Documents/INRS/Les-vetements-protection.pdf",
        "sha256": "897c4b0dbef7f68bed128cf51295b99d55c2d95706fd6f90e4b9d6d41d76f129",
        "pages": 60
      }
    ]
  },
  {
    "id": "epi-charlotte",
    "name": "Charlotte",
    "category": "Équipements individuels · Hygiène",
    "family": "individual-equipment",
    "color": "#d9e7ef",
    "type": "Accessoire d’hygiène",
    "use": "Maintien des cheveux dans la tenue choisie par l’établissement.",
    "limits": "Représentation d’hygiène ; aucune performance EPI attribuée.",
    "sources": [
      "inrs-epi"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#cap",
    "keywords": "charlotte hygiène restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "cap",
    "size": [
      0.52,
      0.34,
      0.46
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-epi",
        "titre": "Protection individuelle — Ce qu’il faut retenir",
        "url": "https://www.inrs.fr/demarche/protection-individuelle/ce-qu-il-faut-retenir.html"
      }
    ]
  },
  {
    "id": "epi-calot",
    "name": "Calot de cuisine",
    "category": "Équipements individuels · Hygiène",
    "family": "individual-equipment",
    "color": "#f8f6ef",
    "type": "Accessoire d’hygiène",
    "use": "Coiffure professionnelle.",
    "limits": "Ne protège pas contre les chocs ou les produits chimiques.",
    "sources": [
      "inrs-epi"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#calot",
    "keywords": "calot de cuisine hygiène restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "calot",
    "size": [
      0.48,
      0.22,
      0.48
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-epi",
        "titre": "Protection individuelle — Ce qu’il faut retenir",
        "url": "https://www.inrs.fr/demarche/protection-individuelle/ce-qu-il-faut-retenir.html"
      }
    ]
  },
  {
    "id": "epi-chaussures",
    "name": "Chaussures de travail antidérapantes",
    "category": "Équipements individuels · Pieds",
    "family": "individual-equipment",
    "color": "#27313d",
    "type": "Protection à choisir",
    "use": "Réduction du risque de glissade selon la chaussure réelle et le sol.",
    "limits": "Modèle visuel générique, sans marquage ni certification inventés.",
    "sources": [
      "ED 6509",
      "inrs-restauration"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#shoes",
    "keywords": "chaussures de travail antidérapantes pieds restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "shoes",
    "size": [
      0.54,
      0.23,
      0.46
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-restauration",
        "titre": "Restauration traditionnelle — Passez à l’action",
        "url": "https://www.inrs.fr/metiers/commerce-service/restaurants/restauration-traditionnelle-agir.html"
      },
      {
        "id": "ED 6509",
        "titre": "ED 6509",
        "local": "/Users/brahms/Documents/INRS/epi_pied_bas_de_jambe.pdf",
        "sha256": "86eea38b57e094e35ef052a008bf10f43f8fe6c6bb9bb560f9c8e4ef03569d87",
        "pages": 39
      }
    ]
  },
  {
    "id": "epi-bottes",
    "name": "Bottes de protection",
    "category": "Équipements individuels · Pieds",
    "family": "individual-equipment",
    "color": "#e9eee8",
    "type": "EPI selon modèle réel",
    "use": "Protection des pieds et du bas de jambe suivant le risque.",
    "limits": "Matière, semelle et performances à choisir selon l’usage réel.",
    "sources": [
      "ED 6509"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#boots",
    "keywords": "bottes de protection pieds restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "boots",
    "size": [
      0.54,
      0.55,
      0.46
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "ED 6509",
        "titre": "ED 6509",
        "local": "/Users/brahms/Documents/INRS/epi_pied_bas_de_jambe.pdf",
        "sha256": "86eea38b57e094e35ef052a008bf10f43f8fe6c6bb9bb560f9c8e4ef03569d87",
        "pages": 39
      }
    ]
  },
  {
    "id": "epi-gant-coupure",
    "name": "Gant de protection contre les coupures",
    "category": "Équipements individuels · Mains",
    "family": "individual-equipment",
    "color": "#a0adb9",
    "type": "EPI",
    "use": "Certaines opérations de découpe et d’épluchage.",
    "limits": "Niveau de résistance et compatibilité avec la tâche à vérifier ; pas de protection universelle.",
    "sources": [
      "inrs-restauration"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#glove",
    "keywords": "gant de protection contre les coupures mains restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "glove",
    "size": [
      0.21,
      0.32,
      0.08
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-restauration",
        "titre": "Restauration traditionnelle — Passez à l’action",
        "url": "https://www.inrs.fr/metiers/commerce-service/restaurants/restauration-traditionnelle-agir.html"
      }
    ]
  },
  {
    "id": "epi-gant-chaleur",
    "name": "Moufle de protection contre la chaleur",
    "category": "Équipements individuels · Mains",
    "family": "individual-equipment",
    "color": "#ca7046",
    "type": "EPI",
    "use": "Préhension d’éléments chauds avec un modèle adapté.",
    "limits": "Température, durée de contact et humidité : se référer à la notice du produit réel.",
    "sources": [
      "inrs-epi"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#mitten",
    "keywords": "moufle de protection contre la chaleur mains restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "mitten",
    "size": [
      0.23,
      0.32,
      0.09
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-epi",
        "titre": "Protection individuelle — Ce qu’il faut retenir",
        "url": "https://www.inrs.fr/demarche/protection-individuelle/ce-qu-il-faut-retenir.html"
      }
    ]
  },
  {
    "id": "epi-gant-chimique",
    "name": "Gant de protection chimique à manchette",
    "category": "Équipements individuels · Mains",
    "family": "individual-equipment",
    "color": "#2e9b91",
    "type": "EPI",
    "use": "Nettoyage avec un produit nécessitant cette protection.",
    "limits": "Choisir selon le produit, sa FDS et les données de perméation du fabricant.",
    "sources": [
      "inrs-chimique"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#long-glove",
    "keywords": "gant de protection chimique à manchette mains restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "long-glove",
    "size": [
      0.21,
      0.43,
      0.08
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-chimique",
        "titre": "Protection individuelle contre les risques chimiques",
        "url": "https://www.inrs.fr/risques/chimiques/protection-individuelle.html"
      }
    ]
  },
  {
    "id": "epi-lunettes",
    "name": "Lunettes de protection à branches",
    "category": "Équipements individuels · Yeux et visage",
    "family": "individual-equipment",
    "color": "#4283b1",
    "type": "EPI",
    "use": "Protection oculaire adaptée au risque identifié.",
    "limits": "Des lunettes à branches ne remplacent pas systématiquement des lunettes-masques.",
    "sources": [
      "inrs-chimique"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#glasses",
    "keywords": "lunettes de protection à branches yeux et visage restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "glasses",
    "size": [
      0.4,
      0.12,
      0.28
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-chimique",
        "titre": "Protection individuelle contre les risques chimiques",
        "url": "https://www.inrs.fr/risques/chimiques/protection-individuelle.html"
      }
    ]
  },
  {
    "id": "epi-lunettes-masque",
    "name": "Lunettes-masques de protection",
    "category": "Équipements individuels · Yeux et visage",
    "family": "individual-equipment",
    "color": "#307b86",
    "type": "EPI",
    "use": "Protection oculaire contre les risques couverts par le modèle réel.",
    "limits": "Étanchéité et résistance à vérifier ; une forme 3D ne prouve aucune performance.",
    "sources": [
      "inrs-chimique"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#goggles",
    "keywords": "lunettes-masques de protection yeux et visage restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "goggles",
    "size": [
      0.4,
      0.12,
      0.3
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-chimique",
        "titre": "Protection individuelle contre les risques chimiques",
        "url": "https://www.inrs.fr/risques/chimiques/protection-individuelle.html"
      }
    ]
  },
  {
    "id": "epi-ecran",
    "name": "Écran facial de protection",
    "category": "Équipements individuels · Yeux et visage",
    "family": "individual-equipment",
    "color": "#e4bc42",
    "type": "EPI",
    "use": "Protection du visage suivant le risque de projection.",
    "limits": "Compatibilité avec les autres protections à vérifier ; ne remplace pas toujours les lunettes.",
    "sources": [
      "inrs-chimique"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#shield",
    "keywords": "écran facial de protection yeux et visage restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "shield",
    "size": [
      0.45,
      0.5,
      0.4
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-chimique",
        "titre": "Protection individuelle contre les risques chimiques",
        "url": "https://www.inrs.fr/risques/chimiques/protection-individuelle.html"
      }
    ]
  },
  {
    "id": "epi-tablier-chimique",
    "name": "Tablier de protection chimique",
    "category": "Équipements individuels · Corps",
    "family": "individual-equipment",
    "color": "#278d83",
    "type": "EPI",
    "use": "Protection du corps contre des produits chimiques identifiés.",
    "limits": "Matériau et résistance adaptés au produit et à la durée d’exposition.",
    "sources": [
      "ED 6546",
      "inrs-chimique"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#apron",
    "keywords": "tablier de protection chimique corps restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "apron",
    "size": [
      0.7,
      0.95,
      0.12
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-chimique",
        "titre": "Protection individuelle contre les risques chimiques",
        "url": "https://www.inrs.fr/risques/chimiques/protection-individuelle.html"
      },
      {
        "id": "ED 6546",
        "titre": "ED 6546",
        "local": "/Users/brahms/Documents/INRS/Les-vetements-protection.pdf",
        "sha256": "897c4b0dbef7f68bed128cf51295b99d55c2d95706fd6f90e4b9d6d41d76f129",
        "pages": 60
      }
    ]
  },
  {
    "id": "epi-veste-froid",
    "name": "Veste de protection contre le froid",
    "category": "Équipements individuels · Corps",
    "family": "individual-equipment",
    "color": "#447a9f",
    "type": "EPI selon modèle réel",
    "use": "Travail au froid selon l’évaluation de la situation.",
    "limits": "Niveau d’isolation, durée et ensemble de la tenue à vérifier.",
    "sources": [
      "ED 6546"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#jacket",
    "keywords": "veste de protection contre le froid corps restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "jacket",
    "size": [
      0.85,
      0.65,
      0.23
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "ED 6546",
        "titre": "ED 6546",
        "local": "/Users/brahms/Documents/INRS/Les-vetements-protection.pdf",
        "sha256": "897c4b0dbef7f68bed128cf51295b99d55c2d95706fd6f90e4b9d6d41d76f129",
        "pages": 60
      }
    ]
  },
  {
    "id": "epi-casque-bruit",
    "name": "Casque antibruit",
    "category": "Équipements individuels · Audition",
    "family": "individual-equipment",
    "color": "#e5ad32",
    "type": "EPI",
    "use": "Protection contre le bruit lorsque l’évaluation la justifie.",
    "limits": "Pas un équipement systématique de cuisine ; atténuation et compatibilité à choisir.",
    "sources": [
      "inrs-epi"
    ],
    "checked": "2026-12-09",
    "quality": "Volume 3D stylisé original, dimensions indicatives ; fiche de repérage, pas une validation de poste",
    "model": "equipements-individuels-modeles.mjs#earmuffs",
    "keywords": "casque antibruit audition restauration vestiaire équipement protection individuelle",
    "equipmentFamily": "earmuffs",
    "size": [
      0.52,
      0.43,
      0.18
    ],
    "defaultY": 0,
    "sourceDetails": [
      {
        "id": "inrs-epi",
        "titre": "Protection individuelle — Ce qu’il faut retenir",
        "url": "https://www.inrs.fr/demarche/protection-individuelle/ce-qu-il-faut-retenir.html"
      }
    ]
  }
];

EQUIPEMENTS_INDIVIDUELS.push(...COMPLEMENTS);
