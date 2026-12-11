import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
export {T};
export {fuse,bowl,lathe,ring,rectVessel} from '../restaurant11/volumes.mjs';
const cache=new Map();
export function mat(c,metalness=0,roughness=.65){const key=[c,metalness,roughness].join();if(!cache.has(key))cache.set(key,new T.MeshStandardMaterial({color:c,metalness,roughness}));return cache.get(key);}
export const STEEL=mat('#b9c5c6',.82,.3),DARK=mat('#293c3d'),WHITE=mat('#eee9dc'),SAGE=mat('#648276'),WOOD=mat('#c7a674'),DOUGH=mat('#d6a254'),CRUST=mat('#ab632c'),CREAM=mat('#f3d9a3'),CHOC=mat('#503024'),WICKER=mat('#bb9461');
export const CLEAR=new T.MeshPhysicalMaterial({color:'#d2e6e5',transparent:true,opacity:.26,roughness:.16,side:T.DoubleSide,depthWrite:false});
export function mesh(g,geo,m=STEEL){const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
export function box(g,w,h,d,x=0,y=h/2,z=0,m=STEEL,r=.005){const o=mesh(g,r?new RoundedBoxGeometry(w,h,d,1,Math.min(r,w/3,h/3,d/3)):new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o;}
export function cyl(g,r,h,x=0,y=h/2,z=0,m=STEEL,axis='y',rt=r){const o=mesh(g,new T.CylinderGeometry(rt,r,h,20),m);o.position.set(x,y,z);if(axis==='x')o.rotation.z=Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;return o;}
export function ell(g,rx,ry,rz,x,y,z,m){const o=mesh(g,new T.SphereGeometry(1,16,10),m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);return o;}
export function path(g,points,r=.006,m=STEEL){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(16,points.length*3),r,6,false),m);}
export function part(g,name,x=0,y=0,z=0){const p=new T.Group();p.name=name;p.position.set(x,y,z);g.add(p);return p;}
export function feet(g,w,d,h=.16){for(const x of [-w*.4,w*.4])for(const z of [-d*.4,d*.4]){cyl(g,.025,h,x,h/2,z);cyl(g,.03,.025,x,.0125,z,DARK);}}
export function shell(g,w,h,d,y=0){box(g,w,.035,d,0,y+.0175);box(g,w,.035,d,0,y+h-.0175);for(const x of [-1,1])box(g,.035,h,d,x*(w-.035)/2,y+h/2);box(g,w,h,.035,0,y+h/2,-(d-.035)/2);}
export function handle(g,x,y,z,w=.18){path(g,[[x-w/2,y,z],[x-w/2,y,z+.035],[x+w/2,y,z+.035],[x+w/2,y,z]],.009);}
export function panel(g,x,y,z){box(g,.22,.07,.012,x,y,z,DARK);for(const i of [-1,0,1])cyl(g,.009,.006,x+i*.055,y,z+.01,i===1?mat('#a84535'):SAGE,'z');}
export function fan(g,x,y,z,r=.13){const p=part(g,'ventilateur',x,y,z);cyl(p,.02,.02,0,0,0,DARK,'z');for(let i=0;i<5;i++){const a=i*Math.PI*2/5,o=box(p,r*.75,r*.24,.008,Math.cos(a)*r*.45,Math.sin(a)*r*.45,0,STEEL);o.rotation.z=a+.5;}return p;}
export function plate(g,r=.12){const p=part(g,'assiette');const pts=[[0,0],[r*.7,0],[r,.012],[r,.019],[r*.7,.009],[0,.009]];const o=mesh(p,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),32),WHITE);return p;}
export function guard(g,r,y,z=0){for(let i=0;i<17;i++){const a=i*Math.PI/16;path(g,[[Math.cos(a)*r,y,z+Math.sin(a)*r],[Math.cos(a)*r,y+.16,z+Math.sin(a)*r]],.003);}for(const yy of [y,y+.16]){const o=mesh(g,new T.TorusGeometry(r,.004,5,32,Math.PI));o.rotation.x=Math.PI/2;o.position.set(0,yy,z);} }

export function boundsVisible13(root){root.updateMatrixWorld(true);const box=new T.Box3();root.traverseVisible(o=>{if(o.isMesh){o.geometry.computeBoundingBox();box.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});return box;}
