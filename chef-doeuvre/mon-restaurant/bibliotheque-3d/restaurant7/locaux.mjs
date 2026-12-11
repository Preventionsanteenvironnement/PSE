import {T,mat,box,rod,part,reuse,label,mesh,CLEAR,STEEL,WHITE,DARK,WOOD,GREEN,RED,BLUE,grille,shelf,batch} from './commun.mjs';
import {creerPersonneAnimee} from '../restaurant/animes.mjs';
const clamp=k=>Number.isFinite(k)?Math.max(0,Math.min(1,k)):0;
export function boutique(s){const g=new T.Group(),stat=part(g,'bâtiment-et-comptoir'),[w,h,d]=s.shop>=6?[6,3.2,5.6]:[4,3.2,4.8],large=s.shop>=6,paint=mat(['#749954','#bf8259','#9d5a50','#568fa4','#d9bc72','#7c9a83','#687c91','#956c52'][s.shop]);
 box(stat,w,.08,d,0,.04,0,mat('#c5bdae'));if(s.shop!==7)for(const x of [-w/2+.065,w/2-.065])box(stat,.13,2.95,d,x,1.55,0,WHITE);if(s.shop!==7)box(stat,w,2.95,.13,0,1.55,-d/2+.065,WHITE);
 const roof=part(g,'toiture');box(roof,w+.1,.16,d+.15,0,3.05,0,paint);const frontZ=d/2-.07;
 // A real 1.10 m doorway, no solid facade behind it. Window and wall are separate.
 if(s.shop!==7)box(stat,w-1.36,.74,.12,-.58,.45,frontZ,paint);box(stat,w-1.36,.1,.12,-.58,2.24,frontZ,paint);for(const x of [-w/2+.13,w/2-1.29])box(stat,.1,1.35,.1,x,1.55,frontZ,paint);
 if(s.shop!==7)box(stat,w-1.46,1.28,.018,-.58,1.55,frontZ,CLEAR);box(stat,.12,2.3,.16,w/2-.06,1.23,frontZ,paint);box(stat,w,.30,.17,0,2.85,frontZ,paint);label(stat,s.enseigne,w-.35,.20,0,2.85,frontZ+.092);
 const door=part(g,'porte-vitrée',w/2-1.22,.08,frontZ+.06);box(door,1.1,2.2,.018,.55,1.1,0,CLEAR);for(const x of [0,1.1])box(door,.04,2.2,.045,x,1.1,0,paint);for(const y of [.02,2.18])box(door,1.1,.04,.045,.55,y,0,paint);rod(door,[.96,.85,.05],[.96,1.15,.05],.015,STEEL);
 // Reuse the earlier awning and display as structural parts of this equipped store.
 const awning=reuse(stat,'resto1-store',-.3,2.58,d/2+.45);awning.scale.set((w-1.2)/3,.65,.5);
 const stockIds=[['resto3-cagette-tomates','resto3-cagette-salades','resto3-cagette-carottes'],['resto2-pains','resto3-viennoiseries','resto3-desserts-bacs'],['resto2-viande-filmee','resto5-jambon-tranches'],['resto2-poissons-glace'],['resto2-fromages','resto2-laitiers'],['resto2-conserves','resto2-farine','resto2-huile-bouteilles'],['resto3-palette-chargee','resto3-etagere-denrees'],['resto3-cagette-pommes','resto2-pains','resto2-fromages']][s.shop];
 const counter=reuse(stat,s.shop===0||s.shop===7?'resto1-etal':'resto1-accueil',large?-1.1:-.65,0,.55);counter.scale.x=large?1.5:1.35;
 for(let i=0;i<stockIds.length;i++)reuse(stat,stockIds[i],-.95+i*.62,large?.18:1.13,.6);
 if(large){reuse(stat,'resto1-gondole',1.45,0,-.8);reuse(stat,'resto3-etagere-denrees',-1.7,0,-1.7);reuse(stat,'resto1-etal',.6,0,-1.7);if(s.shop===6){const cart=chariotPlateau();cart.position.set(1.7,0,1.25);stat.add(cart);}}
 const vendor=creerPersonneAnimee({role:'equipe',tenue:s.shop===5||s.shop===6?'service':s.shop===3?'plonge':'cuisine',sex:s.shop%2?'homme':'femme',skin:['#a56d4e','#dba279','#684634','#efc9ab'][s.shop%4],hairStyle:'attache',finish:['green','white','red','blue','yellow','green','blue','white'][s.shop]});vendor.position.set(-.6,.08,-.32);vendor.rotation.y=.10;g.add(vendor);
 // Name makes this an adult professional role; no costume implies an official qualification.
 vendor.userData.metier=['primeur','boulanger-pâtissier','boucher-charcutier','poissonnier','crémier-fromager','épicier','grossiste','commerçant du marché'][s.shop];
 if(s.shop===7){for(const x of [-2.7,2.7])for(const z of [-2.4,2.4])box(stat,.11,2.85,.11,x,1.45,z,paint);}
 const merged=batch(stat);g.remove(stat);g.add(merged);g.userData.ouvrir=k=>{const t=clamp(k);door.rotation.y=-t*1.75;g.userData.ouverture=t;};g.userData.vueInterieure=oui=>{roof.visible=!oui;};const vendorLow=batch(vendor);g.remove(vendor);g.add(vendorLow);g.userData.vendeur=vendorLow;g.userData.metier=vendor.userData.metier;g.userData.ouvrir(1);return g;
}
export function chariotPlateau(){const g=new T.Group();box(g,.62,.06,1.06,0,.16,0,BLUE);for(const x of [-.25,.25])for(const z of [-.43,.43]){const wheel=mesh(g,new T.CylinderGeometry(.075,.075,.035,12),DARK);wheel.rotation.z=Math.PI/2;wheel.position.set(x,.075,z);}for(const x of [-.25,.25])rod(g,[x,.19,-.45],[x,.93,-.45],.018);rod(g,[-.25,.93,-.45],[.25,.93,-.45],.022,DARK);return batch(g);}
function isotherme(parent){const pivot=part(parent,'porte-isotherme',-.55,.06,1.63),sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(1.10,0);sh.lineTo(1.10,2.22);sh.lineTo(0,2.22);sh.closePath();const hole=new T.Path();hole.absarc(.55,1.48,.17,0,Math.PI*2,true);sh.holes.push(hole);const panel=mesh(pivot,new T.ExtrudeGeometry(sh,{depth:.085,bevelEnabled:false,curveSegments:16}),WHITE);panel.position.z=-.04;
 const porthole=mesh(pivot,new T.CircleGeometry(.17,24),CLEAR);porthole.position.set(.55,1.48,.007);const ring=mesh(pivot,new T.TorusGeometry(.181,.014,6,24),STEEL);ring.position.set(.55,1.48,.008);rod(pivot,[.95,.8,.10],[.95,1.2,.10],.026,STEEL);box(pivot,.18,.07,.07,.9,1.0,-.09,GREEN);return pivot;}
export function local(s){const g=new T.Group(),stat=part(g,'local-inox'),cold=['positif','negatif'].includes(s.mode),w=3.4,d=3.2;
 box(stat,w,.06,d,0,.03,0,mat('#afb9b5'));for(const x of [-1.65,1.65])box(stat,.1,2.6,d,x,1.36,0,cold?WHITE:mat('#d7dbc9'));box(stat,w,2.6,.1,0,1.36,-1.55,WHITE);
 // Front wall has an actual 1.10 m wide floor-level opening.
 for(const x of [-1.125,1.125])box(stat,1.15,2.6,.1,x,1.36,1.55,WHITE);box(stat,1.1,.38,.1,0,2.47,1.55,WHITE);
 const roof=part(g,'toiture');box(roof,w,.10,d,0,2.66,0,WHITE);const door=isotherme(g);
 const strips=part(g,'rideau-à-lanières',0,.06,1.50);if(cold)for(let i=0;i<8;i++){const strip=box(strips,.155,2.12,.008,-.49+i*.14,1.06,0,CLEAR);strip.name='lanière-'+i;}
 const title=cold?s.mode==='positif'?'CHAMBRE FROIDE +':'CHAMBRE FROIDE −':s.mode==='sec'?'RÉSERVE SÈCHE':'LOCAL DÉCHETS';label(stat,title,1.05,.17,0,2.48,1.61);
 if(s.mode!=='sec'){box(stat,.38,.22,.07,1.05,1.85,1.65,DARK);label(stat,s.mode==='negatif'?'−18 °C':'+3 °C',.33,.16,1.05,1.85,1.69);box(stat,.62,.42,.3,.85,2.40,-1.3,STEEL);for(let i=0;i<5;i++)box(stat,.47,.02,.02,.85,2.27+i*.05,-1.14,DARK);}
 if(s.mode==='dechets'){for(const [i,id]of ['resto3-conteneur-biodechets','resto3-conteneur-ordures'].entries())reuse(stat,id,-.8+i*1.5,0,-.7);}else{
  const left=shelf(stat,-1.15,-.4,.65,1.7,false);const back=shelf(stat,.4,-1.15,1.45,.5,false,.15);
  if(s.mode==='sec'){reuse(stat,'resto3-sacs-riz-sucre',.36,.15,-1.15);for(const x of [-1.15,-.8]){box(stat,.3,.22,.35,x,.785,-.75,WHITE);box(stat,.32,.025,.37,x,.908,-.75,GREEN);}}
  else for(const y of [.69,1.19]){reuse(stat,'resto5-gn-carotte',-.95,y,-.4);reuse(stat,'resto5-gn-salade',.3,y,-1.15);}
 }
 if(cold)grille(stat,1.6,2.6,.061);
 const merged=batch(stat);g.remove(stat);g.add(merged);
 g.userData.ouvrir=k=>{const t=clamp(k);door.rotation.y=-t*1.92;g.userData.ouverture=t;};g.userData.ecarterLanieres=oui=>{strips.children.forEach((p,i)=>{p.rotation.z=oui?(i<4?-.5:.5):0;});};g.userData.vueInterieure=oui=>{roof.visible=!oui;};g.userData.entree={largeur:1.1,hauteur:2.22,centre:[0,.06,1.55],versInterieur:[0,0,-1]};g.userData.temperatureFictive=true;g.userData.premiereTablette=s.mode==='sec'?.15:null;g.userData.ouvrir(0);return g;
}
