// The requested target wins only when its geometry or fitted proxy was actually hit.
// Observation has no priority: it keeps the nearest visible candidate.
export function selectHit(hits,expected={items:[],zones:[]}){
 const ordered=[...hits].sort((a,b)=>a.distance-b.distance);
 for(const zone of expected.zones||[]){const h=ordered.find(h=>h.zone===zone);if(h)return h;}
 const item=ordered.find(h=>(expected.items||[]).includes(h.item));
 return item||ordered[0]||null;
}
