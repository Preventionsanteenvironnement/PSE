import {T} from './volumes.mjs';
import {pasAnimation} from './vehicules.mjs';
// Tous les points X/Z sont locaux au quartier ; aucun trajet ne coupe le restaurant.
export const ENTREES=Object.freeze({
 'porte-boulangerie':[-23,-20.94], 'porte-pharmacie':[-14,-20.94],
 'porte-ecole':[0,-24.94], 'porte-supermarche':[15,-21.44],
 'porte-immeuble-est':[26,-22.94], 'porte-primeur':[-23,-1.94],
 'porte-concurrent':[-23,6.56], 'porte-immeuble-cote':[26,1.06],
 'porte-restaurant':[0,6], 'porte-service':[0,-6]
});
// Les portes extérieures du restaurant sont des ancrages, jamais une autorisation d'entrer.
export const TRAJETS_PASSANTS=Object.freeze([
 {id:'pain-ecole',de:'porte-boulangerie',vers:'porte-ecole',points:[[-23,-20.94],[-23,-17],[-14,-17],[0,-17],[0,-18],[0,-24.94]]},
 {id:'ecole-courses',de:'porte-ecole',vers:'porte-supermarche',points:[[0,-24.94],[0,-18],[0,-17],[15,-17],[15,-21.44]]},
 {id:'courses-pharmacie',de:'porte-supermarche',vers:'porte-pharmacie',points:[[15,-21.44],[15,-17],[-14,-17],[-14,-20.94]]},
 {id:'primeur-pain',de:'porte-primeur',vers:'porte-boulangerie',points:[[-23,-1.94],[-23,-.8],[-15,-.8],[-15,-17],[-23,-17],[-23,-20.94]]},
 {id:'traversee',de:'trottoir-sud',vers:'porte-concurrent',traversee:true,points:[[15,22.4],[-12.5,22.4],[-12.5,13],[-15,13],[-15,8],[-23,8],[-23,6.56]]},
 {id:'devant-ferme',de:'trottoir-ouest',vers:'trottoir-est',points:[[-28,12.5],[-12.5,12.5],[0,12.5],[16,12.5],[28,12.5]]},
 {id:'clients-restaurant',de:'trottoir-ouest',vers:'porte-restaurant',restaurant:true,points:[[-28,12.5],[-12.5,12.5],[0,12.5],[0,10.8],[0,6.8],[0,6]]},
 {id:'habitant-courses',de:'porte-immeuble-est',vers:'porte-supermarche',points:[[26,-22.94],[26,-17],[15,-17],[15,-21.44]]},
 {id:'habitant-ecole',de:'porte-immeuble-cote',vers:'porte-ecole',points:[[26,1.06],[30,2],[30,-17],[0,-17],[0,-18],[0,-24.94]]}
].map(t=>Object.freeze({...t,points:Object.freeze(t.points.map(p=>Object.freeze(p)))})));
// Le jeu peut adapter la position réelle de la porte, sans changer l'espace réservé de 14×12 m.
export function preparerTrajet(p,t,reverse=false){p.trajet=t;p.points=t.points.map(q=>q.slice());if(t.restaurant&&p.porteRestaurant){p.points[p.points.length-1]=p.porteRestaurant.slice();p.points[p.points.length-2]=[p.porteRestaurant[0],p.porteRestaurant[1]+.8];}if(reverse)p.points.reverse();p.segment=1;p.retour=reverse;p.attente=0;p.g.visible=true;p.visible=true;p.g.position.set(p.points[0][0],0,p.points[0][1]);p.phase='marche';}
function presDuPassage(s,p){const c=s.croisement,z=p.g.position.z;return Math.abs(p.g.position.x-c.x)<.7&&z>=c.z0-.7&&z<=c.z1+.7;}
function voitureTropProche(s,p,tx,tz){const c=s.croisement,from=p.g.position.z;if(Math.abs(tx-c.x)>.7||Math.abs(tz-from)<.1)return false;
 const traverse=from>=c.z0&&from<=c.z1;if(traverse)return false;
 // Ne pas avancer dans la chaussée si un véhicule est déjà engagé.
 const entre=(from<c.z0&&tz>c.z0)||(from>c.z1&&tz<c.z1);if(!entre)return false;
 return s.voitures.some(v=>Math.abs(v.g.position.x-c.x)<v.longueur/2+1.5);
}
function changerDestination(s,p,ouvert){
 // Les visiteurs du restaurant restent distincts des clients assis de vie.mjs.
 if(p.trajet.restaurant){
  if(!p.retour){s.entreesRestaurant++;p.g.dispatchEvent({type:'entree-restaurant',porte:'porte-restaurant'});s.group.dispatchEvent({type:'entree-restaurant',personne:p.g});preparerTrajet(p,p.trajet,true);p.g.visible=false;p.visible=false;p.phase='interieur';p.attente=5;return;}
  preparerTrajet(p,p.reserveRestaurant&&!ouvert?TRAJETS_PASSANTS.find(t=>t.id==='devant-ferme'):p.trajet,false);return;
 }
 const candidat=TRAJETS_PASSANTS.find(t=>t.de===p.trajet.vers&&!t.restaurant);
 if(p.reserveRestaurant&&ouvert){preparerTrajet(p,TRAJETS_PASSANTS.find(t=>t.restaurant));return;}
 preparerTrajet(p,candidat||p.trajet,candidat?false:!p.retour);
}
export function etapePassants(s,dt,{restaurantOuvert=false}={}){
 const ouvert=restaurantOuvert===true;s.restaurantOuvert=ouvert;s.temps+=dt;
 for(const p of s.passants){
  if(p.phase==='interieur'){p.attente=Math.max(0,p.attente-dt);if(p.attente===0){p.g.visible=true;p.visible=true;p.phase='marche';}continue;}
  if(p.reserveRestaurant&&ouvert&&!p.trajet.restaurant&&p.phase!=='sortie'){
   // Déclencher depuis le bout du trottoir, pas téléporter un passant devant la porte.
   if(p.segment===1&&p.g.position.distanceTo(new T.Vector3(-28,0,12.5))<.05)preparerTrajet(p,TRAJETS_PASSANTS.find(t=>t.restaurant));
  }
  if(!ouvert&&p.trajet.restaurant&&!p.retour){
   // Annuler l'approche à l'endroit courant. Sortie en sens inverse, jamais vers la porte.
   const done=p.points.slice(0,p.segment).reverse();p.points=[[p.g.position.x,p.g.position.z],...done];p.segment=1;p.retour=true;p.phase='sortie';p.trajet=TRAJETS_PASSANTS.find(t=>t.id==='devant-ferme');
  }
  if(p.attente>0){p.attente=Math.max(0,p.attente-dt);p.g.userData.poser('attendre',s.temps+.01);continue;}
  const target=p.points[p.segment];if(!target){const arrivee=!p.trajet.restaurant&&!p.retour&&/^porte-/.test(p.trajet.vers)?p.trajet.vers:null;p.attente=1.5;p.g.userData.poser('attendre',s.temps+.01);changerDestination(s,p,ouvert);if(p.phase!=='interieur')p.attente=1.5;
  // Ajout Claude (demande de Brahim, 13/12/2026) : le passant entre dans la boutique, l'école ou le bistrot voisin, puis ressort.
  if(arrivee&&p.phase!=='interieur'){p.g.visible=false;p.visible=false;p.phase='interieur';p.attente=4+Math.random()*4;}continue;}
  const [tx,tz]=target,dx=tx-p.g.position.x,dz=tz-p.g.position.z,d=Math.hypot(dx,dz);
  if(voitureTropProche(s,p,tx,tz)){p.g.userData.poser('attendre',s.temps+.01);continue;}
  const pas=Math.min(d,p.vitesse*dt);if(d>.00001){p.g.position.x+=dx/d*pas;p.g.position.z+=dz/d*pas;p.g.rotation.y=Math.atan2(dx,dz);}
  p.g.userData.poser('marcher',s.temps+.01);if(d<=p.vitesse*dt+.00001)p.segment++;
 }
 s.croisement.occupe=s.passants.some(p=>p.visible&&p.g.visible&&presDuPassage(s,p));
}
export function animerPassants(group,dt,options={}){const s=group.userData.quartier;if(!s)throw Error('Group quartier attendu');pasAnimation(dt,t=>etapePassants(s,t,options));}
