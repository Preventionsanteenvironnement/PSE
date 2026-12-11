import * as T from 'three';
import {makeEquipment} from '../models.mjs';import {BY_ID} from '../catalogue.mjs';import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';import {creerUstensile11,rangerUstensile11} from '../restaurant11/rangements.mjs';import {installerCommandes13} from './modeles.mjs';
// No new catalogue IDs for already delivered models. Runtime opt-in adapter only.
export const OFFRE_13=[
 {demande:'Tour réfrigéré / tour pâtissière',id:'resto3-tour-patissiere',partie:'A',marche:true},
 {demande:'Chariot à échelle avec plaques',id:'resto11-chariot-plaques',partie:'A',presentation:'garni'},
 {demande:'Vitrine à pâtisseries',id:'resto2-vitrine-desserts',partie:'A',marche:true},
 {demande:'Présentoir à étages',id:'resto3-gateaux-etages',partie:'A'},
 {demande:'Présentoir à cloche',id:'resto1-desserts',partie:'A'},
 {demande:'Tarte entière dressée',id:'resto5-plat-tarte-pommes',partie:'A'},
 {demande:'Baguette dressée sur planche',id:'resto5-pain-baguette',partie:'A'},
 {demande:'Cellule de refroidissement',id:'blast-chiller',partie:'B',marche:true},
 {demande:'Sauteuse basculante',id:'resto3-sauteuse-basculante',partie:'B',marche:true,vapeur:true},
 {demande:'Four mixte',id:'oven',partie:'B',marche:true},
 {demande:'Cuiseur vapeur',id:'resto3-cuiseur-vapeur',partie:'B',marche:true,vapeur:true},
 {demande:'Cutter à cuve et couvercle',id:'mach-robot',partie:'B',marche:true},
 {demande:'Éplucheuse',id:'peeler',partie:'B',marche:true},
 {demande:'Essoreuse manuelle',id:'resto3-essoreuse',partie:'B',marche:false,note:'Appareil manuel conservé sans faux voyant moteur.'},
 {demande:'Trancheuse avec protecteur et poussoir représentés',id:'mach-trancheuse',partie:'B',marche:true},
 {demande:'Fontaine à eau',id:'resto2-fontaine-eau',partie:'B',marche:true},
 {demande:'Machine à café professionnelle',id:'coffee',partie:'B',marche:true},
 {demande:'Bain-marie',id:'resto9-bain-marie',partie:'B',marche:true,vapeur:true},
 {demande:'Distributeur / chauffe-assiettes à deux puits',id:'resto9-assiettes-chaud',partie:'B',marche:true},
 {demande:'Lave-batterie',id:'resto3-lave-batterie',partie:'B',marche:true},
 {demande:'Centrale de dilution existante',id:'dilution',partie:'B',marche:true},
 {demande:'Batteur de comptoir protégé (distinct du nouveau sur pied)',id:'mach-batteur',partie:'A',marche:true}
];
export const REEMPLOIS_13=OFFRE_13.map(x=>x.id);
export function creerReemploi13(id,H){const entry=OFFRE_13.find(x=>x.id===id);if(!entry)throw Error('Réemploi13 inconnu');let g=entry.presentation==='garni'?creerUstensile11(id):makeEquipment(BY_ID[id],H||helpersNeutres());if(entry.presentation==='garni'){for(const slot of [0,2,4,6,8])rangerUstensile11(g,creerUstensile11(slot===6?'resto11-grille-patisserie':'resto11-plaque-patisserie'),{slot});}const original=g;g=new T.Group();g.add(original);Object.assign(g.userData,original.userData);g.name=BY_ID[id].name;Object.assign(g.userData,{catalogueId:id,placement:BY_ID[id].placement||'sol',proprete:'propre'});installerCommandes13(g,{running:!!entry.marche,vapor:!!entry.vapeur});return g;}
