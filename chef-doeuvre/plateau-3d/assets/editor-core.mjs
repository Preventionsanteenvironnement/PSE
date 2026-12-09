// Pure scene data and geometric constraints. No DOM, network, or Three.js dependency.
export const FORMAT='atelier-pse-piece-3d';
import {CATALOGUE,BY_ID} from './catalogue.mjs';
export const TYPES=CATALOGUE.map(x=>x.id);
export const SIZES=Object.fromEntries(CATALOGUE.map(x=>[x.id,[x.size[0],x.size[2]]]));
export const clone=o=>JSON.parse(JSON.stringify(o));
export const uid=p=>`${p}-${crypto.randomUUID()}`;
export const length=w=>Math.hypot(w.b.x-w.a.x,w.b.z-w.a.z);
export const snap=v=>Math.round(v*10)/10;
export function blank(width=6,depth=5){return {format:FORMAT,version:3,name:'Ma cuisine',floor:{width,depth},walls:[],doors:[],objects:[]};}
export function example(){const d=blank();d.name='Cuisine professionnelle';d.walls=[{id:'wall-back',a:{x:-2.8,z:-2.25},b:{x:2.8,z:-2.25},height:2.6,thickness:.12},{id:'wall-left',a:{x:-2.8,z:-2.25},b:{x:-2.8,z:2.25},height:2.6,thickness:.12}];d.doors=[{id:'door-entry',wallId:'wall-back',offset:.9,width:.9,open:false,hinge:'left'}];d.objects=[{id:'table-1',type:'table',x:-.7,z:-.35,rotation:0,open:false},{id:'chair-1',type:'chair',x:-.55,z:1.05,rotation:-.2,open:false},{id:'fridge-1',type:'fridge',x:1.62,z:-1.55,rotation:0,open:false}];return validate(d);}
function number(n,min,max,label){if(typeof n!=='number'||!Number.isFinite(n)||n<min||n>max)throw Error(label+' : valeur hors limites.');return n;}
function id(i){if(typeof i!=='string'||!/^[-a-zA-Z0-9_]{1,80}$/.test(i))throw Error('Identifiant invalide.');return i;}
function point(p,d){if(!p||typeof p!=='object')throw Error('Extrémité de mur absente.');return {x:number(p.x,-d.floor.width/2+.07,d.floor.width/2-.07,'Mur en dehors du sol'),z:number(p.z,-d.floor.depth/2+.07,d.floor.depth/2-.07,'Mur en dehors du sol')};}
export function fitObject(o,floor){if(!SIZES[o.type])throw Error('Objet inconnu.');const [bw,bd]=SIZES[o.type],w=bw*(o.sx??1),d=bd*(o.sz??1),c=Math.abs(Math.cos(o.rotation)),s=Math.abs(Math.sin(o.rotation));const hx=(w*c+d*s)/2+.03,hz=(w*s+d*c)/2+.03;if(hx>floor.width/2||hz>floor.depth/2)throw Error('Cet objet est plus grand que le sol.');return {...o,x:Math.max(-floor.width/2+hx,Math.min(floor.width/2-hx,o.x)),z:Math.max(-floor.depth/2+hz,Math.min(floor.depth/2-hz,o.z))};}
export function project(p,w){const dx=w.b.x-w.a.x,dz=w.b.z-w.a.z,l=length(w);const offset=Math.max(0,Math.min(l,((p.x-w.a.x)*dx+(p.z-w.a.z)*dz)/l));const x=w.a.x+dx*offset/l,z=w.a.z+dz*offset/l;return {offset,x,z,distance:Math.hypot(p.x-x,p.z-z)};}
export function nearestWall(p,walls,tolerance=.3){let best=null;for(const wall of walls){const q=project(p,wall);if(q.distance<=tolerance&&(!best||q.distance<best.distance))best={...q,wall};}return best;}
export function doorPosition(w,offset){const l=length(w);return {x:w.a.x+(w.b.x-w.a.x)*offset/l,z:w.a.z+(w.b.z-w.a.z)*offset/l};}
export function snapPoint(p,d,start=null,orthogonal=false){let q={x:snap(Math.max(-d.floor.width/2+.1,Math.min(d.floor.width/2-.1,p.x))),z:snap(Math.max(-d.floor.depth/2+.1,Math.min(d.floor.depth/2-.1,p.z)))};if(start&&orthogonal){if(Math.abs(q.x-start.x)>=Math.abs(q.z-start.z))q.z=start.z;else q.x=start.x;}for(const w of d.walls)for(const e of [w.a,w.b])if(Math.hypot(e.x-q.x,e.z-q.z)<.18&&(!start||!orthogonal||Math.abs(e.x-start.x)<.001||Math.abs(e.z-start.z)<.001))q={...e};return q;}
export function validate(raw){
 if(!raw||raw.format!==FORMAT)throw Error('Ce fichier n’est pas une cuisine compatible.');
 if(raw.version===1){const d=example();for(const t of ['table','chair','fridge']){const o=raw.objects?.[t];if(!o)throw Error('Ancienne sauvegarde incomplète.');const v=d.objects.find(x=>x.type===t);v.x=number(o.x,-20,20,'Position');v.z=number(o.z,-20,20,'Position');v.rotation=number(o.rotation,-100,100,'Rotation');v.open=t==='fridge'&&raw.doorOpen===true;Object.assign(v,fitObject(v,d.floor));}return validate(d);}
 if(raw.version!==2&&raw.version!==3)throw Error('Version de sauvegarde non prise en charge.');
 const d=blank(number(raw.floor?.width,3,50,'Largeur du sol'),number(raw.floor?.depth,3,50,'Profondeur du sol'));
 if(typeof raw.name!=='string'||raw.name.length>100)throw Error('Nom de cuisine invalide.');d.name=raw.name.trim()||'Ma cuisine';if(['plateau-psr','plateau-psr-v2'].includes(raw.layout))d.layout=raw.layout;
 if(!Array.isArray(raw.walls)||raw.walls.length>160||!Array.isArray(raw.doors)||raw.doors.length>80||!Array.isArray(raw.objects)||raw.objects.length>400)throw Error('Limite : 160 murs, 80 ouvertures et 400 objets.');
 const ids=new Set();const unique=i=>{id(i);if(ids.has(i))throw Error('Identifiant en double.');ids.add(i);return i;};
 d.walls=raw.walls.map(w=>{const v={id:unique(w.id),a:point(w.a,d),b:point(w.b,d),height:number(w.height,.4,4,'Hauteur de mur'),thickness:number(w.thickness,.08,.3,'Épaisseur de mur')};if(w.style==='tile')v.style='tile';if(typeof w.label==='string'&&w.label.length<120)v.label=w.label;if(length(v)<.35)throw Error('Un mur doit mesurer au moins 35 cm.');return v;});
 for(let i=0;i<d.walls.length;i++)for(let j=i+1;j<d.walls.length;j++){
  const a=d.walls[i],b=d.walls[j],dx=a.b.x-a.a.x,dz=a.b.z-a.a.z,l=length(a);
  const parallel=Math.abs(dx*(b.b.z-b.a.z)-dz*(b.b.x-b.a.x))<.00001;
  const collinear=Math.abs(dx*(b.a.z-a.a.z)-dz*(b.a.x-a.a.x))/l<.005;
  if(parallel&&collinear){const t0=((b.a.x-a.a.x)*dx+(b.a.z-a.a.z)*dz)/l,t1=((b.b.x-a.a.x)*dx+(b.b.z-a.a.z)*dz)/l;const overlap=Math.min(l,Math.max(t0,t1))-Math.max(0,Math.min(t0,t1));if(overlap>.01)throw Error('Ce mur se superpose à un mur existant.');}
 }
 d.doors=raw.doors.map(o=>{
  const kind=o.kind??'door';if(!['door','passage','window'].includes(kind))throw Error('Nature d’ouverture inconnue.');
  const v={id:unique(o.id),wallId:id(o.wallId),offset:number(o.offset,0,75,'Position de l’ouverture'),width:number(o.width,kind==='window'?.35:.65,8,'Largeur de l’ouverture'),open:o.open,hinge:o.hinge,kind,height:number(o.height??(kind==='window'?1.2:2.1),.3,3.8,'Hauteur de l’ouverture'),sill:number(o.sill??0,0,3.5,'Allège'),swing:number(o.swing??-1,-1,1,'Sens du battant'),locked:o.locked??false,color:o.color??'sage'};
  if(typeof v.open!=='boolean'||typeof v.locked!=='boolean'||!['left','right'].includes(v.hinge)||![-1,1].includes(v.swing)||!['sage','purple','grey','white','dark','yellow'].includes(v.color))throw Error('Ouverture invalide.');
  if(v.kind!=='door'&&v.open)throw Error('Cette ouverture n’a pas de battant mobile.');if(v.locked&&v.open)throw Error('Cette porte reste fermée dans le relevé.');
  const w=d.walls.find(w=>w.id===v.wallId);if(!w)throw Error('Une ouverture doit être rattachée à un mur.');
  if(v.height+v.sill>w.height+.001)throw Error('L’ouverture dépasse la hauteur du mur.');
  if(v.offset-v.width/2<.04-1e-7||v.offset+v.width/2>length(w)-.04+1e-7)throw Error('L’ouverture doit rester à 4 cm des extrémités du mur.');
  if(typeof o.label==='string'&&o.label.length<160)v.label=o.label;if(typeof o.status==='string'&&o.status.length<250)v.status=o.status;if(typeof o.room==='string'&&/^[-a-zA-Z0-9]{1,30}$/.test(o.room))v.room=o.room;
  return v;
 });
 for(let i=0;i<d.doors.length;i++)for(let j=i+1;j<d.doors.length;j++){const a=d.doors[i],b=d.doors[j];if(a.wallId===b.wallId&&Math.abs(a.offset-b.offset)<(a.width+b.width)/2+.04-1e-7)throw Error('Les ouvertures de ce mur sont trop proches.');}
 d.objects=raw.objects.map(o=>{if(!TYPES.includes(o.type)||typeof o.open!=='boolean')throw Error('Type ou état d’objet invalide.');const v={id:unique(o.id),type:o.type,x:number(o.x,-25,25,'Position X'),z:number(o.z,-25,25,'Position Z'),rotation:number(o.rotation,-100,100,'Rotation'),open:o.open,y:number(o.y??0,0,4,'Hauteur de pose'),sx:number(o.sx??1,.15,8,'Échelle largeur'),sy:number(o.sy??1,.2,3,'Échelle hauteur'),sz:number(o.sz??1,.15,8,'Échelle profondeur')};if(typeof o.ref==='string'&&/^[-a-zA-Z0-9_]{1,80}$/.test(o.ref))v.ref=o.ref;if(typeof o.room==='string'&&/^[-a-zA-Z0-9]{1,30}$/.test(o.room))v.room=o.room;if(typeof o.label==='string'&&o.label.length<160)v.label=o.label;if(['inox','white','wood','blue','yellow','red','green'].includes(o.finish))v.finish=o.finish;const fit=fitObject(v,d.floor);if(Math.abs(fit.x-v.x)>.001||Math.abs(fit.z-v.z)>.001)throw Error('Un objet dépasse du sol.');return v;});
 return d;
}
export function addWall(d,a,b,opts={}){const next=clone(d);next.walls.push({id:uid('wall'),a,b,height:opts.height??2.6,thickness:opts.thickness??.12});return validate(next);}
export function addDoor(d,wallId,offset,width=.9,opts={}){const n=clone(d),w=n.walls.find(w=>w.id===wallId);if(!w)throw Error('Sélectionnez un mur.');const center=Math.max(width/2+.1,Math.min(length(w)-width/2-.1,offset));n.doors.push({id:uid('door'),wallId,offset:center,width,open:false,hinge:'left',...opts});return validate(n);}
export function addObject(d,type,x=0,z=0){const n=clone(d);n.objects.push(fitObject({id:uid(type),type,x,z,rotation:0,open:false,y:BY_ID[type]?.defaultY??0},n.floor));return validate(n);}
export function remove(d,kind,target){const n=clone(d);if(kind==='wall'){n.walls=n.walls.filter(w=>w.id!==target);n.doors=n.doors.filter(o=>o.wallId!==target);}else if(kind==='door')n.doors=n.doors.filter(o=>o.id!==target);else if(kind==='object')n.objects=n.objects.filter(o=>o.id!==target);else throw Error('Sélection inconnue.');return validate(n);}
