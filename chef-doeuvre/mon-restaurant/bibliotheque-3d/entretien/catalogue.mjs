// Matériel générique de repérage. Pas de prescription de produit ou de dosage.
const item=(id,name,section,kind,size,surfacePlacement)=>({id:'ent-'+id,name,category:'Entretien · '+section,family:'cleaning-tool',cleaningKind:kind,size,surfacePlacement,defaultY:0,quality:'Modèle 3D original de repérage · dimensions indicatives',keywords:(name+' '+section+' nettoyage entretien').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),collection:'Nettoyer et ranger',version:1,origine:'Géométrie procédurale originale Atelier PSE',limites:'Matériel générique ; aucun produit, dosage ou protocole de nettoyage prescrit.'});
export const ENTRETIEN=[
 item("balai","Balai de balayage","Sols","broom",[0.32, 1.4, 0.11],false),
 item("lave-pont","Balai lave-pont","Sols","deckbrush",[0.3, 1.4, 0.1],false),
 item("raclette","Raclette de sol","Sols","squeegee",[0.55, 1.45, 0.065],false),
 item("pelle","Pelle à poussière","Ramasser","dustpan",[0.26, 0.09, 0.35],true),
 item("balayette","Balayette","Ramasser","handbrush",[0.085, 0.065, 0.3],true),
 item("balai-franges","Balai à franges","Sols","mop",[0.27, 1.45, 0.25],false),
 item("essoreur","Essoreur pour seau","Lavage","wringer",[0.21, 0.23, 0.2],true),
 item("pulverisateur","Flacon pulvérisateur","Accessoires","spray",[0.1, 0.28, 0.085],true),
 item("flacon","Flacon de produit non identifié","Accessoires","bottle",[0.09, 0.24, 0.09],true),
 item("eponge","Éponge à récurer","Surfaces","sponge",[0.14, 0.035, 0.09],true),
 item("lavette","Lavette microfibre pliée","Surfaces","cloth",[0.2, 0.008, 0.2],true),
 item("brosse-main","Brosse à main","Surfaces","scrubbrush",[0.08, 0.085, 0.18],true),
 item("goupillon","Goupillon","Surfaces","bottlebrush",[0.055, 0.055, 0.34],true),
 item("panneau","Panneau « Sol glissant »","Signalisation","sign",[0.3, 0.62, 0.34],false),
 item("sac","Sac-poubelle vide","Déchets","bag",[0.35, 0.45, 0.26],true),
 item("racloir","Racloir manuel","Surfaces","scraper",[0.12, 0.025, 0.21],true),
 item("papier","Rouleau de papier essuie-tout","Essuyage","paperroll",[0.14, 0.26, 0.14],true),
 item("distributeur","Distributeur de savon à poser","Hygiène des mains","dispenser",[0.09, 0.22, 0.11],true),
 item("pelle-manche","Pelle à long manche","Ramasser","longpan",[0.28, 0.95, 0.3],false),
 item("bac","Bac de rangement du petit matériel","Rangement","storagebox",[0.42, 0.18, 0.28],true)
];
export const EXISTANTS=['cleaning-cart','bucket','bin','mop-rack'];
