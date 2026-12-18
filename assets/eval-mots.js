/* Aide lexicale déclarée dans la version chiffrée, sans toucher aux réponses ni au transport. */
(function () {
  'use strict';
  var fermerActif=function(){};
  function installer(version, audio) {
    if (!version.aide_mots || !version.aide_mots.length) return;
    var zone=document.getElementById('e-eval'), racines=[document.getElementById('sujet'),document.getElementById('questions')];
    // La page principale reste l'unique propriétaire de la lecture, pause, reprise et arrêt.
    function bouton(texte, etiquette) {
      var box=document.createElement('span');box.innerHTML=audio.bouton(texte,etiquette);
      return box.firstElementChild;
    }
    function ajouterAudio(el, etiquette) {
      if (el.querySelector('.ecouter')) return;
      var texte=el.textContent.trim(),b=bouton(texte,etiquette||texte); if(b)el.insertBefore(b,el.firstChild);
    }
    // Le moteur possède déjà l'audio de la situation, des documents, questions et choix simples.
    // Complément pour chaque choix des rangées, amorces, chapeaux, en-têtes et légendes.
    zone.querySelectorAll('.rangee label.choix').forEach(function(label){
      var b=bouton(label.textContent,'cette réponse');if(b) label.parentNode.insertBefore(b,label);
    });
    zone.querySelectorAll('.chapeau,table th,figcaption').forEach(function(el){ajouterAudio(el)});
    zone.querySelectorAll('.question p').forEach(function(el){
      if(el.querySelector('textarea')){
        var texte=el.textContent.trim();if(texte)ajouterAudio(el,'la phrase à compléter');
        el.querySelectorAll('textarea').forEach(function(champ,i){champ.setAttribute('aria-label',texte+' — réponse '+(i+1))});
      } else if(!el.querySelector('.ecouter') && !el.classList.contains('chapeau')) ajouterAudio(el);
    });
    var commande=document.createElement('div');commande.className='eval-audio-commandes';commande.setAttribute('role','group');commande.setAttribute('aria-label','Commandes audio');commande.innerHTML='<button type="button" class="pause">⏯ Pause / Reprendre</button><button type="button" class="stop">⏹ Arrêter</button>';commande.querySelector('.pause').onclick=audio.pauseReprendre;commande.querySelector('.stop').onclick=audio.arreter;zone.appendChild(commande);
    var ancien=document.getElementById('eval-aide-dialog');if(ancien)ancien.remove();
    var dialog=document.createElement('dialog');dialog.id='eval-aide-dialog';dialog.className='eval-aide-dialog';
    dialog.setAttribute('aria-labelledby','eval-aide-titre');dialog.setAttribute('aria-describedby','eval-aide-sens');
    dialog.innerHTML='<h2 id="eval-aide-titre"></h2><p id="eval-aide-sens"></p><div class="illustration"></div><div class="actions"><span class="lecture"></span><button type="button" class="stop">⏹ Arrêter</button><button type="button" class="fermer">Fermer et continuer</button></div>';
    zone.appendChild(dialog);
    var retour=null;
    function fermer(){audio.arreter();if(dialog.open)dialog.close()}
    fermerActif=fermer;
    document.addEventListener('visibilitychange',function(){if(document.hidden)fermer()});
    var veille=new MutationObserver(function(){if(!zone.classList.contains('actif')||['alerte','prof','modale'].some(function(id){return document.getElementById(id).classList.contains('visible')}))fermer()});
    [zone,document.getElementById('alerte'),document.getElementById('prof'),document.getElementById('modale')].forEach(function(el){veille.observe(el,{attributes:true,attributeFilter:['class']})});
    dialog.querySelector('.fermer').addEventListener('click',fermer);
    dialog.querySelector('.stop').addEventListener('click',audio.arreter);
    dialog.addEventListener('cancel',audio.arreter);
    dialog.addEventListener('close',function(){audio.arreter();if(retour&&retour.isConnected)retour.focus()});
    function ouvrir(b,def){
      audio.arreter();retour=b;dialog.querySelector('h2').textContent=def.mot;dialog.querySelector('#eval-aide-sens').textContent=def.explication;
      var illustration=dialog.querySelector('.illustration');illustration.replaceChildren();
      if(def.image && /^assets\/eval-mots-images\/[a-z0-9-]+\.png$/.test(def.image.src)){
        var figure=document.createElement('figure'),im=document.createElement('img'),credit=document.createElement('figcaption');
        im.src=def.image.src;im.alt=def.image.alt||def.mot;im.width=140;im.height=140;
        credit.textContent='Pictogramme : Sergio Palao · ARASAAC · Gobierno de Aragón · CC BY-NC-SA.';
        figure.append(im,credit);illustration.appendChild(figure);
      }
      var lecture=dialog.querySelector('.lecture');lecture.replaceChildren();var a=bouton(def.mot+'. '+def.explication+(def.image?'. Pictogramme : '+def.image.alt:''),'l’explication');if(a)lecture.appendChild(a);
      dialog.showModal();dialog.querySelector('.ecouter,.fermer').focus();
    }
    var defs=version.aide_mots.filter(function(d){return d&&d.mot&&d.explication}).slice().sort(function(a,b){return b.mot.length-a.mot.length});
    // Travaille exclusivement dans les textes, pas dans les données, attributs ni champs de réponse.
    function sansRegExp(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
    var index={};defs.forEach(function(d){index[d.mot.toLocaleLowerCase('fr')]=d});
    var re=new RegExp('(^|[^\\p{L}\\p{N}])('+defs.map(function(d){return sansRegExp(d.mot)}).join('|')+')(?=$|[^\\p{L}\\p{N}])','giu');
    racines.forEach(function(root){
      var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],n;
      while((n=walker.nextNode()))if(n.nodeValue.trim()&&!n.parentElement.closest('button,textarea,input,select,script,style,.son,.source,.trou-choisi'))nodes.push(n);
      nodes.forEach(function(n){
        var text=n.nodeValue,frag=document.createDocumentFragment(),last=0,m;re.lastIndex=0;
        while((m=re.exec(text))){
          var debut=m.index+m[1].length,fin=debut+m[2].length;frag.appendChild(document.createTextNode(text.slice(last,debut)));
          var b=document.createElement('button');b.type='button';b.className='eval-mot';b.setAttribute('aria-haspopup','dialog');
          b.appendChild(document.createTextNode(m[2]));var repere=document.createElement('span');repere.className='eval-mot-repere';repere.setAttribute('aria-hidden','true');repere.textContent='?';b.appendChild(repere);
          b.setAttribute('aria-label',m[2]+' : ouvrir l’explication');
          (function(b,d){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();ouvrir(b,d)})})(b,index[m[2].toLocaleLowerCase('fr')]);
          frag.appendChild(b);last=fin;
        }
        if(last){frag.appendChild(document.createTextNode(text.slice(last)));n.replaceWith(frag)}
      });
    });
    // Le ? visuel ne pollue pas la lecture globale, préparée avant l'enrichissement des mots.
    var notice=document.createElement('p');notice.className='eval-aide-notice';var texte='Un mot souligné avec un point d’interrogation ? Touche-le pour ouvrir son explication. Tu peux écouter l’explication, puis fermer la fenêtre. Un appui sur le bouton audio lit, un deuxième met en pause, un troisième reprend. Le bouton Arrêter l’audio arrête la lecture.';
    notice.textContent=texte;var b=bouton(texte,'l’aide sur les mots et l’audio');if(b)notice.insertBefore(b,notice.firstChild);racines[0].insertBefore(notice,racines[0].firstChild);
  }
  window.PSEEvalMots={installer:installer,fermer:function(){fermerActif()}};
})();
