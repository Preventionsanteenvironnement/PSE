// Volumes originaux ; dimensions de repérage, pas de cotes fabricant.
const item=(id,name,section,kind,size,keywords='')=>({id:'service-'+id,name,category:'Service à table · '+section,family:'table-service',serviceKind:kind,size,defaultY:.754,quality:'Modèle 3D original de repérage · dimensions indicatives',keywords:(name+' '+keywords+' service restaurant dresser table').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),collection:'Dresser et servir',version:1,origine:'Géométrie procédurale originale Atelier PSE',limites:'Objet pédagogique ; les accessoires ne sont pas attachés automatiquement à leur support.'});
export const SERVICE=[
 item('fourchette','Fourchette de table','Couverts','fork',[.025,.008,.205]),
 item('couteau','Couteau de table','Couverts','knife',[.025,.010,.225]),
 item('cuillere-soupe','Cuillère à soupe','Couverts','spoon',[.042,.014,.195]),
 item('cuillere-cafe','Cuillère à café','Couverts','teaspoon',[.029,.010,.135]),
 item('tasse','Tasse','Vaisselle','cup',[.108,.085,.080]),
 item('soucoupe','Soucoupe','Vaisselle','saucer',[.145,.014,.145]),
 item('pichet','Pichet à eau','Verrerie','jug',[.165,.205,.135]),
 item('carafe','Carafe','Verrerie','carafe',[.110,.240,.110]),
 item('plateau','Plateau de service','Présentation','tray',[.450,.025,.320]),
 item('serviette','Serviette de table pliée','Linge','napkin',[.200,.008,.200]),
 item('set','Set de table','Linge','placemat',[.440,.003,.320]),
 item('corbeille','Corbeille à pain','Présentation','basket',[.240,.065,.170]),
 item('pince','Pince de service','Couverts','tongs',[.055,.025,.250]),
 item('saladier','Saladier','Vaisselle','salad-bowl',[.250,.105,.250]),
 item('ramequin','Ramequin','Vaisselle','ramekin',[.085,.045,.085]),
 item('bol','Bol','Vaisselle','bowl',[.145,.075,.145]),
 item('verre-pied','Verre à pied','Verrerie','stem-glass',[.090,.200,.090]),
 item('assiette-creuse','Assiette creuse','Vaisselle','soup-plate',[.240,.038,.240]),
 item('cloche','Cloche de service','Présentation','cloche',[.285,.150,.285]),
 item('porte-menu','Porte-menu de table','Présentation','menu',[.120,.175,.090],'menu carte')
];
