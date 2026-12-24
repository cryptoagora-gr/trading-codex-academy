const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),assert=require('assert'),S=process.env.S;(async()=>{
const K=await import(process.cwd()+'/src/charts.js'),{levels}=await import(process.cwd()+'/src/levels.js'),{drill}=await import(process.cwd()+'/src/drill.js');
const srv=http.createServer((q,r)=>{const f='dist/site'+(q.url.split('?')[0].replace(/\/$/,'/index.html'));if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',{html:'text/html;charset=utf-8',js:'text/javascript',css:'text/css',png:'image/png',woff2:'font/woff2',json:'application/json'}[f.split('.').pop()]||'text/plain');r.end(fs.readFileSync(f))}).listen(8125);
const b=await chromium.launch(),U='http://localhost:8125/',errs=[],d=new Date().toLocaleDateString('sv');
for(const cs of ['light','dark']){const c=await b.newContext({viewport:{width:360,height:780},colorScheme:cs});await c.addInitScript(()=>{localStorage['tca.seen']='1'});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));await p.goto(U);
const st=async n=>{await p.evaluate(o=>localStorage['tca.v1']=JSON.stringify(o),{xp:n*50,streak:0,last:'',day:'',dayXp:0,done:levels.slice(0,n).map(l=>l.id)});await p.reload();await p.waitForTimeout(200)};
const shot=n=>p.screenshot({path:`${S}/d-${cs}-${n}.png`});
await shot('new');await p.click('#dr');assert(await p.$('.toast'));assert(!await p.$('#go'));
await st(6);assert.match(await p.textContent('#cta'),/Reading a Candle/);await shot('u2');await p.click('[data-un="0"]');assert.equal(await p.locator('.node.done').count(),6);await p.click('[data-un="1"]');assert.equal(await p.locator('.node.lock').count(),5);await p.click('[data-un="1"]');assert.equal(await p.locator('.node').count(),0);await shot('shut');
for(const n of [3,6,12]){await st(n);const qs=drill(d,levels.slice(0,n).map(l=>l.id));await p.click('#dr');let miss=n==6;
 for(let k=0;k<3;k++){const s=qs[k];assert.equal(await p.textContent('h2'),s.q);if(s.t=='mcq')await p.click(`.opt[data-i="${miss?(s.a+1)%4:s.a}"]`);else{const bx=await p.locator('#ch').boundingBox(),z=K.scale(s.chart(),bx.width);await p.mouse.click(bx.x+(miss?bx.width-14:z.X(s.target.x[0])),bx.y+90)}
  await p.click('#go');assert.equal(await p.textContent('.fb h3'),miss?'Not quite.':'Correct!',s.q);await p.waitForTimeout(500);await shot(`q${n}${k}`);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.click('#go')}
 await shot('end'+n);const o=await p.evaluate(()=>JSON.parse(localStorage['tca.v1']));assert.equal(o.xp,n*50+(miss?5:35));assert.equal(o.streak,1);assert.equal(o.drill,d);await p.click('#hm');await p.click('#dr');assert(await p.$('.toast'));await p.reload();assert.match(await p.textContent('#dr'),/tomorrow/)}
await shot('all');await c.close()}
// contact sheet of unit 2 charts and of drill charts
const p=await b.newPage({viewport:{width:1100,height:1500}});await p.goto(U);
const css=fs.readFileSync('dist/site/style.css','utf8');const cs=[];for(const l of levels.slice(6))l.steps.forEach((s,i)=>s.chart&&cs.push([l.id+i,s.chart()]));
await p.addScriptTag({path:'/dev/null'}).catch(()=>{});
const src=fs.readFileSync('src/charts.js','utf8').replace(/export /g,'');
const sheet=async(cs,f)=>{const q=await b.newPage({viewport:{width:1100,height:1240}});await q.setContent('<style>'+css+'</style><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px">'+cs.map((x,i)=>`<div><b>${x[0]}</b><div style="background:var(--card);border:1px solid #999"><svg id="s${i}" style="width:100%;height:230px;display:block"></svg></div></div>`).join('')+'</div>');await q.evaluate(({src,cs})=>{const draw=new Function(src+';return draw')();cs.forEach((x,i)=>draw(document.getElementById('s'+i),x[1]))},{src,cs});await q.screenshot({path:`${S}/${f}.png`,fullPage:true})};
await sheet(cs,'sheet-u2');const D=await import(process.cwd()+'/src/drill.js');const ds=[];for(const k of ['ma','sr','rsi','ew','candle','rev','rev','tri','flag','dbl','dbl','hs']){const m=D.makers(ds.length*77+5)[k]();ds.push([k+' '+(m.o?m.o[m.a]:m.q),m.chart()])}await sheet(ds,'sheet-drill');
console.log('errors',errs);await b.close();srv.close();process.exit(errs.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
