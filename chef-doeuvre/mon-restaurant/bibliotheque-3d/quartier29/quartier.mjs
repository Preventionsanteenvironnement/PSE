import {T,atelier,allegerAdulte,statistiques} from './volumes.mjs';
import {creerPersonneAnimee as rigHistorique} from './reemploi-rig/restaurant/animes.mjs';
import {banqueReemplois} from './reemplois.mjs';
import {creerPersonneAnimee,optionsPersonne} from './reemploi-rig/restaurant8/personnes.mjs';
import {creerVehicule,pasAnimation,etapeCirculation} from './vehicules.mjs';
import {TRAJETS_PASSANTS,ENTREES,preparerTrajet,etapePassants} from './trajets.mjs';
export {animerCirculation,MODELES_VEHICULES} from './vehicules.mjs';
export {animerPassants,TRAJETS_PASSANTS,ENTREES} from './trajets.mjs';
export {statistiques} from './volumes.mjs';
export const BATIMENTS=Object.freeze([
 {id:'boulangerie',nom:'Boulangerie',x:-23,z:-24,w:7,d:6,h:4.7,c:'#d5b68d',facade:'resto2-facade-boulangerie'},
 {id:'pharmacie',nom:'Pharmacie',x:-14,z:-24,w:7,d:6,h:4.2,c:'#c8d8ca'},
 {id:'ecole',nom:'École',x:0,z:-28,w:11,d:6,h:4,c:'#dfc7a2'},
 {id:'supermarche',nom:'Supermarché',x:15,z:-25,w:10,d:7,h:4.4,c:'#c7d8d1',facade:'resto2-facade-epicerie'},
 {id:'immeuble-est',nom:'Les Tilleuls',x:26,z:-26,w:7,d:6,h:7.1,c:'#d4c7b3',facade:'resto14-immeuble-enduit'},
 {id:'primeur',nom:'Primeur',x:-23,z:-5,w:7,d:6,h:4,c:'#bbccae',facade:'resto2-facade-primeur'},
 {id:'concurrent',nom:'Le Bistrot voisin',x:-23,z:3,w:7,d:7,h:3.7,c:'#d3a18a'},
 {id:'immeuble-cote',nom:'Résidence',x:26,z:-2,w:6,d:6,h:5.7,c:'#c3cfda',facade:'resto14-immeuble-pierre'}
]);
export function creerQuartier({simple=false,porteRestaurant=[0,6]}={}){
 if(typeof simple!=='boolean'||!Array.isArray(porteRestaurant)||porteRestaurant.length!==2||!porteRestaurant.every(Number.isFinite)||Math.abs(porteRestaurant[0])>6||porteRestaurant[1]<5||porteRestaurant[1]>7)throw new RangeError('Options du quartier invalides');
 const g=new T.Group();g.name='Quartier du restaurant';const A=atelier(),reuse=banqueReemplois(simple),{box:B,cyl:C,texte}=A;const decor=new T.Group();decor.name='Décor fixe';g.add(decor);
 const s={group:g,simple,temps:0,restaurantOuvert:false,entreesRestaurant:0,passants:[],voitures:[],batiments:[],croisement:{x:-12.5,z0:14,z1:21,occupe:false},route:{min:-40,max:40,longueur:80},zoneReservee:{x0:-7,x1:7,z0:-6,z1:10.8},porteRestaurant:porteRestaurant.slice()};g.userData.quartier=s;
 function reprendre(id,x,z,rotation=0,scale=1){const p=reuse(id);p.position.set(x,0,z);p.rotation.y=rotation;p.scale.setScalar(scale);decor.add(p);return p;}
 // Sol neutre, surfaces alignées sur Y=0 du restaurant. Aucun volume dans sa réservation.
 B(decor,78,.10,65,0,-.24,-3,'#9baf91');
 for(const [w,d,x,z]of [[78,3.2,0,12.4],[78,3.3,0,22.65],[64,2,0,-17],[3,32,-15,-2],[3,32,30,-2]])B(decor,w,.12,d,x,-.06,z,'#ddd8c9');
 B(decor,80,.12,7,0,-.18,17.5,'#505d63');
 for(let x=-38;x<=38;x+=4)if(Math.abs(x+12.5)>2.6)B(decor,1.9,.012,.12,x,-.112,17.5,'#f3e7c7');
 for(const z of [14,21])B(decor,80,.14,.15,0,-.07,z,'#bdbeb1');
 // Bordures abaissées au passage. Bandes en volumes, sans texture peinte.
 for(let z=14.2;z<21;z+=.85)B(decor,2.4,.015,.42,-12.5,-.105,z,'#f6efe0');
 for(const z of [13.7,21.3])B(decor,2.6,.035,.55,-12.5,-.075,z,'#c6c5b6');
 // Ruelle arrière : branchement de livraison distinct des trajets des clients.
 B(decor,64,.10,4,0,-.13,-11,'#7f8784');
 for(const z of [-8.8,-13.2])B(decor,64,.10,.15,0,-.06,z,'#babdb4');
 B(decor,17,.08,2,2,-.08,-7.8,'#ccc8b8');
 for(const x of [10,17]){for(const z of [-8.9,-13.1])B(decor,5.5,.015,.10,x,-.065,z,'#e1c66d');for(const xx of [x-2.75,x+2.75])B(decor,.10,.015,4.2,xx,-.065,-11,'#e1c66d');}
 texte(decor,'LIVRAISONS',5,.5,13.5,.65,-13.3);
 const benne=reprendre('resto28-camion-benne',-3,-11,Math.PI/2);benne.name='camion-benne-ruelle';
 reprendre('resto14-velo-cargo',9,-7.5,Math.PI/2);
 const liv=reprendre('resto2-camion',18,-11,Math.PI/2);liv.name='livraison-ruelle';
 // Les façades antérieures habillent des corps de bâtiments en vrais volumes.
 for(const b of BATIMENTS){const p=new T.Group();p.name='batiment-'+b.id;p.position.set(b.x,0,b.z);decor.add(p);s.batiments.push(p);p.userData.emprise={...b};
  B(p,b.w,b.h,b.d,0,b.h/2,0,b.c);B(p,b.w+.25,.20,b.d+.25,0,b.h+.08,0,'#687779');B(p,b.w+.1,.12,b.d+.1,0,.06,0,'#9b9e91');
  const front=b.d/2+.03;
  if(b.facade){const f=reuse(b.facade);if(b.id.startsWith('immeuble'))f.scale.set(1,b.h/(b.id==='immeuble-est'?6.609:8.009),1);f.position.set(0,0,front+.34);p.add(f);}
  if(!b.id.startsWith('immeuble')){
   // Une entrée lisible à X=0, pas une porte traversant la façade historique.
   B(p,1.15,2.25,.075,0,1.125,front+.40,'#3f5960');B(p,1,.95,.03,0,1.55,front+.45,'#9bbab9');B(p,.06,.36,.06,.40,.96,front+.48,'#d7cba3');
   texte(p,b.nom,b.w*.84,.55,0,2.94,front+.70);
   for(const x of [-b.w*.32,b.w*.32]){B(p,1.25,1.25,.08,x,1.72,front+.06,'#54737b');B(p,1.36,.10,.15,x,1.06,front+.13,'#eee4cd');}
  }
  if(b.id==='pharmacie'){B(p,.24,.85,.11,2.3,3.35,front+.30,'#418656');B(p,.82,.25,.11,2.3,3.35,front+.31,'#418656');}
  if(b.id==='ecole'){for(const x of [-4,-2,2,4])B(p,1.25,1,.06,x,2.3,front+.06,'#7494a0');}
 }
 // Cour d'école : pas d'enfant dans la rue ; ce lot utilise seulement des adultes.
 B(decor,11,.04,6.8,0,-.02,-21.5,'#c1bba4');
 for(const x of [-5.5,5.5]){B(decor,.08,.82,6.9,x,.41,-21.5,'#658275');for(let z=-24.5;z<-18;z+=.8)B(decor,.08,1.05,.08,x,.525,z,'#52695f');}
 for(const x of [-3.35,3.35])B(decor,4.3,.80,.08,x,.4,-18.05,'#658275');
 for(let i=0;i<5;i++){B(decor,.9,.008,.04,-3,-.001,-22+i*.65,'#eadcaa');B(decor,.04,.008,.65,-3.45,-.001,-22+i*.65,'#eadcaa');B(decor,.04,.008,.65,-2.55,-.001,-22+i*.65,'#eadcaa');}
 // Placette du concurrent, mobilier bas ; rien devant la terrasse de l'élève.
 reprendre('resto5-food-truck',-32,3,Math.PI/2);
 const trees=simple?[[-30,-17],[20,-17],[-30,10],[31,-19]]:[[-30,-17],[-19,-18],[8,-17],[20,-17],[31,-19],[-30,10],[32,3],[32,11]];
 for(const [x,z]of trees)reprendre('resto2-arbre-rue',x,z);
 for(const [x,z]of [[-27,10],[24,11.8],[-7,-17]])reprendre('resto2-banc-public',x,z);
 reprendre('resto3-abribus',23,23.1,Math.PI);
 for(const x of (simple?[-22,24]:[-32,-22,24,33]))reprendre('resto2-lampadaire-rue',x,12.3);
 // Ancrages restent Object3D même après instanciation du décor.
 for(const [name,point]of Object.entries(ENTREES)){const a=new T.Object3D();a.name=name;const q=name==='porte-restaurant'?porteRestaurant:point;a.position.set(q[0],0,q[1]);g.add(a);}
 A.regrouper(decor);
 const models=simple?['citadine','utilitaire','bus','livraison']:['citadine','utilitaire','bus','livraison','citadine','utilitaire'];
 for(let i=0;i<models.length;i++){const sens=i%2?1:-1;const car=creerVehicule(models[i],A,reuse,i===4?'#d2b666':'#bd6d52');A.regrouper(car);car.position.set(-32+Math.floor(i/2)*25,-.11,sens===1?19.3:15.7);car.rotation.y=sens*Math.PI/2;g.add(car);s.voitures.push({g:car,sens,vitesse:simple?3.5:4,longueur:car.userData.longueur,arrete:false});}
 const ressourcesMateriaux=new Map(),ressourcesTextures=new Map();
 const n=simple?4:7;
 for(let i=0;i<n;i++){const opts=optionsPersonne(i,{role:'client',tenue:'ville',age:i===3?'age':'adulte'}),p=allegerAdulte((simple?rigHistorique:creerPersonneAnimee)(opts),simple);p.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(!ressourcesMateriaux.has(m)){const c=m.clone();for(const [k,v]of Object.entries(c))if(v?.isTexture){if(!ressourcesTextures.has(v))ressourcesTextures.set(v,v.clone());c[k]=ressourcesTextures.get(v);}ressourcesMateriaux.set(m,c);}o.material=ressourcesMateriaux.get(m);});p.name='passant-adulte-'+i;p.userData.mobile=true;p.userData.laicite='Vêtements civils, coiffure seule, aucun accessoire religieux';p.scale.set(1+(i%3-1)*.07,1+(i%4-1.5)*.035,1+(i%3-1)*.05);g.add(p);
  const acteur={g:p,vitesse:opts.age==='age'?.78:1.04,visible:true,reserveRestaurant:i===0,porteRestaurant:porteRestaurant.slice()};s.passants.push(acteur);
  const t=i===0?TRAJETS_PASSANTS.find(t=>t.id==='devant-ferme'):TRAJETS_PASSANTS[simple&&i===2?4:(i-1)%TRAJETS_PASSANTS.length];preparerTrajet(acteur,t.restaurant?TRAJETS_PASSANTS[2]:t);acteur.attente=i*.6;
 }
 // Deux visiteurs supplémentaires sur le trottoir avant dans le mode normal.
 partagerGeometries(g);g.updateMatrixWorld(true);g.userData.statistiques=()=>statistiques(g);return g;
}
// À privilégier : un seul intégrateur, piétons puis voitures, sous-pas identiques.
export function animerQuartier(g,dt,options={}){const s=g.userData.quartier;if(!s)throw Error('Group quartier attendu');pasAnimation(dt,t=>{etapePassants(s,t,options);etapeCirculation(s,t);});}
export function detruireQuartier(g){const geometries=new Set(),materials=new Set(),textures=new Set();g.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:o.material?[o.material]:[]){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});geometries.forEach(o=>o.dispose());materials.forEach(o=>o.dispose());textures.forEach(o=>o.dispose());g.removeFromParent();g.clear();g.userData={detruit:true};}

// Réemploi des buffers identiques à l'intérieur d'un même quartier, sans cache GPU global.
function partagerGeometries(g){const cache=new Map();g.traverse(o=>{if(!o.isMesh)return;const q=o.geometry,attributes=[...Object.entries(q.attributes),['index',q.index]].filter(([,a])=>a);let hash=2166136261;for(const [,a]of attributes){const bytes=new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength);for(const n of bytes)hash=Math.imul(hash^n,16777619);}const key=hash+':'+attributes.map(([k,a])=>k+a.count+a.itemSize).join();const other=cache.get(key);if(other){const same=attributes.every(([k,a])=>{const b=k==='index'?other.index:other.attributes[k];return b&&a.array.length===b.array.length&&a.array.every((n,i)=>n===b.array[i]);});if(same){o.geometry=other;return;}}cache.set(key,q);});}
