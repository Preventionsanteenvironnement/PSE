import {fusionner} from '../restaurant14/commun.mjs';
import {cuisine} from '../restaurant5/aliments.mjs';
import * as T from 'three';import {BY_ID} from '../catalogue.mjs';import {makeEquipment} from '../models.mjs';import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';import {creerPersonne8,creerPersonneAnimee,optionsPersonne} from '../restaurant8/personnes.mjs';import {atteindre} from '../restaurant8/gestes.mjs';import {creerSol,creerTroncon,creerPorte,creerAnneauDanger} from '../batiment/index.mjs';import {creerRestaurant14} from '../restaurant14/modeles.mjs';import {panneauTexte} from '../restaurant15/textes.mjs';import {creerDetail18} from './details.mjs';import {DETAILS} from './donnees.mjs';
export {T};export const clamp=v=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;
export const u=(k,a=0,b=1)=>clamp((k-a)/(b-a)),lerp=(a,b,k)=>T.MathUtils.lerp(a,b,k);
export function contexte(s){
 const g=new T.Group();g.name=s.name;const H=helpersNeutres(),objs={},acteurs=[],pieces=[],reemplois=new Set(),lamps=[];
 function register(o,key,pos=[0,0,0],angle=0){if(objs[key])throw Error('Clé dupliquée '+key);o.position.set(...pos);o.rotation.y=angle;g.add(o);o.userData.instance18=key;objs[key]=o;pieces.push(o);return o;}
 function obj(id,key,pos,angle=0){if(!BY_ID[id])throw Error('Réemploi absent '+id);if(id.startsWith('resto18-'))throw Error('Utiliser detail pour '+id);reemplois.add(id);let o=makeEquipment(BY_ID[id],H);if(!o.userData.character&&!o.userData.hinge&&!Object.values(o.userData).some(v=>typeof v==='function')){const fixed=fusionner(o);fixed.name=o.name;fixed.userData={...o.userData};o=fixed;}return register(o,key,pos,angle);}
 function aliment(id,key,pos){const spec=BY_ID[id];if(spec?.kind!=='ingredient'||spec.container!=='planche')throw Error('Aliment05 sur planche requis');const raw=new T.Group();cuisine(raw).food(spec.food,spec.state,raw);reemplois.add(id);return register(raw,key,pos);}
 function detail(id,key,pos,angle=0){const s=DETAILS.find(x=>x.key===id);if(!s)throw Error(id);return register(creerDetail18(s),key,pos,angle);}
 function actor(id,key,pos,angle=0,options=null){if(!id.startsWith('resto8-')||['resto8-client-famille','resto8-client-poussette'].includes(id))throw Error('Adulte08 individuel requis');reemplois.add(id);const raw=options?creerPersonneAnimee(optionsPersonne(BY_ID[id].variant,{role:"client",tenue:"ville",poste:"client",...options})):creerPersonne8(BY_ID[id]);raw.position.y-=new T.Box3().setFromObject(raw).min.y;const p=new T.Group();p.add(raw);Object.assign(p.userData,raw.userData);p.userData.poser=(a,t)=>{raw.userData.accessoiresAutomatiques=false;raw.userData.poser(a,t);for(const [key,value]of Object.entries(raw.userData))if(typeof value!=='function')p.userData[key]=value;return p;};if(!p.userData.rig)throw Error('Adulte individuel requis '+id);p.userData.accessoiresAutomatiques=false;p.userData.poser('repos',0);
  // Retire du graphe rendu les contextes automatiques masqués, sans changer les sources08.
  const papier=p.getObjectByName('essuie-mains');if(papier){p.userData.papier18=papier.clone();p.userData.papier18.visible=true;p.userData.papier18.scale.setScalar(1);}
  const hidden=[];p.traverse(o=>{if(o!==p&&!o.visible)hidden.push(o);});for(const branch of hidden)branch.traverse(o=>{if(o.isMesh){o.isMesh=false;o.type='Object3D';o.geometry=null;o.material=null;}});
  register(p,key,pos,angle);acteurs.push(p);return p;
 }
 function board(lines,key,pos=[-1.6,1.35,-2.36],w=1.25,h=.64){const root=new T.Group();panneauTexte(root,{w,h,x:0,y:0,z:0,lignes:lines});return register(root,key,pos);}
 const salle=s.part==='D'||s.part==='C',exterieur=s.part==='D'&&s.situation==='cargo';g.add(creerSol(exterieur?'beton-balaye':salle?'gres-grand-format':'cuisine-resine-gorge',6,5));
 const wall=creerTroncon({longueur:6,faience:!salle,couleur:salle?'#E2CDAE':'#D7E1D9',gorge:!salle});wall.position.z=-2.50;g.add(wall);
 const side=creerTroncon({longueur:1.75,couleur:'#E2CDAE'});side.rotation.y=Math.PI/2;side.position.set(-3,0,-1.62);g.add(side);
 // La porte est posée dans le tronçon ouvert de côté, pas collée sur un mur plein.
 const door=creerPorte(exterieur?'livraison':'va-et-vient',1);register(door,'porte-decor',[-3,0,-.25],Math.PI/2);
 const light=creerRestaurant14(BY_ID['resto14-plafonnier'],{mode:'emissive'});reemplois.add('resto14-plafonnier');register(light,'lampe-decor',[0,2.52,-.65]);lamps.push(light);
 const spot=new T.PointLight('#FFE6BE',24,8,2);spot.position.set(0,2.4,.2);spot.castShadow=false;g.add(spot);
 const fill=new T.HemisphereLight('#CADFE4','#8D8973',1.8);g.add(fill);
 const ring=creerAnneauDanger(.33);register(ring,'evenement-symbolique',[0,.012,.7]);ring.visible=false;
 board([s.part+' — '+(s.variante==='risque'?'À RISQUE':s.variante==='bonne'?'BONNE PRATIQUE':'SCÈNE'),s.name.split(' — ')[0].slice(0,40)],'titre',[1.35,1.95,-2.36],2.65,.42);
 const pose=(p,a,k)=>p.userData.poser(a,Math.max(.001,k));
 function reach(p,side,target){g.updateMatrixWorld(true);const q=g.localToWorld(new T.Vector3(...target));atteindre(p.userData.rig.arms[side],p.userData.rig.body.worldToLocal(q));p.updateMatrixWorld(true);}
 function handPos(p,side){g.updateMatrixWorld(true);return g.worldToLocal(p.userData.rig.arms[side].hand.getWorldPosition(new T.Vector3()));}
 function attach(o,p,side,offset=[0,0,0]){o.position.copy(handPos(p,side)).add(new T.Vector3(...offset));}
 function hold(o,p,targets){for(let i=0;i<2;i++)reach(p,i,targets[i]);const a=handPos(p,0),b=handPos(p,1);o.position.copy(a.add(b).multiplyScalar(.5));return o;}
 function move(o,a,b,t){o.position.fromArray(a).lerp(new T.Vector3(...b),clamp(t));}
 function event(k,pos){ring.visible=k>=.34&&k<.60;if(pos)ring.position.set(...pos);}
 function finaliser(update){const rest=pieces.map(o=>({o,p:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone(),v:o.visible}));
  function jouer(k){k=clamp(k);for(const r of rest){r.o.position.copy(r.p);r.o.quaternion.copy(r.q);r.o.scale.copy(r.s);r.o.visible=r.v;}for(const p of acteurs)p.userData.poser('repos',0);
   for(const o of pieces){o.userData.ouvrir?.(0);o.userData.etaler?.(0);if(o.userData.animer&&!o.userData.character)o.userData.animer(0,{active:false});}
   for(const l of lamps)l.allumer(1);spot.intensity=24;ring.visible=false;update(k);g.userData.k=k;g.userData.phase=Math.min(2,Math.floor(k*3));g.userData.etape=s.phases[g.userData.phase];g.updateMatrixWorld(true);return g;
  }
  g.jouer=g.userData.jouer=jouer;Object.assign(g.userData,{catalogueId:s.id,format:'atelier-pse-assemblage-anime',version:1,acteurs:acteurs.map(p=>({instance:p.userData.instance18,age:p.userData.options.age,role:p.userData.tenuePoste||p.userData.options.tenue})),reemplois:[...reemplois],phases:s.phases,note:s.note});jouer(0);return g;
 }
 return {g,objs,register,obj,aliment,detail,actor,board,pose,reach,attach,hold,move,event,finaliser,spot,fill,lamps,ring};
}
