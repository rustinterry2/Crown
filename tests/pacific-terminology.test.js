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
