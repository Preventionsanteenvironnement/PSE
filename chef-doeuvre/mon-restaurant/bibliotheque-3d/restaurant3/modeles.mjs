import {T,fitted} from './commun.mjs';
import {salle} from './salle.mjs';
import {equipements} from './equipements.mjs';
import {exterieur} from './exterieur.mjs';
import {poussette,creerPersonne3} from './personnes.mjs';
export function creerRestaurant3(s){
 if(s.kind==='personne')return creerPersonne3(s);
 const g=new T.Group();
 if(s.kind==='poussette')poussette(g,s);
 else if(!salle(g,s)&&!equipements(g,s)&&!exterieur(g,s))throw Error('Modèle du lot 3 absent : '+s.kind);
 const root=fitted(g,s.size);root.name=s.name;Object.assign(root.userData,g.userData,{catalogueId:s.id,kind:s.kind,placement:s.placement,defaultY:s.defaultY,indicatif:true});
 if(g.userData.raccords){root.updateMatrixWorld(true);const r=g.userData.raccords;root.userData.raccords={gauche:g.localToWorld(new T.Vector3(...r.gauche)).toArray(),droite:g.localToWorld(new T.Vector3(...r.droite)).toArray(),plateauY:g.localToWorld(new T.Vector3(0,r.plateauY,0)).y};}
 return root;
}
