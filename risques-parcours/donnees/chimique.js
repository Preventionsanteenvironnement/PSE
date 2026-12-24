window.RISQUE = {
 "titre": "Le risque chimique",
 "metier": "Propreté",
 "prenom": "Thomas",
 "metierCourt": "agent de propreté",
 "materielDef": "les outils, les équipements et les produits",
 "alt": "Un local sanitaire sans fenêtre vu d’en haut : un jeune homme verse un détartrant portant un pictogramme de danger dans un seau, sans gants ni lunettes ; sur un chariot, des gants jaunes et des lunettes de protection ne servent pas.",
 "situation": [
  "Thomas a 23 ans. Il est agent de propreté depuis trois mois dans une entreprise de nettoyage.",
  "Il nettoie les sanitaires d’un immeuble de bureaux, dans un local sans fenêtre. Pressé, il verse un détartrant pur dans un seau, sans gants ni lunettes. Sur l’étiquette, un pictogramme indique que le produit ronge la peau et les yeux. Une éclaboussure atteint son avant-bras et le coin de son œil : sa peau brûle et devient rouge, son œil pleure."
 ],
 "question": "Comment un produit d’entretien peut-il brûler la peau ?",
 "zones": {
  "adam": {
   "x": 27,
   "y": 38,
   "w": 18,
   "h": 22,
   "nom": "Thomas"
  },
  "cabines": {
   "x": 8,
   "y": 8,
   "w": 40,
   "h": 27,
   "nom": "Les sanitaires"
  },
  "seau": {
   "x": 32.5,
   "y": 72,
   "w": 10.5,
   "h": 24,
   "nom": "Le versement"
  },
  "bidon": {
   "x": 26,
   "y": 62,
   "w": 11,
   "h": 13,
   "nom": "Le détartrant"
  },
  "porte": {
   "x": 69,
   "y": 4,
   "w": 13,
   "h": 48,
   "nom": "Le local sanitaire"
  },
  "epi": {
   "x": 58.5,
   "y": 42,
   "w": 15,
   "h": 9,
   "nom": "Gants et lunettes"
  }
 },
 "ita": {
  "I": {
   "zone": "adam",
   "txt": "Thomas, agent de propreté de 23 ans"
  },
  "T": {
   "zone": "cabines",
   "txt": "Nettoyer les sanitaires d’un immeuble de bureaux"
  },
  "A": {
   "zone": "seau",
   "txt": "Il verse le détartrant pur, vite, sans gants ni lunettes"
  },
  "Ma": {
   "zone": "bidon",
   "txt": "Un détartrant corrosif, un seau"
  },
  "Mi": {
   "zone": "porte",
   "txt": "Un local sanitaire sans fenêtre"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur ce qui peut brûler la peau et les yeux de Thomas.",
  "sources": [
   "bidon"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est le détartrant corrosif. Son pictogramme avertit d’un danger de corrosion, et l’étiquette précise qu’il attaque la peau et les yeux.",
  "pieges": {
   "epi": "Les gants et les lunettes ne sont pas dangereux : ce sont des protections, que Thomas n’a pas mises.",
   "cabines": "Les toilettes à nettoyer ne sont pas le danger : c’est le produit utilisé qui l’est.",
   "adam": "Thomas est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "Le détartrant corrosif",
  "op": "Thomas",
  "sit": "Thomas verse le détartrant pur dans un seau, sans gants ni lunettes",
  "evt": "Le produit éclabousse son avant-bras et son œil",
  "dom": "Une brûlure de la peau de l’avant-bras et une atteinte de l’œil"
 },
 "padAnimation": "instant",
 "padFin": "Une seule éclaboussure suffit : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** ce qui est arrivé à la peau et à l’œil de Thomas.",
  "options": [
   "Le produit corrosif a brûlé la peau et atteint l’œil",
   "Une allergie est apparue après des années de contact",
   "Le produit a seulement irrité la peau : la rougeur passera seule"
  ],
  "bonne": 0,
  "ok": "Oui. Un produit corrosif détruit les tissus qu’il touche : la peau brûle tout de suite, et l’œil peut garder des séquelles. D’autres produits agissent lentement, à force de contacts répétés : ce sont des effets chroniques.",
  "ko": {
   "1": "Une allergie peut apparaître après des contacts répétés avec certains produits. Ici, c’est autre chose : le produit corrosif a détruit la peau dès l’éclaboussure.",
   "2": "Un produit irritant rougit la peau ; un produit corrosif la détruit. Ici, la peau brûle : il faut rincer et faire alerter."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : ici, une atteinte de l’œil qui peut laisser une perte de la vue.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Relevé de l’équipe : Thomas dilue et emploie des produits d’entretien dans chaque local, chaque jour.",
  "gravite": 3,
  "proba": 4,
  "consGravite": "Un produit corrosif dans l’œil peut laisser des séquelles définitives : c’est une incapacité permanente (gravité 3).",
  "consProba": "Thomas manipule ces produits chaque jour (fréquente) et le verse vite, à la main : une éclaboussure est probable (probabilité 4).",
  "ok": "Gravité 3 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Contact possible avec le produit",
 "mesures": {
  "sup": "Remplacer le détartrant corrosif par un produit non corrosif adapté, après lecture de son étiquette",
  "red": "Utiliser un doseur pour ne plus verser le produit pur à la main",
  "col": "Ventiler le local sanitaire",
  "ind": "Porter des gants de protection chimique et des lunettes-masques adaptés au produit",
  "for": "Former Thomas à lire l’étiquette et la fiche de données de sécurité"
 },
 "priorite": {
  "options": [
   "Remplacer le détartrant par un produit non corrosif",
   "Porter des gants",
   "Afficher une consigne"
  ],
  "bonne": 0,
  "ok": "Oui : c’est la mesure la plus efficace. On remplace le produit corrosif par un produit moins dangereux, après avoir comparé les étiquettes.",
  "ko": {
   "1": "Les gants protègent seulement les mains, et seulement s’ils sont portés.",
   "2": "Une consigne informe, mais elle ne retire pas le danger."
  }
 },
 "reponse": "Thomas, ton détartrant est **corrosif** : son pictogramme avertit d’un danger de corrosion, et l’étiquette précise qu’il attaque la peau et les yeux. Quand tu verses le produit pur sans gants ni lunettes, une seule éclaboussure suffit à brûler la peau et à atteindre l’œil. C’est un risque de **priorité 1**. Après une projection, il faut **rincer tout de suite à l’eau, longtemps (au moins 15 minutes)**, faire alerter les secours en donnant le nom du produit, et continuer jusqu’à leur avis. Pour éviter l’accident : choisir un produit non corrosif, utiliser un doseur, et toujours porter gants et lunettes en lisant l’étiquette.",
 "retenir": [
  "Le **pictogramme** de l’étiquette dit quel est le danger du produit.",
  "Un produit **corrosif** brûle la peau et les yeux tout de suite.",
  "Des contacts répétés peuvent aussi causer des effets **chroniques**.",
  "On remplace d’abord le produit dangereux, puis on protège tout le monde, puis chacun.",
  "Après une projection : **rincer longtemps à l’eau**, faire alerter et continuer jusqu’à l’avis des secours."
 ],
 "sources": "Sources : cours de PSE « Le risque chimique » (CAP, C4) ; INRS, dossier « Risques chimiques » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "chimique",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/chimique-1.jpg",
    "alt": "Une bouche d’extraction d’air au mur",
    "nom": "La ventilation mécanique",
    "type": "col",
    "info": "Elle **évacue les vapeurs** du local pour tous ceux qui y travaillent."
   },
   {
    "img": "images/prev/chimique-2.jpg",
    "alt": "Des gants verts en nitrile et des lunettes-masques",
    "nom": "Les gants de protection chimique et les lunettes-masques",
    "type": "ind",
    "info": "Ils protègent **celui qui les porte** des projections, s’ils sont adaptés au produit."
   },
   {
    "img": "images/prev/chimique-3.jpg",
    "alt": "Un losange à bord rouge montrant un liquide qui ronge une main et du métal",
    "nom": "Le pictogramme « corrosif »",
    "type": "eti",
    "info": "**Losange à bord rouge = danger du produit.** Il est sur l’étiquette.",
    "officiel": "SGH05"
   }
  ],
  "intrus": [
   "Le pictogramme « toxique »"
  ],
  "formation": {
   "consigne": "**Choisir** le document du fournisseur qui décrit les dangers du produit et les précautions d’utilisation.",
   "options": [
    "La fiche de données de sécurité (FDS)",
    "Le document unique d’évaluation des risques professionnels (DUERP)",
    "Le règlement intérieur"
   ],
   "bonne": 0,
   "ok": "Oui : la **FDS** décrit les dangers du produit, les protections à porter et les premiers secours.",
   "ko": {
    "1": "Le DUERP recense les risques de l’entreprise ; il ne détaille pas chaque produit.",
    "2": "Le règlement intérieur fixe les règles de l’entreprise, pas les consignes d’un produit."
   }
  }
 },
 "image": "images/chimique.jpg"
};
