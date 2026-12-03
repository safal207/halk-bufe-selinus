import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {categories,menu} from '../menu.js';
import {nutritionData} from '../nutrition-data.js';

test('photo-only shelf drinks have no unverified order, nutrition or product claims',()=>{
  const references=menu.filter(item=>item.referenceOnly);
  assert.deepEqual(references.map(item=>item.id).sort(),['pepsi','water']);
  assert.deepEqual(menu.filter(item=>item.category==='cold-drinks'),references);
  assert.equal(new Set(menu.map(item=>item.id)).size,menu.length);
  for(const item of references){
    assert.equal(item.price,null);
    assert.equal(item.photo,'reference/drinks-fridge');
    assert.equal(nutritionData[item.id],undefined);
    assert.ok(existsSync(new URL('../assets/'+item.photo+'.webp',import.meta.url)));
    for(const lang of ['tr','ru','en','de']){
      assert.ok(item.name[lang].length);
      assert.ok(item.description[lang].length>50);
      assert.ok(categories.find(row=>row.id===item.category).name[lang].length);
      assert.ok(!existsSync(new URL('../dish/'+lang+'/'+item.id+'/index.html',import.meta.url)));
    }
  }
});
