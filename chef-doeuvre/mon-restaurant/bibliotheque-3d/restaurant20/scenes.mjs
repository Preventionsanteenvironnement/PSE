import * as T from 'three';import {creerLocal20,creerAffichage20} from './locaux.mjs';import {BY_ID} from '../catalogue.mjs';import {makeEquipment} from '../models.mjs';import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';
export const ASSEMBLAGES_20=['sanitaires-pmr','vestiaire','technique','bureau','bar','passe','buanderie'];
export function creerAssemblage20(id){if(!ASSEMBLAGES_20.includes(id))throw Error('Assemblage20 inconnu');const g=creerLocal20(id,{mursBas:'coupe'}),H=helpersNeutres();
 const pose=(rid,x,y,z,angle=0)=>{if(!BY_ID[rid])throw Error(rid);const o=makeEquipment(BY_ID[rid],H);o.position.set(x,y,z);o.rotation.y=angle;g.add(o);return o;};
 if(id==='sanitaires-pmr'){
 pose('resto20-wc-adapte',-.65,0,-.76);pose('resto20-barre-relevable',-1.07,.58,-.72);pose('resto20-lavabo-accessible',.70,.72,-.85);pose('resto20-miroir-inclinable',.70,1.02,-1.15);pose('soap',1.23,.95,-.8,-Math.PI/2);pose('paper',1.23,.95,-.45,-Math.PI/2);pose('resto20-porte-rouleau',-1.22,.65,-.70,Math.PI/2);pose('resto20-poubelle-sanitaire',-1.10,0,-.93);
 }
 if(id==='vestiaire'){
 pose('resto2-casiers',-.8,0,-1.12);pose('resto20-casier-chaussures',1.2,0,-1.15);pose('resto2-banc-vestiaire',0,0,.1);pose('resto20-pointeuse',-1.92,1.05,.5,Math.PI/2);pose('resto20-sechoir-bottes',1.35,0,.5);pose('resto20-patere-double',.5,1.25,-1.43);
 }
 if(id==='technique'){
 pose('electrical-box',-.83,1.1,-1.16);pose('resto20-chaudiere',.32,1,-1.02);pose('water-heater',.95,0,.40);pose('resto18-compteur-eau',-.83,.65,-1.11);pose('resto18-compteur-energie',-.83,.80,-1.11);pose('resto20-vase-expansion',.80,.45,-1.03);pose('resto20-collecteur-eau',-.20,.45,-1.15);pose('resto20-bouche-extraction',-.8,2.1,-1.19);
 }
 if(id==='bureau'){
 pose('resto3-bureau-chef',-.1,0,-.2);pose('resto3-classeur',1.25,0,-1.1);pose('resto20-boite-cles',-1.3,1.12,-1.43);pose('resto20-destructeur',-1.20,0,-1.1);pose('resto3-planning',.3,1.35,-1.44);const board=creerAffichage20('personnel',H);board.position.set(-1.72,1.2,.3);board.rotation.y=Math.PI/2;g.add(board);
 }
 if(id==='bar'){
 const t=pose('table',-.75,0,-1.02);pose('coffee',-.85,BY_ID.table.size[1],-1.01);pose('resto13-moulin-cafe',-1.45,BY_ID.table.size[1],-1.01);pose('resto20-boite-marc',-.10,BY_ID.table.size[1],-.95);pose('resto20-lave-verres',.45,0,-1.18);pose('resto20-meuble-boissons',1.23,0,-1.12);pose('resto20-egouttoir-bar',1.23,.90,-1.12);pose('resto20-porte-tasses',.7,1.65,-1.42);pose('resto20-caisse-consigne',1.5,0,.8);
 }
 if(id==='passe'){
 pose('resto20-passe-chaud',0,0,-.78);pose('resto20-etagere-passe',0,.90,-.78);pose('resto18-rail-bons',0,1.6,-1.22);pose('resto20-ecran-commandes',-.52,.90,-.60);pose('resto20-imprimante-tickets',.55,.90,-.60);pose('trolley',-.9,0,.6);
 }
 if(id==='buanderie'){
 pose('resto20-lave-linge',-.85,0,-.87);pose('resto20-seche-linge',-.10,0,-.87);pose('resto20-sac-linge',1.06,0,.4);pose('resto15-separateur-sacs',.85,0,-.7);
 }
 g.userData.assemblage=id;g.userData.limite='Assemblage illustratif à examiner ; pas un plan d’exécution ni une conformité certifiée.';return g;}
