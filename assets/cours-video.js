/* Vidéos dans un cours en ligne (mapse.fr) — ajout discret, sans toucher au moteur.
 * La page déclare, AVANT ce script :
 *   window.COURS_VIDEOS = [{ apres: 'id-du-bloc', titre: '…', duree: '1 min',
 *     url: 'https://tube-…apps.education.fr/videos/embed/<id>', format: 'vertical' }];
 * Le lecteur n'est chargé que si l'élève clique. Le moteur redessine le cours
 * (changement de niveau, reprise) : on replace donc les vidéos à chaque fois.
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

  function carte(v, n) {
    var lib = '▶ Regarder la vidéo' + (v.duree ? ' (' + esc(v.duree) + ')' : '');
    var s = document.createElement('section');
    s.className = 'carte doc carte-video';
    s.id = 'video-' + n;
    s.setAttribute('data-video-n', n);
    s.innerHTML =
      '<h3 class="etiq">🎬 Vidéo</h3>' +
      '<div class="corps"><p class="video-titre">' + esc(v.titre) + '</p>' +
      '<div class="actions"><button type="button" class="b-video" aria-expanded="false">' + lib + '</button></div></div>';
    var b = s.querySelector('.b-video');
    b.addEventListener('click', function () {
      var cadre = s.querySelector('.video-cadre');
      if (cadre) {
        cadre.remove();
        b.textContent = lib; b.setAttribute('aria-expanded', 'false');
        return;
      }
      cadre = document.createElement('div');
      cadre.className = 'video-cadre' + (v.format === 'vertical' ? ' vertical' : '');
      var f = document.createElement('iframe');
      f.src = v.url + '?autoplay=1&title=0&warningTitle=0&peertubeLink=0&p2p=0';
      f.title = 'Vidéo : ' + (v.titre || '');
      f.allow = 'autoplay; fullscreen; picture-in-picture';
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      f.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-popups');
      cadre.appendChild(f);
      s.querySelector('.corps').appendChild(cadre);
      b.textContent = '✕ Fermer la vidéo'; b.setAttribute('aria-expanded', 'true');
    });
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
    '.carte-video .video-cadre{position:relative;aspect-ratio:16/9;margin:.8rem auto 0;max-width:100%}' +
    '.carte-video .video-cadre.vertical{aspect-ratio:9/16;height:min(78vh,640px)}' +
    '.carte-video .video-cadre iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:.4rem;background:#000}';
  document.head.appendChild(style);

  function demarrer() {
    var z = document.getElementById('contenu');
    placer();
    if (z && window.MutationObserver) new MutationObserver(placer).observe(z, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
