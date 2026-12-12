/* Extension isolée 28 : vrais volumes, états et kits. Mètres, +Y haut, +Z face.
 * Les modèles historiques sont fournis par creerExistant(id), jamais importés du jeu.
 */
import {T,atelier,centrer,enveloppe,partitionner,fusionner} from './volumes.mjs';
import {creerMateriel} from './materiels.mjs';
export function creerObjet28(s,{creerExistant,ficheParId}={}){
 if(!s?.id?.startsWith('resto28-'))throw Error('Fiche du lot 28 requise');
 const a=atelier(),{g,box:B,cyl:Y,ball:S,rod:R,tube:P,ring:O,vessel:V,text:L,wheel:W}=a;
 const composants=[];
 const existing=id=>{if(typeof creerExistant!=='function')throw Error('Résolveur creerExistant requis pour '+s.id);const o=creerExistant(id);if(!o?.isObject3D)throw Error('Réemploi absent : '+id);composants.push(id);return o;};
 function add(id,x=0,y=0,z=0,rotation=0){let obj;if(id.startsWith('resto28-')){const spec=ficheParId?.(id);if(!spec)throw Error('ficheParId requis : '+id);obj=creerObjet28(spec,{creerExistant,ficheParId});}else obj=existing(id);
  // Les historiques peuvent garder des maillages masqués : retirer seulement ces branches sur l’instance.
  const hidden=[];obj.traverse(q=>{if(q!==obj&&!q.visible)hidden.push(q);});for(const q of hidden)q.removeFromParent();
  obj.rotation.y=rotation;const b=enveloppe(obj);obj.position.y-=b.min.y;const wrapper=new T.Group();wrapper.add(obj);wrapper.position.set(x,y,z);wrapper.name=id;wrapper.userData.reemploiId=id;g.add(wrapper);return {objet:obj,g:wrapper,b,h:b.max.y-b.min.y};
 }
 function table(x=0,z=0){return add('table',x,0,z);}
 function tag(x,y,z,txt='HORS SERVICE'){B(.35,.17,.008,x,y+.085,z,'red');L(txt,.33,.06,x,y+.09,z+.005);}
 function shelf(x=0,z=0){return add('shelf',x,0,z);}
 if(s.kind==='kit-pmr'){
  add('resto20-wc-adapte',.48,0,-.75);add('resto20-barre-coudee',.98,.65,-.65,Math.PI/2);
  add('resto20-porte-rouleau',.94,.83,-.25,Math.PI/2);add('resto28-lavabo-detecteur',-.75,.60,1.35,Math.PI);add('soap',-.30,1.00,1.55,Math.PI);
  add('resto20-miroir-inclinable',-.75,1.08,1.60,Math.PI);add('resto20-seche-mains',-1.05,1.03,.82,Math.PI/2);add('bin',1.02,0,1.20);add('resto28-wc-pmr',1.05,1.55,-.92);
  // Enveloppe libre de référence pour le plan, sans sol ni cercle visible parasite.
  const p=new T.Object3D();p.name='espace-reference';p.userData={rotation:{centre:[-.3,0,.3],diametre:1.5},transfert:{centre:[-.20,0,-.55],taille:[.8,1.3]},paroisParClaude:true,repere:'Coordonnées du groupe composition, avant centrage de la racine'};g.add(p);
 }else if(s.kind==='kit-clients'){
  add('resto20-wc-suspendu',.60,.10,-.65);add('resto20-porte-rouleau',1.0,.70,-.65,Math.PI/2);add('resto20-brosse-wc',.97,0,-.25);
  add('resto28-lavabo-detecteur',-.65,.65,-.63);add('soap',-.20,1.0,-.85);add('resto20-seche-mains',-1,1.0,.1,Math.PI/2);add('bin',-.90,0,.60);add('resto28-mains',-.65,1.45,-.85);
 }else if(s.kind==='kit-sas'){
  add('resto20-wc-suspendu',.5,.1,-1.15);add('resto20-porte-rouleau',1,.70,-1.22,Math.PI/2);add('resto20-brosse-wc',.90,0,-.85);add('bin',-.65,0,-1.24);
  add('resto28-lavabo-detecteur',-.73,.65,.85,Math.PI/2);add('soap',-1.0,1.12,.46,Math.PI/2);add('paper',-1.0,1.10,.95,Math.PI/2);
  add('resto28-mains',-1.0,1.50,.65,Math.PI/2);add('resto28-porte-service',.35,0,0);add('resto28-porte-service',.35,0,1.75);
  L('CABINET',.65,.10,.35,1.80,.096);L('SAS PERSONNEL',.75,.10,.35,1.80,1.85);
  g.userData.planRequis={parois:'À construire dans le plan du jeu',separationZ:0,entreeSasZ:1.75,aucuneOuvertureCuisineDirecte:true};
 }else if(s.kind==='conteneur-etat'){
  const original=existing(s.reemploi);original.updateMatrixWorld(true);
  // Cuve et couvercle historiques : ouverture locale, sans modifier le générateur ancien.
  if(s.flux!=='huiles'){
   let body=null,lid=null,bodyBox=null;
   original.traverseVisible(o=>{if(!o.isMesh)return;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),v=b.getSize(new T.Vector3());if(v.y>.70&&v.x>.4){body=o;bodyBox=b;}if(v.x>.55&&v.z>.68&&v.y<.08)lid=o;});
   if(!body||!lid)throw Error('Le conteneur historique a changé : adaptation à revoir');
   const color=body.material.clone();body.removeFromParent();const bb=bodyBox,v=bb.getSize(new T.Vector3()),c=bb.getCenter(new T.Vector3());
   // Remplacement du seul plein intérieur par cinq parois aux mêmes limites externes.
   const aa=atelier();aa.vessel(v.x,v.y,v.z,c.x,bb.min.y,c.z,color,.012);g.add(aa.g);
   const lidGeo=lid.geometry.clone().applyMatrix4(lid.matrixWorld);const lidMat=lid.material;lid.removeFromParent();
   if(s.etat==='debordant'){
    const hinge=new T.Group();hinge.position.set(0,.965,-.34);lidGeo.translate(0,-.965,.34);hinge.add(new T.Mesh(lidGeo,lidMat));hinge.rotation.x=-1.05;g.add(hinge);
   }else if(s.etat==='plein'){
    // Plein visible par couvercle légèrement entrouvert, pas par transparence de la cuve.
    const hinge=new T.Group();hinge.position.set(0,.965,-.34);lidGeo.translate(0,-.965,.34);hinge.add(new T.Mesh(lidGeo,lidMat));hinge.rotation.x=-.30;g.add(hinge);
   }else{
    // État vide : couvercle ouvert pour pouvoir contrôler le vrai creux.
    const hinge=new T.Group();hinge.position.set(0,.965,-.34);lidGeo.translate(0,-.965,.34);hinge.add(new T.Mesh(lidGeo,lidMat));hinge.rotation.x=-1.20;g.add(hinge);
   }
   g.add(original);const level=s.etat==='vide'?0:s.etat==='plein'?.87:.99;
   if(level)for(let i=0;i<8;i++){const x=-.16+(i%3)*.16,z=-.18+Math.floor(i/3)*.16;
    if(s.flux==='verre'){Y(.036,.16,x,level-.06,z,'green');Y(.015,.05,x,level+.04,z,'green');}
    else if(s.flux==='emballages')B(.13,.08,.11,x,level-.025,z,'wood');
    else if(s.flux==='biodechets')S(.07,.04,.055,x,level-.01,z,i%2?'gold':'green');
    else S(.095,.065,.09,x,level-.03,z,'dark');}
   if(s.etat==='debordant'){const sac=add('resto2-sac-lourd',.58,0,.16);g.userData.sacHorsBac=true;}
   L(({ordures:'ORDURES',emballages:'EMBALLAGES',verre:'VERRE EMBALLAGE',biodechets:'BIODECHETS'})[s.flux],.43,.07,0,.70,.335);
   g.userData.cuveCreuse=true;
  }else{
   // Le fût historique est regroupé par matière : séparer ses triangles du couvercle.
   const lidGroup=new T.Group();lidGroup.position.set(0,.88,-.28);g.add(lidGroup);let lids=0;
   original.traverseVisible(o=>{if(!o.isMesh)return;const world=o.geometry.clone().applyMatrix4(o.matrixWorld);
    const isBarrel=o.material.color?.getHexString()==='876a37';
    const [top,keep]=partitionner(world,vs=>vs.every(v=>v.y>.855)&&(isBarrel?vs.every(v=>v.y>.875):true));
    // Les vieux disques métalliques traversaient le corps : supprimer leur plein à l’ouverture.
    if(top.attributes.position.count){const mm=new T.Mesh(top,o.material);mm.position.set(0,-.88,.28);lidGroup.add(mm);lids++;}
    let shell=keep;
    if(o.material.color?.getHexString()==='b4c8c6'){
     // Les anciennes viroles étaient des cylindres pleins : retirer leurs faces horizontales intérieures.
     const [caps,open]=partitionner(keep,vs=>Math.max(...vs.map(v=>v.y))-Math.min(...vs.map(v=>v.y))<1e-5);caps.dispose();shell=open;
    }
    o.geometry=shell;o.material=o.material.clone();o.material.side=T.DoubleSide;o.position.set(0,0,0);o.quaternion.identity();o.scale.set(1,1,1);
   });
   // Les meshes du fût7 ont déjà leurs coordonnées monde et un parent neutre.
   original.position.set(0,0,0);original.quaternion.identity();original.scale.set(1,1,1);g.add(original);
   lidGroup.rotation.x=s.etat==='vide'?-1.15:s.etat==='plein'?-.30:-1.1;
   Y(.27,.008,0,s.etat==='vide'?.13:s.etat==='plein'?.80:.88,0,s.etat==='vide'?'dark':'gold');
   if(s.etat==='debordant'){const leak=S(.30,.012,.22,.02,.13,.04,'gold');add('ent-sac',.63,0,.15);g.userData.debordementDansRetention=true;}
   L('HUILES USAGEES',.43,.055,0,.61,.301);g.userData.cuveCreuse=true;
  }
  L(s.etat.toUpperCase(),.32,.055,0,.49,s.flux==='huiles'?.302:.337);g.userData.etat=s.etat;g.userData.flux=s.flux;
 }else if(s.kind==='aire-tri'){
  ['ordures','emballages','verre','biodechets','huiles'].forEach((flux,i)=>add('resto28-'+flux+'-plein',-2+i,0,0));
  for(const z of [-.65,.75])B(5.2,.008,.04,0,.004,z,'white');g.userData.circulationReservee='Devant les contenants ; plan de collecte à confirmer';
 }else if(s.kind==='agent'){
  add('resto8-plongeur');for(const z of [-.115,.165]){B(.43,.48,.022,0,1.21,z,'orange');B(.43,.055,.024,0,1.10,z+.001,'white');for(const x of [-.13,.13])B(.045,.40,.024,x,1.24,z+.001,'white');}
  for(const x of [-.11,.11]){B(.15,.06,.10,x,.26,.02,'white');B(.15,.06,.10,x,.36,.02,'orange');}g.userData.adulte=true;g.userData.tenue='Haute visibilité représentée, sans certification';
 }else if(s.kind==='camion'){
  B(2.05,.24,6.6,0,.65,0,'dark');for(const x of [-1.03,1.03])for(const z of [-2.5,-1.2,2.4])W(x,.48,z,.47);
  B(2.35,1.65,1.85,0,1.70,2.50,'white');B(2.30,.54,1.82,0,.98,2.50,'orange');B(2.10,.70,.02,0,2.14,3.44,'blue');for(const x of [-1.18,1.18])B(.018,.65,1.35,x,2.15,2.50,'blue');
  B(2.15,.16,.13,0,.76,3.50,'dark');for(const x of [-.85,.85])B(.32,.16,.026,x,1.08,3.43,'white');
  const hopper=atelier();hopper.vessel(2.3,1.85,4.35,0,.90,-.73,'green',.07);g.add(hopper.g);B(2.3,.15,4.1,0,2.85,-.65,'green');
  // Trémie arrière réellement creuse et vérins immobiles.
  V(2.0,.90,.80,0,.90,-3.18,'dark',.07);B(2.10,.12,.8,0,.90,-3.18,'orange');for(const x of [-1.10,1.10])R([x,1.0,-2.8],[x,2.2,-2.5],.055);for(const x of [-.85,.85])Y(.07,.09,x,2.62,2.6,'orange');
  for(let i=0;i<7;i++)B(.12,.07,.15,-1.16,1.80,-2.1+i*.5,'white').rotation.x=.5;
  const rearText=L('COLLECTE',1.2,.22,0,2.48,-2.94);rearText.rotation.y=Math.PI;g.userData.statique=true;
 }else if(s.kind==='ramassage'){
  add('resto28-camion-benne',0,0,0);add('resto28-agent-collecte',2.30,0,1.20,-Math.PI/2);g.userData.vehiculeArrete=true;
 }else if(s.kind==='zone'){
  const key=s.key.replace('zone-','');
  if(key==='decartonnage'){const t=table();add('resto28-carton-abime',-.4,t.h,0);add('resto11-gn-12-polycarbonate-100',.35,t.h,0);add('resto5-collecteur-cartons',1.25,0,.05);add('resto28-refus',0,t.h,.3);}
  else if(key==='legumerie'){const sink=add('sink',-.7,0,0);const t=table(.80,0);add('resto3-essoreuse',.8,t.h,0);add('resto3-conteneur-biodechets',1.65,0,.65);add('resto12-cagette-carotte',-.65,.90,.08);}
  else if(key==='lavage-poubelles'){add('resto28-ordures-vide',0,0,0);add('resto13-centrale-nettoyage',-1,0,0);add('drain',.75,0,.3);add('resto7-fds',-.8,1.4,-.3);add('ent-brosse-main',.9,.05,.1);}
  else if(key==='economat'){shelf(-.7);add('resto28-casiers-aeres',.8,0,0);add('resto28-stock',-.7,.85,.16);add('resto12-pates-fusilli',-.7,.40,0);}
  else if(key==='froid'){add('resto26-rayonnage-polymere',-.65,0,0);add('resto26-socle-froid',.75,0,0);add('resto20-thermometre-froid',1.0,1.50,0);add('resto7-cahier',-.6,.85,.1);}
  else if(key==='bureau'){add('resto3-bureau-chef',0,0,0);add('chair',0,0,.8,Math.PI);add('resto3-classeur',1.4,0,0);add('resto3-imprimante',-.4,.77,0);}
  else throw Error('Zone inconnue '+key);
 }else if(s.kind==='danger'){
  const bad=s.phase==='risque',k=s.cas;g.userData.phase=s.phase;g.userData.cas=k;
  if(k==='gras-hauteur'){
   shelf();const y=bad?1.65:.35;add('resto2-huile-bouteilles',0,y,0);if(!bad)B(.6,.015,.4,0,.34,0,'blue');
  }else if(k==='rondeau'){
   const t=table();add('resto11-rondeau',0,t.h,0);add('resto8-effet-vapeur',0,t.h+.20,0);if(!bad){tag(-.6,t.h,.10,'CHAUD');add('resto2-gants-chaleur',.7,t.h,.1);}g.userData.resteChaud=true;
  }else if(k==='torchon-epaule'){
   add('resto8-commis');if(bad){B(.16,.27,.025,-.22,1.35,.04,'white');for(let i=0;i<7;i++)S(.018,.022,.005,-.25+(i%3)*.025,1.27+Math.floor(i/3)*.05,.055,'wood');}else{add('resto20-sac-linge',.7,0,0);tag(.70,.40,.25,'A TRAITER');}
  }else if(k==='savon-solide'){
   add('resto28-lavabo-detecteur',0,.75,0);if(bad)S(.06,.018,.035,-.22,.91,.01,'gold');else{add('soap',.48,1.00,-.15);add('paper',-.48,1.0,-.15);}
  }else if(k==='bouteille-desinfectant'){
   const t=table();if(bad){const bottle=add('resto5-eau-bouteille',0,t.h,0);L('DESINFECTANT',.19,.04,0,t.h+.13,.049);}else{add('resto3-armoire-entretien',.9,0,0);tag(-.5,t.h,.1,'ECARTE');add('resto7-bidon-desinfectant',.95,.35,0);}g.userData.identiteProduit='Donnée du scénario, jamais devinée';
  }else if(k==='alcool-feux'||k==='chiffon-feu'){
   add('range');if(bad){B(.12,.23,.09,.38,1.00,0,'white');L('ALCOOL A BRULER',.13,.035,.38,1.03,.047);if(k==='chiffon-feu'){B(.22,.012,.13,-.1,.94,0,'white');add('resto8-effet-flammes',-.1,.95,0);}}
   else{add('sec-barriere',0,0,.75);tag(.55,.95,.1,'USAGE SUSPENDU');add('resto7-fds',-.8,.9,0);}g.userData.correctionPartielle=true;
  }else if(k==='plancha-sale'){
   const t=table();add('resto28-plancha',0,t.h,0);if(bad)for(let i=0;i<18;i++)S(.05,.012,.027,-.28+(i%6)*.11,t.h+.295,-.20+Math.floor(i/6)*.17,'#765033');else add('resto28-fiche-technique',.9,t.h,.05);
  }else if(k==='suie'){
   const t=add('range');add('resto11-casserole-20',0,t.h,0);for(let i=0;i<20;i++){const teta=i*Math.PI/10;S(.018,.022,.005,Math.sin(teta)*.11,t.h+.06+Math.cos(i)*.01,Math.cos(teta)*.11,'dark');}if(!bad){tag(.55,t.h,.2);add('resto4-consignation',-.6,t.h,.2);}g.userData.correctionPartielle=true;
  }else if(k==='givre'){
   const f=add('resto8-anime-froid-negatif');f.objet.userData.ouvrir?.(1);for(let i=0;i<20;i++)S(.035,.045,.02,-.26+(i%6)*.10,.25+Math.floor(i/6)*.40,.29,'white');if(!bad){tag(.65,.9,.20);add('resto7-cahier',.9,.2,.1);}g.userData.correctionPartielle=true;
  }else if(k==='sans-terre'){
   const t=table();add('resto13-blender',0,t.h,0);P([[.1,t.h+.1,-.1],[.5,t.h+.02,0],[.7,t.h+.02,.2]],.012,'dark');B(.055,.04,.04,.70,t.h+.02,.23,'dark');for(const x of [.687,.713])R([x,t.h+.02,.25],[x,t.h+.02,.29],.004);if(!bad){tag(-.6,t.h,.20);add('resto4-consignation',.5,t.h,.0);}g.userData.classeAppareil='I, liaison de terre manquante selon récit';g.userData.correctionPartielle=true;
  }else if(k==='ventilateur'){
   const start=g.children.length;
   B(.30,.035,.30,0,.018,0,'dark');R([0,.03,0],[0,.5,0],.02);O(.20,.015,0,.69,0);for(let i=0;i<12;i++){const q=i*Math.PI/6;R([0,.69,0],[Math.cos(q)*.19,.69+Math.sin(q)*.19,0],.003);}for(let i=0;i<4;i++){const q=B(.06,.15,.02,Math.cos(i*Math.PI/2)*.07,.69+Math.sin(i*Math.PI/2)*.07,0,'blue');q.rotation.z=-i*Math.PI/2;}
   const fan=new T.Group();for(const part of g.children.slice(start))fan.add(part);fan.rotation.z=-1.05;g.add(fan);
   P([[0,.05,0],[.3,.02,.15],[.4,.02,.15]],.008,'dark');for(let i=0;i<3;i++)R([.4,.02,.15+i*.005],[.49,.02,.14+i*.016],.0018,'gold');if(!bad){add('sec-barriere',0,0,.55);tag(.5,.4,.1);}g.userData.correctionPartielle=true;
  }else if(k==='tapis'){
   add('resto1-tapis');if(bad){const edge=B(.18,.014,.8,.54,.07,0,'dark');edge.rotation.z=.55;}else{g.children[0].visible=false;B(1.2,.012,.8,0,.006,0,'dark');}g.userData.correctionPartielle=false;
  }else if(k==='escalier'){
   for(let i=0;i<5;i++)B(1.05,.20*(i+1),.29,0,.1*(i+1),-.58+i*.29,bad?'#455052':'#a9b5b4');for(const x of [-.55,.55]){for(const z of [-.65,.65])R([x,0,z],[x,z<0?1:1.8,z],.02);R([x,1,-.65],[x,1.8,.65],.025);}
   if(bad){add('sec-carton',0,.60,0);B(.8,.10,.03,0,1.7,-.7,'dark');}else{B(.8,.10,.03,0,1.7,-.7,'white');L('PASSAGE LIBRE',.80,.08,0,1.9,-.68);}g.userData.eclairageRepresente=bad?'sombre':'clair, sans mesure lux';
  }else if(k==='poubelle'){
   add(bad?'resto28-ordures-debordant':'resto3-conteneur-ordures');
  }else if(k==='rechaud-cartouche'||k==='bassine-friture'){
   const t=table();if(bad){if(k==='rechaud-cartouche'){B(.35,.09,.27,0,t.h+.05,0);Y(.06,.24,.25,t.h+.07,0,'blue').rotation.z=Math.PI/2;O(.07,.01,0,t.h+.11,0,'dark',true);}else{const pot=atelier();pot.lathe([[0,0],[.12,0],[.20,.12],[.19,.14],[.17,.12],[.12,.01],[0,.01]],'dark');pot.g.position.y=t.h+.05;g.add(pot.g);Y(.15,.008,0,t.h+.16,0,'gold');add('resto8-effet-flammes',0,t.h,0);}}
   else{add(k==='rechaud-cartouche'?'resto3-induction':'resto28-friteuse-zone',0,k==='rechaud-cartouche'?t.h:0,.70);tag(-.55,t.h,.2,'POSTE REORGANISE');}
  }else throw Error('Danger absent '+k);
 }else{
  const raw=creerMateriel(s);g.add(raw);
 }
 // Les petits objets fixes sont regroupés par matière ; kits et réemplois restent séparables.
 let output=centrer(composants.length===0&&!g.userData.planRequis?fusionner(g):g);output.name=s.id;output.userData={...g.userData,catalogueId:s.id,type:s.id,validation:'à valider par Brahim',composants:[...new Set(composants)]};
 output.traverse(o=>{if(o.isMesh&&o.geometry.type==='RoundedBoxGeometry')o.geometry=new T.BufferGeometry().copy(o.geometry);});
 return output;
}
export const creerRestaurant28=creerObjet28;
export function libererObjet28(g){g.removeFromParent();} // Le résolveur hôte possède ses ressources partagées.
