import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/BufferGeometryUtils.js';
import {PIXELS} from './textures.mjs';
import {BY_ID} from '../catalogue.mjs';
import {makeEquipment} from '../models.mjs';
import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';
export {T};
const mats=new Map(),textures=new Map();
export function mat(color,metalness=0,roughness=.65){const key=[color,metalness,roughness].join('|');if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,metalness,roughness}));return mats.get(key);}
export function texture(text){if(!PIXELS[text])throw Error('Texte absent : '+text);if(!textures.has(text)){const p=PIXELS[text],bytes=Uint8Array.from(atob(p.rle),s=>s.charCodeAt(0)),data=new Uint8Array(p.w*p.h*4);let off=0;for(let i=0;i<bytes.length;i+=6){const count=bytes[i]+bytes[i+1]*256;for(let k=0;k<count;k++){data.set(bytes.subarray(i+2,i+6),off);off+=4;}}if(off!==data.length)throw Error('Pixels invalides');const t=new T.DataTexture(data,p.w,p.h);t.colorSpace=T.SRGBColorSpace;t.flipY=true;t.needsUpdate=true;textures.set(text,t);}return textures.get(text);}
const textm=new Map();export function label(g,text,w,h,x,y,z){if(!textm.has(text))textm.set(text,new T.MeshStandardMaterial({color:'white',map:texture(text),roughness:.8,side:T.DoubleSide}));const ratio=PIXELS[text].w/PIXELS[text].h,ww=Math.min(w,h*ratio),hh=ww/ratio;const o=new T.Mesh(new T.PlaneGeometry(ww,hh),textm.get(text));o.position.set(x,y,z);o.name='texte:'+text;g.add(o);return o;}
export const STEEL=mat('#b4c8c6',.72,.3),WHITE=mat('#eeeee2'),DARK=mat('#263e3b'),WOOD=mat('#b88f60'),RED=mat('#b65342'),BLUE=mat('#397da4'),GREEN=mat('#4b8055'),YELLOW=mat('#deb239');
export const CLEAR=new T.MeshPhysicalMaterial({color:'#c6e8e4',transparent:true,opacity:.23,roughness:.15,depthWrite:false,side:T.DoubleSide});
export function mesh(g,geo,m){const o=new T.Mesh(geo,m);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
export function box(g,w,h,d,x=0,y=h/2,z=0,m=STEEL){const o=mesh(g,new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o;}
export function cyl(g,r,h,x,y,z,m=STEEL,rt=r){const o=mesh(g,new T.CylinderGeometry(rt,r,h,12),m);o.position.set(x,y,z);return o;}
export function ell(g,x,y,z,rx,ry,rz,m){const o=mesh(g,new T.SphereGeometry(1,12,8),m);o.position.set(x,y,z);o.scale.set(rx,ry,rz);return o;}
export function rod(g,a,b,r=.012,m=STEEL){const v=new T.Vector3(...a),d=new T.Vector3(...b).sub(v),o=cyl(g,r,d.length(),0,0,0,m);o.position.copy(v).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;}
export function part(g,name,x=0,y=0,z=0){const p=new T.Group();p.name=name;p.position.set(x,y,z);g.add(p);return p;}
export function reuse(g,id,x=0,y=0,z=0,rot=0,finish){if(!BY_ID[id]||id.startsWith('resto7-'))throw Error('Réemploi absent/récursif '+id);const s={...BY_ID[id],...(finish?{finish}:{})},p=makeEquipment(s,helpersNeutres());p.position.set(x,y,z);p.rotation.y=rot;p.name='réemploi:'+id;g.add(p);return p;}
export function fit(raw,size){const b=new T.Box3().setFromObject(raw),v=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());const offset=part(new T.Group(),'normalisation');offset.add(raw);raw.position.sub(new T.Vector3(c.x,b.min.y,c.z));offset.scale.set(size[0]/v.x,size[1]/v.y,size[2]/v.z);const root=new T.Group();root.add(offset);return root;}
// Metric vertex clustering for static composites: 5 mm grid, degenerate faces removed.
// This reduces inherited rounded details; silhouettes and labels remain true 3D.
function alleger(q){const a=q.attributes.position,n=q.attributes.normal,uv=q.attributes.uv,P=[],N=[],U=[],v=[new T.Vector3(),new T.Vector3(),new T.Vector3()];for(let i=0;i<a.count;i+=3){for(let j=0;j<3;j++)v[j].fromBufferAttribute(a,i+j).multiplyScalar(200).round().multiplyScalar(.005);if(new T.Vector3().subVectors(v[1],v[0]).cross(new T.Vector3().subVectors(v[2],v[0])).lengthSq()<1e-14)continue;for(let j=0;j<3;j++){P.push(...v[j].toArray());N.push(n.getX(i+j),n.getY(i+j),n.getZ(i+j));U.push(uv.getX(i+j),uv.getY(i+j));}}const out=new T.BufferGeometry();out.setAttribute('position',new T.Float32BufferAttribute(P,3));out.setAttribute('normal',new T.Float32BufferAttribute(N,3));out.setAttribute('uv',new T.Float32BufferAttribute(U,2));return out;}
// Lower the subdivision of inherited solids only in this new lot's static compositions.
// Keep dimensions, transforms, UVs and text planes. Shared originals are never modified.
const lowerCache=new WeakMap();
function lowerGeometry(original){if(lowerCache.has(original))return lowerCache.get(original);const p=original.parameters||{};let q=original;
 if(original.type==='RoundedBoxGeometry'&&p.segments>1)q=new RoundedBoxGeometry(p.width,p.height,p.depth,1,p.radius);
 else if(original.type==='SphereGeometry'&&(p.widthSegments>10||p.heightSegments>8))q=new T.SphereGeometry(p.radius,8,6,p.phiStart,p.phiLength,p.thetaStart,p.thetaLength);
 else if(original.type==='CylinderGeometry'&&p.radialSegments>12)q=new T.CylinderGeometry(p.radiusTop,p.radiusBottom,p.height,12,p.heightSegments,p.openEnded,p.thetaStart,p.thetaLength);
 else if(original.type==='TorusGeometry'&&p.tubularSegments>20)q=new T.TorusGeometry(p.radius,p.tube,6,16,p.arc);
 lowerCache.set(original,q);return q;
}
// Static groups only. Materials including texture identity remain distinct.
export function batch(g){g.updateMatrixWorld(true);const buckets=new Map();g.traverseVisible(o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.length!==1)throw Error('Matériau multiple');const m=ms[0],key=[m.type,m.color?.getHexString(),m.map?.uuid,m.metalness,m.roughness,m.opacity,m.transparent,m.side,m.depthWrite].join('|');const src=lowerGeometry(o.geometry);const q=(src.index?src.toNonIndexed():src.clone()).applyMatrix4(o.matrixWorld);for(const a of Object.keys(q.attributes))if(!['position','normal','uv'].includes(a))q.deleteAttribute(a);if(!q.attributes.uv)q.setAttribute('uv',new T.BufferAttribute(new Float32Array(q.attributes.position.count*2),2));if(!buckets.has(key))buckets.set(key,{m,geos:[]});q.computeBoundingBox();const ext=q.boundingBox.getSize(new T.Vector3()),canReduce=!m.map&&q.attributes.position.count>200&&Math.min(ext.x,ext.y,ext.z)>.02;const small=canReduce?alleger(q):q;if(canReduce)q.dispose();buckets.get(key).geos.push(small);});const out=new T.Group();for(const {m,geos}of buckets.values()){mesh(out,mergeGeometries(geos),m);geos.forEach(g=>g.dispose());}Object.assign(out.userData,g.userData);return out;}
export function bin(g,x=0,z=0,m=GREEN){const p=part(g,'poubelle',x,0,z);box(p,.42,.04,.42,0,.03,0,m);for(const a of [-1,1]){box(p,.42,.65,.025,0,.35,a*.2,m);box(p,.025,.65,.42,a*.2,.35,0,m);}return p;}
export function tray(g,x=0,y=0,z=0,w=.5,d=.35,h=.15,m=WHITE){const p=part(g,'bac',x,y,z);box(p,w,.014,d,0,.007,0,m);for(const a of [-1,1]){box(p,w,h,.015,0,h/2,a*(d-.015)/2,m);box(p,.015,h,d,a*(w-.015)/2,h/2,0,m);}return p;}
export function shelf(g,x=0,z=0,w=1.2,d=.5,stock=false,lowest=.15){const p=part(g,'étagère-inox',x,0,z);for(const xx of [-w/2+.025,w/2-.025])for(const zz of [-d/2+.025,d/2-.025])box(p,.035,1.8,.035,xx,.9,zz);for(const y of [lowest,.65,1.15,1.65])box(p,w,.025,d,0,y-.0125,0);if(stock){reuse(p,'resto2-farine',-.26,lowest+.025,0);reuse(p,'resto3-sacs-riz-sucre',.26,lowest+.025,0);}return p;}
export function grille(g,w,d,y=0){for(let i=0;i<Math.floor(w/.09);i++)box(g,.018,.025,d,-w/2+.04+i*.09,y+.0125,0);for(const z of [-d*.4,d*.4])box(g,w,.018,.018,0,y,z);}
export function paper(g,text,w=.44,h=.3,x=0,y=0,z=0,filled=false){const p=part(g,'document',x,y,z);box(p,w,.008,h,0,.004,0,WHITE);const title=label(p,text,w*.94,h*.13,0,.012,-h*.34);title.rotation.x=-Math.PI/2;for(let i=0;i<5;i++){box(p,w*.9,.001,.001,0,.010,-h*.2+i*h*.13,DARK);for(let j=0;j<4;j++)box(p,.001,.001,h*.6,-w*.45+j*w*.225,.010,h*.06,DARK);if(filled)for(let j=0;j<3;j++)box(p,.035,.002,.006,-w*.32+j*.12,.012,-h*.18+i*h*.13,BLUE);}return p;}
