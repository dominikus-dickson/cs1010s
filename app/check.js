/* Ngecek jawaban dari hasil mesin, dan nyusun pancingan sesuai salahnya. */
export const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const c=s=>`<code>${esc(s)}</code>`;
export const clean=s=>s.split('\n').map(x=>x.trimEnd()).join('\n').trim();
/* q.rec / q.loop = nama fungsi yang wajib rekursi / wajib pengulangan */
/* q.pakai = [fungsi utama, helper yang wajib dipanggil di dalamnya] */
/* q.inp = yang diketik pas ditanya. q.tes = [[ketikan], output] buat ngetes kode yang sama pakai ketikan lain. q.says = output satu panggilan fungsi */
/* q.pre = fungsi yang disediain soal. q.adt = fungsi yang gak boleh ngintip isi pakai [ ]. q.tukar = cara nyimpen lain: hasilnya harus tetap sama */
/* q.habis = [[siapin, jalanin, {yang diliat: isinya}]]. buat fungsi yang ngubah list aslinya */
export const asks=q=>({...(q.habis?{habis:q.habis.map(([a,b,c])=>[a,b,Object.keys(c)])}:{}),...(q.pre?{pre:q.pre}:{}),...(q.tukar?{tukar:q.tukar}:{}),calls:[...Object.keys(q.calls||{}),...Object.keys(q.says||{})],vars:Object.keys(q.vars||{}),inp:q.inp||[],tries:(q.tes||[]).map(t=>t[0])});
/* output tanpa pertanyaan input() dan ketikannya, jadi teks pertanyaannya boleh bebas */
const printed=r=>clean([...(r.echo||[])].reverse().reduce((s,[a,b])=>s.slice(0,a)+s.slice(b),r.out));
/* arti error buat yang baru mulai: [inti, yang dicek] */
export function explain(e){const at=e.line?`baris ${e.line}`:'kode ini',name=(e.msg.match(/'([^']+)'/)||[])[1];
 switch(e.type){
  case'Kelamaan':return e.msg=='output'?['Output-nya kebanyakan','Kayaknya ada pengulangan yang gak pernah selesai']:['Kodenya gak selesai-selesai','Kayaknya ada pengulangan yang gak pernah berhenti, jadi dihentiin'];
  case'UnboundLocalError':return[`${c(name||'Nama ini')} di ${at} belum ada isinya di dalam fungsi`,`Di fungsi itu ada ${c((name||'x')+' = ...')}, jadi Python nganggep dia variabel dalam, bukan yang di luar`];
  case'NameError':return[`Python gak kenal ${c(name||'nama ini')} di ${at}`,'Salah ketik, belum diisi, atau teks yang lupa dikasih kutip?'];
  case'IndentationError':case'TabError':return[`Jarak awal ${at} gak pas`,'Isi fungsi, if, dan pengulangan menjorok 4 spasi, baris biasa mepet kiri'];
  case'SyntaxError':
   if(/unterminated string/.test(e.msg))return[`Teks di ${at} belum ditutup`,'Kutip selalu berpasangan: satu buka, satu tutup'];
   if(/was never closed/.test(e.msg))return[`Kurung di ${at} belum ditutup`,'Tiap kurung buka butuh pasangannya'];
   if(/expected ':'/.test(e.msg))return[`Ada titik dua yang kurang di ${at}`,`Baris ${c('def')}, ${c('if')}, ${c('else')}, ${c('while')}, dan ${c('for')} selalu diakhiri titik dua`];
   if(/Maybe you meant '=='/.test(e.msg)&&/\n\s*(if|elif|while)\b/.test(e.text))return[`Ada ${c('=')} yang dipakai buat ngebandingin di ${at}`,`Nanya sama atau enggak itu pakai ${c('==')}`];
   if(/cannot assign to/.test(e.msg))return[`Sisi kiri = di ${at} harus nama`,'Nilainya di kanan, namanya di kiri'];
   if(/outside loop|not properly in loop/.test(e.msg))return[`${c(name||'continue')} di ${at} ada di luar pengulangan`,`Dia cuma bisa dipakai di dalam ${c('for')} atau ${c('while')}. Cek jarak awalnya`];
   return[`Tulisan di ${at} belum kebaca Python`,'Cek kutip, kurung, dan titik dua di baris itu, atau baris tepat di atasnya'];
  case'TypeError':
   if(/NoneType/.test(e.msg))return[`Ada ${c('None')} yang ikut dihitung di ${at}`,`Fungsi mana yang gak punya ${c('return')}? ${c('append')} dan kawan-kawannya juga ngasih ${c('None')}`];
   if(/can only concatenate tuple/.test(e.msg))return[`Yang disambung ke tuple di ${at} bukan tuple`,`Satu isi pun harus dibungkus dulu, dan butuh koma: ${c('(5,)')}`];
   if(/can only concatenate list/.test(e.msg))return[`Yang disambung ke list di ${at} bukan list`,`Bungkus dulu jadi list: ${c('[5]')}. Atau pakai ${c('append')}`];
   if(/'(map|filter)' object is not subscriptable|'(map|filter)' has no len/.test(e.msg))return[`Hasil ${c((e.msg.match(/map|filter/)||[])[0])} di ${at} belum jadi tuple`,`Bungkus dulu pakai ${c('tuple(...)')}, baru bisa diambil isinya atau dihitung panjangnya`];
   if(/'(int|str|float|bool)' object is not callable/.test(e.msg))return[`Yang dipanggil kayak fungsi di ${at} bukan fungsi`,`Kayaknya yang dikirim hasilnya, bukan fungsinya. Kirim namanya aja, tanpa ${c('( )')}`];
   if(/'tuple' and 'tuple'/.test(e.msg))return[`Dua tuple gak bisa dihitung di ${at}`,'Yang bisa dihitung itu isinya. Ambil dulu angkanya'];
   if(/tuple.*(int|str|float).*concatenate|(int|str|float).*tuple/.test(e.msg))return[`Tuple kecampur sama nilai biasa di ${at}`,'Ambil dulu isinya, atau bungkus nilainya jadi tuple'];
   if(/does not support item assignment/.test(e.msg))return[`Isi ${/str/.test(e.msg)?'teks':'tuple'} di ${at} gak bisa diganti`,`Bikin yang baru, terus simpan lagi ke namanya: ${c('x = ...')}`];
   if(/is not subscriptable/.test(e.msg))return[`Yang dikasih ${c('[ ]')} di ${at} gak punya isi`,`Cuma teks, tuple, dan list yang bisa diambil isinya. ${c('(5)')} tanpa koma itu angka biasa`];
   if(/is not iterable/.test(e.msg))return[`Yang diulang di ${at} bukan kumpulan`,`${c('for')} dan ${c('in')} butuh teks, tuple, list, atau range. ${c('(5)')} tanpa koma itu angka biasa`];
   if(/tuple' object is not callable/.test(e.msg))return[`Ada tuple yang dipanggil kayak fungsi di ${at}`,'Kurang koma di antara dua tuple, atau nama fungsinya ketimpa variabel'];
   if(/positional argument/.test(e.msg))return[`Jumlah nilai yang dikirim ke fungsi gak pas di ${at}`,'Cocokin sama jumlah parameternya'];
   if(/['"]function['"]/.test(e.msg))return[`Ada fungsi yang belum dipanggil di ${at}`,'Manggil fungsi selalu pakai kurung, isinya nilai yang mau dikirim'];
   if(/str/.test(e.msg))return[`Teks dan angka kecampur di ${at}`,'Angka di dalam kutip itu teks'];
   return[`Jenis nilainya gak cocok di ${at}`,'Cek isi tiap variabel di baris itu'];
  case'ZeroDivisionError':return[`Ada pembagian dengan nol di ${at}`,'Cek isi pembaginya'];
  case'IndexError':if(/pop from empty/.test(e.msg))return[`List-nya udah kosong di ${at}`,`Gak ada lagi yang bisa di-${c('pop')}`];return[`Nomor ${/tuple|list|pop/.test(e.msg)?'isinya':'hurufnya'} kelewatan di ${at}`,'Nomor mulai dari 0, jadi nomor terakhir itu panjangnya dikurangi 1'];
  case'ValueError':if(/invalid literal/.test(e.msg))return[`Teks di ${at} gak bisa dijadiin angka`,`${c('int()')} cuma nerima teks yang isinya angka bulat`];if(/not in list/.test(e.msg))return[`Yang dicari di ${at} gak ada di list`,`${c('remove')} dan ${c('index')} butuh isi yang beneran ada. Cek dulu pakai ${c('in')}`];return[`Nilainya gak bisa dipakai di ${at}`,esc(e.msg)];
  case'AttributeError':{const [,who,what]=e.msg.match(/'(\w+)' object has no attribute '(\w+)'/)||[];
   if(who=='NoneType')return[`${c('None')} gak punya ${c(what)} di ${at}`,`Ada hasil ${c('append')} atau sejenisnya yang disimpan ke nama. Method itu ngubah list-nya langsung, dan ngasih balik ${c('None')}`];
   if(who=='tuple')return[`Tuple gak punya ${c(what)} di ${at}`,`Yang bisa diubah isinya itu list. Nulisnya pakai ${c('[ ]')}`];
   if(who)return[`${c(who)} gak punya ${c(what)} di ${at}`,'Cek ejaannya, dan cek jenis datanya'];return[`${e.type} di ${at}`,esc(e.msg)]}
  case'EOFError':return[`Programnya nanya di ${at}, tapi jawabannya udah habis`,`Hitung lagi ada berapa ${c('input()')} yang jalan`];
  case'RecursionError':return['Fungsinya manggil diri sendiri terus','Belum ada yang bikin dia berhenti'];
  default:return[`${e.type} di ${at}`,esc(e.msg)]}}
/* null = bener. selain itu [inti, yang dicek] */
export function judge(q,r){
 if(r.error)return explain(r.error);
 for(const [k,want] of Object.entries(q.calls||{})){const a=r.calls[k],fn=k.split('(')[0];if(!a)continue;
  if(a.error?.type=='NameError'&&a.error.msg.includes(`'${fn}'`))return[`Fungsi ${c(fn)} belum ada`,'Cek ejaan namanya'];
  if(a.error)return[`${c(k)} malah error: ${esc(a.error.type)}`,explain({...a.error})[1]];
  if(a.got!==want){if(a.got=='None')return a.out?[`${c(k)} nulis ${esc(clean(a.out))} ke output, tapi yang dikirim balik ${c('None')}`,'Nilainya harus dikirim ke yang manggil']:[`${c(k)} ngasih balik ${c('None')}`,'Hasilnya belum dikirim balik'];
   return[`${c(k)} ngasih balik ${esc(a.got)}`,`Harusnya ${esc(want)}`]}
  if(a.out)return[`${c(k)} udah ngasih balik nilai yang bener`,`Tapi dia masih nulis ke output. Buang ${c('print')} di dalam fungsinya`]}
 for(const [k,want] of Object.entries(q.says||{})){const a=r.calls[k],fn=k.split('(')[0];if(!a)continue;
  if(a.error?.type=='NameError'&&a.error.msg.includes(`'${fn}'`))return[`Fungsi ${c(fn)} belum ada`,'Cek ejaan namanya'];
  if(a.error)return[`${c(k)} malah error: ${esc(a.error.type)}`,explain({...a.error})[1]];
  if(clean(a.out)!==want)return clean(a.out)?[`${c(k)} nulis ${esc(clean(a.out))}`,`Harusnya ${esc(want)}`]:[`${c(k)} belum nulis apa pun ke output`,`Di dalam fungsinya harus ada ${c('print')}`]}
 if(q.out!==undefined){const say=printed(r),got=say.split('\n'),want=q.out.split('\n');
  if(!say)return['Belum ada yang muncul di output',`Yang bikin tulisan muncul itu ${c('print')}`];
  const k=want.findIndex((x,i)=>x!==got[i]);
  if(k>=0){if(got[k]!==undefined&&got[k].toLowerCase()==want[k].toLowerCase())return[`Besar kecil hurufnya beda di output baris ${k+1}`,'Python nulis persis kayak yang kamu ketik'];
   return got[k]===undefined?['Output-nya masih kurang',`Baru ada ${got.length} dari ${want.length} baris`]:[`Output baris ${k+1} belum pas`,`Yang keluar ${c(got[k])}`]}
  if(got.length>want.length)return['Ada output yang kelebihan',`Harusnya cuma ${want.length} baris`]}
 for(const [i,[t,want]] of (q.tes||[]).entries()){const a=r.tries[i],kl=`Kalau diketik ${t.map(esc).join(' lalu ')}`;if(!a)continue;
  if(a.error)return[`${kl}, malah error: ${esc(a.error.type)}`,explain(a.error)[0]];
  const got=printed(a);if(got!==want)return[got?`${kl}, yang keluar ${c(got.replace(/\n/g,', '))}`:`${kl}, gak ada yang keluar`,`Harusnya ${c(want.replace(/\n/g,', '))}`]}
 for(const [k,want] of Object.entries(q.vars||{}))if(r.vars[k]!==want)return r.vars[k]==null?[`Variabel ${c(k)} belum ada`,'Cek ejaan namanya']:[`Isi ${c(k)} di akhir ${esc(r.vars[k])}`,`Harusnya ${esc(want)}`];
 for(const [i,[siap,jalan,want]] of (q.habis||[]).entries()){const a=r.habis?.[i],fn=(jalan.match(/(\w+)\(/)||[])[1],from=`Mulainya ${c(siap.split('\n')[0])}`;if(!a)continue;
  if(a.error)return a.error.type=='NameError'&&a.error.msg.includes(`'${fn}'`)?[`Fungsi ${c(fn)} belum ada`,'Cek ejaan namanya']:[`${c(jalan)} malah error: ${esc(a.error.type)}`,`${explain(a.error)[1]}. ${from}`];
  for(const [k,w] of Object.entries(want))if(a.look[k]!==w)return[`Habis ${c(jalan)}, ${c(k)} itu ${esc(a.look[k])}`,`Harusnya ${esc(w)}. ${from}`]}
 const bad=(q.no||[]).find(x=>r.facts.consts.includes(x));
 if(bad)return[`Output-nya cocok, tapi ${esc(bad)} ditulis langsung`,'Biarin Python yang ngitung'];
 for(const f of q.rec||[]){if(r.facts.loop.includes(f))return[`Hasilnya cocok, tapi ${c(f)} masih pakai pengulangan`,`Yang diminta rekursi, jadi tanpa ${c('for')} dan ${c('while')}`];
  if(!r.facts.rec.includes(f))return[`Hasilnya cocok, tapi ${c(f)} belum manggil dirinya sendiri`,'Yang diminta rekursi']}
 for(const f of q.loop||[]){if(r.facts.rec.includes(f))return[`Hasilnya cocok, tapi ${c(f)} masih manggil dirinya sendiri`,'Yang diminta pengulangan, jadi tanpa rekursi'];
  if(!r.facts.loop.includes(f))return[`Hasilnya cocok, tapi ${c(f)} belum pakai pengulangan`,`Ulangi pakai ${c('for')}`]}
 if(q.pakai&&!(r.facts.isi[q.pakai[0]]||[]).includes(q.pakai[1]))return[`Hasilnya cocok, tapi ${c(q.pakai[0])} belum manggil ${c(q.pakai[1])}`,'Helper-nya udah ada, tinggal dipakai'];
 for(const f of q.adt||[])if(r.facts.intip.includes(f))return[`Hasilnya cocok, tapi ${c(f)} masih ngambil isi pakai ${c('[ ]')}`,'Dia gak boleh tau isinya disusun gimana. Pakai selector-nya'];
 if(q.tukar)for(const [k,want] of Object.entries(q.calls||{})){const a=r.tukar[k];if(a&&(a.error||a.got!==want))return['Sekarang cocok, tapi rusak kalau cara nyimpennya diganti',`${c(k)} jadi ${a.error?'error':esc(a.got)}. Ada bagian yang gak lewat constructor atau selector`]}
 const miss=(q.must||[]).find(x=>!r.facts.syntax.includes(x)&&!r.facts.calls.includes(x)&&!r.facts.methods.includes(x));
 if(miss)return[`Hasilnya cocok, tapi belum pakai ${miss=='slice'?'slicing':c(miss=='subscript'?'l[nomor]':miss)}`,miss=='slice'?`Bentuknya ${c('kata[a:b]')}`:'Unit ini latihan pakai itu'];
 if(q.self&&!r.facts.sets.some(([l,from])=>l.includes(q.self)&&from.includes(q.self)))return[`Output-nya cocok, tapi ${c(q.self)} belum dihitung dari isi lamanya`,`Sisi kanannya harus pakai ${c(q.self)} juga`];
 if(q.use&&r.facts.calls.filter(x=>x==q.use).length<2)return[`Output-nya cocok, tapi ${c(q.use)} belum dipakai dua kali`,'Butuh dua panggilan'];
 return null}
/* kertas: output yang ditulis tangan */
export const paper=r=>[...clean(r.out).split('\n').filter(Boolean),...(r.error?['Error']:[])];
/* spasi habis koma di tuple dan list gak dinilai, soalnya di kertas juga gak keliatan */
export const rapi=x=>x[0]=='('||x[0]=='['?x.replace(/\s*,\s*/g,', ').replace(/, \)/g,',)').replace(/\(\s+/g,'(').replace(/\s+\)/g,')'):x;
export const ditulis=t=>t.split('\n').map(x=>rapi(x.trim())).filter(Boolean);
export function judgePaper(text,want){const got=ditulis(text),low=x=>x.toLowerCase();
 const k=want.findIndex((x,i)=>got[i]===undefined||(x=='Error'?!low(got[i]).startsWith('error'):got[i]!==x));
 if(k<0)return got.length>want.length?['Ada baris yang kelebihan',`Yang bener cuma sampai baris ${want.length}`]:null;
 if(got[k]===undefined)return['Masih ada yang kurang',`${k} baris pertama udah pas`];
 return[`Output baris ${k+1} belum pas`,k?`${k} baris di atasnya udah pas`:'Mulai lagi dari baris kode paling atas']}
/* cerita otomatis buat kode apa pun */
export function tell(s){const val=(f,k)=>(f.vars.find(v=>v[0]==k)||[])[1],top=s.frames.at(-1),list=(s.set||[]).map(k=>[k,val(top,k)]);
 const by=s.frames.at(-2)?.line;
 if(s.isi)return[`${c(s.isi[0])} sekarang isinya ${esc(s.isi[1])}`,s.implicit?`Fungsinya selesai tanpa ${c('return')}, jadi yang balik ${c('None')}`:'List-nya diubah di tempat, kotaknya tetap yang itu'];
 switch(s.k){
  case'def':return[`Python kenalan sama ${c(s.name||'fungsi ini')}`,'Isinya belum dijalanin'];
  case'class':return['Python kenalan sama class ini','Belum ada object yang dibikin'];
  case'call':return[list.length?list.map(([k,v])=>`${esc(v)} masuk ke ${c(k)}`).join(', '):`Masuk ke fungsi ${c(top.fn=='<lambda>'?'lambda':top.fn)}`,s.by?`Python lompat ke sini karena dipanggil baris ${s.by}`:'Python lompat ke sini'];
  case'error':return null;
  case'return':return[top.fn=='<lambda>'?`${c('lambda')} ngasih balik ${esc(s.ret)}`:`${c('return')} nyiapin ${esc(s.ret)} buat dikirim balik`,`Baris ${by} nunggu hasilnya`];
  case'assign':{if(!list.length)return['Baris ini selesai','Isinya udah diperbarui'];const m=list.map(([k,v])=>`${c(k)} sekarang isinya ${esc(v)}`).join(', ');return[m,s.implicit?`Fungsinya selesai tanpa ${c('return')}, jadi yang balik ${c('None')}`:'Kanan dihitung dulu, baru disimpan ke kiri']}
  case'print':return[`${c('print')} nulis ke output`,s.implicit?`Fungsinya selesai tanpa ${c('return')}, jadi yang balik ${c('None')}`:'Gak ada variabel yang berubah'];
  case'for':return s.taken?[list.map(([k,v])=>`${c(k)} sekarang isinya ${esc(v)}`).join(', '),'Masuk ke putaran berikutnya']:['Putarannya habis','Lanjut ke bawah pengulangan'];
  case'if':case'while':return s.taken?['Syaratnya kepenuhi','Python masuk ke dalam']:['Syaratnya gak kepenuhi',s.k=='if'?'Bagian ini dilewatin':'Pengulangannya selesai'];
  case'break':return[`${c('break')} keluar dari pengulangan`,'Sisa putarannya batal, lanjut ke bawah pengulangan'];
  case'continue':return['Sisa putaran ini dilewatin','Python balik ke atas pengulangan'];
  default:return['Baris ini selesai',s.implicit?`Fungsinya selesai tanpa ${c('return')}, jadi yang balik ${c('None')}`:'Lanjut ke baris berikutnya']}}
