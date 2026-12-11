// Cotes indicatives de repérage ; aucune dimension fabricant ni certification.
const item=(id,name,section,kind,size)=>({id:'prep-'+id,name,category:'Préparation culinaire · '+section,family:'kitchen-utensil',serviceKind:kind,size,defaultY:.9345,quality:'Modèle 3D original de repérage · dimensions indicatives',keywords:(name+' '+section+' cuisine ustensile').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),collection:'Préparer et cuisiner',version:1,origine:'Géométrie procédurale originale Atelier PSE',limites:'Accessoire indépendant ; dimensions indicatives, pas de simulation de découpe ou de cuisson.'});
export const USTENSILES=[
 item("casserole","Casserole","Cuisson","saucepan",[0.22, 0.15, 0.4]),
 item("marmite","Marmite à deux anses","Cuisson","stockpot",[0.38, 0.29, 0.3]),
 item("sauteuse","Sauteuse","Cuisson","saute",[0.29, 0.11, 0.52]),
 item("poele","Poêle","Cuisson","pan",[0.28, 0.065, 0.5]),
 item("couvercle","Couvercle de cuisson","Cuisson","lid",[0.29, 0.055, 0.29]),
 item("fouet","Fouet de cuisine","Mélanger","whisk",[0.065, 0.065, 0.32]),
 item("spatule","Spatule coudée","Mélanger","spatula",[0.065, 0.035, 0.32]),
 item("maryse","Maryse souple","Mélanger","scraper",[0.06, 0.018, 0.3]),
 item("louche","Louche","Servir et égoutter","ladle",[0.09, 0.075, 0.34]),
 item("ecumoire","Écumoire","Servir et égoutter","skimmer",[0.115, 0.025, 0.36]),
 item("chinois","Chinois","Servir et égoutter","chinois",[0.2, 0.18, 0.36]),
 item("passoire","Passoire à deux anses","Servir et égoutter","colander",[0.34, 0.14, 0.26]),
 item("planche","Planche à découper","Découper","board",[0.45, 0.02, 0.3]),
 item("couteau-chef","Couteau de chef","Découper","chef",[0.05, 0.022, 0.34]),
 item("couteau-office","Couteau d’office","Découper","paring",[0.024, 0.018, 0.19]),
 item("econome","Économe","Découper","peeler",[0.055, 0.025, 0.17]),
 item("rouleau","Rouleau à pâtisserie","Pâtisserie","rolling",[0.42, 0.065, 0.065]),
 item("pinceau","Pinceau de cuisine","Pâtisserie","brush",[0.045, 0.018, 0.22]),
 item("bac-gastro","Bac gastronorme","Contenants","gastro",[0.325, 0.1, 0.265]),
 item("verre-mesureur","Verre mesureur","Contenants","measure",[0.16, 0.19, 0.13])
];
