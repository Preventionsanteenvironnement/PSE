'use strict';
// Accessible transcription of the original fictional teaching documents.
(function(){const draw=visual;visual=function(w,parent){draw(w,parent);if(!w.supportLines)return;const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Lire le document';details.append(summary);for(const line of w.supportLines){const p=document.createElement('p');p.textContent=line;details.append(p);}details.append(button('Écouter le document',()=>speak(w.supportLines.join('. '))));parent.append(details);};})();
