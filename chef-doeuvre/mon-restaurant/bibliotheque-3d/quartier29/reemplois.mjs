import * as T from 'three';
import {DONNEES} from './reemplois-donnees.mjs';
export function banqueReemplois(simple=false){const cache=new Map();
 function decode(a,key='array'){const s=atob(a.base64),bytes=new Uint8Array(s.length);for(let i=0;i<s.length;i++)bytes[i]=s.charCodeAt(i);a[key]=Array.from(new globalThis[a.type](bytes.buffer));delete a.base64;}
 return sourceId=>{const id=sourceId+(simple?'#simple':'');if(!DONNEES[id])throw Error('Réemploi absent : '+id);if(!cache.has(id)){const data=JSON.parse(JSON.stringify(DONNEES[id]));for(const g of data.geometries||[]){for(const a of Object.values(g.data?.attributes||{}))if(a.base64)decode(a);if(g.data?.index?.base64)decode(g.data.index);}for(const i of data.images||[])if(i.url?.base64)decode(i.url,'data');const p=new T.ObjectLoader().parse(data);p.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false;});cache.set(id,p);}
 const g=cache.get(id).clone(true);g.name=id;g.userData.catalogueId=sourceId;return g;};}
