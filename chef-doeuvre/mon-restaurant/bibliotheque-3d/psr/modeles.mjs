import {creerUstensile} from '../preparation/modeles.mjs';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
// Every accessory is an independent, hollow or solid volume: no billboard substitutes.
export function creerPsr(spec){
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
 const k=spec.psrKind,M=()=>mat('metal'),D=()=>mat('dark');
 const label=(words,w,h,x,y,z,color='#30493d',bg='#eeeadd')=>{const c=document.createElement('canvas');c.width=512;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,256);ctx.fillStyle=color;ctx.font='bold 42px sans-serif';ctx.textAlign='center';words.split('|').forEach((a,i,ar)=>ctx.fillText(a,256,128+(i-(ar.length-1)/2)*70));const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const a=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,side:T.DoubleSide,roughness:.8}));a.position.set(x,y,z);return a;};
 const hollow=(w,h,d,m)=>{box(w,.007,d,0,.004,0,m);for(const x of [-w/2,w/2])box(.008,h,d,x,h/2,0,m);for(const z of [-d/2,d/2])box(w,h,.008,0,h/2,z,m);};
 if(k==='route'){
  box(.45,.001,2,0,.0005,0,mat('cloth'));for(const x of [-.21,.21])box(.014,.001,1.98,x,.001,0,mat('blue'));for(const z of [-.65,0,.65]){const sh=new T.Shape();sh.moveTo(-.09,z+.09);sh.lineTo(0,z-.09);sh.lineTo(.09,z+.09);sh.lineTo(.045,z+.09);sh.lineTo(.045,z+.19);sh.lineTo(-.045,z+.19);sh.lineTo(-.045,z+.09);sh.closePath();const a=mesh(new T.ExtrudeGeometry(sh,{depth:.001,bevelEnabled:false}),mat('blue'));a.rotation.x=-Math.PI/2;a.position.y=.001;}
 }else if(k==='dry'||k==='wet'){
  box(.70,.002,.50,0,.001,0,mat(k==='wet'?'blue':'cloth'),.015);const a=label(k==='wet'?'SOL HUMIDE':'SOL SEC',.30,.09,0,.0025,.17,k==='wet'?'#ffffff':'#30493d',k==='wet'?'#448baf':'#e6dfc9');a.rotation.x=-Math.PI/2;
  if(k==='wet'){for(let i=0;i<4;i++){const a=ring(.025+i*.015,.0007,.0025,mat('white'));a.scale.z=.45;a.position.set(.13,.0025,-.05);}}
 }else if(k==='holder'){
  lathe([[0,0],[.065,0],[.080,.015],[.080,.22],[.074,.22],[.074,.016],[0,.016]],M());ring(.079,.003,.22,M());tube([[-.07,.15,0],[-.07,.25,0],[.07,.25,0],[.07,.15,0]],.007,M());
 }else if(k==='basin-hidden'||k==='basin-visible'){
  hollow(.55,.18,.40,M());const knife=creerUstensile({serviceKind:'chef',size:[.04,.02,.30]});knife.position.set(0,.016,0);g.add(knife);
  if(k==='basin-hidden')box(.535,.025,.385,0,.12,0,new T.MeshStandardMaterial({color:'#879e9b',roughness:.6,side:T.DoubleSide}));
 }else if(k==='rest'){
  box(.55,.008,.45,0,.036,0,M(),.01);for(const x of [-.23,.23])for(const z of [-.18,.18])box(.025,.032,.025,x,.016,z,D());
 }else if(k==='hot'||k==='ambient'){
  box(.13,.008,.075,0,.004,0,mat(k==='hot'?'red':'blue'));box(.13,.13,.006,0,.075,0,mat(k==='hot'?'red':'blue'));label(k==='hot'?'CHAUD':'NON CHAUFFÉ',.125,.065,0,.08,.004,'#ffffff',k==='hot'?'#b34b3c':'#448baf');
 }else if(k==='collector'){
  hollow(.31,.36,.25,mat('yellow'));for(const x of [-.11,.11])box(.12,.025,.28,x,.37,0,D(),.005);for(const z of [-.0875,.0875])box(.10,.025,.105,0,.37,z,D(),.004);for(const x of [-.16,.16])tube([[x,.25,-.04],[x*1.08,.28,-.04],[x*1.08,.28,.04],[x,.25,.04]],.007,D());label('DÉCHETS|COUPANTS',.26,.14,0,.22,.13,'#212b27','#d8ba51');
 }else if(k==='retention'){
  hollow(.65,.10,.45,mat('blue'));for(let i=0;i<14;i++)box(.008,.010,.42,-.295+i*.045,.082,0,M(),.001);for(const z of [-.15,0,.15])box(.62,.012,.007,0,.077,z,M(),.001);
 }else if(k==='bottle'){
  lathe([[0,0],[.035,0],[.043,.014],[.043,.17],[.022,.215],[.014,.23],[.014,.25],[0,.25]],mat('glass'));box(.035,.025,.035,0,.262,0,mat('blue'),.005);label('BOISSON',.064,.05,0,.105,.044,'#30493d','#eeeadd');
 }else throw Error('Complément PSR inconnu : '+k);
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());if(![size.x,size.y,size.z].every(v=>v>0&&Number.isFinite(v)))throw Error('Volume de service invalide');g.position.set(-center.x,-bounds.min.y,-center.z);const root=new T.Group();root.add(g);root.scale.set(spec.size[0]/size.x,spec.size[1]/size.y,spec.size[2]/size.z);root.userData.psrKind=k;return root;
}
