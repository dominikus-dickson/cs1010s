/* Progres di Firestore: satu dokumen per akun, namanya = username. Yang nentuin siapa boleh buka apa itu firestore.rules, bukan file ini. */
import {FB} from './config.js';
import * as akun from './akun.js';
const at=u=>`${FB.db}/projects/${FB.project}/databases/(default)/documents/progres/${encodeURIComponent(u)}`;
let state=akun.ready()?'ok':'off',tell=[],ver=null;         /* ver = versi terakhir yang udah kita gabungin. null = belum pernah liat */
export const on=()=>akun.ready();
export const status=()=>state;
export const onStatus=f=>tell.push(f);
const set=s=>{state=s;tell.forEach(f=>f(s))};
export const lost=()=>{if(on()&&state!='denied')set('offline')};
const err=code=>Object.assign(new Error('sync '+code),{code});
async function call(url,o={},again=true){let t,r;
 try{t=await akun.token(!again)}catch(e){if(e.code=='habis'||e.code=='mati'){akun.expire();set('denied')}else set('offline');throw e}
 try{r=await fetch(url,{cache:'no-store',...o,headers:{Authorization:'Bearer '+t,...(o.body?{'Content-Type':'application/json'}:{})}})}catch{set('offline');throw err('net')}
 if(r.status==401&&again)return call(url,o,false);
 if(r.status==404)return null;
 const b=await r.json().catch(()=>({}));if(r.ok)return b;
 /* perangkat lain nyimpen duluan: bukan gagal, cuma harus digabung ulang */
 if(r.status==409||r.status==412||b.error?.status=='FAILED_PRECONDITION')throw err('basi');
 set(r.status==401||r.status==403?'denied':'offline');throw err(r.status)}
const open=b=>{try{return JSON.parse(b.fields.data.stringValue)}catch{return null}};
export async function pull(){const b=await call(at(akun.user()));set('ok');ver=b?b.updateTime:'';return b&&open(b)}
export async function push(D,keepalive=false){if(ver===null)throw err('basi');
 const q=ver?'currentDocument.updateTime='+encodeURIComponent(ver):'currentDocument.exists=false';
 const b=await call(`${at(akun.user())}?${q}`,{method:'PATCH',body:JSON.stringify({fields:{data:{stringValue:JSON.stringify(D)},t:{integerValue:String(D.t||0)}}}),keepalive});
 if(!b)throw err('basi');ver=b.updateTime;set('ok')}
/* dashboard: progres semua orang, cuma diizinin aturan Firestore buat pemilik. gagalnya gak ngubah lampu, soalnya progres sendiri gak kena */
export async function all(){const L=[];let next='',again=true;
 do{let t,r;try{t=await akun.token(!again)}catch(e){throw err(e.code=='net'?'net':'habis')}
  try{r=await fetch(at('').slice(0,-1)+'?pageSize=100'+(next&&'&pageToken='+encodeURIComponent(next)),{cache:'no-store',headers:{Authorization:'Bearer '+t}})}catch{throw err('net')}
  if(r.status==401&&again){again=false;continue}
  if(r.status==401||r.status==403)throw err('izin');if(!r.ok)throw err('net');
  const b=await r.json().catch(()=>{throw err('net')});for(const d of b.documents||[])L.push({name:decodeURIComponent(d.name.split('/').at(-1)),data:open(d)});next=b.nextPageToken||'';again=true}
 while(next||!again);return L}
/* dipakai waktu login: akunnya ada di daftar yang diizinin gak */
export async function allowed(u,t){let r;try{r=await fetch(at(u),{cache:'no-store',headers:{Authorization:'Bearer '+t}})}catch{throw err('net')}
 if(r.status==401||r.status==403)throw err('izin');if(!r.ok&&r.status!=404)throw err('net')}
