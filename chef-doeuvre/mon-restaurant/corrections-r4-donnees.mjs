// Corrections de la relecture R4 de Codex (12/12/2026), triées par Claude. À VALIDER PAR BRAHIM.
// Écartées : n° 12-14 (titre de fin de scène : traité dans missions.mjs), 47-48 (EPI de plonge : la reformulation donnait la réponse).
// N° 1-2 (friteuse) : formulation de Claude qui garde « jamais d’eau ».
export const CORRECTIONS_R4 = [
{
"n": 1,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/9",
"champ": "tous/0",
"avant": "Couper la friteuse et laisser refroidir ; si le feu prend : couvercle ou couverture anti-feu, jamais d’eau",
"apres": "Alerter et éloigner les personnes. Couper la friteuse seulement si c’est sans danger. Jamais d’eau.",
"gravite": "bloquant",
"source": "INRS — évacuation, intervention et consignes de sécurité, 12 octobre 2022 — https://www.inrs.fr/risques/incendie-lieu-travail/evacuation-intervention-consignes-securite.html"
},
{
"n": 2,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/9",
"champ": "explication",
"avant": "Une huile qui fume peut prendre feu. On coupe l’appareil. Sur un feu d’huile, jamais d’eau : elle projette l’huile en flammes. On étouffe le feu (couvercle, couverture anti-feu) et on donne l’alerte.",
"apres": "Une huile qui fume peut prendre feu. On alerte et on éloigne les personnes. On coupe l’appareil seulement si on peut le faire sans danger. Jamais d’eau sur un feu d’huile : elle projette l’huile en flammes. Seule une personne formée utilise le couvercle, la couverture anti-feu ou l’extincteur adapté, selon les consignes.",
"gravite": "bloquant",
"source": "INRS — évacuation, intervention et consignes de sécurité, 12 octobre 2022 — https://www.inrs.fr/risques/incendie-lieu-travail/evacuation-intervention-consignes-securite.html ; formulation fusionnée par Claude (garde « jamais d’eau »)"
},
{
"n": 3,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/allergenes/items/12",
"champ": "nom",
"avant": "Vinaigrette (fiche : huile de tournesol, vinaigre sans sulfites ajoutés, moutarde)",
"apres": "Graines de moutarde seules, sans autre ingrédient",
"gravite": "bloquant",
"source": "Service Public Entreprendre — allergènes, 23 octobre 2025, liste et information écrite accessible — https://entreprendre.service-public.gouv.fr/vosdroits/F32192"
},
{
"n": 4,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/allergenes/items/12",
"champ": "pourquoi",
"avant": "Allergène : moutarde. On lit l’étiquette de chaque ingrédient : ici, le vinaigre n’en apporte pas.",
"apres": "La fiche contient seulement des graines de moutarde : sélectionner « Moutarde ».",
"gravite": "bloquant",
"source": "Service Public Entreprendre — allergènes, 23 octobre 2025, liste et information écrite accessible — https://entreprendre.service-public.gouv.fr/vosdroits/F32192"
},
{
"n": 5,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/codes/cases/3",
"champ": "nom",
"avant": "Jaune : mobilier",
"apres": "Jaune : mobilier du bureau",
"gravite": "bloquant",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 6,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/codes/items/3",
"champ": "nom",
"avant": "Dépoussiérer les étagères et chaises",
"apres": "Dépoussiérer les étagères et chaises du bureau",
"gravite": "bloquant",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 7,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/codes/items/3",
"champ": "pourquoi",
"avant": "Le mobilier a son propre matériel.",
"apres": "Dans cet exemple local, le mobilier du bureau utilise le kit jaune.",
"gravite": "bloquant",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 8,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/codes/items/0",
"champ": "modele",
"avant": "resto7-kit-red",
"apres": null,
"gravite": "bloquant",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 9,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/codes/items/1",
"champ": "modele",
"avant": "resto7-kit-blue",
"apres": null,
"gravite": "bloquant",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 10,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/codes/items/2",
"champ": "modele",
"avant": "resto7-kit-green",
"apres": null,
"gravite": "bloquant",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 11,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/codes/items/3",
"champ": "modele",
"avant": "resto7-kit-yellow",
"apres": null,
"gravite": "bloquant",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 15,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/froid/items/0",
"champ": "q",
"avant": "À quelle température est un congélateur (froid négatif) ?",
"apres": "Quelle température maximale impose le stockage des légumes surgelés de cette livraison ?",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe I (version du 9 mai 2020) — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 16,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/froid/items/1",
"champ": "q",
"avant": "À quelle température garde-t-on la plupart des produits frais ?",
"apres": "Peut-on appliquer +4 °C à tous les produits frais ?",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe I (version du 9 mai 2020) — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 17,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/froid/items/1",
"champ": "choix/0",
"avant": "Entre 0 et +4 °C (ce qui est écrit sur l’étiquette)",
"apres": "Non. J’applique le repère prévu pour chaque produit.",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe I (version du 9 mai 2020) — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 18,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/froid/items/1",
"champ": "choix/1",
"avant": "Entre +10 et +15 °C",
"apres": "Oui, cette température convient à tous les produits frais.",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe I (version du 9 mai 2020) — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 19,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/froid/items/1",
"champ": "choix/2",
"avant": "À température de la pièce",
"apres": "Oui, si l’armoire semble bien froide au toucher.",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe I (version du 9 mai 2020) — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 20,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception",
"champ": "consigne",
"avant": "Le livreur est là. Pour chaque produit, choisis où le ranger… ou refuse-le.",
"apres": "Dans cet exercice, dates, emballages et traçabilité sont conformes sauf indication contraire. Classer chaque livraison selon les informations données.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 21,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/2",
"champ": "nom",
"avant": "Yaourts et crème, 4 °C",
"apres": "Yaourts et crème à +4 °C ; leur étiquette impose +4 °C maximum",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 22,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/3",
"champ": "nom",
"avant": "Salades fraîches",
"apres": "Salades préparées réfrigérées ; stockage selon la fiche fournie",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 23,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/4",
"champ": "nom",
"avant": "Plaque d’œufs (étiquette : « à conserver au frais »)",
"apres": "Œufs coquille livrés réfrigérés ; consigne fournisseur : conserver au froid",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 24,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/4",
"champ": "pourquoi",
"avant": "On suit l’étiquette et les consignes du restaurant : ici, au frais, à température stable (sans les faire passer du froid au chaud).",
"apres": "Ces œufs sont reçus réfrigérés : ils restent au froid. Éviter les variations de température.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 25,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/8",
"champ": "nom",
"avant": "Paquets de pâtes",
"apres": "Paquets fermés de pâtes sèches",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 26,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/11",
"champ": "nom",
"avant": "Pommes de terre",
"apres": "Pommes de terre entières non épluchées ; fiche : local frais, sec et sombre",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 27,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/11",
"champ": "pourquoi",
"avant": "Au frais, au sec et dans le noir (réserve ou local à légumes), pas au frigo.",
"apres": "Pour ce produit entier, suivre la fiche du local à légumes. Cette règle ne concerne pas les pommes de terre préparées.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 28,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/froid/items/2",
"champ": "q",
"avant": "Les courses arrivent. Que ranges-tu en premier ?",
"apres": "Pourquoi ranger rapidement les produits réfrigérés et surgelés après leur contrôle ?",
"gravite": "à corriger",
"source": "Ministère de l’Agriculture — chaîne du froid, 23 juin 2026 — https://agriculture.gouv.fr/securite-sanitaire-des-aliments-tout-sur-la-chaine-du-froid"
},
{
"n": 29,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/froid/items/2",
"champ": "choix",
"avant": [
"Les surgelés, puis les produits frais, puis l’épicerie sèche",
"L’épicerie sèche d’abord",
"Dans n’importe quel ordre"
],
"apres": [
"Pour limiter leur réchauffement pendant la réception",
"Pour attendre que leurs emballages sèchent complètement",
"Pour éviter de consulter les températures des produits"
],
"gravite": "à corriger",
"source": "Ministère de l’Agriculture — chaîne du froid, 23 juin 2026 — https://agriculture.gouv.fr/securite-sanitaire-des-aliments-tout-sur-la-chaine-du-froid"
},
{
"n": 30,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/reception/items/9",
"champ": "pourquoi",
"avant": "Conserves fermées : réserve sèche. Une fois ouvertes, on les transvase et on met au frais.",
"apres": "Conserve fermée intacte : réserve sèche. Après ouverture, suivre la fiche : contenant adapté, protection, identification, température et délai prévus.",
"gravite": "à corriger",
"source": "ANSES — DLC et DDM, 4 janvier 2021 — https://www.anses.fr/fr/content/date-limite-de-consommation-dlc-et-date-de-durabilite-minimale-ddm"
},
{
"n": 31,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/emporter/items/8",
"champ": "pourquoi",
"avant": "Fermé, il se garde à température ambiante. Ouvert, au frais.",
"apres": "Pour ce pot fermé, suivre l’étiquette. Après ouverture, respecter sa température et son délai d’utilisation.",
"gravite": "à corriger",
"source": "ANSES — DLC et DDM, 4 janvier 2021 — https://www.anses.fr/fr/content/date-limite-de-consommation-dlc-et-date-de-durabilite-minimale-ddm"
},
{
"n": 32,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/emporter/items/9",
"champ": "pourquoi",
"avant": "Un fruit entier se garde à température ambiante.",
"apres": "Cette pomme entière peut rester à température ambiante adaptée. Ne pas généraliser à tous les fruits ni aux fruits découpés.",
"gravite": "à corriger",
"source": "ANSES — DLC et DDM, 4 janvier 2021 — https://www.anses.fr/fr/content/date-limite-de-consommation-dlc-et-date-de-durabilite-minimale-ddm"
},
{
"n": 33,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/dechets",
"champ": "consigne",
"avant": "Le service est fini. Mets chaque déchet dans la bonne poubelle. (Les consignes peuvent changer un peu selon la commune.)",
"apres": "Exemple de collecte professionnelle : biodéchets, huiles et emballages séparés. Classer les déchets selon cette fiche. Les contenants restent à valider localement.",
"gravite": "à corriger",
"source": "Service Public Entreprendre — tri à la source des entreprises, 17 mars 2025 — https://entreprendre.service-public.gouv.fr/vosdroits/F37782"
},
{
"n": 34,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/dechets/cases/2",
"champ": "nom",
"avant": "Verre",
"apres": "Verre d’emballage",
"gravite": "à corriger",
"source": "Service Public Entreprendre — tri à la source des entreprises, 17 mars 2025 — https://entreprendre.service-public.gouv.fr/vosdroits/F37782"
},
{
"n": 35,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/dechets/items/0",
"champ": "pourquoi",
"avant": "Les déchets de cuisine se trient en biodéchets (obligatoire pour les restaurants depuis 2024) : ils deviennent du compost ou du biogaz.",
"apres": "Les biodéchets se trient à la source pour tous depuis 2024. Leur collecte permet notamment compostage ou méthanisation.",
"gravite": "à corriger",
"source": "Service Public Entreprendre — tri à la source des entreprises, 17 mars 2025 — https://entreprendre.service-public.gouv.fr/vosdroits/F37782"
},
{
"n": 36,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/dechets/items/3",
"champ": "pourquoi",
"avant": "Les cartons se recyclent avec les emballages (ou au compacteur).",
"apres": "Ici, le carton propre et aplati rejoint la collecte prévue. Un compacteur est un équipement, pas une filière.",
"gravite": "à corriger",
"source": "Service Public Entreprendre — tri à la source des entreprises, 17 mars 2025 — https://entreprendre.service-public.gouv.fr/vosdroits/F37782"
},
{
"n": 37,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/dechets/items/8",
"champ": "nom",
"avant": "Gants jetables usagés",
"apres": "Gants jetables alimentaires usagés, sans contamination chimique ; fiche : ordures résiduelles",
"gravite": "à corriger",
"source": "Service Public Entreprendre — tri à la source des entreprises, 17 mars 2025 — https://entreprendre.service-public.gouv.fr/vosdroits/F37782"
},
{
"n": 38,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/dechets/items/9",
"champ": "nom",
"avant": "Verre à boire cassé",
"apres": "Petite quantité de verre à boire cassé ; fiche : contenant rigide fermé et identifié, puis filière résiduelle autorisée",
"gravite": "à corriger",
"source": "ADEME — morceaux de verre : distinguer vaisselle et emballages ; compléter par le contrat professionnel — https://quefairedemesdechets.ademe.fr/categories/morceaux-de-verre/"
},
{
"n": 39,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/dechets/items/9",
"champ": "pourquoi",
"avant": "La vaisselle cassée ne va pas au conteneur à verre : on l’emballe pour que personne ne se coupe, puis aux ordures résiduelles.",
"apres": "Utiliser pelle et balayette, puis le contenant prévu. Cette fiche autorise la filière résiduelle ; ailleurs, appliquer le contrat professionnel.",
"gravite": "à corriger",
"source": "ADEME — morceaux de verre : distinguer vaisselle et emballages ; compléter par le contrat professionnel — https://quefairedemesdechets.ademe.fr/categories/morceaux-de-verre/"
},
{
"n": 40,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/allergenes",
"champ": "consigne",
"avant": "Il y a 14 allergènes à signaler aux clients. Lis la fiche de chaque produit et trouve TOUS ses allergènes. Pour un vrai plat, on lit toujours la fiche recette complète.",
"apres": "Repérer les allergènes de la fiche complète. La liste réglementaire comprend 14 catégories à déclarer. D’autres allergies existent.",
"gravite": "à corriger",
"source": "Service Public Entreprendre — allergènes, 23 octobre 2025, liste et information écrite accessible — https://entreprendre.service-public.gouv.fr/vosdroits/F32192"
},
{
"n": 41,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/allergenes/cases/0",
"champ": "nom",
"avant": "Gluten",
"apres": "Céréales avec gluten (blé, seigle, orge, avoine…)",
"gravite": "à corriger",
"source": "Service Public Entreprendre — allergènes, 23 octobre 2025, liste et information écrite accessible — https://entreprendre.service-public.gouv.fr/vosdroits/F32192"
},
{
"n": 42,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/allergenes/items/0",
"champ": "nom",
"avant": "Baguette (farine de blé)",
"apres": "Baguette ; fiche complète : farine de blé, eau, levure, sel",
"gravite": "à corriger",
"source": "Service Public Entreprendre — allergènes, 23 octobre 2025, liste et information écrite accessible — https://entreprendre.service-public.gouv.fr/vosdroits/F32192"
},
{
"n": 43,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/allergenes/items/0",
"champ": "pourquoi",
"avant": "Le blé contient du gluten.",
"apres": "Le blé est une céréale contenant du gluten. Le nom de la céréale doit être indiqué au client.",
"gravite": "à corriger",
"source": "Service Public Entreprendre — allergènes, 23 octobre 2025, liste et information écrite accessible — https://entreprendre.service-public.gouv.fr/vosdroits/F32192"
},
{
"n": 44,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/accueil/items/0",
"champ": "choix/0",
"avant": "Je vérifie la liste des allergènes du plat ou je demande au chef ; je ne réponds jamais au hasard",
"apres": "Je consulte la fiche écrite à jour avec le responsable. Si elle manque, je signale avant de répondre.",
"gravite": "à corriger",
"source": "Service Public Entreprendre — allergènes, 23 octobre 2025, liste et information écrite accessible — https://entreprendre.service-public.gouv.fr/vosdroits/F32192"
},
{
"n": 45,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/self/items/2",
"champ": "q",
"avant": "Pourquoi garde-t-on un plat témoin de chaque repas ?",
"apres": "En restauration collective, pourquoi conserver des échantillons représentatifs des différents plats distribués ?",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe IV §5 — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 46,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/self/items/2",
"champ": "choix/0",
"avant": "Pour pouvoir analyser le repas si des personnes tombent malades",
"apres": "Pour permettre les analyses lors d’une enquête sanitaire",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe IV §5 — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 49,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/6",
"champ": "moi/0",
"avant": "Plier les jambes, garder le dos droit, la charge près du corps",
"apres": "Utiliser l’aide prévue ; demander un transfert adapté si le port reste nécessaire",
"gravite": "à corriger",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 50,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/6",
"champ": "explication",
"avant": "Le chariot réduit l’effort pour tout le monde. Si je porte, je plie les jambes et je garde le dos droit.",
"apres": "Le chariot réduit le port manuel. Si un transfert reste nécessaire, appliquer la méthode évaluée et la formation. Ne pas porter seul par défaut.",
"gravite": "à corriger",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 51,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/1",
"champ": "moi/0",
"avant": "Un gant anti-coupure",
"apres": "Le gant adapté sur la main qui maintient l’aliment, selon la consigne",
"gravite": "à corriger",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 52,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/1",
"champ": "explication",
"avant": "Un support pour ranger les couteaux protège tout le monde. Le gant anti-coupure protège la main de celui qui coupe.",
"apres": "Ranger le couteau dans un support adapté. Pour la découpe manuelle, protéger la main de maintien selon la tâche et la consigne.",
"gravite": "à corriger",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 53,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/3",
"champ": "tous/0",
"avant": "Tourner le manche de la poêle vers l’intérieur",
"apres": "Tourner le manche vers l’intérieur, hors d’un autre foyer",
"gravite": "à corriger",
"source": "INRS ED 6490, juillet 2022, p. 2 — poignées, friteuses et formation — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6490.pdf"
},
{
"n": 54,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/3",
"champ": "explication",
"avant": "Le manche tourné vers l’intérieur évite de renverser la poêle. Les gants anti-chaleur protègent les mains.",
"apres": "Le manche reste hors du passage et des autres foyers. Pour saisir du chaud, utiliser la protection adaptée à la tâche.",
"gravite": "à corriger",
"source": "INRS ED 6490, juillet 2022, p. 2 — poignées, friteuses et formation — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6490.pdf"
},
{
"n": 55,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/10",
"champ": "danger/1",
"avant": "L’eau chaude",
"apres": "L’eau du bac, indiquée tiède dans cet exercice",
"gravite": "à corriger",
"source": "INRS ED 6075 — restauration collective, coupures et manutentions — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6075.pdf"
},
{
"n": 56,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/10",
"champ": "situation",
"avant": "Un couteau a été jeté au fond d’un bac d’eau trouble, avec la vaisselle.",
"apres": "Un couteau est caché dans un bac d’eau trouble et tiède avec la vaisselle.",
"gravite": "à corriger",
"source": "INRS ED 6075 — restauration collective, coupures et manutentions — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6075.pdf"
},
{
"n": 57,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/10",
"champ": "tous/0",
"avant": "Ne jamais mettre de couteau dans le bac : on le lave à part, tout de suite, puis on le range",
"apres": "Suspendre l’usage du bac et prévenir. Faire récupérer le couteau selon une méthode sûre, sans y plonger les mains.",
"gravite": "à corriger",
"source": "INRS ED 6075 — restauration collective, coupures et manutentions — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6075.pdf"
},
{
"n": 58,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/10",
"champ": "explication",
"avant": "Un couteau invisible dans l’eau coupe celui qui plonge la main. Les couteaux se lavent à part, tout de suite, et se rangent dans leur support.",
"apres": "Sécuriser d’abord le bac et le signaler. Ensuite, organiser le lavage séparé des couteaux et leur rangement dans un support.",
"gravite": "à corriger",
"source": "INRS ED 6075 — restauration collective, coupures et manutentions — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6075.pdf"
},
{
"n": 59,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/0",
"champ": "tous/0",
"avant": "Poser le panneau « sol glissant », puis essuyer tout de suite le sol",
"apres": "Protéger l’accès, traiter le sol et le contrôler avant de rouvrir le passage",
"gravite": "à corriger",
"source": "INRS — chutes de plain-pied, mesures de prévention, 5 janvier 2022 — https://www.inrs.fr/risques/chutes-de-plain-pied/mesures-de-prevention.html"
},
{
"n": 60,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/0",
"champ": "explication",
"avant": "On signale la zone pour protéger les autres, puis on essuie tout de suite : le danger disparaît. Les chaussures antidérapantes protègent la personne qui les porte.",
"apres": "Protéger l’accès pendant le traitement. Vérifier le sol avant réouverture. Les chaussures adaptées complètent ces mesures.",
"gravite": "à corriger",
"source": "INRS — chutes de plain-pied, mesures de prévention, 5 janvier 2022 — https://www.inrs.fr/risques/chutes-de-plain-pied/mesures-de-prevention.html"
},
{
"n": 61,
"fichier": "incidents.mjs",
"id": "/INCIDENTS/11",
"champ": "explication",
"avant": "Une pile basse et stable ne tombe pas. On porte peu à la fois. Si quelque chose tombe, on ne le rattrape pas : on s’écarte.",
"apres": "Des piles basses et stables réduisent le risque de chute. Porter une quantité adaptée ; ne pas tenter de rattraper une pile.",
"gravite": "à corriger",
"source": "INRS — chutes de plain-pied, mesures de prévention, 5 janvier 2022 — https://www.inrs.fr/risques/chutes-de-plain-pied/mesures-de-prevention.html"
},
{
"n": 62,
"fichier": "missions-contenus.mjs",
"id": "/NON_CONFORMITES/12",
"champ": "choix/0",
"avant": "Je préviens le responsable : on vérifie les denrées, on note l’anomalie et on fait réparer",
"apres": "Je préviens le responsable. Il fait contrôler les denrées et l’armoire, puis décide des mesures adaptées.",
"gravite": "à corriger",
"source": "Ministère de l’Agriculture — chaîne du froid, 23 juin 2026 — https://agriculture.gouv.fr/securite-sanitaire-des-aliments-tout-sur-la-chaine-du-froid"
},
{
"n": 63,
"fichier": "missions-contenus.mjs",
"id": "/NON_CONFORMITES/12",
"champ": "retenir",
"avant": "Au-dessus de la bonne température, les microbes se multiplient. On réagit tout de suite, on trace, on fait réparer.",
"apres": "Un affichage anormal demande une réaction immédiate. Noter les faits et faire vérifier les produits et l’équipement avant décision.",
"gravite": "à corriger",
"source": "Ministère de l’Agriculture — chaîne du froid, 23 juin 2026 — https://agriculture.gouv.fr/securite-sanitaire-des-aliments-tout-sur-la-chaine-du-froid"
},
{
"n": 64,
"fichier": "pannes.mjs",
"id": "/PANNES/6",
"champ": "repare/0",
"avant": "Une entreprise de vérification qualifiée",
"apres": "Une personne compétente formée à la maintenance des extincteurs",
"gravite": "à corriger",
"source": "INRS ED 6054 — maintenance, p. imprimée 29 / PDF 31 : personne compétente interne ou externe — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6054.pdf"
},
{
"n": 65,
"fichier": "pannes.mjs",
"id": "/PANNES/6",
"champ": "explication",
"avant": "Les extincteurs sont vérifiés chaque année par une entreprise qualifiée. Un extincteur qui ne marche pas ne protège personne.",
"apres": "La maintenance annuelle revient à une personne compétente, interne ou externe. Le responsable organise les contrôles et les moyens adaptés en attendant.",
"gravite": "à corriger",
"source": "INRS ED 6054 — maintenance, p. imprimée 29 / PDF 31 : personne compétente interne ou externe — https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6054.pdf"
},
{
"n": 66,
"fichier": "pannes.mjs",
"id": "/PANNES/7",
"champ": "explication",
"avant": "Sans lave-mains, l’hygiène des mains est impossible. On le signale tout de suite et on se lave les mains ailleurs en attendant.",
"apres": "Prévenir et utiliser un autre lave-mains équipé, s’il est disponible. Sinon, suspendre les tâches concernées jusqu’à une solution d’hygiène adaptée.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 67,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/plonge/items/1",
"champ": "q",
"avant": "Pourquoi la vaisselle sale ne doit-elle jamais croiser la vaisselle propre ?",
"apres": "Pourquoi séparer les circuits sale et propre, dans l’espace ou le temps ?",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 68,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/plonge/items/1",
"champ": "choix/0",
"avant": "Pour ne pas salir de nouveau la vaisselle propre : c’est la marche en avant",
"apres": "Éviter de contaminer de nouveau la vaisselle propre",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 69,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS/produits/items/1",
"champ": "choix/0",
"avant": "À tuer les microbes",
"apres": "À réduire les microbes ciblés, selon les conditions d’emploi du produit",
"gravite": "à corriger",
"source": "INRS — nettoyage en entreprise, 14 septembre 2023, §2 et §5 — https://www.inrs.fr/actualites/faq-nettoyage-entreprise.html"
},
{
"n": 70,
"fichier": "missions-contenus.mjs",
"id": "/NON_CONFORMITES/1",
"champ": "choix/0",
"avant": "Je déballe les produits à la réception et je sors le carton de la cuisine",
"apres": "Je retire le carton dans la zone de déconditionnement prévue, puis je l’évacue vers la collecte.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 71,
"fichier": "missions-contenus.mjs",
"id": "/NON_CONFORMITES/1",
"champ": "retenir",
"avant": "Les cartons ont voyagé dans les camions et les entrepôts : ils apportent saletés et nuisibles. Ils restent à la réception.",
"apres": "Les emballages de transport restent hors du poste propre. Les retirer dans la zone prévue, puis les évacuer sans encombrer la réception.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 72,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons",
"champ": "consigne",
"avant": "Au marché, range chaque produit dans une saison où on le trouve en France (repère : calendrier de l’ADEME). Beaucoup de produits ont plusieurs saisons : toutes celles du calendrier sont acceptées.",
"apres": "Utiliser le calendrier ADEME fourni. Hiver : décembre–février. Printemps : mars–mai. Été : juin–août. Automne : septembre–novembre. Choisir une saison contenant un mois indiqué.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 73,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/0",
"champ": "bonne",
"avant": [
"hiver",
"automne"
],
"apres": [
"hiver",
"printemps",
"automne"
],
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 74,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/0",
"champ": "pourquoi",
"avant": "Le poireau est un légume d’hiver.",
"apres": "Janvier à avril, puis septembre à décembre : hiver, printemps ou automne.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 75,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/1",
"champ": "bonne",
"avant": [
"hiver",
"automne"
],
"apres": [
"hiver",
"printemps",
"automne"
],
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 76,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/1",
"champ": "pourquoi",
"avant": "Les kiwis se récoltent en fin d’automne et se mangent l’hiver.",
"apres": "Janvier à mars, puis novembre et décembre : hiver, printemps ou automne.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 77,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/2",
"champ": "bonne",
"avant": "printemps",
"apres": [
"printemps",
"ete"
],
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 78,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/2",
"champ": "pourquoi",
"avant": "L’asperge annonce le printemps.",
"apres": "Avril à juin : printemps ou été.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 79,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/3",
"champ": "pourquoi",
"avant": "Le radis est un légume de printemps.",
"apres": "Mars à juillet : printemps ou été.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 80,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/4",
"champ": "pourquoi",
"avant": "Les fraises de France arrivent au printemps.",
"apres": "Mai à juillet : printemps ou été.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 81,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/5",
"champ": "bonne",
"avant": [
"ete",
"printemps"
],
"apres": "ete",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 82,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/5",
"champ": "pourquoi",
"avant": "Les cerises se cueillent de la fin du printemps au début de l’été.",
"apres": "Juin et juillet : été, selon la convention annoncée.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 83,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/6",
"champ": "bonne",
"avant": "ete",
"apres": [
"printemps",
"ete",
"automne"
],
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 84,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/6",
"champ": "pourquoi",
"avant": "La courgette est un légume d’été.",
"apres": "Mai à octobre : printemps, été ou automne.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 85,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/7",
"champ": "bonne",
"avant": "ete",
"apres": [
"ete",
"automne"
],
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 86,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/7",
"champ": "pourquoi",
"avant": "La tomate de plein champ, c’est l’été.",
"apres": "Juin à septembre : été ou automne.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 87,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/8",
"champ": "bonne",
"avant": "automne",
"apres": [
"hiver",
"automne"
],
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 88,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/8",
"champ": "pourquoi",
"avant": "Les courges arrivent à l’automne.",
"apres": "Les courges figurent en janvier puis de septembre à décembre : hiver ou automne.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 89,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/9",
"champ": "bonne",
"avant": [
"automne",
"ete",
"hiver"
],
"apres": [
"hiver",
"printemps",
"ete",
"automne"
],
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 90,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/9",
"champ": "pourquoi",
"avant": "Selon la variété, la poire se récolte de la fin de l’été au début de l’hiver : surtout l’automne.",
"apres": "Janvier à mars, puis août à décembre : les quatre saisons ont un mois indiqué.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 91,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/10",
"champ": "bonne",
"avant": [
"automne",
"ete"
],
"apres": "automne",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 92,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/10",
"champ": "pourquoi",
"avant": "Le raisin se récolte de la fin de l’été à l’automne.",
"apres": "Septembre et octobre : automne selon ce calendrier.",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 93,
"fichier": "missions-contenus.mjs",
"id": "/TRIS/saisons/items/8",
"champ": "nom",
"avant": "Potimarrons",
"apres": "Courges (catégorie du calendrier ADEME)",
"gravite": "à corriger",
"source": "ADEME — À chaque mois ses fruits et légumes, septembre 2022, réf. 011910 ; transcription mensuelle — https://librairie.ademe.fr/ged/7331/transcription-textuelle-infographie-a-chaque-mois-ses-fruits-et-legumes.pdf"
},
{
"n": 94,
"fichier": "banques-21.mjs",
"id": "/SCENARIOS_21/1/etapes/0",
"champ": "texte",
"avant": "Thomas et Claire, salariés, reçoivent des produits frais et congelés. Le chariot adapté est disponible, le trajet est dégagé. Ils doivent comparer les relevés aux fiches, vérifier les dates et organiser le rangement sans porter inutilement.",
"apres": "Thomas et Claire reçoivent une livraison. Le chariot adapté est prêt et le trajet est libre. Avant le rangement, ils s’entraînent sur plusieurs contrôles : réception, réserve et maintien chaud. Ils reviennent ensuite à leur livraison.",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe I (version du 9 mai 2020) — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 95,
"fichier": "banques-21.mjs",
"id": "/SCENARIOS_21/1/etapes/4",
"champ": "texte",
"avant": "Les fiches aident Thomas et Claire à décider. Le chariot est prêt. Un lot dont le contrôle est incomplet reste en attente de vérification.",
"apres": "Après ces contrôles d’entraînement, Thomas et Claire reprennent leur livraison. Un contrôle incomplet impose une vérification avant décision. Les produits sont protégés dans les conditions adaptées pendant cette attente.",
"gravite": "à corriger",
"source": "Légifrance — arrêté du 21 décembre 2009, annexe I (version du 9 mai 2020) — https://www.legifrance.gouv.fr/loda/id/JORFTEXT000021573483"
},
{
"n": 96,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/4",
"champ": "texte",
"avant": "Tu travailles dans un self : menus équilibrés, allergènes, liaison chaude et froide.",
"apres": "Au self, reconnaître les familles d’aliments, rechercher les allergènes et distinguer les liaisons chaude et froide.",
"gravite": "à corriger",
"source": "ANSES — actualisation des repères de consommations alimentaires ; diagnostic de couverture fondé sur les étapes du jeu — https://www.anses.fr/fr/actualite/lanses-actualise-reperes-consommations-alimentaires-population-francaise"
},
{
"n": 97,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/0",
"champ": "etapes",
"avant": [
{
"type": "texte",
"emoji": "🌅",
"titre": "7 h 30, le restaurant ouvre",
"texte": "Le livreur sonne à la porte de livraison. Avant de ranger, on contrôle : la température, l’emballage, l’étiquette et la date."
},
{
"type": "trier",
"banque": "reception",
"n": 8
},
{
"type": "questions",
"banque": "froid",
"n": 3
}
],
"apres": [
{
"type": "texte",
"emoji": "🌅",
"titre": "7 h 30, le restaurant ouvre",
"texte": "Le livreur sonne à la porte de livraison. Avant de ranger, on contrôle : la température, l’emballage, l’étiquette et la date."
},
{
"type": "trier",
"banque": "reception",
"n": 8
},
{
"type": "questions",
"banque": "froid",
"n": 3
},
{
"type": "texte",
"titre": "Retour à la livraison",
"texte": "L’équipe reprend la livraison. Elle applique les contrôles prévus pour chaque produit et signale les écarts avant de décider du rangement."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 98,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/1",
"champ": "etapes",
"avant": [
{
"type": "texte",
"emoji": "🚪",
"titre": "Bonjour, contrôle d’hygiène !",
"texte": "Un inspecteur de la DDPP (l’État) contrôle l’hygiène des restaurants. Il passe sans prévenir. Il a trouvé des problèmes : touche chaque point rouge."
},
{
"type": "inspection",
"n": 4
}
],
"apres": [
{
"type": "texte",
"emoji": "🚪",
"titre": "Bonjour, contrôle d’hygiène !",
"texte": "Un inspecteur de la DDPP (l’État) contrôle l’hygiène des restaurants. Il passe sans prévenir. Il a trouvé des problèmes : touche chaque point rouge."
},
{
"type": "inspection",
"n": 4
},
{
"type": "texte",
"titre": "Retour au contrôle",
"texte": "L’équipe reprend les écarts signalés. Les réponses du jeu ne prouvent ni la sécurité des aliments ni la réussite des contrôles réels."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 99,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/2",
"champ": "etapes",
"avant": [
{
"type": "questions",
"banque": "plonge",
"n": 3
},
{
"type": "trier",
"banque": "codes",
"n": 4
},
{
"type": "questions",
"banque": "produits",
"n": 3
},
{
"type": "trier",
"banque": "dechets",
"n": 6
}
],
"apres": [
{
"type": "texte",
"titre": "La situation de départ",
"texte": "Après le service, une salariée prépare la plonge, le nettoyage et les collectes du restaurant."
},
{
"type": "questions",
"banque": "plonge",
"n": 3
},
{
"type": "trier",
"banque": "codes",
"n": 4
},
{
"type": "questions",
"banque": "produits",
"n": 3
},
{
"type": "trier",
"banque": "dechets",
"n": 6
},
{
"type": "texte",
"titre": "Retour à la fin de service",
"texte": "L’équipe vérifie le circuit propre, le nettoyage et les collectes prévus. Les choix du jeu doivent être appliqués puis contrôlés au poste."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 100,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/3",
"champ": "etapes",
"avant": [
{
"type": "texte",
"emoji": "🕛",
"titre": "Midi pile",
"texte": "Le restaurant est plein. On garde son calme : une chose à la fois."
},
{
"type": "client",
"id": "allergenes"
},
{
"type": "danger",
"id": "hasard"
},
{
"type": "client",
"id": "fauteuil"
},
{
"type": "danger",
"id": "hasard"
}
],
"apres": [
{
"type": "texte",
"emoji": "🕛",
"titre": "Midi pile",
"texte": "Le restaurant est plein. On garde son calme : une chose à la fois."
},
{
"type": "client",
"id": "allergenes"
},
{
"type": "danger",
"id": "hasard"
},
{
"type": "client",
"id": "fauteuil"
},
{
"type": "danger",
"id": "hasard"
},
{
"type": "texte",
"titre": "Retour au service du midi",
"texte": "L’équipe reprend le service en gardant les passages sûrs. Elle consulte les fiches écrites et respecte les besoins exprimés par chaque client."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 101,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/4",
"champ": "etapes",
"avant": [
{
"type": "trier",
"banque": "equilibre",
"n": 8
},
{
"type": "trier",
"banque": "allergenes",
"n": 6
},
{
"type": "questions",
"banque": "self",
"n": 3
}
],
"apres": [
{
"type": "texte",
"titre": "La situation de départ",
"texte": "Une salariée du self prépare les informations sur les plats et les modes de conservation."
},
{
"type": "trier",
"banque": "equilibre",
"n": 8
},
{
"type": "trier",
"banque": "allergenes",
"n": 6
},
{
"type": "questions",
"banque": "self",
"n": 3
},
{
"type": "texte",
"titre": "Retour au self",
"texte": "L’équipe vérifie les informations écrites et les liaisons prévues. Classer les familles ne suffit pas à composer un menu équilibré."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 102,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/5",
"champ": "etapes",
"avant": [
{
"type": "trier",
"banque": "saisons",
"n": 8
}
],
"apres": [
{
"type": "texte",
"titre": "La situation de départ",
"texte": "Une salariée prépare la carte du mois à partir du calendrier ADEME."
},
{
"type": "trier",
"banque": "saisons",
"n": 8
},
{
"type": "texte",
"titre": "Retour au marché",
"texte": "L’équipe reprend le calendrier du mois pour choisir sa carte. Une saison ne prouve ni l’origine locale ni un prix plus bas."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 103,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/6",
"champ": "etapes",
"avant": [
{
"type": "client",
"id": "canne-chien"
},
{
"type": "client",
"id": "bequilles"
},
{
"type": "client",
"id": "presse"
},
{
"type": "client",
"id": "fauteuil"
}
],
"apres": [
{
"type": "texte",
"titre": "La situation de départ",
"texte": "Un serveur reçoit des demandes d’accueil différentes pendant le service."
},
{
"type": "client",
"id": "canne-chien"
},
{
"type": "client",
"id": "bequilles"
},
{
"type": "client",
"id": "presse"
},
{
"type": "client",
"id": "fauteuil"
},
{
"type": "texte",
"titre": "Retour à l’accueil",
"texte": "Le serveur reprend chaque demande avec la personne. Il propose sans imposer et laisse accessibles les informations écrites sur les plats."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 104,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/7",
"champ": "etapes",
"avant": [
{
"type": "panne",
"id": "hasard"
},
{
"type": "danger",
"id": "hasard"
},
{
"type": "inspection",
"n": 2
}
],
"apres": [
{
"type": "panne",
"id": "hasard"
},
{
"type": "danger",
"id": "hasard"
},
{
"type": "inspection",
"n": 2
},
{
"type": "texte",
"titre": "Retour à la journée",
"texte": "L’équipe fait le point avec le responsable : panne, danger et écarts d’hygiène. Un choix au jeu ne remplace pas les interventions compétentes."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 105,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/8",
"champ": "etapes",
"avant": [
{
"type": "texte",
"emoji": "🥡",
"titre": "Le comptoir à emporter",
"texte": "Le midi, des clients pressés achètent un repas à emporter. Chaque produit doit rester à la bonne température, avec ses allergènes indiqués."
},
{
"type": "trier",
"banque": "emporter",
"n": 6
},
{
"type": "questions",
"banque": "vente",
"n": 3
},
{
"type": "client",
"id": "presse"
}
],
"apres": [
{
"type": "texte",
"emoji": "🥡",
"titre": "Le comptoir à emporter",
"texte": "Le midi, des clients pressés achètent un repas à emporter. Chaque produit doit rester à la bonne température, avec ses allergènes indiqués."
},
{
"type": "trier",
"banque": "emporter",
"n": 6
},
{
"type": "questions",
"banque": "vente",
"n": 3
},
{
"type": "client",
"id": "presse"
},
{
"type": "texte",
"titre": "Retour au comptoir",
"texte": "L’équipe vérifie température, information écrite et montant à payer. Le calcul du jeu est un reste avant les autres coûts."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 106,
"fichier": "scenarios.mjs",
"id": "/SCENARIOS/9",
"champ": "etapes",
"avant": [
{
"type": "texte",
"emoji": "🎄",
"titre": "Le repas de Noël",
"texte": "Le restaurant prépare son menu de fête. Les clients viennent en famille : attention aux allergènes et aux produits de saison."
},
{
"type": "trier",
"banque": "saisons",
"n": 4
},
{
"type": "client",
"id": "allergenes"
},
{
"type": "cadeau",
"objets": [
"resto9-centre-noel",
"resto9-couvert-noel",
"resto9-plat-buche"
],
"texte": "Pour ta salle : un centre de table, un couvert et une bûche de Noël !"
}
],
"apres": [
{
"type": "texte",
"emoji": "🎄",
"titre": "Le repas de Noël",
"texte": "Le restaurant prépare son menu de fête. Les clients viennent en famille : attention aux allergènes et aux produits de saison."
},
{
"type": "trier",
"banque": "saisons",
"n": 4
},
{
"type": "client",
"id": "allergenes"
},
{
"type": "cadeau",
"objets": [
"resto9-centre-noel",
"resto9-couvert-noel",
"resto9-plat-buche"
],
"texte": "Pour ta salle : un centre de table, un couvert et une bûche de Noël !"
},
{
"type": "texte",
"titre": "Retour au menu de fête",
"texte": "L’équipe choisit ensuite les produits du mois et vérifie les fiches des plats. Le cadeau décoratif ne valide pas leur sécurité."
}
],
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 107,
"fichier": "scenes-22.mjs",
"id": "/SCENES_22/2",
"champ": "texte",
"avant": "Un commis compare les lots A, B et C. Pour cet exercice, il doit utiliser l’échéance la plus proche, celle du lot B.",
"apres": "Le commis compare trois lots utilisables du même produit. Dates limites : A, 22 mars ; B, 20 mars ; C, 24 mars. Nous sommes le 18 mars. La consigne privilégie la date limite la plus proche.",
"gravite": "à corriger",
"source": "ANSES — DLC et DDM, 4 janvier 2021 — https://www.anses.fr/fr/content/date-limite-de-consommation-dlc-et-date-de-durabilite-minimale-ddm"
},
{
"n": 108,
"fichier": "scenes-22.mjs",
"id": "/SCENES_22/3",
"champ": "texte",
"avant": "Un commis avance le lot C, qui vient d’arriver. La consigne demande le lot B, dont l’échéance est la plus proche.",
"apres": "Le commis avance le lot C, reçu aujourd’hui. Lot A : reçu le 10 mars, date limite le 22 mars. Lot B : reçu le 12 mars, date limite le 20 mars. Lot C : date limite le 24 mars. Nous sommes le 18 mars. La consigne privilégie la date limite la plus proche.",
"gravite": "à corriger",
"source": "ANSES — DLC et DDM, 4 janvier 2021 — https://www.anses.fr/fr/content/date-limite-de-consommation-dlc-et-date-de-durabilite-minimale-ddm"
},
{
"n": 109,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/9",
"champ": "texte",
"avant": "Samir prépare une décongélation au froid selon la fiche du produit. Le récipient dédié retient les exsudats, à l’écart du prêt à consommer.",
"apres": "Samir prépare une décongélation au froid selon la fiche du produit. Le récipient retient les jus libérés, séparés des aliments prêts à manger.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 110,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/9",
"champ": "question/pourquoi",
"avant": "La méthode doit maîtriser température, durée et exsudats selon le produit. L’animation montre un placement, pas une décongélation mesurée ni un délai universel.",
"apres": "Suivre la fiche pour la température, la durée et les jus libérés. Le clip montre un rangement, pas une décongélation contrôlée.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 111,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/8",
"champ": "question/pourquoi",
"avant": "Le retour au froid ne répare pas l’historique inconnu. La décision sur les aliments dépend des faits et du PMS ; le clip ne prouve ni température ni durée.",
"apres": "Remettre au froid ne prouve pas la sécurité du produit. Le responsable utilise les faits et le plan de maîtrise sanitaire. Le clip ne mesure ni température ni durée.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 112,
"fichier": "scenes-22.mjs",
"id": "/SCENES_22/6",
"champ": "texte",
"avant": "Un commis épluche une carotte sur le plan de travail. Les parures restent dans un récipient sur le poste.",
"apres": "Un commis épluche une carotte. Il garde les épluchures dans un récipient sur le plan de travail.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 113,
"fichier": "scenes-22.mjs",
"id": "/SCENES_22/6",
"champ": "question/rep/0",
"avant": "Garder les parures dans leur récipient.",
"apres": "Garder les épluchures dans leur récipient.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 114,
"fichier": "missions-contenus.mjs",
"id": "/NON_CONFORMITES/3",
"champ": "choix/0",
"avant": "Je la mets de côté, protégée, et je préviens le responsable : on ne sait ni ce que c’est ni depuis quand",
"apres": "Je la protège et je l’écarte. Je préviens le responsable : son contenu et sa date sont inconnus.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 115,
"fichier": "missions-contenus.mjs",
"id": "/NON_CONFORMITES/4",
"champ": "choix/0",
"avant": "Je range le cru en bas et je préviens le responsable : si du jus a pu couler, le dessert ne doit pas être servi",
"apres": "Je range le cru en bas et je préviens le responsable. Si du jus a pu couler, écarter le dessert.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 116,
"fichier": "banques-21.mjs",
"id": "/SCENARIOS_21/2/etapes/3",
"champ": "texte",
"avant": "Julie et Thomas réexaminent leur poste. Ils séparent les opérations et les matériels. Une compote vient d’être touchée par une cuillère utilisée dans du lait ; elle était destinée à la cliente allergique au lait.",
"apres": "Julie et Thomas réexaminent leur poste. Ils séparent les opérations et les matériels. Une cuillère utilisée dans du lait a touché la compote. Cette portion était destinée à la cliente allergique au lait.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 117,
"fichier": "scenes-22.mjs",
"id": "/SCENES_22/26",
"champ": "question/pourquoi",
"avant": "La casse de vaisselle ne rejoint pas le verre d’emballage ; le bac « verre » représenté reste à valider localement.",
"apres": "La casse ne va pas avec les emballages en verre. Le contenant représenté reste à valider selon le contrat professionnel.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 118,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/0",
"champ": "question/pourquoi",
"avant": "La séparation prévue limite les transferts. La recette, les ingrédients et le nettoyage doivent aussi être vérifiés ; la 3D ne garantit pas une absence de traces.",
"apres": "La séparation prévue limite les transferts. Vérifier aussi recette, ingrédients et nettoyage. La 3D ne garantit pas une absence de traces.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 119,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/2",
"champ": "texte",
"avant": "Samir termine une tâche sale. La procédure de sa nouvelle tâche prévoit : retirer les gants, laver et sécher les mains, puis enfiler une paire propre.",
"apres": "Samir termine une tâche sale. La nouvelle procédure prévoit le retrait des gants, puis le lavage et le séchage des mains. Il enfile ensuite une paire propre.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 120,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/6",
"champ": "texte",
"avant": "La consigne de cette plonge prévoit des gants longs adaptés au produit, un tablier et une protection oculaire contre les projections. Marc les choisit avant le travail.",
"apres": "Pour cette tâche, la consigne prévoit des gants longs adaptés au produit et un tablier. Elle exige aussi une protection des yeux contre les projections. Marc les choisit avant le travail.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 121,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/11",
"champ": "texte",
"avant": "Marc vient de préparer le bac. La fiche de fabrication connue sert à reporter son nom, son lot et sa vraie date de fabrication, avec l’échéance prévue par la procédure.",
"apres": "Marc vient de préparer le bac. Il reprend les informations connues de fabrication : nom, lot et vraie date. La procédure fixe la date limite d’utilisation.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 122,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/12",
"champ": "texte",
"avant": "Après étude de la tâche, la procédure prévoit ce transfert court à deux vers le chariot, avec prises et signal de départ convenus. L’aide mécanique reste prioritaire pour éviter les ports.",
"apres": "La tâche a été étudiée. La procédure prévoit ce transfert court à deux vers le chariot. Les collègues préparent leurs prises et leur signal de départ. L’aide mécanique reste prioritaire pour éviter les ports.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 123,
"fichier": "scenes-23.mjs",
"id": "/SCENES_23/13",
"champ": "question/pourquoi",
"avant": "L’accès montré est conditionnel. Un marchepied n’est pas un poste de travail habituel ; valider l’évaluation, le matériel, la notice et la méthode avant toute mise en pratique.",
"apres": "L’accès montré reste conditionnel. Un marchepied n’est pas un poste de travail habituel. Avant la pratique, valider évaluation, matériel, notice et méthode.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 124,
"fichier": "pannes.mjs",
"id": "/PANNES/0",
"champ": "explication",
"avant": "Quand il fait plus chaud, les microbes se multiplient plus vite : c’est pour cela qu’on respecte la chaîne du froid. Le responsable décide quoi faire des aliments. Un frigoriste qualifié répare.",
"apres": "Une température plus élevée peut accélérer la multiplication des microbes. Le responsable contrôle les denrées et décide de leur devenir. Le frigoriste intervient sur l’équipement.",
"gravite": "à corriger",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 125,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS_INSPECTEUR/1",
"champ": "choix/1",
"avant": "Pour décorer la réserve",
"apres": "Pour calculer seulement la quantité à commander",
"gravite": "suggestion",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 126,
"fichier": "missions-contenus.mjs",
"id": "/QUESTIONS_INSPECTEUR/1",
"champ": "choix/2",
"avant": "Pour faire les courses moins souvent",
"apres": "Pour connaître seulement l’heure de livraison du camion",
"gravite": "suggestion",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 127,
"fichier": "missions-contenus.mjs",
"id": "/NON_CONFORMITES/7",
"champ": "choix/2",
"avant": "Je jette le cahier",
"apres": "Je recopie les températures de la semaine précédente",
"gravite": "suggestion",
"source": "GBPH Restaurateur, DILA, novembre 2015 — fiches hygiène, réception et matières premières — https://agriculture.gouv.fr/sites/default/files/gph_20165905_0001_p000.pdf"
},
{
"n": 128,
"fichier": "scenes-22.mjs",
"id": "/SCENES_22/37",
"champ": "question/q",
"avant": "Choisir l’organisation du passage.",
"apres": "Choisir l’organisation évitant le croisement au passe.",
"gravite": "suggestion",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 129,
"fichier": "scenes-22.mjs",
"id": "/SCENES_22/46",
"champ": "question/q",
"avant": "Choisir l’organisation du passage.",
"apres": "Choisir le rangement du câble pour libérer le passage.",
"gravite": "suggestion",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 130,
"fichier": "banques-21.mjs",
"id": "/QUESTIONS_21/manutention/items/8",
"champ": "q",
"avant": "Claire saisit les bacs souvent utilisés au-dessus des épaules. Une étagère à hauteur de prise adaptée est libre. Choisir l’aménagement.",
"apres": "Claire saisit des bacs au-dessus des épaules. Identifier la contrainte de cette prise.",
"gravite": "suggestion",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 131,
"fichier": "banques-21.mjs",
"id": "/QUESTIONS_21/manutention/items/8",
"champ": "choix",
"avant": [
"Y ranger les bacs utilisés souvent",
"Garder les bacs au-dessus des épaules",
"Les déplacer sur une étagère plus haute"
],
"apres": [
"Les bras levés pour atteindre les bacs",
"Un trajet au sol plus long pour les bacs",
"Une fréquence de livraison accrue des bacs"
],
"gravite": "suggestion",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
},
{
"n": 132,
"fichier": "banques-21.mjs",
"id": "/QUESTIONS_21/manutention/items/8",
"champ": "retenir",
"avant": "Un rangement adapté limite les prises contraignantes ; ne pas transformer une posture en autorisation de porter.",
"apres": "Le rangement impose ici une prise haute. Prévoir une hauteur adaptée pour les bacs souvent utilisés.",
"gravite": "suggestion",
"source": "INRS — prévention des risques liés à l’activité physique — https://www.inrs.fr/risques/activite-physique/prevention.html"
}
];
