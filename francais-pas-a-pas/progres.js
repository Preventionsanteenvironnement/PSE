'use strict';
// One star for each newly successful exercise, visible beside the answer.
(function(){
 const isModule=location.pathname.includes('/pse/');
 const pagePath=location.pathname.endsWith('/')?location.pathname+'index.html':location.pathname;
 const storageKey='pse-mots-etoiles-v1:'+pagePath+(globalThis.PSE_CHALLENGE?':defi':'');
 const byKey=new Map();
 const key=w=>isModule?w.word:w.level+'|'+w.word;
 for(const w of WORDS)if(w.image&&!byKey.has(key(w)))byKey.set(key(w),w);
 const sanitize=value=>{const out=Object.create(null);if(value&&typeof value==='object'&&!Array.isArray(value))for(const [k,v] of Object.entries(value))if(byKey.has(k)&&Array.isArray(v))out[k]=[...new Set(v.filter(n=>[0,1,2,3].includes(n)))];return out;};
 const read=()=>{try{return sanitize(JSON.parse(localStorage.getItem(storageKey)||'{}'));}catch(e){return Object.create(null);}};
 let state=read();const listeners=[];
 const resolve=w=>typeof w==='string'?[...byKey.values()].find(x=>x.word===w&&(isModule||x.level===Number($('level').value))):w;
 const stages=w=>{w=resolve(w);return w?(state[key(w)]||[]).filter(n=>n>0):[];};
 const started=w=>{w=resolve(w);return !!w&&(state[key(w)]||[]).length>0;};
 const completed=w=>stages(w).length===3;
 const scope=()=>{const selected=new Map();for(const w of WORDS)if(w.image&&(isModule||(w.level===Number($('level').value)&&(!$('theme').value||w.theme===$('theme').value)))&&!selected.has(key(w)))selected.set(key(w),w);return [...selected.values()];};
 function save(){try{localStorage.setItem(storageKey,JSON.stringify(state));}catch(e){}}
 function record(w,n){if(!w||![0,1,2,3].includes(n))return;const latest=read();for(const [k,v] of Object.entries(state))latest[k]=[...new Set([...(latest[k]||[]),...v])];state=latest;state[key(w)]=[...new Set([...(state[key(w)]||[]),n])];save();refresh();}
 function status(w){const n=stages(w).length;return n===3?'Terminé ★★★ · 3/3':started(w)?'En cours '+[1,2,3].map(i=>stages(w).includes(i)?'★':'☆').join('')+' · '+n+'/3':'À commencer · 0/3';}
 function summary(words=scope()){let exercises=0;for(const w of words)exercises+=stages(w).length;return {items:words.length,stars:exercises,starTotal:words.length*3,exercises,total:words.length*3,remaining:words.length*3-exercises};}
 const makeButton=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b;};
 const panel=document.createElement('section');panel.id='learningProgress';panel.className='learning-progress';panel.setAttribute('aria-labelledby','learningProgressTitle');
 const title=document.createElement('h2');title.id='learningProgressTitle';title.textContent='Mes progrès';
 const totals=document.createElement('p');totals.className='progress-totals';
 const rule=document.createElement('p');rule.className='progress-rule';rule.textContent='1 exercice réussi = 1 étoile. Tu peux utiliser les aides.';
 const resume=makeButton('Reprendre',()=>{const w=scope().find(w=>started(w)&&!completed(w))||scope().find(w=>!completed(w));if(w)startItem(w);});resume.className='progress-resume';
 const details=document.createElement('details');details.className='progress-details';const disclosure=document.createElement('summary');disclosure.textContent='Voir ce qui reste et reprendre';details.append(disclosure);
 const label=document.createElement('label');label.textContent='Afficher';const filter=document.createElement('select');filter.setAttribute('aria-label','Afficher les mots selon leur progression');
 for(const [value,text] of [['todo','À faire'],['new','À commencer'],['started','En cours'],['done','Terminés'],['all','Tous']]){const o=document.createElement('option');o.value=value;o.textContent=text;filter.append(o);}label.append(filter);
 const list=document.createElement('div');list.className='progress-list';
 const reset=makeButton('Effacer les étoiles',()=>{if(!confirm('Effacer les étoiles et les exercices réussis de cette sélection sur cet appareil ?'))return;for(const w of scope())delete state[key(w)];save();refresh();});
 const device=document.createElement('p');device.className='progress-rule';device.textContent='Les progrès restent sur cet appareil, si le navigateur autorise leur enregistrement.';
 details.append(label,list,device,reset);panel.append(title,totals,rule,resume,details);
 if(isModule)(document.querySelector('.mode-note')||document.querySelector('header')).after(panel);else $('info').before(panel);
 function drawList(){
  list.replaceChildren();let visible=scope().filter(w=>{const n=stages(w).length;return filter.value==='all'||filter.value==='todo'&&n<3||filter.value==='new'&&!started(w)||filter.value==='started'&&started(w)&&n<3||filter.value==='done'&&n===3;});
  if(!visible.length){const p=document.createElement('p');p.textContent='Aucun mot dans cette catégorie. Tu peux changer le choix « Afficher ».';list.append(p);return;}
  for(const w of visible){const b=makeButton('',()=>startItem(w));const strong=document.createElement('strong');strong.dataset.progressWord=w.word;strong.textContent=w.word;const s=document.createElement('span');s.className='progress-status';s.textContent=status(w);const action=document.createElement('span');action.className='progress-action';action.textContent=completed(w)?'Revoir':started(w)?'Reprendre':'Commencer';b.append(strong,s,action);b.setAttribute('aria-label',w.word+' — '+status(w)+' — '+action.textContent);list.append(b);}
 }
 function refresh(){
  const s=summary();totals.textContent='★ '+s.stars+' / '+s.starTotal+' étoiles · '+s.exercises+' / '+s.total+' exercices réussis · '+s.remaining+' à faire';
  title.textContent=isModule?(globalThis.PSE_CHALLENGE?'Mes progrès · Défi':'Mes progrès · Guidé'):'Mes progrès · '+($('level').selectedOptions[0]?.textContent||$('level').value)+($('theme').value?' · '+$('theme').value:'');
  resume.disabled=s.remaining===0;resume.textContent=s.remaining?'Reprendre un exercice à faire':'Tous les exercices sont réussis';
  if(details.open)drawList();for(const fn of listeners)fn();
 }
 function startItem(w){
  if(window.PSEReadingSteps&&PSEReadingSteps.isHome())PSEReadingSteps.goStep(w.level);
  if('speechSynthesis'in window)speechSynthesis.cancel();
  $('level').value=String(w.level);refreshThemes();
  if(isModule){$('theme').value=w.theme;$('currentGroup').textContent=w.theme;$('groupScreen').hidden=true;$('exerciseScreen').hidden=false;}
  library=false;pool=[w];index=0;stage=0;details.open=false;render();
  const h=$('content').querySelector('h2');if(h){h.tabIndex=-1;h.focus();}
 }
 filter.onchange=drawList;details.addEventListener('toggle',()=>{if(details.open)drawList();});
 function drawExerciseProgress(article,w){
  let box=article.querySelector('.exercise-progress');
  if(!box){box=document.createElement('div');box.className='exercise-progress';const anchor=[...article.querySelectorAll('button')].find(b=>['Passer cette étape →','Je m’entraîne →','Reprendre les exercices →','Revoir les exercices →'].includes(b.textContent));if(anchor)article.insertBefore(box,anchor);else article.append(box);}
  const n=stages(w).length;box.replaceChildren();box.setAttribute('role','progressbar');box.setAttribute('aria-label','Exercices réussis pour ce mot ou cette phrase');box.setAttribute('aria-valuemin','0');box.setAttribute('aria-valuemax','3');box.setAttribute('aria-valuenow',String(n));box.setAttribute('aria-valuetext',n+' exercices réussis sur 3, '+n+' étoiles');
  const icons=document.createElement('span');icons.className='exercise-stars';icons.setAttribute('aria-hidden','true');icons.textContent=[1,2,3].map(i=>stages(w).includes(i)?'★':'☆').join(' ');
  const caption=document.createElement('span');caption.className='exercise-progress-caption';caption.textContent=n+(n===1?' exercice réussi':' exercices réussis')+' sur 3 · Tes étoiles : '+summary().stars;
  box.append(icons,caption);
 }
 const baseValidation=showValidation;
 showValidation=function(article,nextButton,word){
  const w=pool[index],alreadyWon=!!w&&stages(w).includes(stage);baseValidation(article,nextButton,word);
  if(w&&w.word===word&&stage>=1&&stage<=3){
   record(w,stage);drawExerciseProgress(article,w);
   const badge=article.querySelector('.validation-badge');
   badge.textContent=alreadyWon?'★ Bravo ! Exercice revu — étoile conservée':'★ +1 étoile ! Bravo !';
   if(!alreadyWon&&completed(w))badge.textContent+=' Les trois exercices sont réussis.';
   badge.classList.toggle('reward-earned',!alreadyWon);badge.tabIndex=-1;
   feedback(alreadyWon?'Bravo ! Ton étoile est conservée.':'Bravo ! Une étoile gagnée. '+stages(w).length+(stages(w).length===1?' exercice réussi':' exercices réussis')+' sur 3.');
   badge.focus({preventScroll:true});badge.scrollIntoView({block:'nearest',behavior:'auto'});
  }
 };
 const baseRender=render;
 render=function(){
  baseRender();let wasStarted=false;
  if(!library&&pool[index]&&(!isModule||!$('exerciseScreen').hidden)){wasStarted=started(pool[index]);if(!wasStarted)record(pool[index],0);}
  refresh();
  if(!library&&pool[index]){
   const w=pool[index],article=$('content').querySelector('article');
   if(article)drawExerciseProgress(article,w);
   if(stage===0&&article){
    const p=document.createElement('p');p.className='progress-item-status';p.textContent=status(w);article.querySelector('h2').after(p);
    const next=[...article.querySelectorAll('button')].find(b=>b.textContent==='Je m’entraîne →');
    if(next){const count=stages(w).length;next.textContent=count===3?'Revoir les exercices →':wasStarted?'Reprendre les exercices →':'Je m’entraîne →';next.onclick=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();stage=[1,2,3].find(n=>!stages(w).includes(n))||1;render();};}
   }
  }
  if(library){for(const heading of $('content').querySelectorAll('h2.word')){const w=scope().find(w=>w.word===heading.textContent);if(w){const p=document.createElement('p');p.className='progress-item-status';p.textContent=status(w);heading.after(p);}}}
  if(!library&&index>=pool.length&&pool.length){$('content').append(makeButton('Choisir un autre exercice à reprendre',()=>{details.open=true;drawList();disclosure.focus();panel.scrollIntoView({block:'start'});}));}
 };
 window.PSEWordProgress={completed,started,stages,status,summary,refresh,startItem,subscribe:fn=>listeners.push(fn),key:storageKey};
 window.addEventListener('storage',e=>{if(e.key===storageKey){state=read();refresh();}});
 refresh();if(!isModule)render();if(window.PSEReadingSteps)PSEReadingSteps.ready();
})();
function completed(word){return window.PSEWordProgress.completed(word);}
