// Only lettering; no external image, logo or normative evacuation pictogram.
export function texteSortie(){
 const glyphs={S:['01111','10000','10000','01110','00001','00001','11110'],O:['01110','10001','10001','10001','10001','10001','01110'],R:['11110','10001','10001','11110','10100','10010','10001'],T:['11111','00100','00100','00100','00100','00100','00100'],I:['11111','00100','00100','00100','00100','00100','11111'],E:['11111','10000','10000','11110','10000','10000','11111']};
 const width=128,height=32,data=new Uint8Array(width*height*4);for(let i=0;i<width*height;i++)data.set([22,100,67,255],i*4);
 [...'SORTIE'].forEach((c,n)=>glyphs[c].forEach((line,y)=>[...line].forEach((p,x)=>{if(p==='1')for(let dy=0;dy<3;dy++)for(let dx=0;dx<3;dx++)data.set([244,249,230,255],((5+y*3+dy)*width+11+n*18+x*3+dx)*4);})));return {width,height,data};
}
