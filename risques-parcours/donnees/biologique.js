window.RISQUE = {
 "titre": "Le risque biologique",
 "metier": "Espaces verts",
 "prenom": "Julien",
 "metierCourt": "agent d’entretien des espaces verts",
 "materielDef": "les outils, les équipements ou la matière manipulée",
 "alt": "Un coin de parc public : un jeune agent municipal à genoux ramasse à mains nues des branches de rosier épineuses mêlées de terre ; des gants et un râteau restent posés près d’une brouette ; un petit véhicule de service est garé.",
 "situation": [
  "Julien a 25 ans. Il est agent d’entretien des espaces verts depuis cinq mois pour une commune.",
  "Un lundi matin, il ramasse à mains nues des déchets de taille et des feuilles mêlées de terre dans un parc. Une épine de rosier lui entaille le doigt. Julien essuie la petite plaie sur son pantalon et continue le travail. Deux jours plus tard, son doigt est rouge, gonflé et douloureux."
 ],
 "question": "Comment une si petite blessure a-t-elle pu s’infecter ?",
 "zones": {
  "bilal": {
   "x": 35,
   "y": 36,
   "w": 21,
   "h": 31,
   "nom": "Julien"
  },
  "mains": {
   "x": 50,
   "y": 67,
   "w": 8,
   "h": 9,
   "nom": "Les mains nues"
  },
  "epines": {
   "x": 61,
   "y": 60,
   "w": 23,
   "h": 20,
   "nom": "Les branches épineuses"
  },
  "dechets": {
   "x": 43,
   "y": 76,
   "w": 18,
   "h": 9,
   "nom": "Feuilles et terre"
  },
  "gants": {
   "x": 5,
   "y": 66,
   "w": 23,
   "h": 23,
   "nom": "Gants et râteau"
  },
  "vehicule": {
   "x": 64,
   "y": 9,
   "w": 36,
   "h": 47,
   "nom": "Le véhicule"
  },
  "parc": {
   "x": 0,
   "y": 14,
   "w": 34,
   "h": 28,
   "nom": "Le parc"
  }
 },
 "ita": {
  "I": {
   "zone": "bilal",
   "txt": "Julien, agent d’entretien des espaces verts de 25 ans"
  },
  "T": {
   "zone": "dechets",
   "txt": "Ramasser les déchets de taille et les feuilles dans un parc"
  },
  "A": {
   "zone": "mains",
   "txt": "Il ramasse à mains nues et ne soigne pas sa plaie"
  },
  "Ma": {
   "zone": "epines",
   "txt": "Aucun outil ; matière manipulée : des déchets de taille avec des épines, de la terre"
  },
  "Mi": {
   "zone": "parc",
   "txt": "Un parc, un lundi matin, au contact de la terre"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur les deux éléments qui contiennent les micro-organismes qui ont infecté le doigt de Julien.",
  "sources": [
   "epines",
   "dechets"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, ce sont les micro-organismes de la terre et des déchets de taille. L’épine les a fait entrer dans la plaie.",
  "pieges": {
   "gants": "Les gants et le râteau ne sont pas dangereux : ce sont des moyens de protection, restés de côté.",
   "vehicule": "Le véhicule de l’équipe peut servir de point d’eau pour se laver les mains.",
   "bilal": "Julien est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "Les micro-organismes de la terre et des déchets de taille",
  "op": "Julien",
  "sit": "Julien ramasse à mains nues des déchets de taille souillés de terre",
  "evt": "Une épine entaille son doigt et fait entrer les micro-organismes dans la plaie",
  "dom": "Une infection du doigt"
 },
 "padAnimation": "instant",
 "padFin": "Deux jours plus tard, les micro-organismes se sont multipliés : le doigt est infecté.",
 "effets": {
  "consigne": "**Choisir** ce qui s’est passé dans le doigt de Julien.",
  "options": [
   "Des micro-organismes sont entrés par la plaie et se sont multipliés",
   "Une allergie : le corps a réagi trop fort à l’épine",
   "Une intoxication par un produit présent sur les feuilles"
  ],
  "bonne": 0,
  "ok": "Oui, c’est une infection. Les micro-organismes peuvent aussi provoquer des allergies ou des intoxications. La terre peut aussi contenir le bacille du tétanos, dont la toxine provoque une maladie grave : la vaccination doit être à jour. Une plaie rouge, gonflée et de plus en plus douloureuse impose de consulter un médecin.",
  "ko": {
   "1": "Dans une allergie, le corps réagit trop fort. Ici, des micro-organismes sont entrés et se sont multipliés : c’est une infection.",
   "2": "Aucun produit n’est en cause : ce sont les micro-organismes de la terre, entrés par la plaie."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : la terre peut contenir le bacille du tétanos, une maladie qui peut tuer.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Relevé de l’équipe : les mains de Julien sont en contact avec la terre et les déchets chaque jour ; à mains nues, les petites coupures par les épines sont courantes.",
  "gravite": 4,
  "proba": 4,
  "consGravite": "Le tétanos, dû à la toxine d’un bacille de la terre, peut tuer : gravité 4.",
  "consProba": "Julien touche la terre et les déchets chaque jour (fréquente), à mains nues : une coupure infectée est probable (probabilité 4).",
  "ok": "Gravité 4 × probabilité 4 : priorité 1. Il faut agir tout de suite. Et toute plaie doit être soignée tout de suite."
 },
 "jaugePrevention": "Contact des mains avec la terre",
 "mesures": {
  "sup": "Ramasser les déchets de taille avec un râteau ou une machine : plus de contact direct des mains",
  "red": "Nettoyer et désinfecter les outils après le travail",
  "col": "Installer un point d’eau, du savon et des essuie-mains à usage unique dans le véhicule de l’équipe",
  "ind": "Porter des gants et des vêtements de protection",
  "for": "Apprendre à laver, désinfecter et protéger toute plaie, et à la signaler"
 },
 "priorite": {
  "consigne": "**Choisir** le bon geste juste après la coupure.",
  "options": [
   "Laver, désinfecter et protéger la plaie tout de suite",
   "Essuyer la plaie sur son pantalon",
   "Continuer le travail et attendre"
  ],
  "bonne": 0,
  "ok": "Oui : soigner tout de suite une petite plaie réduit le risque d’infection.",
  "ko": {
   "1": "Le pantalon est sale : il ajoute des micro-organismes dans la plaie.",
   "2": "Attendre laisse aux micro-organismes le temps de se multiplier."
  }
 },
 "reponse": "Julien, la terre et les déchets de taille contiennent des **micro-organismes**. L’épine les a fait entrer dans ta plaie, et ils se sont **multipliés** : c’est une infection. Il faut ramasser avec un râteau, porter des gants, avoir un point d’eau avec du savon, et **laver, désinfecter et protéger** toute plaie aussitôt. Ton doigt est rouge, gonflé et douloureux : consulte un médecin.",
 "retenir": [
  "Le danger, ce sont des **micro-organismes** : bactéries, virus, champignons, parasites.",
  "Ils entrent par la **peau abîmée** (plaie, piqûre), les yeux, le nez, la bouche ou la respiration.",
  "Trois effets principaux : **infection**, **allergie**, **intoxication**.",
  "Toute plaie se **lave, se désinfecte et se protège** tout de suite.",
  "On évite d’abord le contact, puis on porte des gants ; la **vaccination** contre le tétanos doit être à jour."
 ],
 "sources": "Sources : cours de PSE « Le risque biologique » (CAP, C4) ; INRS, dossier « Risques biologiques » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "biologique",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/biologique-1.jpg",
    "alt": "Un réservoir d’eau avec robinet, du savon et des essuie-mains",
    "nom": "Le point d’eau pour se laver les mains",
    "type": "col",
    "info": "Eau potable, savon et essuie-mains à usage unique : on se lave les mains, et on lave puis **désinfecte toute plaie** sur place."
   },
   {
    "img": "images/prev/biologique-2.jpg",
    "alt": "Des gants de jardinage épais verts et noirs",
    "nom": "Les gants de protection",
    "type": "ind",
    "info": "Ils protègent **celui qui les porte** des coupures, des piqûres et du contact avec la terre."
   },
   {
    "img": "images/prev/biologique-3.jpg",
    "alt": "Un panneau triangulaire jaune avec le symbole du danger biologique",
    "nom": "Le panneau « risque biologique »",
    "type": "sig",
    "info": "**Triangle jaune = avertissement.** Il signale un risque lié à des micro-organismes.",
    "officiel": "W009"
   }
  ],
  "intrus": [
   "Le masque chirurgical"
  ],
  "formation": {
   "consigne": "**Choisir** ce qui doit être à jour pour protéger Julien du tétanos.",
   "options": [
    "La vaccination",
    "Un antiseptique dans la trousse de secours",
    "La visite d’information et de prévention"
   ],
   "bonne": 0,
   "ok": "Oui : la **vaccination** contre le tétanos doit être à jour (rappels réguliers) ; le médecin du travail peut la vérifier.",
   "ko": {
    "1": "L’antiseptique nettoie la plaie, mais il ne protège pas du tétanos : seule la vaccination le fait.",
    "2": "La visite permet de faire le point sur la santé, mais c’est la vaccination elle-même qui doit être à jour."
   }
  }
 },
 "image": "images/biologique.jpg"
};
