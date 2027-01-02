/* Simulasi: kunci, contoh, nilai sebagian, dan aturan yang bikin nilainya 0 */
import test from 'node:test';import assert from 'node:assert/strict';import {run} from './py.mjs';
import {PAPERS,ATURAN} from '../app/ujian-soal.js';import {UNITS} from '../app/units.js';import {nilai,total,tes,contoh,kosong,isian,BARIS} from '../app/nilai.js';import {paper,judge,asks} from '../app/check.js';
const P=(id,q)=>PAPERS.find(p=>p.id==id).parts.find(x=>x.id==q),N=async(id,q,t)=>nilai(P(id,q),t,run),J=JSON.stringify,lines=p=>paper(run(p.code));
test('bentuk ujian: nilai, waktu, unit yang dirujuk',()=>{for(const p of PAPERS){assert.equal(total(p),p.kind=='PE1'?10:30,p.id);assert.equal(p.menit,60);assert(ATURAN[p.kind]);assert.equal(new Set(p.parts.map(x=>x.id)).size,p.parts.length);
 for(const x of p.parts){assert(x.u.every(n=>UNITS.some(u=>u.n==n)&&n<=p.atas),p.id+x.id);x.q.forEach(w=>{assert(!/[\u2013\u2014]/.test(w),w);assert.equal((w.match(/<code>/g)||[]).length,(w.match(/<\/code>/g)||[]).length,w)})}}
 assert.equal(new Set(PAPERS.map(p=>p.id)).size,PAPERS.length);assert.deepEqual(PAPERS.filter(p=>p.kind=='PE1').map(p=>p.parts.filter(x=>x.debug).map(x=>x.m)),[[2],[2]])});
for(const p of PAPERS)for(const x of p.parts)test(`${p.id} ${x.id}: kunci dapet nilai penuh, kosong dapet 0`,async()=>{
 const key=x.k=='code'?x.sol:x.k=='trace'?lines(x).join('\n'):x.k=='fix'?J(x.sol.split('\n').flatMap((l,i)=>l!==x.code.split('\n')[i]?[String(i+1),l.trim()]:[])):J((await nilai(x,J(['0']),run)).want.map(w=>w.bener));
 const r=await nilai(x,key,run);assert.equal(r.s,x.m,J(r));
 for(const t of ['',undefined,x.start||'  ']){const z=await nilai(x,t,run);assert.equal(z.s,0);assert.match(z.say[0],/Belum dijawab/)}
 if(x.ex){const all={...x.calls,...x.says};assert(x.ex.every(k=>k in all));assert(x.ex.length<Object.keys(all).length);if(x.k=='code')assert.equal(await tes(x,x.sol,run),null)}
 if(x.start)assert(judge(x,run(x.start,asks(x))));
 if(x.k=='fix'){assert.equal(x.sol.split('\n').length,x.code.split('\n').length);assert.equal(x.sol.split('\n').filter((l,i)=>l!==x.code.split('\n')[i]).length,BARIS);assert(judge({calls:x.calls},run(x.code,asks({calls:x.calls}))));assert.equal(judge({calls:x.calls},run(x.sol,asks({calls:x.calls}))),null);
  /* tiap bug harus kerasa sendiri. kalau enggak, soalnya punya baris salah yang gak bisa dibuktiin */
  for(const [i,l] of x.code.split('\n').entries()){const L=x.sol.split('\n');if(L[i]===l)continue;L[i]=l;assert(judge({calls:x.calls},run(L.join('\n'),asks({calls:x.calls}))),'baris '+(i+1)+' gak kerasa')}}
 if(x.k=='reason')assert.equal(r.want.filter(w=>w.bener=='NA').length,1)});
test('isi kunci tracing',()=>assert.deepEqual(['mid-1','mid-2'].flatMap(id=>['1A','1B','1C'].map(q=>lines(P(id,q)).join('|'))),
 ['4 5|3 4|6 7|6 6','8|3|b 5|A|B','5 3|4 5|2 7|1 8|None','3 8|11 3|3 11|3 1|4 3|15 4|15','planet|lane|an|n|ne|enp|ten'.replace('|n|ne|','|a|nl|'),'1 5 5|3 3 3|5 5 1|(5, 3, 5)']));
test('tracing: nilai sebagian, baris kelebihan, spasi',async()=>{assert.equal((await N('mid-1','1A','4 5\n3 4\n6 7')).s,3);assert.equal((await N('mid-1','1A','  4 5 \n\n3 4\n6 7\n6 6')).s,4);assert.equal((await N('mid-1','1A','4 5\n3 4\n6 7\n6 6\nNone')).s,3);assert.equal((await N('mid-1','1A','3 4\n6 7\n6 6')).s,3);assert.equal((await N('mid-1','1A','salah')).s,0);assert.equal((await N('mid-2','1C','1 5 5\n3 3 3\n5 5 1\n(5,3,5)')).s,4)});
test('reasoning: dua angka, NA, dan nebak semua angka',async()=>{const f=async(...a)=>(await N('mid-1','2',J(a))).s;
 assert.equal(await f('24, 36','31 dan 37','na'),6);assert.equal(await f('24','31, 37','NA'),5);assert.equal(await f('24, 30','31, 37','NA'),5);assert.equal(await f('24, 36','31, 37','33, 39'),4);assert.equal(await f('20 21 22 23 24 25 26 36','',''),0);assert.equal(await f('NA','NA','NA'),2);assert.equal(await f('24 24','',''),1);
 assert.equal((await N('mid-2','2',J(['9','13','NA']))).s,6);assert.equal((await N('mid-2','2',J(['9, 10','13',''])) ).s,2)});
test('debug: cara nulis lain diterima, baris bener yang dirusak ngurangin',async()=>{const f=async(...a)=>(await N('mid-1','3',J(a))).s;
 assert.equal(await f('3','return st','4','rest = only_digits(st[1:len(st)])','5','if st[0].isdigit():','6','return st[0] + rest'),4);
 assert.equal(await f('4','rest = only_digits(st[1:])'),1);assert.equal(await f('4','rest = only_digits(st[1:])','7','return ""'),0);assert.equal(await f('4','rest = only_digits(st[1:])','7','return rest'),1);assert.equal(await f('9','x','abc','y'),0);assert.equal(await f('4','rest = only_digits(st[2:])'),0)});
test('nulis kode: nilai sebagian dan yang dapet 0',async()=>{const s=async(a,b,t)=>(await N(a,b,t)).s;
 const r=P('pe1-1','2B').sol;assert.equal(await s('pe1-1','2B',r.replace('high + 1','high')),2);
 const e=await N('pe1-1','1B','def rounds(n)\n    return 0');assert.equal(e.s,0);assert.match(e.say[0],/titik dua/);
 const l=await N('pe1-1','1B','def rounds(n):\n    k = 0\n    while n >= 10:\n        n = digit_sum(n)\n        k = k + 1\n    return k');assert.equal(l.s,0);assert.match(l.say[0],/masih pakai pengulangan/);
 assert.equal(await s('pe1-1','1B','def rounds(n):\n    return 0'),0);assert.equal(await s('mid-2','4A','def fee(minutes):\n    return 0'),0);
 assert.equal(await s('pe1-2','2A','def banner(row, h):\n    for i in range(h):\n        return shift(row, i)'),0);
 assert.equal(await s('mid-2','4B',P('mid-2','4B').sol.replace('cars > most','cars >= most')),0);
 assert.equal(await s('pe1-2','1B','def shift(row, k):\n    k = k % len(row)\n    return row[len(row) - k:] + row[:len(row) - k]'),3);
 assert((await s('pe1-2','1B','def shift(row, k):\n    return row[-k:] + row[:-k]'))<3);
 assert.equal(await s('pe1-1','2A','def is_safe(n):\n    while True:\n        pass'),0)});
test('tombol Tes cuma nunjukin contoh, bukan tes yang disembunyiin',async()=>{const x=P('pe1-1','2B'),t=await tes(x,'def count_codes(low, high, r):\n    return 9 if low == 1 else 1',run);assert.equal(t,null);assert.deepEqual(Object.keys(contoh(x).calls),x.ex);assert.equal((await tes(x,'def count_codes(low, high, r):\n    return 0',run))[0].includes('count_codes(10, 20, 2)'),true)});
test('isian yang rusak gak bikin error',async()=>{assert.deepEqual(isian('{{',2),['','']);assert.deepEqual(isian('[1]',2),['1','']);assert(kosong(P('mid-1','2'),'["",""," "]'));assert.equal((await N('mid-1','2','bukan json')).s,0);assert.equal((await N('mid-1','3','[null,{}]')).s,0)});
