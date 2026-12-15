import * as T from 'three';
import * as H from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/helpers.mjs';
import {compacter} from './volumes.mjs';

// Physical architecture and depot furniture; no ground labels or billboard signs.
export function installerDepots({scene,decor,model,obstacles}) {
  const material=c=>new T.MeshStandardMaterial({color:c,roughness:.72});
  const wall=material('#e2d9be'),frame=material('#526f61'),wood=material('#bd9564');
  const room=new T.Group();room.name='reserve-piece';scene.add(room);
  H.box(room,4.2,.23,4,.5,-.17,6,material('#b5b69d'),.05);
  const tile=[material('#e3d8bd'),material('#dad0b6')];
  for(let i=0;i<8;i++)for(let j=0;j<7;j++)H.box(room,.51,.035,.51,-1.35+i*.53,-.035,4.21+j*.53,tile[(i+j)%2]);
  // Wall joining the kitchen: an actual 1.5 m opening with lintel and jambs.
  H.box(room,1.33,2.5,.14,-.93,1.22,4,wall);
  H.box(room,1.33,2.5,.14,1.93,1.22,4,wall);
  H.box(room,1.5,.38,.14,.5,2.28,4,wall);
  for(const x of [-.29,1.29])H.box(room,.1,2.14,.20,x,1.04,4,frame);
  H.box(room,1.68,.1,.20,.5,2.12,4,frame);
  // Open door hinged at the right jamb, parked inside the reserve.
  const door=new T.Group();door.name='porte-reserve-ouverte';door.position.set(1.25,0,4);door.rotation.y=Math.PI/2.5;
  H.box(door,1.48,2.04,.065,-.74,1.02,0,material('#5f8270'),.025);
  H.box(door,.18,.04,.055,-1.31,1.04,-.055,material('#d9c49b'),.01);room.add(door);
  const sideA=H.box(room,.12,2.5,4,-1.6,1.22,6,wall);
  const sideB=H.box(room,.12,2.5,4,2.6,1.22,6,wall);
  const back=H.box(room,4.2,2.5,.12,.5,1.22,8,wall);
  // Dedicated wall materials permit cutaway views independently from the doorway.
  sideA.material=wall.clone();sideB.material=wall.clone();back.material=wall.clone();
  compacter(room);
  // Explicit wall footprints keep the apprentice inside the room and doorway.
  obstacles.push(
    {x0:-1.3,x1:-.08,z0:3.72,z1:4.27},
    {x0:1.08,x1:2.3,z0:3.72,z1:4.27},
    {x0:-1.32,x1:-.82,z0:4,z1:8.3},
    {x0:1.82,x1:2.32,z0:4,z1:8.3},
    {x0:-1.3,x1:2.3,z0:7.65,z1:8.3}
  );
  const shelfA=decor('shelf',-.63,5.3,Math.PI/2);
  const shelfB=decor('shelf',1.64,5.3,Math.PI/2);
  for(const [x,z,y] of [[-.62,5.05,.44],[-.62,5.55,1.03],[1.64,5.1,.44],[1.64,5.57,1.03]]){
    const box=model('resto2-carton-passage',x,z,y);box.scale.set(.55,.65,.6);
  }
  const pallet=model('resto3-palette-chargee',-.45,7.35);pallet.scale.setScalar(.7);
  obstacles.push({x0:-.9,x1:0,z0:7.02,z1:7.9});
  // Insulated cold-room door, visibly separate from the open store doorway.
  const cold=new T.Group();cold.position.set(.9,0,7.9);cold.name='porte-chambre-froide';
  H.box(cold,1.03,2.08,.12,0,1.04,0,frame,.025);
  H.box(cold,.87,1.9,.05,0,1.01,-.085,material('#dce5df'),.02);
  H.box(cold,.045,.36,.065,-.29,1.03,-.13,material('#63796f'),.01);scene.add(cold);
  // Warm ceiling fixtures, no extra shadow-casting light.
  H.box(room,1.35,.055,.22,.5,2.48,6,new T.MeshBasicMaterial({color:'#fff5cc'}),.02);
  scene.add(new T.PointLight('#ffe3a2',5,5,2).translateX(.5).translateY(2.5).translateZ(6));
  function sign(text,x,y,z,width=.95,rotation=0){
    const g=new T.Group();g.name='plaque-'+text;g.position.set(x,y,z);g.rotation.y=rotation;
    H.box(g,width+.055,.225,.025,0,0,0,frame,.015);
    const face=new T.Mesh(new T.PlaneGeometry(width,.19),H.labelTexture(text,'#f5f0df','#355447',512,100));face.position.z=.016;g.add(face);const reverse=new T.Mesh(new T.PlaneGeometry(width,.19),face.material);reverse.rotation.y=Math.PI;reverse.position.z=-.016;g.add(reverse);scene.add(g);return g;
  }
  sign('RÉSERVE',.5,2.3,3.91,1.12,Math.PI);
  // Reverse face is readable from the kitchen as well as the reserve.
  sign('RÉSERVE',.5,2.3,4.09,1.12);
  sign('FROID',.9,1.77,7.8,.65,Math.PI);
  // Right wall makes the chemical cabinet and repair depot recognisable places.
  const rightWall=H.box(scene,.12,2.42,3.25,4.93,1.18,1.15,material('#d6ddc9'));
  const products=sign('PRODUITS',4.84,2.12,.3,.85,-Math.PI/2);
  const rackSign=sign('COUTEAUX',.5,1.99,-3.9,.84);
  sign('RANGEMENT',-4.9,2.04,.4,1.03,Math.PI/2);
  sign('HORS SERVICE',4.84,1.18,2.25,1.05,-Math.PI/2);
  // An open red repair bin, not a toolbox on the floor.
  const bin=new T.Group();bin.name='bac-rouge-hors-service';const red=material('#b84a3b');
  H.box(bin,.72,.05,.62,0,.43,0,red,.02);
  for(const x of [-.35,.35])H.box(bin,.045,.32,.62,x,.59,0,red,.01);
  for(const z of [-.29,.29])H.box(bin,.72,.32,.045,0,.59,z,red,.01);
  for(const x of [-.25,.25])for(const z of [-.2,.2])H.box(bin,.035,.4,.035,x,.2,z,frame);
  bin.position.set(4.35,0,2.25);scene.add(bin);compacter(bin);
  obstacles.push({x0:3.82,x1:4.92,z0:1.74,z1:2.78});
  const out=model('resto4-hors-service',4.0,2.25,.81);out.rotation.y=-Math.PI/2;
  // Existing library pictograms (no new hazard symbol is invented).
  const pictos=model('resto28-affiche-sgh',4.64,.3,1.16,-Math.PI/2);pictos.scale.set(.4,.4,.4);
  return {room,door,bin,shelves:[shelfA,shelfB],cold,signs:[products,rackSign],
    cutaways:[{material:sideA.material,axis:'x',negative:true},{material:sideB.material,axis:'x',negative:false},{material:back.material,axis:'z',negative:false},{material:rightWall.material,axis:'x',negative:false}]};
}
