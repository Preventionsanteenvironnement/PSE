import * as T from 'three';
import {atelier,fusionner,centrer,lathe,plaque,tissu,PALETTES,COULEURS} from './volumes.mjs';
import {panneauTexte,validerLignes} from './textes.mjs';
export function creerRestaurant15(s){
 const A=atelier(),{g,box:B,cyl:C,ball:S,rod:R,ring,mat,mesh}=A,[w,h,d]=s.dimensionsConception||s.size,K=s.kind,pal=PALETTES[s.style]||PALETTES.bistrot,[wood,accent,gold]=pal,dark='#303d39',cream='#eee9dc',steel='#b1bdbb',cloth=s.finish==='inox'?cream:(COULEURS[s.finish]||cream);
 let text=null,plier=null;
 const feet=(ww,dd,H=.7)=>{for(const x of [-ww/2,ww/2])for(const z of [-dd/2,dd/2])R([x*1.04,.015,z*1.04],[x,H,z],.024,s.style==='epure'?dark:wood);};
 const rim=(r,t,y,color=steel)=>{const a=ring(r,t,0,y,0,color);a.rotation.x=Math.PI/2;return a;};
 const cup=(r=.055,H=.12,x=0,z=0,c=cream)=>lathe(A,[[0,0],[r*.8,0],[r,H],[r-.006,H],[r*.72,.008],[0,.008]],c,x,0,z);
 const wheel=(x,z)=>{let a=C(.035,.025,x,.055,z,dark);a.rotation.z=Math.PI/2;B(.025,.055,.025,x,.09,z,steel);};
 const knife=(x,z)=>{B(.014,.007,.105,x,.014,z+.055,steel);B(.022,.006,.09,x-.004,.015,z-.04,steel);};
 const fork=(x,z)=>{B(.012,.006,.14,x,.012,z+.04,steel);B(.027,.005,.025,x,.012,z-.045,steel);for(let j=0;j<4;j++)B(.004,.005,.04,x-.012+j*.008,.012,z-.075,steel);};
 const spoon=(x,z,rot=0)=>{const a=atelier();a.box(.009,.005,.10,0,.01,.03,steel);a.ball(.018,.004,.025,0,.01,-.04,steel);a.g.position.set(x,0,z);a.g.rotation.y=rot;g.add(a.g);};
 if(K==='table'){
  const H=h-.045;B(w,.045,d,0,h-.0225,0,s.style==='brasserie'?cream:wood);
  if(['bistrot','brasserie'].includes(s.style)){for(const x of [-w*.30,w*.30]){C(.20,.03,x,.015,0,dark);R([x,.03,0],[x,H,0],.035,dark);}B(w,.012,.014,0,h-.04,d/2+.006,gold);}
  else if(s.style==='industriel'){for(const x of [-w*.35,w*.35]){R([x,.025,-d*.36],[x,H,d*.34],.024,dark);R([x,.025,d*.36],[x,H,-d*.34],.024,dark);}R([-w*.35,.25,0],[w*.35,.25,0],.02,dark);for(let z=-d*.35;z<d*.45;z+=.15)B(w*.98,.001,.004,0,h+.001,z,dark);}
  else{feet(w*.83,d*.72,H);B(w*.85,.07,.02,0,H-.035,-d*.36,wood);}
  if(s.style==='campagne'){const nappe=atelier();tissu(nappe,w+.02,.14,d+.02,'vichy','#ae534b');nappe.g.position.y=h-.13;g.add(nappe.g);}
  if(s.style==='the'){for(const x of [-w*.42,w*.42])B(.045,.15,.045,x,h-.12,0,gold);B(w*.94,.008,d*.94,0,h+.004,0,cream);}
 }else if(K==='chair'){
  feet(.39,.36,.435);B(.46,.045,.44,0,.4575,0,accent);for(const x of [-.20,.20])R([x,.46,-.18],[x,.88,-.24],.018,wood);
  if(s.style==='brasserie'){B(.44,.30,.055,0,.72,-.21,accent);for(const x of [-.15,0,.15])S(.01,.01,.008,x,.72,-.176,gold);}
  else if(s.style==='epure'){B(.44,.24,.025,0,.75,-.22,accent);B(.38,.008,.37,0,.484,0,cream);}
  else{for(const x of [-.14,-.07,0,.07,.14])R([x,.51,-.20],[x,.84,-.23],.009,cream);B(.46,.045,.04,0,.875,-.23,cream);}
 }else if(K==='bench'){
  feet(w*.85,d*.7,.22);B(w,.23,d,0,.31,0,wood);B(w,.13,d*.97,0,.445,0,accent);B(w,.49,.13,0,.705,-d*.4,accent);
  for(let x=-w*.4;x<w*.46;x+=.18){B(.003,.40,.003,x,.70,-d*.29,gold);if(s.style==='brasserie')S(.008,.008,.005,x,.72,-d*.29,gold);}
 }else if(K==='bar'||K==='sideboard'||K==='waiter'){
  const isBar=K==='bar';B(w-.08,.09,d-.05,0,.045,0,dark);B(w-.04,h-.15,.035,0,(h+.03)/2,-d*.43,wood);
  for(const x of [-w/2+.035,w/2-.035])B(.07,h-.12,d-.04,x,h/2+.02,0,wood);
  B(w,.045,d,0,h-.0225,0,isBar&&s.style==='brasserie'?cream:accent);
  if(isBar){B(w-.10,h-.15,.035,0,h/2,d*.34,accent);for(let x=-w*.35;x<w*.45;x+=w*.22){B(.018,h*.64,.012,x,h*.49,d*.37,gold);}R([-w*.43,.19,d*.52],[w*.43,.19,d*.52],.018,gold);for(const x of [-w*.4,w*.4])R([x,.19,d*.52],[x,.19,d*.3],.012,gold);}
  else{for(const y of [.15,.48])B(w-.07,.025,d-.04,0,y,0,wood);for(const x of [-w*.24,w*.24]){B(w*.45,.15,.03,x,h-.14,d*.47,accent);B(.12,.012,.025,x,h-.14,d*.51,gold);}if(K==='waiter')for(let i=0;i<5;i++)B(w*.38,.01,d*.64,-w*.22,.18+i*.018,0,cream);}
 }else if(K==='folding'){
  const top=new T.Group();top.position.y=.718;g.add(top);const aa=atelier();aa.box(w,.028,d,0,.008,0,'#527d73');for(let z=-.28;z<.30;z+=.10)aa.box(w*.95,.001,.003,0,.023,z,dark);top.add(fusionner(aa.g));
  const legs=[];for(const x of [-.24,.24]){const aa=atelier();aa.rod([0,-.70,-.26],[0,-.025,.25],.014,dark);aa.rod([0,-.70,.26],[0,-.025,-.25],.014,dark);const p=aa.g;p.position.set(x,.71,0);g.add(p);legs.push(p);C(.025,.035,x,.37,0,steel).rotation.z=Math.PI/2;}
  plier=k=>{top.rotation.x=-k*Math.PI/2;legs.forEach((p,i)=>p.rotation.x=(i%2?1:-1)*k*.58);};
 }else if(K==='poster'){
  B(w,h,d,0,h/2,0,wood);B(w-.04,h-.04,.006,0,h/2,d/2+.004,cream);
  if(s.id.includes('cafe')){C(.11,.012,0,h*.53,d/2+.014,'#ae7757').rotation.x=Math.PI/2;text=panneauTexte(g,{w:w*.83,h:.16,y:.16,z:d/2+.03,fond:'#eee9dc',encre:'#593f2f',lignes:['Pause au restaurant']});}
  else{for(let i=0;i<3;i++){const a=B(.20,.20,.006,-.08+i*.08,.22+i*.14,d/2+.015,['#5f7c77','#b69a67','#9e685c'][i]);a.rotation.z=i*.30;}}
 }else if(K==='hanging'){
  cup(.11,.18,0,0,'#b29575');for(let i=0;i<3;i++){const a=i*Math.PI*2/3;R([Math.sin(a)*.11,.16,Math.cos(a)*.11],[0,.9,0],.0035,cream);}rim(.025,.005,.91,gold);
  for(let i=0;i<14;i++){const a=i*2.399,x=Math.sin(a)*.21,z=Math.cos(a)*.21;R([0,.16,0],[x,-.03-i%3*.045,z],.003,'#638256');for(let j=0;j<3;j++){const v=(j+1)/3;const l=S(.035,.045,.012,x*v,.14+(-.17-i%3*.045)*v,z*v,'#527950');l.rotation.y=-a;l.rotation.z=.5;}}
 }else if(K==='cachepot'||K==='vase'||K==='sugar'||K==='crocks'){
  if(K==='crocks'){for(let i=0;i<3;i++){cup(.062,.16+i*.06,(i-1)*.16,0,['#89724f','#bdad8e','#736651'][i]);} }
  else if(K==='sugar'){cup(.055,.075);C(.056,.013,0,.082,0,cream);S(.012,.014,.012,0,.098,0,gold);for(const x of [-.066,.066]){const a=ring(.025,.005,x,.046,0,cream);a.rotation.y=Math.PI/2;}}
  else if(K==='cachepot')cup(.16,.32,0,0,'#997759');
  else lathe(A,[[0,0],[.06,0],[.09,.13],[.035,.25],[.032,.32],[.024,.32],[.027,.25],[.08,.13],[.05,.009],[0,.009]],'#a7b9b2');
 }else if(K==='menucase'||K==='reserved'||K==='number'){
  if(K==='menucase'){B(w,h,.03,0,h/2,-.035,dark);for(const x of [-w/2,w/2])B(.028,h,.08,x,h/2,0,gold);for(const y of [.014,h-.014])B(w,.028,.08,0,y,0,gold);text=panneauTexte(g,{w:w-.06,h:h-.06,y:h/2,z:.018,fond:'#eee9dc',encre:'#303d39',lignes:['Menu du jour','À renseigner']});B(.022,.08,.04,w*.43,h*.5,.06,dark);B(w-.06,h-.06,.004,0,h/2,.045,mat('#c7d8d8',{transparent:true,opacity:.13,depthWrite:false,roughness:.2}));}
  else{for(const z of [-d*.3,d*.3]){const p=B(w,h,.009,0,h/2,z,cream);p.rotation.x=z>0?-.3:.3;}text=panneauTexte(g,{w:w*.9,h:h*.75,y:h*.51,z:d*.42,fond:'#eee9dc',encre:'#303d39',lignes:[K==='number'?'15':'Réservé']});}
 }else if(K==='news'){
  feet(w*.8,d*.7,.10);for(const x of [-w*.46,w*.46])R([x,.10,0],[x,h,0],.012,dark);
  for(let i=0;i<3;i++){const y=.15+i*.30;B(w,.05,.22,0,y,.025,wood);R([-w/2,y+.15,.14],[w/2,y+.15,.14],.009,dark);for(let j=0;j<3;j++){B(.16,.24,.015,(j-1)*.18,y+.13,0,cream);for(let t=0;t<5;t++)B(.12,.003,.001,(j-1)*.18,y+.08+t*.027,.009,'#b0a894');}}
 }else if(K==='moulds'){
  for(let i=0;i<3;i++){let x=(i-1)*.21,y=.23+(i%2)*.08;const a=lathe(A,[[.045,0],[.075,.05],[.075,.06],[.065,.06],[.035,.012]],'#b98057');a.rotation.x=Math.PI/2;a.position.set(x,y,0);for(let j=0;j<10;j++){const t=j*Math.PI/5;R([x+Math.sin(t)*.04,y+Math.cos(t)*.04,-.01],[x+Math.sin(t)*.073,y+Math.cos(t)*.073,.04],.004,'#d7ad79');}const q=ring(.012,.003,x,y+.09,0,steel);}
 }else if(K==='scales'){
  B(.26,.035,.15,0,.0175,0,dark);C(.023,.29,0,.18,0,gold);R([-.21,.30,0],[.21,.30,0],.011,gold);
  for(const x of [-.19,.19]){for(const z of [-.07,.07])R([x,.30,0],[x,.11,z],.003,steel);lathe(A,[[0,0],[.09,0],[.11,.035],[.10,.04],[.08,.008],[0,.008]],gold,x,.075,0);}S(.035,.028,.035,0,.35,0,gold);
 }else if(K==='wallpaper'){
  const motif=s.id.split('-').at(-1);B(w,h,d,0,h/2,0,mat('#ffffff',{map:(awaitTexture(motif))}));
 }else if(K==='panelling'){
  B(w,h,.016,0,h/2,0,'#b5c3b9');for(let x=-w/2;x<w/2;x+=.1)B(.005,h,.004,x,h/2,.011,cream);B(w,.045,.035,0,h-.0225,.01,cream);B(w,.07,.028,0,.035,.01,cream);
 }else if(K==='tiles'){
  B(w,h,.012,0,h/2,0,'#bdb6a2');for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x=-w/2+(i+.5)*w/6,y=(j+.5)*h/6;B(w/6-.006,h/6-.006,.008,x,y,.01,cream);const p=B(.065,.065,.003,x,y,.016,(i+j)%2?'#51747b':'#b99b62');p.rotation.z=Math.PI/4;}
 }else if(K==='linen')tissu(A,w,h,d,'vichy',s.finish==='inox'?'#ae534b':cloth);
 else if(K==='runner'){B(w,.004,d,0,.002,0,cloth);for(let i=0;i<18;i++)for(const x of [-w/2,w/2])R([x,.002,-d/2+i*d/18],[x+Math.sign(x)*.025,.002,-d/2+i*d/18],.001,cream);}
 else if(K==='napkin'){
  const m=mat(cloth,{side:T.DoubleSide,roughness:.98});
  if(s.id.includes('eventail')){for(let i=0;i<12;i++){const a=i*Math.PI/11;const sh=new T.Shape([new T.Vector2(0,0),new T.Vector2(Math.cos(a)*.10,Math.sin(a)*.17),new T.Vector2(Math.cos(a+.13)*.10,Math.sin(a+.13)*.17)]);const o=mesh(new T.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:false}),m);o.position.z=(i%2)*.012;}B(.08,.02,.08,0,.01,0,m);}
  else if(s.id.includes('mitre')){const sh=new T.Shape([new T.Vector2(-.07,0),new T.Vector2(-.055,.16),new T.Vector2(0,.11),new T.Vector2(.055,.18),new T.Vector2(.07,0)]);const a=mesh(new T.ExtrudeGeometry(sh,{depth:.055,bevelEnabled:false}),m);a.position.z=-.0275;R([0,.015,.031],[0,.12,.031],.002,cream);}
  else{B(.10,.008,.22,0,.004,0,m);const a=B(.10,.006,.09,0,.011,.04,m);a.rotation.y=.05;}
 }else if(K==='plate')plaque(A,w/2,0);
 else if(K==='knifeRest'){for(const x of [-.032,.032]){const a=ring(.009,.003,x,.013,0,steel);a.rotation.y=Math.PI/2;}R([-.04,.015,0],[.04,.015,0],.005,steel);}
 else if(K==='gastro'){
  plaque(A,.155);plaque(A,.135,.023);for(const x of [-.21,-.18])fork(x,.03);for(const x of [.18,.21])knife(x,.03);spoon(.245,.035);spoon(-.02,-.17,Math.PI/2);
  const a=atelier();lathe(a,[[0,0],[.035,0],[.032,.008],[.005,.014],[.005,.08],[.045,.11],[.047,.17],[.038,.20],[.033,.20],[.040,.17],[.038,.12],[0,.09]],'#c5d6d5');a.g.position.set(.13,0,-.12);g.add(a.g);
 }else if(K==='candle'){C(.05,.016,0,.008,0,gold);R([0,.016,0],[0,.14,0],.009,gold);C(.025,.014,0,.14,0,gold);C(.012,.09,0,.19,0,cream);R([0,.235,0],[0,.24,0],.0015,dark);}
 else if(K==='bill'){B(w,.012,d,0,.006,0,'#48372c');B(w*.83,.001,d*.70,0,.012,0,cream);for(let i=0;i<7;i++)B(w*.65,.001,.002,0,.013,-d*.23+i*.017,dark);B(w,.006,.03,0,.015,d/2-.015,'#48372c');}
 else if(K==='clips'){for(let i=0;i<4;i++){const x=(i%2-.5)*.065,z=(Math.floor(i/2)-.5)*.045;for(const y of [.003,.033])B(.045,.005,.012,x,y,z,steel);B(.005,.035,.012,x+.02,.018,z,steel);}}
 else if(K==='wedge'){const sh=new T.Shape([new T.Vector2(0,0),new T.Vector2(w,0),new T.Vector2(w,h)]);const a=mesh(new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}),mat(dark));a.position.set(-w/2,0,-d/2);for(let i=0;i<5;i++)B(.003,.001,d,i*.01-w/2,h*i*.01/w,0,cream);}
 else if(K==='pads'){for(const x of [-.04,.04])for(const z of [-.04,.04])C(.016,.01,x,.005,z,'#8e8673');}
 else if(K==='baghook'){B(.05,.006,.05,0,.003,0,steel);R([0,0,0],[0,-.06,0],.005,steel);R([0,-.06,0],[.02,-.06,.02],.005,steel);R([.02,-.06,.02],[.025,-.045,.025],.005,steel);}
 else if(K==='bagbasket'||K==='traystand'){
  for(const x of [-w*.43,w*.43]){R([x,.02,-d*.4],[x,h,d*.4],.015,wood);R([x,.02,d*.4],[x,h,-d*.4],.015,wood);}
  for(const z of [-d*.4,d*.4])R([-w*.43,h,z],[w*.43,h,z],.012,dark);
  if(K==='bagbasket'){B(w*.95,.018,d*.95,0,h-.10,0,'#9b7955');for(let j=0;j<12;j++){const x=-w*.43+j*w*.078;for(const z of [-d*.45,d*.45])R([x,h-.10,z],[x,h+.07,z],.005,'#ae8b61');}for(const x of [-w*.45,w*.45])B(.015,.16,d*.9,x,h-.02,0,'#ae8b61');}
  else for(const z of [-d*.25,d*.25])B(w*.92,.012,.035,0,h+.005,z,dark);
 }else if(K==='crumb'){B(.15,.018,.04,0,.009,0,steel);for(let i=0;i<18;i++)B(.003,.009,.025,-.068+i*.008,.022,.005,dark);}
 else if(K==='laundry'){for(const x of [-w*.44,w*.44])for(const z of [-d*.44,d*.44]){R([x,.08,z],[x,h,z],.012,steel);wheel(x,z);}B(w*.85,.014,d*.85,0,.12,0,dark);for(const x of [-w*.28,w*.28]){cup(w*.22,h*.76,x,0,'#c4c0af');}for(const z of [-d*.44,d*.44])R([-w*.44,h,z],[w*.44,h,z],.012,steel);}
 else if(K==='reservation'||K==='cards'){
  B(w,.008,d,0,.004,0,wood);for(const x of [-w/2,w/2])B(.008,h,d,x,h/2,0,wood);B(w,h,.008,0,h/2,-d/2,wood);
  for(let i=0;i<6;i++){const H=K==='cards'?.06:.025;B(w*.85,H,d*.76,0,H/2+.006+i*.002,0,cream);}if(K==='reservation')R([-.08,.04,.06],[.10,.04,.06],.003,gold);
 }else if(K==='acoustic'){
  B(w,h,d,0,h/2,0,'#8c9b95');for(let i=0;i<20;i++)B(.025,h*.90,.014,-w*.47+i*w*.049,h/2,d/2+.004,i%2?'#7b8d85':'#a2aea3');
 }else if(K==='pictureRail'){
  B(w,.018,.025,0,h-.009,0,steel);for(const x of [-w*.33,w*.33]){R([x,h,0],[x,.03,0],.0015,steel);B(.015,.02,.012,x,.025,0,dark);}
 }else if(K==='hatch'){
  B(w,h,.03,0,h/2,0,cream);B(w-.035,h-.035,.008,0,h/2,.02,'#c6cfc5');B(.035,.01,.005,w*.32,h*.48,.028,steel);
 }else if(K==='skirting'){
  B(w,h,.018,0,h/2,-d/2);B(.018,h,d,-w/2,h/2,0);for(const y of [.02,.08]){B(w,.005,.021,0,y,-d/2,cream);B(.021,.005,d,-w/2,y,0,cream);}
 }else if(K==='radiatorCover'){
  for(const x of [-w/2,w/2])B(.045,h,d,x,h/2,0,cream);B(w,.04,d,0,h-.02,0,cream);for(let i=0;i<18;i++)B(.024,h*.85,.016,-w*.45+i*w*.053,h*.45,d*.48,cream);
 }else if(K==='menuRack'){
  B(w,.02,d,0,.01,0,wood);for(let i=0;i<6;i++){B(w,.23,.012,0,.135,-d*.45+i*d*.18,wood);}for(let i=0;i<5;i++)B(w*.85,.25,.008,0,.15,-d*.36+i*d*.18,['#788e84','#ae8d67'][i%2]);
 }else if(K==='reading'){
  B(w,.012,d,0,.006,0,wood);for(const x of [-.045,.045]){const a=ring(.03,.003,x,.018,0,dark);a.rotation.x=Math.PI/2;}R([-.015,.018,0],[.015,.018,0],.0025,dark);for(const x of [-.075,.075])R([x,.018,0],[x,.018,-.065],.0025,dark);
 }else throw Error('Modèle15 inconnu '+K);
 // Text and the folding table retain independent surfaces/pivots.
 const root=centrer(text||plier?g:fusionner(g));root.name=s.id;root.userData.type=s.id;root.userData.catalogueId=s.id;
 if(text){root.userData.ecrire=lines=>{const out=text.ecrire(lines);root.userData.lignes=out;return out;};root.ecrire=root.userData.ecrire;root.userData.lignes=text.lire();root.userData.surfaceTexte=text.mesh;}
 if(plier){root.userData.plier=k=>{k=Number.isFinite(k)?Math.max(0,Math.min(1,k)):0;plier(k);root.userData.pliage=k;};root.userData.plier(0);}
 if(K==='linen')root.userData.poseSupport={offsetY:-h,raison:'Le dessus de la nappe coïncide avec le plateau.'};
 if(K==='baghook')root.userData.poseSupport={offsetY:-new T.Box3().setFromObject(root).getSize(new T.Vector3()).y,raison:'Crochet sous plateau.'};
 return root;
}
import {textureMotif} from './volumes.mjs';
function awaitTexture(motif){return textureMotif(motif,'#8d9f83');}
export function lireEtat15(g){return {type:g.userData.type,...(g.userData.ecrire?{lignes:[...g.userData.lignes]}:{}),...(g.userData.plier?{pliage:g.userData.pliage}:{})};}
export function appliquerEtat15(g,e){const keys=['type',...(g.userData.ecrire?['lignes']:[]),...(g.userData.plier?['pliage']:[])];if(!e||e.type!==g.userData.type||Object.keys(e).length!==keys.length||keys.some(k=>!Object.hasOwn(e,k)))throw Error('État15 invalide');if(g.userData.ecrire)validerLignes(e.lignes);if(g.userData.plier&&(!Number.isFinite(e.pliage)||e.pliage<0||e.pliage>1))throw Error('Pliage invalide');if(g.userData.ecrire)g.userData.ecrire(e.lignes);if(g.userData.plier)g.userData.plier(e.pliage);}
