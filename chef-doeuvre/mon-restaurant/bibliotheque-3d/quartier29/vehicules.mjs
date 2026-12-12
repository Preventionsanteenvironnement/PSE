import {T} from './volumes.mjs';
export const MODELES_VEHICULES=Object.freeze([
 {id:'citadine',longueur:3.6,largeur:1.65,nouveau:true},
 {id:'utilitaire',longueur:4.6,largeur:1.9,catalogueId:'resto3-camionnette-froid'},
 {id:'bus',longueur:8,largeur:2.35,nouveau:true},
 {id:'livraison',longueur:5,largeur:2.1,catalogueId:'resto2-camion'},
 {id:'benne',longueur:7.145,largeur:2.409,catalogueId:'resto28-camion-benne'}
]);
export function creerVehicule(id,A,reutiliser,couleur='#b56145'){
 const s=MODELES_VEHICULES.find(s=>s.id===id);if(!s)throw Error('Véhicule inconnu');const g=new T.Group();g.name='vehicule-'+id;g.userData.modele=id;g.userData.mobile=true;
 if(s.catalogueId)g.add(reutiliser(s.catalogueId));
 else {const {box:B,cyl:C}=A,glass='#537785',dark='#303a40',bus=id==='bus',w=s.largeur,l=s.longueur;
 B(g,w,.45,l,0,.62,0,couleur);B(g,w*.88,bus?1.55:.58,bus?l*.94:1.95,0,bus?1.6:1.13,bus?0:-.22,couleur);
 if(bus){for(const x of [-w*.445,w*.445]){B(g,.025,.75,1.3,x,1.85,l/2-.75,glass);for(let i=0;i<4;i++)B(g,.025,.75,1.15,x,1.85,-l/2+.8+i*1.35,glass);}B(g,w*.8,.75,.03,0,1.85,l/2-.20,glass);B(g,w*.9,.12,l*.92,0,2.4,0,'#e5e3d8');}
 else {B(g,w*.77,.43,.025,0,1.17,.77,glass);B(g,w*.77,.40,.025,0,1.17,-1.21,glass);for(const x of [-w*.445,w*.445])for(const z of [-.7,.3])B(g,.025,.37,.77,x,1.17,z,glass);}
 for(const x of [-w/2,w/2])for(const z of [-l*.30,l*.30]){const wheel=C(g,bus?.40:.29,.17,x,bus?.40:.31,z,dark);wheel.rotation.z=Math.PI/2;C(g,.12,.02,x*1.07,bus?.40:.31,z,'#a7acaa').rotation.z=Math.PI/2;}
 for(const x of [-w*.34,w*.34]){B(g,.25,.13,.025,x,.70,l/2+.015,'#fff0c1');B(g,.20,.13,.025,x,.70,-l/2-.015,'#b64437');} }
 g.userData.longueur=s.longueur;return g;
}
// Contrat de pas temporel : dt en secondes, >=0 ; grands pas découpés à 1/30 s.
export function pasAnimation(dt,fn){if(!Number.isFinite(dt)||dt<0)throw new RangeError('dt doit être fini et positif');if(dt>60)throw new RangeError('dt > 60 s : remettre le temps à zéro après suspension');let left=dt;while(left>1e-10){const s=Math.min(1/30,left);fn(s);left-=s;}}
export function etapeCirculation(state,dt){
 const {voitures,croisement}=state;
 for(const c of voitures){const x=c.g.position.x;const devant=(croisement.x-x)*c.sens;const demi=c.longueur/2;
  let distance=c.vitesse*dt;const traverse=croisement.occupe||state.passants.some(p=>p.visible&&p.g.visible&&Math.abs(p.g.position.x-croisement.x)<.8&&p.g.position.z>=croisement.z0-.7&&p.g.position.z<=croisement.z1+.7);
  if(traverse&&devant>0)distance=Math.min(distance,Math.max(0,devant-demi-1.6));
  // File d'attente et intervalle, y compris au bouclage.
  for(const other of voitures){if(other===c||other.sens!==c.sens)continue;let d=(other.g.position.x-x)*c.sens;if(d<=0)d+=state.route.longueur;distance=Math.min(distance,Math.max(0,d-demi-other.longueur/2-1.4));}
  c.arrete=distance<.00001;c.g.position.x+=c.sens*distance;
  if(c.g.position.x>state.route.max)c.g.position.x-=state.route.longueur;if(c.g.position.x<state.route.min)c.g.position.x+=state.route.longueur;
 }
}
export function animerCirculation(group,dt){const s=group.userData.quartier;if(!s)throw Error('Group quartier attendu');pasAnimation(dt,t=>etapeCirculation(s,t));}
