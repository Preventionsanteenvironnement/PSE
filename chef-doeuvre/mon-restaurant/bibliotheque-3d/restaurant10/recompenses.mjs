/* Volumes de jeu originaux. Réemplois des supports du lot05 ; aucun critère de réussite ici. */
import {T,box,cyl,ell,rod,part,mat,WHITE,DARK,WOOD,fusionner,borner} from '../restaurant8/volumes.mjs';
import {accessoire} from '../restaurant5/accessoires.mjs';
export const GOLD=mat('#d6a53c',.68,.3),BLUE=mat('#39718e'),GREEN=mat('#477b66'),CORAL=mat('#c65f51');
export function etoile(g,x,y,z,r=.10,m=GOLD){const s=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,v=i%2?r*.46:r;const px=Math.cos(a)*v,py=Math.sin(a)*v;if(i)s.lineTo(px,py);else s.moveTo(px,py);}s.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.025,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1}),m);o.castShadow=o.receiveShadow=true;o.position.set(x,y,z);g.add(o);return o;}
function toque(g,x,y,z,r=.075){cyl(g,r,.085,x,y+.0425,z,WHITE);for(const [dx,dy]of [[-.048,.12],[.045,.12],[0,.155]])ell(g,.058,.06,.073,x+dx,y+dy,z,WHITE);box(g,.14,.018,.13,x,y+.017,z,GOLD);}
function disque(g,x,y,z,r=.055,m=GOLD){const o=cyl(g,r,.018,x,y,z,m);o.rotation.x=Math.PI/2;return o;}
export function embleme(g,kind,x,y,z,scale=1){const p=part(g,'embleme-'+kind,x,y,z);p.scale.setScalar(scale);
 if(kind==='sur'||kind==='dangers'){const sh=new T.Shape();sh.moveTo(-.07,.08);sh.lineTo(.07,.08);sh.lineTo(.065,-.01);sh.quadraticCurveTo(.045,-.06,0,-.085);sh.quadraticCurveTo(-.045,-.06,-.065,-.01);sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false}),GREEN);p.add(o);rod(p,[-.035,-.005,.02],[-.008,-.03,.02],.007,WHITE);rod(p,[-.008,-.03,.02],[.04,.035,.02],.007,WHITE);}
 else if(kind==='beau'||kind==='styles'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;ell(p,.027,.039,.014,Math.sin(a)*.045,Math.cos(a)*.045,.01,[CORAL,BLUE,GREEN,GOLD,WHITE][i]);}disque(p,0,0,.026,.023,GOLD);}
 else if(kind==='equilibre'||kind==='plats'){disque(p,0,0,0,.072,WHITE);disque(p,0,0,.012,.057,BLUE);for(const [x,z,r,m]of [[-.025,.02,.025,GREEN],[.025,.018,.018,CORAL],[0,-.028,.02,GOLD]])disque(p,x,z,.025,r,m);}
 else if(kind==='accueil'){for(const sign of [-1,1]){const a=box(p,.055,.018,.02,sign*.028,-.005,.015,GREEN);a.rotation.z=-sign*.35;}etoile(p,0,.045,.02,.039);}
 else if(kind==='metiers')toque(p,0,-.07,0,.05);
 return p;}
export function recompense(s){const g=new T.Group();
 if(s.kind==='etoiles'||s.kind==='toques'){box(g,.25*s.n+.045,.035,.22,0,.0175,0,DARK);for(let i=0;i<s.n;i++){const x=(i-(s.n-1)/2)*.25;if(s.kind==='etoiles')etoile(g,x,.155,-.014,.102);else toque(g,x,.035,0);}g.userData.niveau=s.n;}
 else if(s.kind==='trophee'){const q=accessoire({id:'resto5-trophee-equipe'});g.add(q);embleme(g,s.theme,0,.275,.09,.75);}
 else if(s.kind==='medaille'){const q=accessoire({id:'resto5-medaille'});g.add(q);g.userData.chapitre=s.chapitre;}
 else if(s.kind==='badge'){disque(g,0,.09,0,.087,DARK);disque(g,0,.09,.012,.076,GOLD);embleme(g,s.theme,0,.09,.027,.8);}
 else if(s.kind==='attestation'){g.add(accessoire({id:'resto5-diplome'}));g.userData.portee='Réussite dans le jeu ; aucune certification ni habilitation professionnelle.';}
 else if(s.kind==='coffre'){const fixed=part(g,'coffre-fixe');box(fixed,.48,.025,.32,0,.0125,0,WOOD);for(const x of [-.23,.23])box(fixed,.02,.25,.32,x,.14,0,WOOD);for(const z of [-.15,.15])box(fixed,.48,.25,.02,0,.14,z,WOOD);for(const x of [-.17,.17])box(fixed,.02,.25,.325,x,.14,0,GOLD);box(fixed,.055,.065,.016,0,.205,.168,GOLD);disque(fixed,0,.207,.18,.009,DARK);fusionner(fixed);
 const pivot=part(g,'charniere',0,.265,-.16);box(pivot,.49,.038,.33,0,.019,.16,WOOD);for(const x of [-.17,.17])box(pivot,.024,.044,.33,x,.02,.16,GOLD);fusionner(pivot);const loot=part(g,'contenu',0,.05,0);for(let i=0;i<6;i++)cyl(loot,.045,.008,(i%3-1)*.11,.03+Math.floor(i/3)*.008,(i%2-.5)*.11,GOLD);etoile(loot,0,.10,.01,.065);fusionner(loot);
 g.userData.ouvrir=k=>{k=borner(k);pivot.rotation.x=-k*Math.PI*.62;g.userData.ouverture=k;return g;};g.userData.ouvrir(0);}
 else if(s.kind==='confettis'){const ps=[];for(let i=0;i<36;i++){const q=box(g,.018,.036,.006,0,0,0,[GOLD,BLUE,GREEN,CORAL][i%4]);ps.push(q);}g.userData.animer=(t,{active=true}={})=>{t=Number.isFinite(t)&&t>0?t:0;for(let i=0;i<ps.length;i++){const f=(i*.61803398875+(active?t*.22:0))%1;ps[i].position.set(Math.sin(i*2.399)*.46,.06+(1-f)*.70,Math.cos(i*2.399)*.29);ps[i].rotation.set(i*.3+f,0,i+f*3);}Object.assign(g.userData,{temps:t,active:!!active});return g;};g.userData.animer(0,{active:false});}
 else throw Error('Récompense absente '+s.kind);
 return g;}
