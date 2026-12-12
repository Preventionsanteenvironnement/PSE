import {creerMateriel16} from './materiels.mjs';
import {creerComparaison16} from './etats.mjs';
export function creerRestaurant16(s){return s.kind==='state'?creerComparaison16(s):creerMateriel16(s);}
export function lireEtat16(g){const u=g.userData;return {type:u.type,...(u.corriger?{corrige:u.corrige}:{}),...(u.ouvrir?{ouverture:u.ouverture}:{}),...(u.allumer?{allume:u.allume}:{})};}
export function appliquerEtat16(g,e){
 const init=lireEtat16(g),keys=Object.keys(init);if(!e||Object.keys(e).length!==keys.length||keys.some(k=>!Object.hasOwn(e,k))||e.type!==init.type)throw Error('État16 invalide');
 if('corrige'in e&&typeof e.corrige!=='boolean')throw Error('Correction invalide');
 if('allume'in e&&typeof e.allume!=='boolean')throw Error('Éclairage invalide');
 if('ouverture'in e&&(!Number.isFinite(e.ouverture)||e.ouverture<0||e.ouverture>1))throw Error('Ouverture invalide');
 if('corrige'in e)g.userData.corriger(e.corrige);if('ouverture'in e)g.userData.ouvrir(e.ouverture);if('allume'in e)g.userData.allumer(e.allume);
}
