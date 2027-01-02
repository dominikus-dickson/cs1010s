/* Halaman Exams: simulasi PE1 dan Midterm dengan timer. Empat layar: daftar, aturan, soal, nilai.
   Jawaban dan waktunya disimpan kayak unit biasa (kuncinya id paper), jadi ikut ke akun dan aman kalau halamannya ketutup.
   u.ujian = {mulai, tes: {soal: kepakai}, di: soal yang lagi dibuka, hasil: {t, lama, skor, dari, per: {soal: [dapet, say]}}, lalu: [[t, skor]]}
   Waktunya dihitung dari jam mulai, jadi tetap jalan walaupun app-nya ditutup. Kalau habis, langsung dikumpulin. */
import {$,$$,ic,I,put} from './base.js';
import {hi,editor} from './code.js';
import {UNITS} from './units.js';
import {explain,esc} from './check.js';
import {run} from './engine.js';
import {PAPERS,ATURAN} from './ujian-soal.js';
import {nilai,tes,total,isian,kosong,angka,TES,BARIS} from './nilai.js';
import * as store from './store.js';
const V={id:'',i:0,out:{},busy:'',bad:''};
const root=()=>$('.ujian'),paperOf=id=>PAPERS.find(p=>p.id==id),P=()=>paperOf(V.id),T=()=>P().parts[V.i];
const U=id=>store.unit(id),X=id=>store.data().units[id]?.ujian||{};
const jalan=id=>!!X(id).mulai,sisa=id=>X(id).mulai+paperOf(id).menit*6e4-Date.now();
/* ujian yang lagi jalan, paling banyak satu */
export const aktif=()=>PAPERS.find(p=>jalan(p.id))?.id||'';
export const menit=()=>{const a=aktif();return a?Math.max(0,Math.ceil(sisa(a)/6e4)):0};
const jam=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const go=(a,x,c='',d='')=>`<button class="u-b ${c}" data-d="${a}" ${d}>${x}</button>`;
const kode=(src,name)=>`<figure class="eg" aria-label="Kode"><div class="eg-t"><span class="py">py</span>${name}</div><div class="eg-c">${src.split('\n').map((t,i)=>`<div class="egl"><span>${i+1}</span><pre>${hi(t)}</pre></div>`).join('')}</div></figure>`;
const jawab=p=>U(V.id).code[p.id]??(p.start||'');

/* ---------- daftar ---------- */
const baris=(p,finished)=>{const x=X(p.id),h=x.hasil,now=jalan(p.id),best=Math.max(h?.skor||0,...(x.lalu||[]).map(l=>l[1])),sisaU=UNITS.filter(u=>u.n<=p.atas&&!finished(u.n)).length;
 return `<button class="m-p" data-d="buka" data-k="${p.id}"><b>${ic(I.exam,20)}</b><span><strong>${p.name}</strong><small>${p.title}. ${p.menit} menit, ${total(p)} nilai${sisaU?`. Masih ada ${sisaU} unit yang belum beres`:''}</small></span><em class="${now?'':h&&best>=total(p)/2?'ok':'u-n'}">${now?'Lagi jalan':h?`${angka(best)} dari ${total(p)}`:'Belum dicoba'}</em></button>`};
const daftar=fin=>['PE1','Midterm'].map(k=>`<h3>${k=='PE1'?'Practical Exam 1, ngoding':'Midterm, tertulis'}</h3><p class="u-s">${k=='PE1'?'Sesudah Unit 18. Bobot aslinya 10%':'Sesudah Unit 20. Bobot aslinya 10%'}</p><div class="d-list">${PAPERS.filter(p=>p.kind==k).map(p=>baris(p,fin)).join('')}</div>`).join('');
/* ---------- aturan ---------- */
const back=`<button class="d-back" data-d="daftar">${ic(I.bwd,18,2.2)}<span>Semua ujian</span></button>`;
function aturan(){const p=P(),a=aktif();return `<header class="d-h">${back}<div><h2>${p.name}</h2><p>${p.title}. ${p.menit} menit, ${total(p)} nilai</p></div></header><ul class="u-at">${ATURAN[p.kind].map(x=>`<li>${x}</li>`).join('')}</ul>
 <p class="u-s">Begitu mulai, waktunya jalan terus walaupun app-nya ditutup. Habis waktu, jawabannya otomatis dikumpulin.</p>${a?`<p class="u-s">${paperOf(a).name} masih jalan. Kumpulin dulu yang itu.</p>`:''}
 <div class="u-k">${a?go('buka','Lanjut yang itu','u-go',`data-k="${a}"`):go('mulai',`Mulai, ${p.menit} menit`,'u-go')}</div>`}
/* ---------- nilai ---------- */
const beda=(p,w)=>!w?'':p.k=='trace'?`<div class="u-dua"><div><small>Output yang bener</small>${w.map(x=>`<div>${esc(x)}</div>`).join('')}</div><div><small>Jawaban kamu</small>${(jawab(p).trim()||'Kosong').split('\n').map(x=>`<div>${esc(x)||' '}</div>`).join('')}</div></div>`
 :`<table class="u-t"><thead><tr><th>${p.k=='fix'?'Baris':'Output'}</th><th>Jawaban kamu</th><th>Yang bener</th></tr></thead><tbody>${w.map(x=>`<tr class="${x.ok?'ok':'no'}"><td>${esc(p.k=='fix'?x.l:x.out)}</td><td>${esc(x.jawab)||'Kosong'}</td><td>${esc(x.bener)}${x.lebih?'<small>Baris ini gak salah</small>':''}</td></tr>`).join('')}</tbody></table>`;
function hasil(){const p=P(),h=X(p.id).hasil,lama=(X(p.id).lalu||[]).slice(-4);
 const weak=[...p.parts].filter(x=>h.per[x.id]?.[0]<x.m).sort((a,b)=>(h.per[a.id][0]/a.m)-(h.per[b.id][0]/b.m))[0],ui=weak?UNITS.findIndex(u=>u.n==weak.u.at(-1)):-1;
 return `<header class="d-h">${back}<div><h2>${angka(h.skor)} dari ${h.dari}</h2><p>${p.name}, kepakai ${h.lama} menit${h.habis?', waktunya habis':''}${lama.length?`. Sebelumnya ${lama.map(l=>angka(l[1])).join(', ')}`:''}</p></div></header>
 <div class="u-k">${ui>=0?go('',`Ulang Unit ${UNITS[ui].n}, ${UNITS[ui].title}`,'u-go',`data-a="unit" data-i="${ui}"`):''}${go('aturan','Coba paper ini lagi')}</div>
 ${p.parts.map((x,i)=>{const [s,say]=h.per[x.id]||[0,['Gak kenilai','']];return `<details class="u-h" ${s<x.m?'open':''}><summary><b>${x.id}</b><span><strong>${say[0]}</strong><small>${say[1]}</small></span><em class="${s==x.m?'ok':s?'':'no'}">${angka(s)} dari ${x.m}</em></summary><div class="u-hi"><div class="u-q">${x.q.map(t=>`<p>${t}</p>`).join('')}</div>${x.code?kode(x.code,'soal.py'):''}${x.k=='code'?(kosong(x,jawab(x))?'':`<small>Jawaban kamu</small>${kode(jawab(x).trimEnd(),'jawaban.py')}`)+`<small>Salah satu jawaban yang bener</small>${kode(x.sol,'kunci.py')}`:`<div data-w="${i}"></div>`}<p class="u-s">Dari ${x.u.map(n=>`Unit ${n}`).join(', ')}</p></div></details>`}).join('')}`}
/* kunci tracing, reasoning, dan debug dihitung ulang dari soalnya, jadi gak ikut disimpan */
async function kunci(){const id=V.id,h=X(id).hasil;for(const [i,x] of P().parts.entries())if(x.k!='code')try{const r=await nilai(x,U(id).code[x.id],run),e=$(`[data-w="${i}"]`,root());if(V.id!=id||X(id).hasil!==h||!e)return;e.innerHTML=beda(x,r.want)}catch{return}}
/* ---------- soal ---------- */
const penuh=x=>!kosong(x,U(V.id).code[x.id]);
const tabs=()=>P().parts.map((x,i)=>`<button data-d="ke" data-k="${i}" class="${penuh(x)?'isi':''}" ${i==V.i?'aria-current="true"':''} aria-label="Soal ${x.id}${penuh(x)?', udah diisi':''}">${x.id}</button>`).join('');
const contohnya=p=>p.ex&&(p.calls||p.says)?`<div class="u-ex"><small>Sample execution</small>${p.ex.map(k=>`<div><span>&gt;&gt;&gt; ${esc(k)}</span>${esc(p.calls?.[k]??p.says[k]).replace(/\n/g,'<br>')}</div>`).join('')}</div>`:'';
function isi(){const p=T(),t=jawab(p);
 if(p.k=='code')return `<section class="vs"><div class="tabs"><div class="tab"><span class="py">py</span>jawaban.py</div><div class="runs">${p.kertas?'':`<button data-d="tes"></button><button data-d="jalan">${ic(I.play,15,2.2)}Jalanin</button>`}</div></div><div class="lines edit-on"></div></section>${p.kertas?'<p class="u-s">Di ujian asli ini ditulis tangan, jadi gak ada tombol Jalanin</p>':'<div class="term" role="status"></div>'}`;
 if(p.k=='trace')return `<label class="u-l" for="u-in">Output, satu baris satu. Kalau berhenti karena error, tulis Error</label><textarea id="u-in" class="u-in" data-n="t" spellcheck="false" autocapitalize="off">${esc(t)}</textarea>`;
 const A=isian(t,p.k=='fix'?BARIS*2:p.items.length),box=(i,l,ph,c='')=>`<input class="u-in ${c}" data-n="${i}" value="${esc(A[i]).replace(/"/g,'&quot;')}" aria-label="${l}" placeholder="${ph}" ${c=='u-no'?'inputmode="numeric"':''} spellcheck="false" autocapitalize="off" autocomplete="off">`;
 return p.k=='reason'?`<div class="u-r">${p.items.map(([o,n],i)=>`<label><span>${i+1}. '${esc(o)}'</span>${box(i,`Input buat ${o}`,n>1?'dua angka, atau NA':'satu angka, atau NA')}</label>`).join('')}</div>`
  :`<div class="u-r u-f"><p><span>Line</span><span>Corrected line</span></p>${Array.from({length:BARIS},(_,i)=>`<div>${box(i*2,`Nomor baris, perbaikan ${i+1}`,'','u-no')}${box(i*2+1,`Isi baris yang bener, perbaikan ${i+1}`,'')}</div>`).join('')}</div>`}
const term=()=>{const o=V.out[T().id];return !o?'<div class="cmd">&gt; python jawaban.py</div>':o};
function soal(){const p=T(),n=P().parts.length;
 return `<header class="u-top"><div class="u-tabs" role="group" aria-label="Soal"></div><span class="u-jam" role="timer" aria-label="Sisa waktu"></span>${go('kumpul','Kumpulin')}</header>
 <div class="u-d"><div class="u-q" tabindex="-1"><h2>Question ${p.id}<span>${p.m} marks</span></h2>${p.q.map(t=>`<p>${t}</p>`).join('')}${p.code?kode(p.code,'soal.py'):''}${contohnya(p)}</div><div class="u-a">${isi()}</div></div>
 <footer class="u-kaki">${V.i?go('ke',`${ic(I.bwd,18,2.2)}Soal ${P().parts[V.i-1].id}`,'',`data-k="${V.i-1}"`):'<span></span>'}${V.i<n-1?go('ke',`Soal ${P().parts[V.i+1].id}${ic(I.fwd,18,2.2)}`,'u-go',`data-k="${V.i+1}"`):go('kumpul','Kumpulin semua','u-go')}</footer>`}
const nomor=t=>t.split('\n').map((x,i)=>`<div class="ln" data-l="${i+1}"><span class="n">${i+1}</span><pre>${hi(x)}</pre><span class="iv"></span></div>`).join('');
/* yang berubah tiap ngetik atau tiap detik. kotak ketiknya gak ikut dibikin ulang */
function segar(){const r=root();if(!r?.classList.contains('soal'))return;const p=T(),ms=sisa(V.id),e=$('.u-jam',r),pakai=X(V.id).tes?.[p.id]||0;
 put($('.u-tabs',r),tabs());put(e,jam(ms));e.classList.toggle('dikit',ms<3e5);
 const b=$('[data-d=tes]',r);if(b){put(b,`Tes, sisa ${TES-pakai}`);b.disabled=!!V.busy||pakai>=TES;$('[data-d=jalan]',r).disabled=!!V.busy;put($('.term',r),V.busy?`<div class="cmd">${V.busy}</div>`:term())}}
function pasang(){const e=$('.ujian .lines');if(!e)return;const p=T(),key=p.id;e.innerHTML=`<div class="rows">${nomor(jawab(p))}</div>`;
 e.append(...editor(jawab(p),t=>{simpan(key,t);$('.rows',e).innerHTML=nomor(t)}));e.onclick=k=>{if(!k.target.closest('.ed'))$('.ed',e).focus()}}
const simpan=(k,t)=>{const u=U(V.id);if(!jalan(V.id))return;u.code[k]=t;delete V.out[k];store.save();segar()};

let fin=()=>false,lihat='';
export function draw(finished){if(finished)fin=finished;const r=root();if(!r||r.hidden)return;
 const now=!V.id?'daftar':V.busy=='nilai'||V.bad?'tunggu':jalan(V.id)?'soal':V.at=='hasil'&&X(V.id).hasil?'hasil':'aturan';
 r.classList.toggle('soal',now=='soal');const sig=[now,V.id,now=='soal'?V.i:'',now=='hasil'?X(V.id).hasil.t:''].join();
 if(now=='soal'&&sig==lihat)return segar();
 if(put(r,now=='daftar'?daftar(fin):now=='aturan'?aturan():now=='hasil'?hasil():now=='soal'?soal()+`<!--${sig}-->`:`<div class="d-none" role="status"><p>${V.bad||'Lagi dinilai...'}</p>${V.bad?`<small>Jawabannya aman. Coba lagi bentar</small>${go('ulangnilai','Coba lagi')}`:''}</div>`)&&sig!=lihat)r.scrollTop=0;
 lihat=sig;if(now=='soal'){pasang();segar()}if(now=='hasil')kunci()}

/* ---------- kumpulin ---------- */
async function kumpulin(habis=false){const id=V.id||aktif();if(!id||!jalan(id)||V.busy=='nilai')return;V.id=id;const p=P(),x=X(id),akhir=x.akhir??=Math.min(Date.now(),x.mulai+p.menit*6e4),per={};let skor=0;
 tutup();V.busy='nilai';V.bad='';draw();
 try{for(const q of p.parts){const r=await nilai(q,U(id).code[q.id],run);per[q.id]=[r.s,r.say];skor+=r.s}}
 catch{V.busy='';V.bad='Python gagal dibuka';return draw()}
 if(x.hasil)x.lalu=[...(x.lalu||[]),[x.hasil.t,x.hasil.skor]].slice(-10);
 x.hasil={t:Date.now(),lama:Math.max(1,Math.round((akhir-x.mulai)/6e4)),skor,dari:total(p),per,habis};delete x.mulai;delete x.akhir;delete x.tes;V.busy='';V.at='hasil';store.save();tell();draw()}
let dlg=null,tell=()=>{};
const tutup=()=>{dlg?.close();dlg?.remove();dlg=null};
function tanya(){const left=P().parts.filter(x=>!penuh(x)).map(x=>x.id);tutup();dlg=document.createElement('dialog');dlg.className='set ask card';dlg.setAttribute('aria-labelledby','u-tt');
 dlg.innerHTML=`<h2 id="u-tt">Kumpulin ${P().name}?</h2><p>${left.length?`Soal ${left.join(', ')} masih kosong. `:''}Sisa waktu ${jam(sisa(V.id))}. Habis dikumpulin, jawabannya gak bisa diubah.</p><div class="ask-b end"><button data-q="no">Batal</button><button class="kill" data-q="ya">Kumpulin</button></div>`;
 dlg.addEventListener('click',e=>{e.stopPropagation();const q=e.target.closest('[data-q]')?.dataset.q;if(q)tutup();if(q=='ya')kumpulin()});dlg.addEventListener('close',()=>{dlg?.remove();dlg=null});
 $('#app').append(dlg);dlg.showModal();$('[data-q=no]',dlg).focus()}
const DO={
 daftar(){V.id='';V.at=''},
 buka(b){V.id=b.dataset.k;V.out={};V.i=Math.min(X(V.id).di||0,P().parts.length-1);V.at=X(V.id).hasil?'hasil':'aturan'},
 aturan(){V.at='aturan'},
 mulai(){if(aktif())return;const u=U(V.id);u.code={};u.at=1;u.ujian={...(u.ujian||{}),mulai:Date.now(),tes:{},di:0};V.i=0;V.out={};store.save();tell();run('').catch(()=>{})},
 ke(b){V.i=+b.dataset.k;X(V.id).di=V.i;store.save()},
 kumpul(){tanya();return true},
 ulangnilai(){V.bad='';kumpulin();return true},
 async jalan(){await pakai(async(p,t)=>{const r=await run(t,{pre:p.pre});const o=r.out.replace(/\n$/,'');return'<div class="cmd">&gt; python jawaban.py</div>'+(o?`<div><span>${esc(o)}</span></div>`:r.error?'':'<div class="cmd">Gak ada output. Panggil fungsinya di dalam print buat nyoba</div>')+(r.error?`<div class="err">${esc(r.error.text||explain(r.error)[0].replace(/<[^>]+>/g,''))}</div>`:'')});return true},
 async tes(){const p=T(),x=X(V.id),n=x.tes?.[p.id]||0;if(n>=TES||V.busy)return true;x.tes={...x.tes,[p.id]:n+1};store.save();
  await pakai(async(p,t)=>{const e=await tes(p,t,run);return e?`<div class="err">${e[0]}</div><div><span>${e[1]}</span></div>`:'<div class="u-ok">Semua contoh lolos</div><div><span>Tes yang dipakai buat nilai lebih banyak. Cek juga angka kecil dan batasnya</span></div>'});return true}};
async function pakai(f){if(V.busy)return;const p=T(),id=V.id,t=jawab(p);V.busy='Sebentar...';segar();let o;try{o=await f(p,t)}catch{o='<div class="err">Python gagal dibuka. Muat ulang halaman ini, jawabannya aman</div>'}
 if(V.busy!='nilai')V.busy='';if(V.id==id&&jawab(p)===t)V.out[p.id]=o;segar()}
export const asking=()=>!!dlg;
/* nerusin ujian yang masih jalan. balikin true kalau ada */
export function lanjut(){const a=aktif();if(!a)return false;DO.buka({dataset:{k:a}});return true}
export const buka=()=>{if(V.busy!='nilai'&&!lanjut())DO.daftar()};
export const html=()=>'<section class="dash card ujian" aria-label="Exams" hidden></section>';
export function start(f){tell=f;const r=root();
 r.addEventListener('click',async e=>{const b=e.target.closest('[data-d]');if(!b||b.disabled||b.dataset.a)return;e.stopPropagation();const d=b.dataset.d,was=document.activeElement==b&&b.matches(':focus-visible');if(await DO[d](b))return;draw();if(was)($('.u-go',r)||$('[data-d]',r))?.focus()});
 r.addEventListener('input',e=>{e.stopPropagation();const n=e.target.dataset?.n;if(n===undefined)return;const p=T();simpan(p.id,n=='t'?e.target.value:JSON.stringify($$('.u-in',r).map(x=>x.value)))});
 r.addEventListener('focusin',e=>e.stopPropagation());
 setInterval(()=>{const a=aktif();if(!a)return;if(sisa(a)<=0){if(V.busy!='nilai'&&!V.bad){V.id=a;kumpulin(true)}}else if(!r.hidden)segar();tell()},1000)}
/* keyboard: panah kiri kanan ganti soal, Enter masuk ke jawaban, Esc keluar, Ctrl Enter tombol biru, Shift Enter Jalanin. sisanya lewat dash.key */
export function key(e,lain){if(dlg){if(/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();const B=$$('[data-q]',dlg);B[B.indexOf(document.activeElement)==0?1:0].focus()}e.stopImmediatePropagation();return}
 const r=root(),on=document.activeElement,ty=on?.matches?.('.u-in,.ed'),mod=e.ctrlKey||e.metaKey,eat=()=>{e.preventDefault();e.stopImmediatePropagation()},press=q=>$(q,r)?.click(),soalan=r.classList.contains('soal');
 if(mod){if(e.key=='Enter'){eat();if(!e.repeat)press('.u-go')}return}
 if(!soalan)return lain(()=>V.id&&!V.busy?press('[data-d=daftar]'):0);
 const lr={ArrowLeft:-1,ArrowRight:1}[e.key];
 if(lr&&(e.altKey||!ty)){eat();if(!e.repeat)press(`.u-tabs [data-k="${V.i+lr}"]`);return}
 if(ty){if(e.key=='Escape'){eat();on.blur()}else if(e.key=='Enter'&&e.shiftKey&&on.matches('.ed')){eat();if(!e.repeat)press('[data-d=jalan]:not(:disabled)')}else if(on.matches('input')&&['ArrowUp','ArrowDown','Enter'].includes(e.key)){eat();const L=$$('.u-in',r),s=on.matches('.u-no')||on.closest('.u-f')&&e.key!='Enter'?2:1,d=e.key=='ArrowUp'?-1:1;L[L.indexOf(on)+d*(e.key=='Enter'?1:s)]?.focus()}return}
 if(e.altKey)return;
 if(e.key=='Enter'&&e.shiftKey){eat();press('[data-d=jalan]:not(:disabled)');return}
 if(e.key=='ArrowUp'||e.key=='ArrowDown'){eat();$('.u-q',r).scrollBy(0,e.key=='ArrowUp'?-90:90);return}
 if(e.key=='Enter'&&!on?.matches?.('[data-d]')||e.key.length==1&&e.key!=' '){const f=$('.ed,.u-in',r);if(e.key=='Enter')eat();else e.stopImmediatePropagation();f?.focus()}}
