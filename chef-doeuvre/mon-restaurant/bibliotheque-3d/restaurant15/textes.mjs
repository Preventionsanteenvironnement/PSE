import * as T from 'three';
import {GLYPHES as F} from '../restaurant12/police.mjs';
let atlas,metriques;
function police(){if(atlas)return;atlas=new Uint8Array(F.w*F.h);const raw=atob(F.rle);let p=0;for(let i=0;i<raw.length;i+=2){atlas.fill(raw.charCodeAt(i+1),p,p+raw.charCodeAt(i));p+=raw.charCodeAt(i);}metriques=[...F.chars].map((ch,j)=>{let lo=F.cell,hi=0;for(let y=0;y<F.h;y++)for(let x=0;x<F.cell;x++)if(atlas[y*F.w+j*F.cell+x]>10){lo=Math.min(lo,x);hi=Math.max(hi,x);}return ch===' '?{lo:0,width:11}:{lo:Math.min(lo,hi),width:Math.max(2,hi-lo+1)};});}
export function validerLignes(v){if(!Array.isArray(v)||v.length>6||v.some(x=>typeof x!=='string'||[...x].length>40||/[\x00-\x1f]/.test(x)))throw Error('Texte : six lignes au plus, quarante caractères par ligne.');return [...v];}
export function panneauTexte(parent,{w=.8,h=.5,x=0,y=.4,z=.03,fond='#243c34',encre='#f5ecd8',lignes=['Menu du jour']}={}){
 police();const W=512,H=Math.max(128,Math.min(1024,Math.round(W*h/w))),data=new Uint8Array(W*H*4),texture=new T.DataTexture(data,W,H,T.RGBAFormat);texture.flipY=true;texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true;
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:texture,roughness:.85}));mesh.position.set(x,y,z);parent.add(mesh);
 const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)],bg=rgb(fond),fg=rgb(encre);let current=[];
 const indices=s=>[...s].map(ch=>Math.max(0,F.chars.indexOf(F.chars.includes(ch)?ch:'?')));
 function ecrire(v){const next=validerLignes(v);for(let i=0;i<W*H;i++)data.set([...bg,255],i*4);const lines=next.map(indices),M=20,longest=Math.max(1,...lines.map(a=>a.reduce((n,j)=>n+metriques[j].width+4,0))),scale=Math.min((W-2*M)/longest,(H-2*M)/(Math.max(1,lines.length)*F.line*1.45)),lineHeight=F.line*scale*1.45,top=lines.length===1?(H-F.line*scale)/2:M;
 lines.forEach((chars,row)=>{let cursor=M;for(const j of chars){const m=metriques[j];for(let yy=0;yy<Math.ceil(F.line*scale);yy++)for(let xx=0;xx<Math.ceil(m.width*scale);xx++){const alpha=atlas[Math.min(F.h-1,Math.floor(yy/scale))*F.w+j*F.cell+Math.min(F.cell-1,m.lo+Math.floor(xx/scale))]/255,px=Math.floor(cursor)+xx,py=Math.floor(top+row*lineHeight)+yy;if(px>=W||py>=H)continue;const q=(py*W+px)*4;for(let c=0;c<3;c++)data[q+c]=bg[c]*(1-alpha)+fg[c]*alpha;}cursor+=(m.width+4)*scale;}});texture.needsUpdate=true;current=next;return [...current];}
 ecrire(lignes);return {mesh,ecrire,lire:()=>[...current]};
}
