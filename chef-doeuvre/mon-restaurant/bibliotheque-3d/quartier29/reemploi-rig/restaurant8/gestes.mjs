import {T,mat,box,ell,cyl,rod,path,part,bac,visible,borner,STEEL,DARK,WHITE,NAVY,WOOD,RED,GREEN,YELLOW} from './volumes.mjs';
import {ACTIONS as HISTORIQUES} from '../restaurant/animes.mjs';
export const NOUVELLES_ACTIONS=Object.freeze(['laver-mains','mettre-gants','couper-couteau','emincer','remuer-casserole','sortir-four','porter-cagette','porter-cagette-dos-rond','pousser-chariot','essuyer-table','passer-serpilliere','vider-poubelle','remplir-lave-vaisselle','prendre-commande','servir-assiette','encaisser','telephoner','utiliser-extincteur','montrer-consigne','glisser','tenir-dos','eternuer-coude']);
export const ACTIONS=Object.freeze([...new Set([...HISTORIQUES,'boire','parler','porter-carton','attendre-file','recevoir','ecouter','reparer','payer','prendre-sac',...NOUVELLES_ACTIONS])]);
export const ETAPES_MAINS=Object.freeze(['Mouiller','Savonner','Paumes','Dos des mains','Entre les doigts','Dos des doigts','Pouce gauche','Pouce droit','Ongles et bouts des doigts','Rincer','Sécher avec un essuie-mains à usage unique']);
export const DUREES_VISUELLES=Object.freeze({'laver-mains':11,'mettre-gants':4,'sortir-four':4,'porter-cagette':4,'porter-cagette-dos-rond':4,'vider-poubelle':4,'remplir-lave-vaisselle':4,'utiliser-extincteur':5,'glisser':3});
// IK in body coordinates. The point is clamped to the two 24 cm links.
export function atteindre(arm,target){const start=arm.shoulder.position.clone(),vec=target.clone().sub(start),d=Math.max(.005,Math.min(.479,vec.length())),axis=vec.normalize(),end=start.clone().addScaledVector(axis,d);let bend=new T.Vector3(0,-1,0).addScaledVector(axis,axis.y);if(bend.lengthSq()<1e-8)bend.set(0,0,1);bend.normalize();const mid=start.clone().addScaledVector(axis,d/2).addScaledVector(bend,Math.sqrt(.24**2-(d/2)**2));arm.shoulder.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),mid.clone().sub(start).normalize());arm.elbow.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),end.clone().sub(mid).applyQuaternion(arm.shoulder.quaternion.clone().invert()).normalize());}
export function installerGestes(p){
 const r=p.userData.rig,old=p.userData.poser,context=part(p,'contexte-gestes'),tools=part(p,'outils-gestes'),groups=[],handProps=[];
 const item=name=>{const g=part(context,name);groups.push(g);visible(g,false);return g;};
 const hand=(i,name)=>{const g=part(r.arms[i].hand,name);handProps.push(g);visible(g,false);return g;};
 const table=item('plan-travail');box(table,.95,.05,.6,0,.90,.63);for(const x of [-.42,.42])for(const z of [.38,.87])rod(table,[x,.025,z],[x,.875,z],.02);box(table,.46,.018,.29,0,.937,.58,WOOD);
 const knife=hand(1,'couteau');box(knife,.026,.025,.10,0,-.015,.035,DARK);const blade=box(knife,.005,.05,.20,0,-.015,.185,STEEL);blade.rotation.x=.05;
 table.position.z=-.16;const onion=part(table,'oignon');for(let i=0;i<5;i++)ell(onion,.034,.027,.02,-.10+i*.035,.982,.56,mat('#cfb58a'));
 const pan=item('casserole-poste');const pot=part(pan,'casserole-ronde',0,.92,.62);const side=new T.Mesh(new T.CylinderGeometry(.16,.15,.18,24,1,true),STEEL);side.position.y=.09;pot.add(side);cyl(pot,.15,.012,0,.006,0);const rim=new T.Mesh(new T.TorusGeometry(.16,.007,6,32),STEEL);rim.rotation.x=Math.PI/2;rim.position.y=.18;pot.add(rim);cyl(pot,.148,.005,0,.13,0,mat('#c5a16f'));for(const x of [-.2,.2])rod(pan,[x,.99,.6],[x,1.04,.6],.018,DARK);
 const spoon=hand(1,'cuillere-bois');rod(spoon,[0,0,0],[0,0,.30],.009,WOOD);ell(spoon,.027,.012,.043,0,0,.32,WOOD);
 const sponge=hand(1,'lavette');box(sponge,.14,.012,.10,0,-.005,.03,mat('#478f9c'));
 const paper=hand(1,'essuie-mains');box(paper,.17,.005,.13,0,0,.02,WHITE);
 const gloves=[0,1].map(i=>{const g=hand(i,'gant-enfilage');ell(g,.043,.085,.029,0,-.03,.01,mat('#74acb7'));for(let j=0;j<4;j++)rod(g,[-.025+j*.016,-.06,.01],[-.025+j*.016,-.13,.02],.009,mat('#74acb7'));return g;});
 const mitts=[0,1].map(i=>{const g=hand(i,'manique');ell(g,.065,.09,.045,0,-.025,.01,NAVY);return g;});
 const wash=item('lave-mains');const basin=bac(wash,.55,.42,.13);basin.position.set(0,.82,.59);for(const x of [-.22,.22])rod(wash,[x,0,.57],[x,.82,.57],.023);path(wash,[[.17,.95,.74],[.17,1.15,.74],[.06,1.15,.63],[.06,1.10,.60]],.017,STEEL);box(wash,.075,.16,.07,-.20,1.10,.77,WHITE);const stream=rod(wash,[.06,1.10,.6],[.06,.93,.6],.012,mat('#6aafc9'));const foam=hand(0,'savon-mousse');for(let i=0;i<8;i++)ell(foam,.012,.012,.012,Math.sin(i*2.4)*.03,-.04,Math.cos(i*2.4)*.022,WHITE);
 const oven=item('four-geste');box(oven,.62,.58,.45,0,.29,.74);for(const x of [-.30,.30])box(oven,.025,.5,.45,x,.83,.74);box(oven,.62,.025,.45,0,1.08,.74);box(oven,.62,.5,.025,0,.83,.95);const cavity=box(oven,.56,.42,.012,0,.84,.931,DARK);const ovenDoor=part(oven,'porte-four-geste',0,.59,.49);box(ovenDoor,.60,.44,.03,0,.22,0);ovenDoor.rotation.x=-Math.PI/2;const dish=item('plat-four');const roasting=bac(dish,.44,.30,.055);for(let i=0;i<5;i++)ell(roasting,.04,.018,.04,-.15+i*.073,.075,0,i%2?GREEN:YELLOW);
 const crate=item('cagette-portee');const tray=bac(crate,.48,.34,.19,WOOD);tray.position.y=.80;for(let i=0;i<6;i++)ell(crate,.047,.045,.045,(i%3-1)*.12,.96,(i<3?-.07:.07),i%2?GREEN:mat('#d07533'));const handles=[part(crate,'poignee-gauche',-.24,.97,0),part(crate,'poignee-droite',.24,.97,0)];
 const trolley=item('chariot-pousse');for(const y of [.23,.68])box(trolley,.60,.025,.70,0,y,.76);for(const x of [-.26,.26])for(const z of [.46,1.06]){rod(trolley,[x,.1,z],[x,.98,z],.018);cyl(trolley,.065,.035,x,.065,z,DARK).rotation.z=Math.PI/2;}rod(trolley,[-.26,1.03,.46],[.26,1.03,.46],.018);
 const mop=hand(1,'serpilliere-franges');rod(mop,[0,0,0],[0,-.92,.17],.012,STEEL);for(let i=0;i<28;i++){const a=i*2.399;path(mop,[[0,-.90,.17],[Math.sin(a)*.07,-1.02,.17+Math.cos(a)*.065],[Math.sin(a)*.12,-1.06,.17+Math.cos(a)*.10]],.006,mat(i%2?'#ded7c3':'#ece5d1'));}
 const bin=item('poubelle-vidage');const body=bac(bin,.42,.38,.65,DARK);body.position.set(.32,0,.68);const bag=part(bin,'sac-leve',.32,.32,.68);ell(bag,.17,.29,.15,0,0,0,mat('#495653'));
 const basket=item('panier-lave-vaisselle');const rack=bac(basket,.5,.5,.08);rack.position.set(0,.90,.60);for(let i=0;i<4;i++){const a=cyl(rack,.09,.014,-.15+i*.10,.17,0,WHITE);a.rotation.z=Math.PI/2;}
 const plate=hand(0,'assiette-servie');cyl(plate,.145,.018,0,0,.08,WHITE);ell(plate,.075,.018,.05,0,.02,.08,GREEN);
 const terminal=item('caisse-poste');box(terminal,.26,.12,.20,.12,.95,.58,DARK);box(terminal,.20,.09,.008,.12,1.025,.69,mat('#63b5ab'));const card=hand(1,'carte-bancaire');box(card,.085,.003,.054,0,-.005,.025,mat('#d1b25a'));
 const notebook=hand(0,'carnet-commande');box(notebook,.13,.008,.19,0,-.01,.04,WHITE);for(let i=0;i<5;i++)box(notebook,.10,.001,.002,0,-.004,.003+i*.024,NAVY);
 const pen=hand(1,'stylo-commande');rod(pen,[0,0,0],[0,0,.13],.004,NAVY);
 const phone=hand(1,'telephone-technicien');box(phone,.065,.14,.018,0,-.01,0,DARK);box(phone,.05,.10,.005,0,-.008,.012,mat('#68a6ab'));
 const poster=item('consigne-sur-pied');box(poster,.48,.37,.025,-.55,1.23,.54,WHITE);for(let i=0;i<3;i++){box(poster,.05,.04,.008,-.70,1.33-i*.09,.558,GREEN);box(poster,.24,.012,.008,-.52,1.33-i*.09,.558,NAVY);}rod(poster,[-.55,0,.54],[-.55,1.05,.54],.02);box(poster,.5,.025,.3,-.55,.012,.54,DARK);
 const foyerRoot=item('foyer-symbolique'),foyer=part(foyerRoot,'flammes-illustration',.15,0,1.20);cyl(foyer,.13,.012,0,.006,0,DARK);for(let i=0;i<3;i++){const f=new T.Mesh(new T.ConeGeometry(.035,.18,7),mat('#d58a3d'));f.position.set((i-1)*.06,.10,0);foyer.add(f);}
 const exting=item('extincteur');box(exting,.16,.12,.02,-.35,1.10,.70,DARK);rod(exting,[-.35,1.10,.70],[-.35,1.10,.64],.012);const bottle=part(exting,'bouteille-extincteur');cyl(bottle,.085,.40,0,.27,0,RED);ell(bottle,.085,.05,.085,0,.48,0,RED);box(bottle,.13,.025,.05,0,.55,0,DARK);rod(bottle,[0,.52,0],[.09,.52,.02],.012,DARK);const nozzle=hand(1,'lance-extincteur');rod(nozzle,[0,0,0],[0,0,.15],.018,DARK);const hose=path(exting,[[0,.5,0],[.18,.5,.15],[.25,.4,.4]],.012,DARK);const jet=hand(1,'jet-symbolique');const jetMesh=new T.Mesh(new T.ConeGeometry(.10,.60,8),new T.MeshStandardMaterial({color:'#e4e6df',transparent:true,opacity:.22,depthWrite:false}));jetMesh.rotation.x=-Math.PI/2;jetMesh.position.z=.42;jet.add(jetMesh);
 const spine=[];r.body.getObjectByName('volume-fixe')?.traverse(o=>{if(o.isMesh){o.geometry=o.geometry.clone();spine.push({o,base:o.geometry.attributes.position.array.slice()});}});
 const restProps=[...groups,...handProps].map(o=>({o,pos:o.position.clone(),q:o.quaternion.clone()}));
 const headBase=r.head.position.clone(),gantsPoste=[];p.traverse(o=>{if(o.name==='gant-long-poste')gantsPoste.push(o);});
 const rootTarget=(arm,v)=>{p.updateMatrixWorld(true);atteindre(arm,r.body.worldToLocal(p.localToWorld(new T.Vector3(...v))));};
 function orienter(o,axis,target){p.updateMatrixWorld(true);const end=p.localToWorld(new T.Vector3(...target)),direction=end.sub(o.getWorldPosition(new T.Vector3())).normalize(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(...axis).normalize(),direction),parentQ=o.parent.getWorldQuaternion(new T.Quaternion());o.quaternion.copy(parentQ.invert().multiply(q));}
 const auto=o=>{if(p.userData.accessoiresAutomatiques!==false)visible(o,true);};
 function feetOnGround(){if(p.userData.options.fauteuil)return;p.updateMatrixWorld(true);const inv=p.matrixWorld.clone().invert(),b=new T.Box3();for(const l of r.legs)l.foot.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)));}});if(!b.isEmpty())r.body.position.y-=b.min.y;}
 p.userData.poser=(action='repos',seconds=0)=>{
  const active=Number.isFinite(seconds)&&seconds>0&&ACTIONS.includes(action)&&action!=='repos',act=active?action:'repos',t=active?seconds:0,s=Math.sin(t*5),phase=borner(t/4);
  for(const {o,pos,q}of restProps){o.position.copy(pos);o.quaternion.copy(q);visible(o,false);}r.head.position.copy(headBase);
  for(const {o,base}of spine){o.geometry.attributes.position.array.set(base);o.geometry.attributes.position.needsUpdate=true;o.geometry.computeVertexNormals();}
  old(HISTORIQUES.includes(act)?act:'repos',active?seconds:0);for(const g of gantsPoste)visible(g,!['laver-mains','mettre-gants'].includes(act));p.userData.etape=null;
  if(NOUVELLES_ACTIONS.includes(act)){
   const arms=r.arms;
   if(act==='laver-mains'){
    auto(wash);const k=Math.min(10,Math.floor(t));p.userData.etape=ETAPES_MAINS[k];stream.visible=k===0||k===9;auto(foam);foam.visible=foam.visible&&k>0&&k<9;
    rootTarget(arms[0],[-.04,1.07,.31]);rootTarget(arms[1],[.04,1.07,.31]);
    for(let i=0;i<2;i++){arms[i].hand.rotation.x=Math.PI/2;arms[i].hand.rotation.z=(i?-1:1)*(.5+(k===2?.12*s:0));}
    if(k===0||k===9){for(let i=0;i<2;i++)rootTarget(arms[i],[(i?1:-1)*.045,1.04,.43]);}
    if(k===3){arms[0].hand.rotation.y=Math.PI/2;arms[1].hand.rotation.x=.3*s;}
    if(k===4){arms[0].hand.rotation.z=.3;arms[1].hand.rotation.z=-.3;arms[1].hand.rotation.y=.20*s;}
    if(k===5){arms[0].hand.rotation.x=.1;arms[1].hand.rotation.x=2.8+.15*s;}
    if(k===6||k===7){arms[k===6?0:1].hand.rotation.y=t*3;arms[k===6?1:0].hand.rotation.z=.9;}
    if(k===8){arms[1].hand.rotation.x=.1;arms[1].hand.rotation.y=t*3;}
    if(k===9){arms[1].hand.rotation.y=.5;}
    if(k===1){rootTarget(arms[1],[-.17,1.16,.27]);}
    if(k===10){auto(paper);arms[1].hand.rotation.z=.3*s;}
   }else if(act==='mettre-gants'){
    const k=Math.min(3,Math.floor(t));p.userData.etape=['Ouvrir le gant','Enfiler la main gauche','Enfiler la main droite','Ajuster les manchettes'][k];
    for(let i=0;i<2;i++)rootTarget(arms[i],[(i?1:-1)*.06,1.14,.28]);if(k>=1)auto(gloves[0]);if(k>=2)auto(gloves[1]);arms[k<2?1:0].hand.rotation.z=.25*s;
   }else if(act==='couper-couteau'||act==='emincer'){
    auto(table);auto(knife);rootTarget(arms[0],[-.12,1.00,.31]);rootTarget(arms[1],[.08+(act==='emincer'?.05*s:0),1.01+.035*(1+s),.31]);orienter(knife,[0,0,1],[.08,.97,.45]);arms[0].hand.rotation.x=-1.4;r.head.rotation.x=.13;p.userData.etape=act==='emincer'?'Émincer : déplacements rapprochés':'Couper : mouvement vertical';
   }else if(act==='remuer-casserole'){
    auto(pan);pan.position.z=-.16;auto(spoon);rootTarget(arms[1],[.10+.045*Math.cos(t*3),1.22,.25+.04*Math.sin(t*3)]);orienter(spoon,[0,0,1],[.02,1.04,.46]);rootTarget(arms[0],[-.17,1.05,.30]);
   }else if(act==='sortir-four'){
    auto(oven);auto(dish);for(const g of mitts)auto(g);const u=borner((t-1)/2);dish.position.set(0,.92,.50-u*.24);p.userData.etape=t<1?'Maniques aux deux mains':t<3?'Saisir et retirer le plat':'Tenir le plat près du corps';
    for(let i=0;i<2;i++)rootTarget(arms[i],[(i?1:-1)*.23,1.00,.38-u*.12]);
   }else if(act.startsWith('porter-cagette')){
    auto(crate);const bend=1-borner(t/3),bad=act.endsWith('dos-rond');
    if(!p.userData.options.fauteuil){for(const l of r.legs){l.hip.rotation.x=-bend*(bad?.55:.9);l.knee.rotation.x=bend*(bad?.08:1.8);l.foot.rotation.x=-bend*(bad?.08:.95);}r.body.position.y=.93-bend*.28;r.body.rotation.x=bad?bend*.55:bend*.05;feetOnGround();}
    if(bad){for(const {o,base}of spine){const a=o.geometry.attributes.position;for(let j=0;j<a.count;j++){const y=base[j*3+1],f=borner((y+.03)/.56);a.setXYZ(j,base[j*3],y-bend*f*f*.12,base[j*3+2]+bend*f*f*.14);}a.needsUpdate=true;o.geometry.computeVertexNormals();}r.head.position.y-=bend*.13;r.head.position.z+=bend*.14;}
    crate.position.set(0,r.body.position.y-.93,.30);for(let i=0;i<2;i++){p.updateMatrixWorld(true);const target=handles[i].getWorldPosition(new T.Vector3());atteindre(arms[i],r.body.worldToLocal(target));}p.userData.etape=bad?'Comparaison : dos arrondi, à éviter':'Jambes fléchies ; charge proche ; aide de manutention à privilégier';
   }else if(act==='pousser-chariot'){
    auto(trolley);for(let i=0;i<2;i++)rootTarget(arms[i],[(i?1:-1)*.24,1.03,.34]);r.head.rotation.x=.05;
   }else if(act==='essuyer-table'){
    auto(table);auto(sponge);rootTarget(arms[1],[.08+.14*s,1.02,.30+.04*Math.cos(t*3)]);arms[1].hand.rotation.x=1.57;
   }else if(act==='passer-serpilliere'){
    auto(mop);rootTarget(arms[1],[.15,1.06,.20+.08*s]);rootTarget(arms[0],[.08,1.04,.25+.08*s]);arms[1].hand.rotation.x=-.06*s;orienter(mop,[0,-1.06,.17],[.15,0,.43+.08*s]);p.updateMatrixWorld(true);const grip=mop.localToWorld(new T.Vector3(0,-.18,.03));atteindre(arms[0],r.body.worldToLocal(grip));r.body.rotation.y=.06*s;
   }else if(act==='vider-poubelle'){
    auto(bin);const u=borner(t/3);bag.position.y=.32+u*.44;for(let i=0;i<2;i++)rootTarget(arms[i],[.12+i*.10,1.02+u*.12,.32]);p.userData.etape=t<2?'Saisir le haut du sac':'Lever le sac fermé';
   }else if(act==='remplir-lave-vaisselle'){
    auto(basket);basket.position.z=-.20;auto(plate);rootTarget(arms[0],[-.08,1.12-borner(t/3)*.10,.28]);rootTarget(arms[1],[.15,1.02,.32]);arms[0].hand.rotation.z=-1.1;plate.visible=plate.visible&&t<3.5;p.userData.etape=t<3.5?'Déposer une assiette dans le panier':'Panier chargé';
   }else if(act==='prendre-commande'){
    auto(notebook);auto(pen);rootTarget(arms[0],[-.12,1.18,.25]);rootTarget(arms[1],[-.02+.015*s,1.20,.26]);arms[0].hand.rotation.x=1.57;arms[1].hand.rotation.x=1.3;r.head.rotation.x=.06;
   }else if(act==='servir-assiette'){
    auto(plate);rootTarget(arms[0],[-.16,1.05,.30+.06*phase]);arms[0].hand.rotation.x=1.57;rootTarget(arms[1],[.15,1.10,.20]);
   }else if(act==='encaisser'){
    auto(terminal);rootTarget(arms[1],[.13,1.06,.32]);arms[1].hand.rotation.x=1.57;arms[1].hand.rotation.z=.08*s;
   }else if(act==='telephoner'){
    auto(phone);atteindre(arms[1],new T.Vector3(.12,.64,.015));p.updateMatrixWorld(true);phone.quaternion.copy(phone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(p.getWorldQuaternion(new T.Quaternion())));r.head.rotation.z=-.06;
   }else if(act==='utiliser-extincteur'){
    auto(exting);auto(foyerRoot);const u=borner(t/2);bottle.position.set(-.35+.13*u,.55-.06*u+.04*Math.sin(u*Math.PI),.65-.41*u);auto(nozzle);if(t>2)auto(jet);rootTarget(arms[0],[bottle.position.x,bottle.position.y+.55,bottle.position.z]);rootTarget(arms[1],[.15,1.12,.32]);
    p.updateMatrixWorld(true);const aimAt=p.localToWorld(new T.Vector3(.15,.12,1.20));nozzle.lookAt(aimAt);jet.quaternion.copy(nozzle.quaternion);hose.visible=true;const start=bottle.localToWorld(new T.Vector3(0,.5,0)),end=nozzle.getWorldPosition(new T.Vector3());const inv=exting.matrixWorld.clone().invert();start.applyMatrix4(inv);end.applyMatrix4(inv);const mid=start.clone().lerp(end,.5);mid.y-=.13;const curve=new T.CatmullRomCurve3([start,mid,end]);const next=new T.TubeGeometry(curve,18,.012,6,false);hose.geometry.dispose();hose.geometry=next;p.userData.etape=t<2?'Décrocher de son support':t<3?'Orienter la lance':'Viser la base d’un foyer symbolique';p.userData.cibleExtincteur=[.15,.12,1.20];
   }else if(act==='montrer-consigne'){
    auto(poster);rootTarget(arms[0],[-.35,1.35,.27]);r.head.rotation.y=-.3;
   }else if(act==='glisser'){
    if(!p.userData.options.fauteuil){const u=borner(t/3);r.body.rotation.z=-.65*u;r.body.position.y=.93-.18*u;r.legs[1].hip.rotation.x=-.8*u;r.legs[1].knee.rotation.x=.25*u;r.legs[0].knee.rotation.x=.8*u;feetOnGround();}arms[0].shoulder.rotation.z=-1.2;arms[1].shoulder.rotation.z=1.2;p.userData.etape='Perte d’équilibre sans impact ni blessure représentée';
   }else if(act==='tenir-dos'){
    atteindre(arms[1],new T.Vector3(.12,.04,-.15));atteindre(arms[0],new T.Vector3(-.16,.14,.12));r.body.rotation.x=.20;r.head.rotation.x=.15;
   }else if(act==='eternuer-coude'){
    const a=arms[1],start=a.shoulder.position.clone(),elbow=new T.Vector3(.10,.64,.09);a.shoulder.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),elbow.clone().sub(start).normalize());a.elbow.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),new T.Vector3(-.09,.55,.15).sub(elbow).applyQuaternion(a.shoulder.quaternion.clone().invert()).normalize());r.head.rotation.x=.18;r.head.rotation.y=.30;
   }
  }else if(!HISTORIQUES.includes(act)&&act!=='repos'){
   if(['parler','ecouter','attendre-file'].includes(act)){old('attendre',t);r.head.rotation.x=.05*s;}
   if(act==='boire'){old('manger',t);}
   if(act==='porter-carton'){old('porter-plateau',t);auto(crate);crate.position.set(0,.05,.28);}
   if(act==='recevoir'||act==='prendre-sac'){for(let i=0;i<2;i++)atteindre(r.arms[i],new T.Vector3((i?1:-1)*.16,.08,.32));}
   if(act==='reparer'){for(const l of r.legs){l.hip.rotation.x=-1;l.knee.rotation.x=2;l.foot.rotation.x=-1;}r.body.position.y=.50;feetOnGround();for(let i=0;i<2;i++)atteindre(r.arms[i],new T.Vector3((i?1:-1)*.14,.04,.34));}
   if(act==='payer'){auto(card);atteindre(r.arms[1],new T.Vector3(.14,.20,.38));}
  }
  // Every automatic object obeys the legacy opt-out, including work contexts.
  if(p.userData.accessoiresAutomatiques===false)for(const g of [...groups,...handProps])visible(g,false);
  p.userData.action=act;p.userData.temps=t;p.updateMatrixWorld(true);return p;
 };
 p.userData.actions=ACTIONS;p.userData.contexteGestes=context;p.userData.poser('repos',0);return p;
}
