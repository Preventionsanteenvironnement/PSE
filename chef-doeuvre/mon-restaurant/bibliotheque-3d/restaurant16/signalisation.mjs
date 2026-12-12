import * as T from 'three';
import {atelier,fusionner} from '../restaurant14/commun.mjs';
import {PICTOGRAMMES_INRS} from './pictogrammes.mjs';
const pixels=new Map();
function textureINRS(id){const p=PICTOGRAMMES_INRS[id];if(!pixels.has(id)){const a=atob(p.rle),data=new Uint8Array(p.w*p.h*4);let off=0;for(let i=0;i<a.length;i+=4)for(let n=0;n<a.charCodeAt(i);n++){data.set([a.charCodeAt(i+1),a.charCodeAt(i+2),a.charCodeAt(i+3),255],off);off+=4;}pixels.set(id,data);}const t=new T.DataTexture(pixels.get(id),p.w,p.h);t.flipY=true;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t;}
function signalINRS(s,width){
 const g=new T.Group(),exit=s.symbole.startsWith('sortie-'),ids=exit?[s.symbole,'fleche-'+s.symbole.split('-')[1]]:[s.symbole],unit=width/ids.length;
 ids.forEach((id,i)=>{const p=PICTOGRAMMES_INRS[id],h=unit*p.h/p.w,x=(i-(ids.length-1)/2)*unit,back=new T.Mesh(new T.BoxGeometry(unit,h,.014),new T.MeshStandardMaterial({color:'#FFFFFF'})),face=new T.Mesh(new T.PlaneGeometry(unit,h),new T.MeshBasicMaterial({map:textureINRS(id),toneMapped:false}));back.position.x=x;face.position.set(x,0,.0072);g.add(back,face);});
 g.userData.signal={groupe:s.groupe,symbole:s.symbole,source:'INRS outil10 — copie locale',statut:'dessin-source-intact-installation-non-certifiee'};return g;
}
// Original vector silhouettes. Family shapes follow ED885; these are not ISO masters.
export const COULEURS_SECURITE={obligation:'#005A8C',interdiction:'#C1121C',avertissement:'#F9A800',secours:'#008F4C',incendie:'#C1121C',noir:'#000000',blanc:'#FFFFFF'};
export function creerSignal(s,{largeur=.30}={}){
 if(PICTOGRAMMES_INRS[s.symbole])return signalINRS(s,largeur);
 const A=atelier(),{g,box:B,cyl:C,rod:R,ball:S,mesh:M,mat}=A,c=COULEURS_SECURITE[s.groupe],ink=['avertissement','interdiction'].includes(s.groupe)?'#000000':'#FFFFFF';
 function poly(points,color,z=.009){const shape=new T.Shape(points.map(p=>new T.Vector2(...p)));const m=M(new T.ExtrudeGeometry(shape,{depth:.002,bevelEnabled:false}),mat(color));m.position.z=z;return m;}
 const line=(a,b,t=.035,col=ink,z=.014)=>R([...a,z],[...b,z],t/2,col);
 const rect=(w,h,x,y,col=ink,z=.014)=>B(w,h,.004,x,y,z,col);
 const circle=(r,x,y,col=ink,z=.014)=>{const a=M(new T.CylinderGeometry(r,r,.004,48),mat(col));a.position.set(x,y,z);a.rotation.x=Math.PI/2;return a;};
 const arrow=(x,y,angle=0,k=.32,col=ink)=>{const p=poly([[-k*.5,-k*.13],[k*.05,-k*.13],[k*.05,-k*.35],[k*.5,0],[k*.05,k*.35],[k*.05,k*.13],[-k*.5,k*.13]],col,.020);p.position.x=x;p.position.y=y;p.rotation.z=angle;};
 if(s.groupe==='obligation'||s.groupe==='interdiction'){
  circle(.5,0,0,s.groupe==='obligation'?c:'#FFFFFF',0);if(s.groupe==='interdiction'){const ring=M(new T.RingGeometry(.39,.5,48),mat(c));ring.position.z=.006;}
 }else if(s.groupe==='avertissement'){
  poly([[-.5,-.433],[.5,-.433],[0,.433]],'#000000',0);poly([[-.412,-.384],[.412,-.384],[0,.33]],c,.005);
 }else B(1,1,.014,0,0,0,c);
 const debutSymbole=g.children.length;
 const person=(x=0,y=0,k=1,run=false)=>{circle(.075*k,x,y+.24*k);line([x,y+.12*k],[x-.03*k,y-.08*k],.075*k);line([x,y+.10*k],[x-.16*k,y+(run?.13:-.04)*k],.05*k);line([x,y+.10*k],[x+.16*k,y+(run?.23:-.04)*k],.05*k);line([x-.03*k,y-.08*k],[x-.18*k,y-.28*k],.06*k);line([x-.03*k,y-.08*k],[x+.15*k,y-.25*k],.06*k);};
 const hand=(x,y,k=1)=>{rect(.15*k,.20*k,x,y);for(let i=0;i<4;i++){rect(.026*k,(.13+(i%2)*.03)*k,x+(-.06+i*.04)*k,y+.14*k);}line([x-.07*k,y],[x-.14*k,y+.07*k],.045*k);};
 const cross=(x=0,y=0,k=.45)=>{rect(k,k/3,x,y);rect(k/3,k,x,y);};
 const flame=(x,y,k=.35)=>poly([[x-k*.4,y-k*.4],[x-k*.45,y],[x-k*.2,y+k*.3],[x-k*.1,y],[x+k*.15,y+k*.6],[x+k*.45,y],[x+k*.35,y-k*.4]],ink);
 const drop=(x,y,k=.07)=>poly([[x,y+k],[x-k*.55,y-k*.4],[x-k*.3,y-k],[x+k*.3,y-k],[x+k*.55,y-k*.4]],ink,.018);
 const id=s.symbole;
 if(id==='gants'){hand(-.09,-.03,.8);hand(.10,-.01,.8);}
 else if(id==='chaussures'){poly([[-.29,-.15],[-.29,.17],[-.11,.17],[-.09,-.03],[.22,-.11],[.29,-.18],[.29,-.26],[-.29,-.26]],ink);}
 else if(id==='tablier'){poly([[-.13,.30],[.13,.30],[.13,.10],[.26,-.29],[-.26,-.29],[-.13,.10]],ink);}
 else if(id==='mains'){hand(-.07,-.10,.85);line([-.25,.25],[.10,.25],.055);line([.10,.25],[.10,.17],.05);for(const x of [.02,.10,.18])drop(x,.05,.025);}
 else if(id==='lunettes'){for(const x of [-.16,.16]){rect(.23,.16,x,0);rect(.13,.08,x,0,c,.022);}line([-.04,0],[.04,0]);line([-.28,.03],[-.34,.10]);line([.28,.03],[.34,.10]);}
 else if(id==='auditive'){const a=M(new T.TorusGeometry(.23,.025,6,24,Math.PI),mat(ink));a.position.set(0,.01,.016);for(const x of [-.24,.24])rect(.12,.25,x,-.06);}
 else if(id==='masque'){circle(.25,0,.03);poly([[-.22,.02],[.22,.02],[.16,-.19],[0,-.27],[-.16,-.19]],c,.021);rect(.30,.12,0,-.08,ink,.028);}
 else if(id==='fumer'){rect(.44,.07,-.02,-.15);rect(.08,.07,.25,-.15);for(let i=0;i<3;i++)line([.10-i*.06,.02+i*.06],[.16-i*.06,.09+i*.06],.025);}
 else if(id==='entree'){person();}
 else if(id==='eau-feu'){line([-.28,.24],[.08,.12],.06);line([.08,.12],[.15,.18],.05);drop(.20,.01);flame(0,-.17,.23);}
 else if(id==='glissant'){circle(.056,-.12,.15);line([-.10,.06],[.08,-.08],.06);line([-.09,.06],[.09,.17],.045);line([.08,-.08],[.26,-.02],.05);line([.08,-.08],[.01,-.26],.05);line([-.27,-.32],[.27,-.32],.022);}
 else if(id==='chaud'){rect(.56,.06,0,-.23);for(const x of [-.17,0,.17]){line([x,-.12],[x-.03,.01],.028);line([x-.03,.01],[x+.03,.12],.028);}}
 else if(id==='electricite'){poly([[.02,.25],[-.18,-.03],[-.02,-.03],[-.08,-.30],[.19,.06],[.02,.06]],ink);}
 else if(id==='corrosif'){for(const x of [-.20,.10]){line([x,.15],[x+.17,.07],.065);drop(x+.20,-.03,.03);}line([-.27,-.25],[.28,-.25],.05);hand(-.12,-.17,.48);}
 else if(id==='chariot'){rect(.34,.17,-.10,-.13);rect(.15,.16,-.18,.02);for(const x of [-.23,.04])circle(.057,x,-.25);line([.13,-.25],[.13,.16],.028);line([.13,-.25],[.30,-.25],.028);}
 else if(id==='danger'){rect(.06,.27,0,-.01);circle(.035,0,-.24);}
 else if(id.startsWith('sortie')){const start=g.children.length;rect(.23,.70,-.23,0);rect(.10,.60,-.23,-.025,c,.021);person(.02,-.015,.82,true);const left=id.endsWith('gauche');if(left)for(const child of [...g.children].slice(start)){child.position.x*=-1;child.scale.x*=-1;}arrow(left?-.30:.30,0,left?Math.PI:id.endsWith('haut')?Math.PI/2:id.endsWith('bas')?-Math.PI/2:0,.28);}
 else if(id==='rassemblement'){for(const x of [-.12,.12])person(x,-.03,.55);for(const [x,y,a] of [[-.31,.31,-Math.PI/4],[.31,.31,-3*Math.PI/4],[-.31,-.31,Math.PI/4],[.31,-.31,3*Math.PI/4]])arrow(x,y,a,.30);}
 else if(id==='extincteur'){rect(.23,.43,-.12,-.06);rect(.09,.10,-.12,.23);line([-.17,.29],[.04,.29],.045);line([.02,.28],[.15,.13]);line([.15,.13],[.15,-.15]);rect(.13,.13,.15,-.23);flame(.30,-.11,.16);}
 else if(id==='ria'){const a=M(new T.RingGeometry(.16,.20,24),mat(ink));a.position.set(-.05,.08,.016);line([.13,.13],[.26,-.13]);line([.26,-.13],[.13,-.27],.055);flame(-.29,-.22,.13);}
 else if(id==='alarme'){rect(.49,.43,0,-.03);rect(.35,.29,0,-.03,c,.021);line([0,-.02],[0,-.26],.055);for(const x of [-.22,.22])line([x*.6,.29],[x,.20],.03);}
 else if(id==='secours')cross();
 else if(id==='dae'){poly([[-.28,.12],[-.28,.26],[-.16,.33],[0,.20],[.16,.33],[.28,.26],[.28,.12],[0,-.25]],ink);poly([[.02,.24],[-.10,.01],[.02,.01],[-.05,-.16],[.14,.08],[.02,.08]],c,.023);cross(.28,-.28,.18);}
 else if(id==='douche'){person(-.12,-.07,.75);line([.04,.35],[.27,.35]);line([.27,.35],[.27,.25]);for(const x of [.17,.25,.33])line([x,.15],[x,-.05],.022);}
 else if(id==='oeil'){const points=[];for(let i=0;i<=24;i++){let a=i*Math.PI/12;points.push([Math.cos(a)*.30,Math.sin(a)*.12+.05]);}poly(points,ink);circle(.07,0,.05,c,.021);for(const x of [-.12,.12]){line([x,-.26],[x,-.13],.025);arrow(x,-.12,Math.PI/2,.12);}}
 else if(id==='telephone'){line([-.21,.25],[-.21,-.03],.09);line([-.21,-.03],[.05,-.24],.09);rect(.18,.12,-.18,.26);rect(.12,.18,.10,-.21);}
 else if(id==='brancard'){rect(.58,.14,0,-.03);circle(.07,-.18,.14);rect(.29,.06,.10,.10);for(const x of [-.24,.24])line([x,-.08],[x,-.25],.035);}
 else throw Error('Symbole inconnu '+id);
 if(s.groupe==='avertissement'){const pict=new T.Group();for(const child of [...g.children].slice(debutSymbole)){g.remove(child);pict.add(child);}pict.scale.set(.60,.60,1);pict.position.y=-.065;g.add(pict);}
 if(s.groupe==='interdiction')line([-.33,.33],[.33,-.33],.10,c,.04);
 const out=fusionner(g);out.scale.setScalar(largeur);out.userData.signal={groupe:s.groupe,symbole:id,original:true,statut:'illustration-vectorielle-non-certifiee'};return out;
}
