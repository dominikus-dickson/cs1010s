/* Progres. Selalu disimpan di browser. Di laptop ditulis juga ke progres.json lewat server.py.
   Kalau sinkron nyala, disimpan juga di Gist (sync.js). Semua sumber digabung per unit, jadi gak ada yang ketimpa. */
import {merge,stamp,ok} from './merge.js';
import * as sync from './sync.js';
const KEY='cs1010s-progres',LOCAL=['localhost','127.0.0.1'].includes(location.hostname);
let D={t:0,units:{},ui:{}},timer,cloud,dirty=false,fail=()=>{},seen={};
export const onFail=f=>fail=f;
export const onLaptop=LOCAL;
const read=()=>{try{const a=JSON.parse(localStorage.getItem(KEY));return ok(a)?a:null}catch{return null}};
/* behind = ada progres yang belum sampai GitHub. LIVE cuma kalau ini false dan GitHub barusan ngejawab */
let behind=sync.on(),rev=0,savedAt=0,told=()=>{};
export const cloudState=()=>!sync.on()?'off':sync.status()!='ok'?sync.status():behind?'saving':'live';
export const cloudAt=()=>savedAt;
export const onCloud=f=>{told=f};
const mark=b=>{behind=b;if(!b)savedAt=Date.now();told()};
sync.onStatus(()=>told());
const write=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
export async function load(){
 D=merge(D,read());
 if(LOCAL)try{const r=await fetch('api/progress'),b=await r.json();if(ok(b)){const m=merge(D,b);dirty=JSON.stringify(m)!=JSON.stringify(merge(b,null));D=m}else if(D.t)dirty=true}catch{}
 if(sync.on())try{await Promise.race([pull(),new Promise(r=>setTimeout(r,4000))])}catch{}
 seen=stamp(D,{},0);write();if(dirty)push()}
/* done = pernah selesai. now = putaran yang sekarang, ini yang dicentang di atas. dikosongin waktu unitnya diulang */
export const unit=n=>{const u=D.units[n]??={done:Array(8).fill(false),at:0,code:{},v:{}};u.now??=u.done.slice();return u};
export const ui=()=>D.ui;
async function push(){clearTimeout(timer);if(!LOCAL||!dirty)return;dirty=false;
 try{const r=await fetch('api/progress',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(D),keepalive:true});if(!r.ok)throw 0;fail(false)}
 catch{dirty=true;fail(true)}}
/* ---- sinkron ---- */
let taking=false;
async function pull(){const c=await sync.pull();const before=JSON.stringify(D.units);
 if(ok(c))D=merge(D,c);const changed=JSON.stringify(D.units)!=before;if(changed){dirty=true;write()}
 mark(!ok(c)||JSON.stringify(D)!=JSON.stringify(merge(c,null)));if(behind)later();return changed}
const later=()=>{clearTimeout(cloud);cloud=setTimeout(up,3000)};
async function up(keepalive){clearTimeout(cloud);cloud=0;if(!sync.on())return;const r=rev;
 try{if(!keepalive){const c=await sync.pull();if(ok(c)){D=merge(D,c);write()}}await sync.push(D,keepalive);if(r==rev)mark(false)}catch{told()}}
/* tiap 30 detik: yang belum naik dicoba lagi. kalau semua udah naik, cuma mastiin GitHub masih bisa dihubungi */
let ticking=false;
export async function tick(){if(!sync.on()||ticking||taking||cloud||sync.status()=='denied')return;ticking=true;
 try{if(behind)await up();else{await sync.pull();told()}}catch{}ticking=false}
export async function connect(token){await sync.connect(token);await pull();seen=stamp(D,{},0);D.t=Date.now();write();dirty=true;push();await sync.push(D);mark(false)}
export const disconnect=()=>{clearTimeout(cloud);cloud=0;behind=true;sync.off()};
export function save(){D.t=Date.now();seen=stamp(D,seen,D.t);dirty=true;write();
 clearTimeout(timer);timer=setTimeout(push,500);
 if(sync.on()){rev++;mark(true);later()}}
/* buat Settings: cadangan, balikin, hapus */
export const data=()=>D;
export function replace(x){const good=u=>u&&Array.isArray(u.done)&&u.done.length==8&&[u.code,u.v].every(o=>o&&typeof o=='object');
 if(!ok(x)||!Object.values(x.units).every(good))return false;const now=Date.now();
 D={...x,ui:x.ui||{},wiped:now};Object.values(D.units).forEach(u=>u.t=now);seen=stamp(D,{},0);save();return true}
export function wipe(){D.units={};delete D.ui.unit;D.wiped=Date.now();save()}
/* dipanggil sebelum halaman dimuat ulang, biar yang barusan diubah gak ketinggalan */
export async function flush(){await Promise.allSettled([push(),up()])}
export const finished=n=>unit(n).done.every(Boolean);
const beat=setInterval(()=>{if(!document.hidden)tick()},30000);beat.unref?.();
addEventListener('online',()=>tick());addEventListener('offline',()=>sync.lost());
addEventListener('pagehide',()=>{push();if(cloud)up(true)});
document.addEventListener('visibilitychange',async()=>{if(!sync.on())return;
 if(document.hidden){if(cloud)up(true);return}
 if(taking)return;taking=true;try{if(await pull()){await push();location.reload()}}catch{}taking=false});
