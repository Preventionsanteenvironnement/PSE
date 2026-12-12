import * as T from 'three';
export {atelier,fusionner,centrer,liberer14 as liberer15} from '../restaurant14/commun.mjs';
export const COULEURS={white:'#eee9dc',blue:'#4c7996',red:'#ae534b',green:'#709078',yellow:'#d8ba6e',wood:'#a17b51',inox:'#aebbbb'};
export const PALETTES={bistrot:['#65452f','#7c3d36','#caac70'],brasserie:['#51372d','#345948','#c6a066'],epure:['#d4c8ae','#e8e7dc','#373d3c'],scandinave:['#cfb792','#a4b9b1','#ede6d7'],industriel:['#8f694c','#363d3f','#987f60'],campagne:['#a47b4c','#ae574b','#e6dec4'],mer:['#e8e4d5','#63889f','#b9ac86'],the:['#e9dfcf','#b18f9c','#b6a070']};
export function textureMotif(motif,color='#ae534b'){
 const W=128,p=new Uint8Array(W*W*4),base=[238,232,215];
 const ink=[parseInt(color.slice(1,3),16),parseInt(color.slice(3,5),16),parseInt(color.slice(5,7),16)];
 for(let y=0;y<W;y++)for(let x=0;x<W;x++){let v=false;const xx=x%32-16,yy=y%32-16;
 if(motif==='vichy')v=(Math.floor(x/16)+Math.floor(y/16))%2===0;
 if(motif==='floral')v=Math.hypot(xx,yy)<3||(Math.hypot(xx,yy)<10&&Math.cos(Math.atan2(yy,xx)*5)>.15);
 if(motif==='damas')v=Math.abs(xx)<(12-Math.abs(yy))*.65||Math.hypot(xx,yy)<3;
 if(motif==='chevron')v=(y+Math.abs(x%32-16))%24<5;
 if(motif==='pois')v=xx*xx+yy*yy<25;
 p.set([...(v?ink:base),255],(y*W+x)*4);}
 const t=new T.DataTexture(p,W,W);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(4,4);t.needsUpdate=true;return t;
}
export function lathe(A,profile,color,x=0,y=0,z=0){return A.mesh(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),20),typeof color==='string'?A.mat(color):color,x,y,z);}
export function plaque(A,r,y=0,color='#eee9dc'){return lathe(A,[[0,0],[r*.60,0],[r,.016],[r,.022],[r*.60,.008],[0,.008]],color,0,y,0);}
export function tissu(A,w,h,d,motif,color){const m=A.mat(color,{roughness:.98,...(motif?{map:textureMotif(motif,color),color:'#ffffff'}:{})});A.box(w,.004,d,0,h-.002,0,m);for(const x of [-w/2,w/2])A.box(.004,h,d,x,h/2,0,m);for(const z of [-d/2,d/2])A.box(w,h,.004,0,h/2,z,m);return m;}
