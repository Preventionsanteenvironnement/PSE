import {creerMain} from './bibliotheque-vestiaire/mains.mjs';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/RoundedBoxGeometry.js';
import {creerModele} from './equipements-individuels-modeles.mjs';
import {EQUIPEMENTS_INDIVIDUELS} from './equipements-individuels.mjs';
import {tenueValide} from './personnages-core.mjs';
const BY_ID=Object.fromEntries(EQUIPEMENTS_INDIVIDUELS.map(s=>[s.id,s]));
export function creerPersonnage(sex='homme',raw={}){
 const outfit=tenueValide(raw),g=new T.Group();g.name='Personnage adulte · '+sex;g.userData={character:true,sex,outfit};
 const female=sex==='femme',width=female?.94:1,skin=new T.MeshStandardMaterial({color:outfit.skin,roughness:.7}),hair=new T.MeshStandardMaterial({color:outfit.hair,roughness:.9}),shirt=new T.MeshStandardMaterial({color:'#3c7271',roughness:.85}),pants=new T.MeshStandardMaterial({color:'#334555',roughness:.85}),rubber=new T.MeshStandardMaterial({color:'#29313b',roughness:.85}),white=new T.MeshStandardMaterial({color:'#faf7ef'}),eye=new T.MeshStandardMaterial({color:'#27313a'});
 function ell(w,h,d,x,y,z,m){let o=new T.Mesh(new T.SphereGeometry(1,28,20),m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
 function limb(a,b,r,m,r2=r){let va=new T.Vector3(...a),vb=new T.Vector3(...b),v=vb.clone().sub(va),o=new T.Mesh(new T.CylinderGeometry(r2,r,v.length(),20),m);o.position.copy(va).add(vb).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.add(o);ell(r,r,r,...a,m);ell(r2,r2,r2,...b,m);return o;}
 function fitted(id,size,position,rotation=[0,0,0],mirror=false){
  const spec=BY_ID[id];if(!spec)throw Error('Équipement absent '+id);const model=creerModele({...spec,family:spec.equipmentFamily,skinColor:outfit.skin});if(outfit.top&&spec.equipmentFamily==='trousers')model.traverse(o=>{if(o.userData.garmentPart==='waist')o.scale.z=.55;});
  const bounds=new T.Box3().setFromObject(model),s=bounds.getSize(new T.Vector3()),c=bounds.getCenter(new T.Vector3());model.position.sub(c);
  const scaled=new T.Group();scaled.add(model);scaled.scale.set(size[0]/s.x*(mirror?-1:1),size[1]/s.y,size[2]/s.z);
  const anchor=new T.Group();anchor.name=spec.name;anchor.userData.equipmentId=id;anchor.add(scaled);anchor.position.set(...position);anchor.rotation.set(...rotation);g.add(anchor);return anchor;
 }
 // Opaque everyday clothing always remains when professional items are removed.
 if(!outfit.top){const profile=[[.17,.97],[.18,1.04],[.17,1.16],[.21,1.34],[.195,1.4],[.08,1.445]].map(([r,y])=>new T.Vector2(r*width,y));const torso=new T.Mesh(new T.LatheGeometry(profile,32),shirt);torso.scale.z=.60;g.add(torso);for(const sign of [-1,1])limb([sign*.20*width,1.40,0],[sign*.34*width,1.02,0],.065,shirt,.055);}
 if(!outfit.bottoms){if(!outfit.top){const waist=new T.Mesh(new RoundedBoxGeometry(.33*width,.14,.19,2,.02),pants);waist.position.y=.95;g.add(waist);}for(const sign of [-1,1])limb([sign*.095,.91,0],[sign*.105,.15,0],.074,pants,.061);}
 limb([0,1.41,0],[0,1.52,0],.066,skin);
 if(!outfit.hands)for(const sign of [-1,1]){const hand=creerMain({skin:outfit.skin,nailsShort:outfit.nailsShort,nailPolish:outfit.nailPolish,jewelry:outfit.jewelry&&sign<0});hand.position.set(sign*.354*width,.935,.005);hand.scale.x=-sign;g.add(hand);if(outfit.jewelry&&sign>0){const a=new T.Mesh(new T.TorusGeometry(.03,.004,10,30),new T.MeshStandardMaterial({color:'#cfac51',metalness:.7,roughness:.3}));a.rotation.x=Math.PI/2;a.position.set(sign*.354*width,1.0,.005);g.add(a);}}
 if(!outfit.feet)for(const x of [-.105,.105]){ell(.07,.06,.135,x,.075,.045,rubber);}
 const headWidth=female?.122:.128;
 ell(headWidth,.172,.118,0,1.615,0,skin);ell(headWidth*.73,.071,.087,0,1.51,.005,skin);for(const sign of [-1,1])ell(.021,.036,.023,sign*.125,1.615,0,skin);
 // Face looks toward +Z: gentle adult expression, no caricature.
 for(const sign of [-1,1]){ell(.024,.011,.006,sign*.046,1.645,.107,white);ell(.009,.010,.007,sign*.046,1.645,.113,eye);ell(.0028,.003,.0015,sign*.046-.002,1.648,.120,white);let brow=ell(.027,.004,.005,sign*.046,1.674,.103,hair);brow.rotation.z=sign*-.09;}
 ell(.023,.035,.03,0,1.61,.116,skin);const smile=new T.CatmullRomCurve3([new T.Vector3(-.028,1.557,.109),new T.Vector3(0,1.552,.115),new T.Vector3(.028,1.557,.109)]);g.add(new T.Mesh(new T.TubeGeometry(smile,14,.0025,6,false),new T.MeshStandardMaterial({color:'#9b6158'})));
 const style=outfit.hairStyle==='auto'?(female?'attache':'court'):outfit.hairStyle;
 if(!outfit.head||style==='libre'){let cap=new T.Mesh(new T.SphereGeometry(1,28,16,0,Math.PI*2,0,Math.PI*.48),hair);cap.scale.set(headWidth*1.04,.13,.122);cap.position.set(0,1.66,0);g.add(cap);if(style==='attache'){ell(.11,.12,.035,0,1.62,-.09,hair);ell(.065,.065,.06,0,1.65,-.15,hair);}if(style==='libre'){ell(.12,.22,.04,0,1.54,-.10,hair);for(const sign of [-1,1]){const lock=ell(.035,.18,.035,sign*.12,1.52,.012,hair);lock.rotation.z=sign*.12;}}}

 if(outfit.top)fitted(outfit.top,[.84*width,.64,.235],[0,1.21,0]);
 if(outfit.bottoms)fitted(outfit.bottoms,[.37*width,.86,.23],[0,.54,0]);
 if(outfit.apron)fitted(outfit.apron,outfit.apron==='epi-tablier-taille'?[.67*width,.65,.16]:[.69*width,1.07,.14],outfit.apron==='epi-tablier-taille'?[0,.66,.15]:[0,1.0,.13]);
 if(outfit.neck)fitted(outfit.neck,[.24,.24,.21],[0,1.39,0]);
 if(outfit.feet)fitted(outfit.feet,[.42,outfit.feet==='epi-bottes'?.43:.19,.33],[0,outfit.feet==='epi-bottes'?.215:.095,.02]);
 if(outfit.head)fitted(outfit.head,[.285,outfit.head==='epi-toque'?.31:outfit.head==='epi-charlotte'?.19:.14,outfit.head==='epi-casquette-cuisine'?.36:.28],[0,outfit.head==='epi-toque'?1.85:1.765,outfit.head==='epi-casquette-cuisine'?.025:-.008]);
 if(outfit.hands)for(const sign of [-1,1])fitted(outfit.hands,[.12,outfit.hands==='epi-gant-chimique'?.27:.22,.068],[sign*.356*width,.9,.008],[0,0,Math.PI-sign*.18],sign<0);
 if(outfit.eyes)fitted(outfit.eyes,[.29,.085,.20],[0,1.645,.05]);
 if(outfit.face)fitted(outfit.face,[.34,.35,.30],[0,1.60,.07]);
 if(outfit.hearing)fitted(outfit.hearing,[.36,.30,.15],[0,1.71,-.012]);
 g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});return g;
}
