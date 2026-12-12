/* Volumes originaux métriques. Aucune image remplaçant un appareil, aucun timer. */
import * as T from 'three';
import {atelier,fusionner} from '../restaurant14/commun.mjs';
import {panneauTexte,validerLignes} from '../restaurant15/textes.mjs';
const C={steel:'#B8C5C6',white:'#EEEFE8',dark:'#30464B',grey:'#6D7C80',blue:'#48869B',red:'#B45F50',wood:'#AF906A',brass:'#BC9E63'};
export function creerRestaurant20(s){
 if(!s?.id?.startsWith('resto20-'))throw Error('Modèle20 inconnu');
 const a=atelier(),[w,h,d]=s.conception,k=s.key,f=s.kind,S=C.steel,W=C.white,D=C.dark,B=C.blue;
 const box=(ww,hh,dd,x=0,y=hh/2,z=0,c=S)=>a.box(ww,hh,dd,x,y,z,c);
 const rod=(p,q,r=.008,c=S)=>a.rod(p,q,r,c);
 const cyl=(r,hh,x=0,y=hh/2,z=0,c=S)=>a.cyl(r,hh,x,y,z,c);
 const ball=(rx,ry,rz,x,y,z,c=W)=>a.ball(rx,ry,rz,x,y,z,c);
 const ring=(r,t,x,y,z,c=S,flat=false)=>{const o=a.ring(r,t,x,y,z,c);if(flat)o.rotation.x=Math.PI/2;return o;};
 const pipe=(pts,r=.008,c=S)=>{for(let i=1;i<pts.length;i++){rod(pts[i-1],pts[i],r,c);ball(r,r,r,...pts[i],c);}};
 const lathe=(points,c=S,segments=16)=>{const o=new T.Mesh(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),segments),a.mat(c));a.g.add(o);return o;};
 const vessel=(ww,hh,dd,x=0,y=0,z=0,c=S,t=.004)=>{box(ww,t,dd,x,y+t/2,z,c);for(const xx of [-1,1])box(t,hh,dd,x+xx*(ww-t)/2,y+hh/2,z,c);for(const zz of [-1,1])box(ww,hh,t,x,y+hh/2,z+zz*(dd-t)/2,c);};
 const cabinet=(c=W,feet=true)=>{if(feet)for(const x of [-w*.42,w*.42])for(const z of [-d*.4,d*.4])box(.035,.10,.035,x,.05,z,S);box(w,h-(feet?.10:0),d,0,(h+(feet?.10:0))/2,0,c);};
 const handle=(x,y,z,L=.16,vertical=false)=>{const pts=vertical?[[x,y-L/2,z],[x,y-L/2,z+.025],[x,y+L/2,z+.025],[x,y+L/2,z]]:[[x-L/2,y,z],[x-L/2,y,z+.025],[x+L/2,y,z+.025],[x+L/2,y,z]];pipe(pts,.007,S);};
 const grid=(ww,dd,y,x=0,z=0,n=12,c=S)=>{for(let i=0;i<=n;i++)box(.006,.008,dd,x-ww/2+i*ww/n,y,z,c);for(const zz of [-dd/2,dd/2])box(ww,.008,.008,x,y,z+zz,c);};
 const legs=(top=h-.03)=>{for(const x of [-w*.43,w*.43])for(const z of [-d*.4,d*.4])box(.035,top,.035,x,top/2,z,S);box(w,.03,d,0,top+.015,0,S);};
 const face=(x,y,z,ww,hh,c=D)=>box(ww,hh,.003,x,y,z,c);
 const glass=a.mat('#AEC6C8',{transparent:true,opacity:.30,depthWrite:false,side:T.DoubleSide,roughness:.22});
 let label=null;
 if(f==='wc'){
  const pmr=k==='wc-adapte',seat=pmr?.453:.36,zz=pmr?.08:0;
  if(pmr){ball(.14,.20,.18,0,.20,0,W);box(w*.80,.09,d*.34,0,.445,-d*.24,W);box(w,.36,.15,0,.66,-d/2+.075,W);box(.10,.012,.03,0,.847,-d/2+.06,S);}
  else box(w*.8,.30,.15,0,.15,-d/2+.075,W);
  const bowl=lathe([[.065,.10],[.12,.15],[.17,seat-.04],[.18,seat-.025],[.17,seat],[.14,seat],[.13,seat-.065],[.07,seat-.11],[.065,.10]],W,24);bowl.scale.z=1.38;bowl.position.z=zz;
  const rim=new T.Mesh(new T.TorusGeometry(.162,.017,8,24),a.mat(W));rim.rotation.x=Math.PI/2;rim.position.set(0,seat,zz);rim.scale.y=1.38;a.g.add(rim);box(w*.7,.024,.08,0,seat,-d*.28,W);
  cyl(.025,.003,0,seat-.105,zz,S);
 }
 else if(f==='lavabo'){
  // Vasque réellement creuse, dégagement inférieur libre pour la variante accessible.
  const v=lathe([[.035,.004],[w*.32,.02],[w*.47,h*.58],[w*.5,h*.65],[w*.5,h*.74],[w*.46,h*.74],[w*.40,h*.38],[.035,.024],[.035,.004]],W,24);v.scale.z=d/w;v.position.z=.02;
  box(w,.025,.085,0,h*.65,-d/2+.04,W);pipe([[.07,h*.7,-d*.30],[.07,h*1.35,-d*.30],[.07,h*1.35,-.015]],.012,S);box(.06,.008,.015,.07,h*1.42,-d*.27,S);
  cyl(.025,.003,0,.025,.02,D);
 }
 else if(f==='barre'){
  if(k==='barre-relevable'){box(.10,.23,.012,0,.115,-d/2,W);pipe([[-.028,.13,-d/2],[-.028,.13,d*.43],[.028,.13,d*.43],[.028,.13,-d/2]],.015,W);}
  else{pipe([[-w/2,.02,0],[-.08,.02,0],[w/2,h-.02,0]],.016,W);for(const p of [[-w/2,.02],[w/2,h-.02]]){const o=cyl(.035,.018,p[0],p[1],-.035,W);o.rotation.x=Math.PI/2;}}
 }
 else if(f==='dossier'){for(const x of [-w*.35,w*.35])pipe([[x,0,-.05],[x,h*.5,.04]],.012,S);box(w,h*.62,.055,0,h*.65,.015,B);}
 else if(f==='rouleau'){const o=cyl(w/2,d,0,h/2,0,W);o.rotation.x=Math.PI/2;face(0,h/2,d/2+.002,w*.35,h*.12,D);box(.11,.07,.002,0,.035,d/2+.008,W);}
 else if(f==='brosse'){lathe([[0,0],[.06,0],[.06,.22],[.055,.23],[.04,.23],[.04,.02],[0,.02]],W);rod([0,.17,0],[0,h-.01,0],.008,S);cyl(.035,.014,0,.23,0,D);}
 else if(f==='collecteur'){cabinet(W,false);box(w*.95,.025,d*.45,0,h+.012,d*.15,D);box(.08,.013,.055,0,.018,d/2+.015,S);}
 else if(f==='urinoir'){const geo=new T.SphereGeometry(1,20,14,Math.PI,Math.PI,0,Math.PI),o=new T.Mesh(geo,a.mat(W,{side:T.DoubleSide}));o.scale.set(w*.48,h*.48,d*.85);o.position.set(0,h*.50,d*.15);a.g.add(o);const rim=ring(w*.48,.012,0,h*.5,d*.15,W);rim.scale.y=h/w;box(w*.7,h*.85,.025,0,h*.5,-d*.5,W);ball(w*.33,.045,d*.35,0,.06,0,W);cyl(.023,.003,0,.09,.04,S);}
 else if(f==='paroi')box(w,h,d,0,h/2,0,W);
 else if(f==='seche-mains'){cabinet(W,false);box(w*.65,.045,d*.75,0,.035,0,D);for(let i=0;i<7;i++)box(.012,.002,.07,-.075+i*.025,.011,.02,S);}
 else if(f==='miroir'){box(w,h,.025,0,h/2,0,S);face(0,h/2,.015,w-.025,h-.025,'#A9C6CB');for(const x of [-w/2,w/2]){const o=cyl(.025,.035,x,h/2,0,S);o.rotation.z=Math.PI/2;}}
 else if(f==='patere'){box(w,h*.7,.007,0,h*.35,0,S);for(const x of [-w*.28,w*.28])pipe([[x,h*.30,0],[x,h*.3,d*.7],[x,h*.75,d*.85]],.006,S);}
 else if(f==='verrou'){const o=cyl(w/2,d,0,h/2,0,W);o.rotation.x=Math.PI/2;face(0,h/2,d/2+.003,w*.38,h*.38,B);box(w*.7,.012,.015,0,h*.75,d/2+.01,S);}
 else if(f==='receveur'){vessel(w,h,d,0,0,0,W,.012);cyl(.045,.003,w*.3,.014,-d*.3,S);grid(.07,.07,.017,w*.3,-d*.3,5);}
 else if(f==='douche'){rod([0,.05,0],[0,h-.07,0],.014,S);const o=cyl(.10,.025,0,h-.025,d*.4,S);o.rotation.x=.1;box(w,.05,.06,0,.05,0,S);pipe([[w*.4,.04,.02],[w*.4,.3,.10],[w*.25,.55,.10],[w*.18,.85,.02]],.006,S);rod([w*.18,.85,.02],[w*.18,.99,.02],.012,S);}
 else if(f==='paroi-verre'){box(w-.02,h,.008,0,h/2,0,glass);for(const x of [-w/2,w/2])box(.02,h,d,x,h/2,0,S);}
 else if(f==='siege'){box(w,.035,d,0,h-.018,0,W);for(const x of [-w*.32,w*.32])pipe([[x,0,-d*.4],[x,h-.04,-d*.4],[x,h-.04,d*.3]],.012,S);for(let i=0;i<5;i++)box(w*.82,.001,.005,0,h+.001,-d*.3+i*d*.15,D);}
 else if(f==='casier'){
  box(w,h,.012,0,h/2,-d/2,W);for(const x of [-w/2,0,w/2])box(.015,h,d,x,h/2,0,W);for(let j=0;j<4;j++)box(w,.015,d,0,j*(h-.02)/3+.007,0,W);
 }
 else if(f==='cintre'){pipe([[-w/2,.035,0],[0,h*.55,0],[w/2,.035,0],[-w/2,.035,0]],.007,S);pipe([[0,h*.55,0],[0,h*.8,0],[.03,h,0],[.055,h*.91,0]],.006,S);}
 else if(f==='bottes'){for(const x of [-w*.35,0,w*.35])for(const z of [-d*.3,d*.3])rod([x,.04,z],[x,h-.02,z],.017,S);for(const z of [-d*.3,d*.3])rod([-w/2,.03,z],[w/2,.03,z],.02,S);}
 else if(['pointeuse','clavier','hygrometre','kds','imprimante'].includes(f)){
  if(f==='kds'){box(.25,.02,d,0,.01,0,D);rod([0,.02,0],[0,h*.50,-.03],.018,S);box(w,h*.70,.04,0,h*.65,0,D);face(0,h*.65,.023,w*.9,h*.60,B);for(let i=0;i<3;i++){face(-w*.28+i*w*.28,h*.66,.026,w*.24,h*.40,W);for(let j=0;j<4;j++)face(-w*.28+i*w*.28,h*.78-j*.043,.029,w*.18,.007,D);}}
  else{cabinet(f==='imprimante'?D:W,false);if(f==='imprimante'){box(w*.8,.006,d*.4,0,h+.003,-.02,W);box(w*.75,.009,.01,0,h*.85,d/2+.006,D);}else{face(0,h*.72,d/2+.003,w*.8,h*.29,D);for(let i=0;i<4;i++)face(-w*.25+i*w*.16,h*.72,d/2+.006,w*.08,h*.12,B);if(f==='pointeuse')face(0,h*.15,d/2+.003,w*.65,.012,D);if(f==='clavier')for(let i=0;i<3;i++)for(let j=0;j<3;j++)face(-w*.24+i*w*.24,h*.44-j*h*.12,d/2+.003,w*.15,h*.08,D);}}
 }
 else if(f==='chaudiere'){cabinet(W,false);face(0,h*.25,d/2+.003,w*.75,h*.18,D);for(const x of [-w*.15,w*.15]){const o=cyl(.022,.016,x,h*.26,d/2+.02,W);o.rotation.x=Math.PI/2;}for(const x of [-.12,-.04,.04,.12])rod([x,0,0],[x,-.10,0],.011,C.brass);cyl(.045,.10,0,h+.05,0,S);}
 else if(f==='vase'){ball(w/2,h*.45,d/2,0,h/2,0,C.red);cyl(.025,.06,0,.03,0,S);box(w*.7,h*.6,.012,0,h*.5,-d*.45,S);}
 else if(f==='pompe'){rod([0,.02,0],[0,h-.02,0],.027,C.brass);cyl(w*.32,h*.55,0,h*.5,0,D).rotation.x=Math.PI/2;box(w*.58,h*.50,d*.5,0,h*.5,d*.25,B);}
 else if(f==='collecteur-eau'){rod([-w/2,h*.75,0],[w/2,h*.75,0],.023,C.brass);for(let i=0;i<4;i++){const x=-w*.32+i*w*.21;rod([x,0,0],[x,h*.75,0],.012,C.brass);box(.045,.035,.06,x,h*.43,0,i%2?B:C.red);}}
 else if(f==='compteur'){cabinet('#D1D5C9',false);face(0,h*.65,d/2+.003,w*.65,h*.2,D);for(let i=0;i<5;i++)face(-w*.22+i*w*.11,h*.65,d/2+.006,w*.05,h*.08,W);for(const x of [-w*.27,w*.27])rod([x,h-.02,0],[x,h+.07,0],.02,S);}
 else if(f==='ventilation'){cabinet(S,false);const o=cyl(.23,.015,0,h*.5,d/2+.008,D);o.rotation.x=Math.PI/2;for(let i=0;i<8;i++){const t=i*Math.PI/4;rod([0,h*.5,d/2+.024],[.21*Math.cos(t),h*.5+.21*Math.sin(t),d/2+.024],.008,S);}for(const rr of [.08,.16,.22])ring(rr,.005,0,h*.5,d/2+.025,S);}
 else if(f==='gaine'){const o=new T.Mesh(new T.CylinderGeometry(w/2,w/2,d,16,1,true),a.mat(S,{side:T.DoubleSide}));o.rotation.x=Math.PI/2;o.position.y=h/2;a.g.add(o);for(const z of [-d/2,d/2])ring(w*.5,.012,0,h/2,z,S);}
 else if(f==='coude'){const pts=[];for(let i=0;i<=10;i++){const t=i*Math.PI/20;pts.push(new T.Vector3((w-h/2)*Math.cos(t)-w/2+h/4,h/2,(d-h/2)*Math.sin(t)-d/2+h/4));}const geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts),12,h/2,12,false);a.g.add(new T.Mesh(geo,a.mat(S,{side:T.DoubleSide})));}
 else if(f==='bouche'){const o=cyl(w/2,d,0,h/2,0,W);o.rotation.x=Math.PI/2;const p=cyl(w*.38,.009,0,h/2,d/2+.01,D);p.rotation.x=Math.PI/2;const q=cyl(w*.34,.009,0,h/2,d/2+.018,W);q.rotation.x=Math.PI/2;}
 else if(f==='clapet'){vessel(w,h,d,0,0,0,S);box(w*.96,h*.90,.014,0,h*.5,0,C.grey);box(w*.3,h*.35,.06,w*.30,h*.5,d/2+.02,C.red);}
 else if(f==='relevage'){cabinet(D,false);box(w,.025,d,0,h+.012,0,S);for(const x of [-w*.25,w*.25])rod([x,h,0],[x,h+.12,0],.028,S);handle(0,h+.03,0,.18);}
 else if(f==='vanne'){rod([-w/2,.035,0],[w/2,.035,0],.018,C.brass);rod([0,.035,0],[0,h*.75,0],.01,S);box(w*.7,.014,.025,w*.15,h*.85,0,B);}
 else if(f==='disconnecteur'){rod([-w/2,h*.6,0],[w/2,h*.6,0],.027,C.brass);for(const x of [-w*.28,0,w*.28]){rod([x,h*.6,0],[x,h,0],.009,C.brass);box(.035,.015,.05,x,h,0,B);}rod([0,0,0],[0,h*.6,0],.018,S);}
 else if(f==='filtre'){lathe([[0,0],[w*.35,.015],[w*.42,h*.80],[w*.30,h*.9],[0,h*.9]],'#ADC3C3');box(w,.04,d,0,h-.02,0,B);rod([-w*.65,h-.02,0],[w*.65,h-.02,0],.016,S);}
 else if(f==='tube'){rod([-w/2,h/2,0],[w/2,h/2,0],h*.5,C.grey);for(const x of [-w*.35,w*.35]){const o=ring(h*.50,.004,x,h/2,0,D);o.rotation.y=Math.PI/2;}}
 else if(f==='detecteur'){cabinet(W,false);cyl(.005,.002,0,h+.001,0,B);for(const x of [-w*.3,w*.3])cyl(.005,.006,x,.003,0,S);}
 else if(['interrupteur','prise','reseau','sortie'].includes(f)){
  box(w,h,d*.35,0,h/2,0,W);
  if(f==='interrupteur'){const N=k.includes('double')?2:1;for(let i=0;i<N;i++){const o=box(w*.7/N,h*.67,d*.5,(i-(N-1)/2)*w*.36,h/2,d*.15,W);o.rotation.x=.06;}}
  if(f==='prise'){box(w*.82,h*.77,d*.40,0,h*.58,d*.25,W);const p=cyl(w*.27,.002,0,h*.47,d*.5,D);p.rotation.x=Math.PI/2;const sh=new T.Shape();sh.absarc(0,0,w*.25,0,Math.PI*2,false);for(const x of [-.012,.012]){const hole=new T.Path();hole.absarc(x,0,.0045,0,Math.PI*2,true);sh.holes.push(hole);}const faceMesh=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.002,bevelEnabled:false,curveSegments:12}),a.mat(W));faceMesh.position.set(0,h*.47,d*.5+.002);a.g.add(faceMesh);rod([0,h*.62,d*.5],[0,h*.62,d*.5+.01],.0025,S);box(w*.84,.012,d*.8,0,h*.96,d*.4,S);}
  if(f==='reseau'){face(0,h*.5,d*.3,w*.42,h*.28,D);for(let i=0;i<8;i++)face(-w*.16+i*w*.045,h*.55,d*.3+.002,.001,.007,C.brass);}
  if(f==='sortie')pipe([[0,h*.5,0],[0,h*.5,d*.7],[0,.01,d*.7]],.006,D);
 }
 else if(f==='goulotte'){box(w,h,d,0,h/2,0,W);for(const yy of [.006,h-.006])box(w,.002,.002,0,yy,d/2+.001,C.grey);}
 else if(f==='chemin'){for(const z of [-d/2,d/2])for(const yy of [.025,h])rod([-w/2,yy,z],[w/2,yy,z],.003,S);for(let i=0;i<15;i++){const x=-w/2+i*w/14;pipe([[x,h,-d/2],[x,.025,-d/2],[x,.025,d/2],[x,h,d/2]],.003,S);}for(const x of [-w*.35,w*.35])box(.025,.025,d,x,.012,0,S);}
 else if(f==='bequille'){for(const z of [-d*.3,d*.3]){const o=cyl(h/2,.012,0,h/2,z,S);o.rotation.x=Math.PI/2;pipe([[0,h/2,z],[0,h/2,z+Math.sign(z)*d*.15],[w*.7,h/2,z+Math.sign(z)*d*.15]],.009,S);}}
 else if(f==='tirage')pipe([[0,0,-d*.4],[0,.02,d*.4],[0,h-.02,d*.4],[0,h,-d*.4]],.012,S);
 else if(f==='ferme-porte'){box(w,.07,.05,0,h/2,-d*.30,S);pipe([[w*.3,h*.7,-d*.3],[0,h*.7,d*.4],[-w*.35,h*.7,0]],.008,S);}
 else if(f==='serrure'){const o=cyl(w/2,d*.6,0,h*.6,0,C.brass);o.rotation.x=Math.PI/2;face(0,h*.6,d*.31,.004,.018,D);ring(.02,.003,0,.02,d*.55,S);rod([0,.02,d*.5],[0,h*.58,d*.5],.003,S);}
 else if(f==='joint'){box(w,h*.8,d,0,h*.6,0,S);box(w,h*.3,d*.6,0,h*.15,0,D);}
 else if(f==='plaque'){box(w,h,d,0,h/2,0,S);for(const x of [-w*.4,w*.4])for(const y of [h*.06,h*.94]){const o=cyl(.002,.001,x,y,d/2+.0005,D);o.rotation.x=Math.PI/2;}}
 else if(f==='routeur'){cabinet(W,false);for(let i=0;i<5;i++)face(-w*.35+i*w*.16,h*.45,d/2+.002,.009,.009,B);for(const x of [-w*.36,w*.36])rod([x,h,-d*.3],[x,h+.12,-d*.3],.004,D);}
 else if(f==='coffre'||f==='coffre-terrasse'){cabinet(f==='coffre'?D:C.wood,false);box(w*.9,h*.88,.01,0,h*.5,d/2+.006,f==='coffre'?C.grey:C.wood);handle(w*.28,h*.5,d/2+.013,.10,true);if(f==='coffre'){const o=cyl(.05,.01,-w*.16,h*.5,d/2+.02,D);o.rotation.x=Math.PI/2;}}
 else if(f==='cles'){box(w,h,.008,0,h/2,-d/2,W);for(const x of [-w/2,w/2])box(.008,h,d,x,h/2,0,W);for(const y of [.004,h-.004])box(w,.008,d,0,y,0,W);for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=-w*.33+i*w*.22,y=h*.15+j*h*.30;rod([x,y,-d*.4],[x,y+.01,-d*.1],.003,S);box(.04,.025,.002,x,y-.02,0,C.wood);ring(.009,.002,x,y+.002,-d*.08,S);}}
 else if(f==='destructeur'){cabinet(D,false);box(w,.045,d,0,h-.0225,0,W);box(w*.7,.002,.012,0,h+.002,0,D);face(0,h*.35,d/2+.002,w*.75,h*.4,C.grey);}
 else if(f==='archives'){cabinet(W,false);for(const x of [-w*.25,w*.25]){box(w*.48,h-.04,.012,x,h/2,d/2+.006,W);handle(x+(x<0?.12:-.12),h*.52,d/2+.012,.14,true);}box(.006,h,.006,0,h/2,d/2+.015,D);}
 else if(f==='bannettes'){for(let i=0;i<3;i++){vessel(w,.035,d,0,.015+i*h*.32,0,D,.004);}for(const x of [-w*.45,w*.45])rod([x,0,-d*.35],[x,h,-d*.35],.004,S);}
 else if(f==='agrafeuse'){box(w,.015,d,0,.0075,0,D);const p=box(w,.03,d*.95,0,h*.66,-d*.02,D);p.rotation.x=-.11;box(w*.6,.008,d*.8,0,.025,0,S);}
 else if(f==='perforateur'){box(w,.02,d,0,.01,0,D);const p=box(w*.95,.022,d*.8,0,h-.01,0,B);p.rotation.x=-.14;for(const x of [-w*.25,w*.25])rod([x,.02,0],[x,h-.01,0],.006,S);}
 else if(f==='palette'){for(const x of [-w*.4,0,w*.4])box(.11,h*.75,d,x,h*.375,0,D);for(let j=0;j<8;j++)box(w,h*.15,.065,0,h*.90,-d*.44+j*d*.126,B);for(const z of [-d*.4,0,d*.4])box(w,.025,.075,0,.014,z,D);}
 else if(f==='bac'){vessel(w,h-.14,d,0,.10,0,W,.01);box(w,.025,d,0,h-.025,0,W);for(const x of [-w*.35,w*.35])for(const z of [-d*.35,d*.35])cyl(.04,.025,x,.04,z,D).rotation.z=Math.PI/2;handle(0,h,d*.30,.16);}
 else if(f==='pelle'||f==='pelle-glace'){const ww=f==='pelle'?w:w*.9,dd=d*.52;if(f==='pelle')vessel(ww,h*.65,dd,0,0,d*.16,S,.002);else{for(const x of [-ww/2,ww/2])box(.002,h*.65,dd,x,h*.325,d*.16,S);for(const z of [-dd/2,dd/2])box(ww,h*.65,.002,0,h*.325,d*.16+z,S);for(let i=0;i<6;i++)box(ww/8,.002,dd,-ww*.44+i*ww*.176,.001,d*.16,S);}rod([0,h*.32,-d*.10],[0,h*.32,-d*.5],.01,S);}
 else if(f==='thermometre'){box(w,h,d,0,h/2,0,W);const o=cyl(w*.37,.003,0,h*.6,d/2+.004,D);o.rotation.x=Math.PI/2;rod([0,h*.6,d/2+.008],[w*.2,h*.8,d/2+.008],.002,C.red);}
 else if(f==='evaporateur'){cabinet(S,false);for(const x of [-w*.25,w*.25]){const o=cyl(h*.38,.015,x,h*.53,d/2+.01,D);o.rotation.x=Math.PI/2;for(const rr of [.04,.08,.115])ring(rr,.003,x,h*.53,d/2+.022,S);for(let j=0;j<6;j++){const t=j*Math.PI/3;rod([x,h*.53,d/2+.024],[x+.11*Math.cos(t),h*.53+.11*Math.sin(t),d/2+.024],.003,S);}}}
 else if(f==='lanieres'){box(w,.04,d,0,h-.02,0,S);for(let i=0;i<10;i++)box(w*.105,h-.04,.003,-w*.45+i*w*.10,(h-.04)/2,(i%2)*.004,glass);}
 else if(f==='tri'){legs(h-.04);const hole=new T.Shape();hole.moveTo(-w/2,-d/2);hole.lineTo(w/2,-d/2);hole.lineTo(w/2,d/2);hole.lineTo(-w/2,d/2);hole.closePath();const p=new T.Path();p.absellipse(w*.30,0,.12,.12,0,Math.PI*2,true);hole.holes.push(p);const o=new T.Mesh(new T.ExtrudeGeometry(hole,{depth:.006,bevelEnabled:false,curveSegments:12}),a.mat(S));o.rotation.x=-Math.PI/2;o.position.y=h;a.g.add(o);a.g.children.filter(o=>o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.position.y-(h-.025))<.001).forEach(o=>o.removeFromParent());vessel(.35,.25,.35,w*.30,.10,0,D);}
 else if(f==='ecaillage'){legs(.63);vessel(w,.25,d,0,.65,0,S);grid(w*.9,d*.85,.83,0,0,18);pipe([[w*.35,.9,-d*.35],[w*.35,1.10,-d*.35],[w*.35,1.10,-.05]],.012,S);}
 else if(['timbre','passe','lave-verres','boissons'].includes(f)){
  if(f==='boissons'){for(const x of [-w/2,w/2])box(.025,h,d,x,h/2,0,S);box(w,h,.025,0,h/2,-d/2,S);for(const y of [.10,.40,.65,h-.015])box(w,.025,d,0,y,0,S);box(w*.93,h*.82,.003,0,h*.50,-d/2+.02,D);}
  else cabinet(S);
  if(f==='timbre'){for(const y of [h*.32,h*.69]){box(w*.93,h*.34,.012,0,y,d/2+.006,S);handle(0,y+h*.09,d/2+.017,w*.32);box(w*.93,.004,.004,0,y-h*.17,d/2+.014,D);}}
  else {const N=f==='lave-verres'?1:2;for(let i=0;i<N;i++){const x=(i-(N-1)/2)*w*.49;box(w*(N===1?.93:.47),h*.74,.012,x,h*.49,d/2+.006,f==='boissons'?glass:S);handle(x,h*.75,d/2+.017,w*.23);}}
  if(f==='lave-verres'){face(0,h*.91,d/2+.005,w*.76,h*.07,D);box(w*.9,.008,.008,0,h*.12,d/2+.013,D);}if(f==='passe')box(w*.96,.006,.006,0,h*.86,d/2+.018,D);
 }
 else if(f==='etagere-passe'){for(const x of [-w*.43,w*.43])rod([x,0,0],[x,h,0],.015,S);for(const y of [h*.5,h])box(w,.025,d,0,y,0,S);}
 else if(f==='infra'){box(w,.06,.10,0,h-.03,0,S);for(const x of [-w*.28,w*.28]){rod([x,h-.06,0],[x,h*.6,0],.006,S);lathe([[.105,0],[.12,.012],[.07,.15],[.025,.18]],S).position.set(x,0,0);cyl(.07,.005,x,.01,0,'#AD7C59');}}
 else if(f==='chauffe-tasses'){for(const x of [-w*.45,w*.45])for(const z of [-d*.4,d*.4])rod([x,.02,z],[x,h,z],.012,S);for(const y of [.04,h*.5,h]){box(w,.025,d,0,y-.012,0,S);for(let j=0;j<8;j++)box(w*.85,.002,.003,0,y+.001,-d*.35+j*d*.1,D);}}
 else if(f==='rince-verre'){vessel(w,h*.6,d,0,0,0,S);cyl(.035,.02,0,h*.65,0,D);for(let i=0;i<5;i++){const t=i*Math.PI*2/5;rod([0,h*.8,0],[.06*Math.cos(t),h*.8,.06*Math.sin(t)],.006,S);}}
 else if(['egouttoir','egouttures'].includes(f)){vessel(w,h*.7,d,0,0,0,S,.002);grid(w*.9,d*.9,h*.75,0,0,18);}
 else if(f==='glace'){vessel(w,h,d,0,0,0,S);box(w*.52,.004,d*.98,-w*.22,h+.002,0,S);handle(-w*.20,h+.008,d*.2,.12);}
 else if(f==='pichet'){lathe([[0,0],[w*.42,0],[w*.47,h],[w*.45,h],[w*.40,.005],[0,.005]],S);pipe([[w*.44,h*.8,0],[w*.73,h*.8,0],[w*.73,h*.3,0],[w*.44,h*.3,0]],.006,S);const p=new T.Shape();p.moveTo(-.02,0);p.lineTo(.02,0);p.lineTo(0,.028);p.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(p,{depth:.002,bevelEnabled:false}),a.mat(S));o.rotation.x=-Math.PI/2;o.position.set(0,h,w*.42);a.g.add(o);}
 else if(f==='marc'){vessel(w,h,d,0,0,0,D,.004);rod([-w*.5,h*.85,0],[w*.5,h*.85,0],.014,S);}
 else if(f==='tasseur'){cyl(w/2,.018,0,.009,0,S);lathe([[0,.018],[w*.14,.018],[w*.21,h*.72],[w*.3,h*.9],[w*.15,h],[0,h]],D);}
 else if(f==='tapis'){box(w,.008,d,0,.004,0,D);box(w,h,.012,0,h/2,-d/2,D);for(let i=0;i<6;i++)box(w*.7,.002,.003,0,.009,-d*.25+i*d*.10,C.grey);}
 else if(f==='shaker'){lathe([[0,0],[w*.38,0],[w*.5,h*.68],[w*.46,h*.80],[w*.25,h*.88],[w*.25,h],[0,h]],S);for(const y of [h*.68,h*.80])ring(w*.475,.002,0,y,0,D,true);}
 else if(f==='passoire-bar'){const o=new T.Mesh(new T.CircleGeometry(w/2,16),a.mat(S,{side:T.DoubleSide}));o.rotation.x=-Math.PI/2;o.position.set(0,.006,d*.18);a.g.add(o);rod([0,.008,0],[0,.008,-d/2],.009,S);for(let i=0;i<22;i++){const t=i*Math.PI*2/22;ring(.004,.0015,Math.cos(t)*w*.46,.01,d*.18+Math.sin(t)*w*.46,S);}}
 else if(f==='doseur'){lathe([[w*.5,0],[w*.14,h*.5],[w*.5,h],[w*.46,h],[w*.12,h*.52],[w*.46,.004],[w*.5,0]],S);}
 else if(f==='cuillere'){rod([0,h*.7,-d/2],[0,h*.7,d*.28],.002,S);ball(w*.5,h*.25,d*.1,0,h*.25,d*.40,S);}
 else if(f==='pilon'){rod([0,h/2,-d/2],[0,h/2,d*.38],h*.25,C.wood);cyl(w*.48,.035,0,h/2,d*.42,D).rotation.x=Math.PI/2;}
 else if(f==='sirops'){for(const [y,z] of [[.06,d*.25],[h*.50,-d*.25]]){box(w,.012,d*.5,0,y,z,D);box(w,.06,.01,0,y+.03,z+d*.25,D);}for(const x of [-w/2,w/2])box(.01,h,d,x,h/2,0,S);}
 else if(f==='porte-tasses'){box(w,.035,.015,0,h*.65,0,S);for(let i=0;i<6;i++){const x=-w*.42+i*w*.168;pipe([[x,h*.65,0],[x,h*.65,d*.7],[x,h*.9,d*.8]],.005,S);}}
 else if(f==='range-verres'){for(let i=0;i<5;i++)for(const x of [-w*.40+i*w*.20-.015,-w*.40+i*w*.20+.015])rod([x,.02,-d/2],[x,.02,d/2],.005,S);for(const z of [-d*.42,d*.42])rod([-w/2,h,z],[w/2,h,z],.006,S);}
 else if(f==='bouteilles'){for(const x of [-w/2,w/2])box(.015,h,d,x,h/2,0,C.wood);box(w,h,.012,0,h/2,-d/2,C.wood);for(let i=1;i<4;i++)box(.01,h,d,-w/2+i*w/4,h/2,0,C.wood);for(let j=0;j<=5;j++)box(w,.01,d,0,j*(h-.01)/5+.005,0,C.wood);}
 else if(f==='consigne'){vessel(w,h,d,0,0,0,B,.006);for(let i=1;i<4;i++)box(.004,h*.9,d,-w/2+i*w/4,h*.45,0,B);for(let j=1;j<3;j++)box(w,h*.9,.004,0,h*.45,-d/2+j*d/3,B);}
 else if(f==='housse'||f==='housse-mobilier'){box(w,.008,d,0,h,0,'#949F95');for(const x of [-w/2,w/2])box(.008,h,d,x,h/2,0,'#949F95');for(const z of [-d/2,d/2])box(w,h,.008,0,h/2,z,'#949F95');for(const z of [-d*.38,d*.38])box(w,.002,.005,0,h+.006,z,D);}
 else if(f==='ratelier'){for(const x of [-w*.45,w*.45])for(const z of [-d*.4,d*.4])rod([x,0,z],[x,h,z],.018,S);for(const y of [.15,h*.42,h*.7,h])grid(w,d,y,0,0,16);}
 else if(f==='porte-paniers'){for(const x of [-w*.42,w*.42])pipe([[x,0,d/2],[x,h,-d/2],[x,0,-d/2]],.013,S);for(let i=0;i<7;i++)rod([-w/2,h*i/6,d/2-d*i/6],[w/2,h*i/6,d/2-d*i/6],.007,S);}
 else if(f==='lave-linge'||f==='seche-linge'){cabinet(W,false);const o=cyl(w*.31,.025,0,h*.45,d/2+.012,D);o.rotation.x=Math.PI/2;ring(w*.28,.016,0,h*.45,d/2+.03,S);const p=cyl(w*.24,.004,0,h*.45,d/2+.033,'#8AA9AE');p.rotation.x=Math.PI/2;face(0,h*.9,d/2+.003,w*.85,h*.08,D);for(const x of [-w*.28,w*.28])cyl(.026,.01,x,h*.9,d/2+.01,W).rotation.x=Math.PI/2;if(f==='seche-linge')for(let i=0;i<7;i++)face(-w*.32+i*w*.106,h*.12,d/2+.003,.025,.045,D);}
 else if(f==='sac'){ball(w/2,h*.40,d/2,0,h*.40,0,'#B3A58A');pipe([[-w*.15,h*.68,0],[0,h,0],[w*.15,h*.68,0]],.03,'#B3A58A');rod([-w*.16,h*.80,0],[w*.16,h*.80,0],.008,D);}
 else if(f==='butoir'){box(w,h,.018,0,h/2,-d/2,S);box(w*.8,h*.9,d,0,h/2,0,D);for(const y of [h*.15,h*.85])face(0,y,d/2+.001,.024,.024,S);}
 else if(f==='rampe'){const p=new T.Shape();p.moveTo(-d/2,0);p.lineTo(d/2,h*.8);p.lineTo(d/2,h);p.lineTo(-d/2,h*.2);p.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(p,{depth:w,bevelEnabled:false}),a.mat(S));o.rotation.y=-Math.PI/2;o.position.x=w/2;a.g.add(o);for(const x of [-w/2,w/2])rod([x,h*.2,-d/2],[x,h,d/2],.018,S);}
 else if(f==='sonnette'){cabinet(S,false);cyl(w*.22,.01,0,h*.5,d/2+.005,B).rotation.x=Math.PI/2;}
 else if(f==='boite-documents'){vessel(w,h,d,0,0,0,W);box(w*.98,.025,d*1.1,0,h+.012,0,S);face(0,h*.7,d/2+.003,w*.7,.02,D);}
 else if(f==='megots'){cabinet(S,false);for(const x of [-w*.25,w*.25]){const o=cyl(.012,.002,x,h*.83,d/2+.002,D);o.rotation.x=Math.PI/2;}box(w*.6,h*.5,.005,0,h*.35,d/2+.006,C.grey);}
 else if(f==='coupe-vent'){for(const x of [-w/2,w/2]){cyl(.045,h,x,h/2,0,D);box(.15,.012,d,x,.006,0,S);}box(w,h*.9,.006,0,h*.5,0,B);}
 else if(f==='barre-tapis'){box(w,h*.5,d,0,h*.25,0,S);for(let i=0;i<6;i++)box(w*.08,.001,d*.5,-w*.4+i*w*.16,h*.5+.001,0,D);}
 else if(f==='gratte'){vessel(w,.06,d,0,0,0,D,.015);for(const x of [-w*.40,w*.40])for(let i=0;i<10;i++)rod([x,.06,-d*.40+i*d*.09],[x+Math.sign(x)*-.06,h,-d*.4+i*d*.09],.007,C.wood);grid(w*.6,d*.85,.075,0,0,12,D);}
 else if(f==='enrouleur'){box(w,.03,d,0,h*.7,0,S);for(const x of [-w*.35,w*.35])pipe([[x,h,-d*.4],[x,0,-d*.4],[x,.03,d*.4]],.009,S);}
 else if(f==='passe-cable'){lathe([[w*.4,0],[w*.5,0],[w*.5,h],[w*.35,h],[w*.35,0]],D);box(w*.62,.003,w*.8,0,h+.001,0,D);}
 else if(f==='obturateur'){cyl(w*.5,.005,0,.0025,0,W);for(const x of [-w*.2,w*.2])cyl(.003,h,x,h/2,0,W);}
 else if(f==='clip'){box(w,.009,d,0,.005,0,B);box(w,.009,d,0,h-.005,0,B);cyl(.009,d, -w*.4,h*.5,0,S).rotation.x=Math.PI/2;}
 else if(f==='niveau'){box(w,h,d,0,h/2,0,'#D6AF45');for(const x of [-w*.30,0,w*.30]){box(.032,.016,d+.002,x,h/2,0,B);box(.004,.010,.002,x,h/2,d/2+.002,W);}}
 else if(f==='etiquette'){box(w,h,d,0,h/2,0,D);face(0,h/2,d/2+.002,w*.9,h*.8,W);}
 else if(f==='bagues'){for(let i=0;i<5;i++){const o=ring(.007,.003,-w*.4+i*w*.2,h/2,0,i%2?B:C.red);o.rotation.x=Math.PI/2;}}
 else if(f==='panier'){vessel(w,h,d,0,0,0,S,.002);for(const x of [-w/2,w/2])for(let i=0;i<8;i++)box(.003,h,.004,x,h/2,-d*.43+i*d*.12,D);grid(w,d,h,0,0,14);handle(0,h+.01,0,.07);}
 else if(f==='rehausse'){for(const y of [.005,h-.005]){for(const x of [-w/2,w/2])box(.012,.01,d,x,y,0,B);for(const z of [-d/2,d/2])box(w,.01,.012,0,y,z,B);}for(let i=0;i<6;i++)for(const z of [-d/2,d/2])box(.01,h,.01,-w*.46+i*w*.184,h/2,z,B);}
 else if(f==='porte-sacs'){for(const x of [-w/2,w/2])pipe([[x,h,0],[x,.02,0],[x,.02,d*.8]],.006,S);rod([-w/2,h,0],[w/2,h,0],.008,S);}
 else if(f==='bouchon'){cyl(w/2,.012,0,.006,d*.3,D);for(let i=0;i<10;i++)ring(.004,.0015,0,.008,d*.22-i*d*.07,S,i%2===0);}
 else if(f==='collier'){ring(w*.38,.007,0,h*.5,0,S);rod([0,h*.5,-.025],[0,h*.5,-d],.007,S);box(w*.6,.02,.005,0,h*.5,-d,S);}
 else if(f==='flexible'){rod([-w/2,h/2,0],[w/2,h/2,0],h*.35,S);for(const x of [-w/2,w/2]){const o=cyl(h*.5,.03,x,h/2,0,C.brass);o.rotation.z=Math.PI/2;}for(let i=0;i<35;i++){const o=ring(h*.38,.001,-w*.45+i*w*.9/34,h/2,0,D);o.rotation.y=Math.PI/2;}}
 else if(f==='robinet'){pipe([[-w*.2,h*.6,-d*.45],[0,h*.6,-d*.15],[0,h*.6,d*.38],[0,h*.3,d*.38]],.017,C.brass);rod([0,h*.6,-d*.15],[0,h,-d*.15],.007,S);box(w,.012,.025,0,h,-d*.15,B);}
 else if(f==='guide'){box(w,h,.01,0,h/2,-d/2,S);for(const x of [-w*.35,w*.35])cyl(.022,h*.8,x,h/2,d*.2,D);for(const y of [h*.15,h*.85]){const o=cyl(.018,w*.8,0,y,d*.2,D);o.rotation.z=Math.PI/2;}}
 else if(f==='entonnoir'){lathe([[.012,0],[.012,h*.4],[w/2,h],[w/2-.002,h],[.009,h*.4],[.009,0],[.012,0]],W);}
 else if(f==='sachet'){box(w,h,d,0,h/2,0,W);for(const z of [-d*.45,d*.45])box(w,.001,.003,0,h+.001,z,C.grey);}
 else if(f==='plaque-texte'){box(w,h,d,0,h/2,0,S);label={w:w*.94,h:h*.85,x:0,y:h/2,z:d/2+.001,lignes:['À renseigner'],fond:'#E9EDE7',encre:D};}
 else throw Error('Générateur20 absent : '+f);
 const g=new T.Group();g.add(fusionner(a.g));let text=null;if(label)text=panneauTexte(g,label);
 const bb=new T.Box3().setFromObject(g),center=bb.getCenter(new T.Vector3());g.position.set(-center.x,-bb.min.y,-center.z);const root=new T.Group();root.add(g);root.name=s.name;root.userData.catalogueId=s.id;root.userData.nomProfessionnel=s.name;
 if(text){root.ecrire=v=>text.ecrire(v);root.userData.ecrire=root.ecrire;root.userData.lireTexte=text.lire;}
 return root;
}
export function lireEtat20(g){return {version:1,id:g.userData.catalogueId,...(g.userData.lireTexte?{lignes:g.userData.lireTexte()}:{} )};}
export function appliquerEtat20(g,e){const expected=g.userData.lireTexte?['version','id','lignes']:['version','id'];if(!e||Object.keys(e).sort().join()!==expected.sort().join()||e.version!==1||e.id!==g.userData.catalogueId)throw Error('État20 incompatible');const next=g.userData.lireTexte?validerLignes(e.lignes):null;if(next)g.ecrire(next);return g;}
