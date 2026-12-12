import {T,box,ell,cyl,path,group,mat,plate,tool,WHITE,CREAM,GOLD,BROWN,INOX,mesh} from './volumes.mjs';
import {panneauTexte} from '../restaurant15/textes.mjs';
import {cuisine} from '../restaurant5/aliments.mjs';
const YOLK=mat('#edb735',0,.23),SHELL=mat('#cba983'),ALBUMEN=mat('#dce2d2',0,.21);
export function coquille(g,x=0,y=0,z=0,angle=0){const p=group(g,'demi-coquille',x,y,z),verts=[],ix=[],N=18,M=6;
 // Double paroi volumique et lèvre irrégulière, centre réellement ouvert.
 for(let shell=0;shell<2;shell++)for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,t=j/M*(Math.PI*.49+(j===M?(i%2?.10:-.05):0)),r=shell?.0235:.025,h=shell?.0295:.031;verts.push(Math.cos(a)*r*Math.sin(t),h*(1-Math.cos(t))+(shell?.0015:0),Math.sin(a)*r*Math.sin(t));}
 const side=(M+1)*(N+1);for(let shell=0;shell<2;shell++)for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=shell*side+j*(N+1)+i,b=a+N+1;if(!shell)ix.push(a,b,a+1,a+1,b,b+1);else ix.push(a,a+1,b,a+1,b+1,b);}for(let i=0;i<N;i++){const a=M*(N+1)+i,b=side+a;ix.push(a,a+1,b,a+1,b+1,b);}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(ix);geo.computeVertexNormals();mesh(p,geo,SHELL);p.rotation.y=angle;return p;}
export function oeufEntierMarque(){const g=new T.Group();cuisine(g).food('oeuf','entier');const decal=panneauTexte(g,{w:.025,h:.009,x:0,y:.048,z:.020,fond:'#d6b38b',encre:'#87564c',lignes:['DEMO']});decal.mesh.rotation.x=-.35;decal.mesh.material.userData.propre17=true;return g;}
function yolk(g,x=0,y=.02,z=0,ry=.014){return ell(g,.023,ry,.023,x,y,z,YOLK);}
export function oeufBrut(kind){const g=new T.Group();
 if(kind==='coquilles'){box(g,.17,.005,.12,0,.0025,0,mat('#ada183'));for(let i=0;i<4;i++){const p=coquille(g,(i%2-.5)*.07,.006,(Math.floor(i/2)-.5)*.06,i);if(i===3)p.rotation.z=.40;}return g;}
 if(kind==='boite-oeufs-ouverte'){
  const pulp=mat('#b9ad91');box(g,.16,.012,.105,0,.006,0,pulp);for(let i=0;i<6;i++){const x=(i%3-1)*.049,z=(Math.floor(i/3)-.5)*.05;const q=group(g,'alvéole',x,.009,z);const pts=[[.018,0],[.025,.018],[.023,.022],[.016,.005],[.018,0]];const o=new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),16),pulp);q.add(o);ell(g,.022,.030,.022,x,.035,z,SHELL);}
  for(const x of [-.024,.024])for(const z of [-.045,.045]){const q=mesh(g,new T.ConeGeometry(.009,.027,6),pulp);q.position.set(x,.025,z);}
  const lid=group(g,'couvercle ouvert',0,.012,-.0525);box(lid,.16,.006,.105,0,.003,-.0525,pulp);for(const x of [-.077,.077])box(lid,.006,.02,.105,x,.012,-.0525,pulp);box(lid,.16,.02,.006,0,.012,-.102,pulp);lid.rotation.x=Math.PI*.68;return g;
 }
 if(['oeuf-blanc','oeuf-jaune','oeufs-battus','blancs-neige'].includes(kind)){
  tool(g,'resto11-cul-poule-20');const c=group(g,'contenu',0,.030,0);
  if(kind==='oeuf-blanc')ell(c,.066,.006,.061,0,.004,0,ALBUMEN);
  if(kind==='oeuf-jaune')yolk(c,0,.012,0,.017);
  if(kind==='oeufs-battus'){ell(c,.075,.009,.075,0,.008,0,YOLK);for(let i=0;i<22;i++){const a=i*2.399,r=.065*Math.sqrt(i/22),o=mesh(c,new T.TorusGeometry(.0025,.0006,4,10),CREAM);o.rotation.x=Math.PI/2;o.position.set(Math.cos(a)*r,.018,Math.sin(a)*r);}}
  if(kind==='blancs-neige'){ell(c,.076,.027,.076,0,.027,0,WHITE);for(let i=0;i<4;i++){const a=i*2.399,p=group(c,'pic de neige',Math.cos(a)*.035,.035,Math.sin(a)*.035);const pp=[[0,0],[.025,0],[.024,.008],[.014,.026],[.004,.043],[0,.051]],geo=new T.LatheGeometry(pp.map(v=>new T.Vector2(...v)),20);mesh(p,geo,WHITE);p.rotation.z=(i-1.5)*.11;}}
  return g;
 }
 plate(g,.125);const c=group(g,'œuf préparé',0,.012,0);
 if(kind==='oeuf-plat'){for(let i=0;i<9;i++){const a=i*Math.PI*2/9;ell(c,.045,.004,.039,Math.cos(a)*.032,.006,Math.sin(a)*.027,WHITE);}yolk(c,0,.019,0,.014);for(let i=0;i<9;i++){const a=i*.7;ell(c,.007,.0008,.003,Math.cos(a)*.063,.008,Math.sin(a)*.052,BROWN);}}
 else if(kind==='oeuf-poche'){for(let i=0;i<7;i++){const a=i;ell(c,.019,.013,.024,Math.cos(a)*.023,.015+(i%2)*.005,Math.sin(a)*.023,WHITE);}ell(c,.032,.018,.029,0,.022,0,WHITE);}
 else if(kind==='oeuf-dur'||kind==='oeuf-mollet'){
  if(kind==='oeuf-dur')ell(c,.023,.030,.023,-.041,.030,0,WHITE);
  // Demi-œuf à surface de coupe verticale lisible ; blanc annulaire autour du jaune.
  const x=kind==='oeuf-dur'?.031:0;const p=group(c,'demi-œuf',x,0,0);ell(p,.027,.014,.036,0,.015,0,WHITE);ell(p,.020,.0018,.024,0,.030,0,kind==='oeuf-dur'?GOLD:YOLK);
  if(kind==='oeuf-mollet'){ell(c,.020,.002,.013,.025,.004,.035,YOLK);path(c,[[0,.03,.015],[.01,.012,.026],[.025,.006,.035]],.006,YOLK);}
 }
 else if(kind==='oeufs-brouilles'){for(let i=0;i<29;i++){const t=i*2.399,r=.065*Math.sqrt(i/29);const q=ell(c,.014+(i%3)*.003,.004,.009,Math.cos(t)*r,.006+(i%3)*.004,Math.sin(t)*r,i%4?YOLK:CREAM);q.rotation.y=t;}}
 else throw Error('Œuf inconnu '+kind);return g;
}
