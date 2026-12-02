/* Propositions pour l'écoute continue (élève aveugle) — CAP C2 « Les enjeux de la santé et sécurité au travail ».
   Une entrée par case à écrire du cours : l'élève entend les propositions, choisit avec les flèches, valide avec Entrée.
   « bonne » = numéro de la bonne proposition (0 = A, 1 = B, 2 = C). « dit » (facultatif) = ce qui est annoncé avant les propositions.
   Les bonnes réponses reprennent le corrigé du cours. */
window.ECOUTE_PROPOSITIONS = {
  /* Séance 1 — Question 1.1 : tableau de la situation */
  'q-c2cap_q11-t1-1': { dit: 'Qui ?', options: ['Un collègue d’Enzo, chef de chantier.', 'Enzo, 23 ans, aide-maçon depuis trois mois.', 'Le médecin qui constate l’entorse.'], bonne: 1 },
  'q-c2cap_q11-t2-1': { dit: 'Quoi ?', options: ['Une chute : il se tord la cheville.', 'Une coupure à la main avec un outil.', 'Un malaise à cause de la chaleur.'], bonne: 0 },
  'q-c2cap_q11-t3-1': { dit: 'Où ?', options: ['Dans le dépôt de l’entreprise, en rangeant le matériel.', 'Sur la route, en allant au travail.', 'Sur un chantier de l’entreprise de construction.'], bonne: 2 },
  'q-c2cap_q11-t4-1': { dit: 'Quand ?', options: ['Mardi, vers 10 heures, pendant son travail.', 'Dimanche, pendant un match de football.', 'Le soir, en rentrant chez lui.'], bonne: 0 },
  'q-c2cap_q11-t5-1': { dit: 'Comment ?', options: ['Il tombe d’une échelle en réparant un toit.', 'Il glisse sur une planche mouillée en portant un sac de ciment de 25 kilos.', 'Il est heurté par un engin du chantier.'], bonne: 1 },
  'q-c2cap_q11-t6-1': { dit: 'Quelles conséquences ?', options: ['Une fracture et trois mois d’arrêt de travail.', 'Aucune blessure : il reprend le travail tout de suite.', 'Une entorse et dix jours d’arrêt de travail.'], bonne: 2 },

  /* Question 2.1 */
  'q-c2cap_q21-r0': { dit: 'Le nombre d’accidents du travail en 2024.', options: ['94 654 accidents du travail.', '549 614 accidents du travail.', '50 598 accidents du travail.'], bonne: 1 },
  'q-c2cap_q21-r1': { dit: 'Le nombre de maladies professionnelles en 2024.', options: ['50 598 maladies professionnelles.', '764 maladies professionnelles.', '549 614 maladies professionnelles.'], bonne: 0 },
  /* Question 2.2 */
  'q-c2cap_q22-r0': { dit: 'La première cause, la plus fréquente.', options: ['Le bruit.', 'Les produits chimiques.', 'Les manutentions manuelles.'], bonne: 2 },
  'q-c2cap_q22-r1': { dit: 'La deuxième cause.', options: ['Les chutes de plain-pied et de hauteur.', 'Le travail sur écran.', 'Les risques routiers.'], bonne: 0 },
  /* Question 3.2 */
  'q-c2cap_q32-r0': { options: ['La prévention ne sert à rien à l’entreprise : seule l’Assurance Maladie paie.', 'Moins d’accidents, c’est moins de salariés absents à remplacer, un travail mieux organisé et moins de coûts pour l’entreprise.', 'La prévention sert surtout à produire plus vite, même sans protections.'], bonne: 1 },
  /* Question 4.1 */
  'q-c2cap_q41-r0': { options: ['Conséquence humaine : une entorse de la cheville, avec de la douleur. Conséquence socio-économique : dix jours d’absence ; l’entreprise doit le remplacer sur le chantier.', 'Conséquence humaine : dix jours d’absence. Conséquence socio-économique : une entorse de la cheville.', 'Conséquence humaine : une perte de salaire. Conséquence socio-économique : de la douleur.'], bonne: 0 },

  /* Séance 2 — Question 2.1 */
  'q-c2cap_q61-r0': { options: ['Son mal de dos vient d’une chute soudaine pendant un déménagement.', 'Son mal de dos est arrivé sur le trajet entre son domicile et son travail.', 'Son mal de dos ne vient pas d’un événement soudain : il est dû au port répété de charges lourdes pendant des années, une exposition chronique.'], bonne: 2 },
  /* Question 2.2 : tableau du déménageur */
  'q-c2cap_q62-t1-1': { dit: 'La maladie, dans le cas du déménageur.', options: ['Une entorse de la cheville : elle n’est pas inscrite au tableau.', 'Une sciatique par hernie discale : elle est inscrite au tableau.', 'Une fracture du bras : elle n’est pas inscrite au tableau.'], bonne: 1 },
  'q-c2cap_q62-t1-2': { dit: 'La maladie : condition remplie ou non remplie ?', options: ['Remplie.', 'Non remplie.'], bonne: 0 },
  'q-c2cap_q62-t2-1': { dit: 'Les travaux, dans le cas du déménageur.', options: ['Le port de charges lourdes dans le déménagement : ces travaux sont inscrits au tableau.', 'Le travail sur écran dans un bureau : ces travaux ne sont pas inscrits au tableau.', 'La conduite du camion seulement : ces travaux ne sont pas inscrits au tableau.'], bonne: 0 },
  'q-c2cap_q62-t2-2': { dit: 'Les travaux : condition remplie ou non remplie ?', options: ['Non remplie.', 'Remplie.'], bonne: 1 },
  'q-c2cap_q62-t3-1': { dit: 'La durée d’exposition, dans le cas du déménageur.', options: ['Deux ans, soit moins de 5 ans.', 'Six mois, soit moins de 5 ans.', 'Douze ans, soit plus de 5 ans.'], bonne: 2 },
  'q-c2cap_q62-t3-2': { dit: 'La durée d’exposition : condition remplie ou non remplie ?', options: ['Remplie.', 'Non remplie.'], bonne: 0 },
  /* Question 3.1 : tableau de la chute d'Enzo */
  'q-c2cap_q71-t1-1': { dit: 'La victime est salariée. Dans la situation d’Enzo :', options: ['Enzo est un client de l’entreprise.', 'Enzo est aide-maçon dans une entreprise de construction.', 'Enzo travaille à son compte, sans employeur.'], bonne: 1 },
  'q-c2cap_q71-t2-1': { dit: 'L’événement est soudain. Dans la situation d’Enzo :', options: ['Il glisse et tombe.', 'Il a mal au dos depuis plusieurs années.', 'Il est fatigué après plusieurs semaines de travail.'], bonne: 0 },
  'q-c2cap_q71-t3-1': { dit: 'L’événement arrive par le fait ou à l’occasion du travail. Dans la situation d’Enzo :', options: ['Chez lui, le week-end, en bricolant.', 'Pendant un match de football, le dimanche.', 'Sur le chantier, pendant son travail, en portant un sac de ciment.'], bonne: 2 },
  'q-c2cap_q71-t4-1': { dit: 'L’événement provoque une lésion. Dans la situation d’Enzo :', options: ['Aucune blessure.', 'Une entorse de la cheville.', 'Un retard sur le chantier.'], bonne: 1 },

  /* Séance 3 — Question 2.1 */
  'q-c2cap_q91-r0': { dit: 'Premier élément de la formation à la sécurité.', options: ['Les risques de son poste.', 'Les horaires d’ouverture du magasin.', 'Le montant de son salaire.'], bonne: 0 },
  'q-c2cap_q91-r1': { dit: 'Deuxième élément de la formation à la sécurité.', options: ['Les dates de congé de l’équipe.', 'Les consignes de sécurité.', 'Le nom des clients.'], bonne: 1 },
  'q-c2cap_q91-r2': { dit: 'Troisième élément de la formation à la sécurité.', options: ['La place de parking réservée.', 'Le menu de la cantine.', 'Les équipements de protection.'], bonne: 2 },
  /* Question 2.3 */
  'q-c2cap_q93-r0': { options: ['La formation à la sécurité sert seulement à connaître ses horaires de travail.', 'Formé, le nouvel embauché connaît les risques de son poste et les consignes : il les applique et risque moins d’avoir un accident.', 'Formé, le nouvel embauché travaille plus vite, donc il n’a plus besoin de protections.'], bonne: 1 },
  /* Question 3.1 : tableau des démarches */
  'q-c2cap_q101-t1-1': { dit: 'Le salarié : que fait-il ?', options: ['Il informe son employeur.', 'Il déclare lui-même l’accident à la mairie.', 'Il attend la fin de son arrêt pour en parler.'], bonne: 0 },
  'q-c2cap_q101-t1-2': { dit: 'Le salarié : dans quel délai ?', options: ['Dans le mois qui suit.', 'Dans la journée, au plus tard dans les 24 heures.', 'Dans l’année qui suit.'], bonne: 1 },
  'q-c2cap_q101-t2-1': { dit: 'L’employeur : que fait-il ?', options: ['Il paie lui-même tous les soins.', 'Il renvoie le salarié.', 'Il déclare l’accident à la CPAM.'], bonne: 2 },
  'q-c2cap_q101-t2-2': { dit: 'L’employeur : dans quel délai ?', options: ['Dans les 48 heures, sans compter les dimanches et les jours fériés.', 'Dans les 15 jours.', 'Dans les 6 mois.'], bonne: 0 },
  /* Question 4.1 */
  'q-c2cap_q111-r0': { options: ['60 fois 10 égale 600 euros.', '60 fois 60 pour cent égale 36 euros par jour ; 36 fois 10 égale 360 euros.', '60 fois 80 pour cent égale 48 euros par jour ; 48 fois 10 égale 480 euros.'], ecrit: ['60 × 10 = 600 €.', 'Calcul : 60 × 60 % = 36 € par jour ; 36 × 10 = 360 €. Résultat : 360 €.', '60 × 80 % = 48 € par jour ; 48 × 10 = 480 €.'], bonne: 1 },
  /* Question 5.1 */
  'q-c2cap_q121-r0': { options: ['Prévenir l’employeur ne sert à rien : Enzo paiera ses soins lui-même.', 'Prévenir l’employeur permet seulement à Enzo de changer de chantier.', 'Prévenu rapidement, l’employeur déclare l’accident à la CPAM sous 48 heures et remet la feuille d’accident : les soins sont pris en charge à 100 % et Enzo reçoit des indemnités journalières.'], bonne: 2 },
  /* Question 6.1 */
  'q-c2cap_q122-r0': { dit: 'Première action de l’employeur.', options: ['Informer Enzo des risques et des consignes du chantier.', 'Demander à Enzo de porter les sacs plus vite.', 'Supprimer les pauses sur le chantier.'], bonne: 0 },
  'q-c2cap_q122-r1': { dit: 'Deuxième action de l’employeur.', options: ['Laisser Enzo travailler seul, sans consignes.', 'Lui demander de porter deux sacs à la fois.', 'Lui assurer une formation pratique à la sécurité de son poste.'], bonne: 2 },
  /* Auto-évaluations (un mot à trouver) */
  'ae-c2cap_autoeval1-3': { options: ['humain', 'socio-économique', 'médical'], bonne: 1 },
  'ae-c2cap_autoeval1-4': { options: ['statistiques', 'indemnités', 'consignes'], bonne: 0 },
  'ae-c2cap_autoeval2-3': { options: ['maladie', 'rente', 'lésion'], bonne: 2 },
  'ae-c2cap_autoeval2-4': { options: ['professionnelle', 'contagieuse', 'passagère'], bonne: 0 },
  'ae-c2cap_autoeval3-3': { options: ['48', '24', '72'], ecrit: ['48', '24', '72'], bonne: 1 },
  'ae-c2cap_autoeval3-4': { options: ['familiales', 'journalières', 'de chômage'], bonne: 1 },
  /* Bilan du cours */
  'bilan-1': { options: ['socio-économiques', 'financiers', 'humains'], bonne: 2 },
  'bilan-4': { options: ['une lésion', 'une rente', 'une indemnité'], ecrit: ['lésion', 'rente', 'indemnité'], bonne: 0 },
  'bilan-7': { options: ['soudaine', 'chronique', 'rapide'], bonne: 1 },
  'bilan-10': { options: ['48 heures', '12 heures', '24 heures'], ecrit: ['48', '12', '24'], bonne: 2 }
};
