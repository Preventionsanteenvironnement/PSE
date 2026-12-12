import {STYLES_15} from './styles.mjs';
import {BY_ID} from '../catalogue.mjs';import {makeEquipment} from '../models.mjs';import {helpersNeutres} from '../restaurant4/helpers-neutres.mjs';
import {panneauTexte} from './textes.mjs';
const BASE_REEMPLOIS=[
 'round-table','resto1-table-haute','resto1-tabouret','resto3-table-accessible','resto2-chaise-bebe','resto1-porte-manteau',
 'resto3-cadre-paysage-paysage','resto3-cadre-fruits-paysage','resto3-cadre-legumes-paysage','resto3-miroir-rond','resto3-miroir-arche','resto2-horloge-deco','resto2-etagere-bocaux','resto3-etagere-livres',
 'resto1-plante-pot','resto1-plante-fleurie','resto1-grande-plante','resto3-ficus','resto3-fougere','resto3-bambou','resto3-mur-vegetal','resto3-vase-fleurs','resto1-tapis','resto3-tapis-coureur','resto3-paravent','resto2-claire-voie','resto3-cheminee','resto2-frise',
 'resto1-ardoise','resto3-ardoise-murale','resto3-papier-rayures','resto3-papier-motifs','resto14-lampe-table','resto14-lustre','resto14-plafonnier',
 'resto1-nappe','service-set','plate','service-assiette-creuse','resto2-verre-eau','service-carafe','service-tasse','service-soucoupe','resto3-tasse-soucoupe','resto3-theiere','resto3-sel-poivre','resto3-huilier','resto3-couvert-dresse','resto2-corbeille-pain','resto3-vase-table','trolley',
 'service-fourchette','service-couteau','service-cuillere-soupe','service-cuillere-cafe'];
export const REEMPLOIS_15=[...new Set([...BASE_REEMPLOIS,...Object.values(STYLES_15).flatMap(e=>Object.values(e.ids)).filter(id=>!id.startsWith('resto15-'))])];
export function creerReemploi15(id,{finish,...HOptions}={}){
 const s=BY_ID[id];if(!s||id.startsWith('resto15-'))throw Error('Réemploi15 inconnu');const g=makeEquipment({...s,...(finish?{finish}:{})},helpersNeutres());g.userData.type=id;
 if(id==='resto1-ardoise'||id==='resto3-ardoise-murale'){
  const chevalet=id==='resto1-ardoise',text=panneauTexte(g,{w:chevalet?.45:.74,h:chevalet?.60:.53,y:chevalet?.65:.325,z:chevalet?.17:.025,lignes:['Menu du jour','À renseigner']});
  g.userData.ecrire=lines=>{g.userData.lignes=text.ecrire(lines);return [...g.userData.lignes];};g.ecrire=g.userData.ecrire;g.userData.lignes=text.lire();g.userData.surfaceTexte=text.mesh;
 }
 return g;
}
