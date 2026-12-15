// Pure reusable progression: no Three.js, DOM, kitchen identifiers, or network.
export const SCHEMA=41;
export const cleanName=value=>Array.from(String(value||'').normalize('NFKC').replace(/[\u0000-\u001f<>]/g,'').trim()).slice(0,12).join('');
export class Mission {
 constructor(sheet,snapshot=null){this.sheet=sheet;this.events=[];this.reset();if(snapshot)this.restore(snapshot);}
 reset(){this.state={schema:SCHEMA,phase:'entry',name:'',found:[],done:[],skipped:[],shown:[],observeStarted:0,active:null,hearts:3,hints:0,hintCost:0,help:{},hintFocus:null,lastFoundAt:0,elapsed:0,tour:0,accidents:0,failed:{},orderErrors:{},firstTry:0,equipment:[],finished:false};this.events=[];}
 emit(type,detail={}){this.events.push({type,...detail});}
 drain(){return this.events.splice(0);}
 get hazard(){return this.sheet.hazards.find(h=>h.key===this.state.active?.key);}
 get step(){return this.hazard?.steps[this.state.active.step];}
 enter(value){const name=cleanName(value);if(!name)return false;this.state.name=name;this.state.phase='observe';this.state.lastFoundAt=this.state.elapsed;this.state.observeStarted=this.state.elapsed;this.emit('entered');this.emit('observe');return true;}
 skipTour(){if(this.state.phase==='tour'){this.state.phase='observe';this.emit('observe');}}
 identify(key){if(this.state.phase!=='observe')return false;if(!this.sheet.hazards.some(h=>h.key===key)){this.emit('feedback',{text:'Pas de danger ici'});return false;}if(!this.state.found.includes(key)){this.state.found.push(key);this.state.lastFoundAt=this.state.elapsed;if(this.state.hintFocus?.key===key)this.state.hintFocus=null;this.emit('found',{key});}if(this.state.found.length===this.sheet.hazards.length){this.state.phase='act';this.emit('allFound');this.begin(this.state.found[0]);}return true;}
 begin(key,attempt=1){this.state.active={key,step:0,status:'identified',equipmentBefore:[...this.state.equipment],stage:0,remaining:this.sheet.urgency,delay:1.2,attempt,cut:false,wrong:[],selected:null};this.emit(attempt===1?'active':'retry',{key});}
 canLeaveObservation(){const s=this.state;return s.phase==='observe'&&(Object.values(s.help).some(n=>n>=3)||s.elapsed-s.observeStarted>=180);}
 advance(){const s=this.state,next=s.found[s.done.length];if(next)this.begin(next);else{s.active=null;s.phase='finished';s.finished=true;this.emit('finished');}}
 showRemaining(){if(!this.canLeaveObservation())return false;const s=this.state,missing=this.sheet.hazards.map(h=>h.key).filter(k=>!s.found.includes(k));s.shown.push(...missing);s.found.push(...missing);s.hintFocus=null;s.phase='act';this.emit('shown',{keys:missing});this.begin(s.found[0]);return true;}
 skip(){const s=this.state,a=s.active;if(s.phase!=='act'||!a)return false;if(a.status==='summary'){this.advance();return true;}const key=a.key;s.skipped.push(key);s.done.push(key);if(a.equipmentBefore)s.equipment=[...a.equipmentBefore];else{const kept=this.sheet.hazards.filter(h=>s.done.includes(h.key)&&!s.skipped.includes(h.key)).flatMap(h=>h.steps.map(x=>x.action.equipment).filter(Boolean));s.equipment=s.equipment.filter(id=>kept.includes(id));}this.emit('skipped',{key});this.advance();return true;}
 orderError(){const a=this.state.active;if(a)this.state.orderErrors[a.key]=true;}
 choose(id){const a=this.state.active;if(!a||!['choice','gesture'].includes(a.status))return false;const option=this.step?.choices.find(c=>c.id===id);if(!option||a.wrong.includes(id))return false;if(!option.correct){a.wrong.push(id);if(option.orderError)this.orderError();this.emit('feedback',{text:option.orderError?'⚠️ D’abord, protège '+(this.sheet.operators?.[this.hazard.npc]?.name||'les autres')+' !':this.step.action.kind==='equip'?'Choisis une protection adaptée.':a.step===0&&this.hazard.wrong?this.hazard.wrong:'Essaie une autre solution.'});return false;}a.selected=id;a.status='gesture';this.emit('choice',{key:a.key,step:a.step});return true;}
 startAnimation(){const a=this.state.active;if(a?.status!=='gesture')return false;a.status='animating';a.animation={elapsed:0,duration:3};this.emit('animation');return true;}
 cutChain(){const a=this.state.active;if(['gesture','animating'].includes(a?.status)&&this.step.action.cuts&&!a.cut){a.cut=true;a.stage=1;this.emit('cut',{key:a.key,text:this.hazard.cutText});}}
 perform(kind){const a=this.state.active;if(!a||!['gesture','animating'].includes(a.status)||this.step.action.kind!==kind)return false;const action=this.step.action;
 if(action.cuts)this.cutChain();
 if(kind==='equip'&&!this.state.equipment.includes(action.equipment))this.state.equipment.push(action.equipment);
 a.step++;a.selected=null;a.wrong=[];delete a.animation;a.remaining=this.sheet.urgency;
 if(a.step>=this.hazard.steps.length){this.state.done.push(a.key);if(!this.state.failed[a.key]&&!this.state.orderErrors[a.key])this.state.firstTry++;a.status='summary';a.delay=2.5;this.emit('completed',{key:a.key});}
 else {a.status='choice';this.emit('nextStep',{key:a.key,step:a.step});}
 return true;}
 tick(dt){if(!Number.isFinite(dt)||dt<0)return;const s=this.state;if(s.phase==='entry'||s.finished)return;s.elapsed+=dt;
 if(s.phase==='tour'){s.tour+=dt;if(s.tour>=this.sheet.tourDuration)this.skipTour();return;}
 const a=s.active;if(s.phase!=='act'||!a)return;
 if(a.status==='animating'){a.animation.elapsed=Math.min(a.animation.duration,a.animation.elapsed+dt);return;}
 if(a.status==='identified'){a.delay-=dt;if(a.delay<=0){a.status='choice';a.stage=1;this.emit('situation',{key:a.key});}return;}
 if(a.status==='event'){a.delay-=dt;if(a.delay<=0){a.status='damage';a.stage=3;a.delay=3;s.hearts=Math.max(0,s.hearts-1);s.accidents++;s.failed[a.key]=(s.failed[a.key]||0)+1;this.emit('damage',{key:a.key});}return;}
 if(a.status==='damage'){a.delay-=dt;if(a.delay<=0)this.begin(a.key,a.attempt+1);return;}
 if(a.status==='summary'){a.delay-=dt;if(a.delay<=0){this.advance();}return;}
 if(!a.cut){a.remaining=Math.max(0,a.remaining-dt);if(a.remaining===0){a.status='event';a.stage=2;a.delay=.8;this.emit('event',{key:a.key});}}
 }
 hint(){const s=this.state;if(!['observe','act'].includes(s.phase))return;
 if(s.phase==='observe'){const h=this.sheet.hazards.find(h=>h.key===s.hintFocus?.key&&!s.found.includes(h.key))||this.sheet.hazards.find(h=>!s.found.includes(h.key));if(!h)return;const level=Math.min(3,(s.help[h.key]||0)+1);if(level>(s.help[h.key]||0)){s.hints++;s.hintCost+=1/3;s.help[h.key]=level;}s.hintFocus={key:h.key,level};this.emit('hint',{key:h.key,level});return;}
 s.hints++;s.hintCost++;this.emit('feedback',{text:this.step?.action.instruction||'Observe le danger.'});
 }
 stars(){return Math.min(3*(this.sheet.hazards.length-this.state.skipped.length)/this.sheet.hazards.length,Math.max(0,Math.round(((this.state.firstTry/this.sheet.hazards.length>=.875?3:this.state.firstTry/this.sheet.hazards.length>=.5?2:1)-this.state.hintCost)*3)/3));}
 hazardStar(key){return this.state.skipped.includes(key)||this.state.orderErrors[key]?0:Math.max(0,1-(this.state.help[key]||0)/3);}
 restore(s){const keys=this.sheet.hazards.map(h=>h.key);if(!s||s.schema!==SCHEMA||!['entry','tour','observe','act','finished'].includes(s.phase)||!Array.isArray(s.found)||!Array.isArray(s.done)||new Set(s.found).size!==s.found.length||!s.found.every(k=>keys.includes(k))||!s.done.every((k,i)=>k===s.found[i]))return false;
 if(s.phase==='act'){if(s.found.length!==keys.length||!s.active||s.active.key!==s.found[s.active.status==='summary'?s.done.length-1:s.done.length])return false;const h=this.sheet.hazards.find(h=>h.key===s.active.key);if(!h||s.active.step<0||s.active.step>h.steps.length)return false;}
 if(!Number.isFinite(s.elapsed)||s.elapsed<0||!Number.isInteger(s.hearts)||s.hearts<0||s.hearts>3||!Array.isArray(s.equipment)||!s.failed)return false;
 if(s.active?.status==='animating'&&(!s.active.animation||!Number.isFinite(s.active.animation.elapsed)||!Number.isFinite(s.active.animation.duration)||s.active.animation.duration<2||s.active.animation.duration>4))return false;
 if(s.active&&(!['identified','choice','gesture','animating','event','damage','summary'].includes(s.active.status)||!Array.isArray(s.active.wrong)||!Number.isFinite(s.active.remaining)||!Number.isFinite(s.active.delay)))return false;
 if(s.skipped&&(!Array.isArray(s.skipped)||new Set(s.skipped).size!==s.skipped.length||!s.skipped.every(k=>s.done.includes(k))))return false;if(s.shown&&(!Array.isArray(s.shown)||new Set(s.shown).size!==s.shown.length||!s.shown.every(k=>s.found.includes(k))))return false;
 this.state=JSON.parse(JSON.stringify(s));this.state.skipped=[...(s.skipped||[])];this.state.shown=[...(s.shown||[])];this.state.observeStarted=Number.isFinite(s.observeStarted)?s.observeStarted:0;this.state.orderErrors={...(s.orderErrors||{})};this.state.help=Object.fromEntries(keys.filter(k=>Number.isInteger(s.help?.[k])&&s.help[k]>0&&s.help[k]<=3).map(k=>[k,s.help[k]]));this.state.hintCost=Number.isFinite(s.hintCost)&&s.hintCost>=0?s.hintCost:Math.max(0,Number(s.hints)||0);this.state.lastFoundAt=Number.isFinite(s.lastFoundAt)?s.lastFoundAt:s.elapsed;this.state.hintFocus=s.hintFocus&&keys.includes(s.hintFocus.key)&&!s.found.includes(s.hintFocus.key)&&this.state.help[s.hintFocus.key]?{key:s.hintFocus.key,level:this.state.help[s.hintFocus.key]}:null;this.state.name=cleanName(s.name);if(this.state.phase==='tour')this.state.phase='observe';return true;}
 snapshot(){return JSON.parse(JSON.stringify(this.state));}
}
