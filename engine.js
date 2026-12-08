// Crown browser edition — campaign rules ported from crown.py, 2026-11-23.
// No DOM dependencies: use in tests and browser with same battle/AI rules.
export const U=['soldiers','knights','catapults'];
export const VIKINGS='Vikings';
export const PRICES={soldiers:1,knights:8,catapults:15,castle:20};
export const T={1:['Cumbria',3,0],2:['Yorkshire',2,12],3:['Lancashire',4,6],4:['Lincolnshire',3,12],5:['Nottingham',2,0],6:['Gwynedd',2,16],7:['Leicester',2,5],8:['Norfolk',6,0],9:['Clwyd',3,0],10:['Cambridge',5,6],12:['Glamorgan',1,16],13:['Gloucester',7,12],14:['Buckingham',8,0],15:['Essex',6,8],16:['Hampshire',3,8],17:['Dorset',4,6],18:['Sussex',7,8],19:['Cornwall',8,0]};
export const IDS=Object.keys(T).map(Number);
// Extra provinces are used only by Kingdom maps; preserve the original England ID list.
const EXTRA_NAMES=['Northumbria','Durham','Westmorland','Richmond','Derbyshire','Staffordshire','Shropshire','Herefordshire','Worcestershire','Warwickshire','Oxfordshire','Wiltshire','Berkshire','Somerset','Devon','Kent','Surrey','Middlesex','Huntingdon','Rutland','Bedfordshire','Cheshire'];
const EXTRA_ECONOMY=IDS.filter(id=>T[id][2]>0);
EXTRA_NAMES.forEach((name,i)=>{const [,gold,vassals]=T[EXTRA_ECONOMY[i%EXTRA_ECONOMY.length]];T[20+i]=[name,gold,vassals];});
export const ENGLAND={1:[2,3],2:[1,3,4,5],3:[1,2,5,6,7,9],4:[2,5,7,8,10],5:[2,3,4,7],6:[3,9,12],7:[3,4,5,9,10,13,14],8:[4,10,15],9:[3,6,7,12,13],10:[4,7,8,14,15],12:[6,9,13],13:[7,9,12,14,17],14:[7,10,13,15,16],15:[8,10,14,16,18],16:[14,15,17,18],17:[13,16,19],18:[15,16],19:[17]};
export const CASTLES=[1,5,9,8,14,19];
export const SAXON=[1,5,9], NORMAN=[8,14,19];
export const SAXONS=['Wilfred of Ivanhoe','Cedric of Rotherwood','Geoffrey Longsword','Wolfric the Wild'];
export const NORMANS=['Brian de Bois-Guilbert','Edmund the Grim','Philip Malvoisin','Roger Falconbridge','Reginald Front-de-Boeuf'];
export const SHORT={'Wilfred of Ivanhoe':'Wilfred','Cedric of Rotherwood':'Cedric','Geoffrey Longsword':'Geoffrey','Wolfric the Wild':'Wolfric','Brian de Bois-Guilbert':'Brian','Edmund the Grim':'Edmund','Philip Malvoisin':'Philip','Roger Falconbridge':'Roger','Reginald Front-de-Boeuf':'Reginald'};
export const TIERS=['Pathetic','Weak','Average','Fair','Strong','Excellent','Exalted','Peerless'];
// The displayed rank is the sole source of combat leadership.
export const LEADERSHIP_MULTIPLIER=Object.freeze({Pathetic:.60,Weak:.70,Average:.80,Fair:.90,Strong:1.00,Excellent:1.10,Exalted:1.20,Peerless:1.30});
// Outflank rewards tactical leadership above Average and penalizes ranks below it.
export const OUTFLANK_MULTIPLIER=Object.freeze({Pathetic:.90,Weak:.95,Average:1.00,Fair:1.05,Strong:1.10,Excellent:1.15,Exalted:1.20,Peerless:1.25});
// Probability of attempting one adverse random event after selecting a living lord.
export const RANDOM_EVENT_CHANCE=Object.freeze({Pathetic:.20,Weak:.17,Average:.14,Fair:.12,Strong:.10,Excellent:.08,Exalted:.05,Peerless:.03});
export const START_RANK={'Wolfric the Wild':'Average','Geoffrey Longsword':'Fair','Cedric of Rotherwood':'Strong','Wilfred of Ivanhoe':'Excellent','Reginald Front-de-Boeuf':'Strong','Philip Malvoisin':'Strong','Brian de Bois-Guilbert':'Excellent','Roger Falconbridge':'Excellent','Edmund the Grim':'Exalted'};
// Legacy starting-strength export, derived from ranks rather than independent values.
export const LEAD=Object.freeze(Object.fromEntries(Object.entries(START_RANK).map(([lord,rank])=>[lord,LEADERSHIP_MULTIPLIER[rank]])));
export const COLORS={1:[84,91,191],5:[132,172,255],9:[33,39,140],8:[227,157,100],14:[216,67,83],19:[126,43,51]};
export const HORSES={1:[365,244],2:[505,227],3:[380,321],4:[575,386],5:[487,429],6:[279,416],7:[455,511],8:[656,454],9:[354,521],10:[579,532],12:[259,599],13:[404,630],14:[508,557],15:[623,640],16:[506,727],17:[372,760],18:[650,748],19:[175,846]};
export const CASTLE_POS={1:[391,228],5:[474,384],9:[356,457],8:[680,519],14:[496,634],19:[226,825],2:[500,210],3:[360,380],4:[564,425],6:[251,474],7:[435,500],10:[560,505],12:[231,647],13:[410,590],15:[622,609],16:[554,738],17:[385,815],18:[659,724]};
export const EMPTY=()=>({soldiers:0,knights:0,catapults:0});
export const COUNT=a=>U.reduce((n,u)=>n+a[u],0);
export const SUMMARY=a=>`${a.soldiers} S / ${a.knights} K / ${a.catapults} C`;
// Each campaign has one of the four original maidens. These character traits
// are descriptive only; rescue mechanics and combat bonuses remain identical.
export const LADIES=Object.freeze({
 'Lady Anne':Object.freeze({asset:'lady_anne.png',leadership:'Gracious',reputation:'Loyal',flavor:'A gracious lady of noble birth, whose steadfast loyalty brings harmony to the Saxon houses.'}),
 'Lady Katherine':Object.freeze({asset:'lady_katherine.png',leadership:'Resolute',reputation:'Bold',flavor:'A resolute lady of noble birth, whose courage and loyalty unite the Saxon houses.'}),
 'Lady Rebecca':Object.freeze({asset:'lady_rebecca.png',leadership:'Wise',reputation:'Steadfast',flavor:'A wise lady of noble birth, whose counsel and steadfast spirit strengthen the Saxon cause.'}),
 'Lady Rosalind':Object.freeze({asset:'lady_rosalind.png',leadership:'Spirited',reputation:'Daring',flavor:'A spirited lady of noble birth, whose daring and courage inspire the Saxon realm.'})
});
export const MAIDEN_MIN_TURN=4; // Four completed monthly turns, matching the Pyto maiden-rescue event.
export const MONTH=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const clamp=(a,b,c)=>Math.max(a,Math.min(b,c));
const pyround=x=>Math.round(x+Number.EPSILON);
export const odds=(a,d)=>{a=Math.max(.001,a); d=Math.max(.001,d);return clamp(a*a/(a*a+d*d),.005,.995);};
export class Rng{
  constructor(seed){this.seed=(seed>>>0)||0x27c1b51;}
  random(){let t=this.seed+=0x6D2B79F5;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;}
  choice(a){return a[Math.floor(this.random()*a.length)];}
  shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(this.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  sample(a,n){return this.shuffle([...a]).slice(0,n);}
  uniform(a,b){return a+(b-a)*this.random();}
}
// Tested M3-derived strategies; each computer lord retains one profile per campaign.
const TACTICS=['Stand and Fight','Outflank','Ferocious Attack','Bombard'];
const M3_CONFIG=Object.freeze({adaptive:true,mix:true});
export const AI_PROFILES=Object.freeze(Object.fromEntries(Object.entries({
 M9:{attack:true,budget:true},
 M5:{attack:true},
 M6:{budget:true},
 M11:{moderate:true,target:true},
 M10:{target:true},
 M4:{attack:true,budget:true,knights:true,zero:true}
}).map(([id,c])=>[id,Object.freeze({...M3_CONFIG,...c})])));
const AI_PROFILE_IDS=Object.freeze(Object.keys(AI_PROFILES));
const cost=a=>U.reduce((n,u)=>n+a[u]*PRICES[u],0);
const add=(a,b)=>Object.fromEntries(U.map(u=>[u,a[u]+b[u]]));
const zero=()=>({soldiers:0,knights:0,catapults:0});
// Use actual defense and the unchanged combat formula, without mutating the board.
function projectedOdds(g,l,id,army){
 const pr=g.provinces[id],castle=pr.home_castle||pr.secondary_castle;
 if(army.soldiers+army.knights===0||castle&&army.catapults===0)return 0;
 if(!COUNT(g.defenders(id)))return 1;
 let defense=g.defensePower(id);
 if(castle)defense*=Math.max(1.10,1.85-.16*army.catapults);
 return Math.max(...TACTICS.map(t=>odds(g.strength(army,l,t),Math.max(defense,castle?4:.01))));
}
function reachableTargets(g,l){
 const home=g.lords[l].home_province,dist=new Map([[home,0]]),queue=[home],targets=new Map();
 for(let i=0;i<queue.length;i++){
  const from=queue[i],d=dist.get(from)+1;
  for(const id of g.neighbors[from]){
   const pr=g.provinces[id],owner=pr.owner,castle=pr.home_castle||pr.secondary_castle;
   if(owner===l||g.friendly(l,owner)||!owner&&!castle){
    if(!dist.has(id)){dist.set(id,d);queue.push(id);}continue;
   }
   if(owner&&(!targets.has(id)||targets.get(id)>d))targets.set(id,d);
  }
 }
 return [...targets].map(([id,distance])=>({id,distance,value:g.aiGoal(l,id)}))
  .filter(t=>t.value>0).sort((a,b)=>b.value/(1+.43*(b.distance-1))-a.value/(1+.43*(a.distance-1))||a.distance-b.distance||a.id-b.id);
}
function reinforcement(g,l,config,danger){
 const p=g.lords[l],a=p.campaign_army;
 if(p.campaign_province!==p.home_province||danger>=.45||p.home_army.soldiers<(p.faction==='Norman'?20:config.zero?0:7))return null;
 const budget=config.budget?Math.min(65,Math.max(0,p.treasury)):Math.min(25,Math.max(0,p.treasury-3));if(budget<5)return null;
 const candidates=reachableTargets(g,l);
 // A goal is reachable through owned/allied/unfortified neutral land; hostile
 // blocking provinces appear as intermediate objectives rather than being skipped.
 const target=candidates.find(t=>projectedOdds(g,l,t.id,a)<Math.min(.90,g.aiFloor(l,t.id)+.08));
 if(!target)return null;
 const id=target.id,castle=g.provinces[id].home_castle||g.provinces[id].secondary_castle;
 const desired=Math.min(.90,g.aiFloor(l,id)+.08),before=projectedOdds(g,l,id,a);
 if(castle&&!a.catapults){
  if(budget<15)return {target:id,desired,before,save:true};
  const units={soldiers:0,knights:0,catapults:1};
  return {target:id,desired,before,units,after:projectedOdds(g,l,id,add(a,units)),cost:15};
 }
 const cap=config.adaptive?Infinity:(p.faction==='Norman'?75:34);
 const field=a.soldiers+5*a.knights;
 let best=null;
 // M1: soldiers only, no fixed total recruitment ceiling.
 // M2: fixed soldier-equivalent ceiling; optimize mix, at most 5 siege engines.
 // M3: adaptive ceiling plus mix optimization. No artificial total troop cap.
 // Shared incremental budget (25 gold), same treasury reserve, same readiness odds.
 for(let catapults=0;catapults<=(config.mix&&castle?Math.min(Math.floor(budget/15),config.adaptive?Infinity:Math.max(0,5-a.catapults)):0);catapults++){
  for(let knights=0;knights<=(config.mix?Math.floor((budget-15*catapults)/8):0);knights++){
   for(let soldiers=0;soldiers<=budget-15*catapults-8*knights;soldiers++){
    if(field+soldiers+5*knights>cap&&(soldiers||knights))continue;
    const units={soldiers,knights,catapults},spent=cost(units);
    if(config.knights&&knights<Math.floor((spent-15*catapults)*.85/8))continue;
    if(spent<5)continue;
    const after=projectedOdds(g,l,id,add(a,units));
    if(after<=before+1e-10)continue;
    const met=after>=desired;
    const choice={target:id,desired,before,after,units,cost:spent,met};
    if(!best||met&&!best.met||
      met===best.met&&(met?(spent<best.cost||spent===best.cost&&after>best.after):
      (after>best.after+1e-10||Math.abs(after-best.after)<1e-10&&spent<best.cost)))best=choice;
   }
  }
 }
 // If M2 has reached its fixed ceiling, it may still be unable to break the siege.
 return best;
}

export class CrownState{
  constructor({seed,difficulty='easy',humanChoice=null,neighbors=ENGLAND,ladyChoice=null,world=null,mechanicsOnly=false}={}){
    this.seed=seed??((Date.now()^Math.random()*4294967296)>>>0);
    this.rng=new Rng(this.seed);this.difficulty=difficulty;this.normanStyle='balanced';this.neighbors=Object.fromEntries(Object.entries(neighbors).map(([id,ns])=>[id,[...ns]]));this.ids=Object.keys(neighbors).map(Number);
    // Separate seeded draw so adding a maiden does not change existing game RNG.
    this.world=world;this.mechanicsOnly=mechanicsOnly;
    this.lady=world||mechanicsOnly?null:Object.hasOwn(LADIES,ladyChoice)?ladyChoice:new Rng((this.seed^0x6ce5a921)>>>0).choice(Object.keys(LADIES));
    this.human=world?world.human:humanChoice||this.rng.choice(SAXONS);
    if(world)Object.assign(SHORT,world.shorts);
    let sax=world&&!mechanicsOnly?[...SAXON]:this.rng.shuffle([...SAXON]);const others=world?[...world.allies]:this.rng.sample(SAXONS.filter(x=>x!==this.human),2);
    let normans=world?[...world.enemies]:this.rng.sample(NORMANS,3);
    const revolution=world?.kind==='united-states';
    if(world?.kind==='known-world'&&world.atlantic){this.new_world_discovery_turn=8+Math.floor(new Rng((this.seed^0x9f381ca7)>>>0).random()*2);this.new_world_discovered=false;}
    // Player turn numbering starts at one; this.turn counts completed months.
    // A separate seeded stream leaves combat and existing events untouched.
    if(revolution){this.arnold_betrayal_turn=6+Math.floor(new Rng((this.seed^0xb37a91d5)>>>0).random()*4);this.arnold_betrayal_done=false;}
    if(world?.kind==='england-custom'){
      this.viking_rng=new Rng((this.seed^0x5d8c317b)>>>0);
      this.viking_arrival_turn=6+Math.floor(this.viking_rng.random()*3);
      this.viking_max_territories=this.viking_rng.random()<.75?2:3;
      this.viking_spawned=false;this.viking_garrisons={};this.viking_conquests=0;
    }
    const assignments={};
    const pacific=world?.kind==='pacific-islands';
    if(pacific){
      this.pacific_challenge_rng=new Rng((this.seed^0x7ea5c4d1)>>>0);
      this.pacific_challenge={status:'available',ally:null,scheduled_turn:5+Math.floor(this.pacific_challenge_rng.random()*6),weapon_stolen:false,wrath_pending:false,former_territories:[]};
      const active=[this.human,...others,...normans];
      if(active.length!==6||new Set(active).size!==6||active.some(n=>!this.ids.includes(world.homes?.[n]))||new Set(active.map(n=>world.homes[n])).size!==6)throw Error('Invalid Pacific starting locations');
      active.forEach(n=>assignments[world.homes[n]]=n);
    }else if(revolution){
      const homes=[...SAXON,...NORMAN],patriots=[this.human,...others];
      if(patriots.length+normans.length!==homes.length||new Set([...patriots,...normans]).size!==homes.length)throw Error('Invalid American Revolution roster');
      [...patriots,...normans].forEach((n,i)=>assignments[homes[i]]=n);
    }else{[this.human,...others].forEach((x,i)=>assignments[sax[i]]=x);normans.forEach((x,i)=>assignments[NORMAN[i]]=x);}
    this.provinces={};this.lords={};this.ledger=[];this.turn=0;this.month=10;this.year=revolution?1776:world?1:1199;
    for(let pid of this.ids){let lord=assignments[pid]||null,home=Boolean(lord);
      this.provinces[pid]={owner:lord,initial_vassals:T[pid][2],vassals_claimed:home||T[pid][2]===0,home_castle:home,secondary_castle:false,castle_garrison:0,castle_equipment:{knights:0,catapults:0}};
      if(lord) this.lords[lord]={faction:((revolution||pacific)?!normans.includes(lord):SAXON.includes(pid))?'Saxon':'Norman',home_province:pid,treasury:11,home_army:{soldiers:20,knights:0,catapults:0},campaign_army:EMPTY(),campaign_province:pid,alive:true,robin_uses_remaining:mechanicsOnly&&!pacific?0:3,leadership_tier:world?world.ranks[lord]:START_RANK[lord],spouse:null,spouse_ally:null,gold_earned_total:0,gold_spent_total:0,vassals_recruited_total:0,troops_lost_total:0};
    }
    this.convertedLords=revolution?[]:this.rng.sample(others,{easy:0,medium:1,hard:2}[difficulty]);
    this.convertedLords.forEach(n=>this.lords[n].faction='Norman');
    // Reserve policy follows current faction, including converted Saxons.
    for(const p of Object.values(this.lords))if(p.faction==='Norman')p.home_army.soldiers+=20;
    this.norman_home_ids=(pacific?this.ids.filter(p=>assignments[p]):CASTLES).filter(p=>this.lords[assignments[p]].faction==='Norman');
    this.maiden_rescue_done=mechanicsOnly||difficulty==='hard';this.robin_pending=false;this.tournament_pending=false;this.tournament_held=mechanicsOnly&&!pacific;this.outcome=null;this.last_result='';this.last_taxes={};this.last_battle_target=0;this.hostilities=[];this.ai_goals={};this.norman_rivalry_emerged=false;
    this.colors={[this.human]:[132,172,255]};
    if(pacific){
      // Use the original Crown ruler palette independently of geographic home IDs.
      others.forEach((n,i)=>this.colors[n]=COLORS[SAXON.filter(id=>id!==5)[i]]);
      normans.forEach((n,i)=>this.colors[n]=COLORS[NORMAN[i]]);
      this.convertedLords.forEach((n,i)=>this.colors[n]=[[190,80,83],[179,67,111]][i]);
    }else if(revolution){
      const blue=[[84,91,191],[33,39,140],[61,127,162]],red=[[227,157,100],[216,67,83],[126,43,51],[179,67,111]];
      others.forEach((n,i)=>this.colors[n]=blue[i]);normans.forEach((n,i)=>this.colors[n]=red[i]);
    }else{
      sax.slice(1).forEach((pid,i)=>this.colors[assignments[pid]]=[[84,91,191],[33,39,140]][i]);NORMAN.forEach(pid=>this.colors[assignments[pid]]=COLORS[pid]);
      this.convertedLords.forEach((l,i)=>this.colors[l]=[[190,80,83],[179,67,111]][i]);
    }
    // Independent seeded stream: assignments do not change map, combat or event RNG.
    const profileRng=new Rng((this.seed^0xa19f43d7)>>>0);
    this.ai_profiles={};
    for(const l of Object.keys(this.lords))if(l!==this.human){
      const profile=profileRng.choice(AI_PROFILE_IDS);
      this.ai_profiles[l]=profile;
    }
    this.event('game_started',this.human,this.lords[this.human].home_province,{ai_profiles:{...this.ai_profiles}});
  }
  event(action,lord=null,province=null,details={}){this.ledger.push({id:this.ledger.length+1,turn:this.turn,year:this.year,month:this.month,action,lord,province,...details});}
  income(l){return this.ids.filter(id=>this.provinces[id].owner===l).reduce((n,id)=>n+T[id][1],0);}
  territoryCount(l){return this.ids.filter(id=>this.provinces[id].owner===l).length;}
  // Separate Pacific political story; do not enable the original marriage event.
  pacificChallengeCandidates(){
    const q=this.pacific_challenge;
    if(this.world?.kind!=='pacific-islands'||!q||q.status!=='available'||this.outcome)return [];
    return Object.keys(this.lords).filter(l=>l!==this.human&&this.lords[l].alive&&this.friendly(this.human,l)&&this.provinces[this.lords[l].home_province]?.owner===l);
  }
  offerPacificChallenge(){
    const q=this.pacific_challenge;if(!q||this.outcome)return null;
    if(q.status==='offered')return q.ally;
    // turn counts completed months; the first player turn is numbered 1.
    if(q.status!=='available'||this.turn+1<q.scheduled_turn)return null;
    if(this.turn+1>q.scheduled_turn){q.status='skipped';return null;}
    const candidates=this.pacificChallengeCandidates();
    if(!candidates.length){q.status='skipped';return null;}
    q.ally=candidates.length===1?candidates[0]:this.pacific_challenge_rng.choice(candidates);q.status='offered';
    this.event('pacific_challenge_offered',this.human,null,{ally:q.ally});return q.ally;
  }
  answerPacificChallenge(accept){
    const q=this.pacific_challenge;if(!q||q.status!=='offered')return false;
    q.status=accept?'accepted':'declined';
    this.event(accept?'pacific_challenge_accepted':'pacific_challenge_declined',this.human,null,{ally:q.ally});return true;
  }
  retrievePacificWeapon(){
    const q=this.pacific_challenge;if(!q||q.status!=='accepted')return false;
    q.status='retrieved';q.weapon_stolen=true;q.weapon_location='field';q.wrath_pending=true;
    this.robin_pending=false;this.lords[this.human].robin_uses_remaining=0;
    this.event('pacific_weapon_retrieved',this.human,null,{ally:q.ally});return true;
  }
  // The sacred weapon is inventory, never a combat unit.
  pacificWeaponVisible(){return Boolean(this.world?.kind==='pacific-islands'&&this.pacific_challenge?.weapon_stolen);}
  pacificWeaponLocation(){
    const q=this.pacific_challenge;
    if(!this.pacificWeaponVisible()||q.weapon_reclaimed)return null;
    return q.weapon_location??'field';
  }
  pacificWeaponCount(location){return Number(this.pacificWeaponLocation()===location&&location!=null);}
  transferPacificWeapon(l,direction){
    const p=this.lords[l],q=this.pacific_challenge;
    if(l!==this.human||!this.pacificWeaponVisible()||q.weapon_reclaimed||!this.transferHere(l)||!['in','out'].includes(direction))throw Error('The sacred weapon cannot be transferred here');
    const from=direction==='out'?p.campaign_province:'field',to=direction==='out'?'field':p.campaign_province;
    if(!this.pacificWeaponCount(from))throw Error('The sacred weapon is not here');
    q.weapon_location=to;this.event('pacific_weapon_transfer',l,p.campaign_province,{direction});
  }
  maidenCandidates(){
    if(this.mechanicsOnly)return [];
    if(this.turn<MAIDEN_MIN_TURN||this.maiden_rescue_done||this.lords[this.human].spouse)return [];
    const candidates=Object.keys(this.lords).filter(l=>l!==this.human&&!(this.world?.kind==='united-states'&&l==='Benedict Arnold')&&this.lords[l].alive&&this.lords[l].faction==='Saxon'&&this.friendly(this.human,l)&&this.territoryCount(l)===2);
    candidates.sort((a,b)=>this.lords[a].treasury-this.lords[b].treasury||a.localeCompare(b));
    return candidates;
  }
  maidenCandidate(){return this.maidenCandidates()[0]||null;}
  remainingVassals(id){let p=this.provinces[id];return p.vassals_claimed?0:p.initial_vassals;}
  leadershipValue(l){return LEADERSHIP_MULTIPLIER[this.rank(l)];}
  rank(l){return this.lords[l].leadership_tier;}
  changeRank(l,d,details={}){let p=this.lords[l],previous=p.leadership_tier;p.leadership_tier=TIERS[clamp(0,TIERS.indexOf(previous)+d,TIERS.length-1)];this.event('leadership_rank_changed',l,null,{previous,rank:p.leadership_tier,...details});return p.leadership_tier;}
  penalizeAllyAttack(l,ally,id){const previous=this.rank(l),rank=this.changeRank(l,-1,{reason:'ally_attack',ally,target:id});return {ally,previous,rank,province:id};}
  friendly(a,b){return Boolean(b&&a!==b&&this.lords[b]&&this.lords[a].faction===this.lords[b].faction&&!this.hostilities.includes([a,b].sort().join('|')));}
  declareWar(a,b){if(this.friendly(a,b)){this.hostilities.push([a,b].sort().join('|'));this.event('alliance_broken',a,null,{enemy:b});return true;}return false;}
  retreat(l,exclude=null){if(this.lords[l]?.alive){let p=this.lords[l];let old=p.campaign_province;
    if(l===VIKINGS){
      const owned=this.ids.filter(id=>id!==exclude&&this.provinces[id].owner===l);
      if(!owned.length)return;
      p.campaign_province=owned.includes(old)?old:owned.includes(p.home_province)?p.home_province:owned[0];
    }else p.campaign_province=p.home_province;
    this.event('army_retreated',l,p.campaign_province,{from_province:old});
  }}
  purchase(l,units){if(l===VIKINGS)throw Error('The Vikings cannot recruit troops');let p=this.lords[l],cost=U.reduce((n,u)=>n+(units[u]||0)*PRICES[u],0);if(U.some(u=>!Number.isInteger(units[u]||0)||(units[u]||0)<0))throw Error('Invalid troop quantity');if(cost>p.treasury)throw Error('Not enough gold');p.treasury-=cost;p.gold_spent_total+=cost;for(let u of U)p.home_army[u]+=(units[u]||0);this.event('purchase_troops',l,null,{cost,units});return cost;}
  purchaseCastle(l,id,human=false){if(l===VIKINGS)throw Error('The Vikings cannot build castles');let p=this.provinces[id],lp=this.lords[l];if(p.owner!==l||p.home_castle||p.secondary_castle)throw Error('A Castle requires owned land without a Stronghold or Castle');if(lp.treasury<20)throw Error('Not enough gold');lp.treasury-=20;lp.gold_spent_total+=20;p.secondary_castle=true;p.castle_garrison=human?10:15;this.event('build_castle',l,id);}
  transferHere(l){let p=this.lords[l],pr=this.provinces[p.campaign_province];return pr.owner===l&&(pr.home_castle||pr.secondary_castle);}
  castleReserve(l){if(!this.transferHere(l))return null;let p=this.lords[l],pr=this.provinces[p.campaign_province];return p.home_province===p.campaign_province?p.home_army:{soldiers:pr.castle_garrison, ...pr.castle_equipment};}
  transfer(l,units,direction='out'){
    let p=this.lords[l],r=this.castleReserve(l);if(!r)throw Error('Stand at thy Stronghold or a Castle to transfer troops');
    let from=direction==='out'?r:p.campaign_army,to=direction==='out'?p.campaign_army:r;
    // AI reinforcement can specify soldiers only. Missing unit types mean
    // zero, not undefined: arithmetic with undefined corrupts both armies.
    const moved=Object.fromEntries(U.map(u=>[u,units[u]??0]));
    for(let u of U){if(!Number.isInteger(moved[u])||moved[u]<0||moved[u]>from[u])throw Error('Not enough '+u+' to transfer');}
    if(!U.some(u=>moved[u]>0))throw Error('Choose some troops to transfer');
    if(p.faction==='Norman'&&direction==='out'&&p.campaign_province===p.home_province&&moved.soldiers>Math.max(0,p.home_army.soldiers-20))throw Error('Norman Strongholds must retain 20 soldiers when possible');
    for(let u of U){from[u]-=moved[u];to[u]+=moved[u];}
    if(p.campaign_province!==p.home_province){let pr=this.provinces[p.campaign_province];pr.castle_garrison=r.soldiers;pr.castle_equipment={knights:r.knights,catapults:r.catapults};}
    this.event('transfer',l,p.campaign_province,{direction,units:{...moved},fortification:this.provinces[p.campaign_province].home_castle?'Stronghold':'Castle'});
  }
  useRobin(){if(this.mechanicsOnly&&this.world?.kind!=='pacific-islands')throw Error('Assistance is disabled in this campaign');let p=this.lords[this.human];if(this.robin_pending)throw Error('Robin is already pledged');if(p.robin_uses_remaining<=0)throw Error('Robin cannot help again');this.robin_pending=true;this.event('robin_pledged',this.human);}
  consumeRobin(a,b){if(a!==this.human||!this.robin_pending||!b)return false;let p=this.lords[a];this.robin_pending=false;if(p.robin_uses_remaining<1)return false;p.robin_uses_remaining--;this.event('robin_aid',a);return true;}
  legalMove(l,id){let p=this.lords[l],from=p.campaign_province;if(!this.provinces[id])return [false,'Choose a territory'];if(id===from)return [false,'The army is already there'];if(!this.neighbors[from].includes(id)&&!(id===p.home_province&&this.provinces[id].owner===l))return [false,'Move into a bordering province'];if(p.campaign_army.soldiers+p.campaign_army.knights===0)return [false,'Transfer soldiers or knights before marching'];let owner=this.provinces[id].owner,pr=this.provinces[id];if(l===VIKINGS&&owner!==l&&(pr.home_castle||pr.secondary_castle||this.viking_conquests>=this.viking_max_territories||this.territoryCount(l)>=this.viking_max_territories))return [false,'The Vikings cannot expand there'];if(owner!==l&&!this.friendly(l,owner)&&(pr.home_castle||pr.secondary_castle)&&p.campaign_army.catapults<1)return [false,'You need a catapult to siege this '+(pr.home_castle?'Stronghold':'Castle')];return [true,''];}
  strength(stack,l,t='Stand and Fight'){let soldier=stack.soldiers,knight=stack.knights*(t==='Ferocious Attack'?7:5),cat=stack.catapults*(t==='Bombard'?11:3),lead=this.leadershipValue(l);if(t==='Outflank')lead*=OUTFLANK_MULTIPLIER[this.rank(l)];if(t==='Ferocious Attack')soldier*=.9;return(soldier+knight+cat)*lead;}
  visiting(id){let owner=this.provinces[id].owner;if(!owner||!this.lords[owner].alive)return [];return Object.keys(this.lords).filter(l=>l!==owner&&this.lords[l].alive&&this.lords[l].campaign_province===id&&COUNT(this.lords[l].campaign_army)>0&&this.friendly(owner,l));}
  stacks(id){let pr=this.provinces[id],owner=pr.owner;if(!owner)return [];let p=this.lords[owner],a=[];if(owner===VIKINGS&&this.viking_garrisons?.[id])a.push({lord:owner,kind:'viking_garrison',stack:{soldiers:this.viking_garrisons[id],knights:0,catapults:0}});if(pr.home_castle&&p.home_province===id)a.push({lord:owner,kind:'home',stack:p.home_army});if(p.campaign_province===id&&COUNT(p.campaign_army))a.push({lord:owner,kind:'campaign',stack:p.campaign_army});if((pr.home_castle||pr.secondary_castle)&&p.home_province!==id){let c={soldiers:pr.castle_garrison,...pr.castle_equipment};if(COUNT(c))a.push({lord:owner,kind:'castle',stack:c});}for(let visitor of this.visiting(id))a.push({lord:visitor,kind:'campaign',stack:this.lords[visitor].campaign_army});return a;}
  defenders(id){let a=EMPTY();for(let s of this.stacks(id))for(let u of U)a[u]+=s.stack[u];return a;}
  defensePower(id){return this.stacks(id).reduce((n,s)=>n+this.strength(s.stack,s.lord),0);}
  expectedOdds(l,id,t='Stand and Fight'){
    let owner=this.provinces[id].owner,army=this.lords[l].campaign_army;if(!owner||!COUNT(this.defenders(id)))return 1;
    let df=this.defensePower(id),castle=this.provinces[id].home_castle||this.provinces[id].secondary_castle;
    if(castle)df*=Math.max(1.10,1.85-.16*army.catapults);if(l===this.human&&this.robin_pending)df*=.74;return odds(this.strength(army,l,t),Math.max(df,castle?4:.01));
  }
  casualties(l,kind,loss){let p=this.lords[l],stack=p[kind+'_army'];for(let u of U){let n=loss[u]||0;stack[u]=Math.max(0,stack[u]-n);}p.troops_lost_total+=COUNT(loss);this.event('casualties',l,null,{kind,loss});}
  pacificWrathDue(){
    const q=this.pacific_challenge,hero=this.lords[this.human];
    if(this.world?.kind!=='pacific-islands'||!q?.wrath_pending||q.status!=='united'||!hero.alive||this.provinces[hero.home_province].owner!==this.human)return false;
    // Count the player's holdings and hostile chiefs' holdings only, excluding allies and neutral lands.
    const contested=this.ids.filter(id=>{
      const owner=this.provinces[id].owner;
      return owner===this.human||(owner!=null&&this.lords[owner]?.alive&&!this.friendly(this.human,owner));
    }).length;
    return (contested>0&&5*this.territoryCount(this.human)>=4*contested)||!Object.values(this.lords).some(l=>l.alive&&l.faction==='Norman');
  }
  pacificWrathPlan(){
    if(!this.pacificWrathDue())return null;
    const q=this.pacific_challenge,hero=this.lords[this.human],home=this.lords[q.ally].home_province;
    const owned=this.ids.filter(id=>this.provinces[id].owner===this.human&&id!==hero.home_province);
    const count=Math.min(owned.length,Math.floor(this.territoryCount(this.human)/2));
    // If wrath interrupts victory, restore the last defeated rival at their own chiefdom.
    // The returned chiefdom counts toward the usual half-loss when it belongs to the player.
    const finalDefeat=!Object.values(this.lords).some(p=>p.alive&&p.faction==='Norman')?
      [...this.ledger].reverse().find(e=>e.action==='lord_defeated'&&e.defeated!==q.ally&&this.lords[e.defeated]?.faction==='Norman'&&this.lords[e.defeated].home_province===e.province&&e.province!==hero.home_province):null;
    const restored=finalDefeat?{lord:finalDefeat.defeated,province:finalDefeat.province}:null;
    const priority=owned.includes(restored?.province)?[restored.province]:[];
    if(owned.includes(home)&&!priority.includes(home))priority.push(home);
    const former=owned.filter(id=>!priority.includes(id)&&q.former_territories.includes(id));
    const rest=owned.filter(id=>!priority.includes(id)&&!q.former_territories.includes(id));
    const lost=[...priority,...former,...this.pacific_challenge_rng.shuffle(rest)].slice(0,count);
    return {ally:q.ally,home,lost,restored};
  }
  reclaimPacificWeapon(){
    const q=this.pacific_challenge;if(!this.pacificWrathDue()||q.weapon_reclaimed)return false;
    q.weapon_reclaimed=true;q.weapon_location=null;this.event('pacific_weapon_reclaimed',this.human);return true;
  }
  resolvePacificWrath(plan){
    if(!this.pacificWrathDue()||!this.pacific_challenge.weapon_reclaimed||!plan)return null;
    const q=this.pacific_challenge,l=this.human,hero=this.lords[l],ally=q.ally,friend=this.lords[ally],home=friend.home_province;
    if(plan.ally!==ally||plan.home!==home||plan.lost.some(id=>id===hero.home_province||this.provinces[id].owner!==l))throw Error('Invalid revolt plan');
    q.wrath_pending=false;q.status='wrath_resolved';q.wrath_resolved=true;
    // The former partner leaves permanently. Only the selected player-owned lands revolt.
    for(const id of plan.lost){
      const p=this.provinces[id];p.owner=null;
      p.castle_garrison=0;p.castle_equipment={knights:0,catapults:0};p.vassals_claimed=true;
      p.secondary_castle=false;
    }
    friend.alive=false;friend.home_army=EMPTY();friend.campaign_army=EMPTY();friend.spouse=null;friend.spouse_ally=null;
    this.hostilities=this.hostilities.filter(pair=>!pair.split('|').includes(ally));
    const restored=plan.restored;
    if(restored){
      const rival=this.lords[restored.lord],id=restored.province,fort=this.provinces[id];
      if(!rival||rival.alive||rival.faction!=='Norman'||rival.home_province!==id||id===hero.home_province||restored.lord===ally||Object.values(this.lords).some(p=>p.alive&&p.faction==='Norman'))throw Error('Invalid restored rival');
      fort.owner=restored.lord;fort.home_castle=true;fort.secondary_castle=false;
      fort.castle_garrison=0;fort.castle_equipment={knights:0,catapults:0};fort.vassals_claimed=true;
      rival.alive=true;rival.home_army={soldiers:30,knights:0,catapults:0};rival.campaign_army=EMPTY();rival.campaign_province=id;
      rival.treasury=Math.max(11,rival.treasury);rival.spouse=null;rival.spouse_ally=null;
      if(!this.norman_home_ids.includes(id))this.norman_home_ids.push(id);
    }
    this.ai_goals={};this.outcome=null;this.robin_pending=false;hero.robin_uses_remaining=0;
    for(const [name,p] of Object.entries(this.lords)){
      if(name===ally||!p.alive||!plan.lost.includes(p.campaign_province)&&p.campaign_province!==restored?.province)continue;
      const owner=this.provinces[p.campaign_province].owner;
      if(owner!==name&&(name===l||!owner||!this.friendly(name,owner)))this.retreat(name);
    }
    const previous=this.rank(l),rank=this.changeRank(l,-2,{reason:'pacific_wrath'});
    this.event('pacific_wrath',l,home,{ally,territories:plan.lost.length,province_ids:[...plan.lost],returned:restored?[restored.province]:[],warriors:restored?30:0,ally_departed:true,restored_rival:restored?.lord??null,restored_province:restored?.province??null});
    if(restored)this.event('pacific_rival_restored',restored.lord,restored.province,{warriors:30});
    this.checkEnd();
    return {ally,home,lost:[...plan.lost],previous,rank,restored};
  }
  attackerCasualties(l,f,complete=false){let army=this.lords[l].campaign_army,loss=EMPTY();for(let u of U)loss[u]=complete?army[u]:Math.min(army[u],pyround(army[u]*f));if(COUNT(loss))this.casualties(l,'campaign',loss);return COUNT(loss);}
  defenderCasualties(id,f,captured=false){let owner=this.provinces[id].owner;if(!owner)return 0;let stacks=this.stacks(id);let fullHome=captured&&this.provinces[id].home_castle&&this.lords[owner].home_province===id;let losses=stacks.map(()=>EMPTY());for(let u of U){let partial=[];stacks.forEach((s,i)=>{let full=captured&&(s.kind==='viking_garrison'||s.kind==='castle'||s.kind==='home'||(fullHome&&s.lord===owner)||(owner===VIKINGS&&this.territoryCount(VIKINGS)===1&&s.lord===VIKINGS));if(full)losses[i][u]=s.stack[u];else if(s.stack[u])partial.push([i,s.stack[u]]);});let total=partial.reduce((x,[,q])=>x+q,0);if(!total)continue;let wanted=Math.min(total,Math.max(0,pyround(total*f))),assigned=0,remainder=[];for(let [i,q] of partial){let raw=wanted*q/total,w=Math.floor(raw);losses[i][u]=w;assigned+=w;remainder.push([raw-w,i]);}remainder.sort((a,b)=>b[0]-a[0]||a[1]-b[1]);for(let j=0;j<wanted-assigned;j++)losses[remainder[j][1]][u]++;}
    let count=0;stacks.forEach((s,i)=>{let loss=losses[i];if(COUNT(loss)){if(s.kind==='viking_garrison'){this.viking_garrisons[id]=Math.max(0,this.viking_garrisons[id]-loss.soldiers);this.lords[s.lord].troops_lost_total+=COUNT(loss);this.event('casualties',s.lord,id,{kind:'garrison',loss});}else if(s.kind==='castle'){let p=this.provinces[id];p.castle_garrison=Math.max(0,p.castle_garrison-loss.soldiers);for(let u of ['knights','catapults'])p.castle_equipment[u]=Math.max(0,p.castle_equipment[u]-loss[u]);this.lords[s.lord].troops_lost_total+=COUNT(loss);this.event('casualties',s.lord,id,{kind:'castle',loss});}else this.casualties(s.lord,s.kind,loss);count+=COUNT(loss);}});return count;
  }
  claim(id,l){let p=this.provinces[id],old=p.owner;if(old===l)return 0;p.owner=l;let n=0;if(l===VIKINGS){p.vassals_claimed=true;}else if(!old&&!p.vassals_claimed){n=p.initial_vassals;p.vassals_claimed=true;this.lords[l].campaign_army.soldiers+=n;this.lords[l].vassals_recruited_total+=n;}this.event('claim',l,id,{old_owner:old,vassals_added:n});return n;}
  checkEnd(){let home=this.lords[this.human].home_province;if(!this.lords[this.human].alive||this.provinces[home].owner!==this.human)return this.outcome='defeat';if(this.pacificWrathDue())return this.outcome=null;if(!Object.values(this.lords).some(lord=>lord.alive&&lord.faction==='Norman')){
      // Arnold must have his chance to defect before independence is won.
      if(this.arnoldBetrayalReason()==='last_loyalist_defeated')return this.outcome=null;
      return this.outcome='victory';
    }return this.outcome;}
  claimWar(id,l){let pr=this.provinces[id],previous=pr.owner,oldHome=Boolean(previous&&pr.home_castle&&this.lords[previous].home_province===id);pr.secondary_castle=false;pr.castle_garrison=0;pr.castle_equipment={knights:0,catapults:0};let got=this.claim(id,l);
    if(oldHome){let p=this.lords[previous];p.alive=false;p.home_army=EMPTY();p.campaign_army=EMPTY();for(let pp of Object.values(this.provinces))if(pp.owner===previous){pp.owner=null;pp.secondary_castle=false;pp.castle_garrison=0;pp.castle_equipment={knights:0,catapults:0};}this.event('lord_defeated',l,id,{defeated:previous});}
    if(previous===VIKINGS&&l!==VIKINGS){
      const remaining=this.viking_garrisons[id]||0;
      if(remaining){this.lords[VIKINGS].troops_lost_total+=remaining;this.event('casualties',VIKINGS,id,{kind:'garrison',loss:{soldiers:remaining,knights:0,catapults:0}});}
      delete this.viking_garrisons[id];
      const v=this.lords[VIKINGS],owned=this.ids.filter(k=>this.provinces[k].owner===VIKINGS);
      if(!owned.length){v.troops_lost_total+=COUNT(v.campaign_army);v.campaign_army=EMPTY();v.alive=false;this.event('vikings_defeated',l,id);}
      else{if(!owned.includes(v.home_province))v.home_province=owned[0];if(!owned.includes(v.campaign_province))this.retreat(VIKINGS,id);}
    }
    const weaponAt=this.pacificWeaponLocation();if(typeof weaponAt==='number'&&this.provinces[weaponAt]?.owner!==this.human){this.pacific_challenge.weapon_location='field';this.event('pacific_weapon_evacuated',this.human,weaponAt);}
    for(let [visitor,p] of Object.entries(this.lords))if(visitor!==l&&p.alive&&p.campaign_province===id)this.retreat(visitor,id);this.checkEnd();return got;
  }
  move(l,id,t='Stand and Fight',passage=true){let [ok,why]=this.legalMove(l,id);if(!ok)throw Error(why);let p=this.lords[l],old=p.campaign_province,pr=this.provinces[id],victim=pr.owner,peace=this.friendly(l,victim);this.last_battle_target=0;
    if(victim===l||(peace&&passage)){p.campaign_province=id;this.event(peace?'safe_passage':'march',l,id);return {ends_turn:false,text:(peace?'Safe passage through ':'Marched to ')+T[id][0]+'.'};}
    const betrayal=Boolean(victim&&peace&&!passage&&l===this.human);
    if(victim){if((pr.home_castle||pr.secondary_castle)&&p.campaign_army.catapults<1)throw Error('A catapult is required to attack this '+(pr.home_castle?'Stronghold':'Castle'));if(peace&&!passage)this.declareWar(l,victim);}
    if(!victim){this.attackerCasualties(l,Math.min(.09,this.rng.uniform(0,.07)));p.campaign_province=id;let got=this.claimWar(id,l);if(l===VIKINGS)this.vikingCapture(old,id);return {ends_turn:true,win:true,text:`Claimed ${T[id][0]}.${got?' +'+got+' vassals.':''}`};}
    let defenders=this.defenders(id),castle=pr.home_castle||pr.secondary_castle;this.last_battle_target=id;
    if(!COUNT(defenders)){if(castle&&p.campaign_army.catapults<1)throw Error('A catapult is required to attack this '+(pr.home_castle?'Stronghold':'Castle'));p.campaign_province=id;this.claimWar(id,l);if(l===VIKINGS)this.vikingCapture(old,id);this.event('unopposed_capture',l,id,{defender:victim,castle,won:true});return {ends_turn:true,win:true,text:`${T[id][0]} taken without resistance.`,betrayal:betrayal?this.penalizeAllyAttack(l,victim,id):null};}
    for(let v of this.visiting(id))this.declareWar(l,v);
    let robin=this.consumeRobin(l,victim),atk=this.strength(p.campaign_army,l,t)*this.rng.uniform(.87,1.15),df=this.defensePower(id)*this.rng.uniform(.88,1.13);if(castle)df*=Math.max(1.10,1.85-.16*p.campaign_army.catapults);if(robin)df*=.74;df=Math.max(df,castle?4:.01);let win=this.rng.random()<odds(atk,df),lost=0,enemyLost=0,text='';
    if(win){lost=this.attackerCasualties(l,clamp(.055+.20*Math.pow(df/Math.max(1,atk),.70),.025,.52));enemyLost=this.defenderCasualties(id,clamp(.57+.12*Math.pow(atk/Math.max(1,df),.35),.38,.82),true);if(victim&&this.lords[victim].alive&&this.lords[victim].campaign_province===id)this.retreat(victim,id);if(castle&&p.campaign_army.catapults>0&&this.rng.random()<.18){this.casualties(l,'campaign',{soldiers:0,knights:0,catapults:1});lost++;}p.campaign_province=id;let got=this.claimWar(id,l);if(l===VIKINGS)this.vikingCapture(old,id);text=`${T[id][0]} captured!`+(lost?` Lost ${lost}.`:'')+(enemyLost?` Enemy lost ${enemyLost}.`:'')+(got?` +${got} vassals.`:'');}
    else{lost=this.attackerCasualties(l,clamp(.12+.28*Math.pow(df/Math.max(1,atk),.75),.08,.78));enemyLost=this.defenderCasualties(id,clamp(.16*Math.pow(atk/Math.max(1,df),.65),.08,.75));this.retreat(l);text=`Attack on ${T[id][0]} repelled.`+(lost?` Lost ${lost}.`:'')+(enemyLost?` Enemy lost ${enemyLost}.`:'');}
    this.event('battle',l,id,{defender:victim,castle,tactic:t,robin,won:win,losses:lost,defenders_lost:enemyLost});this.checkEnd();return{ends_turn:true,text,win,betrayal:betrayal?this.penalizeAllyAttack(l,victim,id):null};
  }
  aiProfile(l){return AI_PROFILES[this.ai_profiles?.[l]]||M3_CONFIG;}
  aiTactic(l,id){if(!this.provinces[id].owner)return ['Stand and Fight',1];return ['Stand and Fight','Outflank','Ferocious Attack','Bombard'].map(t=>[t,this.expectedOdds(l,id,t)]).sort((a,b)=>b[1]-a[1])[0];}
  aiHomeDanger(l){let home=this.lords[l].home_province,worst=0;for(let [enemy,p] of Object.entries(this.lords)){if(enemy===l||!p.alive||this.friendly(l,enemy)||!this.neighbors[home].includes(p.campaign_province)||!p.campaign_army.catapults||!p.campaign_army.soldiers&&!p.campaign_army.knights)continue;worst=Math.max(worst,...['Outflank','Bombard','Ferocious Attack'].map(t=>this.expectedOdds(enemy,home,t)));}return worst;}
  aiGoal(l,id){let owner=this.provinces[id].owner;if(owner===l||this.friendly(l,owner))return 0;let score=7+3.3*T[id][1]+.6*this.remainingVassals(id);if(owner){score+=3.5;if(this.provinces[id].home_castle){score+=17+4.5*this.territoryCount(owner)*18/this.ids.length;if(this.lords[l].faction==='Saxon'&&this.norman_home_ids.includes(id))score+=16;if(owner===this.human)score+=8;}else if(this.provinces[id].secondary_castle)score+=5;}
    if(this.lords[l].faction==='Norman'){if(owner&&this.lords[owner].faction==='Saxon')score=1.45*score+18;else if(!owner)score*=.92;else score*=.62;if(owner&&this.lords[owner].faction==='Saxon'&&this.provinces[id].home_castle)score*=1.3;}
    return score+1.6*this.neighbors[id].filter(n=>!this.provinces[n].owner).length+(this.aiProfile(l).target&&owner===this.human&&this.provinces[id].home_castle?32:0);
  }
  aiFloor(l,id){let castle=this.provinces[id].home_castle||this.provinces[id].secondary_castle,base=this.provinces[id].home_castle?.65:.72;const floor=this.lords[l].faction==='Norman'&&castle?.60:castle?base:.72,c=this.aiProfile(l);return c.attack?(castle?.58:.34):c.moderate?Math.max(.50,floor-.10):floor;}
  aiAccessible(l,steps=3){let visited=new Set([this.lords[l].home_province]),front=[...visited];for(let k=0;k<steps;k++){let next=[];for(let id of front)for(let n of this.neighbors[id]){let owner=this.provinces[n].owner;let c=this.provinces[n].home_castle||this.provinces[n].secondary_castle;if(owner&&owner!==l&&this.lords[owner].faction==='Saxon'&&!this.friendly(l,owner)&&c)return true;if(!owner||owner===l||this.friendly(l,owner))if(!visited.has(n)){visited.add(n);next.push(n);}}front=next;}return false;}
  aiPaths(l){let from=this.lords[l].campaign_province,dist={[from]:0},paths={[from]:[]},queue=[[0,from]];
    while(queue.length){queue.sort((a,b)=>a[0]-b[0]);let [d,id]=queue.shift();if(d>dist[id]+1e-8)continue;for(let n of this.neighbors[id]){let owner=this.provinces[n].owner,castle=this.provinces[n].home_castle||this.provinces[n].secondary_castle,cost=0;
        if(owner===l)cost=.88;else if(this.friendly(l,owner))cost=.96;else if(!owner){if(castle&&!this.lords[l].campaign_army.catapults)continue;cost=1.18;}else{if(castle&&!this.lords[l].campaign_army.catapults)continue;let o=this.aiTactic(l,n)[1];if(o<this.aiFloor(l,n))continue;cost=1.65+3*(1-o);}let nd=d+cost;if(nd+1e-8<(dist[n]??Infinity)){dist[n]=nd;paths[n]=[...paths[id],n];queue.push([nd,n]);}
      }}return{dist,paths};
  }
  aiPlan(l){let p=this.lords[l];if(!p.campaign_army.soldiers&&!p.campaign_army.knights)return null;let {dist,paths}=this.aiPaths(l),ranked=[];for(let [raw,path] of Object.entries(paths)){let id=+raw;if(!path.length||this.provinces[id].owner===l||this.friendly(l,this.provinces[id].owner))continue;let value=this.aiGoal(l,id);if(!value)continue;let [t,od]=this.aiTactic(l,id),a=p.campaign_army,unit=a.soldiers+8*a.knights+15*a.catapults,score=(od*value-.45*unit*(1-od)*.25)/(1+.43*Math.max(0,dist[id]-1));if(this.ai_goals[l]===id)score*=1.16;ranked.push({score,goal:id,path,tactic:t,odds:od});}ranked.sort((a,b)=>b.score-a.score||b.odds-a.odds||a.goal-b.goal);return ranked[0]?.score>=4?ranked[0]:null;}
  aiNeedSiege(l){let p=this.lords[l];if(p.home_army.catapults+p.campaign_army.catapults>0)return false;if(p.faction==='Norman'&&this.aiAccessible(l,3))return true;if(this.aiPlan(l))return false;let frontier=new Set(this.neighbors[p.campaign_province]);for(let n of [...frontier])for(let id of this.neighbors[n]){let o=this.provinces[id].owner;if(!o||o===l||this.friendly(l,o))frontier.add(id);}return [...frontier].some(id=>this.provinces[id].owner!==l&&!this.friendly(l,this.provinces[id].owner)&&(this.provinces[id].home_castle||this.provinces[id].secondary_castle));}
  aiRecruit(l,plan,danger){let p=this.lords[l];if(p.campaign_province!==p.home_province)return 0;let a=p.campaign_army,current=a.soldiers+5*a.knights,reserved=p.home_army.soldiers+5*p.home_army.knights,target=plan?14:34;if(p.faction==='Norman')target=Math.max(target,26);if(p.faction==='Norman'&&this.aiAccessible(l,3)){let enemies=this.ids.filter(id=>{let o=this.provinces[id].owner;return o&&this.lords[o].faction==='Saxon'&&this.provinces[id].home_castle;});if(enemies.length){let best=Math.min(...enemies.map(id=>this.defensePower(id)*Math.max(1.1,1.85-.16*Math.max(1,a.catapults+p.home_army.catapults))));target=Math.max(target,Math.min(75,Math.floor(1.8*best/this.leadershipValue(l))));}}if(danger>=.48)target=Math.max(target,30);let deficit=Math.max(0,target-current-Math.max(0,reserved-(p.faction==='Norman'?Math.min(20,p.home_army.soldiers):7)));if(danger>=.45&&p.home_army.soldiers<11)deficit=Math.max(deficit,11-p.home_army.soldiers);return Math.min(25,deficit);}
  // Compare a safe territorial acquisition with a paid recruitment turn.
  // Value three monthly tax receipts and unused vassals in gold equivalents.
  aiExpansion(l,plan,danger,recruitCount){
    const p=this.lords[l],a=p.campaign_army;
    if(p.campaign_province!==p.home_province||danger>=.45||p.home_army.soldiers<(p.faction==='Norman'?20:7)||a.soldiers+5*a.knights<8)return null;
    // Do not divert an army already poised for a favorable enemy siege.
    if(plan&&plan.path.length===1&&this.provinces[plan.goal].owner&&
       (this.provinces[plan.goal].home_castle||this.provinces[plan.goal].secondary_castle)&&
       plan.odds>=.8)return null;
    const candidates=[];
    for(const id of this.neighbors[p.campaign_province]){
      const pr=this.provinces[id];
      if(pr.owner||pr.home_castle||pr.secondary_castle||!this.legalMove(l,id)[0])continue;
      const vassals=this.remainingVassals(id),income=T[id][1];
      // Neutral movement can incur small losses; estimate the gold cost.
      const expectedLoss=.035*(a.soldiers+8*a.knights+15*a.catapults);
      const netValue=vassals+3*income-expectedLoss;
      // Free recruits and recurring income must justify foregoing recruitment.
      if(netValue<recruitCount)continue;
      const gateways=this.neighbors[id].filter(n=>!this.provinces[n].owner).length;
      candidates.push({id,netValue,score:netValue+.5*gateways,vassals,income});
    }
    candidates.sort((a,b)=>b.score-a.score||b.vassals-a.vassals||b.income-a.income||a.id-b.id);
    return candidates[0]??null;
  }
  aiFortress(l){let p=this.lords[l];if(p.treasury<44)return null;let candidates=[];for(let id of this.ids){let pr=this.provinces[id];if(pr.owner!==l||pr.home_castle||pr.secondary_castle)continue;let en=this.neighbors[id].filter(n=>this.provinces[n].owner&&!this.friendly(l,this.provinces[n].owner)&&this.provinces[n].owner!==l);if(!en.length)continue;let armies=Object.keys(this.lords).filter(e=>e!==l&&this.lords[e].alive&&!this.friendly(l,e)&&this.neighbors[id].includes(this.lords[e].campaign_province)).length;let exp=2*en.length+3*armies+T[id][1]*.35;if(exp>=5)candidates.push([exp,id]);}candidates.sort((a,b)=>b[0]-a[0]||b[1]-a[1]);return candidates[0]?.[1]??null;}
  // Endgame priority: ignore Viking land when counting the final opposing
  // territory. Same-faction rivals do not count as opposing territory.
  aiFinalTarget(l){
    const faction=this.lords[l].faction;
    const land=this.ids.filter(id=>this.provinces[id].owner!==VIKINGS);
    if(land.some(id=>!this.provinces[id].owner))return null;
    const enemy=land.filter(id=>this.lords[this.provinces[id].owner]?.faction!==faction);
    return enemy.length===1?enemy[0]:null;
  }
  // March through friendly or owned land without using a combat turn.
  // Never teleport across hostile or Viking territory.
  aiFinalRoute(l,target,from=this.lords[l].campaign_province){
    const queue=[[from,[]]],seen=new Set([from]);
    for(let i=0;i<queue.length;i++){
      const [id,path]=queue[i];
      if(this.neighbors[id].includes(target))return path;
      for(const n of this.neighbors[id]){
        if(seen.has(n)||n===target)continue;
        const owner=this.provinces[n].owner;
        if(owner!==l&&!this.friendly(l,owner))continue;
        seen.add(n);queue.push([n,[...path,n]]);
      }
    }
    return null;
  }
  // A lone human stronghold is an all-out assault: no odds gate, even
  // if neutral land remains. Existing alliances and Viking rules still apply.
  aiLoneHumanTarget(l){
    const h=this.human;
    if(l===h||l===VIKINGS||!this.lords[h]?.alive||!this.lords[l]?.alive||this.friendly(l,h))return null;
    if(Object.keys(this.lords).some(n=>n!==h&&n!==VIKINGS&&this.lords[n].alive&&this.friendly(h,n)))return null;
    const owned=this.ids.filter(id=>this.provinces[id].owner===h);
    return owned.length===1?owned[0]:null;
  }
  aiFinalPush(l){
    const lone=this.aiLoneHumanTarget(l),forced=lone!==null;
    const target=lone??this.aiFinalTarget(l);
    if(target===null)return null;
    const p=this.lords[l],home=p.home_province,pr=this.provinces[target],castle=pr.home_castle||pr.secondary_castle;
    const name=SHORT[l],floor=this.aiFloor(l,target),reserve=p.faction==='Norman'?20:7;
    // A disconnected rival/Viking blockade must be resolved by normal
    // strategy rather than allowing illegal passage or an impossible siege.
    let route=this.aiFinalRoute(l,target);
    const homeRoute=this.aiFinalRoute(l,target,home);
    if(route===null&&homeRoute===null)return null;
    const atHome=()=>p.campaign_province===home;
    const transferAvailable=()=>{
      if(!atHome())return;
      const units={soldiers:Math.max(0,p.home_army.soldiers-reserve),knights:p.home_army.knights,catapults:p.home_army.catapults};
      if(COUNT(units))this.transfer(l,units);
    };
    const ready=()=>forced
      ?p.campaign_army.soldiers+p.campaign_army.knights>0&&(!castle||p.campaign_army.catapults>0)
      :projectedOdds(this,l,target,p.campaign_army)>=floor;
    const returnHome=()=>{
      if(atHome())return;
      if(p.campaign_army.soldiers+p.campaign_army.knights>0)this.move(l,home);
      else this.retreat(l);
    };
    transferAvailable();
    if((route===null||!ready())&&homeRoute!==null){
      returnHome();transferAvailable();route=homeRoute;
    }
    if(route!==null&&ready()){
      for(const id of route)this.move(l,id);
      if(!this.legalMove(l,target)[0])return null;
      const [tactic]=this.aiTactic(l,target);
      delete this.ai_goals[l];
      const result=this.move(l,target,tactic,false);
      return name+': '+result.text;
    }
    // Recruit at the stronghold this turn. On the next turn the new troops
    // transfer into the field army before the endgame readiness check.
    if(!atHome())returnHome();
    if(homeRoute===null)return name+': Regrouped for the final assault.';
    this.ai_goals[l]=target;
    const budget=Math.max(0,p.treasury),units=EMPTY();
    if(!budget)return name+': Saved gold for the final assault.';
    if(castle&&!p.campaign_army.catapults){
      if(budget<PRICES.catapults)return name+': Saved gold for a final siege engine.';
      units.catapults=1;
    }
    if(forced){
      // Never wait for better odds. Buy the missing siege engine and,
      // only if necessary, enough infantry to field a legally movable army.
      const remaining=budget-units.catapults*PRICES.catapults;
      if(!p.campaign_army.soldiers&&!p.campaign_army.knights){
        units.soldiers=Math.min(remaining,Math.max(0,reserve-p.home_army.soldiers)+1);
      }
      if(!COUNT(units))return name+': Saved gold for the final assault.';
      this.purchase(l,units);
      return name+': Recruited for the final assault on '+T[target][0]+'.';
    }
    // Buy only enough troops to reach the normal attack-odds threshold,
    // or spend available gold on progress toward it. Preserve the garrison.
    const remaining=budget-units.catapults*PRICES.catapults;
    const deficit=Math.max(0,reserve-p.home_army.soldiers);
    const projected=n=>add(p.campaign_army,{soldiers:Math.max(0,n-deficit),knights:0,catapults:units.catapults});
    let lo=0,hi=remaining;
    while(lo<hi){const mid=Math.floor((lo+hi)/2);if(projectedOdds(this,l,target,projected(mid))>=floor)hi=mid;else lo=mid+1;}
    units.soldiers=lo;
    if(!COUNT(units))return name+': Saved gold for the final assault.';
    this.purchase(l,units);
    return name+': Recruited for the final assault on '+T[target][0]+'.';
  }
  aiOne(l){if(l===VIKINGS)return this.vikingTurn();let p=this.lords[l];if(!p.alive)return '';const finalPush=this.aiFinalPush(l);if(finalPush!==null)return finalPush;let home=p.home_province,location=p.campaign_province,funds=p.treasury,danger=this.aiHomeDanger(l);let name=SHORT[l],config=this.aiProfile(l),model=this.ai_profiles?.[l]||'M3';
    // Restore the Norman reserve before discretionary recruitment or conquest.
    // Soldiers can be moved in when the field army is home; recruitment at
    // the Stronghold consumes the normal purchase turn and available gold.
    if(p.faction==='Norman'&&p.home_army.soldiers<20){
      if(location===home&&p.campaign_army.soldiers>0){const n=Math.min(20-p.home_army.soldiers,p.campaign_army.soldiers);this.transfer(l,{soldiers:n},'in');}
      const n=Math.min(20-p.home_army.soldiers,p.treasury);
      if(n>0){this.purchase(l,{soldiers:n});return `${name}: Reinforced the Stronghold with ${n} soldiers.`;}
    }
    if(!config.zero&&danger>=.50&&location!==home&&COUNT(p.campaign_army)>0){if(this.legalMove(l,home)[0])this.move(l,home);else this.retreat(l);delete this.ai_goals[l];return `${name}: Returned to defend the Stronghold.`;}
    if(location===home){let reserve=p.faction==='Norman'?20:config.zero?0:danger>=.45?11:7,units={soldiers:Math.max(0,p.home_army.soldiers-reserve),knights:p.home_army.knights,catapults:p.home_army.catapults};if(COUNT(units))this.transfer(l,units);}
    let plan=this.aiPlan(l);
    if(location===home&&funds>=15&&this.aiNeedSiege(l)&&(p.faction==='Norman'&&this.aiAccessible(l,3)||!plan)&&p.campaign_army.soldiers+5*p.campaign_army.knights>=12){this.purchase(l,{catapults:1});return `${name}: Recruited a catapult for a planned siege.`;}
    // Isolated research intervention: only blocked conquest, only at home.
    // The existing first-catapult purchase, defense, opening expansion and
    // all currently viable conquest plans take precedence.
    if(location===home&&!plan){
      const prep=reinforcement(this,l,config,danger);
      if(prep){
        this.ai_goals[l]=prep.target;
        if(prep.save){
          this.event('research_preparation',l,prep.target,{model,reason:'save for first siege engine',before:prep.before,desired:prep.desired});
          return `${SHORT[l]}: Saved gold for a planned siege.`;
        }
        this.purchase(l,prep.units);
        this.event('research_preparation',l,prep.target,{model,before:prep.before,after:prep.after,desired:prep.desired,units:prep.units,cost:prep.cost});
        return `${SHORT[l]}: Recruited for ${T[prep.target][0]}.`;
      }
    }
    if(location===home&&funds>=8){
      const need=this.aiRecruit(l,plan,danger),n=config.budget?Math.min(65,Math.max(0,funds),Math.max(need,0)*3):Math.min(need,Math.max(0,funds-(danger>=.6?0:3)));
      if(need>=5&&n>=5){
        const expansion=this.aiExpansion(l,plan,danger,n);
        if(expansion){
          const result=this.move(l,expansion.id);
          delete this.ai_goals[l];
          return `${name}: ${result.text}`;
        }
        const knights=config.knights?Math.floor(n*.85/8):0,soldiers=n-8*knights;
        this.purchase(l,{soldiers,knights});return knights?`${name}: Recruited ${soldiers} soldiers and ${knights} knights for the campaign.`:`${name}: Recruited ${soldiers} soldiers for the campaign.`;
      }
    }
    if(location===home&&p.treasury>=15&&this.aiNeedSiege(l)){this.purchase(l,{catapults:1});return `${name}: Recruited a catapult for a planned siege.`;}
    let castle=this.aiFortress(l);if(castle!==null&&(danger>=.45||!plan||plan.score<16)){this.purchaseCastle(l,castle);return `${name}: Fortified ${T[castle][0]}.`;}
    if(plan){let dest=plan.path[0],owner=this.provinces[dest].owner;if(owner===l||this.friendly(l,owner)){let r=this.move(l,dest);this.ai_goals[l]=plan.goal;return `${name}: ${r.text.replace(/\.$/,'')} toward ${T[plan.goal][0]}.`;}let [t,od]=this.aiTactic(l,dest);if(!owner||od>=this.aiFloor(l,dest)){let r=this.move(l,dest,t,false);if(r.win&&dest!==plan.goal)this.ai_goals[l]=plan.goal;else delete this.ai_goals[l];return `${name}: ${r.text}`;}delete this.ai_goals[l];}
    if(location!==home&&(funds>=8||COUNT(p.home_army)>7)){this.retreat(l);delete this.ai_goals[l];return `${name}: Withdrew to regroup at the Stronghold.`;}
    if(location===home&&p.treasury>=8&&p.home_army.soldiers<(config.zero?0:7)){let n=Math.min(12,p.treasury);this.purchase(l,{soldiers:n});return `${name}: Reinforced the Stronghold with ${n} soldiers.`;}
    return `${name}: Guarded ${T[p.campaign_province][0]}.`;
  }
  randomEvent(){
    if(this.mechanicsOnly)return '';
    // Select one living lord first; use that lord's current displayed leadership.
    const living=Object.keys(this.lords).filter(l=>l!==VIKINGS&&this.lords[l].alive);
    if(!living.length)return '';
    const l=this.rng.choice(living),p=this.lords[l];
    if(this.rng.random()>=(RANDOM_EVENT_CHANCE[this.rank(l)]??.10))return '';
    for(const kind of this.rng.shuffle(['robbery','revolt','sabotage'])){
      if(kind==='robbery'&&p.treasury>=2){
        const n=Math.max(1,Math.floor(p.treasury/2));p.treasury-=n;
        this.event('tax_robbery',l,null,{gold_lost:n});return `${SHORT[l]}: Robbers stole ${n} gold.`;
      }
      if(kind==='revolt'){
        const can=this.ids.filter(id=>this.provinces[id].owner===l&&!this.provinces[id].home_castle);
        if(can.length){
          const id=this.rng.choice(can),pr=this.provinces[id];
          const castle_lost=Boolean(pr.secondary_castle),army_here=p.campaign_province===id;
          const garrison_lost=castle_lost&&(pr.castle_garrison>0||pr.castle_equipment.knights>0||pr.castle_equipment.catapults>0);
          const army_withdrew=army_here&&COUNT(p.campaign_army)>0;
          pr.owner=null;pr.secondary_castle=false;pr.castle_garrison=0;pr.castle_equipment={knights:0,catapults:0};
          if(army_here)p.campaign_province=p.home_province;
          this.event('province_revolt',l,id,{castle_lost,garrison_lost,army_withdrew});
          return `${SHORT[l]}: ${T[id][0]} revolted.`;
        }
      }
      if(kind==='sabotage'){
        const avail=['home','campaign'].filter(k=>p[k+'_army'].catapults>0);
        if(avail.length){
          const k=this.rng.choice(avail);this.casualties(l,k,{soldiers:0,knights:0,catapults:1});
          this.event('sabotage',l,k==='home'?p.home_province:p.campaign_province,{location:k});return `${SHORT[l]}: A catapult was sabotaged.`;
        }
      }
    }
    return '';
  }
  advanceMonth(){this.turn++;if(this.month===12){this.month=1;this.year++;}else this.month++;let receipts={};for(let [l,p] of Object.entries(this.lords)){if(!p.alive||l===VIKINGS)continue;let amount=this.income(l);p.treasury+=amount;p.gold_earned_total+=amount;receipts[l]=amount;this.event('monthly_tax',l,null,{received:amount,balance:p.treasury});}this.last_taxes=receipts;return receipts;}
  vikingLandingOptions(){
    if(this.world?.kind!=='england-custom')return [];
    const coast=this.world.vikingCoasts||{};
    const valid=this.ids.filter(id=>coast[id]&&!this.provinces[id].home_castle&&!this.provinces[id].secondary_castle);
    const neutral=valid.filter(id=>!this.provinces[id].owner);
    return neutral.length?neutral:valid;
  }
  vikingArrivalDue(){return this.world?.kind==='england-custom'&&!this.outcome&&!this.viking_spawned&&this.turn+1>=this.viking_arrival_turn&&this.vikingLandingOptions().length>0;}
  vikingStartingSoldiers(){return ({easy:200,medium:400,hard:800})[this.difficulty]??200;}
  spawnVikings(landing=null){
    if(!this.vikingArrivalDue())return null;
    const options=this.vikingLandingOptions();
    if(landing!==null&&!options.includes(landing))return null;
    const id=landing??this.viking_rng.choice(options),pr=this.provinces[id],old=pr.owner;
    this.viking_spawned=true;this.viking_landing=id;this.viking_boat=[...this.world.vikingCoasts[id].boat];this.viking_conquests=1;
    SHORT[VIKINGS]='Vikings';this.colors[VIKINGS]=[35,76,50];
    this.lords[VIKINGS]={faction:'Viking',home_province:id,treasury:0,home_army:EMPTY(),campaign_army:{soldiers:this.vikingStartingSoldiers(),knights:0,catapults:0},campaign_province:id,alive:true,robin_uses_remaining:0,leadership_tier:'Strong',spouse:null,spouse_ally:null,gold_earned_total:0,gold_spent_total:0,vassals_recruited_total:0,troops_lost_total:0};
    this.claimWar(id,VIKINGS);
    this.ai_goals={};
    this.event('vikings_arrived',VIKINGS,id,{old_owner:old,soldiers:this.vikingStartingSoldiers(),maximum:this.viking_max_territories,player_turn:this.turn+1});
    return id;
  }
  vikingsDepartureDue(){
    return this.world?.kind==='england-custom'&&this.outcome==='victory'&&Boolean(this.lords[VIKINGS]?.alive)&&this.territoryCount(VIKINGS)>0;
  }
  departVikings(){
    if(!this.vikingsDepartureDue())return false;
    const v=this.lords[VIKINGS],territories=this.ids.filter(id=>this.provinces[id].owner===VIKINGS),soldiers=this.vikingSoldiers();
    // Withdrawal is not a battle: survivors leave England, not casualty records.
    for(const id of territories)this.provinces[id].owner=null;
    this.viking_garrisons={};
    v.campaign_army=EMPTY();v.home_army=EMPTY();v.alive=false;
    this.viking_departed=true;this.viking_soldiers_departed=soldiers;this.viking_boat=null;
    delete this.ai_goals[VIKINGS];
    this.event('vikings_departed',VIKINGS,null,{province_ids:territories,soldiers,territories:territories.length});
    return true;
  }
  vikingSoldiers(){
    const p=this.lords[VIKINGS];return p?.alive?p.campaign_army.soldiers+Object.values(this.viking_garrisons).reduce((a,b)=>a+b,0):0;
  }
  vikingTurn(){
    const p=this.lords[VIKINGS];if(!p?.alive)return '';
    if(this.outcome||this.viking_conquests>=this.viking_max_territories||this.territoryCount(VIKINGS)>=this.viking_max_territories||p.campaign_army.soldiers<=40||this.viking_rng.random()>=.25)return 'Vikings: Held their occupied lands.';
    const from=p.campaign_province;
    const targets=this.neighbors[from].filter(id=>this.provinces[id].owner!==VIKINGS&&this.legalMove(VIKINGS,id)[0]);
    // Prefer the weakest eligible neighboring province; no siege, recruitment or allied passage.
    targets.sort((a,b)=>this.defensePower(a)-this.defensePower(b)||a-b);
    if(!targets.length)return 'Vikings: Held their occupied lands.';
    const id=targets[0],[tactic]=this.aiTactic(VIKINGS,id),r=this.move(VIKINGS,id,tactic,false);
    return 'Vikings: '+r.text;
  }
  vikingCapture(from,id){
    const p=this.lords[VIKINGS];
    // Transfer existing soldiers only; never create troops.
    const oldGarrison=this.viking_garrisons[from]||0;
    const leave=this.provinces[from].owner===VIKINGS?Math.min(Math.max(0,40-oldGarrison),Math.max(0,p.campaign_army.soldiers-1)):0;
    p.campaign_army.soldiers-=leave;
    if(leave)this.viking_garrisons[from]=oldGarrison+leave;
    this.viking_conquests++;
    this.event('vikings_expanded',VIKINGS,id,{from_province:from,garrison:leave,territories:this.territoryCount(VIKINGS)});
    if(this.viking_conquests>=this.viking_max_territories)this.event('vikings_limit',VIKINGS,id);
  }
  newWorldDiscoveryDue(){
    return this.world?.kind==='known-world'&&Boolean(this.world.atlantic)&&!this.outcome&&!this.new_world_discovered&&this.turn+1>=this.new_world_discovery_turn;
  }
  discoverNewWorld(){
    if(!this.newWorldDiscoveryDue())return false;
    const [a,b]=this.world.atlantic.ids;
    if(!this.neighbors[a]||!this.neighbors[b]||a===b)throw Error('Invalid Atlantic passage');
    if(!this.neighbors[a].includes(b))this.neighbors[a].push(b);
    if(!this.neighbors[b].includes(a))this.neighbors[b].push(a);
    this.neighbors[a].sort((x,y)=>x-y);this.neighbors[b].sort((x,y)=>x-y);
    this.new_world_discovered=true;this.ai_goals={};
    this.event('new_world_discovery',null,null,{from_province:a,to_province:b,player_turn:this.turn+1});
    return true;
  }
  arnoldBetrayalReason(){
    const name='Benedict Arnold',a=this.lords[name],human=this.lords[this.human];
    if(this.world?.kind!=='united-states'||this.outcome||this.arnold_betrayal_done||this.human===name||!a?.alive||a.faction!=='Saxon'||this.provinces[a.home_province]?.owner!==name||!human?.alive||this.provinces[human.home_province]?.owner!==this.human)return null;
    const loyalists=Object.values(this.lords).filter(l=>l.alive&&l.faction==='Norman').length;
    // The final Loyalist's defeat overrides the minimum turn.
    if(loyalists===0)return 'last_loyalist_defeated';
    const playerTurn=this.turn+1;
    if(playerTurn>=this.arnold_betrayal_turn)return 'scheduled';
    if(playerTurn<3)return null;
    if(loyalists===1)return 'loyalist_collapse';
    let patriots=0,loyalistTerritories=0;
    for(const id of this.ids){
      const lord=this.lords[this.provinces[id].owner];
      if(lord?.alive&&lord.faction==='Saxon')patriots++;
      else if(lord?.alive&&lord.faction==='Norman')loyalistTerritories++;
    }
    if(patriots>=2*loyalistTerritories&&patriots-loyalistTerritories>=3)return 'patriot_dominance';
    return null;
  }
  arnoldBetrayalDue(){return Boolean(this.arnoldBetrayalReason());}
  betrayArnold(){
    const reason=this.arnoldBetrayalReason();
    if(!reason)return false;
    const name='Benedict Arnold',a=this.lords[name],territories=this.ids.filter(id=>this.provinces[id].owner===name);
    // Identify safe-passage armies before their diplomatic status changes.
    const visitors=Object.keys(this.lords).filter(n=>{
      const p=this.lords[n],owner=this.provinces[p.campaign_province]?.owner;
      return p.alive&&COUNT(p.campaign_army)>0&&owner&&owner!==n&&(n===name||owner===name)&&this.friendly(n,owner);
    });
    this.arnold_betrayal_done=true;
    a.faction='Norman';
    // A distinct warm map color, including on Grievous with four initial foes.
    this.colors[name]=[158,57,29];
    if(!this.norman_home_ids.includes(a.home_province))this.norman_home_ids.push(a.home_province);
    this.hostilities=this.hostilities.filter(pair=>!pair.split('|').includes(name));
    // Old objectives may point toward a now-friendly realm; recompute next turn.
    this.ai_goals={};
    this.event('arnold_betrayal',name,a.home_province,{territories:territories.length,province_ids:territories,player_turn:this.turn+1,reason});
    for(const n of visitors){
      const owner=this.provinces[this.lords[n].campaign_province]?.owner;
      if(owner&&owner!==n&&!this.friendly(n,owner))this.retreat(n);
    }
    return true;
  }
  possiblyRivalry(){if(this.mechanicsOnly)return '';if(this.norman_rivalry_emerged||this.turn<8)return '';let remain=this.ids.filter(id=>{let o=this.provinces[id].owner;return o&&this.lords[o].faction==='Saxon';}).length;if(remain>2||this.rng.random()>=.12)return '';let n=Object.keys(this.lords).filter(l=>this.lords[l].alive&&this.lords[l].faction==='Norman');if(n.length<2)return '';let [a,b]=this.rng.sample(n,2);this.norman_rivalry_emerged=true;this.declareWar(a,b);return `${SHORT[a]} and ${SHORT[b]} became bitter Norman rivals.`;}
  maidenUnion(ally){
    let l=this.human,p=this.lords[l],friend=this.lords[ally];
    const republic=this.world?.kind==='united-states';
    if(republic&&!this.maidenCandidates().includes(ally))throw Error('This union is not available');
    const pacific=this.world?.kind==='pacific-islands';
    if(pacific){const q=this.pacific_challenge;if(!q||q.status!=='retrieved'||q.ally!==ally||!friend?.alive||!this.friendly(l,ally)||this.provinces[friend.home_province]?.owner!==ally)throw Error('This union is not available');}
    else if(this.maiden_rescue_done||!friend?.alive||friend.faction!=='Saxon')throw Error('This rescue is not available');
    const owned=this.ids.filter(id=>this.provinces[id].owner===ally),home=friend.home_province;
    // Remove all inherited forces, including garrisons and siege equipment at
    // other castles. Existing buildings and the player's own troops stay intact.
    owned.forEach(id=>{const pr=this.provinces[id];pr.owner=l;pr.castle_garrison=0;pr.castle_equipment={knights:0,catapults:0};});
    const fort=this.provinces[home];fort.home_castle=true;fort.secondary_castle=false;fort.castle_garrison=30;fort.castle_equipment={knights:0,catapults:0};
    const goldRaid=this.world?.kind==='known-world';
    const trial=this.world?.kind==='england-custom';
    if(!goldRaid&&!trial&&!republic&&!pacific){p.spouse=this.lady;p.spouse_ally=ally;}
    friend.alive=false;friend.home_army=EMPTY();friend.campaign_army=EMPTY();friend.campaign_province=home;this.maiden_rescue_done=true;
    if(pacific){this.pacific_challenge.status='united';this.pacific_challenge.former_territories=[...owned];this.event('pacific_weapon_union',l,home,{ally,territories:owned.length,province_ids:[...owned],garrison_added:30});}
    else if(goldRaid)this.event('gold_raid_union',l,home,{ally,enemy:this.world.goldRaid?.enemy,territories:owned.length,garrison_added:30});
    else if(trial)this.event('trial_union',l,home,{ally,territories:owned.length,garrison_added:30});
    else if(republic)this.event('perpetual_union',l,home,{ally,territories:owned.length,garrison_added:30});
    else this.event('maiden_union',l,home,{ally,lady:p.spouse,territories:owned.length,garrison_added:30});
    this.checkEnd();return owned.length;
  }
}
