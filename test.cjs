const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),assert=require('assert');
(async()=>{
const K=await import(process.cwd()+'/src/charts.js'),{levels}=await import(process.cwd()+'/src/levels.js');
console.log('crosses',K.crosses,'oversold',K.oversold.join(),'rsi50/96',K.R[50].toFixed(1),K.R[96].toFixed(1),'fib low',Math.min(...K.fib.l.slice(40)).toFixed(1));
assert(K.crosses.length&&K.oversold.length&&K.R[50]>K.R[96]&&K.osc.h[96]>K.osc.h[50]);
const b=await chromium.launch(),errs=[],S=process.env.S;
const {codi}=await import(process.cwd()+'/src/art.js');
let p=await b.newPage({viewport:{width:512,height:512}});await p.setContent('<body style="margin:0;background:#00463c;display:grid;place-items:center;height:512px"><div style="width:400px">'+codi()+'</div>');await p.screenshot({path:'dist/site/icon-512.png'});await p.close();
const srv=http.createServer((q,r)=>{const f='dist'+(q.url.split('?')[0].replace(/\/$/,'/index.html'));if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',f.endsWith('html')?'text/html;charset=utf-8':f.endsWith('js')?'text/javascript':f.endsWith('css')?'text/css':'image/png');r.end(fs.readFileSync(f))}).listen(8123);
async function play(p,wrong,shots){for(let l=0;l<levels.length;l++){await p.click('#cta');for(let k=0;k<levels[l].steps.length;k++){const s=levels[l].steps[k];
 if(s.slide){await p.fill('#per',String(s.slide.max))}
 if(s.t=='mcq')await p.click(`.opt[data-i="${s.a}"]`);
 if(s.t=='tap'){const bx=await p.locator('#ch').boundingBox(),z=K.scale(s.chart(),bx.width);const x=s.target.x?z.X(s.target.x[0]):bx.width/2,y=s.target.y?z.Y(97):100;await p.mouse.click(bx.x+x,bx.y+y)}
 if(s.t!='learn'){await p.click('#go');assert.equal(await p.textContent('.fb h3'),'Correct!',levels[l].id+k)}
 if(shots&&s.chart){await p.waitForTimeout(1300);await p.screenshot({path:`${S}/L${l}${k}.png`})}
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert(ov<=0,'overflow '+l+k);
 await p.click('#go')}
 await p.click('#hm')}}
for(const cs of ['light','dark']){const c=await b.newContext({viewport:{width:360,height:800},colorScheme:cs});await c.addInitScript(()=>{try{localStorage['tca.seen']='1'}catch{}});p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://localhost:8123/preview/');await play(p,0,cs=='light');
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['tca.v1']).xp),600);await p.reload();assert(/600 XP/.test(await p.textContent('.stats')));
 await p.screenshot({path:`${S}/home-${cs}.png`,fullPage:true});await p.click('#tab1');await p.click('#wc');await p.waitForSelector('#we:not(:empty)');console.log(await p.textContent('#we'));await p.screenshot({path:`${S}/prof-${cs}.png`,fullPage:true});
 await p.click('#r1');await p.click('#r2');await p.click('#tab0');await p.click('#cta');await p.click('#go');await p.click('.opt[data-i="0"]');await p.click('#go');await p.click('#go');await p.click('#go');const bx=await p.locator('#ch').boundingBox();await p.mouse.click(bx.x+20,bx.y+50);await p.click('#go');await p.click('#go');assert.equal(await p.textContent('h2'),'Out of hearts');
 // streak rules
 for(const [off,exp] of [[-1,5],[-3,0],[0,5]]){await p.evaluate(o=>{const d=new Date();d.setDate(d.getDate()+o);localStorage['tca.v1']=JSON.stringify({xp:9,streak:5,last:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),done:[]})},off);await p.reload();assert((await p.textContent('.stats')).startsWith(exp+' day'))}
 await p.evaluate(()=>localStorage['tca.v1']='{bad');await p.reload();assert(await p.$('#cta'));await c.close()}
// real build: MWA registers on Android; full connect flow with a fake standard wallet elsewhere
const c=await b.newContext({...devices['Pixel 7']});p=await c.newPage();p.on('pageerror',e=>errs.push('site '+e.message));
await p.goto('http://localhost:8123/site/');console.log('registered on Android:',await p.evaluate(()=>{const n=[];window.dispatchEvent(new CustomEvent('wallet-standard:app-ready',{detail:{register:(...w)=>{n.push(...w.map(x=>x.name));return()=>{}}}}));return n}));await c.close();
p=await b.newPage({viewport:{width:360,height:800}});p.on('pageerror',e=>errs.push('fake '+e.message));
await p.addInitScript(()=>{localStorage['tca.seen']='1';window.calls=[];let auth=false;const acc={address:'FakeAddr1111111111111111111111111111111111',chains:['solana:mainnet'],features:[]};const w={version:'1.0.0',name:'Fake',icon:'data:image/png;base64,',chains:['solana:mainnet'],accounts:[],features:{'standard:connect':{version:'1.0.0',connect:async i=>{calls.push(i?.silent?'silent':'connect');if(!i?.silent){if(window.reject)throw Error('user rejected');auth=true}return{accounts:auth?[acc]:[]}}},'standard:disconnect':{version:'1.0.0',disconnect:async()=>{calls.push('disconnect');auth=false}}}};const cb=({register})=>register(w);addEventListener('wallet-standard:app-ready',e=>cb(e.detail));dispatchEvent(new CustomEvent('wallet-standard:register-wallet',{detail:cb}))});
p.on('console',m=>/Content Security/.test(m.text())&&errs.push('CSP '+m.text()));await p.goto('http://localhost:8123/site/');await p.evaluate(()=>{const s=document.createElement('script');s.textContent='window.injected=1';document.body.append(s)});assert.equal(await p.evaluate(()=>window.injected),undefined);console.log('injected script blocked');errs.splice(0,errs.length,...errs.filter(e=>!e.startsWith('CSP')));await p.click('#tab1');await p.evaluate(()=>window.reject=1);await p.click('#wc');await p.waitForSelector('#we:not(:empty)');console.log(await p.textContent('#we'));await p.evaluate(()=>window.reject=0);await p.click('#wc');await p.waitForSelector('#ad');assert((await p.textContent('#ad')).startsWith('FakeAddr'));await p.click('#wd');await p.waitForSelector('#wc');console.log(await p.evaluate(()=>calls));
console.log('errors',errs);await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
