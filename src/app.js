import {I,ico,codi,trophy} from './art.js';
import {draw,scale} from './charts.js';
import {levels} from './levels.js';
import {createWallet} from 'wallet';
const app=document.getElementById('app'),$=i=>document.getElementById(i),KEY='tca.v1',SITE='https://app.cryptoagora.gr/',LEGAL=`<a href="${SITE}privacy.html">Privacy policy</a> · <a href="${SITE}terms.html">Terms of use</a> · <a href="mailto:support@cryptoagora.gr">support@cryptoagora.gr</a>`,GOAL=50;
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const fresh=()=>({xp:0,streak:0,last:'',day:'',dayXp:0,done:[]});
const num=v=>Number.isFinite(v)&&v>=0?Math.floor(v):0;
let P=fresh();
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o=='object')P={xp:num(o.xp),streak:num(o.streak),last:String(o.last||''),day:String(o.day||''),dayXp:num(o.dayXp),done:Array.isArray(o.done)?levels.map(l=>l.id).filter(i=>o.done.includes(i)):[]}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}};
const streak=()=>P.last==day()||P.last==day(-1)?P.streak:0,today=()=>P.day==day()?P.dayXp:0;
const nextLevel=()=>levels.findIndex(l=>!P.done.includes(l.id));
const wallet=createWallet();let addr=null,busy=false,werr='';
let cur=null,view='home',G;
const ro=new ResizeObserver(()=>{if(cur?.svg.isConnected)draw(cur.svg,cur.spec())});ro.observe(app);
const tabs=a=>'<nav class="tabs">'+[['learn','Learn'],['me','Profile']].map((t,i)=>`<button class="tab${i==a?' act':''}" id="tab${i}"${i==a?' aria-current="page"':''}>${I[t[0]]}${t[1]}</button>`).join('')+'</nav>';
const bindTabs=()=>{$('tab0').onclick=home;$('tab1').onclick=profile};

function home(){
  cur=null;view='home';const n=nextLevel(),ci=n<0?levels.length:n;
  const pos=[[14,650],[30,540],[44,440],[58,340],[72,240],[86,140]],pts=[...pos,[95,50]],j=a=>a.map(p=>p.join()).join(' ');
  app.innerHTML='<section class="hero pad"><svg class="sky" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:22},(_,i)=>{const h=20+((i*37)%60)+i*2.2;return `<rect x="${i*18.5}" y="${120-h}" width="11" height="${h}" rx="2" fill="${i%3==1?'#ff6f59':'#22c58b'}" opacity=".2"/>`}).join('')+'</svg>'+
  `<div class="wrap"><div class="stats"><span class="chip">${I.flame}${streak()} day streak</span><span class="chip">${I.bolt}${P.xp} XP</span></div><div class="hgrid"><div><h1>Trading Codex Academy</h1><p>Learn to read charts, five minutes at a time.</p><div class="goal">Today<div class="tr"><i style="width:${Math.min(100,today()/GOAL*100)}%"></i></div>${today()}/${GOAL} XP</div></div><div class="bob">${codi()}</div></div></div></section>`+
  `<main class="pad"><div class="wrap"><button class="btn cor next" id="cta">${n<0?'Practice again':(P.done.length?'Continue: ':'Start: ')+levels[n].name}</button><div class="ucard"><div><small>Unit 1</small><b>Chart basics</b></div><span class="book">${P.done.length} of ${levels.length} done</span></div><div class="path" style="height:720px"><svg class="pl" viewBox="0 0 100 720" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22c58b" stop-opacity=".3"/><stop offset="1" stop-color="#22c58b" stop-opacity="0"/></linearGradient></defs><polygon points="${j(pts)} 95,720 14,720" fill="url(#ar)"/><polyline points="${j(pts.slice(ci))}" fill="none" stroke="var(--mute)" stroke-opacity=".5" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" vector-effect="non-scaling-stroke"/><polyline points="${j(pts.slice(0,ci+1))}" fill="none" stroke="var(--mint)" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`+
  '<div class="ath" style="left:95%;top:50px"><svg viewBox="0 0 40 44"><rect x="6" y="2" width="4" height="42" rx="2" fill="#8a6a10"/><path d="M10 4h26l-6 8 6 8H10z" fill="#ffc83d"/></svg>ATH</div>'+
  levels.map((l,i)=>{const c=P.done.includes(l.id)?'done':i==n?'on':'lock';return `<div class="n" style="left:${pos[i][0]}%;top:${pos[i][1]}px"><button class="node ${c}" data-u="${i}" aria-label="${l.name}, ${c=='lock'?'locked':c=='done'?'done':'start'}">${c=='on'?'<span class="ring"></span>':''}${c=='lock'?I.lock:c=='done'?I.star:ico[l.ico]}</button><div class="lab ${pos[i][0]<50?'r':'l'}">${c=='on'?'<span class="here">Start here</span>':'Level '+(i+1)}<b>${l.name}</b></div></div>`}).join('')+
  `<div class="side" style="left:0;top:10px">${codi()}<span class="say">Climb to your ATH!</span></div></div><p class="fine homefoot">For education only, not financial advice.<br>${LEGAL}</p></div></main>`+tabs(0);
  app.querySelectorAll('.node').forEach(b=>b.onclick=()=>{if(b.classList.contains('lock'))toast('Finish the level before it first');else start(+b.dataset.u)});
  $('cta').onclick=()=>start(n<0?0:n);bindTabs();scrollTo(0,0);
}
function toast(t){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2000)}
function start(l){G={l,step:0,right:0,hearts:2};lesson()}

function lesson(){
  view='lesson';const lv=levels[G.l],s=lv.steps[G.step];let sel=null,tap=null,checked=false,ok=false,v=s.slide?.v;
  app.innerHTML=`<div class="pad"><div class="wrap"><div class="bar"><button class="x" id="close" aria-label="Close lesson">${I.x}</button><div class="prog"><i style="width:${Math.max(4,G.step/lv.steps.length*100)}%"></i></div><span class="hearts" aria-label="Hearts left">${I.heart}<span id="hc">${G.hearts}</span></span></div><div class="body"><span class="kick">${lv.name}</span><h2>${s.h||s.q}</h2>${s.b?`<p>${s.b}</p>`:''}`+
  (s.chart?`<div class="chart"><div class="hd"><span>Simulated practice chart</span></div><svg id="ch" role="img" aria-label="Practice chart"></svg><div class="leg">${(s.leg||[]).map(g=>`<span style="color:${g[1]}">${g[0]}</span>`).join('')}</div></div>`:'')+
  (s.slide?`<label class="slide" for="per">${s.slide.label} <input id="per" type="range" min="${s.slide.min}" max="${s.slide.max}" value="${v}"><output id="pv">${v}</output></label>`:'')+
  (s.tip?`<div class="tip">${codi()}<div class="bubble">${s.tip}</div></div>`:'')+
  (s.o?`<div class="opts">${s.o.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`:'')+
  `</div></div></div><div class="foot pad" id="foot"><div class="wrap"><div class="fb" id="fb" role="status"></div><button class="btn" id="go"${s.t=='learn'?'':' disabled'}>${s.t=='learn'?'Continue':'Check'}</button></div></div>`;
  scrollTo(0,0);$('close').onclick=home;const svg=$('ch'),go=$('go');cur=null;
  if(svg){
    const spec=()=>{const c=s.chart(v),m=[];if(tap)m.push(s.target.y?{y:tap.y,c:'var(--ma2)'}:{i:tap.i,c:'var(--ma2)'});
      if(checked)s.target.y?(c.zones=[...(c.zones||[]),[s.target.y[0],s.target.y[1],'var(--ok)']]):m.push({i:s.target.x.reduce((a,b)=>Math.abs(b-tap.i)<Math.abs(a-tap.i)?b:a),c:'var(--ok)'});
      return{...c,marks:m}};
    cur={svg,spec};draw(svg,spec(),true);
    if(s.t=='tap')svg.onclick=e=>{if(checked)return;const r=svg.getBoundingClientRect(),z=scale(spec(),r.width);tap={i:z.index(e.clientX-r.left),y:z.price(e.clientY-r.top)};draw(svg,spec());go.disabled=false};
  }
  if(s.slide)$('per').oninput=e=>{v=+e.target.value;$('pv').textContent=v;draw(svg,cur.spec())};
  const os=[...app.querySelectorAll('.opt')];
  os.forEach(b=>b.onclick=()=>{if(checked)return;sel=+b.dataset.i;os.forEach(x=>x.classList.toggle('sel',x==b));go.disabled=false});
  go.onclick=()=>{
    if(s.t=='learn'||checked){if(G.hearts<=0)return failed();G.step++;return G.step<lv.steps.length?lesson():done()}
    checked=true;
    if(s.t=='mcq'){ok=sel==s.a;os.forEach((x,i)=>{x.classList.remove('sel');if(i==s.a)x.classList.add('right');else if(i==sel)x.classList.add('wrong')})}
    else{ok=s.target.y?tap.y>=s.target.y[0]&&tap.y<=s.target.y[1]:s.target.x.some(i=>Math.abs(i-tap.i)<=s.target.tol);draw(svg,cur.spec())}
    if(ok)G.right++;else $('hc').textContent=--G.hearts;
    $('foot').className='foot pad '+(ok?'ok':'bad');$('fb').innerHTML=codi(ok?'':'sad')+`<div><h3>${ok?'Correct!':'Not quite.'}</h3><p>${s.why}</p></div>`;
    go.textContent='Continue';if(!ok)go.className='btn redb';
  };
}
function failed(){cur=null;view='end';app.innerHTML=`<div class="pad"><div class="wrap big"><div class="trophy">${codi('sad')}</div><h2>Out of hearts</h2><p>Two answers missed. Go through it once more, it takes a couple of minutes.</p><div class="stack2"><button class="btn" id="re">Try again</button><button class="btn alt" id="hm">Back to path</button></div></div></div>`;$('re').onclick=()=>start(G.l);$('hm').onclick=home;scrollTo(0,0)}
function done(){
  cur=null;view='end';const lv=levels[G.l],q=lv.steps.filter(s=>s.t!='learn').length,first=!P.done.includes(lv.id),xp=first?20+G.right*10:5;
  P.dayXp=today()+xp;P.day=day();P.xp+=xp;if(P.last!=day()){P.streak=P.last==day(-1)?P.streak+1:1;P.last=day()}if(first)P.done.push(lv.id);save();
  const n=nextLevel(),cols=['#ff6f59','#ffc83d','#22c58b','#4fc3ff','#ff8a3d'];
  app.innerHTML='<div class="conf" aria-hidden="true">'+Array.from({length:40},(_,i)=>`<i style="left:${(i*23)%100}%;background:${cols[i%5]};animation-duration:${1.8+(i%7)*.25}s;animation-delay:${(i%9)*.08}s"></i>`).join('')+`</div><div class="pad"><div class="wrap big">${trophy()}<h2>${n<0&&first?'You reached the ATH!':'Level complete!'}</h2><p>${lv.sum}</p><div class="sg"><div class="st" style="background:var(--gold)"><small>XP earned</small><div><b>${I.bolt}${xp}</b></div></div><div class="st" style="background:var(--mint)"><small>Correct</small><div><b>${G.right}/${q}</b></div></div><div class="st" style="background:#ff8a3d"><small>Day streak</small><div><b>${I.flame}${P.streak}</b></div></div></div><div class="stack2">${n<0?'':`<button class="btn" id="nx">Next: ${levels[n].name}</button>`}<a class="btn alt" href="https://www.amazon.com/s?k=%22The+Trading+Codex%22&i=digital-text" target="_blank" rel="noopener">Go deeper with the books</a><button class="btn alt" id="hm">Back to path</button></div></div></div>`;
  if(n>=0)$('nx').onclick=()=>start(n);$('hm').onclick=home;scrollTo(0,0);
}
const msgs={NO_WALLET:'No Solana wallet was found on this device. Open the app on your Seeker.',PREVIEW:'This is the preview. The Seeker wallet connects in the installed app.'};
function profile(){
  cur=null;view='profile';
  app.innerHTML=`<main class="pad" style="padding-top:calc(env(safe-area-inset-top,0px) + 24px);padding-bottom:110px"><div class="wrap"><h1>Your profile</h1><div class="sg"><div class="st" style="background:var(--gold)"><small>Total XP</small><div><b>${P.xp}</b></div></div><div class="st" style="background:var(--mint)"><small>Levels</small><div><b>${P.done.length}/${levels.length}</b></div></div><div class="st" style="background:#ff8a3d"><small>Day streak</small><div><b>${streak()}</b></div></div></div>`+
  `<section class="panel"><h2>Seeker wallet</h2>${addr?'<p class="addr" id="ad"></p><button class="btn alt" id="wd">Disconnect</button>':`<p>Optional. When you tap Connect, your wallet shows our bull icon and <b>app.cryptoagora.gr</b>. That is this app, Trading Codex Academy.</p><p>The app only sees your public address. It never asks you to sign or send anything.</p><button class="btn" id="wc"${busy?' disabled':''}>${busy?'Waiting for your wallet…':'Connect wallet'}</button>`}<p class="err" id="we" role="status"></p></section>`+
  `<section class="panel"><h2>The books</h2><p>The Trading Codex series covers each of these topics in full.</p><a class="btn alt" href="https://www.amazon.com/s?k=%22The+Trading+Codex%22&i=digital-text" target="_blank" rel="noopener">See them on Amazon</a></section>`+
  `<p class="fine">For education only, not financial advice. All charts are simulated. Trading can lose you all the money you put in. Your progress is stored on this device.</p><p class="fine">${LEGAL}</p><div id="rs"><button class="linkish" id="r1">Reset progress</button></div></div></main>`+tabs(1);
  bindTabs();if(addr)$('ad').textContent=addr;$('we').textContent=werr;
  if($('wc'))$('wc').onclick=async()=>{busy=true;werr='';profile();try{addr=await wallet.connect();if(!addr)werr='The wallet did not share an address. Try again.'}catch(e){werr=msgs[e?.message]||'The wallet did not connect. Nothing was signed or sent. Try again.'}busy=false;if(view=='profile')profile()};
  if($('wd'))$('wd').onclick=async()=>{try{await wallet.disconnect();addr=null;werr=''}catch{werr='Could not disconnect. Try again.'}if(view=='profile')profile()};
  $('r1').onclick=()=>{$('rs').innerHTML='<p>Delete your XP, streak and levels from this device?</p><button class="btn redb" id="r2">Yes, delete them</button>';$('r2').onclick=()=>{P=fresh();save();profile()}};
  scrollTo(0,0);
}
home();
wallet.connect(true).then(a=>{if(a){addr=a;if(view=='profile')profile()}}).catch(()=>{});
