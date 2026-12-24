// Simulated practice charts. Waypoints are the exact swing points, so the lessons can be tested.
export function rng(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function series(way,noise,seed){
  const r=rng(seed),n=way.at(-1)[0]+1,c=[];
  for(let k=0;k<way.length-1;k++){const[a,p]=way[k],[b,q]=way[k+1],lo=Math.min(p,q),hi=Math.max(p,q);
    for(let i=a;i<b;i++){const f=(i-a)/(b-a);c[i]=i==a?p:Math.min(hi-.15,Math.max(lo+.15,p+(q-p)*f+(r()-.5)*noise))}}
  c[n-1]=way.at(-1)[1];
  const o=c.map((v,i)=>i?c[i-1]:v),h=c.map((v,i)=>Math.max(v,o[i])+r()*noise*.25),l=c.map((v,i)=>Math.min(v,o[i])-r()*noise*.25);
  return{n,o,h,l,c};
}
export const sma=(c,p)=>c.map((_,i)=>i<p-1?null:c.slice(i-p+1,i+1).reduce((a,b)=>a+b,0)/p);
export function rsi(c,p=14){const out=c.map(()=>null);let g=0,l=0;
  for(let i=1;i<c.length;i++){const d=c[i]-c[i-1],u=Math.max(d,0),w=Math.max(-d,0);
    if(i<=p){g+=u/p;l+=w/p}else{g=(g*(p-1)+u)/p;l=(l*(p-1)+w)/p}
    if(i>=p)out[i]=l==0?100:100-100/(1+g/l)}
  return out}
export const trend=series([[0,128],[14,116],[20,119],[45,98],[52,104],[57,101],[75,122],[82,118],[99,142]],2.2,11);
export const F=sma(trend.c,10),S=sma(trend.c,30);
export const crosses=[];for(let i=30;i<trend.n;i++)if(F[i-1]<=S[i-1]&&F[i]>S[i])crosses.push(i);
export const range=series([[0,110],[10,100],[22,120],[34,100.4],[46,119.6],[58,100.2],[72,133],[84,120.4],[99,140]],2.4,5);
export const osc=series([[0,120],[8,123],[26,98],[34,104],[50,130],[60,121],[74,128],[80,125],[96,132.5],[99,130]],1.6,9);
export const R=rsi(osc.c);
export const oversold=R.map((v,i)=>v!=null&&v<30?i:-1).filter(i=>i>=0);
export const fib=series([[0,104],[8,100],[40,140],[62,115.2],[99,150]],2.6,21);
export const lev=k=>140-40*k;
export const wave=series([[0,104],[6,100],[17,112],[27,105],[50,133],[63,122],[80,142],[87,130],[92,136],[99,124]],1.8,3);
export const wl=[[17,'1'],[27,'2'],[50,'3'],[63,'4'],[80,'5']],abc=[[87,'A'],[92,'B'],[99,'C']];
export const stop=series([[0,112],[12,100.3],[26,116],[42,100],[58,114],[74,100.4],[80,104]],2.2,14);
// Unit 2: hand built candles [open, high, low, close] and patterns with exact swing points.
export const candles=a=>({n:a.length,o:a.map(x=>x[0]),h:a.map(x=>x[1]),l:a.map(x=>x[2]),c:a.map(x=>x[3])});
export const isHammer=(s,i)=>{const b=Math.abs(s.c[i]-s.o[i]),lo=Math.min(s.o[i],s.c[i])-s.l[i],up=s.h[i]-Math.max(s.o[i],s.c[i]);return b>0&&lo>=2*b&&up<=b*.6};
export const engulfs=(s,i)=>i>0&&s.c[i-1]<s.o[i-1]&&s.c[i]>s.o[i]&&s.o[i]<=s.c[i-1]&&s.c[i]>s.o[i-1];
export const one=candles([[104,120,98,114]]);
export const wicks=candles([[100,103.5,99,103],[103,107,102,106],[106,110,105,109],[109,122,108.4,110.5],[110.5,111,105.5,106.5],[106.5,107.5,102,103],[103,104,99.5,100.5]]);
export const hammer=candles([[130,131,126,127],[127,128,122.5,123.5],[123.5,125.5,122.5,124.5],[124.5,125,119,120],[120,121,115.5,116.5],[116.5,117,112,113],[113,114.6,103,114.2],[114.2,118.5,113.5,118],[118,121,117,120],[120,121,118,119],[119,124,118.5,123.5]]);
export const engulf=candles([[130,131,126,127],[127,128,123,124],[124,126,123.5,125.2],[125.2,126,120,121],[121,122,117,118],[118,119.6,117.4,119],[119,119.8,114,115],[115,116,111.5,112.5],[112.5,119,111.8,118],[118,121.5,117,121],[121,122.5,120.4,121.9],[121.9,125,121,124.5]]);
export const asc=series([[0,96],[10,120],[20,102],[32,120],[42,108],[54,120],[62,113.5],[70,119.6],[74,127],[78,124],[89,138]],1.8,31);
export const sym=series([[0,92],[10,128],[22,100],[34,122],[46,105],[56,117],[64,109],[71,113.6],[89,134]],1.8,8);
export const flag=series([[0,99],[14,102],[34,130],[40,124.5],[46,127.5],[52,121.5],[58,124.5],[63,119],[89,151]],1.5,17);
export const dtop=series([[0,92],[22,120],[34,108],[48,119.6],[62,108.4],[66,110.5],[89,94]],1.8,23);
export const dbot=series([[0,130],[22,100],[34,112],[48,100.5],[62,111.6],[66,109.5],[89,128]],1.8,29);
export const hs=series([[0,92],[16,116],[26,106],[42,128],[56,106.4],[68,116.5],[78,106.8],[81,108.5],[95,92]],1.8,37);
export const ihs=series([[0,132],[16,108],[26,118],[42,96],[56,117.6],[68,107.5],[78,117.2],[81,115.5],[95,132]],1.8,41);
export const firstAbove=(s,from,p)=>{for(let i=from;i<s.n;i++)if(s.c[i]>p)return i;return-1};
export const PAD=10,HT=230;
export function scale(sp,w){const s=sp.s,b=sp.rsi?146:HT-PAD;let lo=sp.lo??Math.min(...s.l),hi=sp.hi??Math.max(...s.h);if(sp.labels){hi+=(hi-lo)*.12;lo-=(hi-lo)*.12}
  return{X:i=>PAD+(i+.5)*(w-2*PAD)/sp.n,Y:y=>PAD+(hi-y)*(b-PAD)/(hi-lo),price:py=>hi-(py-PAD)*(hi-lo)/(b-PAD),index:px=>Math.max(0,Math.min(sp.n-1,Math.floor((px-PAD)/(w-2*PAD)*sp.n)))}}
export function draw(svg,sp,anim){
  const w=svg.clientWidth||320,{X,Y}=scale(sp,w),s=sp.s,f=v=>v.toFixed(1);
  const path=(a,y)=>a.map((v,i)=>v==null?'':(i==0||a[i-1]==null?'M':'L')+f(X(i))+','+f(y(v))).join('');
  svg.setAttribute('viewBox',`0 0 ${w} ${HT}`);let q='';
  for(const z of sp.zones||[])q+=`<rect x="0" width="${w}" y="${f(Y(z[1]))}" height="${f(Y(z[0])-Y(z[1]))}" fill="${z[2]}" opacity=".18"/>`;
  for(const g of sp.hl||[])q+=`<line x1="0" x2="${w}" y1="${f(Y(g[0]))}" y2="${f(Y(g[0]))}" stroke="${g[2]||'var(--ma2)'}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  if(s){const cw=Math.min(38,Math.max(1.4,(w-20)/sp.n*.62));for(let i=0;i<sp.n;i++){const k=s.c[i]>=s.o[i]?'var(--up)':'var(--dn)';q+=`<path d="M${f(X(i))},${f(Y(s.h[i]))}V${f(Y(s.l[i]))}" stroke="${k}"/><rect x="${f(X(i)-cw/2)}" y="${f(Y(Math.max(s.o[i],s.c[i])))}" width="${f(cw)}" height="${f(Math.max(1,Math.abs(Y(s.o[i])-Y(s.c[i]))))}" fill="${k}"/>`}}
  for(const [a,p,b,r,k] of sp.segs||[])q+=`<line x1="${f(X(a))}" y1="${f(Y(p))}" x2="${f(X(b))}" y2="${f(Y(r))}" stroke="${k||'var(--ma2)'}" stroke-width="3" stroke-linecap="round"/>`;
  for(const g of sp.hl||[])if(g[1])q+=`<text x="4" y="${f(Y(g[0])-4)}" font-size="13" font-weight="800" fill="var(--ink)" stroke="var(--card)" stroke-width="3" paint-order="stroke">${g[1]}</text>`;
  for(const m of sp.lines||[])q+=`<path class="${anim?'draw':''}" d="${path(m[0],Y)}" fill="none" stroke="${m[1]}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(sp.rsi){const y=v=>222-(v/100)*66;q+=`<rect x="0" width="${w}" y="${y(70)}" height="${y(30)-y(70)}" fill="var(--ma2)" opacity=".1"/>`;
    for(const v of[30,70])q+=`<line x1="0" x2="${w}" y1="${y(v)}" y2="${y(v)}" stroke="var(--mute)" stroke-dasharray="4 4"/><text x="4" y="${y(v)+(v==30?13:-3)}" font-size="13" font-weight="800" fill="var(--ink)">${v}</text>`;
    q+=`<path d="${path(sp.rsi,y)}" fill="none" stroke="var(--ma2)" stroke-width="2.5"/>`;
    for(const [a,b] of sp.div||[])q+=`<path d="M${X(a)},${Y(s.h[a])-5}L${X(b)},${Y(s.h[b])-5}M${X(a)},${y(sp.rsi[a])-4}L${X(b)},${y(sp.rsi[b])-4}" stroke="var(--coral)" stroke-width="3"/>`}
  for(const [i,t,an] of sp.labels||[]){const top=s.c[i]>=s.c[Math.max(0,i-3)];q+=`<text x="${f(Math.min(X(i),w-8))}" y="${f(top?Y(s.h[i])-6:Y(s.l[i])+17)}" text-anchor="${an||'middle'}" font-size="17" font-weight="800" fill="var(--ink)">${t}</text>`}
  for(const m of sp.marks||[]){if(m.y!=null&&m.i==null)q+=`<line x1="0" x2="${w}" y1="${f(Y(m.y))}" y2="${f(Y(m.y))}" stroke="${m.c}" stroke-width="4"/>`;
    else q+=`<circle cx="${f(X(m.i))}" cy="${f(Y(s.c[m.i]))}" r="13" fill="${m.c}" fill-opacity=".2" stroke="${m.c}" stroke-width="3"/>`}
  svg.innerHTML=q;
}
