import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {TYPO_27} from './typographie.mjs';
export {T};
// Un registre par quartier : libération indépendante, aucune ressource hôte détruite.
export function atelier(){
 const mats=new Map(),geos=new Map(),textes=new Map();
 const mat=(c,extra={})=>{const key=c+JSON.stringify(extra);if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color:c,roughness:.85,...extra}));return mats.get(key);};
 const geo=(key,fn)=>{if(!geos.has(key))geos.set(key,fn());return geos.get(key);};
 const box=(g,w,h,d,x,y,z,c)=>{const o=new T.Mesh(geo('box',()=>new T.BoxGeometry()),typeof c==='string'?mat(c):c);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;};
 const cyl=(g,r,h,x,y,z,c)=>{const o=new T.Mesh(geo('cyl',()=>new T.CylinderGeometry(1,1,1,10)),mat(c));o.scale.set(r,h,r);o.position.set(x,y,z);g.add(o);return o;};
 const texte=(g,s,w,h,x,y,z)=>{if(!textes.has(s))textes.set(s,new T.MeshBasicMaterial({map:TYPO_27(s,{w:512,h:96})}));const o=new T.Mesh(geo('plane',()=>new T.PlaneGeometry()),textes.get(s));o.scale.set(w,h,1);o.position.set(x,y,z);g.add(o);return o;};
 // Instancing des éléments fixes, y compris réemplois. Les ancrages restent dans g.
 function regrouper(g){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),buckets=new Map();g.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh)return;let p=o.parent;while(p&&p!==g){if(p.userData.mobile)return;p=p.parent;}if(Array.isArray(o.material))return;const m=o.material,key=[m.type,m.color?.getHex(),m.roughness,m.metalness,m.transparent,m.opacity,m.side,m.map?.uuid].join('|');if(!buckets.has(key))buckets.set(key,{material:m,meshes:[]});buckets.get(key).meshes.push(o);});
  for(const {material,meshes}of buckets.values()){const gs=meshes.map(m=>{const q=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));for(const k of Object.keys(q.attributes))if(!['position','normal','uv'].includes(k))q.deleteAttribute(k);if(!q.attributes.uv)q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count*2),2));return q;});const merged=mergeGeometries(gs),mesh=new T.Mesh(mergeVertices(merged,1e-5),material);mesh.name='Décor fusionné';meshes.forEach(o=>o.removeFromParent());g.add(mesh);gs.forEach(q=>q.dispose());merged.dispose();}
 }
 return {mat,box,cyl,texte,geo,regrouper};
}
// Fusion de frères immobiles, uniquement pour les trois poses utilisées par le quartier.
export function allegerAdulte(p,simple=false){
 if(simple)p.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.parameters;if(!a)return;let q;switch(o.geometry.type){case 'RoundedBoxGeometry':q=new T.BoxGeometry(a.width,a.height,a.depth);break;case 'SphereGeometry':q=new T.SphereGeometry(a.radius,8,6,a.phiStart,a.phiLength,a.thetaStart,a.thetaLength);break;case 'CylinderGeometry':case 'ConeGeometry':q=new T.CylinderGeometry(a.radiusTop??0,a.radiusBottom??a.radius,a.height,8,1,a.openEnded);break;case 'TorusGeometry':q=new T.TorusGeometry(a.radius,a.tube,4,12,a.arc);break;case 'TubeGeometry':q=new T.TubeGeometry(a.path,8,a.radius,4,a.closed);break;}if(q)o.geometry=q;});
 const samples=new Map(),poses=[['repos',0],['marcher',.3],['marcher',.8],['attendre',.4]];
 for(const [a,t]of poses){p.userData.poser(a,t);p.traverse(o=>{if(!o.isMesh)return;o.updateMatrix();const signature=[o.visible,...o.matrix.elements].join();if(!samples.has(o))samples.set(o,{signature,stable:true});else if(samples.get(o).signature!==signature)samples.get(o).stable=false;});}
 p.userData.poser('repos',0);const nodes=[],vertexMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88});p.traverse(o=>nodes.push(o));
 for(const node of nodes){const buckets=new Map();for(const o of [...node.children]){if(!o.isMesh||!o.visible||!samples.get(o)?.stable||Array.isArray(o.material))continue;const m=vertexMat;if(!buckets.has(m))buckets.set(m,[]);buckets.get(m).push(o);}
  for(const [mat,meshes]of buckets){const gs=meshes.map(o=>{o.updateMatrix();const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix);const c=o.material.color,colors=new Float32Array(q.attributes.position.count*3);for(let i=0;i<colors.length;i+=3){colors[i]=c.r;colors[i+1]=c.g;colors[i+2]=c.b;}q.setAttribute('color',new T.Float32BufferAttribute(colors,3));if(!q.attributes.uv)q.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(q.attributes.position.count*2),2));return q;});const attr=Object.keys(gs[0].attributes);for(const g of gs)for(const k of Object.keys(g.attributes))if(!attr.includes(k))g.deleteAttribute(k);const merged=mergeGeometries(gs);if(!merged)throw Error('Attributs personnage incompatibles');const m=new T.Mesh(mergeVertices(merged),mat);node.add(m);meshes.forEach(o=>o.removeFromParent());gs.forEach(g=>g.dispose());merged.dispose();}
 }
 p.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=false;if(o.material?.isMeshPhysicalMaterial)o.material.transmission=0;}});
 p.userData.actionsQuartier=['repos','marcher','attendre'];return p;
}
export function statistiques(root){let triangles=0,maillages=0,instances=0,lumieres=0;const gs=new Set(),ms=new Set();root.traverseVisible(o=>{if(o.isLight)lumieres++;if(!o.isMesh)return;maillages++;const n=o.isInstancedMesh?o.count:1;instances+=n;gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material])ms.add(m);triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3*n;});return {triangles,appelsDessinEstimes:maillages,instances,geometries:gs.size,materiaux:ms.size,lumieres};}
