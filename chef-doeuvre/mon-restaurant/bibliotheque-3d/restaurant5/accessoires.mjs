import {T} from '../restaurant3/commun.mjs';
import {cuisine} from './aliments.mjs';
import {creerPlat} from './plats.mjs';
import {reprendre} from '../restaurant4/modeles.mjs';
export function sacPapier(){const g=new T.Group(),a=cuisine(g),{box:B,path,mat}=a,mt=mat('#b99159');a.tray(.24,.26,.13,0,0,0,mt);for(const z of [-.045,.045])path([[-.07,.26,z],[-.07,.34,z],[0,.36,z],[.07,.34,z],[.07,.26,z]],.005,mt);return g;}
export function cartePaiement(){const g=new T.Group(),a=cuisine(g);a.box(.055,.002,.086,0,0,0,a.mat('#3e7d8c'));a.box(.018,.001,.012,-.012,.002,-.018,a.gold);return g;}
export function pictogramme(allergen){
 const g=new T.Group(),a=cuisine(g),{box:B,cyl:C,ell:S,rod:R,ring,path,lathe,mat,group}=a,ink=mat('#283f3a');
 const oval=(x,y,w=.23,h=.32)=>S(w,h,.10,x,y,0,ink);
 if(allergen==='gluten'){R([0,-.8,0],[0,.8,0],.035,ink);for(let i=0;i<5;i++)for(const q of [-1,1]){const e=oval(q*.18,-.5+i*.27,.12,.20);e.rotation.z=-q*.55;}}
 else if(allergen==='crustaces'){path([[.3,.5,0],[.6,.15,0],[.5,-.35,0],[0,-.6,0],[-.4,-.4,0]],.16,ink);for(let i=0;i<5;i++)R([.45-i*.13,-.30-i*.03,0],[.65-i*.20,-.60,0],.04,ink);for(const x of [-.15,.15])path([[.35,.4,0],[.15+x,.8,0],[-.3+x,.6,0]],.025,ink);}
 else if(allergen==='oeufs')oval(0,0,.49,.69);
 else if(allergen==='poissons'){oval(0,0,.55,.30);const sh=new T.Shape();sh.moveTo(-.5,0);sh.lineTo(-.85,.35);sh.lineTo(-.85,-.35);sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false}),ink);g.add(o);S(.05,.05,.05,.3,.06,.10,a.white);}
 else if(allergen==='arachides'){for(const y of [-.28,.28])oval(0,y,.38,.42);for(let j=0;j<7;j++)R([-.28,-.55+j*.18,.1],[.28,-.55+j*.18,.1],.015,a.pale);}
 else if(allergen==='soja'){oval(0,0,.7,.25).rotation.z=.5;for(let i=0;i<3;i++)S(.14,.14,.08,(i-1)*.32,(i-1)*.16,.11,a.pale);}
 else if(allergen==='lait'){B(.55,1,.20,0,-.1,0,ink);B(.55,.20,.16,0,.5,0,ink).rotation.z=.20;C(.1,.12,.15,.65,0,ink);}
 else if(allergen==='coques'){oval(0,0,.5,.65);path([[0,-.6,.10],[-.10,-.3,.12],[.08,0,.12],[-.05,.3,.12],[0,.6,.1]],.03,a.pale);}
 else if(allergen==='celeri'){for(const x of [-.3,0,.3]){R([x*.3,-.75,0],[x,.35,0],.07,ink);for(const q of [-1,1])oval(x+q*.10,.42,.18,.27).rotation.z=q*.5;}}
 else if(allergen==='moutarde'){R([0,-.6,0],[0,.5,0],.035,ink);for(let j=0;j<4;j++)oval(Math.cos(j*1.57)*.22,.35+Math.sin(j*1.57)*.22,.18,.18);for(let j=0;j<5;j++)S(.07,.07,.07,(j-2)*.2,-.55,0,ink);}
 else if(allergen==='sesame'){for(let j=0;j<7;j++){const e=oval((j%3-1)*.4,(Math.floor(j/3)-1)*.4,.11,.21);e.rotation.z=(j%3-1)*.5;}}
 else if(allergen==='sulfites'){for(const x of [-.55,.55]){R([0,0,0],[x,.4,0],.06,ink);S(.20,.20,.15,x,.4,0,ink);}S(.30,.30,.15,0,0,0,ink);}
 else if(allergen==='lupin'){R([0,-.75,0],[0,.7,0],.04,ink);for(let i=0;i<5;i++)for(const q of [-1,1])oval(q*(.27-i*.025),-.2+i*.2,.18-i*.015,.12);for(const q of [-1,1])oval(q*.30,-.55,.26,.10).rotation.z=q*.4;}
 else if(allergen==='mollusques'){for(let i=0;i<9;i++){const t=-1.2+i*.3;R([0,-.5,0],[Math.sin(t)*.67,.05+Math.cos(t)*.6,0],.085,ink);}B(.4,.14,.12,0,-.55,0,ink);}
 else throw Error('Allergène inconnu '+allergen);
 return g;
}
export function accessoire(s){
 const g=new T.Group(),a=cuisine(g),{box:B,cyl:C,ell:S,rod:R,ring,group,path,mat,lathe,wood,steel,cream,paint,red,gold,glass,dark,white,yellow,green,brown,film,tray,bowl,plate,cup,food,board,bottle,leaf,flowers}=a,k=s.id.slice(7);
 const kraft=mat('#bf9a63'),blue=mat('#668da6');
 const place=(id,x,y,z,scale=1,ry=0)=>{const q=reprendre(id);q.position.set(x,y,z);q.scale.setScalar(scale);q.rotation.y=ry;g.add(q);return q;};
 const dish=(id,x,y,z,scale=1)=>{const q=creerPlat(id);q.position.set(x,y,z);q.scale.setScalar(scale);g.add(q);return q;};
 const sheet=(x,y,z,w=.18,h=.12,p=g)=>B(w,h,.004,x,y,z,white,p);
 if(s.kind==='allergene'){
  B(.09,.065,.003,0,.0325,0,white);const q=pictogramme(s.allergen);q.scale.setScalar(.025);q.position.set(0,.034,.004);g.add(q);g.userData.allergenLabel=s.allergenLabel;
 }else if(k.startsWith('gn-')){
  tray(.325,.08,.265);const fill=group('contenu-visible',-.02,.067,0);if(k==='gn-carotte')food('carotte','rondelles',fill);if(k==='gn-salade')food('salade','feuilles-lavees',fill);if(k==='gn-riz')food('riz','cuit',fill);
  const lid=group('couvercle',0,.055,-.30);lid.rotation.x=.35;B(.325,.012,.265,0,0,0,k==='gn-carotte'?a.orange:k==='gn-salade'?green:blue,lid);B(.11,.016,.028,0,.014,0,steel,lid);g.userData.reglerCouvercle=(v=true)=>{lid.visible=!!v;lid.scale.setScalar(v?1:0);};
 }else if(k==='ramequins'){for(let j=0;j<3;j++){bowl((j-1)*.095,0,0,.043,.045);if(j===0)S(.028,.01,.028,-.095,.028,0,yellow);if(j===1){const q=group('herbes',0,.034,0);q.scale.setScalar(.20);food('persil','hache',q);} if(j===2)S(.028,.01,.028,.095,.028,0,white);}}
 else if(k==='saladier')bowl(0,0,0,.16,.12);
 else if(k==='comptoir-emporter'){B(1.45,.92,.65,0,.46,0,wood);B(1.5,.055,.72,0,.955,0,steel);for(const x of [-.55,.55])B(.05,.10,.5,x,.05,0,dark);B(1.2,.30,.015,0,.58,.335,paint);}
 else if(k==='caisse'){B(.40,.1,.38,0,.05,0,dark);B(.35,.03,.012,0,.06,.195,steel);B(.25,.02,.1,0,.12,.1,dark);B(.04,.20,.04,0,.19,-.08,steel);const q=group('ecran',0,.30,-.06);q.rotation.x=-.25;B(.30,.22,.025,0,0,0,dark,q);B(.27,.19,.006,0,0,.017,blue,q);for(let i=0;i<3;i++)B(.03,.006,.02,(i-1)*.06,.14,.1,white);}
 else if(k==='terminal'){const q=group('terminal',0,.03,0);q.rotation.x=-.22;B(.09,.025,.17,0,0,0,dark,q);B(.065,.003,.055,0,.015,-.04,blue,q);for(let i=0;i<12;i++)B(.014,.004,.012,(i%3-1)*.021,.016,Math.floor(i/3)*.02,white,q);const c=cartePaiement();c.position.set(.085,.01,.03);g.add(c);}
 else if(k==='boite-ouverte'||k==='boite-fermee'){tray(.22,.055,.17,0,0,0,kraft);if(k==='boite-ouverte'){const q=group('couvercle',0,.058,-.085);q.rotation.x=-1.07;B(.22,.003,.17,0,0,-.085,kraft,q);const meal=creerPlat('poulet-riz-legumes');meal.scale.setScalar(.55);meal.position.y=.008;g.add(meal);}else B(.225,.008,.175,0,.06,0,kraft);}
 else if(k==='gobelet'){lathe([[0,0],[.028,0],[.039,.12],[.035,.12],[.025,.006],[0,.006]],white);C(.042,.008,0,.125,0,dark,.042);C(.014,.006,.015,.132,0,dark,.014);}
 else if(k==='sac-papier')g.add(sacPapier());
 else if(k==='couverts-bois'){for(let i=0;i<3;i++){B(.012,.006,.14,(i-1)*.045,.004,0,wood);if(i===0)S(.019,.003,.027,-.045,.005,.085,wood);if(i===1){B(.026,.006,.02,0,.004,.065,wood);for(let j=0;j<4;j++)B(.004,.006,.03,(j-1.5)*.007,.004,.09,wood);}if(i===2)B(.018,.006,.08,.05,.004,.065,wood);}}
 else if(k==='serviettes'){for(let i=0;i<8;i++)B(.17,.002,.17,0,.001+i*.002,0,white);B(.15,.001,.003,0,.018,0,cream);}
 else if(k==='prix-vierges'){for(let i=0;i<3;i++){B(.08,.006,.045,(i-1)*.09,.003,0,dark);B(.005,.04,.005,(i-1)*.09,.027,0,steel);sheet((i-1)*.09,.06,.005,.075,.04);}}
 else if(k==='porte-menu'){B(.14,.012,.07,0,.006,0,wood);B(.006,.20,.006,0,.10,0,steel);sheet(0,.145,.004,.13,.16);}
 else if(k==='eau-bouteille'||k==='jus-bouteille'){lathe([[0,0],[.031,0],[.034,.16],[.014,.20],[.013,.23],[0,.23]],k==='eau-bouteille'?glass:mat('#e8a23c'));C(.016,.016,0,.237,0,k==='eau-bouteille'?blue:green);B(.035,.045,.001,0,.11,.034,white);}
 else if(k==='confiture'){lathe([[0,0],[.036,0],[.04,.08],[.032,.10],[0,.10]],glass);C(.033,.073,0,.041,0,red);C(.043,.012,0,.108,0,gold);B(.042,.04,.002,0,.05,.040,white);}
 else if(k==='dessert-emballe'){tray(.14,.055,.12,0,0,0,film);B(.14,.004,.12,0,.058,0,film);B(.10,.016,.08,0,.01,0,brown);B(.10,.014,.08,0,.025,0,yellow);B(.10,.012,.08,0,.038,0,dark);}
 else if(k==='bon-livraison'){B(.28,.015,.36,0,.0075,0,wood);B(.23,.002,.31,0,.017,0,white);B(.09,.015,.025,0,.025,-.155,steel);for(let i=0;i<6;i++)B(.19,.001,.001,0,.019,-.09+i*.035,blue);R([.10,.023,-.1],[.10,.023,.12],.004,dark);}
 else if(k==='sonde-produit'){tray(.30,.035,.23,0,0,0,white);a.chicken(group('produit',-.03,.01,0),0,0,0,false);const q=group('sonde',.035,.04,0);R([0,0,0],[.045,.08,.015],.0025,steel,q);B(.038,.065,.018,.05,.115,.015,dark,q);B(.026,.018,.003,.05,.124,.026,blue,q);C(.005,.003,.05,.097,.027,white).rotation.x=Math.PI/2;g.userData.mesureReelle=false;}
 else if(['dlc','ddm','trace'].includes(k)){B(.18,.10,.003,0,.05,0,white);B(.18,.012,.005,0,.095,.003,k==='dlc'?blue:k==='ddm'?gold:green);for(let i=0;i<(k==='trace'?4:2);i++)B(.15,.001,.001,0,.025+i*.018,.003,steel);}
 else if(k==='bac-deconditionnement')tray(.6,.18,.4,0,0,0,steel);
 else if(k==='fleches'){for(let i=0;i<3;i++){const z=-.45+i*.45;B(.10,.006,.23,0,.003,z,green);const sh=new T.Shape();sh.moveTo(-.17,0);sh.lineTo(.17,0);sh.lineTo(0,.20);sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:false}),green);o.rotation.x=-Math.PI/2;o.position.set(0,0,z+.1);g.add(o);}}
 else if(k==='collecteur-cartons'){tray(.6,.82,.55,0,.05,0,blue);for(let j=0;j<7;j++){const q=B(.48,.70,.025,(j%2-.5)*.045,.43,-.2+j*.065,kraft);q.rotation.z=(j%3-1)*.06;}for(const x of [-.24,.24])for(const z of [-.2,.2])C(.035,.04,x,.035,z,dark).rotation.z=Math.PI/2;}
 else if(k==='trophee-equipe'){B(.18,.045,.14,0,.023,0,dark);C(.025,.17,0,.13,0,gold);lathe([[0,0],[.025,0],[.085,.10],[.09,.15],[.08,.15],[.02,.02],[0,.02]],gold,0,.20,0);for(const x of [-.08,.08]){const o=ring(.042,.009,x,.28,0,gold);o.scale.x=.7;}B(.09,.025,.002,0,.025,.071,cream);}
 else if(k==='diplome'||k==='equipe-cadre'){B(.65,.42,.026,0,.21,0,wood);B(.60,.37,.012,0,.21,.019,cream);if(k==='diplome'){for(let i=0;i<3;i++)B(.35-i*.04,.008,.005,0,.29-i*.05,.03,steel);C(.037,.009,.18,.09,.03,gold).rotation.x=Math.PI/2;for(const x of [.165,.195])B(.018,.08,.004,x,.05,.035,red).rotation.z=(x-.18)*15;}
  else for(let j=0;j<5;j++){const x=(j-2)*.105;S(.030,.035,.01,x,.28+(j%2)*.02,.038,dark);S(.046,.060,.009,x,.18+(j%2)*.02,.038,[paint,blue,red,green,gold][j]);}}
 else if(k==='medaille'){for(const q of [-1,1]){const o=B(.025,.16,.005,q*.022,.18,0,blue);o.rotation.z=q*.25;}C(.055,.015,0,.06,.008,gold).rotation.x=Math.PI/2;R([-.025,.06,.02],[-.006,.04,.02],.006,green);R([-.006,.04,.02],[.03,.08,.02],.006,green);}
 else if(k==='food-truck'){
  B(4,.18,1.9,0,.45,0,dark);B(1.0,1.45,1.9,-1.45,1.23,0,paint);B(.95,.50,.02,-1.44,1.60,.965,glass);B(.02,.50,1.5,-1.96,1.60,0,glass);
  B(2.9,.05,1.9,.55,.62,0,steel);B(2.9,1.9,.045,.55,1.60,-.94,cream);B(2.95,.07,1.98,.52,2.56,0,paint);B(.06,1.94,1.9,1.98,1.60,0,paint);
  for(const x of [-.94,1.98])B(.06,1.9,.06,x,1.6,.94,paint);B(2.9,.42,.06,.55,.88,.94,paint);B(3,.05,.35,.55,1.12,1.02,wood);const aw=group('auvent',.53,2.42,1.14);aw.rotation.x=-.14;B(3.1,.04,.72,0,0,0,paint,aw);
  for(const x of [-1.35,1.35])for(const z of [-.97,.97]){C(.29,.12,x,.29,z,dark).rotation.x=Math.PI/2;C(.16,.13,x,.29,z,steel).rotation.x=Math.PI/2;}
  place('fridge',1.45,.65,-.35,.48);place('resto3-induction',.3,1.10,-.34,.40);B(1.5,.48,.52,-.1,.9,-.35,steel);place('resto3-lave-mains-pedale',-.65,.65,-.36,.62);dish('pates-tomate',.4,1.15,.92,.8);
 }else if(k==='stand-marche'){
  B(2,.05,1.05,0,.9,0,wood);for(const x of [-.95,.95])for(const z of [-.45,.45])R([x,0,z],[x,2.15,z],.035,wood);
  for(const q of [-1,1]){const roof=B(2.18,.06,.72,0,2.2,q*.28,q<0?cream:paint);roof.rotation.x=q*.25;}for(let i=0;i<3;i++){a.crate((i-1)*.63,.93,0,.57,.4);for(let j=0;j<6;j++){const q=group('produits',(i-1)*.63+(j%3-1)*.14,1.14,(Math.floor(j/3)-.5)*.16);q.scale.setScalar(.7);food(['pomme','orange','carotte'][i],'entiere',q);}}
 }else if(k==='buffet-fete'){
  place('resto3-campagne-buffet',0,0,0,1);B(2.25,.04,.75,0,.89,0,cream);for(let i=0;i<4;i++)dish(['tarte-pommes','salade-fruits','crepes','croque'][i],-.8+i*.53,.93,0,1.1);for(const x of [-1.05,1.05])flowers(x,.93,0,.24);for(let i=0;i<11;i++){const q=sectorPennant();q.position.set(-1+i*.2,.76,.39);g.add(q);}
 }else if(k==='table-hotes'){
  place('resto3-scandinave-table-4',0,0,0,1);B(2.2,.035,.8,0,.74,0,wood);for(const side of [-1,1])for(let i=0;i<3;i++){place('resto2-chaise-scandinave',(i-1)*.72,0,side*.73,.85,side<0?0:Math.PI);dish(['omelette','pates-tomate','jardiniere'][i],(i-1)*.70,.76,side*.23,.66);cup((i-1)*.70+.18,.76,side*.23,.10);}
 }else if(k==='cloche-commande'){C(.055,.012,0,.006,0,dark);lathe([[0,0],[.052,0],[.045,.03],[.025,.05],[0,.05]],steel,0,.014,0);C(.007,.03,0,.078,0,steel);C(.016,.006,0,.096,0,dark);}
 else if(k==='jardin-aromatique'){tray(.8,.3,.42,0,.1,0,wood);B(.74,.03,.36,0,.38,0,brown);for(let i=0;i<4;i++){const q=group('aromates',-.27+i*.18,.40,0);food('persil','bouquet',q);q.rotation.x=.3;}for(const x of [-.34,.34])B(.06,.13,.06,x,.065,0,wood);}
 else if(k==='album-plats'){B(.4,.015,.28,0,.007,0,wood);for(const q of [-1,1]){B(.185,.008,.25,q*.1,.02,0,white);for(let j=0;j<4;j++){const p=creerPlat(['omelette','pates-tomate','jardiniere','carottes-rapees'][j]);p.scale.setScalar(.20);p.position.set(q*.1+(j%2-.5)*.075,.026,(Math.floor(j/2)-.5)*.095);g.add(p);}}}
 else throw Error('Accessoire absent '+k);
 function sectorPennant(){const q=new T.Group(),sh=new T.Shape();sh.moveTo(-.06,.05);sh.lineTo(.06,.05);sh.lineTo(0,-.07);sh.closePath();q.add(new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.004,bevelEnabled:false}),gold));return q;}
 return g;
}
