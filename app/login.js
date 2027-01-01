/* Halaman login. Muncul kalau belum ada yang login, atau sesinya udah gak berlaku. */
import {$,ic,calm,LOGO,spinLogo} from './base.js';
import * as akun from './akun.js';
import {allowed} from './sync.js';
import {APP_VERSION,CREDIT} from './version.js';
const EYE='<path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',SHUT=EYE+'<path d="M4 4l16 16"/>';
const SAY={salah:'Username atau password salah',mati:'Akun ini lagi dinonaktifin',izin:'Akun ini belum diizinin buka app',sering:'Kebanyakan nyoba. Tunggu sebentar, terus coba lagi',net:'Gak bisa nyambung. Cek internetnya, terus coba lagi',setup:'Login-nya belum siap di Firebase'};
/* gagal: kotaknya goyang, HP yang bisa getar ikut getar. iPhone gak ngasih web getar, jadi di sana cuma goyang */
function nope(f){navigator.vibrate?.([45,50,45]);if(calm())return;f.animate([0,-10,9,-7,5,-2,0].map(x=>({transform:`translateX(${x}px)`})),{duration:380,easing:'ease-out'})}
export function show(){document.title='CS1010S: Masuk';const old=akun.user();
 $('#app').innerHTML=`<main class="login"><form class="card"><div class="brand">${LOGO}<div class="name"><h1 aria-label="CS1010S"><b aria-hidden="true">CS1010S</b></h1><p class="made">${CREDIT} · ${APP_VERSION}</p></div></div>
 <label for="lu">Username</label><input id="lu" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required>
 <label for="lp">Password</label><div class="pw"><input id="lp" name="password" type="password" autocomplete="current-password" required><button type="button" aria-label="Tampilin password" title="Tampilin password" aria-controls="lp">${ic(EYE,20)}</button></div>
 <p class="bad" role="alert"></p><button class="btn"><span class="cap">Masuk</span></button></form></main>`;
 const f=$('.login form'),u=$('#lu'),p=$('#lp'),say=$('.login .bad'),go=$('.login .btn'),eye=$('.pw button');
 u.value=old;if(old)say.textContent='Sesinya udah habis. Masuk lagi ya';(old?p:u).focus();spinLogo();
 /* habis keluar sendiri: kasih tau kalau keluarnya berhasil */
 try{if(!old&&sessionStorage.getItem('cs1010s-keluar')){say.textContent='Kamu udah keluar';say.classList.add('calm')}sessionStorage.removeItem('cs1010s-keluar')}catch{}
 eye.onclick=()=>{const v=p.type=='password';p.type=v?'text':'password';eye.innerHTML=ic(v?SHUT:EYE,20);eye.title=v?'Sembunyiin password':'Tampilin password';eye.setAttribute('aria-label',eye.title);p.focus()};
 f.oninput=()=>{say.textContent='';say.classList.remove('calm')};
 f.onsubmit=async e=>{e.preventDefault();if(go.disabled)return;go.disabled=true;$('.cap',go).textContent='Sebentar...';say.textContent='';say.classList.remove('calm');
  try{await akun.login(u.value,p.value,allowed);location.reload()}
  catch(x){say.textContent=SAY[x.code]||SAY.net;nope(f);go.disabled=false;$('.cap',go).textContent='Masuk';if(x.code=='salah'){p.focus();p.select()}}}}
