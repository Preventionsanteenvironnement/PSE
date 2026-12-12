import {T,box,ell,cyl,path,group,mat,plate,tool,WHITE,CREAM,GOLD,BROWN,DARK,FILM,INOX,fuse} from './volumes.mjs';
import {vegetal} from '../restaurant12/denrees.mjs';
import {cuisine} from '../restaurant5/aliments.mjs';
import {ALIMENTS} from './donnees.mjs';
import {etiquette3D} from '../restaurant12/etiquettes.mjs';
const DEG={poche:'#d7b57b',saute:'#ca9148',roti:'#a97135',frit:'#dfa749',grille:'#b9894d',vapeur:null,brule:'#35271f',avarie:'#8b765d',moisi:null};
export function taillage(g,a,etat='des',m=mat(a.couleur)){
 const small=etat==='brunoise'||etat==='ciseler',N=small?85:etat==='julienne'?46:etat==='macedoine'?64:etat==='jardiniere'?18:etat==='mirepoix'?18:etat==='rondelles'?9:etat==='quartiers'?6:etat==='emincer'?12:32;
 for(let i=0;i<N;i++){
  const t=i*2.399,x=(i%8-3.5)*.016,z=(Math.floor(i/8)-(Math.ceil(N/8)-1)/2)*.017;
  if(etat==='quartiers'){const p=group(g,'quartier',Math.cos(t)*.052,.007+(i%2)*.008,Math.sin(t)*.052);const sh=new T.Shape();sh.moveTo(0,0);sh.absarc(0,0,.043,-.45,.45,false);sh.lineTo(0,0);sh.closePath();meshSector(p,sh,.016,m);p.rotation.y=t;}
  else if(['rondelles','emincer'].includes(etat)){
   const xx=(i%3-1)*.055,zz=(Math.floor(i/3)-(Math.ceil(N/3)-1)/2)*.042;
   if(a.id==='oignon'){for(let j=0;j<3;j++){const o=new T.Mesh(new T.TorusGeometry(.012+j*.005,.0015,4,18,Math.PI*1.6),m);o.rotation.set(Math.PI/2,0,i*.7);o.position.set(xx,.004,zz);g.add(o);}}
   else if(a.id==='champignon'){ell(g,.022,.002,.013,xx,.003,zz,m);box(g,.007,.004,.023,xx,.003,zz+.015,m);}
   else{const r=etat==='emincer'?.020:.022;cyl(g,r,etat==='emincer'?.002:.006,xx,.004,zz,m);if(['concombre','kiwi','courgette'].includes(a.id))for(let j=0;j<7;j++)ell(g,.001,.0008,.002,xx+Math.cos(j)*.011,.008,zz+Math.sin(j)*.011,a.id==='kiwi'?DARK:CREAM);}
  }
  else{
   const d=small?(etat==='ciseler'?.002:.003):etat==='macedoine'?.005:etat==='des'?.013:.010;
   const [w,h,l]=etat==='julienne'?[.0015,.0015,.055]:etat==='jardiniere'?[.004,.004,.040]:etat==='paysanne'?[.010,.001,.010]:[d,d,d];
   const jitter=etat==='mirepoix'?1+(i%4)*.26:1;const o=box(g,w*jitter,h*jitter,l*jitter,x+(i%3)*.002,h/2+(i%3)*.001,z,m);o.rotation.y=etat==='julienne'||etat==='jardiniere'?(i%4-1.5)*.08:t;
  }
 }
 return g;
}
function meshSector(g,shape,h,m){const o=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:8}),m);o.rotation.x=-Math.PI/2;g.add(o);return o;}
function peeled(g,a){const m=mat(a.couleur),id=a.id;
 if(['carotte','pomme-de-terre','banane','ail'].includes(id)){cuisine(g).food(id,id==='ail'?'gousses':'epluchee');return;}
 if(id==='asperge'){for(let i=0;i<5;i++){path(g,[[i*.015-.03,.01,-.11],[i*.015-.03,.01,.10]],.006,m);ell(g,.008,.008,.022,i*.015-.03,.01,.12,mat('#5a8246'));}return;}
 if(['aubergine','courgette','concombre'].includes(id)){ell(g,.11,.027,.027,0,.027,0,m);for(const z of [-.013,0,.013])path(g,[[-.08,.049,z],[0,.055,z],[.08,.049,z]],.001,CREAM);return;}
 if(id==='ananas'){cyl(g,.037,.115,0,.0575,0,m);cyl(g,.010,.116,0,.058,0,CREAM);return;}
 if(id==='butternut'){ell(g,.042,.047,.042,0,.048,0,m);ell(g,.025,.060,.025,0,.115,0,m);return;}
 if(id==='poivron'){for(let j=0;j<4;j++)ell(g,.025,.043,.027,Math.cos(j*Math.PI/2)*.018,.044,Math.sin(j*Math.PI/2)*.018,mat('#e17658'));return;}
 if(id==='mangue'){ell(g,.045,.056,.030,0,.056,0,m);return;}
 if(id==='chataigne'){ell(g,.022,.017,.024,0,.018,0,m);path(g,[[0,.003,.021],[.005,.023,.020],[0,.034,0]],.001,CREAM);return;}
 if(id==='champignon'){cuisine(g).food('champignon','entiers');g.traverse(o=>{if(o.isMesh&&o.material.color.getHexString()==='bb9d79')o.material=m;});return;}
 if(id==='poire'){ell(g,.040,.035,.040,0,.035,0,m);ell(g,.023,.04,.025,0,.077,0,m);return;}
 if(id==='avocat'){ell(g,.035,.052,.035,0,.053,0,m);ell(g,.025,.03,.025,0,.094,0,m);return;}
 const r=['melon','pasteque','potiron'].includes(id)?.085:id==='celeri'?.055:.04;ell(g,r,r*.9,r*.92,0,r*.9,0,m);
 if(id==='orange'||id==='clementine')for(let i=0;i<9;i++){const t=i*Math.PI*2/9;path(g,[[0,.07,0],[Math.cos(t)*.034,.054,Math.sin(t)*.034],[Math.cos(t)*.027,.014,Math.sin(t)*.027]],.0008,WHITE);}
}
export function alimentBrut(a,etat){const g=new T.Group(),m=mat(a.couleur);
 if(etat==='entier'){g.add(vegetal(a.id));return g;}
 if(etat==='epluche'){peeled(g,a);return g;}
 if(a.tailles.includes(etat)){taillage(g,a,etat,m);return g;}
 if(etat==='lave'||etat==='avarie'||etat==='moisi'){
  const p=vegetal(a.id);g.add(p);p.updateMatrixWorld(true);const b=new T.Box3().setFromObject(p),s=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());
  const surface=(x,z)=>{const ray=new T.Raycaster(new T.Vector3(x,b.max.y+.1,z),new T.Vector3(0,-1,0));return ray.intersectObject(p,true)[0]?.point.y;};
  if(etat==='lave'){for(let i=0;i<8;i++){const t=i*2.399,x=c.x+Math.cos(t)*s.x*.25,z=c.z+Math.sin(t)*s.z*.25,y=surface(x,z);if(y!==undefined)ell(g,.0022,.002,.0022,x,y+.001,z,mat('#92b7b7',0,.12));}}
  else{
   const materialCopies=new Map();if(etat==='avarie')p.traverse(o=>{if(o.isMesh){if(materialCopies.has(o.material)){o.material=materialCopies.get(o.material);return;}const orig=o.material,mm=orig.clone();materialCopies.set(orig,mm);mm.userData.propre17=true;mm.color.lerp(new T.Color('#746043'),.45);mm.roughness=.95;o.material=mm;}});
   for(let i=0;i<7;i++){const t=i*2.399,x=c.x+Math.cos(t)*s.x*.25,z=c.z+Math.sin(t)*s.z*.25,y=surface(x,z);if(y===undefined)continue;ell(g,s.x*.09,.002,s.z*.09,x,y,z,etat==='moisi'?mat('#789075'):DARK);if(etat==='moisi')for(let j=0;j<4;j++)ell(g,.002,.003,.002,x+(j%2-.5)*.008,y+.003,z+(Math.floor(j/2)-.5)*.008,WHITE);}
  }return g;
 }
 if(etat==='filme'){
  const p=tool(g,'resto11-gn-16-inox-65'),q=group(g,'aliment protégé',0,.018,0);taillage(q,a,a.tailles.includes('des')?'des':a.tailles[0]);if(!a.tailles.includes('des')&&a.tailles[0]==='quartiers')q.scale.setScalar(.75);
  // Film sur les quatre bords, avec plis ; aucune étanchéité simulée.
  box(g,.176,.0007,.162,0,.0655,0,FILM);for(let i=0;i<4;i++)path(g,[[-.086,.066,-.06+i*.04],[0,.068,-.058+i*.039],[.086,.066,-.06+i*.04]],.00035,WHITE);
  const etiquette=etiquette3D(g,{etiquette:{nom:a.nom,type:'sans-objet',mention:'SUPPORT VIERGE — À RENSEIGNER'}},{x:0,y:.048,z:.083,w:.13,h:.043});etiquette.material.userData.propre17=true;return g;
 }
 if(a.cuissons.includes(etat)||etat==='brule'){
  const context={poche:'resto11-sauteuse-evasee',saute:'resto11-poele-acier',roti:'resto11-plat-rotir',frit:'resto11-plaque-debarrasser',grille:'resto11-gril-fonte',vapeur:'resto11-gn-16-perfore-65',brule:'resto11-poele-acier'}[etat];tool(g,context);
  const y=etat==='poche'?.053:etat==='vapeur'?.018:etat==='roti'?.015:.012,q=group(g,'aliment cuit',0,y,0),c=DEG[etat],cooked=c?mat(new T.Color(a.couleur).lerp(new T.Color(c),etat==='brule'?.95:.45).getStyle()):m;
  if(etat==='poche')ell(g,.115,.004,.115,0,.043,0,new T.MeshStandardMaterial({color:'#d2bf92',transparent:true,opacity:.28,depthWrite:false,roughness:.2}));
  const coupe=a.tailles.includes('rondelles')?'rondelles':a.tailles.includes('quartiers')?'quartiers':a.tailles[0];taillage(q,a,coupe,cooked);if(etat==='vapeur'&&coupe==='quartiers')q.scale.setScalar(.75);
  if(etat==='grille')for(let i=0;i<7;i++)box(q,.003,.001,.13,-.06+i*.02,.018,0,DARK);
  if(etat==='frit')for(let i=0;i<38;i++){const t=i*2.399;ell(q,.002,.0015,.002,Math.cos(t)*.06,.02+(i%3)*.002,Math.sin(t)*.055,GOLD);}
  if(etat==='roti'||etat==='saute'||etat==='brule')for(let i=0;i<14;i++){const t=i*2.399;ell(q,.006,.001,.004,Math.cos(t)*.063,.018,Math.sin(t)*.053,etat==='brule'?mat('#140f0c'):BROWN);}
  return g;
 }
 throw Error('État alimentaire non pris en charge : '+a.id+' / '+etat);
}
export function surPlanche(a,etat){const g=new T.Group();if(!a.cuissons.includes(etat)&&!['brule','filme'].includes(etat)){box(g,.34,.012,.27,0,.006,0,mat('#c6a271'));const p=alimentBrut(a,etat);p.position.y=.012;g.add(p);}else g.add(alimentBrut(a,etat));return g;}
