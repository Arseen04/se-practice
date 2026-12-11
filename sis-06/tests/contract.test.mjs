import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePortion } from '../code/validate.js';
import { scalePortion, runPortion } from '../code/logic.js';

const input = (x={}) => ({name:'oats',unit:'cup',originalServings:2,desiredServings:4,quantity:1.5,...x});
const evaluate = x => { const v=validatePortion(x); return v.ok ? `${scalePortion(v.value).name}: ${scalePortion(v.value).amount} ${scalePortion(v.value).unit}` : `Error: ${v.error}`; };

test('T1 normal',()=>assert.equal(evaluate(input()),'oats: 3.00 cup'));
test('T2 first and last serving boundaries',()=>{assert.equal(evaluate(input({originalServings:1,desiredServings:20,quantity:.25})),'oats: 5.00 cup')});
test('T3 quantity upper boundary',()=>assert.equal(evaluate(input({name:'pepper',originalServings:20,desiredServings:1,quantity:10000,unit:'mg'})),'pepper: 500.00 mg'));
test('T4 invalid name inputs',()=>{assert.equal(evaluate(input({name:' '})),'Error: Name is required.');assert.match(evaluate(input({name:'x'.repeat(41)})),/Name must be at most 40 characters/)});
test('T5 fractional servings',()=>assert.match(evaluate(input({originalServings:2.5})),/whole numbers from 1 to 20/));
test('T6 zero quantity',()=>assert.match(evaluate(input({quantity:0})),/greater than 0 and at most 10000/));
test('T7 failure clears stale output and shows fallback',()=>{const o={result:{textContent:'old'},error:{textContent:''}};runPortion(input(),o,()=>{throw Error('injected failure')});assert.equal(o.result.textContent,'');assert.equal(o.error.textContent,'Could not calculate; check values.')});
test('T8 repeated request is deterministic',()=>assert.equal(evaluate(input()),evaluate(input())));
