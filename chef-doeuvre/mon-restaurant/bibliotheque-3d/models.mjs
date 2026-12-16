import {creerModele50} from './restaurant50/modeles.mjs';
import {creerRestaurant23} from './restaurant23/modeles.mjs';
import {creerObjet28} from './restaurant28/modeles.mjs';
import {BY_ID as BY_ID_TOUS} from './catalogue.mjs';
import {creerRestaurant20} from './restaurant20/modeles.mjs';
import {creerRestaurant18} from './restaurant18/modeles.mjs';
import {creerRestaurant17} from './restaurant17/modeles.mjs';
import {creerRestaurant16} from './restaurant16/modeles.mjs';
import {creerRestaurant15} from './restaurant15/modeles.mjs';
import {creerRestaurant14} from './restaurant14/modeles.mjs';
import {creerRestaurant13} from './restaurant13/modeles.mjs';
import {creerRestaurant12} from './restaurant12/modeles.mjs';
import {creerRestaurant11} from './restaurant11/modeles.mjs';
import {creerRestaurant10} from './restaurant10/modeles.mjs';
import {creerRestaurant9} from './restaurant9/modeles.mjs';
import {creerRestaurant8} from './restaurant8/modeles.mjs';
import {creerRestaurant7} from './restaurant7/modeles.mjs';
import {creerRestaurant5} from './restaurant5/modeles.mjs';
import {creerRestaurant4} from './restaurant4/modeles.mjs';
import {creerRestaurant3} from './restaurant3/modeles.mjs';
import {creerRestaurant2} from './restaurant2/modeles.mjs';
import {creerRestaurant} from './restaurant/modeles.mjs';
import {creerPsr} from './psr/modeles.mjs';
import {creerMachine} from './machines/modeles.mjs';
import {creerSecurite} from './securite/modeles.mjs';
import {creerEntretien} from './entretien/modeles.mjs';
import {creerUstensile} from './preparation/modeles.mjs';
import {creerService} from './service/modeles.mjs';
import {creerPersonnage} from './personnages-modeles.mjs';
import * as THREE from 'three';
import {creerModele} from './equipements-individuels-modeles.mjs';
// All catalogue entries produce geometry. Photos are references only.
export function makeEquipment(s,H){
 // Lot 28 de Codex (objets d'un vrai restaurant, 13/12/2026) : les objets déjà existants sont fabriqués par le jeu (injection).
 if(s.family==='restaurant28-prop')return creerObjet28(s,{creerExistant:id=>makeEquipment(BY_ID_TOUS[id],H),ficheParId:id=>BY_ID_TOUS[id]});
 if(s.family==='restaurant50-prop'||/^resto50-/.test(s.id))return creerModele50(s); // lot 50 (déco : sans famille)
 if(s.family==='restaurant23-scene')return creerRestaurant23(s);
 if(s.family==='restaurant20-prop')return creerRestaurant20(s);
 if(s.family==='restaurant18-scene'||s.family==='restaurant18-prop')return creerRestaurant18(s);
 if(s.family==='restaurant17-prop')return creerRestaurant17(s);
 if(s.family==='restaurant16-prop')return creerRestaurant16(s);
 if(s.family==='restaurant15-prop')return creerRestaurant15(s);
 if(s.family==='restaurant14-prop')return creerRestaurant14(s);
 if(s.family==='restaurant13-prop')return creerRestaurant13(s);
 if(s.family==='restaurant12-prop')return creerRestaurant12(s);
 if(s.family==='restaurant11-prop')return creerRestaurant11(s);
 if(s.family==='restaurant10-prop')return creerRestaurant10(s);
 if(s.family==='restaurant9-prop')return creerRestaurant9(s);
 if(s.family==='restaurant8-prop')return creerRestaurant8(s);
 if(s.family==='restaurant7-prop')return creerRestaurant7(s);
 if(s.family==='restaurant5-prop')return creerRestaurant5(s);
 if(s.family==='restaurant4-prop')return creerRestaurant4(s);
 if(s.family==='restaurant3-prop')return creerRestaurant3(s);
 if(s.family==='restaurant2-prop'||s.family==='restaurant2-personne')return creerRestaurant2(s);
 if(s.family==='restaurant-prop'||s.family==='restaurant-client')return creerRestaurant(s);
 if(s.family==='psr-safety')return creerPsr(s);
 if(s.family==='work-machine')return creerMachine(s);
 if(s.family==='safety-prop')return creerSecurite(s);
 if(s.family==='cleaning-tool')return creerEntretien(s);
 if(s.family==='kitchen-utensil')return creerUstensile(s);
 if(s.family==='table-service')return creerService(s);
 if(s.family==='character')return creerPersonnage(s.sex,s.outfit);
 if(s.family==='individual-equipment'){
  const g=creerModele({...s,family:s.equipmentFamily});
  const bounds=new THREE.Box3().setFromObject(g),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
  const fit=new THREE.Group();g.position.set(-center.x,-bounds.min.y,-center.z);fit.add(g);fit.scale.set(s.size[0]/size.x,s.size[1]/size.y,s.size[2]/size.z);
  const colors={inox:'#bdc7c6',white:'#eff2e8',wood:'#bc936b',blue:'#447a9f',yellow:'#e5ad32',red:'#bc3430',green:'#278d83'};
  const original=new THREE.Color(s.color),visited=new Set();fit.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material?.color?.equals(original)&&s.finish&&colors[s.finish]&&!visited.has(o.material)){visited.add(o.material);o.material.color.set(colors[s.finish]);}}});
  return fit;
 }
 const {box,rod,tube,materials:m,labelTexture,fridgeModel,tableModel,chairModel}=H;
 const g=new THREE.Group(),[w,h,d]=s.size,f=s.family;
 const paint=(color,metalness=0)=>new THREE.MeshStandardMaterial({color,metalness,roughness:.48});
 const red=paint('#bc3430'),blue=paint('#3c7595'),cream=paint('#e9dfc5'),steel=m.steelLight,dark=m.dark;
 const B=(W,H,D,x,y,z,mat=steel)=>box(g,W,H,D,x,y,z,mat,.004);
 const cyl=(r,ht,x,y,z,mat=steel,r2=r)=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(r2,r,ht,24),mat);a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;g.add(a);return a;};
 const leg=(x,z,top=.85)=>rod(g,[x,.07,z],[x,top,z],.022,steel);
 const feet=(top=.85)=>{for(const x of [-w*.4,w*.4])for(const z of [-d*.36,d*.36])leg(x,z,top);};
 const wheels=()=>{for(const x of [-w*.4,w*.4])for(const z of [-d*.35,d*.35]){const a=cyl(.045,.03,x,.05,z,m.rubber);a.rotation.z=Math.PI/2;}};
 const tray=(W,D,y,x=0,z=0)=>{B(W,.012,D,x,y,z);B(W,.07,.012,x,y+.035,z-D/2);B(W,.07,.012,x,y+.035,z+D/2);B(.012,.07,D,x-W/2,y+.035,z);B(.012,.07,D,x+W/2,y+.035,z);};
 if(f==='table'){const a=tableModel();a.scale.set(w/1.8,h/.94,d/.8);g.add(a);}
 else if(f==='chair')g.add(chairModel());
 else if(['fridge','glass-fridge'].includes(f)){const a=fridgeModel(s.id==='blast-chiller'?'QC 75':s.id==='freezer'?'-18 °C':'3 °C');a.scale.set(w/.84,h/2.23,d/.88);g.add(a);g.userData.hinge=a.userData.hinge;if(f==='glass-fridge'){const hinge=a.userData.hinge;for(const child of [...hinge.children])if(child.geometry?.parameters?.height>1.5){child.material=m.clear;} }if(s.id==='freezer')B(.22,.08,.008,.23,2.1,.445,labelTexture('-18 °C'));}
 else if(['oven','microwave'].includes(f)){
  const base=f==='microwave'?0:(s.id==='blast-chiller'?.08:.72),bh=h-base;
  if(base>.2){feet(base);B(w*.86,.025,d*.8,0,.18,0);}
  B(w,bh,d,0,base+bh/2,0);B(w*.88,bh*.65,.015,0,base+bh*.47,d/2+.009,dark);B(w*.71,bh*.48,.02,0,base+bh*.47,d/2+.02,m.clear);
  B(w*.8,.045,.045,0,base+bh*.8,d/2+.05);B(w*.85,bh*.12,.02,0,base+bh*.91,d/2+.012,s.id==='convection'?blue:dark);
  for(let i=0;i<3;i++){const c=cyl(.018,.012,-w*.22+i*w*.14,base+bh*.91,d/2+.03);c.rotation.x=Math.PI/2;}
  for(let i=0;i<4;i++)B(w*.67,.008,d*.65,0,base+bh*(.2+i*.13),0);
 }
 else if(['range','griddle','fryer'].includes(f)){
  feet(h*.85);B(w,.65,d,0,.48,0);B(w,.045,d,0,.84,0);B(w,.1,.04,0,.88,-d/2);B(w*.94,.1,.015,0,.74,d/2+.01,dark);
  if(f==='range'){for(const x of [-w*.25,w*.25])for(const z of [-d*.23,d*.23]){cyl(.13,.02,x,.88,z,dark);for(const q of [-1,1]){B(.3,.015,.025,x,.9,z+q*.07,dark);B(.025,.015,.3,x+q*.07,.9,z,dark);}}B(w*.7,.36,.02,0,.4,d/2+.02,dark);B(w*.5,.035,.04,0,.6,d/2+.055);}
  if(f==='griddle')for(let x=-w*.4;x<w*.4;x+=.035)B(.015,.018,d*.8,x,.88,0,dark);
  if(f==='fryer'){tray(w*.78,d*.65,.85);B(w*.65,.11,d*.5,0,.96,0,dark);for(let z=-d*.2;z<d*.2;z+=.035)B(w*.6,.004,.004,0,1.02,z);B(.03,.04,.3,0,1.02,d*.4,dark);}
  for(let x=-w*.32;x<w*.4;x+=.23){const c=cyl(.025,.025,x,.74,d/2+.035,dark);c.rotation.x=Math.PI/2;}
 }
 else if(f==='hood'){B(w,h*.25,d,0,h*.125,0);B(w*.42,h*.75,d*.42,0,h*.625,0);for(let x=-w*.44;x<w*.45;x+=.085)B(.035,.015,d*.8,x,.015,0,dark);}
 else if(f==='sink'){
  const small=s.id==='handwash',top=small?.42:.87,basins=s.id==='double-sink'?2:1;
  if(!small)feet(top);B(w,.06,.035,0,top+.035,-d/2);
  // Basin is hollow: bottom and four thin walls, never an image or solid filled block.
  const bw=w*.68/basins,bd=d*.65;
  for(let i=0;i<basins;i++){const x=basins===1?-w*.07:(i-.5)*w*.44;B(bw,.015,bd,x,top-.17,0);for(const z of [-bd/2,bd/2])B(bw,.18,.018,x,top-.08,z);for(const xx of [-bw/2,bw/2])B(.018,.18,bd,x+xx,top-.08,0);cyl(.025,.005,x,top-.155,0,dark);}
  B(w*.1,.025,d,w*.45,top,0);B(w*.1,.025,d,-w*.45,top,0);
  tube(g,[[0,top,-d*.35],[0,top+.25,-d*.35],[0,top+.26,-d*.1],[0,top+.19,0]],.014,steel);
  if(small)B(w*.7,.13,.025,0,.18,-d*.32);else B(w*.8,.025,d*.7,0,.2,0);
  if(s.id==='double-sink'){rod(g,[w*.3,top,-d*.34],[w*.3,1.4,-d*.34],.012,steel);tube(g,[[w*.3,1.4,-d*.34],[w*.3,1.43,0],[w*.3,1.15,.1]],.018,dark);}
 }
 else if(f==='dishwasher'){feet(.7);B(w,.7,d,0,.43,0);B(w*.94,.58,d*.92,0,1.24,0);B(w,.08,d,0,.91,0);for(const x of [-w*.52,w*.52]){rod(g,[x,.85,.05],[x,1.5,.05],.016,steel);}rod(g,[-w*.52,1.5,.05],[w*.52,1.5,.05],.016,steel);B(.22,.08,.015,0,.65,d/2+.008,dark);}
 else if(f==='sorting'){feet();B(w,.04,d*.3,0,.88,-d*.35);B(w,.04,d*.3,0,.88,d*.35);B(w*.32,.04,d*.4,-w*.34,.88,0);B(w*.32,.04,d*.4,w*.34,.88,0);B(w*.2,.04,d*.4,0,.84,0,dark);}
 else if(['shelf','rack','trolley','cleaning','bag'].includes(f)){
  feet(h*.94);if(f!=='shelf')wheels();
  if(f==='shelf'||f==='trolley'){for(let i=0;i<(f==='shelf'?4:3);i++)B(w,.025,d,0,.2+i*(h-.25)/(f==='shelf'?3:2),0);}
  if(f==='rack'){for(let y=.2;y<h-.1;y+=.13)for(const x of [-w*.45,w*.45])B(.045,.012,d,x,y,0);B(w,.025,d,0,.13,0);}
  if(f==='cleaning'){B(w,.04,d,0,.18,0);for(const [x,mat]of [[-w*.22,blue],[w*.22,red]]){B(w*.38,.35,d*.75,x,.38,0,mat);B(w*.3,.01,d*.64,x,.56,0,dark);}B(.1,.18,d*.7,0,.7,0);rod(g,[-w*.4,.5,-d*.35],[-w*.4,h,-d*.35],.018,steel);}
  if(f==='bag'){B(w,.04,d,0,h-.05,0,dark);B(w*.78,h*.68,d*.78,0,h*.5,0,m.white);}
 }
 else if(['cabinet','locker'].includes(f)){
  const mat=s.finish==='white'?m.white:s.finish==='wood'?cream:s.id==='blue-cabinet'||s.finish==='blue'?blue:s.id==='safety-cabinet'||s.finish==='yellow'?paint('#e5c72c'):steel;
  B(w,h*.94,d,0,h*.5,0,mat);const n=f==='locker'?2:2;
  for(let i=0;i<n;i++){const x=(i-.5)*w/2;B(w/2-.012,h*.86,.025,x,h*.5,d/2+.008,mat);B(.018,.18,.035,x+w*.17,h*.52,d/2+.04,dark);if(f==='locker')for(let j=0;j<4;j++)B(w*.3,.008,.01,x,h*.85+j*.025,d/2+.025,dark);}
  if(s.id==='safety-cabinet')B(.16,.16,.012,0,h*.75,d/2+.03,red);
 }
 else if(f==='bin'){cyl(w/2,h*.85,0,h*.45,0,m.white,w*.44);cyl(w*.51,.035,0,h*.9,0,dark);B(w*.3,.04,.15,0,.04,d*.45,dark);}
 else if(['dining','round'].includes(f)){if(f==='round'){cyl(w/2,.045,0,h-.025,0,cream);cyl(.055,h-.08,0,h/2,0);cyl(w*.3,.04,0,.03,0);}else{feet(h-.03);B(w,.045,d,0,h-.03,0,cream);B(w-.025,.01,d-.025,0,h-.003,0,paint('#777b7a'));}}
 else if(f==='screen'){B(w,h,.035,0,h/2,0,cream);for(const x of [-w*.47,0,w*.47]){B(.03,h,.05,x,h/2,0);B(.08,.03,.35,x,.025,0);}}
 else if(f==='counter'){B(w,.75,d,0,.43,0);for(let x=-w*.3;x<w*.4;x+=.45)tray(.4,.5,.84,x);for(const x of [-w*.43,w*.43])rod(g,[x,.85,-d*.25],[x,h,-d*.25],.018,steel);B(w,.03,d*.65,0,h,0,m.clear);for(const z of [d*.45,d*.6])rod(g,[-w/2,.77,z],[w/2,.77,z],.012,steel);}
 else if(f==='coffee'){B(w,h*.85,d,0,h*.5,0,dark);B(w,.025,d*.45,0,.03,d*.27);B(w*.7,.1,d*.2,0,h*.7,d*.5);for(const x of [-w*.2,w*.2])rod(g,[x,h*.65,d*.52],[x,h*.52,d*.52],.012,steel);for(let i=0;i<4;i++)B(.025,.015,.025,-w*.3+i*w*.2,h*.87,d/2+.02,red);}
 else if(f==='sealer'){B(w,h*.5,d,0,h*.25,0);tray(w*.7,d*.55,h*.55);rod(g,[-w*.45,h*.9,-d*.3],[w*.45,h*.9,-d*.3],.09,m.white);tube(g,[[w*.4,h*.3,0],[w*.4,h*.8,.1],[-w*.4,h*.8,.1]],.018,dark);}
 else if(f==='pot'||f==='pan'){const r=d*.45,ht=f==='pan'?h*.65:h*.8;cyl(r,ht,0,ht/2,0);cyl(r*.89,.005,0,ht+.002,0,dark);if(f==='pot')for(const x of [-r*1.1,r*1.1])tube(g,[[x*.8,ht*.6,-.05],[x,ht*.7,-.05],[x,ht*.7,.05],[x*.8,ht*.6,.05]],.012,steel);else rod(g,[r*.8,ht*.6,0],[w-r,ht*.8,0],.025,dark);}
 else if(f==='tray'){tray(w,d,.01);}
 else if(f==='plate'){cyl(w/2,.015,0,.012,0,m.white);cyl(w*.37,.004,0,.022,0,cream);}
 else if(f==='glass'){cyl(w/2,h,0,h/2,0,m.clear,w*.47);cyl(w*.4,.004,0,.006,0,m.clear);}
 else if(f==='basket'){B(w,.015,d,0,.01,0,blue);for(let x=-w/2;x<=w/2+.001;x+=w/8){B(.008,h,d,x,h/2,0,blue);}for(let z=-d/2;z<=d/2+.001;z+=d/8)B(w,h,.008,0,h/2,z,blue);}
 else if(f==='board')B(w,h,d,0,h/2,0,m.sage);
 else if(f==='knife'){B(w*.65,.004,d*.8,-w*.15,.012,0);B(w*.35,h,d,w*.32,h/2,0,dark);}
 else if(f==='ladle'){cyl(w*.45,.035,0,.025,-d*.35);rod(g,[0,.02,-d*.3],[0,.04,d*.48],.009,steel);}
 else if(['soap','paper','first-aid','notice','dilution','emergency'].includes(f)){
  const mat=f==='first-aid'?m.white:f==='notice'?cream:f==='emergency'?cream:f==='dilution'?blue:m.white;B(w,h,d,0,h/2,0,mat);
  if(f==='soap')B(w*.5,.035,d*.4,0,.02,d*.6,dark);
  if(f==='paper')B(w*.8,.055,.01,0,.035,d/2+.01,dark);
  if(f==='first-aid'){B(w*.4,.035,.01,0,h*.5,d/2+.01,m.leaf);B(.035,h*.4,.01,0,h*.5,d/2+.015,m.leaf);}
  if(f==='emergency'){const a=cyl(w*.28,.045,0,h*.5,d/2+.02,red);a.rotation.x=Math.PI/2;}
  if(f==='notice')for(let i=0;i<3;i++)B(w*.22,h*.65,.005,-w*.3+i*w*.3,h*.5,d/2+.006,m.white);
  if(f==='dilution'){tube(g,[[0,.03,.1],[.12,-.15,.2],[.25,-.2,.1]],.015,blue);}
 }
 else if(f==='extinguisher'){cyl(w*.43,h*.77,0,h*.42,0,red);cyl(w*.18,.08,0,h*.87,0,dark);B(w*.8,.025,.04,0,h*.98,0,dark);tube(g,[[0,h*.85,0],[w*.6,h*.8,.04],[w*.55,h*.3,.04]],.012,dark);B(w*.5,h*.3,.006,0,h*.47,w*.44,m.white);}
 else if(f==='clock'){const a=cyl(w/2,d,0,h/2,0,m.white);a.rotation.x=Math.PI/2;B(.012,h*.3,.01,0,h*.62,d/2+.01,dark);B(w*.25,.01,.01,w*.12,h*.5,d/2+.012,dark);}
 else if(f==='drain'){B(w,h,d,0,h/2,0,dark);for(let x=-w*.45;x<w*.5;x+=.025)B(.01,.004,d*.9,x,h+.002,0);}
 else if(f==='water-heater'){cyl(w/2,h,0,h/2,0,m.white);for(const x of [-.08,.08])rod(g,[x,0,0],[x,-.12,0],.015,steel);}
 else if(f==='scale'){B(w,.05,d,0,.04,0);B(w*.7,.025,d*.7,0,.13,d*.1);B(.06,h*.6,.06,0,h*.4,-d*.32);const a=cyl(w*.24,.06,0,h*.78,-d*.32,m.white);a.rotation.x=Math.PI/2;B(.008,.1,.008,0,h*.83,-d*.32+.035,dark);}
 else if(f==='peeler'){feet(.4);cyl(w*.42,h*.6,0,h*.58,0);cyl(w*.45,.04,0,h*.9,0,dark);B(.2,.2,.2,0,.45,d*.4);B(.09,.08,.04,w*.3,h*.65,d*.2,red);}
 else if(['open-cabinet','insulated-bin'].includes(f)){
  const mat=f==='insulated-bin'?red:steel;B(w,.025,d,0,.025,0,mat);for(const x of [-w/2,w/2])B(.025,h,d,x,h/2,0,mat);B(w,h,.025,0,h/2,-d/2,mat);
  if(f==='open-cabinet'){B(w,.025,d,0,h,0);for(let y=.4;y<h;y+=.4)B(w,.02,d,0,y,0);}
  else{B(w,.025,d,0,h,0,mat);B(w,.2,.025,0,h*.5,d/2,mat);}
 }
 else if(['vacuum','scrubber'].includes(f)){
  wheels();if(f==='vacuum'){cyl(w*.4,h*.7,0,h*.4,0,m.white);cyl(w*.43,.08,0,h*.8,0,dark);B(w*.4,.04,.08,0,h*.92,0,dark);tube(g,[[w*.3,h*.6,0],[w*.6,h*.5,.1],[w*.4,.05,d*.4]],.025,dark);}
  else{B(w,.35,d*.75,0,.3,0,blue);B(w*.8,.3,d*.4,0,.6,-d*.1,blue);tube(g,[[-w*.4,.45,-d*.3],[-w*.4,h,-d*.4],[w*.4,h,-d*.4],[w*.4,.45,-d*.3]],.02,dark);cyl(w*.48,.06,0,.07,d*.25,dark);}
 }
 else if(f==='mop-rack'){B(w,.06,.05,0,h*.85,0);for(let x=-w*.4;x<=w*.4;x+=w*.2){rod(g,[x,.04,.08],[x,h,.08],.012,blue);B(.14,.04,.12,x,.04,.08,m.sage);}}
 else if(f==='mop-vacuum'){const a=makeEquipment({family:'mop-rack',size:[.5,1.6,.2]},H);a.position.x=-.2;g.add(a);const b=makeEquipment({family:'vacuum',size:[.4,.5,.5]},H);b.position.x=.25;g.add(b);}
 else if(f==='rotary-ladder'){
  cyl(.2,.1,-.28,.09,.1,blue);rod(g,[-.28,.15,.1],[-.28,1.05,-.2],.03,steel);B(.35,.04,.08,-.28,1.05,-.2,dark);
  for(const x of [.1,.45]){rod(g,[x,.02,.22],[x,1.4,-.14],.025,steel);rod(g,[x,.02,-.35],[x,1.4,-.14],.025,steel);}for(let y=.25;y<1.3;y+=.25)B(.38,.025,.13,.275,y,.22-y*.25);
 }
 else if(f==='scales'){const a=makeEquipment({family:'scale',size:[.4,.5,.45]},H);a.position.x=-.2;g.add(a);B(.3,.05,.3,.25,.04,0);B(.13,.04,.01,.25,.075,.15,dark);}
 else if(f==='desk-chair'){const table=makeEquipment({id:'desk',family:'dining',size:[1.3,.75,.65]},H);table.position.z=-.25;g.add(table);const chair=chairModel();chair.rotation.y=Math.PI;chair.position.z=.35;g.add(chair);}
 else if(f==='can-opener'){B(w,.025,d,0,.02,0);rod(g,[0,.02,0],[0,h,0],.025,steel);B(.12,.06,.12,0,h*.75,.05);rod(g,[0,h*.85,.05],[.12,h*.85,.05],.012,dark);rod(g,[.12,h*.85,.05],[.12,h*.65,.05],.012,dark);}
 else if(f==='recorder'){const disc=cyl(w*.45,d,0,h/2,0,m.white);disc.rotation.x=Math.PI/2;const face=cyl(w*.36,.005,0,h/2,d/2+.005,cream);face.rotation.x=Math.PI/2;rod(g,[0,h/2,d/2+.012],[w*.2,h*.75,d/2+.012],.005,red);}
 else if(['electrical-box','indicator-box','alarm','sterilizer','napkins','exit-sign','blackboard'].includes(f)){
  const mat=f==='alarm'?red:f==='blackboard'?m.sage:cream;B(w,h,d,0,h/2,0,mat);
  if(f==='electrical-box')for(let x=-w*.3;x<=w*.3;x+=w*.2){B(.035,.1,.015,x,h*.6,d/2+.01,dark);B(.02,.035,.01,x,h*.65,d/2+.02,blue);}
  if(f==='indicator-box')for(const [x,mat]of [[-w*.25,red],[w*.25,m.leaf]]){const c=cyl(.02,.02,x,h*.65,d/2+.01,mat);c.rotation.x=Math.PI/2;}
  if(f==='alarm')B(w*.65,h*.5,.01,0,h*.5,d/2+.01,m.white);
  if(f==='sterilizer'){B(w*.85,h*.8,.01,0,h*.5,d/2+.01,m.clear);for(let x=-w*.3;x<w*.4;x+=w*.15){B(.015,h*.4,.01,x,h*.35,d/2+.02);B(.025,h*.16,.01,x,h*.65,d/2+.02,dark);}}
  if(f==='napkins')B(w*.8,h*.1,.01,0,.025,d/2+.01,m.white);
  if(f==='exit-sign')B(w*.95,h*.8,.01,0,h/2,d/2+.01,labelTexture('SORTIE','#267653','#ffffff',256,80));
 }
 else if(f==='board-rack'){B(w,.02,d,0,.02,0);for(const [i,mat]of [[0,red],[1,blue],[2,m.sage],[3,cream],[4,m.white]])B(w*.8,h*.8,.025,0,h*.45,-d*.4+i*d*.2,mat);}
 else if(f==='grating'){for(let x=-w/2;x<=w/2;x+=.04)B(.02,h,d,x,h/2,0,dark);for(const z of [-d*.4,d*.4])B(w,h*.5,.03,0,h*.3,z,dark);}
 else if(f==='island-hood'){const a=makeEquipment({family:'range',size:[2.4,.9,1.2]},H);g.add(a);const b=makeEquipment({family:'hood',size:[2.4,.65,1.3]},H);b.position.y=2.15;g.add(b);for(const x of [-.95,.95])for(const z of [-.44,.44])rod(g,[x,.9,z],[x,2.15,z],.025,steel);B(.48,.025,.5,-.4,.91,-.25,dark);for(let z=-.45;z<0;z+=.04)B(.45,.02,.012,.65,.92,z,dark);}
 else if(f==='cash-register'){B(w,.1,d,0,.06,0,dark);B(w*.8,.04,d*.7,0,.13,.02);const screen=B(w*.65,.2,.04,0,.29,-d*.2,dark);screen.rotation.x=-.2;B(w*.5,.14,.01,0,.29,-d*.2+.03,blue);for(let x=-w*.3;x<w*.3;x+=.06)B(.04,.015,.04,x,.16,d*.25,dark);}
 else if(f==='sneeze-guard'){for(const x of [-w*.45,w*.45])rod(g,[x,0,0],[x,h,0],.015,steel);B(w,h*.65,.012,0,h*.65,0,m.clear);}
 else if(f==='tray-rail'){for(const z of [-d*.35,0,d*.35])rod(g,[-w/2,h,z],[w/2,h,z],.015,steel);for(const x of [-w*.4,w*.4])B(.025,.025,d,x,.025,0);}
 else if(f==='coffee-counter'){const a=makeEquipment({family:'cabinet',size:[1.2,.85,.65]},H);g.add(a);const b=makeEquipment({family:'coffee',size:[.5,.55,.45]},H);b.position.y=.85;g.add(b);}
 else if(f==='bread-counter'){feet(.85);B(w,.04,d,0,.85,0,cream);tray(w*.8,d*.7,.9);B(w*.5,.015,d*.35,0,.93,0,cream);rod(g,[.2,.94,.1],[.3,.94,.2],.008,steel);}

 else if(f==='school-chair'){
  const shell=paint('#cf8d34'),frame=paint('#a8aca8',.5);
  for(const x of [-.21,.21])tube(g,[[x,.43,.19],[x,.05,.22],[x,.045,-.23],[x,.43,-.18],[x,.78,-.24]],.016,frame);
  B(.44,.02,.43,0,.445,0,shell);
  const shape=new THREE.Shape();shape.moveTo(-.22,0);shape.lineTo(.22,0);shape.lineTo(.24,.34);shape.quadraticCurveTo(0,.29,-.24,.34);shape.closePath();
  for(const x of [-.12,0,.12])for(const y of [.12,.21,.28]){const hole=new THREE.Path();hole.absellipse(x,y,.017,.017,0,Math.PI*2,true);shape.holes.push(hole);}const hand=new THREE.Path();hand.absellipse(0,.045,.055,.018,0,Math.PI*2,true);shape.holes.push(hand);
  const back=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.014,bevelEnabled:true,bevelSize:.004,bevelThickness:.003,bevelSegments:2,steps:1}),shell);back.position.set(0,.5,-.235);back.rotation.x=-.13;back.castShadow=true;g.add(back);
 }
 else if(f==='radiator'){B(w,h,.09,0,h/2,0,m.white);for(let x=-w*.46;x<w*.47;x+=.065)B(.035,h*.92,.14,x,h/2,.01,m.white);rod(g,[w*.49,h*.7,0],[w*.6,h*.7,0],.02,steel);cyl(.03,.07,w*.6,h*.7,0,m.white);}
 else if(f==='pendant'){
  const mesh=new THREE.Mesh(new THREE.ConeGeometry(.25,.28,32,1,true),new THREE.MeshStandardMaterial({color:'#adb2ae',metalness:.65,roughness:.4,side:THREE.DoubleSide}));mesh.position.y=.2;mesh.castShadow=true;g.add(mesh);rod(g,[0,.34,0],[0,.65,0],.006,dark);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),new THREE.MeshStandardMaterial({color:'#fff0c1',emissive:'#ffce71',emissiveIntensity:1}));bulb.position.y=.08;g.add(bulb);
 }

 else if(f==='mop-bin'){feet(.64);B(w,.015,d,0,.65,0,m.white);for(const x of [-w/2,w/2])B(.015,.25,d,x,.77,0,m.white);for(const z of [-d/2,d/2])B(w,.25,.015,0,.77,z,m.white);}
 else if(f==='bucket'){const color=s.finish==='red'?red:s.finish==='yellow'?paint('#e2bd2f'):s.finish==='green'?m.leaf:blue;cyl(w*.4,h*.9,0,h*.45,0,color,w*.48);cyl(w*.42,.004,0,h*.91,0,dark);tube(g,[[-w*.45,h*.7,0],[-w*.5,h*1.1,0],[0,h*1.3,0],[w*.5,h*1.1,0],[w*.45,h*.7,0]],.008,steel);}
 else if(f==='basket-upright'){const a=makeEquipment({family:'basket',size:[.5,.12,.5]},H);a.rotation.x=Math.PI/2;a.position.set(0,.25,.06);g.add(a);}
 else throw Error('Famille 3D absente : '+f);
 // Fresh per-model unused materials must not leak on each rebuild.
 const used=new Set();g.traverse(o=>{if(o.isMesh)for(const mat of(Array.isArray(o.material)?o.material:[o.material]))used.add(mat);});for(const mat of [red,blue,cream])if(!used.has(mat))mat.dispose();
 return g;
}
