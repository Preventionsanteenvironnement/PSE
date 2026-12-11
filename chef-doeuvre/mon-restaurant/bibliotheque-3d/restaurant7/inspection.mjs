import {T,box,cyl,ell,rod,part,reuse,label,bin,tray,shelf,paper,mat,mesh,batch,CLEAR,STEEL,WHITE,DARK,RED,BLUE,WOOD,GREEN} from './commun.mjs';
import {creerPersonneAnimee} from '../restaurant/animes.mjs';
export const NON_CONFORMITES={
 dlc:{constat:'DLC du 10/12/2026 ; scène fictive du 11/12/2026',suite:'Isoler, identifier et signaler au responsable ; ne pas changer la date. DDM distincte de DLC.'},
 carton:{constat:'Carton de transport en zone de production',suite:'Déconditionner à la réception selon organisation locale ; évacuer le carton.'},
 poubelle:{constat:'Collecteur sans couvercle',suite:'Rééquiper et maintenir fermé selon le dispositif local.'},
 denree:{constat:'Préparation découverte',suite:'Protéger et identifier selon le PMS ; évaluer une éventuelle contamination.'},
 'cru-dessert':{constat:'Viande crue au-dessus du dessert prêt à consommer',suite:'Séparer et protéger ; évaluer les denrées exposées, ne pas seulement permuter.'},
 sonde:{constat:'Sonde visiblement souillée',suite:'Mettre hors usage, nettoyer/désinfecter selon protocole du matériel.'},
 'lave-mains':{constat:'Lave-mains encombré',suite:'Libérer et maintenir le poste accessible et équipé.'},
 cahier:{constat:'Relevé absent',suite:'Effectuer un contrôle réel et tracer la mesure ; ne pas inventer le passé.'},
 plan:{constat:'Surface souillée',suite:'Écarter les denrées puis appliquer le plan local de nettoyage/désinfection.'},
 cheveux:{constat:'Cheveux non couverts en production',suite:'Revêtir la tenue d’hygiène prévue avant reprise.'},
 bijou:{constat:'Bracelet porté au poste alimentaire',suite:'Retirer et ranger avant reprise selon règles locales.'},
 nuisible:{constat:'Indice de présence de nuisibles',suite:'Protéger les denrées, signaler, faire appliquer et suivre le plan nuisibles ; pas un simple effacement.'},
 afficheur:{constat:'Afficheur à +12 °C pour cette enceinte positive fictive',suite:'Contrôler, isoler les denrées concernées, signaler et tracer ; ne pas remettre une valeur rassurante arbitrairement.'}
};
export function inspecteur(){const g=creerPersonneAnimee({role:'client',sex:'homme',tenue:'ville',skin:'#a56d4e',hairStyle:'court',finish:'blue',lunettes:true});const badge=part(g,'badge-DDPP',.16,1.35,.17);box(badge,.15,.09,.01,0,0,0,WHITE);label(badge,'DDPP',.13,.06,0,0,.006);
 const docs=part(g,'porte-documents',-.39,.7,0);box(docs,.25,.32,.07,0,.16,0,WOOD);tablette(docs,.0,.35,0);
 const tool=part(g,'matériel-de-contrôle',.36,.8,.04);lampe(tool,0,.13,.0);reuse(tool,'sec-sonde',0,.02,0);ecouvillon(tool,0,-.09,.0);g.userData.materiel=['porte-documents','tablette','lampe torche','thermomètre sonde','écouvillon'];return g;}
export function lampe(g,x=0,y=0,z=0){const p=part(g,'lampe-torche',x,y,z);const body=cyl(p,.028,.17,0,0,0,DARK);body.rotation.x=Math.PI/2;const head=cyl(p,.039,.045,0,0,.105,STEEL);head.rotation.x=Math.PI/2;const lens=cyl(p,.032,.003,0,0,.13,WHITE);lens.rotation.x=Math.PI/2;return p;}
export function ecouvillon(g,x=0,y=0,z=0){const p=part(g,'écouvillon',x,y,z);rod(p,[-.085,0,0],[.085,0,0],.0035,WHITE);ell(p,.076,0,0,.023,.009,.009,WHITE);box(p,.195,.026,.027,0,0,0,CLEAR);return p;}
export function tablette(g,x=0,y=0,z=0){const p=part(g,'tablette',x,y,z);box(p,.25,.017,.32,0,.01,0,DARK);box(p,.22,.004,.275,0,.021,0,mat('#7aaba3'));const paperDoc=paper(p,'Contrôle / signalement',.19,.25,0,.025,0);return p;}
export function nonConformite(s){const g=new T.Group(),common=part(g,'support-constant'),bad=part(g,'constat'),good=part(g,'après-intervention');let activePerson;
 if(s.nc==='dlc'){reuse(common,'resto2-viande-filmee');const l=label(common,'DLC : 10/12/2026',.4,.07,0,.11,.14);label(bad,'Scène : 11/12/2026',.44,.05,0,.19,.14);label(good,'À ISOLER — responsable',.44,.07,0,.19,.14);box(good,.47,.02,.32,0,.014,0,RED);}
 else if(s.nc==='carton'){reuse(bad,'sec-carton');box(good,.45,.012,.4,0,.007,0,WHITE);}
 else if(s.nc==='poubelle'){bin(common,0,0,GREEN);box(good,.46,.035,.46,0,.715,0,GREEN);rod(good,[0,.73,0],[.15,.73,0],.018,DARK);}
 else if(s.nc==='denree'){tray(common,0,0,0,.42,.3,.06);reuse(common,'resto5-riz-cuit',0,.04,0);box(good,.44,.012,.32,0,.108,0,CLEAR);label(good,'Traçabilité / lot',.22,.04,0,.05,.16);}
 else if(s.nc==='cru-dessert'){shelf(common);for(const [p,meatY,dessertY]of [[bad,1.2,.7],[good,.2,1.2]]){reuse(p,'resto2-viande-filmee',-.22,meatY,0);reuse(p,'resto5-plat-mousse-chocolat',.23,dessertY,0);if(p===good){tray(p,.23,dessertY-.01,0,.42,.35,.15);box(p,.44,.012,.36,.23,dessertY+.15,0,CLEAR);}}}
 else if(s.nc==='sonde'){reuse(common,'sec-sonde');for(let i=0;i<5;i++)ell(bad,-.04+i*.025,.026,.025,.014,.006,.014,mat('#7b5736'));}
 else if(s.nc==='lave-mains'){reuse(common,'resto3-lave-mains-genou',0,.61,0);reuse(bad,'resto1-cagette',0,.90,0);reuse(bad,'resto2-cagette-legumes',0,.99,0);}
 else if(s.nc==='cahier'){paper(bad,'Contrôle à renseigner');paper(good,'Contrôle / signalement',.44,.3,0,0,0,true);}
 else if(s.nc==='plan'){reuse(common,'table');for(let i=0;i<12;i++)ell(bad,-.65+(i%4)*.36,.947,-.23+Math.floor(i/4)*.21,.07,.004,.05,mat('#70553b'));}
 else if(s.nc==='cheveux'){activePerson=creerPersonneAnimee({role:'equipe',tenue:'service',sex:'femme',hairStyle:'long-attache',skin:'#dba279',finish:'white'});common.add(activePerson);const cap=part(good,'charlotte',0,1.73,0);ell(cap,0,.04,0,.16,.085,.15,WHITE);}
 else if(s.nc==='bijou'){const skin=mat('#dba279');cyl(common,.075,.22,0,.075,0,skin);const jewel=mesh(bad,new T.TorusGeometry(.079,.012,6,20),mat('#d6ae47',.55));jewel.rotation.x=Math.PI/2;jewel.position.y=.075;}
 else if(s.nc==='nuisible'){box(common,.42,.009,.28,0,.0045,0,WHITE);for(let i=0;i<6;i++)ell(bad,-.15+i*.06,.014,(i%2)*.08-.04,.012,.006,.019,DARK);label(good,'INDICE — SIGNALER',.38,.05,0,.06,.12);box(good,.15,.045,.12,0,.03,0,RED);}
 else if(s.nc==='afficheur'){box(common,.28,.14,.04,0,.07,0,DARK);label(common,'+12 °C',.24,.09,0,.072,.022);label(good,'Contrôle / signalement',.25,.04,0,.17,.025);box(good,.03,.03,.015,.1,.132,.029,RED);}
 else throw Error('Non-conformité inconnue '+s.nc);
 // Merge the two static states separately. Characters stay articulated.
 if(!activePerson){for(const p of [common,bad,good]){const m=batch(p);g.remove(p);if(p===bad)g.userData.bad=m;if(p===good)g.userData.good=m;g.add(m);}}else{g.userData.bad=bad;g.userData.good=good;}
 g.userData.corriger=(oui=true)=>{g.userData.bad.visible=!oui;g.userData.good.visible=!!oui;g.userData.corrige=!!oui;};g.userData.constat=NON_CONFORMITES[s.nc].constat;g.userData.suite=NON_CONFORMITES[s.nc].suite;g.userData.corriger(false);return g;
}
