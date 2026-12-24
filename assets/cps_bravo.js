/* CPS BRAVO — encouragement pour les pages CPS qui n'utilisent pas cps_kit.js (mapse.fr).
   Décision de Brahim (24/12/2026) : quand l'élève réussit, il voit une étoile et un mot
   qui l'encourage ; un compteur d'étoiles reste en haut à droite.
   Une réussite = un élément qui reçoit une classe de réussite (ok, good, correct,
   selected-correct, placed-ok) ou qui porte data-bravo. Une étoile par élément, une fois.
   Rien n'est gardé : le compteur repart à zéro avec la page. */
(function(){
  if (window.CPSBravo) return;
  var BRAVO = ['Bravo !', 'Bien vu !', 'Super !', 'Tu avances bien !', 'Excellent !', 'C’est ça !'];
  var CLASSES = ['ok', 'good', 'correct', 'selected-correct', 'placed-ok'];
  var ECHECS = ['bad', 'no', 'ko', 'incorrect', 'wrong', 'is-wrong', 'tip', 'selected-wrong', 'reveal-correct'];
  var vus = typeof WeakSet === 'function' ? new WeakSet() : null, n = 0, compteur = null, toast = null, minuteur = null;
  function style(){
    var s = document.createElement('style');
    s.textContent = '.cps-etoiles{position:fixed;top:10px;right:12px;z-index:9998;background:#fff1b8;color:#92400e;border:2px solid #f5c542;border-radius:22px;padding:4px 14px;font:800 1.05rem system-ui,sans-serif;box-shadow:0 3px 10px #0002}'
      + '.cps-bravo-toast{position:fixed;left:50%;top:56px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:10px;background:#fff7d6;border:3px solid #f5c542;color:#7c4a03;border-radius:20px;padding:10px 20px;font:800 1.2rem system-ui,sans-serif;box-shadow:0 8px 24px #0003;pointer-events:none;animation:cpsbravo .5s ease-out}'
      + '.cps-bravo-toast span{font-size:2.2rem;line-height:1;color:#f59e0b;text-shadow:0 2px 0 #b45309}'
      + '.cps-etoiles.pop{animation:cpsetoile .6s ease-out}'
      + '@keyframes cpsbravo{0%{opacity:0;transform:translate(-50%,-10px) scale(.7)}60%{transform:translate(-50%,0) scale(1.08)}100%{opacity:1;transform:translate(-50%,0) scale(1)}}'
      + '@keyframes cpsetoile{0%{transform:scale(.2) rotate(-40deg)}60%{transform:scale(1.4) rotate(10deg)}100%{transform:scale(1)}}'
      + '@media(prefers-reduced-motion:reduce){.cps-bravo-toast,.cps-etoiles.pop{animation:none}}@media print{.cps-etoiles,.cps-bravo-toast{display:none}}';
    document.head.appendChild(s);
  }
  function etoile(x){
    n++;
    if (!compteur) { compteur = document.createElement('div'); compteur.className = 'cps-etoiles'; compteur.setAttribute('aria-label', 'Étoiles gagnées'); document.body.appendChild(compteur); }
    compteur.textContent = '★ ' + n; compteur.classList.remove('pop'); void compteur.offsetWidth; compteur.classList.add('pop');
    if (toast) toast.remove();
    toast = document.createElement('div'); toast.className = 'cps-bravo-toast'; toast.setAttribute('aria-hidden', 'true');
    toast.innerHTML = '<span>★</span>' + BRAVO[(n - 1) % BRAVO.length];
    document.body.appendChild(toast);
    clearTimeout(minuteur); minuteur = setTimeout(function(){ if (toast) { toast.remove(); toast = null; } }, 1600);
  }
  function reussi(x){
    if (!x || x.nodeType !== 1 || !x.classList) return false;
    if (x.hasAttribute('data-bravo')) return true;
    for (var i = 0; i < CLASSES.length; i++) if (x.classList.contains(CLASSES[i])) return true;
    return false;
  }
  function demarrer(){
    if (!window.MutationObserver || !document.body) return;
    style();
    /* Une réponse = un lot de changements. Une seule étoile par lot, et aucune si le
       même lot montre aussi une erreur (la bonne réponse affichée après une erreur). */
    var lot = [], echec = false, attente = null;
    function noter(x){
      if (!x || x.nodeType !== 1 || !x.classList) return;
      for (var i = 0; i < ECHECS.length; i++) if (x.classList.contains(ECHECS[i])) echec = true;
      if (reussi(x)) lot.push(x);
      if (!attente) attente = setTimeout(function(){
        var l = lot, e = echec; lot = []; echec = false; attente = null;
        var neuf = l.filter(function(x){ return vus ? !vus.has(x) : !x.getAttribute('data-etoile'); });
        if (vus) l.forEach(function(x){ vus.add(x); }); else l.forEach(function(x){ x.setAttribute('data-etoile', '1'); });
        if (!e && neuf.length) etoile(document.body);
      }, 120);
    }
    new MutationObserver(function(list){
      list.forEach(function(m){
        if (m.type === 'attributes') { noter(m.target); return; }
        for (var i = 0; i < m.addedNodes.length; i++) noter(m.addedNodes[i]);
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-bravo'] });
  }
  window.CPSBravo = { etoile: function(x){ etoile(x || document.body); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
})();
