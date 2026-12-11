import {T,outils} from '../restaurant3/commun.mjs';
import {creerPersonneAnimee,ACTIONS} from '../restaurant/animes.mjs';
export const ACTIONS_4=Object.freeze([...ACTIONS,'recevoir','ecouter','reparer']);
const skins=['#efc9ab','#dba279','#a56d4e','#684634'];
const hairs=['#34251f','#795136','#c59b61','#b7b6af'];
export function creerPersonne4(s){
 const i=s.variant||0,r=s.role4,maintenance=r==='maintenance',candidate=r==='candidat',control=r==='controleur';
 const p=creerPersonneAnimee({role:!candidate&&!maintenance&&!control?'equipe':'client',sex:i%2?'femme':'homme',tenue:s.tenue||'ville',skin:skins[i%4],hair:hairs[i%4],hairStyle:['court','attache','frise','long-attache','chauve','attache'][i%6],lunettes:i===4,barbe:i===2,visage:i%3,finish:s.finish||'green'});
 const rig=p.userData.rig,old=p.userData.poser,{box:B,rod:R,group,mat,steel,dark,paint,cream,wood,handle}=outils(p,s);
 const dossier=group('dossier-candidature',-.23,.16,.07,rig.body);B(.25,.33,.045,0,0,0,wood,dossier);B(.22,.30,.008,0,0,.03,cream,dossier);
 const mallette=group('mallette-controle',0,-.16,0,p.userData.attachments.mainGauche);B(.34,.24,.10,0,0,0,dark,mallette);handle(0,.14,0,.15,steel,mallette);
 const tournevis=group('outil-maintenance',0,-.025,.06,p.userData.attachments.mainDroite);R([0,0,0],[0,0,.09],.018,paint,tournevis);R([0,0,.09],[0,0,.21],.005,steel,tournevis);
 if(maintenance){B(.31,.06,.24,0,.02,0,dark,rig.body);B(.10,.12,.02,-.075,.25,.13,paint,rig.body);for(const l of rig.legs){B(.12,.12,.04,0,-.33,.06,dark,l.hip);B(.12,.05,.22,0,-.04,.05,dark,l.foot);}}
 function aim(arm,target){const start=arm.shoulder.position.clone(),vec=target.clone().sub(start),distance=Math.min(.478,vec.length()),axis=vec.clone().normalize(),bend=new T.Vector3(0,-1,0).addScaledVector(axis,axis.y).normalize();if(bend.length()<.001)bend.set(0,0,1);const elbow=start.clone().addScaledVector(axis,distance/2).addScaledVector(bend,Math.sqrt(.24**2-(distance/2)**2));arm.shoulder.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),elbow.clone().sub(start).normalize());arm.elbow.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),target.clone().sub(elbow).applyQuaternion(arm.shoulder.quaternion.clone().invert()).normalize());}
 p.userData.poser=(action='repos',seconds=0)=>{
  const valid=Number.isFinite(seconds)&&seconds>0&&ACTIONS_4.includes(action)&&(action!=='reparer'||maintenance),act=valid?action:'repos';
  old(['recevoir','ecouter','reparer'].includes(act)?'attendre':act,valid?seconds:0);
  dossier.visible=candidate&&['repos','marcher','attendre','ecouter'].includes(act);dossier.scale.setScalar(dossier.visible?1:0);
  mallette.visible=control&&act!=='recevoir'&&act!=='reparer';mallette.scale.setScalar(mallette.visible?1:0);
  tournevis.visible=maintenance&&act==='reparer';tournevis.scale.setScalar(tournevis.visible?1:0);
  if(dossier.visible)aim(rig.arms[0],new T.Vector3(-.25,.04,.12));
  if(act==='recevoir')for(let j=0;j<2;j++){aim(rig.arms[j],new T.Vector3((j?1:-1)*.16,.03,.35));rig.arms[j].hand.rotation.x=-1.2;}
  if(act==='ecouter'){rig.head.rotation.x=.06*Math.sin(seconds*1.6);rig.head.rotation.y=.04;}
  if(act==='reparer'){
   rig.body.position.y=.53;rig.body.rotation.x=.12;rig.head.rotation.x=.18;
   for(const l of rig.legs){l.hip.rotation.x=-1.05;l.knee.rotation.x=2.10;l.foot.rotation.x=-1.17;}
   for(let j=0;j<2;j++)aim(rig.arms[j],new T.Vector3((j?1:-1)*.14,.04,.36));rig.arms[1].hand.rotation.z=.25*Math.sin(seconds*3);
   p.updateMatrixWorld(true);const inverse=p.matrixWorld.clone().invert(),box=new T.Box3();for(const l of rig.legs)l.foot.traverse(o=>{if(o.isMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();box.union(o.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld)));}});rig.body.position.y-=box.min.y;
  }
  p.userData.action=act;p.updateMatrixWorld(true);return p;
 };
 p.userData.actions=maintenance?ACTIONS_4:ACTIONS_4.filter(a=>a!=='reparer');p.userData.role4=r;p.userData.catalogueId=s.id;p.userData.placement=s.placement;p.userData.defaultY=s.defaultY;p.userData.finish=s.finish;p.userData.poser('repos',0);return p;
}
