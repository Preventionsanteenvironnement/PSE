import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/BufferGeometryUtils.js';
// Merge only immutable meshes; articulated door subtrees retain their pivots.
export function batchStatic(g,sharedGeometry){g.updateMatrixWorld(true);const bins=new Map(),old=new Set();const hinge=g.userData.hinge,inverse=g.matrixWorld.clone().invert();
 function visit(o){if(o===hinge||o.parent?.userData.hinge===o||(o!==g&&o.userData.entity))return;for(const c of [...o.children])visit(c);if(!o.isMesh||Array.isArray(o.material))return;let geo=o.geometry.clone();geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse,o.matrixWorld));if(geo.index){const other=geo.toNonIndexed();geo.dispose();geo=other;}let list=bins.get(o.material);if(!list)bins.set(o.material,list=[]);list.push(geo);if(o.geometry!==sharedGeometry)old.add(o.geometry);o.removeFromParent();}
 visit(g);for(const [mat,list]of bins){const geo=mergeGeometries(list,false);if(!geo)throw Error('Géométrie impossible à regrouper');const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh);list.forEach(x=>x.dispose());}old.forEach(x=>x.dispose());return g;}
