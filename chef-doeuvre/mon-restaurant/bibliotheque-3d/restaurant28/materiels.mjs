import {T,atelier,C} from './volumes.mjs';
import {textureSGH} from './sgh-textures.mjs';
// Tous les équipements ci-dessous sont des volumes statiques de conception.
export function creerMateriel(s){
 const a=atelier(),{g,box:B,cyl:Y,ball:S,rod:R,tube:P,ring:O,vessel:V,text:L,legs,wheel:W,lathe:LA,mat,mesh}=a;
 const [w,h,d]=s.conception,k=s.kind,key=s.key;
 const screen=(ww,hh,x,y,z,txt='DEMO')=>{B(ww,hh,.006,x,y,z,'dark');L(txt,ww*.9,hh*.55,x,y,z+.004);};
 const handle=(x,y,z,ww=.15)=>P([[x-ww/2,y,z],[x-ww/2,y,z+.025],[x+ww/2,y,z+.025],[x+ww/2,y,z]],.007);
 const feet=(ww=w,dd=d,hh=.12)=>{for(const x of [-ww*.42,ww*.42])for(const z of [-dd*.4,dd*.4])B(.04,hh,.04,x,hh/2,z);};
 const wheels=()=>{for(const x of [-w*.42,w*.42])for(const z of [-d*.4,d*.4])W(x,.07,z,.07);};
 const roundBowl=(r=.15,hh=.10,c='steel')=>LA([[0,0],[r*.3,0],[r,.8*hh],[r,hh],[r-.006,hh],[r*.3,.009],[0,.009]],c);
 const heating=()=>{feet(w,d,.05);B(w,h-.05,d,0,(h+.05)/2,0);B(w*.93,.02,d*.86,0,h,0,'dark');for(const x of [-w*.25,w*.25]){const n=Y(.025,.025,x,h*.55,d/2+.014,'dark');n.rotation.x=Math.PI/2;}};
 const cart=()=>{wheels();for(const x of [-w*.43,w*.43])for(const z of [-d*.4,d*.4])R([x,.07,z],[x,h*.81,z],.02);for(const y of [.18,h*.70])B(w,.025,d,0,y,0);P([[-w/2,h*.75,-d*.4],[-w/2,h*.90,-d*.4],[w/2,h*.90,-d*.4],[w/2,h*.75,-d*.4]],.02);};
 if(k==='lavabo'){
  // Cuve creuse à fond et rebord, robinet à détecteur (sans levier).
  const bowl=LA([[.03,.005],[.11,.005],[.30,.09],[.325,.13],[.325,.15],[.30,.15],[.25,.075],[.03,.02],[.03,.005]],'white');bowl.scale.z=.72;
  B(.65,.025,.10,0,.135,-.21,'white');P([[.08,.14,-.20],[.08,.28,-.20],[.08,.29,-.08],[.08,.25,-.08]],.014);
  B(.023,.016,.005,.08,.23,-.196,'dark');Y(.027,.006,0,.025,0);B(.10,.10,.045,0,.05,-.2);g.userData.commande='detecteur';
 }else if(k==='panneau'){
  B(w,h,d,0,h/2,0,'blue');const lines=s.title.split(' ');const mid=Math.ceil(lines.length/2);for(const [i,t]of [lines.slice(0,mid).join(' '),lines.slice(mid).join(' ')].entries())if(t)L(t,w*.92,h*.23,0,h*(.65-i*.32),d/2+.001);
 }else if(k==='porte'){
  for(const x of [-w/2,w/2])B(.055,h,.17,x,h/2,0,'dark');B(w+.055,.05,.17,0,h,0,'dark');B(w-.07,h-.03,.055,0,h/2,0,'white');B(w-.10,.43,.012,0,.24,.036);handle(w*.32,1.05,.05,.13);L('SERVICE',.55,.13,0,1.65,.03);B(.23,.05,.04,.22,h-.13,.06);
 }else if(k==='plaque-info'){
  B(w,h,d,0,h/2,0);for(const x of [-w*.45,w*.45])for(const y of [h*.09,h*.91])Y(.003,.002,x,y,d/2+.001,'dark').rotation.x=Math.PI/2;
  const lines=key==='plaque-electrique'?['SPECIMEN ELECTRIQUE','TYPE : A RENSEIGNER','TENSION / PUISSANCE','CLASSE : A RENSEIGNER']:['SECURITE MACHINE','SPECIMEN A COMPLETER','RISQUES / CONSIGNES','NOTICE DU POSTE'];
  for(const [i,t]of lines.entries())L(t,w*.87,h*.13,0,h*(.83-i*.21),d/2+.002);
 }else if(['ecritoire','carnet'].includes(k)){
  B(.25,.008,.34,0,.004,0,k==='carnet'?'blue':'wood');B(.225,k==='carnet'?.018:.003,.308,0,k==='carnet'?.017:.010,0,'white');
  if(k==='ecritoire'){B(.10,.012,.025,0,.018,-.146);B(.07,.006,.02,0,.027,-.146,'dark');}else for(let i=0;i<9;i++)O(.012,.002,-.118,.023,-.12+i*.03,'dark');
  const title=s.title.replace(/ —.*$/,'').split(' '),mid=Math.ceil(title.length/2);L(title.slice(0,mid).join(' '),.20,.025,0,.029,-.10,true);L(title.slice(mid).join(' '),.20,.025,0,.029,-.067,true);L('SPECIMEN VIERGE',.19,.018,0,.029,-.025,true);
  for(let i=0;i<5;i++){B(.197,.0008,.001,0,.029,.012+i*.024,'blue');}B(.001,.0008,.12,-.04,.029,.06,'blue');B(.001,.0008,.12,.05,.029,.06,'blue');g.userData.documentVierge=true;
  if(key==='ce-notice'){B(.13,.065,.005,.20,.045,.02);L('CE - SPECIMEN',.12,.025,.20,.05,.023);}
 }else if(k==='terminal'){
  B(w,h,d,0,h/2,0,'dark');B(w*.85,.005,d*.36,0,h+.003,-d*.24,'blue');L('INVENTAIRE',w*.75,.018,0,h+.007,-d*.24,true);for(let i=0;i<12;i++)B(.017,.006,.017,-.025+(i%3)*.025,h+.004,.01+Math.floor(i/3)*.025,'white');
 }else if(k==='lecteur'){
  B(.12,.018,.16,0,.009,0,'dark');const q=B(.045,.12,.05,0,.085,0);q.rotation.x=-.3;B(.09,.045,.065,0,.16,.03,'dark');B(.07,.012,.003,0,.16,.064,'red');P([[0,.018,-.04],[.06,.02,-.10],[.09,.025,-.03],[.04,.03,-.01]],.004,'dark');
 }else if(k==='casiers'){
  for(const x of [-.56,.56])for(const z of [-.22,.22])B(.035,1.5,.035,x,.75,z);for(let j=0;j<3;j++){const y=.15+j*.43;B(1.16,.025,.51,0,y,0);for(const z of [-.245,.245])for(let n=0;n<12;n++)B(.045,.26,.012,-.52+n*.095,y+.15,z,'wood');for(const x of [-.565,.565])for(let n=0;n<5;n++)B(.012,.26,.05,x,y+.15,-.20+n*.1,'wood');L(['AIL','OIGNONS','POMMES DE TERRE'][j],.65,.07,0,y+.04,.263);}
 }else if(k==='carton'){
  // Panneaux séparés, un angle plié et une déchirure laissant réellement un vide.
  B(.60,.007,.45,0,.0035,0,'wood');B(.60,.32,.007,0,.16,-.222,'wood');B(.007,.32,.45,-.297,.16,0,'wood');
  B(.007,.24,.45,.28,.12,0,'wood').rotation.z=-.25;
  B(.36,.25,.007,-.12,.125,.222,'wood');B(.14,.20,.007,.23,.10,.222,'wood');
  const tear=new T.Shape([new T.Vector2(.055,0),new T.Vector2(.055,.24),new T.Vector2(.10,.21),new T.Vector2(.07,.17),new T.Vector2(.11,.12),new T.Vector2(.075,.07)]);
  mesh(new T.ExtrudeGeometry(tear,{depth:.007,bevelEnabled:false}),'wood',0,0,.218);
  B(.35,.007,.43,-.12,.28,0,'wood').rotation.z=-.32;B(.13,.007,.43,.23,.23,0,'wood').rotation.z=-.55;
  L('COLIS ABIME',.27,.06,-.12,.13,.23);
 }else if(k==='barquette'){
  V(.30,.055,.22,0,0,0,'white',.005);for(let i=0;i<6;i++)S(.04,.012,.03,-.09+(i%3)*.09,.06,-.045+Math.floor(i/3)*.09,'gold');B(.305,.004,.225,0,.075,0,mat('#c5ded9',{transparent:true,opacity:.35}));
  if(s.etat==='chaud'){B(.09,.025,.15,.22,.025,0,'dark');L('+12 C',.085,.035,.22,.043,-.02,true);R([.17,.03,.01],[.05,.068,.01],.003);B(.32,.004,.14,0,.006,-.21,'white');L('FICHE : MAX +4 C',.30,.035,0,.010,-.235,true);L('MESURE FICTIVE',.28,.027,0,.010,-.19,true);}else{L('DLC 10/12/2026',.27,.030,0,.079,-.04,true);L('CONTROLE 13/12/2026',.28,.023,0,.079,.04,true);}
 }else if(k==='sgh'||k==='sgh-affiche'){
  B(w,h,d,0,h/2,0,'white');const n=k==='sgh'?1:9;
  for(let i=0;i<n;i++){const size=n===1?w*.96:.22,x=n===1?0:(i%3-1)*.29,y=n===1?h/2:.73-Math.floor(i/3)*.27;
   const face=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:textureSGH(n===1?s.numero:i+1),side:T.DoubleSide,toneMapped:false,transparent:true}));face.position.set(x,y,d/2+.001);g.add(face);if(n>1)L('SGH'+String(i+1).padStart(2,'0'),.20,.025,x,y-.12,d/2+.002);}
  if(n>1)L('LES 9 PICTOGRAMMES',.78,.05,0,.92,d/2+.002);
 }else if(k==='tableau-elec'){
  V(w,h,d,0,0,0,'white');B(w*.88,h*.87,.012,0,h*.50,d/2+.005,mat('#adc3c3',{transparent:true,opacity:.42}));
  for(let i=0;i<5;i++){B(.065,.15,.09,-.18+i*.085,.44,.02,'white');B(.04,.045,.02,-.18+i*.085,.45,.08,i===0?'blue':'dark');}L('DIFFERENTIEL',.40,.035,0,.25,.088);L('DEMO - FERMER',.38,.035,0,.13,.09);
 }else if(k==='fiche-terre'){
  P([[-.20,.02,-.07],[-.12,.025,.06],[.06,.025,.09],[.18,.025,-.01]],.012,'dark');const plug=Y(.032,.06,.18,.04,-.04,'dark');plug.rotation.x=Math.PI/2;for(const x of [.165,.195])R([x,.04,-.065],[x,.04,-.10],.005);R([.18,.061,-.065],[.18,.061,-.105],.004,'gold');L('TERRE',.15,.027,-.15,.02,-.10,true);
 }else if(k==='electrovanne'){
  R([-.15,.05,0],[.15,.05,0],.025,'gold');Y(.05,.07,0,.09,0,'gold');B(.09,.10,.08,0,.175,0,'dark');B(.06,.035,.09,.04,.21,0,'blue');
 }else if(k==='bruleur'){
  B(w,.035,d,0,.018,0);Y(.10,.06,0,.065,0,'dark');for(let i=0;i<4;i++){const q=i*Math.PI/2;R([Math.cos(q)*.05,.09,Math.sin(q)*.05],[Math.cos(q)*.17,.09,Math.sin(q)*.17],.015,'dark');}R([.12,.03,.05],[.075,.095,.04],.006,'gold');R([.14,.03,0],[.08,.095,.015],.004);B(.07,.04,.04,.14,.05,-.10,'dark');L(key==='stop-flamme'?'STOP FLAMME':'THERMOCOUPLE',.32,.035,0,.02,.205);
 }else if(k==='marmite'){
  for(const x of [-.43,.43]){B(.16,.09,.75,x,.045,0);B(.10,.68,.12,x,.42,0);}const q=roundBowl(.34,.48);q.position.y=.43;R([-.46,.80,0],[.46,.80,0],.035);O(.13,.014,.52,.65,.14,'dark');Y(.35,.03,0,.95,0);handle(0,.99,0,.18);P([[.25,.46,.24],[.32,.42,.32],[.36,.37,.36]],.025);L('BASCULE - DEMO',.4,.05,0,.30,.40);
 }else if(k==='mesure'){
  B(w*.55,h,d*.70,-w*.16,h/2,0,'blue');L('DEMO',w*.48,.035,-w*.16,h+.001,0,true);for(let i=0;i<3;i++)Y(.006,.004,-w*.27+i*w*.13,h+.005,d*.20,'dark');
  if(key==='luxmetre'){Y(.036,.025,w*.4,.018,-d*.25,'dark');Y(.028,.004,w*.4,.033,-d*.25,'white');P([[0,.015,-.08],[.08,.02,-.08],[.08,.02,.02],[w*.4,.025,-d*.25]],.004,'dark');}else{R([0,.025,-d*.35],[0,.025,-d*.65],.003);Y(.018,.012,w*.42,.015,d*.28,'white');}
 }else if(['produit','lingettes'].includes(k)){
  if(key==='chlore'||k==='lingettes'){Y(w*.45,h*.9,0,h*.45,0,'white');Y(w*.47,h*.10,0,h*.95,0,'blue');}else{B(w,h*.78,d,0,h*.39,0,'white');Y(.027,h*.12,-w*.24,h*.84,0,'blue');P([[w*.04,h*.65,0],[w*.04,h*.94,0],[w*.36,h*.94,0],[w*.36,h*.67,0]],.01,'white');}
  const faceZ=Math.max(d/2+.015,w*.47+.002);L(key==='chlore'?'CHLORE':key==='decapant'?'DECAPANT':key==='cire'?'CIRE':'LINGETTES',w*.85,h*.14,0,h*.55,faceZ);L('SPECIMEN',w*.85,h*.12,0,h*.30,faceZ);
 }else if(['gants','gants-boite'].includes(k)){
  if(k==='gants-boite'){B(w,h*.68,d,0,h*.34,0,'white');B(w*.5,.006,d*.4,0,h*.69,0,'dark');L('GANTS - DEMO',w*.88,.035,0,h*.35,d/2+.001);}
  const gy=k==='gants-boite'?h*.73:.01,col=k==='gants-boite'?'blue':'white';
  for(const x of [-.065,.065]){B(.08,.013,.105,x,gy,0,col);for(let i=0;i<4;i++)S(.008,.009,.038,x-.028+i*.018,gy,.075,col);S(.03,.009,.012,x+Math.sign(x)*.06,gy,.01,col);}
 }else if(k==='doigtier'){
  for(let i=0;i<3;i++){B(.038,.004,.085,-.04+i*.04,.003,0,'white');const q=Y(.009,.048,-.04+i*.04,.014,0,'blue');q.rotation.x=Math.PI/2;S(.009,.009,.009,-.04+i*.04,.014,.024,'blue');}
 }else if(k==='masque'){
  B(.16,.006,.09,0,.01,0,'blue');for(let i=0;i<3;i++)B(.15,.003,.004,0,.015,-.025+i*.025,'white');for(const x of [-.09,.09]){const q=O(.022,.002,x,.009,0,'white',true);q.scale.z=1.6;}
 }else if(['surblouse','gilet','tablier','chemise','mailles'].includes(k)){
  // Vêtements seuls sur cintre, sans corps ou mannequin nouveau.
  const col=k==='gilet'?'dark':k==='mailles'?'steel':'white';
  if(k==='gilet')for(const side of [-1,1]){
   const points=[[-w*.30,0],[-w*.30,h*.78],[-w*.22,h*.96],[-w*.10,h*.96],[0,h*.52],[0,h*.05],[-w*.12,0]].map(([x,y])=>new T.Vector2(x*side,y));const shape=new T.Shape(points);mesh(new T.ExtrudeGeometry(shape,{depth:.024,bevelEnabled:false}),col,0,h*.04,-.012);
  }else{B(w*.60,h*.72,.024,0,h*.40,0,col);B(w*.40,h*.24,.025,0,h*.86,0,col);}
  if(['surblouse','chemise'].includes(k))for(const side of [-1,1]){const sleeve=B(w*.19,h*.63,.024,side*w*.40,h*.56,0,col);sleeve.rotation.z=side*.22;}
  for(const side of [-1,1])R([0,h,0],[side*w*.43,h*.79,0],.007,'dark');O(.035,.005,0,h*1.04,0,'dark');
  if(k==='mailles')for(let x=-w*.26;x<w*.30;x+=.026)for(let y=h*.09;y<h*.85;y+=.026)mesh(new T.TorusGeometry(.012,.0015,4,12),'steel',x,y,.016);
  else if(k!=='tablier')for(let i=0;i<5;i++)Y(.005,.004,0,h*.23+i*h*.11,.016,k==='gilet'?'gold':'dark').rotation.x=Math.PI/2;
 }else if(k==='brosse'){
  B(w,h*.4,d,0,h*.8,0,'wood');for(let i=0;i<8;i++)for(let j=0;j<3;j++)R([-.04+i*.011,.003,-.015+j*.015],[-.04+i*.011,h*.6,-.015+j*.015],.0018,'white');
 }else if(['tapis-feuillets','linge','tampon'].includes(k)){
  for(let i=0;i<(k==='linge'?4:6);i++)B(w,.002,d,0,.001+i*.003,0,k==='tampon'?'green':k==='tapis-feuillets'?'blue':'white');
  for(let j=0;j<7;j++)R([-w*.47,.019,-d*.4+j*d*.13],[w*.47,.019,-d*.4+j*d*.13],.0007,k==='linge'?'blue':'dark');
  if(k==='tapis-feuillets')B(.13,.002,.07,-w*.4,.023,d*.49,'white');
 }else if(['armoire-uv','insectes','etuve'].includes(k)){
  V(w,h,d,0,0,0,'white');B(w*.90,h*.78,.006,0,h*.5,d/2+.001,mat('#94b2c3',{transparent:true,opacity:.35}));
  if(k==='armoire-uv')for(let i=0;i<5;i++){B(.016,h*.38,.004,-w*.30+i*w*.15,h*.36,-d*.25);B(.025,h*.12,.02,-w*.30+i*w*.15,h*.60,-d*.25,'dark');}
  else if(k==='insectes'){for(const y of [h*.38,h*.62])R([-w*.4,y,0],[w*.4,y,0],.012,'blue');for(let i=0;i<13;i++)B(.005,h*.8,.02,-w*.43+i*w*.072,h*.5,d/2+.015);}
  else{for(const y of [h*.24,h*.5,h*.75])for(let i=0;i<8;i++)R([-w*.38+i*w*.11,y,-d*.35],[-w*.38+i*w*.11,y,d*.35],.003);screen(.18,.06,w*.23,h*.89,d/2+.006,'37 C DEMO');}
  if(k==='armoire-uv')L('PORTE FERMEE',w*.8,.04,0,h*.9,d/2+.01);
 }else if(k==='plaque-emballee'||k==='kit-test'){
  B(w,h,d,0,h/2,0,'white');B(w*.8,.004,d*.7,0,h+.003,0,'blue');L(k==='kit-test'?'PROTEINES':'INSECTICIDE',w*.78,.028,0,h+.006,-.025,true);if(k==='kit-test')for(let i=0;i<3;i++)R([-.06+i*.05,h+.01,.01],[-.06+i*.05,h+.01,.06],.004);
 }else if(k==='rideau'||k==='filet'){
  B(w,.045,.04,0,h,0);if(k==='rideau')for(let i=0;i<14;i++)B(w/17,h-.04,.008,-w*.47+i*w*.072,(h-.04)/2,0,mat('#93b0ac',{transparent:true,opacity:.40}));
  else{for(let x=-w/2;x<=w/2+.001;x+=.07)R([x,0,0],[x,h,0],.002,'dark');for(let y=0;y<=h+.001;y+=.07)R([-w/2,y,0],[w/2,y,0],.002,'dark');}
 }else if(k==='gelose'){
  Y(.024,.135,0,.07,0,mat('#cddfd4',{transparent:true,opacity:.35}));Y(.026,.015,0,.14,0,'blue');B(.024,.10,.005,0,.075,0,'gold');
 }else if(k==='canon'){
  Y(.095,.32,0,.17,0,'white');Y(.055,.06,0,.36,0,'blue');P([[0,.38,0],[.10,.40,0],[.10,.46,0]],.016,'dark');R([.10,.46,0],[.30,.46,0],.012);P([[-.03,.33,0],[-.17,.28,0],[-.15,.04,0],[.12,.02,0],[.20,.14,0]],.009,'dark');
 }else if(k==='balai'||k==='manche'){
  B(w,.055,d,0,.05,0,k==='balai'?'wood':'blue');if(k==='balai')for(let i=0;i<18;i++)R([-w*.45+i*w*.053,.003,0],[-w*.45+i*w*.053,.035,0],.004,'dark');R([0,.06,0],[0,h,0],.012);if(k==='manche')for(const y of [.5,1.1])Y(.018,.055,0,y,0,'blue');
 }else if(k==='paille'){
  for(let i=0;i<25;i++){const q=O(.027,.0015,Math.sin(i*2.7)*.024,.03+Math.cos(i)*.01,Math.cos(i*2.7)*.024);q.rotation.set(i*.3,i*.6,i*.4);}
 }else if(k==='vitres'){
  for(const x of [-.11,.11]){B(.20,.023,.04,x,.18,0,x<0?'blue':'dark');R([x,.015,0],[x,.17,0],.013,'dark');if(x<0)B(.21,.035,.05,x,.19,0,'white');}
 }else if(k==='poubelle'){
  V(w,h*.87,d,0,0,0,'white');B(w,.045,d,0,h*.9,0,'dark');if(key==='poubelle-frontale'){B(w*.9,h*.72,.02,0,h*.44,d/2+.01);handle(0,h*.72,d/2+.03,w*.5);}else if(key==='poubelle-genou'){B(w*.75,.055,.04,0,h*.3,d/2+.03,'blue');B(w*.7,h*.6,.02,0,h*.4,-d/2-.02,'dark');}else{B(w*.75,h*.15,.012,0,h*.83,d/2+.01,'dark');L(key==='papier'?'PAPIERS':'DECHETS',w*.8,.07,0,h*.55,d/2+.011);}
 }else if(k==='bandelettes'){
  B(w,.012,d,0,.006,0,'white');for(let i=0;i<4;i++)B(.020,.003,.09,-.055+i*.036,.018,0,'white');for(let i=0;i<4;i++)B(.020,.002,.025,-.055+i*.036,.021,-.03,['#efe5ac','#c3ca66','#a9a244','#827638'][i]);
 }else if(k==='plaque'||k==='plancha'||k==='coup-feu'){
  heating();if(k==='plancha'){for(const x of [-w/2,w/2])B(.02,.10,d,x,h+.04,0);B(w,.10,.02,0,h+.04,-d/2);B(w*.3,.08,.10,w*.25,.07,d*.51,'dark');}if(k==='coup-feu')O(w*.20,.008,0,h+.013,0,'steel',true);
 }else if(k==='friteuse'){
  feet();V(w,h-.12,d,0,.12,0);V(w*.84,.20,d*.65,0,h-.19,-.04,'dark');for(let i=0;i<8;i++)R([-w*.35+i*w*.1,h-.07,-d*.25],[-w*.35+i*w*.1,h-.07,d*.22],.003);P([[w*.27,h-.03,d*.2],[w*.27,h+.10,d*.35],[w*.27,h+.10,d*.52]],.012,'dark');B(w,.14,.08,0,h-.04,-d*.44);screen(.14,.04,0,h-.04,-d*.38,'ARRET');
 }else if(k==='suspendu'){
  B(w,.24,d,0,h-.12,0);for(const x of [-w*.30,0,w*.30]){O(.10,.014,x,h+.01,0,'dark',true);R([x-.12,h+.04,0],[x+.12,h+.04,0],.008,'dark');}for(const x of [-w*.38,w*.38]){B(.08,h,.08,x,h/2,-d*.46);R([x,h*.12,-d*.46],[x,h*.70,d*.40],.025);}g.userData.fixation='chassis mural à vérifier';
 }else if(k==='cuiseur'){
  feet();V(w,h-.12,d,0,.12,0);V(w*.75,.35,d*.75,-w*.08,h-.35,0);B(w*.20,h*.7,d*.7,w*.35,h*.55,0,'blue');for(const y of [.3,.45,.6])P([[w*.30,y,0],[w*.52,y,0],[w*.52,y+.08,-d*.4]],.015);screen(.15,.08,w*.34,h*.93,d*.36,'DEMO');
 }else if(k==='thermoplongeur'){
  V(w,.24,d,0,0,0,'white');B(.085,.24,.12,-w*.3,.30,-d*.32,'dark');screen(.07,.06,-w*.3,.35,-d*.32+.062);R([-w*.3,.22,-d*.32],[-w*.3,.03,-d*.32],.018);for(let i=0;i<4;i++)O(.025,.003,-w*.3,.05+i*.02,-d*.32,'steel',true);
 }else if(k==='mini-mixeur'){
  Y(.027,h*.4,0,h*.8,0,'blue');Y(.012,h*.5,0,h*.36,0);LA([[.012,0],[.034,.015],[.035,.04],[.016,.055]],'steel');B(.012,.025,.008,0,h*.85,.027,'dark');
 }else if(k==='blender'){
  B(w,.12,d,0,.06,0,'white');Y(.065,.26,0,.25,0,mat('#bcd4cd',{transparent:true,opacity:.38}),.09);Y(.095,.025,0,.39,0,'dark');Y(.025,.025,0,.415,0,'dark');handle(.10,.29,0,.08);screen(.12,.04,0,.075,d/2+.004);
 }else if(k==='siphon'){
  Y(.055,.25,0,.125,0);Y(.055,.035,0,.27,0,'dark');P([[0,.29,0],[.09,.29,0],[.11,.26,0]],.009);R([-.02,.30,0],[.055,.33,0],.006,'dark');Y(.010,.07,-.10,.035,0);
 }else if(k==='chalumeau'){
  Y(.05,.16,0,.08,0,'blue');B(.055,.05,.05,0,.18,0,'dark');R([0,.19,0],[.13,.22,0],.013);B(.025,.035,.025,-.02,.19,.025,'red');
 }else if(k==='billot'){
  legs(w,d,h-.13);B(w,.14,d,0,h-.07,0,'wood');for(let i=0;i<8;i++)for(let j=0;j<6;j++)B(w*.11,.002,d*.14,-w*.44+i*w*.125,h+.001,-d*.42+j*d*.167,(i+j)%2?'gold':'wood');
 }else if(k==='etiqueteuse'){
  B(.10,.07,.17,0,.09,0,'blue');B(.055,.10,.045,0,.05,-.04,'dark');const q=Y(.04,.10,0,.13,-.04,'white');q.rotation.z=Math.PI/2;B(.08,.003,.08,0,.06,.11,'white');L('LOT DEMO',.07,.02,0,.064,.11,true);
 }else if(k==='mallette'){
  V(w,.04,d,0,0,0,'dark');V(w,.04,d,0,.055,-d*.95,'dark');for(let i=0;i<4;i++){B(.015,.008,.19,-.18+i*.115,.045,0);B(.027,.016,.09,-.18+i*.115,.048,-.10,'wood');B(.055,.015,.025,-.18+i*.115,.052,-.015,'blue');}handle(0,.03,d/2,.15);
 }else if(k==='meule'){
  B(w,.045,d,0,.0225,0,'dark');B(.10,.13,.15,-.06,.10,0,'blue');const q=Y(.095,.05,.07,.16,0,'grey');q.rotation.z=Math.PI/2;O(.10,.012,.07,.16,0,'steel').rotation.y=Math.PI/2;B(.12,.035,.05,.12,.10,.12);P([[.07,.08,-.08],[.07,.24,-.08],[.07,.26,.05]],.008);
 }else if(k==='ciseaux'){
  for(const side of [-1,1]){const q=B(.012,.007,.16,side*.018,.01,.025);q.rotation.y=side*.22;const o=O(.018,.004,side*.026,.01,-.085,'dark',true);o.scale.z=1.4;}Y(.006,.012,0,.012,-.015);
 }else if(k==='pince'){
  for(const side of [-1,1])R([0,.006,-d/2],[side*w/2,.018,d/2],.004);for(const side of [-1,1])B(.012,.004,.02,side*w/2,.018,d*.45);
 }else if(k==='aiguille'){
  R([0,.006,-.10],[0,.006,.085],.002);O(.006,.0015,0,.006,.09,'steel',true);
 }else if(k==='batte'){
  B(.10,.055,.08,0,.03,.10);R([0,.03,-.15],[0,.03,.07],.012,'wood');for(let i=0;i<5;i++)B(.01,.006,.07,-.04+i*.02,.062,.1);
 }else if(k==='pochon'||k==='cuillere'){
  const r=w*.48,hh=k==='cuillere'?.010:h;const q=LA([[0,0],[r*.3,hh*.05],[r*.64,hh*.22],[r*.88,hh*.55],[r,hh*.9],[r*.96,hh],[r*.80,hh*.65],[r*.53,hh*.35],[0,.004]],'steel');q.position.z=d*.32;
  R([0,hh*.85,-d/2],[0,hh*.85,d*.32-r*.65],k==='cuillere'?.0028:.004);g.userData.creux=true;
 }else if(['bahut','poissonniere','turbotiere','poelon','bol-cuivre','legumier','soupiere'].includes(k)){
  const copper=['poelon','bol-cuivre'].includes(k),col=copper?'#b47a48':'steel';
  if(k==='bahut'||k==='bol-cuivre'||k==='soupiere'||k==='poelon'){roundBowl(Math.min(w,d)*.44,h*.72,col);}
  else if(k==='turbotiere'){const sh=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(0,-d/2),new T.Vector2(w/2,0),new T.Vector2(0,d/2)]);const hole=new T.Path([new T.Vector2(-w/2+.03,0),new T.Vector2(0,d/2-.03),new T.Vector2(w/2-.03,0),new T.Vector2(0,-d/2+.03)]);sh.holes.push(hole);const m=mesh(new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}),'steel');m.rotation.x=-Math.PI/2;B(w*.8,.008,d*.8,0,.006,0);}
  else{V(w*.83,h*.77,d,0,0,0,col);for(let i=0;i<9;i++)B(w*.75/9*.5,.008,d*.85,-w*.35+i*w*.087,.028,0);}
  if(k==='poelon')R([w*.25,h*.5,0],[w*.7,h*.6,0],.015,'wood');else if(k!=='bol-cuivre')for(const side of [-1,1])P([[side*w*.40,h*.5,-.05],[side*w*.52,h*.5,-.05],[side*w*.52,h*.5,.05],[side*w*.40,h*.5,.05]],.01);
  if(['poissonniere','soupiere','legumier'].includes(k)){B(w*.83,.018,d*.95,0,h*.90,0);handle(0,h*.95,0,.12);}
 }else if(k==='moules'){
  for(let i=0;i<4;i++){const x=-.23+(i%2)*.40,z=-.13+Math.floor(i/2)*.27;const q=LA([[0,0],[.10,0],[.12,.12],[.115,.13],[.107,.12],[.09,.01],[0,.01]],'dark',x,0,z);if(i===0){Y(.035,.125,x,.062,z,'dark');}if(i===2)for(let j=0;j<12;j++){const t=j*Math.PI/6;R([x+Math.cos(t)*.10,.02,z+Math.sin(t)*.10],[x+Math.cos(t)*.12,.12,z+Math.sin(t)*.12],.005);}if(i===3){q.scale.set(.7,.4,1.2);}}
 }else if(k==='gueridon'||k==='chariot-service'){
  cart();if(k==='chariot-service'){
   if(key==='chariot-infusions')for(let i=0;i<5;i++){Y(.055,.18,-w*.34+i*w*.17,h*.79,0,mat('#c6d9cd',{transparent:true,opacity:.40}));Y(.056,.015,-w*.34+i*w*.17,h*.89,0,'wood');Y(.047,.06,-w*.34+i*w*.17,h*.74,0,'green');}
   else{const dome=S(w*.43,h*.19,d*.43,0,h*.86,0,mat('#b5d0cf',{transparent:true,opacity:.26}));for(let i=0;i<4;i++)B(w*.16,.07,d*.22,-w*.28+i*w*.18,h*.75,0,key==='chariot-fromages'?'gold':key==='voiture-tranche'?'wood':'white');if(key==='voiture-tranche')B(w*.85,.025,d*.85,0,h*.73,0,'wood');}
  }
 }else if(k==='table-ovale'||k==='table-demi'){
  const support=h-.0175;
  if(k==='table-ovale'){for(const x of [-w*.32,w*.32])for(const z of [-d*.28,d*.28])B(.035,support,.035,x,support/2,z);const t=Y(1,.035,0,h,0,'wood');t.scale.set(w/2,1,d/2);}
  else{for(const [x,z]of [[-w*.32,-d*.10],[w*.32,-d*.10],[0,-d*.78]])B(.035,h,.035,x,h/2,z);const sh=new T.Shape();sh.moveTo(-w/2,0);sh.absellipse(0,0,w/2,d,Math.PI,0,true);sh.lineTo(-w/2,0);const m=mesh(new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),'wood');m.rotation.x=-Math.PI/2;m.position.y=h;}
 }else if(k==='fauteuil'){
  feet(w,d,.43);B(w,.08,d*.85,0,.46,0,'blue');B(w,.40,.08,0,.70,-d*.4,'blue');for(const side of [-1,1]){R([side*w*.45,.45,d*.25],[side*w*.45,.66,d*.25],.015);B(.07,.06,d*.82,side*w*.45,.66,0,'wood');}
 }else if(k==='suggestions'){
  V(w,h,d,0,0,0,'wood');for(const side of [-1,1])B(w*.44,.018,d,side*w*.28,h,0,'wood');L('SUGGESTIONS',w*.92,.05,0,h*.6,d/2+.002);Y(.01,.006,0,h*.25,d/2+.008,'gold').rotation.x=Math.PI/2;
 }else if(k==='nappe-ronde'){
  Y(w/2,.004,0,h,0,'white');mesh(new T.CylinderGeometry(w/2,w*.48,h,48,1,true),mat('#efeede',{side:T.DoubleSide}),0,h/2,0);for(let i=0;i<30;i++){const t=i*Math.PI/15;R([Math.cos(t)*w*.48,.01,Math.sin(t)*w*.48],[Math.cos(t)*w*.5,h,Math.sin(t)*w*.5],.002,'white');}
 }else if(k==='chariot-linge'){
  wheels();V(w,h*.88,d,0,.10,0,'white');B(w*.92,h*.80,.022,0,h*.52,d/2+.008,'blue');handle(0,h*.82,d/2+.03,.20);L('LINGE PROPRE',w*.80,.09,0,h*.50,d/2+.025);
 }else if(k==='assiette'){
  LA([[0,.004],[w*.3,.004],[w*.5,.015],[w*.5,.022],[w*.30,.012],[0,.012]],'white');
 }else if(k==='beurrier'||['bagasse','consigne','boite-restes'].includes(k)){
  const col=k==='bagasse'?'#d8caa6':k==='consigne'?'blue':'white';V(w,h*.53,d,0,0,0,col,.005);const lid=B(w,.007,d,0,h*.90,-d*.30,col);lid.rotation.x=-.50;if(k==='consigne')for(const x of [-w*.42,w*.42])B(.025,.025,d*.35,x,h*.57,0,'dark');
 }else if(k==='sauciere'){
  const q=roundBowl(.06,.08,'white');q.scale.x=1.6;Y(.045,.01,0,.005,0,'white');P([[-.08,.025,0],[-.13,.06,0],[-.09,.10,0]],.006,'white');const sh=new T.Shape([new T.Vector2(0,0),new T.Vector2(.055,.02),new T.Vector2(0,.03)]);const sp=mesh(new T.ExtrudeGeometry(sh,{depth:.025,bevelEnabled:false}),'white',.08,.06,-.012);sp.rotation.z=.1;
 }else if(k==='plats'){
  for(const [x,r,sz]of [[-.18,.14,1.4],[.18,.14,1]]){const q=LA([[0,0],[r*.6,0],[r,.02],[r,.03],[r*.6,.01],[0,.01]],'white',x,0,0);q.scale.z=sz;}
 }else if(k==='couverts'||k==='couteau'){
  for(const x of (k==='couverts'?[-w*.25,w*.25]:[0])){B(.013,.012,d*.45,x,.006,-d*.26,'dark');if(k==='couverts'&&x<0){R([x,.006,-d*.04],[x,.006,d*.27],.006);for(let i=0;i<4;i++)B(.003,.007,d*.20,x-.012+i*.008,.006,d*.38);}else{const sh=new T.Shape([new T.Vector2(-.008,-d*.02),new T.Vector2(.015,0),new T.Vector2(.014,d*.40),new T.Vector2(-.006,d*.49)]);const m=mesh(new T.ExtrudeGeometry(sh,{depth:.003,bevelEnabled:false}),'steel');m.rotation.x=Math.PI/2;m.position.set(x,.012,0);R([x,.008,-d*.10],[x,.008,d*.05],.005);if(k==='couteau')for(let i=0;i<10;i++)B(.004,.003,.005,x+.015,.014,.01+i*d*.035);}}
 }else throw Error('Aucun volume défini pour '+s.id+' / '+k);
 return g;
}
