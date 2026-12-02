'use strict';
// Introductory steps only on the general words page. Historical entries keep their keys.
(function(){
 const steps=[[-2,'Les voyelles','A · E · I · O · U'],[-1,'Les syllabes','MA · MI · LA · LU'],[0,'Les premiers mots','sac · bol · vélo'],[1,'Les mots familiers','Des objets et des lieux connus'],[2,'Les mots plus longs','Des mots et des groupes de mots'],[3,'Les mots du travail','La vie scolaire et professionnelle']];
 const basics=['sac','bol','bus','vélo','moto','jupe','robe','radis'];
 const additions=[...'AEIOU'].map(word=>({word,kind:'letter',level:-2,theme:'Les voyelles',image:{symbol:true}}));
 additions.push(...['MA','MI','LA','LU','MO','MU','LI','LO'].map(word=>({word,kind:'syllable',level:-1,theme:'Les syllabes',image:{symbol:true}})));
 additions.push(...basics.map(word=>({...WORDS.find(w=>w.word===word&&w.image),level:0,theme:'Les premiers mots'})));WORDS.push(...additions);
 const filters=document.querySelector('.filters'),info=$('info'),content=$('content');
 const home=document.createElement('section');home.id='stepHome';home.setAttribute('aria-label','Mon parcours de lecture');
 const heading=document.createElement('h2');heading.textContent='Je commence par les voyelles.';
 const note=document.createElement('p');note.textContent='Une petite série à la fois. Tu peux reprendre ou choisir une autre étape.';
 const cards=document.createElement('div');cards.className='step-cards';home.append(heading,note,cards);filters.before(home);
 const back=button('Revenir à mon exercice',returnFromLibrary);back.id='libraryBack';back.hidden=true;filters.before(back);
 let homeVisible=true,saved=null;
 function silence(){if('speechSynthesis'in window)speechSynthesis.cancel();}
 function surfaces(){home.hidden=!homeVisible;filters.hidden=homeVisible;info.hidden=homeVisible;content.hidden=homeVisible;$('feedback').hidden=homeVisible;const panel=$('learningProgress');if(panel)panel.hidden=homeVisible;back.hidden=!library;}
 function goStep(level){silence();homeVisible=false;library=false;saved=null;$('level').value=String(level);$('theme').value='';selection();surfaces();const h=content.querySelector('h2');if(h){h.tabIndex=-1;h.focus();}}
 for(const [level,title,example] of steps){const b=button('',()=>goStep(level));b.className='step-card';b.dataset.step=level;const h=document.createElement('strong');h.textContent=title;const ex=document.createElement('span');ex.textContent=example;const status=document.createElement('span');status.className='step-status';b.append(h,ex,status);cards.append(b);}
 function refreshCards(){if(!window.PSEWordProgress)return;for(const b of cards.children){const words=WORDS.filter(w=>w.image&&w.level===Number(b.dataset.step));const s=PSEWordProgress.summary(words);b.querySelector('.step-status').textContent='★ '+s.stars+' / '+s.total+' · '+s.remaining+' exercices à faire';}}
 selection=function(){refreshThemes();silence();if(library){render();return;}pool=WORDS.filter(w=>w.image&&w.level===Number($('level').value)&&(!$('theme').value||w.theme===$('theme').value)).map(w=>({...w}));index=0;stage=0;homeVisible=false;library=false;saved=null;render();};
 const sourceRender=render;
 render=function(){sourceRender();if(!library&&pool.length&&index>=pool.length){const next=steps.findIndex(s=>s[0]===Number($('level').value))+1;if(next>0&&next<steps.length)content.append(button('Étape suivante : '+steps[next][1],()=>goStep(steps[next][0])));content.append(button('Revenir à mon parcours',showHome));}surfaces();refreshCards();};
 function showHome(){silence();homeVisible=true;library=false;saved=null;back.hidden=true;surfaces();refreshCards();heading.tabIndex=-1;heading.focus();}
 function returnFromLibrary(){silence();library=false;if(saved){const s=saved;saved=null;pool=s.pool;index=s.index;stage=s.stage;done=s.done;$('level').value=s.level;refreshThemes();$('theme').value=s.theme;content.className=s.className;content.replaceChildren(...s.nodes);info.textContent=s.info;feedback(s.feedback);$('searchLabel').hidden=true;homeVisible=false;PSEWordProgress.refresh();surfaces();}else showHome();const h=homeVisible?heading:content.querySelector('h2');if(h){h.tabIndex=-1;h.focus();}}
 $('learn').onclick=showHome;
 $('library').onclick=()=>{if(library){back.focus();return;}silence();if(!homeVisible&&pool[index])saved={pool,index,stage,done,level:$('level').value,theme:$('theme').value,nodes:[...content.childNodes],className:content.className,info:info.textContent,feedback:$('feedback').textContent};else saved=null;homeVisible=false;library=true;back.textContent=saved?'Revenir à mon exercice':'Revenir à mon parcours';render();back.focus();};
 window.PSEReadingSteps={showHome,goStep,ready(){PSEWordProgress.subscribe(refreshCards);refreshCards();surfaces();},isHome:()=>homeVisible};
 // The first visible screen is the ordered route, never a randomly chosen word.
 homeVisible=true;surfaces();
})();
