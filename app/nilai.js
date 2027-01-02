/* Nilai simulasi. run = mesin Python (worker di app, langsung di tes). Semua fungsi di sini gak nyentuh halaman. */
import {judge,paper,asks,ditulis,rapi,explain,esc} from './check.js';
const c=s=>`<code>${esc(s)}</code>`,half=x=>Math.floor(x*2+1e-9)/2;
export const TES=5;                                  /* jatah tombol Tes per soal di PE1 */
export const total=p=>p.parts.reduce((s,x)=>s+x.m,0);
export const angka=x=>String(x).replace('.',',');
/* jawaban yang isinya beberapa kotak disimpan jadi satu teks */
export const isian=(t,n)=>{let a;try{a=JSON.parse(t)}catch{}a=Array.isArray(a)?a:[];return Array.from({length:n},(_,i)=>String(a[i]??''))};
export const BARIS=4,kosong=(p,t)=>!t||(p.k=='reason'||p.k=='fix'?isian(t,8).every(x=>!x.trim()):!t.trim()||p.start!==undefined&&t.trim()==p.start.trim());
const pick=(o,ks)=>o&&Object.fromEntries(Object.entries(o).filter(([k])=>ks.includes(k)));
/* soal yang dipakai tombol Tes: cuma contoh yang keliatan */
export const contoh=p=>({...p,calls:pick(p.calls,p.ex),says:pick(p.says,p.ex)});
/* baris yang sama dan urutannya sama, paling banyak berapa */
function cocok(a,b){const T=Array(b.length+1).fill(0);for(const x of a){let d=0;b.forEach((y,j)=>{const u=T[j+1];T[j+1]=x===y?d+1:Math.max(u,T[j]);d=u})}return T[b.length]}
const KOSONG=['Belum dijawab','Di ujian asli, tulis apa aja yang kamu tau. Jawaban setengah jadi masih bisa dapet nilai'];
/* lulus berapa tes. tiap tes dinilai sendiri, jadi setengah bener tetap kehitung */
async function lulus(p,code,run){const r=await run(code,asks(p)),K=[...Object.keys(p.calls||{}),...Object.keys(p.says||{})];
 const ok=r.error?0:K.filter(k=>!judge({calls:pick(p.calls,[k]),says:pick(p.says,[k])},r)).length;return{r,ok,n:K.length}}
const NILAI={
 async trace(p,t,run){const want=paper(await run(p.code)),got=ditulis(t),k=cocok(got.map(x=>/^error/i.test(x)?'Error':x),want.map(rapi)),n=Math.max(got.length,want.length),s=k==n?p.m:half(p.m*k/n);
  return{s,say:s==p.m?['Persis sama kayak Python',`${want.length} baris bener semua`]:[`${k} dari ${want.length} baris pas`,got.length>want.length?'Baris yang kelebihan juga ngurangin nilai':'Liat per baris, cari baris pertama yang beda'],want}},
 async reason(p,t,run){const all={};for(let n=p.from;n<=p.to;n++)all[`${p.fn}(${n})`]='';const r=await run(p.code,{calls:Object.keys(all)}),A=isian(t,p.items.length),each=p.m/p.items.length;let s=0;
  const want=p.items.map(([out,need],i)=>{const L=[];for(let n=p.from;n<=p.to;n++)if(r.calls[`${p.fn}(${n})`].got===`'${out}'`)L.push(n);
   const mine=[...new Set((A[i].match(/-?\d+/g)||[]).map(Number))],na=/\bna\b/i.test(A[i]),good=mine.filter(n=>L.includes(n)).length;
   const pts=!L.length?na&&!mine.length?1:0:na||mine.some(n=>!L.includes(n))&&mine.length>need?0:Math.min(good,need)/need;s+=each*pts;
   return{out,jawab:A[i].trim(),bener:L.length?L.join(', '):'NA',ok:pts==1}});
  const k=want.filter(x=>x.ok).length;return{s:half(s),say:[`${k} dari ${want.length} bagian bener`,k==want.length?'Cara mikir mundurnya udah jalan':'Kerjain mundur: liat hurufnya, tulis syarat yang harus kepenuhi, baru cari angkanya'],want}},
 /* tiap baris yang diganti dicoba sendirian di kode yang udah bener. kalau kodenya tetap jalan, baris itu bener */
 async fix(p,t,run){const sol=p.sol.split('\n'),old=p.code.split('\n'),A=isian(t,BARIS*2),mine={};for(let i=0;i<BARIS;i++){const l=+A[i*2],x=A[i*2+1].trim();if(l>=1&&l<=old.length&&x)mine[l]=x}
  const wrong=sol.map((x,i)=>x!==old[i]?i+1:0).filter(Boolean),cek=async l=>{const L=sol.slice();L[l-1]=old[l-1].match(/^ */)[0]+mine[l];return !judge({calls:p.calls},(await run(L.join('\n'),asks({calls:p.calls}))))};
  const want=[];let k=0,extra=0;for(const l of wrong){const ok=!!mine[l]&&await cek(l);k+=ok;want.push({l,jawab:mine[l]||'',bener:sol[l-1].trim(),ok})}
  for(const l of Object.keys(mine).map(Number))if(!wrong.includes(l)&&!await cek(l)){extra++;want.push({l,jawab:mine[l],bener:old[l-1].trim(),ok:false,lebih:true})}
  return{s:half(Math.max(0,p.m*(k-extra)/wrong.length)),say:[`${k} dari ${wrong.length} baris salah udah kamu benerin`,extra?'Ada baris yang tadinya bener malah jadi rusak':k==wrong.length?'Semua bug ketemu':'Cek satu satu: base case, potongan yang dikirim, syarat, urutan nyambung'],want}},
 async code(p,t,run){const {r,ok,n}=await lulus(p,t,run),e=judge(p,r);
  if(!e)return{s:p.m,say:['Semua tes lolos',`${n} dari ${n} tes, termasuk yang gak keliatan`]};
  if(r.error)return{s:0,say:e};
  if(ok==n)return{s:0,say:e};                       /* hasilnya bener tapi ngelanggar aturan soal */
  const q=ok/n,s=q<.5?0:Math.min(p.m-.5,half(p.m*q)),broke=p.rec&&judge({rec:p.rec},r);
  return{s:broke?0:s,say:[`${ok} dari ${n} tes lolos`,`${e[0]}. ${e[1]}`+(broke?'. Soalnya juga minta rekursi, tanpa itu nilainya 0':'')]}}};
export async function nilai(p,t,run){if(kosong(p,t))return{s:0,say:KOSONG,want:p.k=='code'?undefined:(await NILAI[p.k](p,'',run)).want};return NILAI[p.k](p,t,run)}
/* tombol Tes: null = semua contoh lolos */
export const tes=async(p,t,run)=>{const q=contoh(p);return judge(q,await run(t,asks(q)))};
export {explain};
