'use strict';
// Small module adapter; the four exercise stages remain in the existing shared engine.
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
function showGroups(){if('speechSynthesis'in window)speechSynthesis.cancel();$('exerciseScreen').hidden=true;$('groupScreen').hidden=false;$('groupTitle').focus();}
function startGroup(theme){$('theme').value=theme;library=false;selection();pool=WORDS.filter(w=>w.theme===theme);index=0;stage=0;$('currentGroup').textContent=theme;$('groupScreen').hidden=true;$('exerciseScreen').hidden=false;render();}
const themes=[...new Set(WORDS.map(w=>w.theme))];
for(const theme of themes){const words=WORDS.filter(w=>w.theme===theme),card=button('',()=>startGroup(theme));card.className='group-card';const img=document.createElement('img');img.src=words[0].groupImage||words[0].image.file;img.alt='';img.width=240;img.height=160;const title=document.createElement('span');title.textContent=theme;const count=document.createElement('small');count.textContent=words.length+' mots';card.append(img,title,count);$('groups').append(card);}
$('backGroups').onclick=showGroups;
showGroups();
