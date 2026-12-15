import * as T from 'three';
import * as H from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/helpers.mjs';
// Local presentation variant: broad turquoise head, rubber lip, thick orange shaft.
export function racletteLisible(){
 const g=new T.Group(),paint=new T.MeshStandardMaterial({color:'#009a9a',roughness:.7}),grip=new T.MeshStandardMaterial({color:'#f59b23',roughness:.65}),rubber=new T.MeshStandardMaterial({color:'#263f43',roughness:.9});
 H.box(g,.78,.11,.20,0,.085,0,paint,.025).name='tete-raclette';
 H.box(g,.76,.035,.23,0,.025,0,rubber,.009);
 H.box(g,.12,.13,.13,0,.15,0,grip,.02);
 const handle=new T.Group();handle.position.y=.14;g.add(handle);g.userData.handle=handle;
 const shaft=new T.Mesh(new T.CylinderGeometry(.026,.026,1.40,12),grip);shaft.position.y=.73;handle.add(shaft);
 H.box(handle,.075,.22,.075,0,1.36,0,rubber,.025);
 return g;
}
