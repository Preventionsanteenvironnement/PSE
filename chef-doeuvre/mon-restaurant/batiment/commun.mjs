/* Bâtiment original Codex, commande 06. Mètres, Y vertical, face +Z.
 * Dépendances d'exécution : Three.js uniquement. Aucun fichier du Studio.
 * Les géométries/materials du pool sont partagés : voir libererObjet(). */
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const HAUTEUR_MUR = 2.6, EPAISSEUR_MUR = .16, HAUTEUR_BASSE = .35;
export const poolMateriaux = new Map(), poolGeometries = new Map();
export function dimension(v, nom = 'dimension', min = .02, max = 100) {
  if (!Number.isFinite(v) || v < min || v > max) throw new RangeError(`${nom} : ${min} à ${max} mètres`);
  return v;
}
export const borner = v => Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
export function materiau(couleur, options = {}) {
  const key = JSON.stringify([couleur, options]);
  if (!poolMateriaux.has(key)) {
    const m = new T.MeshStandardMaterial({color:couleur, roughness:.74, ...options});
    m.userData.partage = true; poolMateriaux.set(key, m);
  }
  return poolMateriaux.get(key);
}
export const metal = () => materiau('#b8c5c6', {metalness:.72, roughness:.29});
export const cadre = () => materiau('#293d40', {metalness:.42, roughness:.4});
export const verre = () => materiau('#b1d5dc', {metalness:.05, roughness:.16, transparent:true, opacity:.28, depthWrite:false});
export function boite(g, l, h, p, x, y, z, mat, nom='') {
  if (!poolGeometries.has('cube')) { const a = new T.BoxGeometry(1,1,1); a.userData.partage = true; poolGeometries.set('cube',a); }
  const m = new T.Mesh(poolGeometries.get('cube'), mat); m.scale.set(l,h,p); m.position.set(x,y,z);
  m.castShadow = m.receiveShadow = true; m.name=nom; g.add(m); return m;
}
export function cylindre(g, rayon, longueur, x,y,z,mat,nom='') {
  if (!poolGeometries.has('cylindre12')) { const a = new T.CylinderGeometry(1,1,1,12); a.userData.partage=true; poolGeometries.set('cylindre12',a); }
  const m=new T.Mesh(poolGeometries.get('cylindre12'),mat); m.scale.set(rayon,longueur,rayon);m.position.set(x,y,z);m.name=nom;m.castShadow=m.receiveShadow=true;g.add(m);return m;
}
export function tige(g,a,b,r,mat) {
  const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v);
  const m=cylindre(g,r,d.length(),0,0,0,mat);m.position.copy(v.add(w).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;
}
// UV métriques d'un parement vertical. U = x/2, V = y/2, même densité que le sol.
export function parement(g,l,h,z,mat,y=.12) {
  const geo=new T.PlaneGeometry(l,h), uv=geo.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*l/2,uv.getY(i)*h/2+y/2);
  const m=new T.Mesh(geo,mat);m.position.set(0,y+h/2,z);if(z<0)m.rotation.y=Math.PI;
  m.receiveShadow=true;g.add(m);return m;
}
// Fusionner uniquement les sous-groupes statiques. Ne jamais fusionner les pivots.
export function fusionner(g) {
  g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by=new Map();
  g.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||o.userData.dynamique)return;
    const a=o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));
    if(!a.attributes.uv)a.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(a.attributes.position.count*2),2));
    if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(a);
  });
  g.clear();for(const [mat,gs] of by){const geo=mergeGeometries(gs,false);gs.forEach(a=>a.dispose());const m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;g.add(m);}return g;
}
export function libererObjet(g) {
  const gs=new Set(),ms=new Set(),ts=new Set();g.traverse(o=>{if(o.geometry&&!o.geometry.userData.partage)gs.add(o.geometry);for(const m of o.material?(Array.isArray(o.material)?o.material:[o.material]):[]){if(!m.userData.partage){ms.add(m);for(const v of Object.values(m))if(v?.isTexture&&!v.userData.partage)ts.add(v);}}});
  gs.forEach(x=>x.dispose());ms.forEach(x=>x.dispose());ts.forEach(x=>x.dispose());g.removeFromParent();
}
