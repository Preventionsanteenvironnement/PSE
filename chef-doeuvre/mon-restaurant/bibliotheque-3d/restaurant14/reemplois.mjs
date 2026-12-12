import {BY_ID} from '../catalogue.mjs';
import {makeEquipment} from '../models.mjs';
import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';
import {LUMINAIRES_REEMPLOIS,rendreLumineux} from './lumieres.mjs';
import {k01} from './commun.mjs';
export const REEMPLOIS_14=[...Object.keys(LUMINAIRES_REEMPLOIS),
 'resto1-vitrine','resto1-porte-vitree','resto1-store','resto2-rideaux','resto3-voilage',
 'resto2-olivier','resto1-jardiniere','resto3-paves','resto3-grille-arbre','resto2-banc-public',
 'resto3-arceaux','resto2-velo','resto3-scooter','resto3-camionnette-froid','resto3-abribus',
 'resto3-fontaine-place','resto3-panneau-rue','resto3-passage-pieton',
 'resto1-table-exterieure','resto1-chaise-exterieure','resto3-bistrot-table-4','resto1-chaise'
];
export function creerReemploi14(id,options={}){
 if(!REEMPLOIS_14.includes(id)||!BY_ID[id])throw Error('Réemploi14 inconnu : '+id);
 const g=makeEquipment(BY_ID[id],options.helpers||helpersNeutres());g.userData.type=id;
 if(Object.hasOwn(LUMINAIRES_REEMPLOIS,id)){
  const heat=id==='resto3-chauffage';
  // Clone existing pale or already-emissive surfaces only, so one instance stays independent.
  const emit=[];g.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){const m=o.material;const selected=heat?(m.color&&m.color.r>.45&&m.color.g>.18&&m.color.b<.25):(m.emissive?.getHex()!==0&&m.emissiveIntensity>0||m.color&&m.color.r>.68&&m.color.g>.55&&m.color.b>.45&&(!m.metalness||m.metalness<.5)||['resto1-enseigne','resto3-ouvert'].includes(id)&&m.metalness<.2);if(selected){
   o.material=m.clone();emit.push(o.material);
  }}});
  rendreLumineux(g,{...options,...(emit.length?{emetteurs:emit}:{}),...(heat?{mode:'emissive',couleur:'#e87734'}:{})});
 }
 if(id==='resto1-store'){
  // Stylized projection/retraction using the original geometry; no duplicate model.
  const content=g.children.slice(),zs=content.map(o=>[o,o.scale.z,o.position.z]);
  g.userData.ouvrir=k=>{const v=k01(k);g.userData.ouverture=v;for(const [o,sz,z] of zs){o.scale.z=sz*(.07+.93*v);o.position.z=z*(.07+.93*v);}};g.userData.ouvrir(1);
 }
 return g;
}
