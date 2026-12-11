import {T,box,cyl,rod,path,mat,mesh,lathe} from '../restaurant11/volumes.mjs';import {cuisine} from '../restaurant5/aliments.mjs';import {produit} from '../restaurant9/saisons.mjs';
export const GREEN=mat('#568b3d'),PALE=mat('#e2e8b3'),RED=mat('#c84f40'),BROWN=mat('#88603e'),YELLOW=mat('#e2bc50'),CREAM=mat('#f2e7cb');
export function ell(g,rx,ry,rz,x=0,y=ry,z=0,m=GREEN){const o=mesh(g,new T.SphereGeometry(1,14,10),m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);return o;}
const aliases={poire:'poires',raisin:'raisin',kiwi:'kiwis',radis:'radis',asperge:'asperges',cerise:'cerises'};
const old5=new Set(['carotte','pomme-de-terre','oignon','tomate','courgette','poireau','salade','poivron','champignon','ail','persil','ciboulette','pomme','orange','banane','fraise','citron','ananas']);
export function vegetal(food){const g=new T.Group();g.name=food;
 if(old5.has(food)){cuisine(g).food(food,{salade:'entiere',champignon:'entiers',persil:'bouquet',ciboulette:'brins',fraise:'entieres',ail:'bulbe'}[food]||'entier');return g;}
 if(aliases[food]){produit(g,aliases[food]);return g;}
 const purple=mat('#634568'),orange=mat('#e99b47'),light=mat('#a3bf70');
 const stem=(y=.12)=>rod(g,[0,y,0],[.008,y+.028,0],.004,GREEN);
 if(['aubergine','concombre','butternut'].includes(food)){if(food==='butternut'){ell(g,.045,.055,.045,0,.055,0,mat('#d6b17c'));ell(g,.028,.065,.028,0,.125,0,mat('#d6b17c'));stem(.18);}else{ell(g,.035,.035,.12,0,.037,0,food==='aubergine'?purple:GREEN);rod(g,[0,.037,-.10],[0,.04,-.15],.008,GREEN);if(food==='concombre')for(let j=0;j<20;j++)ell(g,.002,.003,.002,Math.sin(j)*.028,.06,Math.cos(j)*.09,light);} }
 else if(['brocoli','chou-fleur'].includes(food)){cyl(g,.018,.07,0,.035,0,PALE);for(let i=0;i<12;i++){const a=i*2.399,r=i<8?.045:.018;ell(g,.027,.025,.027,Math.cos(a)*r,.075+(i%3)*.008,Math.sin(a)*r,food==='brocoli'?GREEN:CREAM);}for(let i=0;i<5;i++){const a=i*1.257;ell(g,.015,.04,.05,Math.cos(a)*.045,.04,Math.sin(a)*.045,GREEN).rotation.y=-a;}}
 else if(['chou','epinard','endive','fenouil'].includes(food)){const end=food==='endive',fen=food==='fenouil',spin=food==='epinard';ell(g,spin?.015:.045,end?.075:.045,.04,0,end?.075:.045,0,PALE);for(let i=0;i<(spin?10:12);i++){const a=i*2.399,r=spin?.045:.023,o=ell(g,end?.013:.037,end?.07:fen?.05:.009,end?.018:.045,Math.cos(a)*r,end?.075:.025+(i%4)*.014,Math.sin(a)*r,spin?GREEN:i%2?PALE:light);o.rotation.set(end?Math.cos(a)*.15:Math.cos(a)*.45,a,0);}if(fen)for(let i=0;i<6;i++)rod(g,[(i-3)*.007,.06,0],[(i-3)*.014,.18,(i%3-1)*.025],.003,GREEN);}
 else if(['haricot-vert','petit-pois'].includes(food)){for(let j=0;j<7;j++){const z=(j-3)*.012;path(g,[[-.065,.01,z],[-.015,.018,z+.01],[.05,.014,z+.005],[.075,.008,z]],.004,food==='haricot-vert'?GREEN:light);if(food==='petit-pois')for(let i=0;i<6;i++)ell(g,.005,.005,.005,-.05+i*.02,.018,z,PALE);}}
 else if(['navet','betterave','celeri'].includes(food)){const beet=food==='betterave';ell(g,.046,.039,.043,0,.042,0,beet?mat('#873c51'):CREAM);ell(g,.028,.015,.028,0,.067,0,beet?mat('#7d334b'):food==='navet'?purple:BROWN);path(g,[[0,.01,0],[.01,.003,.025],[.025,.002,.045]],.002,BROWN);for(let i=0;i<4;i++){const o=ell(g,.012,.035,.02,(i-1.5)*.01,.10,0,GREEN);o.rotation.z=(i-1.5)*.2;}}
 else if(['potiron','melon','pasteque'].includes(food)){const melon=food==='melon',water=food==='pasteque',r=water?.115:melon?.075:.10;ell(g,r,r*.75,r*.90,0,r*.75,0,water?GREEN:melon?mat('#b9ae72'):orange);for(let i=0;i<12;i++){const a=i*Math.PI/6,pts=[];for(let k=1;k<11;k++){const t=k*Math.PI/12;pts.push([Math.cos(a)*r*Math.sin(t)*1.01,r*.75+Math.cos(t)*r*.75,Math.sin(a)*r*.90*Math.sin(t)*1.01]);}path(g,pts,water?.004:.0015,water?mat('#315c32'):CREAM);}stem(r*1.5);}
 else if(food==='mais'){cyl(g,.02,.16,0,.08,0,YELLOW);for(let j=0;j<9;j++)for(let i=0;i<10;i++){const a=i*Math.PI/5;ell(g,.006,.007,.006,Math.cos(a)*.022,.015+j*.016,Math.sin(a)*.022,YELLOW);}for(let i=0;i<3;i++){const o=ell(g,.013,.08,.008,(i-1)*.017,.06,0,GREEN);o.rotation.z=(i-1)*.3;}}
 else if(food==='avocat'){ell(g,.035,.052,.035,0,.053,0,mat('#416344'));ell(g,.024,.030,.024,0,.10,0,mat('#416344'));stem(.125);}
 else if(food==='framboise'){for(let i=0;i<26;i++){const a=i*2.399,r=.012*Math.sin((i%5+1)*.5);ell(g,.006,.006,.006,Math.cos(a)*r,.009+(i%5)*.006,Math.sin(a)*r,mat('#b74757'));}}
 else if(food==='figue'){ell(g,.028,.035,.028,0,.036,0,purple);ell(g,.012,.02,.012,0,.072,0,purple);stem(.088);}
 else if(food==='chataigne'){ell(g,.024,.02,.024,0,.023,0,mat('#844c2d'));ell(g,.019,.004,.017,0,.006,.008,mat('#c2a776'));ell(g,.008,.01,.008,0,.042,0,BROWN);}
 else {const m={clementine:orange,peche:mat('#e9a079'),abricot:orange,mangue:mat('#dba156'),prune:purple}[food];if(!m)throw Error('Végétal inconnu '+food);ell(g,food==='mangue'?.047:.033,food==='mangue'?.06:.035,.032,0,food==='mangue'?.06:.035,0,m);stem(food==='mangue'?.115:.068);if(['peche','abricot','prune'].includes(food))path(g,[[0,.015,.032],[.002,.036,.034],[0,.062,.015]],.001,BROWN);}
 return g;
}
export function particules(g,food,{w=.11,d=.065,h=.08,y=.02,count=36}={}){const legume=['lentilles','pois-chiches','haricots-secs','quinoa'].includes(food),m=mat(food.includes('cacao')||food==='cafe'||food==='chocolat'?'#674837':food==='riz-complet'?'#b69965':food==='lentilles'?'#69734c':food==='raisins-secs'?'#665042':food==='paprika'?'#b9653e':'#d7bb78');
 for(let i=0;i<count;i++){const x=((i*0.618)%1-.5)*w,z=((i*0.414)%1-.5)*d,yy=y+.008+((i*.713)%1)*h;
 if(['macaroni','coquillettes'].includes(food)){const rr=food==='macaroni'?.011:.006,pts=[];for(let j=0;j<12;j++){const a=j*Math.PI/14;pts.push([x+Math.cos(a)*rr,yy,z+Math.sin(a)*rr]);}path(g,pts,food==='macaroni'?.0035:.0025,m);}
 else if(food==='penne'){const q=lathe(g,[[.002,0],[.004,0],[.004,.018],[.002,.018],[.002,0]],m,8);q.position.set(x,yy,z);q.rotation.set(Math.PI/2,i,0);}
 else if(food==='tagliatelles'){for(let j=0;j<2;j++){const q=mesh(g,new T.TorusGeometry(.009+j*.002,.002,3,18,Math.PI*1.9),m);q.position.set(x,yy,z);q.rotation.set(Math.PI/2,i,0);}}
 else if(food==='fusilli'){const pts=[];for(let j=0;j<18;j++)pts.push([x+Math.cos(j)*.003,yy+j*.0014,z+Math.sin(j)*.003]);path(g,pts,.0017,m);}
 else if(['spaghetti','vermicelles'].includes(food))rod(g,[x,yy,z],[x+.003,yy+(food==='vermicelles'?.018:.065),z],food==='vermicelles'?.0008:.0012,m);
 else if(food==='farfalle'){for(const sign of [-1,1]){const q=mesh(g,new T.ConeGeometry(.006,.009,3),m);q.position.set(x+sign*.004,yy,z);q.rotation.z=sign*Math.PI/2;}}
 else if(food==='lasagnes')box(g,.025,.001,.04,x,yy,z,m);
 else if(food==='sucre-morceaux')box(g,.009,.009,.014,x,yy,z,CREAM);
 else if(food==='conchiglie'){const q=ell(g,.007,.004,.005,x,yy,z,m);q.rotation.y=i;}
 else ell(g,food==='pois-chiches'?.006:food==='haricots-secs'?.005:legume?.004:food==='amandes'?.004:.002,food==='pois-chiches'?.005:legume?.003:.002,food==='haricots-secs'?.008:legume?.004:food==='amandes'?.009:food.includes('riz')?.006:.003,x,yy,z,m);
 }return g;}
