import * as T from 'three';
import {atelier,FINISH,fitted} from './volumes.mjs';
import {creerPersonneAnimee} from '../restaurant/animes.mjs';
import {creerModele} from '../equipements-individuels-modeles.mjs';
import {EQUIPEMENTS_INDIVIDUELS} from '../equipements-individuels.mjs';
export function creerRestaurant2(s){
 if(s.family==='restaurant2-personne')return creerPersonneAnimee(s);
 const g=new T.Group(),A=atelier(g),{mat,box:B,ell:S,cyl:C,rod:R,ring,path,lathe,group,mesh}=A,k=s.kind,[w,h,d]=s.size;
 const wood=mat('#a27a51'),cream=mat('#f3e8cc'),steel=mat('#b0bfc0',.7,.28),dark=mat('#303c3d'),paint=mat(FINISH[s.finish]||({primeur:'#477866',boulangerie:'#d8ad41',poissonnerie:'#447c9b',boucherie:'#ac4b44',epicerie:'#b18559',quincaillerie:'#61746c'}[s.shop])||'#477866'),green=mat('#577c44'),red=mat('#b95640'),bread=mat('#ce984d');
 const glass=new T.MeshPhysicalMaterial({color:'#c4e3e1',transparent:true,opacity:.26,roughness:.08,depthWrite:false,side:T.DoubleSide});
 const water=mat('#64a3b8');
 function plate(x=0,y=0,z=0,r=.135,p=g){return lathe([[0,0],[r*.60,0],[r,.018],[r,.025],[r*.88,.028],[r*.55,.014],[0,.014]],cream,x,y,z,p);}
 function food(type,x=0,y=0,z=0,r=.13,p=g){
  plate(x,y,z,r,p);
  if(type==='entree'){for(let i=0;i<7;i++){const a=i*2.399;const q=S(.038,.009,.023,x+Math.cos(a)*r*.52,y+.031,z+Math.sin(a)*r*.52,green,p);q.rotation.y=a;}for(let i=0;i<4;i++){const a=i*1.57;C(.020,.009,x+Math.cos(a)*r*.5,y+.046,z+Math.sin(a)*r*.5,red,.020,p);}}
  else if(type==='plat'){S(.045,.022,.035,x-.036,y+.04,z-.015,mat('#a46a3c'),p);for(let i=0;i<6;i++)S(.012,.008,.018,x+.022+(i%2)*.018,y+.034,z-.04+Math.floor(i/2)*.025,cream,p);for(let i=0;i<3;i++){C(.016,.01,x-.045+i*.03,y+.034,z+.054,green,.016,p);C(.014,.009,x-.035+i*.03,y+.046,z+.045,mat('#d7953f'),.014,p);}}
  else {const q=C(.075,.035,x,y+.035,z,bread,.075,p);C(.068,.008,x,y+.057,z,cream,.068,p);for(let i=0;i<6;i++){const a=i*1.047;S(.014,.012,.014,x+Math.cos(a)*.045,y+.067,z+Math.sin(a)*.045,red,p);}}
 }
 function cup(x,y,z,p=g){lathe([[0,0],[.035,0],[.04,.135],[.036,.135],[.031,.008],[0,.008]],glass,x,y,z,p);C(.034,.003,x,y+.095,z,water,.034,p);}
 function tray(x=0,y=0,z=0,p=g){B(.53,.012,.38,x,y+.006,z,paint,p);for(const v of [-1,1]){B(.53,.018,.012,x,y+.016,z+v*.184,paint,p);B(.012,.018,.38,x+v*.259,y+.016,z,paint,p);}}
 function pot(x,y,z,r=.14,hh=.22){lathe([[0,0],[r*.7,0],[r,hh],[r*.9,hh],[r*.65,.025],[0,.025]],paint,x,y,z);C(r*.85,.012,x,y+hh-.025,z,mat('#413c2c'));}
 function leaves(x,y,z,r=.25,count=9){for(let i=0;i<count;i++){const a=i*2.399,top=y+.1+(i%3)*.10;R([x,y-.1,z],[x+Math.cos(a)*r,top,z+Math.sin(a)*r],.006,green);const q=S(r*.32,.025,r*.7,x+Math.cos(a)*r*.8,top,z+Math.sin(a)*r*.8,mat(i%2?'#47754b':'#6d9051'));q.rotation.set(.3,a,.3);}}
 function crate(x,y,z,ww=.6,dd=.4){B(ww,.022,dd,x,y+.011,z,wood);for(const sign of [-1,1])for(let i=0;i<3;i++){B(ww,.032,.016,x,y+.05+i*.055,z+sign*dd/2,wood);B(.016,.032,dd,x+sign*ww/2,y+.05+i*.055,z,wood);}for(const xx of [-1,1])for(const zz of [-1,1])B(.025,.20,.025,x+xx*ww/2,y+.1,z+zz*dd/2,wood);}
 function bottle(x,y,z,p=g){lathe([[0,0],[.035,0],[.04,.04],[.04,.18],[.02,.22],[.017,.28],[0,.28]],mat('#a9b969'),x,y,z,p);C(.021,.025,x,y+.29,z,dark,.021,p);}
 function loaf(x,y,z,p=g){S(.06,.05,.18,x,y+.05,z,bread,p);for(let i=0;i<4;i++){const q=B(.065,.004,.015,x,y+.096,z-.1+i*.06,cream,p);q.rotation.y=.5;}}
 function knife(x,y,z,p=g){B(.16,.022,.035,x-.12,y+.012,z,dark,p);const sh=new T.Shape();sh.moveTo(-.04,-.018);sh.lineTo(.18,-.018);sh.lineTo(.24,.018);sh.lineTo(-.04,.018);sh.closePath();const blade=mesh(new T.ExtrudeGeometry(sh,{depth:.004,bevelEnabled:false}),steel,p);blade.rotation.x=-Math.PI/2;blade.position.set(x,y+.012,z);}
 function basin(opaque){B(.65,.018,.5,0,.009,0,steel);for(const sign of [-1,1]){B(.65,.25,.016,0,.125,sign*.242,steel);B(.016,.25,.5,sign*.317,.125,0,steel);}C(.025,.005,0,.023,0,dark);knife(0,.026,0);if(opaque){const a=B(.60,.015,.45,0,.207,0,mat('#769796'));a.name='eau-opaque';g.userData.revelerFond=(visible=true)=>{a.visible=!visible;};}}
 function pan(inward=false,deep=false){lathe([[0,0],[.15,0],[.17,deep?.20:.07],[.155,deep?.20:.07],[.14,.015],[0,.015]],steel);const sign=inward?-1:1;R([.14*sign,.06,0],[.44*sign,.065,0],.025,dark);}
 function vapor(y=.25,smoke=false){for(let i=0;i<3;i++){const a=path([[i*.07-.07,y,0],[i*.07-.09,y+.10,.01],[i*.07-.04,y+.20,0],[i*.07-.08,y+.31,.02]],smoke?.035:.012,mat(smoke?'#9caaa8':'#e6eee6'));a.name=smoke?'fumee-stylisee':'vapeur-stylisee';}}
 function legs(ww,dd,top,mt=wood){for(const x of [-ww/2,ww/2])for(const z of [-dd/2,dd/2])R([x,0,z],[x,top,z],.025,mt);}
 function wheel(x,y,z,p=g){const q=C(.055,.032,x,y,z,dark,.055,p);q.rotation.z=Math.PI/2;}
 function cart(racks=false,clean=false){for(const x of [-.27,.27])for(const z of [-.33,.33]){wheel(x,.055,z);R([x,.06,z],[x,racks?1.5:1.04,z],.019,steel);}if(racks){for(let y=.20;y<1.46;y+=.12)for(const x of [-.26,.26])B(.024,.018,.69,x,y,0,steel);for(const y of [.15,1.48])B(.58,.018,.70,0,y,0,steel);for(let i=0;i<5;i++){B(.55,.015,.68,0,.25+i*.12,0,paint);}}else{for(const y of [.16,.65])B(.65,.025,.75,0,y,0,steel);for(const x of [-.17,.17]){lathe([[0,0],[.11,0],[.14,.28],[.12,.28],[.09,.025],[0,.025]],x<0?paint:mat('#d8ad41'),x,.68,0);}R([-.27,1.03,-.33],[.27,1.03,-.33],.025,paint);if(clean){R([.3,.15,-.2],[.3,1.4,-.2],.013,wood);B(.25,.05,.09,.3,.16,-.2,green);}}}
 function bench(){legs(w*.82,d*.62,.43,dark);for(let z=-d*.35;z<d*.45;z+=d/6)B(w,.045,d*.12,0,.44,z,wood);for(let y=.58;y<h;y+=.11)B(w,.075,.035,0,y,-d*.38,paint);for(const x of [-w*.42,w*.42])R([x,.38,-d*.38],[x,h,-d*.38],.023,dark);}
 function lamp(street=false){C(w*.45,.04,0,.02,0,dark);C(.03,h-.12,0,h/2,0,street?dark:wood);C(w*.45,h*.14,0,h*.90,0,paint,w*.30);C(w*.38,.015,0,h*.83,0,cream);}
 if(k.startsWith('assiette-'))food(k.slice(9));
 else if(k==='plateau-repas'||k==='plateau-serveur'){tray();food('plat',-.09,.02,0,.12);if(k==='plateau-repas'){cup(.18,.02,-.08);food('dessert',.15,.02,.10,.065);}else {cup(.16,.02,-.08);cup(.16,.02,.08);}}
 else if(k==='verre-eau')cup(0,0,0);
 else if(k==='carafe'){lathe([[0,0],[.055,0],[.062,.04],[.055,.15],[.035,.21],[.04,.27],[.035,.27],[.029,.21],[.048,.14],[.05,.015],[0,.015]],glass);C(.048,.004,0,.13,0,water);path([[.04,.21,0],[.10,.22,0],[.11,.12,0],[.06,.08,0]],.009,glass);}
 else if(k==='corbeille-pain'){lathe([[0,0],[.10,0],[.14,.09],[.13,.09],[.09,.012],[0,.012]],wood);for(let i=0;i<3;i++)loaf(-.065+i*.065,.04,0);}
 else if(k==='addition'){plate(0,0,0,.075);B(.065,.002,.095,0,.020,0,cream);for(let i=0;i<4;i++)B(.045,.001,.002,0,.022,-.025+i*.012,dark);C(.012,.003,.035,.026,.025,mat('#cba955',.7));}
 else if(k==='huile'||k==='eau-seau'){for(let i=0;i<5;i++)S(.24,.006,.19,(i%3)*.17-.15,.006,Math.floor(i/3)*.18-.08,k==='huile'?mat('#a59543',0,.22):water);if(k==='eau-seau'){lathe([[0,0],[.10,0],[.15,.30],[.13,.30],[.09,.025],[0,.025]],paint,.25,.01,-.05);const r=ring(.13,.009,.25,.29,-.05,steel);r.rotation.y=Math.PI/2;}}
 else if(k==='carton-passage'){B(w,h,d,0,h/2,0,mat('#b99565'));B(.05,.005,d,0,h,0,cream);B(.15,.10,.004,.13,.28,d/2,cream);}
 else if(k==='rallonge'){path([[-.8,.025,-.12],[-.4,.025,.13],[0,.025,0],[.4,.025,-.1],[.78,.025,.12]],.012,dark);B(.15,.045,.06,.75,.03,.12,cream);for(let i=0;i<3;i++)C(.012,.003,.70+i*.04,.055,.12,dark);}
 else if(k==='couteau-debord'){B(.35,.03,.25,-.1,.015,0,wood);knife(.08,.03,0);}
 else if(k==='bac-couteau'||k==='bac-visible')basin(k==='bac-couteau');
 else if(k==='poele-exterieur'||k==='casserole-interieur')pan(k==='casserole-interieur',k==='casserole-interieur');
 else if(k==='casserole-deborde'){pan(false,true);S(.15,.018,.14,0,.20,0,cream);for(let i=0;i<3;i++)S(.018,.08,.025,-.11+i*.09,.14,.15,cream);vapor(.22);}
 else if(k==='flacon-aliments'){bottle(-.14,0,0);B(.22,.012,.27,.12,.006,0,wood);for(let i=0;i<3;i++)S(.04,.04,.04,.09+(i%2)*.065,.05,-.06+i*.05,red);}
 else if(k==='pile-instable'){for(let i=0;i<15;i++){const q=group('assiette-'+i,Math.max(0,i-5)*.015,i*.028,0);plate(0,0,0,.15,q);q.rotation.z=-Math.max(0,i-5)*.032;}}
 else if(k==='sac-lourd'){S(.25,.29,.23,0,.29,0,dark);S(.11,.08,.10,0,.59,0,dark);path([[-.08,.61,0],[0,.67,.02],[.08,.61,0]],.019,dark);}
 else if(k==='chambre-ouverte'){B(1.2,2.25,.12,0,1.125,-.45,cream);for(const x of [-.62,.62])B(.10,2.25,.7,x,1.125,-.1,cream);B(1.3,.10,.7,0,2.20,-.1,cream);for(const y of [.25,.85,1.45])B(1.12,.03,.55,0,y,-.15,steel);const p=group('porte-ouverte',-.61,0,.27);B(1.15,2.10,.09,.575,1.05,0,cream,p);B(.04,.45,.06,.99,1.1,.08,steel,p);p.rotation.y=-Math.PI*.65;g.userData.porte=p;}
 else if(k==='fumee-friteuse'){legs(.5,.6,.82,steel);B(.65,.60,.75,0,.48,0,steel);B(.57,.05,.61,0,.82,0,dark);B(.05,.04,.26,0,.91,.36,dark);for(let z=-.25;z<=.25;z+=.04)B(.48,.005,.006,0,.88,z,steel);vapor(1.05,true);}
 else if(k==='verre-casse'){for(let i=0;i<7;i++){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.10,.02);sh.lineTo(.03,.07);sh.closePath();const q=mesh(new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:false}),mat('#aad1d0',.3));q.rotation.set(-1.3,i*2.399,0);q.position.set(Math.cos(i*2.399)*.16,.015,Math.sin(i*2.399)*.13);}}
 else if(k==='panneau-sol'){for(const sign of [-1,1]){const p=B(.38,.60,.025,0,.31,sign*.105,mat('#d8ad41'));p.rotation.x=sign*-.35;}const sh=new T.Shape();sh.moveTo(0,.17);sh.lineTo(-.105,-.05);sh.lineTo(.105,-.05);sh.closePath();const q=mesh(new T.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:false}),dark);q.position.set(0,.30,.15);const inner=mesh(new T.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:false}),mat('#d8ad41'));inner.scale.set(.78,.78,1);inner.position.set(0,.31,.158);S(.018,.018,.012,0,.40,.163,dark);R([0,.36,.163],[.03,.30,.163],.01,dark);}
 else if(k==='raclette'){B(.48,.06,.10,0,.03,0,paint);B(.46,.018,.12,0,.009,0,dark);R([0,.05,0],[0,1.45,0],.014,steel);}
 else if(k==='support-couteaux'){B(.65,.07,.025,0,.30,0,dark);for(let i=0;i<3;i++){const q=group('couteau-range',-.2+i*.2,.2,.035);knife(0,0,0,q);q.rotation.z=-Math.PI/2;}}
 else if(k==='etiquette-produit'){B(.17,.23,.012,0,.115,0,cream);for(let i=0;i<4;i++)B(.125,.006,.002,0,.05+i*.038,.007,dark);}
 else if(k==='chariot-plateaux')cart(true);
 else if(k==='gants-chaleur'||k==='gant-coupure'){
  const id=k==='gant-coupure'?'epi-gant-coupure':'epi-gant-chaleur',s0=EQUIPEMENTS_INDIVIDUELS.find(v=>v.id===id);
  for(let i=0;i<(k==='gant-coupure'?1:2);i++){const o=creerModele({...s0,family:s0.equipmentFamily});o.rotation.x=Math.PI/2;o.position.x=i*.25;g.add(o);}
 }
 else if(k==='bar-cafe'){
  B(2.2,1.02,.70,0,.51,0,wood);B(2.24,.06,.75,0,1.05,0,dark);B(2.08,.72,.025,0,.50,.36,paint);for(let x=-.94;x<1;x+=.12)B(.025,.70,.02,x,.50,.38,wood);
  B(.75,.40,.44,-.45,1.30,0,steel);B(.71,.10,.045,-.45,1.45,.24,paint);B(.70,.025,.25,-.45,1.10,.26,dark);for(const x of [-.65,-.3]){R([x,1.36,.24],[x,1.27,.24],.025,steel);R([x,1.36,.26],[x,1.36,.39],.022,dark);cup(x,1.13,.27);}for(let i=0;i<3;i++)C(.035,.05,-.7+i*.16,1.53,0,cream);C(.09,.20,.25,1.20,0,steel);C(.10,.14,.25,1.36,0,glass);
 }
 else if(k==='vitrine-desserts'){B(w,.60,d,0,.30,0,paint);for(const y of [.65,.98]){B(w,.025,d,0,y,0,steel);for(const x of [-.4,0,.4])food('dessert',x,y+.015,0,.10);}for(const x of [-w/2,w/2])B(.025,.68,d,x,.96,0,glass);B(w,.68,.018,0,.96,d/2,glass);B(w,.025,d,0,1.30,0,glass);}
 else if(k==='fontaine-eau'){B(.38,.95,.38,0,.475,0,cream);B(.26,.26,.12,0,.70,.19,dark);B(.30,.02,.22,0,.55,.16,steel);for(const x of [-.06,.06]){R([x,.84,.17],[x,.78,.23],.014,steel);C(.018,.025,x,.86,.17,x<0?paint:cream);}lathe([[0,0],[.13,0],[.15,.06],[.13,.25],[.10,.3],[0,.3]],glass,0,.95,0);}
 else if(k==='banquette-angle'){for(const x of [-.55,0,.55]){B(.58,.26,.65,x,.27,-.57,paint);B(.58,.13,.58,x,.395,-.55,paint);B(.58,.50,.10,x,.70,-.84,paint);}for(const z of [0,.55]){B(.65,.26,.58,-.57,.27,z,paint);B(.58,.13,.58,-.55,.395,z,paint);B(.10,.50,.58,-.84,.70,z,paint);}for(const x of [-.70,.65])for(const z of [-.70,.65])if(x<0||z<0)R([x,0,z],[x,.25,z],.025,dark);}
 else if(k.startsWith('table-')){legs(w*(k.includes('ronde')?.60:.78),d*(k.includes('ronde')?.60:.78),.71,wood);if(k.includes('ronde'))C(w/2,.045,0,.7175,0,paint);else B(w,.045,d,0,.7175,0,paint);}
 else if(k.startsWith('chaise-')){
  const baby=k==='chaise-bebe',seat=baby?.70:.46,mt=k==='chaise-industrielle'?steel:wood;
  legs(w*.70,d*.60,seat-.02,mt);B(w*.86,.045,d*.78,0,seat-.0225,0,paint);
  for(const x of [-w*.37,w*.37])R([x,seat,-d*.34],[x,h,-d*.34],.020,mt);
  if(k==='chaise-bistrot'){path([[-w*.36,seat,-d*.34],[-w*.36,h-.04,-d*.34],[0,h-.022,-d*.34],[w*.36,h-.04,-d*.34],[w*.36,seat,-d*.34]],.022,wood);R([0,seat+.05,-d*.34],[0,h-.05,-d*.34],.015,wood);}
  else if(k==='chaise-rotin'){for(let x=-w*.34;x<=w*.35;x+=.035)R([x,seat+.06,-d*.34],[x,h-.04,-d*.34],.008,bread);for(let y=seat+.08;y<h;y+=.045)B(w*.77,.012,.02,0,y,-d*.34,bread);}
  else B(w*.82,h-seat-.08,.045,0,seat+(h-seat)/2,-d*.34,paint);
  if(baby){B(.53,.035,.27,0,.84,.22,cream);B(.05,.25,.045,0,.72,.22,wood);B(.35,.025,.14,0,.39,.2,wood);for(const x of [-.2,.2])R([x,.7,.15],[x,.84,.15],.018,wood);}
 }
 else if(k==='lampe-pied'||k==='lampadaire-terrasse'||k==='lampadaire-rue')lamp(k!=='lampe-pied');
 else if(k==='horloge-deco'){C(.25,.05,0,.25,0,paint).rotation.x=Math.PI/2;C(.225,.008,0,.25,.03,cream).rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i*Math.PI/6;S(.009,.009,.004,Math.sin(a)*.195,.25+Math.cos(a)*.195,.038,dark);}R([0,.25,.044],[.1,.30,.044],.009,dark);R([0,.25,.044],[-.03,.40,.044],.006,dark);}
 else if(k==='etagere-bocaux'){for(const x of [-.52,.52])B(.045,.85,.25,x,.425,0,paint);for(const y of [.025,.4,.82]){B(1.1,.035,.25,0,y,0,wood);if(y<.8)for(let i=0;i<4;i++){C(.075,.26,-.37+i*.25,y+.15,0,glass);C(.078,.025,-.37+i*.25,y+.29,0,wood);C(.060,.16,-.37+i*.25,y+.11,0,i%2?bread:red);}}}
 else if(k==='cadre-plat'){B(w,h,.04,0,h/2,0,paint);B(w-.05,h-.05,.012,0,h/2,.025,cream);const p=group('plat-en-relief',0,h/2,.035);food('entree',0,0,0,.16,p);p.rotation.x=Math.PI/2;}
 else if(k==='paravent-vegetal'||k==='claire-voie'){B(w,.08,d,0,.04,0,paint);for(let x=-w/2+.04;x<w/2;x+=.12)B(.035,h-.08,.07,x,(h+.08)/2,0,wood);if(k==='paravent-vegetal')for(let x=-.5;x<.6;x+=.25)for(let y=.45;y<1.7;y+=.4)leaves(x,y,0,.17,4);}
 else if(k==='rideaux'){R([-w/2,h-.02,0],[w/2,h-.02,0],.018,steel);for(const side of [-1,1])for(let i=0;i<6;i++){const x=side*(.35+i*.065);C(.045,h-.06,x,(h-.06)/2,Math.sin(i*1.7)*.025,paint,.045);} }
 else if(k==='frise'){B(w,h,.012,0,h/2,0,cream);for(let x=-.9;x<=.91;x+=.2){const q=B(.12,.12,.012,x,h/2,.012,paint);q.rotation.z=Math.PI/4;}}
 else if(k.startsWith('tapis-')){if(k==='tapis-rectangle'){B(w,h,d,0,h/2,0,paint);B(w-.1,.002,d-.1,0,h,.0,cream);B(w-.17,.003,d-.17,0,h+.002,0,paint);}else {const q=C(w/2,h,0,h/2,0,paint);q.scale.z=d/w;const r=C(w/2-.05,.002,0,h,0,cream);r.scale.z=d/w;const a=C(w/2-.08,.003,0,h+.002,0,paint);a.scale.z=d/w;}}
 else if(['cactus','olivier','monstera','herbes','bac-fleurs','arbre-rue'].includes(k)){
  if(k==='herbes'){for(const x of [-.2,0,.2]){pot(x,0,0,.09,.16);leaves(x,.25,0,.085,6);}}
  else if(k==='cactus'){pot(0,0,0,.18,.28);C(.065,.53,0,.54,0,green);S(.065,.07,.065,0,.8,0,green);for(const side of [-1,1]){path([[0,.49,0],[side*.14,.49,0],[side*.15,.66,0]],.045,green);for(let y=.35;y<.8;y+=.055)B(.009,.012,.005,side*.063,y,.03,cream);}}
  else if(k==='bac-fleurs'){B(1.1,.3,.45,0,.15,0,paint);for(let x=-.4;x<.5;x+=.2){leaves(x,.42,0,.12,5);for(let i=0;i<4;i++)S(.035,.018,.035,x+.045*Math.cos(i*1.57),.63,.045*Math.sin(i*1.57),i%2?red:cream);}}
  else if(k==='monstera'){
   pot(0,0,0,.18,.30);
   for(let i=0;i<7;i++){
    const a=i*2.399,x=Math.cos(a)*.23,z=Math.sin(a)*.23,y=.55+(i%3)*.10;
    R([0,.27,0],[x,y,z],.009,green);
    const outline=[[0,-.13],[-.07,-.10],[-.11,-.03],[-.03,0],[-.14,.025],[-.16,.11],[-.07,.08],[-.12,.20],[0,.31],[.12,.20],[.07,.08],[.16,.11],[.14,.025],[.03,0],[.11,-.03],[.07,-.10]];
    const shape=new T.Shape(outline.map(p=>new T.Vector2(...p)));const leaf=mesh(new T.ExtrudeGeometry(shape,{depth:.008,bevelEnabled:true,bevelSize:.003,bevelThickness:.002,bevelSegments:1}),i%2?green:mat('#3f6946'));leaf.rotation.set(-.6,a,.25);leaf.position.set(x,y,z);
   }
  }
  else if(k==='olivier'){
   pot(0,0,0,.22,.30);R([0,.28,0],[0,1.65,0],.025,wood);
   for(let i=0;i<54;i++){const a=i*2.399,x=Math.cos(a)*(.18+(i%3)*.045),z=Math.sin(a)*(.18+(i%3)*.045),y=1.15+(i%7)*.09;R([0,y-.12,0],[x,y,z],.004,wood);const q=S(.018,.012,.085,x,y,z,mat(i%2?'#789577':'#5d7e56'));q.rotation.y=a;if(i%4===0)S(.013,.018,.012,x,y-.025,z,mat('#414b31'));}
  }
  else {const tree=k==='arbre-rue';if(!tree)pot(0,0,0,k==='olivier'?.22:.18,.30);R([0,tree?0:.26,0],[0,h*.72,0],tree?.07:.025,wood);if(k==='monstera')leaves(0,.65,0,.35,12);else for(let i=0;i<4;i++)leaves(Math.cos(i*1.57)*w*.15,h*.60+i*.08,Math.sin(i*1.57)*d*.15,w*.30,7);}
 }
 else if(['banc-terrasse','banc-public','banc-vestiaire'].includes(k)){if(k==='banc-vestiaire'){legs(w*.80,d*.7,.43,dark);B(w,.05,d,0,.435,0,paint);}else bench();}
 else if(k==='transat'){for(const x of [-.3,.3]){R([x,.05,-.7],[x,.38,.45],.022,wood);R([x,.1,.7],[x,.6,-.4],.022,wood);}B(.65,.04,1.1,0,.33,.23,paint).rotation.x=-.14;B(.65,.05,.65,0,.61,-.48,paint).rotation.x=-.85;}
 else if(k==='guirlande'){path([[-1.5,.32,0],[-.75,.12,0],[0,.05,0],[.75,.12,0],[1.5,.32,0]],.007,paint);for(let i=0;i<11;i++){const x=-1.4+i*.28,y=.05+.27*(x/1.5)**2;R([x,y,0],[x,y-.04,0],.008,dark);S(.027,.04,.027,x,y-.06,0,cream);}}
 else if(k==='auvent'){for(const x of [-1.3,1.3])for(const z of [-.8,.8])R([x,0,z],[x,2.5,z],.035,wood);B(2.8,.08,1.8,0,2.54,0,paint);for(let x=-1.25;x<1.3;x+=.25)B(.10,.04,1.8,x,2.6,0,cream);}
 else if(k==='casiers'){B(1.2,1.85,.5,0,.925,0,cream);for(let i=0;i<3;i++){B(.37,1.75,.025,-.4+i*.4,.92,.26,paint);B(.025,.18,.025,-.29+i*.4,1.06,.29,dark);for(let j=0;j<4;j++)B(.22,.013,.008,-.4+i*.4,1.55+j*.045,.28,dark);}}
 else if(k==='conteneurs-tri'){for(let i=0;i<3;i++){const x=-.53+i*.53,mt=mat(['#447c9b','#d8ad41','#477866'][i]);B(.48,.83,.57,x,.48,0,mt);B(.50,.07,.62,x,.94,0,dark);for(const z of [-.22,.22])wheel(x,.06,z);B(.24,.18,.01,x,.6,.293,cream);}}
 else if(k==='chariot-menage')cart(false,true);
 else if(k==='bac-dilution'){basin(false);for(const x of [-.27,.27])R([x,0,-.2],[x,1.4,-.2],.018,steel);B(.50,.40,.10,0,1.12,-.2,cream);for(const x of [-.14,.14]){bottle(x,.92,-.13);path([[x,1.17,-.1],[x,1.3,.04],[x,.30,.04]],.009,paint);}}
 else if(k.startsWith('facade-')){
  const shop=s.shop;B(w,h,.12,0,h/2,-.25,cream);B(w,.48,.20,0,h-.24,0,paint);for(const x of [-w/2+.08,w/2-.08])B(.16,h,.40,x,h/2,0,wood);B(1.05,2.15,.04,.90,1.1,.07,dark);B(.91,1.95,.016,.90,1.13,.10,glass);B(.035,.38,.04,1.20,1.08,.14,steel);B(1.62,1.65,.045,-.60,1.25,.04,dark);B(1.49,1.52,.018,-.60,1.25,.08,glass);B(1.57,.06,.55,-.60,.55,.15,wood);
  const can=B(w,.06,.65,0,2.47,.15,paint);can.rotation.x=.12;for(let x=-1.4;x<1.5;x+=.35)B(.10,.06,.65,x,2.49,.15,cream).rotation.x=.12;
  const emblem=group('embleme-'+shop,0,2.96,.14);
  if(shop==='primeur'){const q=mesh(new T.ConeGeometry(.12,.33,16),mat('#d7953f'),emblem);q.rotation.z=Math.PI;q.position.y=-.015;for(const x of [-.06,0,.06])R([0,.13,0],[x,.24,0],.025,green,emblem);}
  else if(shop==='boulangerie'){const q=S(.38,.12,.065,0,0,0,bread,emblem);for(let i=0;i<5;i++){const a=B(.045,.15,.014,-.23+i*.11,0,.059,cream,emblem);a.rotation.z=-.4;}}
  else if(shop==='poissonnerie'){S(.30,.11,.05,.05,0,0,cream,emblem);const sh=new T.Shape();sh.moveTo(-.17,0);sh.lineTo(-.40,-.14);sh.lineTo(-.40,.14);sh.closePath();mesh(new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),cream,emblem);S(.018,.018,.012,.22,.025,.05,dark,emblem);}
  else if(shop==='boucherie'){S(.31,.14,.05,0,0,0,cream,emblem);S(.26,.11,.025,-.015,0,.045,red,emblem);ring(.045,.016,.12,0,.07,cream,emblem);}
  else if(shop==='epicerie'){B(.35,.25,.07,0,-.015,0,cream,emblem);B(.37,.055,.08,0,.14,0,dark,emblem);B(.2,.10,.018,0,-.015,.05,paint,emblem);}
  else {S(.19,.16,.04,-.05,0,0,cream,emblem);R([.11,0,0],[.40,.06,0],.025,cream,emblem);}
  if(shop==='primeur'){crate(-.6,.58,.13,1.3,.4);for(let i=0;i<10;i++)S(.07,.07,.07,-1.1+(i%5)*.24,.85,.02+Math.floor(i/5)*.22,i%2?red:green);}
  else if(shop==='boulangerie'){for(let i=0;i<5;i++)loaf(-1.15+i*.26,.60,.14);}
  else if(shop==='poissonnerie'){B(1.35,.04,.40,-.6,.6,.16,cream);for(let i=0;i<3;i++)S(.16,.05,.07,-1+i*.38,.68,.16,steel);}
  else if(shop==='boucherie'){for(let i=0;i<4;i++)S(.14,.035,.10,-1.1+i*.33,.62,.16,red);}
  else if(shop==='epicerie'){for(let i=0;i<5;i++)bottle(-1.13+i*.26,.59,.16);}
  else {for(let i=0;i<4;i++){R([-1.1+i*.31,.62,.15],[-1.1+i*.31,.94,.15],.012,wood);C(.07,.035,-1.1+i*.31,.95,.15,steel);}}
 }
 else if(k==='poubelle-rue'){C(.19,.75,0,.40,0,dark);for(let i=0;i<16;i++){const a=i*Math.PI/8;R([Math.cos(a)*.21,.1,Math.sin(a)*.21],[Math.cos(a)*.21,.76,Math.sin(a)*.21],.013,wood);}C(.23,.05,0,.82,0,paint);}
 else if(k==='velo'){
  for(const x of [-.58,.58]){ring(.32,.026,x,.34,0,dark);ring(.27,.008,x,.34,0,steel);for(let i=0;i<12;i++){const a=i*Math.PI/6;R([x,.34,0],[x+Math.cos(a)*.29,.34+Math.sin(a)*.29,0],.003,steel);}}
  for(const [a,b] of [[[-.58,.34,0],[-.12,.75,0]],[[-.12,.75,0],[.05,.34,0]],[[.05,.34,0],[-.58,.34,0]],[[-.12,.75,0],[.43,.78,0]],[[.43,.78,0],[.05,.34,0]],[[.43,.78,0],[.58,.34,0]]])R(a,b,.024,paint);
  R([-.12,.75,0],[-.16,.92,0],.016,steel);B(.25,.05,.14,-.16,.93,0,dark);R([.43,.78,0],[.4,1.02,0],.016,steel);R([.4,1.02,-.25],[.4,1.02,.25],.019,dark);R([0,.34,-.1],[0,.34,.1],.012,steel);for(const z of [-.12,.12])B(.1,.025,.06,0,.34,z,dark);R([-.1,.35,0],[-.23,0,.22],.012,steel);
 }
 else if(k==='camion'){B(2.0,2.25,3.0,0,1.60,-.9,cream);B(2.0,1.85,1.65,0,1.15,1.45,paint);B(1.8,.62,.025,0,1.76,2.29,glass);for(const x of [-1.01,1.01]){B(.015,.6,.75,x,1.72,1.57,glass);for(const z of [-1.9,1.5]){const o=C(.35,.20,x,.35,z,dark);o.rotation.z=Math.PI/2;const hub=C(.17,.21,x,.35,z,steel);hub.rotation.z=Math.PI/2;}}B(2.1,.18,.18,0,.65,2.3,dark);for(const x of [-.72,.72])B(.26,.18,.025,x,.99,2.30,cream);B(.8,.33,.025,0,1.02,2.3,dark);}
 else if(k==='cagette-legumes'){crate(0,0,0);for(let i=0;i<12;i++){const x=-.21+(i%4)*.14,z=-.13+Math.floor(i/4)*.13;if(i%4===0){const q=mesh(new T.ConeGeometry(.035,.17,12),mat('#d7953f'));q.rotation.z=1.25;q.position.set(x,.22,z);}else if(i%4===1)S(.033,.035,.085,x,.22,z,green);else S(.055,.05,.055,x,.22,z,i%3?green:red);}}
 else if(k==='farine'){for(const x of [-.12,.12]){B(.23,.35,.30,x,.175,0,cream);B(.20,.05,.27,x,.37,0,wood);B(.13,.11,.008,x,.20,.155,paint);}}
 else if(k==='huile-bouteilles'){for(const x of [-.06,.06])bottle(x,0,0);}
 else if(k==='conserves'){for(let i=0;i<4;i++){const x=(i%2)*.15,z=Math.floor(i/2)*.12;C(.065,.20,x,.10,z,paint);for(const y of [.008,.195])C(.066,.008,x,y,z,steel);B(.08,.09,.008,x,.10,z+.065,cream);}}
 else if(k==='viande-filmee'){B(.32,.018,.22,0,.009,0,cream);S(.13,.014,.08,0,.03,0,red);B(.30,.003,.20,0,.047,0,glass);for(const x of [-.04,.02])B(.008,.003,.12,x,.045,0,cream).rotation.y=.3;}
 else if(k==='poissons-glace'){crate(0,0,0,.6,.4);for(let i=0;i<24;i++)B(.06,.035,.05,-.24+(i%6)*.095,.10,-.14+Math.floor(i/6)*.09,glass);for(const z of [-.1,.1]){S(.20,.035,.06,0,.14,z,steel);const sh=new T.Shape();sh.moveTo(-.14,0);sh.lineTo(-.27,-.06);sh.lineTo(-.27,.06);sh.closePath();const q=mesh(new T.ExtrudeGeometry(sh,{depth:.01,bevelEnabled:false}),steel);q.rotation.x=-Math.PI/2;q.position.set(0,.14,z);S(.007,.005,.007,.13,.17,z+.025,dark);}}
 else if(k==='oeufs'){B(.30,.018,.25,0,.009,0,wood);for(let i=0;i<12;i++)S(.028,.039,.028,-.11+(i%4)*.073,.052,-.08+Math.floor(i/4)*.08,cream);}
 else if(k==='pains'){for(let i=0;i<4;i++)loaf(-.22+i*.14,0,0);}
 else if(k==='fromages'){C(.10,.08,-.06,.04,0,cream);C(.09,.04,-.06,.09,0,mat('#d8ad41'));B(.14,.12,.18,.10,.06,.02,mat('#e3c36f'));for(let i=0;i<3;i++)S(.013,.013,.003,.07+i*.025,.05+(i%2)*.035,.112,bread);}
 else if(k==='laitiers'){B(.12,.21,.10,-.10,.105,0,cream);const roof=B(.12,.065,.09,-.10,.235,0,paint);roof.rotation.z=.2;for(const x of [.05,.17]){C(.045,.09,x,.045,.04,cream);C(.05,.008,x,.094,.04,paint);}}
 else if(k==='sac-isotherme'||k==='glaciere'){B(w,h*.85,d,0,h*.425,0,paint);if(k==='sac-isotherme'){B(w*.97,.014,d*.98,0,h*.87,0,dark);for(const x of [-w*.30,w*.30])B(.025,h*.83,.012,x,h*.43,d/2,cream);}else B(w*1.03,h*.12,d*1.02,0,h*.90,0,cream);for(const x of [-w*.35,w*.35])path([[x,h*.8,-d*.3],[x,h*1.13,0],[x,h*.8,d*.3]],.012,dark);}
 else throw Error('Modèle du lot 2 absent : '+k);
 const fit=fitted(g,s.size);fit.name=s.name;Object.assign(fit.userData,{catalogueId:s.id,kind:k,placement:s.placement,defaultY:s.defaultY,indicatif:true});
 if(g.userData.revelerFond)fit.userData.revelerFond=g.userData.revelerFond;
 if(g.userData.porte){fit.userData.porte=g.userData.porte;fit.userData.reglerPorte=ouverte=>{g.userData.porte.rotation.y=ouverte?-Math.PI*.65:0;};}
 return fit;
}
