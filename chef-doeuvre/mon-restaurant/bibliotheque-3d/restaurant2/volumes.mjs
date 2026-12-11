import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
export const FINISH={inox:'#61746c',white:'#eee6ce',wood:'#b18559',blue:'#447c9b',yellow:'#d8ad41',red:'#ac4b44',green:'#477866'};
// Original procedural geometry, in metres. Shared by props and articulated people.
export function atelier(parent=new T.Group()){
 const cache=new Map();
 const mat=(color,metalness=0,roughness=.65)=>{const key=color+metalness+roughness;if(!cache.has(key))cache.set(key,new T.MeshStandardMaterial({color,metalness,roughness}));return cache.get(key);};
 const mesh=(geo,m,p=parent)=>{const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
 const box=(w,h,d,x=0,y=h/2,z=0,m=mat('#b18559'),p=parent)=>{const o=mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(.014,w/5,h/5,d/5)),m,p);o.position.set(x,y,z);return o;};
 const ell=(w,h,d,x,y,z,m,p=parent)=>{const o=mesh(new T.SphereGeometry(1,16,12),m,p);o.scale.set(w,h,d);o.position.set(x,y,z);return o;};
 const cyl=(r,h,x,y,z,m,rt=r,p=parent)=>{const o=mesh(new T.CylinderGeometry(rt,r,h,24),m,p);o.position.set(x,y,z);return o;};
 const rod=(a,b,r,m,p=parent)=>{const v=new T.Vector3(...a),d=new T.Vector3(...b).sub(v);const o=cyl(r,d.length(),0,0,0,m,r,p);o.position.copy(v).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;};
 const ring=(r,t,x,y,z,m,p=parent)=>{const o=mesh(new T.TorusGeometry(r,t,8,32),m,p);o.position.set(x,y,z);return o;};
 const path=(pts,r,m,p=parent)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),40,r,8,false),m,p);
 const lathe=(pts,m,x=0,y=0,z=0,p=parent)=>{const o=mesh(new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),32),m,p);o.position.set(x,y,z);return o;};
 const group=(name,x=0,y=0,z=0,p=parent)=>{const o=new T.Group();o.name=name;o.position.set(x,y,z);p.add(o);return o;};
 return {parent,mat,mesh,box,ell,cyl,rod,ring,path,lathe,group};
}
export function fitted(raw,size){
 const b=new T.Box3().setFromObject(raw),v=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());
 raw.position.set(-c.x,-b.min.y,-c.z);const fit=new T.Group();fit.add(raw);fit.scale.set(...size.map((n,i)=>n/v.getComponent(i)));const root=new T.Group();root.add(fit);return root;
}
export function dispose(g){const gs=new Set(),ms=new Set(),ts=new Set();g.traverse(o=>{if(o.geometry)gs.add(o.geometry);for(const m of o.material?(Array.isArray(o.material)?o.material:[o.material]):[]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}});gs.forEach(o=>o.dispose());ms.forEach(o=>o.dispose());ts.forEach(o=>o.dispose());}
