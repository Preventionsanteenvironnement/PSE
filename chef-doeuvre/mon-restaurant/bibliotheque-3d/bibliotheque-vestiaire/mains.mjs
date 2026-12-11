import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
export function creerMain({skin='#dba279',nailsShort=true,nailPolish=false,jewelry=false}={}){
 const g=new T.Group();g.name='Main stylisée';
 const m=new T.MeshStandardMaterial({color:skin,roughness:.7}),n=new T.MeshStandardMaterial({color:nailPolish?'#bd4554':'#ead3c2',roughness:nailPolish?.3:.65}),gold=new T.MeshStandardMaterial({color:'#cfac51',metalness:.7,roughness:.28}),dark=new T.MeshStandardMaterial({color:'#354958'});
 const ell=(w,h,d,x,y,z,mat=m)=>{const a=new T.Mesh(new T.SphereGeometry(1,20,14),mat);a.scale.set(w,h,d);a.position.set(x,y,z);g.add(a);return a;};
 ell(.042,.056,.025,0,0,0);ell(.029,.033,.021,0,.055,0);
 const lengths=[.068,.082,.077,.059];
 for(let i=0;i<4;i++){const x=-.030+i*.020,y=-.040,length=lengths[i];ell(.010,length/2,.010,x,y-length/2,0);const h=nailsShort?.015:.033,a=new T.Mesh(new RoundedBoxGeometry(.014,h,.003,2,.002),n);a.position.set(x,y-length+(nailsShort?.010:0),.010);g.add(a);}
 const thumb=ell(.015,.039,.015,-.047,-.019,0);thumb.rotation.z=-.52;const nt=new T.Mesh(new RoundedBoxGeometry(.016,nailsShort?.017:.030,.003,2,.002),n);nt.position.set(-.061,-.044,.013);nt.rotation.z=-.52;g.add(nt);
 if(jewelry){const ring=new T.Mesh(new T.TorusGeometry(.012,.0027,8,24),gold);ring.rotation.x=Math.PI/2;ring.position.set(.01,-.062,0);g.add(ring);const strap=new T.Mesh(new T.TorusGeometry(.031,.006,8,32),dark);strap.rotation.x=Math.PI/2;strap.position.y=.065;g.add(strap);const face=new T.Mesh(new RoundedBoxGeometry(.035,.035,.009,2,.004),dark);face.position.set(0,.065,.028);g.add(face);const dial=new T.Mesh(new T.CircleGeometry(.014,24),new T.MeshStandardMaterial({color:'#f4f0e5'}));dial.position.set(0,.065,.033);g.add(dial);}
 return g;
}
export function creerPaireMains(outfit={}){const g=new T.Group();for(const sign of [-1,1]){const hand=creerMain(outfit);hand.position.x=sign*.08;hand.scale.x=sign;g.add(hand);}return g;}
