{
const DIV=[["hw","m","Heavyweight",0],["cw","m","Cruiserweight",0],["lhw","m","Light Heavyweight",0],["smw","m","Super Middleweight",0],["mw","m","Middleweight",0],["jmw","m","Junior Middleweight",0],["ww","m","Welterweight",0],["jww","m","Junior Welterweight",0],["lw","m","Lightweight",0],["jlw","m","Junior Lightweight",0],["fw","m","Featherweight",0],["jfw","m","Junior Featherweight",0],["bw","m","Bantamweight",0],["jbw","m","Junior Bantamweight",0],["flw","m","Flyweight",0],["jflw","m","Junior Flyweight",0],["mmw","m","Minimumweight",0],["whw","w","Heavyweight",0],["wlhw","w","Light Heavyweight",1],["wsmw","w","Super Middleweight",0],["wmw","w","Middleweight",0],["wjmw","w","Light Middleweight",0],["www","w","Welterweight",0],["wjww","w","Light Welterweight",0],["wlw","w","Lightweight",0],["wjlw","w","Super Featherweight",0],["wfw","w","Featherweight",0],["wjfw","w","Super Bantamweight",0],["wbw","w","Bantamweight",0],["wjbw","w","Super Flyweight",1],["wflw","w","Flyweight",0],["wjflw","w","Light Flyweight",1],["wmmw","w","Minimumweight",0],["waw","w","Atomweight",0]];
const LB={hw:'over 200 lb',cw:'200 lb',lhw:'175 lb',smw:'168 lb',mw:'160 lb',jmw:'154 lb',ww:'147 lb',jww:'140 lb',lw:'135 lb',jlw:'130 lb',fw:'126 lb',jfw:'122 lb',bw:'118 lb',jbw:'115 lb',flw:'112 lb',jflw:'108 lb',mmw:'105 lb',aw:'102 lb'};
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const NOWD=new Date(),MON='January February March April May June July August September October November December'.split(' ');
const T={};document.documentElement.lang='en';let full=false,cur='hw',newest=true,DIS=[],ALL=[],good=0;
const D=k=>DIV.find(d=>d[0]==k),lb=k=>k=='whw'?'heaviest class':LB[k[0]=='w'&&k!='ww'?k.slice(1):k];
const fem=()=>D(cur)[1]=='w';
const pd=s=>{const p=s.split('-').map(Number);return new Date(p[0],(p[1]||1)-1,p[2]||1)};
const fmt=s=>{const p=s.split('-');return (p[2]?+p[2]+' ':'')+(p[1]?MON[p[1]-1]+' ':'')+p[0]};
const ms=r=>Math.max(0,(r.to?pd(r.to):NOWD)-pd(r.from));
const len=r=>{const a=pd(r.from),b=r.to?pd(r.to):NOWD;let m=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();if(b.getDate()<a.getDate())m--;if(m<1){const d=Math.round((b-a)/864e5);return d+(d==1?' day':' days')}const y=m/12|0,n=m%12;return [y&&y+(y==1?' year':' years'),n&&n+(n==1?' month':' months')].filter(Boolean).join(', ')};
const yrs=r=>{const a=r.from.slice(0,4),b=r.to?r.to.slice(0,4):'today';return a==b?a:a+'–'+b};
const reigns=k=>T[k].filter(r=>!r.brk),last=k=>T[k][T[k].length-1];
const HOW={KO:'by knockout',TKO:'by stoppage',RTD:'by corner retirement',UD:'by unanimous decision',SD:'by split decision',MD:'by majority decision',PTS:'on points',DQ:'by disqualification',TD:'by technical decision',D:'by draw'};
const how=m=>{if(!m)return'';const[a,b]=m.split(' ');return ' '+(HOW[a]||a)+(b?/KO|RTD|DQ/.test(a)?' in round '+b:' over '+b+' rounds':'')};
const won=r=>(r.vac?(r.beat?'Beat '+r.beat+' for the vacant title':'Recognised as champion'):r.beat?'Beat '+r.beat:'Recognised as champion')+how(r.beat&&r.m)+(r.v?', '+r.v:'');
const lost=(r,n)=>!r.to?'Still champion.':r.end=='lost'?'Lost it to '+(n&&!n.brk?n.name:r.lost)+how(r.lm)+', '+fmt(r.to)+'.':({retired:'Retired as champion',vacated:'Gave up the title',stripped:'Stripped of the title',died:'Died as champion'})[r.end]+', '+fmt(r.to)+'.';
const split=n=>{n=n.replace(/ "[^"]*"/,'').replace(/^(\S+ )"[^"]*" /,'$1');const p=n.split(' ');let j=p.length-1;if(/^(Jr\.?|II|III)$/.test(p[j]))j--;if(j>1&&/^(De|La|Dos|Los|Van|Von|Da)$/i.test(p[j-1]))j--;if(j>1&&/^(De)$/i.test(p[j-1]))j--;return [p.slice(0,j).join(' '),p.slice(j).join(' ')]};

// names as people type them: no accents, punctuation or capitals. nameKey also drops the nickname, so both spellings of one fighter meet.
const fold=s=>String(s??'').toLowerCase().replace(/æ/g,'ae').replace(/ø/g,'o').replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f'’."“”]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const nameKey=n=>fold(n.replace(/"[^"]*"/g,''));

const FACE=[0,136,114,112,118,140,184],era=x=>{const y=+x.from.slice(0,4);return y<1920?1:y<1960?2:y<1990?3:y<2015?4:5};
const short=d=>d[2].replace(/ /g,' ').replace(/(\w)weight$/,'$1').replace(/^Minimum$/,'Minimum');
const cx=document.createElement('canvas').getContext('2d'),tw=(t,w,z)=>{cx.font=`${w} ${z}px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif`;return cx.measureText(t.toUpperCase()).width};
function fit(){const ph=innerWidth<=620;for(const p of document.querySelectorAll('#belt .pl')){const c=p.dataset.e==6,px=FACE[p.dataset.e]*(c?(ph?190:226)/320:(ph?130:150)/200)*.78,[f,b]=p.children,base=c?(ph?37:44):ph?21:24,n=b.textContent.length;
  let z=Math.max(base*.6,base-Math.max(0,n-7)*base/16);const w=tw(b.textContent,900,z);if(w>px)z=Math.max(base*.6,z*px/w);b.style.fontSize=z.toFixed(1)+'px';
  const fz=c?(ph?13:15):ph?11:12,full=p.dataset.f;f.textContent=tw(full,800,fz)<=px?full:p.dataset.s}}
function hero(){
 const t=T[cur],l=last(cur),d=D(cur),r=reigns(cur),w=fem(),y0=r[0]?r[0].from.slice(0,4):null,y1=t[0]?t[0].from.slice(0,4):null;
 $('say').textContent=w?'The Woman who beat the Woman.':'The Man who beat the Man.';$('eye').innerHTML=(w?'Women · ':'')+d[2]+' · '+lb(cur)+(y0?'<span> · the line since '+y0+'</span>':'');$('head').classList.toggle('vac',!!l.brk);
 $('head').textContent=d[3]?'Awaiting the first':l.brk?'No one holds the line':l.name;
 $('sub').textContent=d[3]?'no woman has ever been lineal champion here':l.brk?'the title is vacant':l.vac?`is the lineal ${d[2].toLowerCase()} champion`:w?'is the woman who beat the woman':'is the man who beat the man';
 $('why').hidden=!l.brk;$('why').textContent=d[3]?'The line starts the day one woman holds all four major belts at this weight.':l.brk?l.cause:'';
 $('bm').setAttribute('aria-pressed',!w);$('bw').setAttribute('aria-pressed',w);
 $('pb2').textContent=d[2];
 $('pl1').innerHTML=DIV.filter(x=>x[1]==d[1]).map(x=>{const q=last(x[0]);return `<button role="option" data-d="${x[0]}" aria-selected="${x[0]==cur}" class="${q.brk?'no':''}"><b>${x[2]}<small>${lb(x[0])}</small></b><em>${x[3]?'Never formed':q.brk?'Vacant':`<span class="fn2">${esc(q.name)}</span><span class="sn">${esc(split(q.name)[1])}</span>`}</em></button>`}).join('');
 const pad=(no,tk)=>`<div class="it pad${no?' no':''}"><div class="bay"><div class="seg"></div></div><div class="tick${tk?' hot':''}">${tk||''}</div></div>`;
 $('belt').innerHTML=d[3]?pad(0)+`<div class="it buckle" data-s><div class="bay"><div class="seg"><span class="wait">Awaiting<br>the first</span></div></div><div class="tick"></div></div><div class="it never"><div class="bay"><button class="torn end" data-g="0">The four belts have never met on one woman<span class="mo">Details</span></button></div><div class="tick hot">Today</div></div>`
 :pad(t[0].brk)+t.map((x,i)=>{const e=i==t.length-1,a=x.from.slice(0,4);
  if(x.brk){const m=x.from.split('-')[1];return `<div class="it gap${e?' last':''}" data-s><div class="bay"><button class="torn${e?' end':''}${i?'':' start'}" data-g="${i}">${!i?`Never one<br>holder<br>${yrs(x)}`:e?`Vacant since<br>${m?MON[m-1].slice(0,3)+' ':''}${a}`:'Vacant<br>'+yrs(x)}<span class="mo">Details</span></button></div><div class="tick">${a}</div></div>`}
  const n=split(x.name),c=!x.to,k=c?6:era(x),fn=x.name.slice(0,x.name.lastIndexOf(n[1])).trim();
  return `<div class="it ${c?'now':'e'+k}" data-s><div class="bay"><div class="seg"><button data-n="${esc(x.name)}" aria-label="${esc(x.name)}, ${yrs(x)}"><svg aria-hidden="true"><use href="#p${k}"/></svg><span class="pl" data-e="${k}" data-f="${esc(fn)}" data-s="${esc(n[0])}"><span></span><b>${esc(n[1])}</b><i>${c?'Since '+a:yrs(x)}</i></span></button></div></div><div class="tick${c?' hot':''}">${a}</div></div>`}).join('')+pad(l.brk,'Today');
 fit();
 const b=t.slice(t.findIndex(x=>!x.brk)).filter(x=>x.brk).length,F=[],sh=x=>len(x).replace(/ years?/,m=>m==' year'?' yr':' yrs').replace(/ months?/,m=>m==' month'?' mo':' mos');
 if(d[3])F.push(['Reigns','None'],['Status','Never formed']);
 else{if(l.brk){const p=r[r.length-1];F.push(['Last champion',split(p.name)[1]],['Vacant for',sh(l)])}else F.push([l.vac?'Beat, for the vacant title':'Beat',l.beat],['Reign so far',sh(l)]);
 F.push(['Reigns since '+y0,r.length],['Times it broke',b])}
 $('facts').innerHTML=F.map(f=>`<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join('');
 for(const i of ['first','prev','nxt','now'])$(i).hidden=!!d[3];
 $('first').textContent='‹ Back to '+y1;
 
 go(d[3]?0:1e9,true);
}
function segs(){return [...$('belt').querySelectorAll('.it[data-s]')]}
function stops(){const b=$('belt'),mx=b.scrollWidth-b.clientWidth;return [0,...segs().map(s=>Math.max(0,Math.min(mx,s.offsetLeft+s.offsetWidth/2-b.clientWidth/2))),mx]}
function near(x){let k=0,z=1e9;const s=stops();s.forEach((v,i)=>{const q=Math.abs(v-x);if(q<=z){z=q;k=i}});return k}
function go(i,jump){const s=stops();i=Math.max(0,Math.min(s.length-1,i));$('belt').scrollTo({left:s[i],behavior:jump?'instant':'auto'})}
function step(n){const s=stops(),x=$('belt').scrollLeft;const i=n>0?s.findIndex(v=>v>x+6):s.findLastIndex(v=>v<x-6);if(i>=0)go(i)}
function card(){
 const g=D(cur)[1],L=DIV.filter(d=>d[1]==g);let h=0,v=0,n=0;
 $('card').innerHTML=L.map(d=>{const l=last(d[0]),o=l.brk;d[3]?n++:o?v++:h++;return `<li><a href="${url(d[0])}" data-d="${d[0]}" class="${o?'open':''}"${d[0]==cur?' aria-current="true"':''}><span>${d[2]}, ${lb(d[0])}</span><span></span><b>${d[3]?'Never formed':o?'Vacant':esc(l.name)}</b><em>${d[3]?'':(o?'since ':'since ')+l.from.slice(0,4)}</em></a></li>`}).join('');
 $('cardh').textContent=g=='m'?'Who holds the men’s titles today':'Who holds the women’s titles today';
 $('tally').textContent=`${h} champions, ${v} vacant${n?`, ${n} never formed`:''}`;
}
function line(){
 const t=T[cur],d=D(cur),q=fold($('find').value),c=$('cont').checked,mx=Math.max(1,...t.filter(x=>!x.brk).map(ms));
 $('lh').textContent='The '+(fem()?'women’s ':'')+d[2].toLowerCase()+' line';
 let a=t.map((x,i)=>[x,t[i+1]]);if(newest)a.reverse();
 a=a.filter(([x])=>(!q||fold([x.name,x.beat,x.lost].join(' ')).includes(q))&&(!c||x.disp||x.contested));
 const all=a.filter(([x])=>!x.brk).length;if(!full&&!q&&!c&&all>12){let k=0;a=a.slice(0,a.findIndex(([x])=>!x.brk&&++k==10)+1);$('more').hidden=false;$('more').textContent=`Show all ${all} reigns`}else $('more').hidden=true;
 $('line').innerHTML=a.map(([x,n])=>x.brk?`<li class="gap"><span class="yr">${yrs(x)}</span><h3>${d[3]?'Never formed':x.to?'No champion for '+len(x):'Still vacant after '+len(x)}</h3><div><p class="say">${esc(x.cause)}</p>${x.restored&&x.to?`<p class="say"><b>How it resumed:</b> ${esc(x.restored)}</p>`:''}</div></li>`
 :`<li><span class="yr">${yrs(x)}</span><div><button class="nm" data-n="${esc(x.name)}">${esc(x.name)}</button><div class="bar" style="width:${Math.max(.5,ms(x)/mx*100)}%"></div><span class="len">${len(x)}${x.r?', '+x.r:''}</span></div><div><p class="how">${esc(won(x))}. ${esc(lost(x,n))}</p>${x.note?`<p class="say">${esc(x.note)}</p>`:''}${x.disp?`<details${c?' open':''}><summary>Why it’s contested</summary><p class="say">${esc(x.disp)}</p></details>`:''}</div></li>`).join('')||'<li><p>No match in this weight class. Clear the search to see the full line, or use the magnifying glass at the top to search every class.</p></li>';
}
function disp(){
 const n=D(cur)[2],L=DIS.filter(x=>x.div==n);$('disputes').hidden=!L.length;$('dis').innerHTML=L.map(x=>`<div><h3>${esc(x.t)}</h3><p>${esc(x.p)}</p></div>`).join('');
}
function profile(n){
 const key=nameKey(n),f=fighters().find(y=>y.key==key);if(f&&!f.reigns.length)return contender(f);
 let h=f&&f.reigns.length>1?`<p class="how"><b>${tally(f)}.</b></p>`:'';for(const d of DIV){const t=T[d[0]];t.forEach((x,i)=>{if(x.brk||nameKey(x.name)!=key)return;
  h+=`<h3>${d[2]}, ${yrs(x)}</h3><p>${esc(x.nat)}. Reigned ${len(x)}.</p><p class="how">${esc(won(x))}. ${esc(lost(x,t[i+1]))}</p>${x.note?`<p class="say">${esc(x.note)}</p>`:''}`;
  if(d[0]==cur){let j=i,c=[];while(t[j+1]&&!t[j+1].brk)c.push(t[++j]);
   if(c.length)h+=`<details><summary>${c.length} ${c.length==1?'title change':'title changes'} later</summary><ol>${c.map(y=>`<li>${esc(y.name)}, ${fmt(y.from)}</li>`).join('')}</ol><p class="say">${t[j+1]?'Then the line broke: '+esc(t[j+1].cause):'An unbroken line to today’s champion.'}</p></details>`}
 })}
 $('pn').textContent=n;$('pb').innerHTML=h;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0;
}
// every fighter in the record, across all weight classes: champions, and those beaten for a vacant or first title
let roster=null;
function fighters(){
 if(roster||!DIV.every(d=>T[d[0]]))return roster||[];
 const by=new Map(),alias=new Map(),add=n=>{const key=nameKey(n);if(!by.has(key))by.set(key,{key,name:n,terms:new Set(),reigns:[],bouts:[]});const f=by.get(key);f.terms.add(fold(n)).add(key);return f};
 for(const d of DIV)for(const x of T[d[0]])if(!x.brk)add(x.name).reigns.push([d,x]);
 // the record sometimes gives a champion another name in the fight that won or lost his title (Cassius Clay, Muhammad Ali)
 const also=(n,champ)=>{const k=nameKey(n);if(!by.has(k)){by.get(nameKey(champ)).terms.add(k);alias.set(k,champ)}};
 for(const d of DIV)T[d[0]].forEach((x,i,t)=>{if(x.brk)return;const p=t[i-1],n=t[i+1];if(x.end=='lost'&&x.lost&&n&&!n.brk)also(x.lost,n.name);if(x.beat&&!x.vac&&p&&!p.brk)also(x.beat,p.name)});
 for(const d of DIV)for(const x of T[d[0]])if(!x.brk&&x.beat){const k=nameKey(x.beat);if(!alias.has(k)&&!by.get(k)?.reigns.length)add(x.beat).bouts.push([d,x])}
 return roster=[...by.values()];
}
const many=(n,one,more)=>n+' '+(n==1?one:more),divName=d=>(d[1]=='w'?'women’s ':'')+d[2].toLowerCase();
const tally=f=>{const c=new Set(f.reigns.map(r=>r[0][0])).size;return many(f.reigns.length,'lineal reign','lineal reigns')+' in '+many(c,'weight class','weight classes')};
const about=f=>f.reigns.length?(f.reigns[0][0][1]=='w'?'Women’s ':'')+[...new Set([...f.reigns].sort((a,b)=>a[1].from<b[1].from?-1:1).map(r=>r[0][2]))].join(', ').replace(/, ([^,]*)$/,' and $1')+' champion':'Never lineal champion. Fought for the title';
function contender(f){
 $('pn').textContent=f.name;
 $('pb').innerHTML='<p class="how"><b>Never lineal champion.</b></p>'+f.bouts.map(([d,x])=>`<h3>${d[2]}, ${x.from.slice(0,4)}</h3><p class="how">Lost to ${esc(x.name)}${how(x.m)}${x.v?', '+esc(x.v):''}, ${fmt(x.from)}. ${x.vac?`The ${divName(d)} title was vacant.`:'That fight began the line.'}</p><button class="go1" data-n="${esc(x.name)}">See ${esc(x.name)}’s record</button>`).join('');
 if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0;
}
function findFighters(text){
 const q=fold(text),w=q.split(' '),tight=q.replace(/ /g,'');if(!q)return [];
 const score=f=>{let best=0;for(const t of f.terms){const p=t.split(' ');if(t==q)best=9;else if(w.every(a=>p.some(b=>b.startsWith(a))))best=Math.max(best,p.includes(w[w.length-1])?5:4);else if(tight.length>3&&t.replace(/ /g,'').includes(tight))best=Math.max(best,1)}return best&&best+(f.reigns.length?3:0)+Math.min(f.reigns.length,9)/10};
 return fighters().map(f=>[score(f),f]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]||(a[1].key<b[1].key?-1:1)).map(x=>x[1]);
}
// what happened in a vacancy
function vacancy(i){
 const t=T[cur],d=D(cur),x=t[i],p=t[i-1],n=t[i+1],w=d[1]=='w',who=r=>`<button class="go1" data-n="${esc(r.name)}">See ${esc(r.name)}’s record</button>`;
 let h=`<h3>${w?'Women’s ':''}${d[2]}, ${x.to?yrs(x):p?'since '+fmt(x.from):'no champion yet'}</h3>`;
 h+=`<p class="how">${!p?(x.to?'No woman held all four belts until '+fmt(x.to)+'.':'No woman has ever held all four belts at this weight.'):x.from==x.to?'It was filled the same day it opened.':x.to?'Nobody held the line for '+len(x)+'.':'Nobody has held the line for '+len(x)+'.'}</p>`;
 h+=`<h3>${p?'How it opened':'Why there was no line'}</h3>${p?`<p class="how">${esc(p.name)} was the last champion. ${esc(lost(p,x))}</p>`:''}<p class="say">${esc(x.cause)}</p>${p?who(p):''}`;
 if(n)h+=`<h3>How it was filled</h3><p class="how">${esc(n.name)}, ${fmt(n.from)}. ${esc(won(n))}.</p>${x.restored?`<p class="say">${esc(x.restored)}</p>`:''}${who(n)}`;
 else{h+=`<h3>What would fill it</h3><p class="say">${w?'One woman holding all four major belts.':'The two best available meeting for the title.'}</p>`;
  if(x.belts)h+=`<h3>Who holds the belts</h3><dl class="bl">${Object.entries(x.belts).map(([k,v])=>`<dt>${k}</dt><dd${v?'':' class="v"'}>${esc(v)||'Vacant'}</dd>`).join('')}</dl>${x.now?`<p class="say">${esc(x.now)}</p>`:''}<p class="say">Checked ${$('chk').textContent}.</p>`}
 $('pn').textContent=p||x.to?'Vacant':'Never formed';$('pb').innerHTML=h;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0;
}
let daily=null,mode='daily';
const KEY='lineal-five',load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return mem}},save=o=>{mem=o;try{localStorage.setItem(KEY,JSON.stringify(o))}catch{}};let mem={};
const etDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const back=(d,n)=>new Date(Date.parse(d)-n*864e5).toISOString().slice(0,10);
const opt=(id,t,c='')=>`<button id="${id}" class="${c}">${t}</button>`;
function card5(){if(!daily){$('d5t').textContent='Practise any time';return}const o=state(),n=o.m.reduce((a,b)=>a+b,0);$('mini').innerHTML=[0,1,2,3,4].map(i=>`<i class="${o.m[i]==1?'ok':o.m[i]==0?'ko':''}"></i>`).join('');$('d5t').textContent=o.done?`${n} out of 5 today. Streak: ${o.run}`:o.m.length?`${5-o.m.length} to go. Carry on`:'Five questions, one try. Play today’s'}
function head(t,sp){$('qh').textContent=t}
function pips(m,k){$('pips').innerHTML=m?[0,1,2,3,4].map(i=>`<i class="${m[i]==1?'ok':m[i]==0?'ko':i==k?'on':''}"></i>`).join(''):''}
function state(){const o=load();if(o.day!=daily.date){o.day=daily.date;o.m=[];o.done=false;if(o.last!=back(daily.date,1)&&o.last!=daily.date)o.run=0}return o}
function five(){
 mode='daily';if(daily&&daily.date!=etDay())daily=ALL.find(x=>x.date==etDay())||null;
 if(!daily){card5();return practice()}
 const o=state();card5();head('The Daily Five',true);pips(o.m,-1);
 if(o.done)return result(o);
 $('ask').textContent=o.m.length?`You’re ${o.m.length} down, ${5-o.m.length} to go`:'Five questions. One try. New every day.';
 $('msg').textContent=`Challenge ${daily.n}, ${fmt(daily.date)}. Everyone gets the same five.${o.run?` Your streak is ${o.run}.`:''}`;
 $('opts').innerHTML=opt('start',o.m.length?'Carry on':'Play today’s five','go')+opt('prac','Practise instead');
 $('start').onclick=()=>ask(o.m.length);$('prac').onclick=()=>practice(true);
}
function ask(i){
 const o=state(),q=daily.qs[i];pips(o.m,i);$('ask').textContent=q.q;$('msg').textContent=`Question ${i+1} of 5`;
 $('opts').innerHTML=q.o.map(y=>`<button data-a="${esc(y)}">${esc(y)}</button>`).join('');
 if(i)$('quiz').scrollIntoView({block:'nearest'});
 for(const b of $('opts').children)b.onclick=()=>{
  const ok=b.dataset.a==q.a;o.m.push(ok?1:0);
  if(o.m.length==5){o.done=true;o.run=(o.last==back(daily.date,1)?o.run||0:0)+1;o.last=daily.date;o.best=Math.max(o.best||0,o.run)}
  save(o);card5();for(const y of $('opts').children){y.disabled=true;if(y.dataset.a==q.a)y.className='yes'}if(!ok)b.className='no';
  pips(o.m,-1);$('msg').innerHTML=`<b>${ok?'Right.':'Not this time.'}</b> ${esc(q.s)}`;
  $('opts').insertAdjacentHTML('beforeend',opt('cont5',i<4?'Next question':'See your score','go'));
  $('cont5').onclick=()=>i<4?ask(i+1):result(o);$('cont5').focus({preventScroll:true});$('cont5').scrollIntoView({block:'nearest'})}
}
function result(o){
 const n=o.m.reduce((a,b)=>a+b,0),txt=`Lineal Daily Five #${daily.n}: ${n}/5\n${o.m.map(x=>x?'🥊':'⬜').join('')}${o.run>1?`\nStreak: ${o.run} days`:''}`;
 pips(o.m,-1);$('ask').textContent=`${n} out of 5. ${['On the canvas.','Saved by the bell.','You went the distance.','A solid contender.','Knocking on the title.','Undisputed.'][n]}`;
 $('msg').textContent=`Streak: ${o.run} ${o.run==1?'day':'days'}. Best: ${o.best}. The next five arrive at midnight Eastern.`;
 $('opts').innerHTML=`<pre id="shr">${esc(txt)}</pre>`+opt('copy','Copy your result','go')+opt('prac','Keep playing in practice');
 $('prac').onclick=()=>practice(true);
 $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(txt);$('copy').textContent='Copied. Paste it anywhere.'}catch{const g=getSelection(),a=document.createRange();a.selectNodeContents($('shr'));g.removeAllRanges();g.addRange(a);$('copy').textContent='Selected. Now copy it.'}};
}
function practice(){
 mode='practice';head('Practice',false);pips();
 let k=cur,c=reigns(k);if(c.length<8){k='hw';c=reigns(k)}
 const t=T[k],p=t.map((x,i)=>[x,t[i+1]]).filter(([x,n])=>!x.brk&&n&&!n.brk),[x,n]=p[Math.random()*p.length|0],i=c.indexOf(n);
 const o=[...new Set(c.filter((y,j)=>Math.abs(j-i)<9).map(y=>y.name))].filter(y=>y!=n.name&&y!=x.name).sort(()=>Math.random()-.5).slice(0,3).concat(n.name).sort(()=>Math.random()-.5);
 $('ask').textContent=`Who beat ${x.name} for the ${D(k)[2].toLowerCase()} title in ${n.from.slice(0,4)}?`;$('msg').textContent=good?`${good} in a row.`:'Questions come from the weight class you’re viewing.';
 $('opts').innerHTML=o.map(y=>`<button data-a="${esc(y)}">${esc(y)}</button>`).join('');
 for(const b of $('opts').children)b.onclick=()=>{const ok=b.dataset.a==n.name;good=ok?good+1:0;
  for(const y of $('opts').children){y.disabled=true;if(y.dataset.a==n.name)y.className='yes'}if(!ok)b.className='no';
  $('msg').textContent=(ok?`Right. ${good} in a row. `:'Not this time. ')+`${n.name} won it${how(n.m)}, ${fmt(n.from)}.`;
  $('opts').insertAdjacentHTML('beforeend',opt('nextq','Next question','go')+(daily?opt('tod','Back to today’s five'):''));
  $('nextq').onclick=()=>practice();if(daily)$('tod').onclick=five;$('nextq').focus({preventScroll:true})};
}
function show(k,top){cur=k;$('find').value='';$('cont').checked=false;full=false;hero();card();line();disp();good=0;if(mode=='practice')practice();if(top)scrollTo({top:0})}
// addresses: /middleweight/ and /women/featherweight/. Old #mw links still work. Without data-root (a preview copy) the hash is used instead.
const HTML=document.documentElement,ROOT=HTML.dataset.root,slug=k=>(D(k)[1]=='w'?'women/':'')+D(k)[2].toLowerCase().replace(/ /g,'-')+'/';
const url=k=>ROOT?ROOT+slug(k):'#'+k,here=()=>{const h=location.hash.slice(1);if(D(h))return h;const p=ROOT&&DIV.find(d=>location.pathname.replace(/(index\.html)?$/,'')==url(d[0]));return p?p[0]:'hw'};
const named=k=>{if(ROOT)document.title=location.pathname==ROOT?'Lineal Champion':'Lineal '+(D(k)[1]=='w'?'women’s ':'')+D(k)[2].toLowerCase()+' champions | Lineal Champion'};
function route(){const k=here();if(k!=cur){show(k,true);named(k)}}
const pick=k=>{if(k!=here()||location.hash)history.pushState(null,'',url(k));show(k,true);named(k)};
$('bm').onclick=()=>pick('hw');$('bw').onclick=()=>pick('whw');
$('first').onclick=()=>go(0);$('now').onclick=()=>go(1e9);$('prev').onclick=()=>step(-1);$('nxt').onclick=()=>step(1);
{const b=$('belt');let on=false,moved=false,x0=0,s0=0,v=0,lx=0,lt=0,tm=0;
 b.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'||e.button)return;on=true;moved=false;x0=lx=e.clientX;lt=e.timeStamp;s0=b.scrollLeft;v=0});
 b.addEventListener('pointermove',e=>{if(!on)return;const dx=e.clientX-x0;
  if(!moved){if(Math.abs(dx)<6)return;moved=true;clearTimeout(tm);b.classList.add('drag','free');b.setPointerCapture(e.pointerId)}
  b.scrollLeft=s0-dx;const dt=e.timeStamp-lt;if(dt>0){v=.6*v+.4*(e.clientX-lx)/dt;lx=e.clientX;lt=e.timeStamp}});
 const end=e=>{if(!on)return;on=false;if(!moved)return;if(e.timeStamp-lt>90)v=0;b.classList.remove('drag');
  go(near(b.scrollLeft-v*420));tm=setTimeout(()=>b.classList.remove('free'),900)};
 b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('lostpointercapture',end);
 b.addEventListener('dragstart',e=>e.preventDefault());
 b.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true)}
$('belt').onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s){e.preventDefault();step(s)}};
$('find').oninput=$('cont').onchange=line;$('ord').onclick=()=>{newest=!newest;$('ord').textContent=newest?'Show oldest first':'Show newest first';line()};
$('more').onclick=()=>{const n=$('line').children.length;full=true;line();$('line').children[n]?.querySelector('.nm,h3')?.focus?.({preventScroll:true})};
$('x').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target==$('dlg'))$('dlg').close()};
document.addEventListener('click',e=>{const n=e.target.closest('[data-n]'),d=e.target.closest('[data-d]');const g=e.target.closest('[data-g]');if(g)vacancy(+g.dataset.g);if(n)profile(n.dataset.n);if(d&&!(d.href&&(e.ctrlKey||e.metaKey||e.shiftKey||e.button))){e.preventDefault();pick(d.dataset.d)}});
addEventListener('hashchange',()=>{if(D(location.hash.slice(1)))route()});addEventListener('popstate',()=>{if(!location.hash||D(location.hash.slice(1)))route()});
{const box=$('ff'),panel=$('fl'),list=$('fo'),MAX=12;let at=-1;
 const open=o=>{panel.hidden=!o;box.setAttribute('aria-expanded',o);if(!o){at=-1;box.removeAttribute('aria-activedescendant')}};
 const mark=i=>{const L=[...list.children];if(!L.length)return;at=(i+L.length)%L.length;L.forEach((b,k)=>b.setAttribute('aria-selected',k==at));L[at].scrollIntoView({block:'nearest'});box.setAttribute('aria-activedescendant',L[at].id)};
 const look=()=>{if(!box.value.trim())return open(false);const F=findFighters(box.value);at=-1;box.removeAttribute('aria-activedescendant');
  list.innerHTML=F.slice(0,MAX).map((f,i)=>`<button type="button" role="option" tabindex="-1" aria-selected="false" id="fo${i}" data-n="${esc(f.name)}"><b>${esc(f.name)}</b><small>${about(f)}</small></button>`).join('');
  $('fm').textContent=!roster?'The records are still loading.':!F.length?'No lineal champion by that name. Check the spelling, or try the surname alone.':F.length>MAX?`Showing ${MAX} of ${F.length}. Keep typing to narrow it down.`:'';
  open(true);panel.scrollTop=0};
 box.oninput=look;box.onfocus=()=>{if(box.value.trim())look()};
 box.onkeydown=e=>{if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();if(panel.hidden)look();mark(e.key=='ArrowDown'?at+1:at<0?-1:at-1)}
  else if(e.key=='Enter'){e.preventDefault();if(panel.hidden)look();list.children[Math.max(at,0)]?.click()}
  else if(e.key=='Escape'){e.preventDefault();if(panel.hidden){box.blur();$('fb').focus()}else open(false)}};
 list.onclick=()=>box.blur();
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.ff'))open(false)});
 // the search sits inside the picker box: the magnifier turns the box into a search field, and leaving it turns it back
 const wrap=box.parentNode,swap=o=>{wrap.classList.toggle('on',o);box.hidden=!o;if(!o){box.value='';open(false)}};
 $('fb').onpointerdown=e=>{if(!box.hidden)e.preventDefault()};
 $('fb').onclick=()=>{if(!box.hidden)return box.focus();pop(false);swap(true);box.focus()};
 // typing a letter on the picker, its open list, or the top of the page with nothing selected starts the search
 document.addEventListener('keydown',e=>{const a=document.activeElement,free=a==document.body&&scrollY<200;
  if(box.hidden&&!$('dlg').open&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.isComposing&&/^\p{L}$/u.test(e.key)&&(free||a==$('pb1')||$('pl1').contains(a))){pop(false);swap(true);box.focus()}});
 panel.onmousedown=e=>e.preventDefault();
 box.addEventListener('blur',()=>swap(false))}
const MK='lineal-mode',mode5=m=>{document.documentElement.toggleAttribute('data-mode',m=='light');if(m=='light')document.documentElement.dataset.mode='light';const t=m=='light'?'dark':'light';$('mode').setAttribute('aria-label','Switch to '+t+' mode');$('mode2').textContent=t[0].toUpperCase()+t.slice(1)+' mode'};
let md='dark';try{md=localStorage.getItem(MK)||'dark'}catch{}mode5(md);
$('mode').onclick=$('mode2').onclick=()=>{md=md=='light'?'dark':'light';mode5(md);try{localStorage.setItem(MK,md)}catch{}};
const pop=(o,f)=>{$('pl1').hidden=!o;$('pb1').setAttribute('aria-expanded',o);if(o){const s=$('pl1').querySelector('[aria-selected=true]');$('pl1').scrollTop=s.offsetTop-$('pl1').clientHeight/2+23;s.focus({preventScroll:true})}else if(f)$('pb1').focus({preventScroll:true})};
$('pb1').onclick=()=>pop($('pl1').hidden);
$('pb1').onkeydown=e=>{if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();pop(true)}};
$('pl1').onkeydown=e=>{const L=[...$('pl1').children],i=L.indexOf(document.activeElement),n={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:L.length-1}[e.key];if(n!=null){e.preventDefault();(L[n]||L[i]).focus()}if(/^[a-z]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const r=[...L.slice(i+1),...L.slice(0,i+1)].find(x=>x.textContent.toLowerCase().startsWith(e.key.toLowerCase()));r&&r.focus()}if(e.key=='Escape'){e.stopPropagation();pop(false,true)}};
$('pl1').addEventListener('click',e=>{if(e.target.closest('[data-d]'))setTimeout(()=>pop(false,true))});
$('pk').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('pk').contains(e.relatedTarget))pop(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#pk'))pop(false)});
const menu=o=>{$('nav').classList.toggle('on',o);$('menu').setAttribute('aria-expanded',o)};
$('menu').onclick=e=>{e.stopPropagation();menu(!$('nav').classList.contains('on'))};
document.addEventListener('click',e=>{if(!e.target.closest('#nav button'))menu(false)});document.addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth==rw||!T[cur])return;rw=innerWidth;fit();go(1e9,true)});
document.fonts&&document.fonts.ready.then(()=>T[cur]&&fit());document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>T[cur]&&fit());
const corner=(name,role,link)=>{const n=split(name),t=link?'button':'div';return `<${t} class="cor${n[1].length>8?' long':''}"${link?` data-n="${esc(name)}"`:''}><small>${role}</small>${esc(n[0])}<b>${esc(n[1])}</b></${t}>`};
const bout=(f,t0)=>{const n=Math.round((pd(f.date)-t0)/864e5),d=D(f.d),c=(d[1]=='w'?'Women’s ':'')+d[2];return `<article class="bout" aria-label="${esc(f.red)} against ${esc(f.blue)}"><h3${c.length>20?' class="long"':''}>${c}</h3><div class="strap gut"><div class="in">${corner(f.red,f.vacant?'Contender':'Champion',!f.vacant)}<div class="cd"><svg viewBox="0 0 320 340" aria-hidden="true"><use href="#p6"/><rect x="97" y="298" width="126" height="34" rx="5" fill="#0e0b09" stroke="url(#au)" stroke-width="2"/><text x="160" y="325" text-anchor="middle" fill="#ffe9a3">TITLE FIGHT</text></svg><p>${n?`<b>${n}</b>${n==1?'day to go':'days to go'}`:'<b class="word">Tonight</b>'}</p></div>${corner(f.blue,f.vacant?'Contender':'Challenger')}</div></div><div class="gut bi"><h4>${pd(f.date).toLocaleDateString('en-CA',{weekday:'long'})} ${fmt(f.date)}</h4><p class="at">${esc(f.venue)}</p><p>${esc(f.note)}</p></div></article>`};
const coming=o=>{$('chk').textContent=fmt(o.checked);const t0=new Date(NOWD.getFullYear(),NOWD.getMonth(),NOWD.getDate()),F=o.fights.filter(x=>pd(x.date)>=t0).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0),box=$('nf'),many=F.length>1;
 $('nextfight').hidden=!F.length;if(!F.length)return;$('nt').textContent=many?'Next lineal title fights':'Next lineal title fight';box.innerHTML=F.map(f=>bout(f,t0)).join('');$('nc').hidden=!many;if(!many)return;
 const at=()=>Math.round(box.scrollLeft/box.clientWidth),show=()=>{const i=at();$('nof').textContent=`${i+1} of ${F.length}`;$('np').disabled=!i;$('nn').disabled=i==F.length-1},go=i=>box.scrollTo({left:i*box.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 box.tabIndex=0;box.setAttribute('role','region');box.setAttribute('aria-label','Upcoming fights');$('np').onclick=()=>go(at()-1);$('nn').onclick=()=>go(at()+1);box.onscroll=show;box.onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s){e.preventDefault();go(at()+s)}};show()};
fetch((ROOT||'')+'next.json').then(r=>r.json()).then(coming).catch(()=>{});
Promise.all(['lineage.json','disputes.json','daily.json'].map(f=>fetch((ROOT||'')+f).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([a,b,c])=>{ALL=c;daily=c.find(x=>x.date==etDay())||null;for(const x of a)(T[x.d]=T[x.d]||[]).push(x);DIS=b;const k=here();show(k);if(ROOT&&D(location.hash.slice(1))){history.replaceState(null,'',url(k));named(k)}five()}).catch(e=>{console.error(e);$('belt').innerHTML='<p>The records did not load. Please refresh the page.</p>'});
}
