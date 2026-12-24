const STORY = {
  "title": "Faire face à une situation stressante",
  "objective": "Faire face à son stress dans différentes situations.",
  "anchor": "cps-stress-cap",
  "code": "E2.3",
  "fam": "Mes émotions",
  "introImage": "arrivee",
  "endImage": "information",
  "intro": "Julie a un rendez-vous dans un lieu qu’elle ne connaît pas. Choisis ses pensées et ses paroles, cherche ce qui peut l’aider, puis retrouve ton parcours en BD.",
  "phases": [
    "Je repère ce que Julie ressent",
    "Je cherche ce qui peut l’aider",
    "J’agis et je change si besoin",
    "Je réutilise"
  ],
  "reference": "E2.3 — Tome II, 2026, p. 140–148 : reconnaître les réactions de stress, stratégies centrées sur l’expérience émotionnelle et sur le problème. Appui C2.3/C2.4, p. 50–55.",
  "teacher": "Adaptation originale pour CAP, sans diagnostic ni promesse de disparition du stress. Le parcours distingue les actions sur le ressenti et les actions sur la situation. Aucune respiration imposée, aucune obligation de fermer les yeux. Chaque étape de choix contient au moins une erreur fréquente (fuir, se distraire, s’isoler, pensée qui bloque) avec un retour ; l’élève doit trouver une réponse juste pour avancer. Les étapes d’écriture et « Et moi ? » restent facultatives.",
  "takeaways": [
    "Je repère ce que je sens dans mon corps et ce que je pense.",
    "Je prends un moment pour me poser.",
    "Je cherche une information ou je prépare une action concrète.",
    "Je regarde ce qui m’aide, et je demande de l’aide si besoin."
  ],
  "transfer": "À deux, inventez une autre situation stressante : au lycée, avant un stage ou dans la vie de tous les jours. L’un dit ce qui l’inquiète ; l’autre propose une chose qui peut aider. Chacun peut passer.",
  "nodes": {
    "situation": {
      "title": "Un lieu inconnu",
      "phase": 0,
      "image": "arrivee",
      "text": "Julie arrive pour un premier rendez-vous. Elle ne sait pas où se présenter et se demande si son dossier est complet.",
      "condition": "À partir de la situation de Julie :",
      "q": "Identifier ce qui inquiète Julie en sélectionnant une proposition.",
      "type": "choice",
      "next": "ressenti",
      "hints": [
        "Repère ce que Julie ne sait pas encore.",
        "Elle ne sait pas où aller ni si son dossier est complet."
      ],
      "explanation": "Julie ne sait pas où aller ni si son dossier est complet. Ne pas savoir, c’est stressant.",
      "options": [
        "Elle manque d’informations sur le rendez-vous.",
        "Elle a peur d’arriver en retard.",
        "Elle est en colère contre la personne de l’accueil."
      ],
      "whys": [
        "",
        "La situation ne parle pas de l’heure. Relis : qu’est-ce que Julie ne sait pas ?",
        "Rien ne montre de la colère. Julie se pose des questions : elle est plutôt inquiète."
      ],
      "valid": [
        0
      ],
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Où dois-je aller ? Mon dossier est-il complet ?"
        }
      ]
    },
    "ressenti": {
      "title": "Reconnaître les signes du stress",
      "phase": 0,
      "image": "ressenti-ventre-serre",
      "text": "Julie pense : « Mon ventre est serré. Je vais sûrement me tromper. »",
      "condition": "À partir des pensées de Julie :",
      "q": "Identifier un signe de stress chez Julie en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "actions",
      "hints": [
        "Cherche ce que Julie sent dans son corps ou ce qu’elle pense.",
        "Un ventre serré, la peur de se tromper : ce sont des signes de stress."
      ],
      "explanation": "Le stress se voit dans le corps (ventre serré) et dans les pensées (« je vais me tromper »).",
      "options": [
        {
          "text": "Mon ventre est serré.",
          "why": "C’est un signe dans le corps."
        },
        {
          "text": "Je vais sûrement me tromper.",
          "why": "C’est une pensée qui inquiète."
        },
        {
          "text": "Je me sens inquiète.",
          "why": "Julie nomme ce qu’elle ressent : l’inquiétude."
        },
        {
          "text": "J’ai faim, c’est l’heure du repas.",
          "wrong": true,
          "why": "Julie ne parle pas de faim. Son ventre est serré parce qu’elle est inquiète."
        }
      ],
      "speaker": "Julie — pensée",
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Mon ventre est serré. Je vais sûrement me tromper."
        }
      ]
    },
    "actions": {
      "title": "Chercher ce qui peut aider",
      "phase": 1,
      "image": "hesite-hall",
      "text": "Julie peut agir sur ce qu’elle ressent, ou chercher les informations qui lui manquent.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir une action pour Julie en cliquant sur une bulle.",
      "type": "branches",
      "next": "pause",
      "hints": [
        "Plusieurs actions peuvent aider. Une action qui évite le rendez-vous n’aide pas.",
        "Se poser un moment et demander une information peuvent aller ensemble."
      ],
      "explanation": "Plusieurs actions peuvent aider : se poser, demander une information. Julie peut essayer, puis changer si cela n’aide pas.",
      "options": [
        {
          "label": "Je prends un moment pour me poser.",
          "to": "pause"
        },
        {
          "label": "Je demande une information à l’accueil.",
          "to": "information"
        },
        {
          "label": "J’attends encore un moment.",
          "to": "attente"
        },
        {
          "label": "Je repars chez moi, je reviendrai une autre fois.",
          "wrong": true,
          "why": "Partir ne règle rien : Julie raterait son rendez-vous et resterait inquiète."
        }
      ],
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Qu’est-ce que je peux faire maintenant ?"
        }
      ]
    },
    "pause": {
      "title": "Prendre un moment",
      "phase": 1,
      "image": "pause",
      "text": "Julie s’assoit un moment. Elle sent ses pieds au sol et laisse sa respiration se faire, sans la forcer. Elle garde les yeux ouverts.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir sur quoi Julie peut poser son attention en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "preparer",
      "hints": [
        "Choisis quelque chose que Julie peut sentir ou voir, ici et maintenant.",
        "Ses pieds, sa respiration ou un objet autour d’elle."
      ],
      "explanation": "Poser son attention sur son corps aide à se calmer un peu. Ensuite, Julie peut demander une information.",
      "replay": true,
      "options": [
        "Je sens mes pieds au sol.",
        "Je laisse ma respiration se faire, sans la forcer.",
        "Je regarde un objet autour de moi.",
        {
          "text": "Je fais défiler mon téléphone pour ne plus y penser.",
          "wrong": true,
          "why": "Le téléphone occupe l’esprit un moment, mais Julie ne se pose pas vraiment et le temps passe."
        }
      ],
      "speaker": "Julie — pensée",
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Je prends un moment. J’ai le droit d’être stressée."
        }
      ]
    },
    "information": {
      "title": "Demander une précision",
      "phase": 1,
      "image": "information",
      "text": "Julie va voir la personne de l’accueil pour savoir où se présenter et quels documents il faut.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir une question pour Julie en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "preparer",
      "hints": [
        "Une question précise aide à savoir quoi faire.",
        "Exemple : « Où dois-je me présenter pour mon rendez-vous ? »"
      ],
      "explanation": "Une question précise aide Julie à savoir quoi faire.",
      "replay": true,
      "options": [
        "Bonjour, où dois-je me présenter pour mon rendez-vous ?",
        "Pouvez-vous m’indiquer les documents à préparer ?",
        {
          "text": "Euh… non, rien, laissez tomber.",
          "wrong": true,
          "why": "Julie repart sans l’information qui lui manque. Une question précise l’aide plus."
        }
      ],
      "speaker": "Julie",
      "dialogue": [
        {
          "speaker": "Accueil",
          "text": "Bonjour. Que souhaitez-vous savoir ?"
        }
      ]
    },
    "attente": {
      "title": "Attendre",
      "phase": 1,
      "image": "attente-horloge",
      "text": "Julie attend. Elle ne sait toujours pas où aller. Elle peut continuer à attendre ou agir.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir une suite pour Julie en cliquant sur une bulle.",
      "type": "branches",
      "next": "information",
      "hints": [
        "Attendre ne donne pas toujours l’information.",
        "Julie peut se poser un moment ou demander un renseignement."
      ],
      "explanation": "Attendre ne donne pas toujours l’information. Julie peut changer d’idée et essayer autre chose.",
      "options": [
        {
          "label": "Je demande une précision à l’accueil.",
          "to": "information"
        },
        {
          "label": "Je prends un moment pour me poser.",
          "to": "pause"
        },
        {
          "label": "Je reste là sans rien dire jusqu’à ce qu’on m’appelle.",
          "wrong": true,
          "why": "Personne ne sait que Julie attend. Elle risque d’attendre longtemps sans réponse."
        }
      ],
      "replay": true,
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "J’attends, mais je ne sais toujours pas où aller."
        }
      ]
    },
    "preparer": {
      "title": "Préparer son rendez-vous",
      "phase": 2,
      "image": "prepare-dossier",
      "text": "Julie veut savoir où se présenter et préparer son rendez-vous.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir une action pour préparer le rendez-vous en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "reactions",
      "hints": [
        "Une action concrète porte sur le lieu, les documents ou les questions à poser.",
        "Julie peut vérifier le lieu ou préparer ses questions."
      ],
      "explanation": "Une action concrète et facile à faire aide Julie à avancer.",
      "options": [
        "Je vérifie le lieu où me présenter.",
        "Je note mes questions à poser.",
        "Je prépare les documents demandés.",
        {
          "text": "Je me dis que, de toute façon, je vais tout rater.",
          "wrong": true,
          "why": "Cette pensée augmente le stress et ne prépare rien. Julie peut vérifier une chose concrète."
        }
      ],
      "speaker": "Julie — pensée",
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Qu’est-ce que je peux préparer, concrètement ?"
        }
      ]
    },
    "reactions": {
      "title": "Voir ce qui change",
      "phase": 2,
      "image": "fait-le-point",
      "text": "Après une première action, Julie regarde ce qui l’aide et ce qui reste difficile.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir ce que Julie remarque en cliquant sur une bulle.",
      "type": "branches",
      "next": "precision",
      "hints": [
        "Le stress peut baisser, rester ou changer.",
        "Une action utile peut être complétée par une autre."
      ],
      "explanation": "Le stress peut baisser, rester ou changer. Ce n’est pas un échec : Julie peut essayer autre chose.",
      "options": [
        {
          "label": "Je comprends mieux où aller.",
          "to": "clarte"
        },
        {
          "label": "Il me manque encore une information.",
          "to": "precision"
        },
        {
          "label": "Je me sens encore tendue.",
          "to": "soutien"
        }
      ],
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Qu’est-ce qui change ? De quoi ai-je encore besoin ?"
        }
      ]
    },
    "clarte": {
      "title": "S’appuyer sur ce qui aide",
      "phase": 2,
      "image": "suit-le-couloir",
      "text": "Julie sait où se présenter. Elle est encore un peu tendue, mais elle peut avancer.",
      "condition": "À partir de la situation de Julie :",
      "q": "Identifier ce qui peut aider Julie en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "transfert",
      "hints": [
        "Ce qui aide peut être une information, une personne ou une chose préparée.",
        "Elle peut s’appuyer sur le renseignement reçu ou sur ses questions notées."
      ],
      "explanation": "Ce que Julie sait et ce qu’elle a préparé l’aident à avancer, même avec un peu de stress.",
      "replay": true,
      "options": [
        "Je peux m’appuyer sur le renseignement reçu.",
        "Je peux poser une question à l’accueil.",
        "Je peux relire mes questions préparées.",
        {
          "text": "Je dois être parfaitement calme avant d’y aller.",
          "wrong": true,
          "why": "Julie peut avancer même un peu tendue. Attendre d’être parfaitement calme peut la bloquer."
        }
      ],
      "speaker": "Julie — pensée",
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Je sais où aller. Je peux avancer, même si je suis encore un peu tendue."
        }
      ]
    },
    "precision": {
      "title": "Préciser sa question",
      "phase": 2,
      "image": "dossier",
      "text": "Julie connaît le lieu, mais elle ne sait toujours pas si son dossier est complet.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir une question sur les documents en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "soutien",
      "hints": [
        "La question porte sur ce que Julie ne sait pas encore.",
        "Exemple : « Pouvez-vous m’indiquer les documents nécessaires ? »"
      ],
      "explanation": "Julie pose une deuxième question, plus précise. Elle n’a pas besoin de tout recommencer.",
      "replay": true,
      "options": [
        "Pouvez-vous m’indiquer les documents nécessaires ?",
        "Pouvez-vous m’aider à vérifier mon dossier ?",
        {
          "text": "Bon, tant pis pour mon dossier.",
          "wrong": true,
          "why": "Julie ne sait toujours pas si son dossier est complet. Une question précise peut la rassurer."
        }
      ],
      "speaker": "Julie",
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Je connais le lieu, mais je dois encore vérifier mon dossier."
        }
      ]
    },
    "soutien": {
      "title": "Demander de l’aide",
      "phase": 2,
      "image": "../../assets/cps/v2/emotions/stress-soutien-julie-lina",
      "text": "Julie est encore en difficulté. Elle peut en parler à une personne de confiance et lui demander de l’aide.",
      "condition": "À partir de la situation de Julie :",
      "q": "Choisir une demande d’aide pour Julie en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "transfert",
      "hints": [
        "Julie peut dire ce qui est difficile et l’aide qu’elle souhaite.",
        "Exemple : « J’ai du mal à me repérer. Peux-tu m’accompagner ? »"
      ],
      "explanation": "Quand le stress reste fort, en parler à une personne de confiance aide. Julie n’a pas à tout faire seule.",
      "replay": true,
      "options": [
        "J’ai besoin d’être écoutée avant mon rendez-vous.",
        "Peux-tu m’aider à préparer cette démarche ?",
        "Peux-tu m’accompagner ? J’ai du mal à me repérer.",
        {
          "text": "Laisse, je dois me débrouiller toute seule.",
          "wrong": true,
          "why": "Demander de l’aide n’est pas une faiblesse. Lina propose d’écouter : Julie peut accepter."
        }
      ],
      "speaker": "Julie",
      "dialogue": [
        {
          "speaker": "Lina",
          "text": "Je peux t’écouter. De quoi as-tu besoin ?"
        }
      ]
    },
    "transfert": {
      "title": "Au lycée",
      "phase": 3,
      "image": "../../assets/cps/v2/emotions/stress-transfert-julie-oral",
      "text": "Julie doit présenter un travail devant un groupe. Elle se sent tendue et veut préparer sa prise de parole.",
      "condition": "À partir de la nouvelle situation :",
      "q": "Choisir une façon de préparer la présentation en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "moi",
      "hints": [
        "Julie peut agir sur ce qu’elle ressent et sur sa préparation.",
        "Elle peut préparer une fiche, demander ce qui est attendu ou se poser avant de commencer."
      ],
      "explanation": "Ce qui a aidé Julie au rendez-vous peut aussi aider au lycée : se préparer, demander, se poser.",
      "options": [
        "Je prépare une fiche avec mes idées principales.",
        "Je demande ce qui est attendu avant de commencer.",
        "Je prends un moment pour me poser avant de parler.",
        {
          "text": "Je ne prépare rien, j’improviserai le jour même.",
          "wrong": true,
          "why": "Sans préparation, le stress risque d’augmenter le jour même. Une petite fiche aide déjà."
        }
      ],
      "speaker": "Julie — pensée",
      "dialogue": [
        {
          "speaker": "Julie — pensée",
          "text": "Je dois présenter mon travail. Comment me préparer ?"
        }
      ]
    },
    "moi": {
      "title": "Et moi ?",
      "phase": 3,
      "type": "moi",
      "image": "moi-stress",
      "text": "Pense à toi. Tu peux répondre à une question, aux deux, ou passer.",
      "questions": [
        {
          "q": "Quand je suis stressé ou stressée, je le sens dans…",
          "words": ["mon ventre", "mes épaules", "mes mains", "ma tête", "ma respiration"]
        },
        {
          "q": "Une chose qui m’aide quand je suis stressé ou stressée :",
          "words": ["demander une information", "me préparer à l’avance", "en parler à quelqu’un", "prendre un moment pour me poser"]
        }
      ],
      "next": "bilan"
    }
  },
  "character": "Julie",
  "observationNode": "ressenti",
  "observationLabel": "Ce que Julie remarque : ",
  "otherSpeakers": [
    "Accueil",
    "Lina"
  ],
  "reactionSpeaker": "Julie — pensée"
};
const ALT = {
  "moi-stress": "Julie, assise seule sur un banc de la cour, les yeux fermés, une main sur le ventre, respire lentement.",
  "suit-le-couloir": "Julie suit les flèches au sol dans le couloir, son dossier sous le bras, plus détendue.",
  "fait-le-point": "Dans le couloir, Julie s’arrête, une main sur la poitrine, et fait le point.",
  "prepare-dossier": "Julie, assise dans le hall, vérifie les feuilles de son dossier, un plan du bâtiment à côté d’elle.",
  "attente-horloge": "Julie, adossée au mur, regarde l’horloge, l’air perdu ; des personnes passent sans la voir.",
  "hesite-hall": "Au milieu du hall, Julie hésite, un doigt sur le menton, entre les chaises d’attente et le comptoir d’accueil.",
  "ressenti-ventre-serre": "Dans le hall d’accueil, Julie serre son dossier contre elle, une main sur le ventre, les épaules remontées.",
  "../../assets/cps/v2/emotions/stress-soutien-julie-lina": "Sur un banc du parc, Julie, inquiète, serre son dossier et parle ; Lina, tournée vers elle, l’écoute.",
  "../../assets/cps/v2/emotions/stress-transfert-julie-oral": "En classe, Julie, un peu tendue, tient sa fiche et respire avant de présenter son travail.",
  "arrivee": "Julie est devant un bâtiment, un dossier contre elle et une main sur le ventre.",
  "information": "Julie échange avec une personne à l’accueil, qui indique un couloir.",
  "soutien": "Julie et Lina échangent sur un banc.",
  "transfert": "Julie tient une feuille devant un groupe en classe.",
  "pause": "Julie est assise dans le hall, les pieds au sol et les yeux ouverts, son dossier sur les genoux.",
  "dossier": "Julie et la personne de l’accueil consultent une feuille posée sur le comptoir."
};
