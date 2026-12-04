import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {WORLD_RANKS,ENGLAND_START_RANK,ENGLAND_ROSTER,ENGLAND_NAMES,ENGLAND_ASSETS,HISTORICAL_NAMES,USA_ROSTER,worldChoices,choiceRanks,englandRescueCompatible} from '../world-roster.js';

test('custom England has fourteen unique portraits and isolated characters',()=>{
  assert.equal(ENGLAND_NAMES.length,14);
  assert.equal(ENGLAND_NAMES.filter(n=>ENGLAND_ROSTER[n].gender==='male').length,8);
  assert.equal(new Set(ENGLAND_ASSETS).size,14);
  const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
  for(const [name,asset] of [['Edward VI','england_edward_vi.webp'],['Saint Patrick','england_saint_patrick.webp']]){
    assert.equal(ENGLAND_ROSTER[name].asset,asset);
    assert.ok(existsSync(new URL('../assets/'+asset,import.meta.url)));
    assert.ok(sw.includes("'"+asset.replace(/^england_|\.webp$/g,'')+"'"));
    assert.ok(!HISTORICAL_NAMES.includes(name));
    assert.ok(!Object.hasOwn(USA_ROSTER,name));
    const rng={shuffle:n=>[name,...n.filter(x=>x!==name)]};
    const choices=worldChoices(rng,'england-custom');
    assert.ok(choices.includes(name));
    assert.equal(new Set(choices).size,4);
    assert.equal(Object.keys(choiceRanks(choices,'england-custom')).length,4);
  }
  assert.equal(englandRescueCompatible('Edward VI','Mary I'),false);
  assert.equal(englandRescueCompatible('Edward VI','Elizabeth I'),false);
  assert.equal(choiceRanks(['Saint Patrick','Edward VI','Harold Godwinson','Henry VIII'],'england-custom')['Harold Godwinson'],'Average');
});


test('every custom England character has the requested fixed starting tier',()=>{
  const expected={"Richard III":"Average","Mary I":"Average","Harold Godwinson":"Average","Saint Patrick":"Average","Anne Boleyn":"Fair","Henry VIII":"Fair","Edward VI":"Fair","Elizabeth I":"Strong","Alfred the Great":"Strong","Empress Matilda":"Strong","Boudica":"Strong","Richard the Lionheart":"Excellent","Aethelflaed":"Excellent","William Marshal":"Excellent"};
  assert.deepEqual(ENGLAND_START_RANK,expected);
  assert.deepEqual(choiceRanks(ENGLAND_NAMES,'england-custom'),expected);
  for(let i=0;i<14;i++){
    const choices=worldChoices({shuffle:n=>[...n.slice(i),...n.slice(0,i)]},'england-custom');
    assert.equal(new Set(choices).size,4);
    for(const n of choices)assert.equal(choiceRanks(choices,'england-custom')[n],expected[n]);
  }
});


test('England selection always includes one character per tier, in ascending order',()=>{
  const pools=WORLD_RANKS.map(rank=>ENGLAND_NAMES.filter(n=>ENGLAND_START_RANK[n]===rank));
  const seen=new Set();
  for(const a of pools[0])for(const b of pools[1])for(const c of pools[2])for(const d of pools[3]){
    const expected=[a,b,c,d];
    const rng={shuffle:n=>[...expected,...n.filter(x=>!expected.includes(x))]};
    const choices=worldChoices(rng,'england-custom');
    assert.deepEqual(choices,expected);
    assert.deepEqual(choices.map(n=>choiceRanks(choices,'england-custom')[n]),WORLD_RANKS);
    seen.add(choices.join('|'));
  }
  assert.equal(seen.size,144);
});
