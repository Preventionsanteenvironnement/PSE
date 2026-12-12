import * as T from 'three';
import {mergeGeometries} from 'three/addons/BufferGeometryUtils.js';
export const k01=v=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;
export function atelier(){
 const g=new T.Group(),cache=new Map();
 const mat=(c,extra={})=>{const key=c+JSON.stringify(extra);if(!cache.has(key))cache.set(key,new T.MeshStandardMaterial({color:c,roughness:.72,...extra}));return cache.get(key);};
 const mesh=(geo,m,x=0,y=0,z=0)=>{const a=new T.Mesh(geo,m);a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;g.add(a);return a;};
 const box=(w,h,d,x,y,z,c='#c3ccc8')=>mesh(new T.BoxGeometry(w,h,d),typeof c==='string'?mat(c):c,x,y,z);
 const cyl=(r,h,x,y,z,c='#394747',rt=r)=>mesh(new T.CylinderGeometry(rt,r,h,12),typeof c==='string'?mat(c):c,x,y,z);
 const ball=(rx,ry,rz,x,y,z,c)=>{const a=mesh(new T.SphereGeometry(1,10,7),typeof c==='string'?mat(c):c,x,y,z);a.scale.set(rx,ry,rz);return a;};
 const rod=(a,b,r,c)=>{const av=new T.Vector3(...a),bv=new T.Vector3(...b),o=cyl(r,av.distanceTo(bv),0,0,0,c);o.position.copy(av).add(bv).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),bv.sub(av).normalize());return o;};
 const ring=(r,t,x,y,z,c)=>mesh(new T.TorusGeometry(r,t,6,16),typeof c==='string'?mat(c):c,x,y,z);
 return {g,mat,mesh,box,cyl,ball,rod,ring};
}
// Freeze only the subtree passed by the caller; articulated parts stay outside.
export function fusionner(g){
 g.updateMatrixWorld(true);const groups=new Map();g.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){const geo=o.geometry.clone().applyMatrix4(o.matrixWorld);const a=geo.index?geo.toNonIndexed():geo;geo!==a&&geo.dispose();if(!groups.has(o.material))groups.set(o.material,[]);groups.get(o.material).push(a);}});
 const out=new T.Group();for(const [m,gs] of groups){const a=new T.Mesh(mergeGeometries(gs,false),m);a.castShadow=true;a.receiveShadow=true;out.add(a);gs.forEach(g=>g.dispose());}return out;
}
export function centrer(g){const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3());g.position.set(-c.x,-b.min.y,-c.z);const root=new T.Group();root.add(g);return root;}
export function liberer14(g){const gs=new Set(),ms=new Set(),ts=new Set();g.traverse(o=>{o.userData?.detacher?.();if(o.geometry)gs.add(o.geometry);for(const m of [].concat(o.material||[])){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});gs.forEach(x=>x.dispose());ms.forEach(x=>x.dispose());ts.forEach(x=>x.dispose());g.removeFromParent();}
