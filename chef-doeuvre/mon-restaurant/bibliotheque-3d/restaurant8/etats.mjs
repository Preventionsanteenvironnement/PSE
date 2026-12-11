import {ACTIONS} from './gestes.mjs';
const allowed=new Set(['action','secondes','ouverture','actif','intensite','temperature','temperatureAutomatique','etalement','interieur']);
export function lireEtat8(g){const u=g.userData,r={};if(u.poser){r.action=u.action||'repos';r.secondes=u.temps||0;}if(u.ouvrir)r.ouverture=u.ouverture||0;if(u.animer){r.secondes=u.temps||0;r.actif=u.actif!==false;r.intensite=u.intensite??1;}if(u.reglerTemperature){r.temperature=u.temperature??3;r.temperatureAutomatique=u.temperatureAutomatique===true;}if(u.etaler)r.etalement=u.etalement||0;if(u.vueInterieure)r.interieur=!!u.interieur;return r;}
export function appliquerEtat8(g,state){const u=g.userData;if(!state||Array.isArray(state)||typeof state!=='object')throw Error('État8 invalide');for(const [k,v]of Object.entries(state)){
 if(!allowed.has(k))throw Error('Clé inconnue '+k);
 const method=k==='action'?'poser':k==='ouverture'?'ouvrir':k==='temperature'||k==='temperatureAutomatique'?'reglerTemperature':k==='etalement'?'etaler':k==='interieur'?'vueInterieure':k==='secondes'?u.poser?'poser':'animer':'animer';if(!u[method])throw Error('État incompatible '+k);
 if(['actif','temperatureAutomatique','interieur'].includes(k)){if(typeof v!=='boolean')throw Error('Booléen attendu '+k);}
 else if(k==='action'){if(!ACTIONS.includes(v))throw Error('Action inconnue');}
 else {if(!Number.isFinite(v))throw Error('Valeur non finie '+k);if(k==='temperature'&&(v< -99||v>199))throw Error('Température hors plage');if(['ouverture','etalement','intensite'].includes(k)&&(v<0||v>1))throw Error('Valeur hors 0–1');if(k==='secondes'&&v<0)throw Error('Temps négatif');}
 }
 const s={...lireEtat8(g),...state};if(u.ouvrir&&'ouverture'in s)u.ouvrir(s.ouverture);if(u.poser)u.poser(s.action,s.secondes);if(u.reglerTemperature){u.reglerTemperature(s.temperature);u.temperatureAutomatique=s.temperatureAutomatique;}
 if(u.animer){u.animer(s.secondes,{active:s.actif,intensite:s.intensite});if(u.reglerTemperature&&!s.temperatureAutomatique)u.reglerTemperature(s.temperature);}if(u.etaler)u.etaler(s.etalement);if(u.vueInterieure){u.vueInterieure(s.interieur);u.interieur=s.interieur;}
 return g;
}
