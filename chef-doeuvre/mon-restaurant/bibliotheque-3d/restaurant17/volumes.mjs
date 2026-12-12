import * as T from 'three';
import {mergeGeometries} from 'three/addons/BufferGeometryUtils.js';
import {RESTAURANT_MAGASINS_11 as C11} from '../restaurant11/catalogue.mjs';
import {cuisson} from '../restaurant11/cuisson.mjs';
import {preparation} from '../restaurant11/preparation.mjs';
import {USTENSILES} from '../preparation/catalogue.mjs';
import {creerUstensile} from '../preparation/modeles.mjs';
export {T};
const mats=new Map();export function mat(c,metalness=0,roughness=.65){const key=[c,metalness,roughness].join();if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color:c,metalness,roughness}));return mats.get(key);}
export const WHITE=mat('#f3efdf'),CREAM=mat('#f0d7a2'),GOLD=mat('#d9a14b'),BROWN=mat('#8c532e'),DARK=mat('#3f3028'),GREEN=mat('#63854a'),INOX=mat('#b9c5c6',.82,.3);
export const FILM=new T.MeshStandardMaterial({color:'#e4f0ef',transparent:true,opacity:.18,roughness:.2,depthWrite:false,side:T.DoubleSide});
export function mesh(g,geo,m=WHITE){const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
export function box(g,w,h,d,x=0,y=h/2,z=0,m=WHITE){const o=mesh(g,new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o;}
export function ell(g,rx,ry,rz,x=0,y=ry,z=0,m=WHITE){const o=mesh(g,new T.SphereGeometry(1,12,8),m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);return o;}
export function cyl(g,r,h,x=0,y=h/2,z=0,m=WHITE,rt=r){const o=mesh(g,new T.CylinderGeometry(rt,r,h,20),m);o.position.set(x,y,z);return o;}
export function path(g,points,r=.002,m=WHITE){const o=mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(8,points.length*2),r,5,false),m);return o;}
export function group(g,name,x=0,y=0,z=0){const p=new T.Group();p.name=name;p.position.set(x,y,z);g.add(p);return p;}
export function lathe(g,p,m=WHITE,n=24){return mesh(g,new T.LatheGeometry(p.map(v=>new T.Vector2(...v)),n),m);}
export function plate(g,r=.14){const p=group(g,'assiette');lathe(p,[[0,0],[r*.7,0],[r,.012],[r,.019],[r*.7,.009],[0,.009]],WHITE);return p;}
export function tool(g,id){const old=USTENSILES.find(s=>s.id===id);if(old){const p=creerUstensile(old);p.name='réemploi:'+id;g.add(p);return p;}const s=C11.find(s=>s.id===id);if(!s)throw Error('Ustensile absent '+id);const p=['bowl','basin','pot','tray','gril','gn','gnperfore','rectpot','ring'].includes(s.kind)?cuisson(s):preparation(s);p.name='réemploi:'+id;g.add(p);return p;}
export function center(g){g.updateMatrixWorld(true);const b=bounds(g),c=b.getCenter(new T.Vector3());g.position.sub(new T.Vector3(c.x,b.min.y,c.z));const root=new T.Group();root.add(g);return root;}
export function bounds(g){g.updateMatrixWorld(true);const b=new T.Box3();g.traverseVisible(o=>{if(o.isMesh){o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});return b;}
// À utiliser uniquement sur une branche fixe. Les commandes gardent leurs propres groupes.
export function fuse(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),bins=new Map(),old=[];g.traverse(o=>{if(!o.isMesh)return;if(Array.isArray(o.material))throw Error('Matériau multiple inattendu');const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));for(const a of Object.keys(q.attributes))if(!['position','normal','uv'].includes(a))q.deleteAttribute(a);if(!q.attributes.uv)q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count*2),2));if(!bins.has(o.material))bins.set(o.material,[]);bins.get(o.material).push(q);old.push(o);});for(const o of old){o.removeFromParent();o.geometry.dispose();}for(const [m,gs]of bins){mesh(g,mergeGeometries(gs,false),m);gs.forEach(q=>q.dispose());}return g;}
export const clamp=k=>Number.isFinite(k)?Math.max(0,Math.min(1,k)):0;
export function dispose(g){const geo=new Set(),tex=new Set(),owned=new Set();g.traverse(o=>{if(o.isMesh){geo.add(o.geometry);for(const m of [].concat(o.material)){if(m.userData?.propre17){owned.add(m);if(m.map)tex.add(m.map);}}}});geo.forEach(x=>x.dispose());tex.forEach(x=>x.dispose());owned.forEach(x=>x.dispose());g.removeFromParent();}

// Réduire uniquement les subdivisions des compositions17 neuves ; aucun ancien fichier
// ni sommet de forme édité n'est remplacé. Les branches commandées sont exclues.
export function alleger(g){g.traverse(o=>{if(!o.isMesh)return;for(let p=o;p;p=p.parent)if(['pâte qui pousse','bulles','fumée dangereuse'].includes(p.name))return;const old=o.geometry,p=old.parameters;if(!p)return;let geo;
 if(old.type==='SphereGeometry'&&(p.widthSegments>14||p.heightSegments>8))geo=new T.SphereGeometry(p.radius,Math.min(14,p.widthSegments),Math.min(8,p.heightSegments),p.phiStart,p.phiLength,p.thetaStart,p.thetaLength);
 if(old.type==='CylinderGeometry'&&p.radialSegments>20)geo=new T.CylinderGeometry(p.radiusTop,p.radiusBottom,p.height,20,p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength);
 if(old.type==='TorusGeometry'&&(p.radialSegments>5||p.tubularSegments>28))geo=new T.TorusGeometry(p.radius,p.tube,Math.min(5,p.radialSegments),Math.min(28,p.tubularSegments),p.arc);
 if(old.type==='LatheGeometry'&&p.segments>28)geo=new T.LatheGeometry(p.points,28,p.phiStart,p.phiLength);
 if(old.type==='TubeGeometry'&&(p.tubularSegments>20||p.radialSegments>5))geo=new T.TubeGeometry(p.path,Math.min(20,p.tubularSegments),p.radius,Math.min(5,p.radialSegments),p.closed);
 if(geo){o.geometry=geo;old.dispose();}
 });return g;}
