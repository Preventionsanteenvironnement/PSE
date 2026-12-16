import * as T from 'three';
import {dimension,materiau,boite,metal,fusionner} from './commun.mjs';
const fiches = [
 ['carrelage-beige','Carrelage beige','Carrelage en grès cérame beige','Salle, accueil ; référence à choisir selon usage','#d5c3a4','carreaux',.5,.5],
 ['carrelage-gris','Carrelage gris','Carrelage en grès cérame gris','Réserve sèche, circulations ; référence adaptée aux contraintes','#b5bdbb','carreaux',.5,.5],
 ['carrelage-blanc','Carrelage blanc','Carrelage en grès cérame émaillé blanc','Salle de restauration ; émail clair','#e5e3d9','carreaux',.5,.5],
 ['parquet-clair','Parquet clair','Parquet en lames de chêne clair','Salle sèche ; hors cuisine et plonge','#cfa374','bois',2,.125],
 ['parquet-fonce','Parquet foncé','Parquet en lames de chêne teinté','Salle sèche ; hors cuisine et plonge','#815333','bois',2,.125],
 ['terrasse-bois','Lames de terrasse','Platelage extérieur en lames de bois','Terrasse ; choix et entretien adaptés à l’extérieur','#a87c50','terrasse',2,.125],
 ['resine-verte','Résine verte','Revêtement de sol coulé en résine, finition verte','Aspect décoratif ; aptitude à confirmer pour le local','#7f9b86','resine',2,2],
 ['resine-bleue','Résine bleue','Revêtement de sol coulé en résine, finition bleue','Aspect décoratif ; aptitude à confirmer pour le local','#7c9fb0','resine',2,2],
 ['damier','Damier noir et blanc','Carrelage en grès cérame posé en damier','Salle, café ; hors poste humide sans référence adaptée','#d8d6cb','damier',.25,.25],
 ['terre-cuite','Tomettes','Carreaux hexagonaux en terre cuite','Salle sèche ; porosité et entretien à prendre en compte','#b96543','hexa',.25,.25],
 ['beton-cire','Béton ciré','Mortier décoratif fin protégé, dit béton ciré','Salle et accueil ; pas un sol de production par défaut','#aaa89e','beton',2,2],
 ['moquette-rouge','Moquette bordeaux','Revêtement de sol textile en lés, bordeaux','Salon sec uniquement ; exclu cuisine, plonge et réserve alimentaire','#7d3546','textile',2,2],
 ['cuisine-gres-antiderapant','Carrelage antidérapant de cuisine','Carrelage en grès cérame antidérapant avec joints adaptés','Cuisine et plonge : choisir une référence évaluée et une pose adaptée','#a8987e','technique',.2,.2],
 ['cuisine-resine-gorge','Résine de cuisine avec gorge','Sol coulé en résine avec remontée en plinthe à gorge','Cuisine et plonge : continuité sol/mur arrondie ; formulation adaptée à choisir','#8b9b8e','resine-pro',2,2],
 ['pvc-homogene','PVC homogène en lés','Revêtement de sol PVC homogène en lés soudés','Salle de restauration ou circulation sèche selon référence ; pas proposé en production','#93a5af','pvc',2,2],
 ['terrazzo','Terrazzo','Terrazzo à granulats de marbre dans un liant','Salle et accueil ; finition et traitement adaptés au trafic','#cecabd','terrazzo',2,2],
 ['gres-grand-format','Grès grand format','Carrelage en grès cérame grand format','Salle et accueil ; carreaux de 1 m','#a49d90','carreaux',1,1],
 ['beton-balaye','Béton balayé extérieur','Béton de dallage à finition balayée','Extérieur : cheminement et terrasse selon conception','#b3b0a5','balaye',2,2],
 // Lot 50 de Codex (16/12/2026) : sols de salle en plus.
 ['liege-miel','Liège miel','Revêtement de sol en liège','Salle sèche ; aspect décoratif','#c9a26b','resine',2,2],
 ['lino-sauge','Lino sauge','Revêtement de sol linoléum vert tendre','Salle sèche ; aspect décoratif','#a9bfa0','pvc',2,2],
 ['terrazzo-peche','Terrazzo pêche','Terrazzo à éclats ivoire et terre cuite','Salle et accueil','#efc9b0','terrazzo',2,2],
 ['gres-sable','Grès sable','Carrelage en grès cérame sable, 50 cm','Salle et accueil','#e2d2b4','carreaux',0.5,0.5],
 ['lames-frene','Lames de frêne','Parquet en lames de frêne clair','Salle sèche ; hors cuisine et plonge','#e3cba4','bois',2,0.125],
 ['chene-mosaique','Chêne mosaïque','Parquet mosaïque en chêne','Salle sèche ; hors cuisine et plonge','#b98e60','carreaux',0.3,0.3],
 ['carreaux-sauge','Carreaux sauge clair','Carrelage en grès cérame vert pâle, 25 cm','Salle et accueil','#d3dcc4','carreaux',0.25,0.25],
 ['pierre-calcaire','Pierre calcaire','Dalles de pierre claire, 50 × 100 cm','Salle et accueil','#e6e0d2','carreaux',1,0.5],
 ['mosaique-bleue','Mosaïque bleue','Petits carreaux bleu grisé, 10 cm','Salle et accueil','#a9bfcc','carreaux',0.1,0.1],
 ['resine-abricot','Résine abricot','Revêtement de sol coulé en résine, finition abricot','Aspect décoratif ; aptitude à confirmer pour le local','#ecc39c','resine',2,2],
];
export const SOLS_BATIMENT = Object.freeze(fiches.map(([id,nom,nomPro,usage,couleur,motif,pasX,pasY])=>Object.freeze({id,nom,nomPro,usage,couleur,couleurVignette:couleur,motif,pasX,pasY,periodeMetres:2,classeGlissance:null})));
const by=new Map(SOLS_BATIMENT.map(x=>[x.id,x])),cache=new Map();
const fract=x=>x-Math.floor(x),wrap=(x,n)=>(x%n+n)%n;
const hash=(x,y,s=0)=>fract(Math.sin(x*127.1+y*311.7+s*67.3)*43758.5453);
const smooth=t=>t*t*(3-2*t);
function bruit(x,y,n,seed){const a=Math.floor(x*n),b=Math.floor(y*n),u=smooth(fract(x*n)),v=smooth(fract(y*n));const f=(i,j)=>hash(wrap(i,n),wrap(j,n),seed);return (f(a,b)*(1-u)+f(a+1,b)*u)*(1-v)+(f(a,b+1)*(1-u)+f(a+1,b+1)*u)*v;}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// Motifs analytiques périodiques : chaque tuile couvre exactement 2 × 2 m.
// Couleur, hauteur et rugosité sont calculées ensemble ; pas de hasard non déterministe.
export function echantillonSol(id,u,v) {
  const s=by.get(id);if(!s)throw new RangeError(`Sol inconnu : ${id}`);
  u=fract(u);v=fract(v);let base=rgb(s.couleur),h=.5,r=.76;
  const micro=hash(Math.floor(u*256),Math.floor(v*256),27)-.5;
  const n=bruit(u,v,8,2)-.5,cloud=bruit(u,v,4,5)-.5;
  let k=n*.06+cloud*.055+micro*.035,joint=0;
  if(['carreaux','damier','technique'].includes(s.motif)) {
    const nx=2/s.pasX,ny=2/s.pasY,x=u*nx,y=v*ny,edge=Math.min(fract(x),1-fract(x),fract(y),1-fract(y));
    joint=1-smooth(Math.min(1,edge/(s.motif==='technique'?.015:.009)));
    const cell=hash(Math.floor(x),Math.floor(y),8)-.5;k+=cell*.055;
    if(s.motif==='damier'&&(Math.floor(x)+Math.floor(y))%2)base=[50,58,58];
    if(s.motif==='technique'){k+=micro*.065;r=.9;h+=micro*.045;}
    h-=joint*.13;r=Math.min(.99,r+joint*.18);
  } else if(s.motif==='bois'||s.motif==='terrasse') {
    const row=Math.floor(v*16),shift=(row%4)/4,x=fract(u+shift),edge=Math.min(fract(v*16),1-fract(v*16));
    joint=Math.max(1-smooth(Math.min(1,edge/.04)),1-smooth(Math.min(1,Math.min(x,1-x)/.0025)));
    k+=(hash(row,0,4)-.5)*.19+Math.sin(u*2*Math.PI*4+Math.sin(v*2*Math.PI*16)*.5)*.025;
    const grain=Math.sin(v*2*Math.PI*176+Math.sin(u*2*Math.PI*3)*2+Math.sin(u*2*Math.PI*7))*.014;
    k+=grain;h+=grain*.4-joint*.2;r=s.motif==='bois'?.48:.83;
    if(s.motif==='terrasse'){const groove=Math.pow((Math.cos(v*2*Math.PI*96)+1)/2,14);k-=groove*.06;h-=groove*.03;}
  } else if(s.motif==='hexa') {
    // Grille hexagonale affine, périodique dans un carré (8 colonnes, 8 rangées).
    const x=u*8,y=v*8;let best=1e9,second=1e9,ci=0,cj=0;
    for(let j=Math.floor(y)-2;j<=Math.floor(y)+2;j++)for(let i=Math.floor(x)-2;i<=Math.floor(x)+2;i++){
      const d=(x-i-(wrap(j,2)*.5))**2+(y-j)**2*.75;
      if(d<best){second=best;best=d;ci=wrap(i,8);cj=wrap(j,8);}else second=Math.min(second,d);
    }
    joint=1-smooth(Math.min(1,(second-best)/.035));k+=(hash(ci,cj,5)-.5)*.15;h-=joint*.12;r=.84;
  } else if(s.motif==='textile'){k+=micro*.15+(Math.sin(u*2*Math.PI*256)+Math.cos(v*2*Math.PI*256))*.02;r=.98;h+=micro*.12;}
  else if(['resine-pro','pvc'].includes(s.motif)){k+=micro*.095;h+=micro*.03;r=s.motif==='pvc'?.6:.86;}
  else if(s.motif==='terrazzo') {
    const x=u*54,y=v*54;let d=1,choice=.5;
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const a=Math.floor(x)+i,b=Math.floor(y)+j,hx=hash(wrap(a,54),wrap(b,54),3),hy=hash(wrap(a,54),wrap(b,54),4),dd=(x-a-hx)**2+(y-b-hy)**2;
      if(dd<d){d=dd;choice=hash(wrap(a,54),wrap(b,54),9);}}
    if(d<.08){base=choice<.3?[107,119,115]:choice<.6?[164,144,123]:[229,222,201];k*=.3;}r=.48;
  } else if(s.motif==='balaye'){const streak=Math.sin(v*2*Math.PI*180+Math.sin(u*2*Math.PI*3)*.6);k+=streak*.028;h+=streak*.018;r=.92;}
  else {r=s.motif==='beton'?.59:.65;h+=n*.025;}
  const grout=s.motif==='damier'?[130,133,126]:s.motif==='hexa'?[145,122,96]:s.motif==='technique'?[130,127,116]:[169,167,155];
  const color=base.map((c,i)=>Math.max(0,Math.min(255,Math.round(c*(1+k)*(1-joint*.6)+grout[i]*joint*.6))));
  return {color,height:h,roughness:r};
}
function canvas(taille){const c=typeof document!=='undefined'?document.createElement('canvas'):typeof OffscreenCanvas!=='undefined'?new OffscreenCanvas(taille,taille):null;
  if(!c)throw new Error('Canvas2D requis pour les textures du bâtiment');c.width=c.height=taille;return c;}
export function vignetteSol(id,taille=128) {
  dimension(taille,'taille pixels',16,2048);taille=Math.round(taille);const c=canvas(taille),g=c.getContext('2d'),im=g.createImageData(taille,taille);
  for(let y=0;y<taille;y++)for(let x=0;x<taille;x++)im.data.set([...echantillonSol(id,x/taille,y/taille).color,255],(y*taille+x)*4);
  g.putImageData(im,0,0);return c;
}
function texture(c,srgb=false){const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.anisotropy=4;t.userData.partage=true;return t;}
export function materiauSol(id) {
  if(cache.has(id))return cache.get(id);if(!by.has(id))throw new RangeError(`Sol inconnu : ${id}`);
  const taille=256,c=vignetteSol(id,taille),normal=canvas(taille),rough=canvas(taille),ng=normal.getContext('2d'),rg=rough.getContext('2d');
  const ni=ng.createImageData(taille,taille),ri=rg.createImageData(taille,taille),hs=new Float32Array(taille*taille),rs=new Float32Array(taille*taille);
  for(let y=0;y<taille;y++)for(let x=0;x<taille;x++){const s=echantillonSol(id,x/taille,y/taille);hs[y*taille+x]=s.height;rs[y*taille+x]=s.roughness;}
  for(let y=0;y<taille;y++)for(let x=0;x<taille;x++){
    const dx=(hs[y*taille+wrap(x-1,taille)]-hs[y*taille+wrap(x+1,taille)])*1.6,dy=(hs[wrap(y+1,taille)*taille+x]-hs[wrap(y-1,taille)*taille+x])*1.6,n=Math.hypot(dx,dy,1),i=(y*taille+x)*4;
    ni.data.set([Math.round(128+dx/n*127),Math.round(128+dy/n*127),Math.round(128+127/n),255],i);const r=Math.round(rs[y*taille+x]*255);ri.data.set([r,r,r,255],i);
  }
  ng.putImageData(ni,0,0);rg.putImageData(ri,0,0);
  const m=new T.MeshStandardMaterial({map:texture(c,true),normalMap:texture(normal),roughnessMap:texture(rough),roughness:1,normalScale:new T.Vector2(.45,.45)});m.userData.partage=true;cache.set(id,m);return m;
}
export function creerSol(id,largeur,profondeur) {
  dimension(largeur,'largeur');dimension(profondeur,'profondeur');const geo=new T.PlaneGeometry(largeur,profondeur),uv=geo.attributes.uv;
  // Après rotation -PI/2 : V croît vers -Z. Pose de l'origine UV au centre pour raccorder des pièces adjacentes.
  for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)-.5)*largeur/2,(uv.getY(i)-.5)*profondeur/2);
  const m=new T.Mesh(geo,materiauSol(id));m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.name=by.get(id).nomPro;
  m.userData={idSol:id,largeur,profondeur,periodeMetres:2,origineUV(x,z){const a=geo.attributes.uv;for(let i=0;i<a.count;i++){a.setXY(i,geo.attributes.position.getX(i)/2+x/2,geo.attributes.position.getY(i)/2-z/2);}a.needsUpdate=true;},creerPlintheGorge:l=>creerPlintheGorge(l,id)};return m;
}
// Profil concave réel rayon 45 mm : sol à y=0, pied z=45 mm, retour mural à y=45 mm.
export function creerPlintheGorge(longueur,id='cuisine-resine-gorge') {
  dimension(longueur,'longueur');const r=.045,points=[[r,0]];
  for(let i=1;i<=8;i++){const a=i/8*Math.PI/2;points.push([r-r*Math.sin(a),r-r*Math.cos(a)]);}points.push([0,.12],[-.003,.12],[-.003,-.003],[r,-.003]);
  const p=[],uv=[],ix=[];for(let side=0;side<2;side++)for(const [z,y]of points){p.push((side-.5)*longueur,y,z);uv.push(side*longueur/2,y/2);}
  const n=points.length;for(let j=0;j<n;j++){const k=(j+1)%n;ix.push(j,j+n,k,k,j+n,k+n);}
  const caps=T.ShapeUtils.triangulateShape(points.map(([z,y])=>new T.Vector2(z,y)),[]);
  for(const [a,b,c]of caps)ix.push(a,c,b,a+n,b+n,c+n);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
  const m=new T.Mesh(geo,materiauSol(id));m.receiveShadow=true;m.name='Remontée en plinthe à gorge – rayon 45 mm';return m;
}
export function creerSiphonSol(largeur=.3,profondeur=.3) {
  dimension(largeur,'largeur',.15,1);dimension(profondeur,'profondeur',.15,1);const g=new T.Group();g.name='Siphon de sol à grille inox';const inox=metal();
  boite(g,largeur-.018,.004,profondeur-.018,0,.001,0,materiau('#243333'));
  for(const z of [-1,1])boite(g,largeur,.008,.012,0,.003,z*(profondeur-.012)/2,inox);
  for(const x of [-1,1])boite(g,.012,.008,profondeur,x*(largeur-.012)/2,.003,0,inox);
  const n=Math.floor((largeur-.03)/.018);for(let i=0;i<n;i++)boite(g,.008,.007,profondeur-.025,-largeur/2+.025+i*(largeur-.05)/Math.max(1,n-1),.003,0,inox);
  g.userData={accessoire:true,decoupeSol:false,nomPro:g.name};return fusionner(g);
}
export function libererCacheSols(){for(const m of cache.values()){m.map.dispose();m.normalMap.dispose();m.roughnessMap.dispose();m.dispose();}cache.clear();}
