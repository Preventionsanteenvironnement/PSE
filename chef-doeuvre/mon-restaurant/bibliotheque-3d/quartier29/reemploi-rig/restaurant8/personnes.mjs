import {creerPersonneAnimee as rig2} from '../restaurant/animes.mjs';
import {ameliorerAdulte} from './apparence.mjs';
import {installerGestes,ACTIONS,atteindre} from './gestes.mjs';
import {T,mat,box,ell,cyl,rod,path,part,fusionner,DARK,WHITE,WOOD,NAVY,YELLOW} from './volumes.mjs';
export {ACTIONS};
export function creerPersonneAnimee(options={}){const p=rig2(options);ameliorerAdulte(p,p.userData.options,options.poste||'client');installerGestes(p);return p;}
const skins=['#efc9ab','#dba279','#a56d4e','#684634'],hairs=['#34251f','#795136','#c59b61','#b7b6af'];
export function optionsPersonne(i=0,more={}){return {role:'client',sex:i%2?'femme':'homme',skin:skins[i%4],hair:hairs[i%4],hairStyle:['court','attache','frise','long-attache','chauve'][i%5],finish:['green','blue','red','wood'][i%4],age:i%6===5?'age':'adulte',visage:i%3,barbe:i%7===2,lunettes:i%5===3,...more};}
function aideCanne(p,blanche=false){const hand=p.userData.attachments.mainDroite,g=part(hand,'canne');rod(g,[0,0,0],[.02,-.88,.22],.008,blanche?WHITE:WOOD);ell(g,.015,.022,.015,.02,-.90,.22,DARK);return g;}
function chienGuide(g){const d=part(g,'chien-guide',.53,0,.17),coat=mat('#c6a16c');ell(d,.16,.19,.32,0,.40,0,coat);ell(d,.115,.15,.13,0,.61,.27,coat);ell(d,.07,.07,.13,0,.57,.40,coat);ell(d,.04,.027,.02,0,.59,.51,DARK);for(const s of [-1,1]){ell(d,.025,.10,.045,s*.095,.60,.25,coat);ell(d,.008,.008,.006,s*.065,.65,.38,DARK);}const legs=[];for(const x of [-.10,.10])for(const z of [-.20,.20]){const l=part(d,'patte',x,.40,z);rod(l,[0,0,0],[0,-.30,0],.035,coat);ell(l,.04,.025,.07,0,-.32,.02,coat);legs.push(l);}path(d,[[0,.44,-.25],[0,.49,-.40],[0,.38,-.50]],.024,coat);for(const z of [-.05,.10])path(d,[[-.15,.42,z],[-.12,.59,z],[.12,.59,z],[.15,.42,z]],.014,NAVY);path(d,[[-.12,.57,0],[-.30,.88,-.02],[-.48,.91,-.02]],.012,NAVY);d.userData.jambes=legs;return d;}
function poussette(g){const p=part(g,'poussette',0,0,.82);for(const x of [-.27,.27]){rod(p,[x,.14,-.27],[x,1.02,-.35],.017);rod(p,[x,.14,.33],[x,.68,-.10],.017);for(const z of [-.27,.33])cyl(p,.085,.035,x,.09,z,DARK).rotation.z=Math.PI/2;}rod(p,[-.27,1.02,-.35],[.27,1.02,-.35],.019,DARK);box(p,.49,.05,.54,0,.51,0,NAVY);box(p,.49,.30,.055,0,.69,-.22,NAVY);const cap=ell(p,.26,.25,.24,0,.85,-.07,NAVY);cap.name='capote';const covered=ell(p,.18,.07,.22,0,.59,.05,mat('#ddd8bd'));covered.name='couverture-bebe';fusionner(p);return p;}
function bequilles(p){const a=[];for(const s of [-1,1]){const cr=part(p,'bequille',s*.27,0,.12);rod(cr,[0,.02,.08],[0,1.08,-.06],.014);rod(cr,[0,.82,-.02],[s*.08,.82,.02],.015,DARK);const cuff=cyl(cr,.055,.10,0,1.08,-.06,mat('#658292'));cuff.rotation.z=.15*s;ell(cr,.025,.025,.025,0,.025,.08,DARK);a.push(cr);}return a;}
export function creerPersonne8(s){
 if(['couple','collegues','aines','famille'].includes(s.poste)){
  const root=new T.Group(),n=s.poste==='collegues'?3:s.poste==='famille'?4:2,members=[];
  for(let i=0;i<n;i++){const child=s.poste==='famille'&&i>1,p=creerPersonneAnimee(optionsPersonne((s.variant||0)+i,{age:s.poste==='aines'?'age':'adulte'}));if(child){p.userData.rig.head.scale.setScalar(1.13);p.scale.setScalar(i===2?.68:.53);p.userData.options={...p.userData.options,age:'enfant-client-accompagne'};p.userData.clientAccompagne=true;p.name='Enfant client accompagné';}p.position.x=(i-(n-1)/2)*.70;root.add(p);members.push(p);}
  root.userData={character:true,animated:true,membres:members,actions:ACTIONS,poser(action='repos',seconds=0){for(const p of members){p.userData.accessoiresAutomatiques=root.userData.accessoiresAutomatiques!==false;p.userData.poser(p.userData.clientAccompagne&&ACTIONS.includes(action)&&!['repos','marcher','assis','manger','saluer','attendre'].includes(action)?'attendre':action,seconds);}root.userData.action=members[0].userData.action;root.userData.temps=members[0].userData.temps;return root;}};root.userData.poser('repos',0);return root;
 }
 const p=creerPersonneAnimee(optionsPersonne(s.variant||0,{role:s.kind==='metier'?'equipe':'client',tenue:s.tenue||'ville',poste:s.poste,toque:['chef','second','patissier'].includes(s.poste),fauteuil:s.poste==='fauteuil'}));
 if(s.poste==='canne-chien'){
  const cane=aideCanne(p,true),dog=chienGuide(p),old=p.userData.poser;
  p.userData.poser=(a,t)=>{old(a,t);const walk=p.userData.action==='marcher';cane.visible=['repos','marcher','attendre','parler','ecouter'].includes(p.userData.action);for(let i=0;i<dog.userData.jambes.length;i++)dog.userData.jambes[i].rotation.x=walk?.28*Math.sin(t*4+i%2*Math.PI):0;return p;};
 }
 if(s.poste==='poussette'){const pram=poussette(p);p.userData.poussette=pram;const old=p.userData.poser;p.userData.poser=(a,t)=>{old(a,t);if(['repos','marcher','attendre'].includes(p.userData.action)){for(let i=0;i<2;i++)atteindre(p.userData.rig.arms[i],new T.Vector3((i?1:-1)*.25,.09,.38));}return p;};}
 if(s.poste==='bequilles'){p.userData.bequilles=bequilles(p);}
 if(s.poste==='presse'){const watch=part(p.userData.attachments.mainGauche,'montre-client');box(watch,.036,.012,.03,0,.015,0,DARK);const old=p.userData.poser;p.userData.poser=(a,t)=>{old(a,t);if(p.userData.action==='attendre'){atteindre(p.userData.rig.arms[0],new T.Vector3(-.06,.25,.30));p.userData.rig.head.rotation.x=.18;}return p;};}
 if(s.poste==='allergenes'){const old=p.userData.poser;p.userData.poser=(a,t)=>{old(a,t);if(p.userData.action==='parler'){atteindre(p.userData.rig.arms[1],new T.Vector3(.13,.21,.33));p.userData.rig.arms[1].hand.rotation.z=.2*Math.sin(t*2);}return p;};p.userData.demande='Question sur les allergènes : consulter l’information réelle du plat, ne rien déduire du volume 3D.';}
 if(s.poste==='fauteuil'){
  // Target = world coordinates of the table's usable edge, local -Z points away.
  // The wheelchair and client remain a single group. Caller verifies clear space.
  p.userData.placerATable=(table,{bord=0,degagement=.20,angle=0}={})=>{
   if(!table?.isObject3D||![bord,degagement,angle].every(Number.isFinite)||degagement<0)throw Error('Table/placement invalide');
   table.updateWorldMatrix(true,false);const q=new T.Vector3(0,bord,.58+degagement).applyMatrix4(table.matrixWorld);if(p.parent){p.parent.updateWorldMatrix(true,false);p.parent.worldToLocal(q);}p.position.copy(q);const tableQ=table.getWorldQuaternion(new T.Quaternion()),parentQ=p.parent?p.parent.getWorldQuaternion(new T.Quaternion()):new T.Quaternion();p.quaternion.copy(parentQ.invert().multiply(tableQ)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI+angle));p.userData.tableCible=table.uuid;return p;
  };
 }
 p.userData.metier=s.kind==='metier';p.userData.tenuePoste=s.tenuePoste;p.userData.epiPoste=s.epiPoste;p.userData.poser('repos',0);return p;
}
