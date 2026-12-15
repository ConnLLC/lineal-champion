// node check.js <site folder>: every date and every title change in lineage.json must link to the next one.
const L=JSON.parse(require('fs').readFileSync((process.argv[2]||'.')+'/lineage.json'));let bad=0;const no=(...a)=>{bad++;console.log(...a)};
const w=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/"[^"]*"/g,' ').toLowerCase().split(/[^a-z]+/).filter(t=>t.length>2&&t!='iii');
const same=(a,b)=>w(a).some(t=>w(b).includes(t))||/Clay/.test(a+b);
for(const k of new Set(L.map(r=>r.d))){const t=L.filter(r=>r.d==k);let n=0;t.forEach((x,i)=>{const y=t[i+1],p=t[i-1];
if(!x.brk&&x.n!=++n)no('number',k,x.n,x.name);
if(y&&(!x.to||x.to!=y.from))no('date gap',k,x.name||'break',x.to,y.from);
if(!y&&x.to)no('last entry is closed',k,x.name||'break');
if(!x.brk&&p&&p.brk&&!x.vac)no('needs vac:1 after a break',k,x.name);
if(!x.brk&&y){if(x.end=='lost'&&(y.brk||!same(y.name,x.lost)||!same(y.beat,x.name)||y.m!=x.lm))no('link',k,x.n,x.name,'->',y.name);
if(x.end!='lost'&&!y.brk&&!y.vac&&x.name!='Dixie Kid')no('reign did not end in a loss but no break follows',k,x.name)}})}
console.log(L.filter(r=>!r.brk).length+' reigns, '+L.filter(r=>r.brk).length+' breaks, problems: '+bad);process.exitCode=bad?1:0;
