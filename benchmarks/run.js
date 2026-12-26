import os from 'node:os';
import {study} from '../src/heat.js';
import s from '../examples/startup.json' with {type:'json'};
function time(options,n){
  for(let i=0;i<3;i++)study(options);
  const samples=[];
  for(let i=0;i<n;i++){
    const start=performance.now();study(options);samples.push(performance.now()-start);
  }
  samples.sort((a,b)=>a-b);
  return {n,median_ms:samples[n>>1],low_ms:samples[0],high_ms:samples.at(-1)};
}
console.log(JSON.stringify({cpu:os.cpus()[0].model,node:process.version,platform:os.platform(),
  default:time(s,101),unconstrained12:time({...s,speeds:s.speeds.concat([1,2,3,1]),before:[]},11),
  maxRSS_KiB_linux:process.resourceUsage().maxRSS,
  sensitivity:[8,12,16].map(tau=>{const {peak,minimum}=study({...s,tau});return {tau,peak,minimum};})},null,2));
