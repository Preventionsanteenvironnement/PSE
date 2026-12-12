import * as T from 'three';import {BY_ID} from '../catalogue.mjs';import {makeEquipment} from '../models.mjs';import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';
import {STYLES_15} from './styles.mjs';import {atelier,fusionner,tissu,COULEURS} from './volumes.mjs';import {creerReemploi15} from './reemplois.mjs';
export {STYLES_15};
export function creerObjet15(id,options={}){if(!BY_ID[id])throw Error('Identifiant inconnu '+id);return id.startsWith('resto15-')?makeEquipment({...BY_ID[id],...options},helpersNeutres()):creerReemploi15(id,options);}
export function creerNappe15({largeur=1.3,profondeur=.85,retombee=.16,motif='uni',couleur='white'}={}){
 if(![largeur,profondeur,retombee].every(Number.isFinite)||largeur<.4||largeur>4||profondeur<.4||profondeur>2||retombee<.02||retombee>.4||!['uni','vichy'].includes(motif)||!COULEURS[couleur])throw Error('Nappe invalide');const a=atelier();tissu(a,largeur,retombee,profondeur,motif==='vichy'?'vichy':null,COULEURS[couleur]);const g=fusionner(a.g);g.userData.poseSupport={offsetY:-retombee};return g;
}
function ajouter(parent,id,x=0,y=0,z=0,rotation=0,options={}){const g=creerObjet15(id,options);g.position.set(x,y,z);g.rotation.y=rotation;parent.add(g);return g;}
function couvertCompact(){const g=new T.Group();for(const [id,x,y,z]of [['service-set',0,0,0],['plate',0,.004,0],['service-fourchette',-.17,.004,0],['service-couteau',.17,.004,0],['resto2-verre-eau',.14,.004,-.10]])ajouter(g,id,x,y,z);return g;}
export const ASSEMBLAGES_15=Object.fromEntries(Object.keys(STYLES_15).flatMap(style=>[2,4,6].map(places=>[style+'-'+places,{style,places,table:STYLES_15[style].ids['table'+places]}])));
Object.assign(ASSEMBLAGES_15,{'ronde-4':{places:4,table:'resto2-table-4-ronde',rond:true},'haute-2':{places:2,table:'resto1-table-haute'},'pmr-2':{places:2,table:'resto3-table-accessible'},'terrasse-2':{places:2,table:'resto15-terrasse-pliante'}});
export function creerTableDressee15(cle,{gastronomique=false,nappe=null}={}){
 const e=ASSEMBLAGES_15[cle];if(!e)throw Error('Assemblage15 inconnu');if(gastronomique&&e.places===2)throw Error('Ce dressage gastronomique est prévu sur les tables quatre ou six places.');
 const g=new T.Group(),table=ajouter(g,e.table),s=BY_ID[e.table],[w,H,d]=s.size;
 const surface=H+.003;g.userData.assemblage=cle;g.userData.table=table;g.userData.placements=[];
 if(nappe){const n=creerNappe15({largeur:w+.012,profondeur:d+.012,...nappe});n.position.y=H+n.userData.poseSupport.offsetY;g.add(n);}
 const n=e.places/2;
 for(let i=0;i<e.places;i++){
  let x,z,rotation;if(e.rond){const a=i*Math.PI/2;x=Math.sin(a)*.30;z=Math.cos(a)*.30;rotation=a+(z>=0?0:0);}
  else{const side=i<n?1:-1,j=i%n;x=(j-(n-1)/2)*(w/(n+.1));z=side*d/4;rotation=side<0?Math.PI:0;}
  let setting;if(cle==='terrasse-2'){setting=couvertCompact();setting.position.set(x,surface,z);setting.rotation.y=rotation;g.add(setting);}else setting=ajouter(g,gastronomique?'resto15-couvert-gastronomique':'resto3-couvert-dresse',x,surface,z,rotation);setting.userData.role='couvert';g.userData.placements.push({id:setting.userData.catalogueId||setting.userData.type|| (gastronomique?'resto15-couvert-gastronomique':'resto3-couvert-dresse'),x,y:surface,z,rotation});
 }
 if(e.places>=4)ajouter(g,'resto3-vase-table',0,surface,0);
 g.userData.placement='sol';return g;
}
export function creerSalleStyle15(style){
 const e=STYLES_15[style];if(!e)throw Error('Style inconnu');const g=new T.Group();
 const positions=[[-3,0,-1.6],[0,0,-1.6],[3.3,0,-1.6]];
 for(const [i,n]of [2,4,6].entries()){
  const table=creerTableDressee15(style+'-'+n);table.position.set(...positions[i]);g.add(table);const W=BY_ID[e.ids['table'+n]].size[0],D=BY_ID[e.ids['table'+n]].size[2];
  for(let j=0;j<n;j++){const side=j<n/2?1:-1,x=(j%(n/2)-(n/2-1)/2)*W/(n/2+.1);ajouter(g,e.ids.chaise,positions[i][0]+x,0,positions[i][2]+side*(D/2+.42),side<0?0:Math.PI,{finish:({bistrot:'wood',scandinave:'white',industriel:'inox',campagne:'red',mer:'white'})[style]||'inox'});}
 }
 ajouter(g,e.ids.banquette,-3.3,0,1.3,Math.PI);ajouter(g,e.ids.comptoir,0,0,1.35,Math.PI);ajouter(g,e.ids.desserte,2.4,0,1.5,Math.PI);ajouter(g,e.ids['porte-manteau'],4.5,0,1.25);
 ajouter(g,e.ids.deco,-3.3,1.35,1.9,Math.PI);const lum=BY_ID[e.ids.luminaire];ajouter(g,lum.id,0,lum.placement==='table'?1.1:2.6-lum.size[1],0);const a=atelier();a.box(10,.03,5.4,.4,-.025,-.25,'#d7cfbb');a.box(10,2.6,.06,.4,1.27,2.25,'#e4dfce');g.add(fusionner(a.g));return g;
}
