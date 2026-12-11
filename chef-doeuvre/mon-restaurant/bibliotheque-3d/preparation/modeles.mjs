import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
// Every accessory is an independent, hollow or solid volume: no billboard substitutes.
export function creerUstensile(spec){
 const g=new T.Group(),mats={};
 const mat=(key)=>mats[key]||(mats[key]=key==='glass'?new T.MeshPhysicalMaterial({color:'#c6dce1',roughness:.08,metalness:0,transparent:true,opacity:.38,depthWrite:false,side:T.DoubleSide}):new T.MeshStandardMaterial({color:({metal:'#b9c3c6',china:'#f8f6e8',accent:'#567363',cloth:'#e6dfc9',wicker:'#b88d50',dark:'#374e48',silicone:'#a14b3f',wood:'#c9a36b',board:'#7f9b86'})[key],roughness:key==='metal'?.24:.68,metalness:key==='metal'?.85:0,side:T.DoubleSide}));
 const mesh=(geo,m,parent=g)=>{const a=new T.Mesh(geo,m);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;};
 const box=(w,h,d,x,y,z,m,r=.002,parent=g)=>{const a=mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)),m,parent);a.position.set(x,y,z);return a;};
 const sphere=(r,x,y,z,m,scale=[1,1,1])=>{const a=mesh(new T.SphereGeometry(r,24,16),m);a.position.set(x,y,z);a.scale.set(...scale);return a;};
 const lathe=(p,m,parent=g)=>mesh(new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),56),m,parent);
 const tube=(p,r,m,parent=g)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),32,r,8,false),m,parent);
 const ring=(r,t,y,m,parent=g)=>{const a=mesh(new T.TorusGeometry(r,t,8,64),m,parent);a.rotation.x=Math.PI/2;a.position.y=y;return a;};
 const bowl=(r,h,m)=>lathe([[0,0],[r*.35,0],[r*.62,h*.15],[r*.88,h*.62],[r,h*.96],[r,h],[r*.94,h],[r*.82,h*.62],[r*.56,h*.20],[0,h*.14]],m);
 const plate=(r,h,m)=>lathe([[0,0],[r*.48,0],[r*.62,h*.1],[r*.83,h*.7],[r,h*.85],[r,h],[r*.88,h],[r*.65,h*.35],[0,h*.35]],m);
 const k=spec.serviceKind,M=()=>mat('metal'),D=()=>mat('dark');
 const handle=(z0,z1,y=0)=>{box(.027,.022,Math.abs(z1-z0),0,y+.011,(z0+z1)/2,D(),.007);for(const z of [z0+(z1-z0)*.25,z0+(z1-z0)*.75])sphere(.003,0,y+.022,z,M(),[1,.3,1]);};
 const ears=(r,y)=>{for(const sign of [-1,1])tube([[sign*r,y,-.04],[sign*(r+.035),y+.015,-.03],[sign*(r+.035),y+.015,.03],[sign*r,y,.04]],.009,M());};
 const perforated=(radius,height,cone=false)=>{const a=[],N=96,H=28;for(let j=0;j<H;j++)for(let i=0;i<N;i++){if(j>2&&j%3===1&&i%3===1)continue;const point=(u,v)=>{const t=v/H,r=cone?.004+(radius-.004)*t:radius*(.46+.54*Math.sin(t*Math.PI/2)),ang=u*2*Math.PI/N;return [r*Math.cos(ang),height*t,r*Math.sin(ang)];};const p=point(i,j),q=point(i+1,j),r=point(i+1,j+1),s=point(i,j+1);a.push(...p,...q,...r,...p,...r,...s);}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(a.length/3*2),2));geo.computeVertexNormals();mesh(geo,M());const bottom=mesh(new T.CircleGeometry(cone?.004:radius*.46,48),M());bottom.rotation.x=-Math.PI/2;};
 if(['saucepan','stockpot','saute','pan'].includes(k)){
  const r=k==='stockpot'?.14:k==='saucepan'?.10:.135,h=k==='stockpot'?.26:k==='saucepan'?.13:k==='saute'?.085:.045;
  lathe([[0,0],[r*.92,0],[r,.012],[r,h],[r-.006,h],[r-.009,.016],[0,.016]],M());ring(r-.002,.004,h,M());ring(r*.84,.003,.003,D());
  if(k==='stockpot')ears(r,h*.72);else {tube([[0,h*.72,r*.95],[0,h*.84,r+.07]],.010,M());handle(r+.06,r+.25,h*.75);}
 }else if(k==='lid'){
  lathe([[0,.032],[.04,.029],[.125,.009],[.143,0],[.145,.005],[.128,.015],[.04,.035],[0,.038]],M());tube([[-.028,.036,0],[-.025,.055,0],[.025,.055,0],[.028,.036,0]],.007,D());
 }else if(k==='whisk'){
  handle(.025,.16,.026);for(let i=0;i<8;i++){const a=i*Math.PI/8,x=Math.cos(a)*.03,y=Math.sin(a)*.03;tube([[0,.037,.025],[x,y+.037,-.03],[x,y+.037,-.11],[0,.037,-.16],[-x,.037-y,-.11],[-x,.037-y,-.03],[0,.037,.025]],.0018,M());}
 }else if(k==='spatula'){
  handle(.045,.16,.018);tube([[0,.025,.05],[0,.012,.02],[0,.008,-.025]],.006,M());box(.065,.004,.15,0,.005,-.09,M(),.01);
 }else if(k==='scraper'){
  handle(-.015,.15,.004);box(.055,.014,.105,0,.010,-.095,mat('silicone'),.018);
 }else if(k==='ladle'){
  const b=bowl(.045,.045,M());b.position.z=-.12;tube([[0,.028,-.08],[0,.065,-.015],[0,.07,.10]],.005,M());handle(.08,.19,.059);
 }else if(k==='skimmer'){
  const sh=new T.Shape();sh.absarc(0,0,.057,0,Math.PI*2,false);for(let n=0;n<3;n++)for(let j=0;j<8+n*4;j++){let a=j*Math.PI*2/(8+n*4),h=new T.Path();h.absarc(Math.cos(a)*(.013+n*.015),Math.sin(a)*(.013+n*.015),.003,0,Math.PI*2,true);sh.holes.push(h);}const b=mesh(new T.ExtrudeGeometry(sh,{depth:.0025,bevelEnabled:false}),M());b.rotation.x=-Math.PI/2;b.position.set(0,.01,-.115);tube([[0,.009,-.062],[0,.015,.075]],.005,M());handle(.065,.19,.005); }else if(k==='chinois'){
  perforated(.10,.174,true);ring(.099,.004,.174,M());handle(.095,.26,.155);
  for(let i=0;i<24;i++){let a=i*Math.PI/12;tube([[Math.cos(a)*.008,.014,Math.sin(a)*.008],[Math.cos(a)*.097,.17,Math.sin(a)*.097]],.001,D());}
 }else if(k==='colander'){
  perforated(.13,.12);ring(.128,.004,.119,M());ears(.127,.095);ring(.065,.005,.006,M());
 }else if(k==='board'){
  box(.45,.02,.30,0,.01,0,mat('board'),.012);for(const x of [-.21,.21])box(.002,.001,.27,x,.0203,0,mat('accent'),.0004);
 }else if(k==='chef'||k==='paring'){
  handle(.015,k==='chef'?.15:.09,0);const sh=new T.Shape();sh.moveTo(-.008,.015);sh.lineTo(-.008,k==='chef'?-.19:-.1);sh.quadraticCurveTo(.045,k==='chef'?-.16:-.075,.035,.01);sh.closePath();const b=mesh(new T.ExtrudeGeometry(sh,{depth:.0025,bevelEnabled:true,bevelSize:.0005,bevelThickness:.0005,bevelSegments:1}),M());b.rotation.x=Math.PI/2;b.position.y=.013;
 }else if(k==='peeler'){
  handle(-.008,.09,0);for(const sign of [-1,1])tube([[sign*.007,.013,-.005],[sign*.025,.015,-.045],[sign*.025,.015,-.08]],.004,D());box(.055,.003,.016,0,.014,-.077,M());box(.042,.0007,.003,0,.016,-.077,D(),.0001);
 }else if(k==='rolling'){
  const b=mesh(new T.CylinderGeometry(.0325,.0325,.26,40),mat('wood'));b.rotation.z=Math.PI/2;b.position.y=.033;for(const sign of [-1,1]){const a=mesh(new T.CylinderGeometry(.015,.015,.08,24),mat('wood'));a.rotation.z=Math.PI/2;a.position.set(sign*.17,.033,0);}
 }else if(k==='brush'){
  handle(-.005,.12,0);box(.044,.014,.06,0,.010,-.07,mat('silicone'),.003);for(let i=0;i<11;i++)box(.002,.009,.040,-.020+i*.004,.009,-.115,mat('silicone'),.0008);
 }else if(k==='gastro'){
  box(.295,.006,.235,0,.003,0,M(),.012);for(const x of [-.15,.15])box(.008,.095,.25,x,.05,0,M(),.003);for(const z of [-.12,.12])box(.30,.095,.008,0,.05,z,M(),.003);for(const x of [-.155,.155])box(.015,.005,.265,x,.097,0,M(),.004);for(const z of [-.125,.125])box(.325,.005,.015,0,.097,z,M(),.004);
 }else if(k==='measure'){
  lathe([[0,0],[.05,0],[.056,.012],[.064,.18],[.061,.19],[.058,.188],[.050,.016],[0,.016]],mat('glass'));const a=mesh(new T.TorusGeometry(.04,.005,10,32),mat('glass'));a.position.set(.079,.10,0);a.scale.y=1.35;
  for(let i=1;i<=8;i++)box(i%2?.014:.022,.0015,.001,0,.02+i*.019,.057+i*.0007,mat('accent'),.0002);
 }else throw Error('Ustensile inconnu : '+k);
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());if(![size.x,size.y,size.z].every(v=>v>0&&Number.isFinite(v)))throw Error('Volume de service invalide');g.position.set(-center.x,-bounds.min.y,-center.z);const root=new T.Group();root.add(g);root.scale.set(spec.size[0]/size.x,spec.size[1]/size.y,spec.size[2]/size.z);root.userData.serviceKind=k;return root;
}
