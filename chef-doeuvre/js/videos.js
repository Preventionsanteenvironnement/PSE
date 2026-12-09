/* Vidéos courtes du chef-d'œuvre (Gemini Notebook, format vertical ~1 min), affichées en haut de l'étape « Découvrir ».
 * Règle de M. Mecheri (08/12/2026) : les vidéos ne vont jamais dans le dépôt ; elles sont déposées sur Tube d'Apps Éducation
 * (Non listée) et seule l'adresse « …/videos/embed/<id> » est indiquée ici. Une vidéo sans adresse Tube n'est pas affichée.
 * image : aperçu tiré de la vidéo (un appui charge le lecteur Tube et lance la vidéo). */
window.CDO_VIDEOS = {
  s3: [{ titre: 'Du danger au dommage', duree: '1 min', image: 'img/videos/v3.jpg', url: 'https://tube-enseignement-professionnel.apps.education.fr/videos/embed/bbYGCtBhx9U4gY9xeEiCvE' }],
  s4: [{ titre: 'La situation dangereuse', duree: '1 min', image: 'img/videos/v4.jpg', url: 'https://tube-enseignement-professionnel.apps.education.fr/videos/embed/ogq7trz42SefVX78RRzgAB' },
       { titre: 'Danger ou situation dangereuse ?', duree: '1 min', image: 'img/videos/v5.jpg', url: 'https://tube-enseignement-professionnel.apps.education.fr/videos/embed/aXU619mG3f2gyrYCr7vHdQ' }],
  s5: [{ titre: 'L’événement déclencheur', duree: '1 min', image: 'img/videos/v6.jpg', url: 'https://tube-enseignement-professionnel.apps.education.fr/videos/embed/nsPeiok2aeDwiafE6uQaJ8' }],
  s6: [{ titre: 'Le processus d’apparition du dommage', duree: '1 min', image: 'img/videos/v7.jpg', url: 'https://tube-enseignement-professionnel.apps.education.fr/videos/embed/hgysgy7otfyYSVJxXsZNaj' }],
  s7: [{ titre: 'La prévention : casser la chaîne', duree: '1 min', image: 'img/videos/v8.jpg', url: 'https://tube-enseignement-professionnel.apps.education.fr/videos/embed/i6oxwAkdTTgb5ocTSjvKCE' }]
};
(function () {
  'use strict';
  var PERMIS = /^https:\/\/tube-[a-z0-9-]+\.apps\.education\.fr\/videos\/embed\/[A-Za-z0-9-]+$/;
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* HTML des cartes vidéo d'une séance (chaîne vide s'il n'y en a pas). */
  window.CDO_VIDEOS_HTML = function (id) {
    var l = (window.CDO_VIDEOS[id] || []).filter(function (v) { return PERMIS.test(String(v.url || '')); });
    if (!l.length) return '';
    return '<div class="cdo-videos">' + l.map(function (v) {
      return '<section class="cdo-video"><h2>Vidéo · ' + esc(v.titre) + (v.duree ? ' <small>(' + esc(v.duree) + ')</small>' : '') + '</h2>' +
        '<div class="cdo-video-cadre"><button type="button" class="cdo-video-apercu" data-video="' + esc(v.url) + '" data-titre="' + esc(v.titre) + '" aria-label="Regarder la vidéo : ' + esc(v.titre) + '">' +
        (v.image ? '<img src="' + esc(v.image) + '" alt="" loading="lazy">' : '') + '<span class="cdo-video-play" aria-hidden="true"></span></button></div></section>';
    }).join('') + '</div>';
  };
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.cdo-video-apercu');
    if (!b || !PERMIS.test(b.dataset.video || '')) return;
    if (window.CDO_AUDIO && window.CDO_AUDIO.arreter) window.CDO_AUDIO.arreter();
    var f = document.createElement('iframe');
    f.src = b.dataset.video + '?title=0&warningTitle=0&peertubeLink=0&p2p=0&autoplay=1';
    f.title = 'Vidéo : ' + (b.dataset.titre || '');
    f.allow = 'autoplay; fullscreen; picture-in-picture';
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('sandbox', 'allow-same-origin allow-scripts allow-popups');
    b.replaceWith(f);
    f.focus();
  });
  var st = document.createElement('style');
  st.textContent =
    '.cdo-videos{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:0 0 22px}' +
    '.cdo-video{background:var(--carte,#fff);border:1px solid var(--ligne,#ddd);border-radius:var(--r,14px);box-shadow:var(--ombre,none);padding:14px 16px;text-align:center}' +
    '.cdo-video h2{font-size:1.15rem;margin:0 0 10px}.cdo-video h2 small{font-weight:normal;color:#555}' +
    '.cdo-video-cadre{position:relative;aspect-ratio:9/16;height:min(70vh,560px);margin:0 auto}' +
    '.cdo-video-cadre iframe,.cdo-video-apercu{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:10px;background:#000}' +
    '.cdo-video-apercu{padding:0;cursor:pointer;overflow:hidden}' +
    '.cdo-video-apercu img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.cdo-video-play{position:absolute;left:50%;top:50%;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;background:rgba(0,0,0,.62);box-shadow:0 2px 10px rgba(0,0,0,.35)}' +
    '.cdo-video-play::after{content:"";position:absolute;left:35px;top:26px;border-style:solid;border-width:19px 0 19px 32px;border-color:transparent transparent transparent #fff}' +
    '.cdo-video-apercu:hover .cdo-video-play,.cdo-video-apercu:focus-visible .cdo-video-play{background:rgba(31,79,184,.9)}' +
    '.cdo-video-apercu:focus-visible{outline:4px solid #1f4fb8;outline-offset:3px}';
  document.head.appendChild(st);
})();
