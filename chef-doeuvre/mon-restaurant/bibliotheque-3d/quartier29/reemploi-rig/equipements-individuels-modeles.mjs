import {creerMain} from './bibliotheque-vestiaire/mains.mjs';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
export function creerModele(s){
 if(s.family==='hand')return creerMain({skin:s.color,nailsShort:s.nailsShort,nailPolish:s.nailPolish,jewelry:s.jewelry});
 const g=new T.Group();g.name=s.name;g.userData={catalogueId:s.id,indicatif:true};
 const mat=new T.MeshStandardMaterial({color:s.color,roughness:.65}),dark=new T.MeshStandardMaterial({color:'#263442',roughness:.65}),white=new T.MeshStandardMaterial({color:'#f9faf8'}),glass=new T.MeshStandardMaterial({color:'#a7dce9',transparent:true,opacity:.35,roughness:.18,side:T.DoubleSide});
 if(s.pattern==='houndstooth'){const data=new Uint8Array(8*8*4);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const darkCell=((x<4&&y<4)||(x>=4&&y>=4))!==((x-y+8)%8<2),v=darkCell?64:235;data.set([v,v,v,255],(y*8+x)*4);}const tex=new T.DataTexture(data,8,8,T.RGBAFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(10,12);tex.magFilter=T.NearestFilter;tex.needsUpdate=true;mat.map=tex;mat.color.set('#ffffff');}
 const mesh=(geom,m,x=0,y=0,z=0)=>{let o=new T.Mesh(geom,m);o.position.set(x,y,z);g.add(o);return o;};
 const box=(w,h,d,x,y,z,m=mat)=>mesh(new RoundedBoxGeometry(w,h,d,2,Math.min(.012,w*.15,h*.15,d*.15)),m,x,y,z);
 const ell=(w,h,d,x,y,z,m=mat)=>{let o=mesh(new T.SphereGeometry(1,32,20),m,x,y,z);o.scale.set(w,h,d);return o;};
 const rod=(a,b,r=.018,m=mat)=>{const va=new T.Vector3(...a),vb=new T.Vector3(...b),v=vb.clone().sub(va);const o=mesh(new T.CylinderGeometry(r,r,v.length(),16),m,...va.clone().add(vb).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;};
 const loop=(pts,r=.012,m=mat)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),true),64,r,8,true),m);
 const f=s.family;
 if(f==='jacket'){
  const sh=new T.Shape();sh.moveTo(-.24,.15);sh.lineTo(.24,.15);sh.lineTo(.28,.65);sh.lineTo(.13,.74);sh.lineTo(.07,.67);sh.lineTo(-.07,.67);sh.lineTo(-.13,.74);sh.lineTo(-.28,.65);sh.closePath();
  mesh(new T.ExtrudeGeometry(sh,{depth:.15,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,steps:1}),mat,0,0,-.075);
  for(const sign of [-1,1]){rod([sign*.25,.62,0],[sign*.4,.26,0],.078);box(.055,.014,.15,sign*.4,.25,.0,dark);for(let i=0;i<5;i++)ell(.013,.013,.008,sign*.063,.55-i*.072,.107,dark);}
  box(.003,.45,.008,0,.39,.112,dark);box(.11,.11,.015,-.14,.46,.115); 
 }else if(f==='trousers'){
  const waist=box(.35,.17,.19,0,.74,0);waist.userData.garmentPart='waist';for(const sign of [-1,1]){let o=box(.16,.59,.19,sign*.097,.365,0);o.rotation.z=sign*.025;}const belt=box(.36,.035,.20,0,.83,0,dark);belt.userData.garmentPart='waist';
 }else if(f==='apron'){
  const sh=new T.Shape();sh.moveTo(-.23,.04);sh.lineTo(.23,.04);sh.lineTo(.18,.48);sh.lineTo(.11,.58);sh.lineTo(.11,.78);sh.lineTo(-.11,.78);sh.lineTo(-.11,.58);sh.lineTo(-.18,.48);sh.closePath();mesh(new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:true,bevelSize:.006,bevelThickness:.003,bevelSegments:2}),mat);loop([[-.1,.77,0],[-.12,.91,-.01],[.12,.91,-.01],[.1,.77,0]],.012);box(.17,.14,.012,0,.35,.025);rod([-.18,.49,0],[-.4,.48,-.06],.012);rod([.18,.49,0],[.4,.48,-.06],.012);
  }else if(f==='waist-apron'){
  const shape=new T.Shape();shape.moveTo(-.24,.04);shape.lineTo(.24,.04);shape.lineTo(.21,.60);shape.lineTo(-.21,.60);shape.closePath();mesh(new T.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelSize:.004,bevelThickness:.003,bevelSegments:2}),mat);box(.45,.035,.02,0,.60,.015);for(const sign of [-1,1])rod([sign*.20,.60,0],[sign*.34,.57,-.03],.010);ell(.022,.02,.018,.12,.58,.035);box(.15,.13,.01,.05,.38,.023);
 }else if(f==='toque'){
  mesh(new T.CylinderGeometry(.13,.13,.09,40),mat,0,.055,0);mesh(new T.CylinderGeometry(.145,.13,.18,40),mat,0,.185,0);ell(.16,.075,.15,0,.28,0);for(let i=0;i<16;i++){const a=i*Math.PI/8;rod([Math.cos(a)*.132,.10,Math.sin(a)*.132],[Math.cos(a)*.146,.255,Math.sin(a)*.146],.0035,white);}
 }else if(f==='cap-kitchen'){ell(.14,.09,.13,0,.12,0);box(.26,.025,.22,0,.065,0);ell(.145,.012,.11,0,.062,.15);
 }else if(f==='neckerchief'){
  const ring=mesh(new T.TorusGeometry(.09,.018,12,40),mat,0,.08,0);ring.rotation.x=Math.PI/2;ell(.025,.025,.02,0,.045,.095);for(const sign of [-1,1]){const sh=new T.Shape();sh.moveTo(sign*.01,.04);sh.lineTo(sign*.065,-.14);sh.lineTo(sign*.018,-.115);sh.closePath();mesh(new T.ExtrudeGeometry(sh,{depth:.009,bevelEnabled:true,bevelSize:.003,bevelThickness:.002,bevelSegments:2}),mat,0,0,.085);}
 }else if(['watch','ring','bracelet'].includes(f)){
  const metal=new T.MeshStandardMaterial({color:'#d8b260',metalness:.7,roughness:.3});const r=f==='ring'?.012:.04;mesh(new T.TorusGeometry(r,f==='ring'?.0025:.005,12,40),f==='watch'?dark:metal,0,r+.01,0);if(f==='watch'){box(.046,.036,.016,0,r+.01,.038,dark);mesh(new T.CircleGeometry(.014,24),white,0,r+.01,.047);rod([0,r+.01,.049],[.01,r+.019,.049],.0018,dark);}
 }else if(f==='sandals'){
  const sm=new T.MeshStandardMaterial({color:s.skinColor||'#dba279',roughness:.7});for(const x of [-.14,.14]){ell(.095,.018,.20,x,.025,0,mat);ell(.078,.033,.165,x,.055,-.01,sm);rod([x,.082,.10],[x-.075,.06,-.02],.012,mat);rod([x,.082,.10],[x+.075,.06,-.02],.012,mat);}
 }else if(f==='cap'||f==='calot'){
  if(f==='cap'){ell(.27,.17,.23,0,.25,0);loop(Array.from({length:24},(_,i)=>[Math.cos(i*Math.PI/12)*.25,.18,Math.sin(i*Math.PI/12)*.215]),.018,dark);for(let i=0;i<16;i++){let a=i*Math.PI/8;rod([Math.cos(a)*.25,.18,Math.sin(a)*.21],[Math.cos(a)*.18,.35,Math.sin(a)*.15],.003,white);}}
  else{mesh(new T.CylinderGeometry(.24,.24,.14,40),mat,0,.23,0);ell(.24,.06,.24,0,.3,0);}
 }else if(f==='shoes'||f==='boots'||f==='casual-shoes'){
  for(const x of [-.16,.16]){ell(.11,.075,.22,x,.1,.04,f==='casual-shoes'?mat:dark);box(.22,.035,.39,x,.04,.05,dark);ell(.1,.095,.13,x,.16,-.05);if(f==='boots'){mesh(new T.CylinderGeometry(.082,.095,.35,32,1,true),mat,x,.34,-.065);loop(Array.from({length:20},(_,i)=>[x+Math.cos(i*Math.PI/10)*.084,.52,-.065+Math.sin(i*Math.PI/10)*.084]),.008,dark);}else if(f==='casual-shoes'){for(let i=0;i<3;i++)rod([x-.05,.21-i*.016,-.01+i*.04],[x+.05,.21-i*.016,-.01+i*.04],.006,white);}}
 }else if(['glove','long-glove','mitten'].includes(f)){
  ell(.11,.13,.04,0,.3,0);let cuff=f==='long-glove'?.19:.075;mesh(new T.CylinderGeometry(.082,.09,cuff,24,1,true),mat,0,.17-cuff/2,0);rod([-.065,.30,0],[-.14,.41,0],.035);
  if(f==='mitten')ell(.09,.12,.038,.015,.47,0);else for(let i=0;i<4;i++){let x=-.067+i*.046;rod([x,.37,0],[x,.53+(i===1?.035:i===2?.02:0),0],.021);ell(.021,.021,.021,x,.53+(i===1?.035:i===2?.02:0),0);}
 }else if(f==='glasses'||f==='goggles'){
  for(const x of [-.1,.1]){box(.18,.012,.022,x,.3,0);box(.18,.012,.022,x,.2,0);box(.012,.10,.022,x-.084,.25,0);box(.012,.10,.022,x+.084,.25,0);box(.153,.078,.012,x,.25,.012,glass);}rod([-.02,.27,.005],[.02,.27,.005],.012);if(f==='glasses'){for(const sign of [-1,1])rod([sign*.19,.28,0],[sign*.18,.25,-.25],.012);}else loop([[-.19,.25,0],[-.2,.25,-.24],[.2,.25,-.24],[.19,.25,0]],.017,dark);
 }else if(f==='shield'){
  loop([[-.19,.59,0],[-.2,.59,-.2],[.2,.59,-.2],[.19,.59,0]],.024);mesh(new T.CylinderGeometry(.24,.24,.43,40,1,true,-Math.PI*.4,Math.PI*.8),glass,0,.35,-.1);box(.40,.045,.045,0,.59,.1);
 }else if(f==='earmuffs'){
  let pts=Array.from({length:25},(_,i)=>{let a=Math.PI*i/24;return [Math.cos(a)*.21,.28+Math.sin(a)*.25,0];});mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),48,.025,12,false),dark);for(const sign of [-1,1]){ell(.055,.11,.085,sign*.21,.24,0);ell(.02,.09,.07,sign*.17,.24,0,dark);}
 }else throw Error('Famille inconnue '+f);
 g.updateMatrixWorld(true);return g;
}
