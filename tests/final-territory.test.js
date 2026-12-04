import test from 'node:test';
import assert from 'node:assert/strict';
import {CrownState,VIKINGS,EMPTY,COUNT} from '../engine.js';

function finalPosition({seed=20,weak=false,withVikings=false,remote=false}={}){
 const g=new CrownState({seed,difficulty:'hard'}),h=g.human,target=g.lords[h].home_province;
 const attacker=Object.keys(g.lords).find(n=>g.lords[n].faction==='Norman'&&n!==h);
 const p=g.lords[attacker],home=p.home_province;
 for(const [n,l] of Object.entries(g.lords)){
   if(n!==h&&n!==attacker){l.alive=false;l.home_army=EMPTY();l.campaign_army=EMPTY();}
 }
 for(const id of g.ids){
   const pr=g.provinces[id];pr.owner=id===target?h:attacker;pr.home_castle=id===target||id===home;
   pr.secondary_castle=false;pr.castle_garrison=0;pr.castle_equipment={knights:0,catapults:0};
 }
 p.campaign_province=remote?home:g.neighbors[target][0];
 p.home_army={soldiers:20,knights:0,catapults:0};
 p.campaign_army={soldiers:weak?1:300,knights:0,catapults:weak?0:3};
 p.treasury=weak?200:100;
 g.lords[h].home_army={soldiers:20,knights:0,catapults:0};
 g.lords[h].campaign_army=EMPTY();
 if(withVikings){
   const id=g.ids.find(id=>id!==home&&id!==target&&id!==p.campaign_province&&!g.neighbors[target].includes(id));
   g.provinces[id].owner=VIKINGS;g.lords[VIKINGS]={faction:'Viking',alive:true};
 }
 return {g,h,target,attacker,p};
}
test('strong AI attacks the last enemy territory immediately, even from afar',()=>{
 for(const remote of [false,true]){
   const {g,target,attacker}=finalPosition({remote,withVikings:true});
   assert.equal(g.aiFinalTarget(attacker),target);
   g.aiOne(attacker);
   assert.ok(g.ledger.some(e=>e.lord===attacker&&e.province===target&&['battle','unopposed_capture'].includes(e.action)));
   assert.ok(!g.ledger.some(e=>e.lord===attacker&&e.action==='purchase_troops'));
 }
});
test('weak AI purchases a siege army, then attacks on the next turn',()=>{
 const {g,target,attacker,p}=finalPosition({weak:true,remote:true});
 g.aiOne(attacker);
 const purchase=g.ledger.find(e=>e.lord===attacker&&e.action==='purchase_troops');
 assert.ok(purchase);assert.equal(purchase.units.catapults,1);
 assert.ok(!g.ledger.some(e=>e.action==='battle'&&e.lord===attacker));
 assert.ok(p.treasury>=0);
 g.aiOne(attacker);
 assert.ok(g.ledger.some(e=>e.lord===attacker&&e.province===target&&['battle','unopposed_capture'].includes(e.action)));
});
test('an unconquered neutral province prevents the final-territory override',()=>{
 const {g,target,attacker}=finalPosition();
 const neutral=g.ids.find(id=>id!==target&&id!==g.lords[attacker].home_province);
 g.provinces[neutral].owner=null;
 assert.equal(g.aiFinalTarget(attacker),null);
});


test('lone human is attacked even at minimum odds and with neutral or Viking land remaining',()=>{
 for(const remote of [false,true]){
   const {g,h,target,attacker,p}=finalPosition({remote,withVikings:true});
   g.lords[h].home_army.soldiers=5000;
   p.campaign_army={soldiers:1,knights:0,catapults:1};
   const neutral=g.ids.find(id=>id!==target&&id!==p.home_province&&id!==p.campaign_province&&g.provinces[id].owner===attacker&&!g.neighbors[target].includes(id));
   // Use a neutral province outside the approach to the target.
   const route=g.aiFinalRoute(attacker,target);
   const safe=g.ids.find(id=>id!==target&&id!==p.home_province&&id!==p.campaign_province&&g.provinces[id].owner===attacker&&!route.includes(id));
   if(safe!==undefined)g.provinces[safe].owner=null;
   assert.equal(g.aiLoneHumanTarget(attacker),target);
   assert.ok(g.aiTactic(attacker,target)[1]<.01);
   g.aiOne(attacker);
   assert.ok(g.ledger.some(e=>e.action==='battle'&&e.lord===attacker&&e.province===target));
   assert.ok(!g.ledger.some(e=>e.action==='purchase_troops'&&e.lord===attacker));
 }
});
test('buy only a missing catapult, then attack regardless of odds next turn',()=>{
 const {g,h,target,attacker,p}=finalPosition({weak:true,remote:true});
 g.lords[h].home_army.soldiers=5000;
 p.treasury=15;
 g.aiOne(attacker);
 const purchase=g.ledger.find(e=>e.action==='purchase_troops'&&e.lord===attacker);
 assert.equal(purchase.units.catapults,1);assert.equal(purchase.units.soldiers,0);
 assert.equal(p.treasury,0);
 assert.ok(!g.ledger.some(e=>e.action==='battle'));
 g.aiOne(attacker);
 assert.ok(g.ledger.some(e=>e.action==='battle'&&e.lord===attacker&&e.province===target));
});
test('save for a catapult if unaffordable, then buy it and attack',()=>{
 const {g,target,attacker,p}=finalPosition({weak:true});
 p.treasury=14;g.aiOne(attacker);
 assert.equal(p.treasury,14);
 assert.ok(!g.ledger.some(e=>e.action==='purchase_troops'));
 p.treasury=15;g.aiOne(attacker);
 assert.equal(p.treasury,0);
 g.aiOne(attacker);
 assert.ok(g.ledger.some(e=>['battle','unopposed_capture'].includes(e.action)&&e.lord===attacker&&e.province===target));
});
test('empty field army recruits minimum infantry rather than attempting illegal siege',()=>{
 const {g,target,attacker,p}=finalPosition({weak:true,remote:true});
 p.campaign_army=EMPTY();p.treasury=16;
 g.aiOne(attacker);
 const purchase=g.ledger.find(e=>e.action==='purchase_troops'&&e.lord===attacker);
 assert.equal(purchase.units.catapults,1);assert.equal(purchase.units.soldiers,1);
 g.aiOne(attacker);
 assert.ok(g.ledger.some(e=>e.action==='battle'&&e.lord===attacker&&e.province===target));
});
test('lone-human override is disabled if a living ally or second territory remains',()=>{
 const {g,h,target,attacker}=finalPosition();
 const ally=Object.keys(g.lords).find(n=>n!==h&&n!==attacker);
 g.lords[ally].alive=true;g.lords[ally].faction=g.lords[h].faction;
 assert.equal(g.aiLoneHumanTarget(attacker),null);
 g.lords[ally].alive=false;
 const extra=g.ids.find(id=>id!==target&&id!==g.lords[attacker].home_province);
 g.provinces[extra].owner=h;
 assert.equal(g.aiLoneHumanTarget(attacker),null);
 assert.equal(g.aiLoneHumanTarget(VIKINGS),null);
});
