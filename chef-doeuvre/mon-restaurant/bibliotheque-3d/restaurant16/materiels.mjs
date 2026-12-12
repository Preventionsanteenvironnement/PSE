import * as T from 'three';
import {atelier,fusionner,centrer,k01} from '../restaurant14/commun.mjs';
import {panneauTexte} from '../restaurant15/textes.mjs';
import {creerSignal} from './signalisation.mjs';
import {NUMEROS_URGENCE as NU} from './affichage.mjs';
export function creerMateriel16(s){
 const A=atelier(),{g,box:B,cyl:C,rod:R,ring:Q,ball:S,mesh:M,mat}=A,[w,h,d]=s.dimensionsConception;
 const steel='#B5C2C5',dark='#263334',white='#F1F4EF',green='#008F4C',red='#C1121C',yellow='#F9A800';let ouvrir,flash;
 const text=(lignes,W=w*.86,H=h*.45,y=h*.5,z=d/2+.003)=>panneauTexte(g,{w:W,h:H,y,z,fond:white,encre:dark,lignes});
 const wheel=(x,z)=>{const a=C(.045,.035,x,.052,z,dark);a.rotation.z=Math.PI/2;B(.035,.06,.035,x,.09,z,steel);};
 const cross=(parent,x,y,z,k=.12)=>{const a=atelier();a.box(k,.035,.005,x,y,z,green);a.box(.035,k,.005,x,y,z,green);parent.add(a.g);};
 const cup=(radius,y)=>M(new T.LatheGeometry([[0,0],[radius*.8,0],[radius,.07],[radius,.08],[radius*.86,.075],[radius*.70,.012],[0,.012]].map(p=>new T.Vector2(...p)),20),mat(steel),0,y,0);
 const sign=(sym,grp,width,y,z)=>{const a=creerSignal({symbole:sym,groupe:grp},{largeur:width});a.position.set(0,y,z);g.add(a);return a;};
 if(s.kind==='signal'){const a=creerSignal(s,{largeur:w});a.position.y=s.groupe==='avertissement'?w*.433:w/2;g.add(a);}
 else if(s.kind==='stand'){C(.20,.025,0,.0125,0,dark);R([0,.025,0],[0,1.10,0],.022,steel);B(.32,.32,.018,0,1.14,0,white);sign(s.signal?.symbole||'danger',s.signal?.groupe||'avertissement',.27,1.14,.013);}
 else if(s.kind==='cone'){B(w,.025,d,0,.0125,0,yellow);C(.13,h-.025,0,(h+.025)/2,0,yellow,.04);for(const z of [-.135,.135]){const a=sign('glissant','avertissement',.18,.27,z);if(z<0)a.rotation.y=Math.PI;}C(.025,.025,0,h,0,dark);}
 else if(s.kind==='chain'){for(const x of [-.65,.65]){C(.15,.025,x,.0125,0,dark);C(.025,.95,x,.50,0,red);C(.03,.04,x,.98,0,white);}for(let i=0;i<32;i++){const x=-.65+i*1.30/31,y=.88-.18*(1-(x/.65)**2),a=Q(.024,.005,x,y,0,i%2?white:red);a.scale.x=1.5;if(i%2)a.rotation.y=Math.PI/2;}}
 else if(s.kind==='powder'){C(.087,.45,0,.235,0,red);S(.087,.04,.087,0,.475,0,red);C(.018,.04,0,.515,0,steel);B(.13,.018,.035,0,.55,0,dark);R([-.04,.57,0],[.08,.56,0],.006,steel);R([.04,.52,0],[.13,.45,0],.009,dark);R([.13,.45,0],[.13,.12,0],.009,dark);C(.021,.055,.13,.09,0,steel);const gauge=C(.022,.012,-.04,.52,.025,white);gauge.rotation.x=Math.PI/2;R([-.04,.52,.035],[-.027,.529,.035],.002,dark);text(['Poudre ABC'],.13,.16,.29,.089);}
 else if(s.kind==='extstand'){B(w,.025,d,0,.0125,0,dark);B(.04,.84,.035,0,.44,-.10,steel);B(.28,.22,.025,0,.79,-.08,white);sign('extincteur','incendie',.20,.79,-.061);for(const x of [-.10,.10])B(.02,.05,.20,x,.06,0,dark);}
 else if(s.kind==='ria'){B(.60,.66,.05,0,.36,-.09,red);for(const y of [.13,.60]){const a=Q(.24,.012,0,.36,y===.13?-.03:.09,red);}for(let i=0;i<7;i++)Q(.08+i*.022,.010,0,.36,.065,dark);R([0,.36,.08],[.25,.18,.08],.012,dark);R([.25,.18,.08],[.22,.04,.08],.015,steel);C(.025,.08,-.24,.10,.08,steel);}
 else if(s.kind==='siren'){B(w,h*.60,d,0,h*.30,0,red);for(let i=0;i<7;i++)B(w*.7,.008,.003,0,.035+i*.016,d/2+.003,dark);C(.065,.10,0,.23,0,mat('#F2EADA',{emissive:'#F2EADA',emissiveIntensity:0}));const a=S(.065,.026,.065,0,.285,0,mat('#F2EADA',{emissive:'#F2EADA',emissiveIntensity:0}));flash=(on)=>{a.material.emissiveIntensity=on?.8:0;};}
 else if(s.kind==='gasstop'){B(w,h,d*.64,0,h/2,0,yellow);const a=C(.046,.05,0,h*.52,d*.5,red);a.rotation.x=Math.PI/2;text(['GAZ'],w*.75,.04,.035,d*.33+.003);}
 else if(s.kind==='stretcher'){for(const x of [-.28,.28])R([x,.07,-1.05],[x,.07,1.05],.016,steel);B(.52,.018,1.72,0,.07,0,'#2B897E');for(const z of [-.42,.42]){B(.57,.008,.045,0,.085,z,dark);B(.055,.016,.06,0,.094,z,steel);}for(const x of [-.22,.22])for(const z of [-.68,.68])B(.025,.045,.045,x,.025,z,steel);}
 else if(s.kind==='blanket'){B(w,h,d,0,h/2,0,'#C9AE63');for(let i=0;i<6;i++)B(w*.96,.001,d*.12,0,h+.001,-d*.40+i*d*.16,i%2?'#E2C983':'#ACA484');}
 else if(s.kind==='register'){B(w,.015,d,0,.008,0,green);for(const x of [-.10,.10])B(.19,.012,.27,x,.022,0,white);for(let i=0;i<8;i++)for(const x of [-.10,.10])B(.16,.001,.001,x,.029,-.10+i*.028,'#ADB7B2');}
 else if(s.kind==='numbers'){B(w,h,.018,0,h/2,0,white);const raw=atob(NU.rle),data=new Uint8Array(NU.w*NU.h*4);let off=0;for(let i=0;i<raw.length;i+=4)for(let n=0;n<raw.charCodeAt(i);n++){data.set([raw.charCodeAt(i+1),raw.charCodeAt(i+2),raw.charCodeAt(i+3),255],off);off+=4;}const t=new T.DataTexture(data,NU.w,NU.h);t.flipY=true;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;M(new T.PlaneGeometry(w*.96,h*.96),new T.MeshBasicMaterial({map:t,toneMapped:false}),0,h/2,.010);}
 else if(s.kind==='eyewash'||s.kind==='shower'){
  C(.18,.025,0,.0125,0,steel);R([0,.025,0],[0,.93,0],.022,steel);cup(.20,.94);for(const x of [-.10,.10]){R([0,.96,0],[x,1.04,0],.014,steel);S(.025,.02,.025,x,1.05,0,green);}R([.15,.85,0],[.27,.85,.07],.01,steel);B(.12,.06,.012,.28,.85,.07,green);
  if(s.kind==='shower'){R([-.22,0,-.18],[-.22,2.25,-.18],.027,steel);R([-.22,2.25,-.18],[.15,2.25,.24],.027,steel);C(.14,.07,.15,2.18,.24,yellow,.075);R([.05,2.18,.16],[.05,1.40,.16],.008,steel);Q(.07,.008,.05,1.33,.16,yellow);B(.32,.32,.02,-.22,1.70,-.16,green);const a=sign('douche','secours',.29,1.70,-.14);a.position.x=-.22;}
 }
 else if(s.kind==='fatigue'){const shape=new T.Shape([new T.Vector2(-w/2,-d/2),new T.Vector2(w/2,-d/2),new T.Vector2(w/2,d/2),new T.Vector2(-w/2,d/2)]);const a=M(new T.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelSize:.006,bevelThickness:.003,bevelSegments:1}),mat(dark));a.rotation.x=-Math.PI/2;for(let i=0;i<10;i++)for(let j=0;j<7;j++)C(.011,.002,-.39+i*.085,.016,-.25+j*.081,'#485758');}
 else if(s.kind==='step'){for(let i=0;i<2;i++){const y=.23*(i+1),z=.12-i*.24;B(w,.035,.24,0,y,z,steel);for(let j=0;j<5;j++)B(w*.9,.003,.008,0,y+.020,z-.08+j*.04,dark);}for(const x of [-.21,.21])for(const z of [-.22,.22])R([x,.02,z],[x,.44,-.12],.018,steel);}
 else if(s.kind==='riser'){B(w,.035,d,0,h-.0175,0,steel);for(const x of [-w*.42,w*.42])for(const z of [-d*.4,d*.4]){R([x,.02,z],[x,h-.035,z],.018,steel);C(.024,.015,x,.01,z,dark);}}
 else if(s.kind==='lift'){for(const x of [-.35,.35])for(const z of [-.19,.19])wheel(x,z);B(.80,.035,.44,0,.13,0,red);B(.90,.045,.52,0,.72,0,steel);for(const z of [-.15,.15]){R([-.32,.15,z],[.32,.68,z],.022,red);R([.32,.15,z],[-.32,.68,z],.022,red);C(.035,.02,0,.41,z,steel).rotation.x=Math.PI/2;}for(const z of [-.20,.20])R([-.40,.15,z],[-.40,1.0,z],.017,red);R([-.40,1.0,-.20],[-.40,1.0,.20],.017,dark);}
 else if(s.kind==='ppe'){B(w,.04,d,0,.02,0,steel);B(w,h,.022,0,h/2,-d/2,steel);for(const x of [-w/2,w/2])B(.025,h,d,x,h/2,0,steel);for(const y of [.55,1.0,1.4,h-.015])B(w,.025,d,0,y,0,white);const doors=[];for(const x of [-w/2,w/2]){const p=new T.Group();p.position.set(x,0,d/2);const a=atelier();a.box(w/2-.012,h-.06,.02,x<0?w/4:-w/4,h/2,0,'#C7D3CF');a.box(.015,.13,.025,x<0?w/2-.07:-w/2+.07,1.0,.025,dark);p.add(fusionner(a.g));g.add(p);doors.push(p);}ouvrir=k=>doors.forEach((p,i)=>p.rotation.y=(i===0?-1:1)*k*1.5);}
 else if(s.kind==='ears'){const a=M(new T.TorusGeometry(.074,.009,6,20,Math.PI),mat(dark));a.position.y=.16;for(const x of [-.075,.075])S(.026,.055,.035,x,.12,0,red);}
 else if(s.kind==='mask'){S(.065,.045,.04,0,.055,0,white);for(const x of [-.035,0,.035])R([x,.03,.035],[x,.075,.035],.002,'#BBC6C3');const a=Q(.065,.003,0,.055,-.035,dark);a.scale.y=.7;}
 else if(s.kind==='cover'){for(const x of [-w/2,w/2])B(.006,h,d,x,h/2,0,white);B(w,.008,d,0,h,0,white);B(w,h,.006,0,h/2,d/2,mat('#CADBE0',{transparent:true,opacity:.22,depthWrite:false}));}
 else if(s.kind==='key'){B(.04,.004,.014,0,.003,0,steel);B(.008,.015,.014,.025,.009,0,steel);Q(.008,.002,-.019,.008,0,dark);}
 else if(s.kind==='seal'){Q(.020,.002,0,.021,0,green);B(.022,.013,.004,.02,.013,.002,green);}
 else if(s.kind==='tag'){B(w,h,d,0,h/2,0,white);for(let i=0;i<5;i++)B(w*.8,.001,.001,0,h*.2+i*h*.13,d/2+.001,'#98A5A1');}
 else if(s.kind==='bottles'){B(w,h,.02,0,h/2,-.04,green);B(w,.025,d,0,.015,0,green);for(const x of [-.07,.07]){C(.043,.20,x,.13,0,white);C(.029,.05,x,.255,0,green);cross(g,x,.14,.044,.055);}}
 else if(s.kind==='dressing'){B(w,h,d,0,h/2,0,green);B(w*.85,h*.55,.008,0,h*.60,d/2,white);for(let i=0;i<4;i++){B(.04,.08,.008,-.075+i*.05,.03,d/2+.01,'#D6C5AA');}}
 else if(s.kind==='bag'){B(w,h*.85,d,0,h*.425,0,red);for(const x of [-.11,.11])R([x,h*.80,0],[x,h+.01,0],.012,dark);R([-.11,h+.01,0],[.11,h+.01,0],.012,dark);cross(g,0,h*.40,d/2+.004,.14);}
 else if(s.kind==='earplugs'){B(w,.30,.02,0,.22,-.045,white);C(.065,.20,0,.24,0,mat('#D7DFD4',{transparent:true,opacity:.35}));for(let i=0;i<16;i++)C(.008,.020,Math.sin(i*2.4)*.042,.16+Math.floor(i/4)*.035,Math.cos(i*2.4)*.042,yellow);B(.14,.018,.14,0,.03,0,dark);C(.03,.06,0,.08,0,dark);}
 else if(s.kind==='torch'){B(w,.05,d,0,.025,0,dark);C(.028,.18,0,.14,0,yellow);const a=C(.045,.04,0,.25,0,dark);C(.033,.003,0,.273,0,white);}
 else if(s.kind==='mirror'){const a=S(.225,.225,.07,0,.225,0,'#D6E3E5');Q(.225,.010,0,.225,0,'#EC913B');B(.07,.10,.07,0,.225,-.10,steel);}
 else if(s.kind==='corner'){B(w,h,.012,0,h/2,-d/2,dark);B(.012,h,d,-w/2,h/2,0,dark);B(w,.012,d,0,h,0,dark);}
 else if(s.kind==='bumper'){for(const x of [-.20,.20]){B(.12,.012,.18,x,.006,0,steel);R([x,.012,0],[x,.40,0],.035,yellow);}R([-.20,.40,0],[.20,.40,0],.035,yellow);for(const x of [-.16,0,.16])B(.06,.018,.07,x,.42,0,dark);}
 else if(s.kind==='spill'){C(.16,.37,0,.23,0,'#657F74');C(.17,.025,0,.425,0,dark);for(let i=0;i<3;i++){R([-.22,.02+i*.03,.20],[.22,.02+i*.03,.20],.023,'#DAD9C6');}B(.20,.015,.16,0,.03,-.20,white);}
 else if(s.kind==='kneepad'){B(w,h,d,0,h/2,0,'#406E85');B(.12,.003,.015,0,h+.002,d*.3,dark);}
 else if(s.kind==='cylindertruck'){for(const x of [-.21,.21]){wheel(x,.10);R([x,.08,0],[x,1.05,0],.018,steel);}R([-.21,1.05,0],[.21,1.05,0],.018,steel);B(.40,.025,.36,0,.10,.06,steel);for(const y of [.40,.82])for(let i=0;i<12;i++){const a=i*Math.PI/11;const q=Q(.015,.004,Math.cos(a)*.16,y,Math.sin(a)*.17,steel);if(i%2)q.rotation.y=Math.PI/2;}}
 else if(s.kind==='vent'){for(const x of [-w/2,w/2])B(.04,.05,d,x,.025,0,steel);for(const z of [-d/2,d/2])B(w,.05,.04,0,.025,z,steel);const pivot=new T.Group();pivot.position.z=-d/2;const a=atelier();a.box(w-.06,.025,d-.03,0,0,d/2,'#B3C9D0');pivot.add(fusionner(a.g));g.add(pivot);R([-.32,.04,.15],[-.32,.22,.23],.012,steel);ouvrir=k=>pivot.rotation.x=-k*.70;}
 else throw Error('Matériel16 inconnu '+s.kind);
 // Keep independent parts only when a public control needs them.
 const root=centrer(ouvrir||flash?g:fusionner(g));root.name=s.id;root.userData.type=s.id;
 if(ouvrir){root.userData.ouvrir=k=>{const v=k01(k);ouvrir(v);root.userData.ouverture=v;};root.userData.ouvrir(0);}
 if(flash){root.userData.allumer=on=>{if(typeof on!=='boolean')throw Error('Booléen attendu');flash(on);root.userData.allume=on;};root.userData.allumer(false);}
 return root;
}
