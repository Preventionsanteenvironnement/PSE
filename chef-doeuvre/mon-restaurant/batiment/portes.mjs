import * as T from 'three';
import {dimension,borner,materiau,metal,cadre,verre,boite,cylindre,tige,fusionner} from './commun.mjs';
import {couleurMur} from './murs.mjs';
export const PORTES_BATIMENT=Object.freeze([
 {id:'entree',nom:'Porte d’entrée vitrée',largeur:1.6},
 {id:'livraison',nom:'Porte de livraison',largeur:1},
 {id:'va-et-vient',nom:'Porte va-et-vient à hublot',largeur:1},
 {id:'reserve',nom:'Porte de réserve',largeur:1},
 {id:'plonge',nom:'Porte de plonge à hublot',largeur:1},
 {id:'passe',nom:'Passe-plat — passe de la cuisine',largeur:1.2},
 {id:'retour-vaisselle',nom:'Guichet de retour de vaisselle',largeur:1},
].map(Object.freeze));
function hublot(g,x,y,r) {
  // Le panneau est vraiment percé, pas un disque opaque posé dessus.
  const rim=new T.Mesh(new T.TorusGeometry(r,.018,6,24),metal());rim.position.set(x,y,.031);g.add(rim);
  const back=rim.clone();back.position.z=-.031;g.add(back);
  const v=cylindre(g,r-.014,.012,x,y,0,verre(),'Hublot transparent');v.rotation.x=Math.PI/2;
}
function panneauPerce(g,w,h,r,mat) {
  const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath();
  const hole=new T.Path();hole.absarc(0,1.53,r,0,Math.PI*2,true);s.holes.push(hole);
  const geo=new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false,curveSegments:18});geo.translate(0,0,-.02);
  const m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;g.add(m);
}
/** Largeur = largeur totale de l'ouverture brute, jambages compris.
 * Axe X, mur Z=0, face +Z ; rotation.y=PI/2 pour un mur parallèle Z.
 * Les passe/retour sont des guichets, PAS des portes de circulation.
 */
export function creerPorte(type,largeur,options={}) {
  if(!PORTES_BATIMENT.some(p=>p.id===type))throw new RangeError(`Porte inconnue : ${type}`);
  dimension(largeur,'largeur ouverture',.6,4);const g=new T.Group();g.name=PORTES_BATIMENT.find(p=>p.id===type).nom;
  const fixe=new T.Group(),ouvrants=new T.Group();g.add(fixe,ouvrants);const paintables=[];
  const peint=materiau(couleurMur(options.couleur));
  const guichet=['passe','retour-vaisselle'].includes(type),h=guichet?2.16:2.2;
  const imposte=boite(fixe,largeur,2.6-h,.16,0,h+(2.6-h)/2,0,peint,'Linteau');paintables.push(imposte);
  const baseGuichet=guichet?(type==='passe'?1.05:.95):0;
  for(const x of [-largeur/2+.025,largeur/2-.025])boite(fixe,.05,h-baseGuichet,.176,x,(h+baseGuichet)/2,0,cadre(),'Huisserie');
  boite(fixe,largeur,.05,.176,0,h-.025,0,cadre(),'Traverse haute');
  const pivots=[];
  if(guichet) {
    const bas=boite(fixe,largeur,baseGuichet,.16,0,baseGuichet/2,0,peint,'Allège de guichet');paintables.push(bas);
    boite(fixe,largeur+.08,.045,type==='passe'?.55:.66,0,baseGuichet+.0225,0,metal(),'Tablette inox');
    // Glissière et volet roulant relevé en trois lames : ouverture centrale réellement libre.
    for(let i=0;i<3;i++)boite(fixe,largeur-.1,.045,.045,0,h-.07-i*.047,-.045,metal(),'Volet relevé');
    boite(fixe,largeur,.09,.01,0,.045,.085,materiau('#aab0a7'),'Plinthe');
  } else {
    const double=type==='entree'||(type==='va-et-vient'&&largeur>=1.3),n=double?2:1,leaf=(largeur-.11)/n;
    for(let i=0;i<n;i++){
      const pivot=new T.Group(),hinge=double?(i===0?-1:1):-1;
      pivot.position.x=double?hinge*(largeur/2-.052):-(largeur/2-.052);ouvrants.add(pivot);
      const content=new T.Group();content.position.x=-hinge*leaf/2;pivot.add(content);
      const surface=type==='reserve'?materiau('#ad8056',{roughness:.52}):type==='livraison'?materiau('#879793',{metalness:.3,roughness:.5}):materiau('#d1dcd6',{roughness:.38});
      if(type==='entree') {
        for(const x of [-leaf/2+.025,leaf/2-.025])boite(content,.05,h-.065,.055,x,(h-.065)/2,0,cadre());
        for(const [y,hh]of [[.17,.30],[h-.085,.06]])boite(content,leaf,hh,.055,0,y,0,cadre());
        boite(content,leaf-.1,h-.47,.016,0,(h+.21)/2,0,verre(),'Vantail vitré');
        for(const z of [-.055,.055])tige(content,[hinge*(leaf/2-.14),.87,z],[hinge*(leaf/2-.14),1.38,z],.013,metal());
      } else {
        const perc=type==='va-et-vient'||type==='plonge';
        if(perc){panneauPerce(content,leaf,h-.07,.155,surface);hublot(content,0,1.53,.155);}
        else boite(content,leaf,h-.07,.04,0,(h-.07)/2,0,surface,'Vantail plein');
        for(const z of [-.027,.027])boite(content,leaf-.045,.36,.009,0,.24,z,metal(),'Plaque de protection basse');
        for(const z of [-.031,.031]){
          if(perc)boite(content,.10,.40,.008,hinge*(leaf/2-.15),1.02,z,metal(),'Plaque de poussée');
          else tige(content,[hinge*(leaf/2-.18),1.04,z],[hinge*(leaf/2-.06),1.04,z],.011,metal());
        }
        if(type==='livraison')for(let j=0;j<4;j++)boite(content,leaf-.12,.012,.005,0,.73+j*.06,.023,materiau('#586b69'),'Nervure');
      }
      fusionner(content);pivots.push({pivot,hinge});
    }
  }
  // Les guichets bas se réduisent sans laisser de tablette/linteau suspendu.
  const coupe=new T.Group();g.add(coupe);const b=boite(coupe,largeur,.35,.16,0,.175,0,peint,'Allège basse de coupe');paintables.push(b);coupe.visible=false;
  function abaisser(k){k=borner(k);const low=k>.001;fixe.visible=!low;ouvrants.visible=!low;coupe.visible=guichet&&low;g.userData.k=k;return g;}
  function ouvrir(k){k=borner(k);for(const {pivot,hinge} of pivots)pivot.rotation.y=hinge*k*Math.PI*.48;g.userData.ouverture=k;return g;}
  function peindre(c){paintables.forEach(m=>m.material=materiau(couleurMur(c)));return g;}
  fusionner(fixe); // Les surfaces peintes du fixe fusionné se mettent à jour par matériau ci-dessous.
  const ancienPeint=peint;
  g.userData={type,largeur,hauteur:2.6,seuil:baseGuichet,guichet,abaisser,ouvrir,ouverture:0,peindre(c){const m=materiau(couleurMur(c));fixe.traverse(o=>{if(o.isMesh&&o.material===g.userData.matPeint)o.material=m;});b.material=m;g.userData.matPeint=m;return g;},matPeint:ancienPeint};return g;
}
