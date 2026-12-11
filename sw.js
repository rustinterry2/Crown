/* Crown offline application shell. Bump CACHE and resource URLs with each published game revision. */
const PREFIX='crown-offline-';
const CACHE=PREFIX+'v151-pacific-council-complete-roster';
const ROOT=self.registration.scope;
const PATHS=[
  "index.html",
  "style.css?v=warband-pulse-v1",
  "app.js?v=pacific-council-heroes-v5",
  "pacific-map.js?v=regenerate-v3",
  "campaign-identity.js?v=pacific-priority-terms-v1",
  "world-roster.js?v=six-realms-polish-v1",
  "world-geography.js?v=capital-v1",
  "map-library.js?v=gallery-order-v1",
  "random-map.js?v=realm-sizes-v2",
  "engine.js?v=viking-optimal-v1",
  "manifest.webmanifest",
  "pwa.js",
  "icon-180.png",
  "icon-192.png",
  "icon.svg",
  "assets/asset_manifest.json?v=conquest-complete-v1",
  "assets/font_metrics.json",
  "assets/pacific_nafanua_club.webp",
  "assets/pacific_nafanua_underworld.webp",
  "assets/pacific_luau_arrival.webp",
  "assets/pacific_luau_fire.webp",
  "assets/pacific_luau_chief.webp",
  "assets/pacific_challenge_messenger.webp",
  "assets/pacific_challenge_cavern.webp",
  "assets/pacific_challenge_weapon.webp",
  "assets/pacific_challenge_retrieval.webp",
  "assets/pacific_challenge_union.webp",
  "assets/pacific_union_celebrating_background.png",
  "assets/pacific_union_koloka.png",
  "assets/pacific_union_liliuokalani.png",
  "assets/pacific_union_temoana.webp",
  "assets/pacific_union_hotu_matua.webp",
  "assets/pacific_union_makea_takau_ariki.webp",
  "assets/pacific_union_salamasina.webp",
  "assets/pacific_union_pomare.webp",
  "assets/pacific_union_george_tupou.webp",
  "assets/pacific_union_kupe.webp",
  "assets/pacific_union_ingava.webp",
  "assets/pacific_union_tem_binoka.webp",
  "assets/pacific_union_atai.webp",
  "assets/pacific_union_seru_cakobau.webp",
  "assets/pacific_union_isokelekel.webp",
  "assets/pacific_union_hurao.webp",
  "assets/pacific_union_bilung_ngerdokou.webp",
  "assets/pacific_union_dorothy_kabua.webp",
  "assets/pacific_union_roi_mata.webp",
  "assets/pacific_wrath_throne.webp",
  "assets/pacific_wrath_storm.webp",
  "assets/pacific_wrath_emerges.webp",
  "assets/pacific_wrath_reclaimed.webp",
  "assets/pacific_ending_fleet.webp",
  "assets/pacific_ending_council.webp",
  "assets/pacific_council_background.webp",
  "assets/pacific_council_koloka.webp",
  "assets/pacific_council_george_tupou.webp",
  "assets/pacific_council_temoana.webp",
  "assets/pacific_council_liliuokalani.webp",
  "assets/pacific_council_hotu_matua.webp",
  "assets/pacific_council_makea_takau_ariki.webp",
  "assets/pacific_council_salamasina.webp",
  "assets/pacific_council_pomare.webp",
  "assets/pacific_council_kupe.webp",
  "assets/pacific_council_ingava.webp",
  "assets/pacific_council_tem_binoka.webp",
  "assets/pacific_council_atai.webp",
  "assets/pacific_council_seru_cakobau.webp",
  "assets/pacific_council_isokelekel.webp",
  "assets/pacific_council_hurao.webp",
  "assets/pacific_council_bilung_ngerdokou.webp",
  "assets/pacific_council_dorothy_kabua.webp",
  "assets/pacific_council_roi_mata.webp",
  "assets/pacific_ending_celebration.webp",
  "assets/pacific_ending_fallen.webp",
  "assets/pacific_ending_voyage.webp",
  "assets/pacific_ending_throne.webp",
  "assets/pacific_hotu_matua.webp",
  "assets/pacific_kupe.webp",
  "assets/pacific_salamasina.webp",
  "assets/pacific_temoana.webp",
  "assets/pacific_pomare.webp",
  "assets/pacific_george_tupou.webp",
  "assets/pacific_makea_takau_ariki.webp",
  "assets/pacific_ingava.webp",
  "assets/pacific_tem_binoka.webp",
  "assets/pacific_atai.webp",
  "assets/pacific_seru_cakobau.webp",
  "assets/pacific_isokelekel.webp",
  "assets/pacific_hurao.webp",
  "assets/pacific_koloka_naime.webp",
  "assets/pacific_bilung_ngerdokou.webp",
  "assets/pacific_dorothy_kabua.webp",
  "assets/pacific_roi_mata.webp",
  "assets/board.webp",
  "assets/font_atlas.webp",
  "assets/hitmask.webp",
  "assets/home_castle_fallen.webp",
  "assets/home_castle_under_attack.webp",
  "assets/lady_catherine.webp",
  "assets/maiden_swordfight.webp",
  "assets/norman_castle.png",
  "assets/paint_alpha.webp",
  "assets/portrait_brian.webp",
  "assets/portrait_cedric.png",
  "assets/portrait_edmund.webp",
  "assets/portrait_geoffrey.png",
  "assets/portrait_philip.webp",
  "assets/portrait_reginald.webp",
  "assets/portrait_robin.webp",
  "assets/portrait_roger.webp",
  "assets/portrait_wilfred.png",
  "assets/portrait_wolfric.png",
  "assets/amiga_wilfred.png",
  "assets/amiga_cedric.png",
  "assets/amiga_geoffrey.png",
  "assets/amiga_wolfric.png",
  "assets/robin_sherwood.webp",
  "assets/sea_people_scene.webp",
  "assets/sea_debt_arrival.webp",
  "assets/sea_debt_damage.webp",
  "assets/sea_debt_repair.webp",
  "assets/sea_debt_farewell.webp",
  "assets/sea_people_portrait.webp",
  "assets/scots_scene.webp",
  "assets/oneida_scene.webp",
  "assets/union_hall.webp",
  "assets/union_congress.webp",
  "assets/union_articles.webp",
  "assets/discovery_charts.webp",
  "assets/discovery_voyage.webp",
  "assets/viking_warning.webp",
  "assets/viking_landing.webp",
  "assets/viking_chieftain.webp",
  "assets/viking_raven_banner.svg",
  "assets/longbow_invitation.webp",
  "assets/custom_saxon_castle.webp",
  "assets/custom_norman_castle.webp",
  "assets/custom_castle_under_construction.webp",
  "assets/custom_revolt_council.webp",
  "assets/custom_stronghold_under_attack.webp",
  "assets/custom_stronghold_fallen_message.webp",
  "assets/custom_fallen_castle.webp",
  "assets/custom_victory_message.webp",
  "assets/custom_the_end.webp",
  "assets/custom_conquest_complete.webp",
  "assets/longbow_gathering.webp",
  "assets/longbow_aim.webp",
  "assets/longbow_bullseye.webp",
  "assets/treason_dispatch.webp",
  "assets/treason_meeting.webp",
  "assets/rev_battlefield.webp",
  "assets/rev_siege.webp",
  "assets/rev_muster.webp",
  "assets/rev_victory.webp",
  "assets/rev_defeat.webp",
  "assets/rev_fort.webp",
  "assets/scots_portrait.webp",
  "assets/saxon_castle.webp",
  "assets/the_end.webp",
  "assets/title_splash.webp",
  "assets/tournament_joust.webp",
  "assets/tournament_trumpets.webp",
  "assets/lady_anne.webp",
  "assets/lady_katherine.png",
  "assets/lady_rebecca.png?v=77d4fc7fbd54",
  "assets/lady_rosalind.png?v=1c9e568f2407",
  "assets/rescue_castle_night.png",
  "assets/rescue_fireplace.png",
  "assets/stolen_gold.webp",
  "assets/trial_arena.webp",
  "assets/trial_duel.webp",
  "assets/trial_yield.webp",
  "assets/tournament_field.png",
  "assets/tournament_knight.png",
  "assets/stronghold_fallen_message.png",
  "assets/victory_message.png",
  "assets/conquest_complete.jpg",
  "assets/castle_under_construction.webp",
  "assets/revolt_council.webp"
];
const PORTRAITS=['charlemagne','joan','genghis','saladin','pachacuti','shaka','kamehameha','wu','hatshepsut','nzinga','lakshmibai','liliuokalani'].map(n=>'assets/world_'+n+'.webp');
const ENGLAND_PORTRAITS=['henry','anne','richard_lionheart','alfred','marshal','harold','richard_iii','boudica','aethelflaed','matilda','mary','elizabeth','edward_vi','saint_patrick'].map(n=>'assets/england_'+n+'.webp');
const USA_PORTRAITS=["assets/rev_washington.webp","assets/rev_franklin.webp","assets/rev_hamilton.webp","assets/rev_lafayette.webp","assets/rev_greene.webp","assets/rev_sampson.webp","assets/rev_arnold_patriot.webp","assets/rev_arnold_loyalist.webp","assets/rev_hutchinson.webp","assets/rev_galloway.webp","assets/rev_butler.webp","assets/rev_shippen.webp","assets/rev_brant.webp","assets/usa_sacagawea.webp"];
const KNOWN_WORLD_ART=["assets/world_sovereign_stronghold.webp","assets/world_imperialist_stronghold.webp","assets/world_sovereign_construction.webp","assets/world_imperialist_construction.webp","assets/world_sovereign_siege.webp","assets/world_imperialist_siege.webp","assets/world_revolt.webp","assets/world_robbery.webp","assets/world_sabotage.webp","assets/world_victory_message.webp","assets/world_victory_celebration.webp","assets/world_conquest_complete.webp","assets/world_stronghold_fallen.webp","assets/world_defeat.webp","assets/world_gold_raid_night.webp","assets/world_gold_raid_fight.webp"];
const URLS=[...PATHS,...PORTRAITS,...ENGLAND_PORTRAITS,...USA_PORTRAITS,...KNOWN_WORLD_ART].map(path=>new URL(path,ROOT).href);
const REQUIRED=new Set(URLS);
const HOME=new URL('index.html',ROOT).href;
async function fillCache(){
  const cache=await caches.open(CACHE);
  const missing=(await Promise.all(URLS.map(async url=>(await cache.match(url))?null:url))).filter(Boolean);
  if(missing.length)await cache.addAll(missing.map(url=>new Request(url,{cache:'reload'})));
  return cache;
}
self.addEventListener('install',event=>{
  // Do not activate until the complete release has been downloaded.
  event.waitUntil(fillCache());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith(PREFIX)&&name!==CACHE).map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==new URL(ROOT).origin||!url.href.startsWith(ROOT))return;
  const isHome=request.mode==='navigate'&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL(HOME).pathname);
  const key=isHome?HOME:url.href;
  if(!REQUIRED.has(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const saved=await cache.match(key);
    if(saved)return saved;
    const response=await fetch(new Request(key,{cache:'reload'}));
    if(response.ok)await cache.put(key,response.clone());
    return response;
  })());
});
self.addEventListener('message',event=>{
  if(event.data?.type!=='CROWN_OFFLINE_STATUS'||!event.ports[0])return;
  event.waitUntil((async()=>{
    try{
      await fillCache();
      event.ports[0].postMessage({ready:true,version:CACHE,count:URLS.length});
    }catch(error){
      event.ports[0].postMessage({ready:false,reason:String(error)});
    }
  })());
});
