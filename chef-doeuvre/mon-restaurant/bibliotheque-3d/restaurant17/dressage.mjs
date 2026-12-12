import {T,box,ell,cyl,path,group,mat,plate,tool,WHITE,CREAM,GOLD,BROWN,DARK,GREEN,INOX,lathe,mesh} from './volumes.mjs';
import {creerPlat} from '../restaurant5/plats.mjs';
import {saison} from '../restaurant9/saisons.mjs';
import {boulangerie} from '../restaurant13/boulangerie.mjs';
import {PLATS} from './donnees.mjs';
export function platBrut(id,qualite='soigne'){
 const s=PLATS.find(p=>p.id===id);if(!s)throw Error('Plat absent '+id);if(!['soigne','correct','rate'].includes(qualite))throw Error('Qualité inconnue');
 const g=s.lot===5?creerPlat(s.spec.dish):s.lot===9?saison(s.spec):new T.Group();if(s.lot===13)boulangerie(g,s.spec,{});
 if(qualite==='soigne')return g;
 const content=[];
 if(s.lot===5){g.traverse(o=>{if(o.name==='garniture')content.push(...o.children);});if(s.spec.dish==='plateau-self')content.push(...g.children.filter(o=>o.isGroup));}
 else if(s.lot===13)content.push(...g.children.filter(o=>o.name!=='assiette'));
 else {g.updateMatrixWorld(true);for(const o of g.children){const m=o.material;if(o.name==='denrée:asperges'||o.name==='denrée:radis'||o.name==='denrée:fraises'){content.push(o);continue;}if(!o.isMesh||m.transparent)continue;const hex=m.color.getHexString();if(['eee9dc','f3efdf','b9c5c6','ffffff','b9c5c5'].includes(hex))continue;const b=new T.Box3().setFromObject(o);if(b.min.y>.018)content.push(o);}}
 const factor=qualite==='rate'?1:.27;
 // Déplacer des parties alimentaires séparées, conserver le support d'origine.
 for(let i=0;i<content.length;i++){const o=content[i];o.position.x+=Math.sin(i*2.399+.8)*.026*factor;o.position.z+=Math.cos(i*1.72)*.021*factor;o.rotation.y+=(i%3-1)*.25*factor;if(qualite==='rate'&&i%5===1)o.rotation.z+=.14;}
 if(qualite==='rate'){
  const b=new T.Box3().setFromObject(g),size=b.getSize(new T.Vector3()),r=Math.min(size.x,size.z)*.43;
  const pigment=s.spec.dish?.includes('salade')?GREEN:s.spec.dish?.includes('tomate')?mat('#bc5037'):s.lot===13?BROWN:mat('#a97b42');
  const sm=group(g,'traces de dressage débordantes');for(let i=0;i<5;i++){const t=i*.65+.20;ell(sm,.012,.001,.005,Math.cos(t)*r,.020,Math.sin(t)*r,pigment);}
  for(let i=0;i<7;i++)ell(sm,.003,.002,.003,(i%3-1)*.027,.023,-r*.84+(i%2)*.012,pigment);
 }
 return g;
}
export function accessoireBrut(kind){const g=new T.Group();
 if(kind==='cercle-dressage'){lathe(g,[[.039,0],[.04,0],[.04,.045],[.039,.045],[.039,0]],INOX);return g;}
 if(kind==='poche-garnie'){
  const p=tool(g,'resto11-poche-douille');const s=p.children.find(o=>o.isMesh&&o.geometry.type==='CylinderGeometry');
  if(s){s.material=s.material.clone();s.material.userData.propre17=true;s.material.transparent=true;s.material.opacity=.60;s.material.depthWrite=false;}
  const filling=mesh(g,new T.CylinderGeometry(.060,.006,.30,20),CREAM);filling.rotation.x=-Math.PI/2;filling.position.y=.055;
  path(g,[[0,.055,.198],[.01,.021,.22],[.025,.008,.23]],.005,CREAM);return g;
 }
 if(kind==='cuillere-quenelle'){const p=group(g,'cuilleron');lathe(p,[[0,0],[.014,0],[.025,.007],[.024,.010],[.012,.003],[0,.003]],INOX);p.scale.z=1.6;path(g,[[0,.007,.026],[0,.012,.08],[0,.014,.19]],.0035,INOX);box(g,.014,.003,.075,0,.014,.16,INOX);return g;}
 if(kind==='quenelle'){const p=ell(g,.052,.018,.021,0,.019,0,CREAM);p.rotation.z=.10;path(g,[[-.045,.025,0],[0,.038,0],[.045,.026,0]],.001,WHITE);return g;}
 const sauce=mat('#95462f',0,.23);
 if(kind==='trait-sauce')path(g,[[-.075,.001,0],[-.03,.001,.001],[.025,.001,0],[.075,.001,.003]],.0025,sauce);
 else if(kind==='virgule-sauce'){ell(g,.015,.0018,.012,-.05,.002,0,sauce);path(g,[[-.05,.002,0],[-.015,.002,.005],[.025,.002,.013],[.07,.002,.022]],.003,sauce);}
 else if(kind==='points-sauce')for(let i=0;i<6;i++)ell(g,.009-i*.001,.0015,.009-i*.001,-.07+i*.028,.0015,0,sauce);
 else throw Error('Accessoire inconnu '+kind);return g;
}
