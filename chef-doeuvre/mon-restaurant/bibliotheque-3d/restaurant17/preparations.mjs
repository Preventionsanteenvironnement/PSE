import {T,box,ell,cyl,path,group,mat,plate,tool,WHITE,CREAM,GOLD,BROWN,DARK,GREEN,INOX,mesh,lathe,clamp,fuse} from './volumes.mjs';
import {taillage} from './aliments.mjs';
const CHOC=mat('#63422b'),BUTTER=mat('#e6c45e'),CARAMEL=mat('#b2682c');
export function liquide(g,id,color,{r=.093,y=.055,epaisseur=.008}={}){tool(g,id);const p=group(g,'préparation',0,y,0);cyl(p,r,epaisseur,0,epaisseur/2,0,mat(color,0,.24));return p;}
export function basesBrut(kind){const g=new T.Group(),c={};
 if(kind.startsWith('pate-')&&!kind.startsWith('pate-levee')){
  const cooked=kind.endsWith('-cuite'),type=kind.split('-')[1],m=cooked?GOLD:CREAM;
  if(type==='crepes'&&!cooked){const p=liquide(g,'resto11-cul-poule-20','#e3c88a',{r:.077,y:.035,epaisseur:.013});for(let i=0;i<18;i++)ell(p,.002,.001,.002,Math.sin(i)*.055,.014,Math.cos(i)*.055,WHITE);}
  else if(type==='choux'){tool(g,'resto11-plaque-debarrasser');for(let i=0;i<6;i++){const x=(i%3-1)*.12,z=(Math.floor(i/3)-.5)*.11;if(cooked){ell(g,.033,.026,.032,x,.045,z,m);for(let j=0;j<7;j++){const a=j*Math.PI*2/7;ell(g,.012,.014,.012,x+Math.cos(a)*.024,.045,z+Math.sin(a)*.024,BROWN);}}else{for(let j=0;j<4;j++)ell(g,.024-j*.005,.008,.024-j*.005,x,.024+j*.009,z,m);}}}
  else if(type==='feuilletee'){box(g,.22,.006,.15,0,.003,0,m);const N=cooked?12:5;for(let i=0;i<N;i++){const y=.006+i*(cooked?.0035:.0015);box(g,.22-(i%2)*.002,cooked?.0018:.001,.15,0,y,0,i%3===0?BROWN:m);}if(cooked)for(let i=0;i<15;i++)ell(g,.006,.002,.006,(i%5-2)*.039,.048,(Math.floor(i/5)-1)*.05,GOLD);}
  else if(type==='sablee'&&cooked){for(let i=0;i<6;i++){const x=(i%3-1)*.065,z=(Math.floor(i/3)-.5)*.07;cyl(g,.028,.007,x,.0035,z,m);for(let j=0;j<5;j++)ell(g,.001,.0008,.001,x+Math.sin(j)*.016,.0075,z+Math.cos(j)*.016,BROWN);}}
  else if(type==='brisee'&&cooked){lathe(g,[[0,0],[.09,0],[.11,.025],[.106,.028],[.087,.006],[0,.006]],m);for(let i=0;i<20;i++)ell(g,.001,.0008,.001,Math.sin(i)*.075,.0065,Math.cos(i)*.075,BROWN);}
  else {cyl(g,.12,.005,0,.0025,0,m);for(let i=0;i<20;i++)ell(g,.001,.0006,.001,Math.sin(i)*.08,.005,Math.cos(i)*.08,WHITE);}
  return {g,c};
 }
 if(kind==='pate-levee'){
  tool(g,'resto11-cul-poule-28');const p=group(g,'pâte qui pousse',0,.015,0);ell(p,.095,.037,.095,0,.037,0,CREAM);for(let i=0;i<14;i++)ell(p,.005,.001,.005,Math.sin(i)*.06,.071,Math.cos(i)*.06,WHITE);fuse(p);c.pousser=k=>{p.scale.set(1+.18*k,1+k*.75,1+.18*k);};return {g,c};
 }
 if(kind==='liquide-bout'||kind==='huile-fume'){
  const oil=kind==='huile-fume';liquide(g,'resto11-casserole-20',oil?'#c2a23b':'#b8c5b6',{y:.068,r:.094});
  const fx=group(g,oil?'fumée dangereuse':'bulles');const bubbles=[];
  for(let i=0;i<(oil?7:12);i++){const a=i*2.399,r=.07*Math.sqrt(i/12),m=oil?new T.MeshStandardMaterial({color:'#827b70',transparent:true,opacity:.22,depthWrite:false}):mat('#d6ded1',0,.17);m.userData.propre17=oil;const q=ell(fx,oil?.014:.004,oil?.028:.004,oil?.014:.004,oil?Math.sin(i)*.023:Math.cos(a)*r,oil?.12+i*.026:.082,oil?0:Math.sin(a)*r,m);bubbles.push({q,y:q.position.y});}
  c[oil?'fumer':'bouillir']=k=>{fx.visible=k>0;for(let i=0;i<bubbles.length;i++){const {q,y}=bubbles[i];q.scale.setScalar(k); // sizes were baked below
   q.position.y=y+(oil?.025:.009)*k*(i%3);}};
  // Bake each ellipsoid's local scale before the common intensity command.
  for(const {q}of bubbles){q.geometry=q.geometry.clone().scale(q.scale.x,q.scale.y,q.scale.z);q.scale.setScalar(1);}fx.visible=false;return {g,c};
 }
 const colors={bechamel:'#eee1bf',tomate:'#b94d36',hollandaise:'#e8c568',fond:'#9d7347',puree:'#e3ce94',anglaise:'#e8d099',patissiere:'#e0bd69',chantilly:'#f1e9d8','caramel-blond':'#d99b42','caramel-brun':'#975021','caramel-brule':'#34241c','beurre-fondu':'#dfbb48','beurre-noisette':'#b47a2c','beurre-brule':'#53311c'};
 if(!Object.hasOwn(colors,kind))throw Error('Base inconnue '+kind);
 if(kind==='puree'||kind==='patissiere'||kind==='chantilly'){
  tool(g,'resto11-cul-poule-20');const p=group(g,'préparation',0,.035,0),m=mat(colors[kind]);
  if(kind==='chantilly'){const pts=[];for(let i=0;i<65;i++){const k=i/64,a=k*Math.PI*7,r=(1-k)*.063;pts.push([Math.cos(a)*r,.01+k*.065,Math.sin(a)*r]);}path(p,pts,.009,m);}
  else {for(let i=0;i<12;i++){const a=i*2.399;ell(p,.028,.012,.024,Math.cos(a)*.042,.016+(i%3)*.008,Math.sin(a)*.042,m);}if(kind==='puree')for(let i=0;i<6;i++)path(p,[[-.055,.035,-.04+i*.015],[0,.045,-.04+i*.015],[.055,.035,-.04+i*.015]],.0015,CREAM);}
 }else{
  const p=liquide(g,'resto11-casserole-16',colors[kind],{r:.074,y:.052});
  if(kind==='tomate')for(let i=0;i<16;i++)ell(p,.006,.003,.006,Math.sin(i)*.055,.010,Math.cos(i)*.055,mat('#d67148'));
  if(kind==='beurre-noisette'||kind==='beurre-brule')for(let i=0;i<24;i++)ell(p,.002,.0008,.002,Math.sin(i)*.058,.009,Math.cos(i)*.058,kind==='beurre-brule'?DARK:BROWN);
  if(kind==='beurre-fondu')for(let i=0;i<10;i++)ell(p,.004,.001,.004,Math.sin(i)*.054,.009,Math.cos(i)*.054,CREAM);
 }
 return {g,c};
}
export function detailsBrut(kind){const g=new T.Group();
 if(['epluchures','trognons','noyaux','zestes','parures'].includes(kind)){
  tool(g,'resto11-gn-16-inox-65');const p=group(g,'parures séparées',0,.013,0);
  if(kind==='epluchures'||kind==='zestes'){for(let i=0;i<13;i++){const x=(i%4-1.5)*.027,z=(Math.floor(i/4)-1.5)*.03,pts=[];for(let j=0;j<12;j++){const a=j*.45;pts.push([x+Math.cos(a)*.012,.003+j*.001,z+Math.sin(a)*.012]);}path(p,pts,kind==='zestes'?.0008:.0025,mat(kind==='zestes'?'#d8b333':'#c88340'));}}
  else if(kind==='trognons'){for(let i=0;i<3;i++){const x=(i-1)*.045;ell(p,.012,.024,.014,x,.026,0,CREAM);for(const y of [.006,.049])ell(p,.022,.005,.022,x,y,0,mat('#c57952'));for(let j=0;j<4;j++)ell(p,.002,.0015,.004,x+(j%2-.5)*.01,.028,.017,DARK);}}
  else if(kind==='noyaux')for(let i=0;i<8;i++){const o=ell(p,.012,.008,.017,(i%4-1.5)*.035,.010,(Math.floor(i/4)-.5)*.045,BROWN);o.rotation.y=i;}
  else taillage(p,{id:'carotte',couleur:'#d39855'},'mirepoix');return g;
 }
 if(kind==='cartouche'){lathe(g,[[.008,0],[.11,0],[.11,.0005],[.008,.0005],[.008,0]],mat('#e5d8b4'));for(let i=0;i<9;i++){const a=i*Math.PI*2/9;path(g,[[Math.cos(a)*.011,.001,Math.sin(a)*.011],[Math.cos(a)*.105,.001,Math.sin(a)*.105]],.0002,CREAM);}return g;}
 if(kind==='bain-marie-bol'){tool(g,'resto11-casserole-16');const b=tool(g,'resto11-cul-poule-20');b.position.y=.045;ell(g,.077,.007,.077,0,.085,0,mat('#c9974e'));return g;}
 if(kind==='panure-poste'){
  for(let i=0;i<3;i++){const p=group(g,'récipient '+i,(i-1)*.195,0,0);tool(p,'resto11-gn-16-inox-65');box(p,.14,.012,.125,0,.019,0,[WHITE,GOLD,mat('#bb975c')][i]);if(i===2)for(let j=0;j<40;j++)ell(p,.002,.001,.002,Math.sin(j)*.062,.026,Math.cos(j)*.05,CREAM);}return g;
 }
 if(kind==='tamis-garni'){tool(g,'resto11-tamis');ell(g,.075,.015,.075,0,.016,0,WHITE);return g;}
 if(kind==='refroidissement-grille'){tool(g,'resto11-grille-patisserie');for(let i=0;i<9;i++){const x=(i%3-1)*.16,z=(Math.floor(i/3)-1)*.12;cyl(g,.035,.01,x,.032,z,GOLD);}return g;}
 if(kind==='ecumoire-garnie'){tool(g,'prep-ecumoire');for(let i=0;i<8;i++)ell(g,.009,.003,.008,Math.sin(i)*.035,.025,-.11+Math.cos(i)*.025,CREAM);return g;}
 if(kind==='beurre-pommade'){tool(g,'resto11-cul-poule-20');for(let i=0;i<8;i++)ell(g,.033,.016,.028,Math.sin(i)*.038,.052+(i%2)*.01,Math.cos(i)*.038,BUTTER);path(g,[[-.06,.074,0],[0,.080,0],[.06,.072,0]],.003,CREAM);return g;}
 const palette={'clarification':'#9f7748','jus-deglacage':'#845338','roux-blanc':'#e3cf9b','roux-blond':'#c19651','roux-brun':'#85532b','beurre-clarifie':'#e9bd42','reduction':'#724332','sauce-tranchee':'#d1ab60'};
 if(!palette[kind])throw Error('Détail inconnu '+kind);const p=liquide(g,kind==='jus-deglacage'?'resto11-sautoir':'resto11-casserole-16',palette[kind],{r:kind==='jus-deglacage'?.12:.074,y:kind==='jus-deglacage'?.018:.045,epaisseur:.010});
 if(kind==='clarification')for(let i=0;i<14;i++)ell(p,.010,.002,.008,Math.sin(i)*.05,.012,Math.cos(i)*.05,CREAM);
 if(kind.startsWith('roux-'))for(let i=0;i<7;i++)path(p,[[-.05,.011,-.045+i*.013],[0,.016,-.04+i*.013],[.05,.011,-.045+i*.013]],.002,CREAM);
 if(kind==='beurre-clarifie'){cyl(p,.073,.004,0,.009,0,BUTTER);cyl(p,.073,.002,0,.014,0,CREAM);}
 if(kind==='sauce-tranchee')for(let i=0;i<20;i++)ell(p,.007,.001,.005,Math.sin(i)*.056,.012,Math.cos(i)*.056,BUTTER);
 if(kind==='reduction')path(p,[[-.04,.012,-.02],[0,.016,.025],[.04,.012,-.02]],.003,BROWN);return g;
}
