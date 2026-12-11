import {T,outils} from './commun.mjs';
const palettes={bistrot:['#583b2d','#743f36','#d0b278'],scandinave:['#ceb58c','#a8b8b0','#eee5d2'],industriel:['#8c6844','#353d3f','#aa7950'],mer:['#ede7d6','#668fab','#c2a678'],campagne:['#a47b4c','#b95348','#eee6cf'],pop:['#c9ac83','#dc9a56','#4a8794'],self:['#ddd9be','#74aeb5','#d7ad58']};
export function salle(g,s){
 const A=outils(g,s),{w,h,d,mat,box:B,cyl:C,ell:S,rod:R,ring,path,lathe,group,mesh,steel,dark,wood,cream,paint,green,red,gold,glass,feet,handle,plate,cup,bottle,flowers,leaf}=A,k=s.kind;
 const pal=palettes[s.style]||palettes.scandinave,bois=mat(pal[0]),accent=s.finish?paint:mat(pal[1]),rotin=mat(pal[2]);
 const weave=(ww,hh,x,y,z,p=g)=>{for(let a=-ww/2;a<=ww/2;a+=.035)B(.009,hh,.012,x+a,y,z,rotin,p);for(let b=-hh/2;b<=hh/2;b+=.035)B(ww,.009,.012,x,y+b,z+.006,rotin,p);};
 const pedestal=(top=.7)=>{C(.25,.04,0,.02,0,dark);C(.035,top-.04,0,(top+.04)/2,0,dark);};
 if(k==='style-table'){
  if(['bistrot','pop'].includes(s.style))pedestal(h-.04);
  else for(const x of [-w*(s.form==='ronde'?.31:.38),w*(s.form==='ronde'?.31:.38)])for(const z of [-d*(s.form==='ronde'?.31:.35),d*(s.form==='ronde'?.31:.35)]){
   const taper=s.style==='scandinave';const mt=s.style==='industriel'?dark:bois;
   R([x*(taper?1.13:1),.024,z*(taper?1.13:1)],[x,h-.04,z],taper?.022:.03,mt);
  }
  const top=s.style==='industriel'?(s.finish?paint:bois):accent;
  if(s.form==='ronde')C(w/2,.045,0,h-.0225,0,top);else B(w,.045,d,0,h-.0225,0,top);
  if(s.style==='industriel')for(let x=-w/2+.12;x<w/2;x+=.17)B(.005,.001,s.form==='ronde'?2*Math.sqrt(Math.max(0,(w/2-.01)**2-x*x)):d*.98,x,h+.001,0,dark);
  if(s.style==='campagne'){
   if(s.form==='ronde'){
    C(w/2+.01,.008,0,h+.004,0,cream);
    for(let x=-w/2+.03;x<w/2-.02;x+=.11)B(.05,.001,2*Math.sqrt(Math.max(.001,(w/2-.02)**2-x*x)),x,h+.009,0,accent);
    for(let z=-d/2+.03;z<d/2-.02;z+=.11)B(2*Math.sqrt(Math.max(.001,(w/2-.02)**2-z*z)),.001,.05,0,h+.010,z,accent);
    lathe([[w/2,h-.13],[w/2+.01,h],[w/2+.005,h],[w/2-.005,h-.13]],cream);
   }else{
    B(w+.02,.008,d+.02,0,h+.004,0,cream);for(let x=-w/2;x<w/2;x+=.11)B(.05,.001,d,x,h+.009,0,accent);for(let z=-d/2;z<d/2;z+=.11)B(w,.001,.05,0,h+.010,z,accent);
    for(const z of [-d/2,d/2])B(w,.13,.012,0,h-.065,z,cream);
   }
  }
 }
 else if(k==='style-chair'){
  if(s.style==='self'){for(const x of [-w*.36,w*.36])for(const z of [-d*.30,d*.30])R([x*1.07,.014,z*1.07],[x,.44,z],.014,steel);}else feet(w*.72,d*.6,.44,bois);B(w*.86,.045,d*.78,0,.4375,0,accent);
  if(s.style==='pop'){const back=S(w*.47,.26,.04,0,.66,-d*.32,accent);back.rotation.x=-.08;}
  else {for(const x of [-w*.36,w*.36])R([x,.43,-d*.33],[x,h-.02,-d*.33],.022,s.style==='self'?steel:bois);
   if(s.style==='bistrot'){path([[-w*.36,.49,-d*.33],[-w*.36,h-.04,-d*.33],[0,h-.02,-d*.33],[w*.36,h-.04,-d*.33],[w*.36,.49,-d*.33]],.023,bois);weave(w*.62,.29,0,.68,-d*.33);}
   else if(s.style==='self')B(w*.82,.23,.035,0,.71,-d*.33,accent);
   else for(const x of [-.14,0,.14])B(.05,.34,.025,x,.66,-d*.33,bois);
  }
 }
 else if(k==='style-bench'){
  feet(w*.87,d*.7,.25,s.style==='industriel'?dark:bois);B(w,.25,d,0,.285,0,bois);B(w-.04,.13,d-.035,0,.395,0,accent);B(w,.5,.13,0,.70,-d*.39,accent);
  if(['bistrot','pop'].includes(s.style))for(let x=-w*.42;x<w*.45;x+=.18){S(.012,.012,.008,x,.72,-d*.27,bois);B(.003,.40,.003,x,.71,-d*.28,bois);}
  if(s.style==='mer')for(let x=-w*.45;x<w*.48;x+=.08)B(.018,.40,.008,x,.7,-d*.27,cream);
 }
 else if(k==='style-buffet'||k==='console'){
  feet(w*.88,d*.72,.16,bois);B(w,h-.19,d,0,(h+.13)/2,0,bois);B(w+.02,.04,d+.02,0,h-.02,0,accent);
  for(const x of [-w/4,w/4]){B(w*.47,h*.60,.018,x,h*.5,d/2+.01,accent);handle(x,h*.7,d/2+.04,.14,s.style==='industriel'?dark:gold);}
  if(k==='console'){B(w*.92,.12,.02,0,h*.79,d/2+.02,bois);handle(0,h*.79,d/2+.05,.22);}
 }
 else if(k==='style-lamp'){
  const st=s.style;C(.035,.05,0,h-.025,0,accent);R([0,h-.04,0],[0,h*.38,0],.009,dark);
  if(['bistrot','pop'].includes(st)){S(w/2,h*.25,d/2,0,h*.27,0,s.finish?paint:st==='bistrot'?cream:accent);C(.03,.04,0,h*.51,0,gold);}
  else if(st==='mer'){for(let i=0;i<18;i++){const a=i*Math.PI/9;path([[Math.cos(a)*.1,h*.5,Math.sin(a)*.1],[Math.cos(a)*w*.45,h*.2,Math.sin(a)*d*.45],[Math.cos(a)*w*.4,.02,Math.sin(a)*d*.4]],.01,rotin);}ring(w*.4,.012,0,.02,0,rotin).rotation.x=Math.PI/2;}
  else {lathe([[.09,h*.55],[w*.27,h*.42],[w/2,.02],[w*.47,0],[w*.25,h*.40],[.08,h*.53]],s.finish?paint:st==='industriel'?dark:accent);C(w*.30,.012,0,.025,0,cream);}
 }
 else if(k==='pupitre'){B(w*.8,.045,d*.85,0,.0225,0,dark);B(w*.26,h*.80,d*.25,0,h*.4,0,wood);const q=B(w,.045,d,0,h*.95,0,paint);q.rotation.x=.22;B(w,.03,.025,0,h*.88,d*.48,wood);}
 else if(k==='portant'){for(const x of [-w*.46,w*.46]){B(.08,.05,d,x,.025,0,dark);R([x,.03,0],[x,h,0],.025,steel);}R([-w*.46,h,0],[w*.46,h,0],.025,steel);for(let i=0;i<6;i++){const x=-.4+i*.16;path([[x,h-.02,0],[x+.035,h-.09,0],[x,h-.14,0]],.006,steel);path([[x,h-.14,0],[x-.15,h-.25,0],[x+.15,h-.25,0],[x,h-.14,0]],.01,wood);}}
 else if(k==='accessible'){for(const x of [-w*.46,w*.46]){B(.075,.035,d*.8,x,.0175,0,dark);B(.055,h-.05,.055,x,(h-.05)/2,0,dark);}B(w,.045,d,0,h-.0225,0,paint);g.userData.degagementIndicatif={largeur:1.04,hauteur:.735};}
 else if(k==='rehausseur'){B(.4,.12,.38,0,.06,0,paint);B(.4,.15,.06,0,.175,-.16,paint);for(const x of [-.14,.14])B(.025,.012,.38,x,.13,0,dark);B(.14,.02,.025,0,.14,.12,dark);}
 else if(k==='grappe'){B(.5,.025,.3,0,h-.0125,0,dark);for(let i=0;i<5;i++){const x=(i%3-.8)*.21,z=(i%2-.5)*.24,y=.13+(i%3)*.17;R([x,h-.02,z],[x,y,z],.005,dark);S(.12,.12,.12,x,y,z,i%2?cream:paint);}}
 else if(k.startsWith('applique-')){C(.07,.025,0,h/2,-.08,paint).rotation.x=Math.PI/2;R([0,h/2,-.07],[0,h/2,.05],.014,gold);if(k==='applique-globe')S(.10,.12,.1,0,h/2,.1,cream);else {R([0,h/2,.05],[0,h*.85,.17],.012,steel);const q=C(.07,.13,0,h*.8,.2,paint,.035);q.rotation.x=.8;}}
 else if(k==='lampadaire-arc'){C(.2,.04,-w*.35,.02,0,dark);path([[-w*.35,.04,0],[-w*.35,h*.75,0],[-w*.18,h,0],[w*.35,h*.85,0]],.02,steel);lathe([[.05,0],[.22,-.16],[.21,-.18],[.04,-.01]],paint,w*.35,h*.85,0);S(.07,.04,.07,w*.35,h*.69,0,cream);}
 else if(k==='led'){C(w/2,h*.8,0,h*.4,0,paint);S(.015,h*.15,.012,0,h*.88,0,gold);}
 else if(k==='spots'){B(w,.025,.045,0,h-.0125,0,dark);for(const x of [-w*.36,0,w*.36]){R([x,h,0],[x,h*.62,0],.012,steel);const q=C(.065,h*.52,x,h*.40,.04,paint,.065);q.rotation.x=.45;const l=C(.054,.008,x,h*.18,.085,cream);l.rotation.x=.45;}}
 else if(k==='neon'){
  B(w,h,.025,0,h/2,0,dark);const letters={O:[[0,0],[0,1],[.6,1],[.6,0],[0,0]],U:[[0,1],[0,0],[.6,0],[.6,1]],V:[[0,1],[.3,0],[.6,1]],E:[[.6,1],[0,1],[0,0],[.6,0],null,[0,.5],[.5,.5]],R:[[0,0],[0,1],[.6,1],[.6,.5],[0,.5],null,[.25,.5],[.6,0]],T:[[0,1],[.6,1],null,[.3,1],[.3,0]]};
  [...'OUVERT'].forEach((ch,i)=>{const pts=letters[ch];for(let j=1;j<pts.length;j++)if(pts[j]&&pts[j-1])R([-w*.44+i*w*.15+pts[j-1][0]*w*.18,h*.16+pts[j-1][1]*h*.68,.026],[-w*.44+i*w*.15+pts[j][0]*w*.18,h*.16+pts[j][1]*h*.68,.026],.006,paint);});
 }
 else if(['ficus','fougere','bambou','mur-vegetal'].includes(k)){
  if(k==='mur-vegetal'){B(w,h,.05,0,h/2,-.04,paint);for(let i=0;i<70;i++){const x=-w*.46+(i%10)*w*.10,y=h*.04+Math.floor(i/10)*h*.15;const q=S(.08,.12,.02,x,y,.035+(i%3)*.025,green);q.rotation.z=i*2.399;}}
  else {lathe([[0,0],[w*.22,0],[w*.27,h*.2],[w*.24,h*.2],[w*.18,.03],[0,.03]],paint);C(w*.23,.015,0,h*.18,0,mat('#4b4230'));
   if(k==='bambou'){for(let i=0;i<6;i++){const x=-w*.38+i*w*.15,z=(i%2-.5)*d*.4;R([x,h*.15,z],[x,h,z],.015,green);for(let y=h*.3;y<h;y+=h*.12){C(.021,.012,x,y,z,gold);for(const t of [-1,1])leaf(x+t*.10,y+.05,z,.12);}}}
   else for(let i=0;i<(k==='ficus'?30:18);i++){const a=i*2.399,x=Math.cos(a)*w*.37,z=Math.sin(a)*d*.37,y=k==='ficus'?h*(.45+(i%6)*.09):h*(.6+(i%3)*.07);R([0,h*.18,0],[x,y,z],.007,k==='ficus'?wood:green);if(k==='ficus')leaf(x,y,z,.13);else for(let j=0;j<6;j++){const v=j/6;leaf(x*v,y*v+h*.25,z*v,.07);}}
  }
 }
 else if(k.startsWith('miroir-')){const sh=new T.Shape();if(k==='miroir-rond')sh.absarc(0,h/2,w/2,0,Math.PI*2,false);else{sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h-w/2);sh.absarc(0,h-w/2,w/2,0,Math.PI,false);sh.lineTo(-w/2,0);}mesh(new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),paint);const m=mesh(new T.ShapeGeometry(sh),mat('#b2cacc',.9,.12));m.scale.set(.93,.95,1);m.position.set(0,h*.025,.038);}
 else if(k==='livres'){B(w,.025,d,0,.015,0,paint);for(const x of [-w*.4,w*.4]){B(.025,.3,.025,x,.15,-d*.35);R([x,.02,d*.3],[x,.25,-d*.35],.012,steel);}for(let i=0;i<11;i++){const hh=.18+(i%4)*.035;B(.035,hh,.15,-w*.42+i*.065,.03+hh/2,0,mat(['#b45545','#62898c','#d7ad58'][i%3]));B(.025,.006,.003,-w*.42+i*.065,.07,.078,cream);}for(const x of [.3,.43]){C(.04,.18,x,.115,0,glass);C(.043,.02,x,.215,0,wood);}}
 else if(['ardoise','cadre','papier-rayures','papier-motifs'].includes(k)){
  B(w,h,.025,0,h/2,0,paint);B(w-.035,h-.035,.012,0,h/2,.02,k==='ardoise'?dark:cream);
  if(k==='cadre'){
   if(s.motif==='plat'){const q=group('plat-en-relief',0,h/2,.045);q.rotation.x=Math.PI/2;plate(0,0,0,Math.min(w,h)*.32,cream,q);for(let i=0;i<5;i++)S(.035,.008,.025,Math.cos(i)*w*.15,.03,Math.sin(i)*h*.13,i%2?green:gold,q);}
   else if(s.motif==='paysage'){for(let i=0;i<4;i++){const sh=new T.Shape([new T.Vector2(-w*.4,0),new T.Vector2(w*.4,0),new T.Vector2(w*(i%2?.15:-.18),h*.25)]);const q=mesh(new T.ExtrudeGeometry(sh,{depth:.004,bevelEnabled:false}),mat(['#678b8c','#adbd9c','#d7ad58','#b45545'][i]));q.position.set(0,h*.2+i*h*.1,.031+i*.003);}}
   else for(let i=0;i<3;i++){const x=(i-1)*w*.23,y=h*(.35+(i%2)*.25);S(w*.10,s.motif==='fruits'?h*.12:h*.22,.009,x,y,.04,s.motif==='fruits'?red:gold);R([x,y+h*.08,.05],[x+.02,y+h*.17,.05],.006,green);leaf(x+.03,y+h*.15,.05,.04);}
  }else if(k==='papier-rayures')for(let x=-w*.44;x<w/2;x+=.15)B(.06,h-.035,.005,x,h/2,.031,paint);
  else if(k==='papier-motifs')for(let i=0;i<24;i++){const q=B(.11,.11,.005,-w*.35+(i%4)*w*.23,.12+Math.floor(i/4)*h*.17,.031,paint);q.rotation.z=Math.PI/4;}
 }
 else if(k==='voilage'){R([-w/2,h-.012,0],[w/2,h-.012,0],.012,steel);const mt=s.finish?paint:mat('#deddd2');for(let i=0;i<22;i++)C(.023,h-.045,-w*.47+i*w*.045,(h-.045)/2,Math.sin(i)*.02,mt,.023);}
 else if(k==='paravent'){for(let i=0;i<3;i++){const p=group('panneau-'+i,(i-1)*.48,0,(i%2)*.12);p.rotation.y=(i%2?.25:-.25);B(.46,h,.035,0,h/2,0,wood,p);B(.40,h-.10,.025,0,h/2,.025,paint,p);}}
 else if(k==='tapis-coureur'){B(w,h,d,0,h/2,0,paint);for(let z=-d*.43;z<d*.45;z+=.2)B(w*.88,.001,.055,0,h+.0005,z,cream);}
 else if(k==='coussins'){for(let i=0;i<3;i++){const p=S(.19,.17,.07,-.32+i*.32,.17,0,i%2?paint:cream);p.rotation.z=(i-1)*.15;S(.008,.008,.006,-.32+i*.32,.17,.072,gold);}}
 else if(k==='vase-fleurs')flowers(0,0,0,.48);
 else if(k==='corbeille-fruits'){lathe([[0,0],[.12,0],[.2,.09],[.19,.1],[.11,.02],[0,.02]],wood);for(let i=0;i<9;i++){const a=i*2.399;S(.045,.044,.045,Math.cos(a)*.12,.1+(i%3)*.022,Math.sin(a)*.08,i%2?red:gold);}}
 else if(k==='aquarium'){B(w,.06,d,0,.03,0,dark);B(w,.06,d,0,h-.03,0,dark);for(const x of [-w/2,w/2])B(.012,h,d,x,h/2,0,glass);B(w,h,.012,0,h/2,d/2,glass);B(w,h,.015,0,h/2,-d/2,mat('#5b98a1'));for(let i=0;i<7;i++){const x=-w*.4+i*w*.13,y=h*(.3+(i%3)*.2);S(.055,.025,.014,x,y,0,i%2?gold:red);const sh=new T.Shape([new T.Vector2(0,0),new T.Vector2(-.04,.025),new T.Vector2(-.04,-.025)]);const f=mesh(new T.ExtrudeGeometry(sh,{depth:.01,bevelEnabled:false}),gold);f.position.set(x-.04,y,0);}for(let i=0;i<8;i++)R([-w*.4+i*w*.1,.07,-d*.3],[-w*.4+i*w*.1,h*.4,-d*.3],.008,green);}
 else if(k==='fontaine'){C(.24,.09,0,.045,0,dark);C(.09,.65,0,.4,0,paint);for(let i=0;i<3;i++){const r=.25-i*.065;lathe([[0,0],[r*.65,0],[r,.06],[r*.9,.07],[r*.55,.02],[0,.02]],cream,0,.15+i*.3,0);}R([0,.25,0],[0,.9,0],.012,mat('#8eb4bd'));}
 else if(k==='cheminee'){for(const x of [-w*.4,w*.4])B(w*.16,h,.3,x,h/2,0,cream);B(w,.15,d,0,h-.075,0,paint);B(w,.06,d,0,.03,0,cream);B(w*.65,h*.68,.03,0,h*.38,-d*.3,dark);for(const z of [-.04,.06])R([-w*.22,.15,z],[w*.22,.15,z],.055,wood);}
 else if(k==='sculpture'){B(w,.1,d,0,.05,0,dark);R([0,.1,0],[0,.6,0],.025,steel);for(let i=0;i<3;i++){const q=ring(.2,.035,0,.55+i*.24,0,i%2?gold:paint);q.rotation.y=i*.7;}}
 else if(k==='trophees'){B(w,h,.025,0,h/2,-d/2,wood);for(const x of [-w/2,w/2])B(.025,h,d,x,h/2,0,wood);for(const y of [.025,h-.025])B(w,.05,d,0,y,0,wood);B(w-.07,h-.12,.015,0,h/2,d/2+.012,glass);for(const y of [.15,.65,1.15]){B(w-.06,.02,d*.9,0,y,0,cream);if(y<1){for(const x of [-w*.26,w*.24]){C(.08,.025,x,y+.02,0,dark);C(.018,.15,x,y+.10,0,gold);lathe([[.015,0],[.08,.12],[.07,.15],[.06,.14],[.04,.04],[.01,.01]],gold,x,y+.16,0);for(const sign of [-1,1])path([[x+sign*.055,y+.28,0],[x+sign*.11,y+.30,0],[x+sign*.10,y+.19,0],[x+sign*.04,y+.18,0]],.009,gold);}}else for(const x of [-.22,.22]){B(.27,.30,.025,x,y+.19,0,dark);B(.23,.26,.008,x,y+.19,.018,cream);}}}
 else if(k==='assiette'){
  plate(0,0,0,.135,s.style==='bistrot'?cream:accent);const r=ring(.12,.004,0,.024,0,s.style==='bistrot'?accent:cream);r.rotation.x=Math.PI/2;
 }
 else if(k==='couvert'){B(.46,.004,.34,0,.002,0,paint);plate(0,.005,0);cup(.17,.005,-.1);B(.08,.006,.17,-.16,.009,0,cream);for(const x of [-.205,.18]){R([x,.013,-.03],[x,.013,.1],.005,steel);if(x<0)for(let j=0;j<4;j++)B(.003,.004,.045,x-.012+j*.008,.013,-.05,steel);else B(.012,.007,.08,x,.013,-.05,steel);}}
 else if(k==='tasse-set'){plate(0,0,0,.075);lathe([[0,0],[.03,0],[.04,.07],[.034,.07],[.024,.007],[0,.007]],paint,0,.015,0);const r=ring(.025,.006,.045,.055,0,paint);r.rotation.y=Math.PI/2;}
 else if(k==='theiere'){lathe([[0,0],[.04,0],[.085,.06],[.065,.13],[.035,.15],[0,.15]],paint);C(.05,.015,0,.155,0,cream);S(.012,.016,.012,0,.175,0,wood);path([[.065,.10,0],[.10,.10,0],[.14,.16,0]],.018,paint);path([[-.06,.13,0],[-.12,.13,0],[-.12,.04,0],[-.065,.04,0]],.012,paint);}
 else if(k==='piston'){C(.06,.018,0,.009,0,steel);cup(0,.02,0,.18);C(.06,.015,0,.2,0,steel);R([0,.02,0],[0,.23,0],.004,steel);C(.02,.015,0,.235,0,dark);path([[.05,.17,0],[.1,.17,0],[.1,.05,0],[.05,.05,0]],.012,dark);}
 else if(k==='verre-tulipe'){lathe([[0,0],[.033,0],[.033,.008],[.005,.014],[.005,.06],[.035,.08],[.041,.12],[.026,.17],[.022,.17],[.035,.12],[.03,.085],[0,.072]],glass);}
 else if(k==='verre-haut')cup(0,0,0,.16);
 else if(k==='sel-poivre'){for(const x of [-.045,.045]){lathe([[0,0],[.026,0],[.029,.05],[.02,.08],[0,.08]],x<0?cream:wood,x,0,0);C(.025,.018,x,.089,0,steel);for(let i=0;i<3;i++)S(.002,.001,.002,x-.009+i*.009,.10,0,dark);}}
 else if(k==='huilier'){B(.20,.015,.12,0,.0075,0,wood);bottle(-.05,.015,0);bottle(.05,.015,0,mat('#8d563a'));R([0,.02,0],[0,.25,0],.007,steel);ring(.02,.006,0,.26,0,steel);}
 else if(k==='porte-serviettes'){B(.16,.015,.06,0,.0075,0,wood);for(const z of [-.022,.022])B(.13,.11,.012,0,.065,z,paint);for(let i=0;i<6;i++)B(.12,.12,.002,0,.075,-.012+i*.004,cream);}
 else if(k==='plateau-fromage'){C(.16,.018,0,.009,0,wood);C(.06,.04,-.035,.039,0,gold);B(.07,.05,.07,.07,.043,0,cream);lathe([[.15,0],[.15,.02],[.13,.12],[.06,.16],[0,.17]],glass,0,.018,0);S(.015,.015,.015,0,.20,0,dark);}
 else if(k==='gateaux-etages'){R([0,.015,0],[0,.44,0],.009,steel);for(let i=0;i<3;i++){const r=.16-i*.035,y=.02+i*.15;C(r,.012,0,y,0,cream);for(let j=0;j<5;j++){const a=j*Math.PI*.4;C(.025,.035,Math.cos(a)*r*.65,y+.025,Math.sin(a)*r*.65,gold);S(.015,.007,.015,Math.cos(a)*r*.65,y+.045,Math.sin(a)*r*.65,red);}}ring(.025,.007,0,.45,0,gold);}
 else if(k==='numero-table'){B(.1,.015,.06,0,.0075,0,wood);R([0,.015,0],[0,.13,0],.006,steel);B(.075,.075,.008,0,.13,0,paint);R([0,.10,.009],[0,.155,.009],.004,cream);}
 else if(k==='plateaux'){for(let i=0;i<7;i++){B(.53,.008,.38,0,.005+i*.014,0,paint);for(const z of [-.18,.18])B(.53,.012,.01,0,.013+i*.014,z,paint);}}
 else return false;
 return true;
}
