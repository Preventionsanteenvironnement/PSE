import * as T from 'three';
import {BY_ID} from '../catalogue.mjs';
import {atelier,fusionner,centrer} from '../restaurant14/commun.mjs';
import {creerMateriel16} from './materiels.mjs';
import {creerReemploi16,creerExtincteurSurSupport16} from './reemplois.mjs';
import {creerPersonneAnimee} from '../restaurant8/personnes.mjs';
export const COMPARAISONS_16={
 extincteur:{avant:'Emplacement vide',apres:'Extincteur réinstallé par le responsable',limite:'Choix de l’agent et contrôle réels nécessaires.'},
 issue:{avant:'Cartons devant l’issue',apres:'Passage dégagé',limite:'Le déplacement n’établit pas toutes les conditions d’évacuation.'},
 cable:{avant:'Rallonge en travers du passage',apres:'Rallonge retirée et rangée',limite:'Câble intact de démonstration ; aucune manipulation électrique dangereuse jouée.'},
 sol:{avant:'Sol mouillé sans balisage',apres:'Sol mouillé balisé',limite:'Le cône ne sèche pas le sol ; suppression de la souillure et contrôle restent à faire.'},
 escabeau:{avant:'Salarié hors plateforme, appui excessivement haut',apres:'Salarié recentré sur la plateforme',limite:'Illustration ; privilégier un équipement de travail adapté et la notice. Pas de formation au travail en hauteur.'},
 trousse:{avant:'Compartiments vides',apres:'Quelques fournitures emballées remises',limite:'Composition illustrative à définir avec le médecin du travail ; pas de trousse universellement complète.'},
 baes:{avant:'Bloc éteint',apres:'Repère lumineux allumé',limite:'Représentation de réparation par personne compétente ; aucun test d’autonomie ni de conformité.'},
 porte:{avant:'Porte maintenue ouverte par une cale',apres:'Cale retirée, porte fermée',limite:'Ne représente pas un système de retenue asservie autorisé.'},
 multiprise:{avant:'Multiprises en cascade, surcharge déclarée dans ce cas fictif',apres:'Installation de fortune retirée',limite:'Surcharge réelle non déduite des seules fiches ; charges et circuits non simulés.',surchargeFictiveDeclaree:true}
};
export function creerComparaison16(s){
 const A=atelier(),{g,box:B,rod:R,cyl:C,mat}=A,danger=new T.Group(),solution=new T.Group();g.add(danger,solution);const key=s.etatId;
 const reuse=(id,parent,x=0,y=0,z=0)=>{const a=creerReemploi16(id);a.position.set(x,y,z);parent.add(a);return a;};
 const material=(id,parent,x=0,y=0,z=0)=>{const a=creerMateriel16(BY_ID['resto16-'+id]);a.position.set(x,y,z);parent.add(a);return a;};
 B(1.70,.022,1.12,0,.011,0,'#B7C4BD');
 if(key==='extincteur'){material('support-extincteur',g,0,.022,0);const a=creerReemploi16('resto3-extincteur-eau');a.position.set(0,.065,.018);solution.add(a);}
 else if(key==='issue'){const door=reuse('resto3-porte-coupe-feu',g,0,.022,-.34);const a=creerMateriel16(BY_ID['resto16-signal-sortie-droite']);a.position.set(0,BY_ID['resto3-porte-coupe-feu'].size[1]+.06,-.30);g.add(a);for(let i=0;i<3;i++){const a=atelier();a.box(.36,.30,.34,(i-1)*.42,.172,.12,'#B58B5B');a.box(.045,.002,.34,(i-1)*.42,.323,.12,'#D6B584');danger.add(fusionner(a.g));}}
 else if(key==='cable'){reuse('resto2-rallonge',danger,0,.022,0);const a=atelier();for(let i=0;i<5;i++){const q=a.ring(.13,.006,0,.04+i*.012,0,'#253A3C');q.rotation.x=Math.PI/2;}a.box(.06,.035,.035,.18,.04,0,'#253A3C');solution.add(fusionner(a.g));}
 else if(key==='sol'){reuse('sec-flaque',g,-.12,.025,0);material('cone-glissant',solution,.48,.022,0);}
 else if(key==='escabeau'){
  const ladder=reuse('resto3-escabeau-plateforme',g,0,.022,0),sz=BY_ID['resto3-escabeau-plateforme'].size;
  const person=creerPersonneAnimee({role:'equipe',tenue:'cuisine',sex:'femme',age:'adulte',hairStyle:'attache'});person.userData.accessoiresAutomatiques=false;person.userData.poser('repos',0);g.add(person);
  g.userData._personne=person;g.userData._positionner=ok=>{person.position.set(0,(ok?sz[1]*.6:sz[1])+.042,ok?-sz[2]*.15:-sz[2]*.20);person.rotation.z=ok?0:-.13;};
 }
 else if(key==='trousse'){
  const w=.48,h=.36,d=.14;B(w,.015,d,0,.035,0,'#EEF3EF');B(w,h,.015,0,h/2+.03,-d/2,'#EEF3EF');for(const x of [-w/2,w/2])B(.015,h,d,x,h/2+.03,0,'#EEF3EF');for(const y of [.13,.25,.38])B(w,.012,d,0,y,0,'#EEF3EF');for(let i=0;i<5;i++){const a=atelier();a.box(.055,.085,.045,-.18+i*.09,.07,0,'#D6E4DC');a.box(.035,.002,.025,-.18+i*.09,.115,0,'#FFFFFF');solution.add(fusionner(a.g));}const a=material('couverture-survie',solution,.08,.26,0);a.scale.setScalar(.6);
 }
 else if(key==='baes'){const bloc=reuse('resto14-baes',g,0,.65,0),ls=[];bloc.traverse(o=>{if(o.isLight)ls.push(o);});ls.forEach(o=>o.removeFromParent());g.userData._positionner=ok=>bloc.allumer(ok?1:0);}
 else if(key==='porte'){
  // Articulate the existing leaf around its left edge without remodelling it.
  const leaf=reuse('resto3-porte-coupe-feu',g),w=BY_ID['resto3-porte-coupe-feu'].size[0],hinge=new T.Group();g.remove(leaf);g.add(hinge);hinge.position.set(-w/2,.022,-.22);hinge.add(leaf);leaf.position.x=w/2;
  const a=atelier();a.box(.12,.035,.06,-w/2+w*.65*Math.cos(1.35),.040,-.22+w*.65*Math.sin(1.35),'#A17C51');danger.add(fusionner(a.g));g.userData._positionner=ok=>hinge.rotation.y=ok?0:-1.35;
 }
 else if(key==='multiprise'){const a=atelier();for(let j=0;j<2;j++){a.box(.34,.04,.07,j*.24-.12,.05,j*.11,'#EEF0E8');for(let i=0;i<3;i++){const x=j*.24-.23+i*.11;a.box(.065,.055,.05,x,.095,j*.11,'#293E3D');a.rod([x,.11,j*.11],[x+.10,.035,j*.11+.18],.005,'#293E3D');}}danger.add(fusionner(a.g));}
 else throw Error('Comparaison inconnue '+key);
 const root=centrer(g);root.name=s.id;root.userData.type=s.id;root.userData.comparaison=COMPARAISONS_16[key];
 root.userData.corriger=value=>{if(typeof value!=='boolean')throw Error('Booléen attendu');danger.visible=!value;solution.visible=value;g.userData._positionner?.(value);root.userData.corrige=value;};root.userData.corriger(false);return root;
}
