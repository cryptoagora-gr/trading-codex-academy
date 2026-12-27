// Daily drill: three questions built from the date, only on topics the learner has finished.
import * as K from './charts.js';
import {t,num as fmt} from './i18n.js';
function hash(t){let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
const sp=(s,o={})=>({s,n:s.n,...o});
const NAMES=['Ascending triangle','Bull flag','Double top','Double bottom','Head and shoulders'];
export function makers(seed){
  const r=K.rng(seed),int=(a,b)=>a+Math.floor(r()*(b-a+1)),pick=a=>a[int(0,a.length-1)],sd=()=>int(1,1e6),j=(v,d)=>v+(r()-.5)*2*d;
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=int(0,i);[a[i],a[k]]=[a[k],a[i]]}return a};
  const mcq=(q,right,wrong,why,extra={})=>{const o=shuffle([right,...wrong]);return{t:'mcq',q:t(q,extra.v),o:o.map(x=>t(x)),a:o.indexOf(right),why:t(why,extra.v),chart:extra.chart}};
  const tap=(q,s,x,tol,why,o={},leg=[],v)=>({t:'tap',q:t(q,v),chart:()=>sp(s,o),target:{x,tol},why:t(why,v),leg});
  const name=(n,s,why)=>mcq('Which pattern is this?',n,shuffle(NAMES.filter(x=>x!=n)).slice(0,3),why,{chart:()=>sp(s)});
  return{
    ma(){for(;;){const a=int(120,140),lo=int(92,104),m=int(40,52),s=K.series([[0,a],[m,lo],[m+int(24,30),lo+int(16,24)],[m+36,lo+int(12,15)],[99,a+int(4,14)]],2.2,sd()),F=K.sma(s.c,10),S=K.sma(s.c,30),x=[];
      for(let i=30;i<s.n;i++)if(F[i-1]<=S[i-1]&&F[i]>S[i])x.push(i);
      if(x.length==1&&x[0]<92)return tap('Tap the golden cross',s,x,5,'It is where the fast coral line crosses from below the slow blue line to above it.',{lines:[[S,'var(--ma2)'],[F,'var(--coral)']]},[['Fast SMA 10','var(--coral)'],['Slow SMA 30','var(--ma2)']])}},
    sr(){const L=int(80,140),x=[int(12,18),int(38,44),int(64,70)],s=K.series([[0,L+int(10,14)],[x[0],L],[x[0]+12,L+int(17,22)],[x[1],L+.4],[x[1]+13,L+int(15,20)],[x[2],L+.2],[89,L+int(12,22)]],2.2,sd());
      return tap('Tap any low that touches support',s,x,4,'Price turned up near {L} three times. That shared area is the support zone.',{},[],{L})},
    rsi(){const up=r()<.5;for(;;){const b=int(100,120),k=up?1:-1,s=K.series([[0,b],[12,b-k*3],[24,b+k*2],[int(42,48),b+k*int(26,34)],[62,b+k*int(14,18)],[76,b+k*int(20,24)],[89,b+k*12]],1.8,sd()),R=K.rsi(s.c),x=R.map((v,i)=>v!=null&&(up?v>70:v<30)?i:-1).filter(i=>i>=0);
      if(x.length>=5&&x.length<35)return tap(up?'Tap a moment when RSI is overbought, above 70':'Tap a moment when RSI is oversold, below 30',s,x,2,up?'Overbought is where the blue line in the lower panel rises above the 70 line.':'Oversold is where the blue line in the lower panel drops below the 30 line.',{rsi:R},[['RSI 14, lower panel','var(--ma2)']])}},
    fib(){const lo=pick([40,50,100,200,300,400]),mv=pick([20,50,100,200]),hi=lo+mv,k=pick([.382,.5,.618]),v=x=>fmt(hi-mv*x);
      return mcq('Price rises from {lo} to {hi}. Where is the {k} retracement?',v(k),[.236,.382,.5,.618].filter(x=>x!=k).map(v),'The move is {mv}. Take {k} of it, which is {d}, away from the top: {r}.',{v:{lo,hi,k,mv,d:fmt(mv*k),r:v(k)}})},
    ew(){const a=int(90,110),x=[6,int(16,19),int(26,29),int(48,53),int(62,65),int(78,82)],w1=int(10,13),y1=a+w1,y2=y1-w1*(.45+r()*.2),y3=y2+w1*(2+r()*.5),y4=y1+(y3-y1)*(.35+r()*.2),y5=y4+w1*(1.3+r()*.4),s=K.series([[0,a+4],[x[0],a],[x[1],y1],[x[2],y2],[x[3],y3],[x[4],y4],[x[5],y5],[92,y5-w1]],1.6,sd()),n=pick([1,3,5]);
      return tap('Tap the top of wave {n}',s,[x[n]],4,`Waves 1, 3 and 5 are the three pushes up. The top of wave ${n} is the ${n==1?'first':n==3?'second':'third'} of those peaks.`,{},[],{n})},
    risk(){const acc=pick([500,1000,2000,4000]),rk=pick([1,2]),st=pick([4,5,8,10]),m=acc*rk/100,p=m*100/st;
      return mcq('Account {acc}. You risk {rk}%. The stop is {st}% away. How big is the position?',fmt(p),[fmt(p*2),fmt(p/2),fmt(p*3)],'You risk {m}. A {st}% move on {p} is {m}. Fees and slippage come on top.',{v:{acc:fmt(acc),rk,st,m:fmt(m),p:fmt(p)}})},
    candle(){const o=int(100,140),b=int(4,9),g=r()<.5,c=g?o+b:o-b;let u=int(2,12),d=int(2,12);while(u==d||u==b)u=int(2,12);const top=r()<.5,w=top?u:d,h=Math.max(o,c)+u,l=Math.min(o,c)-d,bad=[...new Set([b,b+u+d,top?d:u,w+b,w+1,w+3])].filter(x=>x!=w).slice(0,3);
      return mcq(`Open {o}, high {h}, low {l}, close {c}. How long is the ${top?'upper':'lower'} wick?`,String(w),bad.map(String),top?'The upper wick runs from the top of the body, {a}, to the high, {b}. That is {w}.':'The lower wick runs from the bottom of the body, {a}, to the low, {b}. That is {w}.',{v:{o,h,l,c,w,a:top?Math.max(o,c):Math.min(o,c),b:top?h:l},chart:()=>sp(K.candles([[o,h,l,c]]),{lo:l-3,hi:h+3})})},
    rev(){const n=int(6,9),eng=r()<.5,a=[];let p=int(120,150);const add=(c,u=.6,d=.6)=>{a.push([p,Math.max(p,c)+u,Math.min(p,c)-d,c]);p=c};
      for(let i=0;i<n;i++)i%3==1&&i<n-1?add(p+j(1,.3)):add(p-j(3.4,.6));
      if(eng)add(a.at(-1)[0]+j(1.6,.4));else add(p+j(1.1,.2),.3,j(8,1.5));
      for(let i=0;i<4;i++)add(p+j(i==2?1:3,.3));
      return tap(eng?'Tap the bullish engulfing candle':'Tap the hammer',K.candles(a),[n],.5,eng?'Its green body covers the whole body of the red candle before it.':'Small body near the top, long lower wick, and it comes after a fall.')},
    tri(){const t=int(110,140),s=K.series([[0,t-int(20,26)],[10,t],[20,t-j(18,1)],[32,t],[42,t-j(12,1)],[54,t],[62,t-j(6,.6)],[70,t-.4],[79,t-2]],1.6,sd());return name('Ascending triangle',s,'The highs stop at one flat line while each low is higher than the one before.')},
    flag(){const b=int(90,120),h=int(26,34),t=b+h,s=K.series([[0,b-2],[12,b],[32,t],[38,t-h*.2],[44,t-h*.09],[50,t-h*.3],[56,t-h*.19],[61,t-h*.38],[69,t-h*.27]],1.4,sd());return name('Bull flag',s,'A sharp rise, then a small drift down between two parallel lines.')},
    dbl(){const t=int(110,140),h=int(11,15),k=r()<.5?1:-1,s=K.series([[0,t-k*h*2.3],[22,t],[34,t-k*h],[48,t-k*.4],[64,t-k*h*1.3],[69,t-k*h*1.15],[79,t-k*h*1.7]],1.6,sd());return k>0?name('Double top',s,'Two highs in the same area with a dip between them, and price then closes below that dip.'):name('Double bottom',s,'Two lows in the same area with a bounce between them, and price then closes above that bounce.')},
    hs(){const n=int(100,130),h=int(20,24),s=K.series([[0,n-14],[16,n+h*.45],[26,n],[42,n+h],[56,n+.4],[68,n+h*.46],[80,n-3],[89,n-9]],1.6,sd());return name('Head and shoulders',s,'Three peaks with the middle one highest, and price then closes below the lows between them.')}
  };
}
export const DRILL_MIN=3;
export function drill(date,done){
  const r=K.rng(hash('pick'+date)),ids=[...done],out=[];
  while(out.length<3&&ids.length)out.push(ids.splice(Math.floor(r()*ids.length),1)[0]);
  return out.map((id,i)=>makers(hash(date+id+i))[id]());
}
