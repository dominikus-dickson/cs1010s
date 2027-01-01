/* Siapa yang lagi login. Password gak pernah disimpan, cuma kunci sesi dari Firebase. */
import {FB,MAIL,OWNER} from './config.js';
const K='cs1010s-akun';
let C=null;try{C=JSON.parse(localStorage.getItem(K))}catch{}
const keep=()=>localStorage.setItem(K,JSON.stringify(C));
export const user=()=>C?.user||'';
export const ready=()=>!!(C?.user&&C.refresh);
export const owner=()=>user()==OWNER;
const err=code=>Object.assign(new Error(code),{code});
async function ask(url,o){let r,b;try{r=await fetch(url,{method:'POST',cache:'no-store',...o})}catch{throw err('net')}
 try{b=await r.json()}catch{throw err('net')}
 if(r.ok)return b;const m=String(b.error?.message||'').split(' ')[0];
 throw err(/^(INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL)$/.test(m)?'salah':m=='USER_DISABLED'?'mati':m=='TOO_MANY_ATTEMPTS_TRY_LATER'?'sering'
  :/^(TOKEN_EXPIRED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|MISSING_REFRESH_TOKEN)$/.test(m)?'habis':r.status>=500||r.status==429?'net':'setup')}
const until=s=>Date.now()+(+s||3600)*1000;
/* ok(token) = pengecek izin. kalau ditolak, sesinya gak disimpan */
export async function login(name,pw,ok){const u=name.trim().toLowerCase();if(!/^[a-z0-9._-]+$/.test(u))throw err('salah');
 const b=await ask(`${FB.auth}/accounts:signInWithPassword?key=${FB.key}`,{headers:{'Content-Type':'application/json'},body:JSON.stringify({email:u+MAIL,password:pw,returnSecureToken:true})});
 await ok?.(u,b.idToken);C={user:u,refresh:b.refreshToken,id:b.idToken,exp:until(b.expiresIn)};keep();return u}
let busy=null;
export function token(force){if(!ready())return Promise.reject(err('habis'));if(!force&&C.id&&C.exp-Date.now()>3e5)return Promise.resolve(C.id);
 return busy??=ask(`${FB.token}/token?key=${FB.key}`,{headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:C.refresh})})
  .then(b=>{C={...C,refresh:b.refresh_token,id:b.id_token,exp:until(b.expires_in)};keep();return C.id}).finally(()=>{busy=null})}
/* sesi ditolak: namanya tetap diingat biar tinggal ngetik password */
export function expire(){if(C){C={user:C.user};keep()}}
export function logout(){C=null;localStorage.removeItem(K)}
/* keluar atau ganti akun di satu tab: tab lain ikut. pembaruan kunci sesi biasa gak dihitung */
globalThis.addEventListener?.('storage',e=>{if(e.key!=K&&e.key!==null)return;let u='';try{u=JSON.parse(localStorage.getItem(K))?.user||''}catch{}if(u!=user())location.reload()});
