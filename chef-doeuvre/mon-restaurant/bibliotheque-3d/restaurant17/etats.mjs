import {ALIMENTS,PLATS,ANCIENS,OEUFS,BASES,idDressage} from './donnees.mjs';
import {RESTAURANT_MAGASINS_17 as C17} from './catalogue.mjs';
import {creerRestaurant17} from './modeles.mjs';
import {creerRestaurant5} from '../restaurant5/modeles.mjs';
import {creerRestaurant9} from '../restaurant9/modeles.mjs';
import {creerRestaurant13} from '../restaurant13/modeles.mjs';
import {vegetal} from '../restaurant12/denrees.mjs';
import {oeufEntierMarque} from './oeufs.mjs';
import {center} from './volumes.mjs';
const normalize=v=>typeof v==='string'?v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').trim().replace(/[ _]+/g,'-'):'';
const ALIASES={entiere:'entier',entiers:'entier',entieres:'entier',epluchee:'epluche',lavee:'lave',cisele:'ciseler',ciselee:'ciseler',emince:'emincer',eminces:'emincer',rotie:'roti',sautee:'saute',frite:'frit',grillee:'grille',pochee:'poche','cuit-vapeur':'vapeur',brulee:'brule',avariee:'avarie','avarie/moisi':'moisi',filmee:'filme','contenant-filme':'filme'};
function foodOf(id){if(typeof id!=='string')throw Error('Identifiant d’aliment requis');const direct=ALIMENTS.find(a=>a.id===id);if(direct)return direct;const old=ANCIENS.find(s=>s.id===id),spec=C17.find(s=>s.id===id);const food=spec?.aliment||old?.food||old?.produce||id.replace(/^resto12-cagette-/,'');const a=ALIMENTS.find(a=>a.id===food);if(!a)throw Error('Aliment absent de la matrice17 : '+id);return a;}
export function listeEtatsAliment(id){return [...foodOf(id).etats];}
export function referenceEtatAliment(id,etat){const a=foodOf(id);let e=normalize(etat);e=ALIASES[e]||e;if(e==='cuit')e=a.cuissons[0];if(!a.etats.includes(e))throw Error('État non proposé pour '+a.nom+' : '+etat+'. Voir listeEtatsAliment(id).');return {aliment:a.id,etat:e,type:a.reemplois[e]||'resto17-'+a.id+'-'+e,detail:e==='entier'&&a.reemplois[e].startsWith('resto12-')};}
export function etatAliment(id,etat){const r=referenceEtatAliment(id,etat);let g;if(r.detail){g=center(vegetal(r.aliment));Object.assign(g.userData,{catalogueId:r.type,placement:'table',defaultY:0});}else if(r.type.startsWith('resto5-'))g=creerRestaurant5(ANCIENS.find(s=>s.id===r.type));else g=creerRestaurant17(C17.find(s=>s.id===r.type));g.userData.representation17=r;return g;}
export function referenceDressage(id,qualite='soigne'){const p=PLATS.find(p=>p.id===id||p.spec.dish===id);const q=normalize(qualite);if(!p||!['soigne','correct','rate'].includes(q))throw Error('Plat ou qualité inconnus');return {plat:p.id,qualite:q,type:q==='soigne'?p.id:idDressage(p.id,q)};}
export function dresserPlat(id,qualite='soigne'){const r=referenceDressage(id,qualite);if(r.qualite!=='soigne')return creerRestaurant17(C17.find(s=>s.id===r.type));const p=PLATS.find(p=>p.id===r.plat),g=p.lot===5?creerRestaurant5(p.spec):p.lot===9?creerRestaurant9(p.spec):creerRestaurant13(p.spec);return g;}
export const ETATS_OEUFS={entier:'resto5-oeuf-entier',casse:'resto5-oeuf-casse-bol',omelette:'resto5-plat-omelette',...Object.fromEntries(OEUFS.map(([id])=>[id,'resto17-'+id]))};
export function creerOeuf17(etat){const e=normalize(etat),id=ETATS_OEUFS[e];if(!id)throw Error('État d’œuf inconnu');if(e==='entier'){const g=center(oeufEntierMarque());Object.assign(g.userData,{catalogueId:id,placement:'table',defaultY:0});return g;}if(id.startsWith('resto5-'))return creerRestaurant5(ANCIENS.find(s=>s.id===id));return creerRestaurant17(C17.find(s=>s.id===id));}
export function preparationBase(id){if(id==='pate-crepes-cuite')return creerRestaurant5(ANCIENS.find(s=>s.id==='resto5-plat-crepes'));const s=C17.find(s=>s.id==='resto17-'+id&&s.kind==='base');if(!s)throw Error('Base inconnue');return creerRestaurant17(s);}
// Manifestes de données simples. Garder hors de la scène v3 les présentations au détail
// et les états de commandes ; ne jamais sérialiser le userData complet.
export const MATRICE_ETATS=ALIMENTS.map(a=>({aliment:a.id,nom:a.nom,note:a.note,etats:a.etats.map(e=>referenceEtatAliment(a.id,e))}));
