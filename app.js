import {pacificMap,pacificClanMap,pacificClanId,pacificChiefdomMap,randomPacificMap,PACIFIC_CHIEFDOM_NEW_ISLANDS,PACIFIC_RECT,PACIFIC_IMAGE,PACIFIC_FIXED_REALM} from './pacific-map.js?v=regenerate-v3';
import {ALL_HISTORICAL_ROSTER as BASE_HISTORICAL_ROSTER,WORLD_RANKS,choiceRanks,WORLD_ASSETS,ENGLAND_ASSETS,USA_ASSETS,PACIFIC_ASSETS,PACIFIC_ROSTER,preparePacific,ARNOLD,ARNOLD_LOYALIST_ASSET,ONEIDA,ONEIDA_HALF_W,ONEIDA_HALF_H,oneidaCenter,SEA_PEOPLE,SEA_BOAT_CENTER,SCOTS,SCOTS_FORT_HALF_W,SCOTS_FORT_TOP,SCOTS_FORT_BOTTOM,scotsFortCenter,worldChoices,prepareWorld,prepareEngland,prepareUSA,royalRescue,goldRaidTarget,sixRealmsRoster,sixRealmsChoices,prepareSixRealms,sixRealmsRescue} from './world-roster.js?v=six-realms-polish-v1';
import {campaignConfig,campaignText,territoryNames,minimumAssignment,pacificCopy,pacificSummary} from './campaign-identity.js?v=pacific-priority-terms-v1';
import {randomMap,uploadedMap,MAP_SIZES} from './random-map.js?v=realm-sizes-v2';
import {BUILTIN_MAPS,builtinLand} from './map-library.js?v=gallery-order-v1';
import {CrownState,VIKINGS,Rng,T,SAXON,NORMAN,SAXONS,NORMANS,SHORT,TIERS,START_RANK,COLORS,HORSES,CASTLE_POS,PRICES,U,SUMMARY as engineSummary,COUNT,MONTH,ENGLAND,CASTLES,LADIES} from './engine.js?v=viking-optimal-v1';
const SIX_ROSTER=sixRealmsRoster(START_RANK,SHORT,LADIES);
const HISTORICAL_ROSTER=Object.freeze({...SIX_ROSTER,...BASE_HISTORICAL_ROSTER,'Robin Hood':{short:'Robin',asset:'portrait_robin.png',flavor:'The outlaw of Sherwood Forest.'}});
const W=852,H=1846,A='assets/';const gameCanvas=document.getElementById('game'),c=gameCanvas.getContext('2d',{alpha:false});
const color=(a)=>`rgb(${a.join(',')})`;const INK='#432018',LIGHT='#663021',BEIGE='#d3ab73';
// All campaigns share the original warm parchment UI palette.
const uiColor=value=>value;
const img={}, buttons=[];let fontMetrics,atlas,hit,paint,baseData,hitData,paintData,assetMap={};
let profileLord=null,profileReturnMode=null,visualDossiers=null,visualStatus=null;
let secondGuideStarted=false;
let mode='splash',state=null,options={character:null,difficulty:'easy',map:'england',randomSize:0},mapInfo=null;
let pendingBetrayalSiege=null;
let randomEventTitle='';
let selected=0,pendingTarget=null,attackingAlly=false,tactic='Stand and Fight',quantity={soldiers:0,knights:0,catapults:0},wantCastle=false,selectedCastle=null;
let transferDraft={soldiers:0,knights:0,catapults:0},transferReturnMode='conquest';
let message='',backMode='orders',scene='',sceneReturn='orders',sceneNotice='',sceneNoticeBack='',sceneOverlay='',story=[],storyEnd='orders',pendingMaiden=null,summary=[],reportScroll=0,flashId=0,flashVisible=false,visualOwners=null,visualHorsePos=null,visualAlive=null,guide='conquest',guideTarget=0,guideTicks=0;
let queue=[],queueIndex=0,aiMessage='',aiRunning=false,pendingHomeAttack=null,pendingHumanFlash=0,lastSceneBefore='';let coloredMap=null,coloredMapKey='',tapActive=false;
let arnoldOldColor=null,arnoldFlash=null,atlanticReveal=null,vikingFlash=null,vikingNoticeThrough=0;
const VIKING_LEADER='Halfdan Ragnarsson';
const LONGBOW_TITLE='The Tournament of the Longbow',SEA_DEBT_TITLE='A Debt of Honor';
const GOLD_RAID_TITLE='Retrieve Stolen Gold',TRIAL_TITLE='Trial by Combat',UNION_TITLE='A Perpetual Union',TREASON_TITLE='Treason Revealed',DISCOVERY_TITLE='The New World',VIKING_TITLE='The Viking Invasion';
const isPoliticalUnion=e=>e.action==='gold_raid_union'||e.action==='trial_union'||e.action==='perpetual_union'||e.action==='pacific_weapon_union';
const activePoliticalUnion=(e,game)=>isPoliticalUnion(e)&&!(e.action==='pacific_weapon_union'&&game.pacific_challenge?.wrath_resolved);
let noticeTitle='A Royal Message',noticePortrait=null,noticeIllustration=null,englandSelectionMask=null,horseHitTargets=[];
const outlineCache=new Map();
let visualCastles=null,pressedKey=null,pressedPointer=null,pressedAt=0,reportTurn=0,reportMonth='',historyScroll=0,reportEntries=[];
const homeCastleSprites={};
let uploadLand=null,uploadPreview=null,acceptedUpload=null,uploadError='',uploadBusy=false,uploadTicket=0,uploadSize=1;
let galleryScroll=0,galleryDrag=null,sixRosterScroll=0,sixMomentum=null;
let previewKind='upload',acceptedRandom=null,randomDraftSize=0;
let uploadMapId='random',activeIdentity=campaignConfig('england'),worldSetupChoices=[];
const isSixSetup=()=>options.map==='upload'&&acceptedUpload?.identityId==='six-realms';
const isWorldSetup=()=>options.map==='upload'&&['known-world','england-custom','united-states','pacific-islands','six-realms'].includes(acceptedUpload?.identityId);
const isHistoricalEngland=()=>options.map==='upload'&&acceptedUpload?.identityId==='england-custom';
const isHistoricalUSA=()=>options.map==='upload'&&acceptedUpload?.identityId==='united-states';
function sixDisplayChoices(){const choices=sixRealmsChoices(SIX_ROSTER),sampson=choices.indexOf('Deborah Sampson');if(sampson>=0&&choices.includes('Kupe')){choices.splice(sampson,1);choices.splice(choices.indexOf('Kupe')+1,0,'Deborah Sampson');}return choices;}
const resetWorldChoices=()=>{stopSixMomentum();sixRosterScroll=0;worldSetupChoices=isSixSetup()?sixDisplayChoices():worldChoices(new Rng((Math.random()*4294967296)>>>0),acceptedUpload?.identityId,acceptedUpload);options.character=null;};
function freshSetup(){if(isWorldSetup())resetWorldChoices();mode='setup';}
function yearLabel(year,game=state){if(!game?.world||game.world.kind==='united-states')return year;let n=year,roman='';for(const [v,s] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=v){roman+=s;n-=v;}return 'Year '+roman;}
function rescueDetails(l){return state?.world&&l===state.lady?HISTORICAL_ROSTER[l]:LADIES[l];}
function benefactor(){return state?.world?.benefactor||'Robin Hood';}
const isSeaPeople=(game=state)=>game?.world?.kind==='known-world';
const isSeaMap=m=>m?.identityId==='known-world'||m?.storyKind==='known-world';
const isScots=(game=state)=>game?.world?.kind==='england-custom';
const CUSTOM_ENGLAND_ART=Object.freeze({"saxon_castle.png":"custom_saxon_castle.webp","norman_castle.png":"custom_norman_castle.webp","castle_under_construction.webp":"custom_castle_under_construction.webp","revolt_council.webp":"custom_revolt_council.webp","home_castle_under_attack.png":"custom_stronghold_fallen_message.webp","stronghold_fallen_message.png":"custom_stronghold_under_attack.webp","home_castle_fallen.png":"custom_fallen_castle.webp","victory_message.png":"custom_victory_message.webp","the_end.png":"custom_the_end.webp","conquest_complete.jpg":"custom_conquest_complete.webp"});
const KNOWN_WORLD_ART=Object.freeze({
  'saxon_castle.png':'world_sovereign_stronghold.webp',
  'norman_castle.png':'world_imperialist_stronghold.webp',
  'castle_under_construction.webp':'world_sovereign_construction.webp',
  'home_castle_under_attack.png':'world_sovereign_siege.webp',
  'stronghold_fallen_message.png':'world_stronghold_fallen.webp',
  'home_castle_fallen.png':'world_defeat.webp',
  'victory_message.png':'world_victory_message.webp',
  'the_end.png':'world_victory_celebration.webp',
  'conquest_complete.jpg':'world_conquest_complete.webp',
  'rescue_castle_night.png':'world_gold_raid_night.webp',
  'maiden_swordfight.png':'world_gold_raid_fight.webp'
});
const KNOWN_WORLD_RANDOM_ART=Object.freeze({'A Province Revolts':'world_revolt.webp','Robbers Strike':'world_robbery.webp','Sabotage!':'world_sabotage.webp'});
const KNOWN_WORLD_ART_FILES=Object.freeze(["world_sovereign_stronghold.webp","world_imperialist_stronghold.webp","world_sovereign_construction.webp","world_imperialist_construction.webp","world_sovereign_siege.webp","world_imperialist_siege.webp","world_revolt.webp","world_robbery.webp","world_sabotage.webp","world_victory_message.webp","world_victory_celebration.webp","world_conquest_complete.webp","world_stronghold_fallen.webp","world_defeat.webp","world_gold_raid_night.webp","world_gold_raid_fight.webp"]);
function worldFortArt(faction,stage='stronghold'){
  const side=faction==='Norman'?'imperialist':'sovereign';
  return 'world_'+side+'_'+stage+'.webp';
}
const campaignArt=(file,game=state)=>isScots(game)&&Object.hasOwn(CUSTOM_ENGLAND_ART,file)?CUSTOM_ENGLAND_ART[file]:isSeaPeople(game)&&Object.hasOwn(KNOWN_WORLD_ART,file)?KNOWN_WORLD_ART[file]:file;
const isPacificMap=m=>m?.identityId==='pacific-islands';
const isPacificSetup=()=>options.map==='upload'&&isPacificMap(acceptedUpload);
const isPacific=()=>Boolean(state?.mechanicsOnly);
const LUAU_TITLE='The Great Luau',LUAU_ARRIVAL='pacific_luau_arrival.webp',LUAU_FIRE='pacific_luau_fire.webp',LUAU_CHIEF='pacific_luau_chief.webp';
let luauReveal=null,noticeRankReveal=null,rankRevealSeen=0;
const PACIFIC_CHALLENGE_TITLE='The Challenge of the Chief',PACIFIC_UNION_TITLE='A Kingdom United';
const PACIFIC_CHALLENGE_ART=Object.freeze({messenger:'pacific_challenge_messenger.webp',cavern:'pacific_challenge_cavern.webp',weapon:'pacific_challenge_weapon.webp',retrieval:'pacific_challenge_retrieval.webp',union:'pacific_challenge_union.webp'});
const PACIFIC_UNION_BACKGROUND='pacific_union_celebrating_background.png';
const PACIFIC_UNION_HEROES=Object.freeze({
  'Koloka Naime':Object.freeze({sprite:'pacific_union_koloka.png',width:166,height:414,centerX:423,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:413,shadowWidth:120}),
  'Queen Liliuokalani':Object.freeze({sprite:'pacific_union_liliuokalani.png',width:233,height:404,centerX:430,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:430,shadowWidth:180}),
  'Temoana':Object.freeze({sprite:'pacific_union_temoana.webp',width:219,height:410,centerX:424,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:172}),
  'Hotu Matua':Object.freeze({sprite:'pacific_union_hotu_matua.webp',width:174,height:410,centerX:423,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:165}),
  'Makea Takau Ariki':Object.freeze({sprite:'pacific_union_makea_takau_ariki.webp',width:179,height:406,centerX:414,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:151}),
  'Queen Salamasina':Object.freeze({sprite:'pacific_union_salamasina.webp',width:157,height:404,centerX:419,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:129}),
  'Pomare II':Object.freeze({sprite:'pacific_union_pomare.webp',width:193,height:410,centerX:423,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:161}),
  'George Tupou I':Object.freeze({sprite:'pacific_union_george_tupou.webp',width:182,height:404,centerX:424,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:143}),
  'Kupe':Object.freeze({sprite:'pacific_union_kupe.webp',width:172,height:410,centerX:423,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:141}),
  'Ingava':Object.freeze({sprite:'pacific_union_ingava.webp',width:193,height:410,centerX:417,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:150}),
  'Tem Binoka':Object.freeze({sprite:'pacific_union_tem_binoka.webp',width:244,height:410,centerX:415,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:193}),
  'Ataï':Object.freeze({sprite:'pacific_union_atai.webp',width:242,height:410,centerX:406,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:182}),
  'Seru Cakobau':Object.freeze({sprite:'pacific_union_seru_cakobau.webp',width:266,height:404,centerX:422,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:184}),
  'Isokelekel':Object.freeze({sprite:'pacific_union_isokelekel.webp',width:261,height:410,centerX:407,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:192}),
  'Hurao':Object.freeze({sprite:'pacific_union_hurao.webp',width:220,height:410,centerX:410,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:170}),
  'Bilung Ngerdokou':Object.freeze({sprite:'pacific_union_bilung_ngerdokou.webp',width:221,height:404,centerX:406,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:153}),
  'Dorothy Kabua':Object.freeze({sprite:'pacific_union_dorothy_kabua.webp',width:210,height:410,centerX:403,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:159}),
  'Roi Mata':Object.freeze({sprite:'pacific_union_roi_mata.webp',width:232,height:404,centerX:404,feetY:440,offsetX:0,offsetY:0,scale:1,shadowX:426,shadowWidth:159})
});
const PACIFIC_UNION_CAPTION='Before the assembled elders, thou raisest the sacred weapon in triumph. Two kingdoms shall henceforth stand as one.';
const WRATH_ART=Object.freeze({throne:'pacific_wrath_throne.webp',storm:'pacific_wrath_storm.webp',emerges:'pacific_wrath_emerges.webp',reclaimed:'pacific_wrath_reclaimed.webp'});
const WRATH_CAPTIONS=Object.freeze({
  [WRATH_ART.storm]:'The skies darken, the seas rise, and the earth trembles beneath thy strongholds.',
  [WRATH_ART.emerges]:'From the depths of Pulotu, Nafanua has come to reclaim that which was stolen.',
  [WRATH_ART.reclaimed]:'Thou hast mistaken my mercy for weakness. What thou hast gained through disobedience shall now be taken from thee!'
});
const PACIFIC_ENDING_ART=Object.freeze({"fleet":"pacific_ending_fleet.webp","council":"pacific_ending_council.webp","celebration":"pacific_ending_celebration.webp","fallen":"pacific_ending_fallen.webp","voyage":"pacific_ending_voyage.webp","throne":"pacific_ending_throne.webp"});
const PACIFIC_COUNCIL_BACKGROUND='pacific_council_background.webp';
const PACIFIC_COUNCIL_HEROES=Object.freeze({
  'Koloka Naime':Object.freeze({sprite:'pacific_council_koloka.webp',x:510,width:198,height:244,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:135}),
  'George Tupou I':Object.freeze({sprite:'pacific_council_george_tupou.webp',x:481,width:253,height:242,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:618,shadowWidth:172}),
  'Temoana':Object.freeze({sprite:'pacific_council_temoana.webp',x:516,width:174,height:244,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:140}),
  'Queen Liliuokalani':Object.freeze({sprite:'pacific_council_liliuokalani.webp',x:545,width:144,height:242,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:140}),
  'Hotu Matua':Object.freeze({sprite:'pacific_council_hotu_matua.webp',x:548,width:142,height:244,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:140}),
  'Makea Takau Ariki':Object.freeze({sprite:'pacific_council_makea_takau_ariki.webp',x:548,width:133,height:232,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:140}),
  'Queen Salamasina':Object.freeze({sprite:'pacific_council_salamasina.webp',x:529,width:158,height:241,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:115}),
  'Pomare II':Object.freeze({sprite:'pacific_council_pomare.webp',x:523,width:188,height:244,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:155}),
  'Kupe':Object.freeze({sprite:'pacific_council_kupe.webp',x:531,width:166,height:244,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:135}),
  'Ingava':Object.freeze({sprite:'pacific_council_ingava.webp',x:526,width:169,height:242,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:145}),
  'Tem Binoka':Object.freeze({sprite:'pacific_council_tem_binoka.webp',x:536,width:162,height:242,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:140}),
  'Ataï':Object.freeze({sprite:'pacific_council_atai.webp',x:528,width:179,height:238,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:145}),
  'Seru Cakobau':Object.freeze({sprite:'pacific_council_seru_cakobau.webp',x:521,width:192,height:244,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:155}),
  'Isokelekel':Object.freeze({sprite:'pacific_council_isokelekel.webp',x:546,width:143,height:244,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:130}),
  'Hurao':Object.freeze({sprite:'pacific_council_hurao.webp',x:501,width:179,height:240,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:145}),
  'Bilung Ngerdokou':Object.freeze({sprite:'pacific_council_bilung_ngerdokou.webp',x:516,width:168,height:240,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:145}),
  'Dorothy Kabua':Object.freeze({sprite:'pacific_council_dorothy_kabua.webp',x:545,width:143,height:240,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:125}),
  'Roi Mata':Object.freeze({sprite:'pacific_council_roi_mata.webp',x:541,width:149,height:240,feetY:306,scale:1,offsetX:0,offsetY:0,shadowX:617,shadowWidth:125})
});
const PACIFIC_ENDING_CAPTIONS=Object.freeze({
  [PACIFIC_ENDING_ART.fleet]:'The last of thy rivals has fallen. From the distant shores of Hawaii to the lands of Aotearoa, the islands stand united beneath thy rule.',
  [PACIFIC_ENDING_ART.council]:'From across the great ocean, chiefs and elders gather to pledge their allegiance. Never before have so many islands stood beneath a single ruler.',
  [PACIFIC_ENDING_ART.fallen]:'Thy enemies have breached the defenses of thy stronghold. Those who once fought beneath thy banner now flee before the conqueror.',
  [PACIFIC_ENDING_ART.voyage]:'With thy kingdom lost, thou must abandon the shores of thy ancestors. The seas shall carry thee far from the lands thou once commanded.'
});
function pacificEndingCaption(file,game=state){
  const q=game.pacific_challenge;
  if(file===PACIFIC_ENDING_ART.celebration)return q?.wrath_resolved?'Even the wrath of Nafanua could not bring an end to thy reign. Thy remaining islands stand beneath thy banner.':'Through courage and wisdom, thou hast accomplished what generations of chiefs could only dream. Thy name shall be spoken with reverence for generations to come.';
  if(file===PACIFIC_ENDING_ART.throne)return q?.weapon_stolen||q?.wrath_resolved?'The power thou once sought has brought thee only ruin. The warning of Nafanua shall echo throughout the islands for generations to come.':'Thy dream of uniting the islands has faded. Another chief shall rise where thou hast fallen.';
  return PACIFIC_ENDING_CAPTIONS[file];
}
function pacificEndingSteps(outcome){
  const a=PACIFIC_ENDING_ART;
  return (outcome==='victory'?[a.fleet,a.council,a.celebration]:[a.fallen,a.voyage,a.throne]).map(file=>['scene',file]);
}
function pacificEndingStats(game){
  const n=game.turn,years=Math.floor(n/12),months=n%12;
  const reign=[years?years+' '+(years===1?'year':'years'):'',months||!years?months+' '+(months===1?'month':'months'):''].filter(Boolean).join(', ');
  const rivals=new Set(game.ledger.filter(r=>r.action==='lord_defeated'&&r.lord===game.human&&r.defeated!==game.human&&r.defeated).map(r=>r.defeated)).size;
  return {reign,rivals,territories:game.territoryCount(game.human)+' of '+game.ids.length,rank:game.rank(game.human)};
}
const BETRAYED_TITLE="Nafanua's Betrayed Trust";
let wrathPlan=null,wrathReturn='orders',wrathFlashing=false,wrathFlashVisible=false,wrathResult=null;
const PACIFIC_CHALLENGE_CAPTIONS=Object.freeze({
  [PACIFIC_CHALLENGE_ART.messenger]:'A messenger arrives from a distant stronghold, bearing a proposal from thy ally.',
  [PACIFIC_CHALLENGE_ART.cavern]:"Upon the shores of Savai'i, thou hast discovered the entrance to the realm of spirits.",
  [PACIFIC_CHALLENGE_ART.weapon]:"Before thee rests Fa'amategataua, the forbidden weapon of Nafanua.",
  [PACIFIC_CHALLENGE_ART.retrieval]:'As thy hand closes upon the sacred weapon, the earth trembles beneath thy feet.',
  [PACIFIC_CHALLENGE_ART.union]:'Before the assembled elders, thy ally honors the pledge. Two kingdoms shall henceforth stand as one.'
});
const NAFANUA_TITLE="Nafanua's Blessing";
const NAFANUA_ART='nafanua_audience';
const NAFANUA_CLUB='pacific_nafanua_club.webp';
const NAFANUA_PORTRAIT='pacific_nafanua_underworld.webp';
// Source-map coordinates, not a province: the unused ocean southeast of Hawaii.
const NAFANUA_CENTER=PACIFIC_FIXED_REALM;
const NAFANUA_HALF_W=31,NAFANUA_HALF_H=38;
const NAFANUA_WARNING_PARAGRAPHS=Object.freeze([
  'I shall bestow upon thy warriors my divine favor. Thy enemies shall weaken before thee in thy next battle.',
  "But heed my warning. The weapon, Fa'amategataua, fashioned by my own hand, possesses a power no mortal should command.",
  'Thou shalt never seek it.'
]);
const NAFANUA_MESSAGES=Object.freeze({firstGrant:NAFANUA_WARNING_PARAGRAPHS.join(' '),grant:'I shall bestow upon thy warriors my divine favor. Thy enemies shall weaken before thee in thy next battle.',pending:'My blessing is already upon thee. Go forth without fear, for my power shall accompany thy warriors into battle.',exhausted:'Thrice have I granted thee my divine favor. Thy destiny now rests in thine own hands.'});
const isScotsMap=m=>m?.identityId==='england-custom'||m?.storyKind==='england-custom';
const isOneida=(game=state)=>game?.world?.kind==='united-states';
const isOneidaMap=m=>m?.identityId==='united-states'||m?.storyKind==='united-states';
const WEAPON_NAME="Fa'amategataua",WEAPON_UNIT='faamategataua';
const weaponVisible=(game=state)=>Boolean(game?.pacificWeaponVisible());
const SUMMARY=(army,location=null,game=state)=>isPacific()?pacificSummary(army)+(weaponVisible(game)&&location!==null?' / '+game.pacificWeaponCount(location)+' '+WEAPON_NAME:''):isOneida()?`${army.soldiers} S / ${army.knights} C / ${army.catapults} A`:engineSummary(army);
function weaponLocationLabel(game=state){const at=game.pacificWeaponLocation();return at===null?'0':at==='field'?'1 - Field':'1 - '+T[at][0];}
function transferUnits(game=state){return weaponVisible(game)?[...U,WEAPON_UNIT]:U;}
function transferInventories(game,l){
 const reserve=game.castleReserve(l),p=game.lords[l];
 if(!reserve||!weaponVisible(game)||l!==game.human)return [reserve,p.campaign_army];
 return [{...reserve,[WEAPON_UNIT]:game.pacificWeaponCount(p.campaign_province)},{...p.campaign_army,[WEAPON_UNIT]:game.pacificWeaponCount('field')}];
}
function rescueArt(l){return state?.world?HISTORICAL_ROSTER[l]?.asset:LADIES[l]?.asset;}
function rescueScene(l){const asset=rescueArt(l);if(!img[asset])img[asset]=portraitPath(l);return asset;}
const originalTerritoryNames=Object.fromEntries(Object.entries(T).map(([id,row])=>[id,row[0]]));
function setupIdentity(){const id=acceptedUpload?.identityId;return campaignConfig(options.map==='upload'?(!id||id==='random'?'uploaded-random':id):options.map);}
// Presentation only: retain engine identifiers, rules and unit values.
function revolutionCopy(value){
 let s=String(value);
 const cap=(m,v)=>m[0]===m[0].toUpperCase()?v[0].toUpperCase()+v.slice(1):v;
 const pairs=[
  [/\bThe Lords' Turns\b/gi,'The Commanders\' Turns'],
  [/\bA Royal Message\b/gi,'A Dispatch'],[/\bRoyal Accounts\b/gi,'Treasury'],
  [/\bSeek Conquest\b/gi,'Lead the Revolution'],[/\bBack to Conquest\b/gi,'Back to Revolution'],
  [/\bA Tournament\b/gi,'A Military Muster'],[/\bEnter Tournament\b/gi,'Enter the Muster'],[/\btournaments?\b/gi,'muster'],
  [/\bstrongholds\b/gi,'headquarters'],[/\bstronghold\b/gi,'headquarters'],
  [/\bcastles\b/gi,'forts'],[/\bcastle\b/gi,'fort'],
  [/\bvassals\b/gi,'volunteers'],[/\bvassal\b/gi,'volunteer'],
  [/\bknights\b/gi,'cavalry'],[/\bknight\b/gi,'cavalryman'],
  [/\bcatapults\b/gi,'artillery'],[/\bcatapult\b/gi,'cannon'],
  [/\bkingdoms\b/gi,'republics'],[/\bkingdom\b/gi,'republic'],
  [/\blords\b/gi,'commanders'],[/\blord\b/gi,'commander'],
  [/\brulers\b/gi,'commanders'],[/\bruler\b/gi,'commander'],
  [/\bReigning\b/g,'Active'],
  [/\bWilt thou\b/gi,'Will you'],[/\bthou hast\b/gi,'you have'],[/\bthou dost\b/gi,'you do'],[/\bthou art\b/gi,'you are'],
  [/\bthou\b/gi,'you'],[/\bthee\b/gi,'you'],[/\bthine\b/gi,'yours'],[/\bthy\b/gi,'your']
 ];
 // Possessive 'thine' precedes a noun in these legacy messages.
 s=s.replace(/\bthine alliance\b/gi,'your alliance');
 for(const [re,replacement] of pairs)s=s.replace(re,m=>cap(m,replacement));
 return s;
}
function displayCopy(value){if(['setup','splash','map_gallery','upload_preview'].includes(mode)){
  if((mode==='setup'&&isPacificSetup())||(mode==='upload_preview'&&isPacificMap(uploadPreview)))return pacificCopy(value);
  return (mode==='setup'&&isHistoricalUSA()||mode==='upload_preview'&&isOneidaMap(uploadPreview))?revolutionCopy(value):String(value);
 }
 let s=campaignText(value,activeIdentity);
 if(state?.world?.sixRealms){s=s.replace(/\bKnown World\b/g,'Six Realms').replace(/\bPacific Islands\b/g,'Six Realms').replace(/\bEnglish soil\b/g,'the shores of the Six Realms').replace(/\bIndian Ocean\b/g,'coastal waters');if(SIX_ROSTER[state.human]?.gender==='female')s=s.replace(/\bmy lord\b/gi,m=>m[0]==='M'?'My lady':'my lady').replace(/\bthy lord\b/gi,m=>m[0]==='T'?'Thy lady':'thy lady');if(state.world.kind==='six-realms-classic')return s;}
 // Use the active game as a second guard: all rendered Pacific text must use its vocabulary.
 if(isPacific())return pacificCopy(s);
 if(!state?.world||state.mechanicsOnly)return s;
 const name=state.world.benefactor,short=HISTORICAL_ROSTER[name].short;
 if(state.world.kind==='united-states')return revolutionCopy(s.replace(/\bPatriot lords\b/gi,'Patriots').replace(/\bLoyalist lords\b/gi,'Loyalists').replace(/\bPatriot lord\b/gi,'Patriot').replace(/\bLoyalist lord\b/gi,'Loyalist').replace(/\bSovereigns\b/g,'Patriots').replace(/\bImperialists\b/g,'Loyalists').replace(/\bMy lord\b/gi,'My leader').replace(/\bThy lord\b/gi,'Thy leader').replace(/\bRobin Hood\b/g,name).replace(/\bRobin\b/g,short));
 if(state.world.kind==='england-custom')s=s.replace(/\bRoyalist lords\b/gi,'Royalists').replace(/\bUsurper lords\b/gi,'Usurpers').replace(/\bRoyalist lord\b/gi,'Royalist').replace(/\bUsurper lord\b/gi,'Usurper').replace(/\bSovereigns\b/g,'Royalists').replace(/\bImperialists\b/g,'Usurpers');
 return s.replace(/\bRobin Hood\b/g,name).replace(/\bRobin\b/g,short).replace(/\bSovereign lords\b/gi,'Sovereigns').replace(/\bImperialist lords\b/gi,'Imperialists').replace(/\bSovereign lord\b/gi,'Sovereign').replace(/\bImperialist lord\b/gi,'Imperialist').replace(/\bMy lord\b/gi,'My sovereign').replace(/\bThy lord\b/gi,'Thy sovereign').replace(/\bLords\b/g,'Rulers').replace(/\blords\b/g,'rulers').replace(/\bLord\b/g,'Ruler').replace(/\blord\b/g,'ruler').replace(/\bSeek his help\b/g,'Seek aid').replace(/\bMy men\b/g,'My forces');
}
function assignCampaignNames(){
  activeIdentity=setupIdentity();
  for(const [id,name] of Object.entries(originalTerritoryNames))T[id][0]=name;
  if(mapInfo){
    const assigned=territoryNames(mapInfo,activeIdentity);
    mapInfo.territoryNames=assigned;
    for(const [id,place] of Object.entries(assigned))T[id][0]=place.name;
  }
  document.title=options.map==='england'?'Crown — Conquer England':'Crown — '+activeIdentity.name;
}
function loadImage(file){return new Promise((resolve,reject)=>{let im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Failed loading '+file));im.src=A+(assetMap[file]||file);});}
function vikingLandingClose(im){
  const crop=document.createElement('canvas');
  const sx=Math.round(im.width*.49),sy=Math.round(im.height*.32);
  const sw=Math.round(im.width*.50),sh=Math.round(im.height*.66);
  crop.width=sw;crop.height=sh;
  const ctx=crop.getContext('2d');ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);
  return crop;
}
// Crop the existing warning painting to the longships and open sea.
function vikingWarningClose(im){
  const crop=document.createElement('canvas');
  const sx=Math.round(im.width*.52),sy=Math.round(im.height*.10);
  const sw=im.width-sx,sh=Math.round(im.height*.53);
  crop.width=sw;crop.height=sh;
  const ctx=crop.getContext('2d');ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);
  return crop;
}
// Crop the existing paintings at load time; no additional artwork files.
function seaDebtCrop(im,x,y,w,h){
  const sx=Math.round(im.width*x),sy=Math.round(im.height*y);
  const sw=Math.min(im.width-sx,Math.round(im.width*w)),sh=Math.min(im.height-sy,Math.round(im.height*h));
  const crop=document.createElement('canvas');crop.width=sw;crop.height=sh;
  const ctx=crop.getContext('2d');ctx.imageSmoothingEnabled=false;
  ctx.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);
  return crop;
}
// Convert the approved map into a transparent parchment-style foreground.
// Keep the original Pacific mask and anchors in source coordinates; stretch only
// the displayed geography, using the inverse transform for touch selection.
const PACIFIC_VIEW_Y=140,PACIFIC_VIEW_H=748;
const pacificY=y=>PACIFIC_VIEW_Y+(y-PACIFIC_RECT[1])*PACIFIC_VIEW_H/PACIFIC_RECT[3];
const pacificSourceY=y=>PACIFIC_RECT[1]+(y-PACIFIC_VIEW_Y)*PACIFIC_RECT[3]/PACIFIC_VIEW_H;
const pacificPoint=([x,y])=>[x,pacificY(y)];
function pacificTransform(ctx){ctx.translate(0,PACIFIC_VIEW_Y);ctx.scale(1,PACIFIC_VIEW_H/PACIFIC_RECT[3]);ctx.translate(0,-PACIFIC_RECT[1]);}
function cleanPacificMap(im){
  // Normalize to the original drawing rectangle. Remove only the distorted
  // baked-in New Guinea caption, sampling the uniform island interior below it.
  const [, ,w,h]=PACIFIC_RECT,cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
  const sample=x.getImageData(91,284,1,1).data;
  x.fillStyle='rgb('+sample[0]+','+sample[1]+','+sample[2]+')';
  x.fillRect(42,260,99,20);
  return cv;
}
function drawNewGuineaLabel(ctx,x,y,size=17){
  ctx.save();ctx.font='bold '+size+'px Georgia, serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineJoin='round';ctx.strokeStyle='rgba(230,207,157,.7)';ctx.lineWidth=1.3;
  ctx.strokeText('New Guinea',x,y);ctx.fillStyle='#4a301e';ctx.fillText('New Guinea',x,y);ctx.restore();
}
function pacificParchment(im){
  const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;
  const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
  const pixels=ctx.getImageData(0,0,cv.width,cv.height),d=pixels.data;
  const clamp=v=>Math.max(0,Math.min(1,v));
  for(let i=0;i<d.length;i+=4){
    const r=d[i],g=d[i+1],b=d[i+2];
    const land=r>110&&r-b>14&&g-b>10;
    const alpha=land?clamp((r-65)/130):Math.max(clamp((r-22)/195),clamp((55-b)/45));
    const ink=land?[215,197,148]:[74,48,30];
    d[i]=ink[0];d[i+1]=ink[1];d[i+2]=ink[2];d[i+3]=Math.round(alpha*255);
  }
  ctx.putImageData(pixels,0,0);return cv;
}
// Strip only the former interior maritime borders, using the original
// Tribe cell mask to locate them. Keep the island art and geographic captions.
function clanParchment(){
 const tribe=pacificMap(),[ox,oy,mw,mh]=PACIFIC_RECT,cv=document.createElement('canvas');cv.width=mw;cv.height=mh;
 const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(img.pacificMap,0,0);
 const pixels=x.getImageData(0,0,mw,mh),d=pixels.data,sea=[d[0],d[1],d[2]];
 const at=(gx,gy)=>gx>=0&&gy>=0&&gx<tribe.w&&gy<tribe.h?tribe.cells[gy*tribe.w+gx]:0;
 for(let py=0;py<mh;py++)for(let px=0;px<mw;px++){
   const i=(py*mw+px)*4,r=d[i],g=d[i+1],b=d[i+2];
   if(r<=35||b<r||b<g)continue;
   const gx=Math.floor((px+ox)/4),gy=Math.floor((py+oy)/4),id=at(gx,gy);
   if(!id)continue;
   let inside=false;
   for(let dy=-2;dy<=2&&!inside;dy++)for(let dx=-2;dx<=2;dx++){const other=at(gx+dx,gy+dy);if(other&&other!==id&&pacificClanId(other)===pacificClanId(id)){inside=true;break;}}
   if(inside){d[i]=sea[0];d[i+1]=sea[1];d[i+2]=sea[2];}
 }
 x.putImageData(pixels,0,0);return pacificParchment(cv);
}
// Reconstruct island silhouettes from the existing source raster; the Chiefdom
// draws its new maritime borders and labels independently of the old baked labels.
function chiefdomArtwork(){
 const m=pacificChiefdomMap(),[ox,oy,w,h]=PACIFIC_RECT;
 const src=document.createElement('canvas');src.width=w;src.height=h;
 const sx=src.getContext('2d',{willReadFrequently:true});sx.drawImage(img.pacificMap,0,0);
 const raw=sx.getImageData(0,0,w,h).data,mask=new Uint8Array(w*h);
 for(let i=0;i<mask.length;i++){const k=i*4,r=raw[k],g=raw[k+1],b=raw[k+2];mask[i]=r>110&&r-b>14&&g-b>10?1:0;}
 // Fill narrow lettering holes in the New Guinea mainland.
 const land=document.createElement('canvas');land.width=w;land.height=h;const lx=land.getContext('2d');
 const im=lx.createImageData(w,h),d=im.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=y*w+x,k=i*4;let inside=mask[i];
   if(!inside&&x>0&&x<w-1&&y>0&&y<h-1&&mask[i-1]&&mask[i+1]&&mask[i-w]&&mask[i+w])inside=1;
   if(inside){d[k]=245;d[k+1]=232;d[k+2]=191;d[k+3]=255;}
   else if((x>0&&mask[i-1])||(x<w-1&&mask[i+1])||(y>0&&mask[i-w])||(y<h-1&&mask[i+w])){d[k]=74;d[k+1]=48;d[k+2]=30;d[k+3]=255;}
 }
 lx.putImageData(im,0,0);
 const originalLand=document.createElement('canvas');originalLand.width=w;originalLand.height=h;originalLand.getContext('2d').drawImage(land,0,0);
 for(const islands of Object.values(PACIFIC_CHIEFDOM_NEW_ISLANDS))for(const [x,y,rx,ry] of islands){
   lx.beginPath();lx.moveTo(x-rx,y);lx.lineTo(x-rx*.5,y-ry);lx.lineTo(x+rx*.6,y-ry*.8);lx.lineTo(x+rx,y+ry*.3);lx.lineTo(x+rx*.2,y+ry);lx.closePath();lx.fillStyle='#f5e8bf';lx.fill();lx.strokeStyle='#4a301e';lx.lineWidth=1;lx.stroke();
 }
 return {land,originalLand,art:pacificBoundaryArtwork(m,land)};
}
function pacificBoundaryArtwork(m,land){
 const [ox,oy,w,h]=PACIFIC_RECT,art=document.createElement('canvas');art.width=w;art.height=h;const ax=art.getContext('2d');
 ax.strokeStyle='#785536';ax.lineWidth=1.35;ax.lineJoin='round';ax.beginPath();
 const at=(x,y)=>x>=0&&x<m.w&&y>=0&&y<m.h?m.cells[y*m.w+x]:0;
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
   const id=at(x,y);if(!id)continue;const px=x*4-ox,py=y*4-oy;
   if(at(x-1,y)!==id){ax.moveTo(px,py);ax.lineTo(px,py+4);}
   if(at(x,y-1)!==id){ax.moveTo(px,py);ax.lineTo(px+4,py);}
   if(!at(x+1,y)){ax.moveTo(px+4,py);ax.lineTo(px+4,py+4);}
   if(!at(x,y+1)){ax.moveTo(px,py+4);ax.lineTo(px+4,py+4);}
 }
 ax.stroke();ax.drawImage(land,0,0);return art;
}
const randomPacificArtCache=new WeakMap();
const pacificLandArt=m=>m?.pacificSize==='chiefdom'?img.pacificChiefdomLand:m?.pacificRandom?img.pacificOriginalLand:img.pacificMap;
function pacificArt(m){
 if(m?.pacificRandom){if(!randomPacificArtCache.has(m))randomPacificArtCache.set(m,pacificBoundaryArtwork(m,pacificLandArt(m)));return randomPacificArtCache.get(m);}
 return m?.pacificSize==='clan'?img.pacificClanParchment:m?.pacificSize==='chiefdom'?img.pacificChiefdomParchment:img.pacificParchment;
}
const pacificLandMasks=new Map();
function pacificGenerationMask(count){
 const key=count===40?40:18;if(pacificLandMasks.has(key))return pacificLandMasks.get(key);
 const im=key===40?img.pacificChiefdomLand:img.pacificOriginalLand;
 const pixels=im.getContext('2d',{willReadFrequently:true}).getImageData(0,0,im.width,im.height).data,mask=new Uint8Array(im.width*im.height);
 for(let i=0;i<mask.length;i++){const k=i*4;mask[i]=pixels[k+3]>0&&pixels[k]>110&&pixels[k]-pixels[k+2]>14&&pixels[k+1]-pixels[k+2]>10?1:0;}
 pacificLandMasks.set(key,mask);return mask;
}
const fixedPacificMap=size=>size===0?pacificClanMap():size===1?pacificMap():pacificChiefdomMap();
function generatePacificPreview(){
 const previous=uploadPreview,size=uploadSize,ticket=++uploadTicket;
 uploadBusy=true;uploadError='';uploadPreview=null;render();
 setTimeout(()=>{
   if(ticket!==uploadTicket)return;
   try{
     const count=[12,18,40][size];let next=null;
     for(let attempt=0;attempt<3;attempt++){next=randomPacificMap(newMapSeed(),count,pacificGenerationMask(count),previous?.nafanuaCenter||NAFANUA_CENTER);if(!previous||next.cells.some((id,i)=>id!==previous.cells[i]))break;next=null;}
     if(!next)throw Error('Try Regenerate Map again.');
     uploadPreview=next;
   }catch(e){uploadError=e.message;uploadPreview=previous;}
   finally{uploadBusy=false;render();}
 },40);
}
function drawChiefdomLabels(ctx,m,dx,dy,sx,sy){
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 for(const [id,place] of Object.entries(m.territoryNames)){
   const point=m.labelPositions[id];if(!point)continue;const [x,y]=point,words=place.label.split(' '),lines=[];
   if(place.label.length>12&&words.length>1){const mid=Math.ceil(words.length/2);lines.push(words.slice(0,mid).join(' '),words.slice(mid).join(' '));}else lines.push(place.label);
   const size=12*sx;ctx.font='bold '+size+'px Georgia, serif';ctx.lineWidth=2.3*sx;ctx.strokeStyle='#e8d3a7';ctx.fillStyle='#482d1c';
   lines.forEach((line,i)=>{const tx=dx+(x-PACIFIC_RECT[0])*sx,ty=dy+(y-PACIFIC_RECT[1])*sy+(i-(lines.length-1)/2)*size*1.03;ctx.strokeText(line,tx,ty,94*sx);ctx.fillText(line,tx,ty,94*sx);});
 }
 ctx.restore();
}
async function loadAssets(){let all=['board.png','font_atlas.png','hitmask.png','paint_alpha.png','title_splash.png','robin_sherwood.png','norman_castle.png','saxon_castle.png','maiden_swordfight.png','rescue_castle_night.png','rescue_fireplace.png',...Object.values(LADIES).map(l=>l.asset),'the_end.png','tournament_joust.png','tournament_trumpets.png','tournament_field.png','tournament_knight.png','home_castle_under_attack.png','home_castle_fallen.png','stronghold_fallen_message.png','victory_message.png','conquest_complete.jpg','castle_under_construction.webp','revolt_council.webp'];
  all.push('sea_people_scene.webp','sea_people_portrait.webp','stolen_gold.webp','scots_scene.webp','scots_portrait.webp','trial_arena.webp','trial_duel.webp','trial_yield.webp','oneida_scene.webp','union_hall.webp','union_congress.webp','union_articles.webp','treason_dispatch.webp','treason_meeting.webp','rev_battlefield.webp','rev_siege.webp','rev_muster.webp','rev_victory.webp','rev_defeat.webp','rev_fort.webp','discovery_charts.webp','discovery_voyage.webp','viking_warning.webp','viking_landing.webp','viking_chieftain.webp','viking_raven_banner.svg','longbow_invitation.webp','longbow_gathering.webp','longbow_aim.webp','longbow_bullseye.webp','sea_debt_arrival.webp','sea_debt_damage.webp','sea_debt_repair.webp','sea_debt_farewell.webp');
  all.push(...Object.values(CUSTOM_ENGLAND_ART),...KNOWN_WORLD_ART_FILES,NAFANUA_CLUB,NAFANUA_PORTRAIT,LUAU_ARRIVAL,LUAU_FIRE,LUAU_CHIEF,...Object.values(PACIFIC_CHALLENGE_ART),...Object.values(WRATH_ART),...Object.values(PACIFIC_ENDING_ART));
  all.push(...['wilfred','cedric','geoffrey','wolfric','robin','brian','edmund','philip','roger','reginald'].map(p=>'portrait_'+p+'.png'));
  all.push(...['wilfred','cedric','geoffrey','wolfric'].map(p=>'amiga_'+p+'.png'));
  assetMap=await (await fetch(A+'asset_manifest.json?v=conquest-complete-v1')).json();
  await Promise.all(all.map(async f=>{img[f]=await loadImage(f);}));
  img.pacificMap=await new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('Pacific map failed to load'));im.src=PACIFIC_IMAGE;});
  img.pacificMap=cleanPacificMap(img.pacificMap);
  img.pacificParchment=pacificParchment(img.pacificMap);
  img.pacificClanParchment=clanParchment();
  const chiefdom=chiefdomArtwork();img.pacificChiefdomLand=chiefdom.land;img.pacificOriginalLand=chiefdom.originalLand;img.pacificChiefdomParchment=chiefdom.art;
  // Use the original landing illustration for both the full-screen scene
  // and a close crop of the foreground warrior and his raised axe.
  img['viking_landing_close']=vikingLandingClose(img['viking_landing.webp']);
  img['viking_warning_close']=vikingWarningClose(img['viking_warning.webp']);
  img['sea_debt_ship_close']=seaDebtCrop(img['sea_debt_damage.webp'],.54,.045,.46,.53);
  img['sea_debt_man_close']=seaDebtCrop(img['sea_debt_damage.webp'],.23,.17,.30,.34);
  img['sea_debt_woman_close']=seaDebtCrop(img['sea_debt_farewell.webp'],.58,.075,.42,.48);
  // Missing historical portrait assets must never prevent other campaigns from opening.
  await Promise.all([...WORLD_ASSETS,...ENGLAND_ASSETS,...USA_ASSETS,...PACIFIC_ASSETS].map(async f=>{try{img[f]=await loadImage(f);}catch(_){}}));
  // Optional hero art: an unavailable pilot asset must not block startup or other campaigns.
  await Promise.all([PACIFIC_UNION_BACKGROUND,...Object.values(PACIFIC_UNION_HEROES).map(h=>h.sprite)].map(async f=>{try{img[f]=await loadImage(f);}catch(_){}}));
  await Promise.all([PACIFIC_COUNCIL_BACKGROUND,...Object.values(PACIFIC_COUNCIL_HEROES).map(h=>h.sprite)].map(async f=>{try{img[f]=await loadImage(f);}catch(_){}}));
  fontMetrics=await (await fetch(A+'font_metrics.json')).json();atlas=img['font_atlas.png'];hit=img['hitmask.png'];paint=img['paint_alpha.png'];
  const temp=document.createElement('canvas');temp.width=W;temp.height=H;let ctx=temp.getContext('2d',{willReadFrequently:true});ctx.drawImage(img['board.png'],0,0);baseData=ctx.getImageData(0,0,W,H);ctx.clearRect(0,0,W,H);ctx.drawImage(hit,0,0);hitData=ctx.getImageData(0,0,W,H);ctx.clearRect(0,0,W,H);ctx.drawImage(paint,0,0);paintData=ctx.getImageData(0,0,W,H);englandSelectionMask=buildEnglandSelectionMask(hitData.data);buildHomeCastleSprites();}
const glyphCache=new Map();function glyph(style,ch,ink){let source=style==='report'?'small':style,metric=fontMetrics[source];
 // The original atlas lacks a double quote. Combine two matching apostrophes
 // for the new audience screen, leaving every other campaign untouched.
 if(ch==='"'&&mode==='scene'&&['world_forest_audience','sea_people_audience','scots_audience','oneida_audience'].includes(scene)&&!metric.glyphs[ch]){
   const a=glyph(style,"'",ink),key=source+'/forest-quote/'+ink;
   if(!glyphCache.has(key)){
     const cv=document.createElement('canvas');cv.width=a.canvas.width+a.adv;cv.height=a.canvas.height;
     const ctx=cv.getContext('2d');ctx.drawImage(a.canvas,0,0);ctx.drawImage(a.canvas,a.adv,0);glyphCache.set(key,cv);
   }
   return {canvas:glyphCache.get(key),adv:a.adv*2};
 }
 // The atlas predates Ataï: construct ï with the matching pixel-font i and two dots.
 if(ch==='ï'&&!metric.glyphs[ch]){
   const base=glyph(style,'i',ink),key=source+'/diaeresis/'+ink;
   if(!glyphCache.has(key)){
     const cv=document.createElement('canvas');cv.width=base.canvas.width;cv.height=base.canvas.height;
     const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(base.canvas,0,0);
     const w=cv.width,h=cv.height,data=ctx.getImageData(0,0,w,h).data;
     const occupied=y=>{for(let x=0;x<w;x++)if(data[(y*w+x)*4+3])return true;return false;};
     let y0=0;while(y0<h&&!occupied(y0))y0++;
     let y1=y0;while(y1<h&&occupied(y1))y1++;
     let stem=y1;while(stem<h&&!occupied(stem))stem++;
     if(y0<y1&&y1<stem&&stem<h){
       let x0=w,x1=0;for(let y=y0;y<y1;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]){x0=Math.min(x0,x);x1=Math.max(x1,x+1);}
       const dotW=x1-x0,dotH=y1-y0;
       if(dotW>0){const gap=Math.max(1,Math.round(dotW*.6)),left=Math.max(0,Math.round((x0+x1-2*dotW-gap)/2));ctx.clearRect(0,y0,w,dotH);ctx.drawImage(base.canvas,x0,y0,dotW,dotH,left,y0,dotW,dotH);ctx.drawImage(base.canvas,x0,y0,dotW,dotH,left+dotW+gap,y0,dotW,dotH);}
     }
     glyphCache.set(key,cv);
   }
   return {canvas:glyphCache.get(key),adv:base.adv};
 }
 let g=metric.glyphs[ch]||metric.glyphs[' '];let [sx,sy,adv]=g,[tw,th]=metric.tile,key=`${source}/${ch}/${ink}`;if(!glyphCache.has(key)){
  let canvas=document.createElement('canvas');canvas.width=tw;canvas.height=th;let x=canvas.getContext('2d',{willReadFrequently:true});x.drawImage(atlas,sx,sy,tw,th,0,0,tw,th);let data=x.getImageData(0,0,tw,th);let rgb=(ink.match(/[a-f\d]{2}/gi)||[]).map(v=>parseInt(v,16));if(rgb.length!==3)rgb=[67,32,24];for(let i=0;i<data.data.length;i+=4){let alpha=data.data[i];data.data[i]=rgb[0];data.data[i+1]=rgb[1];data.data[i+2]=rgb[2];data.data[i+3]=alpha;}x.putImageData(data,0,0);glyphCache.set(key,canvas);
}return {canvas:glyphCache.get(key),adv:style==='report'?Math.round(adv*.93):adv};}
function width(text,style='body'){return [...displayCopy(text)].reduce((n,ch)=>n+glyph(style,ch,INK).adv,0);}
function text(str,x,y,style='body',ink=INK,align='left'){ink=uiColor(ink);str=displayCopy(str);let off=align==='center'?width(str,style)/2:align==='right'?width(str,style):0;for(let ch of str){let g=glyph(style,ch,ink);if(ch!==' ')c.drawImage(g.canvas,Math.round(x-off),Math.round(y));off-=g.adv;}}
function fit(str,x,y,style='small',max=660){let s=displayCopy(str);while(width(s,style)>max&&s.length>8)s=s.slice(0,-5)+'...';text(s,x,y,style,INK,'center');}
function wrap(str,style='body',max=610){let lines=[],current='';for(let word of displayCopy(str).split(' ')){let candidate=(current+' '+word).trim();if(width(candidate,style)>max&&current){lines.push(current);current=word;}else current=candidate;}if(current)lines.push(current);return lines;}
function lines(items,start=1250,step=72,style='body'){let y=start;for(let line of items){let fragments=wrap(line,style,615);for(let frag of fragments){text(frag,W/2,y,style,LIGHT,'center');y+=step;} } }
// Fit text to explicit width and height, preserving the layout of controls.
function boundedLine(value,x,y,style,maxWidth,maxHeight,ink=LIGHT,align='center'){
 const tile=fontMetrics[style==='report'?'small':style].tile[1];
 const scale=Math.min(1,maxWidth/Math.max(1,width(value,style)),maxHeight/tile);
 c.save();c.translate(x,y+(maxHeight-tile*scale)/2);c.scale(scale,scale);text(value,0,0,style,ink,align);c.restore();
}
function boundedLines(items,x,top,bottom,maxWidth,style='small',gap=4,ink=LIGHT){
 const tile=fontMetrics[style==='report'?'small':style].tile[1],height=bottom-top;
 if(!items.length||height<=0)return;
 let best;
 for(let pct=100;pct>=1;pct--){
   const scale=pct/100,rows=items.flatMap(item=>wrap(item,style,maxWidth/scale));
   const widest=Math.max(1,...rows.map(row=>width(row,style))),block=rows.length*tile*scale+Math.max(0,rows.length-1)*gap;
   if(block<=height&&widest*scale<=maxWidth){best={scale,rows,block};break;}
 }
 if(!best){const rows=items.map(String);const scale=Math.min(maxWidth/Math.max(1,...rows.map(row=>width(row,style))),height/(rows.length*tile));best={scale,rows,block:rows.length*tile*scale};gap=0;}
 let y=top+(height-best.block)/2;
 for(const row of best.rows){c.save();c.translate(x,y);c.scale(best.scale,best.scale);text(row,0,0,style,ink,'center');c.restore();y+=tile*best.scale+gap;}
}
function aidStatus(){
 const p=state.lords[state.human];
 if(isPacific()&&state.pacific_challenge?.weapon_stolen)return 'Nafanua has forsaken thee';
 if(isPacific())return 'Blessings remaining: '+p.robin_uses_remaining+(state.robin_pending?' - Blessed':'');
 const name=state.world?HISTORICAL_ROSTER[benefactor()].short:'Robin';
 return name+': '+p.robin_uses_remaining+' uses left'+(state.robin_pending?' - Aid pledged':'');
}
function rule(y){c.strokeStyle=uiColor('#a46a38');c.lineWidth=2;c.beginPath();c.moveTo(117,y);c.lineTo(735,y);c.stroke();c.fillStyle=uiColor('#8b4f26');c.beginPath();c.moveTo(426,y-8);c.lineTo(435,y);c.lineTo(426,y+8);c.lineTo(418,y);c.fill();}
function buttonFrame(rect,active=false,enabled=true,pressed=false,monochrome=false){
  const [x,y,x2,y2]=rect;
  c.fillStyle=monochrome?(!enabled?'#aaaaaa':pressed?'#181818':active?'#2b2b2b':'#242424'):(!enabled?uiColor('#c6a77c'):pressed?uiColor('#b88b56'):active?uiColor('#c19562'):uiColor('#d3ab73'));c.fillRect(x,y,x2-x,y2-y);
  c.lineWidth=4;c.strokeStyle=monochrome?(enabled?'#0c0c0c':'#777777'):(enabled?uiColor('#582c18'):uiColor('#a98b65'));c.strokeRect(x+1,y+1,x2-x-2,y2-y-2);
  c.lineWidth=3;c.strokeStyle=monochrome?(!enabled?'#c4c4c4':pressed?'#141414':'#3b3b3b'):(!enabled?uiColor('#d6b98c'):pressed?uiColor('#80512d'):uiColor('#efcc99'));
  c.beginPath();c.moveTo(x+7,y2-7);c.lineTo(x+7,y+7);c.lineTo(x2-7,y+7);c.stroke();
  c.strokeStyle=monochrome?(!enabled?'#888888':pressed?'#3b3b3b':'#141414'):(!enabled?uiColor('#b39770'):pressed?uiColor('#efcc99'):uiColor('#80512d'));
  c.beginPath();c.moveTo(x+7,y2-7);c.lineTo(x2-7,y2-7);c.lineTo(x2-7,y+7);c.stroke();
}
function button(key,label,rect,style='body',active=false,monochrome=false,enabled=true){
  if(enabled)buttons.push({key,rect});
  const [x,y,x2,y2]=rect,pressed=enabled&&pressedKey===key;
  // Disabled buttons keep the parchment palette and fade into the board.
  // They are still excluded from the hit targets above.
  c.save();
  if(!enabled)c.globalAlpha*=0.5;
  buttonFrame(rect,enabled&&active,true,pressed,monochrome);
  boundedLine(label,(x+x2)/2+(pressed?2:0),y+5+(pressed?4:0),style,x2-x-24,y2-y-14,monochrome?'#858585':INK);
  c.restore();
}
function header(title,sub=null){if(mapInfo){profileFit(title,426,1013,'title',710);if(sub)profileFit(sub,426,1091,'small',710,LIGHT);}else{text(title,426,1013,'title',INK,'center');if(sub)text(sub,426,1091,'small',LIGHT,'center');}rule(1154);}
function status(){if(visualStatus!==null)return visualStatus;let p=state.lords[state.human];return `${MONTH[state.month-1]} ${yearLabel(state.year)}     Gold ${p.treasury}     Income ${state.income(state.human)}`;}
// Random kingdoms use the original England portrait conventions.
const classicPortraitCampaign=()=>options.map==='england'||options.map==='random';
function originalSaxonPortrait(l){return (classicPortraitCampaign()||isSixSetup())&&SAXONS.includes(l);}
function hideClassicPortrait(l){return classicPortraitCampaign()&&(l==='Robin Hood'||NORMANS.includes(l));}
function drawAmigaPortrait(im,x,y,w,h){
  const ratio=Math.min(w/im.width,h/im.height),dw=im.width*ratio,dh=im.height*ratio;
  c.save();c.fillStyle='#debd9c';c.fillRect(x,y,w,h);c.imageSmoothingEnabled=false;
  c.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);c.restore();
}
function portraitPath(l){
  if(originalSaxonPortrait(l))return img['amiga_'+SHORT[l].toLowerCase()+'.png'];
  if(l==='Robin Hood'&&state?.world)l=state.world.benefactor;
  if(HISTORICAL_ROSTER[l]){
    const asset=l===ARNOLD&&state?.world?.kind==='united-states'&&state.lords[l]?.faction==='Norman'?ARNOLD_LOYALIST_ASSET:SAXONS.includes(l)&&!originalSaxonPortrait(l)?'portrait_'+SHORT[l].toLowerCase()+'.png':HISTORICAL_ROSTER[l].asset;if(img[asset])return img[asset];
    const key='fallback:'+l;if(!img[key]){const p=document.createElement('canvas');p.width=300;p.height=400;const ctx=p.getContext('2d');ctx.fillStyle='#302722';ctx.fillRect(0,0,300,400);ctx.fillStyle='#947349';ctx.beginPath();ctx.arc(150,105,57,0,2*Math.PI);ctx.fill();ctx.beginPath();ctx.ellipse(150,275,115,112,0,2*Math.PI);ctx.fill();ctx.fillStyle='#e4bb81';ctx.font='bold 22px Georgia';ctx.textAlign='center';ctx.fillText(HISTORICAL_ROSTER[l].short,150,370,280);img[key]=p;}return img[key];
  }
  // Story characters have dedicated artwork; never silently substitute Robin.
  if(Object.hasOwn(LADIES,l))return img[LADIES[l].asset];
  if(l==='Robin Hood')return img['portrait_robin.png'];
  const key=SHORT[l]?.toLowerCase();
  if(!key||!img['portrait_'+key+'.png'])throw new Error('Portrait artwork not found for '+l);
  return img['portrait_'+key+'.png'];
}
// Orders-only crops: preserve the original full portraits for every other screen.
const LADY_HEADSHOT_CROPS=Object.freeze({
  'Lady Anne':{cx:.505,top:.045,height:.60},
  'Lady Katherine':{cx:.515,top:.045,height:.60},
  'Lady Rebecca':{cx:.50,top:.065,height:.59},
  'Lady Rosalind':{cx:.50,top:.065,height:.59}
});
function ladyHeadshotRect(l,im,w,h){
  const crop=LADY_HEADSHOT_CROPS[l],aspect=w/h;
  const sh=Math.min(im.height*crop.height,im.width/aspect),sw=sh*aspect;
  return [Math.max(0,Math.min(im.width-sw,im.width*crop.cx-sw/2)),Math.max(0,Math.min(im.height-sh,im.height*crop.top)),sw,sh];
}
function drawPortrait(l,[x,y,x2,y2],caption=true,headshot=false){let im=portraitPath(l);c.fillStyle=uiColor('#754928');c.fillRect(x,y,x2-x,y2-y);c.strokeStyle='#3c2012';c.lineWidth=5;c.strokeRect(x,y,x2-x,y2-y);c.fillStyle='#dfb880';c.fillRect(x+8,y+8,x2-x-16,y2-y-16);let w=x2-x-28,h=y2-y-28;
  // Fit and crop like the Pyto portrait renderer.
  let ratio=Math.max(w/im.width,h/im.height),sw=w/ratio,sh=h/ratio,sx=(im.width-sw)/2,sy=Math.max(0,Math.min(im.height-sh,(im.height-sh)*.24));if(originalSaxonPortrait(l))drawAmigaPortrait(im,x+14,y+12,w,h);else if(mode==='orders'&&isPacific()&&Object.hasOwn(PACIFIC_ROSTER,l)){c.save();c.imageSmoothingEnabled=false;c.drawImage(im,...pacificSetupCrop(l,im,w,h),x+14,y+12,w,h);c.restore();}else if(headshot&&Object.hasOwn(LADY_HEADSHOT_CROPS,l)){c.save();c.imageSmoothingEnabled=false;c.drawImage(im,...ladyHeadshotRect(l,im,w,h),x+14,y+12,w,h);c.restore();}else c.drawImage(im,sx,sy,sw,sh,x+14,y+12,w,h);c.lineWidth=3;c.strokeStyle='#5b301b';c.strokeRect(x+12,y+10,w+4,h+4);if(caption&&l===VIKINGS){boundedLine('Halfdan',(x+x2)/2,y2+5,'small',x2-x+34,32,INK);boundedLine('Ragnarsson',(x+x2)/2,y2+35,'small',x2-x+34,32,INK);}else if(caption){const label=l==='Robin Hood'?benefactor():(Object.hasOwn(LADIES,l)?l:SHORT[l]||HISTORICAL_ROSTER[l]?.short||l);boundedLine(label,(x+x2)/2,y2+5,'small',Math.min(255,x2-x+54),40,INK);}
  if(mode!=='profile'&&state&&(state.lords[l]||l==='Robin Hood'||l===state.world?.benefactor||l===state.lady||Object.hasOwn(LADIES,l)))buttons.push({key:'profile:'+l,rect:[x,y,x2,y2]});
}
// The original parchment contains two different home-castle designs.
// Use the artwork-aware paint mask to lift each silhouette from the board,
// rather than copying its colored territory background.
function extractCastleSprite(rect){
  const [x0,y0,x1,y1]=rect,w=x1-x0,h=y1-y0,n=w*h,solid=new Uint8Array(n),seen=new Uint8Array(n),queue=new Int32Array(n);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const p=((y+y0)*W+x+x0)*4;
    // The surrounding province is paintable; the artwork is not.
    solid[y*w+x]=paintData.data[p]<128?1:0;
  }
  let best=[];
  for(let i=0;i<n;i++){
    if(!solid[i]||seen[i])continue;
    let head=0,tail=1,touchesEdge=false;queue[0]=i;seen[i]=1;
    while(head<tail){
      const j=queue[head++],x=j%w,y=j/w|0;
      if(x===0||y===0||x===w-1||y===h-1)touchesEdge=true;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;
        if(xx<0||xx>=w||yy<0||yy>=h)continue;
        const k=yy*w+xx;if(solid[k]&&!seen[k]){seen[k]=1;queue[tail++]=k;}
      }
    }
    if(!touchesEdge&&tail>best.length)best=Array.from(queue.subarray(0,tail));
  }
  if(best.length<80)return null;
  let l=w,r=0,t=h,b=0;const component=new Uint8Array(n);
  for(const j of best){const x=j%w,y=j/w|0;component[j]=1;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
  const sprite=document.createElement('canvas');sprite.width=r-l+1;sprite.height=b-t+1;
  const ctx=sprite.getContext('2d'),out=ctx.createImageData(sprite.width,sprite.height);
  for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){
    const j=y*w+x;if(!component[j])continue;
    const src=((y+y0)*W+x+x0)*4,dst=((y-t)*sprite.width+x-l)*4;
    out.data[dst]=baseData.data[src];out.data[dst+1]=baseData.data[src+1];out.data[dst+2]=baseData.data[src+2];out.data[dst+3]=255;
  }
  ctx.putImageData(out,0,0);return sprite;
}
function buildHomeCastleSprites(){
  // Nottingham's tall Saxon keep and Cornwall's Norman twin-towered keep.
  // Alternate crops are other instances of the identical source artwork.
  homeCastleSprites.saxon=extractCastleSprite([445,363,503,416])||extractCastleSprite([334,450,390,504]);
  homeCastleSprites.norman=extractCastleSprite([205,771,265,830])||extractCastleSprite([650,462,711,522]);
}
function genericCastle(ctx,x,y){
  ctx.fillStyle=uiColor('#c79a5e');ctx.fillRect(x-13,y-3,26,20);ctx.strokeStyle=uiColor('#22160f');ctx.strokeRect(x-13,y-3,26,20);
  for(let t of [-10,0,10]){ctx.fillStyle=uiColor('#ebc58b');ctx.fillRect(x+t-3,y-9,7,10);}
  ctx.fillStyle=uiColor('#4b2919');ctx.fillRect(x-3,y+7,6,10);
}
function fallbackHomeCastle(ctx,x,y,saxon){
  // Distinct pixel-art silhouettes remain available if a future board asset
  // no longer contains an extractable castle.
  ctx.save();ctx.translate(x,y);ctx.fillStyle=uiColor('#4b2c1c');ctx.fillRect(-17,14,34,3);
  const tower=(tx,ty,w,h)=>{ctx.fillStyle=uiColor('#4b2c1c');ctx.fillRect(tx,ty,w,h);ctx.fillStyle=uiColor('#d7ab72');ctx.fillRect(tx+2,ty+2,w-4,h-3);ctx.fillStyle=uiColor('#f2d5a5');ctx.fillRect(tx+2,ty+2,3,h-3);ctx.fillStyle=uiColor('#805338');ctx.fillRect(tx+w-4,ty+3,2,h-4);ctx.fillStyle=uiColor('#4b2c1c');ctx.fillRect(tx+Math.floor(w/2),ty+6,2,5);};
  if(saxon){tower(-12,-17,12,32);tower(-17,1,8,14);tower(1,-2,13,17);}
  else{tower(-16,-10,10,25);tower(5,-16,11,31);tower(-7,-5,13,20);ctx.fillStyle=uiColor('#4b2c1c');ctx.fillRect(-2,7,5,8);}
  ctx.restore();
}
function drawRevolutionFort(ctx,x,y,home){
 // Small palisade icon with a distinct headquarters silhouette; no faction flag
 // so captured buildings keep their appearance.
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 const p=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h);};
 if(home){
   p(-16,-7,32,21,'#39271c');p(-13,-4,26,15,'#9b7042');
   p(-13,-13,12,12,'#39271c');p(1,-13,12,12,'#39271c');
   p(-11,-11,8,10,'#c9a16a');p(3,-11,8,10,'#c9a16a');
   p(-15,-15,16,4,'#60402b');p(-1,-15,16,4,'#60402b');
   p(-7,-17,4,4,'#49301e');p(5,-17,4,4,'#49301e');
 }else{p(-12,-6,24,20,'#39271c');p(-10,-3,20,14,'#9b7042');}
 const w=home?28:20;
 for(let dx=-w/2;dx<w/2;dx+=4){p(dx,-5,3,15,'#d6ad70');p(dx+1,-8,2,4,'#9b7042');}
 p(-4,3,8,11,'#39271c');p(-2,4,4,10,'#765030');
 p(-w/2-2,12,w+4,3,'#39271c');ctx.restore();
}
// Pacific-only map sprites: small, hard-edged, low-palette pixels, with no island backgrounds.
const PACIFIC_SPRITE_INK='#42291c';
function drawPacificFort(ctx,x,y,home,rival){
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 const p=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h);};
 const ink=PACIFIC_SPRITE_INK,wood=rival?'#a54e35':'#a97640',light=rival?'#d17553':'#d9ab70';
 const roof=(cx,top,half)=>{for(let i=0;i<=half;i+=2){const w=2*i+4;p(cx-w/2,top+i,w,2,ink);if(i>=2)p(cx-w/2+2,top+i,w-4,2,i%4?'#e8b974':'#f2ca8a');}
 p(cx-half-2,top+half+2,half*2+4,3,ink);};
 if(home){
   p(-13,-1,26,16,ink);p(-11,1,22,12,wood);p(-10,1,3,12,light);p(7,1,3,12,light);
   roof(0,-17,14);p(-4,5,8,9,ink);p(-16,14,32,2,ink);
   if(rival){p(-3,-21,6,18,ink);p(-2,-20,4,16,'#bb5940');p(-1,-18,2,2,ink);p(-2,-14,4,2,ink);p(-15,2,4,11,'#a54e35');p(11,2,4,11,'#a54e35');}
   else{p(-2,-20,4,5,ink);p(-1,-19,2,3,'#e8b974');}
 }else{
   p(-9,-3,18,13,ink);p(-7,-1,14,9,wood);roof(0,-14,8);
   p(-15,2,30,13,ink);
   for(let xx=-13;xx<13;xx+=4){p(xx,0,3,13,wood);p(xx,2,2,9,light);}
   p(-3,7,6,8,ink);p(-15,13,30,2,ink);
 }
 ctx.restore();
}
const PACIFIC_CANOE=(()=>{
 const a=Array.from({length:25},()=>Array(32).fill('.'));
 const put=(x,y,v)=>{if(a[y]&&x>=0&&x<32)a[y][x]=v;};
 // Two sails, two staggered hulls, and the cross-deck, drawn on the horse's pixel grid.
 for(const [left,right,top,base] of [[2,15,1,17],[16,25,3,17]]){
   for(let y=top;y<=base;y++){const lo=right-Math.round((right-left)*(y-top)/(base-top));
     for(let x=lo;x<=right;x++)put(x,y,(x===lo||x===right||y===base)?'o':'s');}
   for(let y=base;y<=20;y++)put(right,y,'o');
 }
 for(let x=5;x<=26;x++)put(x,19,'o');
 for(let x=3;x<=29;x++){put(x,21,'o');put(x,22,'s');}
 put(2,20,'o');put(30,19,'o');put(30,20,'s');put(29,21,'s');
 for(let x=5;x<=28;x++)put(x,23,'o');
 for(let x=1;x<=30;x++){put(x,22,'o');if(x>1&&x<30)put(x,23,'s');}
 for(let x=4;x<=28;x++)put(x,24,'o');
 return a.map(r=>r.join(''));
})();
const PACIFIC_UNIT_COLORS={human:['#142853','#164ce0'],ally:['#263e55','#4989c2'],rival:['#552422','#c74338']};
function pacificSide(l){return l===state.human?'human':state.lords[l]?.faction==='Norman'?'rival':'ally';}
function pacificCastlePosition(id){return pacificPoint(pacificLandAnchors?.[id]||mapInfo.castles[id]);}
let pacificLandAnchors=null,pacificLandRaster=null;
// Classify only the original map's land pixels; retain the original outlines, labels and routes.
function getPacificLandRaster(){
 if(pacificLandRaster)return pacificLandRaster;
 const [ox,oy,mw,mh]=PACIFIC_RECT,cv=document.createElement('canvas');cv.width=mw;cv.height=mh;
 const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(pacificLandArt(mapInfo),0,0,mw,mh);
 const raw=ctx.getImageData(0,0,mw,mh).data,ids=new Uint8Array(mw*mh),best={},anchors={};
 for(let y=0;y<mh;y++)for(let x=0;x<mw;x++){
   const j=y*mw+x,k=j*4,r=raw[k],g=raw[k+1],b=raw[k+2];
   if(!(r>110&&r-b>14&&g-b>10))continue;
   const id=mapInfo.cells[Math.floor((y+oy)/4)*mapInfo.w+Math.floor((x+ox)/4)];
   if(!id||!mapInfo.castles[id])continue;
   ids[j]=id;
   const [ax,ay]=mapInfo.castles[id],d=(x+ox-ax)**2+(y+oy-ay)**2;
   // Prefer an interior pixel, rather than an isolated antialiased coastline pixel.
   const interior=x>0&&x<mw-1&&y>0&&y<mh-1&&[-4,4,-mw*4,mw*4].every(delta=>{const z=k+delta;return raw[z]>110&&raw[z]-raw[z+2]>14&&raw[z+1]-raw[z+2]>10;});
   const score=d+(interior?0:36);
   if(best[id]===undefined||score<best[id]){best[id]=score;anchors[id]=[x+ox,y+oy];}
 }
 pacificLandAnchors=anchors;pacificLandRaster={ids,mw,mh};return pacificLandRaster;
}
function drawPacificLand(ctx,palette=mapDisplayColors()){
 const [ox,oy,mw,mh]=PACIFIC_RECT,{ids}=getPacificLandRaster();
 const cv=document.createElement('canvas');cv.width=mw;cv.height=mh;
 const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(pacificArt(mapInfo),0,0,mw,mh);
 const pixels=x.getImageData(0,0,mw,mh),d=pixels.data;
 for(let j=0;j<ids.length;j++){
   const p=state.provinces[ids[j]],rgb=p?.owner&&palette[p.owner];if(!rgb)continue;
   const k=j*4;
   for(let c=0;c<3;c++)d[k+c]=rgb[c];d[k+3]=255;
 }
 x.putImageData(pixels,0,0);ctx.drawImage(cv,ox,oy);
}
function drawMapCastle(ctx,id,x,y,home,scaleFactor=mapIconScale(),revolution=isOneidaMap(mapInfo),iconMap=mapInfo){
 if(scaleFactor!==1){ctx.save();ctx.translate(x,y);ctx.scale(scaleFactor,scaleFactor);drawMapCastle(ctx,id,0,0,home,1,revolution,iconMap);ctx.restore();return;}
 if(revolution){drawRevolutionFort(ctx,x,y,home);return;}
 if(isPacificMap(iconMap)){drawPacificFort(ctx,x,y,home,pacificSide(state.provinces[id].owner)==='rival');return;}
  if(!home){genericCastle(ctx,x,y);return;}
  // Architectural identity follows the original home territory, not its
  // current owner (including Saxon lords who turn Norman on harder settings).
  const saxon=SAXON.includes(id),sprite=homeCastleSprites[saxon?'saxon':'norman'];
  if(!sprite){fallbackHomeCastle(ctx,x,y,saxon);return;}
  const scale=Math.min(34/sprite.width,34/sprite.height),w=Math.round(sprite.width*scale),h=Math.round(sprite.height*scale);
  ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(sprite,Math.round(x-w/2),Math.round(y+1-h/2),w,h);ctx.restore();
}
// 32x25 pixel-art silhouette rendered at 80% of its previous 64x50 size.
const HORSE_B = ["................................","....#..#........................","....#####.......................",".....#####......................","....#######.....................","...##.######....................","..##########....................",".####..######...................",".###...######...................",".......#######.....#####........",".......####################.....",".......#####################....",".......##################.###...",".......##################..##...","........################...##...","........################...##...","........#######....#####...##...",".......###.##.......#####...##..",".......##..##........#####...#..",".......#....#........#..##......","......##....#........#...#......","......##....#.......##...#......","......#....##.......#....##.....","....###...###......##...###.....",".....#.....##......#....##......"];
const artScale=()=>mapInfo?.artScale||1;
// Enlarge only the Pacific gameplay icons, not the island art or other maps.
const mapIconScale=()=>artScale()*(isPacificMap(mapInfo)?4/3:1);
const HORSE_SCALE=1.6,HORSE_HALF_W=26,HORSE_HALF_H=20;
function horse(x,y,isHuman=false,lord=null){
  c.save();c.translate(Math.round(x-25.6*mapIconScale()),Math.round(y-20*mapIconScale()));c.scale(mapIconScale(),mapIconScale());
  const pacific=isPacificMap(mapInfo),rows=pacific?PACIFIC_CANOE:HORSE_B,colors=pacific?PACIFIC_UNIT_COLORS[pacificSide(lord)]:null;
  c.fillStyle=isHuman?'#14110f':'#505050';
  for(let py=0;py<rows.length;py++){
    const row=rows[py];
    for(let px=0;px<row.length;px++)if(row[px]!=='.'){
      if(pacific)c.fillStyle=colors[row[px]==='o'?0:1];
      const x0=Math.round(px*HORSE_SCALE),y0=Math.round(py*HORSE_SCALE);
      c.fillRect(x0,y0,Math.round((px+1)*HORSE_SCALE)-x0,Math.round((py+1)*HORSE_SCALE)-y0);
    }
  }
  c.restore();
}
const cachedCanvas=document.createElement('canvas');cachedCanvas.width=W;cachedCanvas.height=H;let cachedCtx=cachedCanvas.getContext('2d');
function sherwoodCenter(){return mapInfo?.storyKind==='pacific-islands'?mapInfo.sacredRealm:isPacificMap(mapInfo)?pacificPoint(mapInfo.nafanuaCenter||NAFANUA_CENTER):isOneidaMap(mapInfo)?(mapInfo.longhouse||oneidaCenter(mapInfo)):isScotsMap(mapInfo)?(mapInfo.fort||scotsFortCenter(mapInfo)):isSeaMap(mapInfo)?(mapInfo.boat||SEA_BOAT_CENTER):mapInfo?.type==='random'?(mapInfo.forest||[474,330]):[474,330];}
// Small pixel-art sailboat with a wooden hull, cream sails and red pennant.
function drawSeaBoat(ctx,center=SEA_BOAT_CENTER){
  const [x,y]=center;
  const rows=[
    '............m...........',
    '............mrrr........',
    '..........oom...........',
    '.........ocsm...........',
    '........ocssm.o.........',
    '.......ocsssm.oc........',
    '......ocssssm.ocs.......',
    '.....ocsssssm.ocss......',
    '....ocssssssm.ocsss.....',
    '...ocsssssssm.ocssss....',
    '..ocssssssssm.ocsssss...',
    '.ooooooooooom.ooooooo...',
    '............m...........',
    'oo..........m.........oo',
    '.obbbbbbbbbbbbbbbbbbbbo.',
    '..obhbhbhbhbhbhbhbhbo...',
    '....obbbbbbbbbbbbbo.....',
    '......ooooooooooo.......',
    '...www............ww....',
    '.......wwwwwww..........'
  ];
  const palette={m:'#513322',r:'#a54136',o:'#3a2920',c:'#fff0bf',s:'#d7c195',b:'#86512e',h:'#c49352',w:'#b19a76'};
  ctx.save();ctx.translate(Math.round(x)-36,Math.round(y)-30);
  for(let yy=0;yy<rows.length;yy++)for(let xx=0;xx<rows[yy].length;xx++){const color=palette[rows[yy][xx]];if(color){ctx.fillStyle=color;ctx.fillRect(xx*3,yy*3,3,3);}}
  ctx.restore();
}
// Frontier palisade sprite, using the same chunky pixel vocabulary as the boat.
// Bark-covered, barrel-roofed longhouse sprite; no military flag.
function drawOneidaLonghouse(ctx,center){
 const [x,y]=center;
 const rows=[
 '........................',
 '.......ooooooo..........',
 '.....oobbbbbboo.........',
 '....obbhbhbhbbboo.......',
 '...obbhbhbhbhbbbbbo.....',
 '..obbhbhbhbhbhbbbbbo....',
 '.obbhbhbhbhbhbhbbbbbbo..',
 '.obbhbhbhbhbhbhbhbbbbo..',
 '.ooooooooooooooooooooo..',
 '.owhwhwhwhwhwhwhwhwhwo..',
 '.owhwhwhwhwhwhwhwhwhwo..',
 '.owhwhwhwhwhwhwhwooowo..',
 '.owhwhwhwhwhwhwhodddwo..',
 '.owhwhwhwhwhwhwhodddwo..',
 '.ooooooooooooooooooooo..',
 '........................'
 ];
 const palette={o:'#39291e',b:'#99764e',h:'#c5a272',w:'#80603d',d:'#30241b'};
 ctx.save();ctx.translate(Math.round(x)-36,Math.round(y)-24);
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const col=palette[rows[j][i]];if(col){ctx.fillStyle=col;ctx.fillRect(i*3,j*3,3,3);}}
 ctx.restore();
}
function drawScotsFort(ctx,center){
 const [x,y]=center;
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 const p=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h);};
 p(-4,-36,4,39,'#49301d');p(0,-35,28,17,'#28598c');
 // Stepped saltire, rendered in three-pixel blocks.
 for(let j=0;j<6;j++){p(j*4,-35+j*3,5,3,'#f4e5bd');p(23-j*4,-35+j*3,5,3,'#f4e5bd');}
 p(-36,-7,72,34,'#38271c');p(-33,-4,66,28,'#89603a');
 for(let j=0;j<9;j++){
   const px=-36+j*8;
   p(px+2,-13,4,3,'#38271c');p(px,-10,8,17,'#38271c');
   p(px+2,-8,5,31,'#a47140');p(px+3,-5,2,26,'#cf9b59');
 }
 p(-34,18,68,5,'#513522');p(-10,3,20,24,'#38271c');
 p(-7,7,14,17,'#573a25');p(-1,7,2,17,'#b7864c');
 p(-35,24,70,3,'#38271c');
 ctx.restore();
}
function drawSherwood(ctx,center=sherwoodCenter(),scaleFactor=artScale()){ 
  const [fx,fy]=center;
  ctx.save();ctx.translate(Math.round(fx),Math.round(fy));ctx.scale(scaleFactor,scaleFactor);
  const px=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h);};
  px(-45,3,89,9,'#123922');px(-39,12,77,5,'#0c2419');
  for(const [dx,dy] of [[-31,0],[-11,-8],[13,-5],[31,1]]){
    px(dx-3,dy+2,7,21,'#30261a');
    px(dx-17,dy-4,36,14,'#102b1c');
    px(dx-13,dy-13,27,15,'#145032');
    px(dx-7,dy-20,15,14,'#236b41');
    px(dx-13,dy-6,9,6,'#1a623d');
    px(dx+5,dy-11,7,5,'#2b7547');
  }
  ctx.restore();
}
// Only the rendered map palette alternates. Engine allegiance and colors remain final.
function mapDisplayColors(){
  if(vikingFlash?.useOld)return {...state.colors,[VIKINGS]:vikingFlash.oldColor};
  return arnoldFlash?.useOld?{...state.colors,[ARNOLD]:arnoldFlash.oldColor}:state.colors;
}
function coloredBoard(){const palette=mapDisplayColors();let owners=state.ids.map(id=>state.provinces[id].owner),castleIds=state.ids.filter(id=>state.provinces[id].secondary_castle),key=JSON.stringify([owners,castleIds,state.ids.filter(id=>state.provinces[id].home_castle),mapInfo?.seed??null,palette]);if(key===coloredMapKey&&coloredMap)return coloredMap;
  let canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;let x=canvas.getContext('2d');
  if(isPacificMap(mapInfo)){
    x.drawImage(img['board.png'],0,0);x.drawImage(img['board.png'],0,970,W,840,0,104,W,850);
    const [ox,oy,mw,mh]=PACIFIC_RECT;
    // Water uses 60% of its ruler's original color over 40% textured parchment.
    // Islands use that same ruler color at full opacity, preserving the outlines.
    const px=mapInfo.cells,pw=mapInfo.w,ph=mapInfo.h;
    x.save();pacificTransform(x);x.beginPath();x.rect(ox,oy,mw,mh);x.clip();x.globalAlpha=.60;
    for(let yy=0;yy<ph;yy++){
      let xx=0;
      while(xx<pw){const id=px[yy*pw+xx],start=xx++;while(xx<pw&&px[yy*pw+xx]===id)xx++;
        const owner=state.provinces[id]?.owner,cl=owner&&palette[owner];
        if(cl){x.fillStyle=color(cl);x.fillRect(start*4,yy*4,(xx-start)*4,4);}
      }
    }
    x.globalAlpha=1;drawPacificLand(x,palette);x.restore();
    if(mapInfo.pacificRandom||mapInfo.pacificSize==='chiefdom')drawChiefdomLabels(x,mapInfo,PACIFIC_RECT[0],PACIFIC_VIEW_Y,1,PACIFIC_VIEW_H/PACIFIC_RECT[3]);else drawNewGuineaLabel(x,107,pacificY(430));
    for(const id of state.ids){const p=state.provinces[id];if(p.home_castle||p.secondary_castle){const [cx,cy]=pacificCastlePosition(id);drawMapCastle(x,id,cx,cy,p.home_castle);}}
  }else if(mapInfo?.type==='random'){
    x.drawImage(img['board.png'],0,0);
    // Reuse the complete unmarked lower parchment, including its organic edges.
    // Copy the entire width to avoid a visible rectangular patch or seam.
    x.imageSmoothingEnabled=false;
    x.drawImage(img['board.png'],0,970,W,840,0,104,W,850);
    let px=mapInfo.cells,pw=mapInfo.w,ph=mapInfo.h,scale=4;
    for(let yy=0;yy<ph;yy++)for(let xx=0;xx<pw;xx++){let id=px[yy*pw+xx];if(!id)continue;let edge=(xx===0||yy===0||xx===pw-1||yy===ph-1||px[yy*pw+xx-1]!==id||px[yy*pw+xx+1]!==id||px[(yy-1)*pw+xx]!==id||px[(yy+1)*pw+xx]!==id);x.fillStyle=edge?'#20130f':color(palette[state.provinces[id].owner]||[157,119,66]);x.fillRect(xx*scale,yy*scale,scale,scale);}
    for(let id of state.ids){let pr=state.provinces[id];if(pr.home_castle||pr.secondary_castle){let [cx,cy]=mapInfo.castles[id];drawMapCastle(x,id,cx,cy,pr.home_castle);}}
  }else{
    let data=new Uint8ClampedArray(baseData.data);for(let i=0;i<data.length;i+=4){let id=hitData.data[i];if(id===11)id=14;if(!T[id])continue;let owner=state.provinces[id].owner,cl=palette[owner]||[157,119,66],alpha=paintData.data[i]/255;if(alpha<=.001)continue;for(let z=0;z<3;z++)data[i+z]=Math.round(data[i+z]*(1-alpha)+cl[z]*alpha);}x.putImageData(new ImageData(data,W,H),0,0);
    for(let id of castleIds){if(CASTLES.includes(id))continue;let [cx,cy]=CASTLE_POS[id];x.fillStyle='#c69c65';x.strokeStyle='#2a140e';x.fillRect(cx-13,cy-3,26,19);x.strokeRect(cx-13,cy-3,26,19);for(let dx of [-10,0,10])x.fillRect(cx+dx-4,cy-10,8,13);}
  }
  if(isPacificMap(mapInfo)||mapInfo?.storyKind==='pacific-islands'){const [cx,cy]=sherwoodCenter(),im=img[NAFANUA_CLUB],h=62,w=h*im.width/im.height;x.drawImage(im,cx-w/2,cy-h/2,w,h);}else if(isOneidaMap(mapInfo))drawOneidaLonghouse(x,sherwoodCenter());else if(isScotsMap(mapInfo))drawScotsFort(x,sherwoodCenter());else if(isSeaMap(mapInfo))drawSeaBoat(x,mapInfo.boat||SEA_BOAT_CENTER);else drawSherwood(x);
  coloredMapKey=key;coloredMap=canvas;return canvas;
}
// The color-paint mask is artwork-aware; selection needs continuous land.
function originalCastleRect(id){
  const [x,y]=CASTLE_POS[id];
  return [x-29,y-30,x+29,y+30];
}
function buildEnglandSelectionMask(rgba){
  const mask=new Uint8Array(W*H);
  for(let i=0;i<mask.length;i++){
    let id=rgba[i*4];if(id===11)id=14;
    mask[i]=T[id]?id:0;
  }
  // Restore pixels omitted by the castle artwork. Never overwrite another
  // province's existing land pixels, and leave the color-paint mask untouched.
  for(const id of CASTLES){
    const [x1,y1,x2,y2]=originalCastleRect(id);
    for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++){
      const i=y*W+x;if(!mask[i])mask[i]=id;
    }
  }
  // Fill enclosed artwork holes (including any remaining castle or forest
  // cutouts) only when they are bounded by one province, not open water.
  const visited=new Uint8Array(mask.length),queue=new Int32Array(mask.length);
  for(let i=0;i<mask.length;i++){
    if(mask[i]||visited[i])continue;
    let head=0,tail=1,border=0,mixed=false,exterior=false;queue[0]=i;visited[i]=1;
    while(head<tail){
      const q=queue[head++],x=q%W,y=Math.floor(q/W);
      if(x===0||x===W-1||y===0||y===H-1)exterior=true;
      for(const n of [x>0?q-1:-1,x<W-1?q+1:-1,y>0?q-W:-1,y<H-1?q+W:-1]){
        if(n<0)continue;
        if(mask[n]){if(border&&border!==mask[n])mixed=true;else border=mask[n];}
        else if(!visited[n]){visited[n]=1;queue[tail++]=n;}
      }
    }
    if(!exterior&&!mixed&&border)for(let k=0;k<tail;k++)mask[queue[k]]=border;
  }
  return mask;
}
function castleHitAt(x,y){
  if(!state)return 0;
  let closest=0,best=Infinity;
  for(const id of state.ids){
    const pr=state.provinces[id];if(!pr.home_castle&&!pr.secondary_castle)continue;
    const random=mapInfo?.type==='random';
    const [cx,cy]=isPacificMap(mapInfo)?pacificCastlePosition(id):random?mapInfo.castles[id]:CASTLE_POS[id];
    const r=isPacificMap(mapInfo)?pacificFortRect(cx,cy,pr.home_castle):!random&&CASTLES.includes(id)?originalCastleRect(id):[cx-20*artScale(),cy-18*artScale(),cx+20*artScale(),cy+24*artScale()];
    if(x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]){
      const d=(x-cx)**2+(y-cy)**2;if(d<best){best=d;closest=id;}
    }
  }
  return closest;
}
function horseHitAt(x,y){
  // Reverse draw order: the topmost visible horse wins if sprites overlap.
  for(let i=horseHitTargets.length-1;i>=0;i--){
    const h=horseHitTargets[i],s=mapIconScale(),lx=(x-Math.round(h.x-25.6*s))/s,ly=(y-Math.round(h.y-20*s))/s;
    // Pacific sprites use rounded source-pixel edges; use the same edges for taps.
    const pixel=(v,n)=>Array.from({length:n},(_,i)=>i).find(i=>v>=Math.round(i*HORSE_SCALE)&&v<Math.round((i+1)*HORSE_SCALE));
    const px=isPacificMap(mapInfo)?pixel(lx,32):Math.floor(lx/HORSE_SCALE),py=isPacificMap(mapInfo)?pixel(ly,25):Math.floor(ly/HORSE_SCALE);
    if(isPacificMap(mapInfo)?/[os]/.test(PACIFIC_CANOE[py]?.[px]||''):HORSE_B[py]?.[px]==='#')return h.id;
  }
  return 0;
}
function territoryOutline(id){
  const key=(mapInfo?.type==='random'?'r'+mapInfo.seed:'england')+':'+id;
  if(outlineCache.has(key))return outlineCache.get(key);
  const sheet=document.createElement('canvas');sheet.width=W;sheet.height=H;
  const x=sheet.getContext('2d');x.fillStyle='rgba(255,211,80,.98)';
  if(mapInfo?.type==='random'){
    const {cells,w,h}=mapInfo;
    x.save();if(isPacificMap(mapInfo))pacificTransform(x);
    for(let yy=1;yy<h-1;yy++)for(let xx=1;xx<w-1;xx++){
      const i=yy*w+xx;if(cells[i]!==id)continue;const px=xx*4,py=yy*4;
      if(cells[i-1]!==id)x.fillRect(px,py,4,4);
      if(cells[i+1]!==id)x.fillRect(px+2,py,3,4);
      if(cells[i-w]!==id)x.fillRect(px,py,4,3);
      if(cells[i+w]!==id)x.fillRect(px,py+2,4,3);
    }
    x.restore();
  }else{
    const maskAt=(px,py)=>{if(px<0||py<0||px>=W||py>=H)return 0;
      return englandSelectionMask[py*W+px];};
    for(let py=140;py<945;py+=2)for(let px=35;px<817;px+=2){
      if(maskAt(px,py)!==id)continue;
      if(maskAt(px-3,py)!==id||maskAt(px+3,py)!==id||maskAt(px,py-3)!==id||maskAt(px,py+3)!==id)x.fillRect(px,py,3,3);
    }
  }
  outlineCache.set(key,sheet);return sheet;
}
function horseOffsets(n){
  if(n<=1)return [[0,0]];
  if(n===2)return [[-23,-12],[23,12]];
  if(n===3)return [[-24,-16],[24,-16],[0,19]];
  return Array.from({length:n},(_,i)=>[(i%3-1)*30,(Math.floor(i/3)-.5)*28]);
}
function horseRect(x,y){const s=mapIconScale();return [x-HORSE_HALF_W*s,y-HORSE_HALF_H*s,x+HORSE_HALF_W*s,y+HORSE_HALF_H*s];}
function pacificFortRect(x,y,home){const s=mapIconScale();return home?[x-17*s,y-22*s,x+17*s,y+17*s]:[x-16*s,y-15*s,x+16*s,y+16*s];}
function overlap(a,b){return Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));}
function castleExclusionRects(){
  return state.ids.filter(id=>state.provinces[id].home_castle||state.provinces[id].secondary_castle).map(id=>{
    const [x,y]=isPacificMap(mapInfo)?pacificCastlePosition(id):mapInfo?.type==='random'?mapInfo.castles[id]:CASTLE_POS[id];
    if(isPacificMap(mapInfo))return pacificFortRect(x,y,state.provinces[id].home_castle);
    if(mapInfo?.type==='random'){const s=artScale();return state.provinces[id].home_castle?[x-18*s,y-18*s,x+18*s,y+20*s]:[x-16*s,y-12*s,x+16*s,y+20*s];}
    if(CASTLES.includes(id))return originalCastleRect(id);
    return [x-20,y-18,x+20,y+24];
  });
}
function placeHorse(id,pt,offset,castles,placed){
  const [ax,ay]=pt,[dx,dy]=offset,tx=ax+dx,ty=ay+dy;
  const [fx,fy]=sherwoodCenter(),forest=(isPacificMap(mapInfo)||mapInfo?.storyKind==='pacific-islands')?[fx-NAFANUA_HALF_W,fy-NAFANUA_HALF_H,fx+NAFANUA_HALF_W,fy+NAFANUA_HALF_H]:isOneidaMap(mapInfo)?[fx-ONEIDA_HALF_W-4,fy-ONEIDA_HALF_H-4,fx+ONEIDA_HALF_W+4,fy+ONEIDA_HALF_H+4]:isScotsMap(mapInfo)?[fx-SCOTS_FORT_HALF_W,fy-SCOTS_FORT_TOP,fx+SCOTS_FORT_HALF_W,fy+SCOTS_FORT_BOTTOM]:[fx-47*artScale(),fy-30*artScale(),fx+47*artScale(),fy+25*artScale()];
  let best=null;
  const consider=(x,y)=>{
    const box=horseRect(x,y);
    if(box[0]<40||box[2]>812||box[1]<140||box[3]>930||castles.some(b=>overlap(box,b))||((isPacificMap(mapInfo)||mapInfo?.identityId==='six-realms'||isScotsMap(mapInfo)||isOneidaMap(mapInfo))&&overlap(box,forest)))return;
    const center=provinceAt(x,y)===id;
    const samples=[[-20,-15],[20,-15],[-20,15],[20,15],[-20,0],[20,0],[0,-15],[0,15]];
    const outside=samples.reduce((n,[sx,sy])=>n+(provinceAt(x+sx*mapIconScale(),y+sy*mapIconScale())!==id),0);
    const horseOverlap=placed.reduce((n,b)=>n+overlap(box,b),0);
    const score=(center?0:25000)+outside*220+horseOverlap*6+overlap(box,forest)*3+Math.hypot(x-tx,y-ty)*5+Math.hypot(x-ax,y-ay)*2;
    if(!best||score<best.score)best={x,y,box,score,center};
  };
  consider(tx,ty);
  for(let oy=-96;oy<=96;oy+=6)for(let ox=-96;ox<=96;ox+=6)consider(ax+ox,ay+oy);
  if(!best||!best.center){
    for(let oy=-156;oy<=156;oy+=6)for(let ox=-156;ox<=156;ox+=6)consider(ax+ox,ay+oy);
  }
  // Never draw a horse over a castle, even on an unusually narrow random map.
  if(!best)for(let y=166;y<=900;y+=12)for(let x=70;x<=780;x+=12)consider(x,y);
  return best;
}
function captureVisualState(){
  return {owners:Object.fromEntries(state.ids.map(id=>[id,state.provinces[id].owner])),
    castles:Object.fromEntries(state.ids.map(id=>[id,{home_castle:state.provinces[id].home_castle,secondary_castle:state.provinces[id].secondary_castle}])),
    horses:Object.fromEntries(Object.entries(state.lords).map(([n,p])=>[n,p.campaign_province])),
    alive:Object.fromEntries(Object.entries(state.lords).map(([n,p])=>[n,p.alive]))};
}
function holdVisualState(snapshot){
  visualDossiers=snapshot.dossiers||null;visualStatus=snapshot.status||null;
  visualOwners=snapshot.owners;visualCastles=snapshot.castles;visualHorsePos=snapshot.horses;visualAlive=snapshot.alive;coloredMapKey='';
}
function clearVisualState(){
  visualDossiers=null;visualStatus=null;
  visualOwners=null;visualCastles=null;visualHorsePos=null;visualAlive=null;coloredMapKey='';
}
function drawTerritoryLabels(blocked){
  if(mode!=='read'||!mapInfo?.territoryNames||isPacificMap(mapInfo))return;
  const m=mapInfo,scale=artScale(),[fx,fy]=sherwoodCenter();
  const avoid=[...blocked,isOneidaMap(m)?[fx-ONEIDA_HALF_W-4,fy-ONEIDA_HALF_H-4,fx+ONEIDA_HALF_W+4,fy+ONEIDA_HALF_H+4]:isScotsMap(m)?[fx-SCOTS_FORT_HALF_W,fy-SCOTS_FORT_TOP,fx+SCOTS_FORT_HALF_W,fy+SCOTS_FORT_BOTTOM]:[fx-48*scale,fy-32*scale,fx+48*scale,fy+26*scale]];
  // Each row's candidate must fit inside the province, with room above and below.
  c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  for(const id of state.ids){
    const place=m.territoryNames[id];if(!place)continue;
    const label=place.label,px=m.territoryCount===40?20:25;
    c.font='bold '+px+'px Georgia, serif';const tw=c.measureText(label).width+8,th=px+4;
    const anchor=m.horses[id]||m.castles[id];let best=null;
    for(let y=36;y<m.h-4;y+=2)for(let x=4;x<m.w-4;x+=2){
      if(m.cells[y*m.w+x]!==id)continue;
      const cx=x*4+2,cy=y*4+2,box=[cx-tw/2,cy-th/2,cx+tw/2,cy+th/2];
      if(avoid.some(b=>overlap(box,b)))continue;
      let fits=true;
      for(let yy=Math.floor(box[1]/4);yy<=Math.floor(box[3]/4)&&fits;yy++)
        for(let xx=Math.floor(box[0]/4);xx<=Math.floor(box[2]/4);xx++)
          if(xx<0||xx>=m.w||yy<0||yy>=m.h||m.cells[yy*m.w+xx]!==id){fits=false;break;}
      if(!fits)continue;
      const score=Math.hypot(cx-anchor[0],cy-anchor[1]);
      if(!best||score<best.score)best={cx,cy,box,score};
    }
    if(best){avoid.push(best.box);c.strokeStyle='#302017';c.lineWidth=4;c.strokeText(label,best.cx,best.cy);c.fillStyle='#fff1c9';c.fillText(label,best.cx,best.cy);}
  }
  c.restore();
}
// Keep the passage outside the cached map, so its reveal only draws an overlay.
function drawAtlanticPassage(){
  if(!isSeaPeople()||!state.new_world_discovered)return;
  const route=state.world.atlantic;if(!route)return;
  const [[ax,ay],[bx,by]]=route.points,dx=bx-ax,dy=by-ay;
  const length=Math.hypot(dx,dy),dots=Math.max(5,Math.round(length/12)-1);
  const progress=atlanticReveal?atlanticReveal.progress:1;
  c.save();
  // Contrast against the parchment, with a fine pale halo around each dot.
  for(let i=1;i<=Math.floor(dots*progress);i++){
    const t=i/(dots+1),x=ax+dx*t,y=ay+dy*t;
    c.beginPath();c.arc(x,y,atlanticReveal?.pulse?5:3.4,0,Math.PI*2);
    c.fillStyle='#52321d';c.strokeStyle='#f6d99e';c.lineWidth=1.8;c.fill();c.stroke();
  }
  if(atlanticReveal?.highlight){
    for(const id of route.ids)c.drawImage(territoryOutline(id),0,0);
  }
  c.restore();
}
// Small square-sailed Norse longship, distinct from the Sea People.
function drawVikingBoat(ctx,center){
  const [x,y]=center;
  const rows=[
    '...........m............',
    '...........mrr..........',
    '....ooooooooooooooo.....',
    '....ocrrccrrccrrcco.....',
    '....ocrrccrrccrrcco.....',
    '....ocrrccrrccrrcco.....',
    '....ocrrccrrccrrcco.....',
    '....ocrrccrrccrrcco.....',
    '....ooooooooooooooo.....',
    '...o.......m........oo..',
    '..ob.......m.......obb..',
    '..ob.......m......oboo..',
    '...obbbbbbbbbbbbbbo.....',
    '....obshshshshshbo......',
    '.....obbbbbbbbbo........',
    '.......ooooooo..........',
    '....ww.........www......',
    '........wwwwww..........'
  ];
  const palette={m:'#503322',r:'#9b352d',o:'#35251b',c:'#e8d8ab',b:'#926033',s:'#c49c54',h:'#62382a',w:'#9c8663'};
  ctx.save();ctx.translate(Math.round(x)-24,Math.round(y)-18);
  for(let yy=0;yy<rows.length;yy++)for(let xx=0;xx<rows[yy].length;xx++){
    const fill=palette[rows[yy][xx]];if(fill){ctx.fillStyle=fill;ctx.fillRect(xx*2,yy*2,2,2);}
  }
  ctx.restore();
}
// Keep the pulse separate from the expensive canvas map redraw. The DOM
// overlay is decorative, follows the actually placed canoe, and ignores taps.
const warbandPulse=document.createElement('div');
warbandPulse.className='warband-pulse';warbandPulse.hidden=true;
warbandPulse.setAttribute('aria-hidden','true');gameCanvas.after(warbandPulse);
let warbandPulsePoint=null;
const WARBAND_TURN_MODES=new Set(['orders','read','conquest','army','castle_pick','transfer','move','battle','passage','history','accounts','pacific_challenge_offer','tournament_offer','luau_result']);
function warbandPulseActive(){
 return Boolean(isPacificMap(mapInfo)&&state&&!state.outcome&&state.lords[state.human]?.alive&&!aiRunning&&!flashId&&!wrathFlashing&&!visualOwners&&
   (WARBAND_TURN_MODES.has(mode)||(mode==='notice'&&WARBAND_TURN_MODES.has(backMode))));
}
function syncWarbandPulse(){
 if(!warbandPulsePoint||!warbandPulseActive()){warbandPulse.hidden=true;return;}
 const [x,y]=warbandPulsePoint,r=gameCanvas.getBoundingClientRect();
 // CSS border is present on desktop, but not on mobile.
 const sx=gameCanvas.clientWidth/W,sy=gameCanvas.clientHeight/H;
 const diameter=76*mapIconScale()*Math.min(sx,sy);
 warbandPulse.style.left=(r.left+gameCanvas.clientLeft+x*sx)+'px';
 warbandPulse.style.top=(r.top+gameCanvas.clientTop+y*sy)+'px';
 warbandPulse.style.width=warbandPulse.style.height=diameter+'px';
 warbandPulse.style.borderWidth=Math.max(1.5,4*Math.min(sx,sy))+'px';
 warbandPulse.hidden=false;
}
window.addEventListener('resize',syncWarbandPulse);
window.addEventListener('scroll',syncWarbandPulse,{passive:true});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(syncWarbandPulse).observe(gameCanvas);
function renderMap(){
  horseHitTargets=[];if(!state){c.drawImage(img['board.png'],0,0);return;}
  const hold=visualOwners?captureVisualState():null;
  if(hold)for(const id of state.ids)Object.assign(state.provinces[id],visualCastles[id],{owner:visualOwners[id]});
  try{
    if(hold)coloredMapKey='';
    c.drawImage(coloredBoard(),0,0);
    drawAtlanticPassage();
    if(isScotsMap(mapInfo)&&state.viking_spawned&&state.viking_boat)drawVikingBoat(c,state.viking_boat);
  const byTerritory=new Map();
  for(const [l,p] of Object.entries(state.lords)){
    if(!(visualAlive?.[l]??p.alive))continue;
    const id=visualHorsePos?.[l]??p.campaign_province;
    let pt=mapInfo?.type==='random'?mapInfo.horses[id]:HORSES[id];
    if(!pt)continue;
    if(isPacificMap(mapInfo))pt=pacificPoint(pt);
    if(!byTerritory.has(id))byTerritory.set(id,[]);
    byTerritory.get(id).push({l,pt});
  }
  const castleRects=castleExclusionRects(),placed=[];
  for(const [id,group] of byTerritory){
    const spreads=horseOffsets(group.length);
    group.forEach(({l,pt},i)=>{
      const p=placeHorse(id,pt,spreads[i],castleRects,placed);
      if(p){placed.push(p.box);horseHitTargets.push({id,x:p.x,y:p.y});horse(p.x,p.y,l===state.human,l);if(l===state.human&&isPacificMap(mapInfo))warbandPulsePoint=[p.x,p.y];}
    });
  }
  const boatRect=isScotsMap(mapInfo)&&state.viking_spawned&&state.viking_boat?[state.viking_boat[0]-26,state.viking_boat[1]-20,state.viking_boat[0]+26,state.viking_boat[1]+20]:null;
  drawTerritoryLabels([...castleRects,...placed,...(boatRect?[boatRect]:[])]);
  if(selected>0&&['read','move','castle_pick','battle','passage','random_event'].includes(mode))c.drawImage(territoryOutline(selected),0,0);
  if(flashVisible&&flashId)c.drawImage(territoryOutline(flashId),0,0);
  if(wrathFlashing&&wrathFlashVisible&&wrathPlan)for(const id of new Set([...wrathPlan.lost,...(wrathPlan.restored?[wrathPlan.restored.province]:[])]))c.drawImage(territoryOutline(id),0,0);
  }finally{
    if(hold){for(const id of state.ids)Object.assign(state.provinces[id],hold.castles[id],{owner:hold.owners[id]});coloredMapKey='';}
  }
}
function getPacificUnionHero(file,human,images){
  if(file!==PACIFIC_CHALLENGE_ART.union||!Object.hasOwn(PACIFIC_UNION_HEROES,human))return null;
  const hero=PACIFIC_UNION_HEROES[human];
  return images[PACIFIC_UNION_BACKGROUND]&&images[hero.sprite]?hero:null;
}
function drawPacificUnionHero(ctx,hero,images,y){
  ctx.drawImage(images[PACIFIC_UNION_BACKGROUND],0,y,852,480);
  const w=hero.width*hero.scale,h=hero.height*hero.scale;
  const x=Math.round(hero.centerX+hero.offsetX-w/2),feet=hero.feetY+hero.offsetY;
  ctx.save();
  ctx.translate(hero.shadowX+hero.offsetX,y+feet-1);
  ctx.scale(hero.shadowWidth*hero.scale/2,8*hero.scale);
  const shadow=ctx.createRadialGradient(0,0,0,0,0,1);
  shadow.addColorStop(0,'rgba(48,19,8,0.52)');
  shadow.addColorStop(1,'rgba(48,19,8,0)');
  ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);ctx.restore();
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(images[hero.sprite],x,y+feet-h,w,h);
}
function getPacificCouncilHero(file,human,images){
  if(file!==PACIFIC_ENDING_ART.council||!Object.hasOwn(PACIFIC_COUNCIL_HEROES,human))return null;
  const hero=PACIFIC_COUNCIL_HEROES[human];
  return images[PACIFIC_COUNCIL_BACKGROUND]&&images[hero.sprite]?hero:null;
}
function drawPacificCouncilHero(ctx,hero,images,y){
  ctx.drawImage(images[PACIFIC_COUNCIL_BACKGROUND],0,y,852,480);
  const w=hero.width*hero.scale,h=hero.height*hero.scale;
  const x=hero.x+hero.offsetX,feet=hero.feetY+hero.offsetY;
  ctx.save();
  ctx.translate(hero.shadowX+hero.offsetX,y+feet-1);
  ctx.scale(hero.shadowWidth/2,5);
  const shade=ctx.createRadialGradient(0,0,0,0,0,1);
  shade.addColorStop(0,'rgba(35,17,8,0.45)');shade.addColorStop(1,'rgba(35,17,8,0)');
  ctx.fillStyle=shade;ctx.fillRect(-1,-1,2,2);ctx.restore();
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(images[hero.sprite],x,y+feet-h,w,h);ctx.restore();
}
function drawPacificChallengeScene(file){
  c.fillStyle='#000';c.fillRect(0,0,W,H);
  const hero=getPacificUnionHero(file,state?.human,img),councilHero=getPacificCouncilHero(file,state?.human,img),im=img[file],w=W,h=hero||councilHero?480:w*im.height/im.width,y=Math.round((H-h-240)/2);
  c.save();c.imageSmoothingEnabled=false;if(hero)drawPacificUnionHero(c,hero,img,y);else if(councilHero)drawPacificCouncilHero(c,councilHero,img,y);else c.drawImage(im,0,y,w,h);c.restore();
  boundedLines([hero?PACIFIC_UNION_CAPTION:PACIFIC_CHALLENGE_CAPTIONS[file]||WRATH_CAPTIONS[file]||pacificEndingCaption(file)],W/2,y+h+40,y+h+250,750,'body',7,'#bdbdbd');
  button('scene_continue','Continue',[165,H-86,687,H-14],'body',false,true);
}
function drawLuauScene(file){
  c.fillStyle='#000';c.fillRect(0,0,W,H);
  const im=img[file],intro=file===LUAU_ARRIVAL,w=W,h=w*im.height/im.width;
  const y=Math.round((H-h-(intro?210:120))/2);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,0,y,w,h);c.restore();
  if(intro)boundedLine('Word spreads across the islands of a grand luau.',W/2,y+h+55,'body',760,106,'#bdbdbd');
  button('scene_continue','Continue',[165,H-86,687,H-14],'body',false,true);
}
function fullScreen(file,overlay=''){c.fillStyle='#000';c.fillRect(0,0,W,H);let im=img[file];let ratio=Math.min(W/im.width,(H-220)/im.height),dw=im.width*ratio,dh=im.height*ratio,dx=(W-dw)/2,dy=(H-dh)/2;c.imageSmoothingEnabled=file==='home_castle_under_attack.png'||file==='home_castle_fallen.png'?false:true;c.drawImage(im,dx,dy,dw,dh);c.imageSmoothingEnabled=true;if(overlay==='The End'){text('The End',192,720,'title','#150a07','center');text('The End',188,716,'title','#edcf87','center');}
  if(overlay==='sea_debt_intro'){
    // A small parchment caption beneath the original full-width painting.
    const x=74,y=dy+dh+55,w=W-148,h=144;
    const g=c.createLinearGradient(x,y,x,y+h);
    g.addColorStop(0,'#eac788');g.addColorStop(.5,'#dfb880');g.addColorStop(1,'#d3ab73');
    c.fillStyle=g;c.fillRect(x,y,w,h);
    c.strokeStyle='#61391f';c.lineWidth=5;c.strokeRect(x,y,w,h);
    c.strokeStyle='#a46a38';c.lineWidth=2;c.strokeRect(x+9,y+9,w-18,h-18);
    drawNoticeText('The Sea People come before thee.',W/2,y+13,y+h-13,w-40);
  }
  // Keep the existing artwork geometry and tap-anywhere navigation.
  // Anchor the button 14px above the bottom, even for tall illustrations.
  const buttonTop=H-86;
  button('scene_continue','Continue',[165,buttonTop,687,buttonTop+72],'body',false,true);
}

// An uploaded drawing is decoded locally. No image data is transmitted.
const mapPicker=document.createElement('input');
mapPicker.type='file';mapPicker.accept='image/*';mapPicker.hidden=true;document.body.appendChild(mapPicker);
function openMapPicker(){mapPicker.value='';mapPicker.click();}
const newMapSeed=()=>Math.floor(Math.random()*4294967296)>>>0;
function readMapImage(file){
 return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{try{resolve(extractLand(im));}catch(e){reject(e);}finally{URL.revokeObjectURL(url);}};
  im.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Could not read this image. Try a PNG or JPEG.'));};
  im.src=url;
 });
}
function extractLand(im){
 const cv=document.createElement('canvas'),ctx=cv.getContext('2d',{willReadFrequently:true});
 const scale=Math.min(1,1100/Math.max(im.naturalWidth,im.naturalHeight));
 cv.width=Math.max(1,Math.round(im.naturalWidth*scale));cv.height=Math.max(1,Math.round(im.naturalHeight*scale));
 ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(im,0,0,cv.width,cv.height);
 const w=cv.width,h=cv.height,data=ctx.getImageData(0,0,w,h).data;
 // Estimate the plain background from small corner patches, robust to a stray mark.
 const samples=[[],[],[]],patch=Math.max(1,Math.min(12,w,h));
 for(const [ox,oy] of [[0,0],[w-patch,0],[0,h-patch],[w-patch,h-patch]])for(let y=oy;y<oy+patch;y++)for(let x=ox;x<ox+patch;x++)for(let ch=0;ch<3;ch++)samples[ch].push(data[(y*w+x)*4+ch]);
 const bg=samples.map(a=>a.sort((a,b)=>a-b)[a.length>>1]);
 const isInk=(d,i)=>Math.max(Math.abs(d[i]-bg[0]),Math.abs(d[i+1]-bg[1]),Math.abs(d[i+2]-bg[2]))>85;
 let x0=w,y0=h,x1=-1,y1=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(isInk(data,(y*w+x)*4)){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
 if(x1-x0<20||y1-y0<20)throw Error('No clear island outline found. Draw a closed line on a plain background.');
 // Fit proportionally in the same 213 x 232 cell grid used by random maps.
 const sw=x1-x0+1,sh=y1-y0+1,factor=Math.min(164/sw,178/sh),tw=Math.max(1,Math.round(sw*factor)),th=Math.max(1,Math.round(sh*factor));
 const pad=6,gw=tw*3+2*pad,gh=th*3+2*pad,tmp=document.createElement('canvas');
 tmp.width=gw;tmp.height=gh;const tx=tmp.getContext('2d',{willReadFrequently:true});
 tx.fillStyle='rgb('+bg.join(',')+')';tx.fillRect(0,0,gw,gh);tx.drawImage(cv,x0,y0,sw,sh,pad,pad,tw*3,th*3);
 const pixels=tx.getImageData(0,0,gw,gh).data,ink=new Uint8Array(gw*gh);
 for(let i=0;i<ink.length;i++)ink[i]=isInk(pixels,4*i)?1:0;
 // A two-pixel morphological closing at 3x resolution bridges tiny line gaps.
 const steps=[-gw,gw,-1,1];
 function morph(a,dilate){const b=new Uint8Array(a.length);for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){let i=y*gw+x,v=a[i];for(const d of steps)v=dilate?v|a[i+d]:v&a[i+d];b[i]=v;}return b;}
 const boundary=morph(morph(morph(morph(ink,true),true),false),false);
 // Label all four-connected non-line areas. The largest enclosed area is land;
 // exterior and other enclosed areas (lakes) remain water.
 const labels=new Int32Array(boundary.length),queue=new Int32Array(boundary.length);
 let label=0,best=0,bestSize=0;
 for(let i=0;i<boundary.length;i++){
  if(boundary[i]||labels[i])continue;
  label++;let head=0,tail=1,exterior=false;queue[0]=i;labels[i]=label;
  while(head<tail){const j=queue[head++],x=j%gw,y=j/gw|0;
   if(x===0||x===gw-1||y===0||y===gh-1)exterior=true;
   for(const d of steps){if((d===-1&&x===0)||(d===1&&x===gw-1))continue;const k=j+d;if(k<0||k>=boundary.length||boundary[k]||labels[k])continue;labels[k]=label;queue[tail++]=k;}
  }
  if(!exterior&&tail>bestSize){best=label;bestSize=tail;}
 }
 if(!best)throw Error('The coastline is open. Close all gaps in the outline and try again.');
 const land=new Uint8Array(213*232),left=Math.floor((213-tw)/2),top=44+Math.floor((178-th)/2);
 for(let y=0;y<th;y++)for(let x=0;x<tw;x++)if(labels[(pad+y*3+1)*gw+pad+x*3+1]===best)land[(top+y)*213+left+x]=1;
 // Drop only detached raster fragments caused by downsampling; large disconnected
 // pieces are rejected so the game never creates unreachable territories.
 const seen=new Uint8Array(land.length),q=new Int32Array(land.length);let largest=[],total=0;
 for(let i=0;i<land.length;i++){if(!land[i]||seen[i])continue;let head=0,tail=1;q[0]=i;seen[i]=1;while(head<tail){const j=q[head++];for(const d of [-213,213,-1,1]){const k=j+d;if(k>=0&&k<land.length&&land[k]&&!seen[k]){seen[k]=1;q[tail++]=k;}}}total+=tail;if(tail>largest.length)largest=Array.from(q.subarray(0,tail));}
 if(total-largest.length>Math.max(20,total*.01))throw Error('The island has disconnected land. Widen its narrow passages.');
 land.fill(0);for(const i of largest)land[i]=1;
 if(largest.length<3000)throw Error('The island is too small or narrow. Draw a wider outline with room for territories.');
 return land;
}
function openRandomPreview(){
 randomDraftSize=options.randomSize;
 generateRandomPreview();
}
function generateRandomPreview(){
 previewKind='random';
 const ticket=++uploadTicket;uploadBusy=true;uploadError='';uploadPreview=null;mode='upload_preview';render();
 setTimeout(()=>{
  if(ticket!==uploadTicket)return;
  try{uploadPreview=randomMap(newMapSeed(),MAP_SIZES[randomDraftSize].count);}
  catch(e){uploadError=e.message;}
  finally{uploadBusy=false;render();}
 },40);
}
function generateUpload(){
 previewKind='upload';
 const ticket=++uploadTicket;uploadBusy=true;uploadError='';uploadPreview=null;mode='upload_preview';render();
 // Yield once so the preview can display the generation message.
 setTimeout(()=>{if(ticket!==uploadTicket)return;try{uploadPreview=uploadedMap(newMapSeed(),uploadLand,MAP_SIZES[uploadSize].count);uploadPreview.identityId=uploadMapId;}catch(e){uploadError=e.message;}finally{uploadBusy=false;render();}},40);
}
mapPicker.addEventListener('change',async()=>{
 const file=mapPicker.files?.[0];if(!file)return;previewKind='upload';uploadMapId='random';
 const ticket=++uploadTicket;uploadBusy=true;uploadError='';uploadLand=null;uploadPreview=null;mode='upload_preview';render();
 try{const land=await readMapImage(file);if(ticket!==uploadTicket)return;uploadLand=land;generateUpload();}
 catch(e){if(ticket!==uploadTicket)return;uploadError=e.message;uploadBusy=false;render();}
});
// The fixed parchment frame and footer surround a separately scrolling gallery.
const GALLERY={left:108,right:744,top:245,bottom:1490,row:402,gap:16};
function sixRosterMax(){return Math.max(0,worldSetupChoices.length*188-738);}
function sixRosterHit(x,y){return mode==='setup'&&isSixSetup()&&x>=57&&x<=795&&y>=167&&y<=489;}
function setSixRosterScroll(value){const next=Math.max(0,Math.min(sixRosterMax(),value));if(next!==sixRosterScroll){sixRosterScroll=next;render();}}
const SIX_SCROLL_GAIN=1.3,SIX_SCROLL_DECAY=.0048,SIX_SCROLL_MAX_SPEED=8.45;
function stopSixMomentum(){if(sixMomentum){cancelAnimationFrame(sixMomentum.frame);sixMomentum=null;}}
function sixScrollStep(position,velocity,dt,max){
 const decay=Math.exp(-SIX_SCROLL_DECAY*dt),next=position+velocity*(1-decay)/SIX_SCROLL_DECAY;
 const bounded=Math.max(0,Math.min(max,next));
 return {position:bounded,velocity:bounded!==next?0:velocity*decay};
}
function sampleSixSwipe(drag,x,now){
 const dt=now-drag.lastTime,dx=drag.lastX-x;
 if(dt>0){
   const speed=Math.max(-SIX_SCROLL_MAX_SPEED,Math.min(SIX_SCROLL_MAX_SPEED,SIX_SCROLL_GAIN*dx/dt));
   drag.velocity=dt>100?speed:.35*drag.velocity+.65*speed;
   drag.lastX=x;drag.lastTime=now;
   if(dx!==0)drag.lastMotion=now;
 }
}
function startSixMomentum(drag,now){
 stopSixMomentum();
 if(!drag.moved||now-drag.lastMotion>90||window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches||Math.abs(drag.velocity)<.12)return;
 const m={velocity:drag.velocity,last:now,frame:0};sixMomentum=m;
 function frame(time){
   if(sixMomentum!==m)return;
   if(mode!=='setup'||!isSixSetup()){stopSixMomentum();return;}
   const step=sixScrollStep(sixRosterScroll,m.velocity,Math.min(50,Math.max(0,time-m.last)),sixRosterMax());
   m.last=time;m.velocity=step.velocity;setSixRosterScroll(step.position);
   if(Math.abs(m.velocity)<.035){sixMomentum=null;return;}
   m.frame=requestAnimationFrame(frame);
 }
 m.frame=requestAnimationFrame(frame);
}
function galleryMax(){return Math.max(0,Math.ceil(BUILTIN_MAPS.length/2)*GALLERY.row-GALLERY.gap-(GALLERY.bottom-GALLERY.top));}
function setGalleryScroll(value){const next=Math.max(0,Math.min(galleryMax(),value));if(next!==galleryScroll){galleryScroll=next;render();}}
function galleryHit(x,y){return mode==='map_gallery'&&x>=GALLERY.left&&x<=GALLERY.right&&y>=GALLERY.top&&y<=GALLERY.bottom;}
const galleryMasks=new Map();
// Gallery-only coastline trace from the approved Pacific map. The game board is unchanged.
const PACIFIC_GALLERY_COAST="155,241 154,240 150,243 148,242 149,238 147,238 148,237 140,249 135,254 131,254 124,262 123,265 126,266 128,265 131,268 136,268 136,267 138,266 137,266 140,265 142,257 146,255 149,255 148,251 150,251 152,248 152,247 154,246|175,224 172,224 171,226 169,226 163,223 163,220 161,220 162,222 160,222 158,221 157,229 153,230 153,232 160,236 159,241 158,240 157,242 158,244 161,244 164,242 164,238 167,236 166,236 169,232 172,232 174,230 174,228|151,211 151,214 156,220 158,218 156,217 156,214|197,202 195,206 194,206 194,208 198,205|336,202 332,202 328,200 325,202 322,208 324,208 325,206 331,206 332,204 336,203|198,192 196,194 198,198 200,194|198,182 198,185 197,186 197,188 198,188 200,183 200,184 200,182|80,180 81,181 81,182 83,184 82,186 84,186 87,192 93,195 97,199 105,202 102,196 95,193 92,188 87,185 87,184 84,184 83,182|296,179 297,182 301,182 300,179|160,181 160,182 158,177 154,178 152,177 149,179 147,180 146,181 147,182 146,182 145,185 149,188 151,186 156,187 156,186 159,186 159,182|176,174 172,174 171,177 174,178|283,174 284,176 285,180 289,180 294,178 293,174 292,172 288,172|173,167 159,169 158,170 160,172 159,173 160,173 161,175 164,172 167,174 168,171|106,162 104,167 104,170 106,168 108,169 108,167 105,165 106,164 107,164 107,162|211,155 213,156 212,157 217,157 214,154|98,154 98,160 100,160 101,158 100,154|207,151 199,151 198,154 200,153 201,156 203,157 204,155 208,155 208,154|132,144 136,149 137,148 136,145 135,146 133,144 132,146|116,144 122,147 121,146 122,146 120,144 117,143|324,138 324,140 328,142 330,140 327,138|104,137 107,140 110,141 108,137 105,136|115,134 115,138 120,141 121,140 120,136|318,130 316,131 318,134 321,134 320,130|104,128 104,131 106,131 104,132 107,134 109,133 110,134 110,132|307,127 310,128 310,129 311,128 310,130 312,129 312,126|94,121 96,123 94,124 95,124 96,125 96,128 100,132 100,127|90,112 88,108 86,108 85,114 77,116 74,112 73,113 72,116 69,116 68,117 73,122 74,122 76,120 80,120 82,120 82,121 84,118 87,118 86,114 89,113|4,99 11,102 11,106 6,106 4,108 6,111 8,112 10,118 13,119 12,120 12,122 10,126 7,128 6,133 8,133 11,131 13,132 16,129 19,130 21,138 24,138 26,141 28,140 28,141 30,142 30,145 33,147 31,156 32,156 32,154 33,155 34,152 37,152 38,146 42,143 42,140 45,139 48,140 51,136 56,138 55,138 56,138 58,141 62,142 64,144 68,143 70,145 72,144 71,145 80,147 79,144 76,143 75,140 71,139 71,136 68,135 68,132 70,131 70,132 68,128 69,125 67,122 65,122 64,119 62,117 61,112 57,112 54,108 48,110 44,107 40,108 38,105 28,105 26,102 23,103 25,102 21,102 20,100 16,100 14,99 11,99 9,97 6,99|57,99 58,100 63,99 66,100 69,102 70,104 74,104 77,106 79,106 76,102 74,102 71,100 69,100 67,99 68,96 66,96 64,98 60,96|178,96 175,98 176,102 177,101 178,102 177,100 179,98|80,80 81,82 82,83 84,80 86,81 85,80|122,78 124,82 126,82 130,78 126,79 125,78 124,78 124,77|16,70 16,72 14,71 11,72 8,76 8,82 8,80 11,80 12,78 15,77 14,75|173,64 172,60 164,60 165,62 167,61 168,64 171,65|46,54 42,59 43,60 45,57 46,57|49,42 46,42 48,46 50,43|298,29 296,30 296,33 293,36 294,39 296,40 296,46 297,48 299,48 301,45 305,44 309,40 309,37 306,33|287,23 287,25 288,25 290,28 294,26 294,25 291,22 288,24|52,20 48,21 49,23 48,22 47,26 52,22|265,18 268,22 270,20 271,22 273,20 269,16 270,15|252,12 252,14 257,15 259,11 256,10".split('|').map(p=>p.split(' ').map(q=>q.split(',').map(Number)));
const PACIFIC_GALLERY_ISLETS="127.5,270,1.8;149.7,209.9,1.6;111.6,201.6,1.8;108.8,197.1,1;154.1,192,1.5;103.4,189.9,1.3;250.8,189.5,1.5;300.8,186.5,1.5;97.2,185.5,1.4;244.7,181.5,1.1;245.8,181.8,2;237.7,178.5,1.3;108.9,177.9,1.7;108.1,175.8,1.1;278.9,173.6,2.3;149,173.1,1.6;110.1,172.5,1.1;179.6,168.4,1.8;279.2,166.6,2;101.1,163.6,1.5;275.7,158.7,1.4;275.6,156.6,1;194.4,150,1.8;82.9,143.1,1;130.4,141,1.9;334.1,141.2,1.8;317.2,139.5,1;78.2,138,2.2;331.5,136.5,1;315,136.1,1;80,134.2,1;100,121.4,1;67.4,112.6,1.1;95.2,112.2,1;178,110.6,1.5;182.2,105.1,2.1;41,99,1.3;50.8,98.2,3;8.2,86.2,1.3;106.2,85.6,1.2;102.2,83.2,1.6;132.1,80.9,1.2;96.7,79.7,2.1;65.8,77.2,1.3;111,77.5,1.3;69.8,72.6,1.7;172.1,71,1.2;178.8,68.5,1.3;158.5,64.8,1.5;154.1,54.7,1.8;46.6,51.4,1;164.9,47.4,1;44.6,34.4,1.5;282.5,25.4,1.3;281.2,20.9,3.3;246.6,15.2,1.1".split(';').map(p=>p.split(',').map(Number));
function drawPacificGalleryCoast(x,y,w,h){
  const s=Math.min(w/342,h/272);
  c.save();c.translate(x+(w-342*s)/2,y+(h-272*s)/2);c.scale(s,s);
  c.fillStyle='#c5b384';c.strokeStyle='#65472e';c.lineJoin='round';c.lineWidth=2/s;
  for(const points of PACIFIC_GALLERY_COAST){c.beginPath();points.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.closePath();c.fill();c.stroke();}
  for(const [px,py,r] of PACIFIC_GALLERY_ISLETS){c.beginPath();c.arc(px,py,r,0,Math.PI*2);c.fill();c.stroke();}
  c.restore();
}
function drawGalleryCoast(map,x,y,w,h){
  if(map.fixed){drawPacificGalleryCoast(x,y,w,h);return;}
  if(map.maskRuns){
    if(!galleryMasks.has(map.id))galleryMasks.set(map.id,builtinLand(map));
    const land=galleryMasks.get(map.id),[left,top,right,bottom]=map.bounds;
    const mw=right-left,mh=bottom-top,s=Math.min(w/mw,h/mh);
    c.save();c.translate(x+(w-mw*s)/2-left*s,y+(h-mh*s)/2-top*s);c.scale(s,s);
    c.fillStyle='#c5b384';
    for(let yy=top;yy<bottom;yy++){
      let start=-1;
      for(let xx=left;xx<=right;xx++){
        if(xx<right&&land[yy*213+xx]){if(start<0)start=xx;}
        else if(start>=0){c.fillRect(start,yy,xx-start,1);start=-1;}
      }
    }
    // Stroke only the edges between land and water, including the lake.
    c.beginPath();
    for(let yy=top;yy<bottom;yy++)for(let xx=left;xx<right;xx++){
      const i=yy*213+xx;if(!land[i])continue;
      if(!land[i-213]){c.moveTo(xx,yy);c.lineTo(xx+1,yy);}
      if(!land[i+213]){c.moveTo(xx,yy+1);c.lineTo(xx+1,yy+1);}
      if(!land[i-1]){c.moveTo(xx,yy);c.lineTo(xx,yy+1);}
      if(!land[i+1]){c.moveTo(xx+1,yy);c.lineTo(xx+1,yy+1);}
    }
    c.lineWidth=2/s;c.strokeStyle='#65472e';c.lineCap='square';c.stroke();c.restore();return;
  }
  const s=Math.min(w/map.w,h/map.h),ox=x+(w-map.w*s)/2,oy=y+(h-map.h*s)/2;
  c.beginPath();map.points.forEach(([px,py],i)=>i?c.lineTo(ox+px*s,oy+py*s):c.moveTo(ox+px*s,oy+py*s));c.closePath();
  c.fillStyle='#c5b384';c.fill();c.lineWidth=3;c.strokeStyle='#65472e';c.lineJoin='round';c.stroke();
}
function renderMapGallery(){
  c.drawImage(img['board.png'],0,0);c.fillStyle='#e4bb81';c.fillRect(49,80,754,1692);c.strokeStyle='#61391f';c.lineWidth=9;c.strokeRect(49,80,754,1692);
  const heading='Choose Thy Kingdom';
  text(heading,426,111,width(heading,'title')<=700?'title':'name',INK,'center');rule(210);
  const v=GALLERY,max=galleryMax(),cw=(v.right-v.left-v.gap)/2;
  c.save();c.beginPath();c.rect(v.left,v.top,v.right-v.left,v.bottom-v.top);c.clip();
  BUILTIN_MAPS.forEach((map,i)=>{
    const x=v.left+(i%2)*(cw+v.gap),y=v.top+Math.floor(i/2)*v.row-galleryScroll,h=v.row-v.gap;
    if(y+h<=v.top||y>=v.bottom)return;
    const key='gallery_map:'+map.id;
    buttonFrame([x,y,x+cw,y+h],false,true,pressedKey===key);
    if(map.id==='united-states'){
      // Reserve a second caption line rather than truncating the campaign name.
      drawGalleryCoast(map,x+20,y+20,cw-40,h-126);
      fit('American',x+cw/2,y+h-99,'small',cw-12);
      fit('Revolution',x+cw/2,y+h-63,'small',cw-12);
    }else{
      drawGalleryCoast(map,x+20,y+20,cw-40,h-90);
      fit(map.name,x+cw/2,y+h-63,'small',cw-12);
    }
    buttons.push({key,rect:[x,Math.max(y,v.top),x+cw,Math.min(y+h,v.bottom)]});
  });
  c.restore();
  if(max>0){
    const x=753,h=v.bottom-v.top,thumb=Math.max(45,h*h/(h+max));
    c.fillStyle='#b48b57';c.fillRect(x,v.top,7,h);c.fillStyle='#704326';c.fillRect(x-2,v.top+(h-thumb)*galleryScroll/max,11,thumb);
  }
  button('gallery_upload','Upload Your Own Map',[122,1520,730,1610]);
  button('gallery_back','Back',[122,1620,730,1710]);
}
const usaPreview=()=>previewKind==='upload'&&(uploadPreview?isOneidaMap(uploadPreview):uploadMapId==='united-states');
const USA_MAP_SIZE_LABELS=Object.freeze(['District','Colony','Confederation']);
const PACIFIC_MAP_SIZE_LABELS=Object.freeze(['Clan','Tribe','Chiefdom']);
const pacificPreview=()=>previewKind==='upload'&&uploadMapId==='pacific-islands';
function uploadAcceptButton(rect){
  const key='upload_accept',pressed=pressedKey===key;
  const [x,y,x2,y2]=rect,cx=(x+x2)/2,cy=(y+y2)/2;
  buttons.push({key,rect});
  buttonFrame(rect,false,true,pressed);
  c.save();
  const g=c.createLinearGradient(x,y,x,y2);
  g.addColorStop(0,pressed?'#b3854b':'#eac788');
  g.addColorStop(.5,pressed?'#c49b5f':'#d7ae72');
  g.addColorStop(1,pressed?'#a8763c':'#c39558');
  c.fillStyle=g;c.fillRect(x+10,y+10,x2-x-20,y2-y-20);
  c.strokeStyle='#80512d';c.lineWidth=3;c.strokeRect(x+16,y+16,x2-x-32,y2-y-32);
  c.strokeStyle='#f0ce93';c.lineWidth=2;c.strokeRect(x+22,y+22,x2-x-44,y2-y-44);
  const label=usaPreview()?'Accept Map':'Accept Kingdom',style=width(label,'title')<=x2-x-64?'title':'name';
  text(label,cx+(pressed?2:0),cy-fontMetrics[style].tile[1]/2+(pressed?4:0),style,INK,'center');
  c.restore();
}
function renderUploadPreview(){
 c.drawImage(img['board.png'],0,0);c.fillStyle='#e4bb81';c.fillRect(49,80,754,1692);c.strokeStyle='#61391f';c.lineWidth=9;c.strokeRect(49,80,754,1692);
 if(usaPreview())profileFit('The Thirteen Colonies',426,111,'title',700);else text('Thy New Kingdom',426,111,'title',INK,'center');rule(210);
 if(uploadPreview){
  const m=uploadPreview,palette=['#b49b6b','#c9b47b','#aeb382','#c3a27b','#b9bc8e','#d3bc91'];
  // A neutral preview of the actual territory grid; faction colors are assigned in game.
  if(isPacificMap(m)){
   const im=pacificArt(m),s=Math.min(712/im.width,740/PACIFIC_VIEW_H),dw=im.width*s,dh=PACIFIC_VIEW_H*s,dx=(W-dw)/2,dy=300+(740-dh)/2;
   if(m.pacificRandom||m.pacificSize==='clan'||m.pacificSize==='chiefdom'){
     c.save();c.translate(dx,dy);c.scale(s,dh/im.height);c.beginPath();c.rect(0,0,im.width,im.height);c.clip();c.globalAlpha=.6;
     const [ox,oy]=PACIFIC_RECT,colors=['#b49b6b','#c9b47b','#aeb382','#c3a27b','#b9bc8e','#d3bc91','#aab8b5','#b9a5a2','#cfb191','#b1af82','#9eb5ae','#c3ad8a'],ids=Object.keys(m.neighbors).map(Number),byId=Object.fromEntries(ids.map((id,i)=>[id,colors[i%colors.length]]));
     for(let yy=0;yy<m.h;yy++){let xx=0;while(xx<m.w){const id=m.cells[yy*m.w+xx],start=xx++;while(xx<m.w&&m.cells[yy*m.w+xx]===id)xx++;if(id){c.fillStyle=byId[id];c.fillRect(start*4-ox,yy*4-oy,(xx-start)*4,4);}}}
     c.restore();
   }
   c.drawImage(im,dx,dy,dw,dh);if(m.pacificRandom||m.pacificSize==='chiefdom')drawChiefdomLabels(c,m,dx,dy,s,dh/im.height);else drawNewGuineaLabel(c,dx+(107-PACIFIC_RECT[0])*s,dy+(pacificY(430)-PACIFIC_VIEW_Y)*s,17*s);
   const [nx,ny]=m.nafanuaCenter||NAFANUA_CENTER,club=img[NAFANUA_CLUB],ch=62*s,cw=ch*club.width/club.height;c.drawImage(club,dx+(nx-PACIFIC_RECT[0])*s-cw/2,dy+(ny-PACIFIC_RECT[1])*dh/im.height-ch/2,cw,ch);
  }else{
  c.save();c.translate(0,100);for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){
   const i=y*m.w+x,id=m.cells[i];if(!id)continue;
   const edge=m.cells[i-1]!==id||m.cells[i+1]!==id||m.cells[i-m.w]!==id||m.cells[i+m.w]!==id;
   c.fillStyle=edge?'#493323':palette[id%palette.length];c.fillRect(x*4,y*4,4,4);
  }
  for(const id of CASTLES){const [x,y]=m.castles[id];drawMapCastle(c,id,x,y,true,m.artScale,isOneidaMap(m),m);}
  if(isOneidaMap(m))drawOneidaLonghouse(c,oneidaCenter(m));else if(isScotsMap(m))drawScotsFort(c,scotsFortCenter(m));else if(isSeaMap(m))drawSeaBoat(c);else drawSherwood(c,m.forest,m.artScale);c.restore();}
  profileFit(`${m.territoryCount} Territories - 6 ${usaPreview()?'Commanders':'Lords'}`,426,1070,'body',700);
  uploadAcceptButton([122,1130,730,1310]);
 }else{
  const notice=uploadBusy?(usaPreview()?'Creating your map...':'Creating thy kingdom...'):(uploadError||(previewKind==='random'?'Regenerate to create thy kingdom.':'Choose an image of a closed island outline.'));
  let y=400;for(const line of wrap(notice,'body',615)){text(line,426,y,'body',INK,'center');y+=72;}
  if(!uploadBusy&&previewKind!=='random'&&!pacificPreview()){let y=850;for(const line of wrap('Use a plain background, a contrasting closed coastline, and optional enclosed lakes.','small',615)){text(line,426,y,'small',LIGHT,'center');y+=54;}}
 }
 const random=previewKind==='random';
 if(!uploadBusy&&pacificPreview()){
  PACIFIC_MAP_SIZE_LABELS.forEach((label,i)=>button('upload_size:'+i,label,[122+i*206,1320,318+i*206,1410],'small',uploadSize===i));
  button('upload_regenerate','Regenerate Map',[122,1420,730,1510]);
  if(uploadPreview?.pacificRandom)button('pacific_restore','Restore Original Map',[122,1520,730,1605],'small');
  if(uploadError)boundedLines([uploadError],426,1015,1060,680,'small',4,INK);
 }else if(!uploadBusy&&(random||uploadLand)){
  MAP_SIZES.forEach((s,i)=>button('upload_size:'+i,usaPreview()?USA_MAP_SIZE_LABELS[i]:s.name,[122+i*206,1320,318+i*206,1410],'small',(random?randomDraftSize:uploadSize)===i));
  button('upload_regenerate','Regenerate Map',[122,1420,730,1510]);
 }
 button('upload_back','Back',[122,1620,730,1710]);
}

// Setup-only map icons. England uses the original territory hit mask, not
// a replacement map. Cache its outer coastline so button presses stay fast.
let setupCoastline=null;
function getSetupCoastline(){
  if(setupCoastline||!englandSelectionMask)return setupCoastline;
  const step=5,gw=Math.ceil(W/step)+2,gh=Math.ceil(H/step)+2;
  const land=new Uint8Array(gw*gh),sea=new Uint8Array(gw*gh);
  let left=gw,top=gh,right=0,bottom=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(!englandSelectionMask[y*W+x])continue;
    const gx=Math.floor(x/step)+1,gy=Math.floor(y/step)+1;
    land[gy*gw+gx]=1;
    left=Math.min(left,gx);right=Math.max(right,gx);
    top=Math.min(top,gy);bottom=Math.max(bottom,gy);
  }
  if(left>right||top>bottom)return null;
  // Only trace sea-connected water, avoiding internal castle/forest cutouts.
  const queue=[0];sea[0]=1;
  for(let n=0;n<queue.length;n++){
    const i=queue[n],x=i%gw,y=Math.floor(i/gw);
    for(const j of [x?i-1:-1,x<gw-1?i+1:-1,y?i-gw:-1,y<gh-1?i+gw:-1]){
      if(j>=0&&!land[j]&&!sea[j]){sea[j]=1;queue.push(j);}
    }
  }
  const segments=[];
  for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
    const i=y*gw+x;if(!land[i])continue;
    if(sea[i-1])segments.push([x,y,x,y+1]);
    if(sea[i+1])segments.push([x+1,y,x+1,y+1]);
    if(sea[i-gw])segments.push([x,y,x+1,y]);
    if(sea[i+gw])segments.push([x,y+1,x+1,y+1]);
  }
  return setupCoastline={left,top,w:right-left+1,h:bottom-top+1,segments};
}
function setupMapIcon(kind,cx,cy,iconScale=1){
  c.save();c.translate(cx,cy);c.scale(iconScale,iconScale);c.strokeStyle=INK;c.lineWidth=4/iconScale;
  c.lineCap='round';c.lineJoin='round';c.beginPath();
  if(kind==='england'){
    const coast=getSetupCoastline();
    if(coast){
      const s=Math.min(132/coast.w,172/coast.h);
      const ox=coast.left+coast.w/2,oy=coast.top+coast.h/2;
      for(const [x1,y1,x2,y2] of coast.segments){
        c.moveTo((x1-ox)*s,(y1-oy)*s);
        c.lineTo((x2-ox)*s,(y2-oy)*s);
      }
    }
  }else if(kind==='random'){
    // A fictional irregular coastline, distinct from England.
    const pts=[[-23,-83],[4,-76],[23,-84],[42,-65],[36,-44],[59,-29],[64,-7],[47,9],[58,32],[41,53],[13,56],[-3,81],[-29,71],[-37,47],[-60,34],[-52,14],[-64,-5],[-46,-22],[-49,-46],[-29,-53]];
    pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
  }else{
    // Folded parchment map, rather than an upload arrow.
    c.moveTo(-65,-48);c.lineTo(-22,-66);c.lineTo(22,-48);c.lineTo(65,-66);c.lineTo(65,48);c.lineTo(22,66);c.lineTo(-22,48);c.lineTo(-65,66);c.closePath();
    c.moveTo(-22,-66);c.lineTo(-22,48);c.moveTo(22,-48);c.lineTo(22,66);
    c.moveTo(-52,8);c.lineTo(-35,-5);c.lineTo(-8,13);c.lineTo(11,-13);c.lineTo(36,2);c.lineTo(52,-22);
  }
  c.stroke();c.restore();
}
function setupMapButton(kind,label,x,y){
  const key='setup_map:'+kind,rect=[x,y,x+184,y+222];
  const active=options.map===kind,pressed=pressedKey===key;
  // The caption is outside the frame but is also a usable tap target.
  buttons.push({key,rect:[x,y,x+184,y+282]});
  buttonFrame(rect,active,true,pressed);
  if(active){c.strokeStyle='#ffe088';c.lineWidth=4;c.strokeRect(x+13,y+13,158,196);}
  setupMapIcon(kind,x+92+(pressed?2:0),y+111+(pressed?4:0));
  text(label,x+92,y+229,'small',active?INK:LIGHT,'center');
}
function setupCampaignButton(rect){
  const key='setup_begin',pressed=pressedKey===key;
  const [x,y,x2,y2]=rect,cx=(x+x2)/2,cy=(y+y2)/2;
  buttons.push({key,rect});
  buttonFrame(rect,false,true,pressed);
  c.save();
  const g=c.createLinearGradient(x,y,x,y2);
  g.addColorStop(0,pressed?'#b3854b':'#eac788');
  g.addColorStop(.5,pressed?'#c49b5f':'#d7ae72');
  g.addColorStop(1,pressed?'#a8763c':'#c39558');
  c.fillStyle=g;c.fillRect(x+10,y+10,x2-x-20,y2-y-20);
  c.strokeStyle='#80512d';c.lineWidth=3;c.strokeRect(x+16,y+16,x2-x-32,y2-y-32);
  c.strokeStyle='#f0ce93';c.lineWidth=2;c.strokeRect(x+22,y+22,x2-x-44,y2-y-44);
  // Small heraldic diamonds and restrained scroll-like flourishes.
  for(const yy of [cy-66,cy+66]){
    c.strokeStyle='#8b4f26';c.lineWidth=2;c.beginPath();
    c.moveTo(cx-102,yy);c.lineTo(cx-16,yy);
    c.moveTo(cx+16,yy);c.lineTo(cx+102,yy);c.stroke();
    c.fillStyle='#8b4f26';c.beginPath();c.moveTo(cx,yy-9);
    c.lineTo(cx+10,yy);c.lineTo(cx,yy+9);c.lineTo(cx-10,yy);c.closePath();c.fill();
  }
  const style=width('Begin Campaign','title')<=x2-x-60?'title':'name';
  text('Begin Campaign',cx+(pressed?2:0),cy-fontMetrics[style].tile[1]/2+(pressed?4:0),style,INK,'center');
  c.restore();
}
// Character-specific waist-up framing for the Pacific selection tiles only.
// Source artwork remains unmodified for profiles and all other screens.
const PACIFIC_SETUP_CROPS=Object.freeze({
  'Temoana':{cx:.52,top:0,bottom:.62},
  'Queen Liliuokalani':{cx:.52,top:0,bottom:.98},
  'Hotu Matua':{cx:.50,top:0,bottom:.69},
  'Makea Takau Ariki':{cx:.58,top:0,bottom:.65},
  'Queen Salamasina':{cx:.65,top:.045,bottom:.56},
  'Pomare II':{cx:.51,top:0,bottom:.66},
  'George Tupou I':{cx:.57,top:.015,bottom:.67},
  'Kupe':{cx:.50,top:0,bottom:.68},
  "Ingava":{cx:0.5,top:0,bottom:0.84},
  "Tem Binoka":{cx:0.46,top:0,bottom:0.7},
  "Ataï":{cx:0.51,top:0.02,bottom:0.72},
  "Seru Cakobau":{cx:0.53,top:0,bottom:0.61},
  "Isokelekel":{cx:0.5,top:0,bottom:0.65},
  "Hurao":{cx:0.52,top:0,bottom:0.65},
  "Koloka Naime":{cx:0.52,top:0,bottom:0.66},
  "Bilung Ngerdokou":{cx:0.51,top:0,bottom:0.87},
  "Dorothy Kabua":{cx:0.51,top:0,bottom:0.89},
  "Roi Mata":{cx:0.48,top:0,bottom:0.65}
});
function pacificSetupCrop(l,im,w,h){
  const crop=PACIFIC_SETUP_CROPS[l]||{cx:.5,top:0,bottom:.65};
  const aspect=w/h,sh=Math.min(im.height*(crop.bottom-crop.top),im.width/aspect),sw=sh*aspect;
  const sx=Math.max(0,Math.min(im.width-sw,im.width*crop.cx-sw/2));
  const sy=Math.max(0,Math.min(im.height-sh,im.height*crop.top));
  return [sx,sy,sw,sh];
}
function renderSetup(){
  c.drawImage(img['board.png'],0,0);
  c.fillStyle='#e4bb81';c.fillRect(49,80,754,1692);
  c.strokeStyle='#61391f';c.lineWidth=9;c.strokeRect(49,80,754,1692);

  const world=isWorldSetup();if(world&&!worldSetupChoices.length)resetWorldChoices();
  profileFit(isSixSetup()?'Choose Thy Ruler':world?'Choose Thy '+setupIdentity().friend:'Choose Thy '+setupIdentity().friend+' Lord',426,98,'name',720);
  const lords=world?worldSetupChoices:['Wolfric the Wild','Geoffrey Longsword','Cedric of Rotherwood','Wilfred of Ivanhoe'];
  if(isSixSetup()){c.save();c.beginPath();c.rect(57,167,738,302);c.clip();}
  lords.forEach((l,i)=>{
    const x=65+188*i-(isSixSetup()?sixRosterScroll:0),y=183,w=161,h=199,active=options.character===l;
    if(isSixSetup()&&(x+w+8<57||x-8>795))return;
    const im=portraitPath(l);
    c.fillStyle=active?'#e0aa55':'#855632';c.fillRect(x-8,y-8,w+16,h+16);
    if(isPacificSetup()||(isSixSetup()&&Object.hasOwn(PACIFIC_ROSTER,l))){c.drawImage(im,...pacificSetupCrop(l,im,w,h),x,y,w,h);}else if(isSixSetup()&&Object.hasOwn(LADY_HEADSHOT_CROPS,l)){c.drawImage(im,...ladyHeadshotRect(l,im,w,h),x,y,w,h);}else if(originalSaxonPortrait(l))drawAmigaPortrait(im,x,y,w,h);else c.drawImage(im,x,y,w,h);c.lineWidth=active?6:4;
    c.strokeStyle=active?'#ffe088':'#4d2714';c.strokeRect(x,y,w,h);
    buttons.push({key:'setup_lord:'+l,rect:[isSixSetup()?Math.max(57,x-8):x-8,y-8,isSixSetup()?Math.min(795,x+w+8):x+w+8,isSixSetup()?467:489]});
    if(isPacificSetup())boundedLine(PACIFIC_ROSTER[l].short,x+w/2,387,'small',w+14,36,INK);
    else if(world)profileFit(HISTORICAL_ROSTER[l].short,x+w/2,389,'small',w+8);else text(SHORT[l],x+w/2,389,'small',INK,'center');
    if(isPacificSetup()){
      boundedLine(PACIFIC_ROSTER[l].origin,x+w/2,425,'small',w+14,29,INK);
      boundedLine(PACIFIC_ROSTER[l].rank,x+w/2,458,'small',w+14,32,LIGHT);
    }else if(isSixSetup())boundedLine(SIX_ROSTER[l].rank,x+w/2,430,'small',w+12,34,LIGHT);else text(world?choiceRanks(lords,acceptedUpload?.identityId)[l]:START_RANK[l],x+w/2,438,'small',LIGHT,'center');
  });
  if(isSixSetup()){c.restore();const max=sixRosterMax();c.fillStyle='#b48b57';c.fillRect(65,479,722,6);c.fillStyle='#704326';const thumb=Math.max(28,722*738/(worldSetupChoices.length*188));c.fillRect(65+(722-thumb)*(max?sixRosterScroll/max:0),476,thumb,12);}
  button('setup_lord:random',isSixSetup()?'Random Ruler':world?'Random '+setupIdentity().friend:'Random Lord',[122,499,730,571],'body',options.character===null);
  rule(590);

  text('Choose Thy Challenge',426,607,'name',INK,'center');
  [['easy','Fair'],['medium','Stout'],['hard','Grievous']].forEach(([key,label],i)=>{
    const y=680+i*80;
    button('setup_difficulty:'+key,label,[122,y,730,y+72],'body',options.difficulty===key);
  });
  rule(929);

  text('Choose Thy Kingdom',426,946,'name',INK,'center');
  setupMapButton('england','England',122,1020);
  setupMapButton('random','Random',334,1020);
  setupMapButton('upload','Custom Map',546,1020);
  rule(1314);
  setupCampaignButton([122,1338,730,1745]);
}
// Character dossiers are read-only views of the live campaign ledger.
const CHARACTER_FLAVOR={
 'Wilfred of Ivanhoe':'A noble knight of great courage and renown.',
 'Cedric of Rotherwood':'A steadfast lord, fiercely loyal to the Saxon cause.',
 'Geoffrey Longsword':'An ambitious warrior eager to prove his worth.',
 'Wolfric the Wild':'A reckless and spirited lord who thrives in battle.',
 'Brian de Bois-Guilbert':'A proud and formidable knight of ruthless ambition.',
 'Edmund the Grim':'A merciless commander feared throughout the realm.',
 'Philip Malvoisin':'A cunning lord with an eye for opportunity.',
 'Roger Falconbridge':'A seasoned warrior of formidable military skill.',
 'Reginald Front-de-Boeuf':'A stern lord who rules through strength and fear.'
};
// Character-specific reputation before the first earned renown tier.
const START_REPUTATION=Object.freeze({
  "Charlemagne": "Majestic",
  "Joan of Arc": "Inspirational",
  "Genghis Khan": "Relentless",
  "Saladin": "Chivalrous",
  "Pachacuti": "Visionary",
  "Shaka Zulu": "Fearless",
  "Kamehameha I": "Indomitable",
  "Wu Zetian": "Astute",
  "Hatshepsut": "Distinguished",
  "Queen Nzinga": "Defiant",
  "Rani Lakshmibai": "Valiant",
  "Queen Liliuokalani": "Dignified",
  "Wilfred of Ivanhoe": "Honorable",
  "Cedric of Rotherwood": "Steadfast",
  "Geoffrey Longsword": "Ambitious",
  "Wolfric the Wild": "Reckless",
  "Brian de Bois-Guilbert": "Ruthless",
  "Edmund the Grim": "Merciless",
  "Philip Malvoisin": "Cunning",
  "Roger Falconbridge": "Calculating",
  "Reginald Front-de-Boeuf": "Brutal"
});
function characterRecord(game,lord){
 const record={wins:0,losses:0,unopposedWins:0,unopposedLosses:0,conquests:0,defeated:0,castles:0};
 for(const e of game.ledger){
   if(e.action==='battle'){
     if(e.lord===lord){if(e.won)record.wins++;else record.losses++;}
     else if(e.defender===lord){if(e.won)record.losses++;else record.wins++;}
   }
   if(e.action==='unopposed_capture'){
     if(e.lord===lord)record.unopposedWins++;
     else if(e.defender===lord)record.unopposedLosses++;
   }
   if(e.lord!==lord)continue;
   if(e.action==='claim')record.conquests++;
   if(e.action==='lord_defeated')record.defeated++;
   if(e.action==='build_castle')record.castles++;
 }
 // Neutral claims are conquests only; hostile unopposed captures are victories,
 // counted separately from actual combat. Renown is not AI ability.
 const points=record.wins+record.unopposedWins+2*record.defeated+Math.floor(record.conquests/3);
 const tiers=[(game.world?.kind==='pacific-islands'?PACIFIC_ROSTER[lord]?.reputation:null)||HISTORICAL_ROSTER[lord]?.reputation||START_REPUTATION[lord]||'Unproven','Noted','Renowned','Formidable','Feared','Legendary'];
 const thresholds=[0,2,5,9,14,21];
 record.reputation=tiers[thresholds.reduce((idx,threshold,i)=>points>=threshold?i:idx,0)];
 return record;
}
// Compact troop counts for the Pacific character dossier only.
function profileArmySummary(game,army){
 return game.world?.kind==='pacific-islands'?`${army.soldiers} F / ${army.knights} EW / ${army.catapults} WC`:SUMMARY(army);
}
function characterDetails(game,lord){
 const p=game.lords[lord];
 if(lord===VIKINGS&&p)return {subtitle:'Chieftain of the Vikings',flavor:'Halfdan Ragnarsson leads a fierce Norse warband owing allegiance to no crown.',rows:[['Allegiance','Independent'],['Relationship','Enemy'],['Status',p.alive?'Occupying lands':game.viking_departed?'Departed':'Defeated'],['Landing',T[game.viking_landing]?.[0]||'Unknown'],['Leadership',game.rank(lord)],['Territories held',game.territoryCount(lord)],['Field army',p.campaign_army.soldiers+' soldiers'],['Occupation garrisons',Object.values(game.viking_garrisons).reduce((a,b)=>a+b,0)+' soldiers'],['Total soldiers',game.vikingSoldiers()],['Troops lost',p.troops_lost_total]]};
 if(!p){
   if(isOneida(game)&&(lord===ONEIDA||lord==='Robin Hood')){
     const hero=game.lords[game.human];
     return {subtitle:'Allies of the Patriots',flavor:HISTORICAL_ROSTER[ONEIDA].flavor,rows:[['Location','Oneida Longhouse'],['Allegiance','Independent ally of the Patriots'],['Aid remaining',hero.robin_uses_remaining],['Aid given',game.ledger.filter(e=>e.action==='robin_aid').length],['Aid pledged',game.robin_pending?'Yes':'No']]};
   }
   if(isScots(game)&&(lord===SCOTS||lord==='Robin Hood')){
     const hero=game.lords[game.human];
     return {subtitle:'Warriors of the North',flavor:HISTORICAL_ROSTER[SCOTS].flavor,rows:[['Location','Scottish Fort'],['Allegiance','Royalists'],['Aid remaining',hero.robin_uses_remaining],['Aid given',game.ledger.filter(e=>e.action==='robin_aid').length],['Aid pledged',game.robin_pending?'Yes':'No']]};
   }
   if(isSeaPeople(game)&&(lord===SEA_PEOPLE||lord==='Robin Hood')){
     const hero=game.lords[game.human];
     return {subtitle:'Mysterious seafarers',flavor:HISTORICAL_ROSTER[SEA_PEOPLE].flavor,rows:[['Location','Indian Ocean'],['Allegiance','Sovereigns'],['Aid remaining',hero.robin_uses_remaining],['Aid given',game.ledger.filter(e=>e.action==='robin_aid').length],['Aid pledged',game.robin_pending?'Yes':'No']]};
   }
   if(game.world&&game.world.kind!=='six-realms-classic'&&!game.mechanicsOnly&&(lord==='Robin Hood'||lord===game.world.benefactor)){
     const hero=game.lords[game.human],h=HISTORICAL_ROSTER[game.world.benefactor];
     return {subtitle:game.world.kind==='united-states'?'Benefactor of the Patriots':game.world.kind==='england-custom'?'Benefactor of the Royalists':'Benefactor of the Sovereigns',flavor:h.flavor,rows:[['Dwelling',game.world.forest],['Allegiance',game.world.kind==='united-states'?'Patriots':game.world.kind==='england-custom'?'Royalists':'Sovereigns'],['Aid remaining',hero.robin_uses_remaining],['Aid given',game.ledger.filter(e=>e.action==='robin_aid').length],['Aid pledged',game.robin_pending?'Yes':'No']]};
   }
   if(lord==='Robin Hood'){
     const hero=game.lords[game.human];
     return {subtitle:'Outlaw of Sherwood Forest',flavor:'A champion of the Saxon cause, whose archers aid thee in battle.',rows:[
      ['Dwelling','Sherwood Forest'],['Allegiance','Saxon cause'],['Aid remaining',hero.robin_uses_remaining],['Aid given',game.ledger.filter(e=>e.action==='robin_aid'&&e.lord===game.human).length],['Aid pledged',game.robin_pending?'Yes':'No']]};
   }
   if(Object.hasOwn(LADIES,lord)||(game.world&&lord&&lord===game.lady)){
     const lady=game.world?HISTORICAL_ROSTER[lord]:LADIES[lord];
     const husband=Object.keys(game.lords).find(l=>game.lords[l].spouse===lord);
     const spouse=game.lords[husband];
     // The union ledger preserves the lady's original house, castle and marriage date.
     // Her vassals are the current friendly soldiers garrisoning that particular
     // inherited Stronghold, not the starting grant or the field army.
     const union=game.ledger.find(e=>e.action==='maiden_union'&&e.lord===husband&&(!e.lady||e.lady===lord));
     const house=union?.ally||spouse?.spouse_ally;
     const origin=union?.province??game.lords[house]?.home_province;
     const home=game.provinces[origin];
     const held=Boolean(husband&&home?.owner===husband&&home.home_castle&&spouse.alive);
     const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
     return {subtitle:game.world?(game.world.kind==='united-states'?'Consort of the Patriots':game.world.kind==='england-custom'?'Royal consort of the Royalists':'Royal consort of the Sovereigns'):'Lady of the Saxon realm',flavor:lady.flavor,rows:[
       ['Allegiance','Saxon'],
       ['Leadership',game.world?.sixRealms?SIX_ROSTER[lord]?.rank||'Not rated':lady.leadership||'Not rated'],
       ['Reputation',lady.reputation||'Renowned'],
       ['Stronghold',T[spouse?.home_province]?.[0]||'Unknown'],
       ['Home Stronghold',T[origin]?.[0]||'Unknown'],
       ['Status',husband?(held?'Reigning':'Dispossessed'):'Not yet wed'],
       ['Relationship',husband?(game.world?'Spouse':'Wife'):'Unwed'],
       ['Vassals',held?home.castle_garrison:0],
       ['Spouse',husband||'None'],
       ['House',house?'House of '+(SHORT[house]||house):'Unknown'],
       ['Territories united',union?.territories??0],
       ['Married since',union?months[union.month-1]+' '+yearLabel(union.year,game):'Not yet wed']
     ]};
   }
   return null;
 }
 const own=lord===game.human,r=characterRecord(game,lord),joined=game.ledger.find(e=>activePoliticalUnion(e,game)&&e.ally===lord),union=own?game.ledger.find(e=>activePoliticalUnion(e,game)&&e.lord===lord):null;
 const rows=[
   ...(game.mechanicsOnly&&PACIFIC_ROSTER[lord]?[['Origin',PACIFIC_ROSTER[lord].origin]]:[]),
   ['Allegiance',p.faction],['Leadership',game.rank(lord)],['Reputation',r.reputation],
   ['Stronghold',T[p.home_province][0]],['Status',joined?'Joined forces':p.alive?'Reigning':'Defeated'],
   ['Relationship',own?'Thy lord':joined?'United ally':game.friendly(game.human,lord)?'Ally':'Enemy'],
   ['Territories held',game.territoryCount(lord)+' of '+game.ids.length],
   ['Territories conquered',r.conquests],['Castles built',r.castles],
   ['Victories / defeats',(r.wins+r.unopposedWins)+' / '+(r.losses+r.unopposedLosses)],
   ['Unopposed wins / losses',r.unopposedWins+' / '+r.unopposedLosses],['Lords defeated',r.defeated],
   ['Vassals recruited',p.vassals_recruited_total],['Troops lost',p.troops_lost_total]
 ];
 if(p.spouse)rows.push(['Spouse',p.spouse]);
 if(union)rows.push(['Joined forces with',union.ally]);
 if(own)rows.push(['Treasury',p.treasury+' gold'],['Monthly income',game.income(lord)+' gold'],
   ['Field army',profileArmySummary(game,p.campaign_army)],['Stronghold garrison',profileArmySummary(game,p.home_army)]);
 if(own&&weaponVisible(game))rows.push([WEAPON_NAME,weaponLocationLabel(game)]);
 return {subtitle:(game.world?.kind==='united-states'?(p.faction==='Saxon'?'Patriot':'Loyalist'):game.world?.kind==='england-custom'?(p.faction==='Saxon'?'Royalist':'Usurper'):p.faction+' Lord')+' of '+T[p.home_province][0],flavor:lord===ARNOLD&&game.world?.kind==='united-states'&&p.faction==='Norman'?'A former Continental commander who abandoned the Patriot cause and now fights for the Crown.':game.world?(CHARACTER_FLAVOR[lord]||HISTORICAL_ROSTER[lord]?.flavor||'Ruler of the realm.'):CHARACTER_FLAVOR[lord],rows};
}
function profileFit(value,x,y,style,max,ink=INK,align='center'){
 const s=String(value),scale=Math.min(1,max/Math.max(1,width(s,style)));
 c.save();c.translate(x,y);c.scale(scale,scale);text(s,0,0,style,ink,align);c.restore();
}
function drawCharacterProfile(){
 const details=visualDossiers?.[profileLord]||characterDetails(state,profileLord);
 if(!details)return;
 c.drawImage(img['board.png'],0,0);
 c.fillStyle=uiColor('#e4bb81');c.fillRect(49,80,754,1692);
 c.strokeStyle=uiColor('#61391f');c.lineWidth=9;c.strokeRect(49,80,754,1692);
 profileFit(profileLord===VIKINGS?VIKING_LEADER:profileLord,426,106,'name',682);
 rule(183);
 drawPortrait(profileLord,[223,210,629,675],false);
 buttons.push({key:'profile_enlarge',rect:[223,210,629,675]});
 profileFit(details.subtitle,426,694,'body',680);
 let flavorY=754;
 for(const line of wrap(details.flavor||'','small',650)){text(line,426,flavorY,'small',LIGHT,'center');flavorY+=49;}
 const top=Math.max(858,flavorY+16);
 rule(top-14);
 const step=Math.min(57,Math.floor((1598-top)/Math.max(1,details.rows.length)));
 for(let i=0;i<details.rows.length;i++){
   const [label,value]=details.rows[i],y=top+i*step;
   // Compress dense own-lord rows vertically, and fit long values without truncation.
   const scale=Math.min(1,(step-3)/fontMetrics.small.tile[1]);
   c.save();c.translate(0,y);c.scale(1,scale);
   profileFit(label,108,0,'small',300,LIGHT,'left');
   profileFit(value,744,0,'small',328,INK,'right');c.restore();
 }
 button('profile_back','Back',[165,1640,687,1728]);
}

// Show the exact artwork used by the dossier, uncropped and without a frame.
function drawEnlargedProfile(){
 const im=portraitPath(profileLord);
 c.fillStyle='#000';c.fillRect(0,0,W,H);
 const availableH=H-112,ratio=Math.min(W/im.width,availableH/im.height),dw=im.width*ratio,dh=im.height*ratio;
 c.save();c.imageSmoothingEnabled=false;
 c.drawImage(im,(W-dw)/2,(availableH-dh)/2,dw,dh);c.restore();
 button('profile_image_continue','Continue',[165,H-86,687,H-14],'body',false,true);
}
function drawOrders(){
 header('Your orders?',status());
 [['conquest','Seek Conquest',1186],['army','Build Army',1284],['read','Read Map',1382],['end','End Month',1480],['history','Chronicle',1578]].forEach(([k,s,y])=>button(k,s,[85,y,505,y+90]));
 // A political union uses the existing spouse portrait slot without creating a marriage.
 const p=state.lords[state.human],joined=(isPacific()||isSeaPeople()||isScots()||isOneida())?state.ledger.find(e=>activePoliticalUnion(e,state)&&e.lord===state.human)?.ally:null;
 const companion=joined||p.spouse,dy=companion?0:30;
 drawPortrait(state.human,[565,1160+dy,751,1370+dy]);
 boundedLine('Leadership',658,1411+dy,'small',190,36,LIGHT);boundedLine(state.rank(state.human),658,1446+dy,'small',190,36,INK);
 if(companion)drawPortrait(companion,[565,1494,751,1704],true,!joined);
 const x=companion?295:426,max=companion?410:690;
 boundedLine(`${SHORT[state.human]} of ${T[p.home_province][0]}`,x,1680,'small',max,39,INK);
 boundedLine(aidStatus(),x,1722,'small',max,39,state.robin_pending?INK:LIGHT);
}
// Original England keeps Saxon portraits but uses full-width details for Norman strongholds.
function drawRead(){
  header('Read Map','Tap any territory above');
  if(selected===-1){
    profileFit(isPacific()?'Sacred Realm':isOneida()?'Oneida Longhouse':isScots()?'Scottish Fort':isSeaPeople()?'The Sea People':'Sherwood Forest',426,1210,'name',700);
    boundedLines([isPacific()?'Nafanua awaits those who seek her favor.':isOneida()?'The Oneida welcome allies at their longhouse.':isScots()?'The Scots dwell in their northern fort.':isSeaPeople()?'Their ship awaits in the Indian Ocean.':'Robin Hood dwells beneath the trees.',isOneida()?'Seek aid in your next enemy battle.':'Seek aid in thy next enemy battle.',aidStatus()],426,1310,1600,670,'small',10);
  }else if(selected&&state.provinces[selected]?.owner===VIKINGS){
    const id=selected,local=state.defenders(id).soldiers,garrison=state.viking_garrisons[id]||0,field=state.lords[VIKINGS].campaign_province===id?state.lords[VIKINGS].campaign_army.soldiers:0;
    profileFit(T[id][0],426,1194,'name',710);rule(1280);
    [['Owner','Vikings'],['Allegiance','Independent'],['Defenders',local+' soldiers'],['Garrison',garrison+' soldiers'],['Field army',field+' soldiers']].forEach(([k,v],i)=>{
      boundedLine(k,115,1305+i*54,'small',200,48,LIGHT,'left');boundedLine(v,515,1305+i*54,'small',190,48,INK,'right');
    });
    drawPortrait(VIKINGS,[550,1304,740,1545]);
    boundedLine('No castle or stronghold',310,1580,'small',400,40,LIGHT);
  }else if(selected&&T[selected]){
    const id=selected,pr=state.provinces[id],owner=pr.owner,portrait=owner&&state.lords[owner].home_province===id&&!hideClassicPortrait(owner);
    profileFit(T[id][0],426,1194,'name',710);rule(1280);
    [['Owner',owner?SHORT[owner]:'Unclaimed'],['Gold / month',T[id][1]],['Vassals left',state.remainingVassals(id)],['Fortification',pr.home_castle?'Stronghold':pr.secondary_castle?'Castle':'None']].forEach(([k,v],i)=>{
      boundedLine(k,115,1310+i*61,'small',225,52,LIGHT,'left');boundedLine(v,portrait?515:705,1310+i*61,'small',portrait?170:350,52,INK,'right');
    });
    if(portrait)drawPortrait(owner,[550,1304,740,1545]);
  }else boundedLines(['Touch a province to learn its','owner, income, vassals and lord.','Read Map costs no turn.'],426,1250,1590,670,'body',20);
  button('back','Back to Orders',[165,1644,687,1726]);
}
function drawConquest(){
 const p=state.lords[state.human],r=state.castleReserve(state.human);
 header('Seek Conquest',status());
 [`At: ${T[p.campaign_province][0]}`,`${r&&!state.provinces[p.campaign_province].home_castle?'Castle':'Stronghold'}: ${SUMMARY(r||p.home_army,r?p.campaign_province:p.home_province)}`,`Field: ${SUMMARY(p.campaign_army,'field')}`,aidStatus()].forEach((line,i)=>boundedLine(line,426,1184+i*57,'small',700,52,i===3&&state.robin_pending?INK:LIGHT));
 button('transfer','Transfer Troops',[165,1420,687,1502],'body',false,false,state.transferHere(state.human));button('move','Move Army',[165,1510,687,1592]);button('robin',isPacific()?'Seek Nafanua':isOneida()?'Visit the Oneida':isScots()?'Visit the Scots':isSeaPeople()?'Visit Sea People':'See Robin',[165,1600,687,1682]);button('back','Back',[165,1690,687,1772]);
}
function validCastleSite(game,id){
  const pr=game.provinces[id];
  return Boolean(pr&&pr.owner===game.human&&!pr.home_castle&&!pr.secondary_castle);
}
function hasCastleSite(game){return game.ids.some(id=>validCastleSite(game,id));}
function canConfirmPurchase(){const cost=costOf();return cost>0&&cost<=state.lords[state.human].treasury&&(!wantCastle||hasCastleSite(state));}
function drawArmy(){let p=state.lords[state.human];header('Build Army',`Treasury: ${p.treasury} gold  /  Income: ${state.income(state.human)}`);[['soldiers','Soldiers',1],['knights','Knights',8],['catapults','Catapults',15],['castle','Castle',20]].forEach(([u,label,cost],i)=>{let y=1164+i*76;const bh=68;if(isPacific())boundedLine(`${label}  ${cost} W`,123,y+6,'body',374,60,INK,'left');else text(`${label}  ${cost} g`,123,y+6,'body',INK);text(u==='castle'?+(wantCastle):quantity[u],550,y+7,'body',INK,'right');button('minus:'+u,'-',[577,y,638,y+bh],'body',false,false,u==='castle'?wantCastle:quantity[u]>0);button('plus:'+u,'+',[662,y,724,y+bh],'body',false,false,p.treasury-costOf()>=cost&&(u!=='castle'||(!wantCastle&&hasCastleSite(state))));});if(isPacific())boundedLine('Field troops: '+SUMMARY(p.campaign_army,'field'),426,1460,'small',700,42,INK);else text('Field troops: '+SUMMARY(p.campaign_army),426,1460,'small',INK,'center');if(isPacific())boundedLine('Stronghold: '+SUMMARY(p.home_army,p.home_province),426,1504,'small',700,42,INK);else text('Stronghold: '+SUMMARY(p.home_army),426,1504,'small',INK,'center');let cost=costOf();text(`Total: ${cost}   Remaining: ${Math.max(0,p.treasury-cost)}`,426,1548,'small',INK,'center');button('buy','Confirm Purchase',[165,1604,687,1686],'body',false,false,canConfirmPurchase());button('back','Back',[165,1694,687,1776]);}
function drawCastlePick(){
  if(isPacific()){header('Place Thy Castle','Tap owned territory without fortifications');profileFit(selectedCastle?T[selectedCastle][0]:'None selected',426,1220,'name',710);boundedLines(['Castle cost: 20 gold','Includes a 10 soldier garrison','This purchase ends your turn'],426,1300,1550,680,'small',8);button('build_confirm','Confirm Purchase',[165,1598,687,1680],'body',false,false,canConfirmPurchase()&&validCastleSite(state,selectedCastle));button('back','Cancel',[165,1688,687,1770]);return;}
  if(isScots()||isSeaPeople()){
    header('Place Thy Castle','Tap owned land without fortifications');
    const im=img[isSeaPeople()?worldFortArt(state.lords[state.human].faction,'construction'):campaignArt('castle_under_construction.webp')];
    drawFittedIllustration(im,485,1175,770,1508);
    profileFit(selectedCastle?T[selectedCastle][0]:'None selected',277,1215,'name',385);
    boundedLines(['Castle cost: 20 gold','Includes a 10 soldier garrison'],277,1290,1478,385,'small',12);
    boundedLine('This purchase ends your turn',426,1530,'small',680,54);
    button('build_confirm','Confirm Purchase',[165,1598,687,1680],'body',false,false,canConfirmPurchase()&&validCastleSite(state,selectedCastle));
    button('back','Cancel',[165,1688,687,1770]);
    return;
  }
  // Other maps retain the original construction layout.
  const im=img[campaignArt(isOneida()?'rev_fort.webp':'castle_under_construction.webp')];
  const scale=Math.min(320/im.width,208/im.height),w=isScots()?Math.round(im.width*scale):320,h=isScots()?Math.round(im.height*scale):208;
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,(W-w)/2,995+(208-h)/2,w,h);c.restore();
  text('Place Thy Castle',426,1210,'title',INK,'center');
  text('Tap owned land without fortifications',426,1284,'small',LIGHT,'center');rule(1337);
  profileFit(selectedCastle?T[selectedCastle][0]:'None selected',426,1344,'name',710);
  boundedLines(['Castle cost: 20 gold','Includes a 10 soldier garrison','This purchase ends your turn'],426,1416,1586,680,'small',4);
  button('build_confirm','Confirm Purchase',[165,1598,687,1680],'body',false,false,canConfirmPurchase()&&validCastleSite(state,selectedCastle));
  button('back','Cancel',[165,1688,687,1770]);
}
// A signed draft represents the net number moving from castle to field.
// Positive values go right; negative values go left. No engine state is
// changed until the player confirms.
function resetTransferDraft(){transferDraft=Object.fromEntries(transferUnits().map(u=>[u,0]));}
function transferAmounts(reserve,field,draft,u){
  return [reserve[u]-draft[u],field[u]+draft[u]];
}
function changeTransferDraft(reserve,field,draft,u,dir){
  const [castle,army]=transferAmounts(reserve,field,draft,u);
  const step=u==='soldiers'?5:1;
  draft[u]+=dir*Math.min(step,dir>0?castle:army);
}
function confirmTransfer(game,l,draft){
  const [reserve,field]=transferInventories(game,l);
  if(!reserve)throw Error('Stand at thy Stronghold or a Castle to transfer troops');
  // Validate every troop type and inventory item before applying either direction.
  for(const u of transferUnits(game))if(!Number.isInteger(draft[u])||draft[u]>reserve[u]||draft[u]<-field[u])throw Error('Not enough '+u+' to transfer');
  const out=Object.fromEntries(U.map(u=>[u,Math.max(0,draft[u])]));
  const into=Object.fromEntries(U.map(u=>[u,Math.max(0,-draft[u])]));
  if(U.some(u=>out[u]))game.transfer(l,out,'out');
  if(U.some(u=>into[u]))game.transfer(l,into,'in');
  if(weaponVisible(game)&&draft[WEAPON_UNIT])game.transferPacificWeapon(l,draft[WEAPON_UNIT]>0?'out':'in');
}
function transferArrow(key,rect,dir,enabled){
  const [x,y,x2,y2]=rect;
  const pressed=enabled&&pressedKey===key;buttonFrame(rect,false,enabled,pressed);
  if(enabled)buttons.push({key,rect});
  // Draw arrows directly; the original bitmap font has no arrow glyphs.
  const cx=(x+x2)/2+(pressed?2:0),cy=(y+y2)/2+(pressed?4:0);
  c.save();c.translate(cx,cy);c.scale(dir,1);
  c.fillStyle=enabled?uiColor(INK):uiColor('#a98b65');c.beginPath();
  c.moveTo(-17,-5);c.lineTo(2,-5);c.lineTo(2,-13);c.lineTo(18,0);
  c.lineTo(2,13);c.lineTo(2,5);c.lineTo(-17,5);c.closePath();c.fill();c.restore();
}
function drawTransfer(){
  const p=state.lords[state.human],[r,fieldInventory]=transferInventories(state,state.human);
  const fort=state.provinces[p.campaign_province].home_castle?'Stronghold':'Castle';
  header('Transfer Troops',`At: ${T[p.campaign_province][0]}${r?' '+fort:''}`);
  if(!r){boundedLines(['Thy field army must be at thy','Stronghold or a Castle to transfer troops.'],426,1290,1600,680,'body',10);button('back','Back',[165,1670,687,1752]);return;}
  // Column headings leave enough room for the longer Stronghold label.
  text(fort,345,1182,'small',LIGHT,'center');
  text('Field',654,1182,'small',LIGHT,'center');
  transferUnits().forEach((u,i)=>{
    const y=1250+i*(weaponVisible()?88:120),[castle,field]=transferAmounts(r,fieldInventory,transferDraft,u);
    if(isPacific())boundedLine(u===WEAPON_UNIT?WEAPON_NAME:u[0].toUpperCase()+u.slice(1),85,y,'small',212,58,INK,'left');else text(u[0].toUpperCase()+u.slice(1),85,y,'small');
    text(castle,345,y,'small',INK,'center');
    transferArrow('transfer_left:'+u,[437,y-11,509,y+61],-1,field>0);
    transferArrow('transfer_right:'+u,[513,y-11,585,y+61],1,castle>0);
    text(field,654,y,'small',INK,'center');
  });
  button('transfer_confirm','Confirm',[165,1580,687,1662]);
  button('back','Back',[165,1670,687,1752]);
}
function drawMove(){
  const p=state.lords[state.human];
  header('Move Army','Tap a bordering province or thy Stronghold');
  profileFit('From: '+T[p.campaign_province][0],426,1184,'name',710);
  // Reserve a line for the local garrison; keep the instructions and
  // controls stationary when the army marches on or off a fortification.
  const reserve=state.castleReserve(state.human);
  const fort=state.provinces[p.campaign_province].home_castle?'Stronghold':'Castle';
  if(isPacific())boundedLine('Field army: '+SUMMARY(p.campaign_army,'field'),426,1256,'small',700,50,LIGHT);else text('Field army: '+SUMMARY(p.campaign_army),426,1256,'small',LIGHT,'center');
  if(reserve){if(isPacific())boundedLine(fort+': '+SUMMARY(reserve,p.campaign_province),426,1310,'small',700,50,LIGHT);else text(fort+': '+SUMMARY(reserve),426,1310,'small',LIGHT,'center');}
  ['Neutral or enemy attack ends the turn','Friendly travel is free',isPacific()?'Tap the sacred club to seek favor.':isOneida()?'Tap the longhouse to request aid.':isScots()?'Tap the Scottish fort to request aid.':isSeaPeople()?'Tap the sailboat to request aid.':'Tap the forest to request aid.',aidStatus()].forEach((line,i)=>boundedLine(line,426,1365+i*40,'small',700,38,i===3&&state.robin_pending?INK:LIGHT));
  // Keep the same slot at every location; disabled controls are not hit targets.
  button('transfer','Transfer Troops',[165,1538,687,1620],'body',false,false,state.transferHere(state.human));
  button('back','Back to Conquest',[165,1628,687,1710]);
}
function drawBattle(){
  const id=pendingTarget,pr=state.provinces[id],owner=pr.owner;
  const ally=owner&&state.lords[owner]?.faction==='Saxon'&&owner!==state.human;
  header('Battle Orders',T[id][0]+'  /  '+(pr.home_castle||pr.secondary_castle?'Siege':'Field battle'));
  const ours=SUMMARY(state.lords[state.human].campaign_army,'field'),theirs=SUMMARY(state.defenders(id));
  if(ally){
    drawPortrait(owner,[550,1175,735,1299]);
    ['Your army',ours,'Defenders',theirs].forEach((line,i)=>boundedLine(line,305,1176+i*44,'small',420,43));
  }else if(isSeaPeople()&&(pr.home_castle||pr.secondary_castle)){
    // Show the intact defending fort before the battle, with army totals beside it.
    drawFittedIllustration(img[worldFortArt(state.lords[owner]?.faction)],490,1170,765,1330);
    boundedLines(['Your army: '+ours,'Defenders: '+theirs],280,1178,1328,365,'small',10);
  }else boundedLines(['Your army: '+ours,'Defenders: '+theirs],426,1183,1325,700,'small',12);
  const shift=ally?13:0;
  [['Stand and Fight',88,1347],['Ferocious Attack',438,1347],['Outflank',88,1441],['Bombard',438,1441]].forEach(([t,x,y])=>button('tactic:'+t,t,[x,y+shift,x+326,y+86+shift],'small',t===tactic));
  const chance=Math.round(state.expectedOdds(state.human,id,tactic)*100);
  boundedLine(state.robin_pending?'Win chance: '+chance+' percent - '+(isPacific()?"Nafanua's blessing":(state.world?HISTORICAL_ROSTER[benefactor()].short:'Robin')+' pledged'):'Estimated win chance: '+chance+' percent',426,1531+shift,'small',700,52,LIGHT);
  button('fight','Attack',[165,1591+shift,687,1673+shift]);
  button('back','Cancel',[165,1681+shift,687,1763+shift]);
}
function drawPassage(){
  const id=pendingTarget,owner=state.provinces[id].owner;
  header('An Allied Province',T[id][0]);
  if(owner)drawPortrait(owner,[545,1180,745,1407]);
  const copy=isOneida()?['A fellow Patriot','holds this land.','Will you seek passage','or attack your ally?']:['A fellow Saxon lord','holds this land.','Wilt thou seek passage','or attack thine ally?'];
  copy.forEach((line,i)=>profileFit(line,305,1208+i*65,'small',420,LIGHT));
  button('pass_safe','Request Passage',[165,1500,687,1582]);
  button('pass_attack','Attack Ally',[165,1590,687,1672]);
  button('back','Cancel',[165,1680,687,1762]);
}
function lordForLog(line){const match=String(line).match(/^([A-Za-z]+):/);return match?Object.keys(state.lords).find(l=>SHORT[l]===match[1]):null;}
function lordSquare(l,x,y,size=18){const rgb=state.colors[l];if(!rgb)return;c.fillStyle=color(rgb);c.fillRect(x,y,size,size);c.strokeStyle=uiColor('#4c2a18');c.lineWidth=2;c.strokeRect(x,y,size,size);}
// The ledger is the source of truth for both reports and campaign history.
const unitList=units=>U.filter(u=>(units?.[u]||0)>0).map(u=>units[u]+' '+u).join(', ');
function ledgerEntry(r,chronicle=false){
  const n=SHORT[r.lord]||'Kingdom',p=T[r.province]?.[0]||'',enemy=SHORT[r.defender]||'the enemy';
  let text='';
  switch(r.action){
    case 'game_started':text='Began the campaign in '+p+'.';break;
    case 'claim':text=(r.old_owner?'Captured ':'Claimed ')+p+(r.vassals_added?' and recruited '+r.vassals_added+' vassals':'')+'.';break;
    case 'unopposed_capture':text='Took '+p+' without resistance.';break;
    case 'battle':text=(r.won?'Defeated ':'Was repelled by ')+enemy+' at '+p+'. '+n+' lost '+r.losses+'; '+enemy+' lost '+r.defenders_lost+'.';break;
    case 'casualties':if(!unitList(r.loss))return null;text='Lost '+unitList(r.loss)+' ('+(r.kind==='home'||(r.kind==='castle'&&state.provinces[r.province]?.home_castle)?'Stronghold':r.kind==='castle'?'Castle':r.kind)+').';break;
    case 'lord_defeated':text='Defeated '+SHORT[r.defeated]+' at '+p+'. Remaining lands abandoned.';break;
    case 'army_retreated':text='Withdrew from '+(T[r.from_province]?.[0]||'the field')+' to '+p+'.';break;
    case 'march':text='Marched to '+p+'.';break;
    case 'safe_passage':text='Passed safely through '+p+'.';break;
    case 'purchase_troops':text='Recruited '+unitList(r.units)+' for '+r.cost+' gold.';break;
    case 'transfer':if(chronicle)return null;text='Moved '+unitList(r.units)+(r.direction==='out'?' to the field':' into the '+(r.fortification||(state.provinces[r.province]?.home_castle?'Stronghold':'Castle')))+' at '+p+'.';break;
    case 'build_castle':text='Built a castle at '+p+'.';break;
    case 'monthly_tax':if(r.lord!==state.human)return null;text='Received '+r.received+' gold in taxes (treasury '+r.balance+').';break;
    case 'alliance_broken':text='Broke alliance with '+SHORT[r.enemy]+'.';break;
    case 'vikings_arrived':text='Landed at '+p+' with '+r.soldiers+' soldiers.';break;
    case 'vikings_expanded':text='Seized '+p+'; left '+r.garrison+' soldiers to guard '+T[r.from_province][0]+'.';break;
    case 'vikings_limit':return null; // Keep the conquest cap secret.
    case 'vikings_departed':text='Fled England after the crown was won, abandoning '+r.territories+' '+(r.territories===1?'territory':'territories')+'.';break;
    case 'vikings_defeated':text='Drove the Vikings from the realm.';break;
    case 'new_world_discovery':text='Mariners charted an Atlantic passage from West Africa to Brazil. Armies may now voyage between these lands.';break;
    case 'arnold_betrayal':text='Betrayed the Patriot cause and joined the Loyalists, bringing '+r.territories+' '+(r.territories===1?'territory':'territories')+' with him.';break;
    case 'pacific_challenge_offered':text=r.ally+' proposed a challenge.';break;
    case 'pacific_challenge_accepted':text='Accepted the challenge of '+r.ally+'.';break;
    case 'pacific_challenge_declined':text='Declined the challenge of '+r.ally+'.';break;
    case 'pacific_weapon_retrieved':text="Retrieved Fa'amategataua from the sacred cavern.";break;
    case 'pacific_weapon_transfer':text=WEAPON_NAME+(r.direction==='out'?' moved to the field.':' stored at '+p+'.');break;
    case 'pacific_weapon_evacuated':text=WEAPON_NAME+' was carried to the field from '+p+'.';break;
    case 'pacific_weapon_reclaimed':text="Nafanua reclaimed Fa'amategataua.";break;
    case 'pacific_wrath':text='Nafanua’s wrath cost thee '+r.territories+' territories. '+r.ally+' renounced the union and departed.';break;
    case 'pacific_rival_restored':text='Nafanua restored '+r.lord+' to '+p+' with '+r.warriors+' warriors. The conquest must continue.';break;
    case 'pacific_weapon_union':text='United with '+r.ally+'; gained '+r.territories+' territories and '+r.garrison_added+' warriors at '+p+' Stronghold.';break;
    case 'perpetual_union':text='Signed the Articles of Union with '+r.ally+'; gained '+r.territories+' territories and '+r.garrison_added+' soldiers at '+p+' Headquarters.';break;
    case 'trial_union':text='Won the trial by combat. Joined forces with '+r.ally+'; gained '+r.territories+' territories and '+r.garrison_added+' soldiers at '+p+'.';break;
    case 'gold_raid_union':text='Retrieved stolen gold and returned it to the Sovereigns. Joined forces with '+r.ally+'; gained '+r.territories+' territories and '+r.garrison_added+' soldiers at '+p+'.';break;
    case 'maiden_union':text=(r.lady?'Married '+r.lady+' and united with ':'United with ')+SHORT[r.ally]+'; gained '+r.territories+' territories'+(r.garrison_added?' and '+r.garrison_added+' soldiers at '+p:'')+'.';break;
    case 'robin_pledged':text=isPacific()?"Secured Nafanua's blessing.":isOneida()?"Secured the Oneida's pledge.":isScots()?"Won the Scots' pledge.":isSeaPeople()?"Won the Sea People's pledge.":'Won Robin Hood\'s pledge.';break;
    case 'robin_aid':text=isPacific()?"Received Nafanua's blessing in battle.":isOneida()?"Received Oneida aid in battle.":isScots()?"Received the Scots' aid in battle.":isSeaPeople()?"Received the Sea People's aid in battle.":'Received Robin Hood\'s aid in battle.';break;
    case 'leadership_rank_changed':text=r.reason==='ally_attack'?(r.previous===r.rank?'Leadership remains '+r.rank+' after attacking '+SHORT[r.ally]+'.':'Leadership fell from '+r.previous+' to '+r.rank+' for attacking '+SHORT[r.ally]+'.'):r.reason==='luau_attended'||r.reason==='luau_declined'?(r.previous===r.rank?'Leadership remains '+r.rank+' after the luau.':'Leadership changed from '+r.previous+' to '+r.rank+' after the luau.'):r.reason==='pacific_wrath'?('Leadership changed from '+r.previous+' to '+r.rank+' after Nafanua’s wrath.'):r.reason==='pacific_weapon_union'?(r.previous===r.rank?'Leadership remains '+r.rank+' after the union.':'Leadership changed from '+r.previous+' to '+r.rank+' after the union.'):'Leadership rank changed.';break;
    case 'leadership_adjusted':return null;
    case 'tax_robbery':text=r.gold_lost===undefined?'Lost gold to robbers.':'Lost '+r.gold_lost+' gold to robbers.';break;
    case 'province_revolt':text='Lost '+p+' to revolt.';break;
    case 'sabotage':text=r.location?'A catapult in the '+(r.location==='home'?'Stronghold':'field army')+' was sabotaged.':'A catapult was sabotaged.';break;
    case 'research_preparation':if(r.reason)text='Saved gold for a siege at '+p+'.';else return null;break;
    case 'turn_passed':text='Passed the month.';break;
    case 'guarded':text='Guarded '+p+'.';break;
    case 'campaign_note':text=r.text;break;
    default:return null;
  }
  return {lord:r.lord,text:n+': '+text,date:MONTH[r.month-1]+' '+yearLabel(r.year)};
}
function ledgerEntries(records,chronicle=false){
  // A claim accompanying an actual battle or unopposed capture is described
  // by the more specific event instead of showing two copies of the capture.
  const detailed=new Set(records.filter(r=>r.action==='battle'||r.action==='unopposed_capture').map(r=>r.turn+'/'+r.lord+'/'+r.province));
  return records.filter(r=>!(r.action==='claim'&&r.old_owner&&detailed.has(r.turn+'/'+r.lord+'/'+r.province))).map(r=>ledgerEntry(r,chronicle)).filter(Boolean);
}
function paginateEvents(entries,dated=false){
  const pages=[];let page=[],lastDate='';
  const flush=()=>{if(page.length)pages.push(page);page=[];lastDate='';};
  for(const entry of entries){
    const lines=wrap(entry.text,'report',615),heading=()=>dated&&entry.date!==lastDate;
    if(page.length&&page.length+lines.length+(heading()?1:0)>7)flush();
    for(let i=0;i<lines.length;i++){
      if(page.length>=7)flush();
      if(heading()){page.push({line:entry.date,heading:true});lastDate=entry.date;}
      page.push({line:lines[i],lord:i===0?entry.lord:null});
    }
  }
  flush();if(!pages.length)pages.push([]);return pages;
}
function drawEventPage(page){
  page.forEach(({line,lord,heading},i)=>{
    const y=1180+i*51;boundedLine(line,426,y,'report',615,49,heading?LIGHT:INK);
    if(lord)lordSquare(lord,426-width(line,'report')/2-25,y+12);
  });
}
// Monthly report is a continuous, clipped scroll area. Chronicle retains paging.
const REPORT_VIEW={left:75,right:778,top:1168,bottom:1648};
let reportDrag=null;
function reportLayout(entries){
  const rows=[];let y=6,lastDate='';
  for(const entry of entries){
    if(entry.date!==lastDate){if(rows.length)y+=10;rows.push({y,line:entry.date,heading:true});y+=51;lastDate=entry.date;}
    wrap(entry.text,'report',610).forEach((line,i)=>{rows.push({y,line,lord:i===0?entry.lord:null});y+=49;});
    y+=10;
  }
  return {rows,height:y+5};
}
function reportScrollLimit(layout){return Math.max(0,layout.height-(REPORT_VIEW.bottom-REPORT_VIEW.top));}
function setReportScroll(value){
  const next=Math.max(0,Math.min(value,reportScrollLimit(reportLayout(reportEntries))));
  if(next!==reportScroll){reportScroll=next;render();}
}
function reportHit(x,y){return mode==='report'&&x>=REPORT_VIEW.left&&x<=REPORT_VIEW.right&&y>=REPORT_VIEW.top&&y<=REPORT_VIEW.bottom;}
function drawReport(){
  const layout=reportLayout(reportEntries),v=REPORT_VIEW,viewHeight=v.bottom-v.top,max=reportScrollLimit(layout);
  reportScroll=Math.max(0,Math.min(reportScroll,max));
  header(state.outcome==='victory'?'The Crown Is Thine':state.outcome==='defeat'?'Thy Stronghold Is Lost':'The Month Passes',reportMonth);
  c.save();c.beginPath();c.rect(v.left,v.top,v.right-v.left-20,viewHeight);c.clip();
  for(const row of layout.rows){
    const y=v.top+row.y-reportScroll;if(y+52<v.top||y>v.bottom)continue;
    text(row.line,417,y,'report',row.heading?LIGHT:INK,'center');
    if(row.lord)lordSquare(row.lord,417-width(row.line,'report')/2-25,y+12);
  }
  c.restore();
  if(max>0){
    const x=v.right-13,trackTop=v.top+8,trackHeight=viewHeight-16,thumb=Math.max(35,trackHeight*viewHeight/layout.height);
    c.fillStyle=uiColor('#b68b59');c.fillRect(x,trackTop,7,trackHeight);
    c.fillStyle=uiColor('#704326');c.fillRect(x-2,trackTop+(trackHeight-thumb)*reportScroll/max,11,thumb);
  }
  button('report_ok','Continue',[165,1664,687,1746]);
}
function drawHistory(){
  const pages=paginateEvents(ledgerEntries(state.ledger,true).reverse(),true);
  historyScroll=Math.max(0,Math.min(historyScroll,pages.length-1));
  header('Chronicle',status());drawEventPage(pages[historyScroll]);
  if(historyScroll>0)button('history_newer','Newer',[85,1552,255,1622],'small');
  text((historyScroll+1)+' / '+pages.length,426,1556,'small',LIGHT,'center');
  if(historyScroll+1<pages.length)button('history_older','Older',[597,1552,767,1622],'small');
  button('accounts','Royal Accounts',[90,1640,500,1722],'small');button('back','Back',[530,1640,762,1722]);
}
function drawAccounts(){let p=state.lords[state.human];header('Royal Accounts',status());let rows=[['Provinces',`${state.territoryCount(state.human)} of ${state.ids.length}`],['Treasury',`${p.treasury} gold`],['Gold earned',p.gold_earned_total],['Gold spent',p.gold_spent_total],['Monthly income',state.income(state.human)],['Vassals recruited',p.vassals_recruited_total],['Troops lost',p.troops_lost_total],['Castles built',state.ids.filter(id=>state.provinces[id].owner===state.human&&state.provinces[id].secondary_castle).length],['Leadership',state.rank(state.human)]];rows.forEach(([k,v],i)=>{text(k,132,1177+i*43,'small',LIGHT);text(v,705,1177+i*43,'small',INK,'right');});if(isPacific())boundedLine('Stronghold '+SUMMARY(p.home_army,p.home_province),426,1574,'small',700,50,INK);else text('Stronghold '+SUMMARY(p.home_army),426,1574,'small',INK,'center');if(isPacific())boundedLine('Field '+SUMMARY(p.campaign_army,'field'),426,1626,'small',700,50,INK);else text('Field '+SUMMARY(p.campaign_army),426,1626,'small',INK,'center');button('back_history','Back to Chronicle',[165,1686,687,1768]);}
// Fit the entire royal message into a reserved area above Continue.
// Prefer normal-sized type, then compact type, then proportional scaling.
// Never truncate dialogue, including notices displayed beside a portrait.
function noticeLayout(value,areaWidth,areaHeight){
  let fallback=null;
  for(const style of ['body','small']){
    const tile=fontMetrics[style].tile[1],rows=wrap(value,style,areaWidth),step=tile+5;
    const height=tile+Math.max(0,rows.length-1)*step;
    const longest=Math.max(1,...rows.map(line=>width(line,style)));
    const scale=Math.min(1,areaHeight/height,areaWidth/longest);
    const layout={style,rows,step,height,scale};
    if(scale===1)return layout;
    if(!fallback||scale*tile>fallback.scale*fontMetrics[fallback.style].tile[1])fallback=layout;
  }
  return fallback;
}
// Keep every illustration and text block within the Royal Message content
// area, below the dividing rule (1154) and above Continue (1626).
function drawNoticeText(value,x,top,bottom,areaWidth,layout=noticeLayout(value,areaWidth,bottom-top)){
  const reveal=noticeRankReveal;
  if(reveal&&reveal.screen===mode&&value===message){
    const narrative=rankNoticeNarrative(value,reveal.rank);
    // Keep the illustration/portrait and all narrative in their original area.
    // Reserve the bottom part of that area for a stable two-line rank label.
    const rankH=Math.min(58,Math.max(36,(bottom-top)*.25)),labelH=Math.min(38,rankH*.65),gap=6;
    const rankW=Math.min(254,areaWidth),rankX=Math.round(x-rankW/2),rankY=Math.round(bottom-rankH);
    reveal.rect=[rankX,rankY,Math.round(rankW),Math.round(rankH)];
    const labelY=rankY-labelH;
    if(narrative){
      const compact=noticeLayout(narrative,areaWidth,Math.max(20,labelY-gap-top));
      drawPlainNoticeText(narrative,x,top,labelY-gap,areaWidth,compact);
    }
    boundedLine('Leadership',x,labelY,'small',rankW,labelH,INK);
    drawLeadershipRank(reveal,true);
    return;
  }
  drawPlainNoticeText(value,x,top,bottom,areaWidth,layout);
}
function drawPlainNoticeText(value,x,top,bottom,areaWidth,layout){
  const y=top+(bottom-top-layout.height*layout.scale)/2;
  c.save();
  c.translate(x,y);c.scale(layout.scale,layout.scale);
  layout.rows.forEach((line,i)=>text(line,0,i*layout.step,layout.style,LIGHT,'center'));
  c.restore();
}
// Aspect-preserving illustration in a reserved rectangle, never over text.
function drawFittedIllustration(im,x1,y1,x2,y2){
  const scale=Math.min((x2-x1)/im.width,(y2-y1)/im.height);
  const w=Math.round(im.width*scale),h=Math.round(im.height*scale);
  c.save();c.imageSmoothingEnabled=false;
  c.drawImage(im,Math.round((x1+x2-w)/2),Math.round((y1+y2-h)/2),w,h);
  c.restore();
}
function drawEnglandSideNotice(value,im){
  drawFittedIllustration(im,485,1170,770,1607);
  drawNoticeText(value,278,1170,1607,380,betrayalTextLayout(value,380,437));
}
function drawWorldSideNotice(value,im){
  drawFittedIllustration(im,449,1170,776,1607);
  drawNoticeText(value,258,1170,1607,338,betrayalTextLayout(value,338,437));
}
// The wide Known World paintings need a larger, centered presentation.
// Reserve enough room for the full message below the art.
function drawWorldTopNotice(value,im){
  const top=1170,bottom=1610,gap=12;
  const desired=noticeLayout(value,700,154);
  const reserve=Math.max(78,Math.min(154,Math.ceil(desired.height*desired.scale)+8));
  const scale=Math.min(530/im.width,(bottom-top-gap-reserve)/im.height);
  const w=Math.round(im.width*scale),h=Math.round(im.height*scale);
  c.save();c.imageSmoothingEnabled=false;
  c.drawImage(im,Math.round((W-w)/2),top,w,h);c.restore();
  const textTop=top+h+gap;
  drawNoticeText(value,W/2,textTop,bottom,700,betrayalTextLayout(value,700,bottom-textTop));
}
function rescueIllustrationLayout(value,im){
  // Prefer readable body text; shrink the illustration to make room rather
  // than overlaying the words. Preserve the original image aspect ratio.
  const top=1176,bottom=1600,gap=14;
  const desired=noticeLayout(value,650,190);
  const reserve=Math.max(138,Math.min(190,desired.height*desired.scale));
  const scale=Math.min(440/im.width,(bottom-top-gap-reserve)/im.height);
  const w=Math.round(im.width*scale),h=Math.round(im.height*scale);
  return {x:Math.round((W-w)/2),y:top,w,h,textTop:top+h+gap,textBottom:bottom};
}
// Rewrap at the actual rendered width rather than shrinking a narrow block
// of already-wrapped lines. Keep other royal-message layouts unchanged.
function betrayalTextLayout(value,areaWidth,areaHeight){
  let best=null;
  for(const style of ['body','small']){
    const tile=fontMetrics[style].tile[1],step=tile+5;
    for(let pct=100;pct>=35;pct--){
      const scale=pct/100,rows=wrap(value,style,areaWidth/scale);
      const height=tile+Math.max(0,rows.length-1)*step;
      const longest=Math.max(1,...rows.map(line=>width(line,style)));
      if(height*scale>areaHeight||longest*scale>areaWidth)continue;
      if(!best||tile*scale>fontMetrics[best.style].tile[1]*best.scale)best={style,rows,step,height,scale};
      break;
    }
  }
  return best||noticeLayout(value,areaWidth,areaHeight);
}
function drawBetrayal(){
  header('An Alliance Broken',reportMonth);
  if(isPacific()){drawNoticeText(message,426,1180,1600,680);button('betrayal_ok','Continue',[165,1626,687,1716],'body',false,false,!noticeRankAnimating());return;}
  const im=img[campaignArt(isOneida()?'rev_fort.webp':'saxon_castle.png')],top=1168,scale=Math.min(440/im.width,190/im.height);
  const w=Math.round(im.width*scale),h=Math.round(im.height*scale);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,Math.round((W-w)/2),top,w,h);c.restore();
  const textTop=top+h+10,textBottom=1612,areaWidth=710;
  drawNoticeText(message,426,textTop,textBottom,areaWidth,betrayalTextLayout(message,areaWidth,textBottom-textTop));
  button('betrayal_ok','Continue',[165,1626,687,1716],'body',false,false,!noticeRankAnimating());
}
function showRandomEvent(event){
  const lord=SHORT[event.lord],human=event.lord===state.human;
  const possessive=human?'thy':lord+"'s";
  selected=0;
  if(event.action==='province_revolt'){
    const province=T[event.province][0];
    randomEventTitle='A Province Revolts';
    message=human?`${province} has risen in revolt against thee. The province is no longer under thy rule.`:`${province} has risen in revolt against ${lord}. The province is no longer under ${possessive} rule.`;
    if(event.castle_lost)message+=` ${human?'Thy':possessive} castle${event.garrison_lost?' and its garrison are lost.':' is lost.'}`;
    if(event.army_withdrew)message+=` ${human?'Thy':possessive} field army has returned to ${possessive} Stronghold.`;
    selected=event.province;
  }else if(event.action==='tax_robbery'){
    randomEventTitle='Robbers Strike';
    message=`Robbers have stolen ${event.gold_lost} gold from ${possessive} treasury.`;
  }else if(event.action==='sabotage'){
    randomEventTitle='Sabotage!';
    message=`A catapult in ${possessive} ${event.location==='home'?'Stronghold':'field army'} has been sabotaged.`;
  }
  aiRunning=false;mode='random_event';render();
}
function drawRandomEvent(){
  header(randomEventTitle,reportMonth);
  const im=img[isSeaPeople()?KNOWN_WORLD_RANDOM_ART[randomEventTitle]:campaignArt(isOneida()?(randomEventTitle==='A Province Revolts'?'union_congress.webp':'treason_dispatch.webp'):'revolt_council.webp')];
  if(isSeaPeople()){
    if(randomEventTitle==='Sabotage!')drawWorldTopNotice(message,im);
    else drawWorldSideNotice(message,im);
    button('random_event_ok','Continue',[165,1626,687,1716]);return;
  }
  if(isScots()&&['A Province Revolts','Robbers Strike','Sabotage!'].includes(randomEventTitle)){
    drawEnglandSideNotice(message,im);
    button('random_event_ok','Continue',[165,1626,687,1716]);
    return;
  }
  const scale=isScots()?Math.min(320/im.width,218/im.height):320/im.width,w=Math.round(im.width*scale),h=Math.round(im.height*scale);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,(W-w)/2,1168,w,h);c.restore();
  drawNoticeText(message,426,1168+h+12,1610,650);
  button('random_event_ok','Continue',[165,1626,687,1716]);
}
function drawNotice(){
  header(noticeTitle,status());
  if(isPacific()&&noticeTitle===BETRAYED_TITLE){
    drawNafanuaBlessingPortrait(true);
    boundedLines(betrayedTrustLines(),295,1174,1604,420,'small',5);
  }else if(isPacific()&&noticeTitle===NAFANUA_TITLE&&(message===NAFANUA_MESSAGES.grant||message===NAFANUA_MESSAGES.firstGrant)){
    drawNafanuaBlessingPortrait();
    if(message===NAFANUA_MESSAGES.firstGrant)boundedLines(NAFANUA_WARNING_PARAGRAPHS,295,1174,1604,420,'small',5);
    else drawNoticeText(message,298,1180,1600,390);
  }else if(noticeIllustration&&img[noticeIllustration]){
    const im=img[noticeIllustration];
    if(isSeaPeople()&&['world_victory_message.webp','world_conquest_complete.webp','world_stronghold_fallen.webp'].includes(noticeIllustration)){
      drawWorldTopNotice(message,im);
    }else if(isScots()&&['custom_victory_message.webp','custom_conquest_complete.webp','custom_stronghold_under_attack.webp'].includes(noticeIllustration)){
      drawEnglandSideNotice(message,im);
    }else{
      const r=rescueIllustrationLayout(message,im);
      c.save();c.imageSmoothingEnabled=false;
      c.drawImage(im,r.x,r.y,r.w,r.h);c.restore();
      drawNoticeText(message,426,r.textTop,r.textBottom,650);
    }
  }else if(noticePortrait&&(rescueDetails(noticePortrait)||([GOLD_RAID_TITLE,TRIAL_TITLE,UNION_TITLE].includes(noticeTitle)&&state.lords[noticePortrait]))){
    // The lady's portrait and text use disjoint columns. The portrait is
    // centered vertically in the available area and remains tappable.
    drawPortrait(noticePortrait,[546,1233,755,1546],false);
    drawNoticeText(message,306,1180,1600,440);
  }else{
    const hasPortrait=Boolean(noticePortrait&&(noticePortrait==='Robin Hood'||noticePortrait===state.world?.benefactor||state.lords[noticePortrait]));
    if(hasPortrait)drawPortrait(noticePortrait,[540,1177,753,1440]);
    drawNoticeText(message,hasPortrait?298:426,1180,1600,hasPortrait?390:650);
  }
  button('notice_ok','Continue',[165,1626,687,1708],'body',false,false,!atlanticReveal&&!vikingFlash&&!noticeRankAnimating());
}
// Animate only the existing leadership rank rectangle. Preserve the portrait,
// narrative, label, map and button exactly as before.
const LEADERSHIP_RANK_RECT=Object.freeze([514,1503,254,62]);
const LEADERSHIP_RANK_DURATION=2000;
function leadershipRankFrame(previous,rank,elapsed,reduced=false){
 const t=Math.max(0,Math.min(LEADERSHIP_RANK_DURATION,elapsed));
 const delta=TIERS.indexOf(rank)-TIERS.indexOf(previous);
 const normal={rank,alpha:1,scale:1,glow:0,ink:INK};
 if(!delta||reduced||t>=LEADERSHIP_RANK_DURATION)return normal;
 if(t<500)return {...normal,rank:previous};
 if(t<800)return {...normal,rank:previous,alpha:1-(t-500)/300};
 const tint=delta>0?'#a57409':'#a33929';
 if(t<1200){const p=(t-800)/400;return {...normal,alpha:p,glow:p,ink:tint};}
 // Two smooth, small pulses; the last frame returns to the exact original
 // text size and ink. Neither text nor glow may leave the old rank box.
 const p=(t-1200)/800,wave=Math.sin(2*Math.PI*p)**2,decay=1-p;
 return {...normal,scale:1+.10*wave,glow:decay*(.25+.75*wave),ink:p<.85?tint:INK};
}
function rankNoticeNarrative(value,rank){
 const pattern=new RegExp('(?:Thy|Your) leadership (?:is now|falls to|remains|has fallen from [A-Za-z]+ to) '+rank+'(?:, the lowest rank)?\\.?','i');
 return String(value).replace(pattern,'').trim();
}
function noticeRankAnimating(){return Boolean(noticeRankReveal&&noticeRankReveal.screen===mode&&noticeRankReveal.phase!==2);}
function beginNoticeRankReveal(value,explicit=null){
 noticeRankReveal=null;
 if(!state||!['notice','betrayal'].includes(mode)||!/\bleadership (?:is now|falls to|remains|has fallen from)\b/i.test(value))return;
 const e=explicit||[...state.ledger].reverse().find(e=>e.action==='leadership_rank_changed'&&e.lord===state.human&&e.id>rankRevealSeen);
 if(!e||rankNoticeNarrative(value,e.rank)===String(value).trim())return;
 rankRevealSeen=Math.max(rankRevealSeen,e.id||state.ledger.length);
 const reveal={previous:e.previous,rank:e.rank,screen:mode,phase:0,elapsed:0,reduced:Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)};
 noticeRankReveal=reveal;
 if(reveal.reduced||reveal.previous===reveal.rank){reveal.phase=2;reveal.elapsed=LEADERSHIP_RANK_DURATION;return;}
 const start=performance.now();let last=-Infinity;
 function frame(now){
   if(noticeRankReveal!==reveal||mode!==reveal.screen)return;
   reveal.elapsed=Math.min(LEADERSHIP_RANK_DURATION,now-start);
   if(reveal.elapsed>=LEADERSHIP_RANK_DURATION){reveal.phase=2;render();return;}
   if(reveal.rect&&now-last>=32){last=now;drawLeadershipRank(reveal);}
   requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
function drawLeadershipRank(r,capture=false){
 const [x,y,w,h]=r.rect||LEADERSHIP_RANK_RECT;
 if(capture){
   if(!r.backdrop){r.backdrop=document.createElement('canvas');}
   if(r.backdrop.width!==w)r.backdrop.width=w;
   if(r.backdrop.height!==h)r.backdrop.height=h;
   const bg=r.backdrop.getContext('2d');bg.clearRect(0,0,w,h);
   bg.drawImage(gameCanvas,x,y,w,h,0,0,w,h);
 }else if(r.backdrop)c.drawImage(r.backdrop,x,y);
 const f=leadershipRankFrame(r.previous,r.rank,r.elapsed||0,r.reduced);
 if(f.alpha<=0)return;
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 c.globalAlpha=f.alpha;
 if(f.glow){c.shadowColor=TIERS.indexOf(r.rank)>TIERS.indexOf(r.previous)?'#ffde58':'#ef6751';c.shadowBlur=3+8*f.glow;}
 const cx=x+w/2,cy=y+h/2;
 c.translate(cx,cy);c.scale(f.scale,f.scale);
 boundedLine(f.rank,0,-h/(2*f.scale),'body',w/f.scale,h/f.scale,f.ink);
 c.restore();
}
function drawLuauResult(){
  const r=luauReveal;
  header(r.kind==='wrath'?'A Kingdom Divided':r.kind==='union'?PACIFIC_UNION_TITLE:'A Chief of Renown',status());
  const l=state.human,im=portraitPath(l),x=554,y=1178,w=174,h=212;
  c.strokeStyle='#61391f';c.lineWidth=5;c.strokeRect(x-3,y-3,w+6,h+6);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,...pacificSetupCrop(l,im,w,h),x,y,w,h);c.restore();
  boundedLine(l,x+w/2,1400,'small',274,53,INK);
  boundedLine('Leadership',x+w/2,1456,'small',250,42,INK);
  drawLeadershipRank(r,true);
  drawNoticeText(r.kind==='wrath'?r.text:r.kind==='union'?'Thou hast earned the allegiance of another kingdom. Its lands and warriors are now thine. Thirty additional warriors await thee at thy newly acquired stronghold.':'As fire dancers perform, thou dost feast with thy warriors and speak of unity among the islands. Thy generosity earns their admiration.',294,1180,1600,416);
  button('luau_result_ok','Continue',[165,1626,687,1708],'body',false,false,r.phase===2);
}
function showLuauResult(){
  const r=luauReveal;if(!r)return;
  noticeRankReveal=null;rankRevealSeen=state.ledger.length;mode='luau_result';r.phase=0;r.elapsed=0;r.reduced=Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  const started=performance.now();let last=-Infinity;
  render();
  // Only repaint the tiny text rectangle during animation; redraw the full
  // screen once at completion to enable the original Continue button.
  function frame(now){
    if(mode!=='luau_result'||luauReveal!==r)return;
    r.elapsed=Math.min(LEADERSHIP_RANK_DURATION,now-started);
    if(r.elapsed>=LEADERSHIP_RANK_DURATION){r.phase=2;render();return;}
    if(!r.reduced&&r.previous!==r.rank&&now-last>=32){last=now;drawLeadershipRank(r);}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function nafanuaPreviouslyBlessed(){return state.ledger.some(e=>e.action==='robin_pledged'&&e.lord===state.human);}
function betrayedTrustLines(){
  const warned=nafanuaPreviouslyBlessed();
  return ['Didst thou think thy deeds were hidden from me?',warned?"I warned thee against seeking Fa'amategataua, yet thou hast defied my command.":"Thou hast stolen Fa'amategataua, a weapon no mortal should command.",warned?'Depart. Thou shalt receive no further favor from me.':'Depart. Thou shalt receive no favor from me.'];
}
function startPacificWrath(returnTo){
  if(!state.pacificWrathDue()||wrathPlan)return false;
  wrathPlan=state.pacificWrathPlan();if(!wrathPlan)return false;
  wrathReturn=returnTo;wrathResult=null;wrathFlashing=false;wrathFlashVisible=false;
  aiRunning=false;clearVisualState();sceneShow(WRATH_ART.storm,'__wrath_next__');return true;
}
function advancePacificWrathScene(){
  if(scene===WRATH_ART.storm){sceneShow(WRATH_ART.emerges,'__wrath_next__');return;}
  if(scene===WRATH_ART.emerges){sceneShow(WRATH_ART.reclaimed,'__wrath_next__');return;}
  if(scene!==WRATH_ART.reclaimed||!wrathPlan||!state.reclaimPacificWeapon())return;
  const game=state,plan=wrathPlan;mode='pacific_wrath_revolt';wrathFlashing=true;wrathFlashVisible=true;render();
  let ticks=0;
  const timer=setInterval(()=>{
    if(state!==game||wrathPlan!==plan||mode!=='pacific_wrath_revolt'){clearInterval(timer);return;}
    if(++ticks>=6){
      clearInterval(timer);wrathFlashing=false;wrathFlashVisible=false;
      wrathResult=state.resolvePacificWrath(plan);if(wrathResult?.restored)queueIndex=queue.length;clearVisualState();render();return;
    }
    wrathFlashVisible=!wrathFlashVisible;render();
  },160);
}
function drawPacificWrathRevolt(){
  header('The Islands Revolt',status());
  boundedLines(["Word of Nafanua's wrath spreads across the islands. Thy former partner renounces the union, and warriors abandon thy banners.",'Thy kingdom crumbles before thee!'],426,1180,1600,650,'body',8);
  button('pacific_wrath_ok','Continue',[165,1626,687,1708],'body',false,false,!wrathFlashing&&Boolean(wrathResult));
}
function drawPacificChallengeOffer(){
  header(PACIFIC_CHALLENGE_TITLE,status());
  const ally=state.pacific_challenge.ally,im=portraitPath(ally),x=548,y=1180,w=194,h=270;
  c.strokeStyle='#61391f';c.lineWidth=5;c.strokeRect(x-3,y-3,w+6,h+6);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,...pacificSetupCrop(ally,im,w,h),x,y,w,h);c.restore();
  boundedLine(ally,x+w/2,1458,'small',262,60,INK);
  boundedLines(["Ancient legends speak of Fa'amategataua, a weapon fashioned by Nafanua herself.","Retrieve it from the sacred caverns of Savai'i, and my lands and warriors shall be thine."],294,1178,1526,416,'small',7);
  button('pacific_challenge_yes','Accept the Challenge',[112,1538,740,1626]);
  button('pacific_challenge_no','Decline the Challenge',[112,1634,740,1722]);
}
function advancePacificChallengeScene(){
  const art=PACIFIC_CHALLENGE_ART,q=state.pacific_challenge;
  if(scene===art.cavern&&q.status==='accepted'){sceneShow(art.weapon,'__pacific_challenge_next__');return;}
  if(scene===art.weapon&&state.retrievePacificWeapon()){sceneShow(art.retrieval,'__pacific_challenge_next__');return;}
  if(scene===art.retrieval&&q.status==='retrieved'){sceneShow(art.union,'__pacific_challenge_next__');return;}
  if(scene===art.union&&q.status==='retrieved'){
    const previous=state.rank(state.human);
    state.maidenUnion(q.ally);const rank=state.changeRank(state.human,1,{reason:'pacific_weapon_union',ally:q.ally});
    clearVisualState();luauReveal={kind:'union',previous,rank,phase:0};showLuauResult();return;
  }
}
function drawInvitation(maiden){
  if(!maiden&&isPacific()){
    header(LUAU_TITLE,status());
    drawFittedIllustration(img[LUAU_CHIEF],530,1190,755,1500);
    drawNoticeText('Warriors, elders and chiefs gather to feast and honor their ancestors. Wilt thou attend?',300,1180,1526,400);
    button('tournament_yes','Attend the Luau',[112,1538,740,1626]);
    button('tournament_no','Decline Invitation',[112,1634,740,1722]);return;
  }
  if(!maiden&&isSeaPeople()){
    header(SEA_DEBT_TITLE,status());
    const im=img['sea_debt_ship_close'];
    const scale=Math.min(320/im.width,174/im.height);
    const iw=Math.round(im.width*scale),ih=Math.round(im.height*scale);
    c.save();c.imageSmoothingEnabled=false;c.drawImage(im,Math.round((W-iw)/2),1176,iw,ih);c.restore();
    drawNoticeText('A great tempest has ravaged our fleet. Far from home, we seek timber and craftsmen to repair our ships. Wilt thou grant us aid?',426,1176+ih+10,1526,680);
    button('tournament_yes','Grant Thy Aid',[112,1538,740,1626]);
    button('tournament_no','Refuse Their Request',[112,1634,740,1722]);return;
  }
  if(!maiden&&isScots()){
    header(LONGBOW_TITLE,status());
    const herald=img['longbow_invitation.webp'];
    const invitation='Heralds proclaim a grand contest of the longbow. The finest archers in England shall gather to prove their skill. Wilt thou compete for honor and renown?';
    const scale=Math.min(300/herald.width,154/herald.height);
    const iw=Math.round(herald.width*scale),ih=Math.round(herald.height*scale);
    c.save();c.imageSmoothingEnabled=false;c.drawImage(herald,Math.round((W-iw)/2),1176,iw,ih);c.restore();
    drawNoticeText(invitation,426,1176+ih+10,1526,680);
    button('tournament_yes','Enter the Contest',[112,1538,740,1626]);
    button('tournament_no','Decline the Invitation',[112,1634,740,1722]);return;
  }
  if(!maiden&&isOneida()){
    header('A Military Muster',status());
    boundedLines(['The commanders gather for a military muster.','Demonstrate your marksmanship before the assembled troops and earn their respect.','Will you enter the competition?'],426,1190,1526,680,'body',12);
    button('tournament_yes','Enter the Muster',[112,1538,740,1626]);
    button('tournament_no','Decline Invitation',[112,1634,740,1722]);return;
  }
  if(maiden&&isOneida()){
    const ally=pendingMaiden;
    header(UNION_TITLE,status());
    drawPortrait(ally,[540,1207,740,1436]);
    boundedLines([`Word comes from ${ally}.`,'Our separate territories cannot long withstand the forces of the Crown.','Let us convene a Congress and establish a union for our common defense.'],300,1180,1526,420,'small',6);
    button('maiden_yes','Convene the Congress',[112,1538,740,1626]);
    button('maiden_no','Decline the Proposal',[112,1634,740,1722]);
    return;
  }
  if(maiden&&isScots()){
    const ally=pendingMaiden;
    header(TRIAL_TITLE,status());
    drawPortrait(ally,[540,1207,740,1436]);
    boundedLines([`Word comes from ${ally}.`,`The realm of ${ally} shall unite with thine, shouldst thou defeat its greatest champion in single combat.`,'Wilt thou accept the challenge?'],300,1180,1526,420,'small',6);
    button('maiden_yes','Accept the Challenge',[112,1538,740,1626]);
    button('maiden_no','Refuse the Challenge',[112,1634,740,1722]);
    return;
  }
  if(maiden&&isSeaPeople()){
    const {ally,enemy}=state.world.goldRaid;
    header(GOLD_RAID_TITLE,status());
    drawPortrait(ally,[540,1207,740,1436]);
    boundedLines([`Word comes from ${ally}.`,`Imperialist raiders of ${enemy}'s realm have stolen gold from Sovereign subjects.`,`Wilt thou retrieve the gold and return it to the Sovereigns?`],300,1180,1526,420,'small',6);
    button('maiden_yes','Retrieve the Gold',[112,1538,740,1626]);
    button('maiden_no','Refuse the Plea',[112,1634,740,1722]);
    return;
  }
  header(maiden?(state.world?(state.world.sixRealms&&SIX_ROSTER[state.human]?.originalLady?'A Lord in Peril':state.world.kind==='united-states'?'A Captive in Peril':'A Royal Rescue'):'A Saxon Lady in Peril'):'A Tournament',status());
  if(maiden){
    drawPortrait(pendingMaiden,[540,1207,740,1436]);
    const paragraphs=[
      'Word comes from the house of '+SHORT[pendingMaiden]+'.',
      state.world?state.lady+' is held at '+T[state.world.rescue.captiveHome][0]+' Stronghold.':state.lady+' is held by the Normans.',
      state.world?'Wilt thou ride to the rescue?':'Wilt thou ride to her aid?'
    ];
    boundedLines(paragraphs,291,1194,1526,380,'small',6);
  }else{
    boundedLines(['A tournament has been called.','All the lords gather to joust.','Fame awaits the bold of heart.','Wilt thou ride in the lists?'],426,1190,1526,680,'body',12);
  }
  button(maiden?'maiden_yes':'tournament_yes',maiden?(state.world?'Ride to the rescue':'Ride to her aid'):'Enter Tournament',[112,1538,740,1626]);
  button(maiden?'maiden_no':'tournament_no',maiden?'Refuse the plea':'Decline Invitation',[112,1634,740,1722]);
}
function drawAi(){header('The Lords\' Turns',status());boundedLines([aiMessage||'The other lords prepare their orders.'],426,1200,1680,690,'small',8);}
// The engine starts at turn zero: the second human turn is turn one.
const SECOND_GUIDE_TARGETS={build:'army',buy_soldiers:'plus:soldiers',buy_confirm:'buy'};
const isCorrectiveGuide=()=>guide==='help_troops'||guide==='help_catapult';
// Derive each next step from the actual army, reserves and treasury rather
// than sending the player toward a disabled control or an illegal move.
function correctiveGuideTarget(){
  if(!isCorrectiveGuide()||!state)return null;
  const p=state.lords[state.human],cat=guide==='help_catapult',r=state.castleReserve(state.human);
  const has=a=>Boolean(a&&(cat?a.catapults>0:a.soldiers+a.knights>0));
  if(has(p.campaign_army))return null;
  const local=has(r),home=has(p.home_army);
  const returnHome=p.campaign_province!==p.home_province&&state.legalMove(state.human,p.home_province)[0];
  const canBuy=p.treasury>=(cat?PRICES.catapults:PRICES.soldiers);
  const canRecruit=canBuy&&(p.campaign_province===p.home_province||returnHome);
  if(mode==='transfer'){
    const u=cat?'catapults':r?.soldiers>0?'soldiers':'knights';
    const staged=cat?transferDraft.catapults>0:p.campaign_army.soldiers+transferDraft.soldiers+p.campaign_army.knights+transferDraft.knights>0;
    return staged?{key:'transfer_confirm'}:local?{key:'transfer_right:'+u}:{key:'back'};
  }
  if(mode==='army'){
    if(local||home)return {key:'back'};
    const u=cat?'catapults':'soldiers';
    if(cat?quantity.catapults>0:quantity.soldiers+quantity.knights>0)return {key:'buy'};
    return canRecruit?{key:'plus:'+u}:null;
  }
  if(mode==='move'){
    if(local)return {key:'transfer'};
    if(home&&returnHome)return {province:p.home_province};
    return canRecruit?{key:'back'}:null;
  }
  if(mode==='conquest'){
    if(local)return {key:'transfer'};
    if(home&&returnHome)return {key:'move'};
    return canRecruit?{key:'back'}:null;
  }
  if(mode==='orders'){
    if(local||(home&&returnHome))return {key:'conquest'};
    return canRecruit?{key:'army'}:null;
  }
  return null;
}
function showCorrectiveGuide(kind){guide=kind;guideTarget=0;guideTicks=0;}
function movementNotice(why){
  if(why==='The army is already there'||why==='Choose a territory'){render();return;}
  const p=state.lords[state.human],r=state.castleReserve(state.human);
  if(why==='Transfer soldiers or knights before marching'){
    const local=r&&(r.soldiers+r.knights>0);
    const extra=local?'':p.campaign_province===p.home_province&&p.treasury>=PRICES.soldiers?' Recruit soldiers at Build Army first.':' Thy army needs soldiers or knights at its present location.';
    alertText(why+extra,'move');return;
  }
  if(why.startsWith('You need a catapult to siege this ')){
    const extra=r?.catapults>0?' Transfer one from thy garrison.':p.home_army.catapults>0?' A catapult awaits at thy Stronghold.':' A catapult costs '+PRICES.catapults+' gold at Build Army.';
    alertText(why+'.'+extra,'move');return;
  }
  alertText(why,'move');
}
function startSecondGuide(){
 if(mode==='orders'&&state?.turn===1&&!secondGuideStarted){
   secondGuideStarted=true;if(!isCorrectiveGuide()){guide='build';guideTicks=0;}
 }
}
function secondGuideTap(key){
 if(!Object.hasOwn(SECOND_GUIDE_TARGETS,guide))return;
 if(mode==='orders'&&guide==='build'&&key==='army'){guide='buy_soldiers';return;}
 // Any purchase adjustment, even a different unit or a minus, leads to Confirm.
 if(mode==='army'&&(guide==='buy_soldiers'||guide==='buy_confirm')&&/^(plus|minus):/.test(key)){
   guide='buy_confirm';return;
 }
 // Confirm finishes the tutorial; any unrelated button dismisses it for this turn.
 guide='off';
}
function drawGuide(){if(guide==='off'||!['orders','conquest','transfer','move','army'].includes(mode)||(guide==='border_hint'&&mode!=='move'))return;let target={conquest:'conquest',transfer:'transfer',plus:'transfer_right:soldiers',confirm:'transfer_confirm',move:'move',...SECOND_GUIDE_TARGETS}[guide],btn=buttons.find(b=>b.key===target);const correction=correctiveGuideTarget();if(isCorrectiveGuide()&&!correction)return;if(correction?.key)btn=buttons.find(b=>b.key===correction.key);let x,y;if(guide==='province'||guide==='border_hint'||correction?.province){const id=correction?.province||guideTarget;let pt=mapInfo?.type==='random'?mapInfo.horses[id]:HORSES[id];if(!pt)return;[x,y]=isPacificMap(mapInfo)?pacificPoint(pt):pt;y-=37;}else if(btn){x=(btn.rect[0]+btn.rect[2])/2;y=btn.rect[1]-23;}else return;c.fillStyle='#ffd34f';c.strokeStyle=uiColor('#5e3513');c.lineWidth=4;let dy=Math.sin(guideTicks/3)*8;c.beginPath();c.moveTo(x-18,y-35+dy);c.lineTo(x+18,y-35+dy);c.lineTo(x+18,y-10+dy);c.lineTo(x+29,y-10+dy);c.lineTo(x,y+17+dy);c.lineTo(x-29,y-10+dy);c.lineTo(x-18,y-10+dy);c.closePath();c.fill();c.stroke();}
function render(){warbandPulsePoint=null;try{renderFrame();}finally{syncWarbandPulse();}}
function renderFrame(){if(!fontMetrics)return;startSecondGuide();gameCanvas.style.touchAction=(['report','army','transfer','map_gallery'].includes(mode)||(mode==='setup'&&isSixSetup()))?'none':'manipulation';buttons.length=0;c.clearRect(0,0,W,H);if(mode==='splash'){fullScreen('title_splash.png');return;}if(mode==='scene'){if(isPacific()&&scene===WRATH_ART.throne)drawNafanuaAudience(true);else if(isPacific()&&(Object.hasOwn(PACIFIC_CHALLENGE_CAPTIONS,scene)||Object.hasOwn(WRATH_CAPTIONS,scene)||Object.values(PACIFIC_ENDING_ART).includes(scene)))drawPacificChallengeScene(scene);else if(isPacific()&&(scene===LUAU_ARRIVAL||scene===LUAU_FIRE))drawLuauScene(scene);else if(scene===NAFANUA_ART&&isPacific())drawNafanuaAudience();else if(scene==='oneida_audience'&&isOneida())drawOneidaAudience();else if(scene==='scots_audience'&&isScots())drawScotsAudience();else if(scene==='sea_people_audience'&&isSeaPeople())drawSeaPeopleAudience();else if(scene==='world_forest_audience'&&state?.world)drawWorldForestAudience();else fullScreen(scene,sceneOverlay);return;}if(mode==='setup'){renderSetup();return;}if(mode==='map_gallery'){renderMapGallery();return;}if(mode==='upload_preview'){renderUploadPreview();return;}if(mode==='profile'){drawCharacterProfile();return;}if(mode==='profile_image'){drawEnlargedProfile();return;}renderMap();switch(mode){case 'orders':drawOrders();break;case 'read':drawRead();break;case 'conquest':drawConquest();break;case 'army':drawArmy();break;case 'castle_pick':drawCastlePick();break;case 'transfer':drawTransfer();break;case 'move':drawMove();break;case 'battle':drawBattle();break;case 'passage':drawPassage();break;case 'report':drawReport();break;case 'history':drawHistory();break;case 'accounts':drawAccounts();break;case 'notice':drawNotice();break;case 'random_event':drawRandomEvent();break;case 'betrayal':drawBetrayal();break;case 'tournament_offer':drawInvitation(false);break;case 'luau_result':drawLuauResult();break;case 'pacific_wrath_revolt':drawPacificWrathRevolt();break;case 'pacific_ending':drawPacificEnding();break;case 'pacific_challenge_offer':drawPacificChallengeOffer();break;case 'maiden_offer':drawInvitation(true);break;case 'ai_phase':drawAi();break;}drawGuide();}
function alertText(s,back=mode,face=null,illustration=null,title='A Royal Message'){noticeTitle=title;message=s;backMode=back;noticePortrait=isPacific()?(state.lords[face]?face:null):(classicPortraitCampaign()&&face==='Robin Hood'||options.map==='random'&&NORMANS.includes(face))?null:face;noticeIllustration=isPacific()?(illustration===LUAU_FIRE?illustration:null):campaignArt(illustration);mode='notice';beginNoticeRankReveal(s);render();}
function sceneShow(file,returnMode=mode,notice='',noticeBack=returnMode,overlay=''){scene=campaignArt(file);sceneReturn=returnMode;sceneNotice=notice;sceneNoticeBack=noticeBack;sceneOverlay=overlay;mode='scene';render();}
function drawPacificEnding(){
  const win=state.outcome==='victory',stats=pacificEndingStats(state),l=state.human,im=portraitPath(l),x=120,y=1184,w=218,h=270;
  header(win?'Sovereign of the Islands':'Thy Reign Has Ended',status());
  c.strokeStyle='#61391f';c.lineWidth=5;c.strokeRect(x-3,y-3,w+6,h+6);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,...pacificSetupCrop(l,im,w,h),x,y,w,h);c.restore();
  buttons.push({key:'profile:'+l,rect:[x-3,y-3,x+w+3,y+h+3]});
  boundedLine(l,560,1180,'name',374,68,INK);
  boundedLine('Leadership',560,1250,'small',340,48,LIGHT);
  boundedLine(stats.rank,560,1300,'body',340,58,INK);
  boundedLine('Rivals defeated: '+stats.rivals,560,1370,'small',360,44,INK);
  boundedLine('Reign: '+stats.reign,560,1421,'small',360,44,INK);
  boundedLine('Territories: '+stats.territories,560,1472,'small',360,44,INK);
  button('history','Chronicle',[165,1534,687,1616]);
  button('pacific_ending_done','The End',[165,1630,687,1722]);
}
function showEnding(){
  if(isPacific()){if(startPacificWrath('orders'))return;clearVisualState();guide='off';selected=0;storyBegin(pacificEndingSteps(state.outcome),'pacific_ending');return;}
  if(isOneida()){
    if(state.outcome==='victory'){
      storyBegin([
        ['text_top','The forces of the Crown have been overcome. The territories stand united, and a new republic rises. Independence is won!','rev_victory.webp','Independence Won'],
        ['scene','rev_victory.webp'],
        ['text','The cause of liberty endures. A new republic begins.',null,'Independence Won']
      ],'setup');
    }else if(state.outcome==='defeat'){
      storyBegin([['text_top','Your headquarters has fallen. The forces of the Crown prevail, and the cause of independence has been defeated.','rev_defeat.webp','The Revolution Defeated'],['scene','rev_defeat.webp']],'setup');
    }
    return;
  }
  if(isSeaPeople()){
    if(state.outcome==='victory')storyBegin([
      ['text_top','The last Imperialist ruler has fallen! The Known World stands united beneath thy banner.','victory_message.png','Victory'],
      ['scene','the_end.png'],
      ['text_top','Thy conquest is complete. A new reign begins.','conquest_complete.jpg','Conquest Complete']
    ],'setup');
    else if(state.outcome==='defeat')sceneShow('home_castle_fallen.png','__new_campaign__','','','The End');
    return;
  }
  if(state.outcome==='victory'){
    storyBegin([
      ['text_top','The last Norman lord has fallen! England is freed from Norman rule, and the crown is thine.','victory_message.png'],
      ...(state.vikingsDepartureDue()?[['action','vikings_departure'],['text','With England united beneath thy crown, Halfdan Ragnarsson and his Vikings flee the land. Their occupied territories are abandoned.','', 'The Vikings Flee']]:[]),
      ['scene','the_end.png'],
      ['text_top','Thy conquest is complete. A new reign begins.','conquest_complete.jpg']
    ],'setup');
  }else if(state.outcome==='defeat'){
    sceneShow('home_castle_fallen.png','__new_campaign__','','','The End');
  }
}
function storyBegin(steps,ending='orders'){story=steps;storyEnd=ending;storyNext();}
function storyNext(){if(!story.length){if(storyEnd==='orders'){enterOrders(false);return;}if(storyEnd==='__resume_orders__'){enterOrders(true);return;}if(storyEnd==='__resume_report__'){finishReport();return;}if(storyEnd==='setup')freshSetup();else mode=storyEnd;render();return;}let [kind,payload,art,title]=story.shift();if(kind==='text')alertText(payload,'__story__',null,null,title);else if(kind==='text_top')alertText(payload,'__story__',null,art,title);else if(kind==='text_portrait'){const show=()=>alertText(payload,'__story__',art,null,title);if(title===TREASON_TITLE&&art===ARNOLD&&arnoldOldColor)showArnoldTerritoryFlash(show);else show();}else if(kind==='atlantic_reveal')showAtlanticReveal();else if(kind==='viking_reveal')showVikingReveal(payload);else if(kind==='scene')sceneShow(payload,'__story__');else if(kind==='action'){if(payload==='union'){state.maidenUnion(pendingMaiden);pendingMaiden=null;}else if(payload==='vikings_departure'){state.departVikings();clearVisualState();}else if(payload==='arnold_betrayal'){const oldColor=[...state.colors[ARNOLD]];if(!state.betrayArnold())throw Error('Arnold betrayal no longer available');arnoldOldColor=oldColor;clearVisualState();}storyNext();}}
function showVikingInvasion(){
  const landing=state.viking_rng.choice(state.vikingLandingOptions());
  storyBegin([
    ['text_top','Grave tidings arrive from the coast. Norse longships have been sighted upon the horizon. The people flee inland as the raiders draw near.','viking_warning_close',VIKING_TITLE],
    ['scene','viking_landing.webp'],
    ['text_top',`The Norsemen have stormed ashore and seized the lands of ${T[landing][0]}. ${state.vikingStartingSoldiers()} warriors now march beneath their banner.`,'viking_landing_close',VIKING_TITLE],
    ['viking_reveal',landing],
    ['text_portrait','We bow to no king and swear fealty to no crown. These lands are ours by right of conquest. Let none stand in our path.',VIKINGS,VIKING_TITLE]
  ],'__resume_orders__');
}
function showVikingReveal(landing){
  const previous=state.provinces[landing].owner;
  const oldColor=[...(state.colors[previous]||[157,119,66])];
  if(state.spawnVikings(landing)!==landing)throw Error('Viking landing is not available');
  clearVisualState();
  const effect={oldColor,useOld:true};vikingFlash=effect;
  alertText('The raven banner now flies upon English soil. The invaders have established their foothold.','__story__',null,'viking_raven_banner.svg',VIKING_TITLE);
  let frame=0;
  const interval=setInterval(()=>{
    if(vikingFlash!==effect){clearInterval(interval);return;}
    if(++frame>=12){clearInterval(interval);vikingFlash=null;render();return;}
    effect.useOld=frame%2===0;render();
  },180);
}
function showVikingUpdates(){
  if(!isScots()||!state.viking_spawned)return false;
  // Later Viking attacks appear only on the map and in the monthly report.
  // Retain the one-time notice when the Vikings are finally defeated.
  const events=state.ledger.filter(e=>e.id>vikingNoticeThrough&&e.action==='vikings_defeated');
  if(!events.length)return false;
  vikingNoticeThrough=events[events.length-1].id;
  storyBegin([['text','The raven banner has fallen. The surviving Norsemen flee to their longships, and their threat to England is ended.',null,VIKING_TITLE]],'__resume_report__');
  return true;
}
function showNewWorldDiscovery(){
  storyBegin([
    ['text_top','Mariners return with wondrous tidings. Beyond the western ocean lie distant shores. A passage across the Atlantic may yet be found.','discovery_charts.webp',DISCOVERY_TITLE],
    ['text_top','After many weeks upon the open sea, the mariners have reached the western continent. Their charts reveal a passage from West Africa to Brazil!','discovery_voyage.webp',DISCOVERY_TITLE],
    ['atlantic_reveal'],
    ['text','From this day forth, armies may voyage between West Africa and Brazil. The western ocean no longer divides these lands.',null,DISCOVERY_TITLE]
  ],'__resume_orders__');
}
function showAtlanticReveal(){
  if(!state.discoverNewWorld())throw Error('Atlantic passage is not available');
  clearVisualState();
  const effect={progress:0,highlight:true,pulse:false};atlanticReveal=effect;
  alertText('A new route across the western ocean is revealed!','__story__',null,null,'The Atlantic Passage');
  let frame=0;
  const interval=setInterval(()=>{
    if(atlanticReveal!==effect){clearInterval(interval);return;}
    frame++;
    if(frame>=14){clearInterval(interval);atlanticReveal=null;render();return;}
    effect.highlight=frame<4&&frame%2===0;
    effect.progress=Math.min(1,Math.max(0,(frame-2)/9));
    effect.pulse=frame===12;
    render();
  },150);
}
function showArnoldTerritoryFlash(showNotice){
  const oldColor=arnoldOldColor;arnoldOldColor=null;
  if(!oldColor){showNotice();return;}
  // Six old/new color cycles at 180 ms per state (2.16 seconds).
  // Only Arnold's territories change; input is locked while the effect plays.
  const effect={oldColor,useOld:true};arnoldFlash=effect;
  showNotice();
  let frame=0;
  const interval=setInterval(()=>{
    if(arnoldFlash!==effect){clearInterval(interval);return;}
    if(++frame>=12){clearInterval(interval);arnoldFlash=null;render();return;}
    effect.useOld=frame%2===0;render();
  },180);
}
function showArnoldBetrayal(){
  storyBegin([
    ['text_top','Grave news reaches the Congress. Benedict Arnold, once counted among our most trusted commanders, has entered into secret dealings with the Crown.','treason_dispatch.webp',TREASON_TITLE],
    ['text_top','In exchange for rank and reward, Arnold has abandoned the cause of liberty and pledged his allegiance to the Crown.','treason_meeting.webp',TREASON_TITLE],
    ['action','arnold_betrayal'],
    ['scene',ARNOLD_LOYALIST_ASSET],
    ['text_portrait','Benedict Arnold has joined the Loyalists, bringing all territories under his command with him. His betrayal has strengthened the enemy, but the cause of independence endures.',ARNOLD,TREASON_TITLE]
  ],'__resume_orders__');
}
function enterOrders(begin=false){if(startPacificWrath('orders'))return;if(state.checkEnd()){showEnding();return;}mode='orders';selected=0;if(isPacific()){if(begin&&state.offerPacificChallenge()){sceneShow(PACIFIC_CHALLENGE_ART.messenger,'pacific_challenge_offer');return;}if(begin&&state.tournament_pending&&!state.tournament_held){sceneShow(LUAU_ARRIVAL,'tournament_offer');return;}render();return;}if(isOneida()&&state.arnoldBetrayalDue()){showArnoldBetrayal();return;}if(isSeaPeople()&&state.newWorldDiscoveryDue()){showNewWorldDiscovery();return;}if(isScots()&&state.vikingArrivalDue()){showVikingInvasion();return;}if(begin){let ally=state.maidenCandidate();if(ally&&isSeaPeople()){const raid=goldRaidTarget(state,ally);if(raid)state.world.goldRaid=raid;else ally=null;}else if(ally&&state.world&&!isScots()&&!isOneida()){const rescue=(state.world.sixRealms?sixRealmsRescue:royalRescue)(state,state.maidenCandidates(),new Rng((state.seed^0x8ad35cb1^state.turn)>>>0));if(rescue){state.world.rescue=rescue;state.lady=rescue.name;ally=rescue.ally;}else ally=null;}if(ally){pendingMaiden=ally;mode='maiden_offer';state.tournament_pending=false;}else if(state.tournament_pending&&!state.tournament_held){if(isSeaPeople()){sceneShow('sea_debt_arrival.webp','tournament_offer','','tournament_offer','sea_debt_intro');return;}mode='tournament_offer';}}render();}
// Randomly shuffle all four ladies once per block of four new campaigns.
// Keep unused selections across browser reloads, and avoid a repeat at the
// boundary between blocks. In private browsing, retain the bag in memory.
const LADY_BAG_KEY='crown.ladyShuffle.v1';
let ladyBag={remaining:[],last:null},ladyBagLoaded=false;
function chooseCampaignLady(){
  const names=Object.keys(LADIES);
  if(!ladyBagLoaded){
    ladyBagLoaded=true;
    try{
      const saved=JSON.parse(localStorage.getItem(LADY_BAG_KEY)||'null');
      if(saved&&Array.isArray(saved.remaining)&&saved.remaining.every(n=>names.includes(n))&&
         new Set(saved.remaining).size===saved.remaining.length&&saved.remaining.length<names.length&&
         names.includes(saved.last)&&!saved.remaining.includes(saved.last)){
        ladyBag={remaining:[...saved.remaining],last:saved.last};
      }
    }catch(_){}
  }
  if(!ladyBag.remaining.length){
    ladyBag.remaining=[...names];
    for(let i=ladyBag.remaining.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [ladyBag.remaining[i],ladyBag.remaining[j]]=[ladyBag.remaining[j],ladyBag.remaining[i]];
    }
    // Keep the next choice random among the other three across bag boundaries.
    if(ladyBag.remaining[0]===ladyBag.last){
      const j=1+Math.floor(Math.random()*(names.length-1));
      [ladyBag.remaining[0],ladyBag.remaining[j]]=[ladyBag.remaining[j],ladyBag.remaining[0]];
    }
  }
  const lady=ladyBag.remaining.shift();
  ladyBag.last=lady;
  try{localStorage.setItem(LADY_BAG_KEY,JSON.stringify(ladyBag));}catch(_){}
  return lady;
}
function startCampaign(){stopSixMomentum();noticeRankReveal=null;rankRevealSeen=0;luauReveal=null;wrathPlan=null;wrathResult=null;wrathFlashing=false;wrathFlashVisible=false;wrathReturn='orders';arnoldOldColor=null;arnoldFlash=null;atlanticReveal=null;vikingFlash=null;vikingNoticeThrough=0;let seed=(Math.random()*4294967296)>>>0;mapInfo=options.map==='upload'?acceptedUpload:options.map==='random'?acceptedRandom:null;if(options.map==='upload'&&!mapInfo)throw Error('Choose an uploaded kingdom first.');if(options.map==='random'&&!mapInfo){openRandomPreview();return;}outlineCache.clear();pacificLandRaster=null;pacificLandAnchors=null;let world=null;if(isWorldSetup()){if(!worldSetupChoices.length)resetWorldChoices();const rosterRng=new Rng((seed^0x49a6c21b)>>>0),enemyRanks=NORMANS.map(n=>START_RANK[n]);const prepared=isSixSetup()?prepareSixRealms(mapInfo,SIX_ROSTER,options.character,rosterRng,SAXON,NORMAN,options.difficulty):isPacificSetup()?preparePacific(mapInfo,worldSetupChoices,options.character,rosterRng):isHistoricalUSA()?prepareUSA(mapInfo,worldSetupChoices,options.character,rosterRng,SAXON,NORMAN,enemyRanks,options.difficulty):isHistoricalEngland()?prepareEngland(mapInfo,worldSetupChoices,options.character,rosterRng,SAXON,NORMAN,enemyRanks):prepareWorld(mapInfo,worldSetupChoices,options.character,rosterRng,minimumAssignment,SAXON,NORMAN,enemyRanks);mapInfo=prepared.map;world=prepared.world;}
  assignCampaignNames();if(world)activeIdentity={...activeIdentity,forest:world.kind==='pacific-islands'?'Sacred Realm':world.forest};state=new CrownState({seed,difficulty:options.difficulty,humanChoice:options.character,neighbors:mapInfo?.neighbors||ENGLAND,ladyChoice:world||isPacificMap(mapInfo)?null:chooseCampaignLady(),world,mechanicsOnly:isPacificMap(mapInfo)||world?.kind==='pacific-islands'});mode='orders';clearVisualState();reportTurn=0;reportEntries=[];historyScroll=0;reportMonth='';secondGuideStarted=false;guide='conquest';guideTarget=0;guideTicks=0;transferReturnMode='conquest';resetTransferDraft();quantity={soldiers:0,knights:0,catapults:0};wantCastle=false;pendingTarget=null;pendingMaiden=null;queue=[];summary=[];reportScroll=0;enterOrders(true);}
function costOf(){return U.reduce((n,u)=>n+quantity[u]*PRICES[u],0)+(wantCastle?20:0);}
function clearQty(){quantity={soldiers:0,knights:0,catapults:0};wantCastle=false;}
function finishTurn(msg,defer=false){
  // Opening tutorials must never leak into later months. Contextual recovery
  // hints can survive a recruitment turn so the next step remains available.
  if(!isCorrectiveGuide()){guide='off';guideTarget=0;}
  state.checkEnd();
  summary=[SHORT[state.human]+': '+msg];
  reportTurn=state.turn;reportMonth=MONTH[state.month-1]+' '+yearLabel(state.year);
  queue=Object.keys(state.lords).filter(l=>l!==state.human&&state.lords[l].alive);
  state.rng.shuffle(queue);queueIndex=0;
  aiMessage='The other lords prepare their orders.';mode='ai_phase';render();
  if(!defer)setTimeout(nextAiStep,state.outcome?200:350);
}
function showFlash(id,onDone){
  flashId=id;flashVisible=true;render();let ticks=0;
  const interval=setInterval(()=>{
    if(++ticks>=6){clearInterval(interval);flashId=0;flashVisible=false;clearVisualState();render();onDone?.();return;}
    flashVisible=!flashVisible;render();
  },160);
}
function monthReportRecords(ledger,turn){
  const current=ledger.filter(r=>r.turn===turn);
  return [...current.filter(r=>r.action==='monthly_tax'),...current.filter(r=>r.action!=='monthly_tax')];
}
function finishReport(){
  aiRunning=false;
  if(startPacificWrath('report'))return;
  if(state.outcome!=='defeat'&&showVikingUpdates())return;
  // A finished campaign goes straight to its existing ending sequence.
  // Callers reach this point only after the final battle/notice completes.
  if(state.outcome){showEnding();return;}
  reportEntries=ledgerEntries(monthReportRecords(state.ledger,reportTurn));
  mode='report';reportScroll=0;render();
}
function nextAiStep(){
  if(mode!=='ai_phase'||aiRunning)return;
  if(pendingHumanFlash){const id=pendingHumanFlash;pendingHumanFlash=0;showFlash(id,()=>setTimeout(nextAiStep,250));return;}
  if(startPacificWrath('ai'))return;
  if(state.outcome){finishReport();return;}
  aiRunning=true;
  const loop=()=>{
    if(mode!=='ai_phase'){aiRunning=false;return;}
    if(startPacificWrath('ai'))return;
    if(queueIndex>=queue.length||state.outcome||state.arnoldBetrayalReason()==='last_loyalist_defeated'){
      if(!state.outcome){
        const offset=state.ledger.length;
        if(!isPacific())state.randomEvent();
        const randomEvent=state.ledger.slice(offset).find(e=>['province_revolt','tax_robbery','sabotage'].includes(e.action));
        state.advanceMonth();
        const rivalry=isPacific()?'':state.possiblyRivalry();if(rivalry)state.event('campaign_note',null,null,{text:rivalry});
        state.checkEnd();
        if(!state.outcome&&!state.tournament_held&&!state.tournament_pending&&!state.maidenCandidate()&&state.rng.random()<.10)state.tournament_pending=true;
        // Display exactly one event notice before the monthly report.
        // The month has already advanced; Continue must not rerun it.
        if(randomEvent&&!state.outcome){
          showRandomEvent(randomEvent);return;
        }
      }
      finishReport();return;
    }
    const l=queue[queueIndex++],home=state.lords[state.human].home_province;
    if(!state.lords[l].alive){setTimeout(loop,0);return;}
    const before=captureVisualState(),offset=state.ledger.length;
    // Hold the dossier and header at the same moment as the pre-battle map.
    // Do not expose a resolved siege before the warning/flash concludes.
    if(l!==state.human){before.dossiers=Object.fromEntries([...Object.keys(state.lords),state.lady].map(n=>[n,characterDetails(state,n)]));before.status=status();}
    const msg=state.aiOne(l),events=state.ledger.slice(offset);
    const attack=events.find(e=>e.action==='battle'||e.action==='unopposed_capture');
    const target=attack?.province;
    if(!events.some(e=>e.action!=='transfer')&&msg)state.event('guarded',l,state.lords[l].campaign_province);
    if(target&&before.owners[target]){
      holdVisualState(before);
      aiMessage=SHORT[l]+': Attacking '+T[target][0]+'.';
      if(target===home&&before.owners[home]===state.human){
        pendingHomeAttack={attacker:l,target,won:state.provinces[home].owner===state.human};
        aiRunning=false;if(isPacific())afterHomeIntro();else sceneShow(isOneida()?'rev_siege.webp':'home_castle_under_attack.png','__home_attack_intro__');return;
      }
      showFlash(target,()=>{aiMessage=msg;render();setTimeout(loop,300);});
    }else{aiMessage=msg;render();setTimeout(loop,300);}
  };
  loop();
}
function resumeAi(){mode='ai_phase';render();setTimeout(nextAiStep,260);}
function afterHomeIntro(){let e=pendingHomeAttack;if(isOneida()){alertText(`${SHORT[e.attacker]} has reached ${T[e.target][0]}. Your headquarters is under attack! Defend the fort against the invader.`,'__home_flash__',e.attacker);return;}alertText(`${SHORT[e.attacker]} has reached ${T[e.target][0]}. Thy Stronghold is under attack! Man the walls and beat back the invader.`,'__home_flash__',e.attacker);}
function afterHomeFlash(){mode='ai_phase';render();showFlash(pendingHomeAttack.target,()=>{if(pendingHomeAttack.won)alertText(isOneida()?'Your soldiers have held the headquarters. The invading forces have been repelled.':'Thy men have held the Stronghold. The invader is thrown back from thy gates.','__home_resume__');else alertText(isOneida()?'Your headquarters has fallen. With its loss, your cause of independence is ended.':isSeaPeople()?'Thy Stronghold has fallen. With its loss, thy cause in the Known World is ended.':'Thy Stronghold has fallen. With its loss, thy cause in England is ended.','__home_defeat__',null,isOneida()?'rev_defeat.webp':'stronghold_fallen_message.png');});}
function provinceAt(x,y){if(y<120||y>950||x<15||x>838)return 0;if(mapInfo?.type==='random'){let lx=Math.floor(x/4),ly=Math.floor((isPacificMap(mapInfo)?pacificSourceY(y):y)/4);if(lx<0||lx>=mapInfo.w||ly<0||ly>=mapInfo.h)return 0;return mapInfo.cells[ly*mapInfo.w+lx]||0;}return englandSelectionMask?.[Math.floor(y)*W+Math.floor(x)]||0;}
function isSherwood(x,y){
  const [fx,fy]=sherwoodCenter();
  if(isPacific())return Math.abs(x-fx)<=NAFANUA_HALF_W&&Math.abs(y-fy)<=NAFANUA_HALF_H;
  if(isOneidaMap(mapInfo))return Math.abs(x-fx)<=ONEIDA_HALF_W+4&&Math.abs(y-fy)<=ONEIDA_HALF_H+4;
  if(isScotsMap(mapInfo))return Math.abs(x-fx)<=SCOTS_FORT_HALF_W+4&&y>=fy-SCOTS_FORT_TOP-4&&y<=fy+SCOTS_FORT_BOTTOM+4;
  if(isSeaMap(mapInfo))return Math.abs(x-fx)<=43&&Math.abs(y-fy)<=37;
  return Math.abs(x-fx)<=47*artScale()&&Math.abs(y-fy)<=32*artScale();
}
// A movement error can occur at any point in a campaign, not just during
// the first-turn tutorial. Suggest a genuinely legal adjoining destination;
// the non-adjacent return-to-Stronghold exception is not a bordering example.
function borderingGuideTarget(game){
  const from=game.lords[game.human].campaign_province;
  const legal=(game.neighbors[from]||[]).filter(id=>game.legalMove(game.human,id)[0]);
  // Prefer neutral or friendly land rather than steering the player into a siege.
  const priority=id=>{const owner=game.provinces[id].owner;return !owner?0:owner===game.human?1:game.friendly(game.human,owner)?2:3;};
  return legal.sort((a,b)=>priority(a)-priority(b)||a-b)[0]||0;
}
function showBorderHint(){
  guideTarget=borderingGuideTarget(state);
  guide=guideTarget?'border_hint':'off';
  guideTicks=0;
}
function guideTap(key){
  if(guide==='off'||isCorrectiveGuide())return;
  // Keep guiding toward confirmation while the player adjusts the draft.
  if(mode==='transfer'&&key.startsWith('transfer_')&&key!=='transfer_confirm'){
    if(guide==='confirm'||(guide==='plus'&&key==='transfer_right:soldiers')){
      const r=state.castleReserve(state.human);
      const threshold=Math.min(5,r?.soldiers||0);
      guide=threshold>0&&transferDraft.soldiers>=threshold?'confirm':'plus';
      return;
    }
  }
  const expected={conquest:'conquest',transfer:'transfer',plus:'transfer_right:soldiers',confirm:'transfer_confirm',move:'move'}[guide];
  if(expected!==key){guide='off';return;}
  guide={conquest:'transfer',transfer:'plus',plus:'confirm',confirm:'move',move:'province'}[guide];
  if(guide==='province'){
    const p=state.lords[state.human];
    guideTarget=(state.neighbors[p.campaign_province]||[])
      .filter(id=>!state.provinces[id].owner)
      .sort((a,b)=>T[b][2]-T[a][2])[0]||0;
  }
}
// Known World forest audience: use the approved benefactor portrait, not
// the original Sherwood illustration. Keep the existing full-scene tap flow.
function showWorldForest(returnTo,aidMessage=''){
  sceneShow('world_forest_audience',returnTo,aidMessage,returnTo);
}
function drawWorldForestAudience(){
  const name=benefactor(),im=portraitPath(name);
  c.fillStyle='#2f211a';c.fillRect(0,0,W,H);
  // Large, uncropped 3:4 artwork centered in the upper portion of the screen.
  const pw=738,ph=984,px=(W-pw)/2,py=92;
  c.fillStyle='#754928';c.fillRect(px-12,py-12,pw+24,ph+24);
  c.strokeStyle='#b2844f';c.lineWidth=4;c.strokeRect(px-8,py-8,pw+16,ph+16);
  const scale=Math.min(pw/im.width,ph/im.height),dw=im.width*scale,dh=im.height*scale;
  c.save();c.imageSmoothingEnabled=true;
  c.drawImage(im,px+(pw-dw)/2,py+(ph-dh)/2,dw,dh);c.restore();
  // Reuse the game's parchment colors, double border, rule and bitmap type.
  const x=57,y=1130,x2=795,y2=1626;
  const g=c.createLinearGradient(x,y,x,y2);
  g.addColorStop(0,'#eac788');g.addColorStop(.5,'#dfb880');g.addColorStop(1,'#d3ab73');
  c.fillStyle=g;c.fillRect(x,y,x2-x,y2-y);
  c.strokeStyle='#61391f';c.lineWidth=8;c.strokeRect(x,y,x2-x,y2-y);
  c.strokeStyle='#a46a38';c.lineWidth=2;c.strokeRect(x+12,y+12,x2-x-24,y2-y-24);
  profileFit(name+' says:',426,1190,'name',650);
  drawNoticeText('"I was expecting you."',426,1280,1405,650);
  button('forest_audience_continue','Continue',[165,1660,687,1750]);
}
function drawSeaPeopleAudience(){
  const im=img['sea_people_scene.webp'];
  c.fillStyle='#2f211a';c.fillRect(0,0,W,H);
  const pw=738,ph=pw*im.height/im.width,px=(W-pw)/2,py=220;
  c.fillStyle='#754928';c.fillRect(px-12,py-12,pw+24,ph+24);
  c.strokeStyle='#b2844f';c.lineWidth=4;c.strokeRect(px-8,py-8,pw+16,ph+16);
  c.save();c.imageSmoothingEnabled=true;c.drawImage(im,px,py,pw,ph);c.restore();
  const x=57,y=850,x2=795,y2=1518;
  const g=c.createLinearGradient(x,y,x,y2);
  g.addColorStop(0,'#eac788');g.addColorStop(.5,'#dfb880');g.addColorStop(1,'#d3ab73');
  c.fillStyle=g;c.fillRect(x,y,x2-x,y2-y);
  c.strokeStyle='#61391f';c.lineWidth=8;c.strokeRect(x,y,x2-x,y2-y);
  c.strokeStyle='#a46a38';c.lineWidth=2;c.strokeRect(x+12,y+12,x2-x-24,y2-y-24);
  profileFit('The Sea People say:',426,970,'name',650);
  drawNoticeText('"We have been expecting you."',426,1060,1400,650);
  button('sea_people_continue','Continue',[165,1580,687,1670]);
}
function visitSeaPeople(returnTo){
  let notice;
  if(state.robin_pending)notice='The Sea People pledge aid already: Our archers stand ready. We shall aid thee in thy next battle.';
  else if(state.lords[state.human].robin_uses_remaining<=0)notice='The Sea People say: We have given thee all the aid we can. Our archers can help thee no more.';
  else{
    state.useRobin();
    notice='The Sea People pledge aid: Our archers shall join thee and weaken thy foes in thy next battle.';
  }
  sceneShow('sea_people_audience',returnTo,notice,returnTo);
}
function drawScotsAudience(){
  const im=img['scots_scene.webp'];
  c.fillStyle='#2f211a';c.fillRect(0,0,W,H);
  const pw=738,ph=pw*im.height/im.width,px=(W-pw)/2,py=220;
  c.fillStyle='#754928';c.fillRect(px-12,py-12,pw+24,ph+24);
  c.strokeStyle='#b2844f';c.lineWidth=4;c.strokeRect(px-8,py-8,pw+16,ph+16);
  c.save();c.imageSmoothingEnabled=true;c.drawImage(im,px,py,pw,ph);c.restore();
  const x=57,y=850,x2=795,y2=1518;
  const g=c.createLinearGradient(x,y,x,y2);
  g.addColorStop(0,'#eac788');g.addColorStop(.5,'#dfb880');g.addColorStop(1,'#d3ab73');
  c.fillStyle=g;c.fillRect(x,y,x2-x,y2-y);
  c.strokeStyle='#61391f';c.lineWidth=8;c.strokeRect(x,y,x2-x,y2-y);
  c.strokeStyle='#a46a38';c.lineWidth=2;c.strokeRect(x+12,y+12,x2-x-24,y2-y-24);
  profileFit('The Scots say:',426,970,'name',650);
  drawNoticeText('"We are no man\'s servants, yet we may fight beside thee."',426,1060,1400,650);
  button('scots_continue','Continue',[165,1580,687,1670]);
}
function visitScots(returnTo){
 let notice;
 if(state.robin_pending)notice='The Scots say: Our warriors stand ready. We shall fight beside thee in thy next battle.';
 else if(state.lords[state.human].robin_uses_remaining<=0)notice='The Scots say: We have fought beside thee three times. Our warriors must now return to their own lands.';
 else{state.useRobin();notice='The Scots pledge aid: Our warriors shall strike thy foes and weaken their forces in thy next battle.';}
 sceneShow('scots_audience',returnTo,notice,returnTo);
}
function drawOneidaAudience(){
  const im=img['oneida_scene.webp'];
  c.fillStyle='#2f211a';c.fillRect(0,0,W,H);
  const pw=738,ph=pw*im.height/im.width,px=(W-pw)/2,py=220;
  c.fillStyle='#754928';c.fillRect(px-12,py-12,pw+24,ph+24);
  c.strokeStyle='#b2844f';c.lineWidth=4;c.strokeRect(px-8,py-8,pw+16,ph+16);
  c.save();c.imageSmoothingEnabled=true;c.drawImage(im,px,py,pw,ph);c.restore();
  const x=57,y=850,x2=795,y2=1518;
  const g=c.createLinearGradient(x,y,x,y2);
  g.addColorStop(0,'#eac788');g.addColorStop(.5,'#dfb880');g.addColorStop(1,'#d3ab73');
  c.fillStyle=g;c.fillRect(x,y,x2-x,y2-y);
  c.strokeStyle='#61391f';c.lineWidth=8;c.strokeRect(x,y,x2-x,y2-y);
  c.strokeStyle='#a46a38';c.lineWidth=2;c.strokeRect(x+12,y+12,x2-x-24,y2-y-24);
  profileFit('The Oneida say:',426,970,'name',650);
  drawNoticeText('"Though our nations are separate, we stand together against a common foe."',426,1060,1400,650);
  button('oneida_continue','Continue',[165,1580,687,1670]);
}
function visitOneida(returnTo){
 let notice;
 if(state.robin_pending)notice='The Oneida say: Our warriors stand ready. We shall fight beside you in your next battle.';
 else if(state.lords[state.human].robin_uses_remaining<=0)notice='The Oneida say: We have honored our pledge. Our warriors must now return to their people.';
 else{state.useRobin();notice='The Oneida pledge aid: Our warriors shall stand beside you and weaken the enemy in your next battle.';}
 sceneShow('oneida_audience',returnTo,notice,returnTo);
}
function drawNafanuaAudience(angry=false){
  c.fillStyle='#000';c.fillRect(0,0,W,H);
  profileFit("Nafanua's Realm",426,150,'name',710,'#bdbdbd');
  const im=img[angry?WRATH_ART.throne:NAFANUA_PORTRAIT],scale=Math.min(700/im.width,1170/im.height);
  const w=im.width*scale,h=im.height*scale,x=(W-w)/2,y=270+(1170-h)/2;
  c.save();c.imageSmoothingEnabled=true;c.drawImage(im,x,y,w,h);c.restore();
  boundedLine(angry?(sceneOverlay||'Thou darest return to my realm?'):'Thy courage has summoned me.',W/2,y+h+24,'body',750,80,'#bdbdbd');
  button('nafanua_continue','Continue',[165,1560,687,1650],'body',false,true);
}
// Use the same original artwork for a tight face-and-crown crop.
function drawNafanuaBlessingPortrait(angry=false){
  const im=img[angry?WRATH_ART.throne:NAFANUA_PORTRAIT],x=520,y=1238,w=230,h=300;
  c.strokeStyle='#61391f';c.lineWidth=5;c.strokeRect(x-3,y-3,w+6,h+6);
  c.save();c.imageSmoothingEnabled=true;
  if(angry)c.drawImage(im,im.width*.29,im.height*.085,im.width*.43,im.height*.42,x,y,w,h);
  else c.drawImage(im,im.width*290/1024,im.height*125/1536,im.width*460/1024,im.height*600/1536,x,y,w,h);
  c.restore();
}
function visitNafanua(returnTo){
  if(state.pacific_challenge?.weapon_stolen){
    const q=state.pacific_challenge,returning=nafanuaPreviouslyBlessed()||q.angry_audience_seen;
    q.angry_audience_seen=true;
    sceneShow(WRATH_ART.throne,returnTo,betrayedTrustLines().join(' '),returnTo,returning?'Thou darest return to my realm?':'Thou darest come to my realm?');return;
  }
  if(state.robin_pending){alertText(NAFANUA_MESSAGES.pending,returnTo,null,null,NAFANUA_TITLE);return;}
  if(state.lords[state.human].robin_uses_remaining<=0){alertText(NAFANUA_MESSAGES.exhausted,returnTo,null,null,NAFANUA_TITLE);return;}
  const firstGrant=state.lords[state.human].robin_uses_remaining===3;
  state.useRobin();sceneShow(NAFANUA_ART,returnTo,firstGrant?NAFANUA_MESSAGES.firstGrant:NAFANUA_MESSAGES.grant,returnTo);
}
function visitRobin(returnTo){
  if(isPacific()){visitNafanua(returnTo);return;}
  if(isOneida()){visitOneida(returnTo);return;}
  if(isScots()){visitScots(returnTo);return;}
  if(isSeaPeople()){visitSeaPeople(returnTo);return;}
  if(state.world&&state.world.kind!=='six-realms-classic'){
    if(state.robin_pending){
      showWorldForest(returnTo,`${benefactor()} pledges aid already: My men stand ready, my sovereign. We shall aid thee in thy next battle.`);
      return;
    }
    try{
      state.useRobin();
      showWorldForest(returnTo,`${benefactor()} pledges aid: My archers shall join thee, my sovereign, and weaken thy foes in thy next battle.`);
    }catch(e){
      showWorldForest(returnTo,e.message==='Robin cannot help again'?`${benefactor()} says: My sovereign, I have given thee all the aid I can. My forces can help thee no more.`:e.message);
    }
    return;
  }
  if(state.robin_pending){
    sceneShow('robin_sherwood.png',returnTo,'Robin pledges aid already: My men stand ready, my lord. We shall aid thee in thy next battle.',returnTo);
    return;
  }
  try{
    state.useRobin();
    sceneShow('robin_sherwood.png',returnTo,'Robin pledges aid: My archers shall join thee, my lord, and weaken thy foes in thy next battle.',returnTo);
  }catch(e){alertText(e.message==='Robin cannot help again'?'My lord, I have given thee all the aid I can. My men can help thee no more.':e.message,returnTo,'Robin Hood');}
}
// A home castle always deserves Battle Orders, even when its garrison is empty.
function needsBattleOrders(game,id){
  const pr=game.provinces[id];
  return Boolean(pr.home_castle||COUNT(game.defenders(id))>0);
}
// Preserve pending purchases, troop transfers and other gameplay decisions.
// Use the ordinary navigation actions so tutorial and return-mode handling
// remain identical to pressing the corresponding buttons.
function prepareMapShortcut(){
  if(mode==='army'){
    if(wantCastle||U.some(u=>quantity[u]!==0))return false;
    action('back');
  }
  if(mode==='transfer'){
    if(transferUnits().some(u=>transferDraft[u]!==0))return false;
    action('back');
  }
  if(mode==='accounts')action('back_history');
  if(mode==='history')action('back');
  if(mode==='orders')action('conquest');
  if(mode==='conquest')action('move');
  return true;
}
// Continue-only notices accept the entire lower half, independently of the
// upper map shortcuts. Decisions with multiple choices are never included.
const CONTINUE_MODES={pacific_wrath_revolt:'pacific_wrath_ok',notice:'notice_ok',report:'report_ok',random_event:'random_event_ok',betrayal:'betrayal_ok'};
const FOREST_VISIT_MODES=new Set(['orders','conquest','move','battle','passage','read','history','accounts','army','transfer','castle_pick']);
function lowerContinueKey(x,y){
  if(mode==='profile_image'&&x>=0&&x<=W&&y>=0&&y<=H)return 'profile_image_continue';
  return x>=0&&x<=W&&y>=H/2&&y<=H?(mode==='luau_result'?(luauReveal?.phase===2?'luau_result_ok':null):CONTINUE_MODES[mode]||null):null;
}
function handleClick(x,y){if(arnoldFlash||atlanticReveal||vikingFlash||wrathFlashing||noticeRankAnimating())return;if(mode==='splash'){mode='setup';render();return;}if(mode==='scene'){let back=sceneReturn;if(sceneNotice){let n=sceneNotice,b=sceneNoticeBack;sceneNotice='';alertText(n,b,(['world_forest_audience','sea_people_audience','scots_audience','oneida_audience'].includes(scene)&&state?.world)?benefactor():!classicPortraitCampaign()&&/Robin pledges/.test(n)?'Robin Hood':null,null,scene===WRATH_ART.throne?BETRAYED_TITLE:scene===NAFANUA_ART?NAFANUA_TITLE:scene==='oneida_audience'?'A Dispatch':undefined);return;}if(back==='__wrath_next__')advancePacificWrathScene();else if(back==='__pacific_challenge_next__')advancePacificChallengeScene();else if(back==='__luau_result__')showLuauResult();else if(back==='__story__')storyNext();else if(back==='__new_campaign__'){freshSetup();render();}else if(back==='__home_attack_intro__')afterHomeIntro();else if(back==='__resume_ai__')resumeAi();else{mode=back;render();}return;}if(mode==='ai_phase')return;
  let key=lowerContinueKey(x,y)||buttons.slice().reverse().find(b=>x>=b.rect[0]&&y>=b.rect[1]&&x<=b.rect[2]&&y<=b.rect[3])?.key;
  if(key){try{action(key);}catch(e){console.error(e);if(mode==='setup'||mode==='upload_preview'||mode==='map_gallery'){uploadError=e.message;uploadBusy=false;mode='upload_preview';}else alertText(e.message);}render();if(!['ai_phase'].includes(mode))return;}
  if(mode==='setup'||mode==='upload_preview'||mode==='map_gallery'||mode==='profile'||mode==='profile_image'||mode==='luau_result'||mode==='pacific_challenge_offer'||mode==='pacific_wrath_revolt'||mode==='pacific_ending'||(isPacific()&&state.outcome&&['history','accounts'].includes(mode)))return;
  // The longship is a historical marker, not a movement or assistance target.
  if(mode==='read'&&isScots()&&state.viking_spawned&&state.viking_boat&&Math.abs(x-state.viking_boat[0])<=25&&Math.abs(y-state.viking_boat[1])<=19){
    profileLord=VIKINGS;profileReturnMode='read';mode='profile';render();return;
  }
  const sacredTap=Boolean((mapInfo?.pacificRandom||mapInfo?.identityId==='six-realms')&&isSherwood(x,y));
  const artworkTarget=sacredTap?0:castleHitAt(x,y)||horseHitAt(x,y);
  const forestTap=sacredTap||(!artworkTarget&&isSherwood(x,y));
  const id=artworkTarget||(!forestTap&&provinceAt(x,y));
  if(!id&&!forestTap)return;
  // A land/forest tap acknowledges any map-based Continue-only screen
  // exactly once. Continue with the ordinary map shortcut only on a human turn.
  // Never skip another notice, a story scene, an invitation or AI activity.
  const continueKey=CONTINUE_MODES[mode];
  if(continueKey){
    const wasReport=mode==='report',wasRandomEvent=mode==='random_event';
    action(continueKey);
    // A random event is shown after the AI and month advancement are complete.
    // A map tap acknowledges both the event and its monthly report, while
    // the actual Continue button still opens the report as before.
    if(wasRandomEvent&&mode==='report')action('report_ok');
    if((wasReport||wasRandomEvent)&&mode!=='orders')return;
    // Use the usual movement navigation and target rules. Even tapping
    // the army's current location opens Move Army from a random event.
    if(wasRandomEvent&&!forestTap&&!prepareMapShortcut())return;
    if(forestTap?!FOREST_VISIT_MODES.has(mode):!['orders','conquest','move','history','accounts','army','transfer','read','castle_pick','battle'].includes(mode))return;
  }
  if(forestTap){
    // Every deliberate visit requests assistance, without changing pending decisions.
    if(!FOREST_VISIT_MODES.has(mode))return;
    const returnTo=mode;
    if(mode==='read')selected=-1;
    visitRobin(returnTo);
    return;
  }
  // Battle Orders is a pending decision, not a committed attack. Tapping
  // the army's present territory cancels; another bordering territory
  // cancels and uses the ordinary Move Army rules. Keep the existing
  // target/tactic on a repeated target tap or a nonbordering tap.
  if(mode==='battle'){
    const from=state.lords[state.human].campaign_province;
    if(id===from){action('back');render();return;}
    if(id===pendingTarget||(!state.neighbors[from]?.includes(id)&&!(id===state.lords[state.human].home_province&&state.provinces[id]?.owner===state.human)))return;
    action('back');
  }
  // An Allied Province is also a pending decision. Keep the same target on
  // repeat taps; the army's current location cancels just as in Battle Orders.
  // Any other territory is exactly Cancel followed by an ordinary map tap,
  // including the normal invalid-movement warning for non-bordering land.
  if(mode==='passage'){
    const from=state.lords[state.human].campaign_province;
    if(id===pendingTarget)return;
    action('back');
    if(id===from){render();return;}
  }
  // A harmless tap on the current location should not interrupt navigation.
  if(['orders','conquest','move','history','accounts','army','transfer'].includes(mode)&&id===state.lords[state.human].campaign_province){render();return;}
  // Navigate to Move Army only from screens that can be safely left.
  if(!prepareMapShortcut())return;
  if(mode==='read'){selected=id;render();return;}
  if(mode==='castle_pick'){selected=id;selectedCastle=id;render();return;}
  if(mode==='move'){
    let [ok,why]=state.legalMove(state.human,id);if(!ok){movementNotice(why);return;}if(isCorrectiveGuide()&&!(guide==='help_catapult'&&id===state.lords[state.human].home_province)){guide='off';guideTarget=0;}if(guide==='border_hint'){guide='off';guideTarget=0;}else if(guide==='province'&&guideTarget===id)guide='off';
    pendingTarget=id;selected=id;attackingAlly=false;
    const pr=state.provinces[id],owner=pr.owner;
    if(owner===state.human){state.move(state.human,id);render();return;}
    if(state.friendly(state.human,owner)){mode='passage';render();return;}
    if(needsBattleOrders(state,id)){mode='battle';tactic='Stand and Fight';render();return;}
    if(owner){humanAttack(id,'Stand and Fight',true,false);return;}
    const result=state.move(state.human,id);clearVisualState();pendingHumanFlash=0;
    finishTurn(result.text);
  }
}
function action(k){
  if(arnoldFlash||atlanticReveal||vikingFlash||noticeRankAnimating())return;
  if(isPacific()&&state.outcome&&['pacific_ending','history','accounts'].includes(mode)){
    if(mode==='pacific_ending'){
      if(k==='profile:'+state.human&&characterDetails(state,state.human)){profileLord=state.human;profileReturnMode='pacific_ending';mode='profile';}
      else if(k==='history'){historyScroll=0;mode='history';}
      else if(k==='pacific_ending_done'){freshSetup();}
      return;
    }
    if(mode==='history'){if(k==='history_newer')historyScroll=Math.max(0,historyScroll-1);else if(k==='history_older')historyScroll++;else if(k==='accounts')mode='accounts';else if(k==='back')mode='pacific_ending';return;}
    if(mode==='accounts'){if(k==='back_history'||k==='back')mode='history';return;}
  }
  // Profile artwork navigation is purely visual and must not advance or dismiss tutorials.
  if(mode==='profile_image'){if(k==='profile_image_continue')mode='profile';return;}
  if(mode==='profile'&&k==='profile_enlarge'){mode='profile_image';return;}
  secondGuideTap(k);
  // Dismiss the first-turn arrow if the player chooses an unrelated action,
  // just as the second-turn recruitment tutorial is dismissed on deviation.
  if(state?.turn===0&&!isCorrectiveGuide()&&['conquest','transfer','plus','confirm','move','province'].includes(guide)&&['orders','conquest','transfer','move','army'].includes(mode)&&['army','read','history','accounts','end','back'].includes(k)){guide='off';guideTarget=0;}
  if(mode==='profile'){if(k==='profile_back'){mode=profileReturnMode;profileLord=null;profileReturnMode=null;}return;}
  if(k.startsWith('profile:')&&state&&mode!=='setup'&&mode!=='ai_phase'){const lord=k.slice(8);if(options.map==='random'&&hideClassicPortrait(lord))return;if(characterDetails(state,lord)){profileLord=lord;profileReturnMode=mode;mode='profile';}return;}
  if(mode==='setup'){if(k.startsWith('setup_lord:'))options.character=k.endsWith(':random')?null:k.split(':').slice(1).join(':');else if(k.startsWith('setup_difficulty:'))options.difficulty=k.split(':')[1];else if(k==='setup_map:upload'){uploadSize=acceptedUpload?MAP_SIZES.findIndex(s=>s.count===acceptedUpload.territoryCount):1;if(uploadSize<0)uploadSize=1;galleryScroll=0;mode='map_gallery';}else if(k==='setup_map:random'){openRandomPreview();}else if(k.startsWith('setup_map:')){options.map=k.split(':')[1];if(BASE_HISTORICAL_ROSTER[options.character]||Object.hasOwn(LADIES,options.character)||NORMANS.includes(options.character))options.character=null;}else if(k==='setup_begin')startCampaign();return;}
  if(mode==='map_gallery'){
    if(k==='gallery_back'){mode='setup';}
    else if(k==='gallery_upload')openMapPicker();
    else if(k.startsWith('gallery_map:')){
      const map=BUILTIN_MAPS.find(m=>m.id===k.slice('gallery_map:'.length));
      if(map){previewKind='upload';uploadMapId=map.id;uploadLand=null;uploadPreview=null;if(map.fixed){uploadTicket++;uploadBusy=false;uploadError='';uploadSize=1;uploadPreview=pacificMap();mode='upload_preview';}else{uploadLand=builtinLand(map);generateUpload();}}
    }
    return;
  }
  if(mode==='upload_preview'){
    const random=previewKind==='random';
    if(k==='upload_back'){uploadTicket++;uploadBusy=false;uploadPreview=null;mode=random?'setup':'map_gallery';}
    else if(k.startsWith('upload_size:')&&pacificPreview()&&!uploadBusy){
      const next=Number(k.split(':')[1]);
      if(Number.isInteger(next)&&next>=0&&next<PACIFIC_MAP_SIZE_LABELS.length){uploadSize=next;uploadError='';uploadPreview=fixedPacificMap(next);}
    }
    else if(k.startsWith('upload_size:')&&(random||uploadLand)&&!uploadBusy){
      const next=Number(k.split(':')[1]);
      if(MAP_SIZES[next]&&next!==(random?randomDraftSize:uploadSize)){
        if(random){randomDraftSize=next;generateRandomPreview();}else{uploadSize=next;generateUpload();}
      }
    }else if(k==='upload_regenerate'&&pacificPreview()&&!uploadBusy){
      generatePacificPreview();
    }else if(k==='pacific_restore'&&pacificPreview()&&!uploadBusy){
      uploadError='';uploadPreview=fixedPacificMap(uploadSize);
    }else if(k==='upload_regenerate'&&(random||uploadLand)&&!uploadBusy){
      if(random)generateRandomPreview();else generateUpload();
    }else if(k==='upload_accept'&&uploadPreview&&!uploadBusy){
      if(random){
        acceptedRandom=uploadPreview;options.randomSize=randomDraftSize;options.map='random';worldSetupChoices=[];
        if(BASE_HISTORICAL_ROSTER[options.character]||Object.hasOwn(LADIES,options.character)||NORMANS.includes(options.character))options.character=null;
      }else{
        acceptedUpload=uploadPreview;options.map='upload';
        if(isWorldSetup())resetWorldChoices();else{worldSetupChoices=[];if(BASE_HISTORICAL_ROSTER[options.character]||Object.hasOwn(LADIES,options.character)||NORMANS.includes(options.character))options.character=null;}
      }
      mode='setup';
    }
    return;
  }
  if(k==='notice_ok'){noticeRankReveal=null;let back=backMode;if(back==='__story__')storyNext();else if(back==='__home_flash__')afterHomeFlash();else if(back==='__home_resume__'){pendingHomeAttack=null;resumeAi();}else if(back==='__home_defeat__'){pendingHomeAttack=null;finishReport();}else{mode=back;if(back==='move'){if(message==='Move into a bordering province')showBorderHint();else if(message.startsWith('Transfer soldiers or knights before marching'))showCorrectiveGuide('help_troops');else if(message.startsWith('You need a catapult to siege this '))showCorrectiveGuide('help_catapult');}}return;}
  if(k==='history_newer'){historyScroll=Math.max(0,historyScroll-1);return;}if(k==='history_older'){historyScroll++;return;}
  if(k==='betrayal_ok'&&mode==='betrayal'){noticeRankReveal=null;const art=pendingBetrayalSiege;pendingBetrayalSiege=null;if(art)sceneShow(art,'__resume_ai__');else resumeAi();return;}
  if(k==='random_event_ok'&&mode==='random_event'){selected=0;randomEventTitle='';finishReport();return;}
  if(k==='report_ok'){if(state.outcome)showEnding();else enterOrders(true);return;}
  if(mode==='pacific_challenge_offer'){
    if(k==='pacific_challenge_yes'&&state.answerPacificChallenge(true)){sceneShow(PACIFIC_CHALLENGE_ART.cavern,'__pacific_challenge_next__');return;}
    if(k==='pacific_challenge_no'&&state.answerPacificChallenge(false)){enterOrders(false);return;}
    return;
  }
  if(k==='pacific_wrath_ok'&&mode==='pacific_wrath_revolt'){
    if(wrathFlashing||!wrathResult)return;
    const r=wrathResult,n=r.lost.length;
    luauReveal={kind:'wrath',previous:r.previous,rank:r.rank,phase:0,text:`${n} of thy territories have forsaken thee. ${r.ally} has renounced the union and departed from thy court.`+(r.restored?` Nafanua has restored ${r.restored.lord} to ${T[r.restored.province][0]}. Thy conquest is not yet complete.`:'')};showLuauResult();return;
  }
  if(k==='luau_result_ok'&&mode==='luau_result'){
    if(luauReveal?.phase!==2)return;
    const wrath=luauReveal.kind==='wrath';luauReveal=null;
    if(wrath){const back=wrathReturn;wrathPlan=null;wrathResult=null;wrathReturn='orders';if(back==='ai'){resumeAi();return;}if(back==='report'){finishReport();return;}}
    enterOrders(false);return;
  }
  if(k==='tournament_yes'&&isPacific()){
    if(mode!=='tournament_offer'||!state.tournament_pending||state.tournament_held)return;
    state.tournament_pending=false;state.tournament_held=true;
    const previous=state.rank(state.human),rank=state.changeRank(state.human,1,{reason:'luau_attended'});
    luauReveal={previous,rank,phase:0};sceneShow(LUAU_FIRE,'__luau_result__');return;
  }
  if(k==='tournament_no'&&isPacific()){
    if(mode!=='tournament_offer'||!state.tournament_pending||state.tournament_held)return;
    state.tournament_pending=false;state.tournament_held=true;
    const previous=state.rank(state.human),rank=state.changeRank(state.human,-1,{reason:'luau_declined'});
    alertText(`Thou hast declined the luau. Thy absence disappoints the assembled chiefs. ${rank===previous?'Thy leadership remains '+rank+'.':'Thy leadership falls to '+rank+'.'}`,'orders',null,null,LUAU_TITLE);return;
  }
  if(k==='tournament_yes'&&isSeaPeople()){
    state.tournament_pending=false;state.tournament_held=true;const rank=state.changeRank(state.human,1);
    storyBegin([
      ['text_top','The tempest has left their ships battered and their sails in tatters. Thy timber, provisions and skilled craftsmen are dispatched to the shore.','sea_debt_man_close',SEA_DEBT_TITLE],
      ['scene','sea_debt_repair.webp'],
      ['text_top',`The Sea People depart with ships restored. Thy kindness shall be remembered wherever we sail. Word of thy generosity spreads. Thy leadership is now ${rank}.`,'sea_debt_woman_close',SEA_DEBT_TITLE]
    ]);return;
  }
  if(k==='tournament_no'&&isSeaPeople()){
    state.tournament_pending=false;state.tournament_held=true;const rank=state.changeRank(state.human,-1);
    alertText(`The Sea People depart without aid. Word of thy refusal spreads throughout the realm. Thy leadership is now ${rank}.`,'orders',null,null,SEA_DEBT_TITLE);return;
  }
  if(k==='tournament_yes'&&isScots()){
    state.tournament_pending=false;state.tournament_held=true;const rank=state.changeRank(state.human,1);
    storyBegin([
      ['text_top','The nobles assemble upon the tournament grounds. The archers take their places, and the crowd falls silent.','longbow_gathering.webp',LONGBOW_TITLE],
      ['scene','longbow_aim.webp'],
      ['text_top',`Thine arrow strikes the very heart of the mark! The assembled nobles cheer thy skill. Thy renown grows throughout England. Thy leadership is now ${rank}.`,'longbow_bullseye.webp',LONGBOW_TITLE]
    ]);return;
  }
  if(k==='tournament_no'&&isScots()){
    state.tournament_pending=false;state.tournament_held=true;const rank=state.changeRank(state.human,-1);
    alertText(`Thou hast declined the contest. Thy leadership is now ${rank}.`,'orders',null,null,LONGBOW_TITLE);return;
  }
  if(k==='tournament_yes'&&isOneida()){
    state.tournament_pending=false;state.tournament_held=true;const rank=state.changeRank(state.human,1);
    storyBegin([['scene','rev_muster.webp'],['text',`Before the assembled troops, you have demonstrated your skill and earned their respect. Your leadership is now ${rank}.`,null,'A Military Muster']]);return;
  }
  if(k==='tournament_no'&&isOneida()){
    state.tournament_pending=false;state.tournament_held=true;const rank=state.changeRank(state.human,-1);
    alertText(`You have declined the military muster. Your leadership is now ${rank}.`,'orders',null,null,'A Military Muster');return;
  }
  if(k==='tournament_yes'){state.tournament_pending=false;state.tournament_held=true;let r=state.changeRank(state.human,1);storyBegin([['scene','tournament_trumpets.png'],['text_top','Heralds sound their trumpets, and the lords gather before the lists.','tournament_field.png'],['scene','tournament_joust.png'],['text_top',`Before the assembled court, thou hast ridden with courage and won new renown. Thy leadership is now ${r}.`,'tournament_knight.png']]);return;}
  if(k==='tournament_no'){state.tournament_pending=false;state.tournament_held=true;let r=state.changeRank(state.human,-1);alertText(`Thou hast declined the tournament. Thy leadership is now ${r}.`,'orders');return;}
  if(k==='maiden_yes'&&isOneida()){
    const ally=pendingMaiden;
    if(!state.maidenCandidates().includes(ally))throw Error('This union is not available');
    const rank=state.changeRank(state.human,1),home=T[state.lords[ally].home_province][0];
    const arnold=state.lords[ARNOLD],declines=arnold?.alive&&arnold.faction==='Saxon';
    storyBegin([
      ['text_top','Delegates gather to deliberate upon the future of the Revolution. Shall we remain divided, or stand together as one people?','union_hall.webp',UNION_TITLE],
      ['scene','union_congress.webp'],
      ['text_top','The delegates have reached an accord. The Articles of Union are signed, binding our territories together in the cause of liberty!'+(declines?' Arnold declines to join the union.':''),'union_articles.webp',UNION_TITLE],
      ['scene',HISTORICAL_ROSTER[ally].asset],
      ['action','union'],
      ['text_portrait',`${ally} pledges the support of their territories to our newly established union. Thirty soldiers await your command at ${home} Headquarters. Your leadership is now ${rank}.`,ally,UNION_TITLE]
    ]);return;
  }
  if(k==='maiden_yes'&&isScots()){
    const ally=pendingMaiden,rank=state.changeRank(state.human,1),home=T[state.lords[ally].home_province][0];
    storyBegin([
      ['text_top','Before the assembled court, thou dost enter the arena. The champion awaits thee. Let steel determine who is worthy to rule.','trial_arena.webp',TRIAL_TITLE],
      ['scene','trial_duel.webp'],
      ['text_top','The champion yields! Thy courage and skill have won the admiration of all who bear witness.','trial_yield.webp',TRIAL_TITLE],
      ['scene',HISTORICAL_ROSTER[ally].asset],
      ['action','union'],
      ['text_portrait',`${ally} recognizes thee as a worthy ruler. The realm of ${ally} now joins forces with thine. Thirty soldiers await thee at ${home} Stronghold. Thy leadership is now ${rank}.`,ally,TRIAL_TITLE]
    ]);return;
  }
  if(k==='maiden_yes'&&isSeaPeople()){
    const {ally,enemy}=state.world.goldRaid,rank=state.changeRank(state.human,1),home=T[state.lords[ally].home_province][0];
    storyBegin([
      ['text_top',`By night thou dost approach ${enemy}'s Stronghold. Steel must decide whether the gold shall be retrieved.`,'rescue_castle_night.png',GOLD_RAID_TITLE],
      ['scene','maiden_swordfight.png'],
      ['text_top',`${enemy}'s guards are overcome. The stolen gold is retrieved!`,'stolen_gold.webp',GOLD_RAID_TITLE],
      ['scene',HISTORICAL_ROSTER[ally].asset],
      ['action','union'],
      ['text_portrait',`${ally} thanks thee for the daring raid. The realm of ${ally} now joins forces with thine. Thirty soldiers await thee at ${home} Stronghold. Thy leadership is now ${rank}.`,ally,GOLD_RAID_TITLE]
    ]);return;
  }
  if(k==='maiden_yes'&&state.world?.sixRealms&&SIX_ROSTER[state.human]?.originalLady){
    const rank=state.changeRank(state.human,1),ally=pendingMaiden,captive=state.lady,home=T[state.lords[ally].home_province][0];
    storyBegin([
      ['text_top',`By night thou dost approach ${T[state.world.rescue.captiveHome][0]} Stronghold. ${captive} awaits rescue within its walls.`,'rescue_castle_night.png','A Lord in Peril'],
      ['scene','amiga_'+SHORT[captive].toLowerCase()+'.png'],
      ['text_portrait',`Thy courage overcomes the guards. ${captive} is freed from captivity and pledges his devotion to thee.`,captive,'A Lord Rescued'],
      ['action','union'],
      ['text_portrait',`${captive} takes thee as his wife. The lands of ${SHORT[ally]} now stand with thine. Thirty soldiers await thee at ${home} Stronghold. Thy leadership is now ${rank}.`,captive,'A Royal Union']
    ]);return;
  }
  if(k==='maiden_yes'){let r=state.changeRank(state.human,1),ally=pendingMaiden,lady=state.lady;storyBegin([['text_top',state.world?`By night thou dost approach ${T[state.world.rescue.captiveHome][0]} Stronghold. Steel must decide whether ${lady} shall be freed.`:`By night thou dost approach the Norman stronghold. Steel must decide whether ${lady} shall be freed.`,'rescue_castle_night.png'],['scene','maiden_swordfight.png'],['text_top',`The Norman guards are overcome, and ${lady} is safely freed from the keep.`,'rescue_fireplace.png'],['scene',rescueScene(lady)],['action','union'],['text_portrait',`${lady} thanks thee for ${state.world?'the rescue':'her rescue'}. The lands of ${SHORT[ally]} now stand with thine. Thirty soldiers await thee at ${T[state.lords[ally].home_province][0]} Stronghold. Thy leadership is now ${r}.`,lady]]);return;}
  if(k==='maiden_no'&&isOneida()){state.maiden_rescue_done=true;const rank=state.changeRank(state.human,-1);pendingMaiden=null;alertText(`You have declined the proposal. Your leadership is now ${rank}.`,'orders',null,null,UNION_TITLE);return;}
  if(k==='maiden_no'){state.maiden_rescue_done=true;let r=state.changeRank(state.human,-1);pendingMaiden=null;alertText(`Thou hast refused the ${isScots()?'challenge':'plea'}. Thy leadership is now ${r}.`,'orders',null,null,isScots()?TRIAL_TITLE:isSeaPeople()?GOLD_RAID_TITLE:undefined);return;}
  if(k==='back'||k==='back_history'){if(k==='back_history')mode='history';else if(mode==='transfer'){resetTransferDraft();guideTap(k);mode=transferReturnMode;transferReturnMode='conquest';}else if(mode==='move'){mode='conquest';selected=0;pendingTarget=null;attackingAlly=false;if(guide==='border_hint'){guide='off';guideTarget=0;}}else if(['battle','passage'].includes(mode)){mode='move';selected=0;pendingTarget=null;attackingAlly=false;}else if(mode==='castle_pick'){mode='army';selected=0;selectedCastle=null;}else{if(mode==='read')selected=0;mode='orders';}return;}
  if(k==='read'){mode='read';selected=0;return;}if(k==='conquest'){guideTap(k);mode='conquest';return;}if(k==='army'){clearQty();mode='army';return;}if(k==='end'){state.event('turn_passed',state.human,state.lords[state.human].campaign_province);finishTurn('Thy lord passed this month.');return;}if(k==='history'){historyScroll=0;mode='history';return;}if(k==='accounts'){mode='accounts';return;}
  if(mode==='transfer'&&(k.startsWith('transfer_left:')||k.startsWith('transfer_right:'))){
    const [r,field]=transferInventories(state,state.human),u=k.split(':')[1];
    if(!r||!transferUnits().includes(u))return;
    changeTransferDraft(r,field,transferDraft,u,k.startsWith('transfer_right:')?1:-1);
    guideTap(k);return;
  }
  if(k.startsWith('minus:')||k.startsWith('plus:')){let sign=k.startsWith('plus:')?1:-1,u=k.split(':')[1];if(u==='castle'){if(sign<0)wantCastle=false;else if(!wantCastle&&state.lords[state.human].treasury>=costOf()+20&&hasCastleSite(state))wantCastle=true;return;}let step=u==='soldiers'?5:1;if(mode==='army'){let available=state.lords[state.human].treasury-costOf();if(sign>0)quantity[u]+=Math.max(0,Math.min(step,Math.floor(available/PRICES[u])));else quantity[u]=Math.max(0,quantity[u]-step);}return;}
  if(k==='buy'){if(!canConfirmPurchase())return;if(wantCastle){mode='castle_pick';selected=0;selectedCastle=null;return;}completePurchase();return;}
  if(k==='build_confirm'){if(canConfirmPurchase()&&validCastleSite(state,selectedCastle))completePurchase();return;}
  if(k==='transfer'&&(mode==='conquest'||mode==='move')){if(!state.transferHere(state.human))return;guideTap(k);transferReturnMode=mode;mode='transfer';resetTransferDraft();return;}
  if(k==='transfer_confirm'&&mode==='transfer'){confirmTransfer(state,state.human,transferDraft);guideTap(k);resetTransferDraft();mode=transferReturnMode;transferReturnMode='conquest';if(isCorrectiveGuide()){const army=state.lords[state.human].campaign_army;if(guide==='help_catapult'?army.catapults>0:army.soldiers+army.knights>0){guide=mode==='conquest'?'move':'off';guideTarget=0;}}return;}
  if(k==='move'){guideTap(k);mode='move';selected=0;return;}
  if(k==='robin'){visitRobin('conquest');return;}
  if(k.startsWith('tactic:')){tactic=k.split(':').slice(1).join(':');return;}
  if(k==='pass_safe'){state.move(state.human,pendingTarget,'Stand and Fight',true);mode='move';selected=pendingTarget;pendingTarget=null;return;}
  if(k==='pass_attack'){const pr=state.provinces[pendingTarget];if((pr.home_castle||pr.secondary_castle)&&state.lords[state.human].campaign_army.catapults<1){action('back');movementNotice('You need a catapult to siege this '+(pr.home_castle?'Stronghold':'Castle'));return;}attackingAlly=true;if(!needsBattleOrders(state,pendingTarget)){humanAttack(pendingTarget,'Stand and Fight',false,false);return;}mode='battle';tactic='Stand and Fight';return;}
  if(k==='fight'){humanAttack(pendingTarget,tactic,!attackingAlly,true);return;}
}
function humanAttack(id,tactic,passage,showSiege){
  const before=captureVisualState(),pr=state.provinces[id],castle=pr.home_castle||pr.secondary_castle,fac=state.lords[pr.owner]?.faction;
  const r=state.move(state.human,id,tactic,passage);
  if(before.owners[id]){holdVisualState(before);pendingHumanFlash=id;}else{clearVisualState();pendingHumanFlash=0;}
  attackingAlly=false;pendingTarget=null;selected=0;
  const scene=Boolean(pr.home_castle||(castle&&showSiege)); // Empty secondary castles retain the quick capture path.
  const art=isPacific()?null:isSeaPeople()?(scene?worldFortArt(fac||'Norman','siege'):null):isOneida()?(scene?'rev_siege.webp':before.owners[id]&&showSiege?'rev_battlefield.webp':null):scene?((fac==='Norman'||(!fac&&!SAXON.includes(id)))?'norman_castle.png':'saxon_castle.png'):null;
  finishTurn(r.text,Boolean(art)||Boolean(r.betrayal));
  if(r.betrayal){
    const b=r.betrayal;
    pendingBetrayalSiege=art;
    message=`Thou hast attacked thy fellow Saxon lord ${SHORT[b.ally]} at ${T[id][0]}, breaking thine alliance. Word of thy treachery spreads. `+(b.previous===b.rank?`Thy leadership remains ${b.rank}, the lowest rank.`:`Thy leadership has fallen from ${b.previous} to ${b.rank}.`);
    mode='betrayal';beginNoticeRankReveal(message,b);render();return;
  }
  if(art)sceneShow(art,'__resume_ai__');
}
function completePurchase(){if(costOf()>state.lords[state.human].treasury)throw Error('Not enough gold');if(wantCastle){let id=selectedCastle,pr=state.provinces[id];if(!id||pr.owner!==state.human||pr.home_castle||pr.secondary_castle)throw Error('Choose owned land without a Stronghold or Castle');}let cost=costOf();if(COUNT(quantity))state.purchase(state.human,quantity);if(wantCastle)state.purchaseCastle(state.human,selectedCastle,true);clearQty();finishTurn(`Army purchased for ${cost} gold.`);}
function pointerPosition(ev){const r=gameCanvas.getBoundingClientRect();return [(ev.clientX-r.left)*W/r.width,(ev.clientY-r.top)*H/r.height];}
function buttonAt(x,y){return lowerContinueKey(x,y)||buttons.slice().reverse().find(b=>x>=b.rect[0]&&y>=b.rect[1]&&x<=b.rect[2]&&y<=b.rect[3])?.key||null;}
// Repeat only troop quantity controls; never repeat a purchase confirmation,
// castle toggle, move, or navigation action.
let repeatPress=null,repeatTimer=null,continuePress=null;
function repeatableTroopKey(key){
  return Boolean(key&&((mode==='army'&&/^(plus|minus):(soldiers|knights|catapults)$/.test(key))||
    (mode==='transfer'&&/^transfer_(left|right):(soldiers|knights|catapults)$/.test(key))));
}
function stopTroopRepeat(){if(repeatTimer!==null)clearTimeout(repeatTimer);repeatTimer=null;}
function repeatTroopStep(press){
  repeatTimer=null;
  if(repeatPress!==press||press.cancelled||pressedPointer!==press.pointer||mode!==press.mode)return;
  // Enabled buttons are the only hit targets. Stop at treasury/troop limits.
  if(!buttons.some(b=>b.key===press.key))return;
  press.didRepeat=true;
  action(press.key);render();
  if(mode!==press.mode||!buttons.some(b=>b.key===press.key))return;
  const elapsed=Date.now()-press.started;
  repeatTimer=setTimeout(()=>repeatTroopStep(press),elapsed>=2400?45:elapsed>=1200?75:130);
}
function cancelPointerPress(){
  stopTroopRepeat();repeatPress=null;continuePress=null;pressedKey=null;pressedPointer=null;render();
}
gameCanvas.addEventListener('pointerdown',ev=>{
  if(arnoldFlash||atlanticReveal||vikingFlash||tapActive||mode==='ai_phase'||pressedPointer!==null||reportDrag||galleryDrag)return;
  const [x,y]=pointerPosition(ev);stopSixMomentum();
  if(sixRosterHit(x,y)||galleryHit(x,y)){
    const horizontal=sixRosterHit(x,y),now=performance.now();galleryDrag={id:ev.pointerId,y,x,scroll:horizontal?sixRosterScroll:galleryScroll,key:buttonAt(x,y),moved:false,horizontal,velocity:0,lastX:x,lastTime:now,lastMotion:now};
    pressedKey=galleryDrag.key;gameCanvas.setPointerCapture?.(ev.pointerId);render();return;
  }
  if(reportHit(x,y)){reportDrag={id:ev.pointerId,x,y,scroll:reportScroll,moved:false};gameCanvas.setPointerCapture?.(ev.pointerId);return;}
  pressedKey=buttonAt(x,y);pressedPointer=ev.pointerId;pressedAt=Date.now();
  continuePress=lowerContinueKey(x,y)?{x,y,mode,moved:false}:null;
  if(repeatableTroopKey(pressedKey)){
    // Suppress native selection/long-press gestures while the game owns this press.
    if(ev.cancelable)ev.preventDefault();
    const rect=buttons.find(b=>b.key===pressedKey).rect.slice();
    const press={key:pressedKey,mode,pointer:ev.pointerId,started:pressedAt,rect,didRepeat:false,cancelled:false};
    repeatPress=press;
    gameCanvas.setPointerCapture?.(ev.pointerId);
    repeatTimer=setTimeout(()=>repeatTroopStep(press),350);
  }
  if(pressedKey)render();
});
gameCanvas.addEventListener('pointermove',ev=>{
  if(continuePress&&pressedPointer===ev.pointerId){const [x,y]=pointerPosition(ev);if(Math.abs(x-continuePress.x)>12||Math.abs(y-continuePress.y)>12)continuePress.moved=true;}
  if(galleryDrag?.id===ev.pointerId){const [x,y]=pointerPosition(ev);if(galleryDrag.horizontal)sampleSixSwipe(galleryDrag,x,performance.now());if(Math.abs(y-galleryDrag.y)>12||Math.abs(x-galleryDrag.x)>12)galleryDrag.moved=true;if(galleryDrag.moved){pressedKey=null;if(galleryDrag.horizontal){const before=sixRosterScroll;setSixRosterScroll(galleryDrag.scroll+SIX_SCROLL_GAIN*(galleryDrag.x-x));if(before===sixRosterScroll)render();}else{setGalleryScroll(galleryDrag.scroll+galleryDrag.y-y);render();}}return;}
  if(repeatPress&&repeatPress.pointer===ev.pointerId&&!repeatPress.cancelled){
    const [x,y]=pointerPosition(ev),[l,t,r,b]=repeatPress.rect;
    if(x<l||x>r||y<t||y>b){repeatPress.cancelled=true;stopTroopRepeat();pressedKey=null;render();}
  }
  if(!reportDrag||reportDrag.id!==ev.pointerId)return;
  if(mode!=='report'){reportDrag=null;return;}
  const [x,y]=pointerPosition(ev);if(Math.abs(x-reportDrag.x)>12||Math.abs(y-reportDrag.y)>12)reportDrag.moved=true;
  if(reportDrag.moved)setReportScroll(reportDrag.scroll+reportDrag.y-y);
});
gameCanvas.addEventListener('wheel',ev=>{
  const [x,y]=pointerPosition(ev);if(sixRosterHit(x,y)){ev.preventDefault();stopSixMomentum();const r=gameCanvas.getBoundingClientRect();setSixRosterScroll(sixRosterScroll+SIX_SCROLL_GAIN*(ev.deltaX||ev.deltaY)*W/r.width);return;}if(galleryHit(x,y)){ev.preventDefault();const r=gameCanvas.getBoundingClientRect();const delta=ev.deltaMode===1?ev.deltaY*18:ev.deltaMode===2?ev.deltaY*r.height:ev.deltaY;setGalleryScroll(galleryScroll+delta*H/r.height);return;}if(!reportHit(x,y))return;
  ev.preventDefault();const r=gameCanvas.getBoundingClientRect();
  const delta=ev.deltaMode===1?ev.deltaY*18:ev.deltaMode===2?ev.deltaY*r.height:ev.deltaY;
  setReportScroll(reportScroll+delta*H/r.height);
},{passive:false});
// iOS WebKit can invoke its text magnifier from touch events even on a canvas.
// Cancel only the native gesture on troop controls; pointer handlers still
// perform the tap or repeat and maintain the existing confirmation workflow.
gameCanvas.addEventListener('touchstart',ev=>{
  if(!['army','transfer'].includes(mode)||!ev.cancelable)return;
  const t=ev.changedTouches[0];if(!t)return;
  const [x,y]=pointerPosition(t);
  if(repeatableTroopKey(buttonAt(x,y))||repeatPress)ev.preventDefault();
},{passive:false});
gameCanvas.addEventListener('selectstart',ev=>ev.preventDefault());
gameCanvas.addEventListener('contextmenu',ev=>ev.preventDefault());
gameCanvas.addEventListener('pointercancel',ev=>{
  if(galleryDrag?.id===ev.pointerId){galleryDrag=null;pressedKey=null;render();}
  if(reportDrag?.id===ev.pointerId)reportDrag=null;
  if(pressedPointer===ev.pointerId)cancelPointerPress();
});
gameCanvas.addEventListener('lostpointercapture',ev=>{
  if(galleryDrag?.id===ev.pointerId){galleryDrag=null;pressedKey=null;render();}
  if(reportDrag?.id===ev.pointerId)reportDrag=null;
  if(pressedPointer===ev.pointerId)cancelPointerPress();
});
gameCanvas.addEventListener('pointerleave',()=>{if(pressedPointer!==null)cancelPointerPress();});
window.addEventListener('blur',()=>{stopSixMomentum();reportDrag=null;if(galleryDrag){galleryDrag=null;pressedKey=null;render();}if(pressedPointer!==null)cancelPointerPress();});
gameCanvas.addEventListener('pointerup',ev=>{
  if(arnoldFlash||atlanticReveal||vikingFlash)return;
  if(galleryDrag){if(galleryDrag.id!==ev.pointerId)return;const drag=galleryDrag,[x,y]=pointerPosition(ev);galleryDrag=null;pressedKey=null;if(gameCanvas.hasPointerCapture?.(ev.pointerId))gameCanvas.releasePointerCapture(ev.pointerId);if(!drag.moved&&Math.abs(y-drag.y)<=12&&Math.abs(x-drag.x)<=12&&drag.key&&drag.key===buttonAt(x,y)){handleClick(x,y);}else if(drag.horizontal&&drag.moved){startSixMomentum(drag,performance.now());}render();return;}
  if(reportDrag){if(reportDrag.id===ev.pointerId){const drag=reportDrag,[x,y]=pointerPosition(ev);reportDrag=null;if(gameCanvas.hasPointerCapture?.(ev.pointerId))gameCanvas.releasePointerCapture(ev.pointerId);if(!drag.moved&&Math.abs(x-drag.x)<=12&&Math.abs(y-drag.y)<=12&&mode==='report'&&lowerContinueKey(x,y)&&!tapActive){tapActive=true;try{handleClick(x,y);}finally{render();setTimeout(()=>tapActive=false,45);}}}return;}
  if(tapActive)return;
  const [x,y]=pointerPosition(ev),key=pressedKey,wasPointer=pressedPointer;
  if(wasPointer!==ev.pointerId)return;
  const held=repeatPress,continuing=continuePress;stopTroopRepeat();repeatPress=null;continuePress=null;pressedPointer=null;
  if(continuing&&(continuing.moved||mode!==continuing.mode||Math.abs(x-continuing.x)>12||Math.abs(y-continuing.y)>12)){pressedKey=null;render();return;}
  // A long press already applied its increments; release must not add one.
  // A drag off the control must not accidentally tap a different control.
  if(held&&(held.didRepeat||held.cancelled)){pressedKey=null;render();return;}
  if(key&&key!==buttonAt(x,y)){pressedKey=null;render();return;}
  tapActive=true;
  // File picker must run synchronously inside the user gesture on iOS.
  const immediate=key==='gallery_upload';
  const execute=()=>{pressedKey=null;try{handleClick(x,y);}finally{render();setTimeout(()=>tapActive=false,45);}};
  if(immediate||!key)execute();else setTimeout(execute,Math.max(0,85-(Date.now()-pressedAt)));
});
setInterval(()=>{if(['orders','conquest','transfer','move','army'].includes(mode)&&guide!=='off'){guideTicks++;render();}},460);
loadAssets().then(()=>{render();}).catch(err=>{console.error(err);document.getElementById('status').textContent=err.message;alert('Unable to load Crown assets: '+err.message);});