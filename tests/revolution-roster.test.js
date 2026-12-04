import test from 'node:test';
import assert from 'node:assert/strict';
import {CrownState,Rng,SAXON,NORMAN,NORMANS,START_RANK} from '../engine.js';
import {USA_START_RANK,WORLD_RANKS,USA_ROSTER,USA_PATRIOTS,USA_LOYALISTS,ARNOLD,worldChoices,choiceRanks,prepareUSA,royalRescue} from '../world-roster.js';
import {uploadedMap} from '../random-map.js';
import {BUILTIN_MAPS,builtinLand} from '../map-library.js';
test('American Revolution fixed factions and independent Arnold',()=>{
 const land=builtinLand(BUILTIN_MAPS.find(m=>m.id==='united-states'));
 for(const size of [12,18,40])for(let seed=1;seed<=6;seed++){
  const map=uploadedMap(seed,land,size);
  for(const [difficulty,count] of [['easy',4],['medium',3],['hard',2]]){
   const rng=new Rng(seed*97+size),choices=worldChoices(rng,'united-states');
   assert.equal(choices.length,4);assert.ok(choices.every(n=>USA_PATRIOTS.includes(n)));
   const p=prepareUSA(map,choices,choices[0],rng,SAXON,NORMAN,NORMANS.map(n=>START_RANK[n]),difficulty);
   const g=new CrownState({seed,difficulty,world:p.world,neighbors:p.map.neighbors});
   const active=Object.keys(g.lords),patriots=active.filter(n=>g.lords[n].faction==='Saxon'),loyalists=active.filter(n=>g.lords[n].faction==='Norman');
   assert.equal(active.length,6);assert.equal(patriots.length,count);assert.equal(loyalists.length,6-count);
   assert.ok(patriots.includes(ARNOLD)&&g.human!==ARNOLD);assert.ok(loyalists.every(n=>USA_LOYALISTS.includes(n)));
   assert.equal(new Set(active.map(n=>JSON.stringify(g.colors[n]))).size,6);
   assert.ok(patriots.every(n=>USA_ROSTER[n].faction==='Patriot'));
   assert.ok(active.every(n=>g.provinces[g.lords[n].home_province].owner===n));
   for(const n of patriots)assert.equal(g.rank(n),n===ARNOLD?'Strong':USA_START_RANK[n]);
   const neutral=g.ids.find(id=>!g.provinces[id].owner);g.provinces[neutral].owner=ARNOLD;g.turn=4;
   assert.ok(!g.maidenCandidates().includes(ARNOLD));assert.throws(()=>g.maidenUnion(ARNOLD));assert.equal(royalRescue(g,g.maidenCandidates(),rng),null);
  }
 }
});


test('Six selectable Patriots have fixed ranks and exactly one of each tier is displayed',()=>{
 assert.equal(USA_ROSTER['Nathanael Greene'].asset,'rev_greene.webp');
 assert.ok(!Object.hasOwn(USA_ROSTER,'Abigail Adams'));
 assert.equal(USA_PATRIOTS.length,6);
 for(let seed=1;seed<=500;seed++){
  const choices=worldChoices(new Rng(seed),'united-states');
  assert.deepEqual(choices.map(n=>choiceRanks(choices,'united-states')[n]),['Average','Fair','Strong','Excellent']);
  assert.equal(choices[0],'Deborah Sampson');
  assert.equal(choices[3],'George Washington');
  for(const n of choices)assert.equal(choiceRanks(choices,'united-states')[n],USA_START_RANK[n]);
 }
});


test('All four Patriot combinations remain available, with fixed character-specific ranks',()=>{
 const expected={"Deborah Sampson":"Average","Nathanael Greene":"Fair","James Armistead Lafayette":"Fair","Alexander Hamilton":"Strong","Benjamin Franklin":"Strong","George Washington":"Excellent"};
 assert.deepEqual(USA_START_RANK,expected);
 assert.deepEqual(choiceRanks(USA_PATRIOTS,'united-states'),expected);
 const seen=new Set();
 for(let seed=1;seed<=1000;seed++){
   const choices=worldChoices(new Rng(seed),'united-states');
   assert.deepEqual(choices.map(n=>USA_START_RANK[n]),WORLD_RANKS);
   assert.equal(choices[0],'Deborah Sampson');
   assert.equal(choices[3],'George Washington');
   seen.add(choices.join('|'));
 }
 assert.equal(seen.size,4);
 for(const fair of ['Nathanael Greene','James Armistead Lafayette'])
 for(const strong of ['Alexander Hamilton','Benjamin Franklin'])
   assert.ok(seen.has(['Deborah Sampson',fair,strong,'George Washington'].join('|')));
});
