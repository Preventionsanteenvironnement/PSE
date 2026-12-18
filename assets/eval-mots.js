/* Aide lexicale déclarée dans la version chiffrée, sans toucher aux réponses ni au transport. */
(function () {
  'use strict';
  var fermerActif=function(){};
  function installer(version, audio) {
    if ((!version.aide_mots || !version.aide_mots.length) && !version.audio_complet) return;
    var fermerSource=function(){};
    function toutFermer(){fermer();fermerSource()}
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
    fermerActif=toutFermer;
    document.addEventListener('visibilitychange',function(){if(document.hidden)toutFermer()});
    var veille=new MutationObserver(function(){if(!zone.classList.contains('actif')||['alerte','prof','modale'].some(function(id){return document.getElementById(id).classList.contains('visible')}))toutFermer()});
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
    var defs=(version.aide_mots||[]).filter(function(d){return d&&d.mot&&d.explication}).slice().sort(function(a,b){return b.mot.length-a.mot.length});
    // Travaille exclusivement dans les textes, pas dans les données, attributs ni champs de réponse.
    function sansRegExp(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
    var index={};defs.forEach(function(d){index[d.mot.toLocaleLowerCase('fr')]=d});
    var re=new RegExp('(^|[^\\p{L}\\p{N}])('+defs.map(function(d){return sansRegExp(d.mot)}).join('|')+')(?=$|[^\\p{L}\\p{N}])','giu');
    if(defs.length) racines.forEach(function(root){
      var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],n;
      while((n=walker.nextNode()))if(n.nodeValue.trim()&&!n.parentElement.closest('button,textarea,input,select,script,style,.son,.source,.trou-choisi'))nodes.push(n);
      nodes.forEach(function(n){
        var text=n.nodeValue,frag=document.createDocumentFragment(),last=0,m;re.lastIndex=0;
        while((m=re.exec(text))){
          var debut=m.index+m[1].length,fin=debut+m[2].length;frag.appendChild(document.createTextNode(text.slice(last,debut)));
          var b=document.createElement('button');b.type='button';b.className='eval-mot';b.setAttribute('aria-haspopup','dialog');
          b.appendChild(document.createTextNode(m[2]));var repere=document.createElement('span');repere.className='eval-mot-repere';repere.setAttribute('aria-hidden','true');repere.textContent='?';b.appendChild(repere);
          b.setAttribute('aria-label',m[2]+' : ouvrir l’explication');b.dataset.cleMot=m[2].toLocaleLowerCase('fr');
          (function(b,d){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();ouvrir(b,d)})})(b,index[m[2].toLocaleLowerCase('fr')]);
          frag.appendChild(b);last=fin;
        }
        if(last){frag.appendChild(document.createTextNode(text.slice(last)));n.replaceWith(frag)}
      });
    });
    // Les supports s'ouvrent en place : aucun défilement et aucun changement de réponse.
    var sourceDialog=document.createElement('dialog');sourceDialog.id='eval-source-dialog';sourceDialog.className='eval-aide-dialog eval-source-dialog';
    sourceDialog.setAttribute('aria-labelledby','eval-source-titre');
    sourceDialog.innerHTML='<div class="eval-source-tete"><h2 id="eval-source-titre"></h2><button type="button" class="fermer source-fermer-haut" aria-label="Fermer le document">Fermer</button></div><div class="actions source-audio"><span class="lecture"></span><button type="button" class="stop">⏹ Arrêter</button></div><div class="eval-source-corps"></div><div class="actions"><button type="button" class="fermer source-fermer-bas">Fermer et revenir au devoir</button></div>';
    zone.appendChild(sourceDialog);var retourSource=null;
    fermerSource=function(){audio.arreter();if(sourceDialog.open)sourceDialog.close()};
    sourceDialog.querySelectorAll('.fermer').forEach(function(b){b.addEventListener('click',fermerSource)});
    sourceDialog.querySelector('.stop').addEventListener('click',audio.arreter);
    sourceDialog.addEventListener('cancel',audio.arreter);
    sourceDialog.addEventListener('close',function(){audio.arreter();if(retourSource&&retourSource.isConnected)retourSource.focus()});
    sourceDialog.addEventListener('click',function(e){
      var mot=e.target.closest('.eval-mot');if(!mot||!index[mot.dataset.cleMot])return;
      e.preventDefault();e.stopPropagation();ouvrir(mot,index[mot.dataset.cleMot]);
    });
    function ouvrirSupport(b,ref){
      var d=ref==='situation'?null:(version.documents||[]).find(function(d){return String(d.ref)===ref});
      var original=ref==='situation'?racines[0].querySelector('.situation'):racines[1].querySelector('.doc[data-doc-ref="'+ref+'"]');
      if(!original)return;
      audio.arreter();retourSource=b;
      var titre=ref==='situation'?(version.situation_bd?'La situation de Manon':'La situation'):'Document '+ref+' — '+d.titre;
      sourceDialog.querySelector('h2').textContent=titre;
      var corps=sourceDialog.querySelector('.eval-source-corps');corps.replaceChildren();var copie=original.cloneNode(true);
      if(d&&copie.querySelector('h3'))copie.querySelector('h3').remove();
      corps.appendChild(copie);
      var lecture=sourceDialog.querySelector('.lecture');lecture.replaceChildren();var a=bouton(titre+'. '+(d?d.contenu:version.situation),'le support ouvert');if(a){if(ref==='situation'&&version.situation_bd)a.dataset.bdGlobal='1';lecture.appendChild(a);}
      sourceDialog.showModal();sourceDialog.querySelector('.source-fermer-haut').focus();
    }
    zone.querySelectorAll('.chapeau').forEach(function(chapeau){
      var walk=document.createTreeWalker(chapeau,NodeFilter.SHOW_TEXT),liste=[],n;
      while((n=walk.nextNode()))if(!n.parentElement.closest('button'))liste.push(n);
      liste.forEach(function(n){
        var texte=n.nodeValue,re=/\bsituation\b|document\s+(\d+)/gi,frag=document.createDocumentFragment(),last=0,m;
        while((m=re.exec(texte))){
          var ref=m[1]||'situation';if(ref!=='situation'&&!(version.documents||[]).some(function(d){return String(d.ref)===ref}))continue;
          frag.appendChild(document.createTextNode(texte.slice(last,m.index)));var lien=document.createElement('button');lien.type='button';lien.className='eval-reference';lien.textContent=m[0];lien.dataset.support=ref;lien.setAttribute('aria-haspopup','dialog');lien.setAttribute('aria-label','Ouvrir '+(ref==='situation'?'la situation':'le document '+ref));
          (function(b,ref){b.addEventListener('click',function(e){e.preventDefault();ouvrirSupport(b,ref)})})(lien,ref);
          frag.appendChild(lien);last=m.index+m[0].length;
        }
        if(last){frag.appendChild(document.createTextNode(texte.slice(last)));n.replaceWith(frag)}
      });
    });
    // Le ? visuel ne pollue pas la lecture globale, préparée avant l'enrichissement des mots.
    var notice=document.createElement('p');notice.className='eval-aide-notice';var texte='Un mot souligné avec un point d’interrogation ? Touche-le pour ouvrir son explication. Tu peux écouter l’explication, puis fermer la fenêtre. Un appui sur le bouton audio lit, un deuxième met en pause, un troisième reprend. Le bouton Arrêter l’audio arrête la lecture.';
    if(!defs.length)texte='Touche un bouton audio pour écouter. Un deuxième appui met en pause et un troisième reprend. Tu peux aussi utiliser les boutons Pause / Reprendre et Arrêter. Touche une référence au document pour le revoir dans une fenêtre.';
    notice.textContent=texte;var b=bouton(texte,'l’aide sur les mots et l’audio');if(b)notice.insertBefore(b,notice.firstChild);racines[0].insertBefore(notice,racines[0].firstChild);
  }
  window.PSEEvalMots={installer:installer,fermer:function(){fermerActif()}};
})();
