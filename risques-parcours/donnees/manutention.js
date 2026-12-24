window.RISQUE = {
 "titre": "Le risque lié à la manutention",
 "metier": "Logistique",
 "prenom": "Adam",
 "metierCourt": "préparateur de commandes",
 "materielDef": "les outils, les équipements et les charges",
 "alt": "Une allée d’entrepôt vue d’en haut : un jeune préparateur de commandes, casque audio sur la tête, se penche le dos rond, jambes tendues, pour soulever un colis posé sur l’étagère du bas ; une palette est posée au sol à côté de lui ; un transpalette reste garé plus loin.",
 "situation": [
  "Adam a 22 ans. Il est préparateur de commandes dans l’entrepôt d’une enseigne de grande distribution.",
  "Chaque jour, pour préparer les commandes des magasins, il prélève environ 900 colis de 5 à 20 kg (12 kg en moyenne) sur des étagères, du sol jusqu’à 1,80 m de haut, puis il les dépose sur une palette posée au sol. Il travaille souvent le dos penché, parfois les bras au-dessus des épaules. Un casque lui dicte les commandes sans temps mort. Depuis deux mois, il a mal au bas du dos et à l’épaule droite."
 ],
 "question": "Je ne me suis jamais blessé : pourquoi ai-je mal au dos et à l’épaule ?",
 "zones": {
  "allee": {
   "x": 45,
   "y": 0,
   "w": 55,
   "h": 30,
   "nom": "L’entrepôt"
  },
  "etageres": {
   "x": 0,
   "y": 0,
   "w": 40,
   "h": 28,
   "nom": "Les étagères"
  },
  "palette": {
   "x": 47,
   "y": 34,
   "w": 29,
   "h": 34,
   "nom": "La palette au sol"
  },
  "transpalette": {
   "x": 60,
   "y": 62,
   "w": 35,
   "h": 30,
   "nom": "Le transpalette"
  },
  "adam": {
   "x": 20,
   "y": 29,
   "w": 26,
   "h": 52,
   "nom": "Adam"
  },
  "colis": {
   "x": 15,
   "y": 60,
   "w": 13,
   "h": 19,
   "nom": "Le colis"
  }
 },
 "ita": {
  "I": {
   "zone": "adam",
   "txt": "Adam, préparateur de commandes de 22 ans"
  },
  "T": {
   "zone": "etageres",
   "txt": "Préparer les commandes des magasins"
  },
  "A": {
   "zone": "colis",
   "txt": "Il soulève environ 900 colis par jour, dos penché, bras parfois levés"
  },
  "Ma": {
   "zone": "palette",
   "txt": "Des colis de 5 à 20 kg, des étagères, une palette posée au sol"
  },
  "Mi": {
   "zone": "allee",
   "txt": "Un grand entrepôt ; un casque dicte les commandes sans temps mort"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur ce qu’Adam soulève des centaines de fois par jour.",
  "sources": [
   "colis"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est la charge, des colis de 5 à 20 kg soulevés environ 900 fois par jour.",
  "pieges": {
   "transpalette": "Le transpalette est une aide à la manutention : il réduit l’effort, ce n’est pas le danger.",
   "palette": "La palette reçoit les colis ; le problème, c’est qu’elle est posée au sol et oblige Adam à se pencher.",
   "adam": "Adam est l’opérateur, la personne exposée : ce n’est pas lui le danger."
  }
 },
 "pad": {
  "dan": "Les colis de 5 à 20 kg",
  "op": "Adam",
  "sit": "Adam soulève environ 900 colis par jour, dos penché, bras parfois au-dessus des épaules",
  "evt": "Les efforts et les postures se répètent chaque jour, sans temps de récupération",
  "dom": "Des troubles musculosquelettiques : douleurs au bas du dos et à l’épaule"
 },
 "padAnimation": "jours",
 "padJour": "900 colis…",
 "padFin": "Jour après jour, les efforts répétés sans récupération favorisent les TMS.",
 "effets": {
  "consigne": "**Choisir** pourquoi Adam a mal au dos et à l’épaule.",
  "options": [
   "Ses muscles et ses tendons sont trop sollicités : des TMS apparaissent",
   "Adam a fait un faux mouvement : c’est un accident soudain",
   "Les douleurs viennent d’un manque de sport en dehors du travail"
  ],
  "bonne": 0,
  "ok": "Oui : les **TMS** touchent les muscles, les tendons et les nerfs autour des articulations. Ils apparaissent peu à peu et peuvent devenir chroniques.",
  "ko": {
   "1": "Un accident est un événement soudain qui provoque une lésion (entorse, fracture). Ici, les douleurs sont venues peu à peu, en deux mois.",
   "2": "C’est une idée reçue : ce sont les efforts et les postures du travail, répétés chaque jour, qui causent ces douleurs."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : un TMS qui devient chronique peut entraîner un handicap durable.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Relevé du poste : Adam manipule environ 900 colis chaque jour, et il a déjà mal depuis deux mois.",
  "gravite": 3,
  "proba": 4,
  "consGravite": "Un TMS devenu chronique peut laisser un handicap durable : incapacité permanente possible (gravité 3).",
  "consProba": "Adam porte des colis chaque jour (fréquente) et les douleurs sont déjà là (probable) : probabilité 4.",
  "ok": "Gravité 3 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Effort physique d’Adam",
 "mesures": {
  "sup": "Installer un convoyeur pour ne plus porter les colis à la main",
  "red": "Fractionner les charges et prévoir des pauses",
  "col": "Aménager le poste : colis lourds à mi-hauteur, transpalette, table à hauteur variable",
  "ind": "Porter des gants qui facilitent la prise et des chaussures de sécurité",
  "for": "Former Adam à la PRAP (prévention des risques liés à l’activité physique)"
 },
 "priorite": {
  "options": [
   "Équiper le poste d’une aide mécanique pour ne plus porter les colis",
   "Faire porter une ceinture lombaire à Adam",
   "Apprendre à Adam à bien se tenir, sans rien changer au poste"
  ],
  "bonne": 0,
  "ok": "Oui : le Code du travail demande d’abord d’**éviter** la manutention manuelle, avec des équipements mécaniques (art. R. 4541-3).",
  "ko": {
   "1": "La ceinture lombaire n’est pas une mesure de prévention reconnue : elle ne supprime ni la charge ni la répétition des gestes.",
   "2": "La formation est utile, mais elle accompagne les autres mesures : elle ne remplace pas l’aménagement du poste."
  }
 },
 "reponse": "Adam, tu ne t’es pas blessé d’un coup : tes douleurs sont des **troubles musculosquelettiques (TMS)**. En soulevant environ 900 colis par jour, dos penché et bras levés, sans temps de récupération, tes muscles et tes tendons sont trop sollicités. L’entreprise doit d’abord **éviter** que tu portes à la main, aménager ton poste (colis lourds à mi-hauteur, aides à la manutention) et te former à la **PRAP**. Parle de tes douleurs au **médecin du travail**.",
 "retenir": [
  "Les **TMS** touchent les muscles, les tendons et les nerfs ; ils apparaissent peu à peu.",
  "Facteurs de risque : **port de charge**, **gestes répétés**, **postures contraignantes**, aggravés par la cadence.",
  "D’abord **éviter** la manutention manuelle, puis réduire, aider, protéger.",
  "La **PRAP** apprend à observer son poste, à proposer des améliorations et à économiser ses efforts."
 ],
 "sources": "Sources : cours de PSE « Les risques liés à l’activité physique » (Bac Pro, C10) ; Code du travail, art. R. 4541-2 à R. 4541-4 ; INRS, ED 6460 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "manutention",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/manutention-1.jpg",
    "alt": "Un transpalette manuel jaune",
    "nom": "Le transpalette",
    "type": "col",
    "info": "C’est une **aide à la manutention** : il transporte la palette sans la porter, même s’il faut encore le pousser ou le tirer."
   },
   {
    "img": "images/prev/manutention-2.jpg",
    "alt": "Des chaussures de sécurité noires et des gants de manutention",
    "nom": "Les chaussures de sécurité et les gants",
    "type": "ind",
    "info": "Les gants facilitent la **prise** des colis ; les chaussures protègent les pieds. Ils protègent **celui qui les porte**, mais ne suppriment pas l’effort du dos."
   },
   {
    "img": "images/prev/manutention-3.jpg",
    "alt": "Un panneau rond bleu montrant une chaussure de sécurité",
    "nom": "Le panneau « protection obligatoire des pieds »",
    "type": "sig",
    "info": "**Rond bleu = obligation.** Dans cette zone, chacun doit porter des chaussures de sécurité.",
    "officiel": "M008"
   }
  ],
  "intrus": [
   "La ceinture lombaire"
  ],
  "formation": {
   "consigne": "**Choisir** la formation qui apprend à Adam à se protéger quand il porte une charge.",
   "options": [
    "La PRAP (prévention des risques liés à l’activité physique)",
    "Le SST (sauveteur secouriste du travail)",
    "Le CACES (conduite d’engins)"
   ],
   "bonne": 0,
   "ok": "Oui : la **PRAP** apprend à observer son poste et à proposer des améliorations, et à appliquer les principes de **sécurité physique** et d’**économie d’effort**.",
   "ko": {
    "1": "Le SST apprend à porter secours après un accident, pas à porter une charge.",
    "2": "Le CACES évalue les connaissances et le savoir-faire pour conduire certains engins, comme le chariot élévateur ; il n’apprend pas les gestes pour porter une charge."
   }
  }
 },
 "image": "images/manutention.jpg"
};
