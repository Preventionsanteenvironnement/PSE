import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
const materials={
 steel:new THREE.MeshStandardMaterial({color:'#bdc7c6',metalness:.86,roughness:.3}),
 steelLight:new THREE.MeshStandardMaterial({color:'#d2d9d4',metalness:.76,roughness:.3}),
 dark:new THREE.MeshStandardMaterial({color:'#273932',roughness:.65}),
 rubber:new THREE.MeshStandardMaterial({color:'#3e4843',roughness:.93}),
 sage:new THREE.MeshStandardMaterial({color:'#71876b',roughness:.55}),
 sageEdge:new THREE.MeshStandardMaterial({color:'#586e54',roughness:.6}),
 white:new THREE.MeshStandardMaterial({color:'#eff2e8',roughness:.52}),
 floor:new THREE.MeshStandardMaterial({color:'#acb69f',roughness:.91}),
 wall:new THREE.MeshStandardMaterial({color:'#d2d8c6',roughness:.95}),
 wallTile:new THREE.MeshStandardMaterial({color:'#dce3d3',roughness:.45}),
 plinth:new THREE.MeshStandardMaterial({color:'#f5f2e5',roughness:.83}),
 trim:new THREE.MeshStandardMaterial({color:'#a7b3a0',roughness:.68}),
 clear:new THREE.MeshPhysicalMaterial({color:'#e5eee0',transparent:true,opacity:.32,roughness:.15,metalness:.02,depthWrite:false}),
 orange:new THREE.MeshStandardMaterial({color:'#e5ab62',roughness:.75}),
 leaf:new THREE.MeshStandardMaterial({color:'#5d8453',roughness:.9}),
};
// A fine procedural surface: not a photo or a flat equipment image.
const grainCanvas=document.createElement('canvas');grainCanvas.width=256;grainCanvas.height=256;
const gc=grainCanvas.getContext('2d');const pixels=gc.createImageData(256,256);let seed=123;
for(let y=0;y<256;y++)for(let x=0;x<256;x++){seed=(seed*1664525+1013904223)>>>0;const v=145+((seed>>>25)-32)*.35;const i=(y*256+x)*4;pixels.data.set([v,v,v,255],i);}
gc.putImageData(pixels,0,0);const grain=new THREE.CanvasTexture(grainCanvas);grain.wrapS=grain.wrapT=THREE.RepeatWrapping;grain.repeat.set(3,24);
materials.steel.bumpMap=grain;materials.steel.bumpScale=.002;
materials.steelLight.bumpMap=grain;materials.steelLight.bumpScale=.001;
const boxGeo=new THREE.BoxGeometry(1,1,1);
function box(parent,w,h,d,x,y,z,mat,r=0){const geo=r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)):boxGeo;const m=new THREE.Mesh(geo,mat);if(!r)m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function rod(parent,a,b,r,mat,sides=12){const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b);const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,av.distanceTo(bv),sides),mat);m.position.copy(av).add(bv).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),bv.sub(av).normalize());m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function tube(parent,points,r,mat){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,24,r,8,false),mat);m.castShadow=true;parent.add(m);return m;}
function labelTexture(text,bg='#273e33',fg='#d8efd1',width=256,height=80){const c=document.createElement('canvas');c.width=width;c.height=height;const t=c.getContext('2d');t.fillStyle=bg;t.fillRect(0,0,width,height);t.fillStyle=fg;t.font=`500 ${height*.55}px monospace`;t.textAlign='center';t.textBaseline='middle';t.fillText(text,width/2,height/2);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshBasicMaterial({map:tx});}


function tableModel(){const g=new THREE.Group();
 box(g,1.8,.065,.8,0,.9,0,materials.steelLight,.016);
 box(g,1.75,.08,.022,0,.835,.378,materials.steel,.006);box(g,1.75,.08,.022,0,.835,-.378,materials.steel,.006);
 for(const x of [-.84,.84])box(g,.024,.08,.75,x,.835,0,materials.steel,.005);
 for(const x of [-.79,.79])for(const z of [-.29,.29]){
  box(g,.043,.73,.043,x,.47,z,materials.steel,.008);
  rod(g,[x,.04,z],[x,.13,z],.024,materials.steel);rod(g,[x,.015,z],[x,.045,z],.028,materials.rubber);
 }
 box(g,1.63,.028,.64,0,.235,0,materials.steelLight,.01);
 for(const x of [-.8,.8])box(g,.018,.035,.64,x,.25,0,materials.steel,.005);
 return g;
}
function chairModel(){const g=new THREE.Group();
 const feet=[[-.23,.035,.24], [.23,.035,.24],[-.23,.035,-.23],[.23,.035,-.23]];
 for(const f of feet){const upper=[f[0]*.85,.44,f[2]*.75];rod(g,f,upper,.016,materials.steel);rod(g,[f[0],.015,f[2]],[f[0],.045,f[2]],.019,materials.rubber);}
 box(g,.48,.045,.47,0,.465,0,materials.sage,.025);
 box(g,.42,.025,.39,0,.434,0,materials.sageEdge,.01);
 for(const x of [-.19,.19])tube(g,[[x,.4,-.17],[x,.65,-.235],[x,.84,-.27]],.014,materials.steel);
 const back=box(g,.47,.3,.045,0,.78,-.235,materials.sage,.026);back.rotation.x=-.14;
 // A small grip slot in the back is represented by a recessed dark insert.
 const grip=box(g,.19,.026,.004,0,.865,-.208,materials.sageEdge,.008);grip.rotation.x=-.14;
 rod(g,[-.2,.21,.2],[.2,.21,.2],.01,materials.steel);rod(g,[-.2,.21,-.19],[.2,.21,-.19],.01,materials.steel);
 return g;
}
function fridgeModel(display='3 °C'){const g=new THREE.Group();const w=.82,d=.83;
 for(const x of [-.32,.32])for(const z of [-.3,.3]){rod(g,[x,.025,z],[x,.14,z],.027,materials.steel);rod(g,[x,.015,z],[x,.045,z],.032,materials.rubber);}
 box(g,w,.11,d,0,.15,0,materials.steel,.018);
 box(g,.045,1.78,d,-w/2+.022,1.085,0,materials.steelLight,.009);
 box(g,.045,1.78,d,w/2-.022,1.085,0,materials.steelLight,.009);
 box(g,w,.075,d,0,1.99,0,materials.steelLight,.014);
 box(g,w-.04,1.73,.045,0,1.09,-d/2+.022,materials.steelLight,.006);
 box(g,w-.07,.035,d-.04,0,.23,0,materials.white,.008);
 box(g,.012,1.65,d-.09,-.36,1.09,0,materials.white,.004);box(g,.012,1.65,d-.09,.36,1.09,0,materials.white,.004);
 box(g,.71,1.65,.012,0,1.09,-.38,materials.white,.004);
 box(g,.81,.19,.84,0,2.09,0,materials.steel,.013);
 // Fridge ventilation louvres, true geometry.
 for(let i=0;i<13;i++)box(g,.037,.035,.006,-.345+i*.036,2.105,.425,materials.dark,.003);
 box(g,.19,.08,.009,.265,2.095,.427,labelTexture(display),.004);
 box(g,.81,.035,.87,0,2.205,0,materials.steelLight,.009);
 for(const y of [.5,.88,1.26,1.64]){
  for(const z of [-.32,.31])rod(g,[-.345,y,z],[.345,y,z],.006,materials.steelLight,8);
  for(let i=0;i<13;i++){const x=-.33+i*.055;rod(g,[x,y,-.32],[x,y,.31],.0035,materials.steelLight,6);}
  for(const x of [-.35,.35])box(g,.014,.025,.65,x,y,0,materials.steelLight,.003);
 }
 // Clear inner LED strips and food pans are all 3D meshes.
 const led=new THREE.MeshStandardMaterial({color:'#f8ffe9',emissive:'#dcecc9',emissiveIntensity:.75});
 box(g,.018,1.6,.015,.345,1.1,.24,led,.004);
 for(const [x,y,z] of [[-.17,.555,0],[.17,.555,0],[0,.935,-.07]]){
  box(g,.28,.09,.38,x,y,z,materials.white,.014);box(g,.29,.012,.39,x,y+.05,z,materials.clear,.008);
 }
 const hinge=new THREE.Group();hinge.position.set(-.401,0,.445);g.add(hinge);
 box(hinge,.81,1.76,.065,.401,1.095,.01,materials.steel,.016);
 box(hinge,.74,1.67,.022,.401,1.095,-.036,materials.rubber,.01);
 box(hinge,.69,1.6,.026,.401,1.095,-.051,materials.white,.013);
 tube(hinge,[[.68,.74,.05],[.68,.76,.105],[.68,1.43,.105],[.68,1.45,.05]],.018,materials.steelLight);
 for(const y of [.45,1.7])box(hinge,.035,.12,.06,-.005,y,.005,materials.steelLight,.008);
 box(hinge,.2,.04,.004,.32,1.8,.045,labelTexture('ATELIER','#a1b0aa','#34473c',256,50),.002);
 g.userData.hinge=hinge;return g;
}


export {materials,box,rod,tube,labelTexture,fridgeModel,tableModel,chairModel,boxGeo};
