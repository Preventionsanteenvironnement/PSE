import {OFFRE_20} from './donnees.mjs';import {MESURES} from './mesures.mjs';
export const RESTAURANT_MAGASINS_20=OFFRE_20.map(s=>({...s,category:'Restaurant — '+s.zone,family:'restaurant20-prop',size:MESURES[s.id],finish:'inox',finishOptions:[],quality:'Volume générique métrique ; dimensions de conception indicatives ; non installé, non publié',keywords:s.name+' '+s.zone+' restaurant20'}));
