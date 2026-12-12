import * as T from 'three';
import {k01} from './commun.mjs';
// At most maxLumieres allocated point lights, one per lit group. No point shadows.
export function creerGestionLumiere(scene,{maxLumieres=4}={}){
 if(!scene?.isObject3D||!Number.isInteger(maxLumieres)||maxLumieres<0||maxLumieres>8)throw Error('Budget lumière invalide');
 const groupe=new T.Group();groupe.name='Lumières partagées14';scene.add(groupe);
 const entries=new Set(),pool=Array.from({length:maxLumieres},()=>{const l=new T.PointLight(0xffdfb5,0,13,2);l.castShadow=false;groupe.add(l);return l;});
 function actualiser(){
  scene.updateMatrixWorld(true);const groups=new Map();for(const e of entries)if(e.k>0&&e.obj.parent){if(!groups.has(e.groupe))groups.set(e.groupe,[]);groups.get(e.groupe).push(e);}
  const rows=[...groups].slice(0,pool.length);
  pool.forEach((l,i)=>{const row=rows[i];l.visible=!!row;l.intensity=0;if(!row)return;const es=row[1];l.position.set(0,0,0);let strength=0;l.color.set(0);for(const e of es){l.position.add(e.obj.localToWorld(e.position.clone()));strength=Math.max(strength,e.k);l.color.add(new T.Color(e.couleur));}l.position.multiplyScalar(1/es.length);l.color.multiplyScalar(1/es.length);l.intensity=strength*45;l.distance=14;});
 }
 return {groupe,actualiser,inscrire(e){entries.add(e);actualiser();return ()=>{entries.delete(e);actualiser();};},etat(){return {budget:pool.length,actives:pool.filter(l=>l.intensity>0).length,groupes:[...new Set([...entries].filter(e=>e.k>0).map(e=>e.groupe))]};},detruire(){pool.forEach(l=>{l.removeFromParent();l.dispose();});entries.clear();groupe.removeFromParent();}};
}
export function rendreLumineux(obj,{gestion=null,groupe=null,mode='reelle',position=null,couleur='#ffe1ae',puissance=35,portee=9,emetteurs=null}={}){
 if(obj.userData.allumer)return obj;
 if(!['reelle','emissive'].includes(mode))throw Error('Mode lumière inconnu');
 const bb=new T.Box3().setFromObject(obj),size=bb.getSize(new T.Vector3());
 position=position?new T.Vector3(...position):new T.Vector3(0,size.y*.7,0);
 let mats=[];if(emetteurs)mats=emetteurs;else{
  // Existing meshes remain intact. Add a small lens instead of repainting the housing.
  const m=new T.MeshStandardMaterial({color:'#fff1d2',emissive:couleur,emissiveIntensity:0,roughness:.35});const bulb=new T.Mesh(new T.SphereGeometry(Math.min(.045,size.x*.12),8,6),m);bulb.position.copy(position);obj.add(bulb);mats=[m];
 }
 const entry={obj,groupe:groupe??obj.uuid,k:0,position,couleur};
 let light=null,detach=()=>{};
 if(mode==='reelle'){
  if(gestion)detach=gestion.inscrire(entry);
  else{light=new T.PointLight(couleur,0,portee,2);light.position.copy(position);light.castShadow=false;obj.add(light);}
 }
 obj.userData.lumiere={mode,lumieresCreees:light?1:0,partage:mode==='reelle'&&!!gestion,groupe:groupe??null};
 obj.userData.allumer=obj.allumer=k=>{entry.k=k01(k);obj.userData.intensite=entry.k;for(const m of mats){m.emissive.set(couleur);m.emissiveIntensity=entry.k*2.2;}if(light)light.intensity=entry.k*puissance;gestion?.actualiser();return obj;};
 obj.userData.detacher=()=>{detach();light?.dispose();};obj.allumer(0);return obj;
}
export const LUMINAIRES_REEMPLOIS={
 'pendant':'Suspension du restaurant',
 'resto1-suspension':'Suspension décorative', 'resto1-applique':'Applique murale',
 'resto3-bistrot-lamp':'Suspension à globe opalin de bistrot', 'resto3-scandinave-lamp':'Suspension à abat-jour conique',
 'resto3-industriel-lamp':'Suspension industrielle', 'resto3-mer-lamp':'Suspension bord de mer',
 'resto3-campagne-lamp':'Suspension campagne','resto3-pop-lamp':'Suspension colorée','resto3-self-lamp':'Suspension de self',
 'resto3-suspension-grappe':'Suspension en grappe','resto3-applique-globe':'Applique à globe opalin',
 'resto3-applique-liseuse':'Applique orientable','resto3-lampadaire-arc':'Lampadaire arqué',
 'resto2-lampe-pied':'Lampe sur pied','resto3-led-table':'Bougie LED de table',
 'resto2-guirlande':'Guirlande guinguette','resto2-lampadaire-terrasse':'Lampadaire de terrasse',
 'resto2-lampadaire-rue':'Lampadaire de rue','resto3-spots':'Rail de trois spots',
 'resto1-enseigne':'Enseigne de façade','resto3-ouvert':'Panneau OUVERT',
 'resto3-chauffage':'Chauffage électrique de terrasse (rouge émissif, sans lumière de chauffage simulée)'
};
