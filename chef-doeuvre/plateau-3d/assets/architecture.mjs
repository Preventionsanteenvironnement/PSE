import * as THREE from 'three';
import {SURVEY} from './releve-plateau.mjs';
import {surveyPoint,roomAt} from './implantation.mjs';
import {length} from './editor-core.mjs';
export function createArchitecture(H){
 const {box,rod,materials:m,labelTexture,sharedMaterials,tagEntity}=H;
 const cache={};
 function mat(key,color){if(!cache[key]){cache[key]=new THREE.MeshStandardMaterial({color,roughness:.72});sharedMaterials.add(cache[key]);}return cache[key];}
 const white=mat('white','#f0eee4'),dark=mat('dark','#34383a'),purple=mat('purple','#845d83'),yellow=mat('yellow','#e6ce88'),tile=mat('tile','#edeae1'),sage=mat('sage','#a3c2b5'),grey=mat('grey','#a6aaa6');
 const colors={white,purple,yellow,sage,grey,dark};
 function texture(kind){const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');
  ctx.fillStyle=kind==='wood'?'#baa388':kind==='white'?'#dedbd0':'#bfa984';ctx.fillRect(0,0,512,512);
  if(kind==='wood'){for(let y=0;y<512;y+=128){ctx.strokeStyle='#8c7967';ctx.lineWidth=2;ctx.strokeRect(0,y,512,128);ctx.beginPath();ctx.moveTo(y%256,y);ctx.lineTo(y%256,y+128);ctx.stroke();for(let j=0;j<20;j++){ctx.strokeStyle=j%3?'#b49a7e':'#c3ac91';ctx.beginPath();ctx.moveTo(0,y+j*6);ctx.lineTo(512,y+j*6+3);ctx.stroke();}}}
  else{ctx.strokeStyle=kind==='white'?'#aaa89c':'#897d66';ctx.lineWidth=3;for(let i=0;i<=512;i+=128){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,512);ctx.moveTo(0,i);ctx.lineTo(512,i);ctx.stroke();}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(kind==='wood'?1:1.6,kind==='wood'?1:1.6);t.anisotropy=4;return t;
 }
 function floorMat(kind){const k='floor-'+kind;if(!cache[k]){cache[k]=new THREE.MeshStandardMaterial({color:kind==='blue'?'#7b9fae':kind==='hall'?'#c9c5bb':'#ffffff',roughness:.9,...(!['blue','hall'].includes(kind)?{map:texture(kind)}:{})});sharedMaterials.add(cache[k]);}return cache[k];}
 function roomFinish(r){return r?.id==='07'?purple:r?.id==='couloir'||r?.id==='010'||r?.id==='008'||r?.id==='hall'?white:yellow;}
 function wall(w,doc,parent,low){const g=new THREE.Group(),l=length(w),h=low?Math.min(.38,w.height):w.height,t=w.thickness;g.position.set(w.a.x,0,w.a.z);g.rotation.y=-Math.atan2(w.b.z-w.a.z,w.b.x-w.a.x);tagEntity(g,'wall',w.id);parent.add(g);g.userData.architecture=true;
  const dx=(w.b.x-w.a.x)/l,dz=(w.b.z-w.a.z)/l,mx=(w.a.x+w.b.x)/2,mz=(w.a.z+w.b.z)/2;
  const sides=[roomAt(mx-dz*.15,mz+dx*.15),roomAt(mx+dz*.15,mz-dx*.15)];g.userData.rooms=sides.filter(Boolean).map(r=>r.id);
  const openings=doc.doors.filter(o=>o.wallId===w.id).sort((a,b)=>a.offset-b.offset);let cursor=0;
  const section=(a,b,y0,y1)=>{if(b-a<.0001||y1-y0<.0001)return;box(g,b-a,y1-y0,t,(a+b)/2,(y0+y1)/2,0,white);
   for(let side=0;side<2;side++){const r=sides[side],sign=side===0?1:-1,z=sign*(t/2+.003),tiled=w.style==='tile'||r&&!['07','couloir','010','008','hall','02'].includes(r.id),cut=tiled?Math.min(1.42,y1):y0;
    if(tiled&&cut>y0){box(g,b-a,cut-y0,.005,(a+b)/2,(y0+cut)/2,z,tile);for(let y=Math.ceil(y0/.18)*.18;y<cut;y+=.18)box(g,b-a,.004,.006,(a+b)/2,y,z+sign*.004,mat('grout','#c8c8bd'));for(let x=a+.18;x<b;x+=.18)box(g,.004,cut-y0,.006,x,(y0+cut)/2,z+sign*.004,mat('grout','#c8c8bd'));}
    if(y1>Math.max(cut,y0))box(g,b-a,y1-Math.max(cut,y0),.005,(a+b)/2,(Math.max(cut,y0)+y1)/2,z,w.style==='tile'?yellow:roomFinish(r));
   }
  };
  for(const o of openings){const left=o.offset-o.width/2,right=o.offset+o.width/2;section(cursor,left,0,h);const sill=Math.min(o.sill||0,h),top=Math.min((o.sill||0)+(o.height||2.1),h);section(left,right,0,sill);section(left,right,top,h);
   const dg=new THREE.Group();tagEntity(dg,'door',o.id);g.add(dg);dg.userData.rooms=[...g.userData.rooms];dg.userData.architecture=true;
   const actualTop=(o.sill||0)+(o.height||2.1),frame=colors[o.color]||sage,fh=top-sill;
   if(fh>.01){for(const x of [left+.025,right-.025])box(dg,.045,fh,t+.055,x,sill+fh/2,0,frame);if(!low||actualTop<h)box(dg,o.width,.045,t+.055,o.offset,top,0,frame);
    if(o.kind==='window'){
     box(dg,o.width,.045,t+.07,o.offset,sill,0,frame);
     for(const x of [o.offset])box(dg,.035,fh,.055,x,sill+fh/2,0,frame);
     const glass=new THREE.MeshPhysicalMaterial({color:'#b8d9dc',transparent:true,opacity:.22,roughness:.15,metalness:.1,depthWrite:false,side:THREE.DoubleSide});box(dg,o.width-.07,fh-.06,.012,o.offset,sill+fh/2,0,glass);
     // External windows have a white shutter box and a sill, as in the photographs.
     if(o.color==='dark'&&!low){box(dg,o.width+.1,.18,.2,o.offset,actualTop+.1,0,white);box(dg,o.width+.1,.04,.22,o.offset,sill,0,white);}
    }else if(o.kind!=='passage'){
     const hinge=new THREE.Group(),rh=o.hinge==='right',side=rh?-1:1;hinge.position.set(rh?right-.045:left+.045,sill,0);dg.add(hinge);const leaf=o.width-.09,lh=fh-.045;
     box(hinge,leaf,lh,.045,side*leaf/2,lh/2+.02,0,frame,.006);
     if(['purple','sage','grey'].includes(o.color)&&!low)box(hinge,leaf-.06,.22,.006,side*leaf/2,.16,.026,m.steelLight);
     for(const z of [-.04,.04])rod(hinge,[side*(leaf-.09),Math.min(1,Math.max(.05,lh*.6)),z],[side*(leaf-.21),Math.min(1,Math.max(.05,lh*.6)),z],.012,m.steelLight);
     dg.userData.hinge=hinge;dg.userData.openAngle=(o.swing||-1)*(rh?-1:1)*Math.PI*.52;hinge.rotation.y=o.open?dg.userData.openAngle:0;
    }
   }
   cursor=right;
  }section(cursor,l,0,h);if(w.style==='tile'){box(g,l,.035,t+.025,l/2,h+.012,0,yellow);for(const x of [0,l])box(g,.025,h,t+.025,x,h/2,0,yellow);}return g;
 }
 function floors(parent){for(const r of SURVEY.rooms){const group=new THREE.Group();group.userData.room=r.id;group.userData.floor=true;parent.add(group);const shape=new THREE.Shape();r.poly.forEach((v,i)=>{const a=surveyPoint(v);if(!i)shape.moveTo(a.x,-a.z);else shape.lineTo(a.x,-a.z);});shape.closePath();const mesh=new THREE.Mesh(new THREE.ShapeGeometry(shape),floorMat(r.id==='hall'?'hall':r.surface));mesh.rotation.x=-Math.PI/2;mesh.position.y=.019;mesh.receiveShadow=true;group.add(mesh);
   const xs=r.poly.map(p=>p[0]),zs=r.poly.map(p=>p[1]),mid=surveyPoint([(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...zs)+Math.max(...zs))/2]);
   const label=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(4.5,(Math.max(...xs)-Math.min(...xs))*.035),.45),labelTexture(r.id==='hall'?'HALL · NON UTILISÉ':r.id+' · '+r.nom,'#f2eee3','#4a4b43',1024,100));label.rotation.x=-Math.PI/2;label.position.set(mid.x,.04,mid.z);group.add(label);
   if(r.id==='hall')for(let x=Math.min(...xs);x<Math.max(...xs);x+=14){const a=surveyPoint([x,Math.min(...zs)]),b=surveyPoint([x,Math.max(...zs)]);rod(group,[a.x,.028,a.z],[b.x,.028,b.z],.012,mat('hatch','#8c8c85'),4);}
  }}
 return {wall,floors};
}
