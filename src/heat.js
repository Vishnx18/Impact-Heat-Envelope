// SI units. Indices start at 0. The supplied order must be a legal baseline.
function bounded(value,lo,hi) {
  if(!Number.isFinite(value)||value<lo||value>hi)throw new RangeError('Expected number in ['+lo+', '+hi+']');
}
function check(s) {
  if(!s||!Array.isArray(s.speeds)||!Array.isArray(s.before))throw new RangeError('Missing speeds or precedence');
  const n=s.speeds.length;
  bounded(n,1,14);
  const requires=new Int32Array(n);
  for(const pair of s.before) {
    if(!Array.isArray(pair)||pair.length!==2||!pair.every(Number.isInteger)||
       pair[0]<0||pair[1]>=n||pair[0]>=pair[1])throw new RangeError('Require zero-based edges i < j in nominal order');
    requires[pair[1]]|=1<<pair[0];
  }
  bounded(s.capacity,1,500);bounded(s.tau,1,120);bounded(s.dwell,.05,600);bounded(s.limit,.1,500);
  return requires;
}
// I(x) = x - ln(1+x); avoid subtracting nearly equal numbers near zero.
function primitive(x) {
  if(Math.abs(x)>.01)return x-Math.log1p(x);
  let y=0;
  for(let k=12;k>=2;k--)y=1/k-x*y;
  return x*x*y;
}
export function pulse(speed,mass,alpha) {
  bounded(speed,.1,5);bounded(mass,.1,50);bounded(alpha,0,1);
  const a=alpha*speed;
  if(a===0)return {speed,restitution:1,heat:0};
  if(a<1e-6){
    const loss=2*a/3-4*a*a/9;
    return {speed,restitution:1-loss,heat:mass*speed*speed*loss*(2-loss)/2};
  }
  const target=primitive(a);
  let lo=0,hi=Math.min(1,a);
  for(let i=0;i<60;i++){
    const mid=(lo+hi)/2;
    if(primitive(-mid)<target)lo=mid;else hi=mid;
  }
  const e=(lo+hi)/(2*a);
  return {speed,restitution:e,heat:mass*speed*speed*(1-e)*(1+e)/2};
}
// Each reachable subset retains its hottest endpoint. Future maps are increasing.
function solve(rise,requires,tau,dwell) {
  const n=rise.length,full=(1<<n)-1,q=Math.exp(-dwell/tau);
  const temp=new Float64Array(full+1).fill(-Infinity),last=new Int8Array(full+1);
  temp[0]=0;
  let states=0;
  for(let mask=0;mask<=full;mask++){
    if(temp[mask]===-Infinity)continue;
    states++;
    for(let j=0;j<n;j++){
      const bit=1<<j;
      if((mask&bit)||(requires[j]&mask)!==requires[j])continue;
      const next=mask|bit,t=temp[mask]*q+rise[j];
      if(t>temp[next]){temp[next]=t;last[next]=j;}
    }
  }
  const denom=-Math.expm1(-n*dwell/tau);
  const boundary=temp[full]/denom;
  let peak=-Infinity,critical=0;
  for(let mask=1;mask<=full;mask++){
    if(temp[mask]===-Infinity)continue;
    let size=0;
    for(let m=mask;m;m&=m-1)size++;
    const value=temp[mask]+boundary*Math.exp(-size*dwell/tau);
    if(value>peak){peak=value;critical=mask;}
  }
  function order(mask){
    const path=[];
    while(mask){const i=last[mask];path.push(i);mask^=1<<i;}
    return path.reverse();
  }
  const nominal=rise.map((_,i)=>i);
  const witness=order(critical).concat(nominal.filter(i=>!(critical&(1<<i))));
  function replay(path,start){
    let t=start;
    return path.map(i=>({i,rise:t=q*t+rise[i]}));
  }
  const nominalStart=replay(nominal,0).at(-1).rise/denom;
  const baseline=replay(nominal,nominalStart);
  return {states,boundary,peak,warmup:order(full),trace:replay(witness,boundary),
    prefix:order(critical),baseline,nominalPeak:Math.max(...baseline.map(x=>x.rise))};
}
export function study(s) {
  const requires=check(s);
  const pulses=Array.from(s.speeds,v=>pulse(v,s.mass,s.alpha));
  const rise=pulses.map(p=>p.heat/s.capacity);
  const at=t=>solve(rise,requires,s.tau,t);
  const result=at(s.dwell);
  let minimum=null;
  // Dwell search includes both endpoints. Null means outside supported range.
  if(at(600).peak<=s.limit){
    let lo=.05,hi=600;
    if(at(lo).peak<=s.limit)hi=lo;
    else for(let i=0;i<36;i++){
      const mid=(lo+hi)/2;
      if(at(mid).peak>s.limit)lo=mid;else hi=mid;
    }
    minimum=hi;
  }
  return {settings:s,pulses,...result,minimum,pass:result.peak<=s.limit,nominalPass:result.nominalPeak<=s.limit};
}
