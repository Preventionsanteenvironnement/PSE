import {creerMain} from '../bibliotheque-vestiaire/mains.mjs';
import {T,mat,tissu,box,ell,cyl,rod,path,loft,part,fusionner,DARK,WHITE,NAVY,YELLOW,GREEN} from './volumes.mjs';
import {FINISH} from '../restaurant2/volumes.mjs';
export function ameliorerAdulte(p,o,poste='client'){
 const r=p.userData.rig,skin=mat(o.skin),shadow=mat(new T.Color(o.skin).multiplyScalar(.69).getStyle()),hair=mat(o.hair),cream=WHITE;
 // A full, mature face, smaller eyes and modelled jaw, inspired by our E1 chef.
 r.head.clear();const h=r.head;
 loft(h,[[0,.035,.038,0,.008],[.014,.053,.057,0,.009],[.039,.070,.068,0,.005],[.084,.079,.077,0,.002],[.129,.083,.080,0,-.002],[.174,.081,.079,0,-.005],[.216,.071,.069,0,-.009],[.243,.049,.048,0,-.009],[.254,.006,.006,0,-.009]],skin,32);
 for(const s of [-1,1]){
  ell(h,.017,.032,.021,s*.079,.117,-.006,skin);ell(h,.006,.018,.011,s*.09,.118,.008,shadow);
  ell(h,.022,.010,.006,s*.032,.142,.071,shadow);ell(h,.018,.007,.006,s*.032,.142,.075,mat('#ddd8cb'));
  ell(h,.007,.0065,.003,s*.030,.142,.080,mat('#534332'));ell(h,.0035,.004,.0018,s*.030,.142,.083,DARK);
  ell(h,.0016,.0016,.0008,s*.030-.002,.144,.085,WHITE);
  path(h,[[s*.014,.146,.077],[s*.031,.151,.078],[s*.050,.146,.068]],.0018,shadow);
  path(h,[[s*.013,.167,.074],[s*.032,.172,.074],[s*.052,.165,.065]],.0033,hair);
  if(o.age==='age')for(const y of [.178,.187])path(h,[[s*.01,y,.078],[s*.035,y+.002,.075],[s*.055,y,.063]],.001,shadow);
 }
 ell(h,.013,.031,.013,0,.122,.078,skin);ell(h,.016,.012,.020,0,.106,.087,skin);
 for(const s of [-1,1])ell(h,.0035,.0022,.002,s*.01,.098,.089,shadow);
 path(h,[[-.023,.072,.071],[-.011,.074,.077],[0,.072,.080],[.011,.074,.077],[.023,.072,.071]],.0024,mat('#85564e'));
 ell(h,.026,.008,.005,0,.061,.070,skin);
 const food=['chef','second','commis','collectivite','patissier','self','restauration','apprenti'].includes(poste)||o.tenue==='cuisine';
 const covered=food||poste==='plongeur';
 if(!covered){
  if(o.hairStyle!=='chauve'){
   const cap=ell(h,.083,.075,.080,0,.194,-.014,hair);cap.name='cheveux';
   if(o.hairStyle==='frise')for(let i=0;i<24;i++){const a=i*2.399;ell(h,.019,.019,.019,Math.sin(a)*.075,.20+(i%3)*.016,Math.cos(a)*.067-.012,hair);}
   if(['attache','long-attache','attaché','long attaché'].includes(o.hairStyle))ell(h,.038,o.hairStyle==='long-attache'?.105:.045,.034,0,.12,-.095,hair);
  }
 }
 if(o.barbe){ell(h,.061,.027,.02,0,.034,.060,hair);path(h,[[-.03,.084,.085],[0,.088,.096],[.03,.084,.085]],.006,hair);}
 if(o.lunettes)for(const s of [-1,1]){const ring=new T.Mesh(new T.TorusGeometry(.025,.002,6,24),DARK);ring.scale.y=.7;ring.position.set(s*.032,.142,.09);h.add(ring);rod(h,[-.008,.142,.09],[.008,.142,.09],.002,DARK);rod(h,[s*.058,.142,.09],[s*.082,.14,-.01],.002,DARK);}
 if(covered){
  const toque=o.toque||['chef','second','patissier'].includes(poste);
  loft(h,[[.207,.083,.080],[.243,.083,.079]],WHITE,28);
  if(toque){loft(h,[[.24,.083,.079],[.29,.097,.088],[.36,.102,.092],[.40,.075,.070],[.42,.004,.004]],WHITE,32,.03);for(let i=0;i<12;i++){const a=i*Math.PI/6;path(h,[[Math.sin(a)*.083,.245,Math.cos(a)*.079],[Math.sin(a)*.099,.33,Math.cos(a)*.09],[Math.sin(a)*.075,.397,Math.cos(a)*.07]],.0015,mat('#d6d9d4'));}}
  else {loft(h,[[.19,.087,.085],[.235,.096,.089],[.275,.067,.067],[.285,.003,.003]],WHITE,28,.025);for(let i=0;i<10;i++){const a=i*Math.PI/5;path(h,[[Math.sin(a)*.087,.195,Math.cos(a)*.085],[Math.sin(a)*.093,.23,Math.cos(a)*.088],[0,.285,0]],.001,mat('#cdd3cd'));}}
 }
 fusionner(h);
 // Replace the spherical trunk and cylindrical limbs with tailored sections.
 for(const x of [...r.body.children])if(x.isMesh||x.userData.equipmentId==='epi-veste')r.body.remove(x);
 let color=o.tenue==='cuisine'?'#f4f2e9':FINISH[o.finish];
 if(['maintenance','froid','pompier','livreur'].includes(poste))color='#273e52';
 if(['maitre-hotel','chef-rang','serveur'].includes(poste))color='#f4f2e9';
 if(poste==='medecin')color='#eeeeea';
 const cloth=tissu(color),pants=tissu(['pompier','maintenance','froid','livreur'].includes(poste)?'#263a4d':'#344047');
 loft(r.body,[[-.07,.166,.11],[.01,.176,.113],[.16,.158,.112],[.30,.18,.115],[.42,.199,.11],[.49,.15,.089],[.515,.058,.052]],cloth,32,.003);
 rod(r.body,[0,.47,0],[0,.60,0],.047,skin);
 loft(r.body,[[.49,.063,.06],[.535,.062,.057]],cloth,24);
 if(o.tenue==='cuisine')for(let i=0;i<4;i++)for(const s of [-1,1])ell(r.body,.007,.007,.004,s*.09,.41-i*.066,.117,NAVY);
 else {for(let i=0;i<5;i++)ell(r.body,.004,.004,.003,0,.43-i*.07,.117,DARK);box(r.body,.07,.07,.007,-.1,.30,.121,cloth);}
 for(const a of r.arms){for(const x of [...a.shoulder.children])if(x.isMesh)a.shoulder.remove(x);for(const x of [...a.elbow.children])if(x.isMesh)a.elbow.remove(x);
  loft(a.shoulder,[[-.24,.046,.048],[-.19,.052,.054],[-.06,.062,.066],[0,.060,.060],[.04,.025,.025]],cloth,20,.008);
  loft(a.elbow,[[-.235,.033,.036],[-.21,.041,.045],[-.06,.046,.050],[0,.046,.048]],cloth,20,.008);
  loft(a.elbow,[[-.235,.034,.037],[-.205,.041,.045]],WHITE,20);
 }
 for(const l of r.legs){for(const x of [...l.hip.children])if(x.isMesh)l.hip.remove(x);for(const x of [...l.knee.children])if(x.isMesh)l.knee.remove(x);
  loft(l.hip,[[-.39,.064,.071],[-.30,.071,.077],[-.15,.079,.091],[0,.083,.095]],pants,20,.01);
  loft(l.knee,[[-.42,.057,.063],[-.35,.061,.066],[-.13,.066,.071],[0,.064,.071]],pants,20,.01);
  path(l.knee,[[0,-.04,.072],[0,-.2,.068],[0,-.36,.064]],.0015,NAVY);
 }
 if(['serveur','chef-rang','maitre-hotel','barman'].includes(poste)){
  const vest=part(r.body,'gilet-service');for(const s of [-1,1]){box(vest,.11,.32,.022,s*.10,.24,.125,NAVY);rod(vest,[s*.04,.44,.126],[s*.10,.32,.14],.016,NAVY);}box(r.body,.05,.024,.014,0,.47,.12,DARK);
 }
 const extras=part(p,'equipements-poste');
 if(o.tenue==='plonge')for(const a of r.arms){a.hand.clear();const bare=creerMain({skin:o.skin,nailsShort:true,jewelry:false,nailPolish:false});bare.position.y=-.065;a.hand.add(bare);}
 if(o.tenue==='plonge'||['entretien','plongeur'].includes(poste)){
  for(const a of r.arms){const g=part(a.hand,'gant-long-poste');ell(g,.045,.080,.027,0,-.04,.01,mat('#398d91'));loft(g,[[.04,.043,.039],[.16,.05,.045]],mat('#398d91'),18);for(let j=0;j<4;j++)rod(g,[-.025+j*.016,-.06,.01],[-.025+j*.016,-.12,.025],.009,mat('#398d91'));}
  if(poste==='entretien')for(const s of [-1,1]){const lens=ell(h,.029,.018,.004,s*.032,.142,.092,mat('#aed3d7'));lens.name='lunettes-protection';}
 }
 if(['maintenance','froid'].includes(poste)){box(r.body,.34,.05,.24,0,.02,0,DARK);for(const l of r.legs)box(l.hip,.12,.12,.035,0,-.31,.07,DARK);if(poste==='froid'){box(r.body,.12,.36,.025,-.11,.24,.13,NAVY);box(r.body,.12,.36,.025,.11,.24,.13,NAVY);}}
 if(poste==='livreur'){for(const s of [-1,1])box(r.body,.06,.40,.03,s*.11,.25,.13,YELLOW);box(r.body,.33,.045,.25,0,.11,0,YELLOW);}
 if(poste==='ddpp'){box(r.body,.055,.075,.012,-.11,.34,.14,WHITE);box(r.body,.035,.01,.004,-.11,.35,.148,NAVY);}
 if(poste==='sst'){const band=cyl(r.arms[0].shoulder,.064,.085,0,-.09,0,GREEN);band.name='brassard-sst';box(r.arms[0].shoulder,.038,.012,.008,0,-.09,.064,WHITE);box(r.arms[0].shoulder,.012,.038,.008,0,-.09,.064,WHITE);}
 if(poste==='medecin'){for(const side of [-1,1])box(r.body,.15,.35,.04,side*.09,-.18,.10,cloth);for(const s of [-1,1])path(r.body,[[s*.04,.49,.11],[s*.09,.30,.139],[0,.19,.15]],.006,DARK);ell(r.body,.025,.025,.006,0,.19,.157,mat('#b9c9cc',.7));box(r.body,.065,.09,.009,-.11,.30,.138,WHITE);}
 if(poste==='pompier'){
  ell(h,.11,.09,.11,0,.235,-.01,mat('#b9a47a',.6));box(h,.25,.018,.24,0,.214,-.01,mat('#b9a47a',.6));
  for(const y of [.15,.28])box(r.body,.36,.025,.245,0,y,0,YELLOW);
  for(const a of r.arms){cyl(a.elbow,.047,.03,0,-.11,0,YELLOW);}
  for(const l of r.legs){cyl(l.knee,.067,.03,0,-.25,0,YELLOW);box(l.foot,.15,.18,.24,0,-.02,.04,DARK);}
  const breathing=part(r.body,'ARI-dorsal',0,.28,-.16);cyl(breathing,.055,.34,0,0,0,YELLOW);box(breathing,.22,.38,.04,0,0,.04,DARK);
 }
 // Fixed subparts are batched individually; joints and hand attachments survive.
 for(const x of [r.body,...r.arms.flatMap(a=>[a.shoulder,a.elbow]),...r.legs.flatMap(l=>[l.hip,l.knee])]){
  const fixed=part(x,'volume-fixe');for(const n of [...x.children])if(n.isMesh){x.remove(n);fixed.add(n);}fusionner(fixed);
 }
 p.userData.apparence='Rig2 amélioré : volumes E1 articulés, visage adulte, tissu procédural';
 p.userData.poste=poste;p.userData.equipementsPoste=extras;
 return p;
}
