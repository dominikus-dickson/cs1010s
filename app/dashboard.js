/* Dashboard, cuma buat akun pemilik dan cuma bisa baca. Tiga lapis: semua orang, satu orang, kode satu langkah.
   Yang ngejaga datanya itu aturan Firestore. Menunya disembunyiin dari kawan cuma biar rapi. */
import {$,$$,ic,I,put} from './base.js';
import {hi} from './code.js';
import {esc} from './check.js';
import {UNITS,STEPS} from './units.js';
import {person,ago,CODED} from './orang.js';
import * as sync from './sync.js';
/* who = nama, u = unit, s = langkah. kosong berarti masih di lapis sebelumnya */
const V={who:'',u:-1,s:-1};
let L=null,got=0,busy=false,bad='',turn=0;
const BAD={izin:['Aturan Firestore belum ngizinin','Akun ini harus boleh baca semua dokumen di progres'],habis:['Sesinya udah habis','Masuk lagi lewat Settings'],net:['Gak bisa nyambung','Cek internetnya, terus coba lagi']};
const root=()=>$('.dash'),who=()=>L?.find(p=>p.name==V.who),where=p=>p.now?`Unit ${p.now.n}, ${STEPS[p.now.at]||'Selesai'}`:'Belum mulai';
export function open(){Object.assign(V,{who:'',u:-1,s:-1});load()}
async function load(){const my=++turn;busy=true;bad='';draw();
 try{const a=await sync.all();if(my!=turn)return;L=a.map(x=>person(x.name,x.data)).sort((a,b)=>b.t-a.t);got=Date.now()}
 catch(e){if(my!=turn)return;bad=BAD[e.code]?e.code:'net'}
 busy=false;draw()}
const back=t=>`<button class="d-back" data-d="back">${ic(I.bwd,18,2.2)}<span>${t}</span></button>`;
const head=(t,sub,b='')=>`<header class="d-h">${b}<div><h2>${t}</h2><p>${sub}</p></div><button class="d-re" data-d="load" aria-label="Muat ulang" title="Muat ulang" ${busy?'disabled':''}>${ic(I.spin,20,2)}</button></header>`;
const bar=p=>`<span class="d-bar" aria-hidden="true"><i style="width:${p.steps/p.total*100}%"></i></span>`;
const people=()=>head('Semua orang',`${L.length} orang`)+`<div class="d-list">${L.map(p=>`<button class="d-p" data-d="who" data-k="${esc(p.name)}"><span class="ava" aria-hidden="true">${esc(p.name.slice(0,1).toUpperCase())}</span><span class="d-n"><b>${esc(p.name)}</b><small>${where(p)}</small>${p.hard?`<small class="d-x">Sering salah di Unit ${p.hard.unit}</small>`:''}</span><span class="d-g"><small>${p.steps} dari ${p.total} langkah</small>${bar(p)}</span><span class="d-t"><small>Terakhir aktif</small>${ago(p.t)}</span></button>`).join('')}</div>`;
const cell=(u,i,s)=>{const d=u.done[s],c=u.code.some(x=>x.s==s),say=`${STEPS[s]}: ${d?'beres':'belum beres'}`,k=`d-c ${d?'ok':''}`;
 return `<td>${c?`<button class="${k}" data-d="step" data-k="${i}-${s}" aria-label="Unit ${u.n}, ${say}. Liat kodenya">${ic('<path d="M8.500 7L3.500 12l5 5M15.500 7l5 5-5 5"/>',18,2.4)}</button>`:`<span class="${k}" role="img" aria-label="${say}">${d?ic(I.ok,18,2.8):''}</span>`}</td>`};
const one=p=>head(esc(p.name),`${p.steps} dari ${p.total} langkah, ${p.full} unit tamat. Sekarang di ${where(p)}. Terakhir aktif ${ago(p.t).toLowerCase()}`.replace('Sekarang di Belum mulai. ','')+(p.hard?`. Paling sering salah di Unit ${p.hard.unit}`:''),back('Semua orang'))
 +(p.exams.length?`<ul class="d-e" aria-label="Nilai simulasi">${p.exams.map(x=>`<li><small>${x.name}</small><b>${String(x.skor).replace('.',',')} dari ${x.dari}</b><small>${x.kali}x dicoba</small></li>`).join('')}</ul>`:'')
 +`<table class="d-m"><thead><tr><th scope="col">Unit</th>${STEPS.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${p.units.map((u,i)=>`<tr><th scope="row"><b>${u.n}</b><span>${u.title}</span>${u.miss?`<small>${u.miss}x salah</small>`:''}</th>${STEPS.map((_,s)=>cell(u,i,s)).join('')}</tr>`).join('')}</tbody></table>`;
function step(p){const u=p.units[V.u],C=u.code.filter(x=>x.s==V.s),d=u.done[V.s];
 return head(`Unit ${u.n}, ${STEPS[V.s]}`,`${u.title}. <b class="${d?'d-ok':''}">${d?'Udah beres':'Belum beres'}</b>`,back(esc(p.name)))
 +C.map(c=>{const q=UNITS[V.u][CODED[c.s]][c.v];return `<article class="d-code"><div class="d-task">${C.length>1?`<small>Soal ${c.v+1}</small>`:''}<p>${q.task[0]}</p>${q.task[1]?`<small>${q.task[1]}</small>`:''}</div>
 <figure class="eg" aria-label="Kode yang ditulis ${esc(p.name)}"><div class="eg-t"><span class="py">py</span>latihan.py</div><div class="eg-c">${c.text.split('\n').map((t,i)=>`<div class="egl"><span>${i+1}</span><pre>${hi(t)}</pre></div>`).join('')}</div></figure></article>`}).join('')}
function draw(){const r=root();if(!r)return;const p=who();
 if(!p)V.who='';if(!p||V.s>=0&&!p.units[V.u].code.some(c=>c.s==V.s))V.u=V.s=-1;
 const note=bad&&L?`<p class="d-bad" role="status">${BAD[bad][0]}. Ini data jam ${new Date(got).toTimeString().slice(0,5)}</p>`:'';
 const H=!L?`<div class="d-none" role="status"><p>${bad?BAD[bad][0]:'Ngambil progres...'}</p>${bad?`<small>${BAD[bad][1]}</small><button data-d="load">Coba lagi</button>`:''}</div>`
  :!L.length?head('Semua orang','Belum ada progres yang kesimpen'):note+(!p?people():V.s<0?one(p):step(p));
 const on=r.contains(document.activeElement)&&document.activeElement.dataset;if(put(r,H)&&on)focus(on.d,on.k)}
/* isinya dibikin ulang, jadi fokusnya dibalikin ke tombol yang sama */
function focus(d,k){($$('[data-d]',root()).find(b=>b.dataset.d==d&&b.dataset.k==k&&!b.disabled)||$('[data-d]:not(:disabled)',root()))?.focus()}
const DO={load,
 who(b){V.who=b.dataset.k;draw();root().scrollTop=0;focus('back')},
 step(b){top=root().scrollTop;[V.u,V.s]=b.dataset.k.split('-').map(Number);draw();root().scrollTop=0;focus('back')},
 back(){const {who,u,s}=V;if(s>=0){V.u=V.s=-1;draw();root().scrollTop=top;focus('step',`${u}-${s}`)}else if(who){V.who='';draw();focus('who',who)}}};
let top=0;
export function start(){root().addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b||b.disabled)return;e.stopPropagation();DO[b.dataset.d](b)})}
/* panah pindah ke tombol terdekat di arah itu, Esc balik satu lapis. Enter dan Tab udah bawaan browser */
export function key(e,r=root(),esc=DO.back){if(e.ctrlKey||e.metaKey)return;const k=e.key,d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
 if(k=='Escape'||k=='Backspace'||e.altKey&&k=='ArrowLeft'){e.preventDefault();e.stopImmediatePropagation();return esc()}
 if(!d||e.altKey)return;e.preventDefault();e.stopImmediatePropagation();
 const B=$$('[data-d]:not(:disabled)',r),at=document.activeElement;if(!B.includes(at))return ($('[data-d=who],[data-d=step],[data-d=redo]',r)||B[0])?.focus();
 const mid=b=>{const q=b.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]},[x,y]=mid(at);let best,low=1/0;
 for(const b of B){const [a,c]=mid(b),go=(a-x)*d[0]+(c-y)*d[1],off=Math.abs((a-x)*d[1])+Math.abs((c-y)*d[0]);if(b==at||go<6||d[0]&&off>12)continue;const n=go+off*.4;if(n<low){low=n;best=b}}
 if(best){best.focus();best.scrollIntoView({block:'nearest'})}else if(d[1])r.scrollBy(0,d[1]*90)}
