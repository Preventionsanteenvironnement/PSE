/* Volumes originaux ; mètres, +Y haut, +Z avant. Pas de DOM ni horloge. */
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T};
const mats=new Map();
export function mat(c,metalness=0,roughness=.78){const key=[c,metalness,roughness].join('|');if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color:c,metalness,roughness}));return mats.get(key);}
export const STEEL=mat('#b9c9cc',.72,.29),DARK=mat('#26353d'),WHITE=mat('#f2f1e8'),NAVY=mat('#283e50'),WOOD=mat('#b28b60'),RED=mat('#ad3c36'),YELLOW=mat('#ddbb46'),GREEN=mat('#437b54');
export function mesh(g,geo,m){const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
export function box(g,w,h,d,x=0,y=h/2,z=0,m=STEEL){const o=mesh(g,new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o;}
export function ell(g,rx,ry,rz,x,y,z,m){const o=mesh(g,new T.SphereGeometry(1,20,12),m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);return o;}
export function cyl(g,r,h,x,y,z,m=STEEL,rt=r){const o=mesh(g,new T.CylinderGeometry(rt,r,h,18),m);o.position.set(x,y,z);return o;}
export function rod(g,a,b,r=.01,m=STEEL){const v=new T.Vector3(...a),d=new T.Vector3(...b).sub(v),o=cyl(g,r,d.length(),0,0,0,m);o.position.copy(v).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
export function path(g,points,r,m){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),18,r,6,false),m);}
export function part(g,name,x=0,y=0,z=0){const p=new T.Group();p.name=name;p.position.set(x,y,z);g.add(p);return p;}
// Loft derived from the E1 construction, kept articulated by subassembly.
export function loft(g,rings,m,segments=24,ripple=0){const p=[],uv=[],ix=[];for(let j=0;j<rings.length;j++){const [y,rx,rz,x=0,z=0]=rings[j];for(let i=0;i<=segments;i++){const a=i/segments*Math.PI*2,f=1+ripple*Math.cos(12*a+j*.3);p.push(x+Math.sin(a)*rx*f,y,z+Math.cos(a)*rz*f);uv.push(i/segments,j/(rings.length-1));if(j<rings.length-1&&i<segments){const n=j*(segments+1)+i;ix.push(n,n+1,n+segments+1,n+1,n+segments+2,n+segments+1);}}}for(const j of [0,rings.length-1]){const n=p.length/3,[y,,,x=0,z=0]=rings[j];p.push(x,y,z);uv.push(.5,.5);for(let i=0;i<segments;i++){const a=j*(segments+1)+i;if(j===0)ix.push(n,a+1,a);else ix.push(n,a,a+1);}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();return mesh(g,geo,m);}
let clothTex;
export function tissu(c){const m=new T.MeshStandardMaterial({color:c,roughness:.94});if(!clothTex){const n=64,data=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,v=225+((x+y*3)%6)*5;data.set([v,v,v,255],i);}clothTex=new T.DataTexture(data,n,n);clothTex.colorSpace=T.SRGBColorSpace;clothTex.wrapS=clothTex.wrapT=T.RepeatWrapping;clothTex.repeat.set(3,3);clothTex.needsUpdate=true;}m.map=clothTex;return m;}
export function bac(g,w=.5,d=.34,h=.15,m=STEEL){const p=part(g,'bac-creux');box(p,w,.015,d,0,.0075,0,m);for(const s of [-1,1]){box(p,.015,h,d,s*(w-.015)/2,h/2,0,m);box(p,w,h,.015,0,h/2,s*(d-.015)/2,m);}return p;}
// Preserve pivots: merge only the explicitly supplied fixed subassembly.
export function fusionner(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),buckets=new Map(),old=[];g.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));for(const a of Object.keys(q.attributes))if(!['position','normal','uv'].includes(a))q.deleteAttribute(a);if(!q.attributes.uv)q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count*2),2));if(!buckets.has(o.material))buckets.set(o.material,[]);buckets.get(o.material).push(q);old.push(o);});old.forEach(o=>o.removeFromParent());for(const [m,qs] of buckets){mesh(g,mergeGeometries(qs),m);qs.forEach(q=>q.dispose());}return g;}
export function borner(k){return Number.isFinite(k)?Math.max(0,Math.min(1,k)):0;}
export function visible(o,v){o.visible=!!v;o.scale.setScalar(v?1:0);}
