import * as T from 'three';import {LOCAUX_20} from './locaux-donnees.mjs';import {creerSol,creerTroncon,creerPorte} from '../batiment/index.mjs';import {BY_ID} from '../catalogue.mjs';import {makeEquipment} from '../models.mjs';import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';import {panneauTexte} from '../restaurant15/textes.mjs';
export {LOCAUX_20};
// Réemploi du bâtiment06 ; ces modules de pièce ne sont pas de nouveaux types d’équipement.
export function creerLocal20(id,{mursBas=false}={}){const s=LOCAUX_20.find(x=>x.id===id);if(!s)throw Error('Local20 inconnu');const [w,d]=s.dimensionsInterieures,g=new T.Group(),murs=[];
 const humide=['wc-personnel','wc-client','sas-clients','patisserie','passe','sanitaires','sanitaires-pmr','douche-personnel','legumerie','cuisine-chaude','cuisine-froide','plonge-batterie','plonge-vaisselle','entretien','buanderie','poubelles'].includes(id);
 const floor=creerSol(humide?'cuisine-resine-gorge':'gres-grand-format',w+.32,d+.32);g.add(floor);
 if(['terrasse','quai'].includes(id)){g.userData={localId:id,dimensionsInterieures:[...s.dimensionsInterieures],abaisser(){},ouvrir(){}};return g;}
 const add=(L,x,z,ang=0)=>{if(L<.08)return;const m=creerTroncon({longueur:L,faience:humide,gorge:humide,couleur:'#E6E7D9'});m.position.set(x,0,z);m.rotation.y=ang;g.add(m);murs.push(m);};
 add(w+.32,0,-d/2-.08);add(d,-w/2-.08,0,Math.PI/2);add(d,w/2+.08,0,Math.PI/2);
 const porte=creerPorte('reserve',1.0);porte.position.set(0,0,d/2+.08);g.add(porte);
 add((w-1)/2+.16,-(w+1)/4-.08,d/2+.08);add((w-1)/2+.16,(w+1)/4+.08,d/2+.08);
 const labels=panneauTexte(g,{w:Math.min(1.6,w*.6),h:.16,y:.05,z:d/2+.32,lignes:[s.nom.slice(0,40)]});labels.mesh.rotation.x=-Math.PI/2;
 g.userData={localId:id,dimensionsInterieures:[...s.dimensionsInterieures],abaisser(v){murs.forEach((m,i)=>m.userData.abaisser(v&&(v!=='coupe'||i>1)?1:0));porte.userData.abaisser?.(v?1:0);},ouvrir(v){porte.userData.ouvrir(v);}};g.userData.abaisser(mursBas);return g;}
export function creerPlancheMetier20(id){const s=LOCAUX_20.find(x=>x.id===id);if(!s)throw Error('Local20 inconnu');const g=new T.Group(),H=helpersNeutres(),references=[...s.reemplois,...s.nouveaux];let x=0,z=0,rowDepth=0;const maxWidth=12;
 // Galerie métrique de matériel, explicitement distincte d’une implantation dans la pièce.
 for(const rid of references){const m=BY_ID[rid];if(!m)throw Error(rid);if(x+m.size[0]>maxWidth){x=0;z+=rowDepth+.45;rowDepth=0;}const o=makeEquipment(m,H);o.position.set(x+m.size[0]/2,0,z+m.size[2]/2);g.add(o);x+=m.size[0]+.30;rowDepth=Math.max(rowDepth,m.size[2]);}
 const bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3());g.position.set(-c.x,-bb.min.y,-c.z);const root=new T.Group();root.add(g);root.userData.localId=id;return root;}
const THEMES={personnel:['Infos du personnel','Coordonnées à renseigner','Horaires et repos','Documents à consulter'],pms:['Plan de maîtrise sanitaire','Documents à renseigner','Procédures et contrôles','Aucun relevé inventé'],planning:['Planning du personnel','Semaine : à renseigner','Équipe et horaires','Exemple vierge']};
export function creerAffichage20(theme,H=helpersNeutres()){if(!Object.hasOwn(THEMES,theme))throw Error('Affichage inconnu');const g=makeEquipment({...BY_ID.notice},H),b=new T.Box3().setFromObject(g),sz=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());const text=panneauTexte(g,{w:sz.x*.90,h:sz.y*.84,x:c.x,y:c.y,z:b.max.z+.002,fond:'#EFF0E8',encre:'#253D43',lignes:THEMES[theme]});g.userData.ecrire=text.ecrire;g.userData.lireTexte=text.lire;return g;}
