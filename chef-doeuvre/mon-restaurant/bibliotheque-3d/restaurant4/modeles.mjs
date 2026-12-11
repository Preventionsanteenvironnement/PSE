import {T,outils,fitted} from '../restaurant3/commun.mjs';
import {BY_ID} from '../catalogue.mjs';
import {makeEquipment} from '../models.mjs';
import {helpersNeutres} from './helpers-neutres.mjs';
import {creerPersonne4} from './personnes.mjs';
export function reprendre(id,finish){
 if(!BY_ID[id]||id.startsWith('resto4-'))throw Error('Réemploi absent ou récursif : '+id);
 const spec={...BY_ID[id],...(finish?{finish}:{})};
 const H=['restaurant-prop','restaurant-client','restaurant2-prop','restaurant2-personne','restaurant3-prop','work-machine','safety-prop'].includes(spec.family)?{}:helpersNeutres();
 const g=makeEquipment(spec,H);if(H.materials){const used=new Set();g.traverse(o=>{if(o.isMesh)for(const m of Array.isArray(o.material)?o.material:[o.material])used.add(m);});for(const m of Object.values(H.materials))if(!used.has(m))m.dispose();}g.userData.reemploi=id;return g;
}
function retirer(g,predicate){g.updateMatrixWorld(true);const list=[];g.traverse(o=>{if(o.isMesh){const b=new T.Box3().setFromObject(o);if(predicate(b.getCenter(new T.Vector3()),b.getSize(new T.Vector3()),o))list.push(o);}});for(const o of list)o.removeFromParent();return list.length;}
export function creerRestaurant4(s){
 if(s.kind==='personne')return creerPersonne4(s);
 const g=new T.Group(),a=outils(g,s),{box:B,rod:R,ell:S,cyl:C,ring,group,path,mat,steel,dark,wood,cream,paint,red,gold,glass,handle,tray}=a;
 const blue=mat('#308cb9'),black=mat('#191919'),orange=mat('#ab6b23'),white=mat('#fbfbef'),yellow=mat('#ffda23');
 const k=s.kind;let base;
 if(s.baseId){base=reprendre(s.baseId,s.finish==='inox'?undefined:s.finish);g.add(base);}
 const cross=(x,y,z,sz=.15,p=g)=>{R([x-sz,y-sz,z],[x+sz,y+sz,z],sz*.17,red,p);R([x-sz,y+sz,z],[x+sz,y-sz,z],sz*.17,red,p);};
 const sheet=(x,y,z,w=.2,h=.28,p=g)=>B(w,h,.012,x,y,z,cream,p);
 const tag=(x,y,z,p=g)=>{sheet(x,y,z,.22,.28,p);ring(.021,.007,x,y+.18,z,dark,p);cross(x,y,z+.014,.065,p);};
 const caseBox=(x,y,z,p=g)=>{B(.38,.25,.11,x,y,z,paint,p);handle(x,y+.145,z,.16,steel,p);for(const q of [-1,1])B(.025,.025,.02,x+q*.12,y+.09,z+.062,gold,p);};
 const book=(x,y,z,sz=.45,p=g)=>{B(sz,.025,sz*.65,x,y,z,paint,p);for(const q of [-1,1]){B(sz*.46,.018,sz*.60,x+q*sz*.24,y+.025,z,cream,p).rotation.z=q*.10;for(let i=0;i<4;i++)B(sz*.30,.003,.006,x+q*sz*.24,y+.04,z-sz*.19+i*sz*.11,dark,p);}R([x,y+.035,z-sz*.31],[x,y+.035,z+sz*.31],.012,red,p);};
 if(k==='froid-joint'){
  const hinge=base.userData.hinge;hinge.rotation.y=-.23;
  path([[.34,1.9,.51],[.39,1.6,.57],[.40,.75,.70],[.25,.42,.71]],.024,dark);
  for(let i=0;i<11;i++)S(.075,.055,.065,.27+(i%3)*.035,.25+i*.12,.51,white);S(.18,.05,.06,.10,1.96,.50,white);
  B(.19,.12,.02,.22,2.095,.46,red);C(.025,.02,.22,2.095,.48,yellow).rotation.x=Math.PI/2;
 }else if(k==='lave-vaisselle-fuite'){
  S(.58,.018,.50,.1,.02,.22,blue);path([[.25,.7,.41],[.30,.3,.44],[.35,.03,.5]],.025,blue);
 }else if(k==='friteuse-cordon'){
  B(.31,.045,.45,0,.98,0,black);for(let i=0;i<9;i++)S(.022,.012,.02,(i%3-1)*.08,1.012,(Math.floor(i/3)-1)*.10,orange);
  path([[.17,.65,-.25],[.38,.50,0],[.37,.16,.25]],.03,black);path([[.42,.10,.32],[.46,.06,.47],[.34,.04,.5]],.03,black);
  for(const x of [.36,.40])R([x,.17,.25],[x+.015,.11,.30],.009,gold);
  for(let i=0;i<4;i++)B(.035,.025,.035,.37,.22+i*.035,.22,red).rotation.z=.5;
 }else if(k==='hotte-graisse'){
  for(let i=0;i<12;i++){const x=-1.05+i*.19;B(.12,.06,1.06,x,.07,0,orange);S(.035,.10,.035,x,.025,.57,orange);}B(2.1,.14,.02,0,.20,.65,orange);for(let i=0;i<9;i++){S(.10,.09,.015,-.95+i*.23,.21,.672,orange);R([-.95+i*.23,.18,.67],[-.92+i*.23,.04,.67],.018,orange);}
 }else if(k==='fourneau-flamme'){
  const flame=group('flamme-jaune',.30,.9,.20);for(let i=0;i<5;i++){const o=new T.Mesh(new T.ConeGeometry(.035+i%2*.015,.18+i*.045,7),i%2?orange:yellow);o.position.set((i-2)*.045,.09+i*.022,(i%2)*.03);o.rotation.z=(i-2)*.16;flame.add(o);}flame.userData.stylise=true;
 }else if(k==='trancheuse-protecteur'){
  // Reuse the unguarded machine body, then model a genuinely split guard as two solids.
  const guard=group('protecteur-fendu',.05,.35,-.04);guard.rotation.y=Math.PI/2;const sh=new T.Shape();sh.moveTo(-.22,-.13);sh.lineTo(-.025,-.13);sh.lineTo(.025,-.025);sh.lineTo(-.018,.04);sh.lineTo(.025,.16);sh.lineTo(-.19,.16);sh.closePath();
  for(const sign of [-1,1]){const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false}),white);o.scale.x=sign;o.position.x=sign*.025;guard.add(o);}path([[.065,.23,-.02],[.065,.31,-.07],[.065,.38,-.025],[.065,.49,-.07]],.012,dark);
 }else if(k==='prise-arrachee'){
  B(.28,.36,.025,0,.18,0,cream);S(.12,.15,.014,0,.18,.02,black);
  const q=group('prise-detachee',.035,.16,.14);q.rotation.z=.38;B(.20,.24,.05,0,0,0,white,q);for(const x of [-.04,.04])C(.013,.015,x,0,.034,black,.013,q).rotation.x=Math.PI/2;
  for(const x of [-.07,.07])path([[x,.25,.02],[x,.29,.12],[x,.20,.14]],.009,x<0?blue:orange);
 }else if(k==='neon-defaillant'){
  B(1.2,.045,.18,0,.10,0,steel);for(const z of [-.05,.05]){R([-.53,.055,z],[0,.055,z],.024,white);R([[0,.055,z]][0],[.53,.055,z],.024,black);}B(.06,.08,.2,0,.065,0,dark);R([-.53,.06,.12],[0,.06,.12],.026,white);R([0,.06,.12],[.53,.06,.12],.026,black);
 }else if(k==='lave-mains-casse'){
  retirer(base,(c,v)=>c.y<.20&&c.z>0&&v.x>.08);B(.20,.04,.12,.21,.025,.21,red).rotation.z=.45;R([0,.18,.02],[.025,.11,.05],.018,steel);R([.07,.07,.07],[.15,.03,.18],.018,steel);
 }else if(k==='extincteur-rouge'){
  // Verification label absent: empty inspection loop. Neutral body markings retained.
  const gauge=group('manometre-rouge',0,.52,.13);ring(.072,.009,0,0,.01,cream,gauge);C(.068,.022,0,0,0,red,.068,gauge).rotation.x=Math.PI/2;
  for(let i=0;i<13;i++){const t=i*Math.PI/12;R([Math.cos(t)*.042,Math.sin(t)*.042,.016],[Math.cos(t)*.057,Math.sin(t)*.057,.016],.009,i<8?red:mat('#3a8c63'),gauge);}R([0,0,.023],[.048,.013,.023],.007,dark,gauge);ring(.045,.007,.08,.35,.13,steel);
 }else if(k==='chaise-cassee'){
  retirer(base,(c,v)=>c.x>.10&&c.z>.08&&c.y<.43&&v.x<.18);R([.19,.35,.18],[.19,.43,.18],.025,wood);R([.28,.025,.25],[.48,.03,.30],.027,wood);B(.10,.015,.05,.22,.027,.29,red);
 }else if(k==='dalle-fissuree'){
  B(1.2,.025,1.2,0,.0125,0,cream);for(const x of [-.3,.3])B(.008,.002,1.2,x,.027,0,dark);for(const z of [-.3,.3])B(1.2,.002,.008,0,.027,z,dark);
  for(const pts of [[[-.56,.028,-.5],[-.25,.028,-.25],[-.07,.028,-.31],[.05,.028,.03],[.30,.028,.24],[.53,.028,.5]],[[.05,.028,.03],[-.21,.028,.21],[-.40,.028,.52]]])for(let i=1;i<pts.length;i++)R(pts[i-1],pts[i],.015,black);
 }else if(k==='etagere-pliee'){
  retirer(base,(c,v)=>(c.y>.5&&c.y<1.6&&v.y<.09&&v.x>.6)||(v.y>1&&Math.abs(c.x)>.3&&c.z>0));
  for(const sign of [-1,1]){B(.61,.04,.5,sign*.29,.89,0,steel).rotation.z=sign*.42;B(.42,.30,.34,sign*.28,1.04,0,wood).rotation.z=sign*.1;}
  R([-.58,1.02,.27],[0,.69,.27],.026,dark);R([0,.69,.27],[.58,1.02,.27],.026,dark);R([-.53,.08,.2],[-.43,1.77,.2],.03,red);R([.53,.08,.2],[.44,1.77,.2],.03,steel);
 }else if(k==='chariot-roue'){
  retirer(base,(c,v)=>c.x>.2&&c.z>.1&&c.y<.15);base.rotation.z=-.09;base.position.y=.04;
  C(.095,.035,.48,.1,.24,black).rotation.x=Math.PI/2;C(.045,.04,.48,.1,.25,steel).rotation.x=Math.PI/2;R([.34,.10,.17],[.36,.05,.19],.018,red);
 }else if(k==='poubelle-pedale'){
  retirer(base,(c,v)=>c.y<.1&&c.z>.10&&v.x>.07);B(.15,.025,.10,.19,.02,.25,red).rotation.y=.6;R([0,.05,.12],[.02,.08,.16],.015,steel);
 }else if(k==='robinet-goutte'){
  path([[0,.12,-.1],[0,.54,-.1],[0,.57,.10],[0,.48,.14]],.025,steel);B(.18,.03,.05,0,.43,-.1,steel);
  for(let i=0;i<3;i++){S(.028,.04,.028,0,.37-i*.10,.14,blue);const q=C(.027,.04,0,.41-i*.10,.14,blue,0);}
  S(.16,.008,.15,0,.012,.12,blue);
 }else if(k==='hors-service'){tag(0,.15,0);ring(.038,.008,0,.38,0,steel);
 }else if(k==='consignation'){B(.10,.12,.06,0,.28,0,red);ring(.039,.010,0,.37,0,steel);tag(0,.08,.04);R([0,.24,.04],[0,.19,.04],.007,dark);
 }else if(k==='balisage'){
  for(const x of [-1,1]){C(.20,.08,x,.04,0,dark);C(.12,.65,x,.4,0,orange,.025);C(.083,.12,x,.42,0,white,.065);}
  B(2,.12,.015,0,.70,0,white);for(let i=0;i<11;i++)B(.12,.12,.02,-.92+i*.18,.70,.003,red).rotation.z=.38;
 }else if(k==='registre'){
  C(.26,.045,0,.023,0,dark);R([0,.04,0],[0,1.03,0],.035,steel);const top=group('pupitre',0,1.07,0);top.rotation.x=.18;B(.61,.04,.44,0,0,0,wood,top);book(0,.04,0,.50,top);
 }else if(k==='signalements'){
  B(1,.75,.035,0,.375,0,wood);B(.94,.69,.01,0,.375,.026,cream);for(let i=0;i<6;i++){const x=(i%3-1)*.29,y=.19+Math.floor(i/3)*.35;sheet(x,y,.04,.23,.27);S(.015,.015,.012,x,y+.11,.06,red);cross(x,y,.052,.045);}
 }else if(k==='telephone'){
  B(.22,.38,.07,0,.20,0,cream);for(let i=0;i<12;i++)B(.025,.025,.015,(i%3-1)*.037,.11+Math.floor(i/3)*.037,.046,dark);
  const q=group('combine',-.095,.25,.07);B(.045,.25,.055,0,0,0,dark,q);for(const yy of [-.12,.12])S(.045,.04,.035,0,yy,0,dark,q);path([[-.09,.12,.08],[-.14,.02,.10],[-.05,.02,.10],[0,.10,.03]],.008,dark);
 }else if(k==='caisse-outils'){
  tray(.48,.16,.26,0,0,0,paint);handle(0,.27,0,.30,dark);for(const x of [-.13,0,.13]){R([x,.05,-.08],[x,.20,.08],.012,steel);B(.045,.06,.04,x,.18,.06,red);}
 }else if(k==='multimetre'){
  B(.14,.07,.22,0,.035,0,yellow);B(.10,.012,.065,0,.077,-.055,dark);C(.028,.015,0,.085,.025,dark);
  for(const sign of [-1,1]){path([[sign*.04,.07,.1],[sign*.12,.02,.16],[sign*.14,.018,-.13]],.007,sign<0?red:black);R([sign*.14,.018,-.13],[sign*.14,.018,-.22],.012,sign<0?red:black);R([sign*.14,.018,-.22],[sign*.14,.018,-.26],.004,steel);}
 }else if(k==='mallette'){caseBox(0,.13,0);
 }else if(k==='carton-pieces'){
  tray(.48,.22,.38,0,0,0,wood);for(const sign of [-1,1])B(.22,.015,.36,sign*.26,.25,0,wood).rotation.z=sign*.4;
  for(let i=0;i<5;i++){ring(.045,.012,-.15+i*.07,.07,0,steel).rotation.x=Math.PI/2;C(.025,.09,-.13+i*.065,.08,.08,dark);}
 }else if(k==='joint-neuf'){
  path([[-.23,.03,-.15],[.23,.03,-.15],[.25,.03,.15],[-.23,.03,.15],[-.23,.03,-.15]],.018,dark);B(.15,.03,.08,0,.032,-.15,cream);
 }else if(['veste-pliee','pantalon-plie','tablier-plie'].includes(k)){
  for(let i=0;i<3;i++)B(.38-i*.015,.018,.28,0,.01+i*.017,0,paint);if(k==='veste-pliee'){for(const sign of [-1,1])B(.10,.025,.20,sign*.14,.062,0,cream).rotation.y=sign*.2;for(let i=0;i<3;i++)S(.005,.004,.005,.01,.067,-.08+i*.06,dark);}if(k==='pantalon-plie')B(.008,.003,.27,0,.058,0,dark);if(k==='tablier-plie')path([[-.11,.05,-.1],[-.14,.08,-.14],[.14,.08,-.14],[.11,.05,-.1]],.009,cream);
 }else if(k==='boite-chaussures'){
  tray(.42,.14,.32,0,0,0,wood);for(const x of [-.09,.09]){S(.068,.05,.12,x,.13,.025,dark);B(.12,.025,.23,x,.092,.03,black);S(.056,.035,.045,x,.16,.08,steel);}B(.40,.02,.18,0,.19,-.12,wood).rotation.x=.5;
 }else if(k==='charlottes'||k==='gants-sachet'){
  B(.30,.015,.25,0,.008,0,cream);if(k==='charlottes')for(let i=0;i<6;i++)S(.06,.018,.065,(i%3-1)*.07,.03+Math.floor(i/3)*.02,0,white);else for(const sign of [-1,1]){B(.08,.02,.08,sign*.075,.03,.025,blue);for(let i=0;i<4;i++)R([sign*.075-.027+i*.018,.03,-.01],[sign*.075-.027+i*.018,.03,-.09-(i%2)*.01],.008,blue);R([sign*.11,.03,.02],[sign*.14,.03,-.01],.011,blue);}B(.30,.006,.25,0,.06,0,glass);
 }else if(k==='casier-ouvert'){
  B(.40,.03,.48,0,.015,0,steel);for(const x of [-.19,.19])B(.025,1.82,.48,x,.92,0,paint);B(.40,1.82,.02,0,.92,-.23,paint);B(.40,.025,.48,0,1.84,0,paint);B(.38,.025,.45,0,1.55,0,steel);R([-.17,1.5,0],[.17,1.5,0],.014,steel);
  path([[0,1.48,0],[.035,1.44,0],[0,1.40,0]],.008,dark);path([[0,1.40,0],[-.14,1.30,0],[.14,1.30,0],[0,1.40,0]],.008,wood);
  const door=group('porte-ouverte',-.20,0,.24);door.rotation.y=-1.2;B(.38,1.8,.025,.19,.93,0,paint,door);handle(.32,1,0,.04,dark,door);
 }else if(k==='tableau-accueil'){
  for(const x of [-.52,.52]){R([x,.03,0],[x,1.8,0],.022,steel);B(.07,.04,.62,x,.025,0,dark);}B(1.2,.85,.04,0,1.38,0,white);
  for(const x of [-.36,0,.36]){B(.22,.20,.016,x,1.38,.033,paint);if(x<.3)R([x+.12,1.38,.044],[x+.23,1.38,.044],.012,dark);}
 }else if(k==='consignes'){
  B(.65,.85,.015,0,.425,0,cream);for(let i=0;i<4;i++){const x=i%2?.17:-.17,y=i<2?.64:.23;ring(.12,.012,x,y,.019,i===0?red:blue);if(i===0)cross(x,y,.025,.07);if(i===1){S(.04,.04,.02,x,y+.04,.03,white);B(.12,.08,.015,x,y-.03,.03,white);}if(i===2){B(.12,.06,.015,x,y,.03,blue);R([x-.05,y-.04,.04],[x+.05,y+.04,.04],.014,white);}if(i===3){B(.12,.025,.015,x,y,.03,white);B(.025,.12,.015,x,y,.03,white);}}
 }else if(k==='plan-evacuation'){
  B(.85,.65,.015,0,.325,0,cream);for(const x of [-.34,-.06,.31])B(.012,.43,.012,x,.34,.018,dark);for(const y of [.12,.55])B(.66,.012,.012,0,y,.018,dark);B(.20,.012,.012,-.22,.32,.018,dark);path([[-.22,.20,.035],[-.16,.27,.035],[.15,.27,.035],[.15,.48,.035]],.018,mat('#247b51'));R([.15,.48,.035],[.10,.42,.035],.016,mat('#247b51'));R([.15,.48,.035],[.20,.42,.035],.016,mat('#247b51'));S(.028,.028,.016,-.22,.20,.05,blue);
 }else if(k==='livret'){book(0,.012,0,.32);
 }else if(k==='badge'){
  B(.095,.12,.012,0,.06,0,cream);S(.017,.017,.007,-.021,.08,.01,paint);B(.028,.024,.008,-.021,.051,.01,paint);B(.04,.008,.008,.02,.08,.01,dark);B(.065,.005,.008,0,.03,.01,dark);ring(.012,.004,0,.13,0,steel);
 }else if(k==='bureau-recrutement'){
  const desk=reprendre('resto3-bistrot-table-4',s.finish);g.add(desk);for(const sign of [-1,1]){const c=reprendre('resto2-chaise-bistrot',s.finish);c.position.set(sign*.73,0,sign*.45);c.rotation.y=-sign*Math.PI/2;g.add(c);}B(.32,.03,.24,0,.76,0,wood);sheet(0,.785,0,.28,.20).rotation.x=-Math.PI/2;
 }else throw Error('Modèle du lot 4 absent : '+k);
 const root=fitted(g,s.size);root.name=s.name;Object.assign(root.userData,{catalogueId:s.id,kind:k,placement:s.placement,defaultY:s.defaultY,finish:s.finish,baseId:s.baseId,etat:s.packet===1?'degrade':'accessoire',signalVisuel:s.signalVisuel,indicatif:true});
 return root;
}
