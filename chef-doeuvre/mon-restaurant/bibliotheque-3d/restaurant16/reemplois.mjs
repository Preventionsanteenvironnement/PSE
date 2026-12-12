import * as T from 'three';
import {BY_ID} from '../catalogue.mjs';
import {makeEquipment} from '../models.mjs';
import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';
import {panneauTexte} from '../restaurant15/textes.mjs';
import {creerMateriel16} from './materiels.mjs';
import {atelier,fusionner} from '../restaurant14/commun.mjs';
export const REEMPLOIS_16=['resto3-extincteur-eau','resto3-extincteur-co2','alarm','sec-couverture','sec-vanne','emergency','resto4-plan-evacuation','sec-consigne','resto3-pharmacie-ouverte','first-aid','resto3-trousse-secours','resto3-defibrillateur','resto3-escabeau-plateforme','mach-escabeau','resto7-chariot-plateau','sec-diable','mach-transpalette','resto2-gant-coupure','resto2-gants-chaleur','resto11-manique','resto4-tablier-plie','epi-lunettes','resto4-boite-chaussures','epi-lunettes-masque','epi-tablier-chimique','resto7-gants-longs','resto4-balisage','sec-barriere','resto3-porte-coupe-feu','resto14-baes','resto2-rallonge','sec-flaque','resto2-panneau-sol','resto4-consignation','resto4-hors-service','sec-telephone','resto3-detecteur','resto3-assis-debout'];
export function creerReemploi16(id){
 if(!REEMPLOIS_16.includes(id))throw Error('Réemploi16 inconnu');
 const s=BY_ID[id],g=makeEquipment(s,helpersNeutres());g.userData.type=id;
 const b=new T.Box3().setFromObject(g),size=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());
 const labels={
  'resto3-extincteur-eau':['Eau pulvérisée','avec additif'],
  'resto3-extincteur-co2':['CO2'],
  'alarm':['Alarme incendie'],
  'emergency':['Coupure électrique','REPÈRE FICTIF'],
  'sec-consigne':['INCENDIE — EXEMPLE GÉNÉRIQUE','Donner l’alarme ; alerter les secours','Évacuer selon les consignes du site','Rejoindre le point de rassemblement','Ne pas revenir sans autorisation','Consignes locales à compléter']
 };
 if(labels[id])panneauTexte(g,{w:Math.min(size.x*.80,.60),h:['sec-consigne','resto4-plan-evacuation'].includes(id)?size.y*.8:Math.min(size.y*.25,.15),x:c.x,y:b.min.y+size.y*.45,z:b.max.z+.003,fond:'#F5F5EF',encre:'#172D2B',lignes:labels[id]});
 if(id==='resto4-plan-evacuation'){
  panneauTexte(g,{w:.68,h:.055,y:.60,z:b.max.z+.003,fond:'#F5F5EF',encre:'#172D2B',lignes:['PLAN FICTIF']});
  panneauTexte(g,{w:.68,h:.045,y:.04,z:b.max.z+.003,fond:'#F5F5EF',encre:'#172D2B',lignes:['Démonstration — pas le plan du site']});
 }
 if(id==='first-aid'){
  const root=new T.Group(),open=makeEquipment(BY_ID['resto3-pharmacie-ouverte'],helpersNeutres());root.add(g,open);root.userData.type=id;root.userData.ouvrir=k=>{if(typeof k!=='boolean')throw Error('Booléen attendu');g.visible=!k;open.visible=k;root.userData.ouverte=k;};root.userData.ouvrir(false);return root;
 }
 return g;
}
// Compositions do not create duplicate catalogue identifiers.
export function creerExtincteurSurSupport16(id='resto3-extincteur-eau'){
 if(!['resto3-extincteur-eau','resto3-extincteur-co2','resto16-extincteur-poudre'].includes(id))throw Error('Type extincteur invalide');
 const root=new T.Group(),stand=creerMateriel16(BY_ID['resto16-support-extincteur']),ext=id.startsWith('resto16-')?creerMateriel16(BY_ID[id]):creerReemploi16(id);ext.position.set(0,.04,.018);root.add(stand,ext);root.userData.composition=id;return root;
}
export function creerPanneauSurPied16(id){const s=BY_ID[id];if(s?.family!=='restaurant16-prop'||s.kind!=='signal')throw Error('Panneau16 attendu');return creerMateriel16({...BY_ID['resto16-support-panneau'],signal:s});}
export function creerArmoireGarnie16(){
 const g=creerMateriel16(BY_ID['resto16-armoire-epi']);g.userData.ouvrir(1);
 const ids=['resto2-gant-coupure','resto2-gants-chaleur','resto11-manique','resto4-tablier-plie','epi-lunettes','resto4-boite-chaussures','resto16-coquilles-auditives','resto16-demi-masque'];
 ids.forEach((id,i)=>{const a=id.startsWith('resto16-')?creerMateriel16(BY_ID[id]):creerReemploi16(id);a.position.set(i%2? .21:-.21,[.06,.58,1.03,1.43][Math.floor(i/2)],0);g.add(a);});return g;
}
export function creerTrousseMurale16(){
 const root=new T.Group(),closed=creerReemploi16('resto3-trousse-secours'),s=BY_ID['resto3-trousse-secours'],[w,h,d]=s.size,A=atelier();
 const {box:B,g}=A;B(w,.015,d,0,.008,0,'#EEF3EF');B(w,h,.015,0,h/2,-d/2,'#EEF3EF');for(const x of [-w/2,w/2])B(.015,h,d,x,h/2,0,'#EEF3EF');for(const y of [h*.34,h*.68])B(w,.01,d,0,y,0,'#EEF3EF');
 const open=fusionner(g),contents=new T.Group();for(let i=0;i<4;i++){const a=atelier();a.box(w*.16,h*.24,d*.6,-w*.35+i*w*.23,h*.14,0,'#D6E4DC');contents.add(fusionner(a.g));}open.add(contents);root.add(closed,open);let etat={ouverte:false,approvisionnee:false};
 root.userData.type=s.id;root.userData.regler=next=>{if(!next||Object.keys(next).length!==2||typeof next.ouverte!=='boolean'||typeof next.approvisionnee!=='boolean')throw Error('État trousse invalide');etat={...next};closed.visible=!etat.ouverte;open.visible=etat.ouverte;contents.visible=etat.approvisionnee;};root.userData.lire=()=>({...etat});root.userData.regler(etat);return root;
}
