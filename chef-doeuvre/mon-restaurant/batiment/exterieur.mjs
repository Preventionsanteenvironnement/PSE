import * as T from 'three';
import {dimension,materiau,boite,cylindre,cadre,metal,fusionner} from './commun.mjs';
import {creerSol} from './sols.mjs';
/** Panneau de 3,60 × 0,70 m, base au sol, face +Z. Position libre donnée par le jeu.
 * Recommandation MODELES actuels : position(-3.6,0,9.4), hors salle/terrasse.
 * ecrire() réutilise le même canvas/la même texture, sans allocation GPU répétée.
 */
export function creerEnseigne(texte='Mon restaurant') {
  const c=typeof document!=='undefined'?document.createElement('canvas'):new OffscreenCanvas(1024,224);c.width=1024;c.height=224;
  const ctx=c.getContext('2d'),texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  const textMat=new T.MeshStandardMaterial({map:texture,roughness:.6,emissive:'#ffffff',emissiveMap:texture,emissiveIntensity:.13});
  const g=new T.Group();g.name='Totem du restaurant';const structure=new T.Group();g.add(structure);
  boite(structure,3.6,.7,.105,0,1.52,0,cadre(),'Caisson enseigne');
  for(const x of [-1.46,1.46]){
    boite(structure,.075,1.18,.075,x,.59,0,cadre());boite(structure,.27,.025,.32,x,.0125,0,cadre(),'Pied sur trottoir');
    for(const z of [-.10,.10])cylindre(structure,.018,.012,x,.029,z,metal(),'Fixation');
  }
  for(const z of [-.055,.055]){const geo=new T.PlaneGeometry(3.54,.64),m=new T.Mesh(geo,textMat);m.position.set(0,1.52,z);if(z<0)m.rotation.y=Math.PI;g.add(m);}
  fusionner(structure);
  const escapeSpace=s=>String(s??'').replace(/\s+/g,' ').trim()||'Mon restaurant';
  function ecrire(v) {
    const text=escapeSpace(v);ctx.fillStyle='#153d3c';ctx.fillRect(0,0,1024,224);
    ctx.strokeStyle='#d3b77b';ctx.lineWidth=3;ctx.strokeRect(12,12,1000,200);
    const words=text.split(' ');let lines=[text];ctx.font='600 80px sans-serif';
    if(ctx.measureText(text).width>940&&words.length>1){let best=Infinity;for(let i=1;i<words.length;i++){
      const a=words.slice(0,i).join(' '),b=words.slice(i).join(' '),score=Math.max(ctx.measureText(a).width,ctx.measureText(b).width);
      if(score<best){best=score;lines=[a,b];}
    }}
    let font=lines.length===1?98:73;ctx.font=`600 ${font}px sans-serif`;
    while(Math.max(...lines.map(l=>ctx.measureText(l).width))>934&&font>1){font--;ctx.font=`600 ${font}px sans-serif`;}
    ctx.fillStyle='#fff0c9';ctx.textAlign='center';ctx.textBaseline='middle';
    lines.forEach((s,i)=>ctx.fillText(s,512,112+(i-(lines.length-1)/2)*(font+9)));
    texture.needsUpdate=true;g.userData.texte=text;g.userData.lignes=lines;g.userData.taillePolice=font;return g;
  }
  g.userData={ecrire,canvas:c,largeur:3.6,hauteurPanneau:.7};ecrire(texte);return g;
}
/** passage = largeur numérique (centre X=0) OU {centre,largeur}.
 * Trois côtés ; arrière ouvert au bâtiment ; vide réellement libre de 1,40 m par défaut.
 * Décor bas, pas garde-corps de protection contre une chute de hauteur.
 */
export function creerBarriereTerrasse(x0,x1,z0,z1,passage=1.4) {
  for(const [k,v]of Object.entries({x0,x1,z0,z1}))if(!Number.isFinite(v))throw new RangeError(k);
  dimension(x1-x0,'largeur terrasse',2,80);dimension(z1-z0,'profondeur terrasse',.5,50);
  const width=typeof passage==='number'?passage:passage.largeur??1.4,center=typeof passage==='number'?0:passage.centre??0;
  dimension(width,'passage',.6,x1-x0);if(!Number.isFinite(center)||center-width/2<x0||center+width/2>x1)throw new RangeError('Passage hors terrasse');
  const g=new T.Group();g.name='Clôture basse de terrasse';const sides=[[[x0,z0],[x0,z1]],[[x1,z0],[x1,z1]],[[x0,z1],[center-width/2,z1]],[[center+width/2,z1],[x1,z1]]];
  for(const [a,b]of sides){
    const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.04)continue;const line=new T.Group();line.position.set((a[0]+b[0])/2,0,(a[1]+b[1])/2);line.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);g.add(line);
    const n=Math.max(1,Math.ceil(l/1.6));
    for(let i=0;i<=n;i++)boite(line,.045,.78,.045,-l/2+.023+(l-.046)*i/n,.39,0,cadre());
    for(const y of [.18,.76])boite(line,l,.04,.05,0,y,0,cadre());
    const bars=Math.max(1,Math.ceil(l/.16));for(let i=1;i<bars;i++)boite(line,.018,.53,.018,-l/2+l*i/bars,.46,0,cadre());
    // Lisse bois sur le métal : lecture chaleureuse, pas de jardinière dans le passage.
    boite(line,l,.032,.075,0,.796,0,materiau('#ac8358',{roughness:.62}));
  }
  g.userData={passage:{centre:center,largeur:width,debut:center-width/2,fin:center+width/2},hauteur:.812,decoratif:true};return fusionner(g);
}
/** Rue générique cadrée sur les trois MODELES actuels. Aucune clôture de terrain imposée.
 * Le dessus du trottoir est à Y=0 ; chaussée plus basse, sol intérieur Y=0 également.
 */
export function creerRue({largeur=32,facadeZ=5,finTerrasseZ=8.6}={}) {
  dimension(largeur,'largeur rue',18,100);if(!Number.isFinite(facadeZ)||!Number.isFinite(finTerrasseZ)||finTerrasseZ<facadeZ)throw new RangeError('Limites rue');
  const g=new T.Group();g.name='Rue, trottoir et bordure';const sol=creerSol('beton-balaye',80,80);sol.position.y=-.19;g.add(sol);
  // Bande latérale minérale, puis trottoir : pas d'aplat vert autour du restaurant.
  const pav=creerSol('gres-grand-format',largeur,3);pav.position.set(0,-.006,finTerrasseZ+1.5);pav.userData.origineUV(0,finTerrasseZ+1.5);g.add(pav);
  const bord=finTerrasseZ+3;
  for(let x=-largeur/2;x<largeur/2-.01;x+=1){const l=Math.min(1,largeur/2-x);boite(g,l-.006,.16,.18,x+l/2,-.08,bord,materiau('#c9c8b9',{roughness:.9}),'Bordure');}
  boite(g,largeur,.025,7,0,-.173,bord+3.59,materiau('#626c6d',{roughness:.97}),'Chaussée');
  for(let x=-largeur/2+.8;x<largeur/2;x+=3)boite(g,1.25,.003,.085,x,-.158,bord+3.5,materiau('#e8e4cf'),'Marquage de chaussée');
  boite(g,largeur,.007,.1,0,-.151,bord+.17,materiau('#4b5757'),'Caniveau');
  // Pas d'obstacles décoratifs ni de passage piéton qui imposeraient un nouveau trajet.
  return fusionner(g);
}
