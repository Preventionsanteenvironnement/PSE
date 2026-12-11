import {T,outils} from '../restaurant3/commun.mjs';
import {creerPersonneAnimee,ACTIONS} from '../restaurant/animes.mjs';
import {sacPapier,cartePaiement} from './accessoires.mjs';
export const ACTIONS_5=Object.freeze([...ACTIONS,'payer','prendre-sac']);
export function creerAcheteur(s){
 const p=creerPersonneAnimee({role:'client',sex:s.variant?'femme':'homme',finish:s.finish,skin:s.variant?'#684634':'#dba279',hairStyle:s.variant?'attache':'court'}),rig=p.userData.rig,old=p.userData.poser;
 const card=cartePaiement();card.position.set(0,-.16,.01);card.rotation.x=Math.PI/2;card.name='carte-paiement';p.userData.attachments.mainDroite.add(card);
 const bag=sacPapier();bag.position.set(0,-.36,0);bag.name='sac-achat';p.userData.attachments.mainGauche.add(bag);
 function aim(arm,target){const start=arm.shoulder.position.clone(),vec=target.clone().sub(start),d=Math.min(.477,vec.length()),axis=vec.clone().normalize(),bend=new T.Vector3(0,-1,0).addScaledVector(axis,axis.y).normalize();if(bend.length()<.001)bend.set(0,0,1);const elbow=start.clone().addScaledVector(axis,d/2).addScaledVector(bend,Math.sqrt(.24**2-(d/2)**2));arm.shoulder.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),elbow.clone().sub(start).normalize());arm.elbow.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),target.clone().sub(elbow).applyQuaternion(arm.shoulder.quaternion.clone().invert()).normalize());}
 p.userData.poser=(action='repos',seconds=0)=>{
  const valid=Number.isFinite(seconds)&&seconds>0&&ACTIONS_5.includes(action),act=valid?action:'repos';old(['payer','prendre-sac'].includes(act)?'attendre':act,valid?seconds:0);
  card.position.set(0,-.16,.01);card.rotation.set(Math.PI/2,0,0);card.visible=act==='payer';card.scale.setScalar(card.visible?1:0);
  bag.visible=act==='prendre-sac'||(s.variant===1&&['repos','marcher','attendre'].includes(act));bag.scale.setScalar(bag.visible?1:0);
  if(act==='payer'){aim(rig.arms[1],new T.Vector3(.13,.14,.40));rig.arms[1].hand.rotation.x=-1.1;const a=rig.arms[1],q=a.shoulder.quaternion.clone().multiply(a.elbow.quaternion).multiply(a.hand.quaternion),inv=q.clone().invert();card.position.set(0,-.015,.10).applyQuaternion(inv);card.quaternion.copy(inv).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));}
  if(act==='prendre-sac'){const u=Math.min(seconds/1.4,1),v=u*u*(3-2*u);aim(rig.arms[0],new T.Vector3(-.18,.12-v*.12,.37-v*.16));rig.arms[0].hand.rotation.x=-.3;}
  if(bag.visible&&act!=='prendre-sac')aim(rig.arms[0],new T.Vector3(-.27,-.12,.10));
  p.userData.action=act;p.updateMatrixWorld(true);return p;
 };
 p.userData.actions=ACTIONS_5;p.userData.poser('repos',0);return p;
}
