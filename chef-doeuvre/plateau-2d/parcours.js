/* [PARCOURS PLATEAU 02/12/2026] Grand parcours du plateau technique PSR (chef-d’œuvre, C1PSR).
 * Demande de Brahim : un grand parcours de poste en poste, comme un jeu (étoiles, badges), beaucoup d’images,
 * PEU D’INFORMATIONS À L’ÉCRAN (une seule consigne), ton scolaire (verbe à l’infinitif), et surtout SAVOIR NOMMER.
 * Trois niveaux, dans l’ordre (décision de Brahim, 02/12/2026) :
 *   1. Identifier les espaces (se rendre dans chaque espace nommé) ;
 *   2. Identifier les objets, espace par espace, un par un et guidé (vestiaire et tenue, lave-mains, puis chaque pièce) ;
 *   3. Agir (réception : livraison, rangement, dangers avec protection collective ET individuelle — A1/C1 du référentiel CAP PSR).
 * Entrée : code de la session du parcours chef-d’œuvre (sessionStorage « cdo-psr-2026-session ») et avatar de l’élève.
 * Progression gardée dans ce navigateur (« cdo-psr-2026-parcours-plateau:<code> ») ; pas encore d’envoi en ligne (essai).
 * Les noms des objets viennent de donnees.js (noms validés). Images : bibliothèque d’images de Brahim (img/parcours/).
 */
(function () {
  'use strict';
  var IMG = 'img/parcours/';
  /* Images validées par Brahim le 02/12/2026 (ChatGPT, d’après les photos du vrai matériel) ; rangées aussi dans la Bibliothèque d’images
     (X - Vues de dessus du plateau, AI - Matériel du plateau (vues de face)). À reporter plus tard dans donnees.js par gen2.py. */
  var OBJ = IMG + 'obj/';
  window.PARCOURS_FACES = {};
  ['03-1', '03-4c', '03-5', '03-enregistreur', '04-11', '01-11', '01-15', '01-8', '01-9', '01-18'].forEach(function (id) { window.PARCOURS_FACES[id] = OBJ + id + '-f.webp'; });
  window.PARCOURS_DESSUS = {};
  ['03-1', '03-10', '03-4c', '03-7', '03-9', '04-5', '04-7', '04-8', '04-11', '04-12', '04-15', '01-10', '01-11', '01-4', '01-6', '01-8', '01-9', '01-15', '01-16', '01-17', '01-18'].forEach(function (id) { window.PARCOURS_DESSUS[id] = OBJ + id + '-d.webp'; });

  var CLE = 'cdo-psr-2026', CODES_PROF = ['ESSAI', 'PROF', 'PROFPSE', 'PROFPSR'];
  var code = null, avatar = null, prog = null, M = null;
  var $ = function (id) { return document.getElementById(id); };
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function melange(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dire(t) { if (M) M.dire(t); }
  function etoilesDe(erreurs, total) { var r = erreurs / Math.max(1, total || 1); return erreurs === 0 ? 3 : r <= 0.25 ? 2 : 1; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function prof() { return CODES_PROF.indexOf(code) >= 0; }

  /* ───────── Code, avatar, progression ───────── */
  function lireSession() {
    try { code = sessionStorage.getItem(CLE + '-session'); } catch (e) { code = null; }
    /* 13/12/2026 (Brahim) : depuis l'espace libre « Découvrir le plateau technique » (?libre=1), on joue sans code.
       La progression reste sur l'appareil (clé « LIBRE »), rien n'est envoyé ; les étapes s'ouvrent dans l'ordre comme pour un élève. */
    if (!code && /[?&]libre=1/.test(location.search)) code = 'LIBRE';
    if (!code) return;
    try { var e = JSON.parse(localStorage.getItem(CLE + ':' + code) || 'null'); avatar = e && e.avatar; } catch (e2) { avatar = null; }
  }
  function cleProg() { return CLE + '-parcours-plateau:' + code; }
  function chargerProg() { try { prog = JSON.parse(localStorage.getItem(cleProg()) || 'null'); } catch (e) { prog = null; } if (!prog || prog.v !== 2) prog = { v: 2, etapes: {}, badges: {}, noms: {} }; }
  function sauver() { prog.maj = new Date().toISOString(); try { localStorage.setItem(cleProg(), JSON.stringify(prog)); } catch (e) { /* stockage refusé */ } majHud(); }
  function avatarSvg(t) { return window.CDO_AVATAR ? window.CDO_AVATAR.svg(avatar || window.CDO_AVATAR.DEFAUT, t) : ''; }
  function coiffe() { return avatar && avatar.coiffe === 'charlotte' ? 'charlotte' : 'calot'; }

  /* ───────── Les trois niveaux ───────── */
  var ESPACES = [
    ['Les vestiaires', ['Vestiaire des femmes', 'Vestiaire des hommes'], 'couloir', [520, 630]],
    ['Secteur d’approvisionnement (réception)', ['Secteur d’approvisionnement (réception)'], '03', [330, 260]],
    ['Légumerie', ['Légumerie'], '04', [130, 300]],
    ['Plonge', ['Plonge'], '04', [300, 330]],
    ['Atelier production (cuisine)', ['Atelier production (cuisine)'], 'cuisine', [300, 300]],
    ['Salle de distribution', ['Salle de distribution'], 'cuisine', [300, 560]],
    ['Restaurant « Le Petit Gourmet »', ['Restaurant « Le Petit Gourmet »'], 'cuisine', [300, 860]],
    ['Laverie', ['Laverie'], 'couloir', [530, 965]],
    ['Local d’entretien', ['Local d’entretien'], '01', [300, 200]]
  ];
  var NIVEAUX = [
    { titre: 'Niveau 1 · Identifier les espaces', etapes: [
      { id: 'espaces', nom: 'Les espaces du plateau', type: 'espaces', img: IMG + 'r-etoile.webp' }] },
    { titre: 'Niveau 2 · Identifier les objets', etapes: [
      { id: 'tenue', nom: 'S’habiller au vestiaire', type: 'vestiaire', img: IMG + 'v-veste.webp' },
      { id: 'mains', nom: 'Se laver les mains', type: 'objets', ids: ['08-L1', '04-2', '01-3'], img: 'img/obj/08-L1-f.webp' },
      { id: 'o-03', nom: 'Secteur d’approvisionnement (réception)', type: 'objets', piece: '03', img: 'img/obj/03-6-f.webp' },
      { id: 'o-04', nom: 'Légumerie et plonge', type: 'objets', piece: '04', img: 'img/obj/04-7-f.webp' },
      { id: 'o-05', nom: 'Atelier production (cuisine)', type: 'objets', piece: '05', img: 'img/obj/05-10-f.webp' },
      { id: 'o-06', nom: 'Salle de distribution', type: 'objets', piece: '06', img: 'img/obj/06-bain-marie-f.webp' },
      { id: 'o-07', nom: 'Restaurant « Le Petit Gourmet »', type: 'objets', piece: '07', img: null },
      { id: 'o-08', nom: 'Laverie', type: 'objets', piece: '08', img: 'img/obj/08-L7-f.webp' },
      { id: 'o-01', nom: 'Local d’entretien', type: 'objets', piece: '01', img: 'img/obj/01-12-f.webp' }] },
    { titre: 'Niveau 3 · Agir', etapes: [
      { id: 'a-03', nom: 'Réception : la livraison et les dangers', type: 'reception', img: IMG + 'p-carton.webp' },
      { id: 'a-04', nom: 'Légumerie', bientot: true },
      { id: 'a-05', nom: 'Atelier production', bientot: true },
      { id: 'a-06', nom: 'Distribution et Petit Gourmet', bientot: true },
      { id: 'a-08', nom: 'Plonge et laverie', bientot: true },
      { id: 'a-01', nom: 'Local d’entretien', bientot: true }] }
  ];
  var ORDRE = []; NIVEAUX.forEach(function (n) { n.etapes.forEach(function (e) { ORDRE.push(e); }); });
  function fait(id) { return !!(prog.etapes[id] && prog.etapes[id].fait); }
  function ouverte(e) { if (e.bientot) return false; if (prof()) return true; var i = ORDRE.indexOf(e); return i === 0 || fait(ORDRE[i - 1].id); }
  function etoilesEtape(id) { return (prog.etapes[id] && prog.etapes[id].etoiles) || 0; }
  function totalEtoiles() { var n = 0; Object.keys(prog.etapes).forEach(function (k) { n += prog.etapes[k].etoiles || 0; }); return n; }

  /* ───────── Interface commune (épurée) ───────── */
  function majHud() { if ($('pcEt')) $('pcEt').lastChild.textContent = ' ' + totalEtoiles(); }
  function bouge(id) { var e = $(id); if (!e) return; e.classList.remove('pc-bouge'); void e.offsetWidth; e.classList.add('pc-bouge'); }
  function fenetre(html) {
    var m = $('pcModal'); m.innerHTML = '<div class="pc-boite">' + html + '</div>'; m.classList.add('vu');
    m.querySelectorAll('[data-dire]').forEach(function (b) { b.onclick = function () { dire(b.getAttribute('data-dire')); }; });
    if (M) M.fermerBulle();
    return m.firstChild;
  }
  function fermer() { $('pcModal').classList.remove('vu'); }
  function ecoute(t) { return '<button class="pc-ecoute" title="Écouter" aria-label="Écouter" data-dire="' + esc(t) + '">🔊</button>'; }
  function etoilesImg(n) { var h = ''; for (var i = 0; i < 3; i++) h += '<img src="' + IMG + (i < n ? 'r-etoile' : 'r-etoilevide') + '.webp" alt="">'; return h; }
  var mission = null;
  function consigne(m) { // une seule consigne, en haut
    mission = m; var p = $('pcMission');
    if (!m) { p.classList.remove('vu'); return; }
    var pts = ''; if (m.total) { pts = '<div class="points">'; for (var i = 0; i < m.total; i++) pts += '<i class="' + (i < m.fait ? 'ok' : '') + '"></i>'; pts += '</div>'; }
    p.className = m.extra ? 'action' : '';
    p.innerHTML = '<div class="tete">' + (m.img ? '<img src="' + m.img + '" alt="">' : '') + '<div style="flex:1"><div class="txt">' + esc(m.txt) + '</div></div>' +
      (m.total ? '<span class="compte">' + (m.fait + 1 > m.total ? m.total : m.fait + 1) + ' / ' + m.total + '</span>' : '') +
      (m.indice ? '<button class="indice" title="Indice" aria-label="Indice">💡</button>' : '') +
      '<button class="ecoute" title="Écouter" aria-label="Écouter">🔊</button></div>' + (m.extra || '');
    p.querySelector('.ecoute').onclick = function () { dire(m.dit || m.txt); };
    if (m.indice) p.querySelector('.indice').onclick = m.indice;
    p.classList.add('vu');
    if (m.apres) m.apres(p);
  }
  function etapeFinie(id, erreurs, total, suite) {
    var p = prog.etapes[id] = prog.etapes[id] || {}; var n = etoilesDe(erreurs, total);
    p.etoiles = Math.max(p.etoiles || 0, n); p.fait = true; sauver(); bouge('pcEt'); M.confettis(); consigne(null);
    fenetre('<div class="pc-etoiles-fin">' + etoilesImg(n) + '</div><h1>' + (n === 3 ? 'Parfait !' : n === 2 ? 'Bravo !' : 'Étape terminée') + '</h1>' +
      (n < 3 ? '<p>Recommencer plus tard pour obtenir les 3 étoiles.</p>' : '') + '<button class="pc-btn" id="pcSuite">Continuer</button>');
    dire(n === 3 ? 'Parfait ! Trois étoiles.' : n === 2 ? 'Bravo ! Deux étoiles.' : 'Étape terminée. Une étoile.');
    $('pcSuite').onclick = function () { fermer(); (suite || carte)(); };
  }

  /* ───────── Accueil et carte du parcours ───────── */
  function accueil() {
    if (!code) {
      fenetre('<h1>Mon grand parcours</h1><p>Se connecter d’abord au parcours <b>chef-d’œuvre</b> avec son code.</p>' +
        '<a class="pc-btn" href="../" style="display:inline-block;text-decoration:none">Aller au chef-d’œuvre</a>' +
        '<p style="margin-top:20px"><button class="pc-btn gris" id="pcEssai">Essai (professeur)</button></p>');
      $('pcEssai').onclick = function () { code = 'ESSAI'; chargerProg(); installerHud(); accueil(); };
      return;
    }
    fenetre('<div class="pc-grand-av">' + avatarSvg(140) + '</div><h1>Mon grand parcours' + ecoute('Mon grand parcours du plateau technique. Identifier les espaces, puis les objets, puis agir.') + '</h1>' +
      '<p>Identifier les espaces, puis les objets, puis agir.</p><button class="pc-btn" id="pcGo">Commencer</button>');
    $('pcGo').onclick = carte;
  }
  function carte() {
    consigne(null); R = null; E = null; attente = null;
    var h = '<h1>Mon grand parcours' + ecoute('Mon grand parcours. Sélectionner l’étape en couleur.') + '</h1><p>Sélectionner l’étape en couleur.</p>';
    var num = 0;
    NIVEAUX.forEach(function (n) {
      h += '<h2 style="margin-top:18px">' + esc(n.titre) + '</h2><div class="pc-chemin">';
      n.etapes.forEach(function (e) {
        num++; var etat = fait(e.id) ? 'fait' : ouverte(e) ? 'ouvert' : 'ferme';
        h += '<button class="pc-poste ' + etat + '" data-e="' + e.id + '"><span class="num">' + num + '</span>' + (e.img ? '<img class="ill" src="' + e.img + '" alt="">' : '<div class="ill" style="height:96px"></div>') +
          '<b>' + esc(e.nom) + '</b>' + (etat === 'fait' ? '<span class="etoiles">' + etoilesImg(etoilesEtape(e.id)) + '</span>' : e.bientot ? '🔒 bientôt' : etat === 'ferme' ? '🔒' : '') + '</button>';
      });
      h += '</div>';
    });
    h += '<h2 style="margin-top:18px">Mes badges</h2><div class="pc-badges"><img src="' + IMG + 'r-zerochute.webp" alt="Zéro chute" class="' + (prog.badges['zero-chute'] ? '' : 'non') + '"><img src="' + IMG + 'r-dos.webp" alt="Dos protégé" class="' + (prog.badges['dos-protege'] ? '' : 'non') + '"><img src="' + IMG + 'r-trophee.webp" alt="Trophée" class="non"></div>';
    fenetre(h);
    $('pcModal').querySelectorAll('.pc-poste').forEach(function (b) {
      b.onclick = function () { var e = ORDRE.filter(function (x) { return x.id === b.getAttribute('data-e'); })[0]; if (!ouverte(e)) { dire(e.bientot ? 'Cette étape arrive bientôt.' : 'Terminer d’abord l’étape précédente.'); return; } lancer(e); };
    });
  }
  function entrerPlateau(sc, x, y) { fermer(); M.demarrer(); M.perso(coiffe()); var q = point(sc, x, y); M.aller(sc, q[0], q[1]); }
  function lancer(e) {
    if (e.type === 'vestiaire') vestiaire(e);
    else if (e.type === 'espaces') espaces(e);
    else if (e.type === 'objets') objets(e);
    else if (e.type === 'reception') reception(e);
  }

  /* ───────── Outils sur le plan ───────── */
  function obj(id) { return M.objets.filter(function (o) { return o.id === id; })[0]; }
  function centre(o) { return [o.x + o.l / 2, o.y + o.h / 2]; }
  function point(sc, x, y) { for (var r = 0; r < 140; r += 4) for (var a = 0; a < 16; a++) { var px = x + r * Math.cos(a * Math.PI / 8), py = y + r * Math.sin(a * Math.PI / 8); if (M.libre(sc, px, py)) return [px, py]; } return [x, y]; }
  function sousObjet(x, y, sc) {
    return M.objets.filter(function (o) { var m = o.mur ? 12 : 6; return o.scene === sc && x >= o.x - m && x <= o.x + o.l + m && y >= o.y - m && y <= o.y + o.h + m; })
      .sort(function (a, b) { return a.l * a.h - b.l * b.h; })[0];
  }
  var attente = null;
  function allerPuis(x, y, fn) { var q = point(M.scene(), x, y); if (M.aPortee(q[0], q[1], M.perso28() * 1.6)) { fn(); return; } M.allerVers(q[0], q[1]); attente = { x: q[0], y: q[1], fn: fn }; }

  /* ───────── Niveau 1 : identifier les espaces ───────── */
  var E = null; // étape en cours (niveaux 1 et 2)
  function espaces(e) {
    entrerPlateau('couloir', 320, 1000);
    E = { etape: e, type: 'espaces', liste: ESPACES, i: 0, err: 0, depuis: Date.now() };
    tourEspace();
  }
  function tourEspace() {
    if (E.i >= E.liste.length) { var e = E.etape, er = E.err + (E.indices || 0); E = null; etapeFinie(e.id, er, ESPACES.length); return; }
    E.depuis = Date.now();
    consigne({ etape: 'Niveau 1 · Identifier les espaces', txt: 'Se rendre : ' + E.liste[E.i][0], total: E.liste.length, fait: E.i,
      indice: function () { if (!E || E.type !== 'espaces') return; E.depuis = 0; E.indices = (E.indices || 0) + 1; M.toast('💡 Suivre la petite flèche verte', '#7a5d00'); dire('Indice : suivre la petite flèche verte.'); } });
    dire('Se rendre : ' + E.liste[E.i][0]);
  }
  function zone(nom) {
    if (!E || E.type !== 'espaces') return;
    if (E.liste[E.i][1].indexOf(nom) >= 0) { M.toast('✔ ' + E.liste[E.i][0]); dire('Oui. ' + E.liste[E.i][0]); E.i++; setTimeout(function () { if (E) tourEspace(); }, 1200); }
  }

  /* ───────── Niveau 2 : identifier les objets, un par un ───────── */
  function objets(e) {
    var liste = e.ids ? e.ids.map(obj) : M.objets.filter(function (o) { return o.piece === e.piece; });
    var vus = {}; liste = liste.filter(function (o) { if (!o || vus[o.nom]) return false; vus[o.nom] = 1; return true; }); // un nom = une question
    var o0 = liste[0], depart = e.ids ? ['couloir', 420, 880] : o0.scene === 'couloir' ? ['couloir', 420, 900] : [o0.scene, centre(o0)[0], centre(o0)[1] + 60];
    entrerPlateau(depart[0], depart[1], depart[2]);
    E = { etape: e, type: 'objets', liste: liste, i: 0, err: 0, errIci: 0 };
    tourObjet();
  }
  function tourObjet() {
    if (E.i >= E.liste.length) { var e = E.etape, er = E.err + (E.indices || 0), n = E.liste.length; E = null; etapeFinie(e.id, er, n); return; }
    E.errIci = 0; E.aide = 0; var o = E.liste[E.i];
    consigne({ etape: 'Niveau 2 · ' + E.etape.nom, txt: 'Identifier : ' + o.nom, total: E.liste.length, fait: E.i, indice: indiceObjet });
    dire('Identifier : ' + o.nom);
  }
  var NOM_PIECE = { '03': 'le secteur d’approvisionnement (réception)', '05': 'l’atelier production (cuisine)', '06': 'la salle de distribution', '07': 'le restaurant « Le Petit Gourmet »', '08': 'la laverie', '01': 'le local d’entretien', '010': 'la salle 010' };
  function espaceDe(o) {
    if (o.piece === '04') { var z = (window.PLATEAU.scenes['04'].zones || []).filter(function (z) { return dansPoly(o.x + o.l / 2, o.y + o.h / 2, z.poly); })[0]; return z && z.nom === 'Plonge' ? 'la plonge' : 'la légumerie'; }
    return NOM_PIECE[o.piece] || 'le plateau';
  }
  function dansPoly(x, y, poly) { var r = false; for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var a = poly[i], b = poly[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) r = !r; } return r; }
  function indiceObjet() {
    if (!E || E.type !== 'objets') return; var o = E.liste[E.i]; E.aide = Math.min(3, (E.aide || 0) + 1); E.indices = (E.indices || 0) + 1;
    var t = E.aide === 1 ? 'Indice : cet objet se trouve dans ' + espaceDe(o) + '.' : E.aide === 2 ? (o.scene !== M.scene() ? 'Indice : suivre la petite flèche verte jusqu’à la porte.' : 'Indice : il est dans cette pièce. Regarder le long des murs.') : 'Indice : l’objet clignote en jaune.';
    M.toast('💡 ' + t.replace('Indice : ', ''), '#7a5d00'); dire(t);
  }
  function toucherObjet(x, y, sc) {
    var o = sousObjet(x, y, sc); if (!o) return false;
    var cible = E.liste[E.i];
    if (o.id === cible.id || o.nom === cible.nom) {
      var c = centre(o); E.bloque = true;
      allerPuis(c[0], c[1], function () { M.montrer(o); prog.noms[o.id] = 1; sauver(); M.toast('⭐ ' + o.nom); E.bloque = false; E.i++; setTimeout(function () { if (E) tourObjet(); }, 1600); });
    } else { E.err++; E.errIci++; M.toast('Ceci est : ' + o.nom, '#7a4b00'); dire('Ceci est : ' + o.nom); }
    return true;
  }

  /* ───────── Niveau 2, étape 1 : s’habiller au vestiaire ───────── */
  var CASIER = 'casier', ENFILE = 'enfile';
  function vestiaire(e) {
    var co = coiffe();
    var objetsV = [
      ['v-bague', 'la bague', CASIER, 'Les bijoux restent au casier : ils gardent les microbes et peuvent tomber dans les plats.'],
      ['v-montre', 'la montre', CASIER, 'La montre reste au casier : elle garde les microbes.'],
      ['v-boucles', 'les boucles d’oreilles', CASIER, 'Les bijoux restent au casier : ils peuvent tomber dans les plats.'],
      ['v-bracelet', 'le bracelet', CASIER, 'Les bijoux restent au casier : ils gardent les microbes.'],
      ['v-telephone', 'le téléphone', CASIER, 'Le téléphone reste au casier : il porte beaucoup de microbes.'],
      ['v-ecouteurs', 'les écouteurs', CASIER, 'Les écouteurs restent au casier : en cuisine, il faut entendre l’équipe.'],
      ['v-casquette', 'la casquette', CASIER, 'La casquette reste au casier : en cuisine, les cheveux sont couverts par un calot ou une charlotte.'],
      ['v-ongles', 'les faux ongles', CASIER, 'Pas de faux ongles en cuisine : ils peuvent tomber dans les aliments.'],
      ['v-baskets', 'les baskets', CASIER, 'Les baskets restent au casier : en cuisine, on porte des chaussures de travail fermées.'],
      ['v-veste', 'la veste de cuisine', ENFILE, 'La veste de cuisine protège les aliments et protège le professionnel.'],
      ['v-pantalon', 'le pantalon de cuisine', ENFILE, 'Le pantalon de cuisine fait partie de la tenue professionnelle.'],
      [co === 'charlotte' ? 'v-charlotte' : 'v-calot', co === 'charlotte' ? 'la charlotte' : 'le calot', ENFILE, 'Il couvre tous les cheveux.'],
      ['v-chaussures', 'les chaussures de travail', ENFILE, 'Les chaussures de travail fermées protègent les pieds.']
    ];
    var file = melange(objetsV), i = 0, err = 0;
    function un() {
      if (i >= file.length) { ordre(); return; }
      var o = file[i];
      fenetre('<div class="pc-q">S’habiller au vestiaire · ' + (i + 1) + ' / ' + file.length + '</div><h2>Classer : au casier ou à enfiler ?' + ecoute('Classer : au casier, ou à enfiler ? ' + o[1]) + '</h2>' +
        '<div class="pc-objet"><img src="' + IMG + o[0] + '.webp" alt=""><b>' + esc(o[1]) + '</b></div>' +
        '<div class="pc-choix icones"><button data-r="casier"><img src="' + IMG + 'v-ordre1.webp" alt="">Au casier</button><button data-r="enfile"><img src="' + IMG + 'v-ordre2.webp" alt="">À enfiler</button></div><div class="pc-retour" id="pcRetour"></div>');
      var fini = false;
      $('pcModal').querySelectorAll('.pc-choix button').forEach(function (b) {
        b.onclick = function () {
          if (fini) return; var bon = b.getAttribute('data-r') === o[2], r = $('pcRetour');
          if (bon) { fini = true; b.classList.add('bon'); r.className = 'pc-retour bon'; r.textContent = '✔ ' + o[3]; dire('Oui. ' + o[3]); i++; setTimeout(un, 1900); }
          else { err++; b.classList.add('faux'); r.className = 'pc-retour faux'; r.textContent = '✘ ' + o[3]; dire('Non. ' + o[3]); }
        };
      });
    }
    function ordre() {
      var etapes = [['v-ordre1', 'Ranger ses affaires au casier'], ['v-ordre2', 'Enfiler la tenue et couvrir ses cheveux'], ['v-ordre3', 'Se laver les mains']];
      var vues = melange([0, 1, 2]); while (vues.join() === '0,1,2') vues = melange([0, 1, 2]);
      var n = 0;
      fenetre('<div class="pc-q">S’habiller au vestiaire</div><h2>Remettre les étapes dans l’ordre : 1, 2, 3' + ecoute('Remettre les étapes dans l’ordre : un, deux, trois.') + '</h2>' +
        '<div class="pc-choix">' + vues.map(function (k) { return '<button data-k="' + k + '"><span class="rang" style="visibility:hidden">?</span><img src="' + IMG + etapes[k][0] + '.webp" alt="">' + esc(etapes[k][1]) + '</button>'; }).join('') + '</div><div class="pc-retour" id="pcRetour"></div>');
      $('pcModal').querySelectorAll('.pc-choix button').forEach(function (b) {
        b.onclick = function () {
          if (b.classList.contains('bon')) return; var k = +b.getAttribute('data-k'), r = $('pcRetour');
          if (k === n) { b.classList.add('bon'); var s = b.querySelector('.rang'); s.textContent = n + 1; s.style.visibility = 'visible'; dire(etapes[k][1]); n++; r.className = 'pc-retour bon'; r.textContent = '✔ ' + n + '. ' + etapes[k][1];
            if (n === 3) setTimeout(function () { etapeFinie(e.id, err, 16); }, 1200); }
          else { err++; b.classList.remove('faux'); void b.offsetWidth; b.classList.add('faux'); r.className = 'pc-retour faux'; r.textContent = '✘ Pas encore : quelle est la première étape ?'; dire('Pas encore.'); }
        };
      });
    }
    un();
  }

  /* ───────── Niveau 3 : la réception (A1 / C1) ───────── */
  var R = null;
  var POSITIF = ['03-4a', '03-4b'], NEGATIF = ['03-4c'], SEC = ['03-1', '03-2', '03-11'];
  var PRODUITS = [
    ['p-yaourt', 'le yaourt', POSITIF, 'armoire frigorifique positive'],
    ['p-jambon', 'le jambon cuit', POSITIF, 'armoire frigorifique positive'],
    ['p-oeuf', 'les œufs', POSITIF, 'armoire frigorifique positive'],
    ['p-steak', 'les steaks hachés surgelés', NEGATIF, 'armoire frigorifique négative'],
    ['p-frites', 'les frites surgelées', NEGATIF, 'armoire frigorifique négative'],
    ['p-petitspois', 'les petits pois surgelés', NEGATIF, 'armoire frigorifique négative'],
    ['p-thon', 'le thon en boîte', SEC, 'armoire de stockage des denrées sèches'],
    ['p-tomates', 'les tomates en conserve', SEC, 'armoire de stockage des denrées sèches'],
    ['p-farine', 'la farine', SEC, 'armoire de stockage des denrées sèches']
  ];
  function reception(e) {
    entrerPlateau('03', 470, 150);
    var p = M.pnj; for (var i = p.length - 1; i >= 0; i--) if (p[i].scene === '03') p.splice(i, 1);
    R = { e: e, etape: 'carton', err: 0, porte: null, livre: [], carton: point('03', 330, 300), livreur: point('03', 440, 130), badges: [] };
    consigne({ etape: 'Niveau 3 · Réception', txt: 'Sélectionner le carton sur la table inox de travail à roulettes.', img: IMG + 'p-carton.webp' });
    dire('Sélectionner le carton sur la table inox de travail à roulettes.');
  }
  function majProduits() {
    var reste = PRODUITS.filter(function (p) { return R.livre.indexOf(p[0]) < 0; });
    if (!reste.length) { R.etape = 'pause'; R.porte = null; danger1(); return; }
    consigne({ etape: 'Niveau 3 · Réception', txt: 'Ranger : sélectionner un produit, puis son lieu de rangement.', total: PRODUITS.length, fait: R.livre.length,
      extra: '<div class="plateau-produits">' + reste.map(function (p) { return '<button data-p="' + p[0] + '" class="' + (R.porte === p[0] ? 'pris' : '') + '"><img src="' + IMG + p[0] + '.webp" alt="">' + esc(p[1]) + '</button>'; }).join('') + '</div>',
      apres: function (pan) { pan.querySelectorAll('.plateau-produits button').forEach(function (b) { b.onclick = function () { R.porte = b.getAttribute('data-p'); var pr = PRODUITS.filter(function (x) { return x[0] === R.porte; })[0]; dire(pr[1]); majProduits(); }; }); } });
  }
  function toucherReception(x, y) {
    var o = sousObjet(x, y, '03');
    if (R.etape === 'carton') {
      if (o && o.id === '03-6') { var t = centre(o); allerPuis(t[0] - 30, t[1], function () { R.porte = 'p-carton'; R.etape = 'deconditionne';
        consigne({ etape: 'Niveau 3 · Réception', txt: 'Porter le carton au poste de déconditionnement : la table inox avec évier.', img: IMG + 'd-deconditionner.webp' }); dire('Porter le carton au poste de déconditionnement : la table inox avec évier.'); }); return true; }
      if (o) { M.toast('Ceci est : ' + o.nom, '#7a4b00'); return true; } return false;
    }
    if (R.etape === 'deconditionne') {
      if (o && o.id === '03-8') { var c = centre(o); allerPuis(c[0] + 30, c[1], function () { R.porte = 'p-emballage'; R.etape = 'emballage';
        consigne({ etape: 'Niveau 3 · Réception', txt: 'Jeter l’emballage dans le support de sac.', img: 'img/obj/03-9-f.webp' }); dire('Jeter l’emballage dans le support de sac.'); }); return true; }
      if (o) { R.err++; M.toast('Ceci est : ' + o.nom, '#7a4b00'); dire('Ceci est : ' + o.nom); return true; } return false;
    }
    if (R.etape === 'emballage') {
      if (o && (o.id === '03-9' || o.id === '03-10')) { var c2 = centre(o); allerPuis(c2[0] - 24, c2[1], function () { R.porte = null; R.etape = 'ranger'; M.toast('✔ Emballage jeté'); majProduits(); }); return true; }
      if (o) { R.err++; M.toast('Ceci est : ' + o.nom, '#7a4b00'); dire('Ceci est : ' + o.nom); return true; } return false;
    }
    if (R.etape === 'ranger') {
      if (!o) return false;
      if (!R.porte) { M.toast('Sélectionner d’abord un produit', '#334'); dire('Sélectionner d’abord un produit.'); return true; }
      var pr = PRODUITS.filter(function (z) { return z[0] === R.porte; })[0], c3 = centre(o);
      allerPuis(c3[0] + 34, c3[1], function () {
        if (pr[2].indexOf(o.id) >= 0) { R.livre.push(pr[0]); R.porte = null; M.toast('✔ ' + o.nom); dire('Oui. ' + o.nom + '.'); majProduits(); }
        else { R.err++; M.toast('✘ ' + pr[1] + ' : ' + pr[3], '#b3261e'); dire('Non. ' + pr[1] + ' : ' + pr[3] + '.'); }
      });
      return true;
    }
    if (R.etape === 'danger1' && R.carton && Math.hypot(x - R.carton[0], y - R.carton[1]) < 26) { allerPuis(R.carton[0] + 24, R.carton[1], ouvrirDanger1); return true; }
    if (R.etape === 'danger2' && Math.hypot(x - R.livreur[0] - 26, y - R.livreur[1]) < 30) { allerPuis(R.livreur[0] + 26, R.livreur[1] + 30, ouvrirDanger2); return true; }
    return false;
  }
  function carteDanger(q, fin) {
    var k = 0, err = 0;
    function suivante() {
      if (k >= q.length) { fin(err); return; }
      var Q = q[k];
      fenetre('<div class="pc-q">' + (k + 1) + ' / ' + q.length + '</div><h2>' + esc(Q[0]) + ecoute(Q[0] + '. ' + Q[1].map(function (c) { return c[1]; }).join('. ')) + '</h2>' +
        '<div class="pc-choix' + (Q[2] ? ' icones' : '') + '">' + melange(Q[1]).map(function (c) { return '<button data-b="' + (c[2] ? 1 : 0) + '"><img src="' + IMG + c[0] + '.webp" alt="">' + esc(c[1]) + '</button>'; }).join('') + '</div><div class="pc-retour" id="pcRetour"></div>');
      var fini = false;
      $('pcModal').querySelectorAll('.pc-choix button').forEach(function (b) {
        b.onclick = function () {
          if (fini) return; var r = $('pcRetour');
          if (b.getAttribute('data-b') === '1') { fini = true; b.classList.add('bon'); r.className = 'pc-retour bon'; r.textContent = '✔ Oui'; dire('Oui. ' + b.textContent); k++; setTimeout(suivante, 1300); }
          else { err++; b.classList.remove('faux'); void b.offsetWidth; b.classList.add('faux'); r.className = 'pc-retour faux'; r.textContent = '✘ Non, recommencer'; dire('Non, recommencer.'); }
        };
      });
    }
    suivante();
  }
  function badge(id, img, nom, suite) {
    prog.badges[id] = 1; R.badges.push(img); sauver(); M.confettis();
    fenetre('<h1>Nouveau badge' + ecoute('Nouveau badge : ' + nom) + '</h1><img class="pc-badge-gagne" src="' + IMG + img + '.webp" alt=""><h2>' + esc(nom) + '</h2><button class="pc-btn" id="pcB">Continuer</button>');
    $('pcB').onclick = function () { fermer(); suite(); };
  }
  function danger1() {
    R.etape = 'danger1';
    consigne({ etape: 'Niveau 3 · Réception', txt: 'Repérer le danger dans la pièce et le sélectionner.', img: IMG + 'i-chute.webp' });
    dire('Repérer le danger dans la pièce et le sélectionner.');
  }
  function ouvrirDanger1() {
    R.etape = 'pause';
    carteDanger([
      ['Identifier le danger', [['d-carton', 'Un carton laissé dans le passage', true], ['d-flaque', 'Une flaque d’eau au sol'], ['d-cable', 'Un câble en travers de l’allée']]],
      ['Choisir le dommage possible', [['i-chute', 'Une chute', true], ['i-brulure', 'Une brûlure'], ['i-coupure', 'Une coupure']], true],
      ['Choisir la protection collective', [['d-allee', 'Dégager le passage : ranger le carton à sa place', true], ['d-carton', 'Laisser le carton : faire attention']]],
      ['Choisir la protection individuelle', [['v-chaussures', 'Porter des chaussures de travail fermées', true], ['v-baskets', 'Porter des baskets en toile']]]
    ], function (err) { R.err += err; R.carton = null; badge('zero-chute', 'r-zerochute', 'Zéro chute', danger2); });
  }
  function danger2() {
    R.etape = 'danger2';
    consigne({ etape: 'Niveau 3 · Réception', txt: 'Le livreur a laissé un sac de pommes de terre de 25 kg. Sélectionner le sac.', img: IMG + 'p-sac.webp' });
    dire('Le livreur a laissé un sac de pommes de terre de vingt-cinq kilos. Sélectionner le sac.');
  }
  function ouvrirDanger2() {
    R.etape = 'pause';
    carteDanger([
      ['Identifier le danger', [['d-sac', 'Une charge lourde : le sac de 25 kg', true], ['d-flaque', 'Une flaque d’eau au sol'], ['d-cable', 'Un câble en travers de l’allée']]],
      ['Choisir le dommage possible', [['i-dos', 'Un mal de dos', true], ['i-brulure', 'Une brûlure'], ['i-elec', 'Une électrisation']], true],
      ['Choisir la protection collective', [['d-diable', 'Transporter le sac avec un diable', true], ['d-sac', 'Porter le sac seul, à bout de bras']]],
      ['Choisir la protection individuelle', [['d-jambes', 'Plier les jambes, garder la charge près du corps', true], ['d-dosrond', 'Se pencher, le dos rond, les jambes tendues']]]
    ], function (err) { R.err += err; badge('dos-protege', 'r-dos', 'Dos protégé', function () { var e = R.e, er = R.err; R = null; etapeFinie(e.id, er, 17); }); });
  }

  /* ───────── Crochets appelés par le moteur ───────── */
  function toucher(x, y, sc) {
    if (E && E.type === 'objets') return E.bloque ? true : toucherObjet(x, y, sc);
    if (R && sc === '03') return toucherReception(x, y);
    return false;
  }
  var cacheImg = {};
  function im(src) { if (!cacheImg[src]) { var i = new Image(); i.src = src; cacheImg[src] = i; } var j = cacheImg[src]; return j.complete && j.naturalWidth ? j : null; }
  function porte(cx, ecran, zoom, S, moi) {
    if (!R || !R.porte) return;
    var pi = im(IMG + (R.porte === 'p-emballage' ? 'd-carton' : R.porte) + '.webp'), cm = ecran(moi.x, moi.y), s5 = 22 * zoom / 1.3;
    if (pi) { cx.save(); cx.beginPath(); cx.arc(cm[0], cm[1] - S.perso * zoom * .9, s5 * .62, 0, 7); cx.fillStyle = '#fff'; cx.fill(); cx.strokeStyle = '#ffb703'; cx.lineWidth = 3; cx.stroke(); cx.drawImage(pi, cm[0] - s5 / 2, cm[1] - S.perso * zoom * .9 - s5 / 2, s5, s5); cx.restore(); }
  }
  function dessiner(cx, ecran, t, sc, zoom, S, moi) {
    if (attente && M.aPortee(attente.x, attente.y, M.perso28() * 1.4)) { var f = attente.fn; attente = null; f(); }
    // aide : après 2 erreurs sur le même objet, l’objet clignote
    if (E && E.type === 'objets' && (E.errIci >= 2 || E.aide >= 3)) { var o = E.liste[E.i]; if (o && o.scene === sc) { var a = ecran(o.x - 4, o.y - 4); cx.strokeStyle = 'rgba(255,183,3,' + (.5 + .5 * Math.sin(t / 150)) + ')'; cx.lineWidth = 5; cx.strokeRect(a[0], a[1], (o.l + 8) * zoom, (o.h + 8) * zoom); } }
    if (R && sc === '03') {
      var p28 = S.perso;
      if (R.etape === 'carton') { var tb = obj('03-6'), c1 = ecran(tb.x + tb.l / 2, tb.y + 30), ci = im(IMG + 'd-carton.webp'), s1 = 26 * zoom; if (ci) cx.drawImage(ci, c1[0] - s1 / 2, c1[1] - s1 / 2, s1, s1); }
      var lv = im(window.PLATEAU.persos.livreur.bas), c2 = ecran(R.livreur[0], R.livreur[1]), sz = p28 * zoom * 1.25; if (lv) cx.drawImage(lv, c2[0] - sz / 2, c2[1] - sz / 2, sz, sz);
      if (R.etape === 'danger2') { var sac = im(IMG + 'p-sac.webp'), c3 = ecran(R.livreur[0] + 26, R.livreur[1] + 6), s3 = 22 * zoom; if (sac) cx.drawImage(sac, c3[0] - s3 / 2, c3[1] - s3 / 2, s3, s3); }
      if (R.etape === 'danger1' && R.carton) { var c4 = ecran(R.carton[0], R.carton[1]), s4 = 24 * zoom, ca = im(IMG + 'd-carton.webp'); if (ca) cx.drawImage(ca, c4[0] - s4 / 2, c4[1] - s4 / 2, s4, s4); }
    }
    porte(cx, ecran, zoom, S, moi);
  }
  function cible() { // petite aide de direction, seulement pour changer de pièce
    if (attente) return null;
    if (E && E.type === 'objets') { var o = E.liste[E.i]; if (o && o.scene !== M.scene() && E.aide >= 2) return { scene: o.scene, x: centre(o)[0], y: centre(o)[1] }; return null; }
    if (E && E.type === 'espaces') { if (Date.now() - E.depuis < 40000) return null; var s = E.liste[E.i]; return { scene: s[2], x: s[3][0], y: s[3][1] }; }
    if (R && M.scene() !== '03') return { scene: '03', x: 330, y: 260 };
    return null;
  }
  function installerHud() {
    var hud = document.querySelector('.hud'); if ($('pcAv')) { $('pcAv').innerHTML = avatarSvg(36); majHud(); return; }
    var gauche = el('<span style="display:flex;gap:8px;align-items:center"><span class="pc-chip pc-av" id="pcAv">' + avatarSvg(36) + '</span><span class="pc-chip" id="pcEt" title="Mes étoiles"><img src="' + IMG + 'r-etoile.webp" alt=""> 0</span></span>');
    var ca = el('<button class="btn" id="pcCarteB">🗺️ Mon parcours</button>');
    hud.insertBefore(gauche, hud.firstChild); hud.appendChild(ca);
    ca.onclick = carte; majHud();
  }
  window.PARCOURS = { epure: true, toucher: toucher, dessiner: dessiner, cible: cible, zone: zone, bulle: function () {}, entree: function () {} };

  window.addEventListener('load', function () {
    M = window.MAQUETTE;
    document.body.appendChild(el('<div class="pc-modal" id="pcModal"></div>'));
    document.body.appendChild(el('<div id="pcMission"></div>'));
    lireSession();
    if (code) { chargerProg(); installerHud(); }
    accueil();
  });
})();
