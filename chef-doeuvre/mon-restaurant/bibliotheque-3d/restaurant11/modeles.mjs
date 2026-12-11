import {T,fuse} from './volumes.mjs';
import {cuisson} from './cuisson.mjs';
import {preparation} from './preparation.mjs';
import {support} from './supports.mjs';
const COOK=new Set(['pot','cuitpates','lid','rectpot','tray','gn','gnlid','gnperfore','gril','bowl','basin','ring','tart','loaf','silicone']);
export function creerRestaurant11(s){const raw=s.packet===4?support(s):COOK.has(s.kind)?cuisson(s):preparation(s),cover=raw.userData.couvercle;
 // A removable cover keeps its own branch; empty supports keep their attachment space.
 if(cover){raw.remove(cover);fuse(raw);fuse(cover);raw.add(cover);}else fuse(raw);
 const b=new T.Box3().setFromObject(raw),c=b.getCenter(new T.Vector3()),g=new T.Group();raw.position.sub(new T.Vector3(c.x,b.min.y,c.z));g.add(raw);g.name=s.name;Object.assign(g.userData,{catalogueId:s.id,placement:s.placement,pose:s.pose,defaultY:s.defaultY,material:s.material,kind11:s.kind,storage11:s.storage,spec11:{w:s.w,h:s.h,d:s.d,r:s.r}});
 if(cover){g.userData.couvercleVisible=true;g.userData.reglerCouvercle=v=>{if(typeof v!=='boolean')throw Error('Visibilité booléenne attendue');cover.visible=v;g.userData.couvercleVisible=v;return g;};}
 return g;
}
export function lireEtat11(g){return {version:1,type:g.userData.catalogueId,...(g.userData.reglerCouvercle?{couvercleVisible:g.userData.couvercleVisible}:{})};}
export function appliquerEtat11(g,e){const a=lireEtat11(g);if(!e||Object.keys(e).sort().join()!==Object.keys(a).sort().join()||e.version!==1||e.type!==a.type||('couvercleVisible'in e&&typeof e.couvercleVisible!=='boolean'))throw Error('État11 invalide');if(g.userData.reglerCouvercle)g.userData.reglerCouvercle(e.couvercleVisible);return g;}
