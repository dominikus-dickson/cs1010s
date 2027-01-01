/* Ngerapiin progres orang lain buat dashboard. Isinya ditulis dari perangkat mereka, jadi gak ada yang dipercaya mentah mentah. */
import {UNITS} from './units.js';
import {misses,hardest} from './salah.js';
export const CODED={4:'ubah',5:'benerin',6:'bikin'};          /* langkah yang kodenya disimpan */
const obj=x=>x&&typeof x=='object'?x:{};
export function person(name,D){D=obj(D);const all=obj(D.units),miss=misses(all);let now=null;
 const units=UNITS.map(u=>{const x=obj(all[u.n]),d=Array.isArray(x.done)?x.done:[],code=[];
  for(const [k,text] of Object.entries(obj(x.code))){const m=/^([456])-(\d+)$/.exec(k);if(!m||typeof text!='string'||!text.trim())continue;
   const q=u[CODED[m[1]]][m[2]];if(q&&text!==q.code)code.push({s:+m[1],v:+m[2],text})}
  const r={n:u.n,title:u.title,done:Array.from({length:8},(_,i)=>d[i]===true),at:Math.min(8,Math.max(0,Math.trunc(+x.at)||0)),t:+x.t||0,miss:miss.reduce((a,m)=>a+(m.unit==u.n?m.n:0),0),code:code.sort((a,b)=>a.s-b.s||a.v-b.v)};
  /* lagi di unit mana = unit yang paling baru diubah. kalau seri, yang terakhir dibuka */
  if((x.at||r.done.some(Boolean)||r.code.length)&&(!now||r.t>now.t||r.t==now.t&&obj(D.ui).unit===u.n))now=r;
  return r});
 return{name,units,now,hard:hardest(miss),t:+D.t||0,steps:units.reduce((s,u)=>s+u.done.filter(Boolean).length,0),total:UNITS.length*8,full:units.filter(u=>u.done.every(Boolean)).length}}
const BLN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
export function ago(t,now=Date.now()){if(!t)return'Belum pernah';const m=Math.floor((now-t)/6e4);if(m<1)return'Barusan';if(m<60)return m+' menit lalu';
 const a=new Date(t),b=new Date(now),day=Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
 return day<1?Math.floor(m/60)+' jam lalu':day==1?'Kemarin':day<7?day+' hari lalu':`${a.getDate()} ${BLN[a.getMonth()]} ${a.getFullYear()}`}
