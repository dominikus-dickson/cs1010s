/* Catatan kesalahan. Tiap unit punya miss: {'langkah-varian': {n, ok, t}}. n = berapa kali salah, ok = udah diulang dan langsung bener.
   Tebak gak dicatat, soalnya itu emang nebak sebelum diajarin. Isinya bisa datang dari perangkat orang lain, jadi dicek dulu. */
import {UNITS,ABOUT} from './units.js';
const KIND={2:'quiz',3:'susun',4:'ubah',5:'benerin',6:'bikin',7:'kertas'},obj=x=>x&&typeof x=='object'?x:{};
const find=(u,s,v)=>s==2?v?null:u.quiz:u[KIND[s]]?.[v];
/* catat satu kali cek. bener cuma dihitung kalau soalnya emang lagi diulang dari catatan */
export function note(unit,key,right,t=Date.now()){const m=unit.miss??={},x=m[key];
 if(right){if(x)m[key]={n:x.n,ok:true,t}}else m[key]={n:(x?.n||0)+1,ok:false,t}}
export function misses(units){const out=[];units=obj(units);
 UNITS.forEach((u,i)=>{for(const [k,x] of Object.entries(obj(obj(units[u.n]).miss))){const m=/^([2-7])-(\d{1,2})$/.exec(k),q=m&&find(u,+m[1],+m[2]),n=Math.trunc(+x?.n);if(!q||!(n>0))continue;
  out.push({i,unit:u.n,title:u.title,s:+m[1],v:+m[2],key:k,n:Math.min(n,999),ok:x.ok===true,t:+x.t||0,text:+m[1]==2?q.q:q.task?.[0]||ABOUT[+m[1]]})}});
 return out.sort((a,b)=>a.i-b.i||a.s-b.s||a.v-b.v)}
/* unit yang paling sering salah. kalau seri, yang paling awal */
export const hardest=L=>{const by={};for(const x of L)by[x.unit]=(by[x.unit]||0)+x.n;
 return Object.entries(by).reduce((a,[u,n])=>!a||n>a.n?{unit:+u,n}:a,null)};
