/* Accueil de mapse.fr en bandes larges (maquette 2 choisie par Brahim le 27/12/2026).
   LE CONTENU NE S'ÉCRIT PAS ICI : il est lu dans les <details> de index.html, à chaque ouverture.
   Pour ajouter un cours, une fiche ou un jeu, modifier index.html comme avant ; la bande le montre toute seule.
   Une nouvelle rubrique ajoutée dans <main> apparaît aussi, en petite bande grise.
   Si ce script échoue, l'ancien accueil s'affiche. */
(function () {
  'use strict';
  var racine = document.documentElement, main = document.querySelector('body > main');
  try {
    var EMO = /[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{25B6}\u{FE0F}\u{200D}]+/gu;
    var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var net = function (s) { return s.replace(EMO, '').replace(/\s+/g, ' ').trim(); };
    var enfants = function (e, sel) { return Array.prototype.filter.call(e.children, function (c) { return c.matches(sel); }); };

    // Texte d'un titre ou d'un lien, séparé de sa petite ligne et de ses étiquettes (Nouveau, Jeu, Bientôt…)
    function texte(e) {
      var c = e.cloneNode(true), petit = '', eti = [];
      c.querySelectorAll('[class*="badge-"]').forEach(function (b) {
        if (b.classList.contains('submodule-badge')) return;
        eti.push(net(b.textContent)); b.remove();
      });
      c.querySelectorAll('small').forEach(function (b) { petit = net(b.textContent); b.remove(); });
      return { t: net(c.textContent), petit: petit, eti: eti };
    }
    function propres(d, sel) { // ce qui est dans d, mais pas dans une sous-rubrique
      return Array.prototype.filter.call(d.querySelectorAll(sel), function (e) { return e.closest('details') === d && !e.closest('summary'); });
    }
    function noeud(d) {
      var s = texte(enfants(d, 'summary')[0]), liens = [], bientot = [];
      propres(d, 'a[href], .btn[aria-disabled]').forEach(function (e) {
        var x = texte(e), h = e.getAttribute('href');
        if (!h || h === '#') { bientot.push(x.t); return; }
        x.eti.forEach(function (n) { if (n === 'BD' || n === 'Jeu') x.t += ' (' + n + ')'; });
        liens.push({ t: x.t, petit: x.petit, neuf: x.eti.indexOf('Nouveau') >= 0, h: h, cible: e.target });
      });
      var noms = liens.map(function (l) { return l.t; });
      return { el: d, t: s.t, petit: s.petit, neuf: s.eti.indexOf('Nouveau') >= 0, note: s.eti.filter(function (n) { return /version/.test(n); })[0] || '',
        liens: liens, bientot: bientot.filter(function (n) { return noms.indexOf(n) < 0; }),
        mots: propres(d, 'p').map(function (p) { return net(p.textContent); }), etapes: propres(d, '.direct-etapes span').map(function (p) { return net(p.textContent); }),
        sous: enfants(d, 'details').map(noeud) };
    }
    // « Thématique A – … » donne l'onglet A ; « SESG — … · CG1.2 » donne l'onglet SESG
    function onglet(n) {
      var m;
      if ((m = n.t.match(/^Thématique ([A-Z])\s*[–—-]\s*(.*)$/))) return [m[1], m[2]];
      if (/épreuves? CCF/i.test(n.t)) return ['Mes CCF', n.t];
      if (/épreuve de PSE/i.test(n.t)) return ['Épreuve', n.t];
      if (/^Chef-d.œuvre/.test(n.t)) return ['Chef-d’œuvre PSR', n.t.replace(/^.*[–—-]\s*/, '')];
      if ((m = n.t.match(/^(.{2,12}?) — (.*)$/))) return [m[1], m[2].split(' · ')[0].replace(/^./, function (c) { return c.toUpperCase(); })];
      if (/^Soutien au parcours/.test(n.t)) return ['Mon orientation', n.t];
      return [n.t, n.petit.replace(/\s*·\s*/g, ', ').replace(/^./, function (c) { return c.toUpperCase(); })];
    }
    var par = function (cl) { var s = main.querySelector('summary.' + cl); return s && s.parentElement; };
    var CLASSES = [
      ['cap', 'CAP', 'cours, jeux et révisions des modules A, B, C et D', '#1d4ed8'],
      ['capa', 'CAPa', 'Jardinier paysagiste et Horticulture', '#15703a'],
      ['seconde', 'Seconde Bac Pro', 'cours, jeux et révisions', '#b34700'],
      ['premiere', 'Première Bac Pro', 'cours, jeux et révisions', '#8a1f5c'],
      ['terminale', 'Terminale Bac Pro', 'cours, jeux et révisions', '#a8301f']];
    var PETITES = [
      ['direct-header', 'MaPSE Direct', '#0f766e'], ['evaluation-header', 'Évaluations', '#c0392b'], ['pedago-header', 'Mon espace', '#374151'],
      ['interactif-header', 'Exercices et révisions', '#15803d'], ['risques-header', 'Risques professionnels', '#0b5e8c'],
      ['cps-header', 'Compétences psychosociales', '#6d28d9'], ['glossaire-header', 'Ressources', '#455a64']];
    // Repères indispensables dans index.html : s'il en manque un, on garde l'ancien accueil
    ['cap-header', 'theme-pse', 'theme-capa', 'bacpro-global-header', 'seconde-header', 'premiere-header', 'terminale-header'].forEach(function (c) {
      if (!par(c)) throw new Error('rubrique « ' + c + ' » introuvable');
    });
    // Une couleur par thématique, la même dans toutes les classes ; les autres onglets gardent la couleur de la classe
    var LETTRES = { A: '#1c5fb8', B: '#1f7a3d', C: '#b34700', D: '#6d28d9',
      SESG: '#1c5fb8', ESC: '#6d28d9', Biologie: '#1f7a3d', MP1: '#b34700' }; // CAPa : une couleur par matière
    var teinte = function (n) { var c = LETTRES[onglet(n)[0]]; return c ? ' style="--k:' + c + '"' : ''; };
    var ANNEES = { seconde: 'seconde-header', premiere: 'premiere-header', terminale: 'terminale-header' };

    function dernier(l) { // les épreuves après les cours
      var f = function (n) { return /épreuve/i.test(n.t); };
      return l.filter(function (n) { return !f(n); }).concat(l.filter(f));
    }
    function contenu(k) {
      var n;
      if (k === 'cap') {
        n = noeud(par('cap-header')); var pse = par('theme-pse'), capa = par('theme-capa'), autres = n.sous.filter(function (x) { return x.el !== pse && x.el !== capa; });
        return { t: '', liens: [], bientot: [], mots: [], etapes: [], sous: noeud(pse).sous.concat(autres) };
      }
      if (k === 'capa') { n = noeud(par('theme-capa')); n.sous = dernier(n.sous); return n; }
      if (ANNEES[k]) {
        n = noeud(par(ANNEES[k])); var an = Object.keys(ANNEES).map(function (a) { return par(ANNEES[a]); });
        n.sous = n.sous.concat(noeud(par('bacpro-global-header')).sous.filter(function (x) { return an.indexOf(x.el) < 0; }));
        return n;
      }
      return noeud(bandes.filter(function (b) { return b.k === k; })[0].el);
    }

    // La liste des bandes : les classes, puis toutes les autres rubriques présentes dans index.html
    var bandes = CLASSES.map(function (c) { return { k: c[0], t: c[1], s: c[2], c: c[3], classe: true }; });
    var reste = enfants(main, 'details').filter(function (d) { return d !== par('cap-header') && d !== par('bacpro-global-header'); });
    PETITES.forEach(function (p) {
      var d = par(p[0]); if (reste.indexOf(d) < 0) return;
      reste.splice(reste.indexOf(d), 1);
      bandes.push({ k: p[0], t: p[1], s: texte(enfants(d, 'summary')[0]).petit.replace(/\s*·\s*/g, ', '), c: p[2], el: d });
    });
    reste.forEach(function (d, i) { var x = texte(enfants(d, 'summary')[0]); bandes.push({ k: 'autre' + i, t: x.t, s: x.petit, c: '#455a64', el: d }); });
    var nbPetites = bandes.filter(function (b) { return !b.classe; }).length;

    var ouv = null, chemin = [], item = -1;
    var neuf = function (x) { return x.neuf ? '<em>nouveau</em>' : ''; };
    var lien = function (l) { return '<a href="' + esc(l.h) + '"' + (l.cible ? ' target="' + esc(l.cible) + '" rel="noopener"' : '') + '>'; };
    var rang = function (l) { return '<div class="it">' + lien(l) + '<span>' + esc(l.t) + neuf(l) + (l.petit ? '<small>' + esc(l.petit) + '</small>' : '') + '</span></a></div>'; };
    var total = function (n) { return n.liens.length + n.sous.reduce(function (a, x) { return a + total(x); }, 0); };
    var seul = function (n) { return !n.sous.length && n.liens.length === 1 && !n.bientot.length; };
    var seulLien = function (n) { var l = n.liens[0]; return { t: n.t, petit: n.petit, neuf: n.neuf || l.neuf, h: l.h, cible: l.cible }; };
    var titre = function (n) { var m = n.t.match(/^Module ([A-Z]\d+)\s*[–—-]\s*(.*)$/); return m ? '<b>' + m[1] + '</b><span>' + esc(m[2]) + neuf(n) + '</span>' : '<span>' + esc(n.t) + neuf(n) + '</span>'; };

    function ligne(n, i) {
      if (seul(n)) return rang(seulLien(n));
      var o = item === i, h = '<div class="it ' + (o ? 'la' : '') + '"><button type="button" data-it="' + i + '" aria-expanded="' + o + '">' + titre(n) + '</button>';
      if (o) h += '<div class="res">' + n.liens.map(function (l) { return lien(l) + '<span>' + esc(l.t) + neuf(l) + '</span></a>'; }).join('') +
        (n.bientot.length ? '<p>Bientôt : ' + esc(n.bientot.join(', ').toLowerCase()) + '</p>' : '') + (n.note ? '<p>' + esc(n.note) + '</p>' : '') + '</div>';
      return h + '</div>';
    }
    function panneau(n, prof) {
      var h = '', enOnglets = n.sous.some(function (x) { return x.sous.length; }) || (prof === 0 && n.sous.length && total(n) > 8);
      if (enOnglets) {
        var l = n.sous.slice();
        if (n.liens.length) l.unshift({ t: (n.mots[0] || 'À découvrir').split(' — ')[0], petit: '', liens: n.liens, bientot: n.bientot, mots: [], etapes: [], sous: [] });
        var c = Math.min(chemin[prof] || 0, l.length - 1);
        h += '<div class="ong" role="group">' + l.map(function (x, i) { return '<button type="button" data-p="' + prof + '" data-i="' + i + '" aria-pressed="' + (i === c) + '"' + teinte(x) + '>' + esc(onglet(x)[0]) + '</button>'; }).join('') + '</div>';
        var tt = onglet(l[c])[1];
        var co = teinte(l[c]);
        return h + (co ? '<div class="theme"' + co + '>' : '') + (tt ? '<h2>' + esc(tt) + '</h2>' : '') + panneau(l[c], prof + 1) + (co ? '</div>' : '');
      }
      n.mots.forEach(function (m) { h += '<p>' + esc(m) + '</p>'; });
      if (n.etapes.length) h += '<p><strong>' + esc(n.etapes.join('   ')) + '</strong></p>';
      h += '<div class="items">' + n.liens.map(rang).join('');
      if (prof === 0) h += n.sous.map(function (x) { return seul(x) ? rang(seulLien(x)) : '<h3>' + esc(x.t) + '</h3>' + x.liens.map(rang).join(''); }).join('');
      else h += n.sous.map(ligne).join('');
      if (n.bientot.length) h += '<p>Bientôt : ' + esc(n.bientot.join(', ').toLowerCase()) + '</p>';
      return h + '</div>';
    }

    var boite = document.createElement('div');
    boite.id = 'accueil'; boite.setAttribute('role', 'main');
    boite.innerHTML = '<div class="haut"><h1>Prévention Santé Environnement</h1><button type="button" class="pause">Pause respiration</button></div><div class="liste"></div>';
    main.parentNode.insertBefore(boite, main);
    var liste = boite.querySelector('.liste');
    boite.querySelector('.pause').onclick = function () { openRespiration(); };

    function rendu() {
      liste.innerHTML = bandes.map(function (b, i) {
        var o = ouv === b.k, derniere = i === bandes.length - 1 && nbPetites % 2;
        return '<section class="bande ' + (b.classe ? 'classe ' : '') + (o ? 'ouverte ' : '') + (derniere ? 'seule' : '') + '" data-k="' + b.k + '" style="--k:' + b.c + '">' +
          '<button type="button" class="tete" aria-expanded="' + o + '"><span><b>' + esc(b.t) + '</b><small>' + esc(b.s) + '</small></span><i></i></button>' +
          (o ? '<div class="pan">' + panneau(contenu(b.k), 0) + '</div>' : '') + '</section>';
      }).join('');
    }
    function viser(sel) { var e = liste.querySelector(sel); if (e) e.focus({ preventScroll: true }); }
    function montrer() {
      var z = liste.querySelector('.ouverte'); if (!z) return;
      var y = z.getBoundingClientRect();
      if (y.top < 0 || y.bottom > innerHeight) z.scrollIntoView({ block: y.height > innerHeight ? 'start' : 'nearest' });
    }
    liste.addEventListener('click', function (e) {
      var x = e.target.closest('button'); if (!x) return;
      var k = x.closest('.bande').dataset.k, d = x.dataset, f;
      if (x.classList.contains('tete')) { ouv = ouv === k ? null : k; chemin = []; item = -1; f = '.tete'; }
      else if (d.p) { chemin = chemin.slice(0, +d.p); chemin[+d.p] = +d.i; item = -1; f = '[data-p="' + d.p + '"][data-i="' + d.i + '"]'; }
      else { item = item === +d.it ? -1 : +d.it; f = '[data-it="' + d.it + '"]'; }
      rendu(); viser('[data-k="' + k + '"] ' + f);
      if (f === '.tete') montrer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !ouv || document.querySelector('.respiration-overlay.active')) return;
      var k = ouv; ouv = null; rendu(); viser('[data-k="' + k + '"] .tete');
    });

    // Liens directs : mapse.fr/#cap-a1, #1re-b3, #section-risques…
    function ancre() {
      var id; try { id = decodeURIComponent(location.hash.slice(1)); } catch (x) { return; }
      var cible = id && document.getElementById(id);
      if (!cible || !main.contains(cible)) return;
      var choix = bandes.filter(function (b) { return !b.classe; }).concat(bandes.filter(function (b) { return b.classe; }));
      for (var i = 0; i < choix.length; i++) {
        var n = contenu(choix[i].k), t = n.el === cible ? [] : chercher(n, cible, 0);
        if (t) { ouv = choix[i].k; chemin = t.filter(function (v) { return typeof v === 'number'; }); item = t.item === undefined ? -1 : t.item; rendu(); montrer(); return; }
      }
    }
    function chercher(n, cible, prof) {
      var enOnglets = n.sous.some(function (x) { return x.sous.length; }) || (prof === 0 && n.sous.length && total(n) > 8), dec = enOnglets && n.liens.length ? 1 : 0;
      for (var i = 0; i < n.sous.length; i++) {
        var s = n.sous[i], r = null;
        if (s.el === cible || (s.el.contains(cible) && !s.sous.length)) r = [];
        else if (s.el.contains(cible)) r = chercher(s, cible, prof + 1) || [];
        if (r) { if (enOnglets) r.unshift(i + dec); else r.item = i; return r; }
      }
      return null;
    }
    addEventListener('hashchange', ancre);

    // Le bouton « Exercices en ligne » arrive un peu après : on remet la bande ouverte à jour
    new MutationObserver(function (l) {
      if (!ouv || !l.some(function (m) { return m.addedNodes.length; })) return;
      var a = document.activeElement, dedans = liste.contains(a) && a.dataset, s = dedans && (dedans.it ? '[data-it="' + dedans.it + '"]' : dedans.p ? '[data-p="' + dedans.p + '"][data-i="' + dedans.i + '"]' : '[data-k="' + ouv + '"] .tete');
      rendu(); if (s) viser(s);
    }).observe(main, { childList: true, subtree: true });

    rendu(); ancre();
  } catch (err) {
    racine.classList.remove('bandes');
    var b = document.getElementById('accueil'); if (b) b.remove();
    console.warn('Accueil en bandes indisponible, ancien accueil affiché :', err);
  }
})();
