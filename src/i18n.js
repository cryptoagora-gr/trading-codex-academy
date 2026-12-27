// English is the source text and the key. Greek lives in el.js.
import {EL} from './el.js';
const KEY='tca.lang';
let lang='en';
export const getLang=()=>lang;
export function setLang(l,store){lang=l=='el'?'el':'en';if(typeof document!='undefined')document.documentElement.lang=lang;if(store)try{localStorage.setItem(KEY,lang)}catch{}}
export function initLang(){let s=null;try{s=localStorage.getItem(KEY)}catch{}setLang(s||(/^el\b/i.test(navigator.language||'')?'el':'en'))}
export const t=(s,v)=>{let o=lang=='el'&&EL[s]||s;if(v)for(const k in v)o=o.replaceAll('{'+k+'}',v[k]);return o};
// Greek and English swap the thousands comma and the decimal point, so Greek shows no thousands mark at all.
export const num=v=>(Math.round(v*10)/10).toLocaleString('en-US',{useGrouping:lang!='el'});
