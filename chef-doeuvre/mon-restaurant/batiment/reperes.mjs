import * as T from 'three';
import {dimension,materiau,boite,fusionner} from './commun.mjs';
const mat=c=>materiau(c,{roughness:.75,emissive:c,emissiveIntensity:.5,transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
/** Repère horizontal : X=largeur, Z=profondeur, Y≈0,018 m. Ne pas tourner sur X.
 * taille() accepte une taille réelle, sans grossissement arbitraire.
 */
export function creerMarquePose(){
  const g=new T.Group();g.name='Empreinte de pose';const contours=new T.Group(),tint=new T.Mesh(new T.PlaneGeometry(1,1),mat('#3b9c68'));tint.rotation.x=-Math.PI/2;tint.position.y=.009;tint.material=tint.material.clone();tint.material.userData.partage=false;tint.material.opacity=.10;g.add(tint,contours);
  const coin=new T.Group();contours.add(coin);
  function taille(l,p){dimension(l,'largeur',.05,50);dimension(p,'profondeur',.05,50);coin.clear();const d=Math.min(.22,l*.27,p*.27),ep=.016;
    for(const x of [-1,1])for(const z of [-1,1]){
      boite(coin,d,.006,ep,x*(l-d)/2,.016,z*(p-ep)/2,mat('#2c9b65'));
      boite(coin,ep,.006,d,x*(l-ep)/2,.016,z*(p-d)/2,mat('#2c9b65'));
    }
    // Le repère négatif a aussi un symbole X, pour ne pas dépendre de la couleur.
    if(g.userData.croix)g.remove(g.userData.croix);const croix=new T.Group();
    for(const a of [-1,1]){const m=boite(croix,Math.min(l,p)*.2,.005,.014,0,.017,0,mat('#c7423c'));m.rotation.y=a*Math.PI/4;}
    g.add(croix);g.userData.croix=croix;tint.scale.set(l,p,1);g.userData.largeur=l;g.userData.profondeur=p;etat(g.userData.libre??true);
    g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=false;o.renderOrder=10;o.raycast=()=>{};}});return g;
  }
  function etat(ok){g.userData.libre=!!ok;const color=ok?'#2c9b65':'#c7423c';coin.traverse(o=>{if(o.isMesh){o.material=mat(color);o.castShadow=false;}});tint.material.color.set(color);tint.material.emissive.set(color);if(g.userData.croix)g.userData.croix.visible=!ok;return g;}
  g.userData={etat,taille,libre:true};taille(1,1);g.renderOrder=10;g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=false;o.renderOrder=10;o.raycast=()=>{};}});return g;
}
export function creerCadreSelection(largeur=1,profondeur=1){const g=creerMarquePose();g.name='Cadre de sélection';const tailleBase=g.userData.taille,etatBase=g.userData.etat;g.children[0].visible=false;g.userData.etat=()=>{etatBase(true);g.traverse(o=>{if(o.isMesh&&o!==g.children[0])o.material=mat('#d7a646');});return g;};g.userData.taille=(l,p)=>{tailleBase(l,p);g.userData.etat();return g;};g.userData.taille(largeur,profondeur);return g;}
export function creerAnneauDanger(rayon=.42){dimension(rayon,'rayon',.12,3);const g=new T.Group();g.name='Anneau de danger';
  const ring=new T.Mesh(new T.RingGeometry(rayon-.018,rayon,40),mat('#d43c36'));ring.rotation.x=-Math.PI/2;ring.position.y=.02;ring.renderOrder=11;g.add(ring);
  // Repère fixe sans clignotement : aucune horloge ou animation autonome.
  const signe=new T.Group();boite(signe,.025,.005,.13,0,.023,-rayon+.09,mat('#d43c36'));boite(signe,.028,.005,.028,0,.023,-rayon+.19,mat('#d43c36'));g.add(signe);
  g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=false;o.raycast=()=>{};o.renderOrder=11;}});g.userData={rayon};return g;}
