import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
// Every accessory is an independent, hollow or solid volume: no billboard substitutes.
export function creerEntretien(spec){
 const g=new T.Group(),mats={};
 const mat=(key)=>mats[key]||(mats[key]=key==='glass'?new T.MeshPhysicalMaterial({color:'#c6dce1',roughness:.08,metalness:0,transparent:true,opacity:.38,depthWrite:false,side:T.DoubleSide}):new T.MeshStandardMaterial({color:({metal:'#b9c3c6',china:'#f8f6e8',accent:'#567363',cloth:'#e6dfc9',wicker:'#b88d50',dark:'#374e48',silicone:'#a14b3f',wood:'#c9a36b',board:'#7f9b86',blue:'#448baf',yellow:'#e9bf49',bristle:'#ccc7af',soap:'#ece6ce'})[key],roughness:key==='metal'?.24:.68,metalness:key==='metal'?.85:0,side:T.DoubleSide}));
 const mesh=(geo,m,parent=g)=>{const a=new T.Mesh(geo,m);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;};
 const box=(w,h,d,x,y,z,m,r=.002,parent=g)=>{const a=mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)),m,parent);a.position.set(x,y,z);return a;};
 const sphere=(r,x,y,z,m,scale=[1,1,1])=>{const a=mesh(new T.SphereGeometry(r,24,16),m);a.position.set(x,y,z);a.scale.set(...scale);return a;};
 const lathe=(p,m,parent=g)=>mesh(new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),56),m,parent);
 const tube=(p,r,m,parent=g)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),32,r,8,false),m,parent);
 const ring=(r,t,y,m,parent=g)=>{const a=mesh(new T.TorusGeometry(r,t,8,64),m,parent);a.rotation.x=Math.PI/2;a.position.y=y;return a;};
 const bowl=(r,h,m)=>lathe([[0,0],[r*.35,0],[r*.62,h*.15],[r*.88,h*.62],[r,h*.96],[r,h],[r*.94,h],[r*.82,h*.62],[r*.56,h*.20],[0,h*.14]],m);
 const plate=(r,h,m)=>lathe([[0,0],[r*.48,0],[r*.62,h*.1],[r*.83,h*.7],[r,h*.85],[r,h],[r*.88,h],[r*.65,h*.35],[0,h*.35]],m);
 const k=spec.cleaningKind,M=()=>mat('metal'),B=()=>mat('blue'),D=()=>mat('dark');
 const pole=(y0,y1,x=0,z=0)=>{tube([[x,y0,z],[x,y1,z]],.012,M());tube([[x,y1-.13,z],[x,y1,z]],.014,B());};
 const bristles=(w,d,y,h,x=0,z=0)=>{for(let i=0;i<14;i++)for(let j=0;j<4;j++)box(.003,h,.003,x-w/2+(i+.5)*w/14,y+h/2,z-d/2+(j+.5)*d/4,mat('bristle'),.0007);};
 const hollowBox=(w,h,d,m)=>{box(w-.015,.009,d-.015,0,.005,0,m,.004);for(const x of [-(w-.008)/2,(w-.008)/2])box(.008,h,d,x,h/2,0,m,.004);for(const z of [-(d-.008)/2,(d-.008)/2])box(w,h,.008,0,h/2,z,m,.004);};
 const pan=()=>{box(.26,.009,.26,0,.008,-.025,B(),.007);for(const x of [-.126,.126])box(.009,.058,.24,x,.034,-.02,B(),.004);box(.26,.07,.009,0,.04,.10,B(),.004);box(.25,.004,.025,0,.005,-.157,D(),.001);};
 const bottle=(pump=false)=>{lathe([[0,0],[.034,0],[.044,.015],[.042,.145],[.028,.175],[.014,.18],[.014,.20],[0,.20]],mat('soap'));ring(.015,.002,.194,B());if(pump){box(.028,.018,.028,0,.21,0,B(),.003);box(.025,.014,.07,0,.223,.026,B(),.004);}else {box(.034,.024,.034,0,.205,0,B(),.004);}};
 const label=(text,w,h,x,y,z,color='#315a47',background='#eee9d9',parent=g)=>{const c=document.createElement('canvas');c.width=256;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,256,256);ctx.fillStyle=color;ctx.font='bold 34px sans-serif';ctx.textAlign='center';text.split('|').forEach((t,i,all)=>ctx.fillText(t,128,128+(i-(all.length-1)/2)*44));const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;const a=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:texture,roughness:.8,side:T.DoubleSide}),parent);a.position.set(x,y,z);return a;};
 if(k==='broom'||k==='deckbrush'){
  const w=k==='broom'?.32:.30,h=k==='broom'?.085:.028;box(w,.038,.085,0,h+.024,0,B(),.01);bristles(w*.94,.075,.005,h);pole(h+.045,1.4);
 }else if(k==='squeegee'){
  box(.55,.025,.04,0,.038,0,B(),.004);box(.54,.035,.008,0,.018,0,D(),.001);pole(.045,1.45);
 }else if(k==='dustpan'||k==='longpan'){
  pan();if(k==='longpan')pole(.08,.95,0,.1);else box(.035,.025,.18,0,.07,.18,B(),.006);
 }else if(k==='handbrush'){
  box(.08,.025,.15,0,.045,-.06,B(),.008);box(.03,.022,.16,0,.044,.08,B(),.006);bristles(.075,.135,0,.033,0,-.06);
 }else if(k==='mop'){
  sphere(.07,0,.07,0,B(),[.8,.4,.8]);for(let i=0;i<30;i++){const a=i*Math.PI/15,r=.09+(i%3)*.011;tube([[Math.cos(a)*.035,.068,Math.sin(a)*.035],[Math.cos(a)*r,.015,Math.sin(a)*r],[Math.cos(a)*r*1.1,.008,Math.sin(a)*r*1.1]],.006,mat('cloth'));}pole(.07,1.45);
 }else if(k==='wringer'){
  for(const y of [.008,.17]){for(const x of [-.10,.10])box(.009,.012,.18,x,y,0,B(),.002);for(const z of [-.09,.09])box(.20,.012,.009,0,y,z,B(),.002);}for(let i=0;i<9;i++){const x=-.09+i*.0225;box(.008,.009,.18,x,.008,0,B(),.001);for(const z of [-.09,.09])box(.008,.16,.008,x,.088,z,B(),.001);}for(let i=1;i<8;i++){const z=-.09+i*.0225;for(const x of [-.10,.10])box(.008,.16,.008,x,.088,z,B(),.001);}tube([[.10,.10,0],[.15,.18,0],[.11,.22,0]],.008,M());
 }else if(k==='spray'){
  bottle();box(.08,.035,.027,0,.22,.012,B(),.005);box(.018,.035,.018,0,.218,.06,B(),.004);const a=box(.011,.06,.008,0,.19,.037,D(),.003);a.rotation.x=-.25;label('FLACON',.058,.04,0,.10,.043);
 }else if(k==='bottle'){
  bottle();label('PRODUIT|À IDENTIFIER',.068,.07,0,.09,.043);
 }else if(k==='sponge'){
  box(.14,.028,.09,0,.014,0,mat('yellow'),.008);box(.14,.007,.09,0,.032,0,mat('accent'),.003);for(let i=0;i<8;i++)for(let j=0;j<4;j++)sphere(.0017,-.06+i*.017,.036,-.033+j*.022,mat('dark'),[1,.12,1]);
 }else if(k==='cloth'){
  box(.20,.004,.20,0,.002,0,mat('blue'),.003);box(.197,.003,.10,0,.005,-.049,mat('blue'),.002);for(const x of [-.093,.093])tube([[x,.007,-.093],[x,.007,.093]],.0008,mat('cloth'));
 }else if(k==='scrubbrush'){
  box(.08,.022,.18,0,.05,0,B(),.01);bristles(.074,.17,0,.038);tube([[0,.06,-.06],[0,.085,-.04],[0,.085,.04],[0,.06,.06]],.009,B());
 }else if(k==='bottlebrush'){
  tube([[0,.028,-.16],[0,.028,.17]],.002,M());box(.018,.018,.13,0,.028,.10,B(),.006);for(let j=0;j<10;j++)for(let i=0;i<10;i++){const a=i*Math.PI/5,z=-.14+j*.011;tube([[0,.028,z],[Math.cos(a)*.026,.028+Math.sin(a)*.026,z]],.0018,mat('bristle'));}
 }else if(k==='sign'){
  for(const sign of [-1,1]){const panel=new T.Group();g.add(panel);panel.position.set(0,.32,sign*.08);panel.rotation.x=sign*.25;box(.30,.58,.012,0,0,0,mat('yellow'),.009,panel);const l=label('ATTENTION|SOL|GLISSANT',.24,.23,0,-.025,sign*.007,'#242b2a','#e9bf49',panel);if(sign<0)l.rotation.y=Math.PI;for(const x of [-.12,.12])box(.025,.07,.025,x,-.315,0,mat('yellow'),.004,panel);}tube([[-.10,.62,0],[.10,.62,0]],.009,D());
 }else if(k==='bag'){
  const points=[];for(let i=0;i<=12;i++){const y=i/12*.4;points.push([.10+.055*Math.sin(i/12*Math.PI),y]);}for(let i=12;i>=0;i--){const y=i/12*.4;points.push([.096+.055*Math.sin(i/12*Math.PI),y]);}lathe(points,D()).scale.z=.8;const bottom=mesh(new T.CircleGeometry(.10,48),D());bottom.rotation.x=-Math.PI/2;bottom.scale.y=.8;bottom.position.y=.001;const rim=ring(.101,.004,.4,D());rim.scale.z=.8;for(let i=0;i<12;i++){const a=i*Math.PI/6;tube([[Math.cos(a)*.10,.005,Math.sin(a)*.08],[Math.cos(a)*.155,.2,Math.sin(a)*.124],[Math.cos(a)*.102,.4,Math.sin(a)*.081]],.0015,mat('accent'));}
 }else if(k==='scraper'){
  box(.12,.003,.075,0,.005,-.06,M(),.002);box(.035,.024,.14,0,.014,.04,B(),.006);
 }else if(k==='paperroll'){
  lathe([[.018,0],[.07,0],[.07,.26],[.018,.26],[.018,0]],mat('cloth'));box(.002,.25,.08,.07,.13,.025,mat('cloth'),.0005);ring(.02,.002,.26,mat('wicker'));
 }else if(k==='dispenser'){
  bottle(true);label('SAVON',.060,.035,0,.10,.043);
 }else if(k==='storagebox'){
  hollowBox(.42,.18,.28,B());for(const x of [-.213,.213])tube([[x,.15,-.06],[x*1.06,.17,-.04],[x*1.06,.17,.04],[x,.15,.06]],.007,B());
 }else throw Error('Matériel d’entretien inconnu : '+k);
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());if(![size.x,size.y,size.z].every(v=>v>0&&Number.isFinite(v)))throw Error('Volume de service invalide');g.position.set(-center.x,-bounds.min.y,-center.z);const root=new T.Group();root.add(g);root.scale.set(spec.size[0]/size.x,spec.size[1]/size.y,spec.size[2]/size.z);root.userData.cleaningKind=k;return root;
}
