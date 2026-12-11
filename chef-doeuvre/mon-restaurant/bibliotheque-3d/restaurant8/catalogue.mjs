const metiers=[
 ['chef','Chef de cuisine','cuisine','Veste croisée, pantalon, toque, tablier','Chaussures fermées représentées à semelle adhérente ; maniques pour le chaud'],
 ['second','Second de cuisine','cuisine','Veste croisée, pantalon, toque, tablier','Chaussures fermées ; maniques selon tâche'],
 ['commis','Commis de cuisine','cuisine','Veste, pantalon, charlotte couvrante, tablier','Chaussures fermées ; protection liée à la tâche'],
 ['collectivite','Cuisinière de collectivité','cuisine','Veste, pantalon, charlotte, tablier','Chaussures fermées ; maniques pour le chaud'],
 ['patissier','Pâtissier','cuisine','Veste blanche, pantalon, toque, tablier','Chaussures fermées ; maniques pour le four'],
 ['plongeur','Plongeuse','plonge','Tenue propre, charlotte, tablier imperméable, bottes','Gants longs représentés ; choix à adapter au produit/FDS'],
 ['serveur','Serveur','service','Chemise, gilet, pantalon, tablier, chaussures fermées','Pas de gant imposé pour le service'],
 ['chef-rang','Cheffe de rang','service','Chemise, gilet, pantalon, tablier, chaussures fermées','Protection à adapter à la tâche'],
 ['maitre-hotel','Maître d’hôtel','ville','Chemise, gilet sombre, nœud, pantalon, chaussures fermées','Pas d’EPI universel imposé'],
 ['barman','Barmaid — boissons sans alcool','service','Chemise, gilet, tablier, chaussures fermées','Pas de bouteille alcoolisée représentée'],
 ['self','Employé de self','cuisine','Veste, pantalon, charlotte et tablier','Chaussures fermées ; maniques selon tâche'],
 ['entretien','Agente d’entretien','plonge','Tenue dédiée, tablier imperméable, bottes','Gants longs et lunettes pour le spécimen de tâche avec éclaboussures ; FDS requise'],
 ['restauration','Agent de restauration','cuisine','Tenue propre, charlotte, tablier','Chaussures fermées ; EPI adaptés à la tâche'],
 ['livreur','Livreuse','ville','Tenue de travail, gilet visible, pantalon et chaussures fermées','Chaussures renforcées représentées ; aide à la manutention à privilégier'],
 ['froid','Technicien du froid','ville','Tenue de maintenance, veste isolante, pantalon renforcé','Pas d’habilitation/compatibilité fluide déduite de la tenue'],
 ['maintenance','Technicienne de maintenance','ville','Veste, pantalon à genouillères, ceinture, chaussures renforcées','Intervention hors énergie à organiser par une personne compétente'],
 ['ddpp','Inspecteur DDPP','ville','Tenue de ville, badge, chaussures fermées','Protection/tenue de visite selon zone ; pas de costume réglementaire universel'],
 ['pompier','Sapeuse-pompière','ville','Tenue d’intervention générique, casque, bandes, bottes, ARI dorsal','Représentation générique ; pas de certification ni équipement d’engagement validé'],
 ['sst','Sauveteur secouriste du travail','ville','Tenue du poste avec brassard vert','Le brassard est un repère de scène, pas une preuve de qualification'],
 ['medecin','Médecin du travail','ville','Blouse de consultation, badge et stéthoscope','Aucun diagnostic ou acte médical simulé'],
 ['apprenti','Apprenti adulte en tenue neuve','cuisine','Veste neuve, pantalon, charlotte et tablier','Adulte ; chaussures fermées ; aucune médaille ou qualification présumée']
];
const clients=[['couple','Couple adulte'],['collegues','Trois collègues adultes'],['aines','Couple de personnes âgées'],['fauteuil','Cliente adulte en fauteuil roulant'],['canne-chien','Client adulte avec canne blanche et chien guide'],['poussette','Parent adulte avec poussette couverte'],['famille','Famille : deux adultes et deux enfants accompagnés'],['bequilles','Cliente adulte avec béquilles'],['presse','Client adulte pressé'],['allergenes','Cliente adulte posant une question sur les allergènes']];
const devices=[['four','Four à porte abattante'],['froid-positif','Armoire froide positive garnie et éclairée'],['froid-negatif','Armoire froide négative garnie et éclairée'],['capot','Lave-vaisselle à capot levant'],['micro-ondes','Micro-ondes à porte articulée'],['placard','Placard à deux portes'],['chambre-froide','Chambre froide à porte isotherme']];
const effects=[['flammes','Flammes de feu symbolique'],['vapeur','Vapeur légère de marmite'],['fumee-hotte','Fumée légère sous hotte'],['robinet','Robinet avec eau courante'],['gouttes','Gouttes au robinet'],['flaque','Flaque à étalement commandé'],['ventilateur','Ventilateur en rotation'],['voyants','Voyants de fonctionnement'],['temperature','Afficheur de température réglable'],['alarme','Alarme visuelle sans son']];
const base=(id,name,kind,poste,variant=0)=>({id:'resto8-'+id,name,category:kind==='metier'?'Équipe et métiers':kind==='client'?'Clients et accueil':'Appareils et effets animés',family:'restaurant8-prop',kind,poste,variant,size:[1,1,1],placement:'sol',defaultY:0,finish:'green',finishOptions:[],quality:'Volume générique original, dimensions de conception ; non installé, non publié',keywords:name+' gestes animation restaurant8'});
export const RESTAURANT_MAGASINS_8=[...metiers.map(([id,n,t,tenuePoste,epiPoste],i)=>({...base(id,n,'metier',id,i),tenue:t,tenuePoste,epiPoste})),...clients.map(([id,n],i)=>base('client-'+id,n,'client',id,i+21)),...devices.map(([id,n])=>base('anime-'+id,n,'appareil',id)),...effects.map(([id,n])=>({...base('effet-'+id,n,'effet',id),placement:['fumee-hotte','ventilateur','voyants','temperature','alarme'].includes(id)?'mural':'sol',defaultY:['fumee-hotte','ventilateur','voyants','temperature','alarme'].includes(id)?1.5:0}))];
export const PAQUETS=[{id:1,nom:'Les 21 métiers',kind:'metier'},{id:2,nom:'Les clients et leurs proches',kind:'client'},{id:3,nom:'Les appareils à ouvrir',kind:'appareil'},{id:4,nom:'Les effets légers',kind:'effet'}];

// Generated by mesurer.mjs from native resting geometry.
import {MESURES} from './mesures.mjs';
for(const s of RESTAURANT_MAGASINS_8)s.size=MESURES[s.id]||s.size;
