import {I,ico,codi,trophy} from './art.js';
import {draw,scale} from './charts.js';
import {levels,units} from './levels.js';
import {drill,DRILL_MIN} from './drill.js';
import {createWallet,openAll} from 'wallet';
import {t,getLang,setLang,initLang} from './i18n.js';
import {track,hasStats,statsOn,setStats} from './track.js';
const app=document.getElementById('app'),$=i=>document.getElementById(i),KEY='tca.v1',SITE='https://app.cryptoagora.gr/',LEGAL=()=>{const x=getLang()=='el'?'-el':'';return `<a href="${SITE}privacy${x}.html">${t('Privacy policy')}</a> · <a href="${SITE}terms${x}.html">${t('Terms of use')}</a> · <a href="mailto:support@cryptoagora.gr">support@cryptoagora.gr</a>`},GOAL=50;
initLang();
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fresh=()=>({xp:0,streak:0,last:'',day:'',dayXp:0,done:[],drill:''});
const num=v=>Number.isFinite(v)&&v>=0?Math.floor(v):0;
let P=fresh();
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o=='object')P={xp:num(o.xp),streak:num(o.streak),last:String(o.last||''),day:String(o.day||''),dayXp:num(o.dayXp),drill:String(o.drill||''),done:Array.isArray(o.done)?levels.map(l=>l.id).filter(i=>o.done.includes(i)):[]}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}};
const streak=()=>P.last==day()||P.last==day(-1)?P.streak:0,today=()=>P.day==day()?P.dayXp:0;
const nextLevel=()=>levels.findIndex(l=>!P.done.includes(l.id));
const wallet=createWallet();let addr=null,busy=false,werr='';
let cur=null,view='home',G,open=null;
const ro=new ResizeObserver(()=>{if(cur?.svg.isConnected)draw(cur.svg,cur.spec())});ro.observe(app);
const tabs=a=>'<nav class="tabs">'+[['learn','Learn'],['me','Profile']].map((x,i)=>`<button class="tab${i==a?' act':''}" id="tab${i}"${i==a?' aria-current="page"':''}>${I[x[0]]}${t(x[1])}</button>`).join('')+'</nav>';
const bindTabs=()=>{$('tab0').onclick=home;$('tab1').onclick=profile};
// Language: a small switch on the home screen, both names side by side on the welcome screen and in Profile.
const langBtn=()=>`<button class="chip lb" data-l="${getLang()=='el'?'en':'el'}" lang="${getLang()=='el'?'en':'el'}">${getLang()=='el'?'English':'Ελληνικά'}</button>`;
const langRow=()=>`<div class="lr" role="group" aria-label="${t('Language')}">${[['en','English'],['el','Ελληνικά']].map(([l,n])=>`<button data-l="${l}" lang="${l}" aria-pressed="${l==getLang()}">${n}</button>`).join('')}</div>`;
const bindLang=draw=>app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.dataset.l==getLang())return;setLang(b.dataset.l,true);track('lang-'+getLang());const y=scrollY;draw();scrollTo(0,y)});
const unitOf=i=>units.findIndex(u=>u.ids.includes(levels[i].id));
const POS=[[14,650],[30,540],[44,440],[58,340],[72,240],[86,140]];
function path(u,n){
  const lv=units[u].ids.map(id=>levels.findIndex(l=>l.id==id)),k=lv.findIndex(i=>i==n),all=lv.every(i=>P.done.includes(levels[i].id)),ci=all?6:Math.max(k,0),pts=[...POS,[95,50]],j=a=>a.map(p=>p.join()).join(' ');
  return `<div class="path" style="height:720px"><svg class="pl" viewBox="0 0 100 720" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22c58b" stop-opacity=".3"/><stop offset="1" stop-color="#22c58b" stop-opacity="0"/></linearGradient></defs><polygon points="${j(pts)} 95,720 14,720" fill="url(#ar)"/><polyline points="${j(pts.slice(ci))}" fill="none" stroke="var(--mute)" stroke-opacity=".5" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/><polyline points="${j(pts.slice(0,ci+1))}" fill="none" stroke="var(--mint)" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`+
  '<div class="ath" style="left:95%;top:50px"><svg viewBox="0 0 40 44"><rect x="6" y="2" width="4" height="42" rx="2" fill="#8a6a10"/><path d="M10 4h26l-6 8 6 8H10z" fill="#ffc83d"/></svg>ATH</div>'+
  lv.map((i,q)=>{const l=levels[i],c=P.done.includes(l.id)?'done':i==n?'on':openAll?'free':'lock';return `<div class="n" style="left:${POS[q][0]}%;top:${POS[q][1]}px"><button class="node ${c}" data-u="${i}" aria-label="${t(l.name)}, ${t(c=='lock'?'locked':c=='done'?'done':'start')}">${c=='on'?'<span class="ring"></span>':''}${c=='lock'?I.lock:c=='done'?I.star:ico[l.ico]}</button><div class="lab ${POS[q][0]<50?'r':'l'}">${c=='on'?'<span class="here">'+t('Start here')+'</span>':t('Level {n}',{n:i+1})}<b>${t(l.name)}</b></div></div>`}).join('')+
  `<div class="side" style="left:0;top:10px">${codi()}<span class="say">${t('Climb to your ATH!')}</span></div></div>`;
}
const canDrill=()=>openAll||P.done.length>=DRILL_MIN;
function home(){
  cur=null;view='home';const n=nextLevel(),nu=n<0?units.length-1:unitOf(n),dd=P.drill==day(),cd=canDrill();if(open==null)open=nu;
  app.innerHTML='<section class="hero pad"><svg class="sky" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:22},(_,i)=>{const h=20+((i*37)%60)+i*2.2;return `<rect x="${i*18.5}" y="${120-h}" width="11" height="${h}" rx="2" fill="${i%3==1?'#ff6f59':'#22c58b'}" opacity=".2"/>`}).join('')+'</svg>'+
  `<div class="wrap"><div class="stats"><span class="chip">${I.flame}${t('{n} day streak',{n:streak()})}</span><span class="chip">${I.bolt}${P.xp} XP</span>${langBtn()}</div><div class="hgrid"><div><h1>Trading Codex Academy</h1><p>${t('Learn to read charts, five minutes at a time.')}</p><div class="goal">${t('Today')}<div class="tr"><i style="width:${Math.min(100,today()/GOAL*100)}%"></i></div>${today()}/${GOAL} XP</div></div><div class="bob">${codi()}</div></div></div></section>`+
  `<main class="pad"><div class="wrap"><button class="btn cor next" id="cta">${n<0?t('Practice again'):t(P.done.length?'Continue: {x}':'Start: {x}',{x:t(levels[n].name)})}</button>`+
  `<button class="drill${dd||!cd?' off':''}" id="dr">${I.drill}<span><b>${t('Daily drill')}</b><small>${dd?t('Done. New one tomorrow.'):cd?t('3 quick questions'):t('Opens after level {n}',{n:DRILL_MIN})}</small></span>${dd?`<i>${I.star}</i>`:cd?`<i class="go">${t('Start')}</i>`:`<i>${I.lock}</i>`}</button>`+
  units.map((u,i)=>`<button class="ucard${i==open?'':' shut'}" data-un="${i}" aria-expanded="${i==open}"><span><small>${t('Unit {n}',{n:i+1})}</small><b>${t(u.name)}</b></span><span class="book">${t('{n} of {m} done',{n:u.ids.filter(x=>P.done.includes(x)).length,m:u.ids.length})}</span></button>${i==open?path(i,n):''}`).join('')+
  `<p class="fine homefoot">${t('For education only, not financial advice.')}<br>${LEGAL()}</p></div></main>`+tabs(0);
  app.querySelectorAll('.node').forEach(b=>b.onclick=()=>{if(b.classList.contains('lock'))toast(t('Finish the level before it first'));else start(+b.dataset.u)});
  app.querySelectorAll('.ucard').forEach(b=>b.onclick=()=>{const i=+b.dataset.un,y=scrollY;open=open==i?-1:i;home();scrollTo(0,y);app.querySelector(`[data-un="${i}"]`).focus({preventScroll:true})});
  $('dr').onclick=()=>dd?toast(t('Come back tomorrow for a new one')):cd?startDrill():toast(t('Finish level {n} first',{n:DRILL_MIN}));
  $('cta').onclick=()=>start(n<0?0:n);bindTabs();bindLang(home);scrollTo(0,0);
}
function toast(m){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),2000)}
function start(l){track('level-start-'+levels[l].id);G={l,lv:levels[l],step:0,right:0,hearts:2};open=unitOf(l);lesson()}
function startDrill(){track('drill-start');const ids=openAll?levels.map(l=>l.id):P.done;G={drill:day(),lv:{name:'Daily drill',steps:drill(day(),ids)},step:0,right:0,hearts:9};lesson()}

function lesson(){
  view='lesson';const lv=G.lv,s=lv.steps[G.step];let sel=null,tap=null,checked=false,ok=false,v=s.slide?.v;
  app.innerHTML=`<div class="pad"><div class="wrap"><div class="bar"><button class="x" id="close" aria-label="${t('Close lesson')}">${I.x}</button><div class="prog"><i style="width:${Math.max(4,G.step/lv.steps.length*100)}%"></i></div>${G.drill?`<span class="hearts dq">${G.step+1}/${lv.steps.length}</span>`:`<span class="hearts" aria-label="${t('Hearts left')}">${I.heart}<span id="hc">${G.hearts}</span></span>`}</div><div class="body"><span class="kick">${t(lv.name)}</span><h2>${t(s.h||s.q)}</h2>${s.b?`<p>${t(s.b)}</p>`:''}`+
  (s.chart?`<div class="chart"><div class="hd"><span>${t('Simulated practice chart')}</span></div><svg id="ch" role="img" aria-label="${t('Practice chart')}"></svg><div class="leg">${(s.leg||[]).map(g=>`<span style="color:${g[1]}">${t(g[0])}</span>`).join('')}</div></div>`:'')+
  (s.slide?`<label class="slide" for="per">${t(s.slide.label)} <input id="per" type="range" min="${s.slide.min}" max="${s.slide.max}" value="${v}"><output id="pv">${v}</output></label>`:'')+
  (s.tip?`<div class="tip">${codi()}<div class="bubble">${t(s.tip)}</div></div>`:'')+
  (s.o?`<div class="opts">${s.o.map((o,i)=>`<button class="opt" data-i="${i}">${t(o)}</button>`).join('')}</div>`:'')+
  `</div></div></div><div class="foot pad" id="foot"><div class="wrap"><div class="fb" id="fb" role="status"></div><button class="btn" id="go"${s.t=='learn'?'':' disabled'}>${t(s.t=='learn'?'Continue':'Check')}</button></div></div>`;
  scrollTo(0,0);$('close').onclick=()=>{track(`quit-${G.drill?'drill':lv.id}-step-${G.step+1}`);home()};const svg=$('ch'),go=$('go');cur=null;
  if(svg){
    const spec=()=>{const c=s.chart(v),m=[];if(tap)m.push(s.target.y?{y:tap.y,c:'var(--ma2)'}:{i:tap.i,c:'var(--ma2)'});
      if(checked)s.target.y?(c.zones=[...(c.zones||[]),[s.target.y[0],s.target.y[1],'var(--ok)']]):m.push({i:s.target.x.reduce((a,b)=>Math.abs(b-tap.i)<Math.abs(a-tap.i)?b:a),c:'var(--ok)'});
      return{...c,hl:c.hl?.map(h=>[h[0],t(h[1]),h[2]]),labels:c.labels?.map(h=>[h[0],t(h[1]),h[2]]),marks:m}};
    cur={svg,spec};draw(svg,spec(),true);
    if(s.t=='tap')svg.onclick=e=>{if(checked)return;const r=svg.getBoundingClientRect(),z=scale(spec(),r.width);tap={i:z.index(e.clientX-r.left),y:z.price(e.clientY-r.top)};draw(svg,spec());go.disabled=false};
  }
  if(s.slide)$('per').oninput=e=>{v=+e.target.value;$('pv').textContent=v;draw(svg,cur.spec())};
  const os=[...app.querySelectorAll('.opt')];
  os.forEach(b=>b.onclick=()=>{if(checked)return;sel=+b.dataset.i;os.forEach(x=>x.classList.toggle('sel',x==b));go.disabled=false});
  go.onclick=()=>{
    if(s.t=='learn'||checked){if(G.hearts<=0)return failed();G.step++;return G.step<lv.steps.length?lesson():G.drill?drillDone():done()}
    checked=true;
    if(s.t=='mcq'){ok=sel==s.a;os.forEach((x,i)=>{x.classList.remove('sel');if(i==s.a)x.classList.add('right');else if(i==sel)x.classList.add('wrong')})}
    else{ok=s.target.y?tap.y>=s.target.y[0]&&tap.y<=s.target.y[1]:s.target.x.some(i=>Math.abs(i-tap.i)<=s.target.tol);draw(svg,cur.spec())}
    if(ok)G.right++;else if(!G.drill)$('hc').textContent=--G.hearts;
    $('foot').className='foot pad '+(ok?'ok':'bad');$('fb').innerHTML=codi(ok?'':'sad')+`<div><h3>${t(ok?'Correct!':'Not quite.')}</h3><p>${t(s.why)}</p></div>`;
    go.textContent=t('Continue');if(!ok)go.className='btn redb';
  };
}
function failed(){track('level-fail-'+G.lv.id);cur=null;view='end';app.innerHTML=`<div class="pad"><div class="wrap big"><div class="trophy">${codi('sad')}</div><h2>${t('Out of hearts')}</h2><p>${t('Two answers missed. Go through it once more, it takes a couple of minutes.')}</p><div class="stack2"><button class="btn" id="re">${t('Try again')}</button><button class="btn alt" id="hm">${t('Back to path')}</button></div></div></div>`;$('re').onclick=()=>start(G.l);$('hm').onclick=home;scrollTo(0,0)}
const earn=xp=>{P.dayXp=today()+xp;P.day=day();P.xp+=xp;if(P.last!=day()){P.streak=P.last==day(-1)?P.streak+1:1;P.last=day()}};
const stats=(xp,q)=>`<div class="sg"><div class="st" style="background:var(--gold)"><small>${t('XP earned')}</small><div><b>${I.bolt}${xp}</b></div></div><div class="st" style="background:var(--mint)"><small>${t('Correct')}</small><div><b>${G.right}/${q}</b></div></div><div class="st" style="background:#ff8a3d"><small>${t('Day streak')}</small><div><b>${I.flame}${P.streak}</b></div></div></div>`;
function drillDone(){
  cur=null;view='end';const xp=P.drill==G.drill?0:5+G.right*10;if(xp){P.drill=G.drill;earn(xp);save();track(`drill-done-${G.right}-of-3`)}
  app.innerHTML=`<div class="pad"><div class="wrap big">${trophy()}<h2>${t(G.right==3?'Perfect drill!':'Drill done!')}</h2><p>${t(G.right==3?'Three out of three.':'Missed ones show you what to review.')} ${t('A new drill opens tomorrow.')}</p>${stats(xp,3)}<div class="stack2"><button class="btn" id="hm">${t('Back to path')}</button></div></div></div>`;$('hm').onclick=home;scrollTo(0,0);
}
function done(){
  cur=null;view='end';const lv=G.lv,q=lv.steps.filter(s=>s.t!='learn').length,first=!P.done.includes(lv.id),xp=first?20+G.right*10:5;
  earn(xp);if(first)P.done.push(lv.id);save();track((first?'level-done-':'level-replay-')+lv.id);
  const n=nextLevel(),cols=['#ff6f59','#ffc83d','#22c58b','#4fc3ff','#ff8a3d'];
  app.innerHTML='<div class="conf" aria-hidden="true">'+Array.from({length:40},(_,i)=>`<i style="left:${(i*23)%100}%;background:${cols[i%5]};animation-duration:${1.8+(i%7)*.25}s;animation-delay:${(i%9)*.08}s"></i>`).join('')+`</div><div class="pad"><div class="wrap big">${trophy()}<h2>${first&&units[unitOf(G.l)].ids.every(x=>P.done.includes(x))?t('You reached the ATH!'):t('Level complete!')}</h2><p>${t(lv.sum)}</p>${stats(xp,q)}<div class="stack2">${n<0?'':`<button class="btn" id="nx">${t('Next: {x}',{x:t(levels[n].name)})}</button>`}<a class="btn alt" href="https://www.amazon.com/s?k=%22The+Trading+Codex%22&i=digital-text" target="_blank" rel="noopener" data-books="done">${t('Go deeper with the books')}</a><button class="btn alt" id="hm">${t('Back to path')}</button></div></div></div>`;
  if(n>=0)$('nx').onclick=()=>start(n);$('hm').onclick=()=>{open=null;home()};scrollTo(0,0);
}
const msgs={NO_WALLET:'No Solana wallet was found on this device. Open the app on your Seeker.',PREVIEW:'This is the preview. The Seeker wallet connects in the installed app.'};
async function connect(draw,at){
  busy=true;werr='';draw();
  try{addr=await wallet.connect();if(!addr)werr='The wallet did not share an address. Try again.'}catch(e){werr=msgs[e?.message]||'The wallet did not connect. Nothing was signed or sent. Try again.'}
  busy=false;track(`wallet-${addr?'connected':'failed'}-${at}`);if(view==at)draw();
}
// First visit only: offer the wallet up front, with an equal way to go on without it.
const SEEN='tca.seen',seen=()=>{try{return!!localStorage.getItem(SEEN)}catch{return true}},setSeen=()=>{try{localStorage.setItem(SEEN,'1')}catch{}};
function welcome(){
  if(addr){setSeen();return home()}
  cur=null;view='welcome';
  app.innerHTML=`<main class="pad welcome"><div class="wrap big">${langRow()}<div class="trophy">${codi()}</div><h1>${t('Welcome to Trading Codex Academy')}</h1><p>${t('Learn to read charts, five minutes at a time.')}</p><div class="stack2"><button class="btn" id="wc"${busy?' disabled':''}>${t(busy?'Waiting for your wallet…':'Connect wallet')}</button><button class="btn alt" id="sk">${t('Play without a wallet')}</button></div><p class="err" id="we" role="status"></p><p class="fine">${t('The wallet is optional and every level works without it. Your wallet will show our bull icon and <b>app.cryptoagora.gr</b>. The app only sees your public address and never asks you to sign or send anything.')}</p><p class="fine">${hasStats?t('We count anonymous usage, with no cookies. You can turn it off in Profile.')+' ':''}${LEGAL()}</p></div></main>`;
  $('we').textContent=t(werr);$('wc').onclick=()=>connect(welcome,'welcome');$('sk').onclick=()=>{track('welcome-skip');setSeen();werr='';home()};bindLang(welcome);scrollTo(0,0);
}
function profile(){
  cur=null;view='profile';
  app.innerHTML=`<main class="pad" style="padding-top:calc(env(safe-area-inset-top,0px) + 24px);padding-bottom:110px"><div class="wrap"><h1>${t('Your profile')}</h1><div class="sg"><div class="st" style="background:var(--gold)"><small>${t('Total XP')}</small><div><b>${P.xp}</b></div></div><div class="st" style="background:var(--mint)"><small>${t('Levels')}</small><div><b>${P.done.length}/${levels.length}</b></div></div><div class="st" style="background:#ff8a3d"><small>${t('Day streak')}</small><div><b>${streak()}</b></div></div></div>`+
  `<section class="panel lp"><h2>${t('Language')}</h2>${langRow()}</section><section class="panel"><h2>${t('Seeker wallet')}</h2>${addr?`<p class="addr" id="ad"></p><button class="btn alt" id="wd">${t('Disconnect')}</button>`:`<p>${t('Optional. When you tap Connect, your wallet shows our bull icon and <b>app.cryptoagora.gr</b>. That is this app, Trading Codex Academy.')}</p><p>${t('The app only sees your public address. It never asks you to sign or send anything.')}</p><button class="btn" id="wc"${busy?' disabled':''}>${t(busy?'Waiting for your wallet…':'Connect wallet')}</button>`}<p class="err" id="we" role="status"></p></section>`+
  `<section class="panel"><h2>${t('The books')}</h2><p>${t('The Trading Codex series goes further into trading and chart reading.')}</p><a class="btn alt" href="https://www.amazon.com/s?k=%22The+Trading+Codex%22&i=digital-text" target="_blank" rel="noopener" data-books="profile">${t('See them on Amazon')}</a></section>`+
  `${hasStats?`<label class="sw" for="sw"><span><b>${t('Anonymous usage counts')}</b><small>${t('Shows us which levels people finish. No cookies, no wallet address.')}</small></span><input type="checkbox" id="sw"${statsOn()?' checked':''}></label>`:''}<p class="fine">${t('For education only, not financial advice. All charts are simulated. Trading can lose you all the money you put in. Your progress is stored on this device.')}</p><p class="fine">${LEGAL()}</p><div id="rs"><button class="linkish" id="r1">${t('Reset progress')}</button></div></div></main>`+tabs(1);
  bindTabs();bindLang(profile);if(addr)$('ad').textContent=addr;$('we').textContent=t(werr);
  if($('wc'))$('wc').onclick=()=>connect(profile,'profile');
  if($('sw'))$('sw').onchange=e=>setStats(e.target.checked);
  if($('wd'))$('wd').onclick=async()=>{try{await wallet.disconnect();addr=null;werr=''}catch{werr='Could not disconnect. Try again.'}if(view=='profile')profile()};
  $('r1').onclick=()=>{$('rs').innerHTML=`<p>${t('Delete your XP, streak and levels from this device?')}</p><button class="btn redb" id="r2">${t('Yes, delete them')}</button>`;$('r2').onclick=()=>{P=fresh();open=null;save();profile()}};
  scrollTo(0,0);
}
app.addEventListener('click',e=>{const b=e.target.closest('[data-books]');if(b)track('books-'+b.dataset.books)});
const isNew=!seen()&&!P.xp;
track('open');
// Counted once per device, also for people who had the app before counting began.
if(hasStats&&statsOn())try{if(!localStorage.getItem('tca.counted')){track('first-open');localStorage.setItem('tca.counted','1')}}catch{}
if(isNew)welcome();else home();
wallet.connect(true).then(a=>{if(a){addr=a;if(view=='profile')profile();else if(view=='welcome')welcome()}}).catch(()=>{});
