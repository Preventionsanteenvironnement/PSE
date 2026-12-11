import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
// Every accessory is an independent, hollow or solid volume: no billboard substitutes.
export function creerService(spec){
 const g=new T.Group(),mats={};
 const mat=(key)=>mats[key]||(mats[key]=key==='glass'?new T.MeshPhysicalMaterial({color:'#c6dce1',roughness:.08,metalness:0,transparent:true,opacity:.38,depthWrite:false,side:T.DoubleSide}):new T.MeshStandardMaterial({color:({metal:'#b9c3c6',china:'#f8f6e8',accent:'#567363',cloth:'#e6dfc9',wicker:'#b88d50',dark:'#374e48'})[key],roughness:key==='metal'?.24:.68,metalness:key==='metal'?.85:0,side:T.DoubleSide}));
 const mesh=(geo,m,parent=g)=>{const a=new T.Mesh(geo,m);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;};
 const box=(w,h,d,x,y,z,m,r=.002,parent=g)=>{const a=mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)),m,parent);a.position.set(x,y,z);return a;};
 const sphere=(r,x,y,z,m,scale=[1,1,1])=>{const a=mesh(new T.SphereGeometry(r,24,16),m);a.position.set(x,y,z);a.scale.set(...scale);return a;};
 const lathe=(p,m,parent=g)=>mesh(new T.LatheGeometry(p.map(([r,y])=>new T.Vector2(r,y)),56),m,parent);
 const tube=(p,r,m,parent=g)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),32,r,8,false),m,parent);
 const ring=(r,t,y,m,parent=g)=>{const a=mesh(new T.TorusGeometry(r,t,8,64),m,parent);a.rotation.x=Math.PI/2;a.position.y=y;return a;};
 const bowl=(r,h,m)=>lathe([[0,0],[r*.35,0],[r*.62,h*.15],[r*.88,h*.62],[r,h*.96],[r,h],[r*.94,h],[r*.82,h*.62],[r*.56,h*.20],[0,h*.14]],m);
 const plate=(r,h,m)=>lathe([[0,0],[r*.48,0],[r*.62,h*.1],[r*.83,h*.7],[r,h*.85],[r,h],[r*.88,h],[r*.65,h*.35],[0,h*.35]],m);
 const k=spec.serviceKind;
 if(k==='fork'){
  box(.012,.004,.105,0,.002,.045,mat('metal'),.004);box(.007,.004,.060,0,.002,-.033,mat('metal'));box(.026,.004,.020,0,.002,-.068,mat('metal'));
  for(const x of [-.0105,-.0035,.0035,.0105])box(.0035,.003,.028,x,.002,-.090,mat('metal'),.0015);
 }else if(k==='knife'){
  box(.016,.008,.112,0,.004,.054,mat('metal'),.005);const s=new T.Shape();s.moveTo(-.004,-.008);s.lineTo(-.004,-.105);s.quadraticCurveTo(.019,-.120,.018,-.074);s.lineTo(.013,-.009);s.closePath();const a=mesh(new T.ExtrudeGeometry(s,{depth:.003,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.0007,bevelThickness:.0004}),mat('metal'));a.rotation.x=Math.PI/2;a.position.y=.006;
 }else if(k==='spoon'||k==='teaspoon'){
  box(.010,.004,.122,0,.002,.043,mat('metal'),.004);box(.008,.003,.045,0,.003,-.032,mat('metal'));const b=bowl(.021,.009,mat('metal'));b.scale.z=1.5;b.position.set(0,.001,-.067);
 }else if(k==='cup'){
  lathe([[0,0],[.028,0],[.032,.006],[.038,.077],[.036,.081],[.033,.079],[.029,.013],[0,.013]],mat('china'));ring(.035,.0018,.079,mat('accent'));
  const h=mesh(new T.TorusGeometry(.021,.0045,12,32),mat('china'));h.position.set(.047,.046,0);h.scale.y=1.15;
 }else if(k==='saucer'){plate(.073,.010,mat('china'));ring(.032,.001,.005,mat('accent'));
 }else if(k==='jug'){
  lathe([[0,0],[.043,0],[.054,.01],[.057,.145],[.051,.18],[.055,.19],[.049,.191],[.045,.18],[.050,.145],[.046,.018],[0,.018]],mat('glass'));
  const h=mesh(new T.TorusGeometry(.047,.006,12,40),mat('glass'));h.position.set(.067,.10,0);h.scale.set(1,1.4,1);tube([[-.05,.17,0],[-.072,.19,0],[-.056,.191,0]],.004,mat('glass'));
  ring(.053,.0025,.19,mat('glass'));
 }else if(k==='carafe'){
  lathe([[0,0],[.042,0],[.052,.012],[.051,.095],[.030,.16],[.025,.22],[.030,.24],[.026,.24],[.021,.22],[.025,.16],[.046,.095],[.045,.016],[0,.016]],mat('glass'));ring(.029,.002,.24,mat('glass'));
 }else if(k==='tray'){
  box(.43,.007,.30,0,.004,0,mat('metal'),.012);for(const x of [-.22,.22])box(.012,.020,.31,x,.014,0,mat('metal'),.004);for(const z of [-.155,.155])box(.44,.020,.012,0,.014,z,mat('metal'),.004);for(const x of [-.22,.22])tube([[x, .018,-.06],[x*1.10,.024,-.04],[x*1.10,.024,.04],[x,.018,.06]],.004,mat('metal'));
 }else if(k==='napkin'){
  box(.20,.004,.20,0,.002,0,mat('cloth'),.002);const top=box(.198,.002,.100,0,.005,-.05,mat('cloth'));for(const x of [-.094,.094])tube([[x,.006,-.094],[x,.006,.094]],.0007,mat('accent'));
 }else if(k==='placemat'){
  box(.44,.002,.32,0,.001,0,mat('cloth'),.008);for(const x of [-.211,.211])box(.002,.0008,.30,x,.002,0,mat('accent'),.0002);for(const z of [-.151,.151])box(.425,.0008,.002,0,.002,z,mat('accent'),.0002);
 }else if(k==='basket'){
  const b=bowl(.11,.065,mat('wicker'));b.scale.z=.72;
  for(let i=0;i<6;i++){const r=.068+i*.008,rr=ring(r,.0025,.010+i*.010,mat('wicker'));rr.scale.z=.72;}
  for(let i=0;i<24;i++){const a=i*Math.PI/12;const x=Math.cos(a),z=Math.sin(a)*.72;tube([[x*.06,.008,z*.06],[x*.085,.030,z*.085],[x*.11,.065,z*.11]],.002,mat('wicker'));}
 }else if(k==='tongs'){
  ring(.009,.002,.011,mat('metal')).rotation.x=0;for(const sign of [-1,1]){tube([[0,.011,-.115],[sign*.014,.010,-.04],[sign*.025,.005,.075]],.004,mat('metal'));const a=box(.020,.003,.060,sign*.026,.004,.090,mat('metal'),.005);a.rotation.z=sign*.12;for(let i=0;i<4;i++)box(.018,.001,.002,sign*.026,.006,.075+i*.01,mat('metal'),.0002);}
 }else if(k==='salad-bowl'){bowl(.125,.105,mat('china'));ring(.122,.002,.103,mat('accent'));
 }else if(k==='ramekin'){bowl(.043,.045,mat('china'));for(let i=0;i<28;i++){const a=i*Math.PI/14;tube([[Math.cos(a)*.029,.005,Math.sin(a)*.029],[Math.cos(a)*.040,.04,Math.sin(a)*.040]],.0015,mat('china'));}ring(.041,.002,.043,mat('china'));
 }else if(k==='bowl'){bowl(.0725,.075,mat('china'));ring(.070,.0016,.073,mat('accent'));
 }else if(k==='stem-glass'){
  lathe([[0,0],[.036,0],[.040,.003],[.034,.007],[.004,.012],[.003,.075],[.018,.081],[.038,.105],[.045,.140],[.036,.195],[.032,.20],[.030,.20],[.033,.193],[.041,.140],[.034,.106],[.015,.085],[.002,.08],[0,.08]],mat('glass'));ring(.031,.0014,.20,mat('glass'));
 }else if(k==='soup-plate'){plate(.12,.038,mat('china'));ring(.117,.0015,.037,mat('accent'));
 }else if(k==='cloche'){
  const profile=[[.14,0],[.14,.005]];for(let i=0;i<=18;i++){const a=i*Math.PI/36;profile.push([.14*Math.cos(a),.105*Math.sin(a)+.005]);}for(let i=18;i>=0;i--){const a=i*Math.PI/36;profile.push([.134*Math.cos(a),.099*Math.sin(a)+.005]);}profile.push([.14,0]);lathe(profile,mat('metal'));ring(.139,.003,.004,mat('metal'));sphere(.012,0,.12,0,mat('dark'),[1,.9,1]);
 }else if(k==='menu'){
  box(.12,.008,.09,0,.004,0,mat('dark'),.005);const c=document.createElement('canvas');c.width=256;c.height=384;const ctx=c.getContext('2d');ctx.fillStyle='#f8f5e9';ctx.fillRect(0,0,256,384);ctx.fillStyle='#375b49';ctx.textAlign='center';ctx.font='bold 34px serif';ctx.fillText('MENU',128,80);ctx.font='22px serif';for(const [t,y] of [['Entrée',160],['Plat',225],['Dessert',290]])ctx.fillText(t,128,y);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const printed=new T.MeshStandardMaterial({map:tex,roughness:.9});for(const sign of [-1,1]){const a=box(.115,.17,.002,0,.089,sign*.021,printed,.0005);a.rotation.x=sign*.22;}
 }else throw Error('Accessoire de service inconnu : '+k);
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());if(![size.x,size.y,size.z].every(v=>v>0&&Number.isFinite(v)))throw Error('Volume de service invalide');g.position.set(-center.x,-bounds.min.y,-center.z);const root=new T.Group();root.add(g);root.scale.set(spec.size[0]/size.x,spec.size[1]/size.y,spec.size[2]/size.z);root.userData.serviceKind=k;return root;
}
