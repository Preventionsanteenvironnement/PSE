import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
// Every accessory is an independent, hollow or solid volume: no billboard substitutes.
export function creerSecurite(spec){
 const g=new T.Group(),mats={};
 const mat=(key)=>mats[key]||(mats[key]=key==='glass'?new T.MeshPhysicalMaterial({color:'#c6dce1',roughness:.08,metalness:0,transparent:true,opacity:.38,depthWrite:false,side:T.DoubleSide}):new T.MeshStandardMaterial({color:({metal:'#b9c3c6',china:'#f8f6e8',accent:'#567363',cloth:'#e6dfc9',wicker:'#b88d50',dark:'#374e48',silicone:'#a14b3f',wood:'#c9a36b',board:'#7f9b86',blue:'#448baf',yellow:'#e9bf49',bristle:'#ccc7af',soap:'#ece6ce',red:'#b34b3c',card:'#b68b58',yellow:'#d8ba51',white:'#f2f1e7'})[key],roughness:key==='metal'?.24:.68,metalness:key==='metal'?.85:0,side:T.DoubleSide}));
 const mesh=(geo,m,parent=g)=>{const a=new T.Mesh(geo,m);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;};
 const box=(w,h,d,x,y,z,m,r=.002,parent=g)=>{const a=mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)),m,parent);a.position.set(x,y,z);return a;};
 const sphere=(r,x,y,z,m,scale=[1,1,1])=>{const a=mesh(new T.SphereGeometry(r,24,16),m);a.position.set(x,y,z);a.scale.set(...scale);return a;};
 const lathe=(p,m,parent=g)=>mesh(new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),56),m,parent);
 const tube=(p,r,m,parent=g)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),32,r,8,false),m,parent);
 const ring=(r,t,y,m,parent=g)=>{const a=mesh(new T.TorusGeometry(r,t,8,64),m,parent);a.rotation.x=Math.PI/2;a.position.y=y;return a;};
 const bowl=(r,h,m)=>lathe([[0,0],[r*.35,0],[r*.62,h*.15],[r*.88,h*.62],[r,h*.96],[r,h],[r*.94,h],[r*.82,h*.62],[r*.56,h*.20],[0,h*.14]],m);
 const plate=(r,h,m)=>lathe([[0,0],[r*.48,0],[r*.62,h*.1],[r*.83,h*.7],[r,h*.85],[r,h],[r*.88,h],[r*.65,h*.35],[0,h*.35]],m);
 const k=spec.safetyKind,M=()=>mat('metal'),D=()=>mat('dark');
 const text=(lines,w,h,x,y,z,color='#30493d',bg='#eeeadd')=>{const c=document.createElement('canvas');c.width=512;c.height=512;const cx=c.getContext('2d');cx.fillStyle=bg;cx.fillRect(0,0,512,512);cx.fillStyle=color;cx.textAlign='center';cx.font='bold 43px sans-serif';lines.split('|').forEach((a,i,ar)=>cx.fillText(a,256,256+(i-(ar.length-1)/2)*70));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const a=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.8}));a.position.set(x,y,z);return a;};
 const hollow=(w,h,d,m)=>{box(w,.009,d,0,.005,0,m);for(const x of [-w/2,w/2])box(.008,h,d,x,h/2,0,m);for(const z of [-d/2,d/2])box(w,h,.008,0,h/2,z,m);};
 if(k==='probe'){
  box(.06,.025,.10,0,.013,.075,D(),.007);box(.044,.002,.032,0,.027,.077,mat('accent'),.002);tube([[0,.012,.022],[0,.012,-.12]],.002,M());const a=text('--',.032,.024,0,.028,.077);a.rotation.x=-Math.PI/2;
 }else if(k==='carton'||k==='torn'){
  box(.40,.28,.30,0,.14,0,mat('card'),.003);box(.045,.002,.30,0,.281,0,mat('cloth'));for(const x of [-.198,.198])box(.001,.26,.002,x,.14,0,D(),.0002);text('LIVRAISON',.22,.075,0,.16,.152,'#443a2b','#b68b58');
  if(k==='torn'){const sh=new T.Shape();sh.moveTo(-.07,-.04);sh.lineTo(-.04,.01);sh.lineTo(-.06,.055);sh.lineTo(.015,.03);sh.lineTo(.06,.055);sh.lineTo(.04,-.02);sh.lineTo(.07,-.04);sh.closePath();const a=mesh(new T.ShapeGeometry(sh),D());a.position.set(.04,.12,.154);const flap=box(.08,.003,.08,.07,.29,-.06,mat('card'));flap.rotation.z=.20;}
 }else if(k==='crate'){
  for(const z of [-.17,.17])for(let i=0;i<4;i++)box(.50,.035,.01,0,.025+i*.05,z,mat('card'));for(const x of [-.245,.245])for(let i=0;i<4;i++)box(.01,.035,.35,x,.025+i*.05,0,mat('card'));for(const x of [-.24,.24])for(const z of [-.165,.165])box(.02,.22,.02,x,.11,z,mat('card'));for(let i=0;i<7;i++)box(.055,.01,.34,-.21+i*.07,.008,0,mat('card'));
 }else if(k==='can'){
  lathe([[0,0],[.052,0],[.055,.006],[.053,.14],[.055,.145],[.05,.15],[0,.162]],M());for(const y of [.006,.145])ring(.054,.002,y,M());for(let i=0;i<6;i++)ring(.053,.0008,.02+i*.02,M());text('ALTÉRÉE',.065,.035,0,.075,.054,'#8a3026','#ded9c8');
 }else if(k==='lid'){
  box(.325,.004,.265,0,.002,0,M(),.01);for(const x of [-.16,.16])box(.006,.010,.26,x,.006,0,M());for(const z of [-.13,.13])box(.32,.010,.006,0,.006,z,M());
 }else if(k==='label'){
  box(.1,.001,.07,0,.0005,0,mat('white'));const a=text('PRODUIT : ___|DATE : ___|LOT : ___',.094,.06,0,.0012,0);a.rotation.x=-Math.PI/2;
 }else if(k==='socket'){
  box(.09,.09,.025,0,.045,0,mat('white'),.008);const a=mesh(new T.CylinderGeometry(.025,.025,.008,32),mat('soap'));a.rotation.x=Math.PI/2;a.position.set(0,.045,.016);for(const x of [-.009,.009])sphere(.004,x,.045,.022,D(),[1,1,.25]);
 }else if(k==='cable'||k==='damaged'){
  const points=[[-.23,.013,-.04],[-.17,.013,-.07],[-.08,.013,.06],[.01,.013,.08],[.10,.013,-.02],[.21,.013,-.04]];
  if(k==='cable')tube(points,.008,D());else {tube(points.slice(0,3),.008,D());tube(points.slice(3),.008,D());for(let i=0;i<3;i++)tube([[-.08,.013+i*.003,.06],[-.03,.014+i*.002,.07],[.01,.013+i*.002,.08]],.0015,mat(i===0?'blue':i===1?'card':'yellow'));}box(.035,.024,.05,-.235,.013,-.04,D());for(const x of [-.245,-.225])tube([[x,.013,-.065],[x,.013,-.085]],.002,M());box(.035,.024,.04,.22,.013,-.04,D());
 }else if(k==='puddle'){
  const sh=new T.Shape();sh.moveTo(-.3,0);sh.bezierCurveTo(-.3,-.25,.12,-.17,.18,-.12);sh.bezierCurveTo(.4,-.08,.28,.25,.07,.18);sh.bezierCurveTo(-.1,.12,-.27,.20,-.3,0);const a=mesh(new T.ExtrudeGeometry(sh,{depth:.002,bevelEnabled:false}),mat('glass'));a.rotation.x=-Math.PI/2;for(let i=0;i<3;i++){const t=ring(.025+i*.012,.0006,.0025,mat('blue'));t.position.x=.08;t.scale.z=.45;}
 }else if(k==='glass'){
  for(let i=0;i<7;i++){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.025+(i%3)*.008,.01);sh.lineTo(.014,.055);sh.closePath();const a=mesh(new T.ExtrudeGeometry(sh,{depth:.002,bevelEnabled:false}),mat('glass'));a.rotation.set(-Math.PI/2,0,i*.7);a.position.set(Math.cos(i*2.4)*.11,.004+((i%3)*.015),Math.sin(i*2.4)*.09);}const a=lathe([[.035,0],[.043,.05],[.039,.055],[.032,.005]],mat('glass'));a.position.set(-.04,0,0);a.rotation.z=.35;
 }else if(k==='kniferack'){
  box(.35,.15,.16,0,.075,0,mat('accent'),.008);for(let i=0;i<6;i++)box(.005,.001,.09,-.13+i*.052,.151,0,D(),.001);for(let i=0;i<3;i++)box(.018,.055,.025,-.13+i*.052,.175,0,D(),.004);
 }else if(k==='truck'){
  for(const x of [-.20,.20])tube([[x,.12,0],[x,1.1,0],[x*.75,1.15,-.03]],.018,mat('blue'));tube([[-.15,1.15,-.03],[.15,1.15,-.03]],.018,mat('blue'));for(const y of [.30,.60,.90])tube([[-.20,y,0],[.20,y,0]],.012,M());box(.45,.018,.32,0,.055,.12,M());for(const x of [-.23,.23]){const a=mesh(new T.CylinderGeometry(.095,.095,.055,32),D());a.rotation.z=Math.PI/2;a.position.set(x,.10,-.01);sphere(.028,x,.10,-.01,M(),[.3,1,1]);}
 }else if(k==='barrier'){
  for(const x of [-.50,.50]){box(.12,.025,.20,x,.013,0,D());tube([[x,.02,0],[x,.93,0]],.015,mat('red'));}for(const y of [.30,.70])box(1.05,.07,.025,0,y,0,mat('white'));for(let i=0;i<8;i++){const a=box(.07,.07,.027,-.47+i*.135,.70,0,mat('red'));a.rotation.z=.35;}
 }else if(k==='phone'){
  box(.20,.05,.19,0,.03,0,D(),.01);for(const x of [-.07,.07])box(.035,.06,.16,x,.08,0,D(),.01);tube([[-.07,.105,-.05],[0,.105,-.05],[.07,.105,-.05]],.018,D());box(.06,.002,.03,0,.057,-.04,mat('accent'));for(let i=0;i<3;i++)for(let j=0;j<4;j++)box(.012,.006,.012,-.02+i*.02,.058,.0+j*.018,mat('white'),.003);
 }else if(k==='notice'){
  box(.25,.33,.015,0,.165,0,mat('accent'));text('CONSIGNE|À COMPLÉTER|SELON LE SITE',.23,.28,0,.17,.009);box(.25,.01,.06,0,.005,0,mat('accent'));
 }else if(k==='blanket'){
  box(.20,.27,.05,0,.15,0,mat('red'),.006);text('COUVERTURE|ANTI-FEU',.18,.15,0,.17,.026,'#fff8e8','#b34b3c');for(const x of [-.06,.06])box(.015,.07,.005,x,.035,.025,mat('dark'));
 }else if(k==='valve'){
  tube([[-.10,.06,0],[.10,.06,0]],.025,M());const a=box(.14,.015,.025,0,.115,0,mat('yellow'));tube([[0,.06,0],[0,.105,0]],.009,M());
 }else if(k==='guard'){
  for(const x of [-.16,.16])tube([[x,.01,-.12],[x,.25,-.12],[x,.25,.12]],.008,M());for(let i=0;i<9;i++){const z=-.12+i*.03;tube([[-.16,.25,z],[.16,.25,z]],.004,M());}for(const x of [-.16,.16])for(let i=0;i<6;i++)tube([[x,.01,-.12+i*.045],[x,.25,-.12+i*.045]],.004,M());
 }else throw Error('Repère sécurité inconnu : '+k);
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());if(![size.x,size.y,size.z].every(v=>v>0&&Number.isFinite(v)))throw Error('Volume de service invalide');g.position.set(-center.x,-bounds.min.y,-center.z);const root=new T.Group();root.add(g);root.scale.set(spec.size[0]/size.x,spec.size[1]/size.y,spec.size[2]/size.z);root.userData.safetyKind=k;return root;
}
