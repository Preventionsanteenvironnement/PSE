import {T,box,cyl,ell,path,part,feet,shell,handle,panel,fan,plate,guard,mesh,mat,STEEL,DARK,WHITE,SAGE,WOOD,DOUGH,CRUST,CREAM,CHOC,WICKER,CLEAR,bowl,ring} from './volumes.mjs';
export function outil(g,k){
 cyl(g,.009,.095,0,.24,0);if(k==='hook')path(g,[[0,.20,0],[.035,.16,.01],[-.03,.10,.01],[-.018,.055,0],[.035,.065,0]],.009);
 if(k==='paddle'){path(g,[[0,.20,0],[-.065,.16,0],[-.065,.055,0],[.065,.055,0],[.065,.16,0],[0,.20,0]],.006);path(g,[[0,.20,0],[0,.055,0]],.005);path(g,[[-.065,.12,0],[.065,.12,0]],.005);}
 if(k==='whisk')for(let i=0;i<8;i++){const a=i*Math.PI/8;path(g,[[0,.20,0],[Math.cos(a)*.06,.14,Math.sin(a)*.06],[0,.04,0],[-Math.cos(a)*.06,.14,-Math.sin(a)*.06],[0,.20,0]],.0025);}
}
export function boulangerie(g,s,c){const k=s.kind;
 if(['hook','paddle','whisk'].includes(k)){outil(g,k);return true;}
 if(k==='bowl'){bowl(g,.225,.31,STEEL);for(const x of [-1,1])handle(g,x*.24,.19,0,.08);return true;}
 if(k==='spiral'){
 feet(g,.68,.8,.10);box(g,.66,.14,.77,0,.15,0,SAGE,.025);box(g,.24,.63,.24,0,.48,-.26,SAGE,.025);box(g,.34,.15,.65,0,.84,-.015,SAGE,.03);panel(g,0,.84,.318);const b=part(g,'cuve-petrin',0,.23,.13);bowl(b,.295,.37,STEEL,true);const rotor=part(g,'spirale',0,.4,.13);path(rotor,Array.from({length:45},(_,i)=>{const a=i/44*Math.PI*4;return [Math.cos(a)*.075,.05+i*.004,Math.sin(a)*.075];}),.012);c.rotor=rotor;const lid=part(g,'grille-horizontale',0,.62,.13);for(let i=-6;i<=6;i++){const x=i*.04,z=Math.sqrt(Math.max(0,.29*.29-x*x));path(lid,[[x,0,-z],[x,0,z]],.004);}ring(lid,.298,.012,.005);return true;
 }
 if(k==='mixer'||k==='spiral'){
 const spiral=k==='spiral';feet(g,.62,.7,.1);box(g,.6,.11,.68,0,.12,0,SAGE,.025);box(g,.2,1.05,.26,0,.66,-.20,SAGE,.025);box(g,.38,.22,.7,0,1.15,.02,SAGE,.035);panel(g,0,1.16,.378);const b=part(g,'cuve',0,.23,.14);bowl(b,.235,.38,STEEL);for(const x of [-1,1])handle(b,x*.24,.24,0,.1);guard(g,.252,.58,.14);
 const rotor=part(g,'outil-tournant',0,.49,.14),tools={};for(const tool of ['hook','paddle','whisk']){const p=part(rotor,tool);outil(p,tool);p.scale.setScalar(1.7);tools[tool]=p;}
 c.rotor=rotor;c.tool=tools;c.grille=true;box(g,.2,.08,.08,.19,.4,.12,STEEL);if(spiral){c.forceTool='hook';tools.paddle.visible=tools.whisk.visible=false;}return true;
 }
 if(k==='sheeter'){
 feet(g,.7,.75,.73);box(g,.65,.14,.72,0,.80,0,SAGE);for(const x of [-1,1]){box(g,.72,.045,.58,x*.66,.89,0,WHITE);for(const side of [-1,1])box(g,.76,.045,.025,x*.66,.91,side*.305);for(const dx of [-.3,.3])cyl(g,.045,.58,x*.66+dx,.89,0,DARK,'z');}
 box(g,.45,.4,.68,0,1.07,0,SAGE,.03);for(const z of [-.315,.315])box(g,.42,.25,.02,0,1.06,z,CLEAR);cyl(g,.038,.56,0,.955,0,STEEL,'z');const roller=part(g,'rouleau-superieur',0,1.035,0);cyl(roller,.038,.56,0,0,0,STEEL,'z');box(roller,.002,.006,.56,.038,0,0,DARK,.001);c.rotor=roller;c.axis='z';c.rotorSafe=true;for(const x of [-1,1])for(let i=0;i<9;i++)path(g,[[x*.25,.96,-.3+i*.075],[x*.5,.96,-.3+i*.075]],.004);panel(g,.12,1.16,.351);return true;
 }
 if(['deck','convection','proofer'].includes(k)){
 const deck=k==='deck',proofer=k==='proofer',w=deck?1.35:.86,d=deck?1.0:.82,h=deck?1.65:1.55,y0=.18;feet(g,w,d,y0);shell(g,w,h,d,y0);c.doors=[];
 if(deck){for(let i=0;i<3;i++){const y=.37+i*.44;box(g,w-.1,.035,d-.06,0,y,0,WHITE);const hinge=part(g,'porte-sole-'+i,0,y,d/2+.005);box(hinge,w-.07,.30,.035,0,.15,0,DARK);box(hinge,w-.22,.17,.008,0,.16,.023,CLEAR);handle(hinge,0,.28,.028,.5);c.doors.push({pivot:hinge,axis:'x',angle:Math.PI*.52});panel(g,w/2-.16,y+.355,d/2+.007);} }
 else{const levels=proofer?9:5;for(let i=0;i<levels;i++){const yy=.35+i*(proofer?.13:.22);for(const x of [-1,1])box(g,.035,.02,d-.08,x*(w/2-.05),yy);if(i%2===0)box(g,w-.13,.008,d-.13,0,yy+.018,0,STEEL);}
 const hinge=part(g,'porte',-w/2+.02,y0,d/2+.012);for(const x of [.02,w-.06])box(hinge,.04,h-.06,.04,x,h/2,0);for(const y of [.04,h-.04])box(hinge,w-.06,.05,.04,(w-.04)/2,y);box(hinge,w-.14,h-.15,.012,(w-.04)/2,h/2,0,CLEAR);handle(hinge,w-.13,h*.55,.03,.05);c.doors.push({pivot:hinge,axis:'y',angle:-Math.PI*.62});panel(g,0,y0+h-.09,d/2+.044);if(!proofer){c.rotor=fan(g,0,.94,-d/2+.07,.16);c.axis='z';}}
 c.vapor=k!=='convection';c.effectY=y0+h;c.effectZ=.28;return true;
 }
 if(k==='marble'){feet(g,1.4,.75,.83);box(g,1.4,.055,.78,0,.855,0,mat('#ddd8ce',0,.25));for(let i=0;i<9;i++)path(g,[[-.65+i*.14,.885,-.36],[-.58+i*.12,.885,-.05],[-.62+i*.14,.885,.36]],.0007,mat('#aea99d'));box(g,1.25,.025,.62,0,.2);return true;}
 if(k==='cloth'){const verts=[],ix=[],N=70,M=10;for(let i=0;i<=N;i++)for(let j=0;j<=M;j++)verts.push(-.45+.9*i/N,.009+.04*(1+Math.cos(i/N*Math.PI*12)), -.24+.48*j/M);for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j;ix.push(a,a+1,a+M+1,a+1,a+M+2,a+M+1);}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(ix);geo.computeVertexNormals();const m=mat('#ddc9a1');const textile=m.clone();textile.side=T.DoubleSide;mesh(g,geo,textile);for(const x of [-.45,.45])path(g,[[x,.02,-.24],[x,.02,.24]],.002,CRUST);return true;}
 if(k==='lame'){path(g,[[0,.01,-.1],[0,.015,.04],[.015,.026,.07]],.012,WOOD);const blade=box(g,.038,.001,.025,.012,.033,.081,STEEL,.001);blade.rotation.y=.35;return true;}
 if(k.startsWith('basket-')){const oval=k==='basket-long',rx=oval?.19:.14,rz=oval?.095:.14;const base=part(g,'fond');ell(base,rx*.6,.009,rz*.6,0,.01,0,WICKER);for(let i=0;i<12;i++){const rr=.45+i*.05,y=.015+i*.007;const pts=Array.from({length:65},(_,j)=>{const a=j*Math.PI/32;return [Math.cos(a)*rx*rr,y,Math.sin(a)*rz*rr];});path(g,pts,.0045,WICKER);}return true;}
 if(k==='stand'){cyl(g,.12,.02);cyl(g,.032,.10,0,.07,0);const top=part(g,'plateau',0,.13,0);cyl(top,.165,.018);c.rotor=top;c.turntable=true;return true;}
 if(['eclair','choux','croissant','painchoc','brioche','loaf'].includes(k)){
 plate(g,k==='loaf'?.19:k==='croissant'?.125:.115);const y=.026;
 if(k==='eclair'){ell(g,.093,.027,.027,0,y+.026,0,DOUGH);ell(g,.085,.008,.024,0,y+.05,0,CHOC);path(g,[[-.07,y+.03,.021],[0,y+.035,.027],[.07,y+.03,.021]],.004,CREAM);}
 if(k==='choux'){for(let i=0;i<9;i++){const a=i*Math.PI*2/9;ell(g,.02,.022,.02,Math.cos(a)*.028,y+.025,Math.sin(a)*.028,DOUGH);}ell(g,.042,.016,.042,0,y+.06,0,CREAM);ell(g,.041,.023,.041,0,y+.079,0,DOUGH);}
 if(k==='croissant'){
 const verts=[],ix=[],N=48,M=16;
 const coord=(i,j,extra=0)=>{const t=i/N*2-1,a=t*2.15,rad=.0025+.023*Math.pow(Math.max(0,Math.cos(t*Math.PI/2)),1.2)+extra,phi=j/M*Math.PI*2;return [Math.sin(a)*.072+Math.sin(a)*Math.cos(phi)*rad,y+.03+Math.sin(phi)*rad*.85,Math.cos(a)*.05-.014+Math.cos(a)*Math.cos(phi)*rad];};
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++)verts.push(...coord(i,j));for(let i=0;i<N;i++)for(let j=0;j<M;j++){const v=i*(M+1)+j;ix.push(v,v+1,v+M+1,v+1,v+M+2,v+M+1);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(ix);geo.computeVertexNormals();mesh(g,geo,DOUGH);
 for(let i=4;i<N;i+=5)path(g,Array.from({length:M+1},(_,j)=>coord(i,j,.0006)),.0009,mat('#bb803b'));
 for(const i of [0,N])ell(g,.004,.004,.004,...coord(i,0),DOUGH);
 }
 if(k==='painchoc'){box(g,.11,.05,.076,0,y+.026,0,DOUGH,.02);for(let i=0;i<6;i++)path(g,[[-.054,y+.016,-.035+i*.014],[-.028,y+.048,-.035+i*.014],[.028,y+.048,-.035+i*.014],[.054,y+.016,-.035+i*.014]],.0015,CRUST);for(const z of [-.023,.023])cyl(g,.004,.112,0,y+.019,z,CHOC,'x');}
 if(k==='brioche'){for(let i=0;i<9;i++){const a=i*Math.PI*2/9;ell(g,.025,.032,.025,Math.cos(a)*.027,y+.031,Math.sin(a)*.027,DOUGH);}ell(g,.023,.024,.023,0,y+.075,0,DOUGH);}
 if(k==='loaf'){ell(g,.14,.065,.11,0,y+.06,0,CRUST);for(let i=0;i<4;i++){const x=-.072+i*.047;path(g,[[x-.016,y+.097,-.054],[x,y+.126,0],[x+.016,y+.097,.054]],.005,CREAM);}for(let i=0;i<18;i++)ell(g,.003,.001,.002,-.1+(i%6)*.04,y+.11-(Math.abs(i%6-2.5))*.006,-.03+Math.floor(i/6)*.03,DOUGH);}
 return true;
 }
 return false;
}
