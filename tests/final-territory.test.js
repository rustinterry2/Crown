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
