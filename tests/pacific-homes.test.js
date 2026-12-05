import test from 'node:test';
import assert from 'node:assert/strict';
import {CrownState,Rng} from '../engine.js';
import {PACIFIC_ROSTER,worldChoices,preparePacific} from '../world-roster.js';
import {pacificMap} from '../pacific-map.js';
test('Pacific rulers always start in their historical islands, across all difficulty levels',()=>{
 for(const difficulty of ['easy','medium','hard'])for(let seed=1;seed<=32;seed++){
  const map=pacificMap(),rng=new Rng(seed),choices=worldChoices(rng,'pacific-islands');
  for(const selected of choices){
   const {world}=preparePacific(map,choices,selected,rng);
   const state=new CrownState({seed,difficulty,world,neighbors:map.neighbors,mechanicsOnly:true});
   assert.equal(Object.keys(state.lords).length,6);
   assert.equal(state.lords[state.human].faction,'Saxon');
   assert.equal(new Set(Object.values(state.lords).map(p=>p.home_province)).size,6);
   for(const [name,p] of Object.entries(state.lords)){
    assert.equal(map.territoryNames[p.home_province].name,PACIFIC_ROSTER[name].origin);
    assert.equal(p.campaign_province,p.home_province);
    assert.equal(state.provinces[p.home_province].owner,name);
    assert.equal(state.provinces[p.home_province].home_castle,true);
    assert.ok(state.colors[name]);
    assert.equal(state.norman_home_ids.includes(p.home_province),p.faction==='Norman');
   }
  }
 }
});
