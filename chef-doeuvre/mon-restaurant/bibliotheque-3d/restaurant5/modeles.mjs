import {T,fitted} from '../restaurant3/commun.mjs';
import {mergeGeometries} from 'three/addons/BufferGeometryUtils.js';
import {ingredient} from './aliments.mjs';
import {creerPlat} from './plats.mjs';
import {accessoire} from './accessoires.mjs';
import {creerAcheteur} from './personnes.mjs';
function centrer(g){const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3());g.position.set(-c.x,-b.min.y,-c.z);const root=new T.Group();root.add(g);return root;}
// Regroupement statique par matériau. Les pivots animés et les couvercles restent indépendants.
function optimiser(g){g.updateMatrixWorld(true);const buckets=new Map(),old=new Set();g.traverseVisible(o=>{if(!o.isMesh)return;if(Array.isArray(o.material))throw Error('Matériau multiple inattendu');const geo=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld);for(const key of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(key))geo.deleteAttribute(key);if(!geo.attributes.uv)geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));const m=o.material,key=[m.type,m.color.getHexString(),m.metalness,m.roughness,m.opacity,m.transparent,m.side,m.depthWrite].join('|');if(!buckets.has(key))buckets.set(key,{mt:m,gs:[]});buckets.get(key).gs.push(geo);old.add(o.geometry);});const root=new T.Group();for(const {mt,gs} of buckets.values()){const merged=mergeGeometries(gs,false);if(!merged)throw Error('Fusion impossible');const m=new T.Mesh(merged,mt);m.castShadow=m.receiveShadow=true;root.add(m);gs.forEach(q=>q.dispose());}old.forEach(q=>q.dispose());root.userData={...g.userData};return root;}
export function volumeBrut(s){if(s.kind==='ingredient')return ingredient(s);if(s.kind==='plat')return creerPlat(s.dish);if(s.kind==='personne')return creerAcheteur(s);return accessoire(s);}
export function creerRestaurant5(s){
 const raw=volumeBrut(s);let g;
 if(s.kind==='personne')g=raw;
 else if(['ingredient','plat'].includes(s.kind))g=centrer(optimiser(raw));
 else {if(raw.userData.reglerCouvercle){g=fitted(raw,s.size);g.userData.reglerCouvercle=raw.userData.reglerCouvercle;}else g=fitted(optimiser(raw),s.size);}
 g.name=s.name;Object.assign(g.userData,{catalogueId:s.id,placement:s.placement,defaultY:s.defaultY,finish:s.finish,...(s.food?{food:s.food,state:s.state}:{}),...(s.allergen?{allergen:s.allergen,allergenLabel:s.allergenLabel}:{}),...(s.kind==='plat'?{dish:s.dish,lectures:['pres','table','icone']}:{}),...(s.id.includes('sonde-produit')?{mesureReelle:false}:{})});return g;
}
