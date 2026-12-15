import {DANGERS,SOURCES} from '../chasse-aux-dangers/lieux.mjs';
const image=id=>'../chef-doeuvre/mon-restaurant/vignettes/'+id+'.webp';
const option=(id,label,model,correct=false)=>({id,label,image:image(model),correct});
const choices=(good,bad1,bad2)=>[bad1,good,bad2];
const carry=(item,zone,instruction,cuts=true)=>({kind:'carry',item,zone,instruction,cuts});
const equip=(id,part,label)=>({prompt:'Et pour toi ?',kind:'equip',action:{kind:'equip',equipment:id,part,instruction:'Glisse '+label+' sur '+(part==='feet'?'les pieds':part==='hand'?'la main':'le buste')+'.'},choices:choices(option(id,label,id,true),option('charlotte','Charlotte','epi-charlotte'),option('moufle','Moufle anti-chaleur','epi-gant-chaleur'))});
const task=(prompt,action,good,bad1,bad2)=>({prompt,action,choices:choices(good,bad1,bad2)});
const d=DANGERS['cuisine-resto'][1];
export const CUISINE={
 id:'cuisine-mission-1',title:'Avant le service',context:'Restaurant · 11 h · avant le service',
 spaces:['Cuisine','Plonge','Réserve'],activities:['Cuire','Découper','Laver et ranger','Réceptionner et ranger les livraisons'],
 sources:SOURCES,urgency:30,tourDuration:6,nextPlace:'Plonge — en préparation',
 scene:{floor:{width:10,depth:8},camera:{halfHeight:4.2,x:[-3.2,3.2],z:[-1.2,5.3]},avatarImage:image('resto8-apprenti'),navigation:{minX:-4.5,maxX:4.5,minZ:-3.5,maxZ:7.5,step:.25,passages:[{afterZ:3.5,minX:-.8,maxX:1.8}]},toolSurface:{item:'eau',color:'64a3b8',drain:[2.3,-1.2]},annexe:'reserve',player:{model:'resto8-apprenti',x:0,z:2.8},
 decor:[['fridge',-4.25,-3.1],['range',-2.5,-3.1],['sink',2.6,-3.1],['dishwasher',4,-3.1],['island',-.1,-.15],['shelf',-4.25,.4,Math.PI/2],['resto3-armoire-entretien',4.2,.3,-Math.PI/2],['handwash',4.25,-1.3,-Math.PI/2],['extinguisher',-.2,-3.75,0,false],['table',1,-3.15],['range',-3.6,-1.35],['table',-.9,-2.8,0,true,[.35,1,.7]],['sink',3.1,.2,0,true,[.8,1,.85]]],
 fixed:[{id:'resto2-support-couteaux',x:.5,z:-3.7,y:1},{id:'resto18-panier-siphon',x:2.3,z:-1.2,y:-.12}],
 tools:[{key:'panneau',id:'resto2-panneau-sol',name:'Panneau sol glissant',x:-4.45,z:1.95,scale:1.25},{key:'raclette',id:'resto2-raclette',name:'Raclette',x:-3.2,z:2.8},{key:'diable',id:'sec-diable',name:'Diable',x:1.1,z:2.9}],
 zones:{signal:{x:1.75,z:-.65,name:'Devant la flaque',pose:[1.6,0,-.65]},dry:{x:2.8,z:-1.5,name:'Flaque à essuyer'},rack:{x:.5,z:-3.35,name:'Barre aimantée',pose:[.5,1.3,-3.65]},repair:{x:3.6,z:2.25,name:'Bac rouge Hors service',pose:[4.35,.49,2.25]},load:{x:2.5,z:1.6,name:'Charger les cartons'},reserve:{x:.5,z:6.25,name:'Dans la réserve',pose:[.5,0,6.5]},shelf:{x:-3.8,z:.5,name:'Étagère loin des feux',pose:[-4.1,.65,.4]},cabinet:{x:3.7,z:.3,name:'Armoire à produits',pose:[4.1,.4,.3]}}
 },
 operators:[
 {model:'resto8-chef',name:'Karim',activity:'Il cuit et remue',pose:'remuer-casserole',x:-3.6,z:-.4},
 {model:'resto8-commis',name:'Inès',activity:'Elle découpe',pose:'couper-couteau',x:-1.25,z:-2.05},
 {model:'resto8-plongeur',name:'Lucie',activity:'Elle lave et range',pose:'remplir-lave-vaisselle',x:3.25,z:1.15}
 ],
 hazards:[
 {key:'eau',...d.find(x=>x.id==='eau'),object:{id:'resto2-eau-seau',x:2,z:-1.3},npc:2,stand:[3.05,-.8],accessory:'plates',situation:'Lucie passe sur le sol mouillé',event:'Lucie glisse',damage:'Entorse',cutText:'Panneau posé : Lucie fait le tour',steps:[
 task('Que fais-tu d’abord ?',carry('panneau','signal','Panneau → devant la flaque.'),option('signal','Poser le panneau','resto2-panneau-sol',true),option('wipe-first','Essuyer sans signaler','resto2-raclette'),option('shoes-first','Mettre seulement des chaussures','epi-chaussures')),
 task('Et maintenant ?',{kind:'tool',item:'raclette',zone:'dry',instruction:'Raclette → essuie en va-et-vient.'},option('wipe','Essuyer avec la raclette','resto2-raclette',true),option('wait','Attendre que cela sèche','resto2-eau-seau'),option('cover','Couvrir avec un carton','resto2-carton-passage')),
 equip('epi-chaussures','feet','chaussures antidérapantes')],wrong:'D’abord, protège Lucie !'},
 {key:'couteau',...d.find(x=>x.id==='couteau'),object:{id:'resto2-couteau-debord',x:.65,z:.4,y:.91},npc:1,stand:[1.8,.15],situation:'Inès passe près de la lame',event:'Inès heurte la lame',damage:'Coupure',cutText:'Couteau rangé sur la barre aimantée',steps:[
 task('Que fais-tu d’abord ?',carry('couteau','rack','Couteau → barre aimantée.'),option('rack','Ranger le couteau','resto2-support-couteaux',true),option('hide','Le cacher sous un torchon','epi-tablier'),option('glove-first','Mettre seulement un gant','epi-gant-coupure')),
 equip('epi-gant-coupure','hand','gant anti-coupure') ]},
 {key:'poele',...d.find(x=>x.id==='poele'),object:{id:'resto2-poele-exterieur',x:-.6,z:.25,y:.91},npc:0,stand:[-1.85,1.1],accessory:'dish',situation:'Karim passe avec un plat près du manche',event:'Le manche est accroché',damage:'Brûlure',cutText:'Manche tourné vers l’intérieur',steps:[
 task('Que fais-tu d’abord ?',{kind:'actuate',item:'poele',mode:'turn',correctModel:'resto2-casserole-interieur',direction:[-.6,0],instruction:'Glisse le manche vers l’intérieur.',cuts:true},option('turn','Rentrer le manche','resto2-casserole-interieur',true),option('heat','Augmenter le feu','resto2-poele-exterieur'),option('clothes-first','Mettre seulement une veste','epi-veste')),
 equip('epi-veste','torso','veste coton, manches longues') ]},
 {key:'rallonge',...d.find(x=>x.id==='rallonge'),object:{id:'resto2-rallonge',x:.1,z:1.6},npc:2,stand:[1.25,1.55],accessory:'trolley',situation:'Lucie passe près du fil abîmé',event:'Lucie trébuche sur le fil',damage:'Contusion',cutText:'Rallonge débranchée puis retirée du passage',steps:[
 task('Que fais-tu d’abord ?',{kind:'actuate',item:'rallonge',mode:'unplug',anchor:[.85,.055,1.75],direction:[0,.6],instruction:'Glisse la fiche hors de la prise.',cuts:false},option('unplug','Débrancher par la fiche','resto2-rallonge',true),option('tape','Mettre du ruban sur le fil','resto4-caisse-outils'),option('step','Passer par-dessus','epi-chaussures')),
 task('Et maintenant ?',carry('rallonge','repair','Rallonge → bac rouge Hors service.',true),option('remove','Retirer et faire remplacer','resto4-hors-service',true),option('repair-self','Réparer soi-même','resto4-caisse-outils'),option('reuse','Rebrancher la rallonge','resto2-rallonge')) ]},
 {key:'charge',...d.find(x=>x.id==='charge'),object:{id:'resto1-cartons',x:2.5,z:1.6},npc:1,stand:[1.6,2.1],situation:'Inès veut porter les cartons lourds',event:'Effort excessif en soulevant',damage:'Lombalgie',cutText:'Cartons chargés sur une aide à la manutention',steps:[
 task('Que fais-tu d’abord ?',{kind:'transport',item:'charge',tool:'diable',loadZone:'load',zone:'reserve',instruction:'Diable → cartons → réserve.',cuts:true},option('trolley','Utiliser un diable','sec-diable',true),option('lift','Tout porter à la main','resto1-cartons'),option('drag','Traîner les cartons','resto2-carton-passage')),
 equip('epi-chaussures','feet','chaussures de sécurité') ]},
 {key:'alcool',...d.find(x=>x.id==='alcool'),object:{id:'resto28-alcool-feux-risque',x:-2.2,z:-2.95,y:.94,scale:1.4},npc:0,stand:[-2.4,-2],situation:'Karim allume le feu près du produit inflammable',event:'Le produit s’enflamme',damage:'Brûlure',cutText:'Bidon rangé loin des feux',steps:[
 task('Que fais-tu d’abord ?',carry('alcool','shelf','Bidon → étagère loin des feux.'),option('away','Éloigner le produit vers l’étagère','shelf',true),option('cover','Couvrir le bidon','epi-tablier'),option('lower','Baisser seulement le feu','resto2-poele-exterieur')),
 equip('epi-veste','torso','veste en coton') ]},
 {key:'carton',...d.find(x=>x.id==='carton'),object:{id:'resto2-carton-passage',x:-2.6,z:1.8},npc:0,stand:[-1.7,2.2],accessory:'dish',situation:'Karim passe près du carton',event:'Karim bute sur le carton',damage:'Entorse',cutText:'Carton rangé, passage libéré',steps:[
 task('Que fais-tu d’abord ?',carry('carton','shelf','Carton → étagère.'),option('store','Ranger le carton','resto2-carton-passage',true),option('leave','Laisser, tout le monde le sait','resto1-cartons'),option('shoes-only','Mettre seulement des chaussures','epi-chaussures')),
 equip('epi-chaussures','feet','chaussures de sécurité') ]},
 {key:'produit',...d.find(x=>x.id==='produit'),object:{id:'resto5-eau-bouteille',x:1,z:-3.05,y:.94,scale:1.5},npc:1,stand:[2.15,-1.9],situation:'Inès confond désinfectant et eau',event:'Le produit est avalé par erreur',damage:'Intoxication',cutText:'Bouteille isolée, flacon sécurisé par le responsable',steps:[
 task('Que fais-tu d’abord ?',{...carry('produit','cabinet','Bouteille → armoire à produits.'),replace:'resto7-bidon-desinfectant'},option('cabinet','Isoler et prévenir le responsable','resto7-bidon-desinfectant',true),option('water','Verser dans une autre bouteille d’eau','resto5-eau-bouteille'),option('smell','Sentir pour reconnaître','resto7-bidon-detergent')),
 equip('epi-gant-chimique','hand','gants chimiques') ]}
 ]
};

// An order error belongs to this danger, across retries and local saves.
for(const h of CUISINE.hazards)for(const step of h.steps)for(const o of step.choices)o.orderError=!o.correct&&(/-first$|-only$/.test(o.id));

const shortNames={eau:'Flaque d’eau',couteau:'Couteau au bord',poele:'Manche vers l’extérieur',rallonge:'Rallonge abîmée',charge:'Cartons lourds',alcool:'Produit inflammable',carton:'Carton dans le passage',produit:'Bouteille de désinfectant'};
for(const h of CUISINE.hazards)h.nom=shortNames[h.key];

// The gesture is now automatic after one click; no manual carrying or dragging instruction.
for(const h of CUISINE.hazards)for(const step of h.steps)step.action.instruction=step.action.kind==='equip'?'Clique sur le bon EPI.':'Clique sur l’objet indiqué.';
