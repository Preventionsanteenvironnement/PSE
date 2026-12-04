# MaPSE Direct — prototype (nuit du 17 au 18/11/2026)

Branche Git : `mapse-direct` (dossier `~/Documents/GitHub/PSE-direct`). **Rien n'est commité, rien n'est poussé, rien n'est publié.** La branche `main` et mapse.fr en ligne sont inchangés.

## Les pages

| Page | Pour qui | Rôle |
| --- | --- | --- |
| `direct/index.html` | Élève | Entrée par code (4 caractères), puis code de séance (4 chiffres) ; une activité à la fois ; boutons Écouter, J'ai besoin d'aide, J'ai fini |
| `direct/prof.html` | Professeur | Lancer une séance, mosaïque des élèves, vue par question, fil des réponses, aide privée, validation, aménagements, bilan tableur |
| `direct/projection.html` | Tableau de la classe | Code de séance en grand, activité, résultats anonymes |
| `direct/telecommande.html` | Téléphone du professeur | Avancer, figer, rythme libre, projeter, mains levées, élèves bloqués |
| `index.html` (accueil) | Élèves | Nouveau bandeau « 📡 MAPSE DIRECT », sous « Mon espace » |

## Les fichiers

- `js/direct-store.js` : la liaison temps réel. Moteur **local** (navigateur seul) pour les essais. Même organisation que la future base Firebase : `seances/{id}`, `seances/{id}/eleves/{code}`, `seances/{id}/consignes/{code}`, `codes/{codeSeance}`.
- `js/direct-activites.js` : les types d'activités, construits une fois pour tous les modules : `etape`, `qcm`, `sondage`, `courte` (validée par le professeur), `classer` (tri), `processus` (apparition du dommage, en chaîne).
- `seances/catalogue.js` : les séances prêtes. Séance B4 CAP « Camille, serveuse » (7 activités) et une démonstration.
- `js/direct-simulation.js` : élèves fictifs pour voir le tableau de bord vivre (bouton « Lancer des élèves fictifs »).

## Essayer sur le Mac

Dans un terminal :

```bash
cd ~/Documents/GitHub/PSE-direct && python3 -m http.server 8080
```

**En ligne (Firebase, le fonctionnement normal depuis le 18/11/2026)**
1. Ouvrir `http://localhost:8080/direct/prof.html`, puis « Se connecter avec Google » avec le compte du professeur.
2. Lancer la séance : le code de séance s'affiche.
3. Ouvrir `http://127.0.0.1:8080/direct/index.html` (autre adresse, donc un autre « appareil »), puis taper un code prévu et le code de séance.

**Mode essai, sans Internet** : ajouter `?essai=1` à l'adresse (par exemple `prof.html?essai=1`). Tout reste dans le navigateur, et les élèves fictifs marchent. Pour revenir en ligne : `?essai=0`.

## Firebase (branché le 18/11/2026, avec l'accord de M. Mecheri)

- `js/direct-firebase.js` est chargé après `direct-store.js`. Il remplace le moteur local par Firestore (projet `devoirs-pse`, SDK 10.8.1), avec la même interface, plus `rejoindre`, `mesSeancesOuvertes` et `libererPlace`.
- **Connexions**
  - Élève : connexion anonyme Firebase (activée le 18/11/2026, comptes anonymes effacés après 30 jours), plus son code.
  - Professeur : son compte Google, le seul inscrit dans les règles. Le site le reconnaît en essayant une lecture réservée au professeur, sans que l'adresse soit écrite dans le code public. Le tableau de bord, la télécommande et la projection affichent une porte de connexion.
  - Domaine `mapse.fr` ajouté aux domaines autorisés de Firebase Authentication.
- **Collections** : `direct_codes/{code}`, `direct_seances/{id}`, avec ses sous-collections `eleves/{code}` et `consignes/{code}`. Les règles sont publiées le 18/11/2026, dans `~/Documents/MaPSE Direct/Règles Firebase/`.
- **Une case d'élève appartient à l'appareil qui l'a créée.**
  - Le même code sur un autre appareil est refusé.
  - Dans le tableau de bord, le professeur peut cliquer « 🔓 Libérer sa place ». Les réponses de cette séance sont alors effacées.
- **Présence**
  - Un signe de vie toutes les 25 s ; « connecté » = un signe depuis moins de 75 s.
  - Elle est datée à la réception, sur l'appareil du professeur : les horloges des élèves peuvent être décalées.
  - Coût : 25 élèves ≈ 3 600 écritures par heure. Le quota gratuit est de 20 000 écritures par jour.
- **Élèves fictifs** : en mode essai seulement.

**Essai complet réussi le 18/11/2026** (localhost, codes fictifs, séance d'essai ensuite effacée) :
- création de la séance, puis entrée de l'élève AB12 avec pseudo et avatar ;
- réponse au sondage et main levée, vues en direct ;
- « J'arrive » : le message est reçu et la main se baisse ;
- passage de la classe à l'étape suivante ;
- le même code sur un autre appareil est refusé ; « Libérer sa place » permet ensuite de revenir ;
- un élève qui tente de piloter la séance ou d'écrire la consigne d'un autre est refusé (permission-denied) ;
- fin de séance : l'élève voit l'écran de fin.

**Publié sur mapse.fr le 18/11/2026**, avec l'accord de M. Mecheri. **Pas encore fait** : essai avec une vraie classe, relecture du contenu de la séance B4 par M. Mecheri, et le tableau de bord dans l'Atelier (plan, étape B).

## Corrections du 18/11/2026 (après le premier essai iPad et l'avis de Codex)

- **Long polling forcé** (`experimentalForceLongPolling`) : le direct « en continu » s'est bloqué sur un iPad (Safari). Une première « liaison de secours » a été abandonnée : Codex a montré qu'elle passait par le même mécanisme.
- **Ligne de diagnostic** en bas du tableau de bord et de la télécommande : « 📡 N élève(s) reçu(s) · dernière nouvelle il y a X s ». Elle devient orange après 60 s sans nouvelle, rouge en cas d'erreur.
- **Place libérée** : l'ancien appareil écrit avec `updateDoc`, il ne peut donc plus recréer la case. Il s'arrête et affiche « Tu continues sur un autre appareil ».
- **Fin de séance** : l'élève n'envoie plus rien (signes de vie et écoutes arrêtés). Vérifié : aucune écriture dans les 35 s suivantes.
- **Moteur absent** : si `direct-firebase.js` ne se charge pas, la page affiche « Connexion impossible » au lieu de passer en mode essai.
- **Numéros de version** sur les scripts et styles (`?v=…`), à changer à chaque publication.
- **Règle préparée, NON publiée** : `~/Documents/MaPSE Direct/Règles Firebase/regles-firestore-2026-11-18b-PROPOSITION.rules`. Seul le professeur peut lister les séances ; un appareil connecté lit seulement une séance dont il connaît l'identifiant.
- **À trancher par M. Mecheri** : pseudos libres ou générés ; réponses libres projetées.
- **Avis complet de Codex** : `~/Documents/MaPSE Direct/Avis Codex — MaPSE Direct et iPad (18-11-2026).md`.

## Contenus

La séance B4 reprend la situation de l'escape game (Camille, 92 dB(A), 8 h). Les seuils viennent de l'évaluation contrôlée : 85 dB(A) = « à partir de », contrôle du port des protecteurs. **Relecture de M. Mecheri nécessaire avant tout usage en classe.** Les pictogrammes sont ARASAAC (CC BY-NC-SA, Sergio Palao) : citer la licence sur la page avant publication.

## 04/12/2026 — Cours C2 complet, trois niveaux, reprise d'un jour à l'autre, avatar du professeur

À la demande de M. Mecheri (élèves sur ordinateur, dont une élève qui ne sait pas écrire le français et écoute tout au casque).

- **Séance « C2, tout le cours »** (`seances/c2-complet.js`, en tête du catalogue, 52 activités) : les séances 1, 2 et 3 du cours de l'Atelier PSE (Enzo, aide-maçon), texte repris tel quel, avec situation, documents et images, questions et « Je vérifie mes acquis ». Fichier fabriqué depuis la bibliothèque CAP de l'Atelier par un programme (`construire.py`, gardé hors du site) : ne pas réécrire le contenu à la main.
- **Trois niveaux sur la même question.** Le professeur choisit le niveau de chaque élève dans son panneau (« Son niveau » : Standard par défaut, Adapté, Essentiel). L'élève ne voit jamais son niveau. Standard : il écrit. Adapté : texte à trous ou aide. Essentiel : il choisit (cases, mots proposés, tableaux à choix).
- **🔊 devant chaque proposition**, chaque mot proposé, chaque étiquette et chaque case : l'élève écoute seule, avec son casque. Le bouton « 🔊 Écouter » lit aussi la description des images des documents.
- **Nouveaux types d'activités** : `cocher` (plusieurs bonnes réponses), `trous` (écrit, ou avec mots proposés), `tableau` (cellules à écrire, validées par le professeur, ou à choisir). Après deux essais, « 👁 Voir la réponse » : l'élève n'est jamais bloqué.
- **Le professeur valide** les réponses écrites (questions rédigées, tableaux) dans « Par question » ou dans le panneau de l'élève, avec la réponse attendue affichée pour lui.
- **Reprise un autre jour** : la séance reste ouverte tant qu'on ne clique pas « Terminer ». Fermer la page suffit ; « Reprendre une séance » la rouvre avec le même code, et tout est enregistré.
- **Changement d'ordinateur** : « 🔓 Libérer sa place » ne perd plus rien. Le travail de l'élève (réponses, pseudo, avatar, position) est mis de côté dans sa consigne (`sauvegarde`), puis il le retrouve en se reconnectant avec son code. Aucun changement des règles Firebase.
- **Avatar du professeur** : choisi au lancement ou pendant la séance (« Mon avatar », avec un nom facultatif), gardé sur l'ordinateur pour les séances suivantes. Le bouton « 📢 Je vous parle » (ancien « Figer les écrans ») montre aux élèves l'avatar en grand : « M. … te parle ». Il figure aussi sur les messages.
- **Codes des élèves facultatifs** : liste vide = tout élève avec un code peut entrer. La classe est facultative.
- Essai complet en local, mode essai : trois niveaux, tableau à choix, trous avec mots proposés, cases, validation, avatar, libération puis retour sur un « autre appareil » (réponses, pseudo et validation retrouvés), 156 affichages (52 activités × 3 niveaux) sans erreur.

## 04/12/2026 (suite) — Entrée du professeur, accessibilité, surveillance, rapport par compétence

**Entrée du professeur** : `mapse.fr/prof` (redirige vers `direct/prof.html`), lien « 👨‍🏫 Espace professeur » sous MaPSE Direct et en bas de l'entrée élève ; le code **Pse2026** (majuscules indifférentes) tapé dans l'entrée élève ouvre aussi le tableau de bord. Liste des classes en menu déroulant (codes et classes de `data_eleves.js`, jamais de noms en ligne). Liste de codes vide = « toutes classes » : `ouverteATous` et `codesAutorises` = tous les codes du lycée (la règle en ligne exige une liste) ; un élève arrivé après le 12/09 s'ajoute avec « + Élève ».

**Lecture à voix haute** : un 🔊 devant chaque texte (paragraphes, consignes, questions, propositions, cellules, lignes des textes à trous, points du bilan) ; contrôlé sur les 52 activités × 3 niveaux. Le 🔊 qui lit devient 🔇 : un appui l'arrête. Barre du bas : 🔊 Écouter ⇄ ⏸ Pause ⇄ ▶ Reprendre, ⏹ Arrêter. Sur iPhone, le bouton silence coupe le son.

**Accessibilité de l'élève** (`js/direct-eleve-plus.js`, bouton discret « Aa » en haut, réglages gardés sur l'appareil) : taille du texte, fond sombre, LireCouleur (syllabes calculées par le moteur de l'Atelier, `syllabesJson`), police OpenDyslexic ou Luciole, lecture automatique, vitesse de la voix, calculatrice (bouton 🧮 qui n'apparaît que si l'élève l'a choisie ; fenêtre fermée par défaut). Le panneau se ferme dès qu'on touche ailleurs ou Échap : rien ne reste devant le travail.

**Surveillance** (bouton 🛡 du professeur) : plein écran demandé quand l'appareil le permet (pas sur iPhone : les sorties y sont seulement notées) ; chaque sortie (onglet, application, plein écran quitté) est notée avec heure, durée et type (`sorties`, `dehors`), signalée à l'élève et au professeur (tuile 🚪, « À aider »). **Chronomètre** (`seance.chrono`), temps en plus par élève (`consigne.chronoPlus`).

**Agir pour un élève seul** : voir ce qu'il a sous les yeux et depuis quand, ce qu'il tape (`brouillon`), l'emmener à une activité (`allerA`), « ⏸ Regarde-moi » (`consigne.fige`), lui montrer la correction (`consigne.devoile`). **Correction pour la classe** : `seance.corrections[actId]` ; l'élève la voit à son niveau, corrige et renvoie.

**Historique par jour** (onglet 5) : présence et nombre de réponses par jour (`jours`), pour reprendre le cours la semaine suivante.

**Rapport de compréhension** (`js/direct-rapport.js`, onglet 6 « Compétences » et rubrique « 📋 Son rapport ») : chaque question porte sa compétence C1–C5 reprise du cours de l'Atelier (`competences.py`) ; part réussie par compétence (une réponse en partie compte pour moitié ; ≥ 75 % acquise, ≥ 50 % en cours), questions réussies du premier coup, temps passé sur chaque activité (`temps`, compté seulement cours à l'écran), essais moyens, réponses écrites avec les « mots à vérifier » (mots absents du cours : faute possible, à relire — ce n'est pas un correcteur d'orthographe). Impression d'un rapport par élève ; colonnes ajoutées au bilan CSV.

**Correctif** : au rechargement de la page, l'élève en rythme libre restait au début (la position s'écrivait avant l'arrivée de ses réglages) ; la page attend désormais ses réglages.

Fabrication de la séance C2 : `construire.py`, puis `syllabes.py`, puis `competences.py` (dans `~/Documents/MaPSE Direct/Fabrication C2/`).

## 04/12/2026 — Corrections après la relecture de Codex (ChatGPT)

Relecture : `scratchpad/relecture-codex/reponse.md` (19 points). Corrigé :
- Impression des rapports : tout est échappé, fenêtre sans accès à la page du professeur ; fiches élèves remises au bon type à leur arrivée (`eleveSurs`) : une fiche trafiquée ne bloque plus le tableau de bord ; bilan CSV protégé contre les formules.
- Saisie non envoyée gardée quand l'activité se redessine (correction montrée, validation) ; focus gardé.
- Position : rien n'est écrit tant que la consigne de l'élève n'est pas arrivée (après 4 s on affiche, sans écrire).
- Un seul onglet par élève (BroadcastChannel) : l'ancien onglet s'arrête.
- Libérer une place : transaction (lecture, sauvegarde, suppression) ; la sauvegarde garde aussi temps, jours, sorties, travail.
- Panneau du professeur : pas reconstruit pendant le choix d'une activité ; activité choisie gardée.
- Validation liée à la réponse lue (`{v, le}`) : une réponse renvoyée repasse « à lire ».
- Rapport : taux calculé sur les réponses évaluées ; « à lire » affiché à part.
- Chronomètre : début commun (`chrono.debut`), temps en plus rattaché au chronomètre (`chronoPlus {id, ms}`).
- Surveillance : sorties notées seulement surveillance active ; la perte de focus (clavier, dictée) n'est plus une sortie ; plein écran refusé = le voile disparaît (`pleinEcranRefuse`) ; état « dehors » remis à zéro au rechargement.
- Voix : si l'iPad refuse de lire sans geste, le bouton revient à « Écouter ».
- Pseudo tiré au sort seulement (animal + qualité) : aucun vrai nom ne peut partir en ligne.
- Écritures en ligne : temps et jours partent avec le signe de vie ; brouillon au plus toutes les 8 s.
- Historique : champ `travail {jour: [activités]}`, stable d'une semaine à l'autre.
- Tri au clavier (cases focusables, Entrée/Espace) ; « Texte agrandi » appliqué à la racine.

Non corrigé (dépend des règles Firebase, à décider par M. Mecheri) : un élève qui connaît la séance peut créer la case d'un autre code autorisé avant lui ; seule une évolution des règles l'empêcherait. Quota : environ 145 signes de vie par élève et par heure ; à surveiller dans la console Firebase (forfait gratuit : 20 000 écritures par jour).

## 04/12/2026 — Fiche élève repliable et commentaires en un clic

- « Ses réponses (N / total) » est fermé au départ ; ouverture, défilement et menu de commentaire sont gardés par élève pendant les redessins. Réponses intégrales sous les titres, essais, temps et validation conservés.
- « Lui écrire » propose une banque modifiable sur cet appareil (`mapse-direct-banque-commentaires`, 80 caractères par texte). Un clic envoie à cet élève ; retrait avec confirmation. Chaque question a aussi une bulle, la même banque, un champ libre et ses commentaires déjà envoyés.
- Les deux moteurs acceptent `ajouterMessage(id, code, texte, genre, activiteId)` (dernier argument facultatif). Cartes récentes : 20 ; notes durables : 10 dernières par question dans `consigne.commentaires`. En ligne, carte et note sont écrites ensemble par transaction, sans changement des règles.
- L'élève voit la question dans la carte, « Y aller » si elle est accessible, et retrouve la note sous sa question après « J’ai compris ». En mode piloté, relire une question débloquée est possible ; le changement d'étape du professeur reprend la main. Lecture audio du message et bouton d'écoute sur chaque note.
- Vérification : `node --check` (JS et script intégré de la page élève) et `node direct/tests/commentaires.cjs` réussis. Tests sans réseau : stockage, confidentialité entre codes, limites 20/10, banque, fonctions de navigation, cartes et panneau avec DOM minimal ; adaptateur Firebase avec transaction simulée.
- **À vérifier dans un vrai navigateur avant publication** : rendu, clavier, défilement et parcours entre les deux onglets avec les élèves fictifs. L'environnement de cette intervention refuse le serveur HTTP local (`Operation not permitted`) et l'accès navigateur est indisponible : essai visuel et console non vérifiés. Aucune écriture Firebase, aucun commit ni push pendant cette intervention.
