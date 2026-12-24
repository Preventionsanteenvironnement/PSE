window.RISQUE = {
 "titre": "Le risque routier professionnel",
 "metier": "Livraison",
 "prenom": "Kylian",
 "metierCourt": "chauffeur-livreur",
 "alt": "Une rue en ville vue d’en haut : dans une camionnette blanche, un jeune chauffeur regarde son téléphone en conduisant ; devant lui, une voiture grise est arrêtée au feu rouge ; à l’arrière, derrière une cloison, des colis rangés et attachés ; sur le côté, une place de stationnement libre.",
 "situation": [
  "Kylian a 23 ans. Il est chauffeur-livreur de colis depuis quatre mois.",
  "Un mardi, il doit livrer soixante colis en ville avant 18 heures. Pour gagner du temps, il regarde sur son téléphone l’adresse suivante en conduisant sa camionnette. Il ne voit pas la voiture arrêtée devant lui et la percute. Sa tête part brutalement en avant : Kylian a très mal au cou."
 ],
 "question": "Comment un simple coup d’œil à mon téléphone a-t-il pu provoquer cet accident ?",
 "zones": {
  "rue": {
   "x": 0,
   "y": 0,
   "w": 30,
   "h": 55,
   "nom": "La rue en ville"
  },
  "camion": {
   "x": 39,
   "y": 37,
   "w": 34,
   "h": 57,
   "nom": "La camionnette"
  },
  "parking": {
   "x": 25,
   "y": 33,
   "w": 22,
   "h": 22,
   "nom": "La place libre"
  },
  "voiture": {
   "x": 64,
   "y": 16,
   "w": 16,
   "h": 19,
   "nom": "La voiture arrêtée"
  },
  "colis": {
   "x": 42,
   "y": 54,
   "w": 22,
   "h": 23,
   "nom": "Les colis"
  },
  "kylian": {
   "x": 54,
   "y": 41,
   "w": 6,
   "h": 13,
   "nom": "Kylian"
  },
  "tel": {
   "x": 59.5,
   "y": 45,
   "w": 4,
   "h": 6,
   "nom": "Le téléphone"
  }
 },
 "ita": {
  "I": {
   "zone": "kylian",
   "txt": "Kylian, chauffeur-livreur de 23 ans"
  },
  "T": {
   "zone": "colis",
   "txt": "Livrer soixante colis avant 18 heures"
  },
  "A": {
   "zone": "tel",
   "txt": "Il regarde son téléphone en conduisant"
  },
  "Ma": {
   "zone": "camion",
   "txt": "Une camionnette, un téléphone"
  },
  "Mi": {
   "zone": "rue",
   "txt": "La route en ville, un mardi, avec une heure limite"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur ce que Kylian risque de percuter dans la circulation.",
  "sources": [
   "voiture"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est la circulation routière, ici la voiture arrêtée que Kylian ne regarde pas.",
  "pieges": {
   "parking": "C’est une place libre : c’est là que Kylian aurait dû s’arrêter pour lire l’adresse.",
   "kylian": "Kylian est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "La circulation routière",
  "op": "Kylian",
  "sit": "Kylian conduit en ville en regardant son téléphone, pressé par l’heure de livraison",
  "evt": "Kylian percute la voiture arrêtée devant lui",
  "dom": "Un traumatisme des vertèbres du cou"
 },
 "padAnimation": "instant",
 "padFin": "Un coup d’œil de deux secondes suffit : le dommage est immédiat.",
 "effets": {
  "consigne": "**Choisir** ce qui s’est passé dans le cou de Kylian.",
  "options": [
   "Les vertèbres ont subi un traumatisme quand la tête est partie en avant",
   "Les muscles du cou sont seulement fatigués par la conduite",
   "La ceinture a blessé la peau du cou"
  ],
  "bonne": 0,
  "ok": "Oui. Lors du choc, la camionnette s’arrête net mais la tête continue en avant : les vertèbres du cou sont touchées. Dans une collision de face, la tête et le thorax sont les plus menacés, et des colis non attachés peuvent être projetés sur le conducteur.",
  "ko": {
   "1": "Ce n’est pas de la fatigue : le choc a projeté la tête en avant d’un coup.",
   "2": "La ceinture retient le thorax : c’est le mouvement brutal de la tête qui a blessé le cou."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : la route est l’une des premières causes de décès liées au travail.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Kylian conduit toute la journée, chaque jour.",
  "gravite": 4,
  "proba": 4,
  "consGravite": "Un accident de la route peut tuer : gravité 4.",
  "consProba": "Kylian conduit toute la journée (fréquente), et en regardant son téléphone il ne voit plus la route : probabilité 4.",
  "ok": "Gravité 4 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Exposition au risque routier",
 "mesures": {
  "sup": "Regrouper les livraisons pour supprimer les trajets inutiles",
  "red": "Organiser une tournée réaliste, avec le temps de conduire et des pauses",
  "col": "Entretenir la camionnette, installer une cloison et arrimer les colis",
  "ind": "Enfiler le gilet de haute visibilité avant de sortir de la camionnette arrêtée",
  "for": "Interdire le téléphone au volant et former à la conduite en sécurité"
 },
 "priorite": {
  "consigne": "**Choisir** la règle qui aurait évité l’accident de Kylian.",
  "options": [
   "Ne pas utiliser le téléphone en conduisant",
   "Tenir le téléphone d’une seule main",
   "Lire les messages en roulant doucement"
  ],
  "bonne": 0,
  "ok": "Oui : le téléphone fait quitter la route des yeux. Pendant deux secondes, Kylian roule à l’aveugle.",
  "ko": {
   "1": "D’une main ou de deux, Kylian quitte la route des yeux.",
   "2": "Même lentement, Kylian ne voit pas la voiture arrêtée."
  }
 },
 "reponse": "Kylian, pendant ton coup d’œil au téléphone, ta camionnette a roulé **à l’aveugle** : tu n’as pas vu la voiture arrêtée. La route est l’une des **premières causes de décès** liées au travail. Tenir son téléphone en conduisant est interdit, et ton entreprise doit interdire tout appel ou toute lecture en roulant, même en mains libres : on lit l’adresse **stationné en sécurité**. L’entreprise doit aussi organiser une tournée réaliste, sans heure limite trop serrée, et arrimer les colis.",
 "retenir": [
  "Le danger, c’est la **circulation routière**.",
  "La route est l’une des **premières causes de décès** liées au travail.",
  "Le **téléphone au volant** fait quitter la route des yeux : on ne s’en sert jamais en roulant.",
  "Une tournée trop serrée pousse à prendre des risques.",
  "On organise d’abord les déplacements, puis on équipe le véhicule."
 ],
 "sources": "Sources : cours de PSE « Le risque routier professionnel » (CAP, C4) ; INRS, dossier « Risque routier » ; Sécurité routière ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "routier",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/routier-1.jpg",
    "alt": "L’arrière d’une camionnette avec une cloison et des colis attachés par des sangles",
    "nom": "La cloison et les sangles d’arrimage",
    "type": "col",
    "info": "Elles **retiennent les colis** lors d’un freinage brusque."
   },
   {
    "img": "images/prev/routier-2.jpg",
    "alt": "Un gilet jaune à bandes réfléchissantes",
    "nom": "Le gilet de haute visibilité",
    "type": "ind",
    "info": "Il rend **visible celui qui le porte** quand il descend au bord de la route."
   },
   {
    "img": "images/prev/routier-3.jpg",
    "alt": "Un panneau rond rouge barré montrant un téléphone portable",
    "nom": "Le panneau « téléphone portable interdit »",
    "type": "sig",
    "info": "**Rond rouge barré = interdiction.** Ici : ne pas utiliser son téléphone.",
    "officiel": "P013"
   }
  ],
  "intrus": [
   "Le triangle de présignalisation"
  ],
  "formation": {
   "consigne": "**Choisir** la formation adaptée au métier de livreur de Kylian.",
   "options": [
    "La formation à la conduite en sécurité",
    "La formation au CACES",
    "La formation PRAP"
   ],
   "bonne": 0,
   "ok": "Oui : la formation à la **conduite en sécurité** apprend à anticiper, à organiser sa tournée et à ne jamais se laisser distraire.",
   "ko": {
    "1": "Le CACES concerne la conduite de certains engins de chantier ou de manutention, pas d’une camionnette sur la route.",
    "2": "La PRAP concerne les efforts et les postures, pas la conduite."
   }
  }
 },
 "image": "images/routier.jpg"
};
