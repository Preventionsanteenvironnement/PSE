import * as T from 'three';
import {RoomEnvironment} from 'three/addons/RoomEnvironment.js';
import {racletteLisible} from './outils.mjs';
import {compacter} from './volumes.mjs';
import {selectHit} from './selection.mjs';
import {choicePlacement,union,contains,placeLabel} from './presentation.mjs';
import {installerDepots} from './depots.mjs';
import {CUISINE as FICHE} from './cuisine.mjs';
import {Mission,SCHEMA} from './moteur.mjs';
import {BY_ID} from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/catalogue.mjs';
import {makeEquipment} from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/models.mjs';
import * as H from '../chef-doeuvre/mon-restaurant/bibliotheque-3d/helpers.mjs';
const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY='pse-iso-41:'+FICHE.id,data=FICHE.hazards,engine=new Mission(FICHE);
let state=engine.state,running=false,carrying=null,loaded=false,unplugged=false,sign=false,dryProgress=0,gestureReady=false;
let saved={},storageWarningShown=false,path=[],pending=null,queuedWalk=null,toastTimer,playerHurt=0,attemptSnapshot=null,uiSignature='',lastSave=0;
try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch{}
const view=$('#view'), scene=new T.Scene();scene.background=new T.Color('#e9e9dc');
const renderer=new T.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor('#e8ede7');view.append(renderer.domElement);
if(renderer.isWebGLRenderer){const pmrem=new T.PMREMGenerator(renderer);const environment=new RoomEnvironment();scene.environment=pmrem.fromScene(environment,.04).texture;scene.environmentIntensity=.65;environment.dispose();pmrem.dispose();}
const camera=new T.OrthographicCamera();let angle=Math.PI/4,zoom=1;
scene.add(new T.HemisphereLight('#fff4d9','#91a08b',2.7));const sun=new T.DirectionalLight('#ffe3b2',3.2);sun.position.set(-4,10,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.bias=-.0005;scene.add(sun);
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.7});
const kitchen=new T.Group();scene.add(kitchen);
H.box(kitchen,FICHE.scene.floor.width,.23,FICHE.scene.floor.depth,0,-.17,0,mat('#c5c6af'),.08);
const W=FICHE.scene.floor.width,D=FICHE.scene.floor.depth;
const tileMaterials=[mat('#e7e4d3'),mat('#dcdccb')];
for(let x=-W/2+.5;x<W/2;x++)for(let z=-D/2+.5;z<D/2;z++)H.box(kitchen,.98,.04,.98,x,-.035,z,tileMaterials[(x+z)%2===0?0:1]);
const wallA=H.box(kitchen,W,2.4,.12,0,1.17,-D/2,mat('#d4dfcb'));
const wallB=H.box(kitchen,.12,2.4,D,-W/2,1.17,0,mat('#d4dfcb'));
H.box(kitchen,W,.12,.15,0,.2,-D/2+.1,mat('#849d87'));H.box(kitchen,.15,.12,D,-W/2+.1,.2,0,mat('#849d87'));
// Sparse tile seams, confined to the rear walls.
for(let y=.4;y<2.4;y+=.4)H.box(kitchen,W,.012,.008,0,y,-D/2+.07,mat('#becbb8'));
compacter(kitchen);
const objects=new Map(),interact=[],safeHits=[],obstacles=[],occluders=[];
const nameLabels=[];let depots=null;const cameraTarget=new T.Vector3(0,.55,0);
const urgency=$('#urgency');
function model(id,x,z,y=0,r=0){if(!BY_ID[id])throw Error('Modèle absent : '+id);const g=id==='resto2-raclette'?racletteLisible():makeEquipment(BY_ID[id],H);if(id==='resto28-alcool-feux-risque'){const remove=[];g.traverse(o=>{if(o.userData.reemploiId==='range')remove.push(o)});remove.forEach(o=>o.removeFromParent());g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3());g.position.sub(new T.Vector3(c.x,b.min.y,c.z));const wrap=new T.Group();wrap.add(g);wrap.position.set(x,y,z);compacter(wrap);scene.add(wrap);return wrap;}if(BY_ID[id].kind!=='metier'){if(id!=='resto2-raclette')compacter(g);}else{g.userData.accessoiresAutomatiques=false;g.userData.poser?.('repos',0);}
g.position.set(x,y,z);g.rotation.y=r;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(g);return g}
function decor(id,x,z,r=0,solid=true,scale=null){
 const g=model(id,x,z,0,r);if(scale)g.scale.fromArray(scale);
 if(solid){
   const b=new T.Box3().setFromObject(g);obstacles.push({x0:b.min.x-.22,x1:b.max.x+.22,z0:b.min.z-.22,z1:b.max.z+.22});
   const originals=new Map();g.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)){if(!originals.has(o.material))originals.set(o.material,o.material.clone());o.material=originals.get(o.material);}});
   occluders.push({g,b,materials:[...originals.values()],faded:false});
 }
 const bounds=new T.Box3().setFromObject(g),size=bounds.getSize(new T.Vector3());const proxy=new T.Mesh(new T.BoxGeometry(size.x,size.y,size.z),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));bounds.getCenter(proxy.position);scene.add(proxy);safeHits.push(proxy);
 return g;
}
for(const args of FICHE.scene.decor)decor(...args);
depots=FICHE.scene.annexe==='reserve'?installerDepots({scene,decor,model,obstacles}):{cutaways:[]};
for(const f of FICHE.scene.fixed||[])model(f.id,f.x,f.z,f.y||0);
function nameLabel(text,g){
 const element=document.createElement('span');element.className='person-name';element.textContent=text;view.append(element);
 const entry={g,element,short:text};nameLabels.push(entry);return entry;
}
const pickMaterial=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});
function buildItemProxy(a){
 if(a.proxy){const old=interact.indexOf(a.proxy);if(old>=0)interact.splice(old,1);a.proxy.removeFromParent();}
 a.g.userData.item=a.key;a.g.updateWorldMatrix(true,true);const inverse=a.g.matrixWorld.clone().invert(),boxes=[];
 a.g.traverseVisible(mesh=>{if(!mesh.isMesh||mesh.userData.pickOnly)return;if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();const b=mesh.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,mesh.matrixWorld));if(!b.isEmpty())boxes.push(b);});
 const group=new T.Group();group.userData.item=a.key;group.userData.pickOnly=true;
 for(const b of boxes){const size=b.getSize(new T.Vector3()),proxy=new T.Mesh(new T.BoxGeometry(Math.max(size.x+.025,.045),Math.max(size.y+.025,.045),Math.max(size.z+.025,.045)),pickMaterial);b.getCenter(proxy.position);proxy.userData={item:a.key,pickOnly:true};group.add(proxy);}
 a.g.add(group);a.proxy=group;interact.push(group);
}
function item(key,id,name,x,z,y=0,opts={}){const g=model(id,x,z,y,opts.r||0);if(opts.scale)g.scale.setScalar(opts.scale);const a={key,id,visualId:id,name,g,x,z,y,...opts};objects.set(key,a);buildItemProxy(a);a.original={position:g.position.toArray(),rotation:g.rotation.y};return a;}

for(const h of FICHE.hazards)item(h.key,h.object.id,h.nom,h.object.x,h.object.z,h.object.y||0,{scale:h.object.scale||1});
for(const t of FICHE.scene.tools)item(t.key,t.id,t.name,t.x,t.z,t.y||0,{scale:t.scale||1});
const player=model(FICHE.scene.player.model,FICHE.scene.player.x,FICHE.scene.player.z);const playerLabel=nameLabel('TOI',player);playerLabel.element.className+=' player-name';
const ring=new T.Mesh(new T.RingGeometry(.29,.36,36),new T.MeshBasicMaterial({color:'#388e7b',side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.018;scene.add(ring);
const npcs=FICHE.operators.map(n=>({...n,g:model(n.model,n.x,n.z),a:[n.x,n.z],hurt:0,path:[]}));
npcs.forEach(n=>n.label=nameLabel(n.name,n.g));
const zones=structuredClone(FICHE.scene.zones);
for(const [id,z]of Object.entries(zones)){const g=new T.Mesh(new T.RingGeometry(.35,.47,36),new T.MeshBasicMaterial({color:'#80db59',side:T.DoubleSide,transparent:true,opacity:.85,depthTest:false}));g.rotation.x=-Math.PI/2;g.position.set(z.x,.045,z.z);g.visible=false;g.renderOrder=10;g.userData.zone=id;scene.add(g);z.g=g;const hit=new T.Mesh(new T.CylinderGeometry(.55,.55,.09,20),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.set(z.x,.1,z.z);hit.userData.zone=id;hit.visible=false;scene.add(hit);z.hit=hit;interact.push(hit)}
const ground=new T.Plane(new T.Vector3(0,1,0),0),ray=new T.Raycaster(),pointer=new T.Vector2(),occlusionRay=new T.Raycaster();
const dangerMarkers=new Map();
for(const h of data){const mark=document.createElement('span');mark.className='danger-marker';mark.hidden=true;view.append(mark);dangerMarkers.set(h.key,mark);}
function cutaway(material,outside,opacity){if(material.transparent!==outside||material.opacity!==(outside?opacity:1)){material.transparent=outside;material.opacity=outside?opacity:1;material.depthWrite=!outside;material.needsUpdate=true;}}
function placeCamera(){
 camera.position.set(cameraTarget.x+Math.sin(angle)*13,12,cameraTarget.z+Math.cos(angle)*13);
 camera.lookAt(cameraTarget);camera.updateMatrixWorld(true);
 for(const [wall,outside] of [[wallA,camera.position.z< -D/2],[wallB,camera.position.x< -W/2]]){
   cutaway(wall.material,outside,.12);
 }
 for(const c of depots.cutaways){const outside=c.negative?camera.position[c.axis]<0:camera.position[c.axis]>(c.axis==='x'?4.9:8);cutaway(c.material,outside,.10);}
}
function fit(){
 const w=view.clientWidth,h=view.clientHeight,a=w/h,v=(['entry','observe'].includes(state.phase)?Math.max(4.2,6/a):(FICHE.scene.camera?.halfHeight||4.2))/zoom;
 Object.assign(camera,{left:-v*a,right:v*a,top:v,bottom:-v,near:.1,far:90});
 placeCamera();camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.25,1440/w,1000/h));renderer.setSize(w,h);
}
addEventListener('resize',fit);
if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(view);
fit();$('#left').onclick=()=>{angle-=Math.PI/2;fit()};$('#right').onclick=()=>{angle+=Math.PI/2;fit()};
function changeZoom(delta){zoom=Math.max(.45,Math.min(1.6,Math.round((zoom+delta)*100)/100));fit();}
$('#zoom').onclick=()=>changeZoom(.15);$('#zoom-out').onclick=()=>changeZoom(-.15);
function screenPoint(position){const p=position.clone().project(camera);return {x:(p.x+1)*view.clientWidth/2,y:(1-p.y)*view.clientHeight/2};}
let choiceSide=null,choiceLayout=null,focusRects=[],pickupKey=null,blockedTarget=null;
const pickupOutline=new T.BoxHelper(player,'#ffe05c');pickupOutline.material.depthTest=false;pickupOutline.material.transparent=true;pickupOutline.material.opacity=.95;pickupOutline.visible=false;pickupOutline.renderOrder=15;pickupOutline.frustumCulled=false;scene.add(pickupOutline);
const pickupRing=new T.Mesh(new T.RingGeometry(.34,.40,40),new T.MeshBasicMaterial({color:'#f9d445',transparent:true,opacity:.8,side:T.DoubleSide,depthTest:false}));pickupRing.rotation.x=-Math.PI/2;pickupRing.visible=false;pickupRing.renderOrder=14;scene.add(pickupRing);
function neededObject(){const a=state.active,action=engine.step?.action;if(state.phase!=='act'||!action)return null;if(blockedTarget&&a?.status==='choice')return blockedTarget;if(a?.status!=='gesture')return null;if(['carry','tool'].includes(action.kind))return carrying?null:action.item;if(action.kind==='transport')return loaded||carrying===action.tool?null:action.tool;if(action.kind==='actuate')return gestureReady?null:action.item;return null;}
function visibleBox(g){g.updateWorldMatrix(true,true);const b=new T.Box3();g.traverseVisible(o=>{if(o.isMesh&&!o.userData.pickOnly){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();b.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});return b;}
function objectRect(g,headroom=14){const b=visibleBox(g);if(b.isEmpty())return null;const p=[];for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])p.push(screenPoint(new T.Vector3(x,y,z)));return {left:Math.min(...p.map(v=>v.x))-10,right:Math.max(...p.map(v=>v.x))+10,top:Math.min(...p.map(v=>v.y))-headroom,bottom:Math.max(...p.map(v=>v.y))+10};}
function setViewHeight(v){const aspect=view.clientWidth/view.clientHeight;camera.left=-v*aspect;camera.right=v*aspect;camera.top=v;camera.bottom=-v;camera.updateProjectionMatrix();}
function panPixels(dx,dy){const right=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,0),up=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,1);up.y=0;cameraTarget.addScaledVector(right,-dx*(camera.right-camera.left)/view.clientWidth);cameraTarget.addScaledVector(up,dy*(camera.top-camera.bottom)/view.clientHeight/Math.max(.01,up.lengthSq()));placeCamera();}
function frameObjects(groups,safe,center=false){let rects=groups.map(([g,margin])=>objectRect(g,margin)).filter(Boolean);if(!rects.length)return [];
 let box=union(rects);const usableW=Math.max(40,safe.right-safe.left-16),usableH=Math.max(40,safe.bottom-safe.top-16);
 for(let i=0;i<(view.clientWidth<600||view.clientHeight<360?12:1);i++){const scale=Math.max((box.right-box.left)/usableW,(box.bottom-box.top)/usableH);if(scale<=1)break;setViewHeight(camera.top*scale*1.03);rects=groups.map(([g,m])=>objectRect(g,m)).filter(Boolean);box=union(rects);}
 let dx=0,dy=0;if(center){dx=(safe.left+safe.right-box.left-box.right)/2;dy=(safe.top+safe.bottom-box.top-box.bottom)/2;}else{if(box.left<safe.left)dx=safe.left-box.left;else if(box.right>safe.right)dx=safe.right-box.right;if(box.top<safe.top)dy=safe.top-box.top;else if(box.bottom>safe.bottom)dy=safe.bottom-box.bottom;}
 if(dx||dy)panPixels(dx,dy);return groups.map(([g,m])=>objectRect(g,m)).filter(Boolean);
}
function activeGraphic(){const a=objects.get(state.active.key);if(a.g.visible)return a.g;const transport=engine.hazard.steps.find(s=>s.action.kind==='transport');return transport?objects.get(transport.action.tool).g:a.g;}
function layoutActionView(){setViewHeight((['entry','observe'].includes(state.phase)||spotBlocking()?Math.max(4.2,6/(view.clientWidth/view.clientHeight)):(FICHE.scene.camera?.halfHeight||4.2))/zoom);choiceLayout=null;focusRects=[];
 const box=$('#choice-window'),a=state.active;
 if(!box.hidden&&state.phase==='act'&&a){const g=activeGraphic(),n=npcs[engine.hazard.npc],danger=objectRect(g)||{left:view.clientWidth/2,right:view.clientWidth/2};const panelWidth=view.clientWidth<600?view.clientWidth-20:Math.min(350,Math.max(210,view.clientWidth*.46));box.style.width=panelWidth+'px';const maxPanel=view.clientWidth<600?Math.min(360,view.clientHeight*.56):view.clientHeight-(view.clientHeight<360?20:124);box.style.maxHeight=maxPanel+'px';const panelHeight=Math.min(box.getBoundingClientRect().height,maxPanel);
 const layout=choicePlacement(view.clientWidth,view.clientHeight,panelHeight,(danger.left+danger.right)/2,choiceSide);choiceSide=layout.side;choiceLayout=layout;box.style.left=layout.panel.left+'px';box.style.top=layout.panel.top+'px';box.style.right='auto';box.style.bottom='auto';
 focusRects=frameObjects([[g,view.clientHeight<360?12:30],[n.g,view.clientHeight<360?32:96]],layout.safe,true);
 }else{const destination=expectedTargets().zones[0];if(destination&&(view.clientWidth<600||view.clientHeight<360)){frameObjects([[zones[destination].g,30],[player,40]],{left:16,right:view.clientWidth-16,top:60,bottom:view.clientHeight-60},true);}const key=neededObject();if(key){const safe={left:16,right:view.clientWidth-16,top:64,bottom:view.clientHeight-70};frameObjects([[objects.get(key).g,70],[player,40]],safe);}}
 updatePickup();
}
function updatePickup(){pickupKey=neededObject();const a=objects.get(pickupKey),arrow=$('#pickup-arrow');pickupOutline.visible=pickupRing.visible=!!a;arrow.hidden=!a;if(!a)return;
 pickupOutline.setFromObject(a.g);pickupRing.position.set(a.g.position.x,.035,a.g.position.z);const b=visibleBox(a.g),p=screenPoint(new T.Vector3((b.min.x+b.max.x)/2,b.max.y+.25,(b.min.z+b.max.z)/2));arrow.style.left=p.x+'px';arrow.style.top=p.y+'px';arrow.style.animationPlayState=running?'running':'paused';$('#pickup-label').textContent=engine.step.action.kind==='actuate'?'Agir ici':'À prendre';
}

function updatePresentation(dt){
 for(const n of npcs)n.label.element.textContent=state.phase==='observe'&&state.elapsed<4?n.name+' · '+n.activity:n.name;
 const portrait=view.clientWidth/view.clientHeight<1.15;
 let target=new T.Vector3(T.MathUtils.clamp(player.position.x*(portrait?.9:.8),...(FICHE.scene.camera?.x||[FICHE.scene.navigation.minX,FICHE.scene.navigation.maxX])),.55,T.MathUtils.clamp(player.position.z-1.8,...(FICHE.scene.camera?.z||[FICHE.scene.navigation.minZ,FICHE.scene.navigation.maxZ])));
 if(state.phase==='act'&&state.active?.status==='identified'){const a=objects.get(state.active.key);target=new T.Vector3(a.x,.55,a.z);}
 if(state.phase==='act'&&!spotBlocking())cameraTarget.lerp(target,reduced?1:1-Math.exp(-dt*4.5));placeCamera();layoutActionView();updateSpotting();
 for(const entry of nameLabels){const p=screenPoint(entry.g.position.clone().add(new T.Vector3(0,2.1,0)));entry.element.style.left=p.x+'px';entry.element.style.top=p.y+'px';entry.element.hidden=p.x<0||p.x>view.clientWidth||p.y<0||p.y>view.clientHeight;}
 const targetBody=player.position.clone().add(new T.Vector3(0,1.15,0));const projected=targetBody.clone().project(camera);
 occlusionRay.setFromCamera(new T.Vector2(projected.x,projected.y),camera);
 for(const o of occluders){
   const intersection=occlusionRay.ray.intersectBox(o.b,new T.Vector3());
   let fade=!!intersection&&intersection.distanceTo(occlusionRay.ray.origin)<targetBody.distanceTo(occlusionRay.ray.origin)-.18;const selected=objects.get(neededObject());if(selected){const target=visibleBox(selected.g).getCenter(new T.Vector3()),p=target.clone().project(camera),pickRay=new T.Raycaster();pickRay.setFromCamera(new T.Vector2(p.x,p.y),camera);const hit=pickRay.ray.intersectBox(o.b,new T.Vector3());fade||=!!hit&&hit.distanceTo(pickRay.ray.origin)<target.distanceTo(pickRay.ray.origin)-.15;}
   if(fade!==o.faded){o.faded=fade;for(const m of o.materials){m.transparent=fade;m.opacity=fade?.22:1;m.depthWrite=!fade;m.needsUpdate=true;}}
 }
 const active=state.active;urgency.hidden=state.phase!=='act'||!active||active.cut||!['choice','gesture'].includes(active.status);
 if(!urgency.hidden){const n=npcs[engine.hazard.npc],p=screenPoint(n.g.position.clone().add(new T.Vector3(0,2.65,0)));urgency.style.left=p.x+'px';urgency.style.top=p.y+'px';$('#urgency-fill').style.width=(active.remaining/FICHE.urgency*100)+'%';$('#urgency-time').textContent=Math.ceil(active.remaining)+' s';}
 for(const [key,mark] of dangerMarkers){const a=objects.get(key),p=screenPoint(new T.Vector3(a.x,a.y+.6,a.z));mark.style.left=p.x+'px';mark.style.top=p.y+'px';mark.hidden=!state.found.includes(key);mark.textContent=state.done.includes(key)?'✓':'⚠ '+(state.found.indexOf(key)+1);}
 $('#pad-countdown').textContent=!urgency.hidden?Math.ceil(active.remaining)+' s':'';layoutLabels();
}
// Observation feedback never moves the camera or validates a hint target.
let spotKey=null,spotUntil=0,feedbackPoint=null,missUntil=0,blinkObject=null,blinkMaterials=[];
const spotHalo=new T.Mesh(new T.RingGeometry(.88,1,48),new T.MeshBasicMaterial({color:'#ed7b25',transparent:true,opacity:.8,depthTest:false,side:T.DoubleSide}));spotHalo.rotation.x=-Math.PI/2;spotHalo.renderOrder=18;spotHalo.visible=false;scene.add(spotHalo);
const hintRing=new T.Mesh(new T.RingGeometry(.91,1,64),new T.MeshBasicMaterial({color:'#edb556',transparent:true,opacity:.32,depthTest:false,side:T.DoubleSide}));hintRing.rotation.x=-Math.PI/2;hintRing.renderOrder=17;hintRing.visible=false;scene.add(hintRing);
function stopBlink(){for(const [mesh,material]of blinkMaterials){mesh.material.dispose();mesh.material=material;}blinkMaterials=[];blinkObject=null;}
function clearSpotting(){stopBlink();spotKey=null;spotHalo.visible=hintRing.visible=false;$('#danger-bubble').hidden=$('#miss-mark').hidden=$('#hint-message').hidden=true;$('#hint').dataset.idle='no';}
let soundEnabled=false,toneContext=null;
$('#sound').onclick=()=>{soundEnabled=!soundEnabled;$('#sound').textContent=soundEnabled?'🔊':'🔇';$('#sound').title=soundEnabled?'Son : activé':'Son : désactivé';$('#sound').setAttribute('aria-pressed',String(soundEnabled));};
function playFoundTone(){if(!soundEnabled)return;try{const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return;toneContext||=new Context();toneContext.resume().catch(()=>{});const oscillator=toneContext.createOscillator(),gain=toneContext.createGain(),now=toneContext.currentTime;oscillator.frequency.setValueAtTime(660,now);gain.gain.setValueAtTime(.025,now);gain.gain.exponentialRampToValueAtTime(.001,now+.09);oscillator.connect(gain);gain.connect(toneContext.destination);oscillator.start(now);oscillator.stop(now+.1);}catch{}}
function spotBlocking(){return state.phase==='act'&&state.active?.status==='identified'&&state.elapsed<spotUntil;}
function spotDanger(key){missUntil=0;$('#miss-mark').hidden=true;playFoundTone();spotKey=key;spotUntil=state.elapsed+1.5;$('#danger-bubble').textContent='⚠️ Danger ! '+objects.get(key).name;$('#danger-bubble').hidden=false;$('#count').classList.remove('count-pop');void $('#count').offsetWidth;$('#count').classList.add('count-pop');}
function showMiss(){missUntil=state.elapsed+1.2;const p=feedbackPoint||{x:view.clientWidth/2,y:view.clientHeight/2};$('#miss-mark').style.left=p.x+'px';$('#miss-mark').style.top=p.y+'px';$('#miss-mark').hidden=false;}
function updateSpotting(){
 const active=state.phase==='observe';$('#hint').dataset.idle=active&&state.elapsed-state.lastFoundAt>=90&&!state.hintFocus?'yes':'no';
 const a=objects.get(spotKey),show=state.phase!=='entry'&&!state.finished&&a&&state.elapsed<spotUntil;spotHalo.visible=!!show;$('#danger-bubble').hidden=!show;
 if(show){const b=visibleBox(a.g),centre=b.getCenter(new T.Vector3()),p=screenPoint(new T.Vector3(centre.x,b.max.y+.25,centre.z)),t=(1.5-spotUntil+state.elapsed)/1.5;spotHalo.position.set(centre.x,b.min.y+.025,centre.z);const size=b.getSize(new T.Vector3()),radius=Math.max(.5,Math.hypot(size.x,size.z)*.65);spotHalo.scale.setScalar(radius*(reduced?1:1+.25*Math.sin(t*Math.PI)));spotHalo.material.opacity=reduced?.7:.85-.4*t;$('#danger-bubble').style.left=T.MathUtils.clamp(p.x,Math.min(135,view.clientWidth/2),Math.max(view.clientWidth-135,view.clientWidth/2))+'px';$('#danger-bubble').style.top=Math.max(70,p.y)+'px';}
 $('#miss-mark').hidden=!active||state.elapsed>=missUntil;
 const focus=active?state.hintFocus:null;hintRing.visible=!!focus;$('#hint-message').hidden=!focus;
 if(focus){const h=objects.get(focus.key),radius=[0,2.2,1.05,.48][focus.level];hintRing.position.set(h.x,h.y+.025,h.z);hintRing.scale.setScalar(radius);hintRing.userData.radius=radius;const p=screenPoint(new T.Vector3(h.x,h.y+.2,h.z));$('#hint-message').style.left=T.MathUtils.clamp(p.x,110,view.clientWidth-110)+'px';$('#hint-message').style.top=T.MathUtils.clamp(p.y+24,60,view.clientHeight-70)+'px';$('#hint-message').textContent=focus.level===3?'Clique sur l’objet clignotant.':'Cherche par ici';}
 const next=focus?.level===3?focus.key:null;if(next!==blinkObject){stopBlink();if(next){blinkObject=next;objects.get(next).g.traverseVisible(mesh=>{if(mesh.isMesh&&!mesh.userData.pickOnly&&mesh.material.emissive){const original=mesh.material;mesh.material=original.clone();blinkMaterials.push([mesh,original]);}});}}
 for(const [mesh]of blinkMaterials){mesh.material.emissive.set('#ff9b20');mesh.material.emissiveIntensity=reduced?.6:.3+.75*(1+Math.sin(state.elapsed*Math.PI*2));}
}
// DOM labels share one exclusion map: every visible danger, pickup and green zone.
let labelAudit=[],protectedAudit=[],toastShown=false;
function layoutLabels(){
 labelAudit=[];const width=view.clientWidth,height=view.clientHeight,placed=[];
 protectedAudit=[...objects].filter(([,a])=>sceneVisible(a.g)).map(([key,a])=>({key,...objectRect(a.g,0)}));
 for(const [key,z]of Object.entries(zones))if(z.g.visible)protectedAudit.push({key:'zone-'+key,...objectRect(z.g,0)});
 const blocked=protectedAudit.map(b=>({left:b.left-4,right:b.right+4,top:b.top-4,bottom:b.bottom+4}));
 const hud=[{left:0,top:0,right:width,bottom:50},{left:Math.max(0,width-280),top:height-58,right:width,bottom:height},{left:0,top:height-58,right:125,bottom:height}];
 if(choiceLayout)hud.push(choiceLayout.panel);
 const limit={left:5,top:52,right:width-5,bottom:height-5},requests=[];
 const add=(id,el,anchor,options={})=>{if(!el.hidden)requests.push({id,el,anchor,options});};
 const anchorOf=el=>({x:parseFloat(el.style.left)||width/2,y:parseFloat(el.style.top)||height/2});
 const hint=$('#hint-message');if(!hint.hidden&&hintRing.visible){const circle=objectRect(hintRing,0);add('hint',hint,anchorOf(hint),{beside:circle,extra:[circle]});}
 add('danger',$('#danger-bubble'),anchorOf($('#danger-bubble')));
 add('pickup',$('#pickup-arrow'),anchorOf($('#pickup-arrow')));
 const gesture=$('#gesture-hint');gesture.hidden=!(state.active?.status==='gesture'&&gestureReady&&engine.step?.action.kind==='actuate');add('gesture',gesture,anchorOf(gesture));
 add('urgency',urgency,anchorOf(urgency));
 for(const [key,mark]of dangerMarkers)add('marker-'+key,mark,anchorOf(mark));
 for(const entry of nameLabels){const b=visibleBox(entry.g),p=screenPoint(new T.Vector3(entry.g.position.x,b.max.y+.10,entry.g.position.z));add('person-'+entry.short,entry.element,p,{aboveOnly:true,short:entry===playerLabel?entry.element.textContent:entry.short});}
 add('miss',$('#miss-mark'),feedbackPoint||anchorOf($('#miss-mark')));
 // Tooltip/toast are transient labels too. A fixed footer reports the same instruction.
 const progress=$('#tool-progress');progress.hidden=!progress.textContent;if(!progress.hidden)add('progress',progress,{x:width/2,y:height-70});
 const tip=$('#tip');add('tip',tip,anchorOf(tip));
 const toast=$('#toast');toast.hidden=!toastShown;if(!toast.hidden)add('toast',toast,{x:width/2,y:height-62});
 // Fix intrinsic sizing before measuring, including the first frame after a hint.
 for(const q of requests)q.el.classList.add('placed-label');
 // Read native sizes together before moving any labels. No guessed text widths in the game.
 for(const q of requests){const b=q.el.getBoundingClientRect();q.size={width:Math.ceil(b.width)+2,height:Math.ceil(b.height)+2};}
 for(const q of requests){const {el,options}=q,obstacles=[...blocked,...hud,...placed,...(options.extra||[])];let rect=placeLabel(q.anchor,q.size,obstacles,limit,options);
 if(!rect&&options.short&&el.textContent!==options.short){el.textContent=options.short;const b=el.getBoundingClientRect();rect=placeLabel(q.anchor,{width:Math.ceil(b.width)+2,height:Math.ceil(b.height)+2},obstacles,limit,options);}
 if(!rect){el.hidden=true;continue;}el.hidden=false;el.classList.add('placed-label');el.style.left=rect.left+'px';el.style.top=rect.top+'px';placed.push(rect);labelAudit.push({id:q.id,element:el,...rect});}

}
function readLabelAudit(){const origin=view.getBoundingClientRect();return labelAudit.filter(q=>!q.element.hidden).map(q=>{const b=q.element.getBoundingClientRect();return {id:q.id,left:b.left-origin.left,top:b.top-origin.top,right:b.left-origin.left+b.width,bottom:b.top-origin.top+b.height,planned:{left:q.left,top:q.top,right:q.right,bottom:q.bottom}};});}
const NAV=FICHE.scene.navigation,STEP=NAV.step||.25,NX=Math.round((NAV.maxX-NAV.minX)/STEP)+1,NZ=Math.round((NAV.maxZ-NAV.minZ)/STEP)+1;const toCell=(x,z)=>[Math.max(0,Math.min(NX-1,Math.round((x-NAV.minX)/STEP))),Math.max(0,Math.min(NZ-1,Math.round((z-NAV.minZ)/STEP)))],world=(i,j)=>[i*STEP+NAV.minX,j*STEP+NAV.minZ];
function free(i,j,actor=-1){if(i<0||j<0||i>=NX||j>=NZ)return false;const[x,z]=world(i,j);if((NAV.passages||[]).some(p=>z>p.afterZ&&(x<p.minX||x>p.maxX)))return false;if(npcs.some((n,k)=>k!==actor&&Math.hypot(n.g.position.x-x,n.g.position.z-z)<(n.cleared&&engine.hazard?.npc===k&&state.active?.cut?1.5:.9)))return false;if(actor>=0&&Math.hypot(player.position.x-x,player.position.z-z)<.9)return false;return !obstacles.some(b=>x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1)}
function route(x,z,origin=player.position,actor=-1){const start=toCell(origin.x,origin.z);let end=toCell(x,z);if(!free(...end,actor)){let best=Infinity;for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++)if(free(i,j,actor)){const [wx,wz]=world(i,j),v=(wx-x)**2+(wz-z)**2;if(v<best){best=v;end=[i,j]}}}const key=(i,j)=>i+','+j,goal=key(...end),s=key(...start),open=[{p:start,g:0,f:0}],seen=new Map([[s,0]]),prev=new Map();let found=false;while(open.length){open.sort((a,b)=>a.f-b.f);const n=open.shift(),k=key(...n.p);if(k===goal){found=true;break}for(const [di,dj]of [[1,0],[-1,0],[0,1],[0,-1]]){const p=[n.p[0]+di,n.p[1]+dj],pk=key(...p),g=n.g+1;if(!free(...p,actor)||g>=(seen.get(pk)??Infinity))continue;seen.set(pk,g);prev.set(pk,k);open.push({p,g,f:g+Math.abs(p[0]-end[0])+Math.abs(p[1]-end[1])})}}if(!found)return null;const out=[];let k=goal;while(k!==s){const p=k.split(',').map(Number);out.push(world(...p));k=prev.get(k);if(!k)return null}return out.reverse()}
function walk(x,z,action=null){if(npcs.some(n=>n.retreating)){queuedWalk={x,z,action};path=[];pending=null;return;}const p=route(x,z);if(!p){toast('Ce passage est bloqué.');return}path=p;pending=action;if(!p.length){pending=null;action?.()}}
// Visible plug/socket controls are described by the action's anchor, not by a room key.
const actuatorControls=new Map();
for(const h of data)for(const step of h.steps){const action=step.action;if(action.mode!=='unplug'||!action.anchor)continue;
 const socket=new T.Group();socket.position.fromArray(action.anchor);scene.add(socket);
 H.box(socket,.18,.045,.15,0,-.015,-.08,H.materials.white,.012);
 for(const x of [-.025,.025])H.box(socket,.012,.008,.025,x,.012,-.02,H.materials.dark,.003);
 const plug=new T.Group();scene.add(plug);plug.position.fromArray(action.anchor);
 H.box(plug,.085,.045,.08,0,0,.025,H.materials.dark,.008);
 for(const x of [-.023,.023])H.box(plug,.008,.008,.035,x,0,-.022,H.materials.steel);
 objects.get(action.item).g.attach(plug);
 actuatorControls.set(action.item,{plug,base:plug.position.clone(),direction:new T.Vector3(action.direction[0],0,action.direction[1]).normalize()});
}
function showUnplug(item,progress){const c=actuatorControls.get(item);if(c)c.plug.position.copy(c.base).addScaledVector(c.direction,progress*.22);}
function toast(text){toastShown=true;$('#toast').hidden=false;$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toastShown=false;$('#toast').classList.remove('show');},3500);}
function say(text){if(!('speechSynthesis'in window))return;const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR';speechSynthesis.cancel();speechSynthesis.speak(u);}
const safeText=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function waterMeshes(){const result=[];objects.get(FICHE.scene.toolSurface?.item)?.g.traverse(o=>{if(o.isMesh&&o.material.color?.getHexString()===FICHE.scene.toolSurface?.color)result.push(o);});return result;}
function setDry(progress){dryProgress=progress;for(const m of waterMeshes()){m.scale.set(Math.max(.02,1-progress),1,Math.max(.02,1-progress));const surface=FICHE.scene.toolSurface,a=objects.get(surface.item);m.position.x=progress*(surface.drain[0]-a.x);m.position.z=progress*(surface.drain[1]-a.z);m.visible=progress<1;}}
function worldSnapshot(){return {pickingVersion:43,visualVersion:45,player:player.position.toArray(),facing:player.rotation.y,operators:npcs.map(n=>({position:n.g.position.toArray(),rotation:n.g.rotation.y,startDistance:n.startDistance,cleared:!!n.cleared,retreating:!!n.retreating,retreatGoal:n.retreatGoal,retreatStarted:n.retreatStarted,retreatSeconds:n.retreatSeconds,path:n.path.map(p=>[...p])})),carrying,loaded,unplugged,sign,dryProgress,gestureReady,items:Object.fromEntries([...objects].map(([key,a])=>[key,{id:a.visualId,position:a.g.position.toArray(),rotation:a.g.rotation.y,x:a.x,z:a.z,visible:a.g.visible}]))};}
function replace(a,id){scene.remove(a.g);a.g=model(id,a.x,a.z,a.y);a.visualId=id;buildItemProxy(a);}
function attachLoad(){const a=objects.get('diable');a.g.getObjectByName('mission-load')?.removeFromParent();const cargo=model(FICHE.hazards.find(h=>h.steps.some(s=>s.action.kind==='transport')).object.id,0,0);cargo.name='mission-load';cargo.scale.setScalar(.6);a.g.add(cargo);cargo.position.set(0,.15,0);}
function syncProxies(){for(const [key,a] of objects){a.proxy.visible=key!==carrying&&!state.done.includes(key)&&!(key==='panneau'&&sign)&&!(key==='charge'&&loaded);}}
function restoreWorld(snapshot){if(!snapshot?.items)return;path=[];pending=null;queuedWalk=null;carrying=snapshot.carrying||null;loaded=!!snapshot.loaded;unplugged=!!snapshot.unplugged;sign=!!snapshot.sign;gestureReady=!!snapshot.gestureReady;
 player.position.fromArray(snapshot.player);player.rotation.y=snapshot.facing||0;
 objects.get('diable')?.g.getObjectByName('mission-load')?.removeFromParent();
 for(const [key,a]of objects){const p=snapshot.items[key];if(!p)continue;if(p.id!==a.visualId&&BY_ID[p.id])replace(a,p.id);a.g.position.fromArray(p.position);a.g.rotation.set(0,p.rotation||0,0);a.g.userData.handle?.quaternion.identity();a.g.visible=p.visible!==false;a.x=p.x;a.y=a.g.position.y;a.z=p.z;if(key==='raclette'&&snapshot.visualVersion!==45&&carrying!=='raclette'&&([[-4.1,2.8],[-3.1,3.1]].some(([x,z])=>Math.hypot(p.position[0]-x,p.position[2]-z)<.02))){a.g.position.fromArray(a.original.position);a.x=a.g.position.x;a.y=a.g.position.y;a.z=a.g.position.z;}}
 if(loaded)attachLoad();for(const key of actuatorControls.keys())showUnplug(key,unplugged?1:0);setDry(snapshot.dryProgress||0);syncProxies();
 for(let i=0;i<npcs.length;i++){const n=npcs[i],p=snapshot.operators?.[i];if(p)n.g.position.fromArray(p.position);else n.g.position.set(n.a[0],0,n.a[1]);n.g.rotation.y=p?.rotation||0;n.hurt=0;n.cleared=!!p?.cleared;n.retreating=!!p?.retreating;n.retreatGoal=p?.retreatGoal;n.retreatStarted=p?.retreatStarted;n.retreatSeconds=p?.retreatSeconds;n.startDistance=p?.startDistance;n.path=p?.path?.map(v=>[...v])||[];n.g.userData.poser?.('repos',0);}
}
const initialWorld=worldSnapshot();
const footMaterials=[];player.userData.rig?.legs.forEach(l=>l.foot.traverse(o=>{if(o.isMesh)footMaterials.push([o,o.material]);}));
function save(){try{const record={schema:SCHEMA,mission:FICHE.id,engine:engine.snapshot(),world:worldSnapshot(),attemptSnapshot,bestStars:Math.max(Number(saved.bestStars)||0,state.finished?engine.stars():0),nextPlaceUnlocked:state.finished||!!saved.nextPlaceUnlocked};localStorage.setItem(KEY,JSON.stringify(record));saved=record;}catch{if(!storageWarningShown){toast('Sauvegarde indisponible dans cet aperçu.');storageWarningShown=true;}}}
const equipmentObjects=[];
function applyEquipment(){
 for(const [mesh,material]of footMaterials)mesh.material=material;
 for(const e of equipmentObjects)e.removeFromParent();equipmentObjects.length=0;
 const rig=player.userData.rig;if(!rig)return;
 for(const id of state.equipment){
   if(id==='epi-chaussures'){for(const leg of rig.legs)leg.foot.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.set('#244d43');}});}
   else if(id==='epi-veste'){const garment=model(id,0,0);garment.scale.set(.62,.95,1);rig.body.add(garment);garment.position.set(0,-.12,-.025);equipmentObjects.push(garment);}
   else {for(const i of id==='epi-gant-chimique'?[0,1]:[0]){const glove=model(id,0,0);glove.scale.setScalar(.5);rig.arms[i].hand.add(glove);glove.position.set(0,-.12,0);equipmentObjects.push(glove);}}
 }
 playerLabel.element.textContent=state.name+(state.equipment.length?' ✓':'');
}
function resetAll(){clearSpotting();try{localStorage.removeItem?.(KEY);}catch{}for(const [mesh,material]of footMaterials)mesh.material=material;engine.reset();state=engine.state;running=false;carrying=null;loaded=false;sign=false;unplugged=false;gestureReady=false;attemptSnapshot=null;saved={};uiSignature='';restoreWorld(initialWorld);for(const e of equipmentObjects)e.removeFromParent();equipmentObjects.length=0;playerLabel.element.textContent='TOI';angle=Math.PI/4;zoom=1;cameraTarget.set(0,.55,0);$('#reset-confirm').close();$('#ending').close();$('#entry').showModal();$('#nickname').value='';update();}
$('#entry-reset').onclick=()=>$('#reset-confirm').showModal();
$('#choice-voice').onclick=()=>say(state.active?.status==='summary'?padSummary(engine.hazard):(engine.step?.prompt||'')+'. '+(engine.step?.choices||[]).map(o=>o.label).join('. '));
$('#reset').onclick=()=>$('#reset-confirm').showModal();$('#reset-cancel').onclick=()=>$('#reset-confirm').close();$('#reset-yes').onclick=resetAll;
$('#enter').onclick=()=>{if(!engine.enter($('#nickname').value)){toast('Choisis un pseudo.');return;}state=engine.state;playerLabel.element.textContent=state.name;$('#entry').close();running=true;flush();};
$('#nickname').addEventListener('keydown',e=>{if(e.key==='Enter')$('#enter').onclick();});
$('#start').onclick=()=>{if(state.phase==='entry'){$('#entry').showModal();return;}if(state.finished)return;running=!running;$('#start').textContent=running?'Ⅱ Pause':'▶ Reprendre';update();save();};
$('#hint').onclick=()=>{if(running){engine.hint();flush();}};
$('#speak').onclick=()=>say($('#instruction').textContent+' '+$('#subinstruction').textContent);
function flush(){state=engine.state;for(const event of engine.drain()){
 if(event.type==='feedback'){toast(event.text);if(event.text==='Pas de danger ici')showMiss();}
 if(event.type==='hint'){$('#hint-message').textContent=event.level===3?'Clique sur l’objet clignotant.':'Cherche par ici';}
 if(event.type==='entered')toast(FICHE.context);
 if(event.type==='observe'){path=[];pending=null;cameraTarget.set(0,.55,0);angle=Math.PI/4;toast('Identifie les dangers.');}
 if(event.type==='found'){path=[];pending=null;spotDanger(event.key);}
 if(event.type==='allFound')toast('Tous repérés ! Maintenant, agis !');
 if(event.type==='active'){if(state.done.length===0&&state.elapsed<spotUntil)state.active.delay+=1.5;blockedTarget=null;path=[];pending=null;gestureReady=false;choiceSide=null;prepareApproach();attemptSnapshot=worldSnapshot();}
 if(event.type==='retry'){$('#tool-progress').textContent='';restoreWorld(attemptSnapshot);gestureReady=false;toast('Réessaie ce danger !');prepareApproach();$('#accident').hidden=true;}
 if(event.type==='choice'||event.type==='nextStep'){blockedTarget=null;gestureReady=false;choiceSide=null;}
 if(event.type==='cut'){toast('✓ '+event.text);clearOperator(engine.hazard.npc);}
 if(event.type==='event'){$('#tool-progress').textContent='';queuedWalk=null;path=[];pending=null;gestureReady=false;const n=npcs[engine.hazard.npc];n.incident=event.key;n.hurt=3.8;if(event.key==='alcool'){const a=objects.get(event.key),fire=model('resto8-effet-flammes',a.x,a.z,.95);setTimeout(()=>scene.remove(fire),3000);}}
 if(event.type==='damage'){$('#accident').hidden=false;$('#accident').innerHTML='<strong>⚠ '+safeText(engine.hazard.event)+'</strong><p>'+safeText(engine.hazard.damage)+'</p><p>❤️ −1 · Réessaie ce danger.</p>';}
 if(event.type==='completed'){blockedTarget=null;objects.get(event.key).proxy.visible=false;gestureReady=false;carrying=null;toast('Danger sécurisé.');}
 if(event.type==='finished'){running=false;showEnding();}
 }
 update();save();}
function clearOperator(index){
 const n=npcs[index],h=engine.hazard,points=[[h.object.x,h.object.z]];
 for(const step of h.steps){const a=step.action;for(const key of [a.item,a.tool]){const o=objects.get(key);if(o)points.push([o.x,o.z]);}for(const key of [a.zone,a.loadZone])if(zones[key])points.push([zones[key].x,zones[key].z]);}
 const candidates=[];
 for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const [x,z]=world(i,j);if(z>3.25||!free(i,j,index)||Math.hypot(x-player.position.x,z-player.position.z)<1.6||points.some(p=>Math.hypot(x-p[0],z-p[1])<1.8))continue;candidates.push({x,z,score:Math.hypot(x-n.g.position.x,z-n.g.position.z)+Math.hypot(x-n.a[0],z-n.a[1])*.1});}
 candidates.sort((a,b)=>a.score-b.score);const best=candidates.find(p=>{p.travel=route(p.x,p.z,n.g.position,index);return p.travel!==null;});
 if(best){n.retreatStarted=state.elapsed;n.retreatSeconds=0;n.path=best.travel;n.retreating=n.path.length>0;n.cleared=!n.retreating;n.retreatGoal=[best.x,best.z];}
}
function prepareApproach(preservePosition=false){
 const h=engine.hazard,n=npcs[h.npc];n.cleared=false;n.retreating=false;
 if(!preservePosition){
   const candidates=[{x:n.a[0],z:n.a[1]}];for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){const [x,z]=world(i,j);if(Math.hypot(x-n.a[0],z-n.a[1])<1.7)candidates.push({x,z});}
   candidates.sort((a,b)=>Math.hypot(a.x-n.a[0],a.z-n.a[1])-Math.hypot(b.x-n.a[0],b.z-n.a[1]));
   const start=candidates.find(p=>free(...toCell(p.x,p.z),h.npc)&&canStand(p.x,p.z,h.npc)&&Math.hypot(p.x-h.object.x,p.z-h.object.z)>=2.4);
   if(start)n.g.position.set(start.x,0,start.z);
 }

 n.path=route(h.stand[0],h.stand[1],n.g.position,h.npc)||[];n.hurt=0;
 let last=n.g.position.clone();n.approachTotal=0;
 for(const point of n.path){n.approachTotal+=Math.hypot(point[0]-last.x,point[1]-last.z);last.set(point[0],0,point[1]);}
 n.approachTravel=0;n.approachTime=Math.max(.1,state.active.remaining);
 if(!preservePosition||!Number.isFinite(n.startDistance))n.startDistance=Math.hypot(n.g.position.x-h.object.x,n.g.position.z-h.object.z);
}
function padSummary(h){return '✓ '+h.cutText;}
function guidance(){
 if(state.finished)return ['Mission terminée.','Ta progression est enregistrée sur cet ordinateur.'];
 if(!running&&state.phase!=='entry')return ['Partie en pause.','Clique sur Reprendre.'];
 if(state.phase==='entry')return ['Choisis ton pseudo.','Douze caractères maximum ; rien n’est envoyé.'];
 if(state.phase==='tour')return [FICHE.context,'Découvre les activités de l’équipe.'];
 if(state.phase==='observe')return ['Identifie les dangers.','Touche les objets dangereux.'];
 if(state.finished)return ['Mission terminée.','Ta progression est enregistrée sur cet ordinateur.'];
 const a=state.active;if(!a)return ['', ''];if(a.status==='summary')return ['Danger sécurisé.','Au danger suivant !'];
 if(['event','damage'].includes(a.status))return ['Un accident s’est produit.','Tu reprendras le même danger.'];
 if(a.status==='identified')return ['Danger n° '+(state.done.length+1)+' : '+engine.hazard.nom,'La caméra montre le danger.'];
 if(a.status==='choice')return [engine.step.prompt,'Choisis, puis agis.'];
 const action=engine.step.action;
 if(action.kind==='carry')return [carrying?'Pose cet objet sur la zone verte.':action.instruction,'Prendre → poser.'];
 if(action.kind==='tool')return [carrying?gestureReady?'Glisse en va-et-vient sur la flaque.':'Approche-toi de la flaque.':action.instruction,'Fais plusieurs va-et-vient.'];
 if(action.kind==='transport')return [loaded?'Pousse le diable jusque dans la réserve.':carrying==='diable'?'Touche les cartons pour charger.':action.instruction,'Utilise le diable.'];
 return [action.instruction,action.kind==='equip'?'Glisse sur la bonne partie du corps.':'Glisse suivant la flèche.'];
}
function update(){
 const elapsed=Math.floor(state.elapsed);$('#clock').textContent=Math.floor(elapsed/60)+':'+String(elapsed%60).padStart(2,'0');$('#hearts').textContent='❤️ '.repeat(state.hearts)+'♡ '.repeat(3-state.hearts);
 const count=state.phase==='observe'||state.phase==='tour'||spotBlocking()?state.found.length:state.done.length;$('#count').textContent=count+' / '+data.length;
 $('#phase-label').textContent=state.phase==='act'?'2 · Agir':state.finished?'Mission terminée':'1 · Repérer';
 $('#progress-slots').innerHTML=data.map((h,i)=>'<span class="progress-slot '+((state.phase==='observe'?state.found:state.done).includes(h.key)?'corrected':'')+'" aria-label="Danger '+(i+1)+'">'+((state.phase==='observe'?state.found:state.done).includes(h.key)?'✓':'?')+'</span>').join('');
 $('#notebook-list').innerHTML=state.found.map((key,i)=>'<li>'+(i+1)+'. '+safeText(data.find(h=>h.key===key).nom)+(state.done.includes(key)?' ✓':'')+'</li>').join('');
 $('#notebook-count').textContent=state.found.length;$('#notebook-total').textContent=data.length;$('#hand strong').textContent=carrying?objects.get(carrying).name:'✋ Rien';
 const [instruction,help]=guidance();$('#instruction').textContent=instruction;$('#instruction').title=instruction;$('#subinstruction').textContent=help;
 $('#hint small').textContent=state.phase==='act'?'−1 ⭐':'−⅓ ⭐';$('#start').textContent=state.finished?'✓ Terminé':state.phase==='entry'?'▶ Entrer':running?'Ⅱ Pause':'▶ Reprendre';
 $('#explore').hidden=state.phase==='act'||state.finished;$('#explore').textContent=state.phase==='tour'?FICHE.context:'Identifie les dangers';
 const a=state.active,action=engine.step?.action;for(const [id,z]of Object.entries(zones)){const visible=state.phase==='act'&&a?.status==='gesture'&&(action?.zone===id||(action?.kind==='transport'&&!loaded&&id===action.loadZone))&&((action.kind==='carry'||action.kind==='tool')?carrying===action.item:action.kind==='transport'?carrying==='diable'&&(loaded?id===action.zone:id===action.loadZone):false);z.g.visible=z.hit.visible=visible;}
 paintPad();renderChoice();updatePickup();updateSpotting();if(!$('#choice-window').hidden){layoutActionView();layoutLabels();renderer.render(scene,camera);}else{layoutLabels();renderer.render(scene,camera);}$('#gesture-hint').hidden=!(a?.status==='gesture'&&gestureReady&&action?.kind==='actuate');
}
function paintPad(){const a=state.active;$('#pad').hidden=state.phase!=='act'||!a;if(!a)return;const labels=['Danger identifié','Situation dangereuse','Événement déclencheur','Dommage'];
 for(let i=0;i<4;i++){const e=$('#pad-step-'+i);e.className='pad-step'+(a.cut&&i>=2?' prevented':i<=a.stage?(a.stage>=2?' failed':' lit'):'');e.textContent=(a.cut&&i>=2?'✕ ':'')+labels[i];e.title=[engine.hazard.nom,engine.hazard.situation,engine.hazard.event,engine.hazard.damage][i];}
 $('#pad-status').textContent=engine.hazard.nom;$('#pad-break').hidden=!a.cut;$('#pad-break').textContent='✓ Accident évité';
 $('#pad-voice').onclick=()=>say(a.cut?'Accident évité. '+engine.hazard.cutText:[engine.hazard.nom,engine.hazard.situation,engine.hazard.event,engine.hazard.damage].slice(0,a.stage+1).join('. '));
}
function renderChoice(){const a=state.active,step=engine.step,box=$('#choice-window');const equip=step?.action.kind==='equip';const visible=state.phase==='act'&&!spotBlocking()&&a&&(['identified','choice','summary'].includes(a.status)||(equip&&a.status==='gesture'));
 box.hidden=!visible;const sig=[visible,state.phase,a?.key,a?.step,a?.status,(a?.wrong||[]).join(','),running].join('|');if(sig===uiSignature)return;uiSignature=sig;if(!visible)return;
 $('#choice-title').textContent=a.status==='identified'?'Danger identifié':a.status==='summary'?'Danger sécurisé':equip?'Et pour toi ?':step.prompt;$('#choice-context').textContent='Danger '+(state.found.indexOf(a.key)+1)+' · '+engine.hazard.nom;
 $('#choice-options').replaceChildren();$('#dressing').hidden=!equip||a.status==='summary'||a.status==='identified';if(a.status==='identified'||a.status==='summary'){$('#choice-help').textContent=a.status==='summary'?padSummary(engine.hazard):engine.hazard.situation;return;}$('#choice-help').textContent=equip?'Glisse l’équipement sur le corps.':'Choisis, puis agis.';
 for(const o of step.choices){const b=document.createElement('button');b.id='choice-'+o.id;b.className='choice-card';b.type='button';b.disabled=!running||a.wrong.includes(o.id);b.innerHTML='<img alt="" src="'+o.image+'"><span>'+safeText(o.label)+'</span>';
 b.onclick=()=>{if(engine.choose(o.id)){if(equip)toast('Glisse l’équipement sur le corps.');else toast(step.action.instruction);}flush();};
 if(equip)registerEquipDrag(b,o);$('#choice-options').append(b);}
 $('#dressing-name').textContent=state.name;
}
let equipDrag=null;
function registerEquipDrag(button,option){button.addEventListener('pointerdown',e=>{if(button.disabled||e.isPrimary===false)return;button.setPointerCapture?.(e.pointerId);equipDrag={id:option.id,x:e.clientX,y:e.clientY,moved:false};$('#drag-ghost').src=option.image;$('#drag-ghost').hidden=false;});
 button.addEventListener('pointermove',e=>{if(!equipDrag)return;equipDrag.moved||=Math.hypot(e.clientX-equipDrag.x,e.clientY-equipDrag.y)>8;$('#drag-ghost').style.left=(e.clientX-25)+'px';$('#drag-ghost').style.top=(e.clientY-25)+'px';});
 button.addEventListener('pointercancel',()=>{equipDrag=null;$('#drag-ghost').hidden=true;});
 button.addEventListener('pointerup',e=>{const drag=equipDrag;equipDrag=null;$('#drag-ghost').hidden=true;if(!drag?.moved)return;const action=engine.step?.action;if(!action)return;let part=null;for(const name of ['feet','hand','torso']){const r=$('#drop-'+name).getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.left+r.width&&e.clientY>=r.top&&e.clientY<=r.top+r.height)part=name;}
 if(!option.correct){engine.choose(option.id);flush();return;}
 if(part!==action.part){toast('Vise la bonne partie du corps.');return;}
 if(engine.choose(option.id)){engine.perform('equip');applyEquipment();flush();}else flush();});
}
function rating(value,total){return '<span class=rating style="--earned:'+Math.max(0,Math.min(100,value/total*100))+'%" aria-label="'+value.toFixed(2)+' sur '+total+' étoiles">'+'★'.repeat(total)+'</span>';}
function showEnding(){$('#choice-window').hidden=true;$('#ending').innerHTML='<button id="ending-reset">Recommencer à zéro</button><h2>Mission terminée !</h2><div class="stars">'+rating(engine.stars(),3)+'</div><p>'+state.found.length+' dangers · '+state.firstTry+' réussites directes · '+state.hearts+' ❤️</p><p>'+state.accidents+' accident(s) · reprises réussies.</p><ol>'+state.done.map(key=>'<li>'+rating(engine.hazardStar(key),1)+' '+safeText(data.find(h=>h.key===key).nom)+(state.help[key]?' <small>· trouvé avec aide</small>':'')+'</li>').join('')+'</ol><p>☆ Erreur d’ordre</p><p>Progression locale enregistrée.</p><p>'+safeText(FICHE.nextPlace)+'</p><p>Textes et visuels à valider par Brahim.</p>';$('#ending').showModal();$('#ending-reset').onclick=()=>$('#reset-confirm').showModal();}
function pickup(a){carrying=a.key;a.proxy.visible=false;gestureReady=false;toast('Prends l’objet puis touche la zone verte.');update();save();}
function perform(){$('#tool-progress').textContent='';const kind=engine.step?.action.kind;if(engine.perform(kind)){carrying=null;gestureReady=false;syncProxies();flush();}}
function actionComplete(){const action=engine.step.action,a=objects.get(action.item);
 if(action.kind==='actuate'){if(action.mode==='unplug'){unplugged=true;showUnplug(action.item,1);}else if(action.mode==='turn'){if(action.correctModel)replace(a,action.correctModel);else a.g.rotation.y+=Math.PI;a.g.position.set(a.x,a.y,a.z);}else if(action.mode==='switch'){a.g.userData.on=false;if(action.correctModel)replace(a,action.correctModel);}}
 perform();}
function take(key){const a=objects.get(key);if(!a)return;
 if(state.phase==='observe'){engine.identify(data.some(h=>h.key===key)?key:null);flush();return;}
 const active=state.active,action=engine.step?.action;if(state.phase==='act'&&['choice','gesture'].includes(active?.status)&&key!==action.item&&key!==action.tool&&engine.hazard.steps.slice(active.step+1).some(s=>s.action.item===key||s.action.tool===key)){wrongObject(key);return;}if(state.phase!=='act'||active?.status!=='gesture'){toast('Choisis d’abord une image dans la fenêtre.');return;}
 if(action.kind==='equip')return;
 if(action.kind==='transport'){
   if(key===action.item){walk(a.x,a.z,()=>{if(carrying===action.tool&&!loaded){loaded=true;a.g.visible=false;objects.get(action.tool).g.getObjectByName('mission-load')?.removeFromParent();attachLoad();engine.cutChain();flush();toast('Cartons chargés : pousse jusqu’à la réserve.');update();save();}else if(!carrying){playerHurt=1.5;toast('Aïe, trop lourd ! Prends le diable.');}});return;}
   if(key===action.tool&&!carrying){walk(a.x,a.z,()=>pickup(a));return;}
 }
 if(key!==action.item){wrongObject(key);return;}
 if(action.kind==='carry'||action.kind==='tool'){if(carrying===key)return;walk(a.x,a.z,()=>pickup(a));}
 else if(action.kind==='actuate'){walk(a.x,a.z,()=>{if(action.mode==='switch'){actionComplete();return;}gestureReady=true;toast(action.instruction);update();});}
}
function place(zoneId,x,z){const active=state.active,action=engine.step?.action;if(active?.status!=='gesture'||!carrying)return;
 const dest=zones[zoneId],a=objects.get(carrying);
 if(dest&&((action.kind==='transport'&&zoneId===action.loadZone&&!loaded)||(action.kind==='tool'&&zoneId===action.zone))){
   walk(dest.x,dest.z,()=>{if(action.kind==='transport')take(action.item);else{gestureReady=true;toast('Fais des va-et-vient sur la flaque.');update();}});return;
 }
 if(dest&&zoneId===action.zone&&((action.kind==='carry'&&carrying===action.item)||(action.kind==='transport'&&loaded))){
   walk(dest.x,dest.z,()=>{if(dest.pose)a.g.position.fromArray(dest.pose);a.x=a.g.position.x;a.y=a.g.position.y;a.z=a.g.position.z;if(action.replace)replace(a,action.replace);if(action.item==='panneau')sign=true;carrying=null;perform();});return;
 }
 if(!Number.isFinite(x)||!Number.isFinite(z))return;const cell=toCell(x,z);if(!free(...cell)){toast('Choisis un endroit libre au sol.');return;}
 walk(x,z,()=>{a.g.position.set(x,0,z);a.x=x;a.z=z;carrying=null;gestureReady=false;syncProxies();update();save();});
}
function setRay(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);}
function expectedTargets(){
 const a=state.active,action=engine.step?.action;if(state.phase!=='act'||a?.status!=='gesture'||!action)return {items:[],zones:[]};
 if(action.kind==='transport')return carrying===action.tool?{items:loaded?[]:[action.item],zones:[loaded?action.zone:action.loadZone]}:{items:[action.tool,action.item],zones:[]};
 if(action.kind==='actuate')return {items:[action.item],zones:[]};
 if(['carry','tool'].includes(action.kind))return carrying?{items:[],zones:[action.zone]}:{items:[action.item],zones:[]};
 return {items:[],zones:[]};
}
function sceneVisible(object){let n=object;while(n&&n!==scene){if(!n.visible)return false;n=n.parent;}return n===scene;}
function tagHit(hit){let n=hit.object;while(n&&n!==scene){if(n.userData.item||n.userData.zone)return {...hit,item:n.userData.item,zone:n.userData.zone,target:n};n=n.parent;}return null;}
function hitAt(e){
 scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);setRay(e);
 const roots=[...objects.values()].filter(a=>a.proxy.visible&&sceneVisible(a.g)).map(a=>a.g);
 roots.push(...interact.filter(p=>p.userData.zone&&p.visible&&sceneVisible(p)));
 const hits=ray.intersectObjects(roots,true).filter(h=>sceneVisible(h.object)).map(tagHit).filter(Boolean);
 // Expand small touch targets to a minimum 44 × 44 screen square.
 if(e.pointerType==='touch'&&!hits.length){
 const rect=view.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
 for(const a of objects.values())if(a.proxy.visible&&sceneVisible(a.g)){const b=objectRect(a.g),cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2;if(Math.abs(x-cx)<=Math.max(22,(b.right-b.left)/2)&&Math.abs(y-cy)<=Math.max(22,(b.bottom-b.top)/2)&&!hits.some(h=>h.item===a.key))hits.push({distance:camera.position.distanceTo(a.g.position),item:a.key,target:a.proxy});}
 for(const [id,z]of Object.entries(zones))if(z.hit.visible&&sceneVisible(z.hit)){const b=objectRect(z.hit),cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2;if(Math.abs(x-cx)<=Math.max(22,(b.right-b.left)/2)&&Math.abs(y-cy)<=Math.max(22,(b.bottom-b.top)/2))hits.push({distance:camera.position.distanceTo(z.hit.position),zone:id,target:z.hit});}
 }
 return selectHit(hits,expectedTargets())?.target||ray.intersectObjects(safeHits,false)[0]?.object;
}
let wrongPickCount=0;
function wrongObject(key){const future=engine.hazard?.steps.slice(state.active.step+1).some(s=>s.action.item===key||s.action.tool===key);if(future){engine.orderError();blockedTarget=engine.step.action.tool||engine.step.action.item;updatePickup();save();}toast(future?'Pas encore !':'Suis la flèche !');wrongPickCount++;
 const arrow=$('#pickup-arrow');if(!arrow.hidden&&!reduced){arrow.classList.remove('pickup-feedback');void arrow.offsetWidth;arrow.classList.add('pickup-feedback');setTimeout(()=>arrow.classList.remove('pickup-feedback'),450);}
}
function visibleScreenCenter(key){const g=objects.get(key).g;g.updateWorldMatrix(true,true);let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 g.traverseVisible(mesh=>{if(!mesh.isMesh||mesh.userData.pickOnly)return;const attr=mesh.geometry.attributes.position;for(let i=0;i<attr.count;i++){const p=screenPoint(new T.Vector3().fromBufferAttribute(attr,i).applyMatrix4(mesh.matrixWorld));left=Math.min(left,p.x);right=Math.max(right,p.x);top=Math.min(top,p.y);bottom=Math.max(bottom,p.y);}});
 return {x:(left+right)/2,y:(top+bottom)/2};
}

function actAt(e,capturedHit){if(!running||state.phase==='tour'||state.phase==='entry'||state.finished)return;const hit=capturedHit===undefined?hitAt(e):capturedHit;
 if(state.phase==='observe'){feedbackPoint={x:e.clientX-view.getBoundingClientRect().left,y:e.clientY-view.getBoundingClientRect().top};const key=hit?.userData.item;if(state.found.includes(key))spotDanger(key);engine.identify(key);flush();return;}
 if(hit?.userData.zone){place(hit.userData.zone);return;}
 if(hit?.userData.item){take(hit.userData.item);return;}
 if(hit){if(state.phase==='observe'){engine.identify(null);flush();}else if(state.active?.status==='gesture')wrongObject(null);else toast('Pas de danger ici');return;}
 if(['event','damage','summary'].includes(state.active?.status))return;
 setRay(e);const p=new T.Vector3();if(ray.ray.intersectPlane(ground,p)&&p.x>=NAV.minX&&p.x<=NAV.maxX&&p.z>=NAV.minZ&&p.z<=NAV.maxZ&&!(NAV.passages||[]).some(r=>p.z>r.afterZ&&(p.x<r.minX||p.x>r.maxX))){if(carrying)place(null,p.x,p.z);else walk(p.x,p.z);}
}
let pointerStart=null,canvasDrag=null;
function dragDirection(){const action=engine.step.action,a=objects.get(action.item),anchor=action.anchor||[a.x,a.y,a.z],p=screenPoint(new T.Vector3(...anchor)),q=screenPoint(new T.Vector3(anchor[0]+action.direction[0],anchor[1],anchor[2]+action.direction[1]));const v=new T.Vector2(q.x-p.x,q.y-p.y).normalize();return {x:v.x,y:v.y};}
renderer.domElement.addEventListener('pointerdown',e=>{if(e.isPrimary===false||e.button>0||!running)return;pointerStart={x:e.clientX,y:e.clientY,id:e.pointerId,hit:hitAt(e)};canvasDrag=null;
 const action=engine.step?.action;if(state.active?.status==='gesture'&&gestureReady){const hit=pointerStart.hit;if(action.kind==='actuate'&&hit?.userData.item===action.item)canvasDrag={kind:'actuate',direction:dragDirection(),valid:false};
 else if(action.kind==='tool'&&carrying===action.item){const p=new T.Vector3();if(ray.ray.intersectPlane(ground,p)&&(Math.hypot(p.x-zones[action.zone].x,p.z-zones[action.zone].z)<1||e.pointerType==='touch'&&Math.hypot(e.clientX-view.getBoundingClientRect().left-screenPoint(new T.Vector3(zones[action.zone].x,0,zones[action.zone].z)).x,e.clientY-view.getBoundingClientRect().top-screenPoint(new T.Vector3(zones[action.zone].x,0,zones[action.zone].z)).y)<60))canvasDrag={kind:'tool',lastX:e.clientX,sign:0,passes:0};}}
 renderer.domElement.setPointerCapture?.(e.pointerId);
});
renderer.domElement.addEventListener('pointermove',e=>{
 if(canvasDrag&&pointerStart){const action=engine.step?.action;if(!action)return;
 if(canvasDrag.kind==='actuate'){const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;const travel=dx*canvasDrag.direction.x+dy*canvasDrag.direction.y;canvasDrag.valid=travel>=28;if(action.mode==='unplug')showUnplug(action.item,T.MathUtils.clamp(travel/40,0,1));const a=objects.get(action.item);if(action.mode==='turn')a.g.rotation.y=canvasDrag.valid?Math.PI:Math.PI*.2;}
 else{setRay(e);const p=new T.Vector3();const centre=screenPoint(new T.Vector3(zones[action.zone].x,0,zones[action.zone].z)),rect=view.getBoundingClientRect(),touchNear=e.pointerType==='touch'&&Math.hypot(e.clientX-rect.left-centre.x,e.clientY-rect.top-centre.y)<=60;if(!ray.ray.intersectPlane(ground,p)||(!touchNear&&Math.hypot(p.x-zones[action.zone].x,p.z-zones[action.zone].z)>1.1))return;
 const dx=e.clientX-canvasDrag.lastX;if(Math.abs(dx)>=16){const dir=Math.sign(dx);if(canvasDrag.sign&&dir!==canvasDrag.sign){canvasDrag.passes++;setDry(Math.min(1,dryProgress+.25));$('#tool-progress').textContent=Math.round(dryProgress*100)+' %';}canvasDrag.sign=dir;canvasDrag.lastX=e.clientX;
 if(dryProgress>=1){objects.get(action.item).g.position.fromArray(objects.get(action.item).original.position);objects.get(action.item).g.rotation.set(0,objects.get(action.item).original.rotation,0);objects.get(action.item).g.userData.handle?.quaternion.identity();carrying=null;canvasDrag=null;pointerStart=null;perform();}}}
 return;
 }
 const hit=hitAt(e);$('#tip').hidden=!hit;if(hit){$('#tip').textContent=hit.userData.item?objects.get(hit.userData.item).name:hit.userData.zone?zones[hit.userData.zone].name:'Équipement du lieu';$('#tip').style.left=Math.min(e.clientX-view.getBoundingClientRect().left+12,view.clientWidth-180)+'px';$('#tip').style.top=Math.max(54,e.clientY-view.getBoundingClientRect().top-32)+'px';}
});
renderer.domElement.addEventListener('pointerup',e=>{if(!pointerStart||e.pointerId!==pointerStart.id)return;const start=pointerStart,drag=canvasDrag;pointerStart=null;canvasDrag=null;
 if(drag?.kind==='actuate'){if(drag.valid)actionComplete();else toast('Suis la flèche jusqu’au bout.');return;}
 if(!drag&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<12)actAt(e,start.hit);$('#tip').hidden=true;
});
renderer.domElement.addEventListener('pointercancel',()=>{pointerStart=null;canvasDrag=null;});
renderer.domElement.addEventListener('pointerleave',()=>$('#tip').hidden=true);
// Equipment and actors are separated by an 85 cm exclusion radius, including during paths.
function canStand(x,z,actor=-1){return !npcs.some((n,k)=>k!==actor&&Math.hypot(n.g.position.x-x,n.g.position.z-z)<(n.cleared&&engine.hazard?.npc===k&&state.active?.cut?1.5:.85))&&(actor<0||Math.hypot(player.position.x-x,player.position.z-z)>=.85);}
function moveAlong(g,list,speed,dt,actor=-1){if(!list.length)return true;const [x,z]=list[0],dx=x-g.position.x,dz=z-g.position.z,dist=Math.hypot(dx,dz),step=Math.min(speed*dt,dist);const nx=dist?g.position.x+dx/dist*step:x,nz=dist?g.position.z+dz/dist*step:z;if(!canStand(nx,nz,actor))return false;if(actor>=0&&engine.hazard?.npc===actor&&state.active&&!state.active.cut&&Math.hypot(nx-engine.hazard.object.x,nz-engine.hazard.object.z)<.85)return false;g.position.x=nx;g.position.z=nz;g.rotation.y=Math.atan2(dx,dz);if(dist<=step+.0001)list.shift();return true;}
const accessories=[];
function makeAccessory(h){for(const p of accessories)p.removeFromParent();accessories.length=0;if(!h?.accessory)return;const id={plates:'resto2-pile-instable',dish:'resto28-plats-service',trolley:'trolley'}[h.accessory];if(!id)return;const g=model(id,0,0);if(h.accessory==='plates')g.scale.setScalar(.52);if(h.accessory==='dish')g.scale.setScalar(.5);accessories.push(g);}
let previousActive=null;
function updateActors(dt){
 playerHurt=Math.max(0,playerHurt-dt);const pose=playerHurt?'tenir-dos':carrying==='diable'?'pousser-chariot':path.length?'marcher':'repos';player.userData.poser?.(state.phase==='observe'?'repos':pose,state.phase==='observe'||reduced?0:state.elapsed*(pose==='marcher'?1.7:1));
 if(path.length&&!reduced&&carrying==='diable')player.userData.rig?.legs.forEach((l,i)=>{const s=Math.sin(state.elapsed*8+i*Math.PI);l.hip.rotation.x=s*.3;l.knee.rotation.x=Math.max(0,-s)*.75;l.foot.rotation.x=-(l.hip.rotation.x+l.knee.rotation.x);});
 const active=state.active,h=engine.hazard,token=active?active.key+':'+active.attempt:null;if(token!==previousActive){makeAccessory(h);previousActive=token;}
 for(let i=0;i<npcs.length;i++){const n=npcs[i],exposed=state.phase==='act'&&h?.npc===i;
 if(n.hurt>0){n.hurt-=dt;const slip=['eau','carton','rallonge'].includes(n.incident);n.g.userData.poser?.(slip?'glisser':n.incident==='charge'?'tenir-dos':'repos',reduced?2:Math.min(3,Math.max(.1,(3.8-n.hurt)*1.5)));}
 else if(exposed&&!active.cut&&active.status==='identified'){n.g.userData.poser?.(n.pose,reduced?0:state.elapsed);}
 else if(exposed&&!active.cut&&['choice','gesture'].includes(active.status)){const planned=n.approachTotal*(1-active.remaining/n.approachTime),before=n.g.position.clone();moveAlong(n.g,n.path,Math.min(.5,Math.max(0,planned-n.approachTravel)/Math.max(.001,dt)),dt,i);n.approachTravel+=n.g.position.distanceTo(before);n.g.userData.poser?.(h.accessory==='trolley'?'pousser-chariot':h.accessory?'porter-plateau':'marcher',reduced?0:state.elapsed);}
 else if(n.path.length){moveAlong(n.g,n.path,n.retreating?1.8:.9,dt,i);if(!n.path.length&&n.retreating){n.retreating=false;n.cleared=true;n.retreatSeconds=state.elapsed-(n.retreatStarted??state.elapsed);}n.g.userData.poser?.('marcher',reduced?0:state.elapsed);}
 else {n.g.userData.poser?.(n.pose,reduced?0:state.elapsed);n.g.rotation.y=Math.PI;}

 }
 if(h&&active&&!active.cut){const n=npcs[h.npc];for(const g of accessories){g.position.set(n.g.position.x+Math.sin(n.g.rotation.y)*.45,h.accessory==='trolley'?0:1,n.g.position.z+Math.cos(n.g.rotation.y)*.45);g.rotation.y=n.g.rotation.y;g.visible=true;}}
 else accessories.forEach(g=>g.visible=false);
 const a=objects.get(carrying);if(a){if(carrying==='diable'){a.g.position.set(player.position.x+Math.sin(player.rotation.y)*.5,0,player.position.z+Math.cos(player.rotation.y)*.5);a.g.rotation.y=player.rotation.y;}else{const hand=player.userData.attachments?.mainDroite;player.updateMatrixWorld(true);a.g.position.copy(hand?hand.getWorldPosition(new T.Vector3()):player.position.clone().add(new T.Vector3(.2,1.1,0)));a.g.rotation.y=player.rotation.y;if(carrying==='raclette'){const handPoint=a.g.position.clone(),right=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,0),side=handPoint.clone().sub(player.position).dot(right)<0?-1:1;
 a.g.position.copy(player.position).addScaledVector(right,side*.78);a.g.position.y=gestureReady?.03:.08;a.g.rotation.set(0,player.rotation.y,0);a.g.updateMatrixWorld(true);
 const handle=a.g.userData.handle,grip=a.g.worldToLocal(handPoint).sub(handle.position).normalize();handle.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),grip);
 }else if(carrying==='panneau'){a.g.position.add(new T.Vector3(.35,-.3,.28).applyAxisAngle(new T.Vector3(0,1,0),player.rotation.y));}}}
 ring.position.x=player.position.x;ring.position.z=player.position.z;
 if(gestureReady&&engine.step?.action.kind==='actuate'){const a=objects.get(engine.step.action.item),anchor=engine.step.action.anchor||[a.x,a.y+.15,a.z],p=screenPoint(new T.Vector3(...anchor)),d=dragDirection();$('#gesture-hint').style.left=p.x+'px';$('#gesture-hint').style.top=p.y+'px';$('#gesture-arrow').style.transform='rotate('+Math.atan2(d.y,d.x)+'rad)';}
}
function suspend(){running=false;update();save();}
document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});addEventListener('pagehide',suspend);
let last=0,frames=0,drawAt=0;
function frame(ms){requestAnimationFrame(frame);const delta=last?Math.max(0,(ms-last)/1000):0,dt=Math.min(delta,.2);last=ms;
 if(running){engine.tick(delta);flushEventsOnly();if(state.phase==='act'&&path.length){const moved=moveAlong(player,path,3.1,dt);if(!moved){const dest=path.at(-1),reroute=route(dest[0],dest[1]);if(reroute)path=reroute;else{path=[];pending=null;toast('Passage occupé. Essaie ailleurs.');}}if(!path.length){const fn=pending;pending=null;fn?.();}}
 updateActors(dt);if(queuedWalk&&!npcs.some(n=>n.retreating)){const next=queuedWalk;queuedWalk=null;walk(next.x,next.z,next.action);}if(++frames%15===0)update();if(state.elapsed-lastSave>=5){save();lastSave=state.elapsed;}}
 if(ms-drawAt>32){updatePresentation(dt);renderer.render(scene,camera);drawAt=ms;}
}
function flushEventsOnly(){if(engine.events.length)flush();}
// Restore only the schema that matches the new two-stage flow.
if(saved?.schema===SCHEMA&&saved.mission===FICHE.id&&engine.restore(saved.engine)){state=engine.state;attemptSnapshot=saved.attemptSnapshot;restoreWorld(saved.world);applyEquipment();$('#entry').close();if(state.finished)showEnding();else if(state.phase==='act'&&!state.active.cut)prepareApproach(true);}
else $('#entry').showModal();
$('#sources').innerHTML=Object.values(FICHE.sources).map(t=>'<p>'+safeText(t)+'</p>').join('')+data.map(h=>'<p>'+safeText(h.nom)+' — '+safeText(h.source)+'</p>').join('');
$('#context').textContent=FICHE.context;$('#wardrobe-avatar').src=FICHE.scene.avatarImage;
update();$('#loading').remove();updatePresentation(0);requestAnimationFrame(frame);
window.isoInspection={get spotting(){return {key:spotKey,bubbleVisible:!$('#danger-bubble').hidden,haloVisible:spotHalo.visible,missVisible:!$('#miss-mark').hidden,hint:state.hintFocus,ringRadius:hintRing.userData.radius||0,hintLabelVisible:!$('#hint-message').hidden,blink:!!blinkObject,idlePulse:$('#hint').dataset.idle==='yes'};},get ready(){return true;},get status(){return {...engine.snapshot(),running,carrying,loaded,sign,unplugged,dryProgress,gestureReady,pathLength:path.length+(queuedWalk?1:0),position:player.position.toArray(),operators:npcs.map(n=>n.g.position.toArray()),approaches:npcs.map(n=>({cleared:!!n.cleared,retreating:!!n.retreating,retreatGoal:n.retreatGoal,retreatSeconds:n.retreatSeconds,startDistance:n.startDistance,total:n.approachTotal,travel:n.approachTravel})),presentation:{labels:readLabelAudit(),protected:protectedAudit,choice:choiceLayout,focus:focusRects,pickup:pickupKey,outlineVisible:pickupOutline.visible,arrowHidden:$('#pickup-arrow').hidden,greenZones:Object.keys(zones).filter(k=>zones[k].g.visible)},obstacles:obstacles.map(b=>({...b})),step:engine.step?JSON.parse(JSON.stringify(engine.step)):null,instruction:$('#instruction').textContent,view:{angle,width:view.clientWidth,height:view.clientHeight,zoom,halfHeight:camera.top,target:cameraTarget.toArray()},equipmentOnAvatar:{models:equipmentObjects.length,shoes:footMaterials.some(([mesh,original])=>mesh.material!==original)},picking:{expected:expectedTargets(),wrongPickCount},saved:JSON.parse(JSON.stringify(saved))};},project(key){const a=objects.get(key),z=zones[key];let q;if(typeof key==='object')q=screenPoint(new T.Vector3(key.x,key.y||0,key.z));else if(a)q=visibleScreenCenter(key);else q=screenPoint(new T.Vector3(z.x,.1,z.z));return {...q,y:q.y+view.getBoundingClientRect().top};},itemBounds(key){const a=objects.get(key),b=visibleBox(a.g);return {player:carrying===key?objectRect(player,0):null,head:a.g.getObjectByName('tete-raclette')?objectRect(a.g.getObjectByName('tete-raclette'),0):null,screen:objectRect(a.g,0),size:b.getSize(new T.Vector3()).toArray(),position:a.g.position.toArray(),visible:a.g.visible};},itemPosition(key){return objects.get(key).g.position.toArray();},pickShape(key){return objects.get(key).proxy.children.map(p=>{const b=p.geometry.boundingBox||(p.geometry.computeBoundingBox(),p.geometry.boundingBox),s=b.getSize(new T.Vector3());return s.toArray();});},pickAt(point){const hit=hitAt({clientX:point.x,clientY:point.y,pointerType:point.pointerType});return {item:hit?.userData.item||null,zone:hit?.userData.zone||null};},get dragDirection(){return engine.step?.action.kind==='actuate'?dragDirection():null;}};
