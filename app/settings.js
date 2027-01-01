/* Settings: daftar bagian di kiri, isinya di kanan. Di HP semua bagian ditumpuk jadi satu halaman.
   Urutannya: akun, yang sering diubah, data (yang bahaya paling bawah), baru daftar tombol. Dibuka lewat sidebar atau Ctrl + , */
import {$,$$,ic,I,put} from './base.js';
import {resetView} from './view.js';
import * as store from './store.js';
import * as akun from './akun.js';
import {APP_VERSION,CREDIT} from './version.js';
const DEF={code:'18',anim:'on',card:'normal'};
export const get=k=>store.ui().set?.[k]??DEF[k];
export function apply(){const D=document.documentElement;D.style.setProperty('--code',get('code')+'px');D.classList.toggle('still',get('anim')=='off')}

const KEYS=[
 ['Pindah',[['← →','Langkah'],['↑ ↓','Baris, poin, atau pilihan'],['Alt+← →','Langkah, sambil ngetik'],['Alt+↑ ↓','Unit atau Visualizer']]],
 ['Jawab',[['Enter','Pakai yang dipilih, atau lanjut'],['A B C D','Pilih jawaban langsung'],['Ctrl+Enter','Tombol biru'],['Ctrl+Z','Batalin'],['Ctrl+Y','Ulangi']]],
 ['Ngetik',[['Enter','Masuk ke kotak kode'],['Esc','Keluar dari kotak, atau balik'],['Shift+Enter','Jalanin kode'],['Tab','Geser ke kanan']]],
 ['Layar',[['Ctrl+scroll','Zoom'],['Ctrl+0','Ukuran awal'],['F','Layar penuh'],['Ctrl+,','Settings']]]];
const caps=k=>k.split(' ').map(x=>x.split('+').map(y=>`<kbd>${y}</kbd>`).join('')).join('');
/* satu pengaturan: judul, penjelasan pendek, tombolnya di kanan */
const row=(t,d,x,c='')=>`<div class="set-row ${c}"><div><b>${t}</b><p>${d}</p></div><div class="kontrol">${x}</div></div>`;
const pick=(k,t,d,L)=>row(t,d,L.map(([v,n])=>`<button data-s="pick" data-k="${k}" data-v="${v}">${n}</button>`).join('')).replace('"kontrol"',`"kontrol seg" role="group" aria-label="${t}"`);
const flip=(k,t,d)=>row(t,d,`<button class="sw" role="switch" aria-label="${t}" data-s="flip" data-k="${k}"><i></i></button>`);
const PAGES=[
 ['akun','Akun','<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/>',()=>
  `<div class="set-row who"><span class="ava" aria-hidden="true"></span><div><b class="who-n"></b><p class="who-s"></p></div><div class="kontrol"><button data-s="sync">Sync sekarang</button></div></div>`
  +row('Keluar','Progres kamu tetap kesimpen di akun','<button data-s="out">Keluar</button>')],
 ['tampilan','Tampilan','<rect x="3" y="4" width="18" height="13" rx="2.500"/><path d="M9 21h6M12 17v4"/>',()=>
  pick('code','Ukuran kode','Besar tulisan di kotak kode',[['16','Kecil'],['18','Normal'],['21','Besar']])
  +flip('anim','Animasi','Gerakan waktu pindah langkah dan baris')
  +pick('card','Kartu judul','Muncul tiap ganti langkah atau unit',[['normal','Normal'],['cepat','Cepat'],['off','Mati']])
  +row('Susunan layar','Balikin zoom dan lebar panel ke ukuran awal','<button data-s="view">Balikin</button>','lap-only')],
 ['progres','Progres','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',()=>
  row('Simpan cadangan','Unduh semua progres jadi satu file','<button data-s="save">Simpan file</button>')
  +row('Buka cadangan','Progres sekarang diganti isi file','<button data-s="load" data-ask="Timpa progres?">Pilih file</button>')
  +row('Hapus progres','Semua unit mulai lagi dari nol','<button class="bad" data-s="wipe">Hapus...</button>','risk')],
 ['tombol','Tombol keyboard','<rect x="2" y="6" width="20" height="12" rx="2.500"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',()=>
  `<div class="set-keys">${KEYS.map(([h,L])=>`<div><h4>${h}</h4><dl>${L.map(([k,t])=>`<div><dt>${caps(k)}</dt><dd>${t}</dd></div>`).join('')}</dl></div>`).join('')}</div>`]];
export const html=()=>`<dialog class="set pref card" aria-labelledby="set-t"><div class="pref-nav"><h2 id="set-t">Settings</h2><div role="tablist" aria-orientation="vertical" aria-labelledby="set-t">${PAGES.map(([k,t,d])=>`<button role="tab" id="tab-${k}" aria-controls="pg-${k}" data-s="page" data-p="${k}">${ic(d,18)}${t}</button>`).join('')}</div><small>CS1010S ${APP_VERSION} <br>${CREDIT}</small></div>
 <div class="pref-in">${PAGES.map(([k,t,,f])=>`<section role="tabpanel" id="pg-${k}" aria-labelledby="tab-${k}"><h3>${t}</h3>${f()}</section>`).join('')}<p class="set-msg" role="status"></p><input type="file" accept=".json,application/json" hidden></div><button class="shut-set" data-s="close" aria-label="Tutup">${ic(I.x.replace(/pathLength="1" /g,''),20,2.2)}</button></dialog><dialog class="set ask card" aria-labelledby="ask-t" aria-describedby="ask-d"></dialog>`;

/* akun yang lagi login */
const SAY={live:'Progres kesimpen',saving:'Lagi nyimpen...',offline:'Offline, progres aman di sini',denied:'Sesi habis, masuk lagi',off:'Belum login'};
function drawAcct(){if(!$('.who'))return;const u=akun.user(),s=store.cloudState();put($('.ava'),u.slice(0,1).toUpperCase());put($('.who-n'),u);$('.who-s').dataset.state=s;
 $('.who-s').textContent=SAY[s]+(s=='live'&&store.cloudAt()?`, ${new Date(store.cloudAt()).toTimeString().slice(0,5)}`:'')}
/* pop up keluar. isinya ngikut status simpan, jadi orangnya tau progresnya aman atau belum kekirim */
const OUT={live:'Semua progres kamu udah kesimpen. Masuk lagi kapan aja buat lanjut.',saving:'Progres terakhir kamu disimpan dulu sebelum keluar.'},LATE='Ada progres yang belum kekirim. Tetap aman di perangkat ini, dan dikirim waktu kamu masuk lagi di sini.';
function outSay(){const e=$('.ask[open] .out-s');if(!e||busy)return;const s=store.cloudState();put(e,OUT[s]||LATE);e.classList.toggle('late',!OUT[s])}
function outAsk(){const a=ask();a.classList.remove('last');
 a.innerHTML=`<h2 id="ask-t">Keluar dari akun ${akun.user()}?</h2><div id="ask-d"><p class="out-s" role="status"></p></div><div class="ask-b end"><button data-q="no">Batal</button><button class="kill" data-q="out">Keluar</button></div>`;
 a.showModal();outSay();$('[data-q=no]',a).focus()}
let busy=false;
export const refresh=()=>{if(isOpen()){drawAcct();outSay()}};
function page(k){$$('.pref [role=tab]').forEach(b=>{const on=b.dataset.p==k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});$$('.pref section').forEach(e=>e.classList.toggle('on',e.id=='pg-'+k));$('.pref-in').scrollTop=0}
const box=()=>$('.set'),ask=()=>$('.ask'),say=t=>{$('.set-msg').textContent=t};
function marks(){$$('.set [data-k]').forEach(b=>b.dataset.v?b.setAttribute('aria-pressed',get(b.dataset.k)==b.dataset.v):b.setAttribute('aria-checked',get(b.dataset.k)!='off'))}
export const isOpen=()=>!!box()?.open;
const seen=e=>e.getClientRects().length>0;
export function open(){if(isOpen())return;say('');drawAcct();calmAsk();marks();page('akun');box().showModal();($$('.pref [aria-selected=true]').find(seen)||$('.shut-set')).focus()}
/* hapus progres: dua pop up. yang pertama ngingetin apa yang ilang, yang kedua peringatan terakhir.
   fokus selalu mulai di Batal, jadi Enter dua kali gak ngapus apa apa */
function wipeAsk(n){const U=Object.values(store.data().units),done=U.filter(u=>u.done.every(Boolean)).length,steps=U.reduce((s,u)=>s+u.done.filter(Boolean).length,0),a=ask();
 a.classList.toggle('last',n==2);
 a.innerHTML=n==1?`<small>Konfirmasi 1 dari 2</small><h2 id="ask-t">Mulai lagi dari nol?</h2><div id="ask-d"><p>Yang bakal ilang:</p><ul><li>${steps} langkah yang udah beres, termasuk ${done} unit yang tamat</li><li>Semua kode latihan yang pernah kamu tulis</li></ul><p>Pengaturan dan kode di Visualizer tetap ada. Mending simpan cadangan dulu</p></div><div class="ask-b"><button data-q="no">Batal</button><button data-q="save">Simpan cadangan</button><button class="bad" data-q="next">Lanjut hapus</button></div>`
  :`<small>Konfirmasi 2 dari 2</small><h2 id="ask-t">Ini gak bisa dibatalin</h2><div id="ask-d"><p>Semua progres langsung kehapus. Cuma bisa balik kalau kamu punya file cadangan</p></div><div class="ask-b"><button data-q="no">Batal</button><button class="kill" data-q="yes">Hapus semua progres</button></div>`;
 if(!a.open)a.showModal();$('[data-q=no]',a).focus()}
const ASK={no(){ask().close()},async out(b){busy=true;$$('.ask button').forEach(x=>{x.disabled=true});b.textContent='Keluar...';await store.leave();try{sessionStorage.setItem('cs1010s-keluar','1')}catch{}location.reload()},save(b){DO.save();b.textContent='Cadangan disimpan'},next(){wipeAsk(2)},async yes(){store.wipe();await store.flush();location.reload()}};
/* tombol yang nimpa sesuatu harus diklik dua kali */
function calmAsk(){$$('.set [data-was]').forEach(b=>{b.textContent=b.dataset.was;delete b.dataset.was})}
function sure(b){if(b.dataset.was){calmAsk();return true}calmAsk();b.dataset.was=b.textContent;b.textContent=b.dataset.ask;return false}
const DO={
 close(){box().close()},
 page(b){calmAsk();say('');page(b.dataset.p)},
 flip(b){(store.ui().set??={})[b.dataset.k]=get(b.dataset.k)=='off'?'on':'off';store.save();apply();marks()},
 pick(b){(store.ui().set??={})[b.dataset.k]=b.dataset.v;store.save();apply();marks()},
 view(){resetView();say('Ukuran udah balik ke awal')},
 save(){const a=document.createElement('a'),d=new Date(),p=n=>String(n).padStart(2,'0'),u=URL.createObjectURL(new Blob([JSON.stringify(store.data())],{type:'application/json'}));a.href=u;a.download=`cs1010s-progres-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);say('Cadangan disimpan di folder Downloads')},
 load(b){if(sure(b))$('.set input[type=file]').click()},
 async sync(b){b.disabled=true;say('Nyambungin...');const good=await store.syncNow();b.disabled=false;b.focus();drawAcct();say(good?'Udah sama dengan akun':'Belum bisa nyambung. Cek internetnya')},
 out(){outAsk()},
 wipe(){wipeAsk(1)}};
export function start(){const d=box();ask().addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-q]');if(b)ASK[b.dataset.q](b);else if(e.target==ask()&&!busy)ask().close()});
 ask().addEventListener('cancel',e=>{if(busy)e.preventDefault()});
 d.addEventListener('click',e=>{e.stopPropagation();if(e.target==d)return d.close();const b=e.target.closest('[data-s]');if(!b)return;if(!b.dataset.ask)calmAsk();DO[b.dataset.s](b)});
 $('input[type=file]',d).addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let x;try{x=JSON.parse(await f.text())}catch{}
  if(store.replace(x)){await store.flush();location.reload()}else say('File ini bukan cadangan progres CS1010S')})}
/* di daftar kiri: atas bawah ganti bagian, kanan masuk ke isinya. di isi: atas bawah pindah baris, kiri kanan pindah pilihan,
   kiri mentok balik ke daftar. Enter, Spasi, dan Esc udah bawaan browser */
export function key(e){const k=e.key;
 if(ask().open){const d={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[k],L=$$('.ask button');if(d||/^f$/i.test(k)||(e.ctrlKey||e.metaKey)&&k==','){e.preventDefault();e.stopImmediatePropagation()}
  if(d&&!busy)L[Math.max(0,Math.min(L.length-1,L.indexOf(document.activeElement)+d))].focus();
  /* Enter yang ditahan gak boleh nembus dua pop up */
  if(e.repeat&&(k=='Enter'||k==' '))e.preventDefault();return}
 if((e.ctrlKey||e.metaKey)&&k==','){e.preventDefault();e.stopImmediatePropagation();box().close();return}

 const ud={ArrowUp:-1,ArrowDown:1}[k],lr={ArrowLeft:-1,ArrowRight:1}[k];if(!ud&&!lr){if(k=='f'||k=='F')e.stopImmediatePropagation();return}
 e.preventDefault();e.stopImmediatePropagation();const at=document.activeElement,tab=at.closest('.pref [role=tab]'),T=$$('.pref [role=tab]').filter(seen),R=$$('.pref .kontrol').filter(seen),into=r=>r&&($('[aria-pressed=true]',r)||$('button',r)).focus();
 if(tab){if(ud){const b=T[(T.indexOf(tab)+ud+T.length)%T.length];b.click();b.focus()}else if(lr>0)into(R[0]);return}
 const i=R.findIndex(r=>r.contains(at));if(i<0)return into(R[0]);
 if(ud)return into(R[(i+ud+R.length)%R.length]);
 const L=$$('button',R[i]),n=L.indexOf(at)+lr;if(n<0)return T.find(b=>b.ariaSelected=='true')?.focus();
 const b=L[n];if(b){b.focus();if(b.dataset.v)b.click()}}
