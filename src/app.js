import {study} from './heat.js';
const el=id=>document.getElementById(id),letter=i=>String.fromCharCode(65+i);
const fixed=x=>x.toFixed(3);
function chart(r){
  const max=1.15*Math.max(r.peak,r.settings.limit);
  const y=v=>260-235*v/max;
  let body='';
  for(let i=0;i<8;i++){
    const x=64+71*i;
    for(const [series,dx,color] of [[r.trace,0,'#62efcc'],[r.baseline,24,'#ffab68']]){
      const p=series[i],top=y(p.rise);
      body+='<rect x="'+(x+dx)+'" y="'+top+'" width="21" height="'+(260-top)+'" rx="3" fill="'+color+'"><title>'+letter(p.i)+' · '+fixed(p.rise)+' K</title></rect>';
    }
    body+='<text text-anchor="middle" x="'+(x+22)+'" y="286">'+(i+1)+'</text>';
  }
  const line=y(r.settings.limit);
  return '<svg viewBox="0 0 640 314" role="img" aria-label="Post-impact rises by slot" fill="#dbe8ed" font-size="16">'+
  '<text x="0" y="27">'+max.toFixed(1)+'</text><text x="20" y="260">0</text><text x="275" y="310">Impact slot</text>'+
  '<path stroke="#6c8290" d="M50 25V260H626" fill="none"/>'+body+
  '<path d="M50 '+line+'H625" stroke="white" stroke-dasharray="5 5" stroke-width="2"/><text x="0" y="'+(line+4)+'">'+r.settings.limit+'</text></svg>';
}
let report;
function draw(){
  const s={...defaults};
  for(const [id,unit] of Object.entries({dwell:'s',limit:'K',tau:'s',alpha:'s/m'})){
    s[id]=Number(el(id).value);
    el(id+'Out').textContent=s[id]+' '+unit;
  }
  report=study(s);
  const r=report,t=r.minimum===null?null:Math.ceil(100*r.minimum)/100;
  const label=t===null?'No solution up to 600 s':t.toFixed(2)+' s minimum at 0.01 s resolution';
  el('message').textContent=(r.pass?'Both pass':r.nominalPass?'Repeating A–H passes, switching exceeds limit':'Both exceed limit')+'　 /　 '+label;
  el('message').className=r.pass?'':'warn';
  el('peak').textContent=fixed(r.peak)+' K vs '+fixed(r.nominalPeak)+' K';
  el('plot').innerHTML=chart(r);
  const path=(ids,n)=>ids.map((i,j)=>'<span class="'+(j<n?'hot':'')+'">'+letter(i)+'</span>').join('');
  el('warm').innerHTML=path(r.warmup,0);el('switch').innerHTML=path(r.trace.map(a=>a.i),r.prefix.length);
  el('compare').innerHTML=[['Boundary rise',fixed(r.boundary)+' K'],['Peak slot',r.prefix.length],['Headroom',fixed(s.limit-r.peak)+' K']].map(([a,b])=>'<div>'+a+'<strong>'+b+'</strong></div>').join('');
  el('apply').disabled=t===null||t<.5||t>6;
  el('apply').textContent=el('apply').disabled?'Outside slider range':'Apply '+t.toFixed(2)+' s spacing';
  el('rows').innerHTML=r.pulses.map((p,i)=>'<tr>'+[letter(i),p.speed,fixed(p.restitution),fixed(p.heat),fixed(p.heat/s.capacity)].map(a=>'<td>'+a+'</td>').join('')+'</tr>').join('');
}
function refresh(){
  try{draw();el('save').disabled=false;}
  catch(e){report=null;el('save').disabled=el('apply').disabled=true;el('message').textContent=e.message;}
}
for(const id of ['dwell','limit','tau','alpha'])el(id).oninput=refresh;
el('apply').onclick=()=>{el('dwell').value=Math.ceil(report.minimum*100)/100;refresh();};
el('save').onclick=()=>{
  if(!report)return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(report)],{type:'application/json'}));
  a.download='impact-study.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
refresh();
