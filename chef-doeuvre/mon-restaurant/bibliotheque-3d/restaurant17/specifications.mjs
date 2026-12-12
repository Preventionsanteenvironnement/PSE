import {ALIMENTS,PLATS,OEUFS,BASES,DRESSAGE,DETAILS,LIBELLES,idDressage} from './donnees.mjs';
const entry=(slug,name,packet,kind,extra={})=>({id:'resto17-'+slug,name,nom:name,packet,kind,family:'restaurant17-prop',category:['','Aliments en préparation','Œufs','Préparations de base','Dressage','Détails supplémentaires'][packet],placement:'table',pose:'dessus',defaultY:0,finish:'white',finishOptions:[],size:[.3,.1,.3],quality:'Volumes métriques génériques originaux. Aspect illustratif ; aucune sécurité alimentaire déduite du rendu.',sourceDetails:['SOURCES_ET_CONCEPTION.md — vocabulaire et limites'],keywords:[slug,kind,'cuisine','préparation'],...extra});
export const SPECIFICATIONS_17=[
 ...ALIMENTS.flatMap(a=>a.etats.filter(e=>!a.reemplois[e]).map(e=>entry(a.id+'-'+e,a.nom+' — '+LIBELLES[e],1,'aliment',{aliment:a.id,etat:e,taillage:a.tailles,cuissons:a.cuissons,sanitaire:['avarie','moisi'].includes(e)?'Écarter et signaler selon le PMS. Aucune décontamination représentée.':null}))),
 ...OEUFS.map(([id,n])=>entry(id,n,2,'oeuf',{variante:id})),
 ...BASES.filter(([id])=>id!=='pate-crepes-cuite').map(([id,n])=>entry(id,n,3,'base',{variante:id,animated:['pate-levee','liquide-bout','huile-fume'].includes(id),danger:id==='huile-fume'})),
 ...PLATS.flatMap(p=>['correct','rate'].map(q=>entry(idDressage(p.id,q).slice(8),p.nom+' — dressage '+(q==='rate'?'raté':'correct'),4,'dressage',{plat:p.id,qualite:q}))),
 ...DRESSAGE.map(([id,n])=>entry(id,n,4,'accessoire',{variante:id})),
 ...DETAILS.map(([id,n])=>entry(id,n,5,'detail',{variante:id}))
];
