window.RISQUE = {
 "titre": "Le risque lié aux poussières",
 "metier": "Boulangerie",
 "prenom": "Florian",
 "metierCourt": "commis boulanger",
 "alt": "Un fournil de boulangerie vu en coupe : un jeune homme sans masque secoue un sac de farine au-dessus d’un pétrin ; un nuage de farine flotte dans l’air ; un balai et une soufflette pendent au mur ; un aspirateur et une boîte de masques restent sur une étagère.",
 "situation": [
  "Florian a 23 ans. Il est commis boulanger depuis quatre mois dans une boulangerie.",
  "Chaque matin, il vide les sacs de farine dans le pétrin en les secouant, puis il nettoie le fournil au balai et à la soufflette. Un nuage de farine flotte dans l’air. Depuis quelques semaines, au travail, il éternue, son nez coule et ses yeux sont irrités ; pendant ses congés, tout va mieux."
 ],
 "question": "Pourquoi suis-je gêné seulement quand je travaille au fournil ?",
 "zones": {
  "florian": {
   "x": 50,
   "y": 33,
   "w": 8,
   "h": 47,
   "nom": "Florian"
  },
  "petrin": {
   "x": 28,
   "y": 53,
   "w": 21,
   "h": 30,
   "nom": "Le pétrin"
  },
  "sac": {
   "x": 43.5,
   "y": 31,
   "w": 9,
   "h": 17,
   "nom": "Le sac secoué"
  },
  "balai": {
   "x": 5,
   "y": 28,
   "w": 10,
   "h": 48,
   "nom": "Balai et soufflette"
  },
  "nuage": {
   "x": 35,
   "y": 19,
   "w": 8,
   "h": 31,
   "nom": "Le nuage de farine"
  },
  "masque": {
   "x": 71,
   "y": 60,
   "w": 8,
   "h": 9,
   "nom": "Les masques respiratoires"
  },
  "aspi": {
   "x": 69,
   "y": 72,
   "w": 16,
   "h": 19,
   "nom": "L’aspirateur"
  },
  "four": {
   "x": 17,
   "y": 14,
   "w": 17,
   "h": 30,
   "nom": "Le four"
  }
 },
 "ita": {
  "I": {
   "zone": "florian",
   "txt": "Florian, commis boulanger de 23 ans"
  },
  "T": {
   "zone": "petrin",
   "txt": "Charger le pétrin en farine et nettoyer le fournil"
  },
  "A": {
   "zone": "sac",
   "txt": "Il secoue les sacs et nettoie au balai et à la soufflette"
  },
  "Ma": {
   "zone": "balai",
   "txt": "Des sacs de farine, un pétrin, un balai, une soufflette"
  },
  "Mi": {
   "zone": "nuage",
   "txt": "Le fournil plein de poussière de farine, chaque matin"
  }
 },
 "danger": {
  "consigne": "**Cliquer** sur ce que Florian respire et qui le gêne.",
  "sources": [
   "nuage"
  ],
  "ondes": false,
  "ok": "Bien vu : le danger, c’est la poussière de farine en suspension dans l’air.",
  "pieges": {
   "masque": "Les masques sont une protection, restée dans sa boîte.",
   "aspi": "Un aspirateur adapté retire la farine sans la remettre dans l’air : c’est l’outil qu’il faudrait utiliser.",
   "four": "Le four chauffe, mais ce n’est pas lui qui fait éternuer Florian."
  }
 },
 "pad": {
  "dan": "La poussière de farine en suspension dans l’air",
  "op": "Florian",
  "sit": "Florian secoue les sacs au-dessus du pétrin et nettoie à la soufflette, dans le nuage de farine",
  "evt": "Florian respire la poussière de farine",
  "dom": "Une rhinite allergique, avec les yeux irrités"
 },
 "padAnimation": "jours",
 "padJour": "un nuage de farine respiré…",
 "padFin": "Matin après matin, la farine atteint le nez, puis les bronches.",
 "effets": {
  "consigne": "**Choisir** pourquoi les signes de Florian diminuent pendant ses congés.",
  "options": [
   "Loin du fournil, il ne respire plus la farine : son allergie se calme",
   "Le repos des congés a guéri sa rhinite pour de bon",
   "Il avait un simple rhume, qui passe tout seul"
  ],
  "bonne": 0,
  "ok": "Oui. La farine provoque une allergie : les signes apparaissent au travail et diminuent loin du fournil. La rhinite peut précéder un asthme, une maladie chronique qui peut obliger à quitter le métier.",
  "ko": {
   "1": "Non : les signes reviennent dès qu’il retourne au fournil. La rhinite ne guérit pas tant qu’il respire la farine.",
   "2": "Un rhume ne revient pas à chaque retour au travail : ici, les signes suivent l’exposition à la farine."
  }
 },
 "evaluer": {
  "aideGravite": "On retient le dommage le plus grave qui peut arriver : ici, un asthme qui peut obliger à quitter le métier.",
  "aideProba": "On croise la fréquence d’exposition (rare ou fréquente) et la probabilité de l’événement (peu probable ou probable). Florian travaille dans le nuage de farine chaque matin.",
  "gravite": 3,
  "proba": 4,
  "consGravite": "L’asthme dû à la farine est une maladie chronique qui peut laisser des séquelles durables : incapacité permanente (gravité 3).",
  "consProba": "Florian respire la farine chaque matin (fréquente) et il a déjà des signes : probabilité 4.",
  "ok": "Gravité 3 × probabilité 4 : priorité 1. Il faut agir tout de suite."
 },
 "jaugePrevention": "Farine dans l’air",
 "mesures": {
  "sup": "Amener la farine du silo au pétrin en circuit fermé",
  "red": "Verser l’eau avant la farine, sans secouer les sacs, et nettoyer à l’aspirateur",
  "col": "Capter les poussières à la source et ventiler le fournil",
  "ind": "Porter un appareil de protection respiratoire (masque filtrant) adapté",
  "for": "Former Florian aux gestes qui limitent la poussière"
 },
 "priorite": {
  "consigne": "**Choisir** la façon de nettoyer le fournil sans remettre la farine dans l’air.",
  "options": [
   "Nettoyer à l’aspirateur plutôt qu’à la soufflette",
   "Nettoyer plus souvent au balai",
   "Ouvrir la porte du fournil"
  ],
  "bonne": 0,
  "ok": "Oui : un aspirateur adapté aux farines retire la farine sans la remettre dans l’air, alors que la soufflette et le balai la soulèvent.",
  "ko": {
   "1": "Le balai soulève la farine : il en remet dans l’air que Florian respire.",
   "2": "Ouvrir la porte ne suffit pas : la farine soulevée reste autour de Florian."
  }
 },
 "reponse": "Florian, tu fais une **allergie à la farine** : tu la respires chaque matin quand tu secoues les sacs et nettoies à la soufflette. Loin du fournil, tu n’en respires plus, d’où le mieux pendant les congés. Attention : cette rhinite peut précéder un **asthme**. Il faut verser sans secouer, nettoyer à l’**aspirateur**, capter la poussière à la source et porter un appareil de protection respiratoire adapté. Parles-en au médecin du travail.",
 "retenir": [
  "Les poussières entrent surtout par la **respiration**.",
  "La farine provoque des **allergies** : rhinite, conjonctivite ; la rhinite **peut précéder** un asthme.",
  "Les signes au travail qui diminuent en congés sont un signal d’alerte.",
  "Secouer les sacs et souffler la farine la mettent dans l’air.",
  "On empêche d’abord la poussière de se former, puis on la capte."
 ],
 "sources": "Sources : cours de PSE « Le risque lié aux poussières » (CAP, C4) ; INRS, dossier « Boulangerie » et « Poussières » ; INRS, ED 840 ; ITaMaMi : adaptation pédagogique du recueil des faits de l’INRS (I, T/A, Ma, Mi ; ED 6163), où tâche et activité forment un seul élément. Grille de priorité des cours Bac Pro ; Pictogrammes officiels : norme ISO 7010 et règlement CLP (bibliothèque de pictogrammes de l’Atelier PSE).",
 "slug": "poussieres",
 "nommer": {
  "visuels": [
   {
    "img": "images/prev/poussieres-1.jpg",
    "alt": "Un pétrin surmonté d’une hotte d’aspiration",
    "nom": "Le captage des poussières à la source",
    "type": "col",
    "info": "Un dispositif aspire la farine **au plus près du pétrin**, avant qu’elle se répande dans le fournil."
   },
   {
    "img": "images/prev/poussieres-2.jpg",
    "alt": "Un masque filtrant blanc avec une soupape",
    "nom": "L’appareil de protection respiratoire",
    "type": "ind",
    "info": "Ce masque filtrant protège **celui qui le porte**, s’il est adapté et bien ajusté."
   },
   {
    "img": "images/prev/poussieres-3.jpg",
    "alt": "Un panneau rond bleu montrant une tête avec un masque",
    "nom": "Le panneau « protection obligatoire des voies respiratoires »",
    "type": "sig",
    "info": "**Rond bleu = obligation.** Dans cette zone, on porte un appareil de protection respiratoire.",
    "officiel": "M017"
   }
  ],
  "intrus": [
   "Le masque chirurgical"
  ],
  "formation": {
   "consigne": "**Choisir** la personne à qui Florian doit parler de sa rhinite.",
   "options": [
    "Le médecin du travail",
    "Le sauveteur secouriste du travail (SST)",
    "L’inspecteur du travail"
   ],
   "bonne": 0,
   "ok": "Oui : le **médecin du travail** peut faire le lien avec la farine, conseiller l’entreprise et aider Florian à faire reconnaître une maladie professionnelle.",
   "ko": {
    "1": "Le SST porte secours en cas d’accident ; il ne suit pas la santé des salariés.",
    "2": "L’inspecteur du travail contrôle l’entreprise ; il ne suit pas la santé de chaque salarié."
   }
  }
 },
 "image": "images/poussieres.jpg"
};
