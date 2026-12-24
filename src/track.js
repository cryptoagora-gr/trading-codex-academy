// Anonymous counts through GoatCounter: no cookies, no user ID, never the wallet address.
// GC is the site code, set at build time. Without it, or away from the live address, nothing is sent.
const CODE=__GC__,OFF='tca.stats';
export const hasStats=!!CODE;
export const statsOn=()=>{if(navigator.globalPrivacyControl)return false;try{return localStorage.getItem(OFF)!='off'}catch{return true}};
export const setStats=on=>{try{on?localStorage.removeItem(OFF):localStorage.setItem(OFF,'off')}catch{}};
export const track=name=>{if(!CODE||!['app.cryptoagora.gr','track.test'].includes(location.hostname)||!statsOn())return;try{new Image().src=`https://${CODE}.goatcounter.com/count?e=1&p=${encodeURIComponent(name)}&rnd=${Math.random().toString(36).slice(2,8)}`}catch{}};
