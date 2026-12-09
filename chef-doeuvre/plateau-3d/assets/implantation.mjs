import {SURVEY} from './releve-plateau.mjs';
export const WORLD_SCALE=.04;
export const surveyPoint=([x,z])=>({x:(x-376)*WORLD_SCALE,z:(z-589)*WORLD_SCALE});
export function inside(p,poly){let ok=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])ok=!ok;}return ok;}
export function roomAt(x,z){const p=[x/WORLD_SCALE+376,z/WORLD_SCALE+589];return SURVEY.rooms.find(r=>r.id!=='couloir'&&inside(p,r.poly))||SURVEY.rooms.find(r=>r.id==='couloir'&&inside(p,r.poly));}
