import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
// Every accessory is an independent, hollow or solid volume: no billboard substitutes.
export function creerMachine(spec){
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
 const k=spec.machineKind,guard=spec.guarded,M=()=>mat('metal'),D=()=>mat('dark');
 const cylinder=(r,h,x,y,z,m,axis='y',parent=g)=>{const a=mesh(new T.CylinderGeometry(r,r,h,40),m,parent);a.position.set(x,y,z);if(axis==='x')a.rotation.z=Math.PI/2;if(axis==='z')a.rotation.x=Math.PI/2;return a;};
 const feet=(w,d,y)=>{for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])box(.04,.04,.04,x,y,z,D(),.006);};
 const controls=(x,y,z)=>{for(const [i,key] of ['red','accent'].entries()){const a=cylinder(.012,.006,x+i*.035,y,z,mat(key),'z');}};
 const bowlAt=(r,h,x,y,z)=>{const a=lathe([[0,0],[r*.6,0],[r*.88,h*.45],[r,h],[r-.006,h],[r*.82,h*.45],[r*.56,.012],[0,.012]],M());a.position.set(x,y,z);return a;};
 if(k==='slicer'){
  box(.38,.08,.42,0,.065,0,M(),.015);feet(.30,.34,.02);box(.10,.21,.20,-.11,.20,-.11,mat('accent'),.015);cylinder(.155,.008,0,.30,-.05,M(),'x');cylinder(.024,.014,.007,.30,-.05,D(),'x');
  box(.23,.012,.22,.11,.21,.16,M());for(const x of [.02,.18])tube([[x,.12,-.1],[x,.12,.27]],.007,M());tube([[.22,.13,.24],[.26,.15,.24]],.010,D());controls(-.10,.09,.213);
  if(guard){cylinder(.136,.008,.013,.30,-.05,mat('white'),'x');box(.02,.10,.18,.20,.27,.15,mat('accent'),.007);tube([[.20,.31,.16],[.27,.34,.16]],.010,D());}else{cylinder(.009,.016,.012,.30,-.05,mat('red'),'x');}
 }else if(k==='processor'){
  box(.29,.11,.34,0,.07,0,mat('accent'),.025);feet(.23,.28,.02);box(.12,.33,.14,0,.29,-.09,mat('accent'),.025);bowlAt(.115,.19,0,.12,.06);tube([[.11,.17,.06],[.16,.19,.06],[.16,.27,.06],[.11,.28,.06]],.010,D());controls(-.045,.09,.175);
  if(guard){cylinder(.122,.015,0,.32,.06,mat('glass'));cylinder(.032,.13,-.04,.39,.07,mat('dark'));cylinder(.026,.015,-.04,.46,.07,mat('white'));}else{box(.13,.006,.02,0,.15,.06,M());box(.02,.006,.12,0,.15,.06,M());cylinder(.015,.07,0,.18,.06,M());}
 }else if(k==='mixer'){
  box(.40,.07,.45,0,.06,0,mat('accent'),.02);feet(.33,.37,.02);box(.14,.55,.16,0,.35,-.15,mat('accent'),.025);box(.24,.15,.40,0,.67,0,mat('accent'),.04);bowlAt(.17,.24,0,.11,.08);for(const x of [-.17,.17])tube([[x,.24,.05],[x*1.25,.25,.05],[x*1.25,.30,.05],[x,.31,.05]],.008,M());tube([[0,.60,.08],[0,.40,.08]],.009,M());
  for(let i=0;i<6;i++){const a=i*Math.PI/6;tube([[0,.43,.08],[Math.cos(a)*.095,.34,.08+Math.sin(a)*.095],[0,.24,.08],[-Math.cos(a)*.095,.34,.08-Math.sin(a)*.095],[0,.43,.08]],.003,M());}controls(-.065,.66,.205);
  if(guard){for(let i=0;i<13;i++){const a=i*Math.PI/12;tube([[Math.cos(a)*.182,.40,.08+Math.sin(a)*.182],[Math.cos(a)*.185,.58,.08+Math.sin(a)*.185]],.0035,M());}const rr=mesh(new T.TorusGeometry(.185,.004,8,48,Math.PI),M());rr.rotation.x=Math.PI/2;rr.position.set(0,.58,.08);}
 }else if(k==='immersion'){
  cylinder(.039,.18,0,.44,0,mat('accent'));cylinder(.027,.06,0,.33,0,D());cylinder(.012,.26,0,.18,0,M());lathe([[.045,0],[.045,.035],[.025,.065],[.012,.07],[.011,.06],[.02,.054],[.038,.029],[.038,.006]],M());box(.018,.035,.005,0,.46,.039,mat('red'),.003);tube([[0,.53,0],[0,.55,-.03],[.025,.54,-.04]],.007,D());
 }else if(k==='pallet'){
  for(const x of [-.23,.23]){box(.16,.06,1.15,x,.075,.22,mat('yellow'),.03);cylinder(.045,.07,x,.045,.71,D(),'x');}box(.62,.12,.22,0,.14,-.38,mat('yellow'),.025);cylinder(.075,.16,0,.095,-.39,D(),'x');tube([[0,.18,-.42],[0,.90,-.50],[0,1.06,-.55]],.018,M());tube([[-.20,1.08,-.55],[-.20,1.17,-.55],[.20,1.17,-.55],[.20,1.08,-.55],[-.20,1.08,-.55]],.015,D());
 }else if(k==='crate'){
  box(.55,.015,.4,0,.01,0,mat('blue'));for(const x of [-.27,.27])box(.012,.30,.4,x,.16,0,mat('blue'));for(const z of [-.195,.195])box(.55,.30,.012,0,.16,z,mat('blue'));for(const x of [-.28,.28])tube([[x,.26,-.06],[x*1.06,.28,-.04],[x*1.06,.28,.04],[x,.26,.06]],.008,mat('blue'));
  const c=document.createElement('canvas');c.width=256;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#efece0';ctx.fillRect(0,0,256,128);ctx.fillStyle='#30493d';ctx.font='bold 24px sans-serif';ctx.textAlign='center';ctx.fillText('MASSE',128,45);ctx.fillText('À PRÉCISER',128,90);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const a=mesh(new T.PlaneGeometry(.24,.12),new T.MeshStandardMaterial({map:tx}));a.position.set(0,.16,.202);
 }else if(k==='steps'){
  for(const x of [-.24,.24]){tube([[x,.03,.35],[x,1.28,-.16]],.017,M());tube([[x,.03,-.40],[x,.86,-.16]],.017,M());}for(let i=0;i<3;i++){const y=.25+i*.25,z=.26-i*.13;box(.5,.025,.21,0,y,z,M(),.006);for(let n=0;n<6;n++)box(.46,.004,.006,0,y+.014,z-.075+n*.028,D(),.001);}tube([[-.24,1.28,-.16],[.24,1.28,-.16]],.018,D());for(const x of [-.24,.24])for(const z of [-.40,.35])box(.05,.035,.06,x,.02,z,D(),.006);
 }else throw Error('Machine inconnue : '+k);
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());if(![size.x,size.y,size.z].every(v=>v>0&&Number.isFinite(v)))throw Error('Volume de service invalide');g.position.set(-center.x,-bounds.min.y,-center.z);const root=new T.Group();root.add(g);root.scale.set(spec.size[0]/size.x,spec.size[1]/size.y,spec.size[2]/size.z);root.userData.machineKind=k;root.userData.guarded=spec.guarded;return root;
}
