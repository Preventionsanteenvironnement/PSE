/* Parcours « risque professionnel » — un seul moteur pour tous les risques.
   Les données du risque sont dans window.RISQUE (fichier donnees/<risque>.js). */
(function () {
  'use strict';
  var R = window.RISQUE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var typo = function (s) { return String(s).replace(/ ([:;?!»])/g, '\u202F$1').replace(/« /g, '«\u202F'); };
  (function fixe(o) { for (var k in o) { if (typeof o[k] === 'string') o[k] = typo(o[k]); else if (o[k] && typeof o[k] === 'object') fixe(o[k]); } })(R);
  var de = function (n) { return (/^[AEIOUYÉÈÊÂ]/.test(n) ? 'd’' : 'de ') + n; };
  var esc = function (s) { return typo(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var md = function (s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };
  var P = R.prenom;
  var IMG = R.image;
  var essais = {};
  var faites = new Set();
  var cur = 0;

  /* ---------- Construction de la page ---------- */
  document.title = R.titre + ' — parcours';
  $('#titre').textContent = R.titre;
  $('#metier').textContent = R.metier;

  function scene(id, alt) { return '<figure class="scene" id="' + id + '"><img src="' + IMG + '" alt="' + esc(alt) + '"><span class="mention-ia">Image générée par une IA</span></figure>'; }
  function etape(titre, html) { return '<section class="etape" data-titre="' + esc(titre) + '">' + html + '</section>'; }

  var h = '';
  /* 1. Situation */
  h += etape('La situation',
    '<h2>' + esc(P) + ', ' + esc(R.metierCourt) + '</h2><div class="deux">' + scene('scene1', R.alt) +
    '<div><div class="carte" id="txt1">' + R.situation.map(function (p) { return '<p>' + md(p) + '</p>'; }).join('') +
    '<div class="bulle">« ' + esc(R.question) + ' »</div></div>' +
    '<p><button class="ecouter" data-lire="txt1">🔊 Écouter</button></p>' +
    '<p class="retour info">Tu vas mener l’enquête, comme en cours, pour répondre à ' + esc(P) + '.</p></div></div>');

  /* 2. ITaMaMi */
  var ITA_CASES = [['I', 'Individu', 'la personne qui travaille'], ['T', 'Tâche', 'le travail demandé'], ['A', 'Activité', 'la façon dont le travail est réellement fait'], ['Ma', 'Matériel', R.materielDef || 'les outils et les équipements'], ['Mi', 'Milieu', 'le lieu et le moment']];
  h += etape('Observer',
    '<h2>Observer le travail avec ITaMaMi</h2>' +
    '<div class="carte def"><strong>ITaMaMi, c’est quoi ?</strong> Un outil qui décompose une situation de travail en 5 éléments : l’<b>I</b>ndividu, la <b>T</b>âche, l’<b>A</b>ctivité, le <b>Ma</b>tériel et le <b>Mi</b>lieu.<br><strong>À quoi ça sert ?</strong> À n’oublier aucun élément du travail : le danger peut venir de chacun d’eux. Après un accident, on s’en sert aussi pour retrouver toutes ses causes.</div>' +
    '<h3 class="ex">Exercice 1</h3><div class="consigne"><strong>Cliquer</strong> sur les 5 éléments de la scène qui décrivent le travail ' + esc(de(P)) + '.</div>' +
    '<div class="deux">' + scene('scene2', R.alt) + '<div><p><strong>Étiquettes trouvées</strong> : <span id="n2">0</span>/5</p>' +
    '<div class="bac" id="bac2" data-vide="Clique sur la scène pour découvrir les étiquettes."></div><p class="retour info" id="a2">Clique sur la scène pour trouver les 5 éléments.</p></div></div>' +
    '<div id="ex2" hidden><h3 class="ex">Exercice 2</h3><div class="consigne"><strong>Ranger</strong> chaque étiquette dans la bonne case (cliquer sur une étiquette, puis sur sa case).</div>' +
    '<div class="itamami">' + ITA_CASES.map(function (c) { return '<div class="ita cible" data-cible="' + c[0] + '"><h3>' + c[0] + '</h3><p><b>' + c[1] + '</b> : ' + esc(c[2]) + '</p><div class="depot"></div></div>'; }).join('') + '</div>' +
    '<p class="mt"><button class="verif" id="v2">Vérifier</button></p><div id="r2"></div></div>');

  /* 3. Repérer le danger */
  var nbSrc = R.danger.sources.length;
  h += etape('Repérer le danger',
    '<h2>D’où vient le danger ?</h2><div class="consigne">' + md(R.danger.consigne) + '</div>' +
    '<div class="deux">' + scene('scene3', R.alt) + '<div><p>Trouvé : <strong id="n3">0</strong>/' + nbSrc + '</p><div id="r3"></div></div></div>');

  /* 4. PAD */
  h += etape('Le PAD',
    '<h2>Comment le dommage peut apparaître</h2>' +
    '<div class="carte def"><strong>Le PAD, c’est quoi ?</strong> Le <b>processus d’apparition d’un dommage</b> : un schéma qui montre comment un danger peut atteindre la personne qui travaille et lui causer un dommage.</div>' +
    '<div class="consigne"><strong>Compléter</strong> le PAD de la situation ' + esc(de(P)) + ' (cliquer sur une étiquette, puis sur sa case).</div>' +
    '<div class="bac" id="bac4" data-vide="Toutes les étiquettes sont placées. Clique sur « Vérifier », en bas."></div>' +
    '<div class="pad" id="pad"><div class="rang">' +
    '<div class="pcase cible" data-cible="sit" style="border-color:var(--c-sit)"><h3 style="color:var(--c-sit)">Situation dangereuse</h3><div class="depot"></div></div>' +
    '<div class="pcase cible" data-cible="evt" style="border-color:var(--c-evt)"><h3 style="color:var(--c-evt)">Événement dangereux</h3><div class="depot"></div></div></div>' +
    '<div class="jours" id="jours"></div><div class="fleches"><span>↘</span><span>↙</span></div>' +
    '<div class="ellipses"><div class="ell g"><div class="pcase cible" data-cible="dan"><h3 style="color:var(--c-danger)">Danger</h3><div class="depot"></div></div></div>' +
    '<div class="ell d"><div class="pcase cible" data-cible="op"><h3 style="color:var(--c-op)">Opérateur</h3><div class="depot"></div></div></div><div class="eclair" aria-hidden="true">⚡</div></div>' +
    '<div class="fleches"><span>↓</span></div><div class="dom"><div class="pcase cible" data-cible="dom" style="border-color:var(--c-dom)"><h3 style="color:var(--c-dom)">Dommage</h3><div class="depot"></div></div></div></div>' +
    '<button class="verif" id="v4">Vérifier</button><div id="r4"></div>' +
    '<div id="q4" hidden><h3 class="ex">Les effets sur la santé</h3><p class="aide-effets">Le PAD a montré comment le dommage survient. Voici maintenant ses conséquences sur la santé.</p><div class="consigne">' + md(R.effets.consigne) + '</div><div class="choix" id="ch4"></div><div id="r4b"></div></div>');

  /* 5. Évaluer */
  var E = R.evaluer;
  h += etape('Évaluer',
    '<h2>Ce risque est-il prioritaire ?</h2>' +
    '<div class="carte def"><strong>Évaluer un risque, c’est quoi ?</strong> C’est croiser la <b>gravité</b> du dommage possible et sa <b>probabilité</b> d’apparition, pour savoir s’il faut agir tout de suite.</div>' +
    '<div class="deux"><div>' + (E.jauge ? '<div class="carte sonometre" id="jaugeBloc"></div>' : '') +
    '<div class="consigne"><strong>Coter</strong> la gravité du dommage possible.<br><small>' + md(E.aideGravite) + '</small></div><div class="choix" id="grav"></div>' +
    '<div class="consigne"><strong>Coter</strong> la probabilité d’apparition du dommage.<br><small>' + md(E.aideProba) + '</small></div><div class="choix" id="prob"></div></div>' +
    '<div><table class="grille" id="grille" aria-label="Grille de priorité : gravité en lignes, probabilité en colonnes"></table><div id="r5"></div></div></div>');

  /* 6. Prévenir */
  var NIV = [['sup', 'Supprimer le risque', '#16a34a'], ['red', 'Réduire le risque', '#65a30d'], ['col', 'Protection collective', '#ca8a04'], ['ind', 'Protection individuelle', '#ea580c']];
  h += etape('Prévenir',
    '<h2>Protéger ' + esc(P) + ', dans le bon ordre</h2>' +
    '<div class="consigne"><strong>Classer</strong> chaque mesure à son niveau, dans l’ordre des priorités de la prévention.</div>' +
    '<div class="deux"><div><div class="bac" id="bac6" data-vide="Toutes les étiquettes sont placées. Clique sur « Vérifier »."></div><div class="echelle">' +
    '<div class="fleche-eff"><span style="color:#16a34a">+<br>efficace</span><i></i><span style="color:#dc2626">−<br>efficace</span></div><div>' +
    NIV.map(function (n) {
      var fixe = R.mesuresFixes && R.mesuresFixes[n[0]];
      return '<div class="barreau ' + (fixe ? 'fixe' : 'cible') + '" data-cible="' + n[0] + '" style="border-left-color:' + n[2] + '"><h3>' + n[1] + '</h3>' + (fixe ? '<p class="note">' + md(fixe) + '</p>' : '<div class="depot"></div>') + '</div>';
    }).join('') + '</div>' +
    '<div class="bande cible" data-cible="for"><h3>Information et formation</h3><small>Elles accompagnent toutes les mesures.</small><div class="depot"></div></div></div>' +
    '<button class="verif" id="v6">Vérifier</button><div id="r6"></div></div>' +
    '<div>' + scene('scene6', R.alt) + '<p><b>' + esc(R.jaugePrevention || 'Exposition au danger') + '</b></p><div class="recu"><span id="recu" style="width:100%"></span></div>' +
    '<div id="q6" hidden><div class="consigne">' + md(R.priorite.consigne || '**Choisir** la mesure que l’entreprise aurait dû appliquer en premier.') + '</div><div class="choix" id="ch6"></div><div id="r6b"></div></div></div></div>');

  /* 7. Reconnaître (si le risque a ses visuels) */
  var NO = R.nommer, TYPES = { col: ['Protection collective', '#ca8a04'], ind: ['Protection individuelle', '#ea580c'], sig: ['Signalisation', '#2563eb'], org: ['Organisation du travail', '#16a34a'], red: ['Réduction du risque', '#0d9488'], eti: ['Pictogramme de danger (étiquette du produit)', '#dc2626'] };
  if (NO) h += etape('Reconnaître',
    '<h2>Reconnaître la prévention</h2>' +
    '<div class="carte def"><strong>Pourquoi ?</strong> Au travail comme à l’épreuve, tu dois savoir <b>nommer</b> les protections, les panneaux et les formations qui évitent l’accident.</div>' +
    '<h3 class="ex">Exercice 1</h3><div class="consigne"><strong>Associer</strong> chaque image à son nom, en plaçant une étiquette sous chaque image.</div><p class="aide">Attention : une étiquette est intruse, elle reste dans le bac.</p>' +
    '<div class="bac" id="bac7" data-vide="Clique sur « Vérifier »."></div>' +
    '<div class="prev-cartes">' + NO.visuels.map(function (v, i) {
      return '<figure class="prev-carte"><div class="prev-img"><img src="' + esc(v.img) + '" alt="' + esc(v.alt || '') + '" loading="lazy">' + (v.officiel ? '' : '<span class="mention-ia">Image générée par une IA</span>') + '</div>' +
        '<div class="cible prev-cible" data-cible="v' + i + '" data-max="1"><h3 class="sr">Image ' + (i + 1) + '</h3><div class="depot"></div></div>' +
        '<figcaption class="prev-type" hidden><span style="background:' + TYPES[v.type][1] + '">' + TYPES[v.type][0] + '</span> ' + md(v.info) + '</figcaption></figure>';
    }).join('') + '</div>' +
    '<button class="verif" id="v7">Vérifier</button><div id="r7"></div>' +
    '<div id="q7" hidden><h3 class="ex">Exercice 2</h3><div class="consigne">' + md(NO.formation.consigne) + '</div><div class="choix" id="ch7"></div><div id="r7b"></div></div>');

  /* 8. Bilan */
  h += etape('Bilan',
    '<h2>Ta réponse à ' + esc(P) + '</h2><div class="bulle bilan-rep" id="rep7">' + md(R.reponse) + '</div>' +
    '<p><button class="ecouter" data-lire="rep7">🔊 Écouter</button></p><div class="bilan" id="bilan"></div>' +
    '<p><button class="verif" id="recommencer">Recommencer le parcours</button> <a class="lien-retour" href="' + esc(R.retour || '../risques-professionnels.html') + '">Choisir un autre risque</a></p>');

  $('#parcours').innerHTML = h;
  $('#sources').innerHTML = md(R.sources);

  /* ---------- Navigation ---------- */
  var etapes = $$('.etape');
  var nav = $('#etapes');
  etapes.forEach(function (e, i) { var b = document.createElement('button'); b.textContent = (i + 1) + '. ' + e.dataset.titre; b.onclick = function () { aller(i); }; nav.appendChild(b); });
  function maj() {
    etapes.forEach(function (e, i) { e.classList.toggle('on', i === cur); });
    $$('button', nav).forEach(function (b, i) {
      if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('fait', faites.has(i)); b.disabled = i > 0 && !faites.has(i - 1) && i !== cur;
    });
    $('#prec').style.visibility = cur ? 'visible' : 'hidden';
    $('#suiv').hidden = cur === etapes.length - 1;
    $('#suiv').disabled = !(cur === 0 || faites.has(cur));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function aller(i) { cur = i; maj(); var h = $('h2', etapes[i]); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } if (i === 4 && E.jauge) lancerJauge(); if (i === etapes.length - 1) bilan(); }
  function fini(i) { faites.add(i); maj(); }
  $('#suiv').onclick = function () { if (cur === 0) faites.add(0); aller(cur + 1); };
  $('#prec').onclick = function () { aller(cur - 1); };
  function retour(el, cls, txt) { el.innerHTML = '<div class="retour ' + cls + '" role="status"></div>'; el.firstChild.innerHTML = md(txt); }
  function melange(a) { return a.map(function (v) { return [Math.random(), v]; }).sort(function (p, q) { return p[0] - q[0]; }).map(function (p) { return p[1]; }); }

  $$('[data-lire]').forEach(function (b) { b.onclick = function () { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance($('#' + b.dataset.lire).innerText); u.lang = 'fr-FR'; speechSynthesis.speak(u); } catch (e) {} }; });

  /* ---------- Scène cliquable ---------- */
  var Z = R.zones;
  function spots(fig, ids, clic) {
    // Les plus grandes zones d'abord : les petites passent dessus. Taille minimale pour viser au doigt ou à la souris.
    ids.slice().sort(function (p, q) { return Z[q].w * Z[q].h - Z[p].w * Z[p].h; }).forEach(function (id) {
      var z = Z[id], b = document.createElement('button'); b.className = 'spot'; b.dataset.id = id;
      var w = Math.max(z.w, 8), h = Math.max(z.h, 11);
      var x = Math.min(Math.max(z.x + z.w / 2 - w / 2, 0), 100 - w), y = Math.min(Math.max(z.y + z.h / 2 - h / 2, 0), 100 - h);
      b.style.left = x + '%'; b.style.top = y + '%'; b.style.width = w + '%'; b.style.height = h + '%';
      b.setAttribute('aria-label', z.nom); b.onclick = function () { clic(id, b); }; fig.appendChild(b);
    });
  }
  function ondes(fig, id) {
    var z = Z[id];
    [1, 2, 3].forEach(function (k) {
      var o = document.createElement('span'); o.className = 'onde d' + k; o.dataset.src = id;
      var t = Math.max(z.w, z.h) * 1.6;
      o.style.left = (z.x + z.w / 2) + '%'; o.style.top = (z.y + z.h / 2) + '%'; o.style.width = t + '%'; o.style.aspectRatio = '1';
      fig.appendChild(o);
    });
  }
  function marque(b, txt) { b.classList.add('trouve'); b.disabled = true; var s = document.createElement('span'); s.className = 'nom'; s.textContent = txt; b.appendChild(s); }

  /* ---------- Étiquettes à placer : un clic sur l'étiquette, un clic sur la case ---------- */
  function tri(racine, bac, nb, verifBtn, sortie, quandJuste, conseil) {
    var choisie = null, nbEssais = 0;
    var cibles = $$('.cible', racine);
    function choisir(b) { if (choisie) choisie.setAttribute('aria-pressed', 'false'); choisie = b; if (b) b.setAttribute('aria-pressed', 'true'); cibles.forEach(function (c) { c.classList.toggle('attend', !!b); }); }
    cibles.forEach(function (c) {
      var go = function () { if (!choisie) return; choisie.classList.remove('ko'); var d = $('.depot', c); if (c.dataset.max && d.children.length >= +c.dataset.max) bac.appendChild(d.firstElementChild); d.appendChild(choisie); choisir(null); };
      c.onclick = go; c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', 'Case : ' + ($('h3', c) || c).textContent.trim());
      c.onkeydown = function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === c) { e.preventDefault(); go(); } };
    });
    verifBtn.onclick = function () {
      var posees = $$('.eti', racine).filter(function (b) { return b.closest('.cible'); });
      if (posees.length < nb) { retour(sortie, 'info', racine.querySelector('.prev-cartes') ? 'Place une étiquette sous chaque image ; laisse l’intrus dans le bac.' : 'Place d’abord toutes les étiquettes.'); return; }
      nbEssais++;
      var fautes = [];
      posees.forEach(function (b) { var bon = b.closest('.cible').dataset.cible === b.dataset.k; b.classList.toggle('ok', bon); b.classList.toggle('ko', !bon); if (!bon) fautes.push(b); });
      if (!fautes.length) { retour(sortie, 'ok', nbEssais === 1 ? 'Bravo, tout est juste du premier coup !' : 'Tout est juste maintenant.'); quandJuste(nbEssais); return; }
      retour(sortie, 'ko', fautes.length + ' étiquette(s) mal placée(s) : elles reviennent dans le bac. ' + conseil(fautes));
      setTimeout(function () { fautes.forEach(function (b) { b.classList.remove('ko'); bac.appendChild(b); }); }, 900);
    };
    return {
      ajouter: function (k, txt) {
        var b = document.createElement('button'); b.className = 'eti'; b.textContent = txt; b.dataset.k = k; b.setAttribute('aria-pressed', 'false');
        b.onclick = function (e) { e.stopPropagation(); if (b.classList.contains('ok')) return; choisir(choisie === b ? null : b); };
        bac.appendChild(b);
      }
    };
  }

  /* ---------- Choix unique avec explication ---------- */
  function qcm(el, sortie, Q, quandJuste) {
    var n = 0;
    melange(Q.options.map(function (t, i) { return { t: t, i: i }; })).forEach(function (o) {
      var b = document.createElement('button'); b.textContent = o.t;
      b.onclick = function () {
        if (el.dataset.fini) return; n++;
        if (o.i === Q.bonne) { b.classList.add('ok'); el.dataset.fini = 1; retour(sortie, 'ok', Q.ok); quandJuste(n); }
        else { b.classList.add('ko'); retour(sortie, 'ko', Q.ko[o.i] || 'Ce n’est pas cela. Relis bien.'); }
      };
      el.appendChild(b);
    });
  }

  /* 2. ITaMaMi */
  var n2 = 0;
  var e2 = etapes[1];
  var t2 = tri(e2, $('#bac2'), 5, $('#v2'), $('#r2'), function (n) { essais[1] = n; fini(1); },
    function (f) { return f.some(function (b) { return b.dataset.k === 'T' || b.dataset.k === 'A'; }) ? 'Attention : la tâche, c’est ce qu’on lui demande ; l’activité, c’est ce qu’il fait vraiment.' : 'Relis la définition écrite dans chaque case.'; });
  var itaParZone = {};
  Object.keys(R.ita).forEach(function (k) { itaParZone[R.ita[k].zone] = k; });
  spots($('#scene2'), Object.keys(itaParZone), function (id, b) {
    var k = itaParZone[id]; marque(b, Z[id].nom); t2.ajouter(k, R.ita[k].txt); $('#n2').textContent = ++n2;
    if (n2 === 5) {
      $('#bac2').dataset.vide = 'Les 5 étiquettes sont là. Range-les dans l’exercice 2.';
      $('#a2').textContent = 'Bravo, tu as trouvé les 5 éléments ! Passe à l’exercice 2, en dessous.';
      $('#ex2').hidden = false; $('#ex2').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  /* 3. Repérer */
  var n3 = 0, faux3 = 0;
  var D = R.danger;
  spots($('#scene3'), Object.keys(D.pieges).concat(D.sources), function (id, b) {
    if (D.sources.indexOf(id) >= 0) {
      marque(b, Z[id].nom); if (D.ondes) ondes($('#scene3'), id); $('#n3').textContent = ++n3;
      retour($('#r3'), 'ok', n3 < nbSrc ? 'Oui ! Cherche encore.' : D.ok);
      if (n3 === nbSrc) { essais[2] = faux3 + 1; fini(2); }
    } else { faux3++; b.classList.remove('faux'); void b.offsetWidth; b.classList.add('faux'); retour($('#r3'), 'ko', D.pieges[id]); }
  });

  /* 4. PAD */
  var PADK = [['dan', 'Danger'], ['op', 'Opérateur'], ['sit', 'Situation dangereuse'], ['evt', 'Événement dangereux'], ['dom', 'Dommage']];
  var CONS4 = {
    dan: 'Le danger, c’est ce qui peut provoquer le dommage.', op: 'L’opérateur, c’est la personne qui travaille.',
    sit: 'La situation dangereuse, c’est la situation dans laquelle l’opérateur est exposé au danger.',
    evt: 'L’événement dangereux, c’est ce qui peut déclencher le dommage : il peut être soudain ou se répéter jour après jour.', dom: 'Le dommage, c’est l’atteinte à la santé.'
  };
  var t4 = tri(etapes[3], $('#bac4'), 5, $('#v4'), $('#r4'), function (n) { essais[3] = n; animerPAD(); $('#q4').hidden = false; }, function (f) { return CONS4[f[0].dataset.k]; });
  melange(PADK).forEach(function (p) { t4.ajouter(p[0], R.pad[p[0]]); });
  function animerPAD() {
    $('#pad').classList.add('vivant');
    var el = $('#jours');
    if (R.padAnimation === 'jours') {
      var j = 0, t = setInterval(function () { j += 1; el.textContent = 'Jour ' + j + ' : ' + R.padJour; if (j >= 30) { clearInterval(t); el.textContent = R.padFin; } }, 70);
    } else { el.textContent = R.padFin; }
  }
  qcm($('#ch4'), $('#r4b'), R.effets, function () { fini(3); });

  /* 5. Évaluer */
  var GRAV = ['1 · sans arrêt de travail', '2 · avec arrêt de travail ou hospitalisation', '3 · incapacité permanente', '4 · décès'];
  var PROB = ['1 · exposition rare, événement peu probable', '2 · exposition rare, événement probable', '3 · exposition fréquente, événement peu probable', '4 · exposition fréquente, événement probable'];
  var MAT = { 4: [2, 2, 1, 1], 3: [3, 2, 1, 1], 2: [3, 2, 2, 2], 1: [3, 3, 3, 3] };
  var g = 0, p = 0, err5 = 0;
  var tb = '<tr><th></th>' + [1, 2, 3, 4].map(function (k) { return '<th>P' + k + '</th>'; }).join('') + '</tr>';
  [4, 3, 2, 1].forEach(function (gr) { tb += '<tr><th>G' + gr + '</th>' + MAT[gr].map(function (pr, i) { return '<td class="p' + pr + '" data-g="' + gr + '" data-p="' + (i + 1) + '">' + pr + '</td>'; }).join('') + '</tr>'; });
  $('#grille').innerHTML = tb + '<caption>Priorité 1 : réduction nécessaire et immédiate · 2 : réduction nécessaire, mais non immédiate · 3 : réduction non nécessaire. Dans tous les cas, les mesures de prévention obligatoires restent en place.</caption>';
  function boutons(el, liste, quand) {
    liste.forEach(function (t, i) {
      var b = document.createElement('button'); b.textContent = t; b.setAttribute('aria-pressed', 'false');
      b.onclick = function () { if (faites.has(4)) return; $$('button', el).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); x.classList.remove('ok', 'ko'); }); b.setAttribute('aria-pressed', 'true'); quand(i + 1); };
      el.appendChild(b);
    });
  }
  boutons($('#grav'), GRAV, function (v) { g = v; croiser(); });
  boutons($('#prob'), PROB, function (v) { p = v; croiser(); });
  function croiser() {
    if (faites.has(4)) return;
    $$('#grille td').forEach(function (td) { td.classList.toggle('vise', +td.dataset.g === g && +td.dataset.p === p); });
    if (!g || !p) return;
    var fg = g !== E.gravite ? E.consGravite : '';
    var fp = p !== E.proba ? E.consProba : '';
    if (fg || fp) { err5++; retour($('#r5'), 'ko', [fg, fp].filter(Boolean).join(' ')); return; }
    $$('#grav button')[E.gravite - 1].classList.add('ok'); $$('#prob button')[E.proba - 1].classList.add('ok');
    retour($('#r5'), 'ok', E.ok); essais[4] = err5 + 1; fini(4);
  }
  var jaugeLancee = false;
  function lancerJauge() {
    if (jaugeLancee) return; jaugeLancee = true;
    var J = E.jauge, bloc = $('#jaugeBloc');
    var pos = function (v) { return ((v - J.min) / (J.max - J.min) * 100); };
    bloc.innerHTML = '<strong>' + esc(J.titre) + '</strong><div><span class="valeur" id="jv">' + J.min + '</span> ' + esc(J.unite) + ' <small>' + esc(J.sous) + '</small></div>' +
      '<div class="jauge"><div class="aiguille" id="aig"></div></div><div class="reps" id="reps"></div><small>' + md(J.note) + '</small>';
    J.reperes.forEach(function (r) { var s = document.createElement('div'); s.className = 'repere'; s.style.left = pos(r[0]) + '%'; s.textContent = '▲ ' + r[1]; $('#reps').appendChild(s); });
    setTimeout(function () {
      $('#aig').style.left = 'calc(' + pos(J.valeur) + '% - 2px)';
      var v = J.min, t = setInterval(function () { v += 1; $('#jv').textContent = v; if (v >= J.valeur) clearInterval(t); }, 40);
    }, 300);
  }

  /* 6. Prévenir */
  var CONS6 = {
    sup: 'Supprimer, c’est faire disparaître le danger ou l’exposition.', red: 'Réduire, c’est agir sur le danger ou sur la durée d’exposition.',
    col: 'Une protection collective protège le salarié et toutes les personnes présentes autour de lui.', ind: 'Une protection individuelle protège seulement celui qui la porte.',
    for: 'L’information et la formation accompagnent toutes les autres mesures.'
  };
  var aPlacer = Object.keys(R.mesures);
  var t6 = tri(etapes[5], $('#bac6'), aPlacer.length, $('#v6'), $('#r6'), function (n) {
    essais[5] = n; $('#recu').style.width = '20%';
    $$('#scene6 .onde').forEach(function (o) { o.remove(); });
    $('#q6').hidden = false;
  }, function (f) { return CONS6[f[0].dataset.k]; });
  melange(aPlacer).forEach(function (k) { t6.ajouter(k, R.mesures[k]); });
  if (R.danger.ondes) R.danger.sources.forEach(function (id) { ondes($('#scene6'), id); });
  qcm($('#ch6'), $('#r6b'), R.priorite, function () { fini(5); });

  /* 7. Reconnaître */
  if (NO) {
    var r7 = etapes[6];
    var t7 = tri(r7, $('#bac7'), NO.visuels.length, $('#v7'), $('#r7'), function (n) {
      essais[6] = n; $$('.prev-type', r7).forEach(function (f) { f.hidden = false; }); $('#bac7').hidden = true; $('#q7').hidden = false;
      $('#q7').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, function (f) {
      var CONS7 = { sig: 'Pour un panneau, regarde sa forme et sa couleur : rond bleu = obligation, rond rouge barré = interdiction, triangle jaune = avertissement, carré rouge = matériel incendie.',
        eti: 'Un losange blanc à bord rouge est un pictogramme de danger : on le trouve sur l’étiquette du produit.',
        col: 'Une protection collective protège toutes les personnes présentes.', ind: 'Une protection individuelle protège seulement celui qui la porte.',
        org: 'Regarde à quoi sert l’objet de l’image dans l’organisation du travail.', red: 'Regarde à quoi sert l’objet de l’image : il réduit le risque à la source.' };
      var k = f[0].dataset.k; if (k.charAt(0) === 'x') return 'Une étiquette intruse a été placée : elle ne correspond à aucune image.';
      return CONS7[NO.visuels[+k.slice(1)].type] || 'Regarde bien chaque image.'; });
    melange(NO.visuels.map(function (v, i) { return ['v' + i, v.nom]; }).concat((NO.intrus || []).map(function (x, i) { return ['x' + i, x]; })))
      .forEach(function (e) { t7.ajouter(e[0], e[1]); });
    qcm($('#ch7'), $('#r7b'), NO.formation, function (n) { essais[7] = n; fini(6); });
  }

  /* 8. Bilan */
  function bilan() {
    try { var F = JSON.parse(localStorage.getItem('risques-faits') || '[]'); if (!Array.isArray(F)) F = []; if (F.indexOf(R.slug) < 0) { F.push(R.slug); localStorage.setItem('risques-faits', JSON.stringify(F)); } } catch (e) {}
    var ok = function (i) { return essais[i] === 1 ? '✔ du premier coup' : (essais[i] ? '✔ après correction' : '—'); };
    $('#bilan').innerHTML = '<div class="carte"><h3>Ce que tu sais faire</h3><ul class="reussite">' +
      '<li>Décrire un travail avec ITaMaMi : <b>' + ok(1) + '</b></li><li>Repérer le danger : <b>' + ok(2) + '</b></li>' +
      '<li>Construire un PAD : <b>' + ok(3) + '</b></li><li>Évaluer un risque (gravité × probabilité) : <b>' + ok(4) + '</b></li>' +
      '<li>Classer les mesures de prévention : <b>' + ok(5) + '</b></li>' + (NO ? '<li>Reconnaître les protections et les panneaux : <b>' + ok(6) + '</b></li><li>Répondre à la question de prévention : <b>' + ok(7) + '</b></li>' : '') + '</ul></div>' +
      '<div class="carte"><h3>Ton PAD</h3><ul>' + PADK.map(function (x) { return '<li><b>' + x[1] + '</b> : ' + esc(R.pad[x[0]]) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="carte"><h3>À retenir</h3><ul>' + R.retenir.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul></div>';
  }
  $('#recommencer').onclick = function () { location.reload(); };
  (function () {
    function passe(racine) { var w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { var v = typo(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } }
    passe(document.body);
    new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') { var v = typo(m.target.nodeValue); if (v !== m.target.nodeValue) m.target.nodeValue = v; } else m.addedNodes.forEach(function (x) { if (x.nodeType === 3) { var v = typo(x.nodeValue); if (v !== x.nodeValue) x.nodeValue = v; } else if (x.nodeType === 1) passe(x); }); }); })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  })();
  maj();
})();
