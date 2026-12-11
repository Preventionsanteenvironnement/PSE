import * as T from 'three';
import {atelier,FINISH,fitted,dispose} from '../restaurant2/volumes.mjs';
export {T,atelier,FINISH,fitted,dispose};
export function outils(g,s){
 const a=atelier(g),{mat,box:B,cyl:C,rod:R,lathe,ell:S,ring,group}=a;
 const steel=mat('#afbfbd',.72,.3),dark=mat('#303c3d'),wood=mat('#b28b60'),cream=mat('#f2e6ce'),paint=mat(FINISH[s.finish]||'#477866'),green=mat('#5f864a'),red=mat('#b45545'),gold=mat('#d7ad58',.45);
 const glass=new T.MeshPhysicalMaterial({color:'#b8dcd9',transparent:true,opacity:.28,roughness:.12,side:T.DoubleSide,depthWrite:false});
 const [w,h,d]=s.size;
 const feet=(ww=w*.82,dd=d*.72,top=.75,mt=steel)=>{for(const x of [-ww/2,ww/2])for(const z of [-dd/2,dd/2])R([x,.025,z],[x,top,z],.025,mt);};
 const wheel=(x,y,z,r=.06,p=g)=>{const a=C(r,.035,x,y,z,dark,r,p);a.rotation.z=Math.PI/2;C(r*.5,.04,x,y,z,steel,r*.5,p).rotation.z=Math.PI/2;};
 const wheels=(ww=w*.8,dd=d*.72)=>{for(const x of [-ww/2,ww/2])for(const z of [-dd/2,dd/2])wheel(x,.06,z);};
 const handle=(x,y,z,ww=.25,mt=steel,p=g)=>{R([x-ww/2,y-.025,z],[x-ww/2,y+.025,z],.009,mt,p);R([x+ww/2,y-.025,z],[x+ww/2,y+.025,z],.009,mt,p);R([x-ww/2,y+.025,z],[x+ww/2,y+.025,z],.012,mt,p);};
 const tray=(ww,hh,dd,x=0,y=0,z=0,mt=steel,p=g)=>{B(ww,.012,dd,x,y+.006,z,mt,p);for(const t of [-1,1]){B(ww,hh,.012,x,y+hh/2,z+t*(dd-.012)/2,mt,p);B(.012,hh,dd,x+t*(ww-.012)/2,y+hh/2,z,mt,p);}};
 const plate=(x=0,y=0,z=0,r=.13,mt=cream,p=g)=>lathe([[0,0],[r*.6,0],[r,.018],[r,.026],[r*.9,.028],[r*.6,.012],[0,.012]],mt,x,y,z,p);
 const cup=(x=0,y=0,z=0,hh=.14,mt=glass,p=g)=>lathe([[0,0],[.03,0],[.037,hh],[.032,hh],[.025,.008],[0,.008]],mt,x,y,z,p);
 const bottle=(x,y,z,mt=green,p=g)=>{lathe([[0,0],[.032,0],[.036,.15],[.018,.20],[.015,.26],[0,.26]],mt,x,y,z,p);C(.019,.025,x,y+.267,z,dark,.019,p);};
 const crate=(x=0,y=0,z=0,ww=.6,dd=.4,p=g)=>{B(ww,.025,dd,x,y+.0125,z,wood,p);for(const t of [-1,1]){for(let j=0;j<3;j++){B(ww,.035,.015,x,y+.055+j*.055,z+t*dd/2,wood,p);B(.015,.035,dd,x+t*ww/2,y+.055+j*.055,z,wood,p);}}for(const xx of [-1,1])for(const zz of [-1,1])B(.025,.22,.025,x+xx*ww/2,y+.11,z+zz*dd/2,wood,p);};
 const leaf=(x,y,z,scale=.12,p=g)=>{const q=S(scale*.4,.014,scale,x,y,z,green,p);q.rotation.set(-.35,x*9+z*7,.3);return q;};
 const flowers=(x,y,z,scale=.3,p=g)=>{lathe([[0,0],[scale*.15,0],[scale*.18,scale*.45],[scale*.12,scale*.65],[scale*.10,scale*.65],[scale*.12,.02],[0,.02]],paint,x,y,z,p);for(let i=0;i<5;i++){const a=i*2.399,xx=x+Math.cos(a)*scale*.3,zz=z+Math.sin(a)*scale*.3,yy=y+scale*(.95+(i%2)*.15);R([x,y+scale*.4,z],[xx,yy,zz],.004,green,p);leaf(xx,yy-scale*.2,zz,scale*.15,p);for(let j=0;j<5;j++)S(scale*.09,scale*.035,scale*.09,xx+Math.cos(j*1.257)*scale*.09,yy,zz+Math.sin(j*1.257)*scale*.09,i%2?red:cream,p);C(scale*.035,.02,xx,yy+.005,zz,gold,scale*.035,p);}};
 const cabinet=(ww=w,hh=h,dd=d,mt=steel,doors=2,y=0)=>{B(ww,hh,dd,0,y+hh/2,0,mt);for(let i=0;i<doors;i++){const x=-ww/2+(i+.5)*ww/doors;B(ww/doors-.02,hh*.88,.018,x,y+hh*.49,dd/2+.009,mt);handle(x+ww/doors*.3,y+hh*.55,dd/2+.032,.04);}};
 const screen=(ww,hh,x,y,z,p=g)=>{B(ww,hh,.035,x,y,z,dark,p);B(ww-.035,hh-.035,.008,x,y,z+.023,mat('#689aa1'),p);};
 return {...a,w,h,d,steel,dark,wood,cream,paint,green,red,gold,glass,feet,wheel,wheels,handle,tray,plate,cup,bottle,crate,leaf,flowers,cabinet,screen};
}
