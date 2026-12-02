'use strict';
// Shared accessible completion fields: letters within words, words within phrases.
function inlineCompletion(w,phraseMode){
 const form=document.createElement('form'),group=document.createElement('div'),instruction=document.createElement('p');
 instruction.id='completion-instruction';instruction.textContent=phraseMode?'Compléter la phrase dans les cases.':'Compléter les lettres dans le mot.';form.append(instruction);
 group.className='inline-completion';group.setAttribute('role','group');group.setAttribute('aria-labelledby',instruction.id);
 const units=phraseMode?w.word.replace(/[.!?]+$/,'').split(' '):[...w.word.normalize('NFC')];
 const letters=units.map((c,i)=>/\p{L}/u.test(c)?i:-1).filter(i=>i>=0);
 let missing=phraseMode?[1,...(w.level===3?[units.length-1]:[])]:letters.filter((i,n)=>n%(w.level===1?4:w.level===2?3:2)===1);
 missing=[...new Set(missing)].filter(i=>i<units.length);if(!missing.length&&letters.length)missing.push(letters[letters.length-1]);
 const inputs=[];let chunk=document.createElement('span');chunk.className='word-chunk';group.append(chunk);
 units.forEach((unit,i)=>{
  if(!phraseMode&&/\s/u.test(unit)){chunk=document.createElement('span');chunk.className='word-chunk';group.append(chunk);return;}
  if(missing.includes(i)){
   const input=document.createElement('input');input.type='text';input.className=phraseMode?'missing-word':'missing-letter';input.autocomplete='off';input.spellcheck=false;input.setAttribute('autocapitalize','none');input.setAttribute('aria-label',phraseMode?'Mot manquant '+(inputs.length+1):'Lettre manquante '+(inputs.length+1));input.dataset.unit=String(i);input.enterKeyHint='next';
   if(phraseMode)group.append(input);else chunk.append(input);inputs.push(input);
   input.addEventListener('input',event=>{if(phraseMode||event.isComposing)return;const value=input.value.normalize('NFC');if([...value].length>1){distribute(value,input);return;}input.value=value;input.classList.toggle('filled',!!value);if(value)inputs[inputs.indexOf(input)+1]?.focus();});
   input.addEventListener('paste',e=>{if(phraseMode)return;const text=e.clipboardData?.getData('text');if(text){e.preventDefault();distribute(text,input);}});
   input.addEventListener('keydown',e=>{const n=inputs.indexOf(input);if(e.key==='Backspace'&&!input.value&&n>0){e.preventDefault();inputs[n-1].focus();}if(e.key==='ArrowLeft'&&n>0)inputs[n-1].focus();if(e.key==='ArrowRight'&&n+1<inputs.length)inputs[n+1].focus();});
  }else{const span=document.createElement('span');span.className='fixed-letter';span.textContent=unit;if(phraseMode)group.append(span);else chunk.append(span);}
 });
 function distribute(text,input){const chars=[...text.normalize('NFC').trim()];if(normalize(text)===normalize(w.word)&&!pseAnswerMatches(text,w.word)){input.value='';input.classList.remove('filled');pseShowAnswerHelp(form.closest('article'),text,w.word,2);return;}if(pseAnswerMatches(text,w.word)){inputs.forEach(x=>{x.value=units[Number(x.dataset.unit)];x.classList.add('filled');});inputs[inputs.length-1]?.focus();return;}
 const start=inputs.indexOf(input);if(chars.length>inputs.length-start){input.value='';input.classList.remove('filled');pseShowAnswerHelp(form.closest('article'),text,w.word,2);return;}inputs.slice(start).forEach((x,j)=>{if(chars[j]!==undefined){x.value=chars[j];x.classList.add('filled');}});inputs[Math.min(start+chars.length,inputs.length-1)]?.focus();}
 form.append(group);return {form,answer:()=>units.map((unit,i)=>{const input=inputs.find(x=>Number(x.dataset.unit)===i);return input?input.value:unit;}).join(phraseMode?' ':''),reveal:()=>{inputs.forEach(x=>{x.value=units[Number(x.dataset.unit)];x.classList.add('filled');});},inputs};
}

function showValidation(article,nextButton,word){
 article.querySelector('.answer-help')?.remove();article.querySelectorAll('.answer-to-review').forEach(x=>{x.classList.remove('answer-to-review');x.removeAttribute('aria-invalid');});
 article.classList.add('step-validated');
 article.querySelectorAll('.choices button').forEach(b=>{if(b.textContent.normalize('NFC')===word.normalize('NFC')){b.classList.add('answer-validated');b.setAttribute('aria-pressed','true');const tick=document.createElement('span');tick.textContent='✓ ';tick.setAttribute('aria-hidden','true');b.prepend(tick);}});
 article.querySelectorAll('input,textarea').forEach(input=>{input.classList.add('answer-validated');input.readOnly=true;});
 const badge=document.createElement('p');badge.className='validation-badge';badge.textContent='✓ Étape validée';
 if(nextButton){article.insertBefore(badge,nextButton);nextButton.classList.add('continue-validated');}else article.append(badge);
 article.querySelectorAll('button[type="submit"]').forEach(b=>{b.textContent='✓ Validé';b.classList.add('answer-validated');});
}

// Missing accents are allowed; an explicitly different accent is not correct.
function pseAnswerUnits(value){
 const raw=Array.from(String(value).normalize('NFC')),units=[];
 // Both événement and évènement are accepted, including omitted accents.
 const folded=raw.join('').toLocaleLowerCase('fr').replace(/\p{L}[\p{L}\p{M}]*/gu,token=>{const base=token.normalize('NFD').replace(/\p{M}/gu,'');return /^evenements?$/.test(base)&&['e','é','è'].includes(token[2])?token.slice(0,2)+'é'+token.slice(3):token;});
 for(let i=0;i<raw.length;i++){
  let c=(folded.length===raw.length?folded[i]:raw[i].toLocaleLowerCase('fr')).replace(/œ/g,'oe').replace(/’/g,"'");
  if(/\s/u.test(c)){if(units.length&&units[units.length-1].base!==' ')units.push({base:' ',marks:'',source:i});continue;}
  for(const part of c.normalize('NFD').match(/\P{M}\p{M}*/gu)||[])units.push({base:part.replace(/\p{M}/gu,''),marks:part.replace(/\P{M}/gu,''),source:i});
 }
 while(units.length&&units[units.length-1].base===' ')units.pop();
 if(globalThis.PSE_CHALLENGE||normalize('x.')===normalize('x'))while(units.length&&/[.!?]/.test(units[units.length-1].base))units.pop();
 while(units.length&&units[units.length-1].base===' ')units.pop();
 return {raw,units};
}
function pseUnitMatches(a,b){return a.base===b.base&&(!a.marks||a.marks===b.marks);}
function pseAnswerMatches(value,expected){
 const fold=x=>globalThis.PSE_CHALLENGE?normalize(String(x)).replace(/[.!?]+$/,'').trim():normalize(String(x));
 if(fold(value)!==fold(expected))return false;
 const a=pseAnswerUnits(value).units,b=pseAnswerUnits(expected).units;
 return a.length===b.length&&a.every((x,i)=>pseUnitMatches(x,b[i]));
}
function pseAnswerDiagnostic(value,expected){
 const a=pseAnswerUnits(value),b=pseAnswerUnits(expected),m=a.units.length,n=b.units.length;
 const wrong=new Set(),target=new Set(),missing=new Map();
 if(m>400||n>400){a.raw.slice(0,400).forEach((_,i)=>wrong.add(i));return {raw:a.raw,expected:b.raw,wrong,target,missing};}
 const dp=Array.from({length:m+1},()=>Array(n+1).fill(0));
 for(let i=0;i<=m;i++)dp[i][0]=i;for(let j=0;j<=n;j++)dp[0][j]=j;
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(pseUnitMatches(a.units[i-1],b.units[j-1])?0:1));
 let i=m,j=n;
 while(i||j){
  const cost=i&&j?(pseUnitMatches(a.units[i-1],b.units[j-1])?0:1):2;
  if(i&&j&&dp[i][j]===dp[i-1][j-1]+cost){if(cost){wrong.add(a.units[i-1].source);target.add(b.units[j-1].source);}i--;j--;}
  else if(j&&dp[i][j]===dp[i][j-1]+1){const anchor=i<m?a.units[i].source:a.raw.length;missing.set(anchor,(missing.get(anchor)||0)+1);target.add(b.units[j-1].source);j--;}
  else{wrong.add(a.units[i-1].source);i--;}
 }
 return {raw:a.raw,expected:b.raw,wrong,target,missing};
}
function pseShowAnswerHelp(article,value,expected,step){
 if(!article)return;article.querySelector('.answer-help')?.remove();
 const diagnostic=pseAnswerDiagnostic(value,expected),panel=document.createElement('section');panel.className='answer-help';panel.setAttribute('aria-label','Aide pour corriger la réponse');
 const heading=document.createElement('p');heading.className='answer-help-title';heading.tabIndex=-1;
 const accentOnly=normalize(String(value))===normalize(String(expected));
 heading.textContent=step===1?'Essaie un autre choix, ou regarde la correction.':accentOnly?'Les lettres sont bonnes. L’accent est à revoir ; tu peux écrire sans accent.':'Les parties soulignées sont à revoir. Tu peux réessayer ou regarder la correction.';panel.append(heading);
 if(step>1){
  const label=document.createElement('p');label.textContent='Ton dernier essai :';panel.append(label);
  const mirror=document.createElement('p');mirror.className='answer-diagnostic';
  const addMissing=i=>{for(let k=0;k<(diagnostic.missing.get(i)||0);k++){const mark=document.createElement('mark');mark.textContent='□';mark.title='Une lettre manque ici';mark.setAttribute('aria-label','Lettre manquante');mirror.append(mark);}};
  diagnostic.raw.slice(0,400).forEach((c,i)=>{addMissing(i);if(diagnostic.wrong.has(i)){const mark=document.createElement('mark');mark.textContent=c;mark.title='À revoir';mirror.append(mark);}else mirror.append(document.createTextNode(c));});addMissing(diagnostic.raw.length);
  if(!diagnostic.raw.length&&!diagnostic.missing.size)mirror.textContent='Réponse vide.';panel.append(mirror);
 }
 const correction=document.createElement('div');correction.className='answer-correction';correction.hidden=true;
 const model=document.createElement('p');model.className='answer-model';model.append(document.createTextNode('Correction : '));
 diagnostic.expected.forEach((c,i)=>{if(diagnostic.target.has(i)){const mark=document.createElement('mark');mark.className='corrected-letter';mark.textContent=c;model.append(mark);}else model.append(document.createTextNode(c));});correction.append(model);
 const hint=document.createElement('p');hint.textContent='Tu peux répondre sans accents. Les aides ne font pas perdre d’étoile.';correction.append(hint);
 const make=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;return b;};
 const fields=[...article.querySelectorAll('input,textarea')];
 const expectedUnits=Array.from(expected.normalize('NFC')),expectedWords=expected.replace(/[.!?]+$/,'').split(' ');
 for(const field of fields){const target=field.dataset.expected!==undefined?field.dataset.expected:field.dataset.unit!==undefined?(field.classList.contains('missing-word')?expectedWords[Number(field.dataset.unit)]:expectedUnits[Number(field.dataset.unit)]):expected;if(!pseAnswerMatches(field.value,target||'')){field.classList.add('answer-to-review');field.setAttribute('aria-invalid','true');field.oninput=()=>{field.classList.remove('answer-to-review');field.removeAttribute('aria-invalid');};}}
 const retry=make('Réessayer',()=>{const field=fields.find(x=>x.getAttribute('aria-invalid')==='true')||fields[0];if(field){field.focus();if(field.dataset.expected!==undefined||field.dataset.unit!==undefined)field.select();else if(field.value===field.value.normalize('NFC')){const index=[...diagnostic.wrong][0]??[...diagnostic.missing.keys()][0]??0;const offset=diagnostic.raw.slice(0,index).join('').length;field.setSelectionRange(offset,offset+(diagnostic.wrong.has(index)?(diagnostic.raw[index]||'').length:0));}else field.select();}else article.querySelector('.choices button')?.focus();});
 const reveal=make('Voir la correction',()=>{correction.hidden=false;reveal.hidden=true;correction.scrollIntoView({block:'nearest'});});
 correction.append(make('Écouter la correction',()=>speak(expected)));if(fields.length)correction.append(make('Utiliser le modèle',()=>{for(const field of fields){field.value=field.dataset.expected!==undefined?field.dataset.expected:field.dataset.unit!==undefined?(field.classList.contains('missing-word')?expectedWords[Number(field.dataset.unit)]:expectedUnits[Number(field.dataset.unit)]):expected;field.classList.remove('answer-to-review');field.removeAttribute('aria-invalid');}feedback('Le modèle est recopié. Observe-le puis appuie sur Vérifier.');fields[0]?.focus();}));
 panel.append(retry,reveal,correction);const anchor=article.querySelector('.exercise-progress');if(anchor)article.insertBefore(panel,anchor);else article.append(panel);
 feedback(step===1?'Tu peux réessayer ou demander la correction.':'Il reste une partie à revoir. Tu peux réessayer ou demander la correction.');heading.focus({preventScroll:true});panel.scrollIntoView({block:'nearest',behavior:'auto'});
}

// Decorative visual cues; the complete written label remains the accessible name.
(function(){
 function annotate(){for(const b of document.querySelectorAll('button')){const text=b.textContent.trim();let icon='';if(/^(Écouter|Écoute)/.test(text))icon='👂';else if(/^(Je m’entraîne|Reprendre les exercices|Revoir les exercices)/.test(text))icon='✏️';else if(/^(Voir le modèle|Voir la correction)/.test(text))icon='👁';else if(/^(Aide|Coup de pouce|Un autre indice)/.test(text))icon='💡';if(b.dataset.actionIcon!==icon)b.dataset.actionIcon=icon;if(icon||b.dataset.iconLabel){if(b.getAttribute('aria-label')!==text)b.setAttribute('aria-label',text);b.dataset.iconLabel='true';}}}
 new MutationObserver(annotate).observe(document.body,{childList:true,subtree:true,characterData:true});annotate();
})();
