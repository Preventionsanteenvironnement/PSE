// Wardrobe is scene data; no personal data, certification, or automatic PPE prescription.
export const SKINS=['#efc9ab','#dba279','#a56d4e','#684634'];
export const HAIRS=['#34251f','#795136','#c59b61','#b7b6af'];
export const SLOTS={
 top:{label:'Veste',items:['epi-veste','epi-veste-cuisine-couleur','epi-veste-froid']},
 bottoms:{label:'Pantalon',items:['epi-pantalon','epi-pantalon-pied-de-poule']},
 apron:{label:'Tablier',items:['epi-tablier','epi-tablier-taille','epi-tablier-chimique']},
 neck:{label:'Tour de cou',items:['epi-tour-cou']},
 head:{label:'Coiffure',items:['epi-charlotte','epi-calot','epi-toque','epi-casquette-cuisine']},
 feet:{label:'Chaussures',items:['epi-chaussures','epi-chaussures-cuisine','epi-bottes','repere-baskets','repere-tongs']},
 hands:{label:'Mains',items:['epi-gant-coupure','epi-gant-chaleur','epi-gant-chimique']},
 eyes:{label:'Yeux',items:['epi-lunettes','epi-lunettes-masque']},
 face:{label:'Visage',items:['epi-ecran']},
 hearing:{label:'Audition',items:['epi-casque-bruit']}
};
export function tenueValide(raw={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Tenue invalide.');
 const result={};for(const [slot,s] of Object.entries(SLOTS)){const id=raw[slot]??null;if(id!==null&&!s.items.includes(id))throw Error('Équipement incompatible avec '+s.label+'.');result[slot]=id;}
 const skin=raw.skin??SKINS[1],hair=raw.hair??HAIRS[0];if(!SKINS.includes(skin)||!HAIRS.includes(hair))throw Error('Couleur de personnage invalide.');const hairStyle=raw.hairStyle??'auto';if(!['auto','court','attache','libre'].includes(hairStyle))throw Error('Coiffure invalide.');const hygiene={};for(const [key,def] of Object.entries({nailsShort:true,nailPolish:false,jewelry:false,handsWashed:false})){const v=raw[key]??def;if(typeof v!=='boolean')throw Error('État d’hygiène invalide.');hygiene[key]=v;}return {...result,skin,hair,hairStyle,...hygiene};
}
export function tenueCuisine(){return tenueValide({top:'epi-veste',bottoms:'epi-pantalon',head:'epi-calot',feet:'epi-chaussures-cuisine',apron:'epi-tablier-taille'});}
export const PERSONNAGES=[{id:'personnage-homme',name:'Personnage adulte · homme',sex:'homme'},{id:'personnage-femme',name:'Personnage adulte · femme',sex:'femme'}].map(s=>({...s,category:'Personnages · Vestiaire',family:'character',size:[.92,1.8,.56],defaultY:0,quality:'Personnage adulte stylisé, habillage visuel à partir de la bibliothèque. Dimensions indicatives.'}));
