// Volumes métriques originaux ; aides internes, aucune dépendance au jeu.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {TYPO_27} from './typographie.mjs';
export {T};
export const C={steel:'#b8c5c6',dark:'#293e44',white:'#f0f1e9',blue:'#44869c',green:'#477b5a',red:'#b34b3f',wood:'#b59570',gold:'#b5914b',orange:'#f18b30'};
export function atelier(){
 const g=new T.Group(),cache=new Map();
 const mat=(c,opts={})=>{if(c?.isMaterial)return c;const key=JSON.stringify([c,opts]);if(!cache.has(key))cache.set(key,new T.MeshStandardMaterial({color:C[c]||c||C.steel,roughness:.65,...opts}));return cache.get(key);};
 const mesh=(geo,c,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;};
 const box=(w,h,d,x=0,y=h/2,z=0,c='steel')=>mesh(new RoundedBoxGeometry(w,h,d,1,Math.min(.008,w/8,h/8,d/8)),c,x,y,z);
 const cyl=(r,h,x=0,y=h/2,z=0,c='steel',rTop=r)=>mesh(new T.CylinderGeometry(rTop,r,h,20),c,x,y,z);
 const ball=(rx,ry,rz,x,y,z,c='white')=>{const m=mesh(new T.SphereGeometry(1,16,10),c,x,y,z);m.scale.set(rx,ry,rz);return m;};
 const rod=(a,b,r=.008,c='steel')=>{const va=new T.Vector3(...a),vb=new T.Vector3(...b),v=vb.clone().sub(va);if(v.length()<1e-8)throw Error('Tige de longueur nulle');const m=mesh(new T.CylinderGeometry(r,r,v.length(),10),c);m.position.copy(va).add(vb).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m;};
 const tube=(pts,r=.008,c='steel')=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),32,r,8,false),c);
 const ring=(r,t,x,y,z,c='steel',flat=false)=>{const m=mesh(new T.TorusGeometry(r,t,8,24),c,x,y,z);if(flat)m.rotation.x=Math.PI/2;return m;};
 const vessel=(w,h,d,x=0,y=0,z=0,c='steel',t=.008)=>{box(w,t,d,x,y+t/2,z,c);for(const q of [-1,1]){box(t,h,d,x+q*(w-t)/2,y+h/2,z,c);box(w,h,t,x,y+h/2,z+q*(d-t)/2,c);}};
 const text=(s,w,h,x=0,y=h/2,z=0,flat=false)=>{const tex=TYPO_27(s,{w:1024,h:128});const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,toneMapped:false}));m.position.set(x,y,z);if(flat)m.rotation.x=-Math.PI/2;g.add(m);return m;};
 const legs=(w,d,h)=>{for(const x of [-w*.42,w*.42])for(const z of [-d*.4,d*.4])box(.035,h,.035,x,h/2,z);box(w,.035,d,0,h,0);};
 const wheel=(x,y,z,r=.08)=>{const m=cyl(r,.05,x,y,z,'dark');m.rotation.z=Math.PI/2;const hub=cyl(r*.4,.057,x,y,z);hub.rotation.z=Math.PI/2;};
 const lathe=(pts,c='steel',x=0,y=0,z=0)=>mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),24),c,x,y,z);
 return {g,mat,mesh,box,cyl,ball,rod,tube,ring,vessel,text,legs,wheel,lathe};
}
export function enveloppe(g){g.updateMatrixWorld(true);const b=new T.Box3();g.traverseVisible(o=>{if(o.isMesh){o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});return b;}
export function centrer(g){const b=enveloppe(g),c=b.getCenter(new T.Vector3());g.position.sub(new T.Vector3(c.x,b.min.y,c.z));const root=new T.Group();root.add(g);return root;}
export function fusionner(g){g.updateMatrixWorld(true);const groups=new Map();g.traverseVisible(o=>{if(!o.isMesh||Array.isArray(o.material))return;const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(o.matrixWorld);const a=groups.get(o.material)||[];a.push(geo);groups.set(o.material,a);});const r=new T.Group();for(const [mat,geos]of groups){r.add(new T.Mesh(mergeGeometries(geos),mat));geos.forEach(q=>q.dispose());}return r;}
export function partitionner(geo,predicate){const src=geo.index?geo.toNonIndexed():geo;const a=[],b=[];for(let i=0;i<src.attributes.position.count;i+=3){const vs=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(src.attributes.position,i+j));(predicate(vs)?a:b).push(i,i+1,i+2);}return [a,b].map(ids=>{const out=new T.BufferGeometry();for(const [key,attr]of Object.entries(src.attributes)){const data=[];for(const i of ids)for(let k=0;k<attr.itemSize;k++)data.push(attr.array[i*attr.itemSize+k]);out.setAttribute(key,new T.Float32BufferAttribute(data,attr.itemSize));}return out;});}
