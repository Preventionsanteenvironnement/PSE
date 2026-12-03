'use strict';
/* [LECTURE ÉPURÉE 03/12/2026] Range les mots du plus facile au plus difficile à lire et à écrire. */
(function(g){
  const COMPLEXES=['eau','ill','ain','ein','oin','ien','au','ou','oi','on','om','an','am','en','em','in','im','ai','ei','eu','œu','œ','ch','ph','sc','gn','qu','gu','ss','ll','tt','pp','rr','nn','mm','ff','cc','th','y','x','w','k','z','h'];
  const ACCENTS=/[éèêëàâîïôûùüç]/;
  function analyse(mot){
    const m=mot.toLocaleLowerCase('fr'),groupe=/[\s'’-]/.test(m.trim());
    const sans=m.normalize('NFD').replace(/[̀-ͯ]/g,'');
    let complexes=0;let r=sans;
    for(const c of COMPLEXES){const n=r.split(c).length-1;if(n){complexes+=n;r=r.split(c).join('#')}}
    const accents=(m.match(new RegExp(ACCENTS.source,'g'))||[]).length;
    const muette=/[stdxzp]$/.test(sans.replace(/\s.*$/,''))?1:0;
    const lettres=sans.replace(/[^a-z]/g,'').length;
    const mots=m.trim().split(/[\s'’-]+/).length;
    let niveau;
    if(groupe)niveau=(mots<=2&&lettres<=11)?6:7;
    else if(/œ/.test(m))niveau=Math.max(4,lettres>8?5:4);
    else if(complexes===0&&accents===0&&lettres<=5&&!muette)niveau=1;
    else if(complexes<=1&&accents===0&&lettres<=6)niveau=2;
    else if(complexes<=1&&accents<=1&&lettres<=7)niveau=3;
    else if(lettres<=8&&complexes+accents<=3)niveau=4;
    else niveau=5;
    return {niveau,score:lettres+complexes*2+accents*2+muette};
  }
  g.LECTURE_DIFFICULTE=analyse;
})(typeof window!=='undefined'?window:globalThis);
