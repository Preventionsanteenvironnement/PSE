// scenarios.mjs — les scénarios du jeu (« Missions »), demande de Brahim (11/12/2026) : « que je puisse créer tous les
// scénarios possibles, que ce soit évolutif ». Un scénario = une suite d'étapes, chacune d'un TYPE (ci-dessous).
// Les scénarios « officiels » sont dans SCENARIOS ; le professeur (et l'élève) peut en composer d'autres dans le jeu
// (éditeur « Créer un scénario »), les rejouer, et les partager par un lien. Contenus à valider par Brahim.
//
// Types d'étapes :
//   { type:'texte', emoji, titre, texte }                 une carte de récit (le jeu la lit à voix haute)
//   { type:'inspection', nc:['dlc',…] | n:3 }              l'inspecteur arrive ; non-conformités cachées dans le restaurant
//   { type:'trier', banque:'reception', n:6 }              trier (livraison, déchets, équilibre, allergènes, saisons, codes)
//   { type:'questions', banque:'plonge', n:3 }             questions une par une (plonge, produits, froid, self, accueil)
//   { type:'danger', id:'couteau' | 'hasard' }             un danger apparaît : danger → dommage → mesure pour tous → pour moi
//   { type:'panne', id:'froid' | 'hasard' }                une panne : premier geste → signaler → qui répare
//   { type:'client', id:'allergenes' }                     un client particulier entre et pose sa question
//   { type:'cadeau', objets:['resto9-centre-noel'], texte }  des objets offerts, rangés dans « Mon stock »
//   { type:'maquestion', q, choix:[bon, faux, faux], retenir }   une question écrite par le professeur
//   { type:'chercher', objet:'resto2-huile', piece:'cuisine', q, choix:[bon,…], retenir }  n'importe quel objet 3D posé dans
import { SCENARIOS_R3 } from './scenarios-r3.mjs';
import { SCENARIOS_21 } from './banques-21.mjs';
import { SCENARIOS_22 } from './scenes-22.mjs';
import { SCENARIOS_25 } from './missions-25.mjs';
//        une pièce ; l'élève le trouve, le touche, et répond à la question
import { NON_CONFORMITES, TRIS, QUESTIONS, CLIENTS } from './missions-contenus.mjs';
import { INCIDENTS } from './incidents.mjs';
import { PANNES } from './pannes.mjs';

export const TYPES_ETAPE = {
  texte: { nom: 'Un récit', emoji: '📖' },
  inspection: { nom: 'Visite de l’inspecteur', emoji: '🕵️' },
  trier: { nom: 'Trier, ranger', emoji: '🗂️' },
  questions: { nom: 'Des questions', emoji: '❓' },
  danger: { nom: 'Un danger', emoji: '⚠️' },
  panne: { nom: 'Une panne', emoji: '🔧' },
  client: { nom: 'Un client particulier', emoji: '🧑‍🦽' },
  cadeau: { nom: 'Un cadeau', emoji: '🎁' },
  maquestion: { nom: 'Ma question (je l’écris)', emoji: '✍️' },
  chercher: { nom: 'Un objet à trouver dans le restaurant', emoji: '🔎' },
  scene: { nom: 'Une scène à observer', emoji: '🎬' },
};

export const SCENARIOS = [
  { id: 'livraison-matin', officiel: true, chapitre: 5, emoji: '🚚', titre: 'La livraison du matin',
    texte: 'Le camion du fournisseur arrive. Vérifie, range… ou refuse.',
    etapes: [
      { type: 'texte', emoji: '🌅', titre: '7 h 30, le restaurant ouvre', texte: 'Le livreur sonne à la porte de livraison. Avant de ranger, on contrôle : la température, l’emballage, l’étiquette et la date.' },
      { type: 'trier', banque: 'reception', n: 8 },
      { type: 'questions', banque: 'froid', n: 3 },
    ] },
  { id: 'inspection-surprise', officiel: true, chapitre: 6, emoji: '🕵️', titre: 'La visite surprise de l’inspecteur',
    texte: 'Un inspecteur de la DDPP arrive sans prévenir. Trouve ce qui ne va pas, et corrige.',
    etapes: [
      { type: 'texte', emoji: '🚪', titre: 'Bonjour, contrôle d’hygiène !', texte: 'Un inspecteur de la DDPP (l’État) contrôle l’hygiène des restaurants. Il passe sans prévenir. Il a trouvé des problèmes : touche chaque point rouge.' },
      { type: 'inspection', n: 4 },
    ] },
  { id: 'apres-service', officiel: true, chapitre: 7, emoji: '🧽', titre: 'Après le service : plonge et ménage',
    texte: 'Les clients sont partis. Il faut tout laver, nettoyer et trier.',
    etapes: [
      { type: 'questions', banque: 'plonge', n: 3 },
      { type: 'trier', banque: 'codes', n: 4 },
      { type: 'questions', banque: 'produits', n: 3 },
      { type: 'trier', banque: 'dechets', n: 6 },
    ] },
  { id: 'coup-de-feu', officiel: true, chapitre: 3, emoji: '🔥', titre: 'Le coup de feu du midi',
    texte: 'Tout le monde arrive en même temps : clients particuliers et dangers.',
    etapes: [
      { type: 'texte', emoji: '🕛', titre: 'Midi pile', texte: 'Le restaurant est plein. On garde son calme : une chose à la fois.' },
      { type: 'client', id: 'allergenes' },
      { type: 'danger', id: 'hasard' },
      { type: 'client', id: 'fauteuil' },
      { type: 'danger', id: 'hasard' },
    ] },
  { id: 'self-lycee', officiel: true, chapitre: 8, emoji: '🏫', titre: 'Le self du lycée',
    texte: 'Tu travailles dans un self : menus équilibrés, allergènes, liaison chaude et froide.',
    etapes: [
      { type: 'trier', banque: 'equilibre', n: 8 },
      { type: 'trier', banque: 'allergenes', n: 6 },
      { type: 'questions', banque: 'self', n: 3 },
    ] },
  { id: 'marche-saisons', officiel: true, chapitre: 11, emoji: '🍓', titre: 'Au marché : les saisons',
    texte: 'Choisis des produits de saison pour ta carte.',
    etapes: [{ type: 'trier', banque: 'saisons', n: 8 }] },
  { id: 'accueil-clients', officiel: true, chapitre: 9, emoji: '🤝', titre: 'Accueillir tous les clients',
    texte: 'Des clients différents arrivent : chacun doit être bien accueilli.',
    etapes: [
      { type: 'client', id: 'canne-chien' }, { type: 'client', id: 'bequilles' }, { type: 'client', id: 'presse' }, { type: 'client', id: 'fauteuil' },
    ] },
  { id: 'journee-folle', officiel: true, chapitre: 10, emoji: '🌀', titre: 'Une journée pas comme les autres',
    texte: 'Une panne, un danger, puis l’inspecteur : tout arrive le même jour !',
    etapes: [
      { type: 'panne', id: 'hasard' }, { type: 'danger', id: 'hasard' }, { type: 'inspection', n: 2 },
    ] },
  { id: 'vente-emporter', officiel: true, chapitre: 13, emoji: '🥡', titre: 'La vente à emporter',
    texte: 'Ton restaurant vend aussi à emporter : bonne température, allergènes, prix.',
    etapes: [
      { type: 'texte', emoji: '🥡', titre: 'Le comptoir à emporter', texte: 'Le midi, des clients pressés achètent un repas à emporter. Chaque produit doit rester à la bonne température, avec ses allergènes indiqués.' },
      { type: 'trier', banque: 'emporter', n: 6 },
      { type: 'questions', banque: 'vente', n: 3 },
      { type: 'client', id: 'presse' },
    ] },
  { id: 'noel', officiel: true, chapitre: 11, emoji: '🎄', titre: 'Noël au restaurant', mois: [11, 12, 1],
    texte: 'Le menu de fête se prépare : décor, produits d’hiver, sécurité.',
    etapes: [
      { type: 'texte', emoji: '🎄', titre: 'Le repas de Noël', texte: 'Le restaurant prépare son menu de fête. Les clients viennent en famille : attention aux allergènes et aux produits de saison.' },
      { type: 'trier', banque: 'saisons', n: 4 },
      { type: 'client', id: 'allergenes' },
      { type: 'cadeau', objets: ['resto9-centre-noel', 'resto9-couvert-noel', 'resto9-plat-buche'], texte: 'Pour ta salle : un centre de table, un couvert et une bûche de Noël !' },
    ] },
];

// ── La mission du jour : la même pour toute la classe ce jour-là, tirée au hasard des banques ──
function graine(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
// Les 10 missions de la relecture R3 de Codex (à valider par Brahim) rejoignent la liste.
SCENARIOS.push(...SCENARIOS_R3);
// Les 5 parcours de la commande 21 deviennent des missions (à valider par Brahim) : identifiant sans « perso- ».
SCENARIOS.push(...[...SCENARIOS_21, ...SCENARIOS_22, ...SCENARIOS_25].map(({ perso, ...sc }) => ({ ...sc, id: sc.id.replace(/^perso-/, ''), officiel: true, aValider: true })));

export function missionDuJour(jour) {
  const r = graine('mission' + jour), un = a => a[Math.floor(r() * a.length)];
  const tris = Object.keys(TRIS), qs = Object.keys(QUESTIONS);
  const etapes = [
    { type: 'questions', banque: un(qs), n: 2 },
    un([{ type: 'trier', banque: un(tris), n: 5 }, { type: 'inspection', n: 2 }, { type: 'client', id: un(CLIENTS).id }]),
    un([{ type: 'danger', id: un(INCIDENTS).id }, { type: 'panne', id: un(PANNES).id }, { type: 'trier', banque: un(tris), n: 4 }]),
  ];
  return { id: 'jour-' + jour, jour: true, emoji: '📅', titre: 'La mission du jour', texte: 'Une nouvelle mission chaque jour, la même pour toute la classe.', etapes };
}

// ── Vérifier un scénario (venu d'un lien ou de l'éditeur) : on ne garde que ce que le jeu sait jouer ──
const court = (s, n) => String(s ?? '').slice(0, n);
const propre = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
const empreinte = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
export function nettoyer(sc) {
  if (!sc || typeof sc !== 'object' || !Array.isArray(sc.etapes)) return null;
  const etapes = [];
  for (const e of sc.etapes.slice(0, 20)) {
    if (!e || !TYPES_ETAPE[e.type]) continue;
    const n = Number.isInteger(+e.n) && +e.n >= 1 ? Math.min(20, +e.n) : undefined; // sans nombre : la valeur par défaut de l'étape
    if (e.type === 'texte') etapes.push({ type: 'texte', emoji: court(e.emoji, 4) || '📖', titre: court(e.titre, 80), texte: court(e.texte, 600) });
    else if (e.type === 'inspection') { const nc = Array.isArray(e.nc) ? [...new Set(e.nc)].filter(id => NON_CONFORMITES.some(x => x.id === id)).slice(0, NON_CONFORMITES.length) : []; etapes.push(nc.length ? { type: 'inspection', nc } : { type: 'inspection', n: Math.min(n || 3, NON_CONFORMITES.length) }); }
    else if (e.type === 'trier' && propre(TRIS, e.banque)) etapes.push({ type: 'trier', banque: e.banque, n: Math.min(n || 6, TRIS[e.banque].items.length) });
    else if (e.type === 'questions' && propre(QUESTIONS, e.banque)) etapes.push({ type: 'questions', banque: e.banque, n: Math.min(n || 3, QUESTIONS[e.banque].items.length) });
    else if (e.type === 'danger' && (e.id === 'hasard' || INCIDENTS.some(x => x.id === e.id))) etapes.push({ type: 'danger', id: e.id });
    else if (e.type === 'panne' && (e.id === 'hasard' || PANNES.some(x => x.id === e.id))) etapes.push({ type: 'panne', id: e.id });
    else if (e.type === 'client' && CLIENTS.some(x => x.id === e.id)) etapes.push({ type: 'client', id: e.id });
    else if (e.type === 'maquestion' || e.type === 'chercher') {
      const choix = (Array.isArray(e.choix) ? e.choix : []).map(c => court(c, 160).trim()).filter(Boolean).slice(0, 4);
      if (!court(e.q, 200).trim() || choix.length < 2) continue;
      const base = { type: e.type, q: court(e.q, 200), choix, retenir: court(e.retenir, 400) };
      if (e.type === 'chercher') { if (!/^[\w-]{2,60}$/.test(e.objet || '')) continue; etapes.push({ ...base, objet: e.objet, piece: ['reserve', 'cuisine', 'plonge', 'salle', 'terrasse'].includes(e.piece) ? e.piece : 'cuisine' }); }
      else etapes.push(base);
    }
    else if (e.type === 'scene' && /^(resto18-scene-|resto23-scene-|resto16-nc-)[\w-]{1,50}$/.test(e.id || '')) {
      const choix = (Array.isArray(e.choix) ? e.choix : []).map(c => court(c, 160).trim()).filter(Boolean).slice(0, 4);
      etapes.push(court(e.q, 200).trim() && choix.length >= 2 ? { type: 'scene', id: e.id, q: court(e.q, 200), choix, retenir: court(e.retenir, 400) } : { type: 'scene', id: e.id });
    }
    else if (e.type === 'cadeau' && Array.isArray(e.objets)) etapes.push({ type: 'cadeau', objets: e.objets.slice(0, 6).map(x => court(x, 60)), texte: court(e.texte, 200) });
  }
  if (!etapes.length) return null;
  // Un scénario créé a toujours un identifiant « perso-… » : il ne partage jamais la progression d'une mission officielle.
  let id = court(sc.id, 40);
  if (!/^perso-[A-Za-z0-9_-]{1,34}$/.test(id)) id = 'perso-' + empreinte(JSON.stringify(etapes) + (sc.titre || ''));
  return { id, titre: court(sc.titre, 80) || 'Mon scénario', emoji: court(sc.emoji, 4) || '⭐', texte: court(sc.texte, 300), etapes, perso: true };
}
// Lien de partage : le scénario tient dans l'adresse (aucune donnée personnelle).
export function versLien(sc) { const j = JSON.stringify({ ...sc, perso: undefined, officiel: undefined }); return btoa(unescape(encodeURIComponent(j))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
export function depuisLien(t) { try { if (typeof t !== 'string' || t.length > 12000) return null; const b = t.replace(/-/g, '+').replace(/_/g, '/'); return nettoyer(JSON.parse(decodeURIComponent(escape(atob(b))))); } catch { return null; } }
export function decrireEtape(e) {
  const T = TYPES_ETAPE[e.type], nom = T ? T.emoji + ' ' + T.nom : e.type;
  if (e.type === 'texte') return nom + ' : ' + (e.titre || '');
  if (e.type === 'inspection') return nom + (e.nc ? ' : ' + e.nc.map(id => NON_CONFORMITES.find(x => x.id === id)?.titre).join(', ') : ` : ${e.n} problèmes au hasard`);
  if (e.type === 'trier') return '🗂️ ' + TRIS[e.banque].titre + ` (${e.n})`;
  if (e.type === 'questions') return '❓ ' + QUESTIONS[e.banque].titre + ` (${e.n})`;
  if (e.type === 'danger') return nom + ' : ' + (e.id === 'hasard' ? 'au hasard' : INCIDENTS.find(x => x.id === e.id)?.titre);
  if (e.type === 'panne') return nom + ' : ' + (e.id === 'hasard' ? 'au hasard' : PANNES.find(x => x.id === e.id)?.titre);
  if (e.type === 'client') return nom + ' : ' + CLIENTS.find(x => x.id === e.id)?.titre;
  if (e.type === 'cadeau') return nom + ' : ' + e.objets.length + ' objet(s)';
  if (e.type === 'maquestion') return nom + ' : ' + e.q;
  if (e.type === 'chercher') return '🔎 Trouver un objet (' + e.piece + ') : ' + e.q;
  if (e.type === 'scene') return '🎬 Scène : ' + e.id.replace(/^resto(1[68]|23)-(scene-|nc-)/, '') + (e.q ? ' — ' + e.q : '');
  return nom;
}
