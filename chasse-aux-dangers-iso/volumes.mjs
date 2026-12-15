import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Batch only fixed equipment, never the character's articulated body.
// This reduces draw calls without changing the shared 3D library.
export function compacter(root) {
  root.updateMatrixWorld(true);
  const inverse=root.matrixWorld.clone().invert();
  const batches=new Map();
  let unsupported=false;
  root.traverseVisible(mesh=>{
    if(!mesh.isMesh) return;
    if(Array.isArray(mesh.material)) {unsupported=true;return;}
    const geometry=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();
    geometry.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,mesh.matrixWorld));
    for(const name of Object.keys(geometry.attributes)) {
      if(!['position','normal','uv'].includes(name)) geometry.deleteAttribute(name);
    }
    if(!geometry.attributes.normal) geometry.computeVertexNormals();
    if(!geometry.attributes.uv) geometry.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count*2),2));
    if(!batches.has(mesh.material)) batches.set(mesh.material,[]);
    batches.get(mesh.material).push(geometry);
  });
  if(unsupported) {
    for(const geometries of batches.values()) geometries.forEach(g=>g.dispose());
    return root;
  }
  root.clear();
  for(const [material,geometries] of batches) {
    const merged=mergeGeometries(geometries,false);
    geometries.forEach(g=>g.dispose());
    if(!merged) throw Error('Impossible de regrouper les volumes fixes.');
    const mesh=new T.Mesh(merged,material);
    mesh.castShadow=true;mesh.receiveShadow=true;
    root.add(mesh);
  }
  return root;
}
