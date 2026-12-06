import test from 'node:test';
import assert from 'node:assert/strict';
import {campaignConfig,campaignText,pacificCopy,pacificSummary} from '../campaign-identity.js';
test('Pacific vocabulary is scoped to Pacific and is safe to render repeatedly',()=>{
 const input='Transfer Troops: Soldiers, Knights, Catapults, Army, Stronghold, Castle, Garrison';
 const expected='Transfer Warriors: Fighters, Elite warriors, War canoes, Warband, Chiefdom, Fort, Defenders';
 assert.equal(campaignText(input,campaignConfig('pacific-islands')),expected);
 assert.equal(campaignText(input,campaignConfig('england')),input);
 assert.equal(campaignText(input,campaignConfig('england-custom')),input);
 assert.equal(pacificCopy(expected),expected);
 assert.equal(pacificCopy('Armies, castles, strongholds, garrisons'), 'Warbands, forts, chiefdoms, defenders');
 assert.equal(pacificCopy('Includes a 10 soldier garrison'),'Includes 10 defenders');
 assert.equal(pacificCopy('A knight and an army need 1 catapults.'),'An elite warrior and a warband need 1 war canoe.');
 assert.equal(pacificSummary({soldiers:5,knights:1,catapults:2}),'5 fighters / 1 elite warrior / 2 war canoes');
});

test('active campaign copies preserve Pacific terminology on all screens',()=>{
 // startCampaign spreads the identity to add its world-specific forest setting.
 const cfg={...campaignConfig('pacific-islands'),forest:''};
 const cases=[
 ['Build Army','Build Warband'],['Soldiers  1 g','Fighters  1 g'],
 ['Knights  8 g','Elite warriors  8 g'],['Catapults  15 g','War canoes  15 g'],
 ['Castle  20 g','Fort  20 g'],['Field troops: 19 fighters / 0 elite warriors / 0 war canoes','Field warriors: 19 fighters / 0 elite warriors / 0 war canoes'],
 ['Stronghold: 0 fighters / 0 elite warriors / 0 war canoes','Chiefdom: 0 fighters / 0 elite warriors / 0 war canoes'],
 ['Move Army','Move Warband'],['Transfer Troops','Transfer Warriors'],
 ['Thy Stronghold Is Lost','Thy Chiefdom Is Lost'],['Stronghold garrison','Chiefdom defenders'],
 ['Place Thy Castle','Place Thy Fort'],['Castles built','Forts built'],['Troops lost','Warriors lost'],
 ['Transfer soldiers or knights before marching','Transfer fighters or elite warriors before marching'],
 ['You need a catapult to siege this Castle','You need a war canoe to siege this Fort']
 ];
 for(const [input,expected] of cases){
  assert.equal(campaignText(input,cfg),expected,input);
  assert.equal(campaignText(input,{...campaignConfig('england-custom'),forest:''}),input,input);
  assert.equal(pacificCopy(expected),expected,input);
 }
});
