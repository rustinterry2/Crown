// Known World only: independent campaign roster and geographically optimal starts.
export const HISTORICAL_ROSTER=Object.freeze({
 'Charlemagne':{short:'Charlemagne',gender:'male',anchor:[113,108],forest:'Ardennes Forest',asset:'world_charlemagne.webp',flavor:'Frankish emperor whose reign united much of western Europe.'},
 'Joan of Arc':{short:'Joan of Arc',gender:'female',anchor:[110,112],forest:'Forest of Orleans',asset:'world_joan.webp',flavor:'French warrior whose courage rallied a kingdom.'},
 'Genghis Khan':{short:'Genghis Khan',gender:'male',anchor:[174,102],forest:'Khentii Forest',asset:'world_genghis.webp',flavor:'Mongol ruler who united the tribes of the steppe.'},
 'Saladin':{short:'Saladin',gender:'male',anchor:[122,134],forest:'Cedar Forest',asset:'world_saladin.webp',flavor:'Ayyubid sultan renowned for military leadership and statecraft.'},
 'Pachacuti':{short:'Pachacuti',gender:'male',anchor:[56,164],forest:'Andean Forest',asset:'world_pachacuti.webp',flavor:'Inca ruler who transformed a kingdom into a great empire.'},
 'Shaka Zulu':{short:'Shaka Zulu',gender:'male',anchor:[121,179],forest:'Zululand Forest',asset:'world_shaka.webp',flavor:'Zulu king and military reformer of southern Africa.'},
 'Kamehameha I':{short:'Kamehameha',gender:'male',anchor:[18,131],forest:'Sacred Koa Forest',asset:'world_kamehameha.webp',flavor:'Hawaiian monarch who united the Hawaiian islands.'},
 'Wu Zetian':{short:'Wu Zetian',gender:'female',anchor:[177,115],forest:'Imperial Forest',asset:'world_wu.webp',flavor:'Chinese empress who ruled in her own right.'},
 'Hatshepsut':{short:'Hatshepsut',gender:'female',anchor:[123,136],forest:'Sacred Grove',asset:'world_hatshepsut.webp',flavor:'Egyptian pharaoh whose reign fostered trade and monumental building.'},
 'Queen Nzinga':{short:'Nzinga',gender:'female',anchor:[114,165],forest:'Ndongo Forest',asset:'world_nzinga.webp',flavor:'Ruler of Ndongo and Matamba, celebrated for diplomacy and resistance.'},
 'Rani Lakshmibai':{short:'Lakshmibai',gender:'female',anchor:[164,131],forest:'Bundelkhand Forest',asset:'world_lakshmibai.webp',flavor:'Queen of Jhansi and leader in the Indian uprising of 1857.'},
 'Queen Liliuokalani':{short:'Liliuokalani',gender:'female',anchor:[18,131],forest:'Royal Koa Forest',asset:'world_liliuokalani.webp',flavor:'Hawaii’s last reigning monarch and advocate for her kingdom.'}
});
// Independent historical England roster; used only by the custom England map.
export const ENGLAND_ROSTER=Object.freeze({
  "Henry VIII": {
    "short": "Henry VIII",
    "gender": "male",
    "asset": "england_henry.webp",
    "reputation": "Commanding",
    "flavor": "A commanding Tudor king whose reign transformed the English crown."
  },
  "Richard the Lionheart": {
    "short": "Richard I",
    "gender": "male",
    "asset": "england_richard_lionheart.webp",
    "reputation": "Valiant",
    "flavor": "A renowned warrior king whose courage won fame on the crusades."
  },
  "Alfred the Great": {
    "short": "Alfred",
    "gender": "male",
    "asset": "england_alfred.webp",
    "reputation": "Resolute",
    "flavor": "King of Wessex who resisted Viking conquest and fostered learning."
  },
  "William Marshal": {
    "short": "Marshal",
    "gender": "male",
    "asset": "england_marshal.webp",
    "reputation": "Chivalrous",
    "flavor": "A celebrated knight, tournament champion and regent of England."
  },
  "Harold Godwinson": {
    "short": "Harold",
    "gender": "male",
    "asset": "england_harold.webp",
    "reputation": "Defiant",
    "flavor": "The last crowned Anglo-Saxon king, who defended his realm against invasion."
  },
  "Richard III": {
    "short": "Richard III",
    "gender": "male",
    "asset": "england_richard_iii.webp",
    "reputation": "Calculating",
    "flavor": "A Plantagenet king whose reign ended amid the Wars of the Roses."
  },
  "Anne Boleyn": {
    "short": "Anne Boleyn",
    "gender": "female",
    "asset": "england_anne.webp",
    "reputation": "Captivating",
    "flavor": "A Tudor queen whose rise reshaped the politics and faith of England."
  },
  "Boudica": {
    "short": "Boudica",
    "gender": "female",
    "asset": "england_boudica.webp",
    "reputation": "Fearless",
    "flavor": "The Iceni warrior queen who led a rebellion against Roman rule."
  },
  "Aethelflaed": {
    "short": "Aethelflaed",
    "gender": "female",
    "asset": "england_aethelflaed.webp",
    "reputation": "Indomitable",
    "flavor": "Lady of the Mercians, who fortified her realm and led campaigns against the Vikings."
  },
  "Empress Matilda": {
    "short": "Matilda",
    "gender": "female",
    "asset": "england_matilda.webp",
    "reputation": "Determined",
    "flavor": "An imperial widow and claimant to the English throne during the Anarchy."
  },
  "Mary I": {
    "short": "Mary I",
    "gender": "female",
    "asset": "england_mary.webp",
    "reputation": "Unyielding",
    "flavor": "A Tudor queen who rallied her supporters to secure the English throne."
  },
  "Elizabeth I": {
    "short": "Elizabeth I",
    "gender": "female",
    "asset": "england_elizabeth.webp",
    "reputation": "Majestic",
    "flavor": "A Tudor queen whose long reign became an age of exploration and achievement."
  }
});
export const ENGLAND_NAMES=Object.keys(ENGLAND_ROSTER);
export const USA_ROSTER=Object.freeze({
  "George Washington": {
    "short": "Washington",
    "gender": "male",
    "asset": "usa_washington.webp",
    "reputation": "Honorable",
    "flavor": "Revolutionary general and the first president of the United States.",
    "forest": "Potomac Woods"
  },
  "Abraham Lincoln": {
    "short": "Lincoln",
    "gender": "male",
    "asset": "usa_lincoln.webp",
    "reputation": "Steadfast",
    "flavor": "Civil War president who preserved the Union and advanced emancipation.",
    "forest": "Sangamon Woods"
  },
  "Davy Crockett": {
    "short": "Crockett",
    "gender": "male",
    "asset": "usa_crockett.webp",
    "reputation": "Daring",
    "flavor": "Frontiersman, congressman and defender of the Alamo.",
    "forest": "Appalachian Wilderness"
  },
  "James Armistead Lafayette": {
    "short": "Lafayette",
    "gender": "male",
    "asset": "usa_lafayette.webp",
    "reputation": "Resourceful",
    "flavor": "An enslaved Virginian whose intelligence work aided the American Revolution, later granted freedom.",
    "forest": "James River Woods"
  },
  "Sitting Bull": {
    "short": "Sitting Bull",
    "gender": "male",
    "asset": "usa_sitting_bull.webp",
    "reputation": "Indomitable",
    "flavor": "Hunkpapa Lakota leader and symbol of resistance to dispossession.",
    "forest": "Black Hills"
  },
  "Geronimo": {
    "short": "Geronimo",
    "gender": "male",
    "asset": "usa_geronimo.webp",
    "reputation": "Relentless",
    "flavor": "Chiricahua Apache leader renowned for his resistance campaigns.",
    "forest": "Sierra Wilderness"
  },
  "Penelope Stout": {
    "short": "Stout",
    "gender": "female",
    "asset": "usa_stout.webp",
    "reputation": "Resilient",
    "flavor": "An early New Jersey settler remembered in tradition for her remarkable survival.",
    "forest": "Monmouth Woods"
  },
  "Harriet Tubman": {
    "short": "Tubman",
    "gender": "female",
    "asset": "usa_tubman.webp",
    "reputation": "Fearless",
    "flavor": "Abolitionist, Underground Railroad conductor and Union military scout.",
    "forest": "Chesapeake Marshes"
  },
  "Annie Oakley": {
    "short": "Oakley",
    "gender": "female",
    "asset": "usa_oakley.webp",
    "reputation": "Peerless",
    "flavor": "Celebrated American sharpshooter and international performer.",
    "forest": "Darke County Woods"
  },
  "Sacagawea": {
    "short": "Sacagawea",
    "gender": "female",
    "asset": "usa_sacagawea.webp",
    "reputation": "Adventurous",
    "flavor": "Shoshone interpreter who contributed to the Lewis and Clark expedition.",
    "forest": "Rocky Mountain Wilderness"
  },
  "Lozen": {
    "short": "Lozen",
    "gender": "female",
    "asset": "usa_lozen.webp",
    "reputation": "Valiant",
    "flavor": "Chiricahua Apache warrior and strategist who fought alongside her people.",
    "forest": "Apache Highlands"
  },
  "Nancy Ward": {
    "short": "Nancy Ward",
    "gender": "female",
    "asset": "usa_ward.webp",
    "reputation": "Resolute",
    "flavor": "Cherokee warrior and diplomat honored as a Beloved Woman.",
    "forest": "Cherokee Woodlands"
  }
});
export const USA_NAMES=Object.keys(USA_ROSTER);
export const USA_ASSETS=Object.values(USA_ROSTER).map(p=>p.asset);
export const ALL_HISTORICAL_ROSTER=Object.freeze({...HISTORICAL_ROSTER,...ENGLAND_ROSTER,...USA_ROSTER});
export const ENGLAND_ASSETS=Object.values(ENGLAND_ROSTER).map(p=>p.asset);
export const WORLD_RANKS=['Average','Fair','Strong','Excellent'];
export const HISTORICAL_NAMES=Object.keys(HISTORICAL_ROSTER);
export const WORLD_ASSETS=Object.values(HISTORICAL_ROSTER).map(p=>p.asset);
export function worldChoices(rng,kind='known-world'){return rng.shuffle([...(kind==='england-custom'?ENGLAND_NAMES:kind==='united-states'?USA_NAMES:HISTORICAL_NAMES)]).slice(0,4);}
function cloneMap(map){return {...map,cells:[...map.cells],neighbors:Object.fromEntries(Object.entries(map.neighbors).map(([k,v])=>[k,[...v]])),castles:Object.fromEntries(Object.entries(map.castles).map(([k,v])=>[k,[...v]])),horses:Object.fromEntries(Object.entries(map.horses).map(([k,v])=>[k,[...v]])),forest:[...map.forest]};}
// Reverse the same normalized land bounds used by the Known World atlas.
function projection(map){
 let x0=Infinity,y0=Infinity,x1=-1,y1=-1;
 for(let i=0;i<map.cells.length;i++)if(map.cells[i]){let x=i%map.w,y=i/map.w|0;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
 const scale=4;
 return {toGeo:(x,y)=>[17+(x-x0)*183/Math.max(1,x1-x0),64+(y-y0)*137/Math.max(1,y1-y0)],toPixel:(x,y)=>[x0+(x-17)*(x1-x0)/183,y0+(y-64)*(y1-y0)/137],scale};
}
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
// Six strongholds: only permute IDs, preserving all geometry, adjacency and
// faction-specific castle sprites, army policy, income and vassal mechanics.
function relabelHomes(map,permutation){
 const relabel=id=>permutation[id]??id;
 const out=cloneMap(map);
 out.cells=map.cells.map(id=>id?relabel(id):0);
 out.neighbors=Object.fromEntries(Object.entries(map.neighbors).map(([id,ns])=>[relabel(+id),ns.map(relabel).sort((a,b)=>a-b)]));
 for(const key of ['castles','horses'])out[key]=Object.fromEntries(Object.entries(map[key]).map(([id,p])=>[relabel(+id),[...p]]));
 delete out.territoryNames;return out;
}
function forestNear(map,name,proj,homes){
 const target=proj.toPixel(...HISTORICAL_ROSTER[name].anchor);
 const w=map.w,h=map.h,s=proj.scale,clearance=map.artScale||1;
 // Require a fully inland footprint. Do not obscure any starting stronghold
 // or its army artwork. Keep the generator's safe position if no site fits.
 const rx=Math.ceil(48*clearance/s),ry=Math.ceil(32*clearance/s);
 let best=null,bestDist=Infinity;
 for(let y=ry;y<h-ry;y+=2)for(let x=rx;x<w-rx;x+=2){
  if(!map.cells[y*w+x])continue;
  const pt=[x*s,y*s];
  if(homes.some(id=>distance(pt,map.castles[id])<80*clearance||distance(pt,map.horses[id])<80*clearance))continue;
  let ok=true;for(let yy=y-ry;yy<=y+ry&&ok;yy++)for(let xx=x-rx;xx<=x+rx;xx++)if(!map.cells[yy*w+xx]){ok=false;break;}
  if(!ok)continue;
  const d=distance([x,y],target);if(d<bestDist){best=pt;bestDist=d;}
 }
 return best||map.forest;
}
export function prepareWorld(map,choices,selected,rng,minimumAssignment,saxon,norman,enemyRanks){
 if(choices.length!==4||new Set(choices).size!==4||choices.some(n=>!HISTORICAL_ROSTER[n]))throw Error('Invalid Known World choices');
 const human=choices.includes(selected)?selected:rng.choice(choices);
 const allies=rng.shuffle(choices.filter(n=>n!==human)).slice(0,2);
 const enemies=rng.shuffle(HISTORICAL_NAMES.filter(n=>!choices.includes(n))).slice(0,3);
 const active=[human,...allies,...enemies],homes=[...saxon,...norman],slots=[...saxon,...norman];
 const ranks=Object.fromEntries(choices.map((n,i)=>[n,WORLD_RANKS[i]]));
 const eRanks=rng.shuffle([...enemyRanks]).slice(0,3);enemies.forEach((n,i)=>ranks[n]=eRanks[i]);
 const unused=HISTORICAL_NAMES.filter(n=>!active.includes(n)),opposite=n=>HISTORICAL_ROSTER[n].gender!==HISTORICAL_ROSTER[human].gender;
 const eligible=unused.filter(n=>unused.some(other=>other!==n&&opposite(other)));
 const benefactor=rng.choice(eligible);
 const rescuePool=unused.filter(n=>n!==benefactor&&opposite(n));
 const proj=projection(map);
 const points=homes.map(id=>proj.toGeo(map.castles[id][0]/proj.scale,map.castles[id][1]/proj.scale));
 const match=minimumAssignment(active.map(n=>points.map(p=>distance(HISTORICAL_ROSTER[n].anchor,p))));
 const permutation=Object.fromEntries(match.map((index,i)=>[homes[index],slots[i]]));
 const mapped=relabelHomes(map,permutation);
 mapped.forest=forestNear(mapped,benefactor,projection(mapped),homes);
 const homeGeo=Object.fromEntries(homes.map(id=>[id,proj.toGeo(mapped.castles[id][0]/proj.scale,mapped.castles[id][1]/proj.scale)]));
 return {map:mapped,world:{human,allies,enemies,ranks,benefactor,rescuePool,homeGeo,forest:HISTORICAL_ROSTER[benefactor].forest,shorts:Object.fromEntries(active.map(n=>[n,HISTORICAL_ROSTER[n].short]))}};
}
// Pair eligible allied houses and an unused opposite-gender character with
// the closest living hostile stronghold. Geography influences the pairing,
// never the established rescue eligibility or land/garrison reward.
export function royalRescue(game,allies,rng){
 if(!game.world||!allies.length)return null;
 const foes=Object.keys(game.lords).filter(n=>game.lords[n].alive&&game.lords[n].faction==='Norman');
 if(!foes.length)return null;
 if(game.world.kind==='england-custom'||game.world.kind==='united-states'){
   const eligible=game.world.rescuePool.filter(n=>game.world.kind==='united-states'?USA_ROSTER[n]?.gender!==USA_ROSTER[game.human]?.gender:englandRescueCompatible(game.human,n));
   if(!eligible.length)return null;
   return {name:rng.choice(eligible),ally:rng.choice(allies),captiveHome:game.lords[rng.choice(foes)].home_province};
 }
 const choices=[];
 for(const name of game.world.rescuePool)for(const ally of allies){
  const a=HISTORICAL_ROSTER[name].anchor,allyId=game.lords[ally].home_province;
  const ranked=foes.map(n=>({id:game.lords[n].home_province,d:distance(a,game.world.homeGeo[game.lords[n].home_province])})).sort((a,b)=>a.d-b.d);
  choices.push({name,ally,captiveHome:ranked[0].id,cost:ranked[0].d+.35*distance(a,game.world.homeGeo[allyId])});
 }
 choices.sort((a,b)=>a.cost-b.cost);
 const good=choices.filter(c=>c.cost<=choices[0].cost+12);
 return rng.choice(good);
}

// Historical England: no geographic weighting. Prevent only close-relative
// rescue unions; the rest of the campaign is an alternate historical setting.
const ENGLAND_KIN=[['Henry VIII','Elizabeth I'],['Henry VIII','Mary I'],['Alfred the Great','Aethelflaed'],['Richard the Lionheart','Empress Matilda']];
export function englandRescueCompatible(human,name){
 return ENGLAND_ROSTER[human]?.gender!==ENGLAND_ROSTER[name]?.gender&&!ENGLAND_KIN.some(pair=>pair.includes(human)&&pair.includes(name));
}
export function prepareEngland(map,choices,selected,rng,saxon,norman,enemyRanks){
 return prepareRandomHistorical(map,choices,selected,rng,saxon,norman,enemyRanks,'england-custom',ENGLAND_ROSTER,ENGLAND_NAMES,englandRescueCompatible);
}
export function prepareUSA(map,choices,selected,rng,saxon,norman,enemyRanks){
 return prepareRandomHistorical(map,choices,selected,rng,saxon,norman,enemyRanks,'united-states',USA_ROSTER,USA_NAMES,(h,n)=>USA_ROSTER[h].gender!==USA_ROSTER[n].gender);
}
function prepareRandomHistorical(map,choices,selected,rng,saxon,norman,enemyRanks,kind,roster,names,compatible){
 if(choices.length!==4||new Set(choices).size!==4||choices.some(n=>!roster[n]))throw Error('Invalid historical choices');
 const human=choices.includes(selected)?selected:rng.choice(choices);
 let allies,enemies,unused,rescueCandidates;
 // Reserve a valid opposite-gender character without biasing the human draw.
 for(let attempt=0;attempt<200;attempt++){
   allies=rng.shuffle(choices.filter(n=>n!==human)).slice(0,2);
   enemies=rng.shuffle(names.filter(n=>!choices.includes(n))).slice(0,3);
   const active=[human,...allies,...enemies];
   unused=names.filter(n=>!active.includes(n));
   rescueCandidates=unused.filter(n=>compatible(human,n));
   if(rescueCandidates.length)break;
 }
 if(!rescueCandidates.length)throw Error('No eligible royal rescue character');
 const benefactor=rng.choice(unused.filter(n=>rescueCandidates.some(other=>other!==n)));
 const rescuePool=rescueCandidates.filter(n=>n!==benefactor);
 const ranks=Object.fromEntries(choices.map((n,i)=>[n,WORLD_RANKS[i]]));
 const eRanks=rng.shuffle([...enemyRanks]).slice(0,3);enemies.forEach((n,i)=>ranks[n]=eRanks[i]);
 const homes=[...saxon,...norman],shuffled=rng.shuffle([...homes]);
 const permutation=Object.fromEntries(shuffled.map((id,i)=>[id,homes[i]]));
 const mapped=relabelHomes(map,permutation);
 return {map:mapped,world:{kind,human,allies,enemies,ranks,benefactor,rescuePool,forest:kind==='united-states'?'The Wilderness':'Greenwood Forest',shorts:Object.fromEntries([human,...allies,...enemies].map(n=>[n,roster[n].short]))}};
}
