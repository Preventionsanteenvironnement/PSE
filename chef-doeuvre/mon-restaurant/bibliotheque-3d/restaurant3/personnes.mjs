import {T,outils,fitted} from './commun.mjs';
import {creerPersonneAnimee,ACTIONS} from '../restaurant/animes.mjs';
import {creerModele} from '../equipements-individuels-modeles.mjs';
import {EQUIPEMENTS_INDIVIDUELS} from '../equipements-individuels.mjs';
export const ACTIONS_3=Object.freeze([...ACTIONS,'boire','parler','porter-carton','attendre-file']);
export function poussette(g,s){
 const {box:B,ell:S,rod:R,path,paint,dark,steel,cream,wheel}=outils(g,s);
 for(const x of [-.26,.26])for(const z of [-.32,.32])wheel(x,.10,z,.10);
 for(const x of [-.25,.25]){R([x,.11,-.32],[x,.70,.2],.018,steel);R([x,.11,.32],[x,.72,-.28],.018,steel);path([[x,.40,0],[x,1.02,-.40],[x,1.05,-.50]],.018,dark);}
 R([-.25,1.05,-.50],[.25,1.05,-.50],.02,dark);B(.48,.08,.56,0,.42,0,paint);B(.48,.30,.07,0,.60,-.24,paint).rotation.x=.20;
 // Bébé non jouable : tête, bonnet et couverture opaques, sans rig ni action.
 S(.065,.067,.065,0,.61,-.12,cream);S(.068,.043,.067,0,.65,-.13,paint);B(.30,.08,.30,0,.52,.08,cream);
 const sh=new T.Shape();sh.moveTo(-.25,0);sh.quadraticCurveTo(-.28,.25,0,.26);sh.quadraticCurveTo(.28,.25,.25,0);sh.lineTo(-.25,0);const hood=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.20,bevelEnabled:false}),paint);hood.position.set(0,.70,-.34);g.add(hood);
 B(.42,.025,.40,0,.21,0,dark);g.userData.bebeAccessoire=true;
 return g;
}
function chien(parent,s){
 const {ell:S,rod:R,box:B,paint,dark,cream,wood,path}=outils(parent,s),fur=wood;
 S(.13,.21,.34,0,.38,0,fur);S(.11,.14,.12,0,.64,.27,fur);S(.07,.05,.10,0,.60,.37,fur);S(.04,.03,.025,0,.61,.45,dark);
 for(const x of [-.09,.09]){S(.045,.11,.04,x,.60,.28,fur);S(.008,.009,.006,x*.65,.68,.365,dark);for(const z of [-.22,.22]){R([x,.07,z],[x,.35,z],.035,fur);S(.04,.03,.06,x,.04,z+.02,fur);}}
 path([[0,.44,-.27],[.05,.47,-.50],[.10,.59,-.57]],.027,fur);B(.29,.06,.10,0,.49,.05,paint);for(const x of [-.14,.14])R([x,.42,.1],[x,.69,.1],.012,cream);R([-.14,.69,.1],[.14,.69,.1],.014,cream);B(.09,.06,.01,0,.50,.30,cream);
}
export function creerPersonne3(s){
 const r=s.role3,professional=['inspecteur','agent-collectif','agent-entretien'].includes(r),female=['inspecteur','agent-entretien','parent'].includes(r);
 const p=creerPersonneAnimee({role:professional?'equipe':'client',sex:female?'femme':'homme',tenue:r==='agent-collectif'?'cuisine':r==='agent-entretien'?'plonge':'ville',skin:r==='malvoyant'?'#684634':r==='livreur'?'#a56d4e':'#dba279',hairStyle:female?'attache':'court',finish:s.finish||'blue',lunettes:r==='malvoyant',visage:r==='inspecteur'?1:0});
 const {box:B,ell:S,rod:R,group,mat,cream,dark,wood,steel,paint,cup,handle}=outils(p,s),rig=p.userData.rig,old=p.userData.poser;
 if(r==='malvoyant'){const cane=group('canne-blanche',0,-.02,0,p.userData.attachments.mainDroite);R([0,0,0],[.18,-.78,.40],.008,cream,cane);R([.15,-.66,.35],[.18,-.78,.40],.009,mat('#b45545'),cane);}
 if(r==='chien-guide'){const dog=group('chien-guide',-.52,0,.10);chien(dog,s);R([-.52,.69,.20],[-.26,.90,0],.010,cream);}
 if(r==='parent'){const q=group('poussette-accessoire',.62,0,.16);q.rotation.y=.35;poussette(q,s);}
 if(r==='fournisseur'){const q=group('diable-livraison',-.55,0,.06);B(.42,.035,.40,0,.05,.17,steel,q);for(const x of [-.18,.18]){R([x,.03,0],[x,1.12,-.12],.02,steel,q);const wheel=new T.Mesh(new T.CylinderGeometry(.11,.11,.04,24),dark);wheel.rotation.z=Math.PI/2;wheel.position.set(x,.11,0);q.add(wheel);}R([-.18,1.12,-.12],[.18,1.12,-.12],.02,dark,q);B(.38,.40,.30,0,.28,.15,wood,q);B(.03,.004,.30,0,.482,.15,cream,q);}
 if(r==='inspecteur'){
  const q=group('mallette',0,-.18,.01,p.userData.attachments.mainGauche);B(.32,.23,.09,0,0,0,dark,q);handle(0,.135,0,.14,steel,q);
  const spec=EQUIPEMENTS_INDIVIDUELS.find(v=>v.id==='epi-charlotte');const cap=fitted(creerModele({...spec,family:spec.equipmentFamily}),[.28,.13,.27]);cap.position.set(0,.20,0);rig.head.add(cap);
 }
 const carton=group('carton-porte',0,.12,.34,rig.body);B(.40,.28,.28,0,0,0,wood,carton);B(.035,.005,.28,0,.143,0,cream,carton);carton.visible=r==='livreur';
 const boisson=group('verre-boire',0,0,0,p.userData.attachments.mainDroite);cup(0,0,0,.12,cream,boisson);boisson.visible=false;
 const aim=(arm,target)=>{const start=arm.shoulder.position.clone(),vec=target.clone().sub(start),dist=Math.min(.478,vec.length()),axis=vec.clone().normalize(),bend=new T.Vector3(0,-1,0).addScaledVector(axis,axis.y).normalize(),elbow=start.clone().addScaledVector(axis,dist/2).addScaledVector(bend,Math.sqrt(.24**2-(dist/2)**2));arm.shoulder.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),elbow.clone().sub(start).normalize());arm.elbow.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),target.clone().sub(elbow).applyQuaternion(arm.shoulder.quaternion.clone().invert()).normalize());};
 p.userData.poser=(action='repos',seconds=0)=>{
  const valid=Number.isFinite(seconds)&&seconds>0&&ACTIONS_3.includes(action),act=valid?action:'repos';const extra=['boire','parler','porter-carton','attendre-file'].includes(act);
  old(extra?(act==='boire'?'assis':act==='porter-carton'?'porter-plateau':'attendre'):act,valid?seconds:0);
  carton.visible=act==='porter-carton'||r==='livreur'&&['repos','marcher','attendre','attendre-file'].includes(act);boisson.visible=act==='boire';carton.scale.setScalar(carton.visible?1:0);boisson.scale.setScalar(boisson.visible?1:0);
  if(carton.visible){
   // Le carton suit le bassin ; les deux avant-bras encadrent sa prise.
   for(let i=0;i<2;i++)aim(rig.arms[i],new T.Vector3((i?1:-1)*.19,.10,.34));p.getObjectByName('accessoire-plateau').visible=false;p.getObjectByName('accessoire-plateau').scale.setScalar(0);
  }
  if(act==='boire'){
   const mix=(1+Math.sin(seconds*2))/2;aim(rig.arms[1],new T.Vector3(.16,.28,.30).lerp(new T.Vector3(.03,.53,.20),mix));p.updateMatrixWorld(true);const handWorld=p.userData.attachments.mainDroite.getWorldQuaternion(new T.Quaternion()),bodyWorld=rig.body.getWorldQuaternion(new T.Quaternion());boisson.quaternion.copy(handWorld.invert().multiply(bodyWorld).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.7*mix)));
  }else boisson.rotation.set(0,0,0);
  if(act==='parler'){rig.head.rotation.y=.12*Math.sin(seconds*2);rig.arms[1].elbow.rotation.x=-.8;rig.arms[1].shoulder.rotation.z=.12*Math.sin(seconds*3);}
  p.userData.action=act;p.updateMatrixWorld(true);return p;
 };
 p.userData.actions=ACTIONS_3;p.userData.role3=r;p.userData.catalogueId=s.id;p.userData.poser('repos',0);return p;
}
