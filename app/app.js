import {$,$$,ic,I,LOGO,spinLogo,calm,put,fadeIn,token} from './base.js';
import {FLY,glide,stop,verdict,swapCode,swapEnd} from './motion.js';
import {start,hideTip} from './view.js';
import {hi,spot,editor} from './code.js';
import {UNITS,STEPS,ABOUT,DOING} from './units.js';
import {esc,explain,judge,judgePaper,paper,asks,tell} from './check.js';
import {run as python,trace,known,isReady} from './engine.js';
import * as store from './store.js';
import * as settings from './settings.js';
import * as sync from './sync.js';
import * as akun from './akun.js';
import * as login from './login.js';
import * as dash from './dashboard.js';
import * as mist from './mistakes.js';
import * as pola from './patterns.js';
import * as ujian from './ujian.js';
import {kisi} from './kisi.js';
import {kotak,gambar} from './panah.js';
import {note,misses} from './salah.js';
import {APP_VERSION,CREDIT} from './version.js';

/* ---------- keadaan ----------
 * page  learn | play | bank | miss | ujian | dash   u, step  unit dan langkah (8 = selesai)
 * ver   versi kode (Liat)     p        halaman di langkah Paham
 * tr    {res,notes,s}         kode yang lagi ditonton per baris. s = -1 artinya belum mulai
 * redo  {v, home}             lagi ngulang soal dari catatan: varian soalnya, dan unit yang tadinya dibuka
 * ran   hasil Jalanin terakhir, belum ditonton */
const S={page:'learn',u:0,step:0};
const fresh=()=>({ver:0,p:0,tr:null,ran:null,busy:'',tried:[],told:false,wrong:0,win:false,msg:null,set:[],un:[],re:[],ans:'',sent:null,dead:'',redo:null});
Object.assign(S,fresh());
const U=()=>UNITS[S.u],P=()=>store.unit(U().n);
const KIND=['ask','liat','paham','susun','ubah','benerin','bikin','kertas'];
const kindOf=()=>S.page=='learn'?KIND[S.step]||'end':S.page;
const vi=()=>S.redo?S.redo.v:P().v[S.step]||0;                                  /* varian soal yang lagi dipakai */
const Q=()=>{const l=U()[kindOf()];return Array.isArray(l)?l[vi()%l.length]:null};
/* poin = lagi baca penjelasan di Paham. editornya bebas dipakai coba coba, mulai dari contoh poin itu, dan gak dinilai */
const poin=()=>kindOf()=='paham'&&!quizOn();
const eg=()=>{const x=pages()[S.p][2],v=U().ver[x.v];return{code:x.c??v.code,inp:x.inp||(x.c===undefined?v.inp:0)||[]}};
const free=()=>S.page=='play'||poin();
const writes=()=>['ubah','benerin','bikin','play'].includes(kindOf())||poin();
/* nomor poinnya dihitung dari belakang, soalnya halaman "Tadi kamu nebak" kadang ada kadang enggak */
const draftKey=()=>poin()?'2-'+(pages().length-S.p):(S.redo?'ulang-':'')+S.step+'-'+vi();   /* ngulang punya coretan sendiri, jadi kode lamanya gak ketimpa */
const draft=()=>S.page=='play'?store.ui().play??PLAY:P().code[draftKey()]??(poin()?eg():Q()).code;
const keepDraft=t=>{if(S.page=='play')store.ui().play=t;else P().code[draftKey()]=t;S.ran=null;S.msg=null;store.save()};
const PLAY='a = 1\nb = a + 1\nprint(b)';

/* halaman Paham: kenapa tebakan pertamanya salah (kalau salah), poin-poin, lalu satu pertanyaan */
const pages=()=>{const f=P().first,o=U().ask.opts[f];return[...(o&&f!=U().ask.r?[[`Tadi kamu nebak “${esc(o[0])}”`,o[2],{v:0,l:[],n:{}}]]:[]),...U().points]};
const quizOn=()=>kindOf()=='paham'&&S.p>=pages().length;
const mc=()=>kindOf()=='ask'?U().ask:quizOn()?U().quiz:null;
const solved=()=>mc()?S.tried.includes(mc().r):S.win;

function code(){const k=kindOf();
 if(k=='susun')return S.told||S.win?Q().lines.join('\n'):S.set.map(i=>bag()[i]).join('\n');
 if(writes())return S.told?Q().sol:draft();
 if(k=='kertas')return Q().code;
 if(quizOn())return U().quiz.code;
 if(k=='paham'||k=='end')return U().ver[1].code;
 return U().ver[S.ver].code}
/* potongan diacak, tapi acakannya tetap buat soal yang sama */
const bag=()=>{const a=[...Q().lines,...Q().extra],n=a.length;return a.map((x,i)=>[(i*3+2+vi())%n+(i*.01),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])};
/* yang diketik tiap kali program nanya. di Visualizer diisi sendiri, di pelajaran udah disiapin */
const nanya=()=>free()&&/\binput\s*\(/.test(draft());
const answers=()=>S.ans||(poin()?eg().inp.join('\n'):'');
const typedIn=()=>free()?(nanya()&&answers()?answers().replace(/\n$/,'').split('\n'):[]):(kindOf()=='liat'?U().ver[S.ver].inp:Q()?.inp)||[];
const wanted=q=>goal(q.inp?`Output yang dicari kalau diketik ${q.inp.map(esc).join(' lalu ')}`:'Output yang dicari',q.out);
const res=()=>S.tr?.res||S.ran;
const at=()=>S.tr?S.tr.s:S.ran?S.ran.steps.length-1:-1;
const cur=()=>S.tr&&S.tr.s>=0?S.tr.res.steps[S.tr.s]:null;

/* ---------- bagian tutor ---------- */
const btn=(a,x,i,o={})=>{const g=i?ic(I[i],18,2.2).replace('<svg',`<svg class="${i}"`):'';return `<button class="btn ${o.s?'s':''}" data-a="${a}" ${S.busy||o.off?'disabled':''}><span class="cap">${i=='up'||i=='spin'?g+x:x+g}</span></button>`};
const lnk=(a,x)=>`<button class="lnk" data-a="${a}" ${S.busy?'disabled':''}>${x}</button>`;
/* tombol selalu di dasar panel: kiri mundur, kanan maju. tautan di atasnya, jadi tombolnya gak pernah geser */
const row=(...x)=>{const a=x.flat().filter(Boolean),L=a.filter(h=>h.startsWith('<button class="lnk"')),B=a.filter(h=>!L.includes(h)).sort((p,q)=>/class="btn s"/.test(q)-/class="btn s"/.test(p));
 return `<div class="row">${L.length?`<div class="links">${L.join('')}</div>`:''}${B.length?`<div class="btns">${B.join('')}</div>`:''}</div>`};
const head=(t,r='')=>`<h2 class="at">${t}<span>${r}</span></h2>`;
/* contoh kode di tiap poin Paham, gaya VS Code: barisnya disorot, catatannya di ujung baris, output-nya di bawah */
const example=x=>{const c=(x.c??U().ver[x.v].code).split('\n');
 return `<figure class="eg" aria-label="Contoh kode"><div class="eg-t"><span class="py">py</span>contoh.py</div><div class="eg-c">${c.map((t,i)=>`<div class="egl ${x.l.includes(i+1)?'on':''}"><span>${i+1}</span><pre>${hi(t)}</pre>${x.n[i+1]?`<em>${esc(x.n[i+1])}</em>`:''}</div>`).join('')}</div>${x.t?`<table>${x.t.map((r,i)=>`<tr>${r.map(d=>i?`<td>${esc(d)}</td>`:`<th>${esc(d)}</th>`).join('')}</tr>`).join('')}</table>`:x.o!==undefined?`<div class="eg-o"><small>Output</small>${esc(x.o).replace(/\n/g,'<br>')}${x.e?`<br><b>${x.e}</b>`:''}</div>`:''}${x.b?`<div class="eg-b">${gambar(x.b.v.map(v=>[...v,'']),x.b.h,x.b.o)}</div>`:''}</figure>`};
const task=([a,b])=>`<p class="txt short-t">${a}${b?`<small>${b}</small>`:''}</p>`;
const goal=(t,x)=>`<div class="goal well"><small>${t}</small>${esc(x).replace(/\n/g,'<br>')}</div>`;
const say=()=>{const m=S.msg;if(!m)return'';return `<p class="hint tight ${S.told?'':S.win?'win':'lose'}" role="status">${m.v?`<b class="verdict">${m.v}</b>`:''}${m.t[0]}<small>${m.t[1]}</small>${m.h?`<small>${m.h}</small>`:''}</p>`};

/* lagi ngulang: kasih tau soalnya masih di catatan atau udah keluar */
const redoSay=()=>!S.redo?'':S.told||S.wrong?'Masih di catatan. Ulang sampai sekali coba langsung bener':'Langsung bener, soal ini beres';
const more=()=>S.redo?btn('redo','Coba lagi'):btn('other','Soal lain');
const todo=()=>misses(store.data().units).filter(x=>!x.ok);
/* soal berikutnya di catatan, lanjut dari yang sekarang lalu muter ke atas */
const nextMiss=()=>{const L=todo(),me=x=>x.i==S.u&&x.s==S.step&&x.v==vi(),pos=x=>x.i*1e4+x.s*100+x.v,at=S.u*1e4+S.step*100+vi(),R=L.filter(x=>!me(x));return R.find(x=>pos(x)>at)||R[0]};
function choices(q,done){const last=S.tried.at(-1),wrong=S.tried.filter(i=>i!=q.r).length,ok=solved();
 return `<h2 class="q">${q.q}</h2><div class="opts">${q.opts.map((o,i)=>{const t=S.tried.includes(i);return `<button data-a="opt" data-i="${i}" class="${t?(i==q.r?S.told?'shown':'good':'bad'):ok?'rest':''}" ${t||ok?'disabled':''}><kbd>${'ABCD'[i]}</kbd><span>${esc(o[0])}</span>${t?ic(i==q.r?I.ok:I.x,22,2.5):''}</button>`}).join('')}</div>
 <p class="hint ${last===undefined?'idle':S.told?'':last==q.r?'win':'lose'}">${last===undefined?'':`<b class="verdict">${S.told?'The answer':last==q.r?'Correct!':'Not quite'}</b>${q.opts[last][1].map(esc).join('<br>')}${ok&&redoSay()?`<small>${redoSay()}</small>`:''}`}</p>
 ${row(done(ok),wrong>=2&&!ok&&lnk('tell','Liat jawabannya'))}`}

const asked=()=>nanya()?`<p class="${poin()?'hint tight':'txt short-t'}"><small>Kodenya nanya lewat <code>input()</code>. Tulis jawabannya di sini, satu baris satu</small></p><textarea class="ans" aria-label="Jawaban buat input" spellcheck="false">${esc(answers())}</textarea>`:'';
/* satu langkah yang lagi ditonton */
function watching(){const {res:r,s,notes}=S.tr,c=cur(),n=r.steps.length,end=s>=n-1;
 if(!c)return head('Belum ada yang jalan')+`<p class="txt">${explain(r.error)[0]}<small>${explain(r.error)[1]}</small></p>`+row(btn('leave','Balik ke kode'));
 const t=notes?.[s]||(c.k=='error'?explain(r.error):tell(c)),more=end&&r.full?'<small>Cuma 1000 langkah pertama yang ditampilin</small>':'';
 const liat=kindOf()=='liat',back=btn('back','Mundur','up',{s:1,off:s==0&&!(liat&&S.ver)}),lv=poin()?'Balik ke poin':'Balik ngedit',fwd=btn('next',end&&liat&&!S.ver?'Ganti kodenya':'Maju','down',{off:end&&!(liat&&!S.ver)});
 let R;if(kindOf()=='liat')R=row(back,fwd,end&&S.ver&&lnk('swap',U().sw.btn[1]));
 else R=row(back,end&&S.told&&!mc()?more():end&&stuck()?btn('leave',lv):fwd,!(end&&stuck())&&lnk('leave',writes()?lv:'Balik ke soal'));
 return head(`Baris ${c.l}`,`${s+1} dari ${n}`)+`<p class="txt">${t[0]}<small>${t[1]}</small>${more}</p>`+R}

function box(){const k=kindOf(),q=Q();
 if(S.dead)return head('Python gagal dibuka')+`<p class="txt">Muat ulang halaman ini<small>Kalau masih gagal, tutup lalu buka lagi appnya. ${esc(S.dead)}</small></p>`;
 if(S.tr&&(S.tr.s>=0||!S.tr.res.steps.length))return watching();
 if(k=='ask')return choices(U().ask,()=>'');
 if(k=='liat'){const w=U().sw,v=U().ver[S.ver],[o,n]=[w.old,w.nw],up=btn('back','Mundur','up',{s:1,off:!S.ver});
  if(!S.ver)return `<p class="txt">${S.busy||'Siap dijalanin'}<small>Satu klik, satu baris</small></p>`+row(up,btn('next','Mulai','down'));
  return `<h2 class="q">Baris ${w.l} udah diganti</h2><div class="diff"><span class="old">${esc(o)}</span>${ic(I.fwd,20,2.2)}<span class="new">${esc(n)}</span></div><p class="txt">${v.ask[0]}<small>${v.ask[1]}</small></p>`+row(up,btn('next','Mulai','down'))}
 if(k=='paham'){const L=pages(),n=L.length+1;if(!quizOn())return head(`Poin ${S.p+1}`,`${S.p+1} dari ${n}`)+`<p class="txt">${L[S.p][0]}<small>${L[S.p][1]}</small></p>`+example(L[S.p][2])+asked()+row(btn('back','Mundur','up',{s:1,off:!S.p}),btn('next',S.p+2<n?'Maju':'Jawab soal','down'));
  return choices(U().quiz,ok=>[...S.redo?[S.told&&more()]:[btn('back','Mundur','up',{s:1}),btn('next','Maju','down',{off:1})],ok&&lnk('watch','Liat per baris')])}
 if(k=='susun'){const free=bag().map((x,i)=>[x,i]).filter(([,i])=>!S.set.includes(i)),over=S.win||S.told;
  return task(['Pilih potongan buat masukin ke kode',S.msg?'':'Ada satu yang gak kepakai'])+wanted(q)+(over?'':`<div class="pool">${free.map(([x,i])=>`<button class="piece" data-a="add" data-i="${i}">${hi(x)}</button>`).join('')}</div>`)+say()+
  row(S.win?'':S.told?more():S.set.length>0&&btn('check',S.busy||'Cek jawaban'),over&&lnk('watch','Liat per baris'),!over&&S.wrong>=2&&lnk('tell','Liat jawabannya'))}
 if(k=='play')return head('Visualizer')+task(['Tempel atau ketik kode apa aja di kiri','Jalanin per baris, terus liat isi variabelnya berubah'])+asked()+say()+row(btn('watch',S.busy||'Per baris'),btn('try','Jalanin','',{s:1}));
 if(writes()){
  return task(q.task)+(q.out&&k!='bikin'?wanted(q):'')+say()+
  row(S.win?'':S.told?more():btn('check',S.busy||'Cek jawaban'),!S.win&&!S.told&&btn('try','Jalanin','',{s:1}),(S.ran||S.win||S.told)&&lnk('watch','Liat per baris'),!S.win&&!S.told&&S.wrong>=2&&lnk('tell','Liat jawabannya'),!S.win&&!S.told&&k!='bikin'&&P().code[draftKey()]!==undefined&&P().code[draftKey()]!==q.code&&lnk('undo','Kode awal'))}
 if(k=='kertas'){const over=S.win||S.told;
  return task(['Ambil kertas, jalanin kodenya di kepala',S.msg?'Berhenti karena error? Tulis <code>Error</code> di baris terakhir':'Tulis output-nya, satu baris satu. Kalau berhenti karena error, tulis <code>Error</code> di baris terakhir'])+`<textarea class="ans" aria-label="Output menurut kamu" spellcheck="false" ${over?'readonly':''}>${esc(S.ans)}</textarea>`+say()+
  row(S.win?'':S.told?more():btn('check',S.busy||'Cek jawaban'),over&&lnk('watch','Liat per baris'),!over&&S.wrong>=2&&lnk('tell','Liat jawabannya'))}
 /* selesai */
 const miss=STEPS.filter((_,i)=>!P().now[i]);
 return `<h2 class="q">${miss.length?`Tinggal ${miss.join(', ')}`:`Unit ${U().n} selesai`}</h2><p class="txt short-t">Coba jelasin ini pakai kata-katamu sendiri<small>${U().points.map(p=>p[0]).join('<br>')}</small></p>`+
 row(miss.length>0&&btn('miss',`Kerjain ${miss[0]}`),lnk('again','Ulang unit ini'))}

/* pindah langkah: selalu dua tombol ini, selalu di tempat yang sama. biru = langkah ini udah beres, lanjut */
const ready=()=>S.page=='learn'&&S.step<8&&(S.redo?!S.told&&solved():!!P().now[S.step]);
const stuck=()=>writes()&&!S.told&&!S.win&&!ready();
/* selalu unit sesudahnya, mulai dari Tebak. di unit terakhir: unit paling awal yang belum selesai */
const nextUnit=()=>S.u<UNITS.length-1?S.u+1:UNITS.findIndex((u,i)=>i!=S.u&&!store.finished(u.n));
function dock(){if(S.page!='learn')return'';const b=(a,small,name,side,o='')=>{const g=`<i>${ic(side=='l'?I.bwd:I.fwd,18,2.4)}</i>`,m=`<span>${name}</span>`;return `<button class="hopb ${side} ${o.c||''}" data-a="${a}" aria-label="${small}: ${name}" ${o.d||''}>${side=='l'?g+m:m+g}</button>`},n=S.step;
 if(S.redo){const x=nextMiss(),c=ready()?'ready':'';return b('page','Balik','Mistakes','l',{d:'data-i="miss"'})+(x?b('redo','Berikutnya','Soal berikutnya','r',{c,d:`data-i="${x.i}" data-k="${x.key}"`}):c?b('page','Balik','Selesai','r',{c,d:'data-i="miss"'}):'')}
 const L=n>0?b('prev',`Langkah ${n}`,STEPS[n-1],'l'):'<span></span>',k=nextUnit();
 return L+(n<8?b('go',n<7?`Langkah ${n+2}`:'Terakhir',STEPS[n+1]||'Selesai','r',{c:ready()?'ready':''}):k>=0?b('unit',`Unit ${UNITS[k].n}`,UNITS[k].title,'r',{c:P().now.every(Boolean)?'ready':'',d:`data-i="${k}" data-s="0"`}):'')}
const here=()=>S.page=='learn'?`<b>${S.step<8?S.step+1:ic(I.ok,18,2.8)}</b><p>${STEPS[S.step]||'Selesai'}<small>${ABOUT[S.step]}</small></p>`:'';
/* ---------- isi variabel ---------- */
const cell=(k,v,c='')=>`<div class="cell ${c}" data-var="${esc(k)}"><i>${esc(k)}</i><b><span data-val>${esc(v)}</span></b></div>`;
const ST={idle:'Belum jalan',ready:'Siap dipanggil',live:'Lagi jalan',wait:ic('<path d="M8.500 5v14M15.500 5v14"/>',16,2.4)+'Nunggu',end:ic('<path d="M4 12.500l5 5L20 6.500"/>',16,2.6)+'Selesai',err:ic('<path d="M6 6l12 12M18 6L6 18"/>',16,2.6)+'Berhenti'};
function zones(){const r=res(),s=at(),out=[],all=r?.steps||[],c=all[s];
 const names=ok=>{const o=[];for(const st of all)for(const f of st.frames)if(ok(f))for(const [k] of f.vars)if(!o.includes(k))o.push(k);return o};
 const fill=(f,ns)=>ns.map(k=>{const v=f?.vars.find(x=>x[0]==k);return cell(k,v?v[1]:'?',v?'':'none')}).join('');
 const top=c?.frames.at(-1),done=!!S.ran&&!S.tr;
 const mainSt=!c?(r?.error?'err':'idle'):top.id==0?(c.k=='error'?'err':done?'end':'live'):c.k=='error'?'err':'wait';
 const mn=names(f=>f.id==0);
 out.push({key:0,who:['Kode utama','di luar fungsi'],st:mainSt,body:fill(c?.frames[0],mn)||'<span class="empty">Belum ada variabel</span>'});
 /* lambda gak punya nama, jadi gak ada di daftar def */
 const lam=all.some(x=>x.frames.some(f=>f.fn=='<lambda>'))?[['<lambda>']]:[],nama=fn=>fn=='<lambda>'?'Lambda':`Fungsi ${esc(fn)}`;
 for(const [fn] of [...r?.defs||[],...lam]){if(out.some(z=>z.fn==fn))continue;const ns=names(f=>f.fn==fn&&f.id),live=c?c.frames.filter(f=>f.fn==fn&&f.id):[];
  /* rekursi dalam: mesin cuma ngirim sebagian panggilan, yang di tengah diringkas jadi satu baris */
  if(live.length)live.forEach((f,i)=>{const deep=c.skip&&c.frames.indexOf(f)>3?c.skip:0;
   if(deep&&!out.some(z=>z.key=='skip'))out.push({key:'skip',who:[`${deep} panggilan lagi`,'gak ditampilin'],st:'wait',body:''});
   out.push({fn,key:f.id,who:[nama(fn),live.length>1?`panggilan ke-${i+1+deep}`:'di dalam fungsi'],st:f==top?(c.k=='error'?'err':'live'):'wait',say:f==top&&c.k=='return'&&c.ret.length<13?`Ngirim ${esc(c.ret)}`:'',body:fill(f,ns)+'<span class="exit"></span>'})});
  else{let last=null;for(let i=s;i>=0&&!last;i--)last=all[i].frames.findLast(f=>f.fn==fn&&f.id);
   out.push({fn,key:last?last.id:fn,who:[nama(fn),'di dalam fungsi'],st:last?'end':s<0?'idle':'ready',body:ns.map(k=>{const v=last?.vars.find(x=>x[0]==k);return cell(k,v?v[1]:'?',v?'gone':'none')}).join('')+'<span class="exit"></span>'})}}
 return out}

/* paling banyak berapa baris yang bakal muncul di panel variabel. dihitung dari seluruh jalannya kode, biar ukurannya gak ganti di tengah */
/* nested loop di dalam fungsi yang variabelnya banyak: panelnya dirapetin biar grid-nya tetap keliatan */
const rame=r=>r?.facts?.nest?.length==1&&r.steps.some(s=>s.frames.at(-1).vars.length>(s.frames.length>1?3:phone.matches?2:99));
const tallest=r=>!r?0:r.tall??=Math.max(0,...r.steps.map(s=>s.frames.length+r.defs.filter(d=>!s.frames.some(f=>f.fn==d[0])).length+(s.skip?1:0)));

/* catatan kecil di ujung baris kode */
function inline(){const r=S.tr?.res,s=at(),m=new Map();if(!r||s<0)return m;const c=r.steps[s],alive=new Set(c.frames.map(f=>f.id));
 for(let i=0;i<=s;i++){const x=r.steps[i],f=x.frames.at(-1);if(x.isi&&alive.has(f.id))m.set(x.l,x.isi.join(' = '));if(!alive.has(f.id)||!['assign','for','call'].includes(x.k)||!x.set?.length)continue;
  m.set(x.l,x.set.map(k=>`${k} = ${(f.vars.find(v=>v[0]==k)||[])[1]}`).join(', '))}
 /* rekursi: yang nunggu bisa ada di baris yang sama dengan yang lagi jalan. yang jalan yang menang */
 if(c.k!='call')m.delete(c.frames.slice(0,-1).some(f=>f.line==c.l)?c.l:0);c.frames.slice(0,-1).forEach((f,i)=>f.line&&f.line!=c.l&&m.set(f.line,`nunggu ${c.frames[i+1].fn.replace(/[<>]/g,'')} selesai`));return m}

function term(){const r=res(),s=at(),c=S.tr?cur():null;if(!r)return'<div class="cmd">&gt; python '+(poin()?'coba':'latihan')+'.py</div>';
 const upto=S.tr?c?c.out:0:r.out.length,from=c?(S.tr.s?r.steps[s-1].out:0):0,L=r.out.slice(0,upto).replace(/\n$/,'').split('\n'),has=upto>0;
 const err=r.error&&(S.tr?!r.steps.length||c?.k=='error':true)?r.error.text||explain(r.error)[0]:'';
 return'<div class="cmd">&gt; python '+(poin()?'coba':'latihan')+'.py</div>'+(has?L.map((x,i)=>`<div ${i==L.length-1&&c&&upto>from?'data-m="out"':''}><span>${esc(x)||' '}</span></div>`).join(''):'')+(err?`<div class="err">${esc(err)}</div>`:'')}

/* ---------- kerangka ---------- */
const phases=[...new Set(UNITS.map(u=>u.phase))];
/* phase yang lagi kebuka. yang dipakai sekarang otomatis kebuka */
const folds=new Set();let foldAt=-1;
/* HP: unit di sidebar diklik, langkahnya muncul di kartu sebelah kanannya. pilih = unit yang lagi dibuka, -1 = ketutup */
let pilih=-1;
function langkah(){const on=pilih>=0&&phone.matches,e=$('.langkah');$('.nav').classList.toggle('sorot',on);e.classList.toggle('on',on);e.inert=!on;
 $$('.units [data-a=unit]').forEach(b=>{b.classList.toggle('pilih',on&&+b.dataset.i==pilih);phone.matches?b.setAttribute('aria-expanded',on&&+b.dataset.i==pilih):b.removeAttribute('aria-expanded')});
 if(!on)return;const u=UNITS[pilih],s=store.unit(u.n),at=pilih==S.u&&S.page=='learn'&&!S.redo?S.step:s.at||0;e.setAttribute('aria-label',`Langkah Unit ${u.n}`);
 put(e,`<h3>Unit ${u.n}</h3>`+STEPS.map((x,i)=>`${DOING[i]!=DOING[i-1]?`<p class="jenis" data-k="${DOING[i]}">${DOING[i]}</p>`:''}<button data-a="loncat" data-i="${i}" class="${i==at?'cur':s.now[i]?'done':''}" ${i==at?'aria-current="step"':''}><i aria-hidden="true">${s.now[i]&&i!=at?ic(I.ok,12,3.4):i+1}</i>${x}</button>`).join(''))}
const MENU='<path d="M4 7h16M4 12h16M4 17h16"/>';
function shell(){$('#app').innerHTML=`<nav class="nav card low" lang="en" aria-label="Main menu"><button class="shut" data-a="rail" aria-label="Close menu">${ic(I.x.replace(/pathLength="1" /g,''),22,2.2)}</button><div class="brand">${LOGO}<div class="name"><span role="img" aria-label="CS1010S"><b aria-hidden="true">CS1010S</b></span><p class="made">${CREDIT} · ${APP_VERSION}</p></div></div>
 ${[['learn','Learn','Main'],['play','Visualizer','Practice'],['bank','Patterns',''],['miss','Mistakes',''],['ujian','Exams','']].map(([i,t,h])=>`${h?`<h2>${h}</h2>`:''}<button data-tip="${t}" aria-label="${t}" data-a="page" data-i="${i}">${ic(i=='miss'?I.book:i=='ujian'?I.exam:I[i])}<span>${t}</span>${i=='miss'?'<span class="sisa" hidden></span>':i=='ujian'?'<span class="sisa lama" hidden></span>':''}</button>`).join('')}
 <div class="units">${phases.map((p,k)=>`<button class="ph" data-tip="${p}" data-a="fase" data-i="${k}" aria-controls="ph-${k}">${ic('<path d="M9 5l7 7-7 7"/>',16,2.4)}<strong>${p}</strong><small></small></button><div class="ph-b" id="ph-${k}"><div>${UNITS.map((u,i)=>u.phase==p?`<button data-tip="${u.title}" data-a="unit" data-i="${i}"><b>${u.n}</b><strong>${u.title}</strong><em hidden aria-label="selesai">${ic(I.ok,13,3.4)}</em></button>`:'').join('')}</div></div>`).join('')}</div>
 <div class="foot">${akun.owner()?`<button data-tip="Dashboard" aria-label="Dashboard" data-a="page" data-i="dash">${ic(I.dash)}<span>Dashboard</span></button>`:''}<button data-tip="Settings" aria-label="Settings" data-a="set">${ic(I.set)}<span>Settings</span></button><p id="msg" role="status"></p><button class="fold" data-a="rail">${ic(I.fold)}</button></div></nav>
<div class="langkah" role="group"></div>
<div class="scrim" data-a="rail" aria-hidden="true"></div>
<main><header class="top card"><button class="burger" data-a="rail" aria-label="Open menu" aria-expanded="false">${ic(MENU)}</button><div class="ttl"><div class="ttl-r"><h1></h1><button class="live-p" data-a="cloud"><i class="ss-dot" aria-hidden="true"></i><span></span></button></div><p data-r="sub"></p></div><ol class="steps" aria-label="Progres pelajaran">${STEPS.map((x,i)=>`<li><button data-a="step" data-i="${i}"><i aria-hidden="true"><svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7l2.8 2.8 5.200-6"/></svg></i>${x}</button></li>`).join('')}<li class="bar" aria-hidden="true"></li></ol></header>
 <div class="desk"><div class="grip col g-col" role="separator" tabindex="0" aria-orientation="vertical" aria-label="Lebar kode dan tutor"></div>
 <div class="ide card"><section class="vs" aria-label="Kode"><div class="tabs"><div class="tab"><span class="py">py</span><span data-r="file">latihan.py</span></div><div class="runs" data-r="runs"></div><div class="ver" role="group" aria-label="Versi kode"><button data-a="pick" data-i="0"></button><button data-a="pick" data-i="1"></button></div></div><div class="lines"></div></section><div class="grip row g-code" role="separator" tabindex="0" aria-orientation="horizontal" aria-label="Tinggi kode dan hasil"></div><div class="panel">
 <div class="see" role="group" aria-label="Hasil"><button data-a="see" data-i="out">Output</button><button data-a="see" data-i="memo">Variabel</button></div><section class="out" aria-label="Output"><h2>Output</h2><div class="term"data-r="term"></div></section><section class="memo" aria-label="Variabel"><h2>Variabel</h2><div data-r="zones"></div><div data-r="kisi"></div><div data-r="panah"></div></section></div></div>
 <section class="tutor card" aria-label="Tutor"><header class="here" data-r="here"></header><div class="box" data-r="box"><div class="body" data-r="body" aria-live="polite"></div><div data-r="acts"></div></div><div class="dock" data-r="dock"></div></section><section class="dash card" aria-label="Dashboard" hidden></section><section class="dash card salah" aria-label="Mistakes" hidden></section><section class="dash card pola" aria-label="Patterns" hidden></section>${ujian.html()}</div></main>${settings.html()}`}

/* baris kode: dibikin ulang cuma kalau kodenya atau caranya dipakai berubah */
function lines(text,edit,build){const L=$('.lines'),sig=JSON.stringify([edit||text,build,draftKey(),S.u,S.page]);
 const rows=t=>t.split('\n').map((x,i)=>`<div class="ln" data-l="${i+1}"><span class="n">${i+1}</span><pre>${hi(x)}</pre><span class="iv"></span></div>`).join('');
 if(L._sig===sig)return;L._sig=sig;L.classList.toggle('edit-on',!!edit);L.classList.toggle('build',!!build);
 if(build){L.innerHTML=(S.set.length?S.set.map((i,k)=>`<div class="ln" data-l="${k+1}" data-a="take" data-i="${i}" role="button" tabindex="0"><span class="n">${k+1}</span><pre>${hi(bag()[i])}</pre><span class="iv">klik buat balikin</span></div>`).join(''):'')+'<div class="slot">Baris berikutnya masuk ke sini</div>';return}
 L.innerHTML='<div class="hl"></div><div class="rows">'+rows(text)+'</div>';
 if(edit){const ed=editor(text,t=>{const had=S.msg||S.ran,ask=nanya();keepDraft(t);$('.rows',L).innerHTML=rows(t);if(had||ask!=nanya())paint();else{runs();aim()}});L.append(...ed)}}

/* editor di Paham: jalanin dari sini, biar tombol biru tetap buat lanjut baca */
function runs(){const on=poin()&&!S.tr,off=S.busy?'disabled':'';put($('[data-r=file]'),poin()?'coba.py':'latihan.py');
 put($('[data-r=runs]'),on?`${draft()!==eg().code?`<button data-a="undo" ${off}>Kode awal</button>`:''}<button data-a="watch" ${off}>Per baris</button><button data-a="try" ${off}>${ic(I.play,15,2.2)}Jalanin</button>`:'')}
let adv=false,seenAt=null;
const see=x=>{$('.desk').dataset.see=x;$$('.see button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==x))};
function paint(){const k=kindOf(),c=cur(),act=document.activeElement?.dataset?.a,inBox=$('[data-r=box]').contains(document.activeElement),inAns=document.activeElement?.matches?.('.ans')&&document.activeElement.selectionEnd,play=S.page=='play',miss=S.page=='miss',bank=S.page=='bank',uji=S.page=='ujian',off=S.page!='learn'||!!S.redo,board=S.page=='dash'||miss||bank||uji;
 const t=play?'Visualizer':miss?'Mistakes':bank?'Patterns':uji?'Exams':board?'Dashboard':U().title;/* laptop: judul unit. HP: nomor unitnya aja, langkahnya udah keliatan dari garis progres */
 put($('h1'),`<span class="lap">${t}</span><span class="hp">${off&&!S.redo?t:`Unit ${U().n}`}</span>`);document.title='CS1010S: '+t;put($('[data-r=sub]'),play?'Tempel kode, jalanin per baris':miss?'Soal yang pernah salah':bank?'Pola kode yang kepakai terus':uji?'Simulasi dengan waktu asli':board?'Progres semua orang':S.redo?`Ngulang soal dari Unit ${U().n}`:`Unit ${U().n}, ${U().phase}`);
 langkah();$('.steps').hidden=off;
 $$('.steps li:not(.bar)').forEach((e,i)=>{e.className=i==S.step?'cur':P().now[i]?'done':'';const b=e.firstChild;i==S.step?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
 $('.steps .bar').style.transform=`scaleX(${Math.min(S.step,7)/7})`;
 $$('.nav [data-a=page]').forEach(b=>b.dataset.i==(S.redo?'miss':S.page)?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $$('.nav [data-a=unit]').forEach(b=>{const i=+b.dataset.i;!off&&i==S.u?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');$('em',b).hidden=!store.finished(UNITS[i].n)});
 {const n=todo().length,b=$('.sisa');put(b,String(n));b.hidden=!n;b.setAttribute('aria-label',`${n} perlu diulang`)}
 if(S.u!==foldAt){foldAt=S.u;folds.add(phases.indexOf(U().phase))}
 $$('.ph').forEach((b,i)=>{const on=folds.has(i),L=UNITS.filter(u=>u.phase==phases[i]),d=L.filter(u=>store.finished(u.n)).length;b.setAttribute('aria-expanded',on);b.nextElementSibling.inert=!on;b.classList.toggle('has',!off&&U().phase==phases[i]);b.classList.toggle('full',d==L.length);put($('small',b),`${d}/${L.length}`)});
 /* daftar unit bisa digeser kalau layarnya pendek. unit yang lagi dibuka selalu keliatan */
 const un=$('.units'),ub=$('.units [aria-current]');if(ub&&un._u!==S.u){un._u=S.u;const a=ub.offsetTop-un.offsetTop;if(a<un.scrollTop+30||a+ub.offsetHeight>un.scrollTop+un.clientHeight)un.scrollTop=a-un.clientHeight/2}
 /* dashboard nutupin meja. tombol di baliknya dikosongin, biar gak kepencet lewat keyboard */
 $('.desk').classList.toggle('board',board);$('.dash').hidden=!board||miss||bank||uji;$('.ujian').hidden=!uji;if(uji)ujian.draw(store.finished);lama();pola.root().hidden=!bank;if(bank)pola.draw(store.finished,n=>UNITS.findIndex(u=>u.n==n));mist.root().hidden=!miss;if(miss)mist.draw(misses(store.data().units));if(board){['body','acts','dock','here'].forEach(r=>put($(`[data-r=${r}]`),''));return}
 $('.desk').classList.toggle('idle',!res());$('.desk').classList.toggle('paper',k=='kertas'&&!S.tr);$('.desk').classList.toggle('poin',k=='paham'&&!quizOn());
 const V=$('.ver');V.hidden=k!='liat';if(k=='liat'){V.classList.toggle('ret',S.ver==1);$$('button',V).forEach((b,i)=>{put(b,esc(U().ver[i].label));b.setAttribute('aria-pressed',i==S.ver)})}
 lines(code(),writes()&&!S.tr&&!S.told?draftKey():'',k=='susun'&&!S.win&&!S.told);
 const L=$('.lines'),sl=k=='liat'?U().sw.l:0;$$('.ln').forEach(e=>e.classList.toggle('swl',+e.dataset.l==sl));L.classList.toggle('changed',k=='liat'&&!!S.ver);
 const H=box(),cut=H.lastIndexOf('<div class="row">'),B=$('[data-r=body]');if(put(B,cut<0?H:H.slice(0,cut))){if(c)$$('.at,.txt').forEach(e=>fadeIn(e,{d:180}));B.scrollTop=$('.verdict',B)?B.scrollHeight:0}
 put($('[data-r=acts]'),cut<0?'':H.slice(cut));put($('[data-r=here]'),here());const was=!!$('.dock .ready');put($('[data-r=dock]'),dock());
 if(!was&&!turning&&$('.dock .ready')&&!calm())$('.dock .ready').animate([{transform:'scale(1)'},{transform:'scale(1.06)',offset:.4},{transform:'scale(1)'}],{duration:480,delay:260,easing:'ease-out'});const said=put($('[data-r=term]'),term());
 const T=$('.term');T.scrollTop=T.scrollHeight;
 /* isi variabel */
 const Z=zones(),zb=$('[data-r=zones]');while(zb.children.length>Z.length)zb.lastChild.remove();
 while(zb.children.length<Z.length)zb.insertAdjacentHTML('beforeend','<div class="zone"><p class="who"></p><div class="cells"></div><p class="st"></p></div>');
 zb.classList.toggle('padat',tallest(res())>4||rame(res()));zb.classList.toggle('rame',rame(res())&&tallest(res())<5);
 $$('.zone').forEach((e,i)=>{const z=Z[i],st=$('.st',e);e.dataset.z=z.key;e.classList.toggle('live',z.st=='live');put($('.who',e),`${z.who[0]}<small>${z.who[1]}</small>`);st.className='st '+z.st;put(st,z.say||ST[z.st]);if(put($('.cells',e),z.body))$$('.cell',e).forEach(x=>fadeIn(x))});
 put($('[data-r=kisi]'),c?kisi(S.tr.res,S.tr.s):'');put($('[data-r=panah]'),kotak(c));
 /* HP: kode yang punya gambar kotak dapet panel lebih tinggi dari awal sampai akhir, biar gak geser di tengah */
 $('.desk').classList.toggle('bergambar',!!S.tr&&S.tr.res.steps.some(s=>s.heap));
 /* HP: output dan variabel gantian di satu tempat. yang muncul = yang barusan berubah. bisa diganti sendiri */
 if(said)see(!c||$('[data-m=out],.err',$('.term'))?'out':'memo');else if(c&&seenAt!==c)see('memo');seenAt=c;
 const lv=$('.zone.live'),M=$('.memo');if(c&&lv){const a=lv.offsetTop-M.offsetTop,g=$('[data-r=panah]'),z=g.offsetTop-M.offsetTop+g.offsetHeight,b=c.heap&&z-a<=M.clientHeight?z:a+lv.offsetHeight;if(a<M.scrollTop)M.scrollTop=a-8;else if(b>M.scrollTop+M.clientHeight)M.scrollTop=b-M.clientHeight+12}
 runs();$('.tutor').classList.toggle('up',!c&&(!writes()||poin()));
 /* sorotan baris */
 const h=$('.hl'),l=c?.l||0;if(h){h.classList.toggle('err',c?.k=='error');if(l){const y=`translateY(${(l-1)*33}px)`;if(!+h.style.opacity){h.style.transition='opacity 160ms ease';h.style.transform=y;void h.offsetWidth;h.style.transition=''}h.style.transform=y;const p=10+(l-1)*33;if(p<L.scrollTop)L.scrollTop=p-10;else if(p+43>L.scrollTop+L.clientHeight)L.scrollTop=p+43-L.clientHeight}h.style.opacity=l?1:0}
 if(k!='susun'||S.win||S.told){const iv=inline(),wait=c?new Set(c.frames.slice(0,-1).map(f=>f.line)):new Set(),lands=adv&&c?.fly?.some(f=>f.v);
  $$('.ln').forEach(e=>{const n=+e.dataset.l;e.classList.toggle('on',n==l);e.classList.toggle('wait',wait.has(n)&&n!=l);const x=iv.get(n)||'',v=$('.iv',e);if(put(v,esc(x))&&x)fadeIn(v,{w:lands&&n==l?FLY.land:0})})}
 if(typeof inAns=='number'&&$('.ans:not(:read-only)')){const e=$('.ans');if(document.activeElement!=e){e.focus();e.setSelectionRange(inAns,inAns)}}
 else if(tabbed&&inBox&&!document.activeElement?.matches?.('.ed'))($(`[data-r=box] [data-a=${act}]:not(:disabled)`)||$('[data-r=box] .btn:not(:disabled)')||$('[data-r=box] button:not(:disabled)'))?.focus();
 aim();mark()}

/* ---------- penunjuk arah ----------
 * di tiap layar paling banyak satu tombol biru: yang harus dipencet berikutnya.
 *   langkahnya udah beres      tombol pindah langkah, biarpun lagi ngulang
 *   belum milih / ngisi        gak ada tombol biru. kotaknya cuma ditandai .aim buat tes, gak keliatan (Dickson nolak garisnya)
 *   udah siap                  tombol utama
 * tombol utama yang belum waktunya jadi abu, tapi tetap bisa dipencet */
function aim(){const main=$(MAIN),go=$('.dock .ready');let t=main;
 if(go)t=go;
 else if(S.busy||S.dead)t=null;
 else if(S.tr||S.told||S.win||poin());
 else if(mc())t=$('.opts');
 else if(kindOf()=='susun')t=S.set.length<Q().lines.length?$('.pool'):S.msg?$('.vs'):main;
 else if(kindOf()=='kertas')t=!S.ans.trim()||S.ans===S.sent?$('.ans'):main;
 else if(writes()){const d=draft();if(!d.trim()||S.msg||S.page=='learn'&&d===Q().code)t=$('.vs')}
 $$('.aim').forEach(e=>e!=t&&e.classList.remove('aim'));$$('.btn.dim').forEach(e=>e!=main&&e.classList.remove('dim'));
 main?.classList.toggle('dim',t!=main);t?.classList.add('aim')}

/* nilai pindah: dari tulisan aslinya di kode ke tempat barunya */
function fly(){const c=cur();if(!c?.fly||calm())return;c.fly.forEach((f,i)=>{if(f.text.length>30)return;
 const ex=f.from=='exit'&&$(`[data-z="${f.exit}"] .exit`),from=ex?{el:ex,rect:ex.getBoundingClientRect()}:Array.isArray(f.from)?spot(f.from):null;
 const to=f.out?$('[data-m=out] span'):$$(`[data-z="${f.f}"] .cell`).find(e=>e.dataset.var==f.v)?.querySelector('[data-val]');
 if(from&&to?.getClientRects().length&&(!ex||ex.getClientRects().length))glide(from,to,f.text,f.same,i)})}

/* ---------- aksi ---------- */
let token_=0;
/* ganti poin: hasil percobaan di poin sebelumnya dibuang, kodenya tetap kesimpen */
const clean=()=>{S.ran=S.msg=null;S.ans=''};
/* nunggu Python tanpa ngunci layar. kalau keburu pindah halaman, hasilnya dibuang */
async function wait(p,label=isReady()?'Sebentar...':'Nyiapin Python...'){const my=++token_;S.busy=label;const slow=setTimeout(()=>my==token_&&paint(),120);
 try{const r=await p;clearTimeout(slow);if(my!=token_)return null;S.busy='';return r}
 catch(e){clearTimeout(slow);if(my==token_){S.busy='';S.dead=e.message;paint()}return null}}
const done=i=>{const p=P();if(!p.done[i]||!p.now[i]){p.done[i]=p.now[i]=true;store.save()}};
function goto(step,redo=null){token_++;stop();swapEnd();Object.assign(S,fresh(),{step,redo});if(redo){if(step==2)S.p=pages().length}else P().at=step;store.save();warm()}
/* ---------- pindah langkah ----------
 *    0  kartu judul langkah baru masuk dari arah tujuan, nutupin langkah lama
 *  260  garis progres di atas maju, isi di baliknya diganti
 *  960  kartunya keluar, langkah baru keliatan
 * ganti unit beda sendiri: kartunya dari bawah, angka unit lama muter jadi angka baru, dan ditahan lebih lama */
const TURN={in:260,out:320,hold:()=>settings.get('card')=='cepat'?250:700,unit:()=>settings.get('card')=='cepat'?[0,360,250]:[380,560,900]};   /* unit: diem dulu, angka muter, kebaca */let turning=false;
async function turn(dir,change){if(turning)return;if(settings.get('card')=='off'){stop();swapEnd();hideTip();change();return}turning=true;stop();swapEnd();hideTip();
 const D=$('.desk'),e=document.createElement('div'),still=calm(),far=`translateX(${dir*102}%)`,back=`translateX(${dir*-102}%)`;
 const paper=(u,n)=>`<div><b>${n<8?n+1:ic(I.ok,44,2.6)}</b><p>${STEPS[n]||'Selesai'}<small>${ABOUT[n]}</small></p><em>${n<8?`Langkah ${n+1} dari 8`:`Unit ${u.n}`}</em></div>`;
 const old=[S.u,S.step,S.page];e.className='turn';e.setAttribute('role','status');
 const go=(x,f,o)=>x.animate(f,{fill:'both',...o}).finished.catch(()=>{});
 try{const to=change.peek(),A=UNITS[S.u],B=UNITS[to[0]],chap=A!=B,Y=x=>chap?x.replace('X','Y'):x;
  const face=(u,c)=>`<div class="${c}" ${c=='was'?'aria-hidden="true"':''}><i><b>${u.n}</b></i><p>${u.title}<small>${u.phase}</small></p></div>`;
  if(chap){e.classList.add('chap');e.innerHTML=`<em>Unit</em><div class="roll">${still?'':face(A,'was')}${face(B,'now')}</div>`}else e.innerHTML=paper(B,to[1]);D.classList.add('turning');D.append(e);
  await go(e,still?[{opacity:0},{opacity:1}]:[{transform:Y(far)},{transform:'none'}],{duration:chap?380:TURN.in,easing:token('--out')});
  change();paint();let hold=TURN.hold();
  if(chap){const [rest,roll,read]=TURN.unit();hold=still?read:rest+roll+read;
   if(!still){const o={duration:roll,delay:rest,easing:token('--move')},P=(q,...f)=>$$(q,e).forEach(x=>go(x,f.map(([y,a,offset])=>({transform:`translateY(${y*dir}%)`,opacity:a,offset})),o));
    P('.was b',[0,1,0],[-100,1,1]);P('.now b',[100,1,0],[0,1,1]);
    /* judul lama ilang dulu, baru judul baru masuk, jadi gak numpuk */
    P('.was p',[0,1,0],[-30,0,.45],[-30,0,1]);P('.now p',[30,0,0],[30,0,.5],[0,1,1])}}
  await new Promise(r=>{cut=r;setTimeout(r,queue.length||jump?0:hold)});cut=null;
  await go(e,still?[{opacity:1},{opacity:0}]:[{transform:'none'},{transform:Y(back)}],{duration:chap?420:TURN.out,easing:token('--move')})}
 finally{e.remove();D.classList.remove('turning');turning=false}
 setTimeout(()=>{if(jump&&!turning){const b=jump;jump=null;queue.length=0;act('step',b)}while(queue.length&&!turning)key(queue.shift())})}
/* masuk langkah Liat: langsung di baris 1 kalau Python udah siap */
const first1=()=>{const r=S.step==1?known(code(),typedIn()):null;if(r?.steps.length)S.tr={res:r,s:0,notes:U().ver[0].notes}};
const move=(step,dir,first)=>{const f=()=>{first?.();goto(step);first1()};f.peek=()=>[S.u,step];return turn(dir,f)};
const moveUnit=(i,s)=>{const n=store.unit(UNITS[i].n),f=()=>{openUnit(i,s);first1()};f.peek=()=>[i,s??Math.min(n.at||0,8)];return turn(i<S.u?-1:1,f)};
function openUnit(i,s){S.page='learn';S.u=i;goto(s??Math.min(P().at||0,8));store.ui().unit=U().n}
const warm=()=>{if(S.page=='learn')U().ver.forEach(v=>trace(v.code,v.inp).catch(()=>{}))};
async function watch(s0){const src=code(),r=known(src,typedIn())||await wait(trace(src,typedIn()));if(!r)return;S.tr={res:r,s:r.steps.length?s0:-1,notes:kindOf()=='liat'?U().ver[S.ver].notes:null};return true}
function win(t){S.win=true;S.msg={v:'Correct!',t,h:redoSay()};if(S.redo&&!S.wrong)note(P(),S.step+'-'+vi(),true);done(S.step);store.save()}
function lose(t){S.wrong++;if(code().trim()&&!(writes()&&code()===Q().code)){note(P(),S.step+'-'+vi(),false);store.save()}const h=Q().hints,made=kindOf()=='bikin'&&S.ran&&!S.ran.error&&code().trim(),k=Math.min(S.wrong,h.length)-1;
 /* kodenya udah jadi dan jalan: pancingan cara mulai udah gak nyambung, langsung ke contoh bentuknya */
 S.msg={v:'Not quite',t,h:made?S.wrong>1?h.at(-1):'':h[k]}}
const PRAISE={susun:['Urutannya pas','Coba liat per baris kalau mau mastiin'],ubah:['Output-nya udah sesuai','Kode orang udah bisa kamu ubah'],benerin:['Bug-nya ketemu','Kodenya udah jalan lagi'],bikin:['Ini kode kamu sendiri','Ditulis dari halaman kosong'],kertas:['Persis sama kayak Python','Ini yang bakal dites di midterm dan final']};

const ACT={
 opt(b){const i=+b.dataset.i,q=mc();if(!q||S.tr||S.tried.includes(i)||solved())return;const first=!S.tried.length;S.tried.push(i);
  if(kindOf()=='ask'){if(first){P().first=i}done(0)}else{if(i!=q.r){S.wrong++;note(P(),'2-0',false)}else{if(S.redo&&!S.wrong)note(P(),'2-0',true);done(2)}}store.save();
  return()=>verdict(i==q.r,$(`.opts [data-i="${i}"]`),first)},
 tell(){S.told=true;S.ran=null;if(mc()){S.tried.push(mc().r);if(quizOn())done(2);return}
  const k=kindOf();S.msg={v:'The answer',t:k=='kertas'?['Ini output yang bener','Liat per baris buat nyari bedanya']:['Bandingin sama punyamu','Habis itu coba soal lain yang mirip']};
  if(k=='kertas'){const src=Q().code;return trace(src).then(r=>{S.ans=paper(r).join('\n');paint()})}},
 other(){const l=U()[kindOf()],p=P();p.v[S.step]=(vi()+1)%l.length;delete p.code[draftKey()];goto(S.step)},
 undo(){hist().un.push({v:draft(),p:0});delete P().code[draftKey()];S.ran=S.msg=null;$('.lines')._sig='';store.save()},
 /* ngulang satu soal dari catatan, mulai dari kosong. tanpa data = soal yang sekarang */
 redo(b){const k=b.dataset.k,i=k?+b.dataset.i:S.u,[s,v]=k?k.split('-').map(Number):[S.step,vi()],home=S.redo?S.redo.home:S.u;if(phone.matches)rail(true);
  const f=()=>{S.page='learn';S.u=i;goto(s,{v,home});delete P().code[draftKey()];$('.lines')._sig=''};if(!k)return f();f.peek=()=>[i,s];return turn(1,f)},
 go(){return move(Math.min(8,S.step+1),1)},
 prev(){return move(Math.max(0,S.step-1),-1)},
 miss(){return move(P().now.findIndex(x=>!x),-1)},
 again(){return move(0,-1,()=>{P().now=Array(8).fill(false)})},
 /* Liat itu satu jalur lurus: versi pertama, layar "udah diganti", versi kedua. bisa maju mundur terus */
 async next(){if(S.busy)return;const k=kindOf();
  if(k=='paham'&&!S.tr){if(!quizOn()){S.p++;clean()}return}
  if(!S.tr){if(k!='liat'||!await watch(0))return}
  else if(S.tr.s<S.tr.res.steps.length-1)S.tr.s++;
  else if(k=='liat'&&!S.ver){S.ver=1;S.tr=null;return()=>swapCode(U().sw,1,hi)}
  else return;
  if(k=='liat'&&S.ver&&S.tr.s==S.tr.res.steps.length-1)done(1);return fly},
 async back(){if(S.busy)return;const k=kindOf();
  if(S.tr){if(S.tr.s>0)S.tr.s--;else if(k=='liat'&&S.ver)S.tr=null}
  else if(k=='liat'&&S.ver){S.ver=0;if(await watch(0))S.tr.s=S.tr.res.steps.length-1}
  else if(k=='paham'&&S.p>0){S.p--;clean();S.tried=[];S.told=false}},
 pick(b){if(+b.dataset.i!=S.ver)return ACT.swap()},
 async swap(){S.ver=1-S.ver;S.tr=null;const v=S.ver;if(!v)await watch(0);return()=>swapCode(U().sw,v,hi)},
 leave(){S.tr=null},
 async watch(){if(S.busy||!await watch(0))return;S.ran=null;return fly},
 async try(){if(S.busy)return;const r=await wait(trace(code(),typedIn()));if(!r)return;S.ran=r;S.msg=r.error?{t:explain(r.error)}:null},
 add(b){S.un.push([...S.set]);S.re=[];S.set.push(+b.dataset.i);S.ran=S.msg=null},
 take(b){S.un.push([...S.set]);S.re=[];S.set=S.set.filter(i=>i!=+b.dataset.i);S.ran=S.msg=null},
 unset(){if(S.un.length){S.re.push(S.set);S.set=S.un.pop();S.ran=S.msg=null}},
 reset(){if(S.re.length){S.un.push(S.set);S.set=S.re.pop();S.ran=S.msg=null}},
 async check(){if(S.busy)return;const k=kindOf(),q=Q();
  if(k=='kertas'){if(!S.ans.trim())return void $('.ans').focus();S.sent=S.ans;const r=await wait(trace(q.code));if(!r)return;const e=judgePaper(S.ans,paper(r));e?lose(e):win(PRAISE[k])}
  else{const r=await wait(python(code(),asks(q)));if(!r)return;S.ran=r;const e=judge(q,r);e?lose(e):win(PRAISE[k])}
  const ok=S.win;return()=>verdict(ok,null)},
 cetak(){return()=>pola.print(store.finished)},
 page(b){if(phone.matches)rail(true);if(b.dataset.i==S.page&&!S.redo)return;if(S.redo)S.u=S.redo.home;if(b.dataset.i=='learn')return openUnit(S.u);const page=['miss','bank','ujian'].includes(b.dataset.i)?b.dataset.i:b.dataset.i=='dash'&&akun.owner()?'dash':'play';token_++;Object.assign(S,fresh(),{page});if(page=='ujian')ujian.buka();if(page=='dash')return dash.open},
 /* klik progress bar: loncat ke langkah mana aja */
 step(b){const i=+b.dataset.i;if(i!=S.step)return move(i,i<S.step?-1:1)},
 loncat(b){const i=+b.dataset.i,u=pilih;rail(true);if(S.page!='learn'||S.redo||u!=S.u)return moveUnit(u,i);if(i!=S.step)return move(i,i<S.step?-1:1)},
 unit(b){const i=+b.dataset.i;if(phone.matches&&b.closest('.units')&&!$('#app').classList.contains('rail')){pilih=pilih==i?-1:i;return}if(phone.matches)rail(true);if(S.page=='learn'&&!S.redo&&i==S.u&&S.step<8)return;return moveUnit(i,b.dataset.s?+b.dataset.s:undefined)},
 fase(b){const i=+b.dataset.i;pilih=-1;folds.has(i)?folds.delete(i):folds.add(i)},
 cloud(){settings.open()},
 see(b){see(b.dataset.i)},
 set(){settings.open()},
 rail(){const f=$('.fold'),open=$('#app').classList.contains('rail');f.classList.add('moving');clearTimeout(f._t);f._t=setTimeout(()=>f.classList.remove('moving'),calm()?0:open?520:430);rail(!open);hideTip()}};
const phone=matchMedia('(max-width:900px)');
let last=0;
/* klik progress bar waktu kartu masih lewat: yang terakhir diklik dijalanin habis ini */
let jump=null;
async function act(a,b){if(turning){if(a=='step'){jump=b;cut?.()}return}stop();swapEnd();const now=performance.now(),fast=now-last<220;last=now;const was=S.tr&&S.tr.s;
 let go=ACT[a](b);if(go?.then)go=await go;adv=go===fly&&!fast&&!calm()&&S.tr?.s!==was;paint();if((S.win||S.told)&&document.activeElement?.matches('.ed,.ans'))document.activeElement.blur();if(typeof go=='function'&&(!fast||go!==fly))go()}
const rail=x=>{pilih=-1;langkah();$('#app').classList.toggle('rail',x);const f=$('.fold'),t=x?'Expand sidebar':'Collapse sidebar';f.dataset.tip=t;f.setAttribute('aria-label',t);f.setAttribute('aria-expanded',!x);
 /* HP: menunya geser dari kiri, yang di belakangnya redup dan dimatiin dulu */
 const m=phone.matches&&!x,b=$('.burger'),had=$('main').inert;b.setAttribute('aria-expanded',m);$('main').inert=m;if(m)$('.shut').focus({preventScroll:true});else if(had&&phone.matches)b.focus({preventScroll:true})};
function release(main){const c=$(`[data-r=box] .btn${main?':not(.s)':'.s'} .cap`);if(c&&!calm())c.animate([{transform:'translateY(4px)',filter:'brightness(.88)'},{}],{duration:200,easing:token('--out')})}
/* ---------- keyboard ----------
 * satu pintu buat semua tombol, ditangkap paling dulu di seluruh halaman, jadi gak tergantung lagi fokus di mana.
 *   kiri kanan      pindah langkah
 *   atas bawah      pindah baris atau poin. di layar pilihan: pindah pilihan
 *   Enter           pakai yang lagi dipilih. di langkah ngetik: masuk ke kotaknya
 *   Esc             keluar dari kotak ketik, atau balik dari "Liat per baris"
 *   Ctrl Enter      tombol biru           Shift Enter  Jalanin
 *   Ctrl Z / Y      batal / ulang         Alt panah    pindah langkah atau unit, juga waktu lagi ngetik
 * semuanya nge-klik tombol aslinya, jadi yang redup di layar juga mati di keyboard */
let sel=-1,selSig='',tabbed=false,cut=null;const queue=[];
const lineMode=()=>!!S.tr||kindOf()=='liat'||kindOf()=='paham'&&!quizOn();
const items=()=>lineMode()?[]:$$('[data-r=box] :is(.opts button,.piece,.lnk,.btn'+(S.page=='play'?',.ans':'')+'):not(:disabled)').filter(b=>!['next','back'].includes(b.dataset.a));
const field=()=>S.win||S.told?null:$('.ed')||$('.ans:not(:read-only)');
function mark(){const g=JSON.stringify([S.u,S.step,S.page,S.p,!!S.tr,solved(),S.told,vi()]);if(g!=selSig){selSig=g;sel=-1}
 const L=items();sel=Math.min(sel,L.length-1);$$('.sel').forEach(e=>e!=L[sel]&&e.classList.remove('sel'));if(L[sel]){L[sel].classList.add('sel');L[sel].scrollIntoView({block:'nearest'})}}
const press=q=>{const b=$(q);if(b)b.click();return!!b};
const MAIN='[data-r=acts] .btn:not(.s):not(:disabled)';
function type(){const f=field();sel=-1;f.focus({preventScroll:true});snap=shot(f);mark()}

/* batal dan ulang buat tulisan. punya sendiri, soalnya kotaknya dibikin ulang tiap habis dicek */
const HIST=new Map();let snap=null,undoing=false;
const histKey=()=>[S.page,S.u,draftKey()].join(),hist=()=>{const k=histKey();if(!HIST.has(k))HIST.set(k,{un:[],re:[],t:0});return HIST.get(k)};
const shot=e=>({k:histKey(),v:e.value,p:e.selectionEnd});
function typed(e){if(undoing||free()&&e.matches('.ans'))return;const h=hist(),n=shot(e),now=performance.now();
 if(snap?.k==n.k&&snap.v!==n.v){const one=Math.abs(n.v.length-snap.v.length)==1&&/\w/.test(n.v[n.p-1]||'');if(!(one&&h.one&&now-h.t<700))h.un.push(snap);h.one=one;h.t=now;h.re=[]}
 snap=n}
function undoText(f,back){const h=hist(),x=(back?h.un:h.re).pop();if(!x)return;(back?h.re:h.un).push(shot(f));h.one=false;
 f.focus({preventScroll:true});f.value=x.v;f.setSelectionRange(x.p,x.p);undoing=true;f.dispatchEvent(new Event('input',{bubbles:true}));undoing=false;snap=shot(f)}

function key(e){if(e.isComposing)return;
 if(settings.isOpen())return settings.key(e);
 if((e.ctrlKey||e.metaKey)&&e.key==','){e.preventDefault();e.stopImmediatePropagation();if(!turning)settings.open();return}
 const k=e.key,on=document.activeElement,ty=on?.matches?.('.ed,.ans:not(:read-only)')?on:null,mod=e.ctrlKey||e.metaKey,eat=()=>{e.preventDefault();e.stopImmediatePropagation()};
 /* kartu judul lagi lewat: tombolnya ngantri, kartunya dipercepat, lalu semuanya dijalanin berurutan */
 if(turning){if(/^(Arrow\w+|Enter|Escape|[a-d])$/i.test(k)&&!mod){eat();if(!e.repeat&&queue.length<8){queue.push(e);cut?.()}}return}
 const lr={ArrowLeft:'.dock .l',ArrowRight:'.dock .r'}[k],ud={ArrowUp:-1,ArrowDown:1}[k],go=()=>{eat();if(!e.repeat)press(lr)};
 if(ty)snap=shot(ty);
 if(on?.matches?.('.grip')&&tabbed&&(lr||ud)&&!mod&&!e.altKey)return;
 if(S.page=='ujian'&&ujian.asking())return ujian.key(e);
 if(['dash','miss','bank','ujian'].includes(S.page)&&!(e.altKey&&ud&&!mod)&&!(phone.matches&&!$('#app').classList.contains('rail')))return S.page=='dash'?dash.key(e):S.page=='ujian'?ujian.key(e,f=>dash.key(e,$('.ujian'),f)):dash.key(e,S.page=='bank'?pola.root():mist.root(),()=>{});
 if(e.altKey&&!mod){if(lr)go();else if(ud){eat();if(e.repeat)return;const N=$$('.nav :is([data-i=play],[data-i=bank],[data-i=miss],[data-i=ujian],[data-i=dash],[data-a=unit])'),i=N.findIndex(b=>S.redo?b.dataset.i=='miss':S.page!='learn'?b.dataset.i==S.page:b.dataset.a=='unit'&&+b.dataset.i==S.u);N[i+ud]?.click()}return}
 if(mod){const z=k.toLowerCase();if(free()&&ty?.matches('.ans')&&/^[zy]$/.test(z))return;   /* kotak jawaban input: batal bawaan browser */
  if(k=='Enter'){eat();if(!e.repeat)press(MAIN)||press('.dock .ready')}
  else if(z=='z'||z=='y'){const back=z=='z'&&!e.shiftKey,f=field();if(kindOf()=='susun'){eat();if(!S.win&&!S.told)act(back?'unset':'reset')}else if(f){eat();undoText(f,back)}}
  else if((z=='v'||z=='a')&&!ty&&field())type();
  return}
 if(phone.matches&&!$('#app').classList.contains('rail')){if(k=='Escape'){eat();if(pilih>=0){pilih=-1;langkah()}else rail(true)}else if(k=='Tab')tabbed=true;else if(tabbed&&(k=='Enter'||k==' ')&&on?.matches?.('[data-a]')){eat();if(!e.repeat)on.click()}return}
 if(k=='Escape'){if(ty){eat();ty.blur()}else if($('[data-a=leave]')){eat();press('[data-a=leave]')}return}
 if(ty){if(k=='Enter'&&e.shiftKey&&writes()){eat();if(!e.repeat)press('[data-a=try]:not(:disabled)')}
  else if(k=='ArrowDown'&&!e.shiftKey&&!e.repeat&&ty.selectionStart==ty.value.length){eat();ty.blur();sel=0;mark()}
  else if(lr&&!ty.value)go();
  return}
 if(k=='Tab'){tabbed=true;return}
 if(tabbed&&(k=='Enter'||k==' ')&&on?.matches?.('[data-a]')){eat();if(!e.repeat)on.click();return}
 if(lr)return go();
 if(ud){eat();tabbed=false;if(lineMode()){press(`[data-r=box] [data-a=${ud>0?'next':'back'}]:not(:disabled)`);return}
  if(ud<0&&sel<=0){if(quizOn()&&!e.repeat)return void press('[data-r=box] [data-a=back]');if(field())return type()}
  const n=items().length;if(n){sel=sel<0?ud>0?0:n-1:(sel+ud+n)%n;mark()}return}
 if(k=='Enter'&&e.shiftKey&&field()&&writes()){eat();if(!e.repeat)press('[data-a=try]:not(:disabled)');return}
 if(k=='Enter'||k==' '&&!field()){eat();if(e.repeat)return;const L=items();
  if(L[sel]?.matches('.ans')){L[sel].focus();return}
  if(L[sel])L[sel].click();else if(field()&&!poin())type();else if(press('.dock .ready')||press(MAIN)||S.tr&&press('[data-a=leave]'));else if(L.length){sel=0;mark()}return}
 if(/^[a-d]$/i.test(k)&&mc()&&!S.tr){eat();press(`.opts [data-i="${'abcd'.indexOf(k.toLowerCase())}"]:not(:disabled)`);return}
 /* langsung ngetik juga bisa: hurufnya masuk ke kotak */
 if(field()&&(k.length==1||k=='Backspace')){e.stopImmediatePropagation();type()}
 else if(k=='Backspace'&&$('[data-a=leave]')){eat();press('[data-a=leave]')}}

function listen(){
 $('#app').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){const main=b.matches('.btn:not(.s)');act(b.dataset.a,b);if(b.matches('.btn'))release(main)}});
 $('#app').addEventListener('input',e=>{if(e.target.matches('.ans')){S.ans=e.target.value;if(free())S.ran=null;aim()}if(e.target.matches('.ed,.ans'))typed(e.target)});
 $('#app').addEventListener('focusin',e=>{if(e.target.matches('.ed,.ans')){snap=shot(e.target);if(sel>=0){sel=-1;mark()}}});
 addEventListener('pointerdown',()=>{tabbed=false},true);
 addEventListener('keydown',key,true);
 /* klik di ruang kosong kotak kode: langsung bisa ngetik */
 $('.lines').addEventListener('click',e=>{if(!e.target.closest('.ed'))$('.ed')?.focus()});
 rail(phone.matches);phone.addEventListener('change',()=>rail(phone.matches))}

/* titik merah di Settings kalau progres gak aman: gagal ditulis, atau login-nya udah gak berlaku */
/* ujian yang lagi jalan: sisa menitnya keliatan di menu dari halaman mana pun */
function lama(){const b=$('.lama'),n=ujian.menit(),on=!!ujian.aktif();put(b,n+'m');b.hidden=!on;b.setAttribute('aria-label',`sisa ${n} menit`)}
let unsaved=false;const health=()=>{if(!$('#msg'))return;const s=sync.status(),t=unsaved?'Progress not saved to file.':s=='denied'?'Sync stopped. Log in again in Settings.':'';
 $('#msg').textContent=t;const b=$('.foot [data-a=set]');b.classList.toggle('alert',!!t);$('.burger').classList.toggle('alert',!!t);$('.burger').setAttribute('aria-label',t?'Open menu. '+t:'Open menu');b.setAttribute('aria-label',t?'Settings. '+t:'Settings')};
/* lampu di samping judul. LIVE = semua progres udah ada di akun. kedip tiap servernya beneran ngejawab */
const LAMP={live:['LIVE','Progres kesimpen di akun kamu'],saving:['SAVING','Lagi nyimpen ke akun kamu'],offline:['OFFLINE','Gak kesambung. Progres aman di perangkat ini, nanti nyusul sendiri'],denied:['OFFLINE','Login-nya udah gak berlaku. Masuk lagi lewat Settings'],off:['OFFLINE','Belum login']};
function lamp(){const b=$('.live-p');if(!b)return;const s=store.cloudState(),[t,why]=LAMP[s];b.dataset.state=s;put($('span',b),t);b.title=why;b.setAttribute('aria-label',`${t}. ${why}`);
 if(s=='live'){const d=$('.ss-dot',b);d.classList.remove('blink');void d.offsetWidth;d.classList.add('blink')}settings.refresh()}
store.onFail(x=>{unsaved=x;health()});sync.onStatus(health);
/* belum login: cuma halaman login yang muncul, sisanya gak dijalanin sama sekali */
if(!akun.ready()){login.show();await new Promise(()=>{})}
await store.load();settings.apply();
/* langsung ke unit paling awal yang belum selesai */
S.u=Math.max(0,UNITS.findIndex(u=>!store.finished(u.n)));S.step=Math.min(P().at||0,8);
shell();health();listen();start();settings.start();dash.start();ujian.start(()=>{lama();if(ujian.aktif()&&ujian.menit()<=0&&S.page!='ujian'&&!turning)press('.nav [data-i=ujian]')});
/* halamannya dimuat ulang di tengah ujian: langsung balik ke soalnya */
if(ujian.lanjut())S.page='ujian';paint();
store.onCloud(lamp);lamp();
spinLogo();warm();
