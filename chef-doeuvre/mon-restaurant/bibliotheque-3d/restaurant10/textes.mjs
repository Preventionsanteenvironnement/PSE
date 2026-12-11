import * as T from 'three';
// Textes fournis par le jeu, dessinés dans une texture réutilisée. Aucun nom stocké dans un modèle source.
export function plaque(g,w,h,x,y,z,initial=''){
 const cv=document.createElement('canvas');cv.width=768;cv.height=256;const c=cv.getContext('2d'),texture=new T.CanvasTexture(cv);texture.colorSpace=T.SRGBColorSpace;
 const material=new T.MeshStandardMaterial({map:texture,roughness:.88});const p=new T.Mesh(new T.PlaneGeometry(w,h),material);p.position.set(x,y,z);g.add(p);
 p.userData.ecrire=t=>{t=String(t??'').replace(/[\u0000-\u001f\u007f]/g,' ').slice(0,80).trim();c.fillStyle='#f6f1e2';c.fillRect(0,0,768,256);c.fillStyle='#243b45';c.textAlign='center';c.textBaseline='middle';let size=62;c.font='bold '+size+'px Arial';while(size>14&&c.measureText(t).width>720)c.font='bold '+(--size)+'px Arial';c.fillText(t,384,128);texture.needsUpdate=true;p.userData.texte=t;return p;};p.userData.ecrire(initial);return p;
}
