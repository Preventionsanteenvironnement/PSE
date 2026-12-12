import * as T from 'three';import {atelier,fusionner} from '../restaurant14/commun.mjs';import {rectVessel,INOX} from '../restaurant11/volumes.mjs';
export function creerDetail18(s){const a=atelier(),k=s.key,[w,h,d]=s.conception,steel='#B9C9CB',dark='#293E40',white='#ECEEE7',green='#4C987C';
 if(k==='rail-bons'){a.box(w,.06,.015,0,.03,0,steel);a.rod([-w/2,.014,.017],[w/2,.014,.017],.009,steel);}
 else if(k==='pince-bon'){a.box(w,h,.004,0,h/2,0,steel);a.ring(.008,.002,0,.04,.008,dark);a.box(.018,.014,.012,0,.007,.004,dark);}
 else if(k==='bobine-caisse'){const o=a.cyl(.04,.08,0,.04,0,white);o.rotation.x=Math.PI/2;for(const z of [-.041,.041]){const v=a.cyl(.009,.001,0,.04,z,dark);v.rotation.x=Math.PI/2;}}
 else if(k==='tiroir-monnaie'){a.box(w,.012,d,0,.006,0,dark);for(const x of [-w/2,w/2])a.box(.008,h,d,x,h/2,0,steel);for(const z of [-d/2,d/2])a.box(w,h,.008,0,h/2,z,steel);for(const x of [-.12,-.04,.04,.12])a.box(.006,.05,.24,x,.037,.06,dark);a.box(w,.05,.006,0,.037,-.07,dark);for(const x of [-.12,-.04,.04,.12])a.box(.03,.008,.12,x,.06,.02,steel);}
 else if(k==='poussoir-froid'){a.cyl(.06,.018,0,.06,0,white).rotation.x=Math.PI/2;a.cyl(.044,.075,0,.06,.03,green).rotation.x=Math.PI/2;}
 else if(k==='panier-siphon'){a.cyl(.08,.007,0,.0035,0,steel);for(let i=0;i<24;i++){const t=i*Math.PI/12; a.rod([.075*Math.cos(t),.007,.075*Math.sin(t)],[.075*Math.cos(t),.13,.075*Math.sin(t)],.0018,steel);}for(const y of [.015,.075,.13])a.ring(.076,.002,0,y,0,steel).rotation.x=Math.PI/2;}
 else if(k==='crepine'){a.cyl(.045,.004,0,.002,0,steel);for(let i=0;i<16;i++){const t=i*Math.PI/8;a.rod([.01*Math.cos(t),.004,.01*Math.sin(t)],[.037*Math.cos(t),.025,.037*Math.sin(t)],.0018,steel);}a.ring(.039,.003,0,.025,0,steel).rotation.x=Math.PI/2;}
 else if(k==='surverse'){const o=new T.Mesh(new T.CylinderGeometry(.0225,.0225,.24,16,1,true),new T.MeshStandardMaterial({color:steel,metalness:.8,roughness:.3,side:T.DoubleSide}));o.position.y=.12;a.g.add(o);}
 else if(k==='goupillon'||k==='brosse-joint'){a.rod([0,.02,-d/2],[0,.02,d/2],k==='goupillon'?.003:.009,dark);for(let i=0;i<12;i++)for(let j=0;j<6;j++){const t=j*Math.PI/3,z=d*.05+i*d*.024,rr=k==='goupillon'?.025:.014;a.rod([0,.02,z],[Math.cos(t)*rr,.02+Math.sin(t)*rr,z],.0012,white);}}
 else if(k==='filtre-chicane'){for(const x of [-.195,.195])a.box(.01,.4,.04,x,.2,0,steel);for(const y of [.005,.395])a.box(.4,.01,.04,0,y,0,steel);for(let i=0;i<11;i++){const b=a.box(.025,.38,.006,-.17+i*.034,.20,0,steel);b.rotation.y=.65;}}
 else if(k==='cache-vis'){for(const x of [-.04,.04])for(const z of [-.04,.04])a.cyl(.009,.012,x,.006,z,white);}
 else if(k==='cle-trappe'){a.ring(.024,.004,0,.052,0,steel);a.box(.008,.035,.008,0,.0175,0,steel);a.box(.025,.008,.012,0,.006,0,steel);}
 else if(k.startsWith('compteur')){a.box(w,h,d*.7,0,h/2,0,k==='compteur-eau'?steel:white);a.box(w*.7,h*.4,.005,0,h*.6,d*.36,dark);for(let i=0;i<5;i++){a.box(.007,.018,.002,-.033+i*.016,h*.6,d*.36+.004,green);}if(k==='compteur-eau')for(const x of [-.085,.085])a.cyl(.024,.045,x,.06,0,steel).rotation.z=Math.PI/2;}
 else if(k==='bac-condensats')rectVessel(a.g,w,d,h,INOX);
 else if(k==='sangle-roll'){a.box(w,.045,.006,0,.0225,0,green);a.box(.08,.035,.02,.15,.022,0,steel);a.box(.04,.018,.004,.15,.022,.012,dark);}
 else if(k==='filet-roll'||k==='grille-insectes'){const n=k==='filet-roll'?9:20;for(let i=0;i<=n;i++){a.rod([-w/2+i*w/n,0,0],[-w/2+i*w/n,h,0],.0015,dark);a.rod([-w/2,i*h/n,0],[w/2,i*h/n,0],.0015,dark);}if(k==='grille-insectes')for(const x of [-w/2,w/2])a.box(.015,h,.025,x,h/2,0,white);}
 else if(k==='corniere-colis'){a.box(.05,h,.003,0,h/2,-.024,'#B39B73');a.box(.003,h,.05,-.024,h/2,0,'#B39B73');}
 else if(k==='cale-roue'){const sh=new T.Shape();sh.moveTo(-.06,0);sh.lineTo(.06,0);sh.lineTo(.06,.07);sh.closePath();const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:false}),a.mat(dark));m.position.z=-.035;a.g.add(m);}
 else if(k==='tickets-vestiaire'){for(let i=0;i<4;i++){a.box(.045,.004,.12,-.075+i*.05,.002,0,i%2?white:'#C9B374');a.box(.008,.001,.025,-.075+i*.05,.005,0,dark);}}
 else if(k==='protection-clavier'){a.box(w,.012,d,0,.006,0,'#C6DCD6');for(let i=0;i<12;i++)for(let j=0;j<4;j++)a.box(.018,.005,.024,-.135+i*.024,.015,-.05+j*.03,white);}
 else if(k==='tampon-ardoise'){a.box(w,.012,d,0,.006,0,dark);a.box(w,.028,d,0,.026,0,'#B49B73');}
 else if(k==='couverture-deployee'){a.box(w,.004,d,0,.002,0,'#CDC7B2');for(let i=0;i<9;i++)a.box(.001,.001,d,-.5+i*.125,.004,0,'#A9A793');for(const x of [-.45,.45])a.box(.025,.004,.12,x,.004,-.51,dark);}
 else throw Error('Détail18 inconnu '+k);
 const g=fusionner(a.g),bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3());g.position.set(-c.x,-bb.min.y,-c.z);const root=new T.Group();root.add(g);root.name=s.name;root.userData.catalogueId=s.id;return root;
}
