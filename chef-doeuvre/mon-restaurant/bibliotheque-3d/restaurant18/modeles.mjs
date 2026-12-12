import {SCENES} from './donnees.mjs';import {travail} from './travaux.mjs';import {danger} from './dangers.mjs';import {journee,client} from './journee-clients.mjs';import {creerDetail18} from './details.mjs';import {clamp} from './commun.mjs';
export function creerScene18(id,options={}){if(Object.keys(options).length)throw Error('Options18 inconnues : le jeu pilote uniquement jouer(k).');const s=SCENES.find(s=>s.id===id||s.key===id);if(!s)throw Error('Scène18 inconnue '+id);return s.part==='A'?travail(s):s.part==='B'?danger(s):s.part==='C'?journee(s):client(s);}
export function creerRestaurant18(s){return s.kind==='scene'?creerScene18(s.id):creerDetail18(s);}
export function lireEtat18(g){if(!g?.jouer)throw Error('Assemblage18 requis');return {version:1,id:g.userData.catalogueId,k:g.userData.k};}
export function appliquerEtat18(g,e){if(!e||Object.keys(e).sort().join()!=='id,k,version'||e.version!==1||e.id!==g?.userData.catalogueId||!Number.isFinite(e.k)||e.k<0||e.k>1)throw Error('État18 invalide');g.jouer(e.k);return g;}
// Géométries d’instance seulement. Les matériaux/textures des anciens lots sont partagés.
export function libererScene18(g){const geo=new Set();g.traverse(o=>{if(o.geometry)geo.add(o.geometry);});geo.forEach(v=>v.dispose());g.removeFromParent();}
