import {T,box,cyl,ell as ell8,rod,path,part,mat,mesh,STEEL,DARK,WHITE,WOOD,RED,YELLOW,GREEN,fusionner,borner} from '../restaurant8/volumes.mjs';
import {makeEquipment} from '../models.mjs';import {BY_ID} from '../catalogue.mjs';import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';import {batch} from '../restaurant7/commun.mjs';import {TEXTES} from './textes.mjs';
export {T,box,cyl,rod,path,part,mat,mesh,STEEL,DARK,WHITE,WOOD,RED,YELLOW,GREEN,fusionner,borner,batch};
export const CLEAR=new T.MeshPhysicalMaterial({color:'#d7efea',transparent:true,opacity:.26,roughness:.2,side:T.DoubleSide,depthWrite:false}),ORANGE=mat('#d98031'),BLUE=mat('#5587a1'),GOLD=mat('#d8b558',.3);
export function reuse(g,id,x=0,y=0,z=0,rot=0){if(!BY_ID[id])throw Error('Réemploi absent '+id);const q=makeEquipment(BY_ID[id],helpersNeutres());q.position.set(x,y,z);q.rotation.y=rot;q.name='réemploi:'+id;g.add(q);return q;}
export function lathe(g,pts,m,x=0,y=0,z=0){const q=mesh(g,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),28),m);q.position.set(x,y,z);return q;}
export function plate(g,x=0,y=0,z=0,r=.14,m=WHITE){return lathe(g,[[0,0],[r*.55,0],[r,.016],[r,.024],[r*.87,.027],[r*.6,.013],[0,.013]],m,x,y,z);}
export function bowl(g,x=0,y=0,z=0,r=.11,h=.09,m=WHITE){return lathe(g,[[0,0],[r*.4,0],[r,h],[r-.009,h],[r*.34,.012],[0,.012]],m,x,y,z);}
export function tray(g,w=.53,d=.325,h=.08,x=0,y=0,z=0,m=STEEL){const p=part(g,'bac-creux',x,y,z);box(p,w,.01,d,0,.005,0,m);for(const t of [-1,1]){box(p,w,h,.008,0,h/2,t*(d-.008)/2,m);box(p,.008,h,d,t*(w-.008)/2,h/2,0,m);}return p;}
export function handle(g,x,y,z,w=.16){rod(g,[x-w/2,y-.025,z],[x-w/2,y+.025,z],.007);rod(g,[x+w/2,y-.025,z],[x+w/2,y+.025,z],.007);rod(g,[x-w/2,y+.025,z],[x+w/2,y+.025,z],.009);}
export function legs(g,w,d,h=.74){for(const x of [-w*.42,w*.42])for(const z of [-d*.4,d*.4]){rod(g,[x,.025,z],[x,h,z],.025);box(g,.07,.025,.07,x,.0125,z,DARK);}}
const tex=new Map();export function label(g,text,w,h,x,y,z){if(!tex.has(text)){const p=TEXTES[text];if(!p)throw Error('Texte manquant '+text);const r=Uint8Array.from(atob(p.rle),c=>c.charCodeAt(0)),data=new Uint8Array(p.w*p.h*4);let off=0;for(let i=0;i<r.length;i+=6)for(let k=0;k<r[i]+256*r[i+1];k++){data.set(r.subarray(i+2,i+6),off);off+=4;}if(off!==data.length)throw Error('RLE invalide');const t=new T.DataTexture(data,p.w,p.h);t.colorSpace=T.SRGBColorSpace;t.flipY=true;t.needsUpdate=true;tex.set(text,new T.MeshStandardMaterial({color:'white',map:t,side:T.DoubleSide,roughness:.85}));}const q=mesh(g,new T.PlaneGeometry(w,h),tex.get(text));q.position.set(x,y,z);q.name='texte:'+text;return q;}

// Small foods use fewer radial subdivisions; fixed subassemblies keep their own coordinates.
export function ell(g,rx,ry,rz,x,y,z,m){const tiny=Math.max(rx,ry,rz)<.013,q=mesh(g,new T.SphereGeometry(1,tiny?8:16,tiny?5:10),m);q.scale.set(rx,ry,rz);q.position.set(x,y,z);return q;}
export function fusionStatique(g){const keep=[];g.traverse(o=>{if(o.isMesh&&o.material?.map)keep.push([o,o.parent]);});for(const [o]of keep)o.removeFromParent();fusionner(g);for(const [o,p]of keep)p.add(o);return g;}
