import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {pulse,study} from '../src/heat.js';
import s from '../examples/startup.json' with {type:'json'};
const r=study(s);
const near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,a+' vs '+b);
test('lossless and small loss limit',()=>{
 const a=study({...s,alpha:0});assert.equal(a.minimum,.05);assert.equal(a.peak,0);
 near(pulse(1,1,1e-10).heat/1e-10,2/3);
});
test('passive impact across parameter box',()=>{
 for(const v of [.1,.5,2,5])for(const alpha of [1e-6,.01,.45,1]){
  const p=pulse(v,5,alpha);
  assert.ok(p.restitution>0&&p.restitution<1&&p.heat>0&&p.heat<2.5*v*v);
  near(Math.log1p(alpha*v)-Math.log1p(-alpha*v*p.restitution),alpha*v*(1+p.restitution));
 }
});
test('one impulse geometric series',()=>{
 const a=study({...s,speeds:[2],before:[]});
 near(a.peak,a.pulses[0].heat/s.capacity/(1-Math.exp(-s.dwell/s.tau)));
});
test('81 legal subsets and switching counterexample',()=>{
 assert.equal(r.states,81);assert.ok(r.nominalPass&&!r.pass);
 near(r.peak,15.12877046,1e-7);assert.deepEqual(r.prefix,[0,4,5,1]);
});
test('reconstruct witness from ambient',()=>{
 const q=Math.exp(-s.dwell/s.tau);
 let t=0;
 const run=ids=>ids.map(i=>t=t*q+r.pulses[i].heat/s.capacity);
 for(const path of [r.warmup,r.trace.map(a=>a.i)]){
  assert.equal(new Set(path).size,8);
  for(const [a,b] of s.before)assert.ok(path.indexOf(a)<path.indexOf(b));
 }
 for(let i=0;i<40;i++)run(r.warmup);
 near(t,r.boundary);near(Math.max(...run(r.trace.map(a=>a.i))),r.peak);
});
test('chain forces fixed order',()=>{
 const a=study({...s,before:Array.from({length:7},(_,i)=>[i,i+1])});
 near(a.peak,r.nominalPeak);assert.equal(a.states,9);
});
test('minimum bracket and centisecond rounding',()=>{
 assert.ok(study({...s,dwell:r.minimum}).pass);
 assert.ok(!study({...s,dwell:r.minimum-1e-7}).pass);
 assert.ok(!study({...s,dwell:2.02}).pass&&study({...s,dwell:2.03}).pass);
});
test('infeasible isolated pulse',()=>assert.equal(study({...s,limit:3}).minimum,null));
test('temperature scales with inverse capacity',()=>near(study({...s,capacity:8}).peak,r.peak/2));
test('longer time constant increases required spacing',()=>near(study({...s,tau:24}).minimum,2*r.minimum,2e-8));
for(const [k,x] of Object.entries({speeds:[],tau:NaN,limit:-1,capacity:0,alpha:Infinity,dwell:0,before:[[1,0]],mass:0}))
 test('reject '+k,()=>assert.throws(()=>study({...s,[k]:x}),RangeError));
test('bounded allocation and edge checks',()=>{
 for(const patch of [{speeds:Array(15).fill(1)},{before:[[0,8]]},{speeds:[0],before:[]}]){
  assert.throws(()=>study({...s,...patch}),RangeError);
 }
});
test('CLI round trip and error',()=>{
 assert.deepEqual(JSON.parse(execFileSync(process.execPath,['src/cli.js'])),r);
 assert.equal(spawnSync(process.execPath,['src/cli.js','package.json']).status,1);
});
test('bundle controls and export',async()=>{
 const html=readFileSync('dist/index.html','utf8');
 const fields=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
 for(const k of ['dwell','tau','alpha','limit'])fields[k].value=s[k];
 let blob;
 runInNewContext(html.split('<script type="module">')[1].split('</script>')[0],{
 document:{getElementById:k=>fields[k],createElement:()=>({click(){}})},Blob,
 URL:{createObjectURL:b=>{blob=b;},revokeObjectURL(){}},setTimeout:f=>f()
 });
 assert.match(fields.message.textContent,/switching exceeds/);fields.apply.onclick();fields.save.onclick();
 assert.equal(JSON.parse(await blob.text()).settings.dwell,2.03);
 assert.match(fields.message.textContent,/Both pass/);fields.limit.value=3;fields.limit.oninput();
 assert.match(fields.message.textContent,/No solution/);
 fields.tau.value=0;fields.tau.oninput();assert.ok(fields.save.disabled);
});
