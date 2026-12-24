// Facts the lessons and the daily drill rely on, checked against the data.
const assert=require('assert');(async()=>{const K=await import(process.cwd()+'/src/charts.js'),{levels,units}=await import(process.cwd()+'/src/levels.js'),D=await import(process.cwd()+'/src/drill.js');
const idx=(s,f)=>Array.from({length:s.n},(_,i)=>i).filter(i=>f(s,i));
assert.deepEqual(units.flatMap(u=>u.ids),levels.map(l=>l.id));
const fall=(s,i)=>s.c[i-1]<s.c[Math.max(0,i-4)];
assert.deepEqual(idx(K.hammer,K.isHammer),[6]);assert.deepEqual(idx(K.engulf,K.engulfs),[8]);assert(fall(K.hammer,6)&&fall(K.engulf,8));
const lw=s=>s.c.map((c,i)=>Math.min(c,s.o[i])-s.l[i]);assert.equal(lw(K.hammer).indexOf(Math.max(...lw(K.hammer))),6);
for(const s of [K.one,K.wicks,K.hammer,K.engulf])for(let i=0;i<s.n;i++){assert(s.h[i]>=Math.max(s.o[i],s.c[i])&&s.l[i]<=Math.min(s.o[i],s.c[i]));if(i)assert.equal(s.o[i],s.c[i-1])}
for(const l of levels)for(const st of l.steps){if(st.t=='mcq')assert(st.o.length==4&&new Set(st.o).size==4&&st.o[st.a]);if(st.t=='tap'&&st.target.x)assert(st.target.x.every(i=>i>=0&&i<st.chart().n),l.id)}
console.log('tri breakout',K.firstAbove(K.asc,55,120.4),'dbot',K.firstAbove(K.dbot,49,112),'flag break',K.flag.c.map((c,i)=>i>63&&c>131.2-(i-34)*5.5/26?i:0).find(Boolean),K.flag.c[69]);
assert(Math.max(...K.asc.c.slice(0,70))<=120.4&&Math.max(...K.dbot.c.slice(23,66))<=112&&Math.min(...K.dtop.c.slice(22,63))>=108);
let n=0;const count={};
for(let d=0;d<1500;d++){const m=D.makers(d*7919+13);for(const l of levels){const q=m[l.id]();n++;count[l.id]=(count[l.id]||0)+1;
 if(q.t=='mcq'){assert(q.o.length==4&&new Set(q.o).size==4&&q.a>=0,l.id+JSON.stringify(q.o));assert(!q.o.some(o=>/NaN|undefined/.test(o)))}
 else{const c=q.chart();assert(q.target.x.length&&q.target.x.every(i=>i>=0&&i<c.n));if(l.id=='rev'){const e=/engulf/.test(q.q);assert.deepEqual(idx(c.s,e?K.engulfs:K.isHammer),q.target.x,'rev '+d+e)}
  if(l.id=='sr')assert(q.target.x.every(i=>c.s.c[i]<=Math.min(...c.s.c)+.5));}
 if(l.id=='risk'){const[a,r,s]=q.q.replace(/,/g,'').match(/\d+(?:\.\d+)?/g).map(Number);assert.equal(+q.o[q.a].replace(/,/g,'')*s/100,a*r/100)}
 if(l.id=='fib'){const[a,b,k]=q.q.match(/\d+(?:\.\d+)?/g).map(Number);assert(Math.abs(+q.o[q.a].replace(/,/g,'')-(b-(b-a)*k))<.051)}
 if(l.id=='candle'){const[o,h,w,c]=q.q.match(/\d+/g).map(Number);assert.equal(+q.o[q.a],/upper/.test(q.q)?h-Math.max(o,c):Math.min(o,c)-w)}}}
const a=D.drill('2026-12-24',['ma','sr','rsi']),b=D.drill('2026-12-24',['ma','sr','rsi']);assert.equal(JSON.stringify(a.map(q=>q.q)),JSON.stringify(b.map(q=>q.q)));assert.equal(a.length,3);
const days=new Set;for(let i=0;i<60;i++)days.add(JSON.stringify(D.drill('d'+i,levels.map(l=>l.id)).map(q=>[q.q,q.o,q.target])));console.log('different drills in 60 days',days.size,'questions checked',n)})().catch(e=>{console.error(e);process.exit(1)});
