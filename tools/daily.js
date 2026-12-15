// Daily Five question maker and checker.
// node daily.js <site folder> check        verify every question in daily.json against lineage.json
// node daily.js <site folder> append 60    add 60 days after the last one, then verify (existing days are never changed)
// The site folder holds index.html (or lineal-champion.html), lineage.json and daily.json.
const fs=require('fs');const [,,DIR='.',MODE='check',NUM='60']=process.argv;const P=f=>DIR+'/'+f;const R=JSON.parse(fs.readFileSync(P('lineage.json')));const prior=MODE=='new'?[]:JSON.parse(fs.readFileSync(P('daily.json')));const DIV=eval(fs.readFileSync(fs.existsSync(P('index.html'))?P('index.html'):P('lineal-champion.html'),'utf8').match(/const DIV=(\[\[.*?\]\]);/)[1]);
const START=prior.length?new Date(Date.parse(prior.at(-1).date)+864e5):new Date(Date.UTC(2026,11,15)),N0=prior.length?prior.at(-1).n:0,DAYS=MODE=='check'?0:+NUM;let sd=+START.toISOString().slice(0,10).replace(/-/g,'');const rnd=()=>{sd=(sd*1664525+1013904223)%4294967296;return sd/4294967296};const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const full=s=>s&&s.length==10,ms=x=>new Date(x.to)-new Date(x.from),y=s=>s.slice(0,4);
const MON='January February March April May June July August September October November December'.split(' ');const fmt=s=>{const p=s.split('-');return +p[2]+' '+MON[p[1]-1]+' '+p[0]};
const len=x=>{const a=new Date(x.from),b=new Date(x.to);let m=(b.getUTCFullYear()-a.getUTCFullYear())*12+b.getUTCMonth()-a.getUTCMonth();if(b.getUTCDate()<a.getUTCDate())m--;if(m<1)return Math.round((b-a)/864e5)+' days';const Y=m/12|0,n=m%12;return [Y&&Y+(Y==1?' year':' years'),n&&n+(n==1?' month':' months')].filter(Boolean).join(' and ')};
const cat=m=>/^(KO|TKO|RTD) /.test(m||'')?'Lost by knockout or stoppage':/^(UD|SD|MD|PTS) /.test(m||'')?'Lost on points':null;
const DW={hw:0,mw:1,ww:1,lhw:1,cw:1.3,smw:1.2,jmw:1.3,lw:1.2,jww:1.4};
const C=[],WW=[...new Set(R.filter(r=>!r.brk&&r.d[0]=='w'&&r.d!='ww').map(r=>r.name))];
for(const [k,g,name] of DIV){const t=R.filter(r=>r.d==k),A=t.filter(r=>!r.brk),ok=x=>x&&!x.brk&&!x.disp&&full(x.from);
 const nm=(g=='w'?'women’s ':'')+name.toLowerCase(),cnt=n=>A.filter(r=>r.name==n).length;
 const dif=(x,e)=>(g=='w'?1.8:DW[k]??2.4)+(+y(x.from)>=1985?0:+y(x.from)>=1960?.7:1.6)+e;
 const near=(i,bad)=>g=='w'?sh(WW.filter(n=>!bad.has(n)&&!A.some(r=>r.name==n))).slice(0,3):sh([...new Set(A.map((r,j)=>[r,j]).filter(([r,j])=>Math.abs(j-i)<=10&&!bad.has(r.name)).map(([r])=>r.name))]).slice(0,3);
 const add=(ty,x,q,a,o,s,e)=>{if(o.length>=3)C.push({k,g,ty,key:k+x.from,d:dif(x,e),q,a,o:sh([a,...o.slice(0,3)]),s})};
 t.forEach((x,i)=>{const n=t[i+1],p=t[i-1],ai=A.indexOf(x);
  if(ok(x)&&x.end=='lost'&&x.to&&ok(n)){
   const same=new Set(A.filter((r,j)=>A[j-1]&&A[j-1].name==x.name&&y(r.from)==y(n.from)).map(r=>r.name));
   if(same.size==1)add('beat',x,`Who beat ${x.name} for the ${nm} title in ${y(n.from)}?`,n.name,near(ai,new Set([x.name,n.name])),`${n.name} won it on ${fmt(n.from)}.${n.note?' '+n.note:''}`,0)}
  if(g=='w'&&full(x.from)&&x.beat&&cnt(x.name)==1)add('won',x,`Who beat ${x.beat} in ${y(x.from)} to become lineal ${nm} champion?`,x.name,near(ai,new Set([x.name,x.beat])),`${x.name} won it on ${fmt(x.from)}.`,0);
  if(ok(x)&&full(x.to)&&cnt(x.name)==1){const a=x.end=='lost'?cat(x.lm):x.end=='retired'?'Retired as champion':x.end=='stripped'?'Stripped of the title':null;
   if(a&&!(x.end=='lost'&&!ok(n)))add('end',x,`How did ${x.name}’s ${nm} reign end in ${y(x.to)}?`,a,['Lost by knockout or stoppage','Lost on points','Retired as champion','Stripped of the title'].filter(z=>z!=a),(x.end=='lost'?`${n.name} beat him on ${fmt(x.to)}.`.replace('him',g=='w'?'her':'him'):`It ended on ${fmt(x.to)}.`)+(x.note?' '+x.note:''),.3)}
  if(ok(x)&&ok(p)&&ok(n)&&new Set([x.name,p.name,n.name]).size==3){
   const v=new Set(A.filter((r,j)=>A[j-1]?.name==p.name&&A[j+1]?.name==n.name).map(r=>r.name));
   if(v.size==1)add('gap',x,`Who is missing from this ${nm} line? ${p.name}, then ?, then ${n.name}`,x.name,near(ai,new Set([x.name,p.name,n.name])),`${x.name} beat ${p.name} in ${y(x.from)} and lost to ${n.name} in ${y(x.to)}.${x.note?' '+x.note:''}`,.4)}
 });
 const S=A.filter(x=>ok(x)&&full(x.to)&&cnt(x.name)==1);
 if(S.length>=8)for(let z=0;z<(k=='hw'?140:40);z++){const c=sh(S).slice(0,4),l=[...c].sort((a,b)=>ms(b)-ms(a)),f=[...c].sort((a,b)=>a.from<b.from?-1:1);
  if(ms(l[0])>1.6*ms(l[1])&&ms(l[0])>2*31557e6)add('long',l[0],`Of these four, who had the longest reign as ${nm} champion?`,l[0].name,l.slice(1).map(x=>x.name),`${l[0].name} held it for ${len(l[0])}. Next was ${l[1].name}, with ${len(l[1])}.`,.2);
  if(new Date(f[1].from)-new Date(f[0].from)>6*31557e6)add('first',f[0],`Of these four, who was ${nm} champion first?`,f[0].name,f.slice(1).map(x=>x.name),`${f[0].name} became champion in ${y(f[0].from)}. ${f[1].name} followed in ${y(f[1].from)}.`,.1)}
}
const id=c=>c.q+c.a+(/long|first/.test(c.ty)?[...c.o].sort():'');const used=new Map(),seen=new Set(prior.flatMap(d=>d.qs.map(q=>id(q)))),out=[...prior];const TG=[2.0,1.1,1.4,1.8,2.2,2.7,3.6];
for(let i=0;i<DAYS;i++){const dt=new Date(+START+i*864e5),iso=dt.toISOString().slice(0,10),wd=dt.getUTCDay(),day=[],ty={};
 const take=(f,tg,w)=>{const L=C.filter(c=>f(c)&&!seen.has(id(c))&&!day.some(z=>z.key==c.key||z.a==c.a||z.o.includes(c.a)&&z.ty!='end')&&(ty[c.ty]||0)<(c.ty=='beat'?2:1));
  if(!L.length)throw iso+' empty';const sc=c=>Math.abs(c.d-tg)+(used.has(c.key)?Math.max(0,3-(i-used.get(c.key))/12):0)+rnd()*.5;const c=L.map(c=>[sc(c),c]).sort((a,b)=>a[0]-b[0])[0][1];day.push(c);ty[c.ty]=(ty[c.ty]||0)+1;used.set(c.key,i);seen.add(id(c))};
 const t=TG[wd];if(wd==3)take(c=>c.g=='w',t,1);take(c=>c.k=='hw',t*.35);take(c=>c.k=='hw',t*.6);
 while(day.length<5)take(c=>c.k!='hw'&&c.g=='m'&&!day.some(z=>z.k==c.k),t+(day.length-3)*.5);
 day.sort((a,b)=>a.d-b.d);out.push({date:iso,n:N0+i+1,qs:day.map(({k,ty,q,a,o,s})=>({k,ty,q,a,o,s}))})}
if(MODE!='check')fs.writeFileSync(P('daily.json'),'[\n'+out.map(x=>JSON.stringify(x)).join(',\n')+'\n]');
// independent check straight from the register
let bad=0,w=0;const T={};for(const r of R)(T[r.d]=T[r.d]||[]).push(r);
for(const d of out){if(d.qs.length!=5||d.qs.filter(q=>q.k=='hw').length!=2)bad++,console.log('shape',d.n);
 for(const q of d.qs){const A=T[q.k].filter(r=>!r.brk);if(DIV.find(v=>v[0]==q.k)[1]=='w')w++;let v;const m=q.q;
  if(new Set(q.o).size!=4||!q.o.includes(q.a))bad++,console.log('opts',m);
  if(q.ty=='beat'){const [,x,yr]=m.match(/^Who beat (.+) for the .* title in (\d+)\?$/);v=q.o.filter(o=>A.some((r,j)=>r.name==o&&y(r.from)==yr&&A[j-1]?.name==x))}
  if(q.ty=='won'){const [,b,yr]=m.match(/^Who beat (.+) in (\d+) to/);v=q.o.filter(o=>A.some(r=>r.name==o&&r.beat==b&&y(r.from)==yr))}
  if(q.ty=='gap'){const [,p,n]=m.match(/line\? (.+), then \?, then (.+)$/);v=q.o.filter(o=>A.some((r,j)=>r.name==o&&A[j-1]?.name==p&&A[j+1]?.name==n))}
  if(q.ty=='long'||q.ty=='first'){const g=q.o.map(o=>A.find(r=>r.name==o));g.sort(q.ty=='long'?(a,b)=>ms(b)-ms(a):(a,b)=>a.from<b.from?-1:1);v=[g[0].name]}
  if(q.ty=='end'){const x=m.match(/^How did (.+)’s /)[1],r=A.filter(r=>r.name==x);v=r.length!=1?[]:[r[0].end=='lost'?cat(r[0].lm):r[0].end=='retired'?'Retired as champion':'Stripped of the title']}
  if(v.length!=1||v[0]!=q.a)bad++,console.log('WRONG',d.n,m,q.a,v);
  const rs=A.filter(r=>r.name==q.a||m.includes(r.name));if(q.ty!='end'&&q.ty!='won'&&!A.some(r=>r.name==q.a&&!r.disp))bad++,console.log('contested',m)}}
console.log('pool',C.length,'days',out.length,'bad',bad,'women',w,out.at(-1).date);
process.exitCode=bad?1:0;
