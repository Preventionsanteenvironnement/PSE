// questions-m1.mjs — Mission 1 « J'équipe mon restaurant » (Brahim, 14/12/2026).
// Après chaque gros équipement installé, une question simple, du niveau CAP 1re année PSR : 3 réponses, une seule juste.
// Bonne réponse : 1 étoile. Mauvaise réponse : la bonne s'affiche, on ne perd rien.
// Chaque question reprend la règle déjà affichée dans « Avant d'ouvrir » (sources : voir ouverture.mjs). Textes à valider par Brahim.

export const QUESTIONS_M1 = [
  { point: 'froidpos', objet: 'Le réfrigérateur', q: 'À quelle température garde-t-on la plupart des aliments au froid ?', r: ['Entre 0 et + 4 °C', 'À + 10 °C', 'À − 18 °C'] },
  { point: 'mains', objet: 'Le lave-mains', q: 'Pourquoi le lave-mains s’ouvre avec le genou ou le pied ?', r: ['Pour ne pas salir le robinet avec les mains', 'Pour aller plus vite', 'Pour économiser l’eau'] },
  { point: 'plan', objet: 'La table de préparation', q: 'Quand nettoie-t-on la table de préparation ?', r: ['Avant et après chaque préparation', 'Une fois par semaine', 'Seulement quand elle paraît sale'] },
  { point: 'sec', objet: 'Le rangement de la réserve', q: 'Où range-t-on les denrées sèches (pâtes, riz, farine) ?', r: ['Sur l’étagère de la réserve', 'Par terre dans la cuisine', 'Dans la salle'] },
  { point: 'laver', objet: 'La plonge', q: 'Où lave-t-on la vaisselle sale ?', r: ['À la plonge', 'Sur la table de préparation', 'Dans le lave-mains de la cuisine'] },
  { point: 'cuire', objet: 'L’appareil de cuisson', q: 'L’appareil de cuisson ne marche plus. Que fais-tu ?', r: ['Je préviens mon responsable', 'Je le répare seul', 'Je continue à cuisiner'] },
  { point: 'pmr', objet: 'Les toilettes PMR', q: 'Les toilettes PMR, c’est pour qui ?', r: ['Les personnes à mobilité réduite (fauteuil, canne…)', 'Le personnel seulement', 'Les femmes seulement'] },
  { point: 'wcperso', objet: 'Les toilettes du personnel', q: 'Les toilettes du personnel peuvent-elles ouvrir directement sur la cuisine ?', r: ['Non, jamais', 'Oui, s’il y a un lave-mains à côté', 'Oui, si la porte reste fermée'] },
  { point: 'casiers', objet: 'L’armoire du vestiaire', q: 'À quoi sert l’armoire du vestiaire ?', r: ['Ranger ses vêtements de ville à part de la tenue de travail', 'Ranger les aliments', 'Ranger la vaisselle'] },
  { point: 'tri', objet: 'Le conteneur à biodéchets', q: 'Que met-on dans le conteneur à biodéchets ?', r: ['Les épluchures et les restes de repas', 'Le verre', 'Les cartons'] },
];
// La première réponse est la bonne ; l'ordre est mélangé à l'affichage.

// Note de la mission 1 sur 5 étoiles (Brahim, 14/12/2026).
// 1 : restaurant complet · 1 : tout bien placé à la 1re visite · 2 : questions (8 à 10 justes = 2, 5 à 7 = 1) · 1 : exercices réussis.
export const EXOS_POUR_ETOILE = 3; // exercices différents réussis (séances ou école du chef)
export function noteMission1(e, premiereVisite) {
  const rep = e.questionsM1 || {}, justes = QUESTIONS_M1.filter(x => rep[x.point]?.ok).length;
  const exos = Object.keys(e.exos || {}).length + Object.keys(e.ecole || {}).length;
  const d = { complet: 1, visite: premiereVisite ? 1 : 0, questions: justes >= 8 ? 2 : justes >= 5 ? 1 : 0, exos: exos >= EXOS_POUR_ETOILE ? 1 : 0, justes, nbExos: exos };
  return { ...d, total: d.complet + d.visite + d.questions + d.exos };
}
