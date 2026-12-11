import {T,part,ell,cyl,mat,fuse,boundsVisible13} from './volumes.mjs';
import {boulangerie} from './boulangerie.mjs';
import {machines} from './machines.mjs';
const runningKinds=new Set(['mixer','sheeter','deck','convection','proofer','vacuum','veg','mincer','citrus','juicer','blender','gelato','ice','platewarmer','softener','wash','spiral','chocolate','divider','grinder']);
// Called by the host. There is deliberately no timer, audio or autonomous motion.
export function installerCommandes13(g,c={}){
 const u=g.userData;u.etat13={version:1,type:u.catalogueId,marche:false,secondes:0,...(c.doors?{ouverture:0}:{}),...(c.turntable?{rotation:0}:{}),...(c.tool&&!c.forceTool?{outil:'whisk'}:{})};
 u.capacites13={marche:!!c.running,ouverture:!!c.doors,rotation:!!c.turntable,outils:!!c.tool&&!c.forceTool,mouvement:!!c.rotor,vapeur:!!c.vapor};
 const rotorBase=c.rotor?.rotation.clone(),pivotBases=(c.doors||[]).map(d=>d.pivot.rotation.clone());
 let lamp,vapor;
 if(c.running){const bounds=new T.Box3().setFromObject(g),p=bounds.getCenter(new T.Vector3());lamp=cyl(g,.012,.007,p.x+(bounds.max.x-p.x)*.75,bounds.min.y+(bounds.max.y-bounds.min.y)*.87,bounds.max.z+.012,mat('#446958'),'z');lamp.material=lamp.material.clone();lamp.material.emissive.set('#6cbd7d');lamp.material.emissiveIntensity=0;lamp.name='voyant13';
 if(c.vapor){vapor=part(g,'vapeur-symbolique',p.x,bounds.max.y+.012,c.effectZ||0);const m=new T.MeshStandardMaterial({color:'#e4eeea',transparent:true,opacity:.22,depthWrite:false});for(let i=0;i<4;i++)ell(vapor,.025+i*.006,.035,.025,Math.sin(i)*.03,i*.045,0,m);vapor.visible=false;}}
 const apply=e=>{const running=e.marche&&(!('ouverture'in e)||e.ouverture===0);if(lamp){lamp.material.emissiveIntensity=running?.8:0;lamp.material.color.set(running?'#81b48a':'#446958');}if(vapor){vapor.visible=running;vapor.position.y=(c.vaporBase??(c.vaporBase=vapor.position.y))+(running?Math.sin(e.secondes*1.4)*.009:0);}
 if(c.rotor){c.rotor.rotation.copy(rotorBase);if(c.turntable)c.rotor.rotation.y+=e.rotation;if(running)c.rotor.rotation[c.axis||'y']+=e.secondes*(c.rotorSafe?.35:1.6);}
 (c.doors||[]).forEach((d,i)=>{d.pivot.rotation.copy(pivotBases[i]);d.pivot.rotation[d.axis]+=d.angle*e.ouverture;});if(c.tool)for(const [key,p]of Object.entries(c.tool))p.visible=key===(c.forceTool||e.outil);};
 u.animer=(secondes,{active=false}={})=>{if(typeof active!=='boolean'||active&&!c.running)throw Error('Marche indisponible');const t=Number.isFinite(secondes)&&secondes>=0?secondes:0;u.etat13={...u.etat13,marche:active&&(!c.doors||u.etat13.ouverture===0),secondes:t};apply(u.etat13);};
 if(c.turntable)u.tourner=v=>{if(!Number.isFinite(v))throw Error('Angle fini requis');u.etat13={...u.etat13,rotation:v};apply(u.etat13);};
 u.reglerMarche=v=>{if(typeof v!=='boolean'||v&&!c.running)throw Error('Marche indisponible');u.animer(u.etat13.secondes,{active:v});};
 if(c.doors)u.ouvrir=v=>{const k=Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;u.etat13={...u.etat13,ouverture:k,marche:k>0?false:u.etat13.marche};apply(u.etat13);};
 if(c.tool&&!c.forceTool)u.choisirOutil=k=>{if(!Object.hasOwn(c.tool,k))throw Error('Outil inconnu');u.etat13={...u.etat13,outil:k,marche:false,secondes:0};apply(u.etat13);};
 apply(u.etat13);return g;
}
export function construireBrut13(s){const raw=new T.Group(),c={running:runningKinds.has(s.kind)};if(!boulangerie(raw,s,c))machines(raw,s,c);return {raw,c};}
export function creerRestaurant13(s){const {raw,c}=construireBrut13(s),g=new T.Group();g.add(raw);g.name=s.name;Object.assign(g.userData,{catalogueId:s.id,placement:s.placement,defaultY:s.defaultY,proprete:'propre'});
 // Merge fixed subassemblies only. Hinges, rotors and selectable tools remain independent.
 const independent=new Set([c.rotor,...(c.doors||[]).map(d=>d.pivot)] .filter(Boolean)),removed=[];for(const p of independent){removed.push([p,p.parent]);p.removeFromParent();}fuse(raw);for(const [p,parent]of removed)parent.add(p);
 installerCommandes13(g,c);const b=boundsVisible13(g),center=b.getCenter(new T.Vector3());const offset=part(new T.Group(),'normalisation');
 // Translation only: the original metric geometry is never stretched to a catalogue box.
 for(const child of [...g.children]){g.remove(child);offset.add(child);}offset.position.set(-center.x,-b.min.y,-center.z);g.add(offset);return g;
}
export function lireEtat13(g){if(!g?.userData?.etat13)throw Error('Objet13 requis');return structuredClone(g.userData.etat13);}
export function appliquerEtat13(g,e){const u=g?.userData,old=lireEtat13(g),keys=Object.keys(old).sort().join();if(!e||Object.getPrototypeOf(e)!==Object.prototype||Object.keys(e).sort().join()!==keys||e.version!==1||e.type!==old.type||typeof e.marche!=='boolean'||e.marche&&!u.capacites13.marche||!Number.isFinite(e.secondes)||e.secondes<0||'ouverture'in e&&(!Number.isFinite(e.ouverture)||e.ouverture<0||e.ouverture>1||e.ouverture>0&&e.marche)||'rotation'in e&&!Number.isFinite(e.rotation)||'outil'in e&&!['hook','paddle','whisk'].includes(e.outil))throw Error('État13 incompatible');
 // All validation precedes any mutation.
 if('rotation'in e)u.tourner(e.rotation);if('ouverture'in e)u.ouvrir(e.ouverture);if('outil'in e)u.choisirOutil(e.outil);u.animer(e.secondes,{active:e.marche});return g;}
