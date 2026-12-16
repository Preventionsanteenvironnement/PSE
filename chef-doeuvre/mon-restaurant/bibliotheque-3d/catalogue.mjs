import {CATALOGUE_50} from './restaurant50/catalogue.mjs';
import {RESTAURANT_MAGASINS_23} from './restaurant23/catalogue.mjs';
import {CATALOGUE_28} from './restaurant28/catalogue.mjs';
import {RESTAURANT_MAGASINS_20} from './restaurant20/catalogue.mjs';
import {RESTAURANT_MAGASINS_18} from './restaurant18/catalogue.mjs';
import {RESTAURANT_MAGASINS_17} from './restaurant17/catalogue.mjs';
import {RESTAURANT_MAGASINS_16} from './restaurant16/catalogue.mjs';
import {RESTAURANT_MAGASINS_15} from './restaurant15/catalogue.mjs';
import {RESTAURANT_MAGASINS_14} from './restaurant14/catalogue.mjs';
import {RESTAURANT_MAGASINS_13} from './restaurant13/catalogue.mjs';
import {RESTAURANT_MAGASINS_12} from './restaurant12/catalogue.mjs';
import {RESTAURANT_MAGASINS_11} from './restaurant11/catalogue.mjs';
import {RESTAURANT_MAGASINS_10} from './restaurant10/catalogue.mjs';
import {RESTAURANT_MAGASINS_9} from './restaurant9/catalogue.mjs';
import {RESTAURANT_MAGASINS_8} from './restaurant8/catalogue.mjs';
import {RESTAURANT_MAGASINS_7} from './restaurant7/catalogue.mjs';
import {RESTAURANT_MAGASINS_5} from './restaurant5/catalogue.mjs';
import {RESTAURANT_MAGASINS_4} from './restaurant4/catalogue.mjs';
import {RESTAURANT_MAGASINS_3} from './restaurant3/catalogue.mjs';
import {RESTAURANT_MAGASINS_2} from './restaurant2/catalogue.mjs';
import {RESTAURANT_MAGASINS_1} from './restaurant/catalogue.mjs';
import {PSR_COMPLEMENTS} from './psr/catalogue.mjs';
import {MACHINES} from './machines/catalogue.mjs';
import {SECURITE} from './securite/catalogue.mjs';
import {ENTRETIEN} from './entretien/catalogue.mjs';
import {USTENSILES} from './preparation/catalogue.mjs';
import {SERVICE} from './service/catalogue.mjs';
import {PERSONNAGES} from './personnages-core.mjs';
import {EQUIPEMENTS_INDIVIDUELS} from './equipements-individuels.mjs';
export const CATALOGUE=[
  {
    "id": "table",
    "name": "Table inox de préparation",
    "category": "Préparation",
    "family": "table",
    "size": [
      1.8,
      0.94,
      0.8
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "chair",
    "name": "Chaise de collectivité",
    "category": "Restaurant",
    "family": "chair",
    "size": [
      0.5,
      0.96,
      0.53
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "fridge",
    "name": "Armoire frigorifique positive",
    "category": "Froid",
    "family": "fridge",
    "size": [
      0.84,
      2.23,
      0.88
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "freezer",
    "name": "Armoire frigorifique négative",
    "category": "Froid",
    "family": "fridge",
    "size": [
      0.84,
      2.23,
      0.88
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "glass-fridge",
    "name": "Armoire froide vitrée",
    "category": "Froid",
    "family": "glass-fridge",
    "size": [
      0.84,
      2.23,
      0.88
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "blast-chiller",
    "name": "Cellule de refroidissement",
    "category": "Froid",
    "family": "fridge",
    "size": [
      0.85,
      2.2,
      0.9
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "oven",
    "name": "Four mixte sur piètement",
    "category": "Cuisson",
    "family": "oven",
    "size": [
      0.9,
      1.8,
      0.8
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "convection",
    "name": "Four à convection",
    "category": "Cuisson",
    "family": "oven",
    "size": [
      0.9,
      1.45,
      0.75
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "microwave",
    "name": "Four à micro-ondes",
    "category": "Cuisson",
    "family": "microwave",
    "size": [
      0.52,
      0.32,
      0.4
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "range",
    "name": "Fourneau à quatre feux",
    "category": "Cuisson",
    "family": "range",
    "size": [
      1.2,
      0.9,
      0.8
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "island",
    "name": "Îlot de cuisson",
    "category": "Cuisson",
    "family": "range",
    "size": [
      2.4,
      0.9,
      1.2
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "fryer",
    "name": "Friteuse sur pied",
    "category": "Cuisson",
    "family": "fryer",
    "size": [
      0.45,
      1.05,
      0.75
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "griddle",
    "name": "Plaque à griller",
    "category": "Cuisson",
    "family": "griddle",
    "size": [
      0.6,
      0.9,
      0.7
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "hood",
    "name": "Hotte d’extraction",
    "category": "Cuisson",
    "family": "hood",
    "size": [
      2.4,
      0.65,
      1.3
    ],
    "defaultY": 2.15,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "sink",
    "name": "Plonge inox à un bac",
    "category": "Lavage",
    "family": "sink",
    "size": [
      1.2,
      1.2,
      0.7
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "double-sink",
    "name": "Plonge à deux bacs et douchette",
    "category": "Lavage",
    "family": "sink",
    "size": [
      1.8,
      1.45,
      0.75
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "handwash",
    "name": "Lave-mains inox",
    "category": "Hygiène",
    "family": "sink",
    "size": [
      0.45,
      0.55,
      0.42
    ],
    "defaultY": 0.55,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "dishwasher",
    "name": "Lave-vaisselle à capot",
    "category": "Lavage",
    "family": "dishwasher",
    "size": [
      0.7,
      1.6,
      0.8
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "sorting-table",
    "name": "Table de tri vide-déchets",
    "category": "Lavage",
    "family": "sorting",
    "size": [
      1.6,
      0.9,
      0.75
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "exit-table",
    "name": "Table de sortie de lave-vaisselle",
    "category": "Lavage",
    "family": "table",
    "size": [
      1.4,
      0.9,
      0.7
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "shelf",
    "name": "Étagère inox à quatre niveaux",
    "category": "Rangement",
    "family": "shelf",
    "size": [
      1.2,
      1.8,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "cabinet",
    "name": "Armoire inox à deux portes",
    "category": "Rangement",
    "family": "cabinet",
    "size": [
      1.2,
      1.95,
      0.55
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "blue-cabinet",
    "name": "Armoire bleue à denrées sèches",
    "category": "Rangement",
    "family": "cabinet",
    "size": [
      0.9,
      1.95,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "low-cabinet",
    "name": "Meuble bas inox",
    "category": "Rangement",
    "family": "cabinet",
    "size": [
      1.4,
      0.85,
      0.65
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "locker",
    "name": "Armoire-vestiaire",
    "category": "Rangement",
    "family": "locker",
    "size": [
      0.6,
      1.85,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "safety-cabinet",
    "name": "Armoire de sécurité",
    "category": "Entretien",
    "family": "cabinet",
    "size": [
      0.9,
      1.9,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "rack",
    "name": "Chariot-échelle à glissières",
    "category": "Chariots",
    "family": "rack",
    "size": [
      0.55,
      1.75,
      0.7
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "trolley",
    "name": "Chariot inox de service",
    "category": "Chariots",
    "family": "trolley",
    "size": [
      0.85,
      0.95,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "tray-trolley",
    "name": "Chariot porte-plateaux",
    "category": "Chariots",
    "family": "rack",
    "size": [
      0.7,
      1.6,
      0.6
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "cleaning-cart",
    "name": "Chariot de lavage à deux seaux",
    "category": "Entretien",
    "family": "cleaning",
    "size": [
      0.85,
      1.05,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "bin",
    "name": "Poubelle à pédale",
    "category": "Hygiène",
    "family": "bin",
    "size": [
      0.4,
      0.65,
      0.4
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "bag-holder",
    "name": "Support de sac à couvercle",
    "category": "Hygiène",
    "family": "bag",
    "size": [
      0.45,
      0.95,
      0.45
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "dining-table",
    "name": "Table de restaurant",
    "category": "Restaurant",
    "family": "dining",
    "size": [
      1.2,
      0.75,
      0.8
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "round-table",
    "name": "Table ronde",
    "category": "Restaurant",
    "family": "round",
    "size": [
      1.1,
      0.75,
      1.1
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "screen",
    "name": "Paravent",
    "category": "Restaurant",
    "family": "screen",
    "size": [
      1.5,
      1.6,
      0.12
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "self-counter",
    "name": "Banque de distribution",
    "category": "Service",
    "family": "counter",
    "size": [
      2.4,
      1.35,
      0.9
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "bain-marie",
    "name": "Bain-marie de service",
    "category": "Service",
    "family": "counter",
    "size": [
      1.2,
      1.25,
      0.8
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "coffee",
    "name": "Machine à café",
    "category": "Service",
    "family": "coffee",
    "size": [
      0.5,
      0.55,
      0.45
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "sealer",
    "name": "Thermoscelleuse",
    "category": "Service",
    "family": "sealer",
    "size": [
      0.5,
      0.45,
      0.6
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "pot",
    "name": "Marmite à deux anses",
    "category": "Ustensiles",
    "family": "pot",
    "size": [
      0.4,
      0.3,
      0.32
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "pan",
    "name": "Poêle",
    "category": "Ustensiles",
    "family": "pan",
    "size": [
      0.5,
      0.09,
      0.3
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "gn-pan",
    "name": "Bac gastronorme",
    "category": "Ustensiles",
    "family": "tray",
    "size": [
      0.53,
      0.1,
      0.325
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "plate",
    "name": "Assiette",
    "category": "Vaisselle",
    "family": "plate",
    "size": [
      0.26,
      0.025,
      0.26
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "glass",
    "name": "Verre",
    "category": "Vaisselle",
    "family": "glass",
    "size": [
      0.08,
      0.12,
      0.08
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "wash-basket",
    "name": "Casier de lavage",
    "category": "Lavage",
    "family": "basket",
    "size": [
      0.5,
      0.12,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "board",
    "name": "Planche à découper",
    "category": "Ustensiles",
    "family": "board",
    "size": [
      0.5,
      0.025,
      0.3
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "knife",
    "name": "Couteau de cuisine",
    "category": "Ustensiles",
    "family": "knife",
    "size": [
      0.32,
      0.025,
      0.04
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "ladle",
    "name": "Louche",
    "category": "Ustensiles",
    "family": "ladle",
    "size": [
      0.1,
      0.06,
      0.36
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "soap",
    "name": "Distributeur de savon",
    "category": "Hygiène",
    "family": "soap",
    "size": [
      0.12,
      0.25,
      0.13
    ],
    "defaultY": 1.15,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "paper",
    "name": "Distributeur d’essuie-mains",
    "category": "Hygiène",
    "family": "paper",
    "size": [
      0.28,
      0.32,
      0.16
    ],
    "defaultY": 1.15,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "extinguisher",
    "name": "Extincteur",
    "category": "Sécurité",
    "family": "extinguisher",
    "size": [
      0.2,
      0.65,
      0.2
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "emergency",
    "name": "Bouton d’arrêt d’urgence",
    "category": "Sécurité",
    "family": "emergency",
    "size": [
      0.12,
      0.15,
      0.1
    ],
    "defaultY": 1.15,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "first-aid",
    "name": "Armoire à pharmacie",
    "category": "Sécurité",
    "family": "first-aid",
    "size": [
      0.4,
      0.45,
      0.15
    ],
    "defaultY": 1.15,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "clock",
    "name": "Horloge murale",
    "category": "Bâtiment",
    "family": "clock",
    "size": [
      0.3,
      0.3,
      0.06
    ],
    "defaultY": 1.8,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "notice",
    "name": "Tableau d’affichage",
    "category": "Bâtiment",
    "family": "notice",
    "size": [
      1,
      0.7,
      0.04
    ],
    "defaultY": 1.15,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "drain",
    "name": "Siphon de sol",
    "category": "Bâtiment",
    "family": "drain",
    "size": [
      0.2,
      0.015,
      0.2
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "water-heater",
    "name": "Ballon d’eau chaude",
    "category": "Bâtiment",
    "family": "water-heater",
    "size": [
      0.5,
      1,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "dilution",
    "name": "Centrale de dilution",
    "category": "Entretien",
    "family": "dilution",
    "size": [
      0.3,
      0.5,
      0.15
    ],
    "defaultY": 1.15,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "scale",
    "name": "Balance à plateau",
    "category": "Préparation",
    "family": "scale",
    "size": [
      0.4,
      0.42,
      0.45
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "peeler",
    "name": "Éplucheuse à légumes",
    "category": "Préparation",
    "family": "peeler",
    "size": [
      0.55,
      0.95,
      0.65
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "open-cabinet",
    "name": "Armoire de rangement ouverte",
    "category": "Rangement",
    "family": "open-cabinet",
    "size": [
      1,
      1.9,
      0.55
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "mop-bin",
    "name": "Bac de pré-imprégnation",
    "category": "Entretien",
    "family": "mop-bin",
    "size": [
      0.5,
      0.9,
      0.35
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "vacuum",
    "name": "Aspirateur eau et poussières",
    "category": "Entretien",
    "family": "vacuum",
    "size": [
      0.5,
      0.7,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "mop-rack",
    "name": "Support à manches et porte-balais",
    "category": "Entretien",
    "family": "mop-rack",
    "size": [
      0.8,
      1.5,
      0.2
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "scrubber",
    "name": "Autolaveuse",
    "category": "Entretien",
    "family": "scrubber",
    "size": [
      0.55,
      0.95,
      1
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "mop-vacuum",
    "name": "Porte-franges et aspirateur traîneau",
    "category": "Entretien",
    "family": "mop-vacuum",
    "size": [
      0.9,
      1.6,
      0.6
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "rotary-ladder",
    "name": "Monobrosse et escabeau — identification à confirmer",
    "category": "Entretien",
    "family": "rotary-ladder",
    "size": [
      1,
      1.4,
      0.7
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "scales",
    "name": "Balances mécanique et électronique",
    "category": "Préparation",
    "family": "scales",
    "size": [
      0.8,
      0.5,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "desk-chair",
    "name": "Bureau et chaise",
    "category": "Mobilier",
    "family": "desk-chair",
    "size": [
      1.3,
      0.96,
      1.3
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "recorder",
    "name": "Enregistreur de température à disque",
    "category": "Froid",
    "family": "recorder",
    "size": [
      0.25,
      0.25,
      0.1
    ],
    "defaultY": 1.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "can-opener",
    "name": "Ouvre-boîte à manivelle",
    "category": "Préparation",
    "family": "can-opener",
    "size": [
      0.2,
      0.6,
      0.25
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "electrical-box",
    "name": "Coffret électrique",
    "category": "Bâtiment",
    "family": "electrical-box",
    "size": [
      0.4,
      0.5,
      0.16
    ],
    "defaultY": 1.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "indicator-box",
    "name": "Coffret à voyants — fonction à confirmer",
    "category": "Bâtiment",
    "family": "indicator-box",
    "size": [
      0.3,
      0.4,
      0.15
    ],
    "defaultY": 1.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "board-rack",
    "name": "Range-planches à découper",
    "category": "Préparation",
    "family": "board-rack",
    "size": [
      0.45,
      0.35,
      0.3
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "grating",
    "name": "Caillebotis",
    "category": "Bâtiment",
    "family": "grating",
    "size": [
      1,
      0.025,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "alarm",
    "name": "Déclencheur manuel d’alarme",
    "category": "Sécurité",
    "family": "alarm",
    "size": [
      0.12,
      0.12,
      0.06
    ],
    "defaultY": 1.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "sterilizer",
    "name": "Stérilisateur à couteaux — identification à confirmer",
    "category": "Hygiène",
    "family": "sterilizer",
    "size": [
      0.5,
      0.55,
      0.15
    ],
    "defaultY": 1.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "island-hood",
    "name": "Îlot de cuisson avec hotte",
    "category": "Cuisson",
    "family": "island-hood",
    "size": [
      2.4,
      2.8,
      1.3
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "cash-register",
    "name": "Poste d’encaissement",
    "category": "Service",
    "family": "cash-register",
    "size": [
      0.5,
      0.4,
      0.45
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "sneeze-guard",
    "name": "Pare-haleine vitré",
    "category": "Service",
    "family": "sneeze-guard",
    "size": [
      1.2,
      0.5,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "tray-rail",
    "name": "Rampe à plateaux",
    "category": "Service",
    "family": "tray-rail",
    "size": [
      1.8,
      0.15,
      0.4
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "coffee-counter",
    "name": "Coin café avec meuble bas",
    "category": "Service",
    "family": "coffee-counter",
    "size": [
      1.2,
      1.4,
      0.65
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "bread-counter",
    "name": "Desserte à pain et pince",
    "category": "Service",
    "family": "bread-counter",
    "size": [
      0.9,
      1.1,
      0.6
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "napkins",
    "name": "Distributeur de serviettes",
    "category": "Restaurant",
    "family": "napkins",
    "size": [
      0.25,
      0.25,
      0.15
    ],
    "defaultY": 1.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "insulated-bin",
    "name": "Conteneur isotherme",
    "category": "Service",
    "family": "insulated-bin",
    "size": [
      0.45,
      0.6,
      0.5
    ],
    "defaultY": 0,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "blackboard",
    "name": "Tableau de classe",
    "category": "Mobilier",
    "family": "blackboard",
    "size": [
      2,
      1,
      0.08
    ],
    "defaultY": 1.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "exit-sign",
    "name": "Bloc de signalisation sortie",
    "category": "Sécurité",
    "family": "exit-sign",
    "size": [
      0.4,
      0.16,
      0.08
    ],
    "defaultY": 2.2,
    "quality": "Modèle de repérage · dimensions indicatives"
  },
  {
    "id": "psr-chair",
    "name": "Chaise orange du Petit Gourmet",
    "category": "Restaurant",
    "family": "school-chair",
    "size": [
      0.5,
      0.9,
      0.55
    ],
    "defaultY": 0,
    "quality": "Forme et finition reprises des photos du plateau · dimensions estimées"
  },
  {
    "id": "radiator",
    "name": "Radiateur mural",
    "category": "Bâtiment",
    "family": "radiator",
    "size": [
      1.2,
      0.6,
      0.16
    ],
    "defaultY": 0.15,
    "quality": "Forme et finition reprises des photos du plateau · dimensions estimées"
  },
  {
    "id": "pendant",
    "name": "Suspension du restaurant",
    "category": "Restaurant",
    "family": "pendant",
    "size": [
      0.5,
      0.65,
      0.5
    ],
    "defaultY": 2.05,
    "quality": "Forme et finition reprises des photos du plateau · dimensions estimées"
  },
  {
    "id": "bucket",
    "name": "Seau d’entretien",
    "category": "Entretien",
    "family": "bucket",
    "size": [
      0.34,
      0.3,
      0.34
    ],
    "defaultY": 0,
    "quality": "Détail observé dans les photographies du plateau · dimensions estimées"
  },
  {
    "id": "basket-upright",
    "name": "Panier de lavage rangé verticalement",
    "category": "Lavage",
    "family": "basket-upright",
    "size": [
      0.5,
      0.5,
      0.12
    ],
    "defaultY": 0,
    "quality": "Détail observé dans les photographies du plateau · dimensions estimées"
  }
];
CATALOGUE.push(...EQUIPEMENTS_INDIVIDUELS,...PERSONNAGES,...SERVICE,...USTENSILES,...ENTRETIEN,...SECURITE,...MACHINES,...PSR_COMPLEMENTS,...RESTAURANT_MAGASINS_1,...RESTAURANT_MAGASINS_2,...RESTAURANT_MAGASINS_3,...RESTAURANT_MAGASINS_4,...RESTAURANT_MAGASINS_5, ...RESTAURANT_MAGASINS_7,...RESTAURANT_MAGASINS_8,...RESTAURANT_MAGASINS_9,...RESTAURANT_MAGASINS_10,...RESTAURANT_MAGASINS_11,...RESTAURANT_MAGASINS_12,...RESTAURANT_MAGASINS_13,...RESTAURANT_MAGASINS_14,...RESTAURANT_MAGASINS_15,...RESTAURANT_MAGASINS_16,...RESTAURANT_MAGASINS_17,...RESTAURANT_MAGASINS_18,...RESTAURANT_MAGASINS_20,...RESTAURANT_MAGASINS_23,...CATALOGUE_28);
// Lot 50 de Codex (16/12/2026) : plus de tables, de chaises (couleurs) et de déco libre.
CATALOGUE.push(...CATALOGUE_50);
export const BY_ID=Object.fromEntries(CATALOGUE.map(x=>[x.id,x]));
