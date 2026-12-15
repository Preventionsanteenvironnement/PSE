// Screen-space layout helpers, independent of Three.js and the DOM.
export function overlaps(a,b){return !!a&&!!b&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;}
export function contains(outer,inner){return inner.left>=outer.left&&inner.right<=outer.right&&inner.top>=outer.top&&inner.bottom<=outer.bottom;}
export function union(rects){return {left:Math.min(...rects.map(r=>r.left)),top:Math.min(...rects.map(r=>r.top)),right:Math.max(...rects.map(r=>r.right)),bottom:Math.max(...rects.map(r=>r.bottom))};}
export function choicePlacement(width,height,panelHeight,dangerX,side=null){
 if(width<600){const top=height-panelHeight-60;return {side:'bottom',panel:{left:10,top,right:width-10,bottom:top+panelHeight},safe:{left:12,right:width-12,top:60,bottom:top-14},width:width-20};}
 const panelWidth=Math.min(350,Math.max(210,width*.46)),gap=14;
 side||=dangerX>=width/2?'left':'right';
 const left=side==='left'?10:width-panelWidth-10,top=Math.max(height<360?10:56,height<360?10:height-68-Math.min(panelHeight,height-124));
 return {side,panel:{left,top,right:left+panelWidth,bottom:Math.min(height-(height<360?10:60),top+panelHeight)},safe:{left:side==='left'?left+panelWidth+gap:12,top:60,right:side==='right'?left-gap:width-12,bottom:height-66},width:panelWidth};
}

// Find a nearby free screen rectangle. Never trade object visibility for a label.
export function placeLabel(anchor,size,blocked,view,{aboveOnly=false,beside=null}={}){
 blocked=blocked.filter(Boolean);const w=size.width,h=size.height,gap=7,candidates=[];if(w>view.right-view.left||h>view.bottom-view.top)return null;
 const add=(left,top)=>{const r={left,top,right:left+w,bottom:top+h};if(!contains(view,r)||aboveOnly&&r.bottom>anchor.y-4||blocked.some(b=>overlaps(r,b)))return;candidates.push({...r,score:(left+w/2-anchor.x)**2+(top+h/2-anchor.y)**2});};
 const x=anchor.x-w/2,y=anchor.y-h-gap;
 if(beside){add(beside.left-gap-w,anchor.y-h/2);add(beside.right+gap,anchor.y-h/2);add(x,beside.top-gap-h);add(x,beside.bottom+gap);}
 add(x,y);add(anchor.x+gap,y);add(anchor.x-w-gap,y);add(anchor.x+gap,anchor.y);add(anchor.x-w-gap,anchor.y);add(x,anchor.y+gap);
 if(candidates.length){candidates.sort((a,b)=>a.score-b.score);const {score,...rect}=candidates[0];return rect;}
 // Object edges give precise alternatives in narrow gaps, without a raster search.
 const xs=new Set([view.left,view.right-w,Math.max(view.left,Math.min(x,view.right-w))]);
 for(const b of blocked){xs.add(b.left-gap-w);xs.add(b.right+gap);}
 const low=view.top,high=Math.min(view.bottom-h,aboveOnly?anchor.y-4-h:Infinity);
 for(const left of xs){if(left<view.left||left+w>view.right||high<low)continue;
 const intervals=blocked.filter(b=>left<b.right&&left+w>b.left).map(b=>[b.top-h-gap,b.bottom+gap]).sort((a,b)=>a[0]-b[0]);
 let start=low;for(const [begin,end]of intervals){if(end<start)continue;const finish=Math.min(begin,high);if(finish>=start)add(left,Math.max(start,Math.min(y,finish)));start=Math.max(start,end);if(start>high)break;}if(start<=high)add(left,Math.max(start,Math.min(y,high)));
 }
 candidates.sort((a,b)=>a.score-b.score);if(!candidates.length)return null;const {score,...rect}=candidates[0];return rect;
}
