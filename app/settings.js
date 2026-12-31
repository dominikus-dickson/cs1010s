/* Settings: pengaturan di kiri, daftar tombol keyboard di kanan. Dibuka lewat sidebar atau Ctrl + , */
import {$,$$,ic,I} from './base.js';
import {resetView} from './view.js';
import * as store from './store.js';
import * as sync from './sync.js';
import {APP_VERSION,CREDIT} from './version.js';
const DEF={code:'18',anim:'on',card:'normal'};
export const get=k=>store.ui().set?.[k]??DEF[k];
export function apply(){const D=document.documentElement;D.style.setProperty('--code',get('code')+'px');D.classList.toggle('still',get('anim')=='off')}

const PICK=[
 ['Tampilan',[['code','Ukuran kode',[['16','Kecil'],['18','Normal'],['21','Besar']]]]],
 ['Gerakan',[['anim','Animasi',[['on','Nyala'],['off','Mati']]],['card','Kartu judul tiap ganti langkah',[['normal','Normal'],['cepat','Cepat'],['off','Mati']]]]]];
const KEYS=[
 ['Pindah',[['← →','Langkah'],['↑ ↓','Baris, poin, atau pilihan'],['Alt+← →','Langkah, sambil ngetik'],['Alt+↑ ↓','Unit atau Visualizer']]],
 ['Jawab',[['Enter','Pakai yang dipilih, atau lanjut'],['A B C D','Pilih jawaban langsung'],['Ctrl+Enter','Tombol biru'],['Ctrl+Z','Batalin'],['Ctrl+Y','Ulangi']]],
 ['Ngetik',[['Enter','Masuk ke kotak kode'],['Esc','Keluar dari kotak, atau balik'],['Shift+Enter','Jalanin kode'],['Tab','Geser ke kanan']]],
 ['Layar',[['Ctrl+scroll','Zoom'],['Ctrl+0','Ukuran awal'],['F','Layar penuh'],['Ctrl+,','Settings']]]];
const caps=k=>k.split(' ').map(x=>x.split('+').map(y=>`<kbd>${y}</kbd>`).join('')).join('');
const row=(t,x)=>`<div class="set-row"><span>${t}</span><div class="seg">${x}</div></div>`;
export const html=()=>`<dialog class="set card" aria-labelledby="set-t"><header><h2 id="set-t">Settings<small>CS1010S ${APP_VERSION} ${CREDIT}</small></h2><button data-s="close" aria-label="Tutup">${ic(I.x.replace(/pathLength="1" /g,''),20,2.2)}</button></header><div class="set-in"><div>
 ${PICK.map(([h,L])=>`<h3>${h}</h3>${L.map(([k,t,o])=>row(t,o.map(([v,n])=>`<button data-s="pick" data-k="${k}" data-v="${v}">${n}</button>`).join(''))).join('')}${h=='Tampilan'?row('Zoom dan lebar panel','<button data-s="view">Balikin ke awal</button>'):''}`).join('')}
 <h3>Progres</h3>${row('Cadangan','<button data-s="save">Simpan file</button><button data-s="load" data-ask="Timpa progres?">Buka file</button>')}<div class="sync"></div>${row('Mulai dari nol','<button class="bad" data-s="wipe">Hapus progres</button>')}<p class="set-msg" role="status"></p><input type="file" accept=".json,application/json" hidden></div>
 <div class="set-keys"><h3>Tombol keyboard</h3>${KEYS.map(([h,L])=>`<h4>${h}</h4><dl>${L.map(([k,t])=>`<div><dt>${caps(k)}</dt><dd>${t}</dd></div>`).join('')}</dl>`).join('')}</div></div></dialog><dialog class="set ask card" aria-labelledby="ask-t" aria-describedby="ask-d"></dialog>`;

/* sinkron: tokennya diketik sendiri di tiap perangkat */
const SAY={live:'LIVE. Semua progres udah ada di GitHub',saving:'Lagi nyimpen ke GitHub',offline:'Lagi gak kesambung. Nanti dicoba lagi sendiri',denied:'Token ditolak GitHub. Putusin, terus pasang token baru'};
function drawSync(){const e=$('.sync');if(!e)return;const on=sync.on();
 e.innerHTML=on?row('Sinkron antar perangkat','<button data-s="unsync" data-ask="Putusin?">Putusin</button>')+`<p>${SAY[store.cloudState()]}${store.cloudAt()?`. Terakhir kesimpen ${new Date(store.cloudAt()).toTimeString().slice(0,5)}`:''}</p>`
 :row('Sinkron antar perangkat','<input type="password" aria-label="Token GitHub" placeholder="Token GitHub" autocomplete="off" spellcheck="false"><button data-s="sync">Sambungin</button>')
 +'<p>Bikin token di <a href="https://github.com/settings/tokens/new?scopes=gist&description=CS1010S" target="_blank" rel="noopener">GitHub</a>, centang <code>gist</code> aja. Tiap perangkat dipasangin sendiri, HP juga</p>'}
export const refresh=()=>{if(isOpen()&&sync.on()&&!$('.sync [data-was]'))drawSync()};
const box=()=>$('.set'),ask=()=>$('.ask'),say=t=>{$('.set-msg').textContent=t};
function marks(){$$('.set [data-k]').forEach(b=>b.setAttribute('aria-pressed',get(b.dataset.k)==b.dataset.v))}
export const isOpen=()=>!!box()?.open;
export function open(sync){if(isOpen())return;say('');drawSync();calmAsk();marks();box().showModal();$('.set [aria-pressed=true]').focus();if(sync)$('.sync').scrollIntoView({block:'center'})}
/* hapus progres: dua pop up. yang pertama ngingetin apa yang ilang, yang kedua peringatan terakhir.
   fokus selalu mulai di Batal, jadi Enter dua kali gak ngapus apa apa */
function wipeAsk(n){const U=Object.values(store.data().units),done=U.filter(u=>u.done.every(Boolean)).length,steps=U.reduce((s,u)=>s+u.done.filter(Boolean).length,0),a=ask();
 a.classList.toggle('last',n==2);
 a.innerHTML=n==1?`<small>Konfirmasi 1 dari 2</small><h2 id="ask-t">Mulai lagi dari nol?</h2><div id="ask-d"><p>Yang bakal ilang:</p><ul><li>${steps} langkah yang udah beres, termasuk ${done} unit yang tamat</li><li>Semua kode latihan yang pernah kamu tulis</li></ul><p>Pengaturan dan kode di Visualizer tetap ada. Mending simpan cadangan dulu</p></div><div class="ask-b"><button data-q="no">Batal</button><button data-q="save">Simpan cadangan</button><button class="bad" data-q="next">Lanjut hapus</button></div>`
  :`<small>Konfirmasi 2 dari 2</small><h2 id="ask-t">Ini gak bisa dibatalin</h2><div id="ask-d"><p>Semua progres langsung kehapus. Cuma bisa balik kalau kamu punya file cadangan</p></div><div class="ask-b"><button data-q="no">Batal</button><button class="kill" data-q="yes">Hapus semua progres</button></div>`;
 if(!a.open)a.showModal();$('[data-q=no]',a).focus()}
const ASK={no(){ask().close()},save(b){DO.save();b.textContent='Cadangan disimpan'},next(){wipeAsk(2)},async yes(){store.wipe();await store.flush();location.reload()}};
/* tombol yang nimpa sesuatu harus diklik dua kali */
function calmAsk(){$$('.set [data-was]').forEach(b=>{b.textContent=b.dataset.was;delete b.dataset.was})}
function sure(b){if(b.dataset.was){calmAsk();return true}calmAsk();b.dataset.was=b.textContent;b.textContent=b.dataset.ask;return false}
const DO={
 close(){box().close()},
 pick(b){(store.ui().set??={})[b.dataset.k]=b.dataset.v;store.save();apply();marks()},
 view(){resetView();say('Ukuran udah balik ke awal')},
 save(){const a=document.createElement('a'),d=new Date(),p=n=>String(n).padStart(2,'0'),u=URL.createObjectURL(new Blob([JSON.stringify(store.data())],{type:'application/json'}));a.href=u;a.download=`cs1010s-progres-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);say('Cadangan disimpan di folder Downloads')},
 load(b){if(sure(b))$('.set input[type=file]').click()},
 async sync(b){const i=$('.sync input'),t=i.value.trim();if(!t)return i.focus();b.disabled=true;say('Nyambungin...');
  try{await store.connect(t);location.reload()}catch(e){store.disconnect();b.disabled=false;say(e.code==401?'Tokennya salah atau udah kedaluwarsa':e.code==403||e.code==404?'Token ini belum punya izin gist':'Gak bisa nyambung ke GitHub. Cek internetnya')}},
 unsync(b){if(sure(b)){store.disconnect();drawSync();say('Sinkron dimatiin di perangkat ini. Progresnya tetap ada')}},
 wipe(){wipeAsk(1)}};
export function start(){const d=box();ask().addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-q]');if(b)ASK[b.dataset.q](b);else if(e.target==ask())ask().close()});
 d.addEventListener('click',e=>{e.stopPropagation();if(e.target==d)return d.close();const b=e.target.closest('[data-s]');if(!b)return;if(!b.dataset.ask)calmAsk();DO[b.dataset.s](b)});
 d.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches('.sync input')){e.preventDefault();DO.sync($('[data-s=sync]'))}});
 $('input[type=file]',d).addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let x;try{x=JSON.parse(await f.text())}catch{}
  if(store.replace(x)){await store.flush();location.reload()}else say('File ini bukan cadangan progres CS1010S')})}
/* atas bawah pindah baris, kiri kanan pindah tombol di baris yang sama. Enter dan Esc udah bawaan browser */
export function key(e){const k=e.key;
 if(ask().open){const d={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[k],L=$$('.ask button');if(d||/^f$/i.test(k)||(e.ctrlKey||e.metaKey)&&k==','){e.preventDefault();e.stopImmediatePropagation()}
  if(d)L[Math.max(0,Math.min(L.length-1,L.indexOf(document.activeElement)+d))].focus();
  /* Enter yang ditahan gak boleh nembus dua pop up */
  if(e.repeat&&(k=='Enter'||k==' '))e.preventDefault();return}
 if((e.ctrlKey||e.metaKey)&&k==','){e.preventDefault();e.stopImmediatePropagation();box().close();return}

 if(e.target.matches?.('.sync input')&&!/^Arrow(Up|Down)$/.test(k)){e.stopImmediatePropagation();if(k=='Enter'){e.preventDefault();DO.sync($('[data-s=sync]'))}return}
 const ud={ArrowUp:-1,ArrowDown:1}[k],lr={ArrowLeft:-1,ArrowRight:1}[k];if(!ud&&!lr){if(k=='f'||k=='F')e.stopImmediatePropagation();return}
 e.preventDefault();e.stopImmediatePropagation();const R=$$('.set .seg'),i=Math.max(0,R.findIndex(r=>r.contains(document.activeElement))),L=$$('button',R[i]);
 if(ud){const r=R[(i+ud+R.length)%R.length];($('[aria-pressed=true]',r)||$('button',r)).focus()}
 else{const b=L[Math.max(0,Math.min(L.length-1,L.indexOf(document.activeElement)+lr))];b.focus();if(b.dataset.k)b.click()}}
