import {SCENES_23} from './donnees.mjs';
import {MESURES_23} from './mesures.mjs';
export const RESTAURANT_MAGASINS_23=SCENES_23.map(s=>({id:s.id,key:s.key,name:s.titre,nom:s.titre,kind:'scene',family:'restaurant23-scene',category:'Scènes animées — lot23',size:MESURES_23[s.id]||[6.1,2.7,5.1],placement:'sol',defaultY:0,finish:'inox',finishOptions:[],quality:'Illustration ; préparation non installée, non publiée ; à valider par Brahim',keywords:s.theme+' '+s.variante+' '+s.titre,theme:s.theme,variante:s.variante,source:s.source,sourceUrl:s.sourceUrl,portee:s.portee,validation:s.validation}));
