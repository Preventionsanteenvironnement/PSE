'use strict';
window.PSE_CHALLENGE=new URLSearchParams(location.search).get('niveau')==='defi';
(function(){
 const chooser=document.createElement('nav');chooser.className='mode-chooser';chooser.setAttribute('aria-label','Niveau du parcours');
 for(const [mode,label] of [['guide','Guidé'],['defi','Défi']]){const a=document.createElement('a'),url=new URL(location.href);url.searchParams.set('niveau',mode);a.href=url.href;a.textContent=label;if((mode==='defi')===window.PSE_CHALLENGE)a.setAttribute('aria-current','page');chooser.append(a);}
 document.querySelector('header').after(chooser);
 const note=document.createElement('p');note.className='mode-note';note.textContent=window.PSE_CHALLENGE?'Défi : écrire le mot, compléter puis écrire une courte phrase. Les indices restent accessibles.':'Guidé : découvrir le mot, le reconnaître, le compléter puis l’écrire.';chooser.after(note);
 window.addEventListener('pagehide',()=>{if('speechSynthesis'in window)speechSynthesis.cancel();});
 if(!window.PSE_CHALLENGE)return;
 const sourceRender=render;
 render=function(){
  if(library||index>=pool.length||!pool.length){sourceRender();return;}
  feedback('');done=false;const w=pool[index],entry=PSE_DEFI_DATA[document.body.dataset.moduleKey][w.word],sentence=entry.sentence;
  const box=$('content');box.className='';box.replaceChildren();$('info').textContent='Défi · '+Math.min(index+1,pool.length)+' / '+pool.length+' · '+(stage===0?'Image de départ':'Exercice '+stage+' sur 3');
  const a=document.createElement('article');box.append(a);const h=document.createElement('h2');h.textContent=['Regarder l’image.','Écrire le mot qui correspond à l’image.','Compléter la phrase.','Écrire la phrase travaillée.'][stage];a.append(h);visual(w,a);
  if(w.context){const context=document.createElement('p');context.className='hint';context.textContent=w.context;a.append(context);}
  if(stage===0){const p=document.createElement('p');p.textContent='Trois exercices, trois étoiles possibles. Le modèle est disponible dans les indices.';a.append(p,button('Je m’entraîne →',advance));return;}
  const form=document.createElement('form'),label=document.createElement('label'),input=document.createElement(stage===3?'textarea':'input');
  input.autocomplete='off';input.spellcheck=false;input.setAttribute('autocapitalize','none');if(stage===3)input.rows=3;
  let expected=stage===3?sentence:w.word,answer=()=>input.value;
  if(stage===2){
   const at=sentence.toLocaleLowerCase('fr').indexOf(w.word.toLocaleLowerCase('fr')),prefix=sentence.slice(0,at),suffix=sentence.slice(at+w.word.length);
   const line=document.createElement('div');line.className='defi-sentence';line.append(document.createTextNode(prefix));
   input.dataset.expected=w.word;input.setAttribute('aria-label','Mot ou groupe de mots manquant');input.size=Math.max(8,Math.min(w.word.length+2,24));line.append(input,document.createTextNode(suffix));
   label.textContent='Écrire le mot ou le groupe de mots manquant.';form.append(label,line);expected=sentence;answer=()=>prefix+input.value+suffix;
  }else{label.textContent=stage===1?'Écrire le mot entier.':'Écrire la courte phrase de l’exercice précédent.';label.append(input);form.append(label);}
  const submit=button('Vérifier',()=>{});submit.type='submit';form.append(submit);a.append(form);
  const hints=document.createElement('div');hints.className='defi-hints';let hintIndex=0;const clue=document.createElement('p');clue.className='defi-clue';clue.hidden=true;clue.setAttribute('role','status');
  const help=button('Coup de pouce',()=>{
   clue.hidden=false;hintIndex=Math.min(3,hintIndex+1);
   if(hintIndex===1){clue.textContent=stage===1?'Écouter le mot.':'Écouter la phrase.';speak(stage===1?w.word:sentence);}
   else if(hintIndex===2){clue.textContent=stage===3?'Début de la phrase : '+sentence.split(' ').slice(0,2).join(' ')+'…':'Première lettre : '+Array.from(w.word)[0];}
   else{clue.textContent='Modèle : '+(stage===3?sentence:w.word);copy.hidden=false;}
   help.textContent=hintIndex<3?'Un autre indice':'Revoir le modèle';
  });
  const copy=button('Utiliser le modèle',()=>{input.value=stage===3?sentence:w.word;input.classList.remove('answer-to-review');input.removeAttribute('aria-invalid');input.focus();feedback('Le modèle est recopié. Observe-le puis appuie sur Vérifier.');});copy.hidden=true;hints.append(help,clue,copy);a.append(hints);
  const next=button('Passer cette étape →',advance);a.append(next);
  form.onsubmit=e=>{
   e.preventDefault();if(done)return;
   if(pseAnswerMatches(answer(),expected)){done=true;feedback('Bravo ! Réponse validée.');showValidation(a,next,w.word);next.textContent=stage===3?'Mot suivant →':'Continuer →';}
   else pseShowAnswerHelp(a,answer(),expected,Math.max(2,stage));
  };
 };
})();
