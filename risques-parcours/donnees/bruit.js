window.RISQUE = {
 "slug": "bruit",
 "titre": "Le risque lié au bruit",
 "metier": "Maintenance",
 "prenom": "Dorian",
 "metierCourt": "agent de maintenance",
 "image": "images/bruit.jpg",
 "alt": "Un atelier de maintenance vu d’en haut : un jeune homme meule une pièce métallique serrée dans un étau, avec une meuleuse d’angle ; son casque antibruit est posé sur l’établi ; un gros compresseur rouge tourne près de lui ; les murs et le toit sont nus ; un collègue travaille à un bureau.",
 "situation": [
  "Dorian a 22 ans. Il est agent de maintenance depuis six mois dans un atelier de fabrication.",
  "Toute la journée, il meule des pièces métalliques près d’un compresseur qui tourne sans arrêt. Son casque antibruit le gêne : il le retire la plupart du temps. Le soir, ses oreilles sifflent et il entend mal ce que disent ses amis."
 ],
 "question": "Est-ce que mes oreilles peuvent s’abîmer pour toujours ?",
 "zones": {
  "murs": {
   "x": 5,
   "y": 2,
   "w": 82,
   "h": 21,
   "nom": "Murs et toit nus"
  },
  "comp": {
   "x": 63,
   "y": 55,
   "w": 25,
   "h": 34,
   "nom": "Le compresseur"
  },
  "collegue": {
   "x": 75,
   "y": 36,
   "w": 17,
   "h": 20,
   "nom": "Le collègue"
  },
  "dorian": {
   "x": 14,
   "y": 40,
   "w": 14,
   "h": 42,
   "nom": "Dorian"
  },
  "meule": {
   "x": 28,
   "y": 63,
   "w": 11,
   "h": 14,
   "nom": "La meuleuse"
  },
  "casque": {
   "x": 11,
   "y": 82,
   "w": 11,
   "h": 11,
   "nom": "Le casque"
  }
 },
 "ita": {
  "I": {
   "zone": "dorian",
   "txt": "Dorian, agent de maintenance de 22 ans"
  },
  "T": {
   "zone": "meule",
   "txt": "Meuler des pièces métalliques"
  },
  "A": {
   "zone": "casque",
   "txt": "Il meule toute la journée en retirant son casque antibruit"
  },
  "Ma": {
   "zone": "comp",
   "txt": "Une meuleuse, un compresseur, un casque antibruit"
  },
  "Mi": {
   "zone": "murs",
   "txt": "Un atelier bruyant, toute la journée"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur les deux sources du bruit dans l’atelier.",
  "sources": [
   "meule",
   "comp"
  ],
  "ondes": true,
  "ok": "Bien vu : le danger, c’est le bruit de la meuleuse et du compresseur. Dorian y est exposé toute la journée.",
  "pieges": {
   "casque": "Le casque ne fait pas de bruit : c’est une protection contre le danger.",
   "collegue": "Le collègue est exposé au bruit, lui aussi, mais il ne le produit pas.",
   "murs": "Les murs et le toit nus renvoient le bruit : ils l’aggravent, mais ce n’est pas eux qui le produisent.",
   "dorian": "Dorian est l’opérateur, la personne exposée : ce n’est pas lui la source."
  }
 },
 "pad": {
  "dan": "Le bruit de la meuleuse et du compresseur",
  "op": "Dorian",
  "sit": "Dorian meule toute la journée près du compresseur sans son casque antibruit",
  "evt": "Le bruit intense atteint ses oreilles pendant des heures",
  "dom": "Une fatigue auditive : sifflements d’oreilles et baisse de l’audition"
 },
 "padAnimation": "jours",
 "padJour": "8 h de bruit…",
 "padFin": "Jour après jour, le bruit abîme l’oreille.",
 "effets": {
  "consigne": "**Choisir** ce qui menace Dorian dans quelques années si rien ne change.",
  "options": [
   "Une surdité : elle s’installe lentement et ne se soigne pas",
   "Une fatigue auditive qui disparaît toujours avec le repos",
   "Une otite, qui se soigne avec des médicaments"
  ],
  "bonne": 0,
  "ok": "Oui. Les sifflements sont un signal d’alerte. Si l’exposition continue jour après jour, le bruit détruit les cellules de l’oreille : c’est la surdité, irréversible. Le bruit cause aussi fatigue, stress, troubles du sommeil, et il peut cacher une alarme.",
  "ko": {
   "1": "La fatigue auditive est réversible si l’exposition s’arrête. Si Dorian continue, une surdité définitive peut s’installer.",
   "2": "Une otite est une infection. Le bruit, lui, détruit les cellules de l’oreille interne."
  }
 },
 "evaluer": {
  "jauge": {
   "titre": "La mesure du bruit reçu par Dorian",
   "unite": "dB(A)",
   "sous": "en moyenne sur sa journée de 8 heures",
   "min": 40,
   "max": 120,
   "valeur": 92,
   "reperes": [
    [
     60,
     "60 : conversation"
    ],
    [
     80,
     "80 : danger pour l’ouïe"
    ]
   ],
   "note": "Repère : l’ouïe est en danger à partir de **80 dB(A)** en moyenne sur une journée de 8 h (INRS). Mesure construite pour l’exercice."
  },
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : ici, la surdité.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable).",
  "gravite": 3,
  "proba": 4,
  "consGravite": "La surdité est définitive, mais elle ne tue pas : c’est une incapacité permanente (gravité 3).",
  "consProba": "Dorian est exposé toute la journée, chaque jour : l’exposition est fréquente. Sans casque, à 92 dB(A), l’atteinte de l’oreille est probable : probabilité 4.",
  "ok": "Gravité 3 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Bruit reçu par Dorian",
 "mesures": {
  "sup": "Installer le compresseur dans un local séparé et isolé, où personne ne travaille",
  "red": "Choisir une meuleuse moins bruyante et limiter le temps passé à meuler",
  "col": "Poser au plafond et aux murs des matériaux qui absorbent le bruit, et un écran acoustique autour du poste",
  "ind": "Porter un casque antibruit pendant tout le meulage",
  "for": "Former au risque et au port permanent des protections auditives"
 },
 "priorite": {
  "options": [
   "Installer le compresseur dans un local séparé",
   "Distribuer des bouchons d’oreilles",
   "Afficher une consigne sur le port du casque"
  ],
  "bonne": 0,
  "ok": "Oui : c’est la mesure la plus efficace. Elle éloigne la source de bruit des postes de travail : on agit à la source, pour tout le monde.",
  "ko": {
   "1": "Les bouchons protègent seulement celui qui les porte, et seulement s’il les porte : c’est la dernière protection.",
   "2": "Une consigne informe, mais elle ne diminue pas le bruit."
  }
 },
 "reponse": "Oui, Dorian. Tu travailles toute la journée dans un bruit de 92 dB(A), au-dessus du repère de 80 dB(A), le plus souvent sans ton casque. Tes sifflements d’oreilles sont un signal d’alerte : si rien ne change, le bruit peut provoquer une **surdité**, qui ne se soigne pas. C’est un risque de **priorité 1** : l’entreprise doit agir tout de suite, d’abord sur le bruit lui-même, puis avec des protections collectives, et toi, tu dois porter ton casque tout le temps.",
 "retenir": [
  "Le danger, c’est le **bruit** des machines.",
  "À partir de **80 dB(A)** sur 8 h, l’ouïe est en danger.",
  "La **fatigue auditive** disparaît ; la **surdité**, jamais.",
  "On agit d’abord **sur le bruit**, puis on protège tout le monde, puis chacun.",
  "Le casque ne protège que s’il est **porté tout le temps**."
 ],
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/bruit-1.jpg",
    "alt": "Un compresseur enfermé dans un caisson gris",
    "nom": "Le capotage du compresseur",
    "type": "col",
    "info": "Il enferme la machine bruyante : **tout l’atelier** reçoit moins de bruit."
   },
   {
    "img": "images/prev/bruit-2.jpg",
    "alt": "Un casque antibruit rouge",
    "nom": "Le casque antibruit",
    "type": "ind",
    "info": "Il réduit le bruit reçu par **celui qui le porte**, s’il est bien porté pendant toute l’exposition."
   },
   {
    "img": "images/prev/bruit-3.jpg",
    "alt": "Un panneau rond bleu montrant une tête avec un casque antibruit",
    "nom": "Le panneau « protection obligatoire de l’ouïe »",
    "type": "sig",
    "info": "**Rond bleu = obligation.** Dans cette zone, chacun doit porter une protection auditive.",
    "officiel": "M003"
   }
  ],
  "intrus": [
   "Le casque de chantier"
  ],
  "formation": {
   "consigne": "**Choisir** la personne qui surveille l’audition de Dorian.",
   "options": [
    "Le médecin du travail",
    "Le sauveteur secouriste du travail (SST)",
    "L’inspecteur du travail"
   ],
   "bonne": 0,
   "ok": "Oui : le **médecin du travail** suit la santé des salariés exposés au bruit et peut contrôler leur audition (audiogramme).",
   "ko": {
    "1": "Le SST porte secours en cas d’accident ; il ne surveille pas la santé des salariés.",
    "2": "L’inspecteur du travail contrôle le respect du Code du travail dans l’entreprise ; il ne suit pas la santé de chaque salarié."
   }
  }
 },
 "sources": "Sources : cours de PSE « Le risque lié au bruit » (CAP, C4) ; INRS, ED 840 ; INRS, dossier « Bruit » (effets sur la santé, démarche de prévention) ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro. La mesure de 92 dB(A) est construite pour l’exercice ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE)."
};
