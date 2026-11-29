// Organic kingdom generator v2.1. Pure, deterministic; same 4-pixel grid as Crown.
const IDS=[1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,17,18,19], HOMES=[1,5,9,8,14,19];
const W=213,H=232,N=W*H,S=4;
export const MAP_SIZES=Object.freeze([{name:'Barony',count:12},{name:'Duchy',count:18},{name:'Kingdom',count:40}]);
const SMALL_IDS=[1,2,3,5,6,8,9,10,13,14,16,19], LARGE_IDS=[...IDS,...Array.from({length:22},(_,i)=>20+i)];
function sizeIds(count){if(count===12)return SMALL_IDS;if(count===18)return IDS;if(count===40)return LARGE_IDS;throw Error('Invalid territory count: '+count);}
function rng(seed){let t=seed>>>0;return()=>{t+=0x6D2B79F5;let z=Math.imul(t^(t>>>15),t|1);z^=z+Math.imul(z^(z>>>7),z|61);return ((z^(z>>>14))>>>0)/4294967296;};}
const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const directions=[-1,1,-W,W];
class Heap{constructor(){this.a=[];}push(p){let a=this.a,i=a.length;a.push(p);while(i){let j=(i-1)>>1;if(a[j][0]<=p[0])break;a[i]=a[j];i=j;}a[i]=p;}pop(){let a=this.a,t=a[0],p=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&a[j+1][0]<a[j][0])j++;if(a[j][0]>=p[0])break;a[i]=a[j];i=j;}a[i]=p;}return t;}}
function landMask(r,style,large=false){
 const phase=Array.from({length:8},()=>r()*Math.PI*2),bayA=r()*Math.PI*2,bayB=bayA+Math.PI*(.65+.7*r());
 const ratio=style===0?1.42+.13*r():1.15+.27*r(),width=large?192:Math.min(157,179/ratio),height=large?198:179;
 const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 const radius=a=>{let v=1+.13*Math.sin(2*a+phase[0])+.16*Math.sin(3*a+phase[1])+.14*Math.sin(5*a+phase[2])+.082*Math.sin(8*a+phase[3])+.058*Math.sin(13*a+phase[4])+.032*Math.sin(25*a+phase[5])+.017*Math.sin(39*a+phase[7]);
  v-=(style===2?.39:.23)*Math.exp(-((diff(a,bayA)/.24)**2));v-=(style===3?.36:.20)*Math.exp(-((diff(a,bayB)/.22)**2));
  if(style===1)v+=.33*Math.exp(-((diff(a,phase[6])/.33)**2));if(style===2)v-=.22*Math.exp(-((diff(a,bayA+Math.PI)/.32)**2));return Math.max(.4,v);};
 let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;for(let i=0;i<720;i++){let a=i*Math.PI/360,k=radius(a),x=k*Math.cos(a),y=k*Math.sin(a);minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
 const land=new Uint8Array(N),points=[];let x0=(W-width)/2,y0=large?32:44;
 for(let y=large?32:44;y<=(large?230:224);y++)for(let x=large?10:23;x<=(large?202:190);x++){let u=minX+(x-x0)*(maxX-minX)/width,v=minY+(y-y0)*(maxY-minY)/height;if(Math.hypot(u,v)<=radius(Math.atan2(v,u))){land[y*W+x]=1;points.push(y*W+x);}}
 return {land,points};
}
function clearance(cells){const d=new Uint8Array(N);for(let i=0;i<N;i++)if(cells[i])d[i]=99;
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let i=y*W+x,v=cells[i];if(v)d[i]=Math.min(d[i],1+Math.min(...[-W-1,-W,-W+1,-1].map(k=>cells[i+k]===v?d[i+k]:0)));}
 for(let y=H-2;y>0;y--)for(let x=W-2;x>0;x--){let i=y*W+x,v=cells[i];if(v)d[i]=Math.min(d[i],1+Math.min(...[W+1,W,W-1,1].map(k=>cells[i+k]===v?d[i+k]:0)));}return d;}
// Bend shared borders toward a smoothly warped copy, without disconnecting
// either region or modifying the coastline. A local simple-point test ensures
// every removed cell's four-connected neighbors stay joined around it.
function bendBorders(cells,points,phase,amplitude=1){
 const target=new Uint8Array(cells),ring=[-W-1,-W,-W+1,1,W+1,W,W-1,-1];
 for(const i of points){const x=i%W,y=i/W|0;
  const dx=Math.round(amplitude*(3.0*Math.sin(y*.24+phase[0])+2.0*Math.sin(x*.20+y*.13+phase[1])));
  const dy=Math.round(amplitude*(3.0*Math.sin(x*.23+phase[2])+2.0*Math.sin(y*.18-x*.14+phase[3])));
  const want=cells[i+dy*W+dx];if(want)target[i]=want;
 }
 for(let pass=0;pass<8;pass++){
  let changes=0;
  for(let k=0;k<points.length;k++){
   const i=points[pass%2?points.length-1-k:k],old=cells[i],want=target[i];
   if(old===want||!directions.some(d=>cells[i+d]===want))continue;
   let mask=0;for(let j=0;j<8;j++)if(cells[i+ring[j]]===old)mask|=1<<j;
   const orth=mask&170;if(!orth)continue;let reached=orth&-orth;
   for(let j=0;j<7;j++)reached|=mask&(((reached<<1)|(reached>>7)|(reached>>1)|(reached<<7))&255);
   if((reached&orth)!==orth)continue;
   cells[i]=want;changes++;
  }if(!changes)break;
 }
}
function generate(seed,attempt,custom=null,count=18){
 const ids=sizeIds(count),large=count===40,artScale=large?.65:1;
 const r=rng((seed+Math.imul(attempt+1,0x9e3779b9))>>>0),style=Math.floor(r()*4),{land,points}=custom||landMask(r,style,large),ld=clearance(land);
 const pool=points.filter(i=>ld[i]>=(custom?5:7));if(pool.length<100)return null;
 let centers=[pool[Math.floor(r()*pool.length)]];
 for(let k=1;k<count;k++){let best=-1,bestScore=-1;for(let j=0;j<110;j++){let i=pool[Math.floor(r()*pool.length)],x=i%W,y=i/W|0;let dist=Math.min(...centers.map(q=>Math.hypot(x-q%W,y-(q/W|0))));let score=dist*(.85+.30*r());if(dist>=(large?(custom?6:8):(custom?10:13))&&score>bestScore){best=i;bestScore=score;}}if(best<0)return null;centers.push(best);}
 const speeds=centers.map(()=>.86+.28*r()),ph=Array.from({length:6},()=>r()*6.283),noise=new Float32Array(N),axis=new Float32Array(N);
 for(const i of points){let x=i%W,y=i/W|0;noise[i]=Math.exp(.39*Math.sin(x*.14+y*.08+ph[0])+.31*Math.sin(y*.21-x*.11+ph[1])+.19*Math.sin(x*.31+y*.25+ph[2])+.09*Math.sin(x*.6-y*.49+ph[3]));axis[i]=.17*Math.sin(x*.11-y*.13+ph[4])+.10*Math.sin(y*.27+x*.19+ph[5]);}
 // Connected geodesic growth: every assigned pixel has a same-region parent.
 const cells=new Uint8Array(N),dist=new Float32Array(N);dist.fill(Infinity);const heap=new Heap();centers.forEach((i,k)=>{dist[i]=0;heap.push([0,i,k+1]);});
 while(heap.a.length){let [d,i,id]=heap.pop();if(cells[i]||d>dist[i]+.0001)continue;cells[i]=id;for(const delta of directions){const j=i+delta;if(!land[j]||cells[j])continue;let anisotropy=1+(Math.abs(delta)===1?1:-1)*(axis[i]+axis[j])*.5;let n=d+(noise[i]+noise[j])*.5*anisotropy/speeds[id-1];if(n<dist[j]){dist[j]=n;heap.push([n,j,id]);}}}
 if(points.some(i=>!cells[i]))return null;
 bendBorders(cells,points,ph,attempt<12?1:attempt<30?.75:.5);
 const region=Array.from({length:count+1},()=>[]),adj=Array.from({length:count+1},()=>new Set());for(const i of points){let v=cells[i];region[v].push(i);for(const d of [1,W]){let u=cells[i+d];if(u&&u!==v){adj[v].add(u);adj[u].add(v);}}}
 const areas=region.slice(1).map(a=>a.length),ratio=Math.max(...areas)/Math.min(...areas);if(Math.min(...areas)<(large?(custom?80:140):(custom?140:320))||(!custom&&ratio<(large?1.8:2.3))||ratio>(custom?12:6.5)||adj.slice(1).some(a=>a.size<1||a.size>8))return null;
 const clear=clearance(cells),castle={},horse={},validHomes=[];
 for(let k=1;k<=count;k++){
  const fits=(i,dx,dy1,dy2)=>{if(clear[i]>Math.max(dx,-dy1,dy2))return true;for(let y=dy1;y<=dy2;y++)for(let x=-dx;x<=dx;x++)if(cells[i+y*W+x]!==k)return false;return true;};
  const cs=region[k].filter(i=>clear[i]>=(large?3:5)&&fits(i,Math.ceil(4*artScale),-Math.ceil(3*artScale),Math.ceil(5*artScale))).sort((a,b)=>clear[b]-clear[a]);
  const hs=region[k].filter(i=>clear[i]>=(large?3:5)&&fits(i,Math.ceil(7*artScale),-Math.ceil(5*artScale),Math.ceil(5*artScale))).sort((a,b)=>clear[b]-clear[a]);
  const options=hs.slice(0,120).concat([...hs].sort((a,b)=>a%W-b%W).slice(0,12),[...hs].sort((a,b)=>b%W-a%W).slice(0,12),[...hs].sort((a,b)=>a-b).slice(0,12),[...hs].sort((a,b)=>b-a).slice(0,12));
  let pair=null,score=-Infinity;for(const c of cs)for(const h of options){
    let dx=Math.abs(c%W-h%W),dy=(h/W|0)-(c/W|0);if(dx<11*artScale&&dy>-8*artScale&&dy<10*artScale)continue;
    let v=2*clear[c]+clear[h]-.08*Math.hypot(dx,dy);if(v>score){pair=[c,h];score=v;}
  }
  if(pair)validHomes.push(k);else if((custom||large)&&cs.length&&hs.length)pair=[cs[0],hs[0]];else if((custom||large)&&cs.length)pair=[cs[0],cs[0]];else return null;castle[k]=[pair[0]%W,pair[0]/W|0];horse[k]=[pair[1]%W,pair[1]/W|0];
 }
 // Disperse six home castles across the landmass, then randomly assign factions.
 if((custom||large)&&validHomes.length<6)return null;
 let first=(custom||large)?validHomes[Math.floor(r()*validHomes.length)]:1+Math.floor(r()*count),homes=[first];while(homes.length<6){let rest=((custom||large)?validHomes:Array.from({length:count},(_,i)=>i+1)).filter(k=>!homes.includes(k));rest.sort((a,b)=>Math.min(...homes.map(k=>near(castle[k],castle[b])))-Math.min(...homes.map(k=>near(castle[k],castle[a]))));homes.push(rest[0]);}
 const labels={},homeIds=shuffle(HOMES,r),others=shuffle(ids.filter(id=>!HOMES.includes(id)),r);homes.forEach((k,i)=>labels[k]=homeIds[i]);let n=0;for(let k=1;k<=count;k++)if(!labels[k])labels[k]=others[n++];
 // Forest footprint must stay inland and avoid starting castle/horse artwork.
 let forest=null,fs=-Infinity;for(const i of points){let x=i%W,y=i/W|0;if(ld[i]<(large?10:13)||x%3||y%3)continue;let pt=[x,y];if(homes.some(k=>near(pt,castle[k])<20*artScale||near(pt,horse[k])<20*artScale))continue;let v=Math.min(...Object.values(castle).map(q=>near(pt,q)))-.2*near(pt,[106,115]);if(v>fs){forest=pt;fs=v;}}
 if(!forest)return null;
 const out=new Uint8Array(N),neighbors={},castles={},horses={};for(const i of points)out[i]=labels[cells[i]];for(let k=1;k<=count;k++){let id=labels[k];neighbors[id]=[...adj[k]].map(u=>labels[u]).sort((a,b)=>a-b);castles[id]=castle[k].map(v=>v*S);horses[id]=horse[k].map(v=>v*S);}
 return {type:'random',seed,territoryCount:count,artScale,w:W,h:H,cells:[...out],neighbors,castles,horses,forest:forest.map(v=>v*S),style:['Elongated','Peninsular','Divided','Coastal'][style],attempt:attempt+1};
}
export function randomMap(seed,count=18){sizeIds(count);for(let i=0;i<160;i++){let m=generate(seed>>>0,i,null,count);if(m)return m;}throw Error('Organic map generation exhausted retries: '+seed);}

// Custom land uses the same region-growing and placement engine. The original
// random-map validation remains unchanged.
// Kingdom uploads use the largest safe map rectangle. Uniform nearest-neighbor
// enlargement preserves the outline's aspect ratio, land connections and lake shapes.
function enlargeKingdomMask(mask){
 let left=W,right=-1,top=H,bottom=-1;
 for(let i=0;i<N;i++)if(mask[i]){const x=i%W,y=i/W|0;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
 if(right<left)return new Uint8Array(N);
 const sw=right-left+1,sh=bottom-top+1,scale=Math.min(193/sw,199/sh);
 const tw=Math.max(1,Math.round(sw*scale)),th=Math.max(1,Math.round(sh*scale)),x0=Math.floor((W-tw)/2),y0=32+Math.floor((199-th)/2);
 const land=new Uint8Array(N);
 for(let y=0;y<th;y++)for(let x=0;x<tw;x++){const sx=left+Math.min(sw-1,Math.floor((x+.5)*sw/tw)),sy=top+Math.min(sh-1,Math.floor((y+.5)*sh/th));land[(y0+y)*W+x0+x]=mask[sy*W+sx]?1:0;}
 return land;
}
export function uploadedMap(seed,mask,count=18){
 sizeIds(count);
 if(mask.length!==N)throw Error('Invalid map dimensions.');
 const land=count===40?enlargeKingdomMask(mask):Uint8Array.from(mask,v=>v?1:0),points=[];for(let i=0;i<N;i++)if(land[i])points.push(i);
 if(points.length<(count===12?3000:count===40?7500:4500))throw Error('Island is too small or narrow for '+count+' territories. Try a smaller realm or a wider outline.');
 for(let i=0;i<160;i++){const m=generate(seed>>>0,i,{land,points},count);if(m)return {...m,style:'Uploaded'};}
 throw Error('This outline cannot fit a playable kingdom. Try a smaller realm, a wider island or smaller lake.');
}
