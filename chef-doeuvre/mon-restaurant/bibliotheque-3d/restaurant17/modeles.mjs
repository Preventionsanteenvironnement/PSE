import {T,center,fuse,clamp,alleger} from './volumes.mjs';
import {ALIMENTS} from './donnees.mjs';
import {surPlanche} from './aliments.mjs';
import {oeufBrut} from './oeufs.mjs';
import {basesBrut,detailsBrut} from './preparations.mjs';
import {platBrut,accessoireBrut} from './dressage.mjs';
export function construireBrut17(s){
 if(s.kind==='aliment'){const a=ALIMENTS.find(a=>a.id===s.aliment);if(!a||!a.etats.includes(s.etat))throw Error('État alimentaire invalide');return {g:surPlanche(a,s.etat),c:{}};}
 if(s.kind==='oeuf')return {g:oeufBrut(s.variante),c:{}};
 if(s.kind==='base')return basesBrut(s.variante);
 if(s.kind==='dressage')return {g:platBrut(s.plat,s.qualite),c:{}};
 if(s.kind==='accessoire')return {g:accessoireBrut(s.variante),c:{}};
 if(s.kind==='detail')return {g:detailsBrut(s.variante),c:{}};
 throw Error('Modèle17 inconnu '+s.id);
}
export function creerRestaurant17(s){
 const {g:raw,c}=construireBrut17(s);alleger(raw);if(!Object.keys(c).length)fuse(raw);else {const dynamic=new Set(['pâte qui pousse','bulles','fumée dangereuse']),fixed=new T.Group();for(const q of [...raw.children])if(!dynamic.has(q.name))fixed.add(q);raw.add(fixed);fuse(fixed);}
 const g=center(raw);g.name=s.name;Object.assign(g.userData,{catalogueId:s.id,placement:s.placement,defaultY:s.defaultY,finish:s.finish,etat17:{version:1,type:s.id}});
 for(const [name,fn]of Object.entries(c)){g.userData.etat17[name]=0;g[name]=g.userData[name]=k=>{k=clamp(k);fn(k);g.userData.etat17[name]=k;return g;};g[name](0);}
 return g;
}
export function lireEtat17(g){if(!g?.userData?.etat17)throw Error('Modèle sans état17');return structuredClone(g.userData.etat17);}
export function appliquerEtat17(g,e){const a=lireEtat17(g),keys=Object.keys(a).sort().join();if(!e||Object.keys(e).sort().join()!==keys||e.version!==1||e.type!==a.type)throw Error('État17 incompatible');for(const k of Object.keys(a)){if(['version','type'].includes(k))continue;if(!Number.isFinite(e[k])||e[k]<0||e[k]>1)throw Error('Commande17 hors limites');}for(const k of Object.keys(a))if(!['version','type'].includes(k))g[k](e[k]);return g;}
