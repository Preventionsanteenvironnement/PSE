// economie.mjs — règles du jeu « Mon restaurant » (chef-d'œuvre CAP PSR).
// Tout est réglable ici : prix, gains, magasins, sols, contrôle du restaurant, objectifs.
// Les montants sont une PROPOSITION à valider par Brahim (11/12/2026).

export const VERSION = 1;
export const PIECES_DEPART = 2500;          // budget de départ en euros (scénario 1 : le restaurant est vide)
export const PIECES_ESSAI = 5000;            // codes ESSAI / PROF : tout essayer
export const GAINS = {
  exoPremier: 30,      // exercice d'une séance réussi la première fois
  exoRefait: 5,        // refait plus tard (une fois par jour et par exercice)
  quizBonne: 2,        // quiz des équipements : par bonne réponse
  quizParfait: 10,     // 5 sur 5
  quizParJour: 5,      // manches de quiz récompensées par jour
  controle: 25,        // point du contrôle du restaurant rempli (une seule fois)
  parcours3d: 5,       // × la note sur 20 d'un parcours du plateau 3D (une seule fois)
  objectif: 20,        // étape du guide terminée
  client: 2,           // service : par client servi (+ bonus décoration, jusqu'à +3)
  servicesParJour: 3,  // services payés par jour (ensuite : pour le plaisir)
  incident: 10,        // danger écarté pendant le service (+5 sans erreur)
};
export const REVENTE = 0.5;                  // (ancien) revendre = la moitié du prix

// ── Les étoiles (règle de Brahim, 14/12/2026) : plus d'argent dans le jeu. ──
// Les gains ci-dessus restent comptés en points (champ « gagne ») : 10 points = 1 étoile.
// Les étoiles se GAGNENT (exercices, questions, missions) et ne se dépensent JAMAIS : elles débloquent du matériel.
export const POINTS_PAR_ETOILE = 10;
export const etoilesGagnees = e => Math.floor((+e?.gagne || 0) / POINTS_PAR_ETOILE);
export const enEtoiles = n => String(Math.round(n / POINTS_PAR_ETOILE * 10) / 10).replace('.', ',');

// ── Le bâtiment de départ (mètres ; origine au centre ; z positif = façade) ──
export const PIECES = [];  // rempli par appliquerModele()
// Murs droits ; « portes » = ouvertures [début, fin] le long du mur ; ext = mur extérieur (s'abaisse face à la caméra).
export const MURS = [];    // rempli par appliquerModele()
export const HAUTEUR_MUR = 2.6;

// ── Sols (texture dessinée par le jeu) ──
export const SOLS = [
  { id: 'carrelage-beige', nom: 'Carrelage beige',   prix: 0,  motif: 'carreaux', c1: '#e6d7b8', c2: '#d6c39d' },
  { id: 'carrelage-gris',  nom: 'Carrelage gris',    prix: 0,  motif: 'carreaux', c1: '#d9dcd8', c2: '#c3c8c3' },
  { id: 'parquet-clair',   nom: 'Parquet clair',     prix: 0,  motif: 'parquet',  c1: '#d8b483', c2: '#c69c66' },
  { id: 'terrasse-bois',   nom: 'Lames de terrasse', prix: 0,  motif: 'lames',    c1: '#b98a5b', c2: '#9f7347' },
  { id: 'carrelage-blanc', nom: 'Carrelage blanc',   prix: 0, motif: 'carreaux', c1: '#f4f3ee', c2: '#dedcd4' },
  { id: 'resine-verte',    nom: 'Résine verte',      prix: 0, motif: 'uni',      c1: '#7fa58f', c2: '#6f9580' },
  { id: 'resine-bleue',    nom: 'Résine bleue',      prix: 0, motif: 'uni',      c1: '#7d9fb7', c2: '#6c8ea6' },
  { id: 'damier',          nom: 'Damier noir et blanc', prix: 0, motif: 'damier', c1: '#f1efe8', c2: '#33363a' },
  { id: 'parquet-fonce',   nom: 'Parquet foncé',     prix: 0, motif: 'parquet',  c1: '#8d5f3c', c2: '#74492b' },
  { id: 'terre-cuite',     nom: 'Tomettes',          prix: 0, motif: 'hexa',     c1: '#c9774e', c2: '#b0623c' },
  { id: 'beton-cire',      nom: 'Béton ciré',        prix: 0, motif: 'uni',      c1: '#b8b5ae', c2: '#a7a39b' },
  { id: 'moquette-rouge',  nom: 'Moquette bordeaux', prix: 0, motif: 'uni',      c1: '#8e3b46', c2: '#7d313c' },
  // Lot 6 de Codex : sols professionnels (noms du catalogue du bâtiment).
  { id: 'cuisine-gres-antiderapant', nom: 'Carrelage antidérapant de cuisine', prix: 0 },
  { id: 'cuisine-resine-gorge', nom: 'Résine de cuisine, bords arrondis', prix: 0 },
  { id: 'pvc-homogene', nom: 'Sol PVC en rouleau', prix: 0 }, { id: 'terrazzo', nom: 'Terrazzo', prix: 0 },
  { id: 'gres-grand-format', nom: 'Grand carrelage', prix: 0 }, { id: 'beton-balaye', nom: 'Béton balayé (dehors)', prix: 0 },
];
export const PEINTURES = [
  { id: 'creme', nom: 'Crème', c: '#efe7d6', prix: 0 }, { id: 'blanc', nom: 'Blanc', c: '#f7f6f2', prix: 0 },
  { id: 'sauge', nom: 'Vert sauge', c: '#b9c9b0', prix: 0 }, { id: 'ciel', nom: 'Bleu ciel', c: '#bcd3e3', prix: 0 },
  { id: 'lavande', nom: 'Lavande', c: '#cbbfe0', prix: 0 }, { id: 'violet', nom: 'Violet du Petit Gourmet', c: '#815b80', prix: 0 },
  { id: 'abricot', nom: 'Abricot', c: '#f2c39a', prix: 0 }, { id: 'terracotta', nom: 'Terracotta', c: '#d88563', prix: 0 },
  { id: 'jaune', nom: 'Jaune soleil', c: '#f3d77a', prix: 0 }, { id: 'ardoise', nom: 'Gris ardoise', c: '#6e7a82', prix: 0 },
];
// Règle de Brahim (11/12/2026) : construire est GRATUIT (murs, sols, peintures, agrandir).
// On paie seulement ce qu'on achète en magasin : équipement, mobilier, vaisselle, décoration.
export const AGRANDISSEMENTS = [
  { id: 'terrasse', nom: 'La terrasse', texte: 'Des tables dehors, au soleil.', prix: 0, etoiles: 20 },
];

// ── Ce qui se vend dans les magasins ──
const EXCLUS = /à confirmer|non identifié|repère|absent|retiré|démonstration|masse à préciser|scénario|intrus/i;
const EXCLUS_ID = new Set(['drain', 'grating', 'electrical-box', 'indicator-box', 'water-heater', 'radiator', 'blackboard', 'rotary-ladder', 'sterilizer', 'personnage-homme', 'personnage-femme']);

// Lot 28 de Codex (13/12/2026) : ce qui se vend, et dans quel magasin. Les états (plein, débordant, à risque, corrigé),
// les documents, les personnes et le camion servent au jeu (missions, dangers, collecte) : ils ne se vendent pas.
const R28 = [
  ['sanitaires', /^resto28-(toilettes-(clients|pmr|personnel-sas)|lavabo-detecteur|mains|wc-(hommes|femmes|pmr))$/],
  ['hygiene', /^resto28-((ordures|emballages|verre|biodechets|huiles)-vide|aire-tri|poubelle-(frontale|genou|clapet)|papier|tapis-decontamination|armoire-couteaux|desinsectiseur|rideau-mouches|brosse-ongles|canon-mousse|balai-brosse|tampon|vitres|manche-telescopique|lingettes|chiffon|zone-lavage-poubelles)$/],
  ['securite', /^resto28-(affiche-sgh|passages|tenue|etiquette|chute)$/],
  ['rangement', /^resto28-(casiers-aeres|terminal-inventaire|lecteur-code|zone-(decartonnage|economat|bureau))$/],
  ['prepa', /^resto28-(zone-legumerie|mini-mixeur|blender-chauffant|siphon-creme|chalumeau|billot|etiqueteuse|mallette-couteaux|meule|ciseaux-poisson|pince-aretes|aiguille-brider|batte|pochon|bahut|moules-patisserie|testeur-huile|bandelettes-huile)$/],
  ['cuisson', /^resto28-(plancha|coup-feu|friteuse-zone|fourneau-suspendu|cuiseur-refroidisseur|thermoplongeur|marmite-bascule|turbotiere|poissonniere|poelon-sucre|bassin-blancs)$/],
  ['salle', /^resto28-(gueridon|chariot-(fromages|desserts|infusions|linge-propre)|voiture-tranche|rechaud-salle|table-(ovale|demi-lune)|fauteuil|suggestions|molleton|napperon|nappe-ronde|carnet-commande)$/],
  ['vaisselle', /^resto28-(liteau|essuie-verres|torchon|assiette-pain|beurrier|sauciere|legumier|soupiere|plats-service|couverts-poisson|couteau-steak|cuillere-moka)$/],
  ['service', /^resto28-(plaque-chaude|bagasse|consigne|restes)$/],
];
const magasinR28 = it => /^resto28-/.test(it.id) ? (R28.find(([, re]) => re.test(it.id))?.[0] || null) : null;
export function enVente(it) {
  if (EXCLUS_ID.has(it.id) || EXCLUS.test(it.name)) return false;
  if (/^resto28-/.test(it.id)) return !!magasinR28(it);
  // Lot 10 : récompenses, trophées et galerie : elles se GAGNENT, elles ne s'achètent pas.
  if (/^resto10-/.test(it.id)) return false;
  // Lot 12 : les denrées (fruits, frais, épicerie, surgelés) servent aux courses et aux missions, pas au mobilier.
  if (/^resto12-/.test(it.id)) return false;
  // Lot 13 : les pâtisseries et pains dressés sont des produits, pas du matériel.
  if (/^resto13-/.test(it.id) && /dressés/.test(it.category || '')) return false;
  // Lots 16 à 18 : les avant/après, les aliments, les dressages et les scènes animées servent aux missions, pas à la vente.
  if (/^resto16-/.test(it.id) && /avant après/i.test(it.category || '')) return false;
  if (/^resto1[78]-/.test(it.id) && !/^resto18-/.test(it.id)) return false;
  if (/^resto18-/.test(it.id) && /Scènes animées/.test(it.category || '')) return false;
  if (/^resto18-couverture-deployee$/.test(it.id)) return false;
  if (/^(epi-|repere-|psr-|sec-flaque|sec-verre-casse|sec-cable|sec-conserve|sec-carton-abime|sec-protecteur|sec-etiquette|sec-couvercle)/.test(it.id)) return false;
  if (/^Vestiaire|^Équipements individuels|^Personnages|Restaurant · Clients/.test(it.category)) return false;
  // Lot 1 de Codex : le mobilier de magasin sert au décor de la rue ; vitrine, porte et store vont avec la façade (plus tard).
  if (/^resto1-(gondole|etal|froid-libre-service|caisse-tapis|chariot|enseigne|vitrine|porte-vitree|store)$/.test(it.id)) return false;
  // Lot 2 : les personnes, les plats servis, les incidents (le jeu les fait apparaître), la rue et les denrées (chapitre « courses ») ne se vendent pas.
  if (/^Restaurant 2 · (A|E)/.test(it.category)) return false;
  if (/^resto2-(assiette-|plateau-repas|addition|verre-eau)/.test(it.id)) return false;
  if (/^Restaurant 2 · C/.test(it.category) && !R2_PREVENTION.test(it.id)) return false;
  // Lot 4 : seuls le matériel de signalement et les affichages se vendent ; appareils abîmés, outils, personnes et tenues pliées servent au jeu.
  if (/^resto4-/.test(it.id)) return R4_VENTE.test(it.id);
  // Lot 5 : les ingrédients, plats servis, étiquettes et acheteurs servent aux chapitres « courses », « cuisine » et « vente ».
  if (/^resto5-/.test(it.id)) return R5_VENTE.test(it.id);
  // Lots 7, 8, 9 : seuls l'équipement, l'entretien, le self, l'événementiel et le décor de saison se vendent ;
  // boutiques, inspecteur, non-conformités, personnes, effets, denrées et plats servent aux missions.
  if (/^resto[789]-/.test(it.id)) return !!magasinR789(it);
  // Lot 3 : l'épicerie (chapitre « courses »), la rue et les personnages ne se vendent pas.
  if (/^Restaurant 3 · (10|11|14) /.test(it.category)) return false;
  return true;
}
const R4_VENTE = /^resto4-(hors-service|consignation|balisage|registre|signalements|telephone|consignes|plan-evacuation|tableau-accueil|bureau-recrutement)$/;
const R5_DECO = /^resto5-(jardin-aromatique|equipe-cadre)$/, R5_SERVICE = /^resto5-(comptoir-emporter|caisse|terminal|porte-menu|cloche-commande)$/, R5_RANGEMENT = /^resto5-(bac-deconditionnement|collecteur-cartons)$/;
const R5_VENTE = /^resto5-(jardin-aromatique|equipe-cadre|comptoir-emporter|caisse|terminal|porte-menu|cloche-commande|bac-deconditionnement|collecteur-cartons|sonde-produit|table-hotes|saladier|ramequins)$/;
function magasinR5(it) { const i = it.id; return !/^resto5-/.test(i) ? null : R5_DECO.test(i) ? 'deco' : R5_SERVICE.test(i) ? 'service' : R5_RANGEMENT.test(i) ? 'rangement' : i === 'resto5-sonde-produit' ? 'froid' : i === 'resto5-table-hotes' ? 'salle' : 'vaisselle'; }
// Lots 7 à 9 de Codex : le magasin de chaque objet vendu (null = sert seulement aux missions).
const R789 = [
  ['froid', /^resto7-(froid-positif|froid-negatif|enregistreur|cahier|entame)$|^resto8-anime-(froid-positif|froid-negatif|chambre-froide)$|^resto9-froid-temoins$/],
  ['rangement', /^resto7-(reserve-seche|reception|bacs-couvercle|chariot-plateau|quarantaine|fefo|retour)$|^resto8-anime-placard$/],
  ['hygiene', /^resto7-(local-dechets|pnd|bidon-.*|pulverisateurs|kit-.*|codes|monobrosse|gants-longs|fut-huiles|separateur|tri-identifie|temoins|fds|dosage|sechage|piege)$/],
  ['cuisson', /^resto8-anime-(four|micro-ondes)$|^resto9-crepiere$/],
  ['lavage', /^resto8-anime-capot$/],
  ['service', /^resto9-(glissiere|assiettes-chaud|remise-temperature|bain-marie|menu-self|chafing|urne)$/],
  ['salle', /^resto9-(projecteur|ecran-seminaire|passe-cable)$/],
  ['terrasse', /^resto9-(foodtruck-grand|eau-foodtruck|gaz-coffret)$/],
  ['vaisselle', /^resto9-couvert-/],
  ['deco', /^resto9-(couronne|centre-.*)$/],
];
// Lots 14 à 20 : lumière, rue, styles de salle, sécurité, détails, locaux du restaurant.
function magasinR1420(it) {
  const m = /^resto(14|15|16|18|20)-/.exec(it.id); if (!m) return null;
  const c = it.category || '', id = it.id;
  if (m[1] === '14') return /Rue et végétation/.test(c) || /cendrier|caniveau|potelet|bac-sel|arrosage|boite-lettres|numero-rue|range-parapluies/.test(id) ? 'terrasse' : /Détails du bâtiment/.test(c) ? 'batiment' : 'deco';
  if (m[1] === '15') return /Mobilier/.test(c) ? 'salle' : /Art de la table/.test(c) ? 'vaisselle' : 'deco';
  if (m[1] === '16') return 'securite';
  if (m[1] === '18') return /siphon|crepine|surverse|goupillon|brosse-joint|filtre-chicane|bac-condensats/.test(id) ? 'hygiene' : /grille-insectes/.test(id) ? 'hygiene' : /rail-bons|pince-bon|bobine|tiroir|protection-clavier|tampon-ardoise/.test(id) ? 'service' : /sangle|filet-roll|corniere|cale-roue/.test(id) ? 'rangement' : 'batiment';
  if (/sanitaires|douche|vestiaire|entretien/.test(c)) return 'hygiene';
  if (/bar|passe|office/.test(c)) return 'service';
  if (/froid/.test(c)) return 'froid';
  if (/plonge|buanderie/.test(c)) return 'lavage';
  if (/reserve|cave|quai/.test(c)) return 'rangement';
  if (/terrasse/.test(c)) return 'terrasse';
  if (/legumerie|cuisine-froide/.test(c)) return 'prepa';
  if (/bureau|entree/.test(c)) return 'salle';
  return 'batiment';
}
// Lots 11 et 13 : batterie de cuisine, gastronormes, boulangerie et machines.
function magasinR1113(it) {
  if (!/^resto1[13]-/.test(it.id)) return null;
  const c = it.category || '';
  if (/Cuisson/.test(c) || /^resto13-four/.test(it.id)) return 'cuisson';
  if (/Gastronormes|Rangement/.test(c)) return 'rangement';
  return 'prepa';
}
function magasinR789(it) { if (!/^resto[789]-/.test(it.id)) return null; const m = R789.find(([, re]) => re.test(it.id)); return m ? m[0] : null; }
// Lot 3 : le magasin vient du numéro et du nom de la famille.
function magasinR3(it) {
  const c = it.category || '';
  if (!/^Restaurant 3 · /.test(c)) return null;
  if (/Luminaires|Plantes|· 03 · Salle|· 12 /.test(c)) return 'deco';
  if (/· 13 /.test(c)) return 'terrasse';
  if (/Vaisselle/.test(c)) return 'vaisselle';
  if (/Cuisson/.test(c)) return 'cuisson';
  if (/Froid/.test(c)) return 'froid';
  if (/Préparation/.test(c)) return 'prepa';
  if (/Hygiène/.test(c)) return 'hygiene';
  if (/· 06 /.test(c)) return 'service';
  if (/Lavage/.test(c)) return 'lavage';
  if (/Sécurité/.test(c)) return 'securite';
  if (/· 09 /.test(c)) return 'rangement';
  return 'salle';
}
const R2_PREVENTION = /^resto2-(panneau-sol|raclette|bac-visible|support-couteaux|casserole-interieur|etiquette-produit|chariot-plateaux|gants-chaleur|gant-coupure)$/;
const R2_DECO = /^resto2-(lampe-pied|horloge-deco|etagere-bocaux|cadre-plat|paravent-vegetal|claire-voie|rideaux|frise|tapis-|cactus|olivier|monstera|herbes)/;
const R2_TERRASSE = /^resto2-(banc-terrasse|transat|guirlande|lampadaire-terrasse|bac-fleurs|auvent)$/;
// Magasins de la « rue commerçante ». Un objet va dans le premier magasin qui l'accepte.
export const MAGASINS = [
  { id: 'deco',      nom: 'Plantes et déco',     icone: '🪴', couleur: '#5f9b4c', texte: 'Plantes, tableaux, lumières.',      test: it => /^resto1-(plante|grande-plante|tableau|miroir|suspension|applique|tapis)/.test(it.id) || R2_DECO.test(it.id) },
  { id: 'terrasse',  nom: 'La terrasse',         icone: '⛱️', couleur: '#e0a030', texte: 'Parasols, tables, jardinières.',    test: it => /Restaurant · (Terrasse|Façade)/.test(it.category) || R2_TERRASSE.test(it.id) },
  { id: 'secu2',     nom: 'Sécurité',            icone: '🧯', couleur: '#d23c3c', texte: '', cache: true, test: it => /^resto2-(panneau-sol|support-couteaux|chariot-plateaux|gants-chaleur|gant-coupure|casserole-interieur|bac-visible)$/.test(it.id) },
  { id: 'hyg2',      nom: 'Hygiène',             icone: '🧼', couleur: '#3c9a5f', texte: '', cache: true, test: it => /^resto2-(raclette|etiquette-produit|conteneurs-tri|chariot-menage|bac-dilution)$/.test(it.id) },
  { id: 'rang2',     nom: 'Rangement',           icone: '📦', couleur: '#8a6a4b', texte: '', cache: true, test: it => /^resto2-(casiers|banc-vestiaire)$/.test(it.id) },
  { id: 'vais2',     nom: 'Vaisselle',           icone: '🍽️', couleur: '#3f7f9a', texte: '', cache: true, test: it => /^resto2-(carafe|corbeille-pain|plateau-serveur)$/.test(it.id) },
  { id: 'sanitaires', nom: 'Toilettes et vestiaires', icone: '🚻', couleur: '#5b7fa6', texte: 'Toilettes clients et PMR, vestiaire du personnel.', test: it => /^resto28-(toilettes|lavabo|wc-|mains)/.test(it.id) || ['locker'].includes(it.id) },
  { id: 'salle',     nom: 'Salle et décoration', icone: '🪑', couleur: '#d9822b', texte: 'Tables, chaises, service.',          test: it => /Restaurant/.test(it.category) || ['screen', 'napkins', 'pendant', 'coffee-counter', 'bread-counter'].includes(it.id) },
  { id: 'vaisselle', nom: 'La vaisselle',        icone: '🍽️', couleur: '#3f7f9a', texte: 'Assiettes, verres, couverts.',      test: it => /^Service à table|Vaisselle/.test(it.category) },
  { id: 'cuisson',   nom: 'Cuisson',             icone: '🔥', couleur: '#c2452d', texte: 'Fourneaux, fours, friteuse.',       test: it => /Cuisson$/.test(it.category) && !/^Préparation culinaire/.test(it.category) },
  { id: 'froid',     nom: 'Le froid',            icone: '❄️', couleur: '#4b8fc2', texte: 'Armoires froides, enregistreur.',   test: it => /Froid/.test(it.category) },
  { id: 'prepa',     nom: 'Préparation',         icone: '🔪', couleur: '#6e8b3d', texte: 'Tables, machines, ustensiles.',     test: it => /Préparation|Ustensiles|Machines/.test(it.category) },
  { id: 'lavage',    nom: 'Lavage et plonge',    icone: '🫧', couleur: '#2f8f87', texte: 'Plonges, lave-vaisselle.',          test: it => /Lavage/.test(it.category) },
  { id: 'rangement', nom: 'Rangement et chariots', icone: '📦', couleur: '#8a6a4b', texte: 'Armoires, étagères, chariots.',   test: it => /Rangement|Chariots|Mobilier|Manutention|Restaurant · Magasins/.test(it.category) },
  { id: 'service',   nom: 'Le self et le service', icone: '🧾', couleur: '#9a5aa5', texte: 'Banque, bain-marie, caisse.',     test: it => /Service/.test(it.category) },
  { id: 'hygiene',   nom: 'Hygiène et entretien', icone: '🧼', couleur: '#3c9a5f', texte: 'Lave-mains, poubelles, nettoyage.', test: it => /Hygiène|Entretien/.test(it.category) },
  { id: 'batiment',  nom: 'Bâtiment et technique', icone: '🔧', couleur: '#6b7280', texte: 'Portes, prises, ventilation, eau.', test: () => false },
  { id: 'securite',  nom: 'Sécurité',            icone: '🧯', couleur: '#d23c3c', texte: 'Extincteur, pharmacie, sorties.',   test: it => /Sécurité|Bâtiment/.test(it.category) },
];
const ALIAS = { secu2: 'securite', hyg2: 'hygiene', rang2: 'rangement', vais2: 'vaisselle' };
export function magasinDe(it) { const r28 = magasinR28(it); if (r28) return r28; if (/^resto4-(tableau-accueil|bureau-recrutement)$/.test(it.id)) return 'rangement'; if (/^resto4-/.test(it.id)) return 'securite'; const r3 = magasinR1420(it) || magasinR1113(it) || magasinR789(it) || magasinR5(it) || magasinR3(it); if (r3) return r3; const m = MAGASINS.find(m => m.test(it)); return m ? (ALIAS[m.id] || m.id) : 'rangement'; }

// Prix : selon la taille de l'objet (un gros équipement coûte plus cher), arrondi à 5.
const PRIX_FIXES = { 'resto1-parasol': 120, 'resto1-grande-plante': 70, 'resto1-plante-pot': 25, 'resto1-plante-fleurie': 30, 'resto1-tableau': 35, 'resto1-miroir': 45, 'resto1-suspension': 45, 'resto1-applique': 30, 'resto1-tapis': 25, 'resto1-nappe': 20, 'resto1-desserts': 40, 'resto1-banquette': 140, 'resto1-accueil': 160, 'resto1-ardoise': 35, 'resto2-cactus': 20, 'resto2-olivier': 80, 'resto2-monstera': 55, 'resto2-herbes': 15, 'resto2-guirlande': 30, 'resto2-horloge-deco': 30, 'resto2-cadre-plat': 35, 'resto2-frise': 20, 'resto2-rideaux': 40, 'resto2-bar-cafe': 260, 'resto2-vitrine-desserts': 220, 'resto2-fontaine-eau': 90, 'resto2-chaise-bebe': 35, extinguisher: 40, 'first-aid': 40, 'exit-sign': 30, soap: 15, paper: 15, handwash: 60, bin: 25, alarm: 20, emergency: 20 };
// Règle de Brahim (13/12/2026) : le matériel de sécurité ne s'achète pas. L'employeur doit le mettre en place
// (et fournir les équipements de protection individuelle) : il est fourni, l'élève le pose au bon endroit.
export function estSecurite(it) {
  if (!it) return false;
  return magasinDe(it) === 'securite' || /^Équipements individuels|^Vestiaire · (Tenues|Pieds)|^Signalisation de sécurité/.test(it.category || '') || /^epi-/.test(it.id);
}
// Mission 1 « J'équipe mon restaurant » (Brahim, 14/12/2026) : le gros matériel est libre dès le départ,
// avec la déco, les sols, les tables et les chaises. Le reste se débloque avec les étoiles gagnées.
export const MISSION1 = new Set([
  // cuisson
  'range', 'island', 'island-hood', 'oven', 'convection', 'griddle', 'fryer', 'resto8-anime-four', 'resto3-four-pizza', 'resto3-sauteuse-basculante', 'resto3-induction',
  'microwave', 'resto3-salamandre', 'resto28-plancha', 'resto28-coup-feu', 'resto28-friteuse-zone', 'resto3-marmite-pro', 'resto28-fourneau-suspendu', 'resto28-marmite-bascule', 'resto3-cuiseur-vapeur', 'hood', 'resto3-hotte-ilot',
  // froid
  'fridge', 'freezer', 'glass-fridge', 'blast-chiller', 'resto3-saladette', 'resto8-anime-froid-positif', 'resto8-anime-froid-negatif',
  // préparation, plonge, rangement, vestiaire
  'table', 'sink', 'double-sink', 'dishwasher', 'resto8-anime-capot', 'sorting-table', 'exit-table',
  'shelf', 'cabinet', 'blue-cabinet', 'low-cabinet', 'open-cabinet', 'locker', 'resto2-casiers', 'resto2-banc-vestiaire', 'resto3-casier-1', 'resto3-casier-2',
  // lave-mains et conteneurs de la cour
  'handwash', 'resto3-lave-mains-genou', 'resto3-lave-mains-pedale',
  'resto28-ordures-vide', 'resto28-emballages-vide', 'resto28-verre-vide', 'resto28-biodechets-vide', 'resto28-huiles-vide',
  'resto3-conteneur-verre', 'resto3-conteneur-emballages', 'resto3-conteneur-biodechets', 'resto3-conteneur-ordures', 'resto28-aire-tri',
  // self et vente à emporter
  // liste enrichie de l'inspection (Brahim, 15/12/2026)
  'bin', 'resto7-reception', 'resto28-zone-decartonnage', 'resto7-tri-identifie', 'resto3-armoire-entretien', 'resto2-chariot-menage', 'resto28-zone-lavage-poubelles', 'resto3-portant-clients', 'resto7-froid-negatif',
  'self-counter', 'bain-marie', 'tray-rail', 'resto3-self-entrees', 'resto3-self-chaud', 'resto3-self-desserts', 'resto3-self-pain', 'resto3-self-couverts', 'resto3-self-plateaux', 'resto3-self-eau', 'resto3-retour-plateaux', 'resto5-comptoir-emporter',
]);
const MOBILIER_SALLE = /table|chaise|tabouret|banquette|fauteuil|comptoir|desserte|buffet|\bbanc\b|pupitre|console|porte-manteau|portant/i;
const PAS_MOBILIER = /client|cliente|personne|équipe|façade|flaque|renvers|rallonge|carton|sac-poubelle|fumée|chambre froide|camion|vélo|arbre|abribus|kiosque|fontaine de place|livreur|inspect|fournisseur|agent|parent|chien|malvoyant|poussette|confettis|podium|coup de cœur|écran/i;
// Étoiles gagnées à atteindre pour débloquer le reste de chaque magasin (proposition à valider par Brahim).
export const SEUILS = { hygiene: 10, vaisselle: 10, rangement: 10, salle: 10, prepa: 15, froid: 15, lavage: 15, cuisson: 20, service: 20 };
export function seuil(it) {
  if (!it || estSecurite(it)) return 0;
  const m = magasinDe(it);
  if (m === 'deco' || m === 'sanitaires' || m === 'terrasse') return 0;
  if (MISSION1.has(it.id) || TABLES.includes(it.id) || CHAISES.includes(it.id)) return 0;
  if (m === 'salle' && MOBILIER_SALLE.test(it.name) && !PAS_MOBILIER.test(it.name)) return 0;
  return SEUILS[m] ?? 10;
}
// Conseillé selon le genre de restaurant (réglages) : montré en premier dans les magasins.
export const CONSEILLE = {
  restaurant: ['range', 'oven', 'resto28-coup-feu', 'resto3-salamandre', 'fridge', 'table', 'double-sink', 'dishwasher', 'shelf', 'hood'],
  cafeteria: ['oven', 'microwave', 'fridge', 'glass-fridge', 'table', 'sink', 'dishwasher', 'shelf', 'resto5-comptoir-emporter', 'bain-marie'],
  self: ['oven', 'resto3-marmite-pro', 'resto3-sauteuse-basculante', 'blast-chiller', 'fridge', 'table', 'double-sink', 'dishwasher', 'shelf', 'self-counter', 'tray-rail', 'resto3-retour-plateaux'],
  rapide: ['resto28-plancha', 'griddle', 'resto28-friteuse-zone', 'fryer', 'resto3-saladette', 'microwave', 'fridge', 'table', 'sink', 'dishwasher', 'shelf', 'resto5-comptoir-emporter'],
};
export function prix(it) {
  if (estSecurite(it)) return 0;
  if (PRIX_FIXES[it.id] != null) return PRIX_FIXES[it.id];
  const [w, h, d] = it.size, v = w * h * d, s = Math.max(w, d);
  let p = 15 + v * 70 + s * 25;
  if (/Cuisson|Froid|Lavage|Machines/.test(it.category)) p *= 1.25;
  return Math.max(10, Math.min(320, Math.round(p / 5) * 5));
}

// Où se pose un objet.
const MURAUX = new Set(['handwash', 'soap', 'paper', 'emergency', 'first-aid', 'clock', 'notice', 'dilution', 'recorder', 'alarm', 'napkins', 'exit-sign', 'sec-consigne', 'sec-couverture', 'sec-vanne', 'sec-telephone', 'sec-prise', 'mop-rack', 'board-rack']);
const PLAFOND = new Set(['pendant', 'hood']);
export function pose(it) {
  if (it.placement === 'mural') return 'mur';
  if (it.placement === 'plafond') return 'plafond';
  if (it.placement === 'table') return 'dessus';
  if (PLAFOND.has(it.id)) return 'plafond';
  if (MURAUX.has(it.id)) return 'mur';
  if (/^Service à table|^Préparation culinaire/.test(it.category) || (it.defaultY > 0.5 && Math.max(...it.size) < 0.6)) return 'dessus';
  const [w, h, d] = it.size;
  if (Math.max(w, d) < 0.6 && h < 0.45 && !/Sécurité|Bâtiment|Lavage/.test(it.category) && !['bin', 'bucket'].includes(it.id)) return 'dessus';
  return 'sol';
}

// ── Le restaurant au départ : un minimum, surtout la sécurité (précaution proposée dans la vision). ──
export const DEPART = [];  // rempli par appliquerModele()

// ── Le contrôle du restaurant (proposition à valider par Brahim) ──
// La tenue professionnelle du cuisinier (vestiaire de « Mon équipe »).
export const TENUE_REGLES = [
  { slot: 'head',    titre: 'Les cheveux couverts', aide: 'Charlotte, calot, toque ou casquette de cuisine : l’hygiène des aliments.', ok: v => !!v },
  { slot: 'top',     titre: 'La veste de cuisine', aide: 'Elle protège des brûlures et des projections.', ok: v => v === 'epi-veste' || v === 'epi-veste-cuisine-couleur' },
  { slot: 'bottoms', titre: 'Le pantalon de cuisine', aide: 'Il protège les jambes.', ok: v => !!v },
  { slot: 'apron',   titre: 'Le tablier', aide: 'Il protège la tenue des salissures.', ok: v => v === 'epi-tablier' || v === 'epi-tablier-taille' },
  { slot: 'feet',    titre: 'Les chaussures de travail', aide: 'Fermées et antidérapantes : contre les chutes et les objets qui tombent.', ok: v => ['epi-chaussures', 'epi-chaussures-cuisine', 'epi-bottes'].includes(v) },
];
export const tenueComplete = t => !!t && TENUE_REGLES.every(r => r.ok(t[r.slot]));
export const EQUIPE_DEPART = {
  chef: { sex: 'femme', skin: '#dba279', hair: '#34251f', hairStyle: 'attache', tenue: { top: 'epi-veste', bottoms: null, apron: null, head: null, feet: 'repere-baskets' } },
  serveur: { sex: 'homme', skin: '#a56d4e', hair: '#34251f', hairStyle: 'court', tenue: { apron: 'epi-tablier-taille', feet: 'epi-chaussures' } },
};
export const TABLES = ['dining-table', 'round-table', 'resto1-table-haute', 'resto1-table-exterieure', 'resto2-table-2-ronde', 'resto2-table-4-carree', 'resto2-table-6-rectangle', 'resto2-table-4-ronde', 'resto2-table-2-carree'];
export const CHAISES = ['psr-chair', 'chair', 'resto1-chaise', 'resto1-chaise-exterieure', 'resto1-tabouret', 'resto1-banquette', 'resto2-chaise-bistrot', 'resto2-chaise-scandinave', 'resto2-chaise-industrielle', 'resto2-chaise-rotin', 'resto2-banquette-angle', 'resto2-banc-terrasse'];
// Mobilier récent (lot 3 de Codex, 12/12/2026) : il compte aussi au contrôle et au service
TABLES.push('resto3-bistrot-table-2', 'resto3-bistrot-table-4', 'resto3-bistrot-table-ronde', 'resto3-scandinave-table-2', 'resto3-scandinave-table-4', 'resto3-scandinave-table-ronde', 'resto3-industriel-table-2', 'resto3-industriel-table-4', 'resto3-industriel-table-ronde', 'resto3-mer-table-2', 'resto3-mer-table-4', 'resto3-mer-table-ronde', 'resto3-campagne-table-2', 'resto3-campagne-table-4', 'resto3-campagne-table-ronde', 'resto3-pop-table-2', 'resto3-pop-table-4', 'resto3-pop-table-ronde', 'resto3-self-table-2', 'resto3-self-table-4', 'resto3-self-table-ronde', 'resto3-self-table-6', 'resto3-table-accessible');
CHAISES.push('resto3-bistrot-chaise', 'resto3-campagne-chaise', 'resto3-pop-chaise', 'resto3-self-chaise', 'resto3-bistrot-bench', 'resto3-scandinave-bench', 'resto3-industriel-bench', 'resto3-mer-bench', 'resto3-campagne-bench', 'resto3-pop-bench', 'resto3-self-bench');
export const FROID_POS = ['fridge', 'resto8-anime-froid-positif'];
export const CUISSON = ['range', 'island', 'island-hood', 'oven', 'convection', 'griddle', 'fryer', 'resto8-anime-four', 'resto3-four-pizza', 'resto3-sauteuse-basculante', 'resto3-induction'];
const dans = (objs, piece, types) => objs.filter(o => o.place && !o.panne && (!piece || o.piece === piece) && types.includes(o.type)).length;
export const CONTROLES = [
  { id: 'mains',    titre: 'Se laver les mains en cuisine', icone: '🧼', aide: 'Un lave-mains, du savon et de l’essuie-mains dans la cuisine.', test: o => dans(o, 'cuisine', ['handwash', 'resto3-lave-mains-genou', 'resto3-lave-mains-pedale']) && dans(o, 'cuisine', ['soap']) && dans(o, 'cuisine', ['paper']) },
  { id: 'froid',    titre: 'Garder les aliments au froid', icone: '❄️', aide: 'Une armoire frigorifique positive dans la cuisine ou la réserve.', test: o => dans(o, 'cuisine', FROID_POS) || dans(o, 'reserve', FROID_POS) },
  { id: 'sec',      titre: 'Ranger les denrées sèches', icone: '📦', aide: 'Un rangement dans la réserve : étagère ou armoire.', test: o => dans(o, 'reserve', ['shelf', 'blue-cabinet', 'cabinet', 'open-cabinet']) },
  { id: 'cuire',    titre: 'Cuire les plats', icone: '🔥', aide: 'Un appareil de cuisson dans la cuisine.', test: o => dans(o, 'cuisine', CUISSON) },
  { id: 'vaisselle', titre: 'Laver la vaisselle', icone: '🫧', aide: 'Un lave-vaisselle dans la plonge.', test: o => dans(o, 'plonge', ['dishwasher', 'resto8-anime-capot']) },
  { id: 'dechets',  titre: 'Jeter les déchets', icone: '🗑️', aide: 'Une poubelle à pédale dans la cuisine et une dans la plonge.', test: o => dans(o, 'cuisine', ['bin', 'bag-holder']) && dans(o, 'plonge', ['bin', 'bag-holder']) },
  { id: 'incendie', titre: 'Agir en cas d’incendie', icone: '🧯', aide: 'Un extincteur et un bloc de signalisation sortie dans la salle.', test: o => dans(o, null, ['extinguisher', 'resto3-extincteur-eau', 'resto3-extincteur-co2']) && dans(o, 'salle', ['exit-sign']) },
  { id: 'secours',  titre: 'Soigner une petite blessure', icone: '⛑️', aide: 'Une armoire à pharmacie.', test: o => dans(o, null, ['first-aid', 'resto3-pharmacie-ouverte']) },
  { id: 'tenue',    titre: 'Une tenue professionnelle complète', icone: '👩‍🍳', aide: 'Le cuisinier : cheveux couverts, veste, pantalon, tablier, chaussures de travail.', test: (o, e) => !!e && tenueComplete(e.equipe?.chef?.tenue) },
  { id: 'clients',  titre: 'Accueillir les clients', icone: '🍽️', aide: 'Au moins 2 tables et 4 chaises dans la salle.', test: o => dans(o, 'salle', TABLES) >= 2 && dans(o, 'salle', CHAISES) + dans(o, 'salle', ['resto1-banquette']) >= 4 },
];
export function etoiles(objs, e) { const n = CONTROLES.filter(c => c.test(objs, e)).length; return Math.floor(n / CONTROLES.length * 5); }

// ── Le guide : une seule étape à la fois ──
export const OBJECTIFS = [
  // Scénario 1 « Ouvrir mon restaurant » (Brahim, 13/12/2026) : construire, équiper, embaucher, inspection, ouverture.
  { id: 'nom',      texte: 'Donner un nom à ton restaurant et poser l’enseigne.', bouton: 'Choisir le nom', action: 'nom', test: e => !!e.nom },
  { id: 'achat',    texte: 'Prendre ton premier équipement au magasin : regarde « 📋 Ma liste ».', bouton: '📋 Ma liste', action: 'controle', test: e => e.stats.achats > 0 },
  { id: 'poser',    texte: 'Poser ton équipement dans la bonne pièce.', bouton: 'Ouvrir mon stock', action: 'stock', test: e => e.stats.poses > 0 },
  { id: 'avant',    texte: 'Équiper chaque pièce : tous les points de « 📋 Ma liste ».', bouton: '📋 Ma liste', action: 'controle', test: e => !!e.ouvertureMateriel },
  { id: 'inspection', texte: 'Demander la visite de l’inspecteur pour valider la mission 1.', bouton: '🕵️ L’inspection', action: 'inspection', test: e => !!e.ouverture?.autorisee },
  { id: 'tenue',    texte: 'Mettre ta tenue professionnelle de cuisinier (Mon équipe).', bouton: 'Mon équipe', action: 'equipe', test: e => tenueComplete(e.equipe?.chef?.tenue) },
  { id: 'embauche', texte: 'Embaucher un commis de cuisine et un serveur.', bouton: 'Mon équipe', action: 'equipe', test: e => ['commis', 'serveur2'].every(p => (e.salaries || []).some(s => s.poste === p)) },
  { id: 'service',  texte: 'Ouvrir le restaurant et servir tes premiers clients.', bouton: '🔔 Ouvrir', action: 'service', test: e => (e.services?.total || 0) > 0 },
  { id: 'exo',      texte: 'Faire un exercice pour gagner des étoiles.', bouton: 'Gagner des étoiles', action: 'gagner', test: e => Object.keys(e.exos).length > 0 || e.quiz.total > 0 || Object.keys(e.ecole || {}).length > 0 },
  { id: 'sol',      texte: 'Décorer : changer le sol ou la couleur d’une pièce.', bouton: 'Sols et murs', action: 'deco', test: e => e.stats.deco > 0 },
  { id: 'plat',     texte: 'Cuisiner ton premier plat pour ta carte.', bouton: '📜 Ma carte', action: 'carte', test: e => Object.keys(e.carte || {}).length > 0 },
  { id: 'danger',   texte: 'Écarter un danger pendant le service.', bouton: '🔔 Ouvrir', action: 'service', test: e => Object.keys(e.incidents || {}).length > 0 },
  { id: 'mission',  texte: 'Réussir ta première mission (la livraison, l’inspecteur…).', bouton: '📋 Missions', action: 'missions', test: e => Object.keys(e.missions || {}).length > 0 },
  { id: 'inspect',  texte: 'Recevoir l’inspecteur d’hygiène (mission « La visite surprise »).', bouton: '📋 Missions', action: 'missions', test: e => (e.inspections || 0) > 0 },
  { id: 'cinq',     texte: 'Faire 5 exercices différents.', bouton: 'Gagner des étoiles', action: 'gagner', test: e => Object.keys(e.exos).length >= 5 },
  { id: 'terrasse', texte: 'Ouvrir la terrasse.', bouton: 'Agrandir', action: 'agrandir', test: e => e.agrandi.includes('terrasse') },
  { id: 'quatre',   texte: 'Réussir 4 missions différentes.', bouton: '📋 Missions', action: 'missions', test: e => Object.keys(e.missions || {}).filter(k => !k.startsWith('jour-')).length >= 4 },
  { id: 'etoiles',  texte: 'Obtenir tous les badges du contrôle.', bouton: 'Voir le contrôle', action: 'controle', test: e => Object.keys(e.controles).length >= CONTROLES.length },
];

// Difficulté affichée des exercices (le plus simple d'abord).
export const DIFFICULTE = { mots: 1, vfserie: 1, qcm: 1, quisuisje: 1, trous: 2, intrus: 2, relier: 2, classer: 2, ordre: 3, tableau: 3, chaine: 3, chasse: 3 };
export const PARCOURS_3D = [
  { id: 'plateau-reception-3d', nom: 'Réception et déconditionnement' },
  { id: 'plateau-legumerie-3d', nom: 'Légumerie et plonge' },
  { id: 'plateau-production-3d', nom: 'Cuisine de production' },
  { id: 'plateau-distribution-3d', nom: 'Distribution des repas' },
  { id: 'plateau-restaurant-3d', nom: 'Le Petit Gourmet' },
];
export const TYPES_RESTAURANT = [
  { id: 'restaurant', nom: 'Restaurant', icone: '🍽️' }, { id: 'cafeteria', nom: 'Cafétéria', icone: '☕' },
  { id: 'self', nom: 'Self', icone: '🥗' }, { id: 'rapide', nom: 'Restauration rapide', icone: '🍔' },
];

// ── Les 3 modèles de restaurant au choix (premier lancement). Tous ont la porte d'entrée au milieu de la façade (z = 5)
//    et la passe de la cuisine au milieu (x = 0) : les clients et le serveur suivent les mêmes chemins. ──
const terrasse = (x) => ({ id: 'terrasse', nom: 'Terrasse', x0: -x, x1: x, z0: 5.2, z1: 8.6, sol: 'terrasse-bois', exterieur: true, achat: 'terrasse' });
const surete = (xg, zp) => [{ type: 'extinguisher', piece: 'salle', x: xg + .25, z: .4, r: Math.PI / 2 }];
export const MODELES = [
  { id: 'bistrot', nom: 'Le bistrot', icone: '☕', texte: 'Petit et chaleureux : une cuisine compacte, une salle intime.',
    pieces: [
      { id: 'reserve', nom: 'Réserve', x0: -5, x1: -2, z0: -5, z1: 0, sol: 'carrelage-gris' },
      { id: 'cuisine', nom: 'Cuisine', x0: -2, x1: 2.5, z0: -5, z1: 0, sol: 'carrelage-beige' },
      { id: 'plonge', nom: 'Plonge', x0: 2.5, x1: 5, z0: -5, z1: 0, sol: 'carrelage-gris' },
      { id: 'salle', nom: 'Salle de restaurant', x0: -5, x1: 5, z0: 0, z1: 5, sol: 'terre-cuite' },
      terrasse(5)],
    murs: [
      { id: 'fond', a: [-5, -5], b: [5, -5], ext: true, portes: [[-4.2, -3.2, 'Porte de livraison']] },
      { id: 'gauche', a: [-5, -5], b: [-5, 5], ext: true, portes: [] },
      { id: 'droite', a: [5, -5], b: [5, 5], ext: true, portes: [] },
      { id: 'facade', a: [-5, 5], b: [5, 5], ext: true, portes: [[-0.8, 0.8, 'Porte d’entrée']], vitres: [[-4.2, -1.6], [1.6, 4.2]] },
      { id: 'separation', a: [-5, 0], b: [5, 0], portes: [[-0.6, 0.6, 'Porte de la cuisine'], [3.3, 4.2, 'Retour de vaisselle']] },
      { id: 'res-cui', a: [-2, -5], b: [-2, 0], portes: [[-2.6, -1.6, 'Porte de la réserve']] },
      { id: 'cui-plo', a: [2.5, -5], b: [2.5, 0], portes: [[-1.7, -0.7, 'Porte de la plonge']] }],
    depart: [
      { type: 'handwash', piece: 'cuisine', x: -1.6, z: -4.6, r: 0 }, { type: 'soap', piece: 'cuisine', x: -1.1, z: -4.86, r: 0 }, { type: 'paper', piece: 'cuisine', x: -.6, z: -4.84, r: 0 },
      { type: 'table', piece: 'cuisine', x: .5, z: -2.5, r: 0 }, { type: 'range', piece: 'cuisine', x: .4, z: -4.45, r: 0 }, { type: 'fridge', piece: 'cuisine', x: 1.9, z: -4.5, r: 0 },
      { type: 'bin', piece: 'cuisine', x: -1.65, z: -.5, r: 0 }, { type: 'shelf', piece: 'reserve', x: -3.5, z: -4.6, r: 0 }, { type: 'double-sink', piece: 'plonge', x: 3.75, z: -4.55, r: 0 },
      ...surete(-5), { type: 'dining-table', piece: 'salle', x: -2.5, z: 2.5, r: 0 }, { type: 'psr-chair', piece: 'salle', x: -2.5, z: 1.85, r: 0 }, { type: 'psr-chair', piece: 'salle', x: -2.5, z: 3.15, r: Math.PI }] },
  { id: 'brasserie', nom: 'La brasserie', icone: '🍽️', texte: 'Le restaurant classique : une grande salle, la cuisine, la réserve et la plonge.',
    pieces: [
  { id: 'reserve',  nom: 'Réserve',               x0: -7,   x1: -3,  z0: -5, z1: 0, sol: 'carrelage-gris' },
  { id: 'cuisine',  nom: 'Cuisine',               x0: -3,   x1: 3.5, z0: -5, z1: 0, sol: 'carrelage-beige' },
  { id: 'plonge',   nom: 'Plonge',                x0: 3.5,  x1: 7,   z0: -5, z1: 0, sol: 'carrelage-gris' },
  { id: 'salle',    nom: 'Salle de restaurant',   x0: -7,   x1: 7,   z0: 0,  z1: 5, sol: 'parquet-clair' },
  { id: 'terrasse', nom: 'Terrasse',              x0: -7,   x1: 7,   z0: 5.2, z1: 8.6, sol: 'terrasse-bois', exterieur: true, achat: 'terrasse' },
], murs: [
  { id: 'fond',     a: [-7, -5], b: [7, -5],  ext: true, portes: [[-5.5, -4.5, 'Porte de livraison']] },
  { id: 'gauche',   a: [-7, -5], b: [-7, 5],  ext: true, portes: [] },
  { id: 'droite',   a: [7, -5],  b: [7, 5],   ext: true, portes: [] },
  { id: 'facade',   a: [-7, 5],  b: [7, 5],   ext: true, portes: [[-0.8, 0.8, 'Porte d’entrée']], vitres: [[-6, -2], [2, 6]] },
  { id: 'separation', a: [-7, 0], b: [7, 0],  portes: [[-0.6, 0.6, 'Porte de la cuisine'], [4.8, 5.8, 'Retour de vaisselle']] },
  { id: 'res-cui',  a: [-3, -5], b: [-3, 0],  portes: [[-2.6, -1.6, 'Porte de la réserve']] },
  { id: 'cui-plo',  a: [3.5, -5], b: [3.5, 0], portes: [[-1.7, -0.7, 'Porte de la plonge']] },
], depart: [
  { type: 'handwash', piece: 'cuisine', x: -2.6, z: -4.6, r: 0 },
  { type: 'soap', piece: 'cuisine', x: -2.1, z: -4.86, r: 0 },
  { type: 'paper', piece: 'cuisine', x: -1.6, z: -4.84, r: 0 },
  { type: 'table', piece: 'cuisine', x: 0.4, z: -2.5, r: 0 },
  { type: 'range', piece: 'cuisine', x: 1.8, z: -4.45, r: 0 },
  { type: 'fridge', piece: 'cuisine', x: 3.0, z: -4.5, r: 0 },
  { type: 'bin', piece: 'cuisine', x: -2.65, z: -0.5, r: 0 },
  { type: 'shelf', piece: 'reserve', x: -5, z: -4.6, r: 0 },
  { type: 'double-sink', piece: 'plonge', x: 5.3, z: -4.55, r: 0 },
  { type: 'extinguisher', piece: 'salle', x: -6.75, z: 0.4, r: Math.PI / 2 },
  { type: 'dining-table', piece: 'salle', x: -3.5, z: 2.5, r: 0 },
  { type: 'psr-chair', piece: 'salle', x: -3.5, z: 1.85, r: 0 },
  { type: 'psr-chair', piece: 'salle', x: -3.5, z: 3.15, r: Math.PI },
] },
  { id: 'self', nom: 'Le self', icone: '🍱', texte: 'La restauration collective, comme à la cantine : grande cuisine, rampe à plateaux, tables de collectivité.',
    pieces: [
      { id: 'reserve', nom: 'Réserve', x0: -8, x1: -4, z0: -6, z1: 0, sol: 'carrelage-gris' },
      { id: 'cuisine', nom: 'Cuisine', x0: -4, x1: 4, z0: -6, z1: 0, sol: 'carrelage-beige' },
      { id: 'plonge', nom: 'Plonge', x0: 4, x1: 8, z0: -6, z1: 0, sol: 'carrelage-gris' },
      { id: 'salle', nom: 'Salle à manger', x0: -8, x1: 8, z0: 0, z1: 5, sol: 'carrelage-blanc' },
      terrasse(8)],
    murs: [
      { id: 'fond', a: [-8, -6], b: [8, -6], ext: true, portes: [[-6.5, -5.5, 'Porte de livraison']] },
      { id: 'gauche', a: [-8, -6], b: [-8, 5], ext: true, portes: [] },
      { id: 'droite', a: [8, -6], b: [8, 5], ext: true, portes: [] },
      { id: 'facade', a: [-8, 5], b: [8, 5], ext: true, portes: [[-0.8, 0.8, 'Porte d’entrée']], vitres: [[-7, -2], [2, 7]] },
      { id: 'separation', a: [-8, 0], b: [8, 0], portes: [[-0.6, 0.6, 'Porte de la cuisine'], [5.5, 6.5, 'Retour de vaisselle']] },
      { id: 'res-cui', a: [-4, -6], b: [-4, 0], portes: [[-2.6, -1.6, 'Porte de la réserve']] },
      { id: 'cui-plo', a: [4, -6], b: [4, 0], portes: [[-1.7, -0.7, 'Porte de la plonge']] }],
    depart: [
      { type: 'handwash', piece: 'cuisine', x: -3.6, z: -5.6, r: 0 }, { type: 'soap', piece: 'cuisine', x: -3.1, z: -5.86, r: 0 }, { type: 'paper', piece: 'cuisine', x: -2.6, z: -5.84, r: 0 },
      { type: 'table', piece: 'cuisine', x: .4, z: -3, r: 0 }, { type: 'range', piece: 'cuisine', x: 1.8, z: -5.45, r: 0 }, { type: 'fridge', piece: 'cuisine', x: 3.2, z: -5.5, r: 0 },
      { type: 'bin', piece: 'cuisine', x: -3.65, z: -.5, r: 0 }, { type: 'shelf', piece: 'reserve', x: -6, z: -5.6, r: 0 }, { type: 'double-sink', piece: 'plonge', x: 6, z: -5.55, r: 0 },
      ...surete(-8), { type: 'tray-rail', piece: 'salle', x: 2.4, z: .45, r: 0 },
      { type: 'dining-table', piece: 'salle', x: -4.5, z: 2.6, r: 0 }, { type: 'chair', piece: 'salle', x: -4.5, z: 1.95, r: 0 }, { type: 'chair', piece: 'salle', x: -4.5, z: 3.25, r: Math.PI },
      { type: 'dining-table', piece: 'salle', x: -1.8, z: 2.6, r: 0 }, { type: 'chair', piece: 'salle', x: -1.8, z: 1.95, r: 0 }, { type: 'chair', piece: 'salle', x: -1.8, z: 3.25, r: Math.PI }] },
];
// Remplit PIECES, MURS et DEPART avec le modèle choisi (les autres fichiers gardent les mêmes tableaux).
// Scénario 1 (Brahim, 13/12/2026) : chaque restaurant a aussi des toilettes pour les clients (ouvertes sur la salle),
// un vestiaire pour le personnel (ouvert sur la réserve, jamais sur la cuisine) et une cour de service à l'arrière
// (sortie de service, poubelles de tri, collecte). La cour s'arrête à Z = -8,7 : derrière passe la ruelle de livraison de la ville (lot 29). Sources : Delagrave Cuisine CAP p. 115-120 ; règlement (CE) 852/2004 ; Code du travail R4228-1.
function avecAnnexes(m) {
  const bati = m.pieces.filter(p => !p.achat), X0 = Math.min(...bati.map(p => p.x0)), X1 = Math.max(...bati.map(p => p.x1));
  const Z0 = Math.min(...bati.map(p => p.z0)), Z1 = Math.max(...bati.map(p => p.z1)), ZS = m.pieces.find(p => p.id === 'salle')?.z0 ?? 0, L = 2.8;
  const pieces = [...m.pieces,
    { id: 'vestiaire', nom: 'Vestiaire et toilettes du personnel', x0: X0 - L, x1: X0, z0: Z0, z1: ZS, sol: 'carrelage-gris' },
    { id: 'sanitaires', nom: 'Toilettes des clients', x0: X1, x1: X1 + L, z0: ZS, z1: Z1, sol: 'carrelage-gris' },
    { id: 'cour', nom: 'Cour de service', x0: X0 - L, x1: X1, z0: Math.max(Z0 - 4, -8.7), z1: Z0, sol: 'carrelage-gris', exterieur: true }];
  const murs = m.murs.flatMap(w => {
    if (w.id === 'gauche') return [{ ...w, id: 'gauche-salle', a: [X0, ZS], b: [X0, Z1] }, { id: 'res-vest', a: [X0, Z0], b: [X0, ZS], portes: [[ZS - 1.6, ZS - .7, 'Porte du vestiaire']] }];
    if (w.id === 'droite') return [{ ...w, id: 'droite-plonge', a: [X1, Z0], b: [X1, ZS] }, { id: 'salle-wc', a: [X1, ZS], b: [X1, Z1], portes: [[ZS + .6, ZS + 1.5, 'Porte des toilettes']] }];
    if (w.id === 'fond') return [{ ...w, portes: (w.portes || []).map(p => [p[0], p[1], 'Porte de service et de livraison']) }];
    return [w];
  });
  murs.push(
    { id: 'vest-fond', a: [X0 - L, Z0], b: [X0, Z0], ext: true, portes: [] },
    { id: 'vest-cote', a: [X0 - L, Z0], b: [X0 - L, ZS], ext: true, portes: [] },
    { id: 'vest-avant', a: [X0 - L, ZS], b: [X0, ZS], ext: true, portes: [] },
    { id: 'wc-fond', a: [X1, ZS], b: [X1 + L, ZS], ext: true, portes: [] },
    { id: 'wc-cote', a: [X1 + L, ZS], b: [X1 + L, Z1], ext: true, portes: [] },
    { id: 'wc-facade', a: [X1, Z1], b: [X1 + L, Z1], ext: true, portes: [] });
  return { pieces, murs };
}
export function appliquerModele(id) {
  const m = MODELES.find(x => x.id === id) || MODELES[1], a = avecAnnexes(m);
  PIECES.splice(0, PIECES.length, ...a.pieces); MURS.splice(0, MURS.length, ...a.murs); DEPART.splice(0, DEPART.length, ...m.depart);
  return m.id;
}
