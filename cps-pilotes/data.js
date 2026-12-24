const PILOTS = {
  "emotions": {
    "title": "Nommer les émotions",
    "theme": "emo",
    "image": "lina-agacement",
    "objective": "Reconnaître et nommer différentes émotions.",
    "ref": "E1.1 et E1.2 — Tome I, 2025, notamment p. 139–142.",
    "teacher": "L’association de vocabulaire est un entraînement préparatoire : elle ne démontre pas à elle seule la perception de son vécu émotionnel. Les familles proposées sont des repères pédagogiques. Un visage ne prouve pas une émotion.",
    "transfer": "À deux, choisissez une situation inventée, au lycée ou dans la vie de tous les jours. Chacun nomme une émotion possible, puis dit ce qui pourrait la déclencher. Chacun peut passer.",
    "steps": [
      {
        "kind": "choice",
        "tag": "J’observe",
        "image": "lina-agacement",
        "text": "Lina : « Mon crayon casse encore. Ça m’agace ! »",
        "q": "Identifier la famille du mot « agacée » en sélectionnant une réponse.",
        "options": [
          "Colère",
          "Dégoût",
          "Surprise"
        ],
        "correct": 0,
        "hint": "Lina décrit un petit énervement.",
        "ex": "Agacée est un mot de la famille de la colère. C’est une petite colère.",
        "condition": "À partir des paroles de Lina :",
        "whys": [
          null,
          "Le dégoût, c’est quand quelque chose nous écœure. Lina est énervée par son crayon.",
          "La surprise, c’est quand on ne s’attend pas à quelque chose. Lina dit « encore » : ce n’est pas la première fois."
        ]
      },
      {
        "kind": "families",
        "tag": "Je classe",
        "q": "Classer chaque mot dans sa famille d’émotions.",
        "wordImages": {"agacé": ["../assets/cps/emotions/mots/agace.jpg", "Malik tire sur la fermeture éclair coincée de son sac, les sourcils froncés."], "irrité": ["../assets/cps/emotions/mots/irrite.jpg", "Dans le bus, Malik serre la mâchoire à cause de la musique trop forte de son voisin."], "contrarié": ["../assets/cps/emotions/mots/contrarie.jpg", "Noa, bras croisés, regarde une affiche de sortie barrée."], "inquiet": ["../assets/cps/emotions/mots/inquiet.jpg", "Le soir, à l'arrêt de bus, Julie regarde son téléphone, la main sur la nuque."], "soulagé": ["../assets/cps/emotions/mots/soulage.jpg", "Noa souffle, ses clés retrouvées à la main."], "déçu": ["../assets/cps/emotions/mots/decu.jpg", "Lina regarde sa copie, les épaules basses."], "étonné": ["../assets/cps/emotions/mots/etonne.jpg", "Julie ouvre les rideaux et découvre la neige, les yeux grands ouverts."], "écœuré": ["../assets/cps/emotions/mots/ecoeure.jpg", "Malik tient une brique de lait périmé et détourne la tête, le nez plissé."]},
        "familyImages": {"Colère": "../assets/cps/emotions/famille-colere.jpg", "Peur": "../assets/cps/emotions/famille-peur.jpg", "Joie": "../assets/cps/emotions/famille-joie.jpg", "Tristesse": "../assets/cps/emotions/famille-tristesse.jpg", "Surprise": "../assets/cps/emotions/famille-surprise.jpg", "Dégoût": "../assets/cps/emotions/famille-degout.jpg"},
        "pairs": [
          [
            "agacé",
            "Colère"
          ],
          [
            "irrité",
            "Colère"
          ],
          [
            "contrarié",
            "Colère"
          ],
          [
            "inquiet",
            "Peur"
          ],
          [
            "soulagé",
            "Joie"
          ],
          [
            "déçu",
            "Tristesse"
          ],
          [
            "étonné",
            "Surprise"
          ],
          [
            "écœuré",
            "Dégoût"
          ]
        ],
        "families": [
          "Colère",
          "Peur",
          "Joie",
          "Tristesse",
          "Surprise",
          "Dégoût"
        ],
        "hint": "Imagine une situation où tu te sens comme ce mot. Puis regarde les visages : lequel te ressemble à ce moment-là ?",
        "condition": "À partir des mots affichés :",
        "ex": "Chaque mot a trouvé sa famille. Agacé, irrité et contrarié sont trois nuances de la colère."
      },
      {
        "kind": "multi",
        "tag": "Je repère",
        "image": "lina-crayon-casse-gros-plan",
        "q": "Repérer deux indices visibles en sélectionnant deux propositions.",
        "options": [
          "La pointe du crayon est cassée.",
          "Ses sourcils sont rapprochés.",
          "Elle a les larmes aux yeux."
        ],
        "correct": [
          0,
          1
        ],
        "hint": "Regarde le crayon et le visage de Lina. Vois-tu des larmes sur l’image ?",
        "ex": "Ces deux indices aident. Pour être sûr, on écoute aussi ce que Lina dit.",
        "condition": "À partir de l’illustration :"
      },
      {
        "kind": "phrase",
        "tag": "Je formule",
        "image": "lina-souffle-taille-crayon",
        "q": "Nommer une émotion possible de Lina en complétant la phrase.",
        "prefix": "Lina pourrait se sentir",
        "words": [
          "agacée",
          "irritée",
          "contrariée"
        ],
        "hint": "Tu peux choisir un mot ou écrire ta proposition.",
        "ex": "C’est une idée possible. Tu peux demander à Lina comment elle se sent.",
        "condition": "À partir de l’illustration :"
      },
      {
        "kind": "choice",
        "tag": "Une autre situation",
        "image": "julie-ecoute-lina",
        "text": "Lina dit : « Je suis déçue de mon résultat. »",
        "q": "Identifier la famille du mot « déçue » en sélectionnant une réponse.",
        "options": [
          "Colère",
          "Tristesse",
          "Peur"
        ],
        "correct": 1,
        "hint": "Lina espérait un autre résultat.",
        "ex": "Déçue est un mot de la famille de la tristesse.",
        "condition": "À partir des paroles de Lina :",
        "whys": [
          "Lina n’est pas énervée : elle espérait un meilleur résultat.",
          null,
          "Lina ne parle pas d’un danger ou de la suite : elle parle de son résultat."
        ]
      },
      {
        "kind": "phrase",
        "tag": "Dans les transports",
        "image": "lina-bus",
        "text": "Lina vient de manquer le bus pour retrouver une amie. Elle baisse les épaules.",
        "condition": "À partir de la situation de Lina :",
        "q": "Nommer une émotion possible de Lina en écrivant un mot.",
        "prefix": "Lina pourrait se sentir",
        "words": [
          "déçue",
          "agacée",
          "inquiète"
        ],
        "hint": "Plusieurs ressentis sont possibles : elle peut être déçue, agacée ou inquiète.",
        "ex": "La même situation peut donner plusieurs émotions. Lina peut dire elle-même ce qu’elle ressent."
      },
      {
        "kind": "choice",
        "tag": "Entre amis",
        "image": "julie-ravie-parc",
        "text": "Au parc, Julie dit : « Mon amie vient me voir ce week-end. Je suis ravie ! »",
        "condition": "À partir des paroles de Julie :",
        "q": "Identifier la famille du mot « ravie » en sélectionnant une réponse.",
        "options": [
          "Joie",
          "Surprise",
          "Peur"
        ],
        "correct": 0,
        "hint": "Julie exprime un grand plaisir.",
        "ex": "Ravie veut dire très contente : c’est la famille de la joie.",
        "whys": [
          null,
          "Julie savait que son amie venait : ce n’est pas une surprise.",
          "Julie ne parle pas d’un danger. « Ravie » veut dire très contente."
        ]
      },
      {
        "kind": "phrase",
        "image": "malik-rdv-annule",
        "tag": "À mon tour",
        "text": "Imagine un rendez-vous annulé au dernier moment. Il peut s’agir d’une situation inventée.",
        "condition": "À partir de la situation proposée :",
        "q": "Nommer une émotion possible en complétant la phrase.",
        "prefix": "Dans cette situation, je pourrais me sentir",
        "words": [
          "déçu ou déçue",
          "soulagé ou soulagée",
          "agacé ou agacée",
          "triste"
        ],
        "hint": "Ta réponse peut être différente de celle d’un camarade. Tu peux aussi passer.",
        "ex": "Il n’y a pas de bonne réponse personnelle. Tu as choisi un mot pour dire un ressenti possible."
      },
      {
        "kind": "moi",
        "image": "moi-emotions",
        "tag": "Et moi ?",
        "title": "Et moi ?",
        "text": "Pense à toi. Tu peux répondre à une question, aux deux, ou passer.",
        "questions": [
          {
            "q": "Une émotion que j’ai ressentie cette semaine :",
            "words": [
              "joie",
              "tristesse",
              "colère",
              "peur",
              "surprise",
              "dégoût"
            ]
          },
          {
            "q": "Ce qui l’a déclenchée :"
          }
        ]
      }
    ],
    "code": "E1.2",
    "fam": "Mes émotions"
  },
  "ecoute": {
    "title": "Écouter pour comprendre",
    "theme": "soc",
    "image": "julie-ecoute-lina",
    "objective": "Redire avec ses mots ce que l’autre ressent, pour vérifier qu’on a bien compris.",
    "ref": "S1.2 — Tome I, 2025, p. 172–179 : reformulation empathique et vérification.",
    "teacher": "Lire un dialogue permet de préparer l’écoute sans dépendre de l’audio. La compétence relationnelle s’exerce ensuite dans un échange réel. Le regard direct n’est pas un critère obligatoire d’écoute.",
    "transfer": "À deux, inventez un échange entre amis, en famille ou au lycée. L’un dit ce qu’il ressent ; l’autre le redit avec ses mots et vérifie. Puis échangez les rôles. Chacun peut passer.",
    "steps": [
      {
        "kind": "choice",
        "tag": "Je comprends",
        "image": "julie-ecoute-lina",
        "text": "Lina : « J’ai beaucoup travaillé. Je suis déçue de mon résultat. »",
        "q": "Choisir une reformulation des propos de Lina en sélectionnant une phrase.",
        "options": [
          "Tu es déçue malgré tes efforts, c’est bien ça ?",
          "Tu dois arrêter d’y penser.",
          "Moi, j’ai eu une bonne note.",
          "Tu n’as pas assez travaillé, c’est ça ?"
        ],
        "correct": 0,
        "hint": "Reprends les mots importants de Lina, puis vérifie.",
        "ex": "Julie reprend les efforts et la déception de Lina. Lina peut dire oui ou corriger.",
        "condition": "À partir des paroles de Lina :",
        "whys": [
          null,
          "Tu donnes un conseil au lieu de redire ce que Lina ressent.",
          "Tu parles de toi au lieu d’écouter Lina.",
          "La phrase finit par « c’est ça ? », mais elle change les mots de Lina : elle a beaucoup travaillé."
        ]
      },
      {
        "kind": "order",
        "image": "julie-reformule-lina",
        "tag": "Je construis",
        "q": "Reconstituer la phrase de Julie en sélectionnant les morceaux dans l’ordre.",
        "parts": [
          "Si je comprends bien,",
          "tu es déçue",
          "malgré tes efforts.",
          "C’est bien ça ?"
        ],
        "hint": "Commence par « Si je comprends bien », dis le ressenti, puis termine par une question.",
        "ex": "Lina peut dire oui ou corriger : on vérifie, on n’impose pas.",
        "condition": "Avec les morceaux proposés :"
      },
      {
        "kind": "choice",
        "image": "lina-inquiete-suite",
        "tag": "J’ajuste",
        "text": "Lina répond : « Pas vraiment. Je suis surtout inquiète pour la suite. »",
        "q": "Choisir une réponse adaptée à la précision de Lina en sélectionnant une phrase.",
        "options": [
          "Non, tu as forcément de la peine.",
          "D’accord, tu es surtout inquiète pour la suite, c’est ça ?",
          "Tu changes toujours d’avis.",
          "Donc, en fait, ta note, tu t’en fiches, c’est ça ?"
        ],
        "correct": 1,
        "hint": "Lina connaît son ressenti. Accueille sa correction.",
        "ex": "Julie accepte la correction de Lina au lieu de lui imposer une émotion.",
        "condition": "À partir de la précision de Lina :",
        "whys": [
          "Julie impose une émotion à Lina au lieu d’écouter sa correction.",
          null,
          "Julie fait un reproche au lieu d’écouter.",
          "La phrase finit par « c’est ça ? », mais elle déforme : Lina n’a pas dit qu’elle s’en fiche."
        ]
      },
      {
        "kind": "phrase",
        "image": "julie-question-ouverte",
        "tag": "À mon tour",
        "q": "Formuler une question ouverte pour Lina en écrivant dans la zone de réponse.",
        "words": [
          "Qu’est-ce qui t’inquiète pour la suite ?",
          "Veux-tu m’en dire un peu plus ?"
        ],
        "hint": "Une question ouverte invite à raconter. Tu peux utiliser une proposition puis la modifier.",
        "ex": "Ta question n’est pas corrigée par l’ordinateur. Vérifie qu’elle laisse Lina parler.",
        "condition": "À partir des paroles de Lina :",
        "text": "Lina : « Je suis surtout inquiète pour la suite. »"
      },
      {
        "kind": "choice",
        "tag": "Une autre situation",
        "image": "../../assets/cps/v2/emotions/pilotes-noa-se-confie",
        "text": "Noa : « Je suis content d’avoir terminé mon projet. »",
        "q": "Choisir une reformulation des propos de Noa en sélectionnant une phrase.",
        "options": [
          "Si je comprends bien, tu es content d’avoir fini ton projet.",
          "Tu as enfin fait un effort.",
          "Il ne faut pas se réjouir trop vite.",
          "Tu es surtout soulagé que ce soit fini, c’est ça ?"
        ],
        "correct": 0,
        "hint": "Reprends son ressenti sans ajouter de jugement.",
        "ex": "On peut aussi redire une émotion agréable.",
        "condition": "À partir des paroles de Noa :",
        "whys": [
          null,
          "C’est un jugement : Noa n’a rien dit sur ses efforts.",
          "Tu freines la joie de Noa au lieu de l’écouter.",
          "Noa n’a pas dit « soulagé » : il a dit « content ». Reprends son mot."
        ]
      },
      {
        "kind": "choice",
        "tag": "Dans la vie quotidienne",
        "image": "amis-parc",
        "text": "Au parc, Lina dit : « Demain, j’ai un entretien pour un emploi. J’ai peur de ne pas savoir répondre. »",
        "condition": "À partir des paroles de Lina :",
        "q": "Choisir une reformulation des propos de Lina en sélectionnant une phrase.",
        "options": [
          "Tu as peur de ne pas savoir répondre, c’est bien ça ?",
          "Ce n’est pas la peine d’avoir peur.",
          "Moi, je réussirais facilement.",
          "Tu as peur parce que tu n’es pas prête, c’est ça ?"
        ],
        "correct": 0,
        "hint": "Reprends sa peur avec ses mots, sans la minimiser.",
        "ex": "Redire aide à vérifier ce qu’on a compris. On ne décide pas à la place de l’autre.",
        "whys": [
          null,
          "Tu dis à Lina de ne pas avoir peur au lieu d’écouter sa peur.",
          "Tu parles de toi au lieu d’écouter Lina.",
          "Lina n’a pas dit qu’elle n’était pas prête. Tu ajoutes une idée à sa place."
        ]
      },
      {
        "kind": "phrase",
        "tag": "Avec un proche",
        "image": "../../assets/cps/v2/emotions/pilotes-julie-parle-lina",
        "text": "Julie dit : « J’ai dû annuler une sortie parce que je suis fatiguée. J’aurais aimé voir mes amis. »",
        "condition": "À partir des paroles de Julie :",
        "q": "Reformuler le ressenti de Julie en écrivant une phrase.",
        "words": [
          "Tu es fatiguée et déçue de manquer la sortie, c’est bien ça ?",
          "Tu aurais aimé voir tes amis, mais tu as besoin de repos, c’est ça ?"
        ],
        "hint": "Reprends ce qui compte pour Julie, puis vérifie avec « c’est ça ? ».",
        "ex": "Julie peut dire oui ou corriger. On ne devine pas un ressenti à coup sûr."
      },
      {
        "kind": "choice",
        "image": "julie-decue-soulagee",
        "tag": "Vérifier sans imposer",
        "text": "Julie répond : « Oui, je suis déçue. Mais je suis aussi soulagée de pouvoir me reposer. »",
        "condition": "À partir de la précision de Julie :",
        "q": "Choisir une réponse qui accueille les deux ressentis en sélectionnant une phrase.",
        "options": [
          "Tu es déçue et soulagée à la fois, c’est ça ?",
          "Il faut choisir une seule émotion.",
          "Si tu es soulagée, tu ne peux pas être déçue.",
          "Donc tu n’avais pas vraiment envie de sortir, c’est ça ?"
        ],
        "correct": 0,
        "hint": "Deux émotions peuvent être présentes en même temps.",
        "ex": "Écouter, c’est accepter que l’autre ressente plusieurs choses à la fois.",
        "whys": [
          null,
          "On peut ressentir deux émotions en même temps.",
          "On peut ressentir deux émotions en même temps.",
          "Julie a dit qu’elle aurait aimé voir ses amis. Cette phrase déforme ce qu’elle ressent."
        ]
      },
      {
        "kind": "moi",
        "image": "moi-ecoute",
        "tag": "Et moi ?",
        "title": "Et moi ?",
        "text": "Pense à toi. Tu peux répondre à une question, aux deux, ou passer.",
        "questions": [
          {
            "q": "Avec qui je peux essayer d’écouter comme ça cette semaine :",
            "words": [
              "un ami ou une amie",
              "quelqu’un de ma famille",
              "un ou une camarade de classe"
            ]
          },
          {
            "q": "Une phrase que je peux dire pour vérifier :",
            "words": [
              "Si je comprends bien…",
              "Tu veux dire que… ?",
              "C’est bien ça ?"
            ]
          }
        ]
      }
    ],
    "code": "S1.2",
    "fam": "Les autres et moi"
  },
  "decisions": {
    "title": "Choisir en réfléchissant",
    "theme": "cog",
    "image": "../../assets/cps/v2/emotions/pilotes-lina-avant-choix-messages",
    "objective": "Prendre une décision en pensant à son but et aux conséquences.",
    "ref": "C1.3–C1.4 — Tome I, 2025, p. 49–58 ; prolongements C2.1 et C2.3 — Tome II, 2026, p. 23–30 et 50–55.",
    "teacher": "La décision est reliée aux buts, besoins et conséquences. Une préférence personnelle n’est pas notée. La réponse libre est un entraînement à discuter, pas une preuve automatiquement validée de maîtrise.",
    "transfer": "À deux, inventez une décision à prendre au lycée, entre amis ou à la maison. Comparez deux actions et leurs conséquences, puis chacun explique son choix.",
    "steps": [
      {
        "kind": "choice",
        "tag": "Je repère mon but",
        "image": "../../assets/cps/v2/emotions/pilotes-lina-avant-choix-messages",
        "text": "Lina veut préparer son oral pour demain. Elle reçoit des messages.",
        "q": "Identifier le but de Lina en sélectionnant une réponse.",
        "options": [
          "Préparer son oral.",
          "Répondre à tous les messages.",
          "Garder le contact avec ses amis."
        ],
        "correct": 0,
        "hint": "Repère ce que Lina veut préparer.",
        "ex": "Connaître son but aide à comparer les actions possibles.",
        "condition": "À partir de la situation de Lina :",
        "whys": [
          null,
          "Les messages arrivent, mais ce n’est pas ce que Lina veut faire ce soir.",
          "Lina tient à ses amis, mais ce soir, son but est de préparer son oral."
        ]
      },
      {
        "kind": "compare",
        "tag": "Je compare",
        "image": "lina-hesite-telephone",
        "q": "Comparer les conséquences des deux actions en ouvrant chaque carte.",
        "cards": [
          {
            "label": "Réviser dix minutes, puis répondre.",
            "effect": "Elle avance dans sa préparation et répond un peu plus tard."
          },
          {
            "label": "Répondre maintenant, sans fixer de limite.",
            "effect": "Elle garde le contact, mais risque de manquer de temps pour préparer son oral."
          }
        ],
        "hint": "Pour chaque action, repère un avantage et une limite.",
        "condition": "À partir de la situation de Lina :",
        "text": "Lina veut préparer son oral pour demain. Elle reçoit des messages."
      },
      {
        "kind": "choice",
        "image": "lina-revise-telephone-retourne",
        "tag": "Je relie au but",
        "q": "Choisir une action adaptée au but de Lina en sélectionnant une réponse.",
        "options": [
          "Réviser dix minutes, puis répondre.",
          "Répondre maintenant, sans fixer de limite.",
          "Répondre d’abord, et réviser s’il reste du temps."
        ],
        "correct": 0,
        "hint": "Compare chaque action avec le but de Lina.",
        "ex": "Ce choix va avec le but de Lina. Dans une autre situation, le choix pourrait changer.",
        "condition": "À partir de la situation de Lina :",
        "text": "Lina veut préparer son oral pour demain. Elle reçoit des messages.",
        "whys": [
          null,
          "Lina risque de manquer de temps pour son oral.",
          "Lina risque de ne plus avoir de temps pour son oral."
        ]
      },
      {
        "kind": "phrase",
        "image": "lina-repond-apres",
        "tag": "J’explique mon choix",
        "q": "Justifier le choix d’une action pour Lina en écrivant une phrase.",
        "words": [
          "Je révise dix minutes, puis je réponds, parce que je veux avancer dans ma préparation.",
          "Je demande si le message est urgent, puis je décide."
        ],
        "hint": "Tu peux écrire : « Je choisis… parce que… ». Plusieurs propositions sont possibles.",
        "ex": "Ta phrase n’est pas notée. Vérifie qu’elle contient une action et une raison.",
        "condition": "À partir de la situation de Lina :",
        "text": "Lina veut préparer son oral pour demain. Elle reçoit des messages."
      },
      {
        "kind": "choice",
        "image": "lina-appel-urgent",
        "tag": "J’adapte",
        "text": "Le message vient d’un proche : « Peux-tu me rappeler ? C’est urgent. »",
        "q": "Identifier l’information nouvelle qui peut modifier la décision en sélectionnant une réponse.",
        "options": [
          "L’urgence du message.",
          "Le nombre de messages reçus.",
          "L’heure à laquelle le message arrive."
        ],
        "correct": 0,
        "hint": "Une information peut changer la priorité.",
        "ex": "Quand la situation change, on peut changer sa décision.",
        "condition": "À partir du nouveau message :",
        "whys": [
          null,
          "Beaucoup de messages ne veut pas dire urgent. Relis le nouveau message.",
          "L’heure ne change pas la priorité. Relis le message : quel mot est important ?"
        ]
      },
      {
        "kind": "compare",
        "tag": "À la maison",
        "image": "../../assets/cps/v2/emotions/pilotes-lina-achat-chaussures",
        "text": "Lina a prévu de garder son argent pour ses courses de la semaine. Elle voit une paire de chaussures en promotion.",
        "condition": "À partir de la situation de Lina :",
        "q": "Comparer les conséquences des deux actions en ouvrant chaque carte.",
        "cards": [
          {
            "label": "Acheter les chaussures maintenant.",
            "effect": "Lina profite de la promotion, mais risque de manquer d’argent pour ses courses."
          },
          {
            "label": "Reporter l’achat des chaussures.",
            "effect": "Lina garde l’argent prévu pour ses courses, mais peut manquer la promotion."
          }
        ],
        "hint": "Chaque action a un avantage et une limite. Relie-les à ce qui compte pour Lina."
      },
      {
        "kind": "phrase",
        "tag": "Justifier un choix",
        "image": "lina-compte-budget",
        "text": "Lina a prévu de garder son argent pour ses courses de la semaine. Elle voit une paire de chaussures en promotion.",
        "condition": "À partir de la situation de Lina :",
        "q": "Justifier le choix d’une action pour Lina en écrivant une phrase.",
        "words": [
          "Je reporte l’achat pour garder l’argent prévu pour les courses.",
          "Je vérifie mon budget avant de décider."
        ],
        "hint": "Donne une action et une raison. Plusieurs choix sont possibles.",
        "ex": "Ce qui compte : la conséquence de ton choix sur le but de Lina. Tu peux en discuter avec ton professeur."
      },
      {
        "kind": "phrase",
        "image": "lina-demenagement-amie",
        "tag": "Une autre situation",
        "text": "Lina a promis d’aider un proche à déménager. Une amie lui propose une sortie au même moment.",
        "condition": "À partir de la situation de Lina :",
        "q": "Proposer une action qui tient compte des deux engagements en écrivant une phrase.",
        "words": [
          "Je demande si je peux aider plus tôt, puis rejoindre mon amie.",
          "Je préviens mon amie que je suis déjà engagée et je propose une autre date."
        ],
        "hint": "Lina peut chercher un arrangement et prévenir les personnes concernées.",
        "ex": "Plusieurs solutions sont possibles. Pense à qui prévenir et aux conséquences de ton choix."
      },
      {
        "kind": "moi",
        "image": "moi-decisions",
        "tag": "Et moi ?",
        "title": "Et moi ?",
        "text": "Pense à toi. Tu peux répondre à une question, aux deux, ou passer.",
        "questions": [
          {
            "q": "Un choix que je dois faire bientôt :"
          },
          {
            "q": "Ce qui compte le plus pour moi dans ce choix :",
            "words": [
              "mon temps",
              "mon argent",
              "ma santé",
              "mes amis",
              "ma famille",
              "ma formation"
            ]
          }
        ]
      }
    ],
    "code": "C1.4",
    "fam": "Penser et agir"
  }
};
const PICTURES = {
  "moi-emotions": "Lina, au CDI, lève les yeux et réfléchit ; trois petites bulles de pensée montrent un visage souriant, triste et surpris.",
  "moi-ecoute": "Julie, assise dans le bus, sourit doucement en pensant à un ami qu’elle aimerait écouter.",
  "moi-decisions": "Noa, debout à un croisement de deux allées dans un parc, réfléchit à un choix, la main sur le menton.",
  "lina-demenagement-amie": "Lina porte un carton de déménagement ; son téléphone affiche un appel de Julie.",
  "lina-compte-budget": "Dans la cuisine, Lina compte son argent avec sa liste de courses à la main.",
  "lina-appel-urgent": "Lina se lève, inquiète, devant un appel urgent sur son téléphone.",
  "lina-repond-apres": "Le sablier est écoulé : Lina s’étire, contente, et prend son téléphone pour répondre.",
  "lina-revise-telephone-retourne": "Lina a retourné son téléphone et révise, un sablier à côté d’elle.",
  "lina-hesite-telephone": "Lina garde une main sur son cahier et tend l’autre vers son téléphone qui vibre.",
  "julie-decue-soulagee": "Dans le canapé, Julie, enroulée dans un plaid, a un sourire fatigué mais apaisé ; Lina l’écoute.",
  "lina-souffle-taille-crayon": "À sa table, Lina taille son crayon d’un geste sec et souffle, agacée.",
  "julie-question-ouverte": "Assises sur un muret, Julie invite Lina à parler d’un geste de la main ; Lina relève la tête.",
  "lina-inquiete-suite": "Lina, les mains serrées sur la table, regarde au loin, inquiète.",
  "julie-reformule-lina": "Julie se penche vers Lina et lui parle calmement, une main ouverte sur la table.",
  "malik-rdv-annule": "Devant un cinéma, Malik lit un message d’annulation, les épaules tombantes.",
  "julie-ravie-parc": "Au parc, Julie regarde son téléphone avec un grand sourire ; Lina sourit à côté d’elle.",
  "lina-crayon-casse-gros-plan": "Gros plan : Lina tient son crayon à la pointe cassée, sourcils froncés, bouche pincée.",
  "../../assets/cps/v2/emotions/pilotes-lina-achat-chaussures": "À la maison, Lina regarde des chaussures en promotion sur son téléphone. Son porte-monnaie est ouvert sur la table.",
  "../../assets/cps/v2/emotions/pilotes-lina-avant-choix-messages": "Lina est assise devant son cahier ouvert. Sur son téléphone posé à côté, des messages arrivent.",
  "../../assets/cps/v2/emotions/pilotes-noa-se-confie": "Au CDI, Noa, content, montre son projet terminé à Lina, qui l’écoute.",
  "../../assets/cps/v2/emotions/pilotes-julie-parle-lina": "Dans le salon de la colocation, Julie, fatiguée, parle à Lina, qui l’écoute.",
  "lina-agacement": "Lina regarde la pointe cassée de son crayon, sourcils rapprochés et une main ouverte.",
  "julie-ecoute-lina": "Lina tient une feuille et parle. Julie est tournée vers elle, les mains sur la table.",
  "lina-avant-choix": "Lina est assise devant un cahier ouvert et un téléphone posé sur la table.",
  "lina-bus": "Lina regarde sa montre à un arrêt de bus. Un bus s’éloigne sur la route.",
  "amis-parc": "Lina parle à Julie sur un banc dans un parc. Julie est tournée vers elle.",
  "lina-achat": "À la maison, Lina regarde des chaussures sur son téléphone. Un porte-monnaie et des chaussures sont sur la table."
};
