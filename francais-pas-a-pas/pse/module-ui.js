'use strict';
// Small module adapter; the four exercise stages remain in the existing shared engine.
// Progress is local to this module and this browser; no pupil account or score.
const progressKey='pse-mots-etoiles-v1:'+location.pathname;
let progress={};
try{const saved=JSON.parse(localStorage.getItem(progressKey)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))progress=saved;}catch(e){}
function completed(word){return [1,2,3].every(n=>Array.isArray(progress[word])&&progress[word].includes(n));}
function refreshProgress(){
 document.querySelectorAll('[data-progress-word]').forEach(label=>{
  const word=label.dataset.progressWord;label.textContent=word+(completed(word)?' ★':'');
  label.setAttribute('aria-label',word+(completed(word)?' : parcours terminé':''));
 });
 document.querySelectorAll('[data-progress-theme]').forEach(label=>{
  const words=WORDS.filter(w=>w.theme===label.dataset.progressTheme),count=words.filter(w=>completed(w.word)).length;
  label.textContent=words.length+' mots'+(count?' · ★ '+count+' terminé'+(count>1?'s':''):'');
 });
}
const baseValidation=showValidation;
showValidation=function(article,nextButton,word){
 baseValidation(article,nextButton,word);
 if(stage<1||stage>3)return;
 const stages=Array.isArray(progress[word])?progress[word].filter(n=>[1,2,3].includes(n)):[];
 progress[word]=[...new Set([...stages,stage])];
 try{localStorage.setItem(progressKey,JSON.stringify(progress));}catch(e){}
 if(completed(word)){
  article.querySelector('.validation-badge').textContent='★ Bravo ! Le parcours de ce mot est terminé.';
  feedback('Bravo ! Une étoile pour le mot « '+word+' ».');
 }
 refreshProgress();
};
const baseRender=render;
render=function(){
 baseRender();
 if(!library&&pool[index]){
  const w=pool[index],article=$('content').querySelector('article');
  if(stage===0&&article){
   const definition=document.createElement('p');definition.className='explanation';definition.textContent=w.definition;
   const sound=button('Écouter l’explication',()=>speak(w.word+'. '+w.definition));
   const end=article.lastElementChild;article.insertBefore(definition,end);article.insertBefore(sound,end);
  }
  // Context supplied without the target word where the scene alone is ambiguous.
  if(stage>0&&w.context&&article){const p=document.createElement('p');p.className='hint';p.textContent=w.context;article.querySelector('.visual').after(p);}
 }
 if(index>=pool.length){$('content').append(button('Choisir un autre groupe',showGroups));}
 const heading=$('content').querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
};
function showGroups(){if('speechSynthesis'in window)speechSynthesis.cancel();$('exerciseScreen').hidden=true;$('groupScreen').hidden=false;refreshProgress();$('groupTitle').focus();}
function startGroup(theme){$('theme').value=theme;library=false;selection();pool=WORDS.filter(w=>w.theme===theme);index=0;stage=0;$('currentGroup').textContent=theme;$('groupScreen').hidden=true;$('exerciseScreen').hidden=false;render();}
const themes=[...new Set(WORDS.map(w=>w.theme))];
for(const theme of themes){const words=WORDS.filter(w=>w.theme===theme),card=button('',()=>startGroup(theme));card.className='group-card';const img=document.createElement('img');img.src=words[0].groupImage||words[0].image.file;img.alt='';img.width=240;img.height=160;const title=document.createElement('span');title.textContent=theme;const count=document.createElement('small');count.dataset.progressTheme=theme;count.textContent=words.length+' mots';card.append(img,title,count);
 const block=document.createElement('div');block.append(card);
 const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Voir les mots et les étoiles';details.append(summary);
 const list=document.createElement('ul');
 words.forEach(w=>{const item=document.createElement('li'),label=document.createElement('span');label.dataset.progressWord=w.word;label.textContent=w.word;item.append(label);list.append(item);});
 details.append(list);block.append(details);$('groups').append(block);}
const note=document.createElement('p');note.textContent='Une étoile indique que les trois exercices du mot ont été réussis. Tu peux utiliser les aides.';$('groupScreen').append(note);
const storageNote=document.createElement('p');storageNote.textContent='Les étoiles sont conservées sur cet appareil, si le navigateur autorise leur enregistrement.';$('groupScreen').append(storageNote);
const reset=button('Effacer les étoiles',()=>{if(!confirm('Effacer les étoiles de ce module sur cet appareil ?'))return;progress={};try{localStorage.removeItem(progressKey);}catch(e){}refreshProgress();});$('groupScreen').append(reset);
$('backGroups').onclick=showGroups;
showGroups();

// Match the actual module font size: A+ always enlarges, reset has its own label.
const normalTextSize=parseFloat(getComputedStyle(document.documentElement).fontSize)||20;
$('bigger').onclick=()=>{
 const reset=$('bigger').dataset.resetSize==='true';
 const current=parseFloat(getComputedStyle(document.documentElement).fontSize)||normalTextSize;
 const next=reset?normalTextSize:Math.min(current+2,32);
 document.documentElement.style.fontSize=next+'px';
 document.documentElement.classList.toggle('text-enlarged',next>=26);
 const atMaximum=!reset&&next>=32;
 $('bigger').dataset.resetSize=String(atMaximum);
 $('bigger').textContent=atMaximum?'Taille normale':'A+';
 $('bigger').setAttribute('aria-label',atMaximum?'Rétablir la taille du texte':'Agrandir le texte');
};
