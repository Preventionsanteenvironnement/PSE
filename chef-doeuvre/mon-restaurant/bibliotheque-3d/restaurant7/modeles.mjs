import {T,box,cyl,rod,part,reuse,label,tray,paper,mat,batch,STEEL,WHITE,DARK,RED,BLUE,WOOD,GREEN,fit} from './commun.mjs';
import {boutique,local,chariotPlateau} from './locaux.mjs';
import {nonConformite,inspecteur,lampe,ecouvillon,tablette} from './inspection.mjs';
import {entretien} from './entretien.mjs';
export {NON_CONFORMITES} from './inspection.mjs';
function petits(s){const g=new T.Group();
 if(s.kind==='quai'){box(g,3.8,1.05,2.4,-.5,.525,-.4,mat('#ada999'));for(const x of [-1.6,.6])box(g,.24,.35,.15,x,.72,.88,DARK);const sh=new T.Shape();sh.moveTo(-1.6,0);sh.lineTo(1.6,0);sh.lineTo(-1.6,1.05);sh.closePath();const ramp=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.8,bevelEnabled:false}),mat('#acafa5'));ramp.rotation.y=Math.PI/2;ramp.position.set(1.1,0,0);g.add(ramp);for(const x of [-2.2,1.1])rod(g,[x,1.06,-1.45],[x,1.6,-1.45],.025);}
 else if(s.kind==='reception'){reuse(g,'table',-.7,0,0);reuse(g,'scale',-1.0,.94,0);reuse(g,'sec-sonde',-.1,.95,0);reuse(g,'resto5-bac-deconditionnement',-.3,.95,.20);reuse(g,'resto5-collecteur-cartons',1.0,0,0);reuse(g,'shelf',-1.0,0,-.55);paper(g,'FICHE DE RÉCEPTION',.3,.22,.35,.95,.25);label(g,'Réception — déconditionnement',2.4,.15,0,1.7,-.2);}
 else if(s.kind==='etiquette'){box(g,.16,.09,.006,0,.045,0,WHITE);label(g,s.text,.15,.07,0,.045,.0031);}
 else if(s.kind==='cahier'){box(g,.44,.014,.3,0,.007,0,BLUE);paper(g,'CAHIER DE TEMPÉRATURES',.42,.29,0,.015,0);}
 else if(s.kind==='enregistreur'){box(g,.18,.25,.07,0,.125,0,WHITE);label(g,'Enregistreur',.16,.045,0,.19,.036);label(g,'+3 °C',.14,.07,0,.105,.036);rod(g,[.06,0,0],[.06,-.12,0],.004,DARK);g.userData.mesureReelle=false;}
 else if(s.kind==='bacs'){for(let i=0;i<2;i++){tray(g,-.18+i*.36,0,0,.32,.42,.22,WHITE);box(g,.34,.025,.44,-.18+i*.36,.233,0,GREEN);}}
 else if(s.kind==='lampe')lampe(g);
 else if(s.kind==='ecouvillon')ecouvillon(g);
 else if(s.kind==='tablette')tablette(g);
 else throw Error('Petit objet inconnu '+s.kind);return batch(g);
}
export function volumeBrut(s){if(s.kind==='boutique')return boutique(s);if(s.kind==='local')return local(s);if(s.kind==='chariot-plateau')return chariotPlateau();if(s.kind==='inspecteur')return inspecteur();if(s.kind==='non-conformite')return nonConformite(s);if(s.packet>=4)return batch(entretien(s));return petits(s);}
function centrer(raw){const b=new T.Box3().setFromObject(raw),c=b.getCenter(new T.Vector3());const root=new T.Group();raw.position.sub(new T.Vector3(c.x,b.min.y,c.z));root.add(raw);return root;}
export function creerRestaurant7(s){const raw=volumeBrut(s),g=centrer(raw);g.name=s.name;Object.assign(g.userData,raw.userData,{catalogueId:s.id,placement:s.placement,defaultY:s.defaultY,finish:s.finish});if(raw.userData.entree)g.userData.entree={...raw.userData.entree,centre:raw.userData.entree.centre.map((v,i)=>v+raw.position.getComponent(i))};g.userData.etat7={...(raw.userData.corriger?{corrige:false}:{}),...(raw.userData.ouvrir?{ouverture:raw.userData.ouverture||0}:{}),...(raw.userData.vueInterieure?{interieur:false}:{}),...(raw.userData.ecarterLanieres?{lanieres:false}:{})};for(const [method,key]of [['corriger','corrige'],['ouvrir','ouverture'],['vueInterieure','interieur'],['ecarterLanieres','lanieres']])if(raw.userData[method])g.userData[method]=v=>{raw.userData[method](v);const value=method==='ouvrir'?raw.userData.ouverture:!!v;g.userData.etat7[key]=value;g.userData[key]=value;};return g;}
// All runtime shared resources are owned by this module; disposal of geometries is per instance.
// Keep shared material/texture caches for the scene lifetime. Do not dispose another instance's maps.
export function libererInstance7(g){const geometries=new Set();g.traverse(o=>{if(o.geometry)geometries.add(o.geometry);});geometries.forEach(q=>q.dispose());g.removeFromParent();}
