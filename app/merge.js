/* Gabungin dua salinan progres. Tiap unit punya t sendiri (kapan terakhir diubah): yang paling baru yang dipakai,
   tapi langkah yang pernah selesai di salinan mana pun tetap dihitung selesai. */
export const ok=x=>!!x&&typeof x=='object'&&!!x.units&&typeof x.units=='object';
const blank=u=>!u.done?.some(Boolean)&&!u.at&&!Object.keys(u.code||{}).length;
const time=(D,u)=>u.t??(blank(u)?0:D.t||0);          /* data lama belum punya t per unit */
export function merge(a,b){
 if(!ok(b))b={t:0,units:{},ui:{}};if(!ok(a))a={t:0,units:{},ui:{}};
 const wiped=Math.max(a.wiped||0,b.wiped||0),units={},live=(D,n)=>{const u=D.units[n];return u&&(time(D,u)>=wiped||!wiped)?u:null};
 for(const n of new Set([...Object.keys(a.units),...Object.keys(b.units)])){const x=live(a,n),y=live(b,n);if(!x&&!y)continue;
  const tx=x?time(a,x):-1,ty=y?time(b,y):-1,w=ty>tx?y:x,o=w==x?y:x;
  units[n]={...w,done:w.done.map((d,i)=>d||!!o?.done[i]),t:Math.max(tx,ty)}}
 const nw=(b.t||0)>(a.t||0)?b:a;return{t:Math.max(a.t||0,b.t||0),units,ui:{...nw.ui},...(wiped?{wiped}:{})}}
/* kasih t baru cuma ke unit yang isinya berubah. balikin sidik isinya buat dibandingin nanti */
export function stamp(D,seen,now){const next={};
 for(const [n,u] of Object.entries(D.units)){const {t,...rest}=u,s=JSON.stringify(rest);if(now&&s!==seen[n]&&!(seen[n]===undefined&&blank(u)))u.t=now;next[n]=s}
 return next}
