import {T,INOX,POLY,BOIS,NOIR,box,cyl,rod,path,rectVessel,plate,ring} from './volumes.mjs';
export function support(s){const g=new T.Group(),{w,h,d,kind:k}=s;
 if(k==='magnet'){box(g,w,h,d,0,h/2,0,NOIR);box(g,w,.022,.003,0,h/2,d/2+.0015);for(const x of [-w*.46,w*.46])cyl(g,.004,.002,x,h/2,-d/2-.001).rotation.x=Math.PI/2;}
 else if(k==='block'){// Five actual slits: top and body are assembled around open channels.
 const gaps=[-.08,-.04,0,.04,.08];box(g,w,.01,d,0,.005,0,BOIS);for(let i=0;i<6;i++){const xa=i===0?-w/2:gaps[i-1]+.003,xb=i===5?w/2:gaps[i]-.003;box(g,xb-xa,h-.01,d,(xa+xb)/2,.01+(h-.01)/2,0,BOIS);}for(const x of gaps){box(g,.006,h-.01,.055,x,.01+(h-.01)/2,-.0625,BOIS);box(g,.006,h-.01,.055,x,.01+(h-.01)/2,.0625,BOIS);}}
 else if(k==='holder'){ring(g,w/2,h,.002);cyl(g,w/2,.002);torusLoop(g,w/2,h);}
 else if(k==='hooks'){box(g,w,.035,.02,0,h-.0175,-d/2+.01);for(let i=0;i<6;i++){const x=-w*.42+i*w*.168;path(g,[[x,h-.02,0],[x,.025,0],[x,.015,.03],[x,.035,.04]],.003);}}
 else if(k==='shelf'){plate(g,w,d,.003).position.y=h-.003;for(const x of [-w*.43,w*.43]){rod(g,[x,0,-d/2+.015],[x,h,-d/2+.015],.012);rod(g,[x,.04,-d/2+.015],[x,h-.04,d/2-.025],.009);}rod(g,[-w*.47,h-.09,d/2-.04],[w*.47,h-.09,d/2-.04],.012);for(let i=0;i<6;i++){const x=-w*.4+i*w*.16;path(g,[[x,h-.09,d/2-.04],[x,h-.22,d/2-.04],[x,h-.24,d/2],[x,h-.21,d/2+.02]],.003);}}
 else if(k==='trolley'){for(const x of [-w*.46,w*.46])for(const z of [-d*.46,d*.46]){rod(g,[x,.09,z],[x,h,z],.012);const o=cyl(g,.045,.025,x,.045,z,NOIR);o.rotation.z=Math.PI/2;box(g,.032,.055,.022,x,.078,z);}for(let level=0;level<10;level++){const y=.19+level*.145;for(const x of [-.31,.31]){box(g,.025,.004,.44,x,y,0);box(g,.004,.025,.44,x+Math.sign(x)*.013,y+.01,0);}}for(const y of [.12,h-.015])for(const z of [-d*.46,d*.46])rod(g,[-w*.46,y,z],[w*.46,y,z],.008);}
 else if(k==='bin'){rectVessel(g,w,d,h,POLY);for(const x of [-w/6,w/6])box(g,.003,h-.008,d-.025,x,h/2,0,POLY);}
 else if(k==='label'){box(g,w,h,d,0,h/2,0,POLY);box(g,w-.008,h-.008,.001,0,h/2,d/2+.001);box(g,w-.016,h-.014,.001,0,h/2,d/2+.002,POLY);}
 else if(k==='boardrack'){for(let i=0;i<7;i++){const x=-.18+i*.06;path(g,[[x,0,-.16],[x,h,-.16],[x,h,.16],[x,0,.16]],.003);}for(const z of [-.16,.16])rod(g,[-.2,.005,z],[.2,.005,z],.004);}
 else throw Error('Support inconnu '+k);
 return g;
}
function torusLoop(g,r,y){path(g,Array.from({length:33},(_,i)=>[Math.cos(i*Math.PI/16)*r,y,Math.sin(i*Math.PI/16)*r]),.002);}
