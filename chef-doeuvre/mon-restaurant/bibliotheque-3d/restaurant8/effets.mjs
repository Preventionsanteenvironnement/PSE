import {T,mat,box,ell,cyl,rod,part,fusionner,borner,STEEL,DARK,WHITE,RED,YELLOW,GREEN} from './volumes.mjs';
const segments=['abcedf','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abfgcd'];
export function afficheur(parent,w=.32,h=.14){const g=part(parent,'afficheur-temperature'),digits=[],m=new T.MeshStandardMaterial({color:'#86cba5',emissive:'#4b936a',emissiveIntensity:.3,roughness:.65});box(g,w,h,.018,0,0,0,DARK);
 const positions={a:[0,.035,.038,.007],b:[.023,.018,.007,.033],c:[.023,-.018,.007,.033],d:[0,-.035,.038,.007],e:[-.023,-.018,.007,.033],f:[-.023,.018,.007,.033],g:[0,0,.038,.007]};
 for(let i=0;i<5;i++){const p=part(g,'chiffre-'+i,-.12+i*.056,0,.011),bits={};for(const [id,[x,y,ww,hh]]of Object.entries(positions))bits[id]=box(p,ww,hh,.003,x,y,0,m);const dot=ell(p,.0035,.0035,.002,.029,-.035,.003,m);digits.push({bits,dot});}
 for(const y of [-.023,.023])box(g,.018,.006,.003,.151,y,.013,m);box(g,.006,.046,.003,.142,0,.013,m);const degree=new T.Mesh(new T.TorusGeometry(.005,.0015,4,12),m);degree.position.set(.13,.035,.014);g.add(degree);
 const set=value=>{if(!Number.isFinite(value)||value< -99||value>199)throw Error('Température visuelle hors plage');const text=value.toFixed(1).padStart(5,' ');digits.forEach(({bits,dot},i)=>{const c=text[i];for(const [id,o]of Object.entries(bits))o.visible=c==='-'?id==='g':(segments[Number(c)]||'').includes(id)&&c!==' '&&c!=='.';dot.visible=c==='.';});g.userData.temperature=value;};set(3);g.userData.reglerTemperature=set;g.userData.exempleFictif=true;return g;}
export function creerEffet(s){const root=new T.Group(),fixed=part(root,'fixe'),moving=part(root,'mobile'),kind=s.poste;let spread=0,temp=null;
 const haze=new T.MeshStandardMaterial({color:kind==='fumee-hotte'?'#727b7a':'#d7e2dc',transparent:true,opacity:.18,roughness:1,depthWrite:false});const parts=[];
 if(kind==='flammes'){cyl(fixed,.20,.02,0,.01,0,DARK);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,g=part(moving,'flamme-'+i,Math.sin(a)*.11,.03,Math.cos(a)*.11);const o=new T.Mesh(new T.ConeGeometry(.035,.22,7),new T.MeshStandardMaterial({color:i%2?'#eea34d':'#d66e35',emissive:'#b9642b',emissiveIntensity:.25}));o.position.y=.11;g.add(o);parts.push(g);}}
 else if(kind==='vapeur'||kind==='fumee-hotte'){
  if(kind==='vapeur'){cyl(fixed,.19,.035,0,.018,0);for(const x of [-.24,.24])rod(fixed,[x,.04,0],[x,.13,0],.014,DARK);}
  else {box(fixed,.9,.13,.55,0,.85,0);box(fixed,.30,.32,.25,0,1.05,0);}
  for(let i=0;i<6;i++)parts.push(ell(moving,.05+i*.009,.09,.05+i*.009,Math.sin(i*2.4)*.06,.1+i*.11,0,haze));
 }else if(kind==='robinet'||kind==='gouttes'){
  for(const [a,b] of [[[0,.02,0],[0,.50,0]],[[0,.5,0],[0,.5,.20]],[[0,.5,.2],[0,.44,.2]]])rod(fixed,a,b,.018);cyl(fixed,.055,.025,0,.012,0);for(let i=0;i<6;i++)parts.push(ell(moving,.012,.02,.012,0,.38-i*.058,.20,mat('#62adc3')));if(kind==='robinet'){const jet=rod(moving,[0,.43,.20],[0,.04,.20],.009,mat('#7dbbcf'));parts.push(jet);}
 }else if(kind==='flaque'){
  for(let i=0;i<6;i++){const a=i*2.4;parts.push(ell(moving,.24,.004,.16,Math.sin(a)*.12,.004,Math.cos(a)*.10,mat('#82b4be',.1,.22)));}
 }else if(kind==='ventilateur'){
  cyl(fixed,.19,.045,0,.20,0,DARK).rotation.x=Math.PI/2;for(const rr of [.08,.13,.185]){const q=new T.Mesh(new T.TorusGeometry(rr,.004,5,32),STEEL);q.position.set(0,.20,.04);fixed.add(q);}for(const a of [0,Math.PI/3,Math.PI*2/3])rod(fixed,[Math.sin(a)*-.18,.20+Math.cos(a)*-.18,.04],[Math.sin(a)*.18,.20+Math.cos(a)*.18,.04],.003);
  moving.position.y=.20;for(let i=0;i<4;i++){const a=i*Math.PI/2,o=ell(moving,.045,.095,.008,Math.sin(a)*.06,Math.cos(a)*.06,.015,mat('#73969b'));o.rotation.z=-a+.35;}cyl(fixed,.022,.035,0,.20,.04).rotation.x=Math.PI/2;
 }else if(kind==='voyants'||kind==='alarme'){
  box(fixed,kind==='alarme'?.35:.4,.16,.06,0,.08,0,DARK);const colors=kind==='alarme'?[YELLOW]:[GREEN,YELLOW,RED];colors.forEach((m,i)=>{const o=ell(moving,.045,.045,.02,(i-(colors.length-1)/2)*.12,.08,.04,m.clone());o.material.emissive.copy(o.material.color);parts.push(o);});if(kind==='alarme'){box(fixed,.015,.04,.01,.095,.10,.045,WHITE);ell(fixed,.009,.009,.006,.095,.055,.046,WHITE);}
 }else if(kind==='temperature'){temp=afficheur(fixed);temp.position.y=.08;}
 else throw Error('Effet inconnu '+kind);
 if(kind!=='temperature')fusionner(fixed);
 root.userData.animer=(secondes=0,{active=true,intensite=1}={})=>{
  const t=Number.isFinite(secondes)&&secondes>0?secondes:0,k=borner(intensite);root.userData.temps=t;root.userData.actif=!!active;root.userData.intensite=k;
  moving.visible=!!active;moving.scale.setScalar(active?1:0);
  if(kind==='flammes')parts.forEach((p,i)=>{p.scale.y=active?k*(.80+.20*Math.sin(t*5+i)):0;});
  if(kind==='vapeur'||kind==='fumee-hotte')parts.forEach((p,i)=>{const f=(t*.22+i/6)%1;p.position.y=.10+f*(kind==='fumee-hotte'?.65:.55);p.position.x=Math.sin(i*2.4+t*.6)*.07;p.scale.set(.05+i*.009,.09,.05+i*.009);p.material.opacity=.16*k;});
  if(kind==='robinet'||kind==='gouttes')parts.slice(0,6).forEach((p,i)=>{p.position.y=.42-((t*.5+i/6)%1)*.38;});
  if(kind==='ventilateur')moving.rotation.z=-t*3;
  if(kind==='voyants'||kind==='alarme')parts.forEach((p,i)=>{p.material.emissiveIntensity=active?k*(.25+.20*Math.sin(t*Math.PI+i)):0;});
  if(kind==='temperature'&&root.userData.temperatureAutomatique!==false){const value=3+.5*Math.sin(t*.6);root.userData.temperature=value;temp.userData.reglerTemperature(value);}
  if(kind==='flaque'){spread=borner(t/6);moving.scale.set(active?.15+spread*.85:0,.90,active?.15+spread*.85:0);root.userData.etalement=spread;}
  root.updateMatrixWorld(true);return root;
 };
 if(kind==='flaque')root.userData.etaler=k=>{spread=borner(k);root.userData.animer(spread*6,{active:root.userData.actif!==false,intensite:root.userData.intensite??1});};
 if(temp)root.userData.reglerTemperature=value=>{temp.userData.reglerTemperature(value);root.userData.temperature=value;root.userData.temperatureAutomatique=false;};
 root.userData.effet=kind;root.userData.temperatureAutomatique=!!temp;root.userData.animer(0);return root;
}
