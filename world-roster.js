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
  "Edward VI": {
    "short": "Edward VI",
    "gender": "male",
    "asset": "england_edward_vi.webp",
    "reputation": "Timid",
    "flavor": "A young Tudor king who inherited the crown at the age of nine."
  },
  "Saint Patrick": {
    "short": "Saint Patrick",
    "gender": "male",
    "asset": "england_saint_patrick.webp",
    "reputation": "Jovial",
    "flavor": "A British-born missionary remembered as the patron saint of Ireland."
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
// American Revolution: immutable initial allegiances; Arnold is AI-only.
export const ARNOLD='Benedict Arnold';
export const ARNOLD_LOYALIST_ASSET='rev_arnold_loyalist.webp';
export const USA_ROSTER=Object.freeze({
  "George Washington": {
    "short": "Washington",
    "gender": "male",
    "asset": "rev_washington.webp",
    "reputation": "Steadfast",
    "flavor": "Commander of the Continental Army.",
    "faction": "Patriot"
  },
  "Benjamin Franklin": {
    "short": "Franklin",
    "gender": "male",
    "asset": "rev_franklin.webp",
    "reputation": "Diplomatic",
    "flavor": "Statesman, inventor and diplomat who helped secure French support.",
    "faction": "Patriot"
  },
  "Alexander Hamilton": {
    "short": "Hamilton",
    "gender": "male",
    "asset": "rev_hamilton.webp",
    "reputation": "Resourceful",
    "flavor": "Continental officer and advocate for a stronger union.",
    "faction": "Patriot"
  },
  "James Armistead Lafayette": {
    "short": "Lafayette",
    "gender": "male",
    "asset": "rev_lafayette.webp",
    "reputation": "Resourceful",
    "flavor": "Intelligence agent whose work aided the American Revolution.",
    "faction": "Patriot"
  },
  "Nathanael Greene": {
    "short": "Greene",
    "gender": "male",
    "asset": "rev_greene.webp",
    "reputation": "Resolute",
    "flavor": "A Continental general renowned for his strategic leadership in the Southern campaign.",
    "faction": "Patriot"
  },
  "Deborah Sampson": {
    "short": "Sampson",
    "gender": "female",
    "asset": "rev_sampson.webp",
    "reputation": "Fearless",
    "flavor": "Soldier who served in the Continental Army disguised as a man.",
    "faction": "Patriot"
  },
  "Benedict Arnold": {
    "short": "Arnold",
    "gender": "male",
    "asset": "rev_arnold_patriot.webp",
    "reputation": "Bold",
    "flavor": "A talented Continental commander whose allegiance will be tested.",
    "faction": "Patriot"
  },
  "Thomas Hutchinson": {
    "short": "Hutchinson",
    "gender": "male",
    "asset": "rev_hutchinson.webp",
    "reputation": "Resolute",
    "flavor": "Royal governor of Massachusetts and defender of British authority.",
    "faction": "Loyalist"
  },
  "Joseph Galloway": {
    "short": "Galloway",
    "gender": "male",
    "asset": "rev_galloway.webp",
    "reputation": "Diplomatic",
    "flavor": "Colonial politician who supported reconciliation with Britain and later the Crown.",
    "faction": "Loyalist"
  },
  "John Butler": {
    "short": "Butler",
    "gender": "male",
    "asset": "rev_butler.webp",
    "reputation": "Formidable",
    "flavor": "Commander of a Loyalist ranger regiment.",
    "faction": "Loyalist"
  },
  "Peggy Shippen": {
    "short": "Peggy Shippen",
    "gender": "female",
    "asset": "rev_shippen.webp",
    "reputation": "Resourceful",
    "flavor": "Philadelphia Loyalist who helped facilitate Arnold's secret dealings.",
    "faction": "Loyalist"
  },
  "Molly Brant": {
    "short": "Molly Brant",
    "gender": "female",
    "asset": "rev_brant.webp",
    "reputation": "Diplomatic",
    "flavor": "Mohawk leader and diplomat who supported the British alliance.",
    "faction": "Loyalist"
  }
});
export const USA_NAMES=Object.keys(USA_ROSTER);
export const USA_PATRIOTS=Object.freeze(USA_NAMES.filter(n=>USA_ROSTER[n].faction==='Patriot'&&n!==ARNOLD));
export const USA_LOYALISTS=Object.freeze(USA_NAMES.filter(n=>USA_ROSTER[n].faction==='Loyalist'));
// The Oneida are an independent nation, represented by fictional artwork.
export const ONEIDA='The Oneida';
const USA_HELPER=ONEIDA;
const USA_HELPER_RECORD=Object.freeze({short:'Oneida',asset:'usa_sacagawea.webp',reputation:'Steadfast',flavor:'The Oneida Nation supports the Patriot cause while retaining its own sovereignty. This portrait represents a fictional delegate.'});
export const ONEIDA_HALF_W=36,ONEIDA_HALF_H=24;
export function oneidaCenter(map){
 const scale=map.artScale||1,castles=Object.values(map.castles);
 let best=null;
 for(let y=352;y<=504;y+=4)for(let x=596;x<=744;x+=4){
   if(!map.cells[Math.floor(y/4)*map.w+Math.floor(x/4)])continue;
   if(castles.some(([cx,cy])=>Math.abs(cx-x)<=ONEIDA_HALF_W+20*scale+5&&Math.abs(cy-y)<=ONEIDA_HALF_H+24*scale+5))continue;
   const score=Math.hypot(x-660,y-440);
   if(!best||score<best.score)best={point:[x,y],score};
 }
 if(best)return best.point;
 // Rare crowded maps: use nearby open parchment rather than obscure a castle.
 for(let y=336;y<=520;y+=4)for(let x=580;x<=780;x+=4){
   if(castles.some(([cx,cy])=>Math.abs(cx-x)<=ONEIDA_HALF_W+20*scale+5&&Math.abs(cy-y)<=ONEIDA_HALF_H+24*scale+5))continue;
   const score=Math.hypot(x-660,y-440);
   if(!best||score<best.score)best={point:[x,y],score};
 }
 return best?.point||[776,340];
}
export const USA_ASSETS=[...Object.values(USA_ROSTER).map(p=>p.asset),ARNOLD_LOYALIST_ASSET,USA_HELPER_RECORD.asset];
export const ENGLAND_NAMES=Object.keys(ENGLAND_ROSTER);
// Non-playable collective, excluded from every character draw.
export const SEA_PEOPLE='The Sea People';
export const SCOTS='The Scots';
export const SCOTS_FORT_HALF_W=36;
export const SCOTS_FORT_TOP=36;
export const SCOTS_FORT_BOTTOM=27;
// Place the palisade on the northeastern coast, just overlapping land, but
// never over any territory's castle position (including future castles).
export function scotsFortCenter(map){
 const scale=map.artScale||1,castles=Object.values(map.castles);
 let best=null;
 for(let y=180;y<=300;y+=4)for(let x=540;x<=650;x+=4){
   if(castles.some(([cx,cy])=>cx+20*scale>=x-36&&cx-20*scale<=x+36&&cy+24*scale>=y-36&&cy-18*scale<=y+27))continue;
   let inside=0,total=0;
   // Count land under the main body of the fort, not its flag.
   for(let yy=y-10;yy<=y+24;yy+=4)for(let xx=x-36;xx<=x+32;xx+=4){
     total++;if(map.cells[Math.floor(yy/4)*map.w+Math.floor(xx/4)])inside++;
   }
   const share=inside/total;
   if(share<.025||share>.23)continue;
   const score=Math.hypot(x-580,y-204)+Math.abs(share-.10)*60;
   if(!best||score<best.score)best={point:[x,y],score};
 }
 // The fixed coastline always has eligible edge points; preserve a usable
 // external hotspot if an unusual generated castle arrangement blocks them.
 return best?.point||[608,196];
}
export const SEA_BOAT_CENTER=Object.freeze([576,652]);
export const PACIFIC_ROSTER=Object.freeze({
  "Temoana":{"short":"Temoana","gender":"male","asset":"pacific_temoana.webp","origin":"Marquesas Islands","rank":"Excellent","reputation":"Commanding","flavor":"A commanding chief of the Marquesas Islands."},
  "Queen Liliuokalani":{"short":"Liliuokalani","gender":"female","asset":"world_liliuokalani.webp","origin":"Hawaii","rank":"Excellent","reputation":"Dignified","flavor":"Hawaii's last reigning monarch and advocate for her kingdom."},
  "Hotu Matua":{"short":"Hotu Matua","gender":"male","asset":"pacific_hotu_matua.webp","origin":"Rapa Nui","rank":"Strong","reputation":"Pioneering","flavor":"The legendary founding ruler and voyager of Rapa Nui."},
  "Makea Takau Ariki":{"short":"Makea Takau","gender":"female","asset":"pacific_makea_takau_ariki.webp","origin":"Cook Islands","rank":"Strong","reputation":"Diplomatic","flavor":"A paramount chief of the Cook Islands."},
  "Queen Salamasina":{"short":"Salamasina","gender":"female","asset":"pacific_salamasina.webp","origin":"Samoa","rank":"Fair","reputation":"Revered","flavor":"A renowned Samoan ruler remembered for uniting chiefly titles."},
  "Pomare II":{"short":"Pomare II","gender":"male","asset":"pacific_pomare.webp","origin":"Tahiti","rank":"Fair","reputation":"Ambitious","flavor":"A Tahitian monarch who consolidated royal authority."},
  "George Tupou I":{"short":"George Tupou","gender":"male","asset":"pacific_george_tupou.webp","origin":"Tonga","rank":"Average","reputation":"Unifying","flavor":"The unifier and founding monarch of modern Tonga."},
  "Kupe":{"short":"Kupe","gender":"male","asset":"pacific_kupe.webp","origin":"New Zealand","rank":"Average","reputation":"Adventurous","flavor":"A legendary navigator associated with the discovery of Aotearoa."},
  "Ingava":{"short":"Ingava","gender":"male","asset":"pacific_ingava.webp","origin":"Solomon Islands","rank":"Average","reputation":"Jovial","flavor":"A renowned Solomon Islands chief associated with maritime leadership."},
  "Tem Binoka":{"short":"Tem Binoka","gender":"male","asset":"pacific_tem_binoka.webp","origin":"Gilbert Islands","rank":"Fair","reputation":"Shrewd","flavor":"A powerful ruler of Abemama in the Gilbert Islands."},
  "Ataï":{"short":"Ataï","gender":"male","asset":"pacific_atai.webp","origin":"New Caledonia","rank":"Strong","reputation":"Defiant","flavor":"A Kanak chief remembered for leading resistance in New Caledonia."},
  "Seru Cakobau":{"short":"Seru Cakobau","gender":"male","asset":"pacific_seru_cakobau.webp","origin":"Fiji","rank":"Excellent","reputation":"Imperious","flavor":"A prominent Fijian chief and monarch who united much of Fiji."},
  "Isokelekel":{"short":"Isokelekel","gender":"male","asset":"pacific_isokelekel.webp","origin":"Caroline Islands","rank":"Strong","reputation":"Dauntless","flavor":"A legendary conqueror and founding ruler of the Nahnmwarki dynasty of Pohnpei."},
  "Hurao":{"short":"Hurao","gender":"male","asset":"pacific_hurao.webp","origin":"Mariana Islands","rank":"Fair","reputation":"Unyielding","flavor":"A Chamorro leader remembered for resisting Spanish rule in Guam."},
  "Koloka Naime":{"short":"Koloka Naime","gender":"female","asset":"pacific_koloka_naime.webp","origin":"New Guinea","rank":"Strong","reputation":"Vigilant","flavor":"A respected hereditary chief of Nara in New Guinea."},
  "Bilung Ngerdokou":{"short":"Bilung Ngerdokou","gender":"female","asset":"pacific_bilung_ngerdokou.webp","origin":"Palau","rank":"Fair","reputation":"Sagacious","flavor":"A Palauan chiefly matriarch associated with the hereditary title of Bilung."},
  "Dorothy Kabua":{"short":"Dorothy Kabua","gender":"female","asset":"pacific_dorothy_kabua.webp","origin":"Marshall Islands","rank":"Excellent","reputation":"Resolute","flavor":"A hereditary Marshallese female chief remembered for her political advocacy."},
  "Roi Mata":{"short":"Roi Mata","gender":"male","asset":"pacific_roi_mata.webp","origin":"Vanuatu","rank":"Average","reputation":"Venerable","flavor":"A renowned traditional chief of central Vanuatu remembered for uniting communities."}
});
export const PACIFIC_ASSETS=Object.values(PACIFIC_ROSTER).filter(p=>p.asset.startsWith('pacific_')).map(p=>p.asset);
export const ALL_HISTORICAL_ROSTER=Object.freeze({...Object.fromEntries(Object.entries(PACIFIC_ROSTER).filter(([n])=>n!=='Queen Liliuokalani')),...HISTORICAL_ROSTER,...ENGLAND_ROSTER,...USA_ROSTER,[USA_HELPER]:USA_HELPER_RECORD,'Vikings':Object.freeze({short:'Vikings',asset:'viking_chieftain.webp',flavor:'An independent Norse warband that owes allegiance to no crown.'}),[SCOTS]:Object.freeze({short:'Scots',asset:'scots_portrait.webp',flavor:'Fierce warriors of the northern borderlands, bound by their own honor. They lend their strength to the Royalists.'}),[SEA_PEOPLE]:Object.freeze({short:'Sea People',asset:'sea_people_portrait.webp',flavor:'Mysterious mariners from beyond the horizon. Their archers aid the Sovereigns, but their origins remain unknown.'})});
export const ENGLAND_ASSETS=Object.values(ENGLAND_ROSTER).map(p=>p.asset);
export const WORLD_RANKS=['Average','Fair','Strong','Excellent'];
// Custom England and American Revolution Patriots have character-specific starting tiers.
export const ENGLAND_START_RANK=Object.freeze({
  "Richard III": "Average",
  "Mary I": "Average",
  "Harold Godwinson": "Average",
  "Saint Patrick": "Average",
  "Anne Boleyn": "Fair",
  "Henry VIII": "Fair",
  "Edward VI": "Fair",
  "Elizabeth I": "Strong",
  "Alfred the Great": "Strong",
  "Empress Matilda": "Strong",
  "Boudica": "Strong",
  "Richard the Lionheart": "Excellent",
  "Aethelflaed": "Excellent",
  "William Marshal": "Excellent"
});
export const USA_START_RANK=Object.freeze({
  "Deborah Sampson": "Average",
  "Nathanael Greene": "Fair",
  "James Armistead Lafayette": "Fair",
  "Alexander Hamilton": "Strong",
  "Benjamin Franklin": "Strong",
  "George Washington": "Excellent"
});
export function choiceRanks(choices,kind){
 if(kind==='pacific-islands')return Object.fromEntries(choices.map(n=>[n,PACIFIC_ROSTER[n].rank]));
 const fixed=kind==='england-custom'?ENGLAND_START_RANK:kind==='united-states'?USA_START_RANK:null;
 if(fixed)return Object.fromEntries(choices.map(n=>[n,fixed[n]]));
 return Object.fromEntries(choices.map((n,i)=>[n,WORLD_RANKS[i]]));
}
export const HISTORICAL_NAMES=Object.keys(HISTORICAL_ROSTER);
export const WORLD_ASSETS=Object.values(HISTORICAL_ROSTER).map(p=>p.asset);
export function worldChoices(rng,kind='known-world',map=null){
 if(kind==='pacific-islands'){
   const home=n=>map?.homeByOrigin?.[PACIFIC_ROSTER[n].origin]??PACIFIC_ROSTER[n].origin;
   const pool=WORLD_RANKS.map(rank=>rng.shuffle(Object.keys(PACIFIC_ROSTER).filter(n=>PACIFIC_ROSTER[n].rank===rank)));
   function pick(i,chosen,used){if(i===pool.length)return chosen;
     for(const n of pool[i]){const id=home(n);if(used.has(id))continue;const result=pick(i+1,[...chosen,n],new Set([...used,id]));if(result)return result;}
     return null;
   }
   const chosen=pick(0,[],new Set());if(!chosen)throw Error('No distinct Pacific chiefdoms for all four ranks');return chosen;
 }
 if(kind==='england-custom'||kind==='united-states'){
   // Draw one uniformly random member of each fixed tier in rank order.
   const england=kind==='england-custom',fixed=england?ENGLAND_START_RANK:USA_START_RANK;
   const shuffled=rng.shuffle([...(england?ENGLAND_NAMES:USA_PATRIOTS)]);
   return WORLD_RANKS.map(rank=>shuffled.find(name=>fixed[name]===rank));
 }
 return rng.shuffle([...HISTORICAL_NAMES]).slice(0,4);
}
// Pacific setup offers exactly one commander of each tier. Retain six active houses.
export function preparePacific(map,choices,selected,rng){
 if(choices.length!==4||new Set(choices).size!==4||choices.some((n,i)=>PACIFIC_ROSTER[n]?.rank!==WORLD_RANKS[i]))throw Error('Invalid Pacific choices');
 const human=choices.includes(selected)?selected:rng.choice(choices);
 const allies=rng.shuffle(choices.filter(n=>n!==human)).slice(0,2);
 const homeByName=map.homeByOrigin||Object.fromEntries(Object.entries(map.territoryNames).map(([id,place])=>[place.name,Number(id)]));
 const used=new Set([human,...allies].map(n=>homeByName[PACIFIC_ROSTER[n].origin]));
 const enemies=[];
 for(const n of rng.shuffle(Object.keys(PACIFIC_ROSTER).filter(n=>!choices.includes(n)))){
   const id=homeByName[PACIFIC_ROSTER[n].origin];if(used.has(id))continue;used.add(id);enemies.push(n);if(enemies.length===3)break;
 }
 const active=[human,...allies,...enemies];
 const homes=Object.fromEntries(active.map(n=>[n,homeByName[PACIFIC_ROSTER[n].origin]]));
 if(map.originAnchors){map=cloneMap(map);for(const n of active){const anchor=map.originAnchors[PACIFIC_ROSTER[n].origin],id=homes[n];map.castles[id]=[...anchor.castle];map.horses[id]=[...anchor.horse];}}
 if(active.length!==6||active.some(n=>!map.neighbors[homes[n]])||new Set(Object.values(homes)).size!==active.length)throw Error('Invalid Pacific historical homes');
 return {map,world:{kind:'pacific-islands',human,allies,enemies,homes,ranks:choiceRanks(active,'pacific-islands'),forest:'',shorts:Object.fromEntries(active.map(n=>[n,PACIFIC_ROSTER[n].short]))}};
}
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
// Resolve the Atlantic passage from the actual east-facing Brazilian and
// west-facing African coast cells, after the territory IDs are reassigned.
export function atlanticPassage(map){
 const proj=projection(map),af=[],br=[],{w,h,cells}=map;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const id=cells[y*w+x];if(!id)continue;
   const [gx,gy]=proj.toGeo(x,y);
   if(gx>=88&&gx<=115&&gy>=138&&gy<=158&&!cells[y*w+x-1])af.push({id,x,y,gx,gy});
   if(gx>=60&&gx<88&&gy>=150&&gy<=178&&!cells[y*w+x+1])br.push({id,x,y,gx,gy});
 }
 let best=null;
 for(const a of af)for(const b of br){
   if(a.id===b.id||map.neighbors[a.id].includes(b.id)||a.x-b.x<5)continue;
   const dx=b.x-a.x,dy=b.y-a.y,n=Math.max(Math.abs(dx),Math.abs(dy))*2;
   let clear=true;
   for(let i=1;i<n;i++){
     const x=Math.floor(a.x+.5+dx*i/n),y=Math.floor(a.y+.5+dy*i/n);
     if((x===a.x&&y===a.y)||(x===b.x&&y===b.y))continue;
     if(cells[y*w+x]){clear=false;break;}
   }
   if(!clear)continue;
   const score=Math.hypot(a.gx-94,a.gy-148)+Math.hypot(b.gx-77,b.gy-162)+.15*Math.hypot(a.gx-b.gx,a.gy-b.gy);
   if(!best||score<best.score)best={score,ids:[a.id,b.id],points:[[a.x*4+2,a.y*4+2],[b.x*4+2,b.y*4+2]]};
 }
 if(!best)throw Error('Could not locate an unobstructed Atlantic passage');
 return {ids:best.ids,points:best.points};
}
export function prepareWorld(map,choices,selected,rng,minimumAssignment,saxon,norman,enemyRanks){
 if(choices.length!==4||new Set(choices).size!==4||choices.some(n=>!HISTORICAL_ROSTER[n]))throw Error('Invalid Known World choices');
 const human=choices.includes(selected)?selected:rng.choice(choices);
 const allies=rng.shuffle(choices.filter(n=>n!==human)).slice(0,2);
 const enemies=rng.shuffle(HISTORICAL_NAMES.filter(n=>!choices.includes(n))).slice(0,3);
 const active=[human,...allies,...enemies],homes=[...saxon,...norman],slots=[...saxon,...norman];
 const ranks=Object.fromEntries(choices.map((n,i)=>[n,WORLD_RANKS[i]]));
 const eRanks=rng.shuffle([...enemyRanks]).slice(0,3);enemies.forEach((n,i)=>ranks[n]=eRanks[i]);
 const benefactor=SEA_PEOPLE;
 const proj=projection(map);
 const points=homes.map(id=>proj.toGeo(map.castles[id][0]/proj.scale,map.castles[id][1]/proj.scale));
 const match=minimumAssignment(active.map(n=>points.map(p=>distance(HISTORICAL_ROSTER[n].anchor,p))));
 const permutation=Object.fromEntries(match.map((index,i)=>[homes[index],slots[i]]));
 const mapped=relabelHomes(map,permutation);
 mapped.boat=[...SEA_BOAT_CENTER];
 delete mapped.forest;
 const homeGeo=Object.fromEntries(homes.map(id=>[id,proj.toGeo(mapped.castles[id][0]/proj.scale,mapped.castles[id][1]/proj.scale)]));
 const atlantic=atlanticPassage(mapped);
 return {map:mapped,world:{kind:'known-world',human,allies,enemies,ranks,benefactor,homeGeo,atlantic,forest:'Indian Ocean',shorts:Object.fromEntries(active.map(n=>[n,HISTORICAL_ROSTER[n].short]))}};
}
// Pair eligible allied houses and an unused opposite-gender character with
// the closest living hostile stronghold. Geography influences the pairing,
// never the established rescue eligibility or land/garrison reward.
// The engine's original maidenCandidates() determines timing and eligible allies.
export function goldRaidTarget(game,ally){
 if(game.world?.kind!=='known-world'||!game.maidenCandidates().includes(ally))return null;
 const origin=game.world.homeGeo[game.lords[ally].home_province];
 const foes=Object.keys(game.lords).filter(n=>{
   const p=game.lords[n],home=game.provinces[p.home_province];
   return p.alive&&p.faction==='Norman'&&home?.owner===n&&home.home_castle;
 });
 foes.sort((a,b)=>distance(origin,game.world.homeGeo[game.lords[a].home_province])-distance(origin,game.world.homeGeo[game.lords[b].home_province])||a.localeCompare(b));
 return foes.length?{ally,enemy:foes[0],targetHome:game.lords[foes[0]].home_province}:null;
}
export function royalRescue(game,allies,rng){
 if(!game.world||game.world.kind!=='united-states'||!game.world.rescuePool?.length||!allies.length)return null;
 const foes=Object.keys(game.lords).filter(n=>game.lords[n].alive&&game.lords[n].faction==='Norman');
 if(!foes.length)return null;
 if(['england-custom','united-states'].includes(game.world.kind)){
   const eligible=game.world.rescuePool.filter(n=>game.world.kind==='england-custom'?englandRescueCompatible(game.human,n):USA_ROSTER[game.human].gender!==USA_ROSTER[n].gender);
   if(!eligible.length)return null;
   return {name:rng.choice(eligible),ally:rng.choice(allies),captiveHome:game.lords[rng.choice(foes)].home_province};
 }
 return null;
}

// Historical England: no geographic weighting. Prevent only close-relative
// rescue unions; the rest of the campaign is an alternate historical setting.
const ENGLAND_KIN=[['Henry VIII','Elizabeth I'],['Henry VIII','Mary I'],['Alfred the Great','Aethelflaed'],['Richard the Lionheart','Empress Matilda'],['Henry VIII','Edward VI'],['Edward VI','Mary I'],['Edward VI','Elizabeth I']];
export function englandRescueCompatible(human,name){
 return ENGLAND_ROSTER[human]?.gender!==ENGLAND_ROSTER[name]?.gender&&!ENGLAND_KIN.some(pair=>pair.includes(human)&&pair.includes(name));
}
// Exterior-water flood fill excludes enclosed lakes and identifies real coast.
export function vikingCoasts(map){
 const {w,h,cells}=map,water=new Uint8Array(w*h),queue=[];
 const add=i=>{if(!cells[i]&&!water[i]){water[i]=1;queue.push(i);}};
 for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}
 for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}
 for(let j=0;j<queue.length;j++){const i=queue[j],x=i%w,y=i/w|0;if(x>0)add(i-1);if(x<w-1)add(i+1);if(y>0)add(i-w);if(y<h-1)add(i+w);}
 const coasts={};
 for(let i=0;i<cells.length;i++){
  const id=cells[i];if(!id)continue;const x=i%w,y=i/w|0;
  for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const xx=x+dx,yy=y+dy;if(xx<0||xx>=w||yy<0||yy>=h||!water[yy*w+xx])continue;
   // Favor a clear offshore rectangle for the eventual longship icon.
   const bx=x+dx*8,by=y+dy*8;
   if(bx<8||bx>w-9||by<32||by>h-10)continue;
   let clear=0;for(let oy=-5;oy<=5;oy++)for(let ox=-7;ox<=7;ox++)if(water[(by+oy)*w+bx+ox])clear++;
   const score=clear-Math.hypot(bx-w/2,by-h/2)*.01;
   if(!coasts[id]||score>coasts[id].score)coasts[id]={shore:[x*4+2,y*4+2],boat:[bx*4+2,by*4+2],score};
  }
 }
 return coasts;
}
export function prepareEngland(map,choices,selected,rng,saxon,norman,enemyRanks){
 const p=prepareUnanchored(map,choices,selected,rng,saxon,norman,enemyRanks,'england-custom');
 p.world.vikingCoasts=vikingCoasts(p.map);
 return p;
}
export function prepareUSA(map,choices,selected,rng,saxon,norman,enemyRanks,difficulty='easy'){
 if(choices.length!==4||new Set(choices).size!==4||choices.some(n=>!USA_PATRIOTS.includes(n)))throw Error('Invalid Patriot choices');
 const human=choices.includes(selected)?selected:rng.choice(choices);
 const allyCount={easy:3,medium:2,hard:1}[difficulty];
 if(!allyCount)throw Error('Invalid difficulty');
 // Six starting commanders: Arnold is always an independent AI Patriot.
 const allies=[ARNOLD,...rng.shuffle(choices.filter(n=>n!==human)).slice(0,allyCount-1)];
 const enemies=rng.shuffle([...USA_LOYALISTS]).slice(0,5-allyCount);
 const ranks=choiceRanks(choices,'united-states');
 ranks[ARNOLD]='Strong';
 const eRanks=rng.shuffle([...enemyRanks]).slice(0,enemies.length);
 enemies.forEach((n,i)=>ranks[n]=eRanks[i]);
 const homes=[...saxon,...norman],shuffled=rng.shuffle([...homes]);
 const permutation=Object.fromEntries(shuffled.map((id,i)=>[id,homes[i]]));
 const mapped=relabelHomes(map,permutation);
 mapped.longhouse=oneidaCenter(mapped);delete mapped.forest;
 return {map:mapped,world:{kind:'united-states',human,allies,enemies,ranks,benefactor:USA_HELPER,forest:'Oneida Longhouse',shorts:Object.fromEntries([human,...allies,...enemies].map(n=>[n,USA_ROSTER[n].short]))}};
}
function prepareUnanchored(map,choices,selected,rng,saxon,norman,enemyRanks,kind){
 const american=kind==='united-states',roster=american?USA_ROSTER:ENGLAND_ROSTER,names=Object.keys(roster);
 const compatible=(a,b)=>american?roster[a].gender!==roster[b].gender:englandRescueCompatible(a,b);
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
   if(!american||rescueCandidates.length)break;
 }
 if(american&&!rescueCandidates.length)throw Error('No eligible royal rescue character');
 const benefactor=american?rng.choice(unused.filter(n=>rescueCandidates.some(other=>other!==n))):SCOTS;
 const rescuePool=rescueCandidates.filter(n=>n!==benefactor);
 const ranks=choiceRanks(choices,kind);
 const eRanks=rng.shuffle([...enemyRanks]).slice(0,3);
 enemies.forEach((n,i)=>ranks[n]=kind==='england-custom'?ENGLAND_START_RANK[n]:eRanks[i]);
 const homes=[...saxon,...norman],shuffled=rng.shuffle([...homes]);
 const permutation=Object.fromEntries(shuffled.map((id,i)=>[id,homes[i]]));
 const mapped=relabelHomes(map,permutation);
 if(!american){mapped.fort=scotsFortCenter(mapped);delete mapped.forest;}
 return {map:mapped,world:{kind,human,allies,enemies,ranks,benefactor,...(american?{rescuePool}:{}),forest:american?'The Wilderness':'Scottish Fort',shorts:Object.fromEntries([human,...allies,...enemies].map(n=>[n,roster[n].short]))}};
}


// Six Realms crossover: the selected ruler determines the story, not the geography.
const SIX_WORLD_RANKS=Object.freeze({'Charlemagne':'Excellent','Joan of Arc':'Strong','Genghis Khan':'Excellent','Saladin':'Excellent','Pachacuti':'Strong','Shaka Zulu':'Strong','Kamehameha I':'Excellent','Wu Zetian':'Fair','Hatshepsut':'Fair','Queen Nzinga':'Strong','Rani Lakshmibai':'Fair','Queen Liliuokalani':'Excellent'});
const SIX_USA_RANKS=Object.freeze({...USA_START_RANK,'Benedict Arnold':'Strong','Thomas Hutchinson':'Average','Joseph Galloway':'Average','John Butler':'Strong','Peggy Shippen':'Fair','Molly Brant':'Fair'});
const SIX_CLASSIC_LORDS=Object.freeze(['Wolfric the Wild','Geoffrey Longsword','Cedric of Rotherwood','Wilfred of Ivanhoe']);
export function sixRealmsRoster(startRanks,shorts,ladies){
 const roster={};
 for(const [name,rank] of Object.entries(startRanks))roster[name]={short:shorts[name],asset:'portrait_'+shorts[name].toLowerCase()+'.png',gender:'male',rank:rank==='Exalted'?'Excellent':rank,story:'six-realms-classic',flavor:'A ruler of the medieval realm.'};
 for(const [name,record] of Object.entries(ladies))roster[name]={...record,short:name,gender:'female',rank:'Average',story:'six-realms-classic',originalLady:true};
 for(const [name,record] of Object.entries(HISTORICAL_ROSTER))roster[name]={...record,rank:SIX_WORLD_RANKS[name],story:'known-world'};
 for(const [name,record] of Object.entries(ENGLAND_ROSTER))roster[name]={...record,rank:ENGLAND_START_RANK[name],story:'england-custom'};
 for(const [name,record] of Object.entries(USA_ROSTER))roster[name]={...record,rank:SIX_USA_RANKS[name],story:'united-states'};
 // Deduplicate Liliuokalani; she receives her Pacific storyline.
 for(const [name,record] of Object.entries(PACIFIC_ROSTER))roster[name]={...record,story:'pacific-islands'};
 if(Object.values(roster).some(r=>!WORLD_RANKS.includes(r.rank)))throw Error('Six Realms ruler without starting tier');
 return Object.freeze(roster);
}
export function sixRealmsChoices(roster){return Object.keys(roster).sort((a,b)=>WORLD_RANKS.indexOf(roster[a].rank)-WORLD_RANKS.indexOf(roster[b].rank)||a.localeCompare(b));}
export function prepareSixRealms(map,roster,selected,rng,saxon,norman,difficulty='easy'){
 const choices=sixRealmsChoices(roster),human=choices.includes(selected)?selected:rng.choice(choices);
 const hero=roster[human],kind=hero.story,classic=kind==='six-realms-classic',republic=kind==='united-states';
 const captivePool=classic?(hero.originalLady?SIX_CLASSIC_LORDS:choices.filter(n=>roster[n].originalLady)):[];
 const captive=captivePool.length?rng.choice(captivePool):null;
 const mandatory=republic&&human!==ARNOLD?[ARNOLD]:[];
 const pool=rng.shuffle(choices.filter(n=>n!==human&&n!==captive&&!mandatory.includes(n)));
 const allyCount=republic?({easy:3,medium:2,hard:1}[difficulty]||3):2;
 const allies=[...mandatory,...pool.splice(0,allyCount-mandatory.length)],enemies=pool.splice(0,5-allyCount);
 const active=[human,...allies,...enemies],slots=[...saxon,...norman],shuffled=rng.shuffle([...slots]);
 if(active.length!==6||new Set(active).size!==6||active.includes(captive))throw Error('Invalid Six Realms roster');
 const mapped=relabelHomes(map,Object.fromEntries(shuffled.map((id,i)=>[id,slots[i]])));
 mapped.storyKind=kind;
 const homes=Object.fromEntries(active.map((name,i)=>[name,slots[i]]));
 const world={kind,sixRealms:true,human,allies,enemies,homes,ranks:Object.fromEntries(active.map(n=>[n,roster[n].rank])),shorts:Object.fromEntries(active.map(n=>[n,roster[n].short])),rescuePool:captive?[captive]:[]};
 const landmark=mapped.forest;
 if(classic){world.benefactor='Robin Hood';world.forest='Sherwood Forest';}
 if(kind==='england-custom'){
   world.benefactor=SCOTS;world.forest='Scottish Fort';world.vikingCoasts=vikingCoasts(mapped);
   const points=Object.values(world.vikingCoasts).map(c=>c.shore).filter(pt=>Object.values(mapped.castles).every(p=>distance(p,pt)>75));
   mapped.fort=points.sort((a,b)=>distance(a,landmark)-distance(b,landmark))[0]||landmark;
 }
 if(kind==='known-world'){
   world.benefactor=SEA_PEOPLE;world.forest='Sea People Anchorage';world.homeGeo=Object.fromEntries(slots.map(id=>[id,mapped.castles[id]]));
   const points=Object.values(vikingCoasts(mapped)).map(c=>c.boat).filter(pt=>Object.values(mapped.castles).every(p=>distance(p,pt)>75));
   mapped.boat=points.sort((a,b)=>distance(a,landmark)-distance(b,landmark))[0]||landmark;
   world.atlantic=null;
 }
 if(republic){world.benefactor=ONEIDA;world.forest='Oneida Longhouse';mapped.longhouse=landmark;}
 if(kind==='pacific-islands'){world.forest='Sacred Realm';mapped.sacredRealm=landmark;}
 return {map:mapped,world};
}
export function sixRealmsRescue(game,allies,rng){
 if(!game.world?.sixRealms||game.world.kind!=='six-realms-classic'||!allies.length)return null;
 const unused=game.world.rescuePool.filter(n=>!game.lords[n]);
 const foes=Object.keys(game.lords).filter(n=>game.lords[n].alive&&game.lords[n].faction==='Norman');
 return unused.length&&foes.length?{name:rng.choice(unused),ally:rng.choice(allies),captiveHome:game.lords[rng.choice(foes)].home_province}:null;
}
