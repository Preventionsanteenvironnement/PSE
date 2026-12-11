import * as T from 'three';
import {HAUTEUR_MUR,HAUTEUR_BASSE,dimension,borner,materiau,boite,cadre,verre,parement} from './commun.mjs';
import {materiauSol,creerPlintheGorge} from './sols.mjs';
export const PEINTURES_BATIMENT=Object.freeze([
 ['creme','#efe7d6'],['blanc','#f7f6f2'],['sauge','#b9c9b0'],['ciel','#bcd3e3'],['lavande','#cbbfe0'],['violet','#815b80'],['abricot','#f2c39a'],['terracotta','#d88563'],['jaune','#f3d77a'],['ardoise','#6e7a82'],
].map(([id,c])=>Object.freeze({id,c})));
export const couleurMur=c=>PEINTURES_BATIMENT.find(p=>p.id===c)?.c||c||'#efe7d6';
let faienceMat;
function faience(){if(!faienceMat){faienceMat=materiauSol('carrelage-blanc').clone();faienceMat.roughness=.38;faienceMat.roughnessMap=null;faienceMat.userData.partage=true;}return faienceMat;}
/** Axe local X, centre X/Z=0, extrémités ±longueur/2, enveloppe porteuse 0,16 m.
 * faience=true : parement de 0,12 à 2 m (choix de représentation, pas seuil réglementaire).
 * facesFaience et facesGorge : [+1,-1] par défaut ; +1 = côté +Z du tronçon.
 * Pour changer une seule face : facesFaience:[-1]. Les gorges s'arrêtent aux ouvertures.
 */
export function creerTroncon({longueur,type='plein',faience:avecFaience=false,couleur='#efe7d6',gorge=false,solGorge='cuisine-resine-gorge',facesFaience=[1,-1],facesGorge=[1,-1]}={}) {
  dimension(longueur,'longueur',.08,100);if(!['plein','vitre'].includes(type))throw new RangeError(`Tronçon inconnu : ${type}`);
  const g=new T.Group();g.name=`Mur ${type}`;const structure=new T.Group(),haut=new T.Group(),mobile=new T.Group();g.add(structure,haut,mobile);
  const paintables=[],peint=materiau(couleurMur(couleur),{roughness:.88});
  const bas=boite(structure,longueur,1,.16,0,.5,0,peint,'Corps du mur');paintables.push(bas);
  const cap=boite(structure,longueur,.012,.16,0,0,0,materiau('#c5c6ba'),'Arase de coupe');
  const zfaces=[1,-1],decor=[];
  for(const s of zfaces){
    if(gorge&&facesGorge.includes(s)){
      const m=creerPlintheGorge(longueur,typeof solGorge==='string'?solGorge:solGorge[s]||'cuisine-resine-gorge');m.position.z=s*.08;m.rotation.y=s<0?Math.PI:0;structure.add(m);
    }else boite(structure,longueur,.09,.009,0,.045,s*.084,materiau('#b8b7ac',{roughness:.5}),'Plinthe 90 mm');
    if(avecFaience&&facesFaience.includes(s)) {
      const m=parement(structure,longueur,1,s*.081,faience(),.12);
      // carreaux 20 cm, joints à fleur visuellement ; densité indépendante du tronçon.
      const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2.5,uv.getY(i)*2.5);
      decor.push(m);
    }
  }
  if(type==='vitre') {
    // Allège 0,90 ; baie 0,90..2,28 ; imposte 2,28..2,60.
    const imposte=boite(haut,longueur,.32,.16,0,2.44,0,peint,'Imposte');paintables.push(imposte);
    for(const y of [.923,2.257])boite(haut,longueur,.046,.16,0,y,0,cadre(),'Traverse de baie');
    for(const x of [-longueur/2+.022,longueur/2-.022])boite(haut,.044,1.38,.16,x,1.59,0,cadre(),'Montant de baie');
    const n=Math.max(1,Math.ceil(longueur/1.35)),pas=(longueur-.044)/n;
    for(let i=0;i<n;i++) {
      boite(haut,pas-.026,1.29,.018,-longueur/2+.022+pas*(i+.5),1.59,0,verre(),'Vitrage');
      if(i)boite(haut,.026,1.38,.12,-longueur/2+.022+pas*i,1.59,0,cadre(),'Petit bois');
    }
    boite(haut,longueur+.012,.025,.195,0,.89,0,materiau('#b2b5ae',{roughness:.38}),'Appui de baie');
  }
  function abaisser(k){k=borner(k);const h=(type==='plein'?HAUTEUR_MUR:.9)*(1-k)+HAUTEUR_BASSE*k;
    bas.scale.y=h;bas.position.y=h/2;cap.position.y=h-.006;
    haut.visible=k<.001;
    for(const m of decor){const fh=Math.max(.001,Math.min(2,h-.012)-.12);m.scale.y=fh;m.position.y=.12+fh/2;
      const uv=m.geometry.attributes.uv,pos=m.geometry.attributes.position;
      for(let i=0;i<uv.count;i++)uv.setY(i,((pos.getY(i)+.5)*fh+.12)*1.25);uv.needsUpdate=true;
    }
    g.userData.k=k;g.userData.hauteur=h;return g;
  }
  function peindre(c){const mat=materiau(couleurMur(c),{roughness:.88});paintables.forEach(m=>m.material=mat);g.userData.couleur=couleurMur(c);return g;}
  g.userData={longueur,type,epaisseur:.16,faience:avecFaience,gorge,hauteurFaience:2,abaisser,peindre};peindre(couleur);abaisser(0);return g;
}
