import {T} from '../restaurant3/commun.mjs';
import {cuisine} from './aliments.mjs';
export const LECTURES=Object.freeze({pres:{pixels:720,distance:.72},table:{pixels:720,distance:1.6},icone:{pixels:128,distance:null}});
export function creerPlat(dish){
 const g=new T.Group();g.name='Plat dressé · '+dish;const a=cuisine(g),{box:B,cyl:C,ell:S,rod:R,ring,group,mat,plate,bowl,sector,orange,flesh,red,green,pale,yellow,brown,pink,dark,white,food,chopped,grains,pasta,bread,chicken,fish,steak,leafPile,berry}=a;
 const content=group('garniture',0,.017,0);let y=0;
 function puree(x,z,p=content){for(let i=0;i<5;i++)S(.035,.018,.045,x+(i%3-1)*.025,.018+i*.002,z+(Math.floor(i/3)-.5)*.02,flesh,p);for(let i=0;i<4;i++)R([x-.045+i*.026,.035,z-.033],[x-.04+i*.026,.035,z+.03],.002,white,p);}
 const veg=(p=content,x=0,z=0)=>{for(let i=0;i<25;i++){const t=i*2.399,rr=.02+Math.sqrt(i/25)*.056,xx=x+Math.cos(t)*rr,zz=z+Math.sin(t)*rr;const mt=[orange,green,flesh][i%3];if(i%3===1)S(.006,.006,.006,xx,.018,zz,green,p);else B(.012,.012,.014,xx,.014,zz,mt,p);}};
 const rat=(p=content)=>{for(let i=0;i<26;i++){const t=i*2.399,rr=.012+Math.sqrt(i/26)*.073;const o=S(.018,.009,.012,Math.cos(t)*rr,.018+(i%3)*.004,Math.sin(t)*rr,[red,green,a.purple,flesh][i%4],p);o.rotation.y=t;}};
 function pie(part=false,apple=true,p=content){
  if(part){sector(.116,.85,.025,0,0,0,brown,p);sector(.108,.80,.028,0,.002,0,apple?flesh:yellow,p);for(let i=0;i<5;i++){const q=S(.018,.003,.035,.035+i*.014,.033,(i%2-.5)*.018,apple?flesh:pink,p);q.rotation.y=.4;}const edge=ring(.113,.006,0,.024,0,brown,p);edge.rotation.x=Math.PI/2;edge.geometry.dispose();edge.geometry=new T.TorusGeometry(.113,.006,6,30,.85);edge.rotation.z=-.425;}
  else{C(.12,.022,0,.011,0,brown,.12,p);C(.112,.007,0,.025,0,apple?flesh:yellow,.112,p);const rim=ring(.116,.007,0,.026,0,brown,p);rim.rotation.x=Math.PI/2;for(let i=0;i<28;i++){const t=i*2.399,rr=.012+Math.sqrt(i/28)*.08;const o=S(.017,.003,.032,Math.cos(t)*rr,.033,Math.sin(t)*rr,apple?flesh:(i%3?yellow:pink),p);o.rotation.y=t+.8;}}
 }
 if(dish==='plateau-self'){
  a.tray(.48,.016,.36,0,0,0,a.paint);const p=creerPlat('poulet-riz-legumes');p.scale.setScalar(.68);p.position.set(.085,.016,.04);g.add(p);
  const entree=creerPlat('carottes-rapees');entree.scale.setScalar(.40);entree.position.set(-.135,.016,-.075);g.add(entree);
  const d=creerPlat('yaourt');d.scale.setScalar(.6);d.position.set(-.15,.016,.095);g.add(d);bread(g,-.04,.02,-.12,true);a.cup(.15,.018,-.115,.10,a.glass);C(.028,.07,.15,.06,-.115,mat('#96c7dd'),.028);g.remove(content);
 }else{
  const bowlDish=['soupe-legumes','salade-fruits','ratatouille','compote'].includes(dish),verrine=dish==='mousse-chocolat',pot=dish==='yaourt';
  if(bowlDish){bowl(0,0,0,.12,.075);content.position.y=dish==='soupe-legumes'?.061:.045;}else if(verrine){a.cup(0,0,0,.12,a.glass);content.position.y=.015;}else if(pot){bowl(0,0,0,.042,.075,g);content.position.y=.025;}else plate(0,0,0,.142,white);
  if(dish==='carottes-rapees'){const q=group('julienne',0,0,0,content);q.scale.setScalar(.85);chopped('carotte','julienne',q);for(let i=0;i<5;i++)a.leaf((i-2)*.018,.024,0,.012,content);}
  else if(dish==='soupe-legumes'){C(.104,.012,0,.006,0,mat('#c88639'),.104,content);for(let i=0;i<12;i++){const t=i*2.399;B(.012,.006,.012,Math.cos(t)*.075,.016,Math.sin(t)*.075,i%2?green:orange,content);}}
  else if(dish==='omelette'){S(.105,.014,.066,0,.018,0,yellow,content);for(let i=0;i<14;i++){const t=i*2.399;S(.009,.001,.005,Math.cos(t)*.075,.031,Math.sin(t)*.038,brown,content);}pathHerbs();}
  else if(dish==='pates-tomate'){pasta('cuites',content);S(.062,.007,.063,0,.025,0,red,content);for(let i=0;i<9;i++)B(.014,.007,.012,(i%3-1)*.03,.035,(Math.floor(i/3)-1)*.03,red,content);a.leaf(0,.044,0,.025,content);}
  else if(dish==='jardiniere')veg();
  else if(dish==='salade-fruits'){for(let i=0;i<3;i++){const q=group('fruits-'+i,(i-1)*.025,.007+i*.008,0,content);q.scale.setScalar(.58);food(['pomme','orange','ananas'][i],['quartiers','supremes','morceaux'][i],q);}for(let j=0;j<3;j++)berry(content,(j-1)*.045,.012,.04,false);}
  else if(dish==='croque'){B(.13,.018,.12,0,.009,0,brown,content);B(.125,.004,.115,0,.021,0,pink,content);B(.13,.018,.12,0,.033,0,brown,content);B(.12,.006,.11,0,.047,0,yellow,content);for(let j=0;j<12;j++)S(.006,.001,.005,(j%4-1.5)*.026,.051,(Math.floor(j/4)-1)*.03,brown,content);}
  else if(dish==='quiche')pie(true,false);
  else if(dish==='salade-composee'){leafPile(content);for(let i=0;i<4;i++){const q=group('tomate',Math.cos(i*1.57)*.055,.03,Math.sin(i*1.57)*.055,content);q.scale.setScalar(.32);food('tomate','quartiers',q);}for(let i=0;i<5;i++)B(.015,.014,.015,(i-2)*.024,.045,.02,pale,content);}
  else if(dish==='poulet-riz-legumes'){const q=group('poulet',-.046,.007,.027,content);q.scale.setScalar(.57);chicken(q,0,0,0,true);grains('riz','cuit',content,.055,0,-.045,.045);const v=group('legumes',-.055,.002,-.05,content);v.scale.setScalar(.55);veg(v);}
  else if(dish==='poisson-puree'){const q=group('poisson',0,.005,-.04,content);q.scale.setScalar(.72);fish(q,0,0,0,true);puree(.025,.05);const lemon=group('citron',-.075,.009,.043,content);lemon.scale.setScalar(.5);food('citron','demi',lemon);}
  else if(dish==='steak-frites'){steak(content,-.045,.005,-.02,true);const q=group('frites',.05,.005,.04,content);q.scale.setScalar(.6);chopped('pomme-de-terre','frites',q);}
  else if(dish==='hachis'){B(.16,.018,.12,0,.01,0,brown,content);B(.16,.024,.12,0,.031,0,flesh,content);for(let j=0;j<8;j++)R([-.07+j*.02,.045,-.05],[-.07+j*.02,.045,.05],.0035,brown,content);}
  else if(dish==='ratatouille')rat();
  else if(dish==='crepes'){for(let i=0;i<3;i++){const q=sector(.105,1.9,.003,(i-1)*.008,.003+i*.005,(i-1)*.006,yellow,content);q.rotation.z=i*.4;}for(let i=0;i<13;i++)S(.004,.0008,.003,.03+(i%4)*.014,.019,(Math.floor(i/4)-1)*.02,brown,content);}
  else if(dish==='compote'){S(.095,.012,.09,0,.009,0,mat('#d6b46e'),content);for(let i=0;i<12;i++){const t=i*2.399;S(.009,.003,.008,Math.cos(t)*.07,.017,Math.sin(t)*.07,flesh,content);}}
  else if(dish==='mousse-chocolat'){C(.028,.077,0,.038,0,dark,.034,content);for(let i=0;i<18;i++){const t=i*2.399,r=Math.sqrt(i/18)*.028;S(.006,.004,.006,Math.cos(t)*r,.079+Math.max(0,1-r/.032)*.012,Math.sin(t)*r,brown,content);}for(let i=0;i<4;i++)B(.002,.02,.014,(i-1.5)*.01,.102,0,dark,content).rotation.z=.3;}
  else if(dish==='tarte-pommes'||dish==='tarte-part')pie(dish==='tarte-part');
  else if(dish==='yaourt'){C(.031,.040,0,.020,0,white,.037,content);const q=C(.039,.0015,0,.078,0,a.steel,.039,g);q.rotation.z=.20;q.position.x=.025;B(.03,.022,.002,0,.035,.039,mat('#6090b3'));}
  else throw Error('Plat absent '+dish);
 }
 function pathHerbs(){for(let i=0;i<12;i++)B(.003,.002,.006,(i%4-1.5)*.025,.034,(Math.floor(i/4)-1)*.024,green,content);}
 g.userData.dish=dish;g.userData.lectures=Object.keys(LECTURES);return g;
}
