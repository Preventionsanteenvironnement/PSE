# Mise à jour du 9 décembre 2026 — Mon plateau 3D

Demande explicite de Brahim : remplacer le contenu de `#plateau` par un nouvel espace 3D, commencer par le Petit Gourmet, conserver les points et une note sur 20 dans le dossier élève. Les autres séances et « Mon grand parcours » sont conservés.

- Premier parcours : 31 éléments à placer et 3 intrus (34 points), couleurs libres et non notées, sans chronomètre.
- Déplacement direct, ajout d'un seul meuble à la fois, rotation par quarts de tour ; vue indépendante activée explicitement. Matériel masquable et commandes contextuelles pour agrandir le restaurant.
- Accrochage automatique dans une zone tolérante, limitée par les emplacements voisins ; les meubles identiques sont interchangeables. Une place ne rapporte qu'un point. Orientation ajustée automatiquement, précision motrice et couleurs non notées.
- La note est créée seulement lorsque les 34 objets ont été répartis puis vérifiés : `Math.round(points / 34 * 40) / 2`, soit un résultat sur 20 au demi-point. Même rangement revérifié : pas de nouvelle tentative ; meilleure et première notes conservées.
- Les commandes Écouter, Pause/Reprendre et Arrêter utilisent la synthèse vocale existante du parcours ; fermeture du jeu = arrêt audio. Alternatives au glissement : sélectionner dans « Mes meubles placés », flèches du clavier, Entrée pour ajuster, R pour tourner ; déplacement par deux clics également disponible.

## Enregistrement et lecture professeur
- Session et code C1PSR existants, sans nouvelle identification dans l'iframe.
- Brouillon : clé locale existante `cdo-psr-2026:<code>`, champ `plateau.restaurant3d` ; synchronisation dans `resultats/{code}/stats/cdo-psr-2026-plateau`, même enveloppe JSON que l'ancien jeu, anciens champs fusionnés et conservés.
- Note : `resultats/{code}/evaluations/cdo-psr-2026-plateau-restaurant-3d`, `devoirId` identique au dernier segment, `module_id: plateau-restaurant-3d`, `source: chef_doeuvre_psr`, `type: chef_oeuvre`, `note_finale` et `bareme: 20` ; même circuit `CDO_DONNEES.noter` et mêmes champs que les autres activités du chef-d'œuvre.
- Lecture par le Centre en ligne de l'Atelier (`chef-doeuvre-suivi.js`, reconnaissance de tous les identifiants `cdo-psr-*`) ; prise en charge par les lecteurs génériques de notes, dont Cockpit PSR (type `chef_oeuvre`). Pas de modification dans Electron ou CockpitPSE, pas de note Pronote automatique.
- Lecture distante avant toute écriture ; pas d'écrasement par un nouvel ordinateur vide. Transaction Firestore pour conserver la meilleure note face aux écritures concurrentes. Réessai après coupure réseau ; les codes ESSAI/PROF restent locaux. Aucun faux résultat n'est créé dans la base réelle pendant les essais.

## Fichiers et vérifications
Nouveau moteur autonome `plateau-3d/`, lanceur de compatibilité `plateau/plateau.js` ; raccord dans `js/donnees.js`, entrée du parcours `js/app.js` et versions de chargement dans `index.html`. Ancien moteur 2D et ses images retirés de cet espace, restaurables depuis l'historique Git antérieur à cette publication.
Tests automatiques de données, transport Firebase simulé, lecteur professeur installé, page élève complète, glissement réel dans un navigateur de test hors réseau, reconnexion simulée, dédoublonnage des notes, rechargement et rendus 1500/1024 pixels. Aucun envoi de test dans Firebase réel. Restent : première réception d'une note d'un vrai élève, essai sur ordinateur du lycée, synthèse vocale réelle et technologies d'assistance matérielles.
Modèles de volumes et implantation repris du Studio 3D de travail ; cotes estimées. Three.js local, licence MIT dans `plateau-3d/assets/vendor/LICENSE-three.txt`. Aucun portrait, photographie privée ou fichier nominatif ajouté.

---

## Historique du parcours précédent (avant le 9 décembre 2026)

# Chef-d'œuvre CAP PSR 1re année (2026-2027) — parcours individuel

Demande de M. Mecheri (1er novembre 2026). Branche `chef-doeuvre/parcours-risques`, **non publiée**.

## Ce que c'est
- `index.html` : deux portes. **Mon chef-d'œuvre** (code élève de 4 caractères, classe C1PSR dans `../data_eleves.js`) et **Boîte à outils cuisine** (libre).
- Une séance = six étapes : météo et objectif, découvrir, s'exercer, évaluation notée sur 20, carnet de bord, bilan.
- Contenu : `seances/s0…s7` (introduction, puis séances du 14 octobre au 16 décembre), repris du Tableau de l'Atelier PSE (module CDO), des feuilles élèves de la séance 1 et de la planche « Une cuisine collective ».
- `js/audio.js` (lecture à voix haute partout), `js/avatar.js` (portrait en tenue de cuisine), `js/exercices.js` (classer, relier, trous, qcm, intrus, tableau, ordre, chaîne, qui suis-je, vrai/faux, mots, chasse aux dangers), `js/evaluation.js` (choix, vf, trous, associer, ranger, repérer sur une illustration), `js/donnees.js` (enregistrement), `js/app.js` (écrans).

## Données
- Sur l'ordinateur : `localStorage` `cdo-psr-2026:<code>` ; fichier de secours à exporter / importer (Mon espace).
- En ligne (Firebase `devoirs-pse`) : `resultats/{code}/evaluations/cdo-psr-2026-<séance>` (même forme que le portfolio PSR : `note_finale`, `bareme`, `devoirId`…, lue par le Centre en ligne de l'Atelier). Seul le code part, jamais un nom.
- **`ENVOI_EN_LIGNE = true`** : envoi autorisé par M. Mecheri. Les codes `PROF`, `ESSAI`, `PROFPSE`, `PROFPSR` ne sont jamais envoyés.

## Note enseignant (choix par défaut, à confirmer par M. Mecheri — contrôle du 01/11/2026)
- Les évaluations de séance sont des **quiz de séance** (part « Comprendre » de la note du chef-d'œuvre), pas des évaluations ordinaires au profil CAP (EVA-15 : 7 questions, 18 + 2 C6). Elles n'entrent pas dans la note de PSE.
- La séance 0 (le chef-d'œuvre) ne relève pas du programme de PSE : sa note reste dans le chef-d'œuvre.
- Le projet tient lieu de situation transversale ; la notion de **risque**, le poste de travail, les consignes au poste et ITaMaMi/QQOQCP, le dommage potentiel (vu ici sous le nom « dommage possible »), les mesures existantes au poste et la justification d'une mesure, le choix d'un risque et le retour au projet sont prévus en période 2 (séances 8 à 10 du plan), avec de vrais documents variés.
- Hors des notions du module C3 et à confirmer par M. Mecheri : les « familles de dangers » (séance 2) et la gravité du dommage (séance 3, question 5).
- Repérage sur une illustration : quand des zones se recouvrent, un point appartient toujours à la plus petite zone qui le contient (même règle dans l'exercice et dans l'évaluation).
- « Absence de danger » (s1) est gardé tel que dans le document 2 de M. Mecheri.
- Les cartes de vocabulaire rédigées par l'IA (« Les dommages ») ont été retirées : le lexique appartient à M. Mecheri. Les réponses proposées du carnet de bord sont à relire par lui.
- Les explications affichées après la correction sont gardées comme rétroaction en ligne.

## Avant diffusion
- Contrôle des évaluations (compétence `controler-cours`) ; lexique et auto-évaluation : M. Mecheri.
- Images : photos et illustrations réalisées pour le cours (Tableau, feuilles élèves) ; pictogrammes ARASAAC (CC BY-NC-SA, crédit en pied de page).
- Écarts volontaires avec le Tableau (référence PSE SOL-02 / SOL-07), séance 7 : l'information et la formation accompagnent toujours les autres mesures ; le panneau « sol glissant » n'est plus une protection collective.

## Audio optionnel — 3 novembre 2026
- Mode initial : **À la demande**. Les boutons d'écoute restent disponibles, y compris sur les cartes et propositions des exercices.
- Menu **Audio** sur chaque écran : questions et consignes, réponses et corrections, ou tout le contenu en automatique.
- **Arrêter** annule immédiatement la lecture et les lectures en attente. Une nouvelle consigne ou action peut déclencher la lecture suivante si le mode automatique reste activé.
- Réglage conservé sur cet ordinateur, séparément pour chaque code ; il ne modifie pas les résultats ni les données Firebase.
- Vérification navigateur Chrome à 375 px : 48 écrans, 37 exercices et 41 questions ; synthèse vocale simulée pour contrôler les déclenchements, les quatre modes, l'arrêt et la persistance. Le rendu sonore dépend des voix disponibles sur l'appareil.

## Activation du parcours illustré — 3 novembre 2026
- Accès élèves : https://mapse.fr/chef-doeuvre/#code, codes existants C1PSR. Aperçu professeur conservé séparément.
- Introduction : `s0-comprendre-illustre`, trois parties et huit questions /20. État local distinct de l’ancienne introduction pour ne pas réutiliser sa validation.
- Compatibilité Atelier installé : la nouvelle épreuve utilise le document existant `cdo-psr-2026-s0`, `module_id:s0`, colonne S0 « Le projet ». Le document distant antérieur reste jusqu’au passage de la nouvelle épreuve, qui le remplace ; pas de migration ni de suppression.
- Atelier : Centre en ligne → Synchroniser MAPSE → « Chef-d’œuvre — CAP PSR 1re année (C1PSR) ». Meilleure note, première note, essais ; hors moyennes PSE et Pronote.
- Transport testé sur données fictives et Firebase simulé ; aucune fausse note créée dans les données réelles. Première réception distante à constater après un vrai passage élève.

## Raccordement du 3 novembre 2026
- Parcours élèves complet : recherche de dangers, approfondissement optionnel et épreuve individuelle de cinq questions /20. Contenu/moteurs identiques à l’aperçu contrôlé.
- En fin d’épreuve, note de séance s1, première/meilleure notes et tentatives vers resultats/{code}/evaluations/cdo-psr-2026-s1 (source chef_doeuvre_psr). Le suivi JSON de séance contient recherches, réponses, aides et historiques.
- Atelier PSE : Centre en ligne → Chef-d’œuvre — CAP PSR. Réception automatique lorsque cet espace est ouvert, par écoute Firestore des seuls codes C1PSR. Notes séparées des notes PSE/Pronote ; volet Travail réalisé par élève. Si l’Atelier est fermé, les notes restent dans Firebase pour la prochaine ouverture. Synchroniser MAPSE reste disponible.
- PROF/ESSAI ne sont jamais envoyés ; validation de transmission effectuée sur transport simulé pour ne pas créer de fausse note dans les données réelles. Première réception d’une nouvelle note réelle à constater après passage élève.

## Mon plateau technique — 18 novembre 2026
- Demande de M. Mecheri : un jeu dans le chef-d'œuvre pour se situer dans le plateau, nommer les espaces et chaque objet (nom exact), « le plateau se remplit au fur et à mesure ».
- Lien « Mon plateau technique » dans Mes séances → `#plateau`. Fichiers : `plateau/plateau.js`, `plateau/plateau.css`, `plateau/donnees-plateau.js` (généré depuis le référentiel du plateau et la bibliothèque d'images, ne pas modifier à la main), `plateau/img/*.webp` (≈ 92 Ko en tout).
- 1) Les espaces (13 noms à placer sur le plan). 2) Une pièce à la fois : Petit Gourmet, distribution, laverie, atelier production ; 4 niveaux (Découverte, Apprenti, Commis, Chef). Placement libre, puis « Vérifier » : juste = vert, faux = rouge + indice (mur, puis fonction, puis la place clignote). Les objets de même nom sont interchangeables. Étoiles, mots appris, encouragements.
- Déblocage : espaces → Petit Gourmet niveau 1 → niveau suivant ; pièce suivante après le niveau 1. Codes ESSAI/PROF : tout ouvert.
- Enregistrement : tout le travail, pièce en cours comprise, sur l'ordinateur (`plateau` dans l'état du parcours) ET en ligne dans `resultats/{code}/stats/cdo-psr-2026-plateau` (règles du 18/11 : écriture autorisée aux codes). Pas de note, rien dans `evaluations`, donc rien ne change dans l'Atelier. Au retour, la version la plus récente est reprise.
- Mise à jour du 18/11 après-midi (demande de M. Mecheri : « vérifie que ça enregistre bien… rajoute des exercices »).
  - Six activités par pièce : 1 Découverte (placer) · 2 Les noms (quiz image ↔ nom, 10 questions, avec la fonction de chaque objet) · 3 Apprenti (placer) · 4 Se repérer (quiz : contre quel mur ; la place clignote sur le plan) · 5 Commis (placer) · 6 Chef (placer, noms seuls, chrono).
  - Les espaces : 1 Placer les noms · 2 Où suis-je ? (13 questions, espace en jaune sur le plan).
  - Enregistrement fiabilisé : on n'écrit jamais en ligne avant d'avoir relu la version en ligne ; les deux versions sont **fusionnées** (meilleures étoiles, tous les mots, travail en cours le plus récent activité par activité) ; nouvel essai toutes les 10 s si le réseau coupe ; état affiché sous le jeu (☁️ Enregistré en ligne / ⚠️ Pas de réseau). Le jeu n'envoie plus les notes des séances à chaque geste.
  - Testé en simulation (sans toucher à la vraie base) : réseau coupé sur un nouvel ordinateur, retour du réseau, échec d'envoi puis reprise.
- 18/11 soir (demandes de M. Mecheri) : « Secteur d’approvisionnement (réception) » remplace « salle d’approvisionnement » ; Hall hachuré « non utilisé » et retiré des noms à placer ; distribution et Petit Gourmet réunis en une seule pièce (id `07`, 24 objets) ; Découverte : pointillés sans noms, le nom s’affiche en vert quand l’objet est bien placé ; Apprenti : objets sans nom dans la réserve ; plans du jeu sans annotations techniques ; sol carrelé beige (photo du plateau), couloir gris sobre. `donnees-plateau.js` porte une version (`ver`) : un travail en cours d’une ancienne version du plan repart à neuf, les étoiles gagnées restent.
