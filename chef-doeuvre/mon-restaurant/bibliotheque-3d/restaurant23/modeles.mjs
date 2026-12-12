import {contexte,u,lerp,T} from '../restaurant18/commun.mjs';
import {atelier} from '../restaurant14/commun.mjs';
import {SCENES_23} from './donnees.mjs';
const phases={allergene:['Préparer le poste','Utiliser la pince','Vérifier la séparation'],gants:['Fin de tâche sale','Hygiène des mains / transition','Nouvelle tâche'],dilution:['Lire la notice','Dispositif de dosage','Récipient identifié'],epi:['Consulter la consigne','Choisir les protections','Contrôler avant la tâche'],carton:['Carton oublié','Suspendre son utilisation','Signaler sans effacer l’historique'],decongelation:['Récipient dédié','Placement au froid','Protection et suivi'],reste:['Excédent identifié','Répartir en bacs','Refroidissement et suivi prévus'],etiquette:['Fiche de fabrication','Reporter les faits','Bac identifié'],binome:['Convenir du départ','Transfert commun','Dépose sur chariot'],marchepied:['Adulte déjà stabilisé','Transmission de l’objet','Rangement sans déport'],malvoyant:['Se présenter','Proposer après accord','Avancer au rythme du client'],evacuation:['Déclencher l’alarme','Suivre le chemin prévu','Rassemblement et recensement']};
export function creerScene23(id,options={}){
 if(Object.keys(options).length)throw Error('Options23 inconnues : piloter jouer(k).');
 const s=SCENES_23.find(x=>x.id===id||x.key===id);if(!s)throw Error('Scène23 inconnue : '+id);
 const c=contexte({id:s.id,name:s.titre,part:['malvoyant','evacuation'].includes(s.theme)?'D':'A',variante:s.variante,situation:s.theme,phases:phases[s.theme],note:s.question.pourquoi});
 const {obj,actor,board,pose,move,reach,attach}=c,g=c.g,good=s.variante==='bonne';
 const p=actor(s.theme==='epi'?'resto8-plongeur':s.theme==='dilution'?'resto8-entretien':s.theme==='malvoyant'?'resto8-serveur':'resto8-commis','operateur',[0,0,.92],Math.PI);
 let tick=()=>{};const focus=new Set(['operateur']);
 const use=(id,key,pos,angle=0)=>{focus.add(key);return obj(id,key,pos,angle);};
 const table=(x=0,z=.0,key='plan')=>obj('table',key,[x,0,z]);
 const doc=(lines,key,pos,w=.66,h=.34)=>{focus.add(key);return board(lines,key,pos,w,h);};
 function gants(person){const a=[];person.traverse(o=>{if(o.name==='gant-long-poste')a.push(o);});return a;}
 if(s.theme==='allergene'){
  table(-.65,0,'plan-dedie').scale.x=.68;table(.65,0,'plan-voisin').scale.x=.68;
  const prep=use('resto5-plat-carottes-rapees','preparation',[-.65,.94,.18]),cheese=use('resto5-fromage-bloc','fromage',[.65,.94,.18]);
  use('resto11-planche-blanche','planche-dediee',[-.65,.94,-.12]);
  const pince=use('resto11-pince-dressage','pince',good?[-.65,1.05,.32]:[.65,1.05,.32]);
  doc(['POSTE DÉDIÉ','Recette vérifiée : sans lait'],'dedie',[-.65,1.34,-.32]);doc(['POSTE VOISIN','Fromage : lait'],'voisin',[.65,1.34,-.32]);
  p.position.x=-.30;
  tick=k=>{pose(p,'recevoir',1);move(pince,good?[-.65,1.04,.32]:[.65,1.04,.32],[-.65,1.04,.25],u(k,.12,.58));p.position.x=pince.position.x;reach(p,1,[pince.position.x,pince.position.y+.02,pince.position.z]);if(!good)prep.userData.exposition='Transfert possible : préparation à écarter et signaler';};
 }else if(s.theme==='gants'){
  // Le poste plonge possède ses gants visibles ; le lavage du rig les masque.
  p.visible=false;focus.delete('operateur');const a=actor('resto8-plongeur','transition',[-.88,0,.93],Math.PI);focus.add('transition');
  const gloves=gants(a);for(const glove of gloves)glove.scale.y=.57;
  table(-1.25,0,'poste-sale');table(1.25,0,'poste-propre');
  use('resto3-lave-mains-pedale','lavemains',[0,0,-.05],Math.PI);obj('soap','savon',[-.45,1.2,-.33]);
  use('resto4-gants-sachet','paire-propre',[1.13,.94,.22]);use('resto5-plat-carottes-rapees','preparation',[1.55,.94,.2]);const bin=use('bin','collecteur',[-.74,0,-.42]);
  const papier=c.register(a.userData.papier18,'papier',[.25,1.1,.2]);focus.add('papier');
  doc(['SALE → MAINS → PROPRE'],'ordre',[0,1.55,-.48],1.45,.25);
  tick=k=>{p.visible=false;const x=good?(k<.25?-.88:k<.79?0:1.02):lerp(-.88,1.02,u(k,.1,.7));a.position.set(x,0,.93);
   const washing=good&&k>=.25&&k<.79;pose(a,washing?'laver-mains':k>.79&&good?'mettre-gants':'recevoir',washing?u(k,.25,.79)*10.99:k>.79?u(k,.79,1)*3.99:1);
   for(const glove of gloves)glove.visible=!good||k<.18||k>.93;
   papier.visible=good&&k>=.75&&k<.79;if(papier.visible)attach(papier,a,1);
   if(!washing&&k<.25){reach(a,1,[-.74,.90,-.20]);}
   g.userData.transitionMains=good?(k<.18?'Gants usagés':k<.25?'Retrait':k<.79?'Lavage puis séchage':k<.93?'Enfilage propre':'Gants propres'):'Gants usagés conservés';
  };
 }else if(s.theme==='dilution'){
  table();const bidon=use('resto7-bidon-detergent','bidon',[-.62,.94,0]),doseur=use('resto7-dosage','doseur',[0,.94,.15]);
  const recep=use('bucket','recipient',[.65,.94,.05]);const label=doc(['PRODUIT','Identification selon notice'],'etiquette',[.66,1.08,.31],.34,.24);doc(['NOTICE / FDS','Dispositif réglé et vérifié'],'notice',[-.35,1.60,-.34],1.25,.4);
  tick=k=>{pose(p,'recevoir',1);label.visible=good;
   if(good){reach(p,1,k<.2?[-.35,1.45,-.05]:k>.82?[.65,1.25,.25]:[0,1.35,.2]);bidon.rotation.z=0;doseur.position.y=.94+.025*Math.sin(u(k,.22,.62)*Math.PI*4);}
   else{bidon.rotation.z=-.42*u(k,.15,.55);bidon.position.set(.35,1.32,.08);reach(p,1,[.35,1.5,.1]);}
   g.userData.dosage=good?'Dispositif prévu, aucune quantité simulée':'Versement estimé interrompu ; solution non utilisable';
  };
 }else if(s.theme==='epi'){
  // Pas d’eau chaude ni de produit réellement manipulé : choix avant travail.
  table(-1.18,0,'support');obj('double-sink','plonge',[1.0,0,-.45]);use('resto7-gants-longs','gants-support',[-1.40,.94,.16]);
  const lunettes=use('epi-lunettes-masque','oculaire-support',[-.94,.94,.13]);const tablier=use('epi-tablier-chimique','tablier-support',[-1.2,.96,-.15]);tablier.rotation.x=-Math.PI/2;tablier.scale.setScalar(.6);
  const wear=new T.Group();p.userData.rig.head.add(wear);const A=atelier();A.box(.14,.052,.025,0,.14,.105,A.mat('#9cd4df',{transparent:true,opacity:.65}));A.rod([-.08,.14,.10],[-.08,.14,-.02],.006,'#344e5b');A.rod([.08,.14,.10],[.08,.14,-.02],.006,'#344e5b');wear.add(A.g);
  doc(['TÂCHE AVEC PROJECTIONS','Gants / tablier / yeux selon FDS'],'consigne',[0,1.6,-.6],1.35,.38);
  tick=k=>{pose(p,k<.55?'montrer-consigne':'recevoir',1);p.rotation.y=-Math.PI/2;p.position.set(-.05,0,.65);wear.visible=good&&k>=.5;lunettes.visible=!(good&&k>=.5);if(k<.5)reach(p,1,[-.94,1.05,.13]);g.userData.protections=good&&k>=.5?'Choix prévu représenté':'Protection oculaire manquante, ne pas commencer';};
 }else if(s.theme==='carton'){
  const carton=use('resto12-carton-ouvert','carton',[.1,.12,.15]);use('resto12-lait-frais','denree',[.1,.34,.15]);use('resto8-anime-froid-positif','froid',[-1.25,0,-.9]);
  const stop=doc(['ISOLÉ','Attente inconnue : signaler'],'isolement',[.15,.85,.05],.9,.38);
  tick=k=>{stop.visible=k>.42;p.position.set(.95,0,.7);pose(p,k>.6?'telephoner':'montrer-consigne',1);if(k<.6)reach(p,1,[.1,.66,.15]);g.userData.denree='Historique inconnu conservé ; aucune validation sanitaire';};
 }else if(s.theme==='decongelation'){
  table(.85);const froid=use('resto8-anime-froid-positif','froid',[-.95,0,-.65]);
  const bac=use('resto12-bac-couvercle','bac',[.85,.94,.16]);doc(['DÉCONGÉLATION','Bac dédié : exsudats retenus'],'fiche',[.65,1.45,-.1],1.15,.38);
  tick=k=>{const t=u(k,.15,.75);pose(p,'porter-plateau',1);p.position.set(lerp(.65,-.65,t),0,.75);froid.userData.ouvrir(k>.05&&k<.91?1:0);move(bac,[.85,.94,.16],[-.95,.87,-.47],t);if(k<.78){reach(p,0,[bac.position.x-.21,bac.position.y+.08,bac.position.z]);reach(p,1,[bac.position.x+.21,bac.position.y+.08,bac.position.z]);}g.userData.decongelation='Placement au froid ; température et durée non simulées';};
 }else if(s.theme==='reste'){
  table(.70);const original=use('resto5-gn-carotte','excédent',[.8,.94,.1]);const bacs=[-.10,.35].map((x,i)=>use('resto11-gn-16-inox-100','petit-bac-'+i,[x,.94,.15]));
  for(const [i,b]of bacs.entries()){const food=c.aliment('resto5-carotte-rondelles','portion-'+i,[0,.07,0]);b.add(food);food.position.set(0,.07,0);food.scale.setScalar(.45);}
  const cellule=use('blast-chiller','cellule',[-1.05,0,-.65]);const sonde=use('sec-sonde','sonde',[.9,.94,.3]);
  doc(['EXCÉDENT NON SERVI','Historique connu / suivi prévu'],'suivi',[.4,1.48,-.18],1.45,.38);
  tick=k=>{pose(p,k<.38?'recevoir':'porter-plateau',1);original.visible=k<.38;const t=u(k,.4,.82);bacs.forEach((b,i)=>{move(b,[i*.45-.1,.94,.15],[-1.05,.58+i*.21,-.51],t);});p.position.x=lerp(.45,-.45,t);if(cellule.userData.hinge)cellule.userData.hinge.rotation.y=k>.3&&k<.95?-1.85:0;reach(p,1,k<.38?[.6,1.02,.16]:[-.6,1.05,.15]);g.userData.refroidissement='Répartition représentée ; contrôles selon procédure, aucun succès thermique calculé';};
 }else if(s.theme==='etiquette'){
  table();use('resto12-bac-couvercle','bac',[.35,.94,.13]);const label=doc(['NOM / LOT','FABRICATION / ÉCHÉANCE','Données connues, selon fiche'],'etiquette',[.35,1.10,.33],.60,.32);
  const fiche=doc(['FICHE DE FABRICATION','Nom et lot connus','Dates réelles à reporter'],'fiche',[-.55,1.30,.0],.72,.44);
  const pen=use('resto20-etiquette-magnetique','support-document',[-.6,.94,.1]);
  tick=k=>{pose(p,'recevoir',1);label.visible=k>.40;reach(p,1,[lerp(-.55,.35,u(k,.15,.65)),1.18,.34]);g.userData.etiquetage=k>.4?'Données connues reportées ; champs documentaires sans date inventée':'Lecture de la fiche';};
 }else if(s.theme==='binome'){
  const q=actor('resto8-livreur','collegue',[1.0,0,.35],-Math.PI/2);focus.add('collegue');
  const box=use('mach-caisse','charge',[0,.84,.30]);const cart=use('resto7-chariot-plateau','chariot',[.0,0,-.8]);
  p.position.set(-1.0,0,.35);p.rotation.y=Math.PI/2;
  doc(['TRANSFERT COURT PRÉVU','Prises et signal convenus'],'procedure',[0,1.55,-1.02],1.4,.4);
  tick=k=>{const t=u(k,.22,.72),y=lerp(.84,.16,u(k,.75,1)),z=lerp(.30,-.8,t);p.position.set(-.70,0,z);q.position.set(.70,0,z);pose(p,k<.2?'parler':'porter-cagette',1);pose(q,k<.2?'ecouter':'porter-cagette',1);box.position.set(0,y,z);for(const [a,sign]of [[p,-1],[q,1]]){reach(a,0,[sign*.28,y+.18,z-.12]);reach(a,1,[sign*.28,y+.18,z+.12]);}g.userData.transfert=k<.22?'Accord avant départ':k<.75?'Déplacement coordonné':'Dépose sur aide de transport';};
 }else if(s.theme==='marchepied'){
  const step=use('resto16-marchepied','marchepied',[0,0,.40]);use('shelf','rayonnage',[0,0,-.58]);const item=use('resto12-boite-hermetique','objet',[.60,1.18,.52]);
  const q=actor('resto8-livreur','collegue',[1.15,0,.50],-Math.PI/2);focus.add('collegue');
  // Ne représente pas la montée chargée : l’adulte est déjà stabilisé.
  step.updateMatrixWorld(true);const top=new T.Box3().setFromObject(step).max.y;
  doc(['ACCÈS EXCEPTIONNEL ÉVALUÉ','Risque faible, court, non répétitif'],'condition',[-.95,1.65,-.48],1.25,.4);
  tick=k=>{p.position.set(0,top, .40);pose(p,'recevoir',1);pose(q,'recevoir',1);move(item,[.6,1.18,.52],[0,1.64,-.48],u(k,.2,.85));reach(p,0,[item.position.x-.12,item.position.y+.09,item.position.z]);reach(p,1,[item.position.x+.12,item.position.y+.09,item.position.z]);if(k<.45){reach(q,0,[item.position.x+.12,item.position.y+.05,item.position.z]);}g.userData.hauteur='Rangement conditionnel, pas de montée animée ni poste habituel';};
 }else if(s.theme==='malvoyant'){
  const guest=actor('resto8-client-canne-chien','client',[-.35,0,.3],0);focus.add('client');
  use('resto3-bistrot-table-4','table-client',[1.8,0,-.75]);doc(['BRAS PROPOSÉ','Accord du client donné dans le récit'],'accord',[-.6,1.75,-1.05],1.25,.38);
  tick=k=>{const t=u(k,.55,1);p.position.set(.45+.45*t,0,.25-.6*t);p.rotation.y=0;guest.position.set(-.35+.45*t,0,.3-.6*t);pose(p,k<.3?'parler':'attendre',1);pose(guest,k<.3?'ecouter':'attendre',1);reach(p,0,[p.position.x-.27,1.12,p.position.z+.05]);if(k>.35){g.updateMatrixWorld(true);const elbow=g.worldToLocal(p.userData.rig.arms[0].elbow.getWorldPosition(new T.Vector3()));reach(guest,0,elbow.toArray());}g.userData.accueil=k<.35?'Présentation et proposition':'Guidage accepté ; canne conservée';};
 }else if(s.theme==='evacuation'){
  const button=use('alarm','declencheur',[-.55,1.0,.04]);use('resto16-signal-alarme','repere-alarme',[-.55,1.48,-.02]);
  const q=actor('resto8-serveur','collegue',[-.10,0,.3],0);focus.add('collegue');
  use('resto16-signal-rassemblement','rassemblement',[1.35,1.25,-.85]);
  const A=atelier();A.box(.05,1.6,.06,1.35,.8,-.94,'#556969');const support=c.register(A.g,'support-rassemblement');
  const route=atelier();route.box(2.6,.012,.08,.2,.014,.65,'#5d927d');c.register(route.g,'chemin-illustratif');
  doc(['EXERCICE : PLAN FICTIF','Alerte relayée / recensement'],'consigne',[.65,1.85,-.95],1.55,.38);
  tick=k=>{const t=u(k,.35,.92);p.position.set(lerp(-.9,.95,t),0,lerp(.65,-.35,t));p.rotation.y=k<.35?-Math.PI/2:Math.PI/2;pose(p,k<.35?'recevoir':k<.92?'marcher':'attendre',1+t*3);if(k<.35)reach(p,1,[-.55,1.18,.11]);q.position.set(lerp(-.10,1.55,t),0,lerp(.3,-.25,t));pose(q,k<.35?'attendre':k<.92?'marcher':'attendre',1+t*3);g.userData.alarme=k>.2;g.userData.alerte='Relais prévu dans le récit ; aucun appel réel';};
 }
 const out=c.finaliser(tick);out.userData.acteurs=out.userData.acteurs.filter(a=>a.instance!=='operateur'||s.theme!=='gants');
 out.userData.focus23=[...focus];out.userData.fiche=s.id;out.userData.variante=s.variante;out.userData.portee=s.portee;
 // Les instances sont rendues sans étirement final ; l’enveloppe inclut le décor.
 return out;
}
export const creerRestaurant23=s=>creerScene23(s.id);
export function lireEtat23(g){if(!g?.userData?.fiche)throw Error('Scène23 requise');return {version:1,id:g.userData.fiche,k:g.userData.k};}
export function appliquerEtat23(g,e){if(!e||Object.keys(e).sort().join()!=='id,k,version'||e.version!==1||e.id!==g?.userData.fiche||!Number.isFinite(e.k)||e.k<0||e.k>1)throw Error('État23 invalide');g.jouer(e.k);return g;}
export function libererScene23(g){const gs=new Set();g.traverse(o=>{if(o.geometry)gs.add(o.geometry);});gs.forEach(o=>o.dispose());g.removeFromParent();}
