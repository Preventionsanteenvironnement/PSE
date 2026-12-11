import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
import {creerPersonnage} from '../personnages-modeles.mjs';
import {creerMain} from '../bibliotheque-vestiaire/mains.mjs';
const COLORS={inox:'#61746c',white:'#eee6ce',wood:'#b18559',blue:'#447c9b',yellow:'#d8ad41',red:'#ac4b44',green:'#477866'};
// Original procedural volumes. No remote assets, photos, canvas or billboard geometry.
export function creerRestaurant(s){
 const g=new T.Group(),cache=new Map(),k=s.restaurantKind;
 const mat=(color,metalness=0,roughness=.65)=>{const key=color+metalness+roughness;if(!cache.has(key))cache.set(key,new T.MeshStandardMaterial({color,metalness,roughness}));return cache.get(key);};
 const wood=mat('#a27a51'),dark=mat('#303c3d'),steel=mat('#b0bfc0',.8,.26),cloth=mat(COLORS[s.finish]||'#477866'),cream=mat('#f3e8cc');
 const glass=new T.MeshPhysicalMaterial({color:'#c4e3e1',transparent:true,opacity:.26,roughness:.08,depthWrite:false,side:T.DoubleSide});
 const M=(geo,m,parent=g)=>{const o=new T.Mesh(geo,m);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
 const B=(w,h,d,x,y,z,m=wood,parent=g)=>{const o=M(new RoundedBoxGeometry(w,h,d,2,Math.min(.012,w/4,h/4,d/4)),m,parent);o.position.set(x,y,z);return o;};
 const S=(w,h,d,x,y,z,m,parent=g)=>{const o=M(new T.SphereGeometry(1,20,14),m,parent);o.scale.set(w,h,d);o.position.set(x,y,z);return o;};
 const C=(r,h,x,y,z,m=steel,rTop=r,parent=g)=>{const o=M(new T.CylinderGeometry(rTop,r,h,32),m,parent);o.position.set(x,y,z);return o;};
 const R=(a,b,r,m=steel,parent=g)=>{const va=new T.Vector3(...a),vb=new T.Vector3(...b),v=vb.clone().sub(va);const o=C(r,v.length(),0,0,0,m,r,parent);o.position.copy(va).add(vb).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;};
 const ring=(r,t,x,y,z,m=steel,parent=g)=>{const o=M(new T.TorusGeometry(r,t,8,40),m,parent);o.position.set(x,y,z);return o;};
 const legs=(w,d,h,m=steel)=>{for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])R([x,.03,z],[x,h,z],.025,m);};
 const frame=(w,h,d,y=0,m=wood)=>{for(const x of [-w/2,w/2])B(.045,h,d,x,y+h/2,0,m);for(const v of [y+.025,y+h-.025])B(w,.05,d,0,v,0,m);};
 const crate=(x,y,z,w=.55,d=.35)=>{B(w,.025,d,x,y+.015,z,wood);for(const v of [-1,1])for(let i=0;i<3;i++){B(w,.04,.018,x,y+.06+i*.065,z+v*d/2,wood);B(.018,.04,d,x+v*w/2,y+.06+i*.065,z,wood);}for(const a of [-1,1])for(const b of [-1,1])B(.03,.22,.03,x+a*w/2,y+.11,z+b*d/2,wood);};
 const leaves=(x,y,z,r=.25)=>{for(let i=0;i<10;i++){const a=i*2.399,top=y+.2+(i%4)*.13;R([x,y-.15,z],[x+Math.cos(a)*r*.6,top,z+Math.sin(a)*r*.6],.008,mat('#4b7050'));const o=S(r*.42,.035,r*.85,x+Math.cos(a)*r,top,z+Math.sin(a)*r,mat(i%2?'#47754b':'#6d9051'));o.rotation.set(.25,a,.35);} };
 const pot=(x,y,z,r,h)=>{const p=[[r*.6,0],[r*.75,.04],[r,h],[r*.9,h+.015],[r*.84,h-.02],[r*.7,.06],[0,.06]].map(([a,b])=>new T.Vector2(a,b));const o=M(new T.LatheGeometry(p,32),mat('#c39b77'));o.position.set(x,y,z);C(r*.85,.015,x,y+h-.025,z,mat('#413c2c'));};
 const chair=(out=false)=>{legs(.40,.39,.45,out?dark:wood);if(out){for(let z=-.2;z<.22;z+=.075)B(.48,.025,.055,0,.46,z,cloth);for(let y=.6;y<.9;y+=.09)B(.48,.065,.028,0,y,-.22,cloth);}else{B(.47,.09,.46,0,.46,0,cloth);B(.47,.35,.075,0,.73,-.215,cloth);}for(const x of [-.21,.21])R([x,.41,-.20],[x,.9,-.24],.022,out?dark:wood);};
 if(k==='plante-pot'||k==='grande-plante'||k==='plante-fleurie'){
  const big=k==='grande-plante';pot(0,0,0,big?.24:.15,big?.42:.23);if(big)R([0,.4,0],[.04,1.35,0],.025,wood);leaves(0,big?1.12:.35,0,big?.36:.17);if(k==='plante-fleurie')for(let i=0;i<5;i++){const a=i*1.25;S(.045,.03,.045,Math.cos(a)*.1,.55,Math.sin(a)*.1,mat('#c16d84'));}
 }else if(k==='tableau'){
  frame(.9,.65,.045);B(.86,.61,.025,0,.325,0,cream);for(let i=0;i<3;i++){const o=B(.22,.23,.012,-.24+i*.23,.26+(i%2)*.1,.022,mat(['#b96b4e','#648e83','#cca957'][i]));o.rotation.z=i*.22;}C(.065,.012,.22,.48,.025,mat('#d7b858')).rotation.x=Math.PI/2;
 }else if(k==='miroir'){
  frame(.65,1,.055,0,steel);B(.59,.94,.018,0,.5,0,mat('#c3dadc',1,.055));
 }else if(k==='suspension'){
  C(.09,.025,0,.69,0,dark);R([0,.25,0],[0,.69,0],.006,dark);const sh=M(new T.ConeGeometry(.25,.26,40,1,true),new T.MeshStandardMaterial({color:COLORS[s.finish]||'#b9915d',side:T.DoubleSide}));sh.position.y=.23;C(.23,.012,0,.10,0,cream);S(.05,.06,.05,0,.095,0,mat('#fff1bd'));
 }else if(k==='applique'){
  B(.12,.22,.025,0,.16,-.075,dark);R([0,.15,-.07],[0,.15,.06],.014);C(.1,.20,0,.24,.055,cloth);C(.09,.008,0,.14,.055,cream);
 }else if(k==='banquette'){
  legs(1.15,.42,.3,wood);B(1.4,.22,.62,0,.34,0,cloth);for(const x of [-.35,.35]){B(.68,.13,.54,x,.47,.03,cloth);B(.68,.46,.12,x,.7,-.25,cloth);}for(const x of [-.66,.66])B(.08,.30,.6,x,.53,0,cloth);
 }else if(k==='table-haute'||k==='table-exterieure'){
  const h=k==='table-haute'?1.05:.74;C(.34,.035,0,.02,0,dark);C(.055,h-.04,0,h/2,0,dark);if(k==='table-haute')B(.75,.045,.75,0,h-.022,0,wood);else for(let z=-.36;z<=.36;z+=.09)B(.8,.03,.07,0,h-.015,z,cloth);
 }else if(k==='tabouret'){
  legs(.32,.32,.72,wood);B(.44,.07,.44,0,.745,0,cloth);for(const z of [-.16,.16])R([-.16,.28,z],[.16,.28,z],.014);for(const x of [-.16,.16])R([x,.28,-.16],[x,.28,.16],.014);
 }else if(k==='chaise'||k==='chaise-exterieure')chair(k==='chaise-exterieure');
 else if(k==='nappe'){
  // Origin at the bottom of the hanging edge; tabletop lies at local y=.18.
  B(1.4,.004,.9,0,.178,0,cloth);for(const x of [-.698,.698])B(.004,.18,.9,x,.09,0,cloth);for(const z of [-.448,.448])B(1.4,.18,.004,0,.09,z,cloth);
 }else if(k==='porte-manteau'){
  C(.28,.025,0,.013,0,dark);C(.025,1.65,0,.84,0,wood);for(let i=0;i<6;i++){const a=i*Math.PI/3;R([0,1.55,0],[Math.cos(a)*.26,1.69,Math.sin(a)*.26],.014,wood);S(.025,.025,.025,Math.cos(a)*.26,1.69,Math.sin(a)*.26,wood);}
 }else if(k==='tapis'){
  B(1.2,.015,.8,0,.0075,0,dark);B(1.12,.004,.72,0,.015,0,cloth);for(let x=-.5;x<.51;x+=.06)B(.009,.002,.68,x,.018,0,mat('#867a60'));
 }else if(k==='ardoise'){
  for(const z of [-1,1]){for(const x of [-.26,.26])R([x,.02,z*.26],[x,1.04,0],.022,wood);const a=B(.53,.73,.027,0,.62,z*.13,dark);a.rotation.x=z*-.24;}B(.6,.05,.07,0,1.02,0,wood);
 }else if(k==='accueil'){
  B(1.2,1.04,.6,0,.52,0,wood);B(1.25,.06,.65,0,1.07,0,dark);B(1.10,.66,.025,0,.57,.31,cloth);B(.85,.025,.35,0,.83,-.35,wood);
 }else if(k==='desserts'){
  C(.22,.04,0,.02,0,cream);C(.025,.13,0,.10,0,steel);C(.24,.025,0,.18,0,cream);for(let i=0;i<5;i++){const a=i*1.256;C(.045,.06,Math.cos(a)*.12,.225,Math.sin(a)*.12,mat('#ba8a52'));S(.04,.02,.04,Math.cos(a)*.12,.265,Math.sin(a)*.12,cream);}const o=M(new T.SphereGeometry(.235,32,20,0,Math.PI*2,0,Math.PI/2),glass);o.position.y=.20;C(.025,.04,0,.455,0,steel);
 }else if(k==='parasol'){
  B(.6,.06,.6,0,.03,0,dark);C(.025,2.4,0,1.2,0,wood);const can=M(new T.ConeGeometry(1.2,.4,32,1,true),new T.MeshStandardMaterial({color:COLORS[s.finish]||'#e3d4b0',side:T.DoubleSide}));can.position.y=2.15;for(let i=0;i<8;i++){const a=i*Math.PI/4;R([0,2.35,0],[Math.cos(a)*1.18,1.95,Math.sin(a)*1.18],.008,steel);}
 }else if(k==='jardiniere'){
  B(1.2,.4,.42,0,.2,0,wood);B(1.12,.012,.34,0,.4,0,mat('#413c2c'));for(const x of [-.4,0,.4])leaves(x,.53,0,.19);
 }else if(k==='barriere'){
  for(const x of [-.72,.72]){B(.3,.04,.35,x,.02,0,dark);R([x,.02,0],[x,1.05,0],.025,dark);}for(const y of [.15,1])B(1.5,.04,.04,0,y,0,dark);for(let x=-.6;x<=.6;x+=.15)R([x,.15,0],[x,1,0],.012,dark);
 }else if(k==='enseigne'){
  B(1.8,.5,.08,0,.25,0,wood);B(1.7,.4,.025,0,.25,.055,cloth);for(const x of [-.7,.7])B(.035,.32,.14,x,.20,-.03,dark);
 }else if(k==='vitrine'||k==='porte-vitree'){
  const w=k==='vitrine'?2:1,h=k==='vitrine'?2:2.15;frame(w,h,.10,0,dark);B(w-.07,h-.08,.012,0,h/2,0,glass);if(k==='vitrine')B(.04,h,.12,0,h/2,0,dark);else{B(.035,.38,.04,w*.35,1.05,.085,steel);B(w,.14,.12,0,.07,0,dark);}
 }else if(k==='store'){
  B(3,.16,.17,0,.4,-.78,cream);const a=B(3,.025,1.8,0,.24,0,cloth);a.rotation.x=.22;for(let x=-1.38;x<1.5;x+=.4){const st=B(.17,.028,1.8,x,.26,0,cream);st.rotation.x=.22;}B(3,.16,.02,0,.04,.87,cloth);for(const x of [-1.25,1.25]){R([x,.4,-.75],[x,.08,.82],.017,steel);}
 }else if(k==='gondole'){
  B(1.2,.06,.9,0,.03,0,dark);B(1.18,1.8,.04,0,.9,0,cream);for(const x of [-.58,.58])R([x,0,0],[x,1.8,0],.025,steel);for(const sign of [-1,1])for(const y of [.18,.64,1.1,1.56]){B(1.2,.025,.40,0,y,sign*.24,cream);B(1.2,.055,.02,0,y+.016,sign*.44,cloth);}
 }else if(k==='etal'){
  legs(1.1,.62,.75,wood);B(1.3,.09,.85,0,.76,0,wood);for(const x of [-.32,.32]){crate(x,.8,0,.59,.65);for(let i=0;i<12;i++){const xx=x-.19+(i%4)*.125,zz=-.2+Math.floor(i/4)*.18;S(.06,.055,.065,xx,.98,zz,mat(x<0?'#b7503b':'#7b9b45'));R([xx,1.02,zz],[xx,1.06,zz],.004,wood);}}
 }else if(k==='froid-libre-service'){
  B(1.3,2,.07,0,1,-.38,cream);B(1.3,.24,.85,0,.12,0,cloth);B(1.3,.16,.85,0,1.92,0,cream);for(const x of [-.63,.63]){B(.04,1.8,.7,x,1,-.025,cream);B(.015,1.5,.67,x,1.08,.015,glass);}for(const y of [.3,.7,1.1,1.5]){B(1.24,.025,.68,0,y,.02,steel);B(1.24,.05,.02,0,y+.02,.36,cloth);}B(1.15,.025,.02,0,1.82,-.23,cream);
 }else if(k==='caisse-tapis'){
  B(1.8,.78,.85,0,.39,0,cream);B(1.75,.05,.82,0,.81,0,dark);B(1.12,.018,.55,-.25,.847,0,mat('#455051'));for(const z of [-.31,.31])B(1.2,.04,.035,-.25,.86,z,steel);B(.40,.1,.50,.60,.86,0,cloth);R([.62,.90,-.23],[.62,1.13,-.23],.025,dark);B(.30,.22,.035,.62,1.15,-.23,dark).rotation.x=-.2;
 }else if(k==='chariot'){
  const wheel=(x,z)=>{const o=C(.065,.025,x,.065,z,dark);o.rotation.z=Math.PI/2;};for(const x of [-.25,.25])for(const z of [-.33,.33])wheel(x,z);for(const x of [-.25,.25]){R([x,.14,-.33],[x,.14,.33],.016,steel);for(const z of [-.33,.33])R([x,.07,z],[x,.18,z],.014,steel);R([x,.18,.33],[x,.48,.30],.014,steel);}for(const x of [-.25,.25])R([x,.15,-.36],[x,.85,-.36],.016,steel);for(const z of [-.34,.34])R([-.25,.18,z],[.25,.18,z],.016,steel);R([-.28,.96,-.41],[.28,.96,-.41],.022,cloth);for(const x of [-.25,.25])R([x,.85,-.36],[x,.96,-.41],.016,steel);
  for(let z=-.32;z<.39;z+=.07){R([-.24,.48,z],[.24,.48,z],.005,steel);for(const x of [-.27,.27])R([x*.80,.48,z],[x,.86,z],.005,steel);}for(let x=-.24;x<.25;x+=.06)for(const z of [-.34,.39])R([x,.48,z],[x,.86,z],.005,steel);for(const y of [.49,.65,.86]){for(const x of [-.27,.27])R([x,y,-.34],[x,y,.39],.008,steel);for(const z of [-.34,.39])R([-.27,y,z],[.27,y,z],.008,steel);}
 }else if(k==='panier'){
  B(.43,.025,.27,0,.0125,0,cloth);for(const sign of [-1,1])for(let i=0;i<3;i++){B(.48,.025,.016,0,.06+i*.06,sign*.15,cloth);B(.016,.025,.3,sign*.23,.06+i*.06,0,cloth);}for(const x of [-.23,.23])for(const z of [-.15,.15])B(.02,.23,.02,x,.115,z,cloth);for(const z of [-.09,.09]){R([-.22,.23,z],[-.17,.47,z],.01,dark);R([-.17,.47,z],[.17,.47,z],.01,dark);R([.17,.47,z],[.22,.23,z],.01,dark);}
 }else if(k==='cagette')crate(0,0,0,.6,.4);
 else if(k==='cartons'){
  B(.6,.45,.4,0,.225,0,mat('#b99565'));B(.05,.005,.4,0,.453,0,mat('#dec99c'));B(.05,.45,.004,0,.225,.202,mat('#dec99c'));B(.17,.11,.004,.14,.28,.205,cream);
 }else if(k==='palette'){
  for(const z of [-.35,0,.35])B(1.2,.022,.1,0,.012,z);for(const x of [-.5,0,.5])for(const z of [-.3,0,.3])B(.12,.08,.12,x,.062,z);for(let z=-.35;z<.4;z+=.175)B(1.2,.022,.12,0,.122,z);
 }else if(s.family==='restaurant-client'){
  const seated=s.pose==='assis',old=k.includes('age')||k.includes('canne'),wheel=k.includes('fauteuil'),female=s.sex==='femme';
  const skin=mat(s.skin),pants=mat('#35434d'),hair=old?'#b7b6af':female?'#34251f':'#795136',rig={arms:[],legs:[]};
  // Reuse the existing adult face and hair, with no change to the original generator.
  const adult=creerPersonnage(s.sex,{skin:s.skin,hair,hairStyle:female?'attache':'court',jewelry:false});const head=new T.Group();head.name='Tete adulte reutilisee';
  for(const o of [...adult.children]){if(new T.Box3().setFromObject(o).getCenter(new T.Vector3()).y>=1.49)head.add(o);else o.traverse(n=>{n.geometry?.dispose();});}
  head.position.y=seated?-.36:0;g.add(head);const dy=seated?-.36:0;
  R([0,1.39+dy,0],[0,1.53+dy,0],.066,skin);
  const torso=M(new T.LatheGeometry([[.17,.96],[.18,1.08],[.17,1.20],[female?.195:.21,1.38],[.08,1.44]].map(([r,y])=>new T.Vector2(r,y+dy)),32),cloth);torso.scale.z=.66;
  B(.33,.14,.20,0,.95+dy,0,pants);
  for(const sign of [-1,1]){
   const arm=new T.Group();arm.position.set(sign*.20,1.38+dy,0);g.add(arm);rig.arms.push(arm);
   const elbow=[sign*.10,-.23,seated?.12:0],wrist=[sign*.11,seated?-.30:-.40,seated?.31:.01];R([0,0,0],elbow,.061,cloth,arm);S(.059,.059,.059,...elbow,cloth,arm);R(elbow,wrist,.05,cloth,arm);
   const hand=creerMain({skin:s.skin,nailsShort:true,jewelry:false,nailPolish:false});hand.position.set(wrist[0],wrist[1]-.065,wrist[2]);hand.scale.x=-sign;arm.add(hand);
   const leg=new T.Group();leg.position.set(sign*.10,.91+dy,0);g.add(leg);rig.legs.push(leg);
   const knee=seated?[0,-.05,.35]:[0,-.37,0],ankle=seated?[0,wheel?-.35:-.44,.38]:[0,-.77,0];R([0,0,0],knee,.073,pants,leg);S(.072,.072,.072,...knee,pants,leg);R(knee,ankle,.063,pants,leg);S(.073,.055,.13,0,ankle[1]-.045,ankle[2]+.055,dark,leg);
  }
  if(old){const grip=seated?.74:.93;R([.37,.02,.14],[.37,grip,.12],.013,wood);R([.37,grip,.12],[.29,grip+.01,.12],.014,wood);C(.024,.025,.37,.012,.14,dark);}
  if(wheel){
   B(.44,.09,.43,0,.44,.03,dark);B(.44,.43,.075,0,.70,-.19,cloth);for(const sign of [-1,1]){const x=sign*.30;ring(.30,.018,x,.31,-.04,dark).rotation.y=Math.PI/2;ring(.265,.009,x+sign*.025,.31,-.04,steel).rotation.y=Math.PI/2;for(let i=0;i<12;i++){const a=i*Math.PI/6;R([x,.31,-.04],[x,.31+Math.sin(a)*.285,-.04+Math.cos(a)*.285],.003,steel);}const w=C(.07,.025,sign*.22,.08,.47,dark);w.rotation.z=Math.PI/2;R([sign*.23,.18,-.21],[sign*.23,.73,-.21],.016,steel);R([sign*.23,.18,-.21],[sign*.23,.18,.45],.016,steel);R([sign*.23,.58,.04],[sign*.23,.58,.33],.016,steel);B(.07,.035,.34,sign*.23,.64,.08,dark);B(.16,.02,.17,sign*.13,.09,.51,dark);R([sign*.23,.7,-.21],[sign*.23,.88,-.28],.015,steel);}
  }
  g.userData.clientRig=rig;g.userData.walkable=!seated;g.userData.cane=old;
 }else throw Error('Modèle restaurant inconnu : '+k);
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
 if(!size.toArray().every(v=>Number.isFinite(v)&&v>0))throw Error('Volume restaurant invalide '+s.id);
 g.position.set(-center.x,-bounds.min.y,-center.z);const fit=new T.Group();fit.add(g);fit.scale.set(...s.size.map((v,i)=>v/size.getComponent(i)));const root=new T.Group();root.add(fit);root.name=s.name;root.userData.restaurantKind=k;root.userData.clientRig=g.userData.clientRig;root.userData.walkable=g.userData.walkable;root.userData.cane=g.userData.cane;
 // Shared materials within this instance only; dispose unused allocations immediately.
 const used=new Set();root.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])used.add(m);});for(const m of [...cache.values(),glass])if(!used.has(m))m.dispose();
 return root;
}
// Stateless, opt-in. The host owns RAF, path following and prefers-reduced-motion.
// Calling with enabled:false restores the exact rest pose. No timer is created here.
export function animerClient(root,seconds,{enabled=false}={}){
 const rig=root?.userData.clientRig;if(!rig)return false;
 const phase=enabled&&root.userData.walkable&&Number.isFinite(seconds)?Math.sin(seconds*4):0;
 rig.legs.forEach((g,i)=>g.rotation.x=phase*(i?-.14:.14));rig.arms.forEach((g,i)=>g.rotation.x=root.userData.cane&&i===1?0:phase*(i?.075:-.075));return phase!==0;
}
