/* icons */
export const I={
flame:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 01-12 0c0-3 2-5 3-6 0 2 1 3 2 3-1-4 0-7 1-9z" fill="#ff8a3d"/><path d="M12 13c1 2 3 3 3 5a3 3 0 01-6 0c0-1 1-2 2-3 0 1 .5 1.5 1 1.5-.3-1.5-.3-2.5 0-3.5z" fill="#ffd25a"/></svg>',
gem:'<svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#4fc3ff"/><path d="M2 9h20L12 21z" fill="#1f8fe0"/><path d="M8 3l-2 6h12l-2-6" fill="#9be1ff"/></svg>',
bolt:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#ffc83d"/></svg>',
heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z" fill="#ff5a5f"/><ellipse cx="8.5" cy="8.5" rx="1.8" ry="1.2" fill="#fff" opacity=".6"/></svg>',
x:'<svg viewBox="0 0 24 24" width="26" height="26"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
lock:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0110 0v3h1a1 1 0 011 1v10a1 1 0 01-1 1H6a1 1 0 01-1-1V11a1 1 0 011-1zm2 0h6V7a3 3 0 00-6 0z"/></svg>',
ma:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M2 17c4 0 5-9 10-9s6 6 10 4"/></svg>',
star:'<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.3 4.7L18.4 22 12 18l-6.4 4 1.7-7.7L2 9.6 9 9z" fill="currentColor"/></svg>',
chest:'<svg viewBox="0 0 80 72" width="78" height="72"><rect x="8" y="30" width="64" height="36" rx="6" fill="#b86b2a"/><rect x="8" y="30" width="64" height="10" fill="#9a5520"/><path d="M8 32 Q8 12 40 12 Q72 12 72 32z" fill="#d9883a"/><rect x="36" y="12" width="8" height="54" fill="#ffc83d"/><rect x="33" y="32" width="14" height="14" rx="3" fill="#ffe08a" stroke="#c99a1d" stroke-width="2"/></svg>',
learn:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/></svg>',
drill:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 4v16M17 4v16"/><rect x="4" y="8" width="6" height="7" rx="1" fill="currentColor"/><rect x="14" y="6" width="6" height="9" rx="1"/></svg>',
league:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h12v4a6 6 0 01-12 0zM4 4h2v3a3 3 0 01-2-3zM20 4h-2v3a3 3 0 002-3zM10 14h4v4h3v3H7v-3h3z"/></svg>',
me:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3 21a9 9 0 0118 0z"/></svg>'
};
export const ico={MA:I.ma,SR:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 6h18M3 18h18"/><path d="M5 15l4-6 4 5 5-7" stroke-width="2.4"/></svg>',RSI:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 17a9 9 0 0118 0"/><path d="M12 17l5-6"/></svg>',FIB:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 12a2 2 0 012 2 4 4 0 01-4 4 6 6 0 01-6-6 8 8 0 018-8 10 10 0 0110 10"/></svg>',EW:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18l5-8 3 4 5-10 3 6 4-3"/></svg>',RISK:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/></svg>'};

/* mascot: Codi the bull (original) */
export function codi(mood){
  const mouth=mood=='sad'?'<path d="M50 88 Q60 80 70 88" stroke="#0f2520" stroke-width="3.5" fill="none" stroke-linecap="round"/>':'<path d="M48 84 Q60 96 72 84" stroke="#0f2520" stroke-width="3.5" fill="#ff8f7f" stroke-linecap="round"/>';
  return '<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="112" rx="34" ry="6" fill="#000" opacity=".15"/>'+
  '<path d="M26 40 Q8 30 10 12 Q22 26 36 30z" fill="#fff4d6"/><path d="M94 40 Q112 30 110 12 Q98 26 84 30z" fill="#fff4d6"/>'+
  '<path d="M18 46 Q4 44 6 56 Q16 60 26 54z" fill="#1aa874"/><path d="M102 46 Q116 44 114 56 Q104 60 94 54z" fill="#1aa874"/>'+
  '<ellipse cx="60" cy="62" rx="40" ry="42" fill="#22c58b"/><path d="M28 48 Q34 26 60 22 Q46 34 44 60z" fill="#5ee0ad" opacity=".55"/>'+
  '<ellipse cx="60" cy="84" rx="28" ry="20" fill="#b9f2d8"/><ellipse cx="50" cy="80" rx="3.5" ry="4.5" fill="#0f2520"/><ellipse cx="70" cy="80" rx="3.5" ry="4.5" fill="#0f2520"/>'+
  '<circle cx="45" cy="54" r="9" fill="#fff"/><circle cx="75" cy="54" r="9" fill="#fff"/><circle cx="47" cy="55" r="5" fill="#0f2520"/><circle cx="77" cy="55" r="5" fill="#0f2520"/><circle cx="49" cy="53" r="1.8" fill="#fff"/><circle cx="79" cy="53" r="1.8" fill="#fff"/>'+
  mouth+'</svg>';
}
export const trophy=()=>'<svg class="trophy" viewBox="0 0 170 170" aria-hidden="true"><circle cx="85" cy="85" r="78" fill="var(--soft)"/>'+Array.from({length:12},(_,i)=>'<path d="M85 85 L'+(85+90*Math.cos(i*Math.PI/6))+' '+(85+90*Math.sin(i*Math.PI/6))+' L'+(85+90*Math.cos(i*Math.PI/6+.18))+' '+(85+90*Math.sin(i*Math.PI/6+.18))+'z" fill="#ffc83d" opacity=".18"/>').join('')+
  '<path d="M55 40h60v24a30 30 0 01-60 0z" fill="#ffc83d"/><path d="M55 40h18v24a30 30 0 0012 26 30 30 0 01-30-26z" fill="#ffe08a"/><path d="M55 46h-14a14 14 0 0016 22M115 46h14a14 14 0 01-16 22" stroke="#e0a91f" stroke-width="6" fill="none"/><rect x="77" y="92" width="16" height="22" fill="#e0a91f"/><rect x="58" y="114" width="54" height="16" rx="5" fill="#00463c"/><path d="M73 62l8 8 16-18" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
