import {T} from './volumes.mjs';
import {creerPersonne8} from './personnes.mjs';
import {creerAppareil} from './appareils.mjs';
import {creerEffet} from './effets.mjs';
export function creerRestaurant8(s){const raw=['metier','client'].includes(s.kind)?creerPersonne8(s):s.kind==='appareil'?creerAppareil(s):creerEffet(s),b=new T.Box3().setFromObject(raw);const g=new T.Group();raw.position.y-=b.min.y;g.add(raw);Object.assign(g.userData,raw.userData,{catalogueId:s.id,placement:s.placement,defaultY:s.defaultY,finish:s.finish});g.name=s.name;
 function forward(name,args){raw.userData.accessoiresAutomatiques=g.userData.accessoiresAutomatiques;raw.userData.temperatureAutomatique=g.userData.temperatureAutomatique;raw.userData[name](...args);for(const [k,v]of Object.entries(raw.userData))if(typeof v!=='function')g.userData[k]=v;return g;}
 // Stable functions; copying a method back from raw would bypass the wrapper.
 for(const name of ['poser','ouvrir','animer','reglerTemperature','etaler','vueInterieure','ecarterLanieres'])if(raw.userData[name])g.userData[name]=(...args)=>forward(name,args);
 if(raw.userData.placerATable)g.userData.placerATable=(table,{bord=0,degagement=.20,angle=0}={})=>{if(!table?.isObject3D||![bord,degagement,angle].every(Number.isFinite)||degagement<0)throw Error('Table/placement invalide');table.updateWorldMatrix(true,false);const q=new T.Vector3(0,bord,.58+degagement).applyMatrix4(table.matrixWorld);if(g.parent){g.parent.updateWorldMatrix(true,false);g.parent.worldToLocal(q);}g.position.copy(q);const tq=table.getWorldQuaternion(new T.Quaternion()),pq=g.parent?g.parent.getWorldQuaternion(new T.Quaternion()):new T.Quaternion();g.quaternion.copy(pq.invert().multiply(tq)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI+angle));g.userData.tableCible=table.uuid;return g;};
 return g;
}
// Dispose only per-instance geometries. Shared materials/maps live for the scene.
export function libererInstance8(g){const geos=new Set();g.traverse(o=>{if(o.geometry)geos.add(o.geometry);});geos.forEach(q=>q.dispose());g.removeFromParent();}
