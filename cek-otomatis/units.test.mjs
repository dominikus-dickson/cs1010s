import test from 'node:test';import assert from 'node:assert/strict';import {run} from './py.mjs';
import {UNITS} from '../app/units.js';import {POLA} from '../app/pola.js';import {kisi} from '../app/kisi.js';import {judge,judgePaper,paper,asks,clean,tell} from '../app/check.js';
const strip=s=>s.replace(/<[^>]+>/g,''),J=(q,code)=>judge(q,run(code,asks(q)));
const words=[];(function walk(x){typeof x=='string'?words.push(x):x&&typeof x=='object'&&Object.values(x).forEach(walk)})(UNITS);
test('gaya tulisan: tanpa em dash, tag code berpasangan',()=>words.forEach(w=>{assert(!/[\u2013\u2014]/.test(w),w);assert.equal((w.match(/<code>/g)||[]).length,(w.match(/<\/code>/g)||[]).length,w)}));
for(const u of UNITS){
 test(`Unit ${u.n}: versi kode, catatan per langkah, pergantian kode`,()=>{
  u.ver.forEach(v=>{const r=run(v.code,{inp:v.inp||[]});assert.equal(r.steps.length,v.notes.length,v.label+': '+r.steps.map(x=>x.l+x.k));if(u.n)assert.equal(r.error,null,v.label)});
  const L=u.ver.map(v=>v.code.split('\n')),w=u.sw;
  assert.equal(L[0][w.l-1],w.pre[0]+w.old+w.post[0]);assert.equal(L[1][w.l-1],w.pre[1]+w.nw+w.post[1]);
  L[0].forEach((x,i)=>i!=w.l-1&&assert.equal(x,L[1][i]))});
 test(`Unit ${u.n}: contoh kode di tiap poin Paham`,()=>u.points.forEach((p,i)=>{const x=p[2],w=`poin ${i+1}`;assert(x,w+' gak ada contohnya');
  const c=x.c??u.ver[x.v].code,L=c.split('\n');[...x.l,...Object.keys(x.n)].forEach(l=>assert(L[l-1],w+' baris '+l));
  if(x.loop){assert(/while/.test(c));return}
  const r=run(c,{inp:x.inp||[]});assert.equal(r.error?.type??null,x.e??null,w);assert(x.t||x.o!==undefined,w);if(x.o!==undefined)assert.equal(clean(r.out),x.o,w);
  if(x.b){const s=r.steps.at(-1);assert.deepEqual([s.frames[0].vars.filter(v=>v[2]!==undefined).map(v=>[v[0],v[2]]),s.heap,s.open||[]],[x.b.v,x.b.h,x.b.o||[]],w+': gambar kotak')}
  /* catatan bentuk "nama = nilai" harus sama dengan isi variabelnya habis baris itu jalan */
  for(const [l,t] of Object.entries(x.n)){const m=t.match(/^(\w+) = ([^,]+)/);if(!m)continue;const s=r.steps.filter(s=>s.l==l).at(-1);assert.equal(s?.frames[0].vars.find(v=>v[0]==m[1])?.[1],m[2],w+': '+t)}}));
 test(`Unit ${u.n}: soal pilihan`,()=>{
  for(const q of [u.ask,u.quiz]){assert.equal(q.opts.length,4);assert.equal(new Set(q.opts.map(o=>o[0])).size,4);q.opts.forEach(o=>assert.equal(o[1].length,2))}
  u.ask.opts.forEach((o,i)=>assert.equal(!!o[2],i!=u.ask.r,o[0]))});
 for(const k of ['ubah','benerin','bikin'])test(`Unit ${u.n}: ${k}`,()=>{assert(u[k].length>=2);u[k].forEach(q=>{assert.equal(q.hints.length,3);assert.equal(J(q,q.sol),null,q.sol);assert(J(q,q.code),'kode awal gak boleh langsung lolos')})});
 test(`Unit ${u.n}: susun`,()=>u.susun.forEach(q=>{assert.equal(J(q,q.lines.join('\n')),null);
  const all=[...q.lines,...q.extra];q.lines.forEach((_,i)=>assert(J(q,q.lines.filter((_,j)=>j!=i).join('\n')),'kurang satu harus salah'));
  q.lines.forEach((x,i)=>{if(i){const s=q.lines.slice();[s[i-1],s[i]]=[s[i],s[i-1]];assert(J(q,s.join('\n')),'ketuker harus salah: '+s)}});
  assert(q.extra.every(e=>all.includes(e)))}));
 test(`Unit ${u.n}: kertas`,()=>u.kertas.forEach(q=>{const w=paper(run(q.code));assert(w.length>1);assert.equal(judgePaper(w.join('\n'),w),null);assert(judgePaper(w.slice(1).join('\n'),w));assert(judgePaper(w.join('\n')+'\nx',w));assert(judgePaper('',w))}))}
const U=n=>UNITS.find(u=>u.n==n),V=(q,k)=>Object.fromEntries(run(q).steps.at(-1).frames[0].vars)[k];
/* yang muncul di output, atau isi satu variabel di akhir. dicocokin sama teks pilihan yang bener */
const lines=(q,inp=[])=>clean(run(q,{inp}).out).split('\n'),key=q=>q.opts[q.r][0],all=x=>x.join(', lalu ');
test('kunci soal pilihan cocok sama Python',()=>{
 const want={0:x=>x[0],1:x=>x[0],4:x=>x.at(-1),10:x=>x.join(', '),12:x=>x.join(', '),17:x=>String(x.length)};
 for(const u of UNITS)assert.equal((want[u.n]||all)(lines(u.ver[0].code,u.ver[0].inp)),key(u.ask),'Tebak unit '+u.n);
 const q0=U(0).quiz,r=run(q0.code);assert.equal(clean(r.out).split('\n').join(', '),key(q0));assert(r.error);
 assert.equal(lines(U(1).quiz.code)[0],`<class '${key(U(1).quiz)}'>`);
 assert.equal(V(U(2).quiz.code,'b'),key(U(2).quiz));assert.equal(V(U(7).quiz.code,'x'),key(U(7).quiz));assert.equal(V(U(10).quiz.code,'n'),key(U(10).quiz));
 for(const n of [3,4,5,6,8,9,13,18,19,20,21,22,23])assert.equal(all(lines(U(n).quiz.code)),key(U(n).quiz),'Paham unit '+n);
 for(const n of [11,12,14,17])assert.equal(lines(U(n).quiz.code).join(', '),key(U(n).quiz));
 /* unit 16: cuma satu rumus yang ngasih deretan yang sama */
 {const q=U(16).quiz,w=lines(q.code).join();q.opts.forEach((o,i)=>assert.equal(lines(`for k in range(1, 5):\n    print(${o[0]})`).join()==w,i==q.r,o[0]))}
 /* unit 15: cuma satu nilai awal yang bikin versi loop-nya sama dengan versi rekursi */
 const q=U(15).quiz;q.opts.forEach((o,i)=>assert.equal(lines(`h = ${o[0]}\nfor i in range(3):\n    h = h + 2\nprint(h)`)[0]==lines(q.code)[0],i==q.r,o[0]))});
test('isi kunci kertas',()=>assert.deepEqual(Object.fromEntries(UNITS.map(u=>[u.n,u.kertas.map(q=>paper(run(q.code)).join('|'))])),{
 0:['Buka laptop|Login|Error','Dua|Satu|Mulai|Error'],1:['4.0|31|True|Error','10|1|5.0|None|Error'],2:['7|11','9|19'],3:['3|1|4.0|8|8','2|3|3.0|9|0'],
 4:['r|i|444|12|Error','105|15|510|0'],5:['A|B|False','Satu|Tiga|10'],6:['5|12|10','Mulai|4|8|1|2'],7:['2|3|3|4','6|6|None'],8:['6|1|12','30|2|3'],9:['8|5|4','b|a|9|a|2'],
 10:['8|7','5|5|8|8|9'],11:['1|5|12|7','11|3'],12:['1|4|9|7','4|48|483|0'],
 13:['sem|ang|at|smna|gat','p|ap|iap|ap'],14:['5|3|1|15','4|47|472|3','.|.cba'],15:['4321|1234|2112|False','53|5|5|12'],
 16:['2|5|10|17|16','4|9|20|2'],17:['2|4|6','0|1|3'],18:['6|7|True|7','...#|..###|.#####'],
 19:['(1, 2)|False|True|2','((5, 6),)|6|False|()|Error'],20:['2|(5, 2)|5 3|False',"0|7|('kopi', 3)|r"],
 21:['7|-2|4','(3, 0, 6, -1)|(5, 8)|(3, 6)|0'],22:['[4, 1, 7, 4]|1 3|[1, 7, 4]|None','[1, 2, [3], 4, 5]|5 [3]|[9, [3], 4]|2|Error'],23:['[9, 7, 3]|[9, 2]|[1, 2]|False False','[5, 1]|[2, 0]|1|[5, 1, 8]']}));
const bad=(n,k,i,code,re)=>test(`salah umum, unit ${n} ${k} ${i}: ${re}`,()=>assert.match(strip((J(U(n)[k][i],code)||['LOLOS']).join(' / ')),re));
bad(0,'ubah',0,'print("Bangun")\nprint("Sarapan")\nprint("Sikat gigi")',/baris 2 belum pas/);
bad(0,'ubah',0,'print("Bangun")\nprint(Sikat gigi)\nprint("Sarapan")',/baris 2/);
bad(0,'bikin',0,'print("siap")\nprint("Mulai")\nprint("Selesai")',/Besar kecil/);
bad(0,'bikin',0,'print(Siap)',/gak kenal Siap/);
bad(0,'bikin',0,'',/Belum ada yang muncul/);
bad(0,'benerin',0,'print("Pintu dibuka")\nprint("Masuk"',/Kurung/);
bad(0,'benerin',0,U(0).benerin[0].code,/belum ditutup/);
bad(2,'ubah',0,'print(64)',/jumlah belum ada/);
bad(2,'ubah',0,'harga = 12\njumlah = 5\ntotal = 64\nprint(total)',/ditulis langsung/);
bad(2,'benerin',1,U(2).benerin[1].code,/harus nama/);
bad(2,'bikin',0,'suhu = 30\nsuhu + 4\nprint(suhu)',/Yang keluar 30/);
bad(2,'bikin',0,'suhu = 30\nsuhu = 30 + 4\nprint(suhu)',/isi lamanya/);
bad(2,'bikin',0,'suhu = 30\nsuhu + 4 = suhu\nprint(suhu)',/harus nama/);
bad(7,'bikin',0,'def kembalian(uang, harga):\n    print(uang - harga)',/nulis 30 ke output.*None/);
bad(7,'bikin',0,'def kembalian(uang, harga):\n    uang - harga',/ngasih balik None/);
bad(7,'bikin',0,'def kembalian(uang, harga):\n    print(uang - harga)\n    return uang - harga',/masih nulis/);
bad(7,'bikin',0,'def kembalian(uang, harga):\n    return harga - uang',/-30.*30/);
bad(7,'bikin',0,'def kembalian(uang, harga)\n    return uang - harga',/titik dua/);
bad(7,'bikin',0,'def kembalian(uang, harga):\nreturn uang - harga',/Jarak awal/);
bad(7,'bikin',0,'def kembali(uang, harga):\n    return uang - harga',/belum ada/);
bad(7,'bikin',0,'def kembalian(uang):\n    return uang',/TypeError.*Cocokin/);
bad(7,'ubah',0,'def luas(p, l):\n    print(p * l)\n\nprint(luas(3, 4) + luas(2, 5))',/None/);
bad(7,'ubah',0,'def luas(p, l):\n    return p * l\n\nprint(22)',/ditulis langsung/);
bad(7,'benerin',0,U(7).benerin[0].code,/None.*return/);
test('+= juga dianggap pakai isi lama',()=>assert.equal(J(U(2).bikin[0],'suhu = 30\nsuhu += 4\nprint(suhu)'),null));
test('cerita otomatis selalu ada',()=>run('def f(n):\n    while n:\n        n -= 1\nfor i in range(2):\n    if i:\n        f(i)\n    else:\n        pass').steps.forEach((s,i,a)=>assert(tell(s)?.every(Boolean),JSON.stringify(s))));
/* unit 1, 3 sampai 6, 8 sampai 12 */
bad(1,'susun',0,'print(2 + 3)\nprint("2" + 3)\nprint("2 + 3")',/Teks dan angka kecampur/);
bad(1,'ubah',0,'print("20")',/ditulis langsung/);
bad(1,'ubah',0,U(1).ubah[0].code,/Yang keluar 155/);
bad(1,'benerin',0,U(1).benerin[0].code,/Teks dan angka kecampur/);
bad(1,'bikin',0,'print(12 + 30)\nprint(12 + 30)',/baris 2 belum pas.*42/);
bad(3,'ubah',0,'stiker = 50\norang = 4\nprint(stiker / orang)\nprint(stiker % orang)',/12\.5/);
bad(3,'benerin',0,'a = 80\nb = 60\nrata = a + b / 2\nprint(70.0)',/ditulis langsung/);
bad(3,'bikin',0,'detik = 500\nprint(detik % 60)\nprint(detik // 60)',/Yang keluar 20/);
bad(4,'susun',0,'umur = input("Umur? ")\nprint(umur + 1)',/Teks dan angka kecampur/);
bad(4,'ubah',0,'nama = "Raka"\nprint(nama[1])\nprint(nama[-1])',/Yang keluar a/);
bad(4,'ubah',0,'nama = "Raka"\nprint(nama[0])\nprint(nama[4])',/Nomor hurufnya kelewatan/);
bad(4,'ubah',0,'nama = "Raka"\nprint("R")\nprint("a")',/ditulis langsung/);
bad(4,'benerin',0,'harga = 20\ntotal = harga + 5\nprint(total)',/Kalau diketik 7, yang keluar 25/);
bad(4,'benerin',1,'a = int(input("Angka 1? "))\nb = input("Angka 2? ")\nprint(a + b)',/Teks dan angka kecampur/);
bad(4,'bikin',0,'lahir = input("Tahun? ")\nprint(2027 - lahir)',/Teks dan angka kecampur/);
bad(4,'bikin',0,'print(20)',/Kalau diketik 1990/);
bad(4,'bikin',0,'a = int(input())\nb = int(input())\nprint(2027 - a)',/jawabannya udah habis/);
bad(5,'ubah',0,'nilai = int(input("Nilai? "))\nif nilai >= 80:\n    print("A")\nif nilai >= 60:\n    print("B")\nelse:\n    print("C")',/Kalau diketik 90, yang keluar A, B/);
bad(5,'ubah',1,'umur = int(input("Umur? "))\nif umur < 5:\n    print("Gratis")\nelif umur <= 13:\n    print("Murah")\nelse:\n    print("Normal")',/Kalau diketik 13, yang keluar Murah/);
bad(5,'bikin',0,'n = int(input("Angka? "))\nif n % 2 = 0:\n    print("Genap")\nelse:\n    print("Ganjil")',/ngebandingin.*==/);
bad(5,'bikin',0,'n = int(input("Angka? "))\nif n % 2 == 0\n    print("Genap")',/titik dua/);
bad(5,'bikin',0,'n = int(input("Angka? "))\nif n % 2 == 0:\nprint("Genap")',/Jarak awal/);
bad(5,'bikin',0,'print("Ganjil")',/Kalau diketik 4/);
bad(5,'bikin',1,'jam = int(input("Jam? "))\nif jam > 9 and jam < 17:\n    print("Buka")\nelse:\n    print("Tutup")',/Kalau diketik 9, yang keluar Tutup/);
bad(6,'benerin',0,U(6).benerin[0].code,/gak kenal kali10/);
bad(6,'benerin',1,U(6).benerin[1].code,/Jumlah nilai/);
bad(6,'bikin',0,'def kuadrat(n):\n    print(n * n)',/Belum ada yang muncul|kuadrat/);
bad(6,'bikin',0,'def kuadrat(n):\n    return n * n\n\nprint(kuadrat(5))',/belum nulis apa pun/);
bad(6,'bikin',0,'def kuadrat(n):\n    print(5 * 5)\n\nkuadrat(5)',/kuadrat\(4\) nulis 25/);
bad(8,'ubah',0,'skor = 0\n\ndef menang(skor):\n    skor = skor + 10\n    return skor\n\nmenang(skor)\nprint(skor)',/Yang keluar 0/);
bad(8,'ubah',0,'skor = 0\n\ndef menang(skor):\n    skor = skor + 10\n\nskor = menang(skor)\nprint(skor)',/ngasih balik None/);
bad(8,'benerin',0,U(8).benerin[0].code,/gak kenal luas/);
bad(8,'benerin',1,U(8).benerin[1].code,/total di baris 4 belum ada isinya di dalam fungsi/);
bad(8,'bikin',0,'def naik(level):\n    return level + 1\n\nlevel = 3\nnaik(level)\nnaik(level)\nprint(level)',/Yang keluar 3/);
bad(9,'susun',0,'def garis(n):\n    return "-" * n\ndef bingkai(n):\n    return "+" + garis + "+"\nprint(bingkai(4))',/belum dipanggil/);
bad(9,'benerin',1,U(9).benerin[1].code,/belum dipanggil/);
bad(9,'bikin',0,'def menit(jam):\n    return jam * 60\n\ndef lama(mulai, selesai):\n    return (selesai - mulai) * 60',/belum dipakai dua kali/);
bad(9,'bikin',0,'def menit(jam):\n    return jam * 60\n\ndef lama(mulai, selesai):\n    return menit(mulai) - menit(selesai)',/-120/);
bad(10,'benerin',0,U(10).benerin[0].code,/gak selesai|kebanyakan/);
bad(10,'ubah',1,'n = 2\nhasil = 0\nwhile n <= 4:\n    hasil = hasil * n\n    n = n + 1\nprint(hasil)',/Yang keluar 0/);
bad(10,'bikin',0,'def jumlah(n):\n    return n * (n + 1) // 2',/belum pakai while/);
bad(10,'bikin',0,'def jumlah(n):\n    total = 0\n    i = 1\n    while i < n:\n        total = total + i\n        i = i + 1\n    return total',/jumlah\(5\) ngasih balik 10/);
bad(10,'bikin',0,'def jumlah(n):\n    total = 0\n    i = 1\n    while i <= n:\n        total = total + i\n    return total',/Kelamaan.*gak pernah berhenti/);
bad(11,'ubah',0,U(11).ubah[0].code,/belum pakai for/);
bad(11,'ubah',1,'for n in range(3, 6):\n    print(n)',/masih kurang/);
bad(11,'bikin',0,'def jumlah_kuadrat(n):\n    total = 0\n    for i in range(n):\n        total = total + i * i\n    return total',/jumlah_kuadrat\(3\) ngasih balik 5/);
bad(11,'bikin',0,'def jumlah_kuadrat(n):\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i * i\n        return total',/ngasih balik 1/);
bad(12,'susun',0,'n = 472\nwhile n > 0:\n    print(n % 10)\n    n = n % 10',/gak selesai|kebanyakan/);
bad(12,'ubah',0,U(12).ubah[0].code,/kelebihan/);
bad(12,'ubah',0,'for i in range(20, 40):\n    if i % 6 == 0:\n        break\n        print(i)',/Belum ada yang muncul/);
bad(12,'ubah',0,'for i in range(20, 40):\n    if i % 6 == 0:\n        print(i)\nbreak',/break di baris 4 ada di luar pengulangan/);
bad(12,'ubah',1,'for i in range(1, 8):\n    if i % 3 == 0:\n        break\n    print(i)',/masih kurang/);
bad(12,'ubah',1,'for i in range(1, 8):\n    if i % 3 != 0:\n        print(i)',/belum pakai continue/);
bad(12,'benerin',0,U(12).benerin[0].code,/gak selesai/);
bad(12,'benerin',1,U(12).benerin[1].code,/banyak_digit\(472\) ngasih balik 2/);
bad(12,'benerin',1,U(12).benerin[1].code.replace('> 10','>= 10'),/banyak_digit\(472\) ngasih balik 2/);
bad(12,'bikin',0,'def jumlah_digit(n):\n    total = 0\n    while n > 0:\n        n = n // 10\n        total = total + n % 10\n    return total',/ngasih balik 11/);
bad(12,'bikin',0,'def jumlah_digit(n):\n    total = 0\n    while n > 0:\n        total = total + n % 10\n    return total',/Kelamaan.*gak pernah berhenti/);
bad(12,'bikin',1,'def hitung(n, d):\n    ada = 0\n    while n > 0:\n        if n % 10 == d:\n            ada = ada + 1\n            n = n // 10\n    return ada',/Kelamaan/);
bad(13,'ubah',0,'kota = "Surabaya"\nprint(kota[:3])\nprint(kota[3:])',/baris 1 belum pas.*Sur/);
bad(13,'ubah',0,'kota = "Surabaya"\nprint("Sura")\nprint("baya")',/ditulis langsung/);
bad(13,'benerin',0,'kata = "perjalanan"\nprint(kata[4:8])',/Yang keluar alan/);
bad(13,'benerin',0,'kata = "perjalanan"\nprint("ja" + "lan")',/belum pakai slicing/);
bad(13,'bikin',0,'def hapus(kata, h):\n    hasil = ""\n    for ch in kata:\n        if ch != h:\n            hasil = ch\n    return hasil',/ngasih balik 'a'/);
bad(13,'bikin',0,'def hapus(kata, h):\n    for ch in kata:\n        if ch != h:\n            return ch',/ngasih balik 'e'/);
bad(13,'bikin',2,'def tukar(kata):\n    return kata[-1] + kata[1:] + kata[0]',/ngasih balik 'iopik'/);
bad(14,'ubah',0,'for i in range(1, 4):\n    print(i)',/f\(5\).*|Fungsi f belum ada/);
bad(14,'ubah',0,'def f(n):\n    for i in range(1, n + 1):\n        print(i)\n\nf(3)',/masih pakai pengulangan/);
bad(14,'ubah',1,'def jumlah(n):\n    if n == 0:\n        return 0\n    return n * n + jumlah(n)\n\nprint(jumlah(3))',/manggil diri sendiri terus/);
bad(14,'benerin',0,U(14).benerin[0].code,/None yang ikut dihitung.*return/);
bad(14,'benerin',1,U(14).benerin[1].code,/manggil diri sendiri terus/);
bad(14,'benerin',2,U(14).benerin[2].code,/faktorial\(5\) ngasih balik 0/);
bad(14,'bikin',0,'def pangkat(a, n):\n    return a ** n',/belum manggil dirinya sendiri/);
bad(14,'bikin',0,'def pangkat(a, n):\n    return a * pangkat(a, n - 1)',/RecursionError.*bikin dia berhenti/);
bad(14,'bikin',0,'def pangkat(a, n):\n    if n == 0:\n        return 0\n    return a * pangkat(a, n - 1)',/pangkat\(2, 5\) ngasih balik 0/);
bad(14,'bikin',0,'def pangkat(a, n):\n    if n == 0:\n        return 1\n    return a * pangkat(n - 1)',/TypeError.*Cocokin/);
bad(14,'bikin',1,'def jumlah_digit(n):\n    if n == 0:\n        return 0\n    return n % 10 + jumlah_digit(n / 10)',/malah error|ngasih balik/);
bad(14,'bikin',2,'def balik(kata):\n    return kata[::-1]',/belum manggil dirinya sendiri/);
bad(14,'bikin',2,'def balik(kata):\n    return balik(kata[1:]) + kata[0]',/RecursionError.*bikin dia berhenti/);
bad(15,'ubah',0,U(15).ubah[0].code,/masih manggil dirinya sendiri/);
bad(15,'ubah',0,'def tabungan(minggu):\n    hasil = 0\n    for i in range(minggu):\n        hasil = hasil + 20\n    return hasil\n\nprint(tabungan(3))',/tabungan\(0\) ngasih balik 0/);
bad(15,'ubah',0,'def tabungan(minggu):\n    return 100 + 20 * minggu\n\nprint(tabungan(3))',/belum pakai pengulangan/);
bad(15,'ubah',1,U(15).ubah[1].code,/masih pakai pengulangan/);
bad(15,'benerin',0,U(15).benerin[0].code,/jumlah\(4\) ngasih balik 4/);
bad(15,'bikin',0,U(15).bikin[0].sol.replace(/\n\ndef hitung_rekursi[\s\S]*/,''),/Fungsi hitung_rekursi belum ada/);
bad(15,'bikin',0,U(15).bikin[0].sol.replace(/hitung_rekursi\(kata\[1:\], h\)/g,'hitung_loop(kata[1:], h)'),/hitung_rekursi belum manggil dirinya sendiri/);
bad(16,'ubah',0,'total = 0\nfor k in range(1, 4):\n    total = total + k\n    print(total)',/baris 1 belum pas.*1/);
bad(16,'ubah',0,'total = 0\nfor k in range(3):\n    total = total + 4 * k\n    print(total)',/Yang keluar 0/);
bad(16,'benerin',0,U(16).benerin[0].code,/batang\(1\) ngasih balik 3/);
bad(16,'benerin',0,'def batang(n):\n    return 4 * n\n\nprint(batang(2))',/batang\(5\) ngasih balik 20/);
bad(16,'bikin',0,'def lampu(n):\n    return 6 * n - 2',/lampu\(4\) ngasih balik 22/);
test('unit 16: rumus langsung juga diterima',()=>assert.equal(J(U(16).bikin[0],'def lampu(n):\n    return n * (n + 3)'),null));
bad(17,'ubah',0,U(17).ubah[0].code.replace('j in range(4)','j in range(i)'),/baris/);
bad(17,'benerin',0,U(17).benerin[0].code,/baris 2 belum pas/);
bad(17,'benerin',1,U(17).benerin[1].code,/kursi\(2, 5\) ngasih balik 5/);
bad(17,'bikin',0,U(17).bikin[0].sol.replace('        print(baris)','    print(baris)'),/papan\(3\) nulis #\.#/);
bad(17,'bikin',1,U(17).bikin[1].sol.replace('print(baris)','return baris'),/belum nulis apa pun/);
bad(18,'ubah',0,U(18).ubah[0].code,/Fungsi bayar belum ada/);
bad(18,'ubah',0,'def bayar(harga, jumlah):\n    print(harga * jumlah + 5)\n\nbayar(12, 3)\nbayar(20, 2)',/yang dikirim balik None/);
bad(18,'benerin',0,U(18).benerin[0].code,/jumlah\(1\) ngasih balik 2/);
bad(18,'benerin',1,U(18).benerin[1].code,/genap_semua\(18\) ngasih balik True/);
bad(18,'benerin',1,'def genap_semua(n):\n    while n > 0:\n        if n % 2 == 1:\n            return False\n        n = n // 10\n\nprint(genap_semua(418))',/genap_semua\(248\) ngasih balik None/);
bad(18,'bikin',0,U(18).bikin[0].sol.replace('range(1, n)','range(1, n + 1)'),/jumlah_faktor\(6\) ngasih balik 12/);
bad(18,'bikin',0,'def jumlah_faktor(n):\n    total = 0\n    for i in range(1, n):\n        if n % i == 0:\n            total = total + i\n    return total\n\ndef sempurna(n):\n    return n == 6 or n == 28',/sempurna belum manggil jumlah_faktor/);
test('pattern bank: semua kode jalan, unitnya ada, muat di kartu',()=>POLA.forEach(p=>{const r=run(p.code);assert.equal(r.error,null,p.name);assert.equal(clean(r.out),p.o,p.name);assert(U(p.n),p.name);assert(p.code.split('\n').length<=7&&p.code.split('\n').every(l=>l.length<=34),p.name);assert(!/[\u2013\u2014]/.test(p.name+p.when))}));
test('grid: kotak persegi, segitiga, dan yang lagi jalan',()=>{const a=run(U(17).ver[0].code),b=run(U(17).ver[1].code),n=(h,k)=>(h.match(new RegExp(`<i class="${k}">`,'g'))||[]).length,end=r=>kisi(r,r.steps.length-1);
 assert.equal(n(end(a),'ok'),6);assert.equal(n(end(a),'on'),0);assert.equal(n(end(b),'ok'),3);assert.equal(n(end(b),'no'),1);
 assert.match(kisi(a,2),/sekarang i 0 dan j 0/);assert.equal(n(kisi(a,2),'on'),1);assert(!/sekarang/.test(kisi(a,0)));assert(!/sekarang/.test(kisi(a,7)));assert(!/sekarang/.test(kisi(a,8)));assert.match(kisi(a,9),/i 1 dan j 0/);
 assert.equal(kisi(run('for i in range(3):\n    print(i)'),1),'');assert.equal(kisi(run('for i in range(2):\n    for j in range(20):\n        x = 1'),3),'');
 const g=run('for i in range(3):\n    for j in range(i):\n        x = 1');assert.match(end(g),/<b class="">0<\/b><i class="no"><\/i><i class="no"><\/i>/);assert.equal(n(end(g),'ok'),3);assert.equal(kisi(run(U(17).bikin[1].sol+'\n\ntangga(3)'),9),'');
 const f=run('def f(n):\n    for i in range(n):\n        for j in range(n):\n            x = 1\nf(2)\nf(3)');assert.equal(n(end(f),'ok'),9)});
test('rekursi dalam: kode utama selalu ada, yang dilewatin dihitung',()=>{const r=run('def f(n):\n    if n == 0:\n        return 0\n    return 1 + f(n - 1)\nprint(f(50))');assert.equal(r.out,'50\n');
 const d=r.steps.reduce((a,b)=>(b.skip||0)>(a.skip||0)?b:a);assert.equal(d.frames.length,12);assert.equal(d.frames[0].id,0);assert.equal(d.skip,40);assert.equal(d.frames.at(-1).vars[0][1],'0');
 assert(r.steps.filter(s=>!s.skip).every(s=>s.frames.length<=12));assert(JSON.stringify(run('def f(n):\n    return f(n + 1)\nf(0)')).length<2e6)});
test('Visualizer: break dan continue punya cerita sendiri',()=>{const t=q=>run(q).steps.map(s=>strip(tell(s)[0]));
 assert(t(U(12).ver[0].code).includes('break keluar dari pengulangan'));assert(t(U(12).ver[1].code).includes('Sisa putaran ini dilewatin'));
 assert.match(strip(judge({},run('if 1:\n    continue')).join(' ')),/continue di baris 2 ada di luar pengulangan/)});
test('input: ketikan muncul di output, jawaban habis jadi EOFError',()=>{
 const r=run('a = input("Nama? ")\nprint("Hai " + a)',{inp:['Ayu']});assert.equal(r.out,'Nama? Ayu\nHai Ayu\n');assert.deepEqual(r.echo,[[0,10]]);assert.equal(r.steps[0].frames[0].vars[0][1],"'Ayu'");
 const e=run('a = input("X? ")\nb = input("Y? ")',{inp:['1']});assert.equal(e.error.type,'EOFError');assert.equal(e.error.line,2)});
