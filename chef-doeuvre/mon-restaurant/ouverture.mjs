// ouverture.mjs — Scénario 1 « Ouvrir mon restaurant » (demande de Brahim, 13/12/2026).
// Au départ, le restaurant est vide. L'élève l'équipe pièce par pièce, embauche un commis de cuisine et un serveur,
// puis demande la visite d'inspection : l'inspecteur passe dans chaque pièce. L'ouverture n'est possible qu'avec son accord.
// Règle de Brahim : tout s'appuie sur les livres scolaires (sources indiquées). Textes proposés par Claude, à valider par Brahim.

import { FROID_POS, CUISSON, TABLES, CHAISES, tenueComplete, MURS } from './economie.mjs';
// Plaque de toilettes : validée dans la salle ou dans ses toilettes (Brahim, 16/12/2026 : on valide la pièce, jamais l'emplacement exact).
// Près de la porte (moins de 1,6 m) : sinon, simple conseil écrit.
function presPorte(objs, types, nomPorte) {
  const w = MURS.find(m => m.portes.some(p => p[2] === nomPorte)); if (!w) return false;
  const [a0, b0] = w.portes.find(p => p[2] === nomPorte), h = w.a[1] === w.b[1], c = (a0 + b0) / 2, x = h ? c : w.a[0], z = h ? w.a[1] : c;
  return objs.some(o => o.place && !o.panne && types.includes(o.type) && Math.hypot(o.x - x, o.z - z) < 1.6);
}

const places = (objs, piece, types) => objs.filter(o => o.place && !o.panne && (!piece || o.piece === piece) && types.includes(o.type));
const a = (objs, piece, types) => places(objs, piece, types).length > 0;

// Types d'objets reconnus par l'inspecteur
export const T = {
  sec: ['shelf', 'blue-cabinet', 'cabinet', 'open-cabinet'],
  decond: ['resto5-bac-deconditionnement', 'resto7-reception', 'resto28-zone-decartonnage'],
  froidPos: FROID_POS,
  froidNeg: ['freezer', 'resto7-froid-negatif', 'resto8-anime-froid-negatif'],
  thermo: ['resto20-thermometre-froid', 'recorder', 'resto7-enregistreur'],
  laveMains: ['handwash', 'resto3-lave-mains-genou', 'resto3-lave-mains-pedale'],
  savon: ['soap'], essuie: ['paper'],
  cuisson: CUISSON,
  hotte: ['hood', 'island-hood'],
  plan: ['table', 'island', 'island-hood'],
  poubelle: ['bin', 'bag-holder'],
  plonge: ['sink', 'double-sink'],
  laveVaisselle: ['dishwasher', 'resto8-anime-capot'],
  biodechets: ['resto3-conteneur-biodechets', 'sorting-table', 'resto7-tri-identifie', 'resto28-biodechets-vide', 'resto28-aire-tri'],
  wcClients: ['resto28-toilettes-clients', 'resto28-toilettes-pmr'],
  wcPmr: ['resto28-toilettes-pmr'],
  wcPersonnel: ['resto28-toilettes-personnel-sas'],
  // Plans du 16/12/2026 : vestiaires femmes et hommes, sas, légumerie, local poubelles, toilettes des clients séparées
  wcVestiaire: ['resto28-toilettes-clients', 'resto28-toilettes-pmr', 'resto28-toilettes-personnel-sas'],
  lavabo: ['resto28-lavabo-detecteur', 'handwash', 'resto3-lave-mains-genou', 'resto3-lave-mains-pedale'],
  legumerie: ['resto28-zone-legumerie'],
  plaqueF: ['resto28-wc-femmes'], plaqueH: ['resto28-wc-hommes'],
  casiers: ['locker', 'resto2-casiers', 'resto3-casier-1', 'resto3-casier-2'],
  collecte: ['resto28-ordures-vide', 'resto28-emballages-vide', 'resto28-verre-vide', 'resto28-biodechets-vide', 'resto28-huiles-vide'],
  lavagePoubelles: ['resto28-zone-lavage-poubelles'],
  ordures: ['resto28-ordures-vide', 'resto3-conteneur-ordures'],
  bioCour: ['resto28-biodechets-vide', 'resto3-conteneur-biodechets'],
  extincteur: ['extinguisher', 'resto3-extincteur-eau', 'resto3-extincteur-co2'],
  sortie: ['exit-sign'],
  secours: ['first-aid', 'resto3-pharmacie-ouverte', 'resto3-trousse-secours'],
  alarme: ['alarm', 'resto16-signal-alarme'],
  // Liste enrichie (Brahim, 15/12/2026 : « tu peux mettre plus, je veux qu'ils prennent vraiment le temps »)
  entretien: ['resto3-armoire-entretien', 'resto2-chariot-menage'],
  couverture: ['sec-couverture'],
  arret: ['emergency'],
  evacuation: ['resto4-plan-evacuation', 'resto3-evacuation'],
  emballages: ['resto28-emballages-vide', 'resto3-conteneur-emballages'],
  verre: ['resto28-verre-vide', 'resto3-conteneur-verre'],
  manteaux: ['resto1-porte-manteau', 'resto3-portant-clients'],
  desserte: ['bread-counter', 'resto3-console', 'resto15-brasserie-desserte', 'resto15-epure-desserte', 'resto15-the-desserte', 'resto15-console-couverts', 'resto3-bistrot-buffet', 'resto3-scandinave-buffet', 'resto3-industriel-buffet', 'resto3-mer-buffet', 'resto3-campagne-buffet', 'resto3-pop-buffet', 'resto3-self-buffet'],
  tables: TABLES, chaises: [...CHAISES, 'resto1-banquette'],
};

// Chaque point : obligatoire (sans lui, pas d'ouverture) ou « pour mieux faire ».
// magasin : où le trouver. source : le livre (page du PDF).
export const ZONES = [
  { id: 'reserve', nom: 'La réserve et la réception', emoji: '📦', piece: 'reserve', points: [
    { id: 'sec', titre: 'Ranger les denrées sèches', aide: 'Une étagère ou une armoire dans la réserve.', regle: 'Les denrées sont rangées dans un local propre, à l’abri de la lumière et de l’humidité.', obligatoire: true, magasin: 'rangement', source: 'Foucher, Sciences appliquées CAP, p. 37-39', test: o => a(o, 'reserve', T.sec) },
    { id: 'decond', titre: 'Déconditionner à la réception', aide: 'Un bac ou une zone de déconditionnement dans la réserve.', regle: 'À la réception, on retire les cartons et les cagettes avant de stocker : ils ne vont pas en cuisine (marche en avant).', obligatoire: true, magasin: 'rangement', source: 'Delagrave, Cuisine CAP, p. 117 et 120 ; Foucher, Sciences appliquées CAP, p. 37', test: o => a(o, 'reserve', T.decond) },
  ] },
  { id: 'legumerie', nom: 'La légumerie', emoji: '🥕', piece: 'legumerie', points: [
    { id: 'leg', titre: 'Laver et éplucher les légumes', aide: 'Le kit de légumerie, ou un évier et une table de travail, dans la légumerie.', regle: 'Les légumes sont lavés et épluchés à la légumerie, avant la cuisine : la terre n’entre pas en cuisine (marche en avant).', obligatoire: true, magasin: 'prepa', source: 'Delagrave, Cuisine CAP, p. 115-116 et 118', test: o => a(o, 'legumerie', T.legumerie) || (a(o, 'legumerie', T.plonge) && a(o, 'legumerie', T.plan)) },
    { id: 'poubleg', titre: 'Jeter les épluchures', aide: 'Une poubelle à pédale ou un conteneur à biodéchets dans la légumerie.', regle: 'Les épluchures partent vers le local poubelles par sa porte, sans traverser la cuisine.', obligatoire: true, magasin: 'hygiene', source: 'Delagrave, Cuisine CAP, p. 116 et 118', test: o => a(o, 'legumerie', [...T.poubelle, ...T.biodechets]) },
  ] },
  { id: 'vestiaire-f', nom: 'Le vestiaire des femmes', emoji: '🧥', piece: 'vestiaire-f', points: [
    { id: 'casiers', titre: 'Des casiers pour les femmes', aide: 'Une armoire-vestiaire ou des casiers dans le vestiaire des femmes.', regle: 'Le personnel range sa tenue de ville à part et met sa tenue de travail avant d’entrer en cuisine.', obligatoire: true, magasin: 'sanitaires', source: 'Delagrave, Cuisine CAP, p. 115-116 ; Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'vestiaire-f', T.casiers) },
    { id: 'wcperso', titre: 'Des toilettes dans le vestiaire des femmes', aide: 'Un ensemble de toilettes (magasin « Toilettes et vestiaires ») dans le vestiaire des femmes.', regle: 'Les toilettes du personnel sont dans le vestiaire : elles ne donnent jamais sur la cuisine.', obligatoire: true, magasin: 'sanitaires', source: 'Règlement (CE) 852/2004, annexe II ; Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'vestiaire-f', T.wcVestiaire) },
    { id: 'lavabof', titre: 'Se laver les mains au vestiaire (femmes)', aide: 'Un lavabo ou un lave-mains au mur du vestiaire des femmes.', regle: 'On se lave les mains en sortant des toilettes et après s’être changé.', obligatoire: true, magasin: 'sanitaires', source: 'Delagrave, Cuisine CAP, p. 116 et 121-124', test: o => a(o, 'vestiaire-f', T.lavabo) },
  ] },
  { id: 'vestiaire-h', nom: 'Le vestiaire des hommes', emoji: '🧥', piece: 'vestiaire-h', points: [
    { id: 'casiersh', titre: 'Des casiers pour les hommes', aide: 'Une armoire-vestiaire ou des casiers dans le vestiaire des hommes.', regle: 'Le personnel range sa tenue de ville à part et met sa tenue de travail avant d’entrer en cuisine.', obligatoire: true, magasin: 'sanitaires', source: 'Delagrave, Cuisine CAP, p. 115-116 ; Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'vestiaire-h', T.casiers) },
    { id: 'wcpersoh', titre: 'Des toilettes dans le vestiaire des hommes', aide: 'Un ensemble de toilettes (magasin « Toilettes et vestiaires ») dans le vestiaire des hommes.', regle: 'Les toilettes du personnel sont dans le vestiaire : elles ne donnent jamais sur la cuisine.', obligatoire: true, magasin: 'sanitaires', source: 'Règlement (CE) 852/2004, annexe II ; Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'vestiaire-h', T.wcVestiaire) },
    { id: 'lavaboh', titre: 'Se laver les mains au vestiaire (hommes)', aide: 'Un lavabo ou un lave-mains au mur du vestiaire des hommes.', regle: 'On se lave les mains en sortant des toilettes et après s’être changé.', obligatoire: true, magasin: 'sanitaires', source: 'Delagrave, Cuisine CAP, p. 116 et 121-124', test: o => a(o, 'vestiaire-h', T.lavabo) },
  ] },
  { id: 'sas', nom: 'Le sas d’hygiène', emoji: '🧼', piece: 'sas', points: [
    { id: 'sasmains', titre: 'Se laver les mains avant la cuisine', aide: 'Un lave-mains à commande non manuelle au mur du sas.', regle: 'Entre le vestiaire et la cuisine, on passe par le sas : on se lave les mains avant d’entrer en cuisine.', obligatoire: true, magasin: 'hygiene', source: 'Delagrave, Cuisine CAP, p. 116 et 121-124', test: o => a(o, 'sas', T.lavabo) },
  ] },
  { id: 'entretien', nom: 'Le local d’entretien', emoji: '🧴', piece: 'entretien', points: [
    { id: 'entretien', titre: 'Ranger les produits d’entretien à part', aide: 'Une armoire fermée de produits d’entretien ou le chariot de ménage dans le local d’entretien.', regle: 'Les produits d’entretien sont rangés dans un local à part, loin des denrées.', obligatoire: true, magasin: 'hygiene', source: 'Foucher, Sciences appliquées CAP, p. 25', test: o => a(o, 'entretien', T.entretien) },
  ] },
  { id: 'froid', nom: 'Le froid', emoji: '❄️', piece: 'cuisine', points: [
    { id: 'froidpos', titre: 'Garder les aliments au froid', aide: 'Une armoire froide positive dans la cuisine ou la réserve.', regle: 'Froid positif : entre 0 et + 4 °C pour la majorité des denrées.', obligatoire: true, magasin: 'froid', source: 'Delagrave, Cuisine CAP, p. 8 et 111', test: o => a(o, 'cuisine', T.froidPos) || a(o, 'reserve', T.froidPos) },
    { id: 'thermo', titre: 'Contrôler la température', aide: 'Un thermomètre d’enceinte ou un enregistreur.', regle: 'On relève la température deux fois par jour et on la note, avec son nom et l’heure.', obligatoire: false, magasin: 'froid', source: 'Foucher, Sciences appliquées CAP, p. 76', test: o => a(o, null, T.thermo) },
    { id: 'froidneg', titre: 'Conserver les surgelés', aide: 'Une armoire froide négative.', regle: 'Les surgelés se conservent à − 18 °C ; on ne recongèle jamais un produit décongelé.', obligatoire: true, magasin: 'froid', source: 'Foucher, Sciences appliquées CAP, p. 39 et 75', test: o => a(o, null, T.froidNeg) },
  ] },
  { id: 'cuisine', nom: 'La cuisine', emoji: '🔥', piece: 'cuisine', points: [
    { id: 'mains', titre: 'Se laver les mains', aide: 'Un lave-mains à commande non manuelle dans la cuisine.', regle: 'Lave-mains à commande non manuelle, savon, essuie-mains à usage unique : jamais le torchon.', obligatoire: true, magasin: 'hygiene', source: 'Delagrave, Cuisine CAP, p. 121-124', test: o => a(o, 'cuisine', T.laveMains) },
    { id: 'plan', titre: 'Préparer', aide: 'Une table de préparation dans la cuisine.', regle: 'Le plan de travail est nettoyé et désinfecté avant et après chaque préparation.', obligatoire: true, magasin: 'prepa', source: 'Delagrave, Cuisine CAP, p. 135', test: o => a(o, 'cuisine', T.plan) },
    { id: 'cuire', titre: 'Cuire', aide: 'Un appareil de cuisson dans la cuisine.', regle: 'Un appareil de cuisson en bon état ; on signale toute panne.', obligatoire: true, magasin: 'cuisson', source: 'Delagrave, Cuisine CAP, p. 110', test: o => a(o, 'cuisine', T.cuisson) },
    { id: 'poubcuis', titre: 'Jeter les déchets', aide: 'Une poubelle à pédale dans la cuisine.', regle: 'Poubelle à commande non manuelle, avec couvercle.', obligatoire: true, magasin: 'hygiene', source: 'Delagrave, Sciences appliquées Bac Pro, p. 190', test: o => a(o, 'cuisine', T.poubelle) },
    { id: 'hotte', titre: 'Évacuer les fumées', aide: 'Une hotte au-dessus des appareils de cuisson.', regle: 'La hotte évacue fumées et vapeurs ; ses filtres se nettoient régulièrement.', obligatoire: true, magasin: 'cuisson', source: 'Delagrave, Cuisine CAP, p. 110', test: o => a(o, 'cuisine', T.hotte) },
    { id: 'couverture', titre: 'Étouffer un feu de friture', aide: 'Une couverture anti-feu au mur de la cuisine (fournie).', regle: 'Un feu d’huile ne s’éteint jamais avec de l’eau : on l’étouffe avec la couverture anti-feu.', obligatoire: true, magasin: 'securite', source: 'Delagrave, Cuisine CAP, p. 79', test: o => a(o, 'cuisine', T.couverture) },
    { id: 'arret', titre: 'Couper le courant en urgence', aide: 'Un bouton « coup de poing » d’arrêt d’urgence au mur de la cuisine (fourni).', regle: 'En cas d’accident ou de feu, le coup de poing coupe l’électricité des appareils.', obligatoire: true, magasin: 'securite', source: 'Delagrave, Cuisine CAP, p. 79', test: o => a(o, 'cuisine', T.arret) },
  ] },
  { id: 'plonge', nom: 'La plonge et les déchets', emoji: '🫧', piece: 'plonge', points: [
    { id: 'laver', titre: 'Laver la vaisselle', aide: 'Un bac de plonge ou un lave-vaisselle dans la plonge.', regle: 'Pré-lavage, lavage, rinçage, séchage à l’air libre.', obligatoire: true, magasin: 'lavage', source: 'Delagrave, Sciences appliquées CAP, p. 31-32', test: o => a(o, 'plonge', [...T.plonge, ...T.laveVaisselle]) },
    { id: 'poubplonge', titre: 'Jeter les déchets à la plonge', aide: 'Une poubelle à pédale ou une table de tri dans la plonge.', regle: 'Poubelle à commande non manuelle, avec couvercle.', obligatoire: true, magasin: 'hygiene', source: 'Delagrave, Sciences appliquées Bac Pro, p. 190', test: o => a(o, 'plonge', [...T.poubelle, 'sorting-table', 'resto7-tri-identifie']) },
    { id: 'bio', titre: 'Trier les biodéchets', aide: 'Un conteneur ou une table de tri des biodéchets.', regle: 'Depuis le 1er janvier 2024, le tri des biodéchets est obligatoire.', obligatoire: true, magasin: 'hygiene', source: 'Delagrave, Cuisine CAP, p. 11', test: o => a(o, null, T.biodechets) },
    { id: 'lv', titre: 'Un lave-vaisselle', aide: 'Un lave-vaisselle dans la plonge.', regle: 'Le rinçage très chaud du lave-vaisselle aide à éliminer les microbes.', obligatoire: true, magasin: 'lavage', source: 'Nathan, Sciences appliquées CAP, p. 123-124', test: o => a(o, 'plonge', T.laveVaisselle) },
  ] },
  { id: 'poubelles', nom: 'Le local poubelles', emoji: '♻️', piece: 'poubelles', points: [
    { id: 'tri', titre: 'Trier les déchets dehors', aide: 'Dans le local poubelles : un conteneur pour les ordures et un pour les biodéchets (ou l’aire de tri).', regle: 'Les déchets de la plonge et de la légumerie vont au local poubelles par leur propre porte, sans traverser la cuisine ni la salle. Ils sont triés selon leur nature dans des conteneurs fermés.', obligatoire: true, magasin: 'hygiene', source: 'Delagrave, Cuisine CAP, p. 11, 115-116 ; Nathan, Sciences appliquées CAP, p. 88', test: o => a(o, 'poubelles', ['resto28-aire-tri']) || (a(o, 'poubelles', T.ordures) && a(o, 'poubelles', T.bioCour)) },
    { id: 'lavpoub', titre: 'Laver les poubelles', aide: 'Le kit de lavage des poubelles dans le local poubelles.', regle: 'Les poubelles et leur local sont nettoyés et désinfectés régulièrement.', obligatoire: true, magasin: 'hygiene', source: 'Nathan, Sciences appliquées CAP, p. 88', test: o => a(o, 'poubelles', T.lavagePoubelles) },
    { id: 'trisel', titre: 'Trier les emballages et le verre', aide: 'Dans le local poubelles : un conteneur pour les emballages et un pour le verre.', regle: 'Le tri sélectif : chaque déchet va dans son conteneur pour être recyclé.', obligatoire: true, magasin: 'hygiene', source: 'Foucher, Sciences appliquées CAP, p. 131', test: o => a(o, 'poubelles', ['resto28-aire-tri']) || (a(o, 'poubelles', T.emballages) && a(o, 'poubelles', T.verre)) },
  ] },
  { id: 'salle', nom: 'La salle', emoji: '🍽️', piece: 'salle', points: [
    { id: 'tables', titre: 'Accueillir les clients', aide: 'Au moins 4 tables et 8 places assises dans la salle.', regle: 'Les places assises ne dépassent pas la capacité d’accueil de la salle.', obligatoire: true, magasin: 'salle', source: 'Delagrave, Commercialisation et services CAP', test: o => places(o, 'salle', T.tables).length >= 4 && places(o, 'salle', T.chaises).length >= 8 },
    { id: 'manteaux', titre: 'Le vestiaire des clients', aide: 'Un porte-manteau ou un portant à cintres dans la salle, près de l’entrée.', regle: 'Le vestiaire des clients et la caisse sont près de l’entrée.', obligatoire: true, magasin: 'salle', source: 'Delagrave, Commercialisation et services CAP, p. 110', test: o => a(o, 'salle', T.manteaux) },
    { id: 'desserte', titre: 'Une desserte pour le service', aide: 'Une console, une desserte ou un buffet de service dans la salle.', regle: 'Le mobilier de service (console, guéridon, desserte) range le matériel de mise en place près des tables.', obligatoire: true, magasin: 'salle', source: 'Delagrave, Commercialisation et services CAP, p. 114', test: o => a(o, 'salle', T.desserte) },
  ] },
  { id: 'wc-f', nom: 'Les toilettes des femmes', emoji: '🚺', piece: 'wc-f', points: [
    { id: 'pmr', titre: 'Des toilettes accessibles pour les femmes', aide: 'L’ensemble « Toilettes PMR » dans les toilettes des femmes.', regle: 'Les toilettes des femmes et des hommes sont séparées. Le restaurant reçoit du public : chaque côté est accessible aux personnes en fauteuil roulant (barre d’appui, place pour tourner, lavabo à bonne hauteur).', obligatoire: true, magasin: 'sanitaires', source: 'Delagrave, Gestion appliquée CAP, p. 29 ; Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'wc-f', T.wcPmr) },
    { id: 'plaquef', titre: 'La plaque « Femmes »', aide: 'La plaque « WC Femmes » au mur, juste à côté de la porte des toilettes des femmes.', regle: 'Chaque porte de toilettes porte son pictogramme : les clients trouvent tout de suite le bon côté.', obligatoire: true, magasin: 'sanitaires', source: 'Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'salle', T.plaqueF) || a(o, 'wc-f', T.plaqueF), conseil: o => presPorte(o, T.plaqueF, 'Porte des toilettes des femmes') ? '' : 'Conseil : mets-la juste à côté de la porte des toilettes des femmes.' },
  ] },
  { id: 'wc-h', nom: 'Les toilettes des hommes', emoji: '🚹', piece: 'wc-h', points: [
    { id: 'pmrh', titre: 'Des toilettes accessibles pour les hommes', aide: 'L’ensemble « Toilettes PMR » dans les toilettes des hommes.', regle: 'Les toilettes des femmes et des hommes sont séparées. Le restaurant reçoit du public : chaque côté est accessible aux personnes en fauteuil roulant (barre d’appui, place pour tourner, lavabo à bonne hauteur).', obligatoire: true, magasin: 'sanitaires', source: 'Delagrave, Gestion appliquée CAP, p. 29 ; Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'wc-h', T.wcPmr) },
    { id: 'plaqueh', titre: 'La plaque « Hommes »', aide: 'La plaque « WC Hommes » au mur, juste à côté de la porte des toilettes des hommes.', regle: 'Chaque porte de toilettes porte son pictogramme : les clients trouvent tout de suite le bon côté.', obligatoire: true, magasin: 'sanitaires', source: 'Foucher, Sciences appliquées CAP, p. 24', test: o => a(o, 'salle', T.plaqueH) || a(o, 'wc-h', T.plaqueH), conseil: o => presPorte(o, T.plaqueH, 'Porte des toilettes des hommes') ? '' : 'Conseil : mets-la juste à côté de la porte des toilettes des hommes.' },
  ] },
  { id: 'securite', nom: 'La sécurité', emoji: '🧯', piece: 'salle', gratuit: true, points: [
    { id: 'extincteur', titre: 'Un extincteur', aide: 'Un extincteur dans le restaurant (il est fourni).', regle: 'Un extincteur à moins de 15 m de chaque poste, vérifié tous les ans.', obligatoire: true, magasin: 'securite', source: 'Delagrave, Cuisine CAP, p. 82', test: o => a(o, null, T.extincteur) },
    { id: 'sortie', titre: 'Signaler la sortie', aide: 'Un bloc lumineux « sortie » dans la salle (il est fourni).', regle: 'Les sorties sont signalées et jamais encombrées.', obligatoire: true, magasin: 'securite', source: 'Delagrave, Les Parcours Pros PSE CAP, p. 142', test: o => a(o, 'salle', T.sortie) },
    { id: 'secours', titre: 'Soigner une petite blessure', aide: 'Une armoire à pharmacie ou une trousse de secours (fournie).', regle: 'La boîte à pharmacie contient de quoi donner les premiers soins et la liste des numéros d’urgence.', obligatoire: true, magasin: 'securite', source: 'Delagrave, Cuisine CAP, p. 84', test: o => a(o, null, T.secours) },
    { id: 'alarme', titre: 'Donner l’alarme', aide: 'Un déclencheur manuel d’alarme (fourni).', regle: 'En cas d’incendie, on donne l’alarme puis on évacue.', obligatoire: true, magasin: 'securite', source: 'Delagrave, Les Parcours Pros PSE CAP, p. 142', test: o => a(o, null, T.alarme) },
    { id: 'evacuation', titre: 'Le plan d’évacuation', aide: 'Un plan d’évacuation au mur de la salle, près de l’entrée (fourni).', regle: 'Le plan d’évacuation montre l’itinéraire de sortie et l’emplacement de l’alarme et des extincteurs.', obligatoire: true, magasin: 'securite', source: 'Delagrave, Cuisine CAP, p. 81', test: o => a(o, 'salle', T.evacuation) },
  ] },
];

// Mission 2 (Brahim, 14/12/2026) : l'équipe (tenue, recrutement). Elle n'est plus dans la visite de la mission 1,
// mais le restaurant n'ouvre qu'avec elle.
export const ZONE_EQUIPE =
  { id: 'equipe', nom: 'L’équipe', emoji: '👩‍🍳', piece: 'cuisine', points: [
    { id: 'tenue', titre: 'La tenue du cuisinier', aide: 'Cheveux couverts, veste, pantalon, tablier, chaussures de travail (« Mon équipe »).', regle: 'L’employeur fournit les vêtements de travail et les équipements de protection individuelle.', obligatoire: true, action: 'equipe', source: 'Delagrave, Les Parcours Pros PSE CAP', test: (o, e) => tenueComplete(e?.equipe?.chef?.tenue) },
    { id: 'commis', titre: 'Embaucher un commis de cuisine', aide: '« Mon équipe » → Recruter.', regle: 'L’employeur équipe ses salariés, les forme à la sécurité et les accueille à leur poste.', obligatoire: true, action: 'equipe', source: 'Foucher, Les Nouveaux Cahiers PSE CAP, p. 98-100', test: (o, e) => (e?.salaries || []).some(s => s.poste === 'commis') },
    { id: 'serveur', titre: 'Embaucher un serveur ou une serveuse', aide: '« Mon équipe » → Recruter.', regle: 'L’employeur équipe ses salariés, les forme à la sécurité et les accueille à leur poste.', obligatoire: true, action: 'equipe', source: 'Foucher, Les Nouveaux Cahiers PSE CAP, p. 98-100', test: (o, e) => (e?.salaries || []).some(s => s.poste === 'serveur2') },
  ] };
export const equipePrete = e => ZONE_EQUIPE.points.every(p => p.test(e?.objets || [], e));

// Ce qui arrivera avec les prochains objets (toilettes, vestiaires) : affiché, pas encore exigé.
export const BIENTOT = [];

export function bilan(objs, e) {
  const res = ZONES.map(z => ({ z, pts: z.points.map(p => ({ p, ok: !!p.test(objs, e) })) }));
  const manquent = res.flatMap(r => r.pts.filter(x => x.p.obligatoire && !x.ok).map(x => ({ ...x, z: r.z })));
  const total = res.reduce((n, r) => n + r.pts.filter(x => x.p.obligatoire).length, 0);
  return { res, manquent, total, faits: total - manquent.length };
}
// Une validation faite avec l'ancienne liste (14 points) reste valable (ouverture.ancienne, posé au chargement).
export const m1Validee = e => !!e?.ouverture?.autorisee && (!!e.ouverture.ancienne || bilan(e.objets || [], e).manquent.length === 0);
export const autorise = e => m1Validee(e) && equipePrete(e);
