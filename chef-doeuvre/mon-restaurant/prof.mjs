// prof.mjs — vue professeur de « Mon restaurant » (Brahim, 16/12/2026). Évolutive : chaque outil est un « onglet » (OUTILS).
// 1. Le professeur entre son code : il déchiffre les prénoms (prof-noms.mjs) ; rien de lisible en ligne sans lui.
// 2. Tableau des élèves de C1PSR : avancement de la liste, croix rouges, dernière connexion (mis à jour toutes les 30 s).
// 3. Un élève : sa liste pièce par pièce (même calcul que le jeu : liste-pieces.mjs) ; « Signaler à l'élève » sur un objet mal placé,
//    ou un conseil écrit. Les messages vont dans resultats/{code}/stats/cdo-psr-2026-remarques ; le jeu de l'élève les lit toutes les 30 s.
import * as E from './economie.mjs';
import * as S from './sauvegarde.mjs?v=20261216o'; // version : clé du professeur à jour (relecture Codex)
import * as LP from './liste-pieces.mjs?v=20261216o';
import { BY_ID } from './bibliotheque-3d/catalogue.mjs';
import { NOMS_CHIFFRES } from './prof-noms.mjs?v=20261216o';

const $ = s => document.querySelector(s), vue = $('#vue'), regard = $('#regard');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CLE_CODE = 'cdo-psr-2026-prof-code';   // gardé seulement sur l'appareil du professeur (« se souvenir de moi »)
const CODES = (window.BDD_ELEVES || []).filter(e => /^C1PSR$/i.test(e.classe)).map(e => e.userCode);
if (new URLSearchParams(location.search).has('essai')) CODES.push(S.CODE_ESSAI_EN_LIGNE); // prof.html?essai : ajoute le restaurant d'essai
let noms = {}, clePrivee = null, donnees = {}, remarques = {}, eleve = null, zone = null, minuterie = null, generation = 0;

// ── Code professeur : il déchiffre les prénoms (si le déchiffrement échoue, le code est faux) ──
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function dechiffrer(mdp) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(mdp), 'PBKDF2', false, ['deriveKey']);
  const cle = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(NOMS_CHIFFRES.sel), iterations: 200000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(NOMS_CHIFFRES.iv) }, cle, b64(NOMS_CHIFFRES.donnees))));
}
function ecranCode(erreur) {
  vue.innerHTML = `<div class="carte"><h2>Entrée professeur</h2><p>Entre ton code professeur.</p>
    <form id="f"><input id="mdp" type="password" autocomplete="current-password" autofocus> <label style="display:block;margin:.6rem 0"><input id="garder" type="checkbox" style="width:auto" checked> Se souvenir de moi sur cet appareil</label>
    <button class="btn">Entrer</button>${erreur ? '<p class="croix">Code incorrect.</p>' : ''}</form></div>`;
  $('#f').onsubmit = async e => { e.preventDefault(); const m = $('#mdp').value.trim().toLowerCase(), garder = $('#garder').checked; if (await entrer(m)) { if (garder) localStorage.setItem(CLE_CODE, m); } else ecranCode(true); };
}
async function entrer(mdp) {
  mdp = String(mdp || '').trim().toLowerCase();
  try { const d = await dechiffrer(mdp); noms = d.noms; clePrivee = await crypto.subtle.importKey('pkcs8', b64(d.prive), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']); } catch (e) { return false; }
  $('#sortir').hidden = false; tableau(); actualiser(); clearInterval(minuterie); minuterie = setInterval(actualiser, 30000); return true;
}
$('#sortir').onclick = () => { fermer3D(); localStorage.removeItem(CLE_CODE); clearInterval(minuterie); generation++; noms = {}; clePrivee = null; donnees = {}; remarques = {}; eleve = null; $('#sortir').hidden = true; ecranCode(); };

// ── Lecture en ligne des restaurants et des messages ──
async function actualiser() {
  const g = generation;
  await Promise.all(CODES.map(async c => {
    const [r, m] = await Promise.all([S.lireEnLigne(c), S.lireRemarques(c)]);
    if (g !== generation) return; if (r.ok) donnees[c] = r.s || null; if (m.ok) remarques[c] = m.remarques;
  }));
  if (g !== generation) return; // déconnecté pendant la lecture
  eleve ? fiche() : tableau();
}
function bilan(c) {
  const s = donnees[c]; if (!s) return null;
  E.appliquerModele(s.modele || 'self');
  return LP.bilanPieces(s.objets || [], s, BY_ID);
}
const quand = iso => { iso = String(iso || ''); if (!iso || iso.startsWith('1970')) return 'jamais'; const d = new Date(iso); if (isNaN(d)) return '—'; return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); };

// ── Tableau des élèves ──
function tableau() {
  eleve = null;
  vue.innerHTML = `<p class="petit">Classe C1PSR · mis à jour toutes les 30 secondes · ${new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p><div class="eleves">${CODES.map(c => {
    const b = bilan(c), s = donnees[c], nbCroix = b ? b.res.reduce((n, r) => n + r.croix.length, 0) : 0, nbMsg = (remarques[c] || []).length;
    return `<button class="carte eleve" data-eleve="${c}"><b>${esc(noms[c] || c)}</b> <span class="petit">${c}</span>
      ${b ? `<div class="barre"><i style="width:${Math.round(100 * b.faits / b.total)}%"></i></div>${b.faits} / ${b.total} points${nbCroix ? ` · <span class="croix">❌ ${nbCroix} mal placé${nbCroix > 1 ? 's' : ''}</span>` : ''}
      <div class="petit">${s.modele === 'cafeteria' ? 'La cafétéria' : 'Le self'} · vu le ${quand(s.maj)}${nbMsg ? ` · 💬 ${nbMsg} message${nbMsg > 1 ? 's' : ''}` : ''}</div>` : '<div class="petit">Pas encore commencé.</div>'}</button>`;
  }).join('')}</div>`;
}
vue.addEventListener('click', async ev => {
  const t = ev.target.closest('button'); if (!t) return; const d = t.dataset;
  if (d.eleve) { fermer3D(); eleve = d.eleve; zone = null; fiche(); }
  else if (d.retour !== undefined) { fermer3D(); tableau(); }
  else if (d.voir3d !== undefined) ouvrir3D(eleve);
  else if (d.zone) { zone = d.zone; fiche(); }
  else if (d.signaler) await envoyer(l => [...l, { id: 'r' + Date.now().toString(36), quand: new Date().toISOString(), type: 'objet', uid: d.signaler, piece: d.piece, nomObjet: d.nom }]);
  else if (d.retirer) await envoyer(l => l.filter(r => r.id !== d.retirer));
  else if (d.conseil !== undefined) { const x = $('#conseil').value.trim(); if (x) await envoyer(l => [...l, { id: 'r' + Date.now().toString(36), quand: new Date().toISOString(), type: 'texte', texte: x.slice(0, 300) }], x); }
});
const signer = async texte => S.signatureEnTexte(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, clePrivee, new TextEncoder().encode(texte)));
// Relecture Codex finale : la réponse est rangée chez l'élève DESTINATAIRE ; rien n'est affiché si on a changé d'élève ou s'est déconnecté entre-temps.
async function envoyer(change, conseil, c = eleve) {
  const g = generation;
  const r = await S.changerRemarques(c, change, signer);
  if (g !== generation) return;
  if (r.ok) remarques[c] = r.remarques; else alert('Le message n’est pas parti (connexion ?). Réessaie.');
  if (c === regardCode) $('#regard iframe')?.contentWindow?.postMessage({ type: 'cdo-relire' }, location.origin); // la 3D relit les messages
  if (eleve !== c) return;
  // Le conseil envoyé est retiré de la case, mais pas ce qui a été écrit en plus pendant l'envoi.
  const reste = ($('#conseil')?.value || '').trim() === (conseil || '').trim() ? '' : $('#conseil')?.value || '';
  fiche(r.ok && conseil ? 'conseil' : '');
  if (r.ok && conseil && reste) $('#conseil').value = reste;
}

// ── La fiche d'un élève : sa liste pièce par pièce ──
function fiche(envoye) {
  const brouillon = $('#conseil')?.value || '', focus = document.activeElement?.id === 'conseil'; // ne pas effacer un conseil en cours d'écriture (relecture Codex)
  const c = eleve, s = donnees[c], b = bilan(c), msgs = remarques[c] || [];
  if (!b) { vue.innerHTML = `<button class="btn gris" data-retour>← Les élèves</button><h2>${esc(noms[c] || c)}</h2><p>Pas encore commencé.</p>`; return; }
  const cur = b.res.find(r => r.z.id === zone) || b.res.find(r => r.croix.length) || b.res.find(r => r.faits < r.total) || b.res[0]; zone = cur.z.id;
  const fait = r => r.type === 'objet' ? !s.objets.some(o => o.uid === r.uid && o.place && o.piece === r.piece) : (s.remarquesLues || []).includes(r.id);
  const actif = uid => msgs.find(r => r.type === 'objet' && r.uid === uid);
  vue.innerHTML = `<button class="btn gris" data-retour>← Les élèves</button>
    <h2>${esc(noms[c] || c)} <span class="petit">${c} · ${s.modele === 'cafeteria' ? 'La cafétéria' : 'Le self'} · ${b.faits} / ${b.total} points · vu le ${quand(s.maj)}</span></h2>
    <button class="btn" data-voir3d>🧊 Voir son restaurant en 3D</button>
    <div class="onglets">${b.res.map(r => `<button data-zone="${r.z.id}" class="${r === cur ? 'actif' : ''}">${r.z.emoji} ${esc(r.z.nom.replace(/^(La |Le |Les |L’)/, ''))} ${r.faits}/${r.total}${r.faits === r.total ? ' ✅' : ''}${r.croix.length ? ' ❌' : ''}</button>`).join('')}</div>
    <h3>${cur.z.emoji} ${esc(cur.z.nom)}</h3>
    ${cur.pts.map(({ p, ok }) => { const mal = ok ? '' : LP.etatDe(s.objets, s, cur.z, p);
      return `<div class="carte ligne ${ok ? 'ok' : ''}"><span>${ok ? '✅' : '⬜'} ${esc(LP.sansFourni(p.aide))}${mal === 'piece' ? ' <span class="croix">(posé dans une autre pièce)</span>' : mal === 'stock' ? ' <span class="petit">(dans son stock)</span>' : ''}</span></div>`; }).join('')}
    ${cur.croix.map(o => { const a = actif(o.uid), nom = BY_ID[o.type]?.name || o.type;
      return `<div class="carte ligne mal"><span class="croix">❌ ${esc(nom)} — n’a pas sa place ici</span>${a ? `<span><span class="envoye">Signalé ✓</span> <button class="btn gris" data-retirer="${esc(a.id)}">Retirer</button></span>` : `<button class="btn rouge" data-signaler="${esc(o.uid)}" data-piece="${esc(o.piece)}" data-nom="${esc(nom)}">Signaler à l’élève</button>`}</div>`; }).join('')}
    <div class="carte"><b>💬 Écrire un conseil à l’élève</b><textarea id="conseil" maxlength="300" placeholder="Ex. : Regarde où se range le congélateur."></textarea><button class="btn" data-conseil>Envoyer</button>${envoye === 'conseil' ? ' <span class="envoye">Envoyé ✓</span>' : ''}</div>
    ${msgs.length ? `<div class="carte"><b>Messages en cours</b>${msgs.map(r => `<div class="ligne" style="margin:.3rem 0"><span>${r.type === 'objet' ? '❌ ' + esc(r.nomObjet) : '💬 ' + esc(r.texte)} <span class="petit">${quand(r.quand)}</span>${fait(r) ? ' <span class="envoye">' + (r.type === 'objet' ? '✓ déplacé par l’élève' : '✓ lu par l’élève') + '</span>' : ''}</span><button class="btn gris" data-retirer="${esc(r.id)}">Retirer</button></div>`).join('')}<p class="petit">Un signalement disparaît tout seul chez l’élève quand il déplace l’objet ; un conseil, quand il touche « J’ai compris ».</p></div>` : ''}`;
  if (envoye !== 'conseil' && brouillon) $('#conseil').value = brouillon; if (focus) $('#conseil').focus();
}

// Démarrage : code déjà gardé sur cet appareil ?
const garde = localStorage.getItem(CLE_CODE);
if (!garde || !(await entrer(garde))) ecranCode();

// ── Le restaurant de l'élève en 3D (16/12/2026) : le jeu en mode « regarder » (index.html?voir=CODE), lecture seule.
// Toucher un objet → « Signaler à l'élève » : le jeu envoie l'objet ici, et c'est cette page (qui a la clé) qui signe le message.
let regardCode = null;
function ouvrir3D(c) {
  if (!c) return; regardCode = c;
  regard.hidden = false;
  regard.innerHTML = `<div class="ligne"><b>🧊 Le restaurant de ${esc(noms[c] || c)} — touche un objet pour le signaler</b><button class="btn gris" data-fermer3d>Fermer la 3D</button></div>
    <iframe src="index.html?voir=${encodeURIComponent(c)}" title="Restaurant de l’élève en 3D"></iframe>`;
  regard.scrollIntoView({ behavior: 'smooth' });
}
function fermer3D() { regardCode = null; regard.hidden = true; regard.innerHTML = ''; }
regard.addEventListener('click', ev => { if (ev.target.closest('[data-fermer3d]')) fermer3D(); });
addEventListener('message', ev => {
  const d = ev.data, f = $('#regard iframe');
  if (ev.origin !== location.origin || !f || ev.source !== f.contentWindow || d?.type !== 'cdo-signaler' || d.code !== regardCode || !clePrivee) return;
  if (typeof d.uid !== 'string' || typeof d.piece !== 'string') return;
  const nom = String(d.nom || 'Un objet').slice(0, 120);
  envoyer(l => l.some(r => r.type === 'objet' && r.uid === d.uid && r.piece === d.piece) ? l
    : [...l, { id: 'r' + Date.now().toString(36), quand: new Date().toISOString(), type: 'objet', uid: d.uid.slice(0, 60), piece: d.piece.slice(0, 40), nomObjet: nom }], false, regardCode);
});
