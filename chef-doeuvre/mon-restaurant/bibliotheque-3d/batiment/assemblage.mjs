import * as T from 'three';
import {creerSol,creerSiphonSol} from './sols.mjs';
import {creerTroncon} from './murs.mjs';
import {creerPorte} from './portes.mjs';
import {creerRue,creerBarriereTerrasse,creerEnseigne} from './exterieur.mjs';
/** Adaptateur facultatif sans économie ni import des données du jeu.
 * Données attendues : un objet de E.MODELES {id,pieces,murs} existant.
 * Ne crée aucune nouvelle ouverture. Le jeu reste maître des collisions et trajets.
 */
export function typeOuverture(nom){if(/livraison/i.test(nom))return 'livraison';if(/entrée/i.test(nom))return 'entree';if(/retour/i.test(nom))return 'retour-vaisselle';if(/passe/i.test(nom))return 'passe';if(/réserve/i.test(nom))return 'reserve';if(/plonge/i.test(nom))return 'plonge';return 'va-et-vient';}
export function creerBatimentModele(modele,{couleur='creme',terrasse=true,nom='Mon restaurant',rue=true,sols={},solsProfessionnels=false,deciderPorte=typeOuverture}={}) {
  if(!modele?.murs||!modele?.pieces)throw new TypeError('MODELE avec murs et pieces requis');
  const g=new T.Group();g.name=modele.nom||modele.id;const troncons=[],portes=[],solMeshes=[];
  const techniques=new Set(['cuisine','plonge']),solsEffectifs=new Map();
  for(const p of modele.pieces){if(p.achat&&!terrasse)continue;const id=sols[p.id]||(solsProfessionnels&&techniques.has(p.id)?(p.id==='cuisine'?'cuisine-resine-gorge':'cuisine-gres-antiderapant'):p.sol);
    solsEffectifs.set(p.id,id);const m=creerSol(id,p.x1-p.x0,p.z1-p.z0),x=(p.x0+p.x1)/2,z=(p.z0+p.z1)/2;m.position.set(x,.004,z);m.userData.origineUV(x,z);m.userData.piece=p.id;g.add(m);solMeshes.push(m);
    if(solsProfessionnels&&techniques.has(p.id)){const s=creerSiphonSol();s.position.set(x,.005,(p.z0+p.z1)/2);g.add(s);}
  }
  function piece(x,z){return modele.pieces.find(p=>!p.exterieur&&x>p.x0&&x<p.x1&&z>p.z0&&z<p.z1);}
  for(const m of modele.murs) {
    const horiz=Math.abs(m.a[1]-m.b[1])<1e-6;
    if(!horiz&&Math.abs(m.a[0]-m.b[0])>1e-6)throw new RangeError('Mur diagonal : adapter explicitement');
    const debut=horiz?m.a[0]:m.a[1],fin=horiz?m.b[0]:m.b[1];if(fin<=debut)throw new RangeError('Murs MODELES attendus dans le sens croissant');
    const coups=[...(m.portes||[]).map(([a,b,nom])=>({a,b,nom,type:'porte'})),...(m.vitres||[]).map(([a,b])=>({a,b,type:'vitre'}))].sort((a,b)=>a.a-b.a);
    const parts=[];let t=debut;for(const c of coups){if(c.a<t||c.b>fin||c.b<=c.a)throw new RangeError(`Ouvertures chevauchantes : ${m.id}`);if(c.a>t)parts.push({a:t,b:c.a,type:'plein'});parts.push(c);t=c.b;}if(t<fin)parts.push({a:t,b:fin,type:'plein'});
    for(const p of parts){
      let a=p.a,b=p.b;
      // Joints d'angle aboutés : horizontaux extérieurs prolongés de 8 cm,
      // verticaux arrêtés à la face intérieure. Pas de doubles arases coplanaires.
      if(m.ext&&p.type!=='porte'){if(a===debut)a+=horiz?-.08:.08;if(b===fin)b+=horiz?.08:-.08;}
      const mid=(a+b)/2,x=horiz?mid:m.a[0],z=horiz?m.a[1]:mid;
      const faces=[1,-1].filter(s=>{const n=piece(x+(horiz?0:s*.12),z+(horiz?s*.12:0));return techniques.has(n?.id);});
      const solParFace={},facesGorge=[1,-1].filter(s=>{const n=piece(x+(horiz?0:s*.12),z+(horiz?s*.12:0)),id=solsEffectifs.get(n?.id);solParFace[s]=id;return id==='cuisine-resine-gorge'||(solsProfessionnels&&techniques.has(n?.id));});
      let obj;
      if(p.type==='porte'){
        obj=creerPorte(deciderPorte(p.nom,m),p.b-p.a,{couleur});portes.push({g:obj,mur:m.id,nom:p.nom,ext:!!m.ext,centre:[x,z],normale:horiz?[0,Math.sign(z)]:[Math.sign(x),0]});
      }else{
        obj=creerTroncon({longueur:b-a,type:p.type,couleur,faience:faces.length>0,facesFaience:faces,gorge:facesGorge.length>0,facesGorge,solGorge:solParFace});
        troncons.push({g:obj,mur:m.id,ext:!!m.ext,centre:[x,z],normale:horiz?[0,Math.sign(z)]:[Math.sign(x),0]});
      }
      obj.position.set(x,0,z);if(!horiz)obj.rotation.y=Math.PI/2;g.add(obj);
    }
  }
  const ter=modele.pieces.find(p=>p.id==='terrasse');
  if(terrasse&&ter)g.add(creerBarriereTerrasse(ter.x0,ter.x1,ter.z0,ter.z1,1.4));
  if(rue)g.add(creerRue({finTerrasseZ:ter?.z1??8.6}));
  const enseigne=creerEnseigne(nom);enseigne.position.set(-3.6,0,(ter?.z1??8.6)+.8);g.add(enseigne);
  function abaisserMurs(k=0,camera=null){for(const t of [...troncons,...portes]){
    const devant=camera&&t.ext?(camera.x-t.centre[0])*t.normale[0]+(camera.z-t.centre[1])*t.normale[1]>0:true;
    t.g.userData.abaisser(devant?k:0);
  }return g;}
  g.userData={modele:modele.id,troncons,portes,sols:solMeshes,enseigne,abaisserMurs,peindre(c){[...troncons,...portes].forEach(t=>t.g.userData.peindre(c));return g;},ouverturesSansPassage:portes.filter(t=>t.g.userData.guichet).map(t=>({mur:t.mur,nom:t.nom}))};return g;
}
