// node pages.js <site folder> [check]: writes a page per weight class, the site map and the file version tags.
// index.html is the template and the home page. Run after any change to index.html, site.css, site.js or lineage.json.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),dir=process.argv[2]||'.',check=process.argv[3]=='check',SITE='https://linealchampion.com/';
const read=f=>fs.readFileSync(path.join(dir,f),'utf8'),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const DIV=JSON.parse(read('site.js').match(/const DIV=(\[\[.*?\]\]);/)[1]),L=JSON.parse(read('lineage.json'));
const slug=d=>(d[1]=='w'?'women/':'')+d[2].toLowerCase().replace(/ /g,'-')+'/';
let stale=0;
const put=(f,s)=>{const p=path.join(dir,f),old=fs.existsSync(p)?fs.readFileSync(p,'utf8'):null;if(old===s)return;stale++;console.log((check?'out of date: ':'wrote ')+f);if(!check){fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)}};
const ver=f=>crypto.createHash('md5').update(read(f)).digest('hex').slice(0,8);
const one=(s,re,to)=>{if((s.match(new RegExp(re.source,'g'+re.flags))||[]).length!=1)throw Error('index.html: expected one '+re);return s.replace(re,()=>to)};
let home=read('index.html');for(const f of ['site.css','site.js'])home=one(home,new RegExp('/'+f.replace('.','\\.')+'(\\?v=\\w+)?"'),`/${f}?v=${ver(f)}"`);
put('index.html',home);
const year=r=>r.from.slice(0,4),span=r=>year(r)+(r.to?r.to.slice(0,4)==year(r)?'':'–'+r.to.slice(0,4):'–today');
for(const d of DIV){const t=L.filter(r=>r.d==d[0]),R=t.filter(r=>!r.brk),now=t[t.length-1],w=d[1]=='w',cls=(w?'women’s ':'')+d[2].toLowerCase(),u=SITE+slug(d),never=!R.length;
 const title=`Lineal ${cls} champions | Lineal Champion`;
 const desc=never?`There has never been a lineal ${cls} champion. The line starts the day one woman holds all four major belts at the weight.`
  :`${now.brk?`The lineal ${cls} title is vacant.`:`${now.name} is the lineal ${cls} champion.`} ${R.length==1?`The line began in ${year(R[0])}. See how the title was won`:`See all ${R.length} reigns since ${year(R[0])}, and how each was won and lost`}${t.some(r=>r.brk)?', with every vacancy explained.':'.'}`;
 let s=home;
 s=one(s,/<title>.*?<\/title>/,`<title>${esc(title)}</title>`);
 s=one(s,/<meta name="description" content="[^"]*">/,`<meta name="description" content="${esc(desc)}">`);
 s=one(s,/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${u}">`);
 s=one(s,/<meta property="og:url" content="[^"]*">/,`<meta property="og:url" content="${u}">`);
 s=one(s,/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${esc(`The lineal ${cls} champions`)}">`);
 s=one(s,/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${esc(desc)}">`);
 const img=`${SITE}share/${slug(d).slice(0,-1).replace('/','-')}.jpg`,alt=esc(`Lineal Champion: ${cls}`);
 s=one(s,/<meta property="og:image" content="[^"]*">/,`<meta property="og:image" content="${img}">`);
 s=one(s,/<meta property="og:image:type" content="[^"]*">/,`<meta property="og:image:type" content="image/jpeg">`);
 s=one(s,/<meta property="og:image:alt" content="[^"]*">/,`<meta property="og:image:alt" content="${alt}">`);
 s=one(s,/<meta name="twitter:image" content="[^"]*">/,`<meta name="twitter:image" content="${img}">`);
 s=one(s,/<meta name="twitter:image:alt" content="[^"]*">/,`<meta name="twitter:image:alt" content="${alt}">`);
 // what people see before the script runs, and what search engines read
 s=one(s,/<span id="say">[^<]*</,`<span id="say">${w?'The Woman who beat the Woman.':'The Man who beat the Man.'}<`);
 s=one(s,/<b id="pb2">[^<]*</,`<b id="pb2">${d[2]}<`);
 s=one(s,/<p class="eye" id="eye">[^<]*</,`<p class="eye" id="eye">${w?'Women · ':''}${d[2]}<`);
 s=one(s,/<h1 id="head">[^<]*</,`<h1 id="head"${now.brk?' class="vac"':''}>${never?'Awaiting the first':now.brk?'No one holds the line':esc(now.name)}<`);
 s=one(s,/<p class="sub" id="sub">[^<]*</,`<p class="sub" id="sub">${never?'no woman has ever been lineal champion here':now.brk?'the title is vacant':now.vac?`is the lineal ${d[2].toLowerCase()} champion`:w?'is the woman who beat the woman':'is the man who beat the man'}<`);
 s=one(s,/<h2 id="lh">[^<]*</,`<h2 id="lh">The ${cls} line<`);
 s=one(s,/<ul class="card" id="card"><\/ul>/,`<ul class="card" id="card">${DIV.filter(x=>x[1]==d[1]).map(x=>`<li><a href="/${slug(x)}" data-d="${x[0]}"><b>${x[2]}</b></a></li>`).join('')}</ul>`);
 s=one(s,/<ol class="line" id="line"><\/ol>/,`<ol class="line" id="line">${[...t].reverse().map(r=>`<li><span class="yr">${span(r)}</span><div>${r.brk?'<h3>Vacant</h3>':`<b class="nm">${esc(r.name)}</b>`}</div><div><p class="say">${esc(r.brk?r.cause||'':r.beat?'Beat '+r.beat+(r.m?', '+r.m:''):'Recognised as champion')}</p></div></li>`).join('')}</ol>`);
 put(slug(d)+'index.html',s)}
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['',...DIV.map(slug)].map(u=>`<url><loc>${SITE}${u}</loc></url>`).join('\n')+'\n</urlset>\n');
console.log(`${DIV.length} weight class pages, ${check?'out of date':'updated'}: ${stale}`);if(check&&stale)process.exitCode=1;
