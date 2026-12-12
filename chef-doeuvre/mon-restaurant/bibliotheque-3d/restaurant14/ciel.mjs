import * as T from 'three';
import {atelier,fusionner} from './commun.mjs';
export const METEOS=['beau','nuageux','pluie-fine','neige-legere','brouillard'];
const aliases={pluie:'pluie-fine','pluie fine':'pluie-fine',neige:'neige-legere','neige légère':'neige-legere'};
const keys=[
 [0,'#08132e','#22334e',0], [5,'#182c50','#a47b80',0],
 [7,'#729fc0','#f4c392',.65],[12,'#348cce','#c6e0e8',1],
 [17,'#508bb4','#f4cb99',.7],[19,'#485d91','#f1a173',.22],
 [21,'#101c3b','#354461',0],[24,'#08132e','#22334e',0]
];
function palette(h){let i=0;while(i<keys.length-2&&h>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],k=(h-a[0])/(b[0]-a[0]);return {haut:new T.Color(a[1]).lerp(new T.Color(b[1]),k),bas:new T.Color(a[2]).lerp(new T.Color(b[2]),k),jour:T.MathUtils.lerp(a[3],b[3],k)};}
const frac=x=>x-Math.floor(x),rnd=i=>frac(Math.sin(i*12.9898+78.233)*43758.5453);
export function creerCiel(scene,options={}){
 if(!scene?.isScene)throw Error('Une scène Three.js est requise');
 const root=new T.Group();root.name='Ciel et météo14';scene.add(root);
 const previous={fog:scene.fog,background:scene.background};
 const radius=160,geo=new T.SphereGeometry(radius,32,16),pos=geo.attributes.position;
 geo.setAttribute('color',new T.BufferAttribute(new Float32Array(pos.count*3),3));
 const dome=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,depthWrite:false,fog:false}));dome.renderOrder=-10;root.add(dome);
 const sun=new T.Mesh(new T.SphereGeometry(3,12,8),new T.MeshBasicMaterial({color:'#fff0c1',fog:false}));root.add(sun);
 const moon=new T.Mesh(new T.SphereGeometry(2.2,12,8),new T.MeshBasicMaterial({color:'#d2e0eb',fog:false}));root.add(moon);
 const starPositions=[];for(let i=0;i<110;i++){const y=.12+rnd(i)*.83,t=rnd(i+120)*Math.PI*2,r=Math.sqrt(1-y*y)*145;starPositions.push(Math.cos(t)*r,y*145,Math.sin(t)*r);}
 const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(starPositions,3));
 const stars=new T.Points(sg,new T.PointsMaterial({color:'#c7d7e5',size:.35,transparent:true,opacity:0,depthWrite:false,fog:false}));root.add(stars);
 const cloudGroups=[];
 for(let i=0;i<9;i++){const a=atelier();for(let j=0;j<5;j++)a.ball(2.1+j*.16,.9+rnd(j+i)*.5,1.3,Math.sin(j*2.7)*2,Math.cos(j*2.3)*.35,j*.25,'#eff2ee');const c=fusionner(a.g);c.position.set((rnd(i+50)-.5)*75,17+rnd(i+80)*9,(rnd(i+70)-.5)*65);root.add(c);cloudGroups.push({g:c,x:c.position.x});}
 const count=96,rg=new T.BufferGeometry(),rainArray=new Float32Array(count*6);rg.setAttribute('position',new T.BufferAttribute(rainArray,3));
 const rain=new T.LineSegments(rg,new T.LineBasicMaterial({color:'#b8d5e0',transparent:true,opacity:.5,depthWrite:false}));root.add(rain);
 const snow=new T.InstancedMesh(new T.IcosahedronGeometry(.045,0),new T.MeshBasicMaterial({color:'#e4edf3'}),64);snow.frustumCulled=false;root.add(snow);
 const directional=new T.DirectionalLight('#fff0d6',2.4),ambient=new T.HemisphereLight('#cee7f5','#77765f',1.25);
 directional.castShadow=options.ombres!==false;directional.shadow.mapSize.set(1024,1024);Object.assign(directional.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:.5,far:130});directional.shadow.bias=-.0005;directional.shadow.normalBias=.035;root.add(directional,ambient,directional.target);
 let heure=12,meteo='beau',secondes=0,dead=false,p=palette(12),animated=true;
 const reduced=()=>typeof options.mouvementsReduits==='boolean'?options.mouvementsReduits:globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
 function animer(t){
  if(dead)return;secondes=Number.isFinite(t)?Math.max(0,t):0;const now=reduced()||options.animations===false?0:secondes;
  cloudGroups.forEach(({g,x},i)=>{g.position.x=x+Math.sin(now*.012+i)*1.5;});
  for(let i=0;i<count;i++){const x=(rnd(i+200)-.5)*34,z=(rnd(i+300)-.5)*30,y=frac(rnd(i+400)-now*.26)*15;rainArray.set([x,y,z,x-.035,y+.38,z],i*6);}rg.attributes.position.needsUpdate=true;rg.computeBoundingSphere();
  const m=new T.Matrix4();for(let i=0;i<64;i++){m.makeTranslation((rnd(i+500)-.5)*34+Math.sin(now*.25+i)*.2,frac(rnd(i+600)-now*.055)*15,(rnd(i+700)-.5)*30);snow.setMatrixAt(i,m);}snow.instanceMatrix.needsUpdate=true;
 }
 function regler(h,m='beau'){
  const next=aliases[m]||m;if(!Number.isFinite(h)||h<0||h>24||!METEOS.includes(next))throw Error('Heure0–24 et météo reconnue requises');if(dead)throw Error('Ciel détruit');
  heure=h===24?0:h;meteo=next;p=palette(heure);const gray=new T.Color('#a9b5bd').multiplyScalar(.16+.84*p.jour),cover=meteo==='beau'?0:meteo==='nuageux'?.6:meteo==='brouillard'?.8:.7;
  p.haut.lerp(gray,cover);p.bas.lerp(gray,cover*.75);
  const colors=geo.attributes.color;for(let i=0;i<pos.count;i++){const k=Math.max(0,Math.min(1,pos.getY(i)/radius)),c=p.bas.clone().lerp(p.haut,Math.pow(k,.55));colors.setXYZ(i,c.r,c.g,c.b);}colors.needsUpdate=true;
  // Artistic day length, sunrise6 / sunset20; no location or ephemeris implied.
  const angle=heure>=6&&heure<=20?(heure-6)/14*Math.PI:Math.PI+(heure<6?heure+4:heure-20)/10*Math.PI;sun.position.set(Math.cos(angle)*95,Math.sin(angle)*95,-65);moon.position.copy(sun.position).multiplyScalar(-1);sun.visible=sun.position.y>=0&&p.jour>.03&&meteo!=='brouillard';moon.visible=moon.position.y>=0&&p.jour<.3&&meteo!=='brouillard';
  const night=1-p.jour;directional.position.copy(p.jour>.05?sun.position:moon.position);directional.intensity=p.jour*(1-cover*.6)*2.5+.11*night;directional.color.set(p.jour>.05?(p.jour<.7?'#ffc392':'#fff3d4'):'#b4c8ed');
  ambient.intensity=.22+p.jour*.95*(1-cover*.25);ambient.color.copy(p.bas);ambient.groundColor.set('#777863');
  stars.material.opacity=Math.max(0,(night-.65)*1.8)*(1-cover);stars.visible=stars.material.opacity>0;
  cloudGroups.forEach(({g},i)=>{g.visible=meteo!=='beau'||i<3;g.traverse(o=>{if(o.isMesh)o.material.color.set(p.jour>.1?(cover>.5?'#b4bdc5':'#e9eee9'):'#4a566c');});});
  rain.visible=meteo==='pluie-fine';snow.visible=meteo==='neige-legere';scene.fog=meteo==='brouillard'?new T.Fog(p.bas,8,56):meteo==='pluie-fine'||meteo==='neige-legere'?new T.Fog(p.bas,32,125):null;
  scene.background=p.bas.clone();animer(secondes);return etat();
 }
 function etat(){return {heure,meteo,secondes,mouvementsReduits:reduced(),lumieres:2,ombres:directional.castShadow,soleil:directional.intensity,couleurHaut:'#'+p.haut.getHexString(),couleurHorizon:'#'+p.bas.getHexString()};}
 regler(options.heure??12,options.meteo??'beau');
 return {regler,animer,etat,groupe:root,detruire(){if(dead)return;dead=true;root.removeFromParent();const gs=new Set(),ms=new Set();root.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)ms.add(o.material);});gs.forEach(x=>x.dispose());ms.forEach(x=>x.dispose());directional.shadow.map?.dispose();scene.fog=previous.fog;scene.background=previous.background;}};
}
