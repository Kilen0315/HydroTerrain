'use strict';
const assert=require('node:assert/strict');
const T=require('../src/terrain.js');
let a=T.create(129,42,.53),b=T.create(129,42,.53),c=T.create(129,43,.53);
assert.deepEqual(a.before,b.before);assert.notDeepEqual(a.before,c.before);
assert.equal(T.metrics(a).meanChange,0);
let start=Date.now();T.advance(a,30000);T.advance(b,10000);T.advance(b,20000);
assert.deepEqual(a.height,b.height);assert.deepEqual(a.flow,b.flow);
let m=T.metrics(a);assert.equal(m.droplets,30000);assert(m.meanChange>0);assert(m.maxFlow>0);assert(m.changedPct>0);assert(Math.abs(m.massError)<1e-8);assert(Math.abs(m.eroded-m.deposited)<1e-7);assert(a.height.every(Number.isFinite));assert.deepEqual(a.before,T.generate(129,42,.53));
for(let n of [97,161,193]){let s=T.create(n,101,.65);T.advance(s,2000,{erosion:.65,deposition:.2,evaporation:.02});let m=T.metrics(s);assert(s.height.every(Number.isFinite));assert(Math.abs(m.massError)<1e-8);}
console.log('PASS: deterministic terrain, batch reproducibility, sediment budget, grid sizes, finite values');console.log(JSON.stringify(m,null,2));console.log('Test elapsed ms:',Date.now()-start);
