const STORY = {
  "title": "Dire non et maintenir son choix",
  "objective": "Dire non en respectant son choix et l’autre personne.",
  "anchor": "cps-refus-cap",
  "code": "S2.1",
  "fam": "Les autres et moi",
  "introImage": "demande",
  "endImage": "refus",
  "intro": "Une histoire en images. Choisis les paroles de Lina, découvre les réactions de Noa, puis essaie une autre version.",
  "phases": [
    "Je repère ce que Lina veut",
    "Je cherche comment répondre",
    "Je dis non et je tiens mon choix",
    "Je réutilise"
  ],
  "reference": "S2.1 — Tome II, 2026, p. 169–177, notamment refuser de manière assertive p. 173. Liens avec C1.3 (valeurs et besoins) et C2.4 (demander de l’aide).",
  "teacher": "Adaptation originale pour CAP. Plusieurs formulations de refus sont recevables ; une raison courte est proposée, sans justification longue (cohérence avec la page S2.1). Les réactions des personnages sont possibles, pas certaines. Refuser n’impose ni un contact visuel direct ni une posture unique. Chaque étape de choix contient des erreurs fréquentes (céder, insulter, rester flou, s’excuser à l’excès) avec un retour ; l’élève doit trouver une réponse juste pour avancer. Les émotions proposées restent des hypothèses ; la fatigue est distinguée des émotions.",
  "takeaways": [
    "Je repère ce que je veux vraiment.",
    "Je dis non clairement, avec une phrase courte.",
    "Si l’autre insiste, je répète mon choix ou je m’éloigne.",
    "Si c’est difficile, je demande de l’aide."
  ],
  "transfer": "À deux, inventez une demande au lycée, entre amis ou à la maison. L’un dit non ; l’autre accepte ou insiste. Chacun peut s’arrêter ou passer.",
  "nodes": {
    "situation": {
      "title": "Une proposition entre amis",
      "phase": 0,
      "image": "demande",
      "text": "Après un moment entre amis, Noa propose de prolonger la sortie. Lina veut rentrer pour se reposer.",
      "condition": "À partir de la situation de Lina :",
      "q": "Identifier le choix de Lina en sélectionnant une proposition.",
      "type": "choice",
      "next": "besoin",
      "hints": [
        "Repère ce que Lina veut, elle.",
        "Lina veut rentrer, même si Noa propose de rester."
      ],
      "explanation": "Lina veut rentrer pour se reposer. Noa a une autre envie : c’est normal.",
      "options": [
        "Rentrer pour se reposer.",
        "Prolonger la sortie avec Noa.",
        "Rester pour ne pas vexer Noa."
      ],
      "whys": [
        "",
        "C’est l’envie de Noa, pas celle de Lina.",
        "Lina a peur de décevoir Noa, mais ce n’est pas ce qu’elle veut."
      ],
      "valid": [
        0
      ],
      "dialogue": [
        {
          "speaker": "Noa",
          "text": "On prolonge la sortie ?"
        },
        {
          "speaker": "Lina",
          "text": "Je voudrais rentrer me reposer."
        }
      ]
    },
    "besoin": {
      "title": "Reconnaître ce qu’on ressent",
      "phase": 0,
      "image": "lina-hesite-terrasse",
      "text": "Lina apprécie Noa et veut aussi garder du temps pour se reposer. Elle hésite à lui dire non.",
      "condition": "À partir de la situation de Lina :",
      "q": "Choisir un ressenti possible de Lina en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "actions",
      "hints": [
        "On peut ressentir plusieurs choses en même temps.",
        "Lina peut être gênée de refuser ou inquiète de décevoir. La fatigue est une sensation du corps, pas une émotion."
      ],
      "explanation": "Lina peut ressentir plusieurs choses à la fois. Elle seule le sait vraiment.",
      "options": [
        {
          "text": "gênée",
          "why": "Lina peut être gênée de dire non à un ami."
        },
        {
          "text": "inquiète de décevoir Noa",
          "why": "Lina tient à Noa : elle peut avoir peur de le décevoir."
        },
        {
          "text": "un peu déçue de partir",
          "why": "Lina aime ce moment : partir peut la rendre un peu triste."
        },
        {
          "text": "fatiguée",
          "wrong": true,
          "why": "La fatigue est une sensation du corps, pas une émotion. Cherche ce que Lina ressent à l’idée de dire non."
        },
        {
          "text": "en colère contre Noa",
          "wrong": true,
          "why": "Rien ne montre de la colère : Lina apprécie Noa. Elle est plutôt gênée ou inquiète."
        },
        {
          "text": "Je pense à un autre ressenti.",
          "aside": true,
          "why": "Ton idée peut être juste. Lina seule sait vraiment ce qu’elle ressent."
        }
      ],
      "dialogue": [
        {
          "speaker": "Lina",
          "text": "J’apprécie Noa, mais je veux rentrer."
        }
      ],
      "speaker": "Ressenti possible de Lina"
    },
    "actions": {
      "title": "Chercher comment répondre",
      "phase": 1,
      "image": "lina-se-leve",
      "text": "Lina peut choisir comment répondre. Le but : respecter son choix et respecter Noa.",
      "condition": "À partir de la situation de Lina :",
      "q": "Choisir une réponse de Lina en cliquant sur une bulle.",
      "type": "branches",
      "next": "refus",
      "hints": [
        "La demande de Noa n’oblige pas Lina à accepter.",
        "Elle peut refuser, prendre un moment pour réfléchir, ou revenir sur sa réponse."
      ],
      "explanation": "On peut dire non de plusieurs façons : directement, avec une raison courte, ou en proposant un autre moment.",
      "options": [
        {
          "label": "Non, je rentre me reposer.",
          "to": "refus"
        },
        {
          "label": "Attends, je réfléchis un moment.",
          "to": "temps"
        },
        {
          "label": "D’accord, je reste…",
          "to": "accepte"
        },
        {
          "label": "T’es lourd, laisse-moi tranquille !",
          "wrong": true,
          "why": "Lina dit non, mais elle blesse Noa. Elle peut refuser sans l’insulter."
        }
      ],
      "dialogue": [
        {
          "speaker": "Noa",
          "text": "On reste encore un peu ?"
        },
        {
          "speaker": "Lina — pensée",
          "text": "Je veux rentrer. Comment le dire ?"
        }
      ]
    },
    "refus": {
      "title": "Dire non",
      "phase": 1,
      "image": "refus",
      "text": "Un peu plus tard, Lina et Noa discutent sur un banc. Lina veut toujours rentrer se reposer.",
      "condition": "À partir de la situation de Lina :",
      "q": "Choisir les paroles de Lina en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "reactions",
      "hints": [
        "Une phrase courte peut suffire.",
        "Exemple : « Non, je rentre me reposer. On peut se revoir un autre jour. »"
      ],
      "explanation": "Lina dit non clairement, sans insulte. Une raison courte suffit.",
      "replay": true,
      "options": [
        "Non, je rentre me reposer.",
        "Non, pas aujourd’hui. On peut prévoir une autre sortie.",
        "Non, je préfère rentrer.",
        {
          "text": "Euh… peut-être… je ne sais pas trop…",
          "wrong": true,
          "why": "Noa ne comprend pas si Lina reste ou part. Une phrase courte et claire aide."
        }
      ],
      "dialogue": [
        {
          "speaker": "Lina",
          "text": "Non, je rentre me reposer."
        }
      ]
    },
    "temps": {
      "title": "Prendre le temps de choisir",
      "phase": 1,
      "image": "lina-reflechit",
      "text": "Lina dit : « Attends, je réfléchis un moment. » Elle vérifie ce qu’elle veut vraiment.",
      "condition": "À partir de la situation de Lina :",
      "q": "Choisir une suite pour Lina en cliquant sur une bulle.",
      "type": "branches",
      "next": "refus",
      "hints": [
        "Prendre un moment n’oblige pas à dire oui ensuite.",
        "Lina peut revenir dire son choix ou en parler à une personne de confiance."
      ],
      "explanation": "Prendre un moment aide à savoir ce qu’on veut. La décision reste celle de Lina.",
      "options": [
        {
          "label": "Je reviens dire mon choix à Noa.",
          "to": "refus"
        },
        {
          "label": "J’en parle à une personne de confiance.",
          "to": "soutien"
        }
      ],
      "replay": true,
      "speaker": "Lina — pensée",
      "dialogue": [
        {
          "speaker": "Lina",
          "text": "Attends, je réfléchis un moment."
        }
      ]
    },
    "accepte": {
      "title": "Revenir sur sa réponse",
      "phase": 1,
      "image": "lina-reste-a-contrecoeur",
      "text": "Lina a dit oui pour ne pas déplaire, alors qu’elle veut rentrer. Elle peut revenir sur sa réponse.",
      "condition": "À partir de la situation de Lina :",
      "q": "Choisir les paroles de Lina pour revenir sur sa réponse en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "reactions",
      "hints": [
        "Lina peut dire qu’elle a répondu trop vite.",
        "Exemple : « J’ai dit oui trop vite. Je préfère finalement rentrer. »"
      ],
      "explanation": "On a le droit de changer d’avis. Lina distingue ce qu’elle veut de la peur de déplaire.",
      "replay": true,
      "options": [
        "J’ai dit oui trop vite. Je préfère rentrer me reposer.",
        "Finalement, je ne reste pas. Je rentre.",
        {
          "text": "Bon, tant pis, je reste jusqu’au bout.",
          "wrong": true,
          "why": "Lina reste alors qu’elle a besoin de se reposer. Elle a le droit de changer d’avis."
        }
      ],
      "dialogue": [
        {
          "speaker": "Lina",
          "text": "D’accord, je reste…"
        },
        {
          "speaker": "Lina — pensée",
          "text": "En fait, je veux rentrer. J’ai le droit de changer d’avis."
        }
      ]
    },
    "reactions": {
      "title": "Noa peut réagir de différentes façons",
      "phase": 2,
      "image": "noa-reagit-allee",
      "text": "Lina dit qu’elle veut rentrer. Noa peut accepter, insister ou être déçu.",
      "condition": "À partir de la situation de Lina :",
      "q": "Choisir une réaction possible de Noa en cliquant sur une bulle.",
      "type": "branches",
      "next": "insistance",
      "hints": [
        "Noa n’est pas obligé d’être d’accord.",
        "Lina peut garder son choix, même si Noa est déçu."
      ],
      "explanation": "Ce sont des réactions possibles de Noa. Elles ne disent pas si Lina a bien ou mal parlé.",
      "options": [
        {
          "label": "« D’accord, on se voit une autre fois. »",
          "to": "accord"
        },
        {
          "label": "« Reste encore un peu, s’il te plaît. »",
          "to": "insistance"
        },
        {
          "label": "« Si tu pars, tu n’es pas sympa. »",
          "to": "soutien"
        }
      ],
      "dialogue": [
        {
          "speaker": "Lina",
          "text": "Je préfère rentrer."
        }
      ]
    },
    "accord": {
      "title": "Noa accepte",
      "phase": 2,
      "image": "noa-accepte",
      "text": "Noa accepte. Lina peut rentrer et, si elle le veut, proposer un autre moment.",
      "condition": "À partir de l’échange entre Lina et Noa :",
      "q": "Choisir une fin pour l’échange en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "transfert",
      "hints": [
        "Lina peut garder une bonne relation sans changer son choix.",
        "Exemple : « Merci. On peut s’appeler demain pour prévoir une autre sortie. »"
      ],
      "explanation": "Lina peut proposer un autre moment, mais elle n’y est pas obligée.",
      "replay": true,
      "options": [
        "Merci. On peut prévoir une autre sortie.",
        "Merci de comprendre. À bientôt !",
        {
          "text": "Pardon, pardon, je suis vraiment désolée de partir…",
          "wrong": true,
          "why": "Lina n’a rien fait de mal. Elle n’a pas besoin de s’excuser autant parce qu’elle a dit non."
        }
      ],
      "dialogue": [
        {
          "speaker": "Noa",
          "text": "D’accord, on se voit une autre fois."
        }
      ]
    },
    "insistance": {
      "title": "Garder son choix",
      "phase": 2,
      "image": "noa-insiste",
      "text": "Noa insiste : « Reste encore un peu ! » Lina veut toujours rentrer.",
      "condition": "À partir de l’échange entre Lina et Noa :",
      "q": "Choisir une réponse qui garde le choix de Lina en sélectionnant une proposition.",
      "type": "choice",
      "next": "soutien",
      "hints": [
        "Lina peut répéter son non calmement.",
        "Elle peut dire : « Non, j’ai décidé de rentrer. »"
      ],
      "explanation": "Lina répète son non calmement. Si Noa insiste encore, elle peut s’éloigner.",
      "options": [
        "Non, j’ai décidé de rentrer.",
        "Non, pas aujourd’hui. On peut prévoir un autre jour.",
        "Bon… d’accord, je reste, puisque tu insistes.",
        "Laisse-moi tranquille, t’es pénible !"
      ],
      "whys": [
        "",
        "",
        "Lina cède alors qu’elle veut rentrer. Elle peut répéter son non calmement.",
        "Lina garde son choix, mais elle blesse Noa. Elle peut répéter son non sans insulte."
      ],
      "valid": [
        0,
        1
      ],
      "replay": true,
      "dialogue": [
        {
          "speaker": "Noa",
          "text": "Reste encore un peu, s’il te plaît !"
        },
        {
          "speaker": "Lina — pensée",
          "text": "Je veux toujours rentrer."
        }
      ]
    },
    "soutien": {
      "title": "S’éloigner ou demander de l’aide",
      "phase": 2,
      "image": "soutien",
      "text": "Noa a dit : « Si tu pars, tu n’es pas sympa. » Cette phrase met Lina mal à l’aise. Lina peut arrêter la discussion et parler à une personne de confiance.",
      "condition": "À partir de la situation de Lina :",
      "q": "Choisir une demande d’aide en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "transfert",
      "hints": [
        "Lina a toujours le droit de dire non, même après une phrase désagréable.",
        "Une personne de confiance peut l’écouter ou l’accompagner."
      ],
      "explanation": "Quand on se sent sous pression, on peut s’éloigner et demander de l’aide.",
      "replay": true,
      "options": [
        "J’ai du mal à garder mon non. Peux-tu m’écouter ?",
        "Peux-tu m’accompagner ? Je préfère partir.",
        {
          "text": "Va dire à Noa qu’il est nul.",
          "wrong": true,
          "why": "Cette demande aggrave le conflit. Lina peut demander qu’on l’écoute ou qu’on l’accompagne."
        }
      ],
      "dialogue": [
        {
          "speaker": "Lina",
          "text": "J’ai besoin d’en parler à une personne de confiance."
        }
      ]
    },
    "transfert": {
      "title": "Au lycée",
      "phase": 3,
      "image": "../../assets/cps/v2/emotions/refus-transfert-malik-lina",
      "text": "Un camarade demande à Lina de terminer son travail pendant la pause. Lina veut garder ce temps pour elle.",
      "condition": "À partir de la nouvelle situation :",
      "q": "Choisir un refus pour Lina en cliquant sur une bulle.",
      "type": "bubbles",
      "next": "moi",
      "hints": [
        "Lina peut dire sa limite sans juger son camarade.",
        "Exemple : « Non, je garde ma pause. Tu peux demander une explication au professeur. »"
      ],
      "explanation": "Lina refuse en peu de mots, sans blesser son camarade.",
      "options": [
        "Non, je garde ma pause pour moi.",
        "Non, je ne fais pas ton travail. Tu peux demander une explication au professeur.",
        {
          "text": "Non, débrouille-toi, ce n’est pas mon problème !",
          "wrong": true,
          "why": "Lina dit non, mais sèchement. Elle peut refuser sans rejeter son camarade."
        },
        {
          "text": "Bon… d’accord, donne-moi ta feuille.",
          "wrong": true,
          "why": "Lina accepte alors qu’elle veut garder sa pause."
        }
      ],
      "dialogue": [
        {
          "speaker": "Un camarade",
          "text": "Tu peux terminer mon travail pendant la pause ?"
        },
        {
          "speaker": "Lina — pensée",
          "text": "Je veux garder ma pause."
        }
      ]
    },
    "moi": {
      "title": "Et moi ?",
      "phase": 3,
      "type": "moi",
      "image": "moi-refus",
      "text": "Pense à toi. Tu peux répondre à une question, aux deux, ou passer.",
      "questions": [
        {
          "q": "Une situation où j’ai du mal à dire non :",
          "words": ["entre amis", "en famille", "sur les réseaux sociaux", "au lycée"]
        },
        {
          "q": "Une phrase courte que je pourrais dire :",
          "words": ["Non, merci.", "Non, pas aujourd’hui.", "Non, je préfère rentrer."]
        }
      ],
      "next": "bilan"
    }
  },
  "character": "Lina",
  "observationNode": "besoin",
  "observationLabel": "Ce que Lina ressent peut-être : ",
  "otherSpeakers": [
    "Noa",
    "Un camarade",
    "Julie"
  ],
  "reactionSpeaker": "Noa"
};
const ALT = {
  "moi-refus": "Noa, assis sur son lit, le téléphone posé à côté de lui, réfléchit en regardant par la fenêtre.",
  "noa-reagit-allee": "Dans une allée du parc, Lina, calme, vient de dire qu’elle rentre ; Noa la regarde, surpris.",
  "lina-reste-a-contrecoeur": "Lina s’est rassise à contrecœur, sourire forcé, et regarde sa montre pendant que Noa parle.",
  "lina-reflechit": "Lina lève doucement la main vers Noa pour demander un instant et réfléchit.",
  "lina-se-leve": "Lina est debout, son sac sur l’épaule ; Noa, assis, lui fait signe de rester.",
  "lina-hesite-terrasse": "À la terrasse, Lina sourit poliment mais regarde sa montre, hésitante.",
  "../../assets/cps/v2/emotions/refus-transfert-malik-lina": "Pendant la pause, Malik tend son cahier à Lina pour qu’elle fasse son travail ; Lina lève une main ouverte, calme.",
  "noa-insiste": "Sur le banc, Noa parle en se penchant légèrement vers Lina. Lina garde une main ouverte pour maintenir sa limite.",
  "noa-accepte": "Noa et Lina sur le banc : Noa sourit légèrement, une main ouverte, et accueille le choix de Lina.",
  "demande": "Noa propose une sortie à Lina à une terrasse. Lina garde son sac près d’elle.",
  "refus": "Lina s’adresse à Noa sur un banc, une main ouverte près de sa poitrine.",
  "soutien": "Lina et Julie échangent sur un banc.",
  "transfert": "Julie et Lina sont assises à une table dans une salle de cours."
};
