import {T,outils} from './commun.mjs';
export function equipements(g,s){
 const A=outils(g,s),{w,h,d,mat,box:B,cyl:C,ell:S,rod:R,ring,path,lathe,group,mesh,steel,dark,wood,cream,paint,green,red,gold,glass,feet,wheel,wheels,handle,tray,plate,cup,bottle,crate,leaf,flowers,cabinet,screen}=A,k=s.kind;
 const knobs=(y=.9,z=d/2+.02,n=3)=>{for(let i=0;i<n;i++){C(.023,.018,-w*.3+i*w*.6/Math.max(1,n-1),y,z,dark).rotation.x=Math.PI/2;}};
 const grill=(ww,dd,y,x=0,z=0)=>{for(let a=-ww/2;a<ww/2;a+=.045)B(.007,.009,dd,x+a,y,z,steel);};
 const door=(x,y,ww,hh,z=d/2+.015)=>{B(ww,hh,.018,x,y,z,steel);handle(x,y+hh*.30,z+.035,ww*.65);};
 const metalcart=(top=h-.15)=>{wheels();for(const x of [-w*.42,w*.42])for(const z of [-d*.4,d*.4])R([x,.08,z],[x,top,z],.02,steel);for(const y of [.15,top])B(w,.025,d,0,y,0,steel);};
 const faucet=(x=0,y=.85,z=-d*.35)=>{path([[x,y,z],[x,y+.24,z],[x,y+.27,z+.14],[x,y+.19,z+.16]],.014,steel);};
 const cross=(x,y,z,size=.12,mt=cream,p=g)=>{B(size,size*.28,.009,x,y,z,mt,p);B(size*.28,size,.009,x,y,z,mt,p);};
 if(k==='salamandre'){B(w,.035,d,0,.0175,0,steel);for(const x of [-w*.47,w*.47])B(.045,h,d,x,h/2,0,steel);B(w,.08,d,0,h-.04,0,steel);B(w,.32,.035,0,h*.6,-d*.46,steel);grill(w*.85,d*.78,h*.20);for(let x=-w*.36;x<w*.4;x+=w*.18)R([x,h-.10,-d*.35],[x,h-.10,d*.35],.012,red);knobs(h-.04,d/2+.01,2);}
 else if(k==='four-pizza'){feet(w*.83,d*.78,h*.42);B(w,h*.55,d,0,h*.705,0,cream);B(w*.77,h*.24,.03,0,h*.64,d/2+.01,dark);B(w*.82,.05,d*.75,0,h*.50,d*.2,wood);B(w,.055,d,0,h*.43,0,dark);knobs(h*.88,d/2+.02,2);C(.11,.35,0,h*.98,-d*.25,dark);}
 else if(k==='cuiseur-vapeur'){cabinet(w,h,d,steel,1);B(w*.7,h*.6,.02,-w*.07,h*.49,d/2+.03,dark);for(let i=0;i<4;i++){B(w*.6,.008,.015,-w*.07,h*.26+i*h*.11,d/2+.05,steel);}screen(w*.11,h*.16,w*.39,h*.78,d/2+.05);}
 else if(k==='sauteuse-basculante'){
  for(const x of [-w*.43,w*.43]){B(.16,.12,d*.8,x,.06,0,steel);B(.10,h*.75,.10,x,h*.43,0,steel);}
  const q=group('cuve-basculante',0,h*.72,0);tray(w*.74,h*.25,d*.80,0,-h*.20,0,steel,q);q.rotation.x=-.14;R([-w*.47,h*.75,0],[w*.47,h*.75,0],.035,steel);ring(.12,.014,w*.5,h*.60,d*.20,dark).rotation.y=Math.PI/2;B(w*.75,.04,d*.83,0,h*.98,-d*.02,steel).rotation.x=-.22;knobs(h*.4,d*.4,2);
 }
 else if(k==='marmite-pro'){feet(w*.7,d*.65,h*.2);lathe([[0,0],[w*.40,0],[w*.43,h*.68],[w*.40,h*.7],[w*.37,.03],[0,.03]],steel,0,h*.18,0);C(w*.43,.045,0,h*.9,0,steel);S(.035,.025,.035,0,h*.94,0,dark);for(const x of [-w*.43,w*.43])handle(x,h*.75,0,.17,dark);R([0,h*.3,d*.4],[0,h*.3,d*.57],.023,steel);C(.04,.04,0,h*.34,d*.54,dark);knobs(h*.20,d*.43,2);}
 else if(k==='induction'){B(w,h,d,0,h/2,0,dark);for(const x of [-w*.25,w*.25]){const r=ring(w*.16,.004,x,h+.002,0,cream);r.rotation.x=Math.PI/2;}for(let i=0;i<4;i++)B(.02,.002,.006,-.08+i*.05,h+.002,d*.38,red);}
 else if(k==='wok'){lathe([[0,0],[.055,0],[.19,.13],[.19,.145],[.18,.145],[.06,.02],[0,.02]],dark);R([.17,.11,0],[.46,.17,0],.018,wood);handle(-.19,.12,0,.1,steel);}
 else if(k==='rotissoire'){B(w,h,.04,0,h/2,-d/2,steel);for(const x of [-w/2,w/2])B(.045,h,d,x,h/2,0,steel);for(const y of [.04,h-.04])B(w,.08,d,0,y,0,steel);handle(w*.38,h*.55,d/2+.05,.05);B(w*.8,h*.68,.02,0,h*.53,d/2+.03,glass);for(let i=0;i<4;i++){const y=h*.25+i*h*.17;R([-w*.43,y,0],[w*.43,y,0],.016,steel);for(const x of [-w*.22,w*.18]){S(.11,.08,.08,x,y,0,gold);S(.055,.05,.05,x+.08,y-.04,.04,gold);}}knobs(h*.92,d/2+.025,3);}
 else if(k==='saladette'||k==='tour-patissiere'){
  feet(w*.85,d*.75,.12);cabinet(w,h*.78,d,steel,k==='saladette'?2:3,.09);B(w,.05,d,0,h*.85,0,wood);B(w,h*.15,.06,0,h*.93,-d*.46,steel);
  if(k==='saladette')for(let i=0;i<4;i++){const x=-w*.36+i*w*.24;tray(w*.22,.08,d*.55,x,h*.85,0);for(let j=0;j<4;j++)S(.04,.025,.035,x+(j%2-.5)*.07,h*.93,Math.floor(j/2)*.08-.04,j%2?red:green);}
  else for(let i=0;i<3;i++){B(w*.30,h*.63,.018,-w*.34+i*w*.34,h*.44,d/2+.015,steel);handle(-w*.34+i*w*.34,h*.68,d/2+.05,w*.22);}
 }
 else if(k==='mixeur-support'){B(w,.035,d,0,.0175,0,dark);R([0,.02,-d*.25],[0,h*.85,-d*.25],.018,steel);B(.18,.05,.15,0,h*.68,0,paint);C(.045,h*.26,0,h*.82,.025,paint,.045);C(.016,h*.50,0,h*.42,.025,steel);lathe([[.03,0],[.055,.03],[.05,.08],[.025,.10]],steel,0,h*.10,.025);}
 else if(k==='essoreuse'){lathe([[0,0],[w*.40,0],[w*.47,h*.70],[w*.43,h*.72],[w*.38,.025],[0,.025]],paint);C(w*.48,.035,0,h*.75,0,cream);R([0,h*.77,0],[0,h*.88,0],.012,steel);R([0,h*.88,0],[w*.25,h*.88,0],.015,steel);C(.025,h*.12,w*.25,h*.92,0,dark);}
 else if(k==='sonde-support'){B(w,.025,d,0,.0125,0,dark);const p=group('lecteur',0,h*.60,0);p.rotation.x=-.2;B(w*.7,h*.45,.035,0,0,0,cream,p);B(w*.55,h*.20,.008,0,.015,.022,paint,p);R([w*.36,.02,0],[w*.36,h*.95,0],.004,steel);path([[.03,.12,.02],[.10,.05,.05],[.06,.03,.07],[w*.36,.10,0]],.004,dark);}
 else if(k==='film-papier'){B(w,.04,d,0,.02,0,cream);for(const z of [-d*.22,d*.24]){const a=C(.045,w*.88,0,h*.52,z,z<0?cream:glass);a.rotation.z=Math.PI/2;}B(w*.95,.025,.025,0,h*.35,d*.45,steel);for(const x of [-w*.46,w*.46])B(.025,h,d,x,h/2,0,paint);}
 else if(k==='chariot-thermique'){wheels();cabinet(w,h-.14,d,steel,1,.12);for(const x of [-w*.4,w*.4])B(.025,h*.85,.04,x,h*.5,d/2+.06,paint);screen(.15,.06,0,h*.87,d/2+.06);for(let i=0;i<5;i++)B(w*.55,.008,.008,0,.24+i*.035,d/2+.04,dark);B(.15,.04,.008,0,h*.76,d/2+.045,s.id.includes('chaud')?red:mat('#628eaa'));}
 else if(k==='gn-garni'){tray(w,h,d);for(let i=0;i<24;i++){const x=-w*.40+(i%6)*w*.16,z=-d*.32+Math.floor(i/6)*d*.21;if(s.id.includes('legumes'))S(.033,.023,.025,x,h*.63,z,i%3?green:red);else {const q=S(.027,.009,.014,x,h*.6+(i%2)*.008,z,cream);q.rotation.y=i;}}}
 else if(k==='bacs-couvercles'){for(let i=0;i<3;i++){const x=(i-1)*w*.30;B(w*.28,h*.7,d*.8,x,h*.35,0,cream);B(w*.30,.025,d*.84,x,h*.75,0,mat(['#447c9b','#ac4b44','#d8ad41'][i]));handle(x,h*.78,0,.1,dark);}}
 else if(k==='lave-mains'){const yy=h*.60;tray(w,.12,d,0,yy,0);faucet(0,yy+.10,-d*.32);if(s.id.includes('pedale')){feet(w*.80,d*.75,yy);B(.18,.025,.10,0,.045,d*.35,dark);R([0,.05,d*.3],[0,yy,0],.008,steel);}else B(w*.75,.20,.035,0,yy*.5,d*.45,dark);}
 else if(k==='gel'){B(w,h,d,0,h/2,0,cream);B(w*.8,h*.55,.018,0,h*.5,d/2+.012,paint);R([0,.02,0],[0,.005,d*.55],.012,dark);B(w*.9,.025,d*.45,0,h+.012,0,dark);}
 else if(k==='hotte-ilot'){B(w,h*.4,d,0,h*.22,0,steel);B(w*.35,h*.60,d*.4,0,h*.7,0,steel);for(let i=0;i<8;i++){const q=B(w*.10,.018,d*.85,-w*.4+i*w*.115,.015,0,dark);q.rotation.z=.2;}for(const x of [-w*.35,w*.35])B(.08,.012,.12,x,.005,d*.32,cream);}
 else if(k==='self-module'){
  B(w,.78,d,0,.42,0,paint);B(w,.045,d+.025,0,.835,0,steel);for(const x of [-w*.44,w*.44])R([x,.85,-d*.35],[x,1.32,-d*.35],.018,steel);B(w,.02,d*.6,0,1.33,0,glass);B(w,.22,.012,0,1.2,d*.15,glass);
  const m=s.module;
  if(['entrees','chaud','desserts'].includes(m)){for(const x of [-.32,0,.32]){tray(.29,.07,.45,x,.86,0);for(let i=0;i<5;i++)S(.035,.02,.025,x+(i%2-.5)*.09,.94,-.13+i*.06,m==='chaud'?gold:m==='entrees'?green:cream);}}
  else if(m==='pain'){crate(0,.86,0,.85,.5);for(let i=0;i<7;i++)S(.045,.035,.15,-.32+i*.105,1.08,0,gold);}
  else if(m==='plateaux')for(let i=0;i<7;i++){B(.53,.012,.38,0,.87+i*.018,0,cream);B(.53,.02,.012,0,.88+i*.018,.19,paint);}
  else if(m==='couverts'){for(const x of [-.35,0,.35]){lathe([[0,0],[.08,0],[.09,.17],[.08,.17],[.065,.01],[0,.01]],steel,x,.86,0);for(let i=0;i<6;i++)R([x-.04+i*.016,.9,0],[x-.04+i*.016,1.12,0],.004,steel);}}
  else {B(.3,.34,.25,0,1.03,-.12,steel);for(const x of [-.07,.07])R([x,1.1,.02],[x,1.04,.10],.012,steel);cup(.30,.87,.10);}
  // La rampe est intégrée à tous les modules, à un axe commun.
  for(const z of [d*.56,d*.70,d*.84])R([-w/2,.83,z],[w/2,.83,z],.012,steel);
  for(const x of [-w*.43,w*.43])R([x,.4,d*.35],[x,.83,d*.82],.014,steel);
  g.userData.raccords={gauche:[-w/2,0,0],droite:[w/2,0,0],plateauY:.8575};
 }
 else if(k==='rampe-angle'){for(let i=0;i<4;i++){const r=.32+i*.065;path([[0,.83,-r],[r*.7,.83,-r*.7],[r,.83,0]],.012,steel);}for(const p of [[0,0,-.515],[.515,0,0]])R([p[0],.02,p[2]],[p[0],.83,p[2]],.025,steel);}
 else if(k==='distributeur-plateaux'){cabinet(w,h*.82,d,steel,1);tray(w,.08,d,0,h*.83,0);for(let i=0;i<6;i++)B(w*.87,.01,d*.87,0,h*.85+i*.014,0,paint);}
 else if(k==='fruits-self'){feet(w*.75,d*.65,.95);for(let i=0;i<3;i++){const yy=.35+i*.36;tray(w,.08,d,0,yy,0,wood);for(let j=0;j<10;j++)S(.047,.045,.045,-w*.36+(j%5)*w*.18,yy+.11,-d*.2+Math.floor(j/5)*d*.4,i%2?red:gold);}}
 else if(k==='borne'){B(w,.055,d,0,.0275,0,dark);B(w*.30,h*.70,d*.28,0,h*.38,0,steel);const p=group('terminal',0,h*.85,0);p.rotation.x=-.3;B(w*.9,h*.25,d*.25,0,0,0,paint,p);B(w*.75,h*.18,.015,0,.01,d*.14,dark,p);B(.10,.04,.08,w*.34,h*.63,.10,dark);}
 else if(k==='retour-plateaux'){feet(w*.85,d*.75,.9);B(w,.16,d,0,.82,0,steel);B(w*.92,.012,d*.75,0,.91,0,dark);for(let x=-w*.44;x<w*.45;x+=.12)B(.008,.003,d*.70,x,.918,0,mat('#647773'));for(const x of [-w*.47,w*.47]){B(.035,.32,d,x,1.05,0,steel);}B(.53,.012,.38,-.3,.94,0,paint);plate(-.3,.96,0);}
 else if(k==='tri-salle'){B(w,h*.85,d,0,h*.425,0,wood);B(w,.045,d,0,h*.88,0,steel);for(let i=0;i<3;i++){const x=-w*.32+i*w*.32;C(w*.10,.012,x,h*.909,0,dark);B(w*.27,h*.64,.018,x,h*.42,d/2+.012,paint);handle(x,h*.70,d/2+.045,.10);}}
 else if(k==='panneau'||k==='planning'){B(w,h,d,0,h/2,0,paint);B(w-.04,h-.04,.005,0,h/2,d/2+.004,cream);if(k==='planning'){for(let i=1;i<6;i++)B(.004,h-.05,.002,-w/2+i*w/6,h/2,d/2+.008,dark);for(let i=1;i<5;i++)B(w-.05,.004,.002,0,i*h/5,d/2+.008,dark);}}
 else if(k==='tunnel'){B(w,h,d,0,h/2,0,steel);for(const x of [-w/2,w/2]){B(.025,h*.60,d*.85,x,h*.44,0,dark);for(let z=-d*.35;z<d*.36;z+=.10)B(.03,h*.55,.06,x,h*.43,z,paint);}B(w,.08,d,0,h*.17,0,steel);B(w*.85,.025,d*.76,0,h*.27,0,dark);screen(.25,.15,w*.25,h*.83,d/2+.03);knobs(h*.85,d/2+.03,2);}
 else if(k==='table-rouleaux'){feet(w*.85,d*.76,h-.04);B(w,.06,.035,0,h-.03,-d*.48,steel);B(w,.06,.035,0,h-.03,d*.48,steel);for(let x=-w*.44;x<w*.46;x+=.09){const q=C(.027,d*.90,x,h-.035,0,steel);q.rotation.x=Math.PI/2;}}
 else if(k==='lave-batterie'){cabinet(w,h,d,steel,1);B(w*.80,h*.60,.02,0,h*.47,d/2+.03,dark);B(w*.75,h*.55,.018,0,h*.47,d/2+.047,glass);knobs(h*.89,d/2+.04,3);}
 else if(k.startsWith('panier-')){
  tray(w,.10,d,0,0,0,paint);for(let x=-w*.45;x<w*.46;x+=.06)B(.01,.012,d*.9,x,.025,0,paint);for(let z=-d*.45;z<d*.46;z+=.06)B(w*.9,.012,.01,0,.028,z,paint);
  if(k==='panier-assiettes')for(let i=0;i<7;i++){const q=group('assiette-lavage',-.20+i*.065,.12,0);plate(0,0,0,.12,cream,q);q.rotation.z=Math.PI/2;}
  else if(k==='panier-verres')for(let i=0;i<16;i++){const x=-w*.36+(i%4)*w*.24,z=-d*.36+Math.floor(i/4)*d*.24;cup(x,.035,z,.15);B(.008,.19,.008,x+.055,.105,z+.055,paint);}
  else for(let i=0;i<6;i++){const x=-.12+(i%3)*.12,z=-.07+Math.floor(i/3)*.14;lathe([[0,0],[.045,0],[.05,.15],[.043,.15],[.035,.01],[0,.01]],paint,x,.03,z);for(let j=0;j<4;j++)R([x-.02+j*.015,.04,z],[x-.02+j*.015,.23,z],.003,steel);}
 }
 else if(k==='chariot-paniers'){metalcart(h);for(const y of [.18,.47,.76])tray(w*.9,.09,d*.9,0,y,0,paint);}
 else if(k==='douchette'){C(.045,.04,0,.02,0,steel);path([[0,0,0],[0,h*.85,0],[.1,h,.03],[.12,h*.75,d*.3]],.012,steel);for(let i=0;i<13;i++)ring(.045,.005,0,h*.35+i*h*.035,0,steel).rotation.x=Math.PI/2;R([.12,h*.76,d*.3],[.12,h*.58,d*.32],.022,dark);}
 else if(k==='bac-trempage')tray(w,h,d);
 else if(k==='produits-pictos'){B(w,h*.5,.04,0,h*.74,-d*.4,cream);for(const x of [-w*.25,w*.25]){B(w*.35,h*.55,d*.65,x,h*.28,0,paint);B(.09,.13,.01,x,h*.31,d*.36,cream);const q=B(.065,.065,.006,x,h*.32,d*.37,red);q.rotation.z=Math.PI/4;const q2=B(.047,.047,.006,x,h*.32,d*.378,cream);q2.rotation.z=Math.PI/4;R([x,h*.34,d*.387],[x,h*.30,d*.387],.004,dark);S(.004,.004,.003,x,h*.28,d*.387,dark);path([[x,h*.5,0],[x,h*.85,0],[0,h*.9,-.05]],.008,dark);}g.userData.illustratif='Pictogramme stylisé ; remplacer par les étiquettes réelles pour une activité réglementaire.';}
 else if(k==='armoire-entretien'){cabinet(w,h,d,paint,2);for(let i=0;i<4;i++)B(w*.32,.008,.008,0,.25+i*.06,d/2+.04,dark);C(.02,.008,.07,h*.52,d/2+.05,dark).rotation.x=Math.PI/2;}
 else if(k==='seau-roulettes'){wheels(w*.72,d*.72);lathe([[0,0],[w*.34,0],[w*.43,h*.7],[w*.38,h*.7],[w*.29,.025],[0,.025]],paint,0,.12,0);tray(w*.42,.12,d*.5,w*.22,h*.7,0,cream);ring(w*.35,.012,0,h*.85,0,steel).rotation.y=Math.PI/2;}
 else if(k==='conteneur'){for(const x of [-w*.36,w*.36])wheel(x,.10,-d*.35,.10);B(w*.85,h*.81,d*.83,0,h*.46,0,paint);B(w,.055,d,0,h*.9,0,dark);handle(0,h*.94,-d*.4,w*.65,steel);B(w*.47,h*.22,.015,0,h*.58,d*.423,cream);for(const x of [-w*.26,w*.26])B(.025,h*.5,.018,x,h*.4,d*.43,dark);}
 else if(k==='abri-dechets'){for(const x of [-w*.48,w*.48])for(const z of [-d*.45,d*.45])R([x,0,z],[x,h,z],.035,steel);B(w,.08,d,0,h,0,paint);for(let y=.12;y<h*.85;y+=.16){B(w,.07,.025,0,y,-d*.46,wood);for(const x of [-w*.48,w*.48])B(.025,.07,d,x,y,0,wood);}}
 else if(k==='compacteur'){cabinet(w,h,d,paint,1);B(w*.75,h*.28,.02,0,h*.68,d/2+.04,dark);B(w*.78,h*.26,.035,0,h*.69,d/2+.06,steel);handle(0,h*.70,d/2+.1,w*.5);B(.15,.25,.04,w*.34,h*.4,d/2+.07,dark);C(.025,.025,w*.34,h*.47,d/2+.10,red).rotation.x=Math.PI/2;}
 else if(k==='pharmacie-ouverte'){B(w,h,.04,0,h/2,-d*.3,cream);for(const x of [-w/2,w/2])B(.025,h,d*.5,x,h/2,-d*.1,cream);for(const yy of [.02,h*.45,h*.95])B(w,.025,d*.5,0,yy,-d*.1,cream);for(let i=0;i<5;i++){B(.07,.12,.06,-w*.35+i*w*.17,.09,-.02,i%2?cream:paint);cross(-w*.35+i*w*.17,.09,.015,.04,green);}const p=group('porte',-w/2,0,d*.15);B(w*.95,h*.93,.025,w*.475,h*.49,0,cream,p);cross(w*.48,h*.5,.018,.20,green,p);p.rotation.y=-1.2;}
 else if(k==='trousse'){B(w,h*.84,d,0,h*.42,0,paint);handle(0,h*.91,0,w*.35,dark);cross(0,h*.45,d/2+.008,w*.35);}
 else if(k==='dae'){B(w,h,.025,0,h/2,-d/2,cream);for(const x of [-w/2,w/2])B(.025,h,d,x,h/2,0,cream);for(const y of [.025,h-.025])B(w,.05,d,0,y,0,cream);B(w*.70,h*.65,.02,0,h*.50,d/2+.03,glass);B(w*.50,h*.42,.08,0,h*.45,d*.2,green);cross(0,h*.45,d*.42,w*.25);B(w*.9,h*.12,.02,0,h*.89,d/2+.04,green);}
 else if(k.startsWith('extincteur-')){const co=k==='extincteur-co2';lathe([[0,0],[.08,0],[.10,.04],[.10,h*.68],[.07,h*.77],[.02,h*.81],[0,h*.81]],red);B(.11,.025,.035,0,h*.86,0,dark);R([-.04,h*.9,0],[.07,h*.88,0],.008,steel);path([[.045,h*.82,0],[.13,h*.78,0],[.12,h*.36,.04]],.009,dark);if(co){const q=C(.05,.17,.12,h*.30,.04,dark,.015);q.rotation.z=-.2;}else R([.12,h*.36,.04],[.12,h*.22,.04],.012,steel);B(.09,h*.30,.005,0,h*.40,.10,cream);}
 else if(k==='detecteur'){C(w/2,h*.75,0,h*.375,0,cream);C(w*.40,h*.25,0,h*.875,0,cream);for(let i=0;i<8;i++){const a=i*Math.PI/4;B(.012,h*.25,.008,Math.cos(a)*w*.42,h*.55,Math.sin(a)*w*.42,dark);}S(.003,.002,.003,.02,h,.015,red);}
 else if(k==='tapis-antiderapant'){for(let x=-w/2;x<w/2;x+=.05)B(.027,h,d,x+.0135,h/2,0,dark);for(let z=-d/2;z<d/2;z+=.05)B(w,h,.024,0,h/2,z+.012,dark);}
 else if(k==='rampe-acces'){const sh=new T.Shape([new T.Vector2(-d/2,0),new T.Vector2(d/2,0),new T.Vector2(d/2,.2),new T.Vector2(-d/2,.025)]);const q=mesh(new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false}),steel);q.rotation.y=Math.PI/2;q.position.x=-w/2;for(const x of [-w*.48,w*.48]){for(const t of [-1,1])R([x,.05,t*d*.46],[x,1+t*.1,t*d*.46],.025,steel);R([x,.9,-d*.46],[x,1.1,d*.46],.025,steel);R([x,.5,-d*.46],[x,.7,d*.46],.02,steel);}}
 else if(k==='main-courante'){R([-w/2,h*.65,d*.4],[w/2,h*.65,d*.4],.022,wood);for(const x of [-w*.36,w*.36]){R([x,0,0],[x,h*.65,d*.4],.01,steel);C(.035,.012,x,.03,0,steel).rotation.x=Math.PI/2;}}
 else if(k==='porte-coupe-feu'){B(w,h,.10,0,h/2,0,paint);for(const x of [-w*.48,w*.48])B(.035,h,.13,x,h/2,0,dark);B(w,.035,.13,0,h,0,dark);B(w*.7,.04,.045,0,h*.48,.09,steel);B(.22,.06,.06,w*.2,h*.94,.08,steel);R([w*.1,h*.94,.1],[-w*.1,h*.98,.1],.008,steel);}
 else if(k==='escabeau-plateforme'){for(const x of [-w*.42,w*.42]){R([x,.02,d*.45],[x,h*.58,-d*.18],.025,steel);R([x,.02,-d*.45],[x,h*.58,-d*.18],.025,steel);R([x,h*.58,-d*.2],[x,h,-d*.2],.02,steel);}for(let i=0;i<4;i++)B(w*.85,.03,.20,0,.12+i*h*.15,d*.36-i*d*.17,steel);B(w*.90,.04,d*.6,0,h*.6,-d*.15,dark);R([-w*.42,h,-d*.2],[w*.42,h,-d*.2],.02,steel);}
 else if(k==='assis-debout'){C(w*.48,.04,0,.02,0,dark);C(.03,h*.77,0,h*.42,0,steel);const a=S(w*.45,.055,d*.42,0,h*.94,0,paint);a.rotation.x=.12;ring(.18,.012,0,h*.30,0,steel).rotation.x=Math.PI/2;}
 else if(k==='epi-presentoir'){B(w,.06,d,0,.03,0,wood);for(const x of [-w*.44,w*.44])R([x,.04,0],[x,h,0],.025,steel);B(w,h,.035,0,h/2,-d*.35,paint);R([-w*.44,h*.9,0],[w*.44,h*.9,0],.02,steel);const apron=B(.42,.65,.025,-.22,.95,.03,cream);B(.24,.22,.025,-.22,1.35,.03,cream);for(const x of [.20,.36]){B(.08,.20,.03,x,.75,.03,gold);for(let j=0;j<4;j++)B(.012,.07,.025,x-.029+j*.019,.88,.03,gold);}for(const x of [.18,.33])ring(.055,.006,x,1.35,.035,glass);R([.23,1.35,.035],[.28,1.35,.035],.005,dark);for(const x of [-.15,.12]){B(.16,.10,.28,x,.14,.06,dark);B(.14,.16,.12,x,.25,-.01,dark);}}
 else if(k==='casier'){const n=s.id.endsWith('-1')?1:2;cabinet(w,h,d,paint,n);for(let i=0;i<n;i++){const x=-w/2+(i+.5)*w/n;for(const y of [h*.15,h*.85])for(let j=0;j<3;j++)B(w/n*.55,.008,.004,x,y+j*.025,d/2+.045,dark);}}
 else if(k==='bureau'){feet(w*.85,d*.75,.72,dark);B(w,.045,d,0,.7275,0,wood);B(w*.25,.45,d*.8,-w*.33,.46,0,paint);for(let j=0;j<3;j++){B(w*.23,.13,.018,-w*.33,.34+j*.14,d*.41,paint);handle(-w*.33,.34+j*.14,d*.43,.11);}B(.24,.02,.16,.15,.76,-.07,dark);R([.15,.76,-.1],[.15,1,-.1],.02,steel);screen(.5,.32,.15,1.07,-.10);B(.43,.025,.15,.10,.77,.20,dark);for(let i=0;i<20;i++)B(.018,.006,.02,-.08+(i%10)*.038,.785,.16+Math.floor(i/10)*.035,cream);}
 else if(k==='classeur'){cabinet(w,h,d,paint,1);for(let i=0;i<4;i++){B(w*.92,h*.23,.02,0,h*.13+i*h*.245,d/2+.025,paint);handle(0,h*.13+i*h*.245,d/2+.06,w*.4);B(.12,.04,.008,0,h*.18+i*h*.245,d/2+.05,cream);}}
 else if(k==='imprimante'){B(w,h*.7,d,0,h*.35,0,cream);B(w*.8,.02,d*.45,0,h*.72,0,dark);B(w*.65,.012,d*.55,0,h*.77,-d*.12,cream);B(w*.8,.07,.04,0,h*.27,d/2,dark);B(w*.65,.015,d*.35,0,h*.22,d*.55,cream);B(.09,.04,.015,w*.30,h*.58,d/2+.01,paint);}
 else return false;
 return true;
}
