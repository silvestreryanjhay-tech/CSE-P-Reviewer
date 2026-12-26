const app=document.getElementById('app'),KEY='csepro2027';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const total=Object.values(C).reduce((t,c)=>t+c.q.length,0);
let S={view:'front',size:'20',timed:'no'};
const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.view)S=s}catch(e){}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function item([c,i]){return C[c].q[i]}
function start(keys,title,list){
  if(!list){const pools=keys.map(k=>shuf(C[k].q.map((_,i)=>[k,i])));
    const all=pools.flat().length,n=S.size==='all'?all:Math.min(+S.size,all);
    // proportional mix, kept grouped by category
    const take=pools.map(p=>Math.floor(n*p.length/all));let left=n-take.reduce((a,b)=>a+b,0);
    for(let i=0;left>0;i=(i+1)%pools.length)if(take[i]<pools[i].length){take[i]++;left--}
    list=pools.flatMap((p,i)=>p.slice(0,take[i]))}
  Object.assign(S,{view:'quiz',title,at:0,ask:false,filter:'all',ans:{},flag:{},
    set:list.map(r=>({r,o:shuf([0,1,2,3])})),
    end:S.timed==='yes'?Date.now()+Math.round(list.length*67)*1000:0,began:Date.now()});
  go();
}
function go(){save();render();scrollTo(0,0)}
const clock=s=>{const h=s/3600|0,m=s%3600/60|0;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const ICON={num:'123',gram:'Aa',vocab:'ABC',fil:'Fil',ana:'?!',read:'¶',gen:'PH'};
const nav=()=>`<nav><span class="brand">CSE Pro Reviewer</span><button data-a="front">Home</button><button data-a="home">Categories</button><button class="primary" data-a="mix">Mock exam</button></nav>`;
const days=()=>Math.ceil((new Date('2027-03-14T00:00:00+08:00')-Date.now())/864e5);
const foot=`<footer>Unofficial practice reviewer ito at hindi galing sa Civil Service Commission.</footer>`;
function front(){
  return `${nav()}<section class="hero"><div>${days()>0?`<span class="pill">${days()} days bago ang exam · March 14, 2027</span>`:''}
  <h1>Ipasa natin ang CSE Professional.</h1><p class="soft">Mag-practice per category o mag-mock exam. Makikita mo ang score at tamang sagot pagkatapos.</p>
  <div class="row"><button class="primary" data-a="home">Simulan ang review</button><button data-a="mix">Mag-mock exam</button></div></div>
  <div class="omr" aria-hidden="true">${[1,3,0,2,1].map((on,n)=>`<div><span>${n+1}.</span>${[0,1,2,3].map(i=>`<i class="${i===on?'on':''}"></i>`).join('')}</div>`).join('')}</div></section>
  <div class="stats"><div><b>${total}</b>questions</div><div><b>${Object.keys(C).length}</b>categories</div><div><b>80%</b>target score</div></div>
  <h2>Pumili ng category</h2><div class="row">${Object.entries(C).map(([k,c])=>`<button data-a="cat" data-v="${k}">${c.n}</button>`).join('')}</div>${foot}`;
}
function home(){
  const opt=(v,l,c)=>`<option value="${v}"${v===c?' selected':''}>${l}</option>`;
  return `${nav()}<h2>Categories</h2><div class="row"><label for="size">Ilang items?</label><select id="size">${opt('10','10',S.size)}${opt('20','20',S.size)}${opt('50','50',S.size)}${opt('all','Lahat',S.size)}</select>
  <label for="timed">Timer</label><select id="timed">${opt('no','Wala',S.timed)}${opt('yes','Meron (67 sec/item)',S.timed)}</select></div>
  <div class="grid">${Object.entries(C).map(([k,c])=>`<article class="sheet card"><span class="icon" aria-hidden="true">${ICON[k]}</span><h3>${c.n}</h3><p>${c.d}<br><b>${c.q.length} questions</b></p><button class="primary" data-a="cat" data-v="${k}">Simulan</button></article>`).join('')}</div>
  <div class="sheet mock"><div><h3>Mixed mock exam</h3><span class="soft">Halo-halo mula sa lahat ng category.</span></div><button class="primary" data-a="mix">Simulan ang mock exam</button></div>${foot}`;
}
function quiz(){
  const {set,at,ans,flag}=S,q=set[at],d=item(q.r),done=Object.keys(ans).length;
  return `<div class="row top"><button data-a="quit">Umalis</button><b>${at+1} / ${set.length}</b><b id="time" aria-label="Oras">${S.end?clock(Math.max(0,Math.ceil((S.end-Date.now())/1000))):'No timer'}</b><div class="bar"><i style="width:${done/set.length*100}%"></i></div></div>
  <section class="sheet"><p class="soft" style="margin-top:0">${C[q.r[0]].n}</p>${d[6]?`<p class="passage">${esc(d[6])}</p>`:''}<p class="q">${esc(d[0])}</p>
  ${q.o.map((o,i)=>`<button class="opt" data-a="pick" data-v="${o}" aria-pressed="${ans[at]===o}"><span class="dot">${'ABCD'[i]}</span><span>${esc(d[o+1])}</span></button>`).join('')}</section>
  <div class="row" style="margin-top:14px"><button data-a="prev"${at?'':' disabled'}>Previous</button><button data-a="flag">${flag[at]?'Alisin ang flag':'I-flag'}</button><button data-a="next"${at<set.length-1?'':' disabled'}>Next</button><button class="primary" data-a="ask" style="margin-left:auto">I-submit</button></div>
  ${S.ask?`<div class="sheet" role="alert"><p><b>I-submit na?</b> ${set.length-done} pa ang walang sagot.</p><div class="row"><button class="primary" data-a="submit">Oo, i-check na</button><button data-a="cancel">Balik muna</button></div></div>`:''}
  <div class="sheet"><b>Answer sheet</b><div class="nums">${set.map((_,i)=>`<button data-a="jump" data-v="${i}" class="${i in ans?'done':''} ${flag[i]?'flag':''} ${i===at?'now':''}" aria-label="Item ${i+1}${i in ans?', may sagot':''}">${i+1}</button>`).join('')}</div></div>`;
}
function results(){
  const {set,ans}=S,right=i=>ans[i]===0,score=set.filter((_,i)=>right(i)).length,pct=score/set.length*100,by={};
  set.forEach((q,i)=>{const b=by[q.r[0]]||(by[q.r[0]]=[0,0]);b[0]+=right(i);b[1]++});
  const shown=set.map((q,i)=>i).filter(i=>S.filter==='all'||!right(i));
  const tab=(v,l)=>`<button data-a="filter" data-v="${v}" class="${S.filter===v?'primary':''}">${l}</button>`;
  return `<p class="soft">${esc(S.title)} · natapos sa ${clock(S.took)}</p><div class="score ${pct>=80?'pass':'fail'}">${score}/${set.length}</div>
  <h2>${pct.toFixed(1)}% · ${pct>=80?'Pasado sa 80% target. Galing!':'Kulang pa sa 80% target. Review ulit, kaya yan.'}</h2>
  <div class="sheet">${Object.entries(by).map(([k,[r,n]])=>`<div class="stat"><span>${C[k].n}</span><b>${r}/${n}</b><div class="bar"><i style="width:${r/n*100}%"></i></div></div>`).join('')}</div>
  <div class="row" style="margin-top:16px"><button class="primary" data-a="home">Bumalik sa categories</button>${score<set.length?'<button data-a="retry">Ulitin ang mga mali</button>':''}</div>
  <h2 style="margin-top:28px">Mga sagot</h2><div class="row">${tab('all','Lahat')}${tab('wrong','Mali at blangko lang')}</div>
  ${shown.map(i=>{const q=set[i],d=item(q.r);return `<article class="sheet rev ${right(i)?'ok':''}">${d[6]?`<p class="passage">${esc(d[6])}</p>`:''}<p><b>${i+1}. ${esc(d[0])}</b></p>
  <p class="${right(i)?'pass':'fail'}">${right(i)?'✓ Tama':'✗ '+(i in ans?'Mali':'Walang sagot')}${i in ans?' · Sagot mo: '+esc(d[ans[i]+1]):''}</p>
  ${right(i)?'':`<p class="pass"><b>Tamang sagot: ${esc(d[1])}</b></p>`}<p class="soft">${esc(d[5])}</p></article>`}).join('')||'<p class="sheet">Walang mali. Perfect!</p>'}`;
}
function render(){app.innerHTML=({front,home,quiz,results}[S.view])()}
function submit(){S.took=Math.round(((S.end?Math.min(Date.now(),S.end):Date.now())-S.began)/1000);S.view='results';go()}
app.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
  if(a==='mix')return start(Object.keys(C),'Mixed mock exam');
  if(a==='cat')return start([v],C[v].n);
  if(a==='retry')return start(null,'Ulit ng mga mali',shuf(S.set.filter((_,i)=>S.ans[i]!==0).map(q=>q.r)));
  if(a==='submit')return submit();
  if(a==='front'){S.view='front';return go()}
  if(a==='home'||a==='quit'){S.view='home';return go()}
  if(a==='pick'){S.ans[S.at]=+v;save();return render()}
  if(a==='flag')S.flag[S.at]=!S.flag[S.at];
  if(a==='filter')S.filter=v;
  if(a==='ask')S.ask=true;
  if(a==='cancel')S.ask=false;
  if(a==='prev'||a==='next'||a==='jump'){S.at=a==='jump'?+v:S.at+(a==='next'?1:-1);S.ask=false;return go()}
  save();render();
});
app.addEventListener('change',e=>{if(e.target.id==='size'||e.target.id==='timed'){S[e.target.id]=e.target.value;save()}});
addEventListener('keydown',e=>{if(S.view!=='quiz'||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),i='abcd'.indexOf(k);
  if(k.length===1&&i>=0){S.ans[S.at]=S.set[S.at].o[i];save();render()}
  else if(k==='arrowright'&&S.at<S.set.length-1){S.at++;go()}else if(k==='arrowleft'&&S.at){S.at--;go()}});
setInterval(()=>{if(S.view!=='quiz'||!S.end)return;const s=Math.ceil((S.end-Date.now())/1000);if(s<=0)return submit();const t=document.getElementById('time');if(t)t.textContent=clock(s)},500);
load();render();
