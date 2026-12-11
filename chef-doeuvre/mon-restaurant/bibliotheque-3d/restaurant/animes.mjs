import * as T from 'three';
import {atelier,FINISH,fitted} from '../restaurant2/volumes.mjs';
import {creerPersonnage} from '../personnages-modeles.mjs';
import {creerModele} from '../equipements-individuels-modeles.mjs';
import {EQUIPEMENTS_INDIVIDUELS} from '../equipements-individuels.mjs';
import {SKINS,HAIRS} from '../personnages-core.mjs';
import {creerMain} from '../bibliotheque-vestiaire/mains.mjs';
export const ACTIONS=Object.freeze(['repos','marcher','assis','manger','attendre','saluer','porter-plateau','cuisiner','laver','balayer','montrer-du-doigt']);
const E=Object.fromEntries(EQUIPEMENTS_INDIVIDUELS.map(s=>[s.id,s]));
// No timer, randomness, trajectory, store or external resource. +Z is the face.
export function creerPersonneAnimee(options={}){
 const styleAliases={'attaché':'attache','long attaché':'long-attache','long attache':'long-attache','frisé':'frise'};options={...options,hairStyle:styleAliases[options.hairStyle]||options.hairStyle};if(options.hairStyle===undefined)delete options.hairStyle;
 const {role='client',sex='homme',skin=SKINS[1],hair=(options.age==='age'?HAIRS[3]:HAIRS[0]),hairStyle='court',finish='green',age='adulte',fauteuil=false,tenue=role==='equipe'?'cuisine':'ville',barbe=false,lunettes=false,toque=false,visage=0}=options;
 if(![fauteuil,barbe,lunettes,toque].every(v=>typeof v==='boolean')||!Number.isInteger(visage)||visage<0||visage>2||!['client','equipe'].includes(role)||!['femme','homme'].includes(sex)||!['adulte','age'].includes(age)||!['ville','cuisine','service','plonge'].includes(tenue)||!['court','attache','long-attache','frise','chauve'].includes(hairStyle)||!SKINS.includes(skin)||!HAIRS.includes(hair)||!FINISH[finish])throw Error('Variante de personne invalide');
 const root=new T.Group();root.name='Adulte animé · '+role+' · '+tenue;
 const A=atelier(root),{mat,box,ell,cyl,rod,ring,group}=A;
 const cloth=mat(tenue==='cuisine'?'#f8f3e8':FINISH[finish]),pants=mat('#35434d'),dark=mat('#303c3d'),sm=mat(skin),hm=mat(hair),glove=mat('#4b9b9e');
 const body=group('corps',0,.93,0),head=group('tete',0,.59,0,body),arms=[],legs=[],wheels=[];
 const waist=box(.34,.12,.23,0,0,0,pants,body);
 const torso=ell(sex==='femme'?.18:.20,.26,.12,0,.25,0,cloth,body);
 rod([0,.44,0],[0,.60,0],.06,sm,body);
 // Reuse the full adult face of the Vestiaire, including nose, smile, ears and eyes.
 const adult=creerPersonnage(sex,{skin,hair,hairStyle:hairStyle==='attache'||hairStyle==='long-attache'?'attache':'court'});
 for(const o of [...adult.children]){
  if(new T.Box3().setFromObject(o).getCenter(new T.Vector3()).y>=1.49){o.position.y-=1.52;head.add(o);}
  else o.traverse(n=>n.geometry?.dispose());
 }
 if(hairStyle==='chauve'||hairStyle==='frise')for(const o of [...head.children])if(o.material?.color?.getHexString()===hm.color.getHexString())head.remove(o);
 if(hairStyle==='frise')for(let i=0;i<30;i++){const a=i*2.399;ell(.031,.033,.031,Math.cos(a)*.10,.17+(i%4)*.025,Math.sin(a)*.085,hm,head);}
 if(hairStyle==='long-attache')ell(.042,.13,.04,0,.04,-.16,hm,head);
 head.scale.x=1+(visage%3)*.025;
 if(barbe){ell(.08,.054,.03,0,.011,.078,hm,head);ell(.055,.014,.018,0,.060,.109,hm,head);}
 if(lunettes)for(const x of [-.046,.046]){const r=ring(.030,.0035,x,.124,.127,dark,head);r.scale.y=.7;rod([-.018,.124,.127],[.018,.124,.127],.003,dark,head);}
 function garment(id,size,pos,parent){const s=E[id],m=creerModele({...s,family:s.equipmentFamily});if(id.includes('tablier')&&tenue==='cuisine')m.traverse(o=>{if(o.material?.color?.getHexString()===new T.Color(s.color).getHexString())o.material.color.set(FINISH[finish]);});const f=fitted(m,size);f.position.set(...pos);f.userData.equipmentId=id;parent.add(f);return f;}
 // Vestiaire calot/toque, jacket front, aprons, shoes/boots and chemical gloves.
 if(tenue==='cuisine'){
  const s=E['epi-veste'],j=creerModele({...s,family:s.equipmentFamily});
  // Keep the jacket's extruded body, buttons and pocket; sleeves follow the rig.
  for(const o of [...j.children])if(o.geometry?.type==='CylinderGeometry'||Math.abs(o.position.x)>.30)j.remove(o);
  const f=fitted(j,[.39,.52,.245]);f.position.set(0,.01,0);f.userData.equipmentId='epi-veste';body.add(f);torso.visible=false;
  garment(toque?'epi-toque':'epi-calot',[.28,toque?.29:.13,.27],[0,.215,0],head);
 }
 if(tenue!=='ville'){
  const id=tenue==='plonge'?'epi-tablier-chimique':tenue==='service'?'epi-tablier':'epi-tablier-taille';
  const spec=E[id],length=tenue==='cuisine'?.40:.58;
  // Reuse the Vestiaire waist-apron construction; pivot at the waist, skirt down.
  const raw=creerModele({...spec,family:'waist-apron'}),lower=fitted(raw,[.36,length,.065]);lower.position.y=-length;
  if(tenue==='cuisine')lower.traverse(o=>{if(o.material?.color?.getHexString()===new T.Color(spec.color).getHexString())o.material.color.set(FINISH[finish]);});
  if(tenue==='plonge')lower.traverse(o=>{if(o.material)o.material.roughness=.28;});
  const ap=group('tablier',0,0,.15,body);ap.userData={equipmentId:id,length};ap.add(lower);
  if(tenue!=='cuisine'){
   const am=mat(spec.color);box(.19,.28,.014,0,.22,.132,am,body);
   for(const side of [-1,1])rod([side*.085,.36,.13],[side*.09,.48,0],.009,am,body);
  }
 }
 for(const sign of [-1,1]){
  const shoulder=group(sign<0?'epaule-gauche':'epaule-droite',sign*.215,.45,0,body);
  rod([0,0,0],[0,-.24,0],.060,cloth,shoulder);ell(.060,.060,.060,0,0,0,cloth,shoulder);
  const elbow=group('coude',0,-.24,0,shoulder);rod([0,0,0],[0,-.23,0],.048,tenue==='ville'?sm:cloth,elbow);
  const hand=group('main',0,-.24,0,elbow);
  if(tenue==='plonge')garment('epi-gant-chimique',[.10,.18,.065],[0,-.10,.015],hand).rotation.z=Math.PI;
  else {const h=creerMain({skin,nailsShort:true,jewelry:false,nailPolish:false});h.position.y=-.065;h.scale.x=-sign;hand.add(h);}
  arms.push({shoulder,elbow,hand});
  const hip=group(sign<0?'hanche-gauche':'hanche-droite',sign*.10,-.03,0,body);
  rod([0,0,0],[0,-.39,0],.073,pants,hip);const knee=group('genou',0,-.39,0,hip);rod([0,0,0],[0,-.42,0],.063,pants,knee);
  // Split a pair of existing shoes into two independently articulated shoes.
  const id=tenue==='plonge'?'epi-bottes':tenue==='ville'?'repere-baskets':'epi-chaussures-cuisine',s=E[id],pair=creerModele({...s,family:s.equipmentFamily});
  for(const o of [...pair.children])if(o.position.x*sign<0)pair.remove(o);
  const foot=group('cheville',0,-.42,0,knee),shoe=fitted(pair,[.145,tenue==='plonge'?.34:.15,.28]);shoe.position.set(0,-.09,.045);shoe.userData.equipmentId=id;foot.add(shoe);
  legs.push({hip,knee,foot});
 }
 let apron=body.getObjectByName('tablier');
 if(fauteuil){
  box(.44,.07,.45,0,.425,-.03,dark);box(.44,.47,.06,0,.70,-.24,dark);
  for(const sign of [-1,1]){
   const w=group('roue',sign*.31,.31,-.055);wheels.push(w);
   ring(.286,.024,0,0,0,dark,w).rotation.y=Math.PI/2;
   ring(.242,.009,sign*.028,0,0,mat('#b0bfc0',.7),w).rotation.y=Math.PI/2;
   for(let i=0;i<10;i++){const a=i*Math.PI/5;rod([0,0,0],[0,Math.sin(a)*.276,Math.cos(a)*.276],.0035,mat('#b0bfc0',.7),w);}
   rod([sign*.23,.3,-.05],[sign*.23,.14,.43],.018,dark);
   cyl(.06,.035,sign*.23,.065,.37,dark).rotation.z=Math.PI/2;
   box(.13,.025,.22,sign*.12,.07,.49,dark);
   box(.07,.04,.39,sign*.25,.66,.01,dark);rod([sign*.25,.43,.16],[sign*.25,.66,.16],.015,dark);
   rod([sign*.22,.43,-.23],[sign*.22,.95,-.23],.017,dark);
   rod([sign*.22,.95,-.23],[sign*.22,.95,-.36],.021,dark);
  }
 }
 const tray=group('accessoire-plateau',0,0,0,arms[0].hand);box(.49,.024,.33,0,0,0,mat('#a27a51'),tray);tray.visible=false;
 const broom=group('accessoire-balai',0,0,0,arms[1].hand);rod([0,0,0],[0,-.83,0],.013,mat('#a27a51'),broom);box(.36,.055,.10,0,-.86,0,mat('#477866'),broom);broom.visible=false;
 const spoon=group('accessoire-cuillere',0,0,0,arms[1].hand);rod([0,0,0],[0,0,.15],.006,mat('#b0bfc0',.7),spoon);ell(.015,.005,.024,0,0,.16,mat('#b0bfc0',.7),spoon);spoon.visible=false;
 const spatule=group('accessoire-spatule',0,0,0,arms[1].hand);rod([0,0,0],[0,0,.24],.009,mat('#a27a51'),spatule);box(.055,.014,.08,0,0,.26,mat('#b0bfc0',.7),spatule);spatule.visible=false;
 const eponge=group('accessoire-eponge',0,0,0,arms[1].hand);box(.09,.035,.065,0,-.02,.04,mat('#d8ad41'),eponge);box(.09,.008,.065,0,-.001,.04,mat('#477866'),eponge);eponge.visible=false;
 const doigt=group('index-tendu',0,0,0,arms[1].hand);rod([.01,-.07,0],[.01,-.19,0],.011,tenue==='plonge'?glove:sm,doigt);doigt.visible=false;
 const accessoires=[tray,broom,spoon,spatule,eponge,doigt].map(o=>({o,parent:o.parent}));
 const rig={body,head,arms,legs,wheels,apron,waist,seatHeight:.46};
 const restY=.93;
 function atteindre(arm,target){
  const start=arm.shoulder.position.clone(),chord=target.clone().sub(start),distance=Math.min(.478,chord.length()),axis=chord.clone().normalize();
  const bend=new T.Vector3(0,-1,0).addScaledVector(axis,axis.y).normalize();
  const elbow=start.clone().addScaledVector(axis,distance/2).addScaledVector(bend,Math.sqrt(.24**2-(distance/2)**2));
  arm.shoulder.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),elbow.clone().sub(start).normalize());
  const local=target.clone().sub(elbow).applyQuaternion(arm.shoulder.quaternion.clone().invert()).normalize();
  arm.elbow.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),local);
 }

 function poser(action='repos',secondes=0){
  const active=Number.isFinite(secondes)&&secondes>0&&ACTIONS.includes(action)&&action!=='repos';
  const act=active?action:'repos',t=active?secondes:0,s=Math.sin(t*4);let bowlTarget=null;
  body.position.set(0,restY,0);body.rotation.set(0,0,0);head.rotation.set(0,0,0);
  for(const a of arms){a.shoulder.rotation.set(0,0,0);a.elbow.rotation.set(0,0,0);a.hand.rotation.set(0,0,0);}
  for(const l of legs){l.hip.rotation.set(0,0,0);l.knee.rotation.set(0,0,0);l.foot.position.y=-.42;l.foot.rotation.set(0,0,0);}
  for(const w of wheels)w.rotation.x=0;
  if(apron){apron.position.set(0,0,.15);apron.rotation.set(0,0,0);apron.scale.y=1;}
  tray.visible=broom.visible=spoon.visible=spatule.visible=eponge.visible=doigt.visible=false;for(const {o} of accessoires)o.scale.set(0,0,0);
  const seated=fauteuil||['assis','manger'].includes(act);
  if(seated){body.position.y=.52;for(const l of legs){l.hip.rotation.x=-Math.PI/2;l.knee.rotation.x=Math.PI/2;l.foot.position.y=fauteuil?-.32:-.40;}if(apron){apron.rotation.x=-Math.PI/2;apron.position.set(0,0,.15);apron.scale.y=Math.min(1,.37/apron.userData.length);}}
  if(act==='marcher'){
   if(fauteuil){for(const w of wheels)w.rotation.x=t*2.2;arms.forEach((a,i)=>{a.shoulder.rotation.x=-.3+Math.sin(t*4+i*Math.PI)*.3;a.elbow.rotation.x=-.6;});}
   else {body.position.y-=.81*(1-Math.cos(.30*s));legs.forEach((l,i)=>{l.hip.rotation.x=Math.sin(t*4+i*Math.PI)*.30;l.knee.rotation.x=Math.max(0,-Math.sin(t*4+i*Math.PI))*.95;l.foot.rotation.x=-(l.hip.rotation.x+l.knee.rotation.x);});arms.forEach((a,i)=>a.shoulder.rotation.x=-Math.sin(t*4+i*Math.PI)*.25);}
  }else if(act==='manger'){
   const mix=(1+s)/2;atteindre(arms[1],new T.Vector3(.16,.27,.38).lerp(new T.Vector3(.055,.50,.20),mix));
   bowlTarget=new T.Vector3(0,.26,.50).lerp(new T.Vector3(0,.61,.112),mix);
   arms[0].shoulder.rotation.x=-.45;arms[0].elbow.rotation.x=-.7;head.rotation.x=.02*(1-mix);spoon.visible=true;
  }
  else if(act==='assis'){arms.forEach(a=>{a.shoulder.rotation.x=-.35;a.elbow.rotation.x=-.8;});}
  else if(act==='attendre'){head.rotation.y=.18*s;arms[0].elbow.rotation.x=-.3;}
  else if(act==='saluer'){arms[1].shoulder.rotation.z=2.2;arms[1].elbow.rotation.x=-.5;arms[1].elbow.rotation.z=.20*s;head.rotation.y=-.1;}
  else if(act==='porter-plateau'){arms[0].shoulder.rotation.x=-.35;arms[0].elbow.rotation.x=-1.22;arms[0].hand.rotation.x=1.57;tray.visible=true;arms[1].elbow.rotation.x=-.4;}
  else if(act==='cuisiner'||act==='laver'){arms.forEach((a,i)=>{a.shoulder.rotation.x=-.65+.08*Math.sin(t*4+i);a.elbow.rotation.x=-.65+.22*Math.sin(t*4+i*Math.PI);});head.rotation.x=.12;if(act==='cuisiner')spatule.visible=true;else eponge.visible=true;}
  else if(act==='balayer'){arms[1].shoulder.rotation.x=-.30+.13*s;arms[1].elbow.rotation.x=-.3;arms[0].shoulder.rotation.x=-.55;arms[0].elbow.rotation.x=-.8;body.rotation.y=.06*s;broom.visible=true;}
  else if(act==='montrer-du-doigt'){arms[1].shoulder.rotation.x=-1.4;arms[1].shoulder.rotation.y=-.3;head.rotation.y=-.2;doigt.visible=true;}
  if(root.userData.accessoiresAutomatiques===false)for(const {o} of accessoires)o.visible=false;
  for(const {o} of accessoires)if(o.visible)o.scale.set(1,1,1);
  root.updateMatrixWorld(true);
  if(bowlTarget&&spoon.visible){const target=body.localToWorld(bowlTarget);spoon.lookAt(target);spoon.scale.z=spoon.getWorldPosition(new T.Vector3()).distanceTo(target)/.16;}
  root.userData.action=act;root.updateMatrixWorld(true);return root;
 }
 root.userData={accessoiresAutomatiques:true,character:true,animated:true,options:{role,sex,skin,hair,hairStyle,finish,age,fauteuil,tenue,barbe,lunettes,toque,visage},rig,poser,attachments:{mainGauche:arms[0].hand,mainDroite:arms[1].hand},seatHeight:.46};
 poser('repos',0);return root;
}
