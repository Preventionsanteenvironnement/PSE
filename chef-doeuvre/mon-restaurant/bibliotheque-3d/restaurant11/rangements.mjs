/* Supports vides utilisables et présentations indépendantes. Pas de physique, de réseau ni d'horloge. */
import * as T from 'three';
import {BY_ID} from '../catalogue.mjs';
import {makeEquipment} from '../models.mjs';
import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';
export const REEMPLOIS_11=[
 {id:'prep-spatule',nomPro:'Spatule coudée inox',storage:'bac'},
 {id:'prep-ecumoire',nomPro:'Écumoire inox',storage:'crochet'},
 {id:'prep-louche',nomPro:'Louche inox',storage:'crochet'},
 {id:'prep-passoire',nomPro:'Passoire inox à deux anses',storage:'etagere'},
 {id:'prep-couteau-chef',nomPro:'Couteau de chef',storage:'aimant'},
 {id:'prep-couteau-office',nomPro:'Couteau d’office',storage:'aimant'},
 {id:'prep-rouleau',nomPro:'Rouleau à pâtisserie en bois',storage:'etagere'},
 {id:'service-saladier',nomPro:'Saladier de service',storage:'etagere'},
 {id:'mach-mixeur',nomPro:'Mixeur plongeant professionnel',storage:'poste'},
 {id:'mach-batteur',nomPro:'Batteur-mélangeur avec grille représentée',storage:'poste'},
 {id:'scale',nomPro:'Balance à plateau',storage:'poste'},
 {id:'sec-sonde',nomPro:'Thermomètre à sonde',storage:'bac'},
 {id:'resto2-gant-coupure',nomPro:'Gant de protection contre les coupures posé',storage:'bac'},
 {id:'resto2-gants-chaleur',nomPro:'Paire de moufles contre la chaleur posée',storage:'bac'}
];
export const OFFRE_11=[...Object.values(BY_ID).filter(s=>s.id.startsWith('resto11-')&&s.packet!==4).map(s=>({id:s.id,nomPro:s.name,storage:s.storage})),...REEMPLOIS_11];
export const CODE_PLANCHES=Object.values(BY_ID).filter(s=>s.kind==='board'&&s.id.startsWith('resto11-')).map(s=>({id:s.id,couleur:s.color,usage:s.usageCouleur,reserve:s.codeCouleur}));
const owners=new WeakMap();
const bounds=o=>{o.updateMatrixWorld(true);return new T.Box3().setFromObject(o);};
const size=o=>bounds(o).getSize(new T.Vector3());
export function creerUstensile11(id){const s=BY_ID[id];if(!s||(!OFFRE_11.some(x=>x.id===id)&&!(s.family==='restaurant11-prop'&&s.packet===4)))throw Error('Référence11 inconnue');const g=makeEquipment(s,helpersNeutres());g.userData.catalogueId=id;return g;}
const knives=id=>['knife','steelrod'].includes(BY_ID[id]?.kind)||['prep-couteau-chef','prep-couteau-office'].includes(id);
export function rangerUstensile11(support,obj,{slot=0}={}){
 const s=BY_ID[support.userData.catalogueId],id=obj.userData.catalogueId;if(!s||s.family!=='restaurant11-prop'||s.packet!==4||!OFFRE_11.some(x=>x.id===id)||!Number.isInteger(slot)||slot<0)throw Error('Support, ustensile ou emplacement invalide');if(obj===support||owners.has(obj))throw Error('Objet déjà rangé');
 const occupied=support.userData.rangements11||[];if(occupied.some(x=>x.slot===slot))throw Error('Emplacement occupé');
 const node=new T.Group();node.name='emplacement-'+slot;const capacity={magnet:5,block:5,holder:4,hooks:6,shelf:7,trolley:10,bin:3,label:0,boardrack:6}[s.kind];if(slot>=capacity)throw Error('Emplacement hors capacité');
 if(['magnet','block'].includes(s.kind)&&!knives(id))throw Error('Support réservé aux couteaux et au fusil');
 if(s.kind==='boardrack'&&BY_ID[id].kind!=='board')throw Error('Logement réservé aux planches');
 if(s.kind==='trolley'&&!['tray','rack'].includes(BY_ID[id].kind))throw Error('Glissières réservées aux plaques et grilles');
 // Build a detached wrapper for validation; restore transforms if rejected.
 const original={parent:obj.parent,position:obj.position.clone(),quaternion:obj.quaternion.clone(),scale:obj.scale.clone()};node.add(obj);obj.position.set(0,0,0);obj.quaternion.identity();obj.scale.set(1,1,1);
 try{
 if((['magnet','block','hooks','holder'].includes(s.kind)||(s.kind==='shelf'&&slot>0))&&BY_ID[id].kind!=='masher')obj.rotation.x=-Math.PI/2;
 if(s.kind==='block')obj.rotateOnWorldAxis(new T.Vector3(0,1,0),Math.PI/2);
 if(s.kind==='boardrack')obj.rotation.z=Math.PI/2;
 if(s.kind==='trolley'&&BY_ID[id].w<BY_ID[id].d)obj.rotation.y=Math.PI/2;
 obj.updateMatrixWorld(true);const bb=bounds(obj),dim=bb.getSize(new T.Vector3()),center=bb.getCenter(new T.Vector3());
 if(s.kind==='shelf'){if(slot===0){if(dim.x>s.w-.035||dim.z>s.d-.025)throw Error('Emprise supérieure à la tablette');obj.position.sub(new T.Vector3(center.x,bb.min.y,center.z));node.position.set(0,s.h,0);}else{if(BY_ID[id].handle!=='long'||dim.x>.34||dim.y>.6)throw Error('Crochet réservé à une poêle ou casserole à queue compatible');obj.position.sub(new T.Vector3(center.x,bb.max.y,center.z));node.position.set(-s.w*.4+(slot-1)*s.w*.16,s.h-.21,s.d/2+.02);}}
 else if(s.kind==='bin'){const cell=(s.w-.03)/3;if(dim.x>cell-.006||dim.z>s.d-.028){obj.rotation.y=Math.PI/2;obj.updateMatrixWorld(true);const b=bounds(obj),d=b.getSize(new T.Vector3());if(d.x>cell-.006||d.z>s.d-.028)throw Error('Ustensile trop grand pour le compartiment');}const b=bounds(obj),c=b.getCenter(new T.Vector3());obj.position.sub(new T.Vector3(c.x,b.min.y,c.z));node.position.set(-s.w/3+slot*s.w/3,.003,0);}
 else if(s.kind==='magnet'){if(dim.x>.11||dim.y>.44)throw Error('Couteau trop large ou trop long');obj.position.sub(new T.Vector3(center.x,bb.max.y-.115,bb.min.z));node.position.set(-.24+slot*.12,.03,s.d/2+.003);}
 else if(s.kind==='block'){if(BY_ID[id].kind==='steelrod'||dim.z>.07||dim.x>.03||dim.y>.43)throw Error('Lame incompatible');obj.position.sub(new T.Vector3(center.x,bb.max.y-.11,center.z));node.position.set(-.08+slot*.04,s.h,0);}
 else if(s.kind==='hooks'){if(dim.x>.16||dim.y>.6)throw Error('Objet incompatible avec les crochets');obj.position.sub(new T.Vector3(center.x,bb.max.y,center.z));node.position.set(-s.w*.42+slot*s.w*.168,.045,.045);}
 else if(s.kind==='holder'){if(dim.x>.11||dim.z>.11||dim.y>.6)throw Error('Objet incompatible avec le pot');obj.position.sub(new T.Vector3(center.x,bb.min.y,center.z));node.position.set((slot%2?1:-1)*.025,.003,(slot<2?-1:1)*.025);}
 else if(s.kind==='boardrack'){obj.position.sub(new T.Vector3(center.x,bb.min.y,center.z));node.position.set(-.15+slot*.06,.006,0);}
 else if(s.kind==='trolley'){if(Math.abs(dim.x-.6)>.008||dim.z>.405)throw Error('Format 600 × 400 attendu');obj.position.sub(new T.Vector3(center.x,bb.min.y,center.z));node.position.set(0,.192+slot*.145,0);}
 support.add(node);owners.set(obj,support);support.userData.rangements11=[...occupied,{slot,type:id,node,original}];return obj;
 }catch(e){obj.removeFromParent();if(original.parent)original.parent.add(obj);obj.position.copy(original.position);obj.quaternion.copy(original.quaternion);obj.scale.copy(original.scale);throw e;}
}
export function sortirUstensile11(support,slot){const rows=support.userData.rangements11||[],v=rows.find(x=>x.slot===slot);if(!v)throw Error('Emplacement vide');const obj=v.node.children[0];owners.delete(obj);obj.removeFromParent();support.remove(v.node);if(v.original.parent)v.original.parent.add(obj);obj.position.copy(v.original.position);obj.quaternion.copy(v.original.quaternion);obj.scale.copy(v.original.scale);support.userData.rangements11=rows.filter(x=>x!==v);return obj;}
export function lireRangement11(support){return {version:1,support:support.userData.catalogueId,contenu:(support.userData.rangements11||[]).map(({slot,type})=>({slot,type}))};}
export function reprendreRangement11(e){if(!e||Object.keys(e).sort().join()!=='contenu,support,version'||e.version!==1||!Array.isArray(e.contenu)||e.contenu.length>10||!BY_ID[e.support]||(BY_ID[e.support].family!=='restaurant11-prop'||BY_ID[e.support].packet!==4)||e.contenu.some(v=>!v||Object.keys(v).sort().join()!=='slot,type'))throw Error('État de rangement invalide');const g=creerUstensile11(e.support);try{for(const v of e.contenu)rangerUstensile11(g,creerUstensile11(v.type),{slot:v.slot});}catch(err){throw Error('État de rangement invalide : '+err.message);}return g;}
export function creerPresentationRangee11(id){const ref=OFFRE_11.find(x=>x.id===id);if(!ref)throw Error('Ustensile absent');const obj=creerUstensile11(id),g=new T.Group();let mode=ref.storage,supportId;
 if(mode==='poste'){const table=makeEquipment(BY_ID.table,helpersNeutres()),top=bounds(table).max.y;obj.position.y=top;g.add(table,obj);g.userData.presentation={mode:'poste rangé',support:'table',types:[id]};return g;}
 if(mode==='pile'){const b=bounds(obj);g.add(obj);for(let i=1;i<3;i++){const o=creerUstensile11(id);o.position.y=i*(['ring','sieve'].includes(BY_ID[id].kind)?BY_ID[id].size[1]+.002:BY_ID[id].kind==='gnlid'?.016:.024);g.add(o);}g.userData.presentation={mode:'pile',types:[id,id,id]};return g;}
 supportId=mode==='aimant'?'barre-aimantee':mode==='crochet'?'barre-crochets':mode==='range-planches'?'range-planches':mode==='chariot'?'chariot-plaques':mode==='bac'?'bac-ustensiles':'etagere-suspendue';
 let sup=creerUstensile11('resto11-'+supportId);try{rangerUstensile11(sup,obj,{slot:mode==='chariot'?4:mode==='aimant'?2:mode==='crochet'?2:mode==='range-planches'?2:mode==='bac'?1:0});}catch(e){if(!['bac','crochet'].includes(mode))throw e;mode='etagere';sup=creerUstensile11('resto11-etagere-suspendue');rangerUstensile11(sup,obj);}
 g.add(sup);g.userData.presentation={mode,support:sup.userData.catalogueId,etat:lireRangement11(sup),types:[id]};return g;}
export function creerRangementGarni11(id){const g=creerUstensile11(id),k=BY_ID[id]?.kind;const fill={magnet:['prep-couteau-office','prep-couteau-chef','resto11-couteau-eminceur','resto11-desosseur','resto11-couteau-pain'],block:['prep-couteau-office','prep-couteau-chef','resto11-filet-sole','resto11-desosseur','resto11-couteau-pain'],holder:['prep-louche','resto11-fouet-sauce','resto11-fouet-blanc','resto11-pince'],hooks:['prep-louche','prep-ecumoire','resto11-araignee','resto11-fouet-sauce','resto11-pince','resto11-fouet-blanc'],shelf:['resto11-faitout'],trolley:['resto11-plaque-patisserie','resto11-grille-patisserie'],bin:['resto11-maryse','resto11-ciseaux','resto11-pinceau'],boardrack:CODE_PLANCHES.map(x=>x.id),label:[]}[k];if(!fill)throw Error('Support inconnu');fill.forEach((v,i)=>rangerUstensile11(g,creerUstensile11(v),{slot:k==='trolley'?i*3:i}));if(k==='shelf'){rangerUstensile11(g,creerUstensile11('resto11-casserole-16'),{slot:1});rangerUstensile11(g,creerUstensile11('resto11-casserole-24'),{slot:4});}return g;}
