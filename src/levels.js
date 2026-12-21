import * as K from './charts.js';
const A='var(--coral)',B='var(--ma2)',G='var(--gold)';
const sp=(s,o={})=>({s,n:s.n,...o});
const L=(h,b,tip,chart,leg=[],slide)=>({t:'learn',h,b,tip,chart,leg,slide});
const Q=(q,o,a,why)=>({t:'mcq',q,o,a,why});
const T=(q,chart,target,why,leg=[])=>({t:'tap',q,chart,target,why,leg});
const maLeg=[['Fast SMA 10',A],['Slow SMA 30',B]];
const rl=[['RSI 14, lower panel',B]];
const eq=r=>Array.from({length:21},(_,i)=>1000*(1-r/100)**i);
export const levels=[
{id:'ma',ico:'MA',name:'Moving Averages',sum:'You can read trend direction and spot a golden cross.',steps:[
 L('A moving average smooths the noise','Each point on the line is the average of the last closes. Drag the slider and watch it change.','Longer period: smoother line, slower signal.',v=>sp(K.trend,{lines:[[K.sma(K.trend.c,v),A]]}),[['Moving average',A]],{label:'Period',min:5,max:50,v:20}),
 Q('Price is holding above a rising 50 period average. What does that usually suggest?',['A downtrend is starting','An uptrend is in control','Nothing at all','A rally is guaranteed'],1,'Price above a rising average is the classic picture of an uptrend. It is a tendency, never a promise.'),
 L('The golden cross','When a fast average crosses above a slow one, recent prices are beating older ones. The opposite is called a death cross.','It confirms a turn late. In a sideways market it gives many false signals.',()=>sp(K.trend,{lines:[[K.S,B],[K.F,A]]}),maLeg),
 T('Tap where the fast average crosses above the slow one',()=>sp(K.trend,{lines:[[K.S,B],[K.F,A]]}),{x:K.crosses,tol:5},'The golden cross is where the coral line climbs from below the blue line to above it.',maLeg),
 Q('Which one reacts faster to a sudden price move?',['SMA 200','They react the same','SMA 10','Neither reacts'],2,'With fewer closes in the average, each new one weighs more, so the short average turns first.')]},
{id:'sr',ico:'SR',name:'Support & Resistance',sum:'You can mark a zone and recognise a retest.',steps:[
 L('Floors and ceilings','Support is an area where buyers stepped in before. Resistance is an area where sellers did. Here price turns near 100 and near 120.','Draw zones, not hairlines. Price rarely turns on the exact same number.',()=>sp(K.range,{zones:[[98.5,101.5,'var(--up)'],[118.5,121.5,'var(--dn)']],hl:[[120,'Resistance'],[100,'Support','var(--up)']]})),
 Q('Price dropped to the same area three times and bounced each time. What is that area?',['Resistance','A golden cross','Support','A guaranteed entry'],2,'Repeated bounces from below mark support. It can still break on the next test.'),
 L('When a ceiling becomes a floor','After price breaks above resistance, it often comes back to test the old level from above. If buyers defend it, the old resistance now acts as support.','A break that falls straight back inside the range is called a false breakout.',()=>sp(K.range,{hl:[[120,'Old resistance']]})),
 T('Tap the retest: price returns to the broken level from above',()=>sp(K.range,{hl:[[120,'Old resistance']]}),{x:[84],tol:5},'The retest is the low after the breakout, where price comes back down to 120 and holds.'),
 Q('What is the best way to draw support?',['One exact price','A zone around several lows','A line through random candles','Wherever you bought'],1,'Several reactions in one area carry more weight than any single exact price.')]},
{id:'rsi',ico:'RSI',name:'RSI & Momentum',sum:'You can read RSI extremes and a bearish divergence.',steps:[
 L('RSI measures momentum','RSI runs from 0 to 100 and compares the size of recent gains with recent losses. Above 70 is called overbought, below 30 oversold.','Overbought does not mean sell. It means the move has been strong.',()=>sp(K.osc,{rsi:K.R}),rl),
 Q('RSI is above 70 in a strong uptrend. What do you actually know?',['Price must fall now','Momentum has been strong','The trend is over','RSI is broken'],1,'In strong trends RSI can stay above 70 for a long time. On its own it is not a reason to sell.'),
 T('Tap a moment when RSI is oversold, below 30',()=>sp(K.osc,{rsi:K.R}),{x:K.oversold,tol:2},'Oversold is where the blue RSI line in the lower panel dips under the 30 line.',rl),
 L('Bearish divergence','Price makes a higher high but RSI makes a lower high. The second push had less momentum behind it.','Divergence is a warning. Price can keep rising long after it appears.',()=>sp(K.osc,{rsi:K.R,div:[[50,96]]}),rl),
 Q('Which picture is a bearish divergence?',['Higher high in price, lower high in RSI','Higher high in both','Lower low in both','Lower high in price, flat RSI'],0,'Price and momentum disagree at the highs: price goes further, RSI does not.')]},
{id:'fib',ico:'FIB',name:'Fibonacci',sum:'You can measure a pullback with Fibonacci levels.',steps:[
 L('Measuring a pullback','Take a move from low to high. Retracement levels show how much of it price has given back. The common ones are 0.382, 0.5 and 0.618.','You need a clear swing low and swing high first.',()=>sp(K.fib,{hl:[[140,'0'],[K.lev(.382),'0.382'],[K.lev(.5),'0.5'],[K.lev(.618),'0.618',A],[100,'1']]})),
 Q('A coin rises from 100 to 200. Where is the 0.618 retracement?',['161.8','138.2','150','61.8'],1,'The move is 100. Giving back 61.8 of it from the top leaves 200 minus 61.8, which is 138.2.'),
 L('The golden pocket','Many traders watch the area between 0.618 and 0.65. It is popular because a lot of people look at it, not because price has to obey it.','It counts for more when it lines up with support.',()=>sp(K.fib,{zones:[[K.lev(.65),K.lev(.618),G]],hl:[[K.lev(.618),'Golden pocket',G]]})),
 T('Tap where the pullback reaches the golden pocket',()=>sp(K.fib,{hl:[[140,'0'],[K.lev(.618),'0.618',A],[100,'1']]}),{x:[62],tol:4},'The pullback ends at the low that touches the 0.618 line, before the next rise.'),
 Q('Which common level is not a true Fibonacci ratio?',['0.382','0.618','0.236','0.5'],3,'0.5 is simply half of the move. Traders added it because halfway pullbacks are common.')]},
{id:'ew',ico:'EW',name:'Elliott Waves',sum:'You know the five wave structure and its three rules.',steps:[
 L('Five waves up, three waves back','Elliott described trends as five waves in the direction of the trend, then an A B C correction.','Two good analysts can count the same chart differently. Treat a count as a scenario.',()=>sp(K.wave,{labels:[...K.wl,...K.abc]})),
 Q('Which rule can never be broken in a standard impulse?',['Wave 5 is the longest','Wave 2 never goes below the start of wave 1','Wave 4 is always short','Wave 1 is the longest'],1,'In an upward impulse, a drop below the start of wave 1 means the count is wrong.'),
 L('The other two rules','Wave 3 is never the shortest of waves 1, 3 and 5. Wave 4 does not enter the price area of wave 1 in a standard impulse.','These rules tell you when to drop a count. That is their real value.',()=>sp(K.wave,{labels:K.wl,hl:[[112,'']]}),[['Dashed line: top of wave 1',B]]),
 T('Tap the top of wave 3',()=>sp(K.wave),{x:[50],tol:4},'Wave 3 is the second push up. Here it is also the longest of the three rising waves.'),
 Q('Price breaks a rule of your wave count. What do you do?',['Ignore the rule','Double the position','Drop the count and look again','Wait for it to be right'],2,'A broken rule means that count is invalid. Knowing where you are wrong is the point.')]},
{id:'risk',ico:'RISK',name:'Risk Management',sum:'You can size a position and place a logical stop.',steps:[
 L('Survive the losing streak','This is a 1,000 dollar account after 20 losing trades in a row. Drag the slider to change how much you risk on each one.','Losing half your account needs a 100% gain to get back.',v=>({n:21,lo:0,hi:1000,hl:[[500,'500']],lines:[[eq(v),A]]}),[['Account balance',A]],{label:'Risk per trade, %',min:1,max:20,v:2}),
 Q('Account 1,000. You risk 1%. Your stop is 5% away from entry. How big is the position?',['50','1,000','200','10'],2,'You risk 10 dollars. A 5% move against a 200 dollar position is exactly 10. Fees and slippage come on top.'),
 T('You buy the bounce from support at 100. Tap a logical area for the stop',()=>sp(K.stop,{lo:90,hl:[[100,'Support','var(--up)']]}),{y:[93,99.3]},'A stop belongs just below support. If price gets there, the idea was wrong. Inside the range, normal noise can hit it.'),
 L('Reward compared with risk','If you risk 1 to make 2, you break even by winning about one trade in three, before fees. If you risk 1 to make 1, you need one in two.','A high win rate means little if the losses are bigger than the wins.',()=>sp(K.stop,{lo:90,hi:121,zones:[[98,102,'var(--dn)'],[102,110,'var(--up)']],hl:[[110,'Target'],[102,'Entry','var(--ink)'],[98,'Stop','var(--dn)']]})),
 Q('You risk 1 to make 3. What win rate breaks even, before fees?',['25%','50%','75%','33%'],0,'One win of 3 pays for three losses of 1. That is one win in four trades.')]}
];
