/* Vidéos dans un cours en ligne (mapse.fr) — ajout discret, sans toucher au moteur.
 * La page déclare, AVANT ce script :
 *   window.COURS_VIDEOS = [{ apres: 'id-du-bloc', titre: '…', duree: '1 min',
 *     url: 'https://tube-…apps.education.fr/videos/embed/<id>', format: 'vertical' }];
 * Option image: 'chemin/apercu.jpg' : l'aperçu (vraie image de la vidéo + grand ▶)
 * est affiché directement ; un appui charge le lecteur et lance la vidéo.
 * Sans image, le lecteur Tube est affiché directement (chargé à l'approche). Le moteur redessine le cours (changement de niveau,
 * reprise) : on replace donc les vidéos à chaque fois.
 * Seules les adresses Tube d'Apps Éducation sont acceptées. */
(function () {
  'use strict';
  var LISTE = window.COURS_VIDEOS || [];
  if (!LISTE.length) return;
  var PERMIS = /^https:\/\/tube-[a-z0-9-]+\.apps\.education\.fr\/videos\/embed\/[A-Za-z0-9-]+$/;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function lecteur(v, auto) {
    var f = document.createElement('iframe');
    f.src = v.url + '?title=0&warningTitle=0&peertubeLink=0&p2p=0' + (auto ? '&autoplay=1' : '');
    f.title = 'Vidéo : ' + (v.titre || '');
    f.allow = 'autoplay; fullscreen; picture-in-picture';
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-popups');
    return f;
  }

  function carte(v, n) {
    var s = document.createElement('section');
    s.className = 'carte doc carte-video';
    s.id = 'video-' + n;
    s.innerHTML =
      '<h3 class="etiq">🎬 Vidéo' + (v.duree ? ' · ' + esc(v.duree) : '') + '</h3>' +
      '<div class="corps"><p class="video-titre">' + esc(v.titre) + '</p></div>';
    var cadre = document.createElement('div');
    cadre.className = 'video-cadre' + (v.format === 'vertical' ? ' vertical' : '');
    if (v.image) {
      /* Aperçu : la vraie image de la vidéo et un grand ▶ ; un appui lance la vidéo. */
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'video-apercu';
      b.setAttribute('aria-label', 'Lancer la vidéo : ' + (v.titre || ''));
      b.innerHTML = '<img src="' + esc(v.image) + '" alt="" loading="lazy"><span class="video-play" aria-hidden="true"></span>';
      b.addEventListener('click', function () {
        var f = lecteur(v, true);
        b.replaceWith(f);
        f.focus();
      });
      cadre.appendChild(b);
    } else {
      var f = lecteur(v, false);
      f.loading = 'lazy';
      cadre.appendChild(f);
    }
    s.querySelector('.corps').appendChild(cadre);
    return s;
  }

  function placer() {
    LISTE.forEach(function (v, n) {
      if (!v || !PERMIS.test(String(v.url || ''))) return;
      if (document.getElementById('video-' + n)) return;
      var apres = document.getElementById('b-' + v.apres);
      if (!apres) return;
      apres.insertAdjacentElement('afterend', carte(v, n));
    });
  }

  var style = document.createElement('style');
  style.textContent =
    '.carte-video .video-titre{font-weight:bold;margin:.2rem 0 .6rem}' +
    '.carte-video .video-cadre{position:relative;aspect-ratio:16/9;margin:.4rem auto 0;max-width:100%}' +
    '.carte-video .video-cadre.vertical{aspect-ratio:9/16;height:min(78vh,640px)}' +
    '.carte-video .video-cadre iframe,.carte-video .video-apercu{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:.4rem;background:#000}' +
    '.carte-video .video-apercu{padding:0;cursor:pointer;overflow:hidden}' +
    '.carte-video .video-apercu img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.carte-video .video-play{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:rgba(0,0,0,.62);box-shadow:0 2px 10px rgba(0,0,0,.35)}' +
    '.carte-video .video-play::after{content:"";position:absolute;left:33px;top:24px;border-style:solid;border-width:18px 0 18px 30px;border-color:transparent transparent transparent #fff}' +
    '.carte-video .video-apercu:hover .video-play,.carte-video .video-apercu:focus-visible .video-play{background:rgba(31,79,184,.9)}' +
    '.carte-video .video-apercu:focus-visible{outline:4px solid var(--bleu,#1f4fb8);outline-offset:3px}';
  document.head.appendChild(style);

  function demarrer() {
    var z = document.getElementById('contenu');
    placer();
    if (z && window.MutationObserver) new MutationObserver(placer).observe(z, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
