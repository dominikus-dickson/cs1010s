/* Isi pelajaran. Semua soal dibuat baru. Semua kode, kunci, dan jawaban salah dijalanin di cek-otomatis/units.test.mjs.
   Teks: [inti, alasan]. Poin: [inti, alasan, contoh]. contoh: c kode (atau v = pakai ver ke-v), l baris yang disorot, n catatan per baris,
   o output, e jenis error, b gambar kotak dan panah di akhir ({v: [[nama, nomor kotak]], h: isi tiap kotak}), inp yang diketik, t tabel, loop = gak pernah berhenti. Opsi: [teks, [pancingan 1, pancingan 2], kenapa]. hints: pertanyaan, baris yang dilihat, contoh mirip. */
export const STEPS=['Tebak','Liat','Paham','Susun','Ubah','Benerin','Bikin','Kertas'];
export const ABOUT=['Tebak hasilnya sebelum dijalanin','Jalanin kodenya baris demi baris','Kenapa hasilnya bisa begitu','Urutin potongan kodenya','Ganti kode yang udah jalan','Cari dan benerin bug-nya','Tulis sendiri dari nol','Tebak output-nya tanpa Run','Rangkuman unit ini'];
/* kamu ngapain di tiap langkah. dipakai di kartu langkah di sidebar HP */
export const DOING=['Jawab','Baca','Baca','Ngoding','Ngoding','Ngoding','Ngoding','Jawab'];
export const UNITS=[
{n:0,title:'First run',phase:'Phase A: Python basics',
 ver:[
  {label:'"Mandi"',code:'print("Pakai sepatu")\nprint("Mandi")\nprint("Berangkat")',notes:[
   ['Python mulai dari baris paling atas','<code>print</code> nulis teks di dalam kutip ke output'],
   ['Baris 1 selesai, baru baris 2 jalan','Python gak peduli urutannya aneh'],
   ['Baris terakhir selesai, program selesai','Tiga baris kode, tiga baris output']]},
  {label:'Mandi',code:'print("Pakai sepatu")\nprint(Mandi)\nprint("Berangkat")',ask:['Baris 3 masih jalan gak?','Tebak di kepala dulu, baru jalanin'],notes:[
   ['Baris 1 jalan kayak tadi','Python belum tau ada masalah di baris 2'],
   ['Python berhenti di baris 2','Tanpa kutip, <code>Mandi</code> dikira nama, dan nama itu belum pernah dibikin. Baris 3 gak pernah jalan']]}],
 sw:{l:2,btn:['Buang kutipnya','Pasang lagi kutipnya'],pre:['print(','print('],old:'"Mandi"',nw:'Mandi',post:[')',')']},
 ask:{q:'Teks mana yang muncul paling atas?',r:0,opts:[
  ['Pakai sepatu',['Python jalan dari atas ke bawah','Urutan di output ikut urutan di kode'],''],
  ['Mandi',['Buat manusia, mandi memang duluan','Python tau gak mana yang masuk akal?'],'Python gak ngerti arti teksnya. Dia cuma ngikutin urutan baris.'],
  ['Berangkat',['Itu ada di baris paling bawah','Python mulai baca dari mana?'],'Python mulai dari atas, jadi baris paling bawah dijalanin terakhir.'],
  ['Muncul bareng',['Tiap baris dikerjain sendiri-sendiri','Baris mana yang dikerjain duluan?'],'Python ngerjain satu baris sampai selesai, baru pindah ke baris berikutnya.']]},
 points:[
  ['Python jalan dari atas ke bawah','Satu baris sampai selesai, baru baris berikutnya. Masuk akal atau enggak, urutannya tetap itu.',
   {v:0,l:[],n:{1:"duluan",2:"habis itu",3:"terakhir"},o:"Pakai sepatu\nMandi\nBerangkat"}],
  ['Teks harus dibungkus kutip','<code>"Mandi"</code> itu teks. <code>Mandi</code> tanpa kutip itu nama, dan Python bakal nyari isinya.',
   {c:"print(\"Mandi\")\nprint(Mandi)",l:[2],n:{1:"teks",2:"nama, dicari isinya"},o:"Mandi",e:"NameError"}],
  ['Error bikin program berhenti','Baris sebelum error udah terlanjur jalan. Baris sesudahnya gak pernah jalan.',
   {v:1,l:[2],n:{1:"udah jalan",2:"berhenti di sini",3:"gak pernah jalan"},o:"Pakai sepatu",e:"NameError"}]],
 quiz:{q:'Apa yang muncul sebelum error?',code:'print("Satu")\nprint("Dua")\nprint(Tiga)\nprint("Empat")',r:1,opts:[
  ['Gak ada',['Python gak ngecek semua nama di awal','Baris 1 aman gak?'],''],
  ['Satu, Dua',['Baris 1 dan 2 udah terlanjur jalan','Berhentinya baru di baris 3'],''],
  ['Satu, Dua, Empat',['Error bukan berarti baris itu dilewatin','Habis error, program masih jalan gak?'],''],
  ['Satu, Dua, Tiga',['Baris 3 beda dari yang lain','Tiga di situ pakai kutip gak?'],'']]},
 susun:[
  {out:'Masak air\nMasukin teh\nMinum',lines:['print("Masak air")','print("Masukin teh")','print("Minum")'],extra:['print(Minum)'],hints:['Baris mana yang harus jalan duluan?','Ada dua potongan yang mirip. Cek kutipnya']},
  {out:'Tiga\nDua\nSatu',lines:['print("Tiga")','print("Dua")','print("Satu")'],extra:['print(Satu)'],hints:['Teks paling atas di output datang dari baris berapa?','Ada dua potongan yang mirip. Cek kutipnya']}],
 ubah:[
  {task:['Tambahin <code>Sikat gigi</code> di antara Bangun dan Sarapan','Output-nya jadi tiga baris'],code:'print("Bangun")\nprint("Sarapan")',sol:'print("Bangun")\nprint("Sikat gigi")\nprint("Sarapan")',out:'Bangun\nSikat gigi\nSarapan',
   hints:['Mau muncul di tengah, berarti barisnya ditaruh di mana?','Bikin baris kosong di bawah baris 1','Bentuknya sama kayak baris lain: <code>print("teksnya")</code>']},
  {task:['Tuker urutannya: Mendung dulu, baru Hujan','Terus tambahin <code>Banjir</code> di paling bawah'],code:'print("Hujan")\nprint("Mendung")',sol:'print("Mendung")\nprint("Hujan")\nprint("Banjir")',out:'Mendung\nHujan\nBanjir',
   hints:['Output ngikutin urutan apa?','Baris 1 dan 2 perlu tukar tempat','Baris baru bentuknya <code>print("teksnya")</code>']}],
 benerin:[
  {task:['Kode ini error. Benerin biar dua barisnya muncul','Kalau tulisannya rusak, Python nolak dari awal. Gak ada satu baris pun yang jalan'],code:'print("Pintu dibuka")\nprint("Masuk)',sol:'print("Pintu dibuka")\nprint("Masuk")',out:'Pintu dibuka\nMasuk',
   hints:['Jalanin dulu. Pesan errornya nunjuk baris berapa?','Bandingin baris 2 sama baris 1, huruf demi huruf','Teks selalu dibuka dan ditutup kutip: <code>"Halo"</code>']},
  {task:['Kode ini error. Benerin biar dua barisnya muncul','Besar kecil huruf ngaruh di Python'],code:'print("Lampu nyala")\nPrint("Terang")',sol:'print("Lampu nyala")\nprint("Terang")',out:'Lampu nyala\nTerang',
   hints:['Jalanin dulu. Nama apa yang gak dikenal Python?','Bandingin huruf pertama di baris 1 dan 2','<code>print</code> selalu ditulis huruf kecil semua']}],
 bikin:[
  {task:['Tulis program yang output-nya tiga baris: <code>Siap</code>, <code>Mulai</code>, <code>Selesai</code>','Ketik sendiri dari nol'],code:'',sol:'print("Siap")\nprint("Mulai")\nprint("Selesai")',out:'Siap\nMulai\nSelesai',
   hints:['Tiga baris output butuh berapa <code>print</code>?','Mulai dari satu baris dulu, terus jalanin','Satu barisnya kayak gini: <code>print("Halo")</code>']},
  {task:['Tulis program yang output-nya tiga baris: <code>Merah</code>, <code>Kuning</code>, <code>Hijau</code>','Ketik sendiri dari nol'],code:'',sol:'print("Merah")\nprint("Kuning")\nprint("Hijau")',out:'Merah\nKuning\nHijau',
   hints:['Tiap warna muncul di baris sendiri. Butuh berapa <code>print</code>?','Mulai dari satu baris dulu, terus jalanin','Satu barisnya kayak gini: <code>print("Biru")</code>']}],
 kertas:[
  {code:'print("Buka laptop")\nprint("Login")\nprint(Password)\nprint("Masuk")',hints:['Baris mana yang beda sendiri?','Baris 3 gak pakai kutip. Habis itu programnya gimana?','Yang udah jalan tetap muncul, terus tulis Error']},
  {code:'print("Dua")\nprint("Satu")\nprint("Mulai")\nprint(Selesai)',hints:['Urutannya ikut arti teksnya, atau ikut baris?','Cek kutip di baris 4','Yang udah jalan tetap muncul, terus tulis Error']}]},

{n:1,title:'Values and types',phase:'Phase A: Python basics',
 ver:[
  {label:'teks',code:'print("2" + "3")\nprint("Selesai")',notes:[
   ['Dua teks ditempel jadi <code>23</code>','Ada kutipnya, jadi <code>"2"</code> itu teks. Buat teks, <code>+</code> artinya tempel'],
   ['Lanjut ke baris berikutnya','Python gak protes, soalnya nempelin teks memang boleh']]},
  {label:'angka',code:'print(2 + 3)\nprint("Selesai")',ask:['Sekarang output-nya apa?','Yang ilang cuma kutipnya. Tebak di kepala dulu'],notes:[
   ['Dua angka dijumlahin jadi 5','Tanpa kutip, <code>2</code> itu angka. Buat angka, <code>+</code> artinya tambah'],
   ['Tandanya sama, hasilnya beda','Yang nentuin itu tipe nilainya, bukan tandanya']]}],
 sw:{l:1,btn:['Buang kutipnya','Pasang lagi kutipnya'],pre:['print(','print('],old:'"2" + "3"',nw:'2 + 3',post:[')',')']},
 ask:{q:'Baris pertama output-nya apa?',r:1,opts:[
  ['5',['Itu bener kalau 2 dan 3 angka','Di sini dua-duanya dibungkus apa?'],'Pakai kutip, "2" dan "3" itu teks. Python nempelin teks, gak ngejumlahin.'],
  ['23',['Dua-duanya teks','Teks ditambah teks artinya ditempel'],''],
  ['2 + 3',['Kutipnya ada dua pasang, bukan satu','Tanda + ada di dalam atau di luar kutip?'],'Tanda + ada di luar kutip, jadi Python ngerjain dulu baru di-print. Kalau semuanya di dalam satu kutip, baru muncul apa adanya.'],
  ['Error',['Teks boleh ditambah teks','Kira-kira jadinya apa?'],'Yang error itu teks ditambah angka. Teks ditambah teks boleh, hasilnya ditempel.']]},
 points:[
  ['Tipe nentuin arti <code>+</code>','Angka dijumlahin, teks ditempel. Teks ditambah angka langsung error, Python gak mau nebak maksudmu.',
   {c:"print(2 + 3)\nprint(\"2\" + \"3\")\nprint(\"2\" + 3)",l:[1,2],n:{1:"angka, dijumlahin",2:"teks, ditempel",3:"campur, error"},o:"5\n23",e:"TypeError"}],
  ['Ada kutip berarti teks, tipenya <code>str</code>','<code>"19"</code> itu teks walaupun isinya angka. Kalau ragu, tanya Python: <code>type("19")</code>.',
   {c:"print(type(\"19\"))\nprint(type(19))",l:[1],n:{1:"pakai kutip",2:"gak pakai kutip"},o:"<class 'str'>\n<class 'int'>"}],
  ['Angka ada dua: <code>int</code> dan <code>float</code>','<code>19</code> itu <code>int</code>, <code>19.5</code> itu <code>float</code>. Kalau dicampur hasilnya <code>float</code>: <code>1 + 2.0</code> jadi <code>3.0</code>.',
   {c:"print(type(19))\nprint(type(19.5))\nprint(1 + 2.0)",l:[3],n:{3:"dicampur jadi float"},o:"<class 'int'>\n<class 'float'>\n3.0"}],
  ['Masih ada <code>bool</code> dan <code>None</code>','<code>bool</code> isinya cuma <code>True</code> atau <code>False</code>. <code>None</code> artinya gak ada nilai. Huruf depannya besar dan gak pakai kutip.',
   {c:"lulus = True\nnilai = None\nprint(lulus)\nprint(nilai)",l:[1,2],n:{1:"bool",2:"gak ada nilai"},o:"True\nNone"}]],
 quiz:{q:'Tipe apa yang muncul?',code:'print(type("3.5"))',r:2,opts:[
  ['float',['3.5 tanpa kutip memang float','Di sini ada kutipnya gak?'],''],
  ['int',['int itu bilangan bulat tanpa kutip','Yang ini dibungkus apa?'],''],
  ['str',['Ada kutip berarti teks','Isinya mau angka atau huruf, tetap str'],''],
  ['Error',['type boleh dipakai ke nilai apa pun','Liat kutipnya'],'']]},
 susun:[
  {out:'5\n23\n2 + 3',lines:['print(2 + 3)','print("2" + "3")','print("2 + 3")'],extra:['print("2" + 3)'],hints:['Baris mana yang dijumlahin, mana yang ditempel, mana yang muncul apa adanya?','Teks gak bisa ditambah angka. Ada potongan yang nyampur dua-duanya']},
  {out:'46\n10\n4 + 6',lines:['print("4" + "6")','print(4 + 6)','print("4 + 6")'],extra:['print(4 + "6")'],hints:['Baris mana yang ditempel, mana yang dijumlahin, mana yang muncul apa adanya?','Teks gak bisa ditambah angka. Ada potongan yang nyampur dua-duanya']}],
 ubah:[
  {task:['Kodenya nempelin teks. Ubah biar dijumlahin, jadi 20','Biarin Python yang ngitung, jangan tulis 20'],code:'print("15" + "5")',sol:'print(15 + 5)',out:'20',no:['20',"'20'"],
   hints:['Apa yang bikin <code>15</code> dianggap teks?','Angka gak pakai kutip','Contoh buat angka lain: <code>print(7 + 1)</code>']},
  {task:['Kodenya ngejumlahin angka. Ubah biar ditempel, jadi 85','Biarin Python yang nempelin, jangan tulis 85'],code:'print(8 + 5)',sol:'print("8" + "5")',out:'85',no:['85',"'85'"],
   hints:['Buat apa <code>+</code> artinya tempel?','Teks selalu dibungkus kutip, masing-masing','Contoh buat teks lain: <code>print("7" + "1")</code>']}],
 benerin:[
  {task:['Harusnya output-nya <code>Umur: 19</code>, tapi malah error','Baca pesan errornya, dia nyebut dua tipe'],code:'print("Umur: " + 19)',sol:'print("Umur: " + "19")',out:'Umur: 19',
   hints:['Yang kiri tipe apa, yang kanan tipe apa?','<code>19</code> masih angka, padahal mau ditempel ke teks','Teks ketemu teks: <code>"Lantai " + "3"</code>']},
  {task:['Harusnya output-nya 10, tapi malah error','Baca pesan errornya, dia nyebut dua tipe'],code:'print(5 + "5")',sol:'print(5 + 5)',out:'10',no:['10',"'10'"],
   hints:['Yang kiri tipe apa, yang kanan tipe apa?','Mau dijumlahin, berarti dua-duanya harus angka','Angka ketemu angka: <code>3 + 3</code>']}],
 bikin:[
  {task:['Tulis dua baris kode. Baris pertama ngitung 12 + 30, baris kedua nulis <code>12 + 30</code> apa adanya','Output-nya 42, terus 12 + 30'],code:'',sol:'print(12 + 30)\nprint("12 + 30")',out:'42\n12 + 30',no:['42',"'42'"],
   hints:['Yang satu dihitung, yang satu cuma teks. Bedanya di apa?','Baris pertama tanpa kutip, baris kedua pakai kutip','Contoh buat angka lain: <code>print(1 + 1)</code> dan <code>print("1 + 1")</code>']},
  {task:['Tulis dua baris kode. Baris pertama nulis <code>25 + 8</code> apa adanya, baris kedua ngitung 25 + 8','Output-nya 25 + 8, terus 33'],code:'',sol:'print("25 + 8")\nprint(25 + 8)',out:'25 + 8\n33',no:['33',"'33'"],
   hints:['Yang satu cuma teks, yang satu dihitung. Bedanya di apa?','Baris pertama pakai kutip, baris kedua tanpa kutip','Contoh buat angka lain: <code>print("1 + 1")</code> dan <code>print(1 + 1)</code>']}],
 kertas:[
  {code:'print(3 + 1.0)\nprint("3" + "1")\nprint(True)\nprint(1 + "1")\nprint("Beres")',hints:['Tulis dulu tipe tiap nilai di pinggir kertas','<code>int</code> ditambah <code>float</code> hasilnya <code>float</code>, jadi ada komanya','Baris 4 nyampur angka sama teks. Habis itu programnya gimana?']},
  {code:'print("1" + "0")\nprint(1 + 0)\nprint(2.5 + 2.5)\nprint("None")\nprint("Umur" + 5)',hints:['Tulis dulu tipe tiap nilai di pinggir kertas','<code>float</code> tetap <code>float</code> walaupun hasilnya bulat','Baris 5 nyampur teks sama angka. Habis itu programnya gimana?']}]},

{n:2,title:'Variables',phase:'Phase A: Python basics',
 ver:[
  {label:'saldo',code:'saldo = 10\nsaldo = saldo + 5\nprint(saldo)',notes:[
   ['10 disimpan dengan nama <code>saldo</code>','Tanda <code>=</code> artinya simpan ke nama di kiri'],
   ['Kanan dihitung dulu: 10 + 5','Hasilnya 15 disimpan ke <code>saldo</code>, jadi 10 ketimpa'],
   ['<code>print</code> nulis isi <code>saldo</code> yang sekarang','Isi yang lama udah gak ada']]},
  {label:'hasil',code:'saldo = 10\nhasil = saldo + 5\nprint(saldo)',ask:['Sekarang output-nya berapa?','Baris 3 masih print saldo. Tebak di kepala dulu'],notes:[
   ['10 disimpan dengan nama <code>saldo</code>','Sama kayak tadi'],
   ['Kanan dihitung dulu: 10 + 5','Tapi sekarang 15 disimpan ke <code>hasil</code>. <code>saldo</code> cuma dibaca'],
   ['<code>saldo</code> masih 10','Variabel cuma berubah kalau namanya ada di kiri <code>=</code>']]}],
 sw:{l:2,btn:['Simpan ke hasil aja','Balik ke saldo'],pre:['',''],old:'saldo',nw:'hasil',post:[' = saldo + 5',' = saldo + 5']},
 ask:{q:'Apa output-nya?',r:1,opts:[
  ['10',['10 itu isi awalnya','Baris 2 ngapain ke saldo?'],'Baris 2 nyimpen nilai baru ke saldo, jadi 10 udah ketimpa sebelum di-print.'],
  ['15',['Isi lama dipakai buat ngitung isi baru','Terus isi barunya nimpa yang lama'],''],
  ['saldo + 5',['Python gak nyimpen rumusnya','10 + 5 dihitung dulu jadi berapa?'],'Python ngitung sisi kanan sampai jadi satu nilai, baru disimpan. Rumusnya gak ikut kesimpen.'],
  ['Error',['Di matematika memang mustahil','Di Python, = itu artinya sama dengan atau simpan?'],'Di Python tanda = bukan persamaan. Artinya: hitung yang kanan, simpan ke yang kiri.']]},
 points:[
  ['Kanan dihitung dulu, baru disimpan ke kiri','<code>saldo = saldo + 5</code> dibaca: ambil isi <code>saldo</code>, tambah 5, simpan lagi ke <code>saldo</code>.',
   {v:0,l:[2],n:{1:"saldo = 10",2:"10 + 5 dulu, baru disimpan"},o:"15"}],
  ['Satu nama cuma nyimpen satu nilai','Begitu diisi yang baru, yang lama hilang. Python gak nyimpen riwayatnya.',
   {v:0,l:[2],n:{1:"saldo = 10",2:"saldo = 15, 10-nya ilang"},o:"15"}],
  ['Variabel berubah cuma kalau ada di kiri <code>=</code>','Kalau namanya di kanan, dia cuma dibaca. Isinya tetap.',
   {v:1,l:[2],n:{1:"saldo = 10",2:"hasil = 15, saldo tetap 10"},o:"10"}]],
 quiz:{q:'Di akhir, b isinya berapa?',code:'a = 3\nb = a\na = 7',r:0,opts:[
  ['3',['b nyimpen nilai 3, bukan nyimpen a','Baris 3 cuma ngubah a'],''],
  ['7',['b gak nyambung terus ke a','Waktu baris 2 jalan, a isinya berapa?'],''],
  ['a',['Kanan selalu dihitung jadi nilai dulu','Waktu baris 2 jalan, a isinya berapa?'],''],
  ['Error',['Tiga baris ini valid','Coba baca baris 2 dari kanan ke kiri'],'']]},
 susun:[
  {out:'12',lines:['pulsa = 20','pulsa = pulsa - 8','print(pulsa)'],extra:['pulsa - 8'],hints:['Sebelum dikurangi, <code>pulsa</code> harus udah punya apa?','Ada potongan yang ngitung doang tapi gak nyimpen hasilnya']},
  {out:'30',lines:['skor = 10','skor = skor * 3','print(skor)'],extra:['skor * 3'],hints:['Sebelum dikali, <code>skor</code> harus udah punya apa?','Ada potongan yang ngitung doang tapi gak nyimpen hasilnya']}],
 ubah:[
  {task:['Belinya jadi 5, terus tambah ongkir 4','Output-nya jadi 64. Biarin Python yang ngitung, jangan tulis 64'],code:'harga = 12\njumlah = 3\ntotal = harga * jumlah\nprint(total)',sol:'harga = 12\njumlah = 5\ntotal = harga * jumlah + 4\nprint(total)',out:'64',vars:{jumlah:'5',total:'64'},no:['64','60'],
   hints:['Angka mana yang nentuin banyaknya barang?','Jumlah ada di baris 2, hitungannya di baris 3','Nambahin sesuatu ke hitungan: <code>total = harga * jumlah + 1</code>']},
  {task:['Tiketnya jadi 4 orang, terus dipotong diskon 10','Output-nya jadi 70. Biarin Python yang ngitung, jangan tulis 70'],code:'tiket = 20\norang = 2\nbayar = tiket * orang\nprint(bayar)',sol:'tiket = 20\norang = 4\nbayar = tiket * orang - 10\nprint(bayar)',out:'70',vars:{orang:'4',bayar:'70'},no:['70','80'],
   hints:['Angka mana yang nentuin banyaknya orang?','Orang ada di baris 2, hitungannya di baris 3','Ngurangin hasil hitungan: <code>bayar = tiket * orang - 1</code>']}],
 benerin:[
  {task:['Harusnya output-nya 30, tapi malah error','Isinya udah bener semua. Yang salah bukan angkanya'],code:'uang = 50\nsisa = uang - belanja\nbelanja = 20\nprint(sisa)',sol:'uang = 50\nbelanja = 20\nsisa = uang - belanja\nprint(sisa)',out:'30',no:['30'],
   hints:['Waktu baris 2 jalan, <code>belanja</code> udah ada belum?','Liat baris 2 dan 3. Mana yang harus duluan?','Isi dulu, baru dipakai: <code>a = 1</code> lalu <code>b = a + 1</code>']},
  {task:['Harusnya output-nya 3, tapi malah error','Baca pesan errornya pelan-pelan'],code:'5 = stok\nstok = stok - 2\nprint(stok)',sol:'stok = 5\nstok = stok - 2\nprint(stok)',out:'3',no:['3'],
   hints:['Yang nyimpen itu sisi kiri atau kanan <code>=</code>?','Baris 1 kebalik','Nama di kiri, nilai di kanan: <code>umur = 19</code>']}],
 bikin:[
  {task:['Simpan 30 di <code>suhu</code>, naikin 4, terus print','Naikinnya pakai isi <code>suhu</code> yang lama. Output-nya 34'],code:'',sol:'suhu = 30\nsuhu = suhu + 4\nprint(suhu)',out:'34',vars:{suhu:'34'},no:['34'],self:'suhu',
   hints:['Butuh tiga baris: simpan, naikin, print. Mulai dari mana?','Baris kedua: kiri <code>suhu</code>, kanannya hitungan yang pakai <code>suhu</code>','Contoh buat nama lain: <code>umur = umur + 1</code>']},
  {task:['Simpan 80 di <code>baterai</code>, kurangi 25, terus print','Nguranginnya pakai isi <code>baterai</code> yang lama. Output-nya 55'],code:'',sol:'baterai = 80\nbaterai = baterai - 25\nprint(baterai)',out:'55',vars:{baterai:'55'},no:['55'],self:'baterai',
   hints:['Butuh tiga baris: simpan, kurangi, print. Mulai dari mana?','Baris kedua: kiri <code>baterai</code>, kanannya hitungan yang pakai <code>baterai</code>','Contoh buat nama lain: <code>umur = umur - 1</code>']}],
 kertas:[
  {code:'a = 4\nb = a\na = a + 3\nb = b + a\nprint(a)\nprint(b)',hints:['Tulis dua kolom di kertas: a dan b. Coret isi lama tiap ketimpa','Di baris 4, <code>a</code> yang dipakai itu isi yang baru atau lama?','Habis baris 3: a isinya 7, b masih 4']},
  {code:'x = 2\ny = x * 5\nx = y - 1\ny = y + x\nprint(x)\nprint(y)',hints:['Tulis dua kolom di kertas: x dan y. Coret isi lama tiap ketimpa','Di baris 4, <code>x</code> yang dipakai itu isi yang baru atau lama?','Habis baris 3: x isinya 9, y masih 10']}]},

{n:3,title:'Operators',phase:'Phase A: Python basics',
 ver:[
  {label:'//',code:'menit = 135\nhasil = menit // 60\nprint(hasil)',notes:[
   ['135 disimpan dengan nama <code>menit</code>','Sekarang mau dibagi per 60 menit'],
   ['<code>//</code> ngitung ada berapa 60 yang utuh','Di dalam 135 muat dua kali 60. Sisanya dibuang'],
   ['Dua jam penuh','Bulatnya selalu ke bawah, walaupun lebihnya banyak']]},
  {label:'%',code:'menit = 135\nhasil = menit % 60\nprint(hasil)',ask:['Kalau diganti jadi <code>%</code>, berapa?','Ini bukan persen. Tebak di kepala dulu'],notes:[
   ['135 disimpan dengan nama <code>menit</code>','Sama kayak tadi'],
   ['<code>%</code> ngambil sisanya','Dua kali 60 itu 120. Dari 135 masih sisa 15'],
   ['Lebih 15 menit','Jadi 135 menit itu 2 jam 15 menit. <code>//</code> dan <code>%</code> sering dipakai berpasangan']]}],
 sw:{l:2,btn:['Ganti jadi %','Balik ke //'],pre:['hasil = menit ','hasil = menit '],old:'//',nw:'%',post:[' 60',' 60']},
 ask:{q:'Apa output-nya?',r:0,opts:[
  ['2',['Yang dihitung cuma yang utuh','Sisa 15 menitnya dibuang'],''],
  ['2.25',['Itu hasil bagi biasa, pakai satu garis miring','Di sini garis miringnya ada dua'],'2.25 itu hasil dari / biasa. Kalau // yang dipakai, angka di belakang koma dibuang.'],
  ['3',['135 menit itu udah nyampe 3 jam belum?','// bulatnya ke atas atau ke bawah?'],'// selalu ngebuletin ke bawah. Jam ketiganya belum penuh, jadi gak dihitung.'],
  ['15',['15 itu sisanya','Yang ditanya sisa, atau berapa kali muat?'],'15 itu sisa baginya. Yang ngambil sisa itu %, sedangkan // ngitung berapa kali muat.']]},
 points:[
  ['<code>//</code> ngitung berapa kali muat','<code>17 // 5</code> itu 3, soalnya 5 muat tiga kali di 17. Hasilnya dibuletin ke bawah.',
   {c:"print(17 // 5)\nprint(135 // 60)",l:[1],n:{1:"5 muat 3 kali",2:"60 muat 2 kali"},o:"3\n2"}],
  ['<code>%</code> ngambil sisanya','<code>17 % 5</code> itu 2. Kalau sisanya 0, berarti habis dibagi. Ini cara ngecek genap: <code>n % 2</code>.',
   {c:"print(17 % 5)\nprint(8 % 2)\nprint(7 % 2)",l:[1],n:{1:"sisa 2",2:"sisa 0, genap",3:"sisa 1, ganjil"},o:"2\n0\n1"}],
  ['<code>/</code> selalu ngasih <code>float</code>','<code>6 / 2</code> hasilnya <code>3.0</code>, bukan <code>3</code>. Walaupun pas dibagi.',
   {c:"print(6 / 2)\nprint(6 // 2)",l:[1],n:{1:"float",2:"int"},o:"3.0\n3"}],
  ['Ada urutan ngitungnya','Kurung dulu, terus <code>**</code> (pangkat), terus <code>* / // %</code>, terakhir <code>+ -</code>. Kalau setingkat, dari kiri ke kanan.',
   {c:"print(2 + 3 * 4)\nprint((2 + 3) * 4)\nprint(2 * 3 ** 2)",l:[],n:{1:"3 * 4 dulu",2:"kurung dulu",3:"3 ** 2 dulu"},o:"14\n20\n18"}]],
 quiz:{q:'Apa output-nya?',code:'print(10 - 7 % 4 * 2)',r:0,opts:[
  ['4',['7 % 4 itu 3, dikali 2 jadi 6','Terakhir baru 10 - 6'],''],
  ['6',['Itu hasilnya kalau dikerjain lurus dari kiri','- setingkat sama % gak?'],''],
  ['3',['Kamu ngerjain 4 * 2 duluan','% dan * itu setingkat. Mana yang lebih kiri?'],''],
  ['4.0',['Angkanya udah bener','Dari operator di sini, ada yang ngasih float gak?'],'']]},
 susun:[
  {out:'3\n1',lines:['permen = 10','print(permen // 3)','print(permen % 3)'],extra:['print(permen / 3)'],hints:['10 permen buat 3 anak. Baris pertama output itu jatah atau sisanya?','Ada potongan yang ngasih angka di belakang koma']},
  {out:'3\n20',lines:['detik = 200','print(detik // 60)','print(detik % 60)'],extra:['print(detik / 60)'],hints:['200 detik itu 3 menit lebih 20 detik. Baris mana yang keluar duluan?','Ada potongan yang ngasih angka di belakang koma']}],
 ubah:[
  {task:['50 stiker buat 4 orang. Print jatah tiap orang yang bulat, terus print sisanya','Biarin Python yang ngitung'],code:'stiker = 50\norang = 4\nprint(stiker / orang)',sol:'stiker = 50\norang = 4\nprint(stiker // orang)\nprint(stiker % orang)',out:'12\n2',no:['12','2'],
   hints:['Sekarang keluarnya 12.5. Operator mana yang ngebuang komanya?','Baris 3 diganti, terus tambah satu baris lagi buat sisanya','Contoh buat angka lain: <code>9 // 2</code> dan <code>9 % 2</code>']},
  {task:['Bukunya 95 halaman, sehari baca 10. Print berapa hari penuh, terus print sisa halamannya','Biarin Python yang ngitung'],code:'halaman = 95\nsehari = 10\nprint(halaman / sehari)',sol:'halaman = 95\nsehari = 10\nprint(halaman // sehari)\nprint(halaman % sehari)',out:'9\n5',no:['9','5'],
   hints:['Sekarang keluarnya 9.5. Operator mana yang ngebuang komanya?','Baris 3 diganti, terus tambah satu baris lagi buat sisanya','Contoh buat angka lain: <code>9 // 2</code> dan <code>9 % 2</code>']}],
 benerin:[
  {task:['Rata-rata 80 dan 60 harusnya 70.0, tapi keluarnya 110.0','Gak ada error. Yang salah urutan ngitungnya'],code:'a = 80\nb = 60\nrata = a + b / 2\nprint(rata)',sol:'a = 80\nb = 60\nrata = (a + b) / 2\nprint(rata)',out:'70.0',no:['70','70.0'],
   hints:['Mana yang dikerjain Python duluan, <code>+</code> atau <code>/</code>?','Sekarang yang dibagi 2 cuma <code>b</code>','Kurung dikerjain duluan: <code>(1 + 2) * 3</code>']},
  {task:['Beli 2 paket. Tiap paket bayar harga dan ongkir, jadi harusnya 50, tapi keluarnya 30','Gak ada error. Yang salah urutan ngitungnya'],code:'harga = 20\nongkir = 5\ntotal = harga + ongkir * 2\nprint(total)',sol:'harga = 20\nongkir = 5\ntotal = (harga + ongkir) * 2\nprint(total)',out:'50',no:['50'],
   hints:['Mana yang dikerjain Python duluan, <code>+</code> atau <code>*</code>?','Sekarang yang dikali 2 cuma <code>ongkir</code>','Kurung dikerjain duluan: <code>(1 + 2) * 3</code>']}],
 bikin:[
  {task:['Simpan 500 di <code>detik</code>. Print menitnya, terus print sisa detiknya','Satu menit 60 detik. Output-nya 8, terus 20'],code:'',sol:'detik = 500\nprint(detik // 60)\nprint(detik % 60)',out:'8\n20',vars:{detik:'500'},no:['8','20'],
   hints:['Butuh tiga baris: simpan, print menit, print sisa. Mulai dari mana?','Yang utuh pakai <code>//</code>, sisanya pakai <code>%</code>','Contoh buat jam: <code>print(menit // 60)</code>']},
  {task:['Simpan 47 di <code>telur</code>. Print jumlah kotak yang penuh, terus print sisa telurnya','Satu kotak isi 6. Output-nya 7, terus 5'],code:'',sol:'telur = 47\nprint(telur // 6)\nprint(telur % 6)',out:'7\n5',vars:{telur:'47'},no:['7','5'],
   hints:['Butuh tiga baris: simpan, print kotak, print sisa. Mulai dari mana?','Yang utuh pakai <code>//</code>, sisanya pakai <code>%</code>','Contoh buat jam: <code>print(menit // 60)</code>']}],
 kertas:[
  {code:'print(7 // 2)\nprint(7 % 2)\nprint(8 / 2)\nprint(2 + 3 * 2)\nprint(2 ** 3)',hints:['Kerjain satu baris satu. Tulis dulu operatornya artinya apa','<code>/</code> selalu ngasih <code>float</code>, walaupun pas dibagi','<code>**</code> itu pangkat: 2 dikali 2 dikali 2']},
  {code:'x = 17 % 5\nprint(x)\nprint(x * 2 - 1)\nprint(9 / 3)\nprint((1 + 2) * 3)\nprint(4 // 5)',hints:['Hitung isi <code>x</code> dulu, tulis di pinggir kertas','<code>/</code> selalu ngasih <code>float</code>, walaupun pas dibagi','Di baris 6: 5 muat berapa kali di dalam 4?']}]},

{n:4,title:'Strings and input',phase:'Phase A: Python basics',
 ver:[
  {label:'input()',inp:['19'],code:'umur = input("Umur? ")\nprint(umur)\nprint(umur * 2)',notes:[
   ['Programnya nanya, kamu ngetik 19','Yang kesimpen <code>\'19\'</code>, pakai kutip. Jadi itu teks'],
   ['Di output keliatannya kayak angka','<code>print</code> gak nampilin kutipnya, makanya gampang ketipu'],
   ['Teksnya diulang dua kali','Teks dikali 2 artinya ditulis dua kali, jadi <code>1919</code>']]},
  {label:'int(input())',inp:['19'],code:'umur = int(input("Umur? "))\nprint(umur)\nprint(umur * 2)',ask:['Kamu ngetik 19 lagi. Baris terakhir jadi apa?','Tebak di kepala dulu, baru jalanin'],notes:[
   ['Ketikannya langsung diubah jadi angka','<code>int()</code> nerima teks <code>\'19\'</code>, ngasih balik angka <code>19</code>'],
   ['Output baris ini sama persis kayak tadi','Dari output doang, teks dan angka gak bisa dibedain'],
   ['Sekarang beneran dikali: 38','Mau ngitung dari <code>input()</code>? Ubah dulu jadi angka']]}],
 sw:{l:1,btn:['Bungkus pakai int()','Balik ke input() aja'],pre:['umur = ','umur = '],old:'input("Umur? ")',nw:'int(input("Umur? "))',post:['','']},
 ask:{q:'Kamu ngetik 19. Baris terakhir nulis apa?',r:3,opts:[
  ['38',['Itu bener kalau umur isinya angka','input() ngasih angka atau teks?'],'input() selalu ngasih teks, walaupun yang diketik angka. Teks dikali 2 artinya diulang dua kali.'],
  ['19',['umur memang 19, tapi ada * 2','Teks dikali 2 jadinya gimana?'],'Ada * 2 di baris itu. Buat teks, artinya teksnya ditulis dua kali.'],
  ['Error',['Teks ditambah angka memang error','Kalau teks dikali angka?'],'Yang error itu teks ditambah angka. Teks dikali angka boleh, hasilnya diulang.'],
  ['1919',['input() selalu ngasih teks','Teks dikali 2 berarti diulang dua kali'],'']]},
 points:[
  ['<code>input()</code> selalu ngasih teks','Kamu ngetik 19, yang diterima program <code>"19"</code>. Selalu <code>str</code>, apa pun yang diketik.',
   {c:"umur = input(\"Umur? \")\nprint(type(umur))",inp:["19"],l:[1],n:{1:"kamu ngetik 19",2:"tetap teks"},o:"Umur? 19\n<class 'str'>"}],
  ['Ubah tipe pakai <code>int()</code>, <code>float()</code>, <code>str()</code>','<code>int("19")</code> jadi angka 19. <code>str(19)</code> jadi teks <code>"19"</code>. <code>int(3.8)</code> jadi 3, komanya dibuang, bukan dibuletin.',
   {c:"print(int(\"19\") + 1)\nprint(str(19) + \"!\")\nprint(int(3.8))",l:[],n:{1:"teks jadi angka",2:"angka jadi teks",3:"komanya dibuang"},o:"20\n19!\n3"}],
  ['Tiap huruf punya nomor, mulai dari 0','Kalau <code>kata = "kopi"</code>, maka <code>kata[0]</code> itu <code>k</code>. Nomor ini namanya index.',
   {c:"kata = \"kopi\"\nprint(kata[0])\nprint(kata[1])",l:[2],n:{2:"huruf pertama",3:"huruf kedua"},o:"k\no"}],
  ['<code>kata[-1]</code> itu huruf terakhir','Nomor minus ngitung dari belakang. Kalau nomornya kelewatan, misalnya <code>kata[4]</code>, langsung error.',
   {c:"kata = \"kopi\"\nprint(kata[-1])\nprint(kata[4])",l:[2],n:{2:"huruf terakhir",3:"mentok di 3, error"},o:"i",e:"IndexError"}]],
 quiz:{q:'Apa output-nya?',code:'kata = "kopi"\nprint(kata[1])',r:1,opts:[
  ['k',['k itu huruf pertama','Nomor huruf pertama itu 0 atau 1?'],''],
  ['o',['Nomornya mulai dari 0','Jadi nomor 1 itu huruf kedua'],''],
  ['kopi',['Itu isi seluruh kata','Kurung siku ngambil satu huruf aja'],''],
  ['Error',['Nomor 1 masih ada di dalam kata','Huruf ke berapa itu?'],'']]},
 susun:[
  {inp:['18'],out:'19',lines:['umur = input("Umur? ")','umur = int(umur)','print(umur + 1)'],extra:['print(umur + "1")'],hints:['Sebelum ditambah 1, <code>umur</code> harus jadi apa dulu?','Tanya dulu, ubah jadi angka, baru dihitung']},
  {inp:['7'],out:'21',lines:['angka = input("Angka? ")','angka = int(angka)','print(angka * 3)'],extra:['print("angka" * 3)'],hints:['Sebelum dikali 3, <code>angka</code> harus jadi apa dulu?','Tanya dulu, ubah jadi angka, baru dihitung']}],
 ubah:[
  {task:['Print huruf pertama dari <code>nama</code>, terus huruf terakhirnya','Ambil dari <code>nama</code> pakai nomornya, jangan ketik hurufnya'],code:'nama = "Raka"\nprint(nama)',sol:'nama = "Raka"\nprint(nama[0])\nprint(nama[-1])',out:'R\na',vars:{nama:"'Raka'"},no:["'R'","'a'"],
   hints:['Huruf pertama nomornya berapa?','Butuh dua <code>print</code>, masing-masing pakai kurung siku','Huruf terakhir itu nomor -1: <code>kata[-1]</code>']},
  {task:['Print huruf terakhir dari <code>kota</code>, terus huruf pertamanya','Ambil dari <code>kota</code> pakai nomornya, jangan ketik hurufnya'],code:'kota = "Medan"\nprint(kota)',sol:'kota = "Medan"\nprint(kota[-1])\nprint(kota[0])',out:'n\nM',vars:{kota:"'Medan'"},no:["'M'","'n'"],
   hints:['Huruf pertama nomornya berapa? Yang terakhir?','Butuh dua <code>print</code>, masing-masing pakai kurung siku','Huruf terakhir itu nomor -1: <code>kata[-1]</code>']}],
 benerin:[
  {inp:['20'],tes:[[['7'],'12']],task:['Harusnya harga ditambah ongkir 5, tapi malah error','Dicoba juga pakai harga lain'],code:'harga = input("Harga? ")\ntotal = harga + 5\nprint(total)',sol:'harga = int(input("Harga? "))\ntotal = harga + 5\nprint(total)',out:'25',
   hints:['Jalanin dulu. Isi <code>harga</code> pakai kutip gak?','<code>input()</code> ngasih teks, padahal mau dihitung','Teks jadi angka: <code>int("8")</code>']},
  {inp:['3','4'],tes:[[['10','5'],'15']],task:['Harusnya dua angkanya dijumlahin, tapi malah ditempel jadi 34','Gak ada error, dan justru itu yang bikin susah ketauan'],code:'a = input("Angka 1? ")\nb = input("Angka 2? ")\nprint(a + b)',sol:'a = int(input("Angka 1? "))\nb = int(input("Angka 2? "))\nprint(a + b)',out:'7',
   hints:['Kapan <code>+</code> artinya nempel?','<code>a</code> dan <code>b</code> dua-duanya masih teks','Teks jadi angka: <code>int("8")</code>']}],
 bikin:[
  {inp:['2007'],tes:[[['1990'],'37'],[['2027'],'0']],must:['input'],task:['Tanya tahun lahir, terus print umurnya di tahun 2027','Kalau diketik 2007, output-nya 20. Teks pertanyaannya bebas'],code:'',sol:'lahir = int(input("Tahun lahir? "))\nprint(2027 - lahir)',out:'20',
   hints:['Butuh dua langkah: tanya, terus hitung. Yang diketik disimpan di mana?','<code>input()</code> ngasih teks, jadi harus lewat <code>int()</code> dulu','Contoh buat hal lain: <code>berat = int(input("Berat? "))</code>']},
  {inp:['6'],tes:[[['10'],'40'],[['1'],'4']],must:['input'],task:['Tanya panjang sisi kotak, terus print kelilingnya','Keliling itu 4 kali sisi. Kalau diketik 6, output-nya 24. Teks pertanyaannya bebas'],code:'',sol:'sisi = int(input("Sisi? "))\nprint(4 * sisi)',out:'24',
   hints:['Butuh dua langkah: tanya, terus hitung. Yang diketik disimpan di mana?','<code>input()</code> ngasih teks, jadi harus lewat <code>int()</code> dulu','Contoh buat hal lain: <code>berat = int(input("Berat? "))</code>']}],
 kertas:[
  {code:'kata = "roti"\nprint(kata[0])\nprint(kata[-1])\nprint("4" * 3)\nprint(int("4") * 3)\nprint(kata[4])',hints:['Tulis nomor di bawah tiap huruf, mulai dari 0','<code>"4"</code> itu teks. Dikali 3 jadinya diulang','Huruf terakhir di <code>roti</code> itu nomor berapa? Nomor 4 ada gak?']},
  {code:'a = "10"\nb = 5\nprint(a + "5")\nprint(int(a) + b)\nprint(str(b) + a)\nprint(a[1])',hints:['Tulis tipe <code>a</code> dan <code>b</code> di pinggir kertas','Di tiap baris, cek dulu: dua-duanya angka atau dua-duanya teks?','<code>a[1]</code> itu huruf kedua dari teks <code>10</code>']}]},

{n:5,title:'Conditions',phase:'Phase A: Python basics',
 ver:[
  {label:'elif',code:'nilai = 85\nif nilai >= 50:\n    print("Lulus")\nelif nilai >= 80:\n    print("Bagus")',notes:[
   ['85 disimpan dengan nama <code>nilai</code>','Habis ini ada dua syarat yang nunggu'],
   ['85 lebih dari 50, syaratnya bener','Jadi Python masuk ke baris yang menjorok di bawahnya'],
   ['<code>Lulus</code> ditulis, terus selesai','<code>elif</code> cuma dicek kalau yang di atasnya salah. 85 lebih dari 80 pun gak pernah dicek']]},
  {label:'if',code:'nilai = 85\nif nilai >= 50:\n    print("Lulus")\nif nilai >= 80:\n    print("Bagus")',ask:['Sekarang apa yang muncul?','Baris 4 jadi <code>if</code> biasa. Tebak di kepala dulu'],notes:[
   ['85 disimpan dengan nama <code>nilai</code>','Sama kayak tadi'],
   ['85 lebih dari 50, syaratnya bener','Sama kayak tadi, Python masuk ke dalam'],
   ['<code>Lulus</code> ditulis','Tapi kali ini belum selesai'],
   ['<code>if</code> baru selalu dicek lagi','Dia gak peduli <code>if</code> yang di atas kejadian atau enggak'],
   ['<code>Bagus</code> ikut ditulis','Dua <code>if</code> itu dua pertanyaan terpisah. <code>if</code> sama <code>elif</code> itu satu pertanyaan']]}],
 sw:{l:4,btn:['Ganti jadi if','Balik ke elif'],pre:['',''],old:'elif',nw:'if',post:[' nilai >= 80:',' nilai >= 80:']},
 ask:{q:'Apa output-nya?',r:0,opts:[
  ['Lulus',['Syarat pertama udah bener','elif di bawahnya jadi gak dicek'],''],
  ['Bagus',['85 memang lebih dari 80','Tapi syarat mana yang dicek duluan?'],'Python gak nyari syarat yang paling cocok. Dia ngecek dari atas, dan ngambil yang pertama bener.'],
  ['Lulus, lalu Bagus',['Dua syaratnya memang bener','elif masih dicek gak kalau if-nya udah bener?'],'Dalam satu rangkaian if dan elif, cuma satu cabang yang jalan. Begitu ada yang bener, sisanya dilewatin.'],
  ['Error',['Tulisannya valid semua','Coba cek syaratnya dari atas'],'Gak harus ada else. if dan elif tanpa else itu boleh.']]},
 points:[
  ['Dicek dari atas, yang pertama bener yang jalan','Sisanya dilewatin. <code>else</code> itu cadangan: jalan kalau semua syarat di atasnya salah.',
   {v:0,l:[2,3],n:{1:"nilai = 85",2:"bener, masuk",4:"dilewatin"},o:"Lulus"}],
  ['<code>if</code> baru berarti pertanyaan baru','Dua <code>if</code> dicek dua-duanya. Kalau pilihannya cuma boleh satu, pakai <code>elif</code>.',
   {v:1,l:[4],n:{1:"nilai = 85",2:"bener, masuk",4:"dicek juga, bener"},o:"Lulus\nBagus"}],
  ['Syarat itu hasilnya <code>True</code> atau <code>False</code>','<code>==</code> nanya sama atau enggak, <code>!=</code> nanya beda atau enggak. Satu <code>=</code> itu nyimpen, bukan nanya.',
   {c:"nilai = 85\nprint(nilai == 85)\nprint(nilai != 85)",l:[2,3],n:{1:"nyimpen",2:"nanya: sama?",3:"nanya: beda?"},o:"True\nFalse"}],
  ['Gabungin syarat pakai <code>and</code>, <code>or</code>, <code>not</code>','<code>and</code> butuh dua-duanya bener. <code>or</code> cukup salah satu. <code>not</code> ngebalik.',
   {c:"n = 19\nprint(n > 17 and n > 20)\nprint(n > 17 or n > 20)\nprint(not n > 17)",l:[],n:{2:"cuma satu bener",3:"cukup satu",4:"dibalik"},o:"False\nTrue\nFalse"}]],
 quiz:{q:'Apa output-nya?',code:'umur = 15\nkartu = True\nif umur >= 17 or kartu:\n    print("Masuk")\nelse:\n    print("Tunggu")',r:0,opts:[
  ['Masuk',['Umurnya kurang, tapi kartu isinya True','or cukup salah satu yang bener'],''],
  ['Tunggu',['Itu bener kalau pakai and','or butuh berapa yang bener?'],''],
  ['Masuk, lalu Tunggu',['if dan else gak pernah jalan bareng','Syaratnya bener atau salah?'],''],
  ['Gak ada',['Kalau ada else, pasti salah satu jalan','Syaratnya bener atau salah?'],'']]},
 susun:[
  {out:'Dingin',lines:['suhu = 15','if suhu < 20:','    print("Dingin")','else:','    print("Panas")'],extra:['if suhu > 20:'],hints:['Isi <code>suhu</code> dulu, baru ditanya','Ada dua syarat yang mirip. 15 masuk ke yang mana?']},
  {out:'Nabung',lines:['saldo = 5','if saldo >= 10:','    print("Beli")','else:','    print("Nabung")'],extra:['if saldo <= 10:'],hints:['Isi <code>saldo</code> dulu, baru ditanya','Ada dua syarat yang mirip. Mana yang bikin 5 masuk ke <code>else</code>?']}],
 ubah:[
  {inp:['65'],tes:[[['90'],'A'],[['80'],'A'],[['60'],'B'],[['30'],'C']],task:['Tambahin <code>B</code> buat nilai 60 sampai 79','Nilai 80 ke atas tetap A, di bawah 60 tetap C. Nanti dicoba pakai beberapa nilai'],code:'nilai = int(input("Nilai? "))\nif nilai >= 80:\n    print("A")\nelse:\n    print("C")',sol:'nilai = int(input("Nilai? "))\nif nilai >= 80:\n    print("A")\nelif nilai >= 60:\n    print("B")\nelse:\n    print("C")',out:'B',
   hints:['B ada di antara A dan C. Cabangnya ditaruh di mana?','Pakai <code>elif</code>, sebelum <code>else</code>','Bentuknya: <code>elif umur >= 13:</code> lalu baris yang menjorok']},
  {inp:['10'],tes:[[['3'],'Gratis'],[['5'],'Murah'],[['13'],'Normal'],[['30'],'Normal']],task:['Tambahin <code>Murah</code> buat umur 5 sampai 12','Di bawah 5 tetap Gratis, 13 ke atas tetap Normal. Nanti dicoba pakai beberapa umur'],code:'umur = int(input("Umur? "))\nif umur < 5:\n    print("Gratis")\nelse:\n    print("Normal")',sol:'umur = int(input("Umur? "))\nif umur < 5:\n    print("Gratis")\nelif umur < 13:\n    print("Murah")\nelse:\n    print("Normal")',out:'Murah',
   hints:['Murah ada di antara Gratis dan Normal. Cabangnya ditaruh di mana?','Pakai <code>elif</code>, sebelum <code>else</code>','Bentuknya: <code>elif nilai < 60:</code> lalu baris yang menjorok']}],
 benerin:[
  {inp:['90'],tes:[[['80'],'Bagus'],[['60'],'Lulus'],[['30'],'Ngulang']],task:['Nilai 90 harusnya Bagus, tapi keluarnya Lulus','Bagus itu 80 ke atas, Lulus 50 sampai 79'],code:'nilai = int(input("Nilai? "))\nif nilai >= 50:\n    print("Lulus")\nelif nilai >= 80:\n    print("Bagus")\nelse:\n    print("Ngulang")',sol:'nilai = int(input("Nilai? "))\nif nilai >= 80:\n    print("Bagus")\nelif nilai >= 50:\n    print("Lulus")\nelse:\n    print("Ngulang")',out:'Bagus',
   hints:['90 berhenti di cabang mana?','Syarat yang paling ketat harus dicek duluan','Tuker dua cabangnya, sekalian sama isinya']},
  {inp:['250'],tes:[[['200'],'25'],[['120'],'10'],[['40'],'0']],task:['Belanja 250 harusnya diskon 25, tapi keluarnya 10','Diskon 25 buat 200 ke atas, 10 buat 100 sampai 199'],code:'belanja = int(input("Belanja? "))\nif belanja >= 100:\n    print(10)\nelif belanja >= 200:\n    print(25)\nelse:\n    print(0)',sol:'belanja = int(input("Belanja? "))\nif belanja >= 200:\n    print(25)\nelif belanja >= 100:\n    print(10)\nelse:\n    print(0)',out:'25',
   hints:['250 berhenti di cabang mana?','Syarat yang paling ketat harus dicek duluan','Tuker dua cabangnya, sekalian sama isinya']}],
 bikin:[
  {inp:['7'],tes:[[['4'],'Genap'],[['0'],'Genap'],[['13'],'Ganjil']],must:['if'],task:['Tanya satu angka, terus print <code>Genap</code> atau <code>Ganjil</code>','Kalau diketik 7, output-nya Ganjil. Nanti dicoba pakai beberapa angka'],code:'',sol:'n = int(input("Angka? "))\nif n % 2 == 0:\n    print("Genap")\nelse:\n    print("Ganjil")',out:'Ganjil',
   hints:['Angka genap dibagi 2 sisanya berapa?','Baris pertama nanya angka, lewat <code>int()</code>. Habis itu <code>if</code> dan <code>else</code>','Contoh ngecek kelipatan 5: <code>if n % 5 == 0:</code>']},
  {inp:['12'],tes:[[['9'],'Buka'],[['17'],'Buka'],[['18'],'Tutup'],[['8'],'Tutup']],must:['if'],task:['Tanya jam sekarang, terus print <code>Buka</code> kalau jam 9 sampai 17, selain itu <code>Tutup</code>','Kalau diketik 12, output-nya Buka. Nanti dicoba pakai beberapa jam'],code:'',sol:'jam = int(input("Jam? "))\nif jam >= 9 and jam <= 17:\n    print("Buka")\nelse:\n    print("Tutup")',out:'Buka',
   hints:['Syarat buat Buka ada dua. Harus bener dua-duanya, atau cukup salah satu?','Baris pertama nanya jam, lewat <code>int()</code>. Habis itu <code>if</code> dan <code>else</code>','Contoh dua syarat: <code>if n > 0 and n < 10:</code>']}],
 kertas:[
  {code:'x = 7\nif x > 5:\n    print("A")\nif x > 6:\n    print("B")\nelif x > 3:\n    print("C")\nelse:\n    print("D")\nprint(x > 5 and x < 7)',hints:['Kasih garis di kiri kode: mana yang satu rangkaian, mana yang pertanyaan baru?','Baris 2 dan baris 4 itu dua pertanyaan terpisah','Baris 10 nge-print hasil syaratnya: <code>True</code> atau <code>False</code>. 7 kurang dari 7 gak?']},
  {code:'a = 4\nb = 9\nif a > b or b == 9:\n    print("Satu")\n    a = 10\nif not a > b:\n    print("Dua")\nelse:\n    print("Tiga")\nprint(a)',hints:['Tulis isi <code>a</code> dan <code>b</code>. Coret kalau ketimpa','Waktu baris 6 dicek, isi <code>a</code> udah berubah belum?','<code>a > b</code> sekarang bener, terus dibalik sama <code>not</code>']}]},

{n:6,title:'Functions',phase:'Phase B: Functions',
 ver:[
  {label:'sapa',code:'def sapa(nama):\n    print("Halo " + nama)\n\nsapa\nprint("Selesai")',notes:[
   ['Python kenalan sama <code>sapa</code>','Isinya disimpan dulu, belum dijalanin'],
   ['Cuma nyebut nama fungsinya','Gak ada kurung, jadi gak dipanggil. Gak error juga, makanya susah ketauan'],
   ['Yang muncul cuma <code>Selesai</code>','Baris 2 gak pernah jalan']]},
  {label:'sapa("Ayu")',code:'def sapa(nama):\n    print("Halo " + nama)\n\nsapa("Ayu")\nprint("Selesai")',ask:['Sekarang apa yang muncul?','Baris 4 dikasih kurung dan nilai. Tebak di kepala dulu'],notes:[
   ['Python kenalan sama <code>sapa</code>','Sama kayak tadi, isinya belum dijalanin'],
   ['Dipanggil, jadi Python lompat ke sini','<code>"Ayu"</code> masuk ke <code>nama</code>. <code>nama</code> ini disebut parameter'],
   ['Baru sekarang isinya jalan','<code>nama</code> isinya <code>"Ayu"</code>, jadi yang ditulis <code>Halo Ayu</code>'],
   ['Fungsinya selesai, balik ke baris 4','Python lanjut dari tempat dia lompat tadi'],
   ['Lanjut ke bawah kayak biasa','Mau nyapa orang lain? Tinggal panggil lagi']]}],
 sw:{l:4,btn:['Panggil beneran','Balik ke namanya aja'],pre:['',''],old:'sapa',nw:'sapa("Ayu")',post:['','']},
 ask:{q:'Apa output-nya?',r:3,opts:[
  ['Halo, lalu Selesai',['Halo ditulis di dalam fungsi','Ada yang manggil fungsinya gak?'],'Isi fungsi cuma jalan kalau dipanggil. Manggil itu harus pakai kurung, dan di sini gak ada kurungnya.'],
  ['Halo nama, lalu Selesai',['nama itu parameter, bukan teks','Lagian, fungsinya dipanggil gak?'],'Fungsinya gak pernah dipanggil, jadi baris 2 gak jalan sama sekali.'],
  ['Error',['Nyebut nama fungsi tanpa kurung itu boleh','Cuma, jadinya ngapain?'],'Python gak protes. Dia cuma nyebut fungsinya, terus lanjut. Justru itu yang bikin susah ketauan.'],
  ['Selesai',['def cuma nyimpen isinya','Tanpa kurung, gak ada yang dipanggil'],'']]},
 points:[
  ['<code>def</code> cuma bikin fungsinya','Isinya disimpan, belum jalan. Baru jalan waktu dipanggil.',
   {c:"def sapa(nama):\n    print(\"Halo \" + nama)\n\nprint(\"Selesai\")",l:[1,2],n:{1:"disimpan dulu",2:"belum jalan"},o:"Selesai"}],
  ['Manggil fungsi selalu pakai kurung','<code>sapa("Ayu")</code> itu manggil. <code>sapa</code> doang cuma nyebut namanya, gak ngapa-ngapain.',
   {c:"def sapa(nama):\n    print(\"Halo \" + nama)\n\nsapa\nsapa(\"Ayu\")",l:[5],n:{4:"cuma nyebut",5:"manggil"},o:"Halo Ayu"}],
  ['Nilai di kurung masuk ke parameter','Urutannya sama: nilai pertama ke parameter pertama, kedua ke kedua. Jumlahnya juga harus pas.',
   {c:"def kenalan(nama, umur):\n    print(nama)\n    print(umur)\n\nkenalan(\"Ayu\", 19)",l:[1,5],n:{5:"Ayu ke nama, 19 ke umur"},o:"Ayu\n19"}],
  ['Bikin sekali, panggil berkali-kali','Tiap panggilan boleh pakai nilai yang beda. Tapi <code>def</code> harus udah jalan sebelum dipanggil.',
   {c:"def sapa(nama):\n    print(\"Halo \" + nama)\n\nsapa(\"Ayu\")\nsapa(\"Budi\")",l:[4,5],n:{1:"bikin sekali",4:"panggil",5:"panggil lagi"},o:"Halo Ayu\nHalo Budi"}]],
 quiz:{q:'Apa output-nya?',code:'def hitung(a, b):\n    print(a - b)\n\nhitung(3, 10)',r:2,opts:[
  ['7',['Itu 10 - 3','Nilai pertama masuk ke parameter yang mana?'],''],
  ['a - b',['Gak ada kutipnya, jadi bukan teks','a dan b isinya apa?'],''],
  ['-7',['3 masuk ke a, 10 masuk ke b','3 - 10 itu -7'],''],
  ['Error',['Dua parameter, dua nilai, udah pas','Tinggal dimasukin sesuai urutan'],'']]},
 susun:[
  {out:'Halo Ayu\nHalo Budi',lines:['def sapa(nama):','    print("Halo " + nama)','sapa("Ayu")','sapa("Budi")'],extra:['sapa(Ayu)'],hints:['Fungsinya dibikin dulu atau dipanggil dulu?','Ada dua potongan yang mirip. Cek kutipnya']},
  {out:'10\n14',lines:['def dobel(n):','    print(n * 2)','dobel(5)','dobel(7)'],extra:['dobel'],hints:['Fungsinya dibikin dulu atau dipanggil dulu?','Ada potongan yang nyebut nama fungsinya doang']}],
 ubah:[
  {task:['Tambahin parameter <code>jumlah</code> di <code>total</code>, biar yang di-print harga kali jumlah','Terus panggil buat harga 5 dan jumlah 3. Output-nya 15'],code:'def total(harga):\n    print(harga * 2)\n\ntotal(5)',sol:'def total(harga, jumlah):\n    print(harga * jumlah)\n\ntotal(5, 3)',out:'15',says:{'total(4, 2)':'8','total(10, 7)':'70'},no:['15'],
   hints:['Ada tiga tempat yang berubah: baris 1, 2, dan 4','Parameter kedua dipisah koma','Dua parameter itu bentuknya <code>def luas(p, l):</code>']},
  {task:['Tambahin parameter <code>potong</code> di <code>bayar</code>, biar yang di-print harga dikurangi potong','Terus panggil buat harga 50 dan potong 8. Output-nya 42'],code:'def bayar(harga):\n    print(harga - 5)\n\nbayar(50)',sol:'def bayar(harga, potong):\n    print(harga - potong)\n\nbayar(50, 8)',out:'42',says:{'bayar(20, 3)':'17','bayar(9, 9)':'0'},no:['42'],
   hints:['Ada tiga tempat yang berubah: baris 1, 2, dan 4','Parameter kedua dipisah koma','Dua parameter itu bentuknya <code>def luas(p, l):</code>']}],
 benerin:[
  {task:['Harusnya output-nya 40, tapi malah error','Tiap barisnya udah bener. Yang salah tempatnya'],code:'kali10(4)\n\ndef kali10(n):\n    print(n * 10)',sol:'def kali10(n):\n    print(n * 10)\n\nkali10(4)',out:'40',says:{'kali10(7)':'70'},no:['40'],
   hints:['Waktu baris 1 jalan, <code>kali10</code> udah ada belum?','Python jalan dari atas ke bawah, termasuk <code>def</code>','Bikin dulu, baru panggil']},
  {task:['Harusnya ngitung luas 6 kali 4, jadi 24, tapi malah error','Fungsinya udah bener. Cek cara manggilnya'],code:'def luas(p, l):\n    print(p * l)\n\nluas(6)',sol:'def luas(p, l):\n    print(p * l)\n\nluas(6, 4)',out:'24',says:{'luas(3, 5)':'15'},no:['24'],
   hints:['<code>luas</code> butuh berapa nilai? Yang dikirim berapa?','<code>l</code> belum kebagian nilai','Dua parameter, dua nilai: <code>tambah(1, 2)</code>']}],
 bikin:[
  {task:['Tulis fungsi <code>kuadrat(n)</code> yang nge-print n kali n, terus panggil buat 5','Output-nya 25'],code:'',sol:'def kuadrat(n):\n    print(n * n)\n\nkuadrat(5)',out:'25',says:{'kuadrat(4)':'16','kuadrat(0)':'0'},no:['25'],
   hints:['Kata pertama buat bikin fungsi apa?','Baris 1 diakhiri titik dua, baris 2 menjorok 4 spasi. Yang manggil mepet kiri lagi','Contoh fungsi lain: <code>def dobel(n):</code> lalu <code>print(n * 2)</code>']},
  {task:['Tulis fungsi <code>selisih(a, b)</code> yang nge-print a dikurangi b, terus panggil buat 10 dan 4','Output-nya 6'],code:'',sol:'def selisih(a, b):\n    print(a - b)\n\nselisih(10, 4)',out:'6',says:{'selisih(9, 2)':'7','selisih(1, 5)':'-4'},no:['6'],
   hints:['Kata pertama buat bikin fungsi apa?','Baris 1 diakhiri titik dua, baris 2 menjorok 4 spasi. Yang manggil mepet kiri lagi','Contoh fungsi lain: <code>def kali(a, b):</code> lalu <code>print(a * b)</code>']}],
 kertas:[
  {code:'def f(a, b):\n    print(a + b)\n\nx = 3\nf(x, 2)\nx = 10\nf(2, x)\nprint(x)',hints:['Baris 1 dan 2 gak ngapa-ngapain sebelum dipanggil','Tiap panggilan, tulis dulu isi <code>a</code> dan <code>b</code>','Waktu baris 7 jalan, isi <code>x</code> udah 10']},
  {code:'def g(n):\n    print(n)\n    print(n * 2)\n\nprint("Mulai")\ng(4)\ng\ng(1)',hints:['Baris mana yang jalan pertama kali dan nulis ke output?','Satu panggilan <code>g</code> nulis dua baris','Baris 7 gak pakai kurung. Itu manggil gak?']}]},

{n:7,title:'return vs print',phase:'Phase B: Functions',
 ver:[
  {label:'print',code:'def tambah(a, b):\n    print(a + b)\n\ntotal = tambah(2, 3)\nprint(total)',ask:['Berapa kali 5 bakal muncul?','Tebak di kepala dulu, baru jalanin'],notes:[
   ['Python kenalan sama <code>tambah</code>','Isinya belum dijalanin'],
   ['2 masuk ke <code>a</code>, 3 masuk ke <code>b</code>','Python lompat ke sini karena dipanggil baris 4'],
   ['<code>print</code> nulis 5 ke output','Gak ada yang dikirim balik ke baris 4'],
   ['Yang balik ke baris 4 itu <code>None</code>','Soalnya fungsinya gak punya <code>return</code>'],
   ['<code>None</code> ikut muncul di output','Soalnya itu isi <code>total</code>']]},
  {label:'return',code:'def tambah(a, b):\n    return a + b\n\ntotal = tambah(2, 3)\nprint(total)',ask:['Berapa kali 5 bakal muncul?','Tebak di kepala dulu, baru jalanin'],notes:[
   ['Python kenalan sama <code>tambah</code>','Sama kayak tadi, isinya belum dijalanin'],
   ['2 masuk ke <code>a</code>, 3 masuk ke <code>b</code>','Baris 4 nunggu hasilnya'],
   ['<code>return</code> nyiapin 5 buat dikirim balik','Output-nya masih kosong'],
   ['5 sampai di baris 4','Sekarang disimpan di <code>total</code>'],
   ['Output-nya cuma satu angka','<code>print</code> buat dilihat orang, <code>return</code> buat dipakai program']]}],
 sw:{l:2,btn:['Ganti jadi return','Bandingin sama print'],pre:['    ','    '],old:'print',nw:'return',post:['(a + b)',' a + b']},
 ask:{q:'Apa output-nya?',r:2,opts:[
  ['5',['Baris 5 juga nulis ke output','Isi total itu apa?'],'Ada dua print yang jalan: satu di dalam fungsi, satu di baris 5.'],
  ['5, lalu 5',['5 memang muncul sekali','Baris mana yang ngirim 5 balik ke total?'],'5 cuma ditulis ke output. Yang disimpan di total itu yang di-return, dan fungsinya gak punya return.'],
  ['5, lalu None',['Jalanin per baris','Liat None-nya datang dari mana'],''],
  ['Error',['Semua barisnya valid','Fungsi tanpa return ngasih balik apa?'],'Fungsi tanpa return gak bikin error. Python ngasih balik None.']]},
 points:[
  ['<code>print</code> nulis ke output','Cuma buat dilihat orang. Bagian program lain gak bisa makai nilainya.',
   {v:0,l:[2],n:{2:"cuma nulis 5",4:"total = None"},o:"5\nNone"}],
  ['<code>return</code> ngirim nilai ke yang manggil','Nilainya bisa disimpan, dihitung lagi, atau di-print belakangan.',
   {v:1,l:[2,4],n:{2:"ngirim 5",4:"total = 5"},o:"5"}],
  ['Tanpa <code>return</code>, yang balik itu <code>None</code>','<code>None</code> artinya gak ada nilai. Kalau dihitung, misalnya <code>None + 1</code>, langsung error.',
   {c:"def tambah(a, b):\n    print(a + b)\n\ntotal = tambah(2, 3)\nprint(total + 1)",l:[4,5],n:{4:"total = None",5:"None + 1, error"},o:"5",e:"TypeError"}]],
 quiz:{q:'Di akhir, x isinya apa?',code:'def sapa():\n    print("Halo")\n\nx = sapa()',r:1,opts:[
  ['Halo',['Halo muncul di output','Tapi ada yang ngirim dia balik gak?'],''],
  ['None',['sapa cuma nulis ke output','Tanpa return, yang balik None'],''],
  ['Error',['Nyimpen hasil fungsi tanpa return itu boleh','Terus yang kesimpen apa?'],''],
  ['x gak dibikin',['Baris 4 tetap nyimpen sesuatu ke x','Fungsi tanpa return ngasih balik apa?'],'']]},
 susun:[
  {out:'21',lines:['def kali(a, b):','    return a * b','hasil = kali(4, 5)','print(hasil + 1)'],extra:['    print(a * b)'],hints:['<code>hasil</code> mau ditambah 1. Fungsinya harus ngirim balik atau cuma nulis?','Fungsi harus dibikin dulu sebelum dipanggil']},
  {out:'22',lines:['def tambah_dua(n):','    return n + 2','tinggi = tambah_dua(9)','print(tinggi * 2)'],extra:['    print(n + 2)'],hints:['<code>tinggi</code> masih mau dihitung lagi. Fungsinya harus ngirim balik atau cuma nulis?','Fungsi harus dibikin dulu sebelum dipanggil']}],
 ubah:[
  {task:['Ubah <code>luas</code> biar ngasih balik hasilnya','Terus print jumlah dari luas(3, 4) dan luas(2, 5). Output-nya cuma 22'],code:'def luas(p, l):\n    print(p * l)\n\nluas(3, 4)',sol:'def luas(p, l):\n    return p * l\n\nprint(luas(3, 4) + luas(2, 5))',out:'22',calls:{'luas(3, 4)':'12','luas(7, 2)':'14'},no:['22'],use:'luas',
   hints:['Biar hasilnya bisa dijumlahin, <code>luas</code> harus print atau return?','Ganti baris 2 dulu, baru baris 4','Hasil dua fungsi bisa langsung dijumlah: <code>print(f(1) + f(2))</code>']},
  {task:['Ubah <code>ongkir</code> biar ngasih balik hasilnya','Terus print jumlah dari ongkir(2) dan ongkir(5). Output-nya cuma 21'],code:'def ongkir(km):\n    print(km * 3)\n\nongkir(2)',sol:'def ongkir(km):\n    return km * 3\n\nprint(ongkir(2) + ongkir(5))',out:'21',calls:{'ongkir(2)':'6','ongkir(10)':'30'},no:['21'],use:'ongkir',
   hints:['Biar hasilnya bisa dijumlahin, <code>ongkir</code> harus print atau return?','Ganti baris 2 dulu, baru baris 4','Hasil dua fungsi bisa langsung dijumlah: <code>print(f(1) + f(2))</code>']}],
 benerin:[
  {task:['Harusnya output-nya 9, tapi malah error','Satu baris aja yang perlu ditambah'],code:'def dobel(n):\n    hasil = n * 2\n\ntotal = dobel(4) + 1\nprint(total)',sol:'def dobel(n):\n    hasil = n * 2\n    return hasil\n\ntotal = dobel(4) + 1\nprint(total)',out:'9',calls:{'dobel(4)':'8','dobel(10)':'20'},
   hints:['Error-nya nyebut <code>NoneType</code>. Siapa yang ngasih <code>None</code>?','Baris 2 udah ngitung. Hasilnya dikirim balik gak?','Habis ngitung, kirim balik: <code>return hasil</code>']},
  {task:['Harusnya output-nya cuma 34, tapi malah error','Satu baris aja yang perlu diganti'],code:'def bungkus(harga):\n    print(harga + 2)\n\ntotal = bungkus(10) + bungkus(20)\nprint(total)',sol:'def bungkus(harga):\n    return harga + 2\n\ntotal = bungkus(10) + bungkus(20)\nprint(total)',out:'34',calls:{'bungkus(10)':'12','bungkus(5)':'7'},
   hints:['12 dan 22 sempat muncul. Tapi baris 4 dapetnya apa?','Liat baris 2: nilainya ditulis atau dikirim balik?','Ngirim balik nilai: <code>return n + 1</code>']}],
 bikin:[
  {task:['Tulis fungsi <code>kembalian(uang, harga)</code>','Fungsinya ngasih balik uang dikurangi harga, tanpa nulis apa pun ke output'],code:'',sol:'def kembalian(uang, harga):\n    return uang - harga',calls:{'kembalian(50, 20)':'30','kembalian(10, 10)':'0','kembalian(5, 8)':'-3'},
   hints:['Kata pertama buat bikin fungsi apa?','Baris 1 diakhiri titik dua, baris 2 menjorok 4 spasi','Bentuknya: <code>def nama(a, b):</code> lalu <code>return a + b</code>']},
  {task:['Tulis fungsi <code>keliling(p, l)</code>','Fungsinya ngasih balik 2 kali (p + l), tanpa nulis apa pun ke output'],code:'',sol:'def keliling(p, l):\n    return 2 * (p + l)',calls:{'keliling(3, 4)':'14','keliling(1, 1)':'4','keliling(10, 0)':'20'},
   hints:['Kata pertama buat bikin fungsi apa?','Baris 1 diakhiri titik dua, baris 2 menjorok 4 spasi','Bentuknya: <code>def nama(a, b):</code> lalu <code>return a + b</code>']}],
 kertas:[
  {code:'def f(x):\n    print(x)\n    return x + 1\n\ny = f(2)\nprint(y)\nprint(f(y))',hints:['Fungsi ini nulis dan ngirim balik. Mana yang mana?','<code>f</code> dipanggil dua kali: di baris 5 dan baris 7','Di baris 7, <code>f(y)</code> jalan dulu sampai selesai, baru hasilnya di-print']},
  {code:'def g(x):\n    return x * 2\n    print(x)\n\ndef h(x):\n    print(x * 2)\n\nprint(g(3))\nprint(h(3))',hints:['Habis <code>return</code>, fungsinya masih lanjut gak?','<code>h</code> punya <code>return</code> gak? Yang di-print baris 9 apa?','Baris 3 gak pernah jalan']}]},

{n:8,title:'Scope',phase:'Phase B: Functions',
 ver:[
  {label:'x = 5',code:'x = 10\n\ndef coba():\n    x = 5\n    print(x)\n\ncoba()\nprint(x)',notes:[
   ['<code>x</code> di luar fungsi isinya 10','Liat kotak "Kode utama"'],
   ['Python kenalan sama <code>coba</code>','Isinya belum dijalanin'],
   ['Dipanggil, jadi dapet kotak variabel sendiri','Kotaknya masih kosong, soalnya gak ada parameter'],
   ['Bikin <code>x</code> baru di kotak <code>coba</code>','Namanya sama, tapi <code>x</code> yang di luar tetap 10'],
   ['<code>print</code> nyari <code>x</code> di dalam dulu','Ketemu, isinya 5'],
   ['Fungsinya selesai, kotaknya dibuang','<code>x</code> yang isinya 5 ikut ilang'],
   ['<code>x</code> yang di luar masih 10','Dari tadi gak ada yang nyentuh dia']]},
  {label:'y = 5',code:'x = 10\n\ndef coba():\n    y = 5\n    print(x)\n\ncoba()\nprint(x)',ask:['Sekarang apa yang muncul?','Di dalam fungsi udah gak ada <code>x</code>. Tebak di kepala dulu'],notes:[
   ['<code>x</code> di luar fungsi isinya 10','Sama kayak tadi'],
   ['Python kenalan sama <code>coba</code>','Sama kayak tadi'],
   ['Dipanggil, dapet kotak variabel sendiri','Masih kosong'],
   ['Yang dibikin di dalam sekarang <code>y</code>','Jadi di kotak <code>coba</code> gak ada <code>x</code>'],
   ['<code>x</code> gak ada di dalam, jadi dicari ke luar','Ketemu di kode utama, isinya 10'],
   ['Fungsinya selesai, <code>y</code> ikut dibuang','Dari luar, <code>y</code> gak bisa dipakai'],
   ['<code>x</code> yang di luar masih 10','Baca dari dalam boleh, dan gak ngubah apa-apa']]}],
 sw:{l:4,btn:['Ganti jadi y','Balik ke x'],pre:['    ','    '],old:'x',nw:'y',post:[' = 5',' = 5']},
 ask:{q:'Apa output-nya?',r:1,opts:[
  ['5, lalu 5',['x di dalam memang jadi 5','x yang di luar ikut berubah gak?'],'Fungsi punya kotak variabel sendiri. x = 5 bikin x baru di dalam, yang di luar gak kesentuh.'],
  ['5, lalu 10',['x di dalam dan x di luar itu dua variabel','Namanya aja yang sama'],''],
  ['10, lalu 10',['Di dalam fungsi ada x = 5','print(x) di dalam nyari x di mana dulu?'],'Python nyari di dalam fungsi dulu. Di situ ada x yang isinya 5, jadi yang itu yang dipakai.'],
  ['Error',['Nama yang sama di dalam dan di luar itu boleh','Berarti ada berapa x?'],'Boleh kok namanya sama. Python nganggep itu dua variabel yang beda.']]},
 points:[
  ['Tiap panggilan punya kotak variabel sendiri','Parameter dan variabel yang dibikin di dalam cuma ada di situ. Begitu fungsinya selesai, ilang.',
   {c:"def coba():\n    x = 5\n    print(x)\n\ncoba()\nprint(x)",l:[2,6],n:{2:"cuma ada di dalam",6:"x udah ilang, error"},o:"5",e:"NameError"}],
  ['Nyarinya dari dalam dulu, baru ke luar','Kalau di dalam ada, itu yang dipakai. Kalau gak ada, Python nyari di kode utama.',
   {v:1,l:[5],n:{1:"x = 10",5:"x diambil dari luar"},o:"10\n10"}],
  ['Ngisi variabel di dalam gak ngubah yang di luar','Walaupun namanya sama persis. Istilahnya: yang di dalam <code>local</code>, yang di luar <code>global</code>.',
   {v:0,l:[4],n:{1:"x = 10",4:"x baru, cuma di dalam",8:"tetap 10"},o:"5\n10"}],
  ['Mau ngubah yang di luar? <code>return</code>, terus simpan','<code>skor = tambah(skor)</code>. Hasilnya dikirim balik, terus disimpan lagi di luar.',
   {c:"def tambah(skor):\n    return skor + 1\n\nskor = 10\nskor = tambah(skor)\nprint(skor)",l:[5],n:{4:"skor = 10",5:"skor = 11"},o:"11"}]],
 quiz:{q:'Apa output-nya?',code:'def naik(a):\n    a = a + 1\n    return a\n\na = 5\nnaik(a)\nprint(a)',r:0,opts:[
  ['5',['naik ngirim balik 6, tapi gak ada yang nyimpen','a yang di luar gak kesentuh'],''],
  ['6',['6 memang dikirim balik','Baris 6 nyimpen hasilnya gak?'],''],
  ['None',['Yang di-print itu a, bukan hasil fungsinya','a yang di luar isinya apa?'],''],
  ['Error',['Semua barisnya valid','Hasil fungsi boleh gak disimpan'],'']]},
 susun:[
  {out:'15',lines:['poin = 10','def bonus(poin):','    return poin + 5','poin = bonus(poin)','print(poin)'],extra:['bonus(poin)'],hints:['<code>poin</code> yang di luar berubahnya di baris mana?','Ada potongan yang manggil doang, tapi hasilnya gak disimpan']},
  {out:'30',lines:['uang = 50','def belanja(uang):','    return uang - 20','uang = belanja(uang)','print(uang)'],extra:['belanja(uang)'],hints:['<code>uang</code> yang di luar berubahnya di baris mana?','Ada potongan yang manggil doang, tapi hasilnya gak disimpan']}],
 ubah:[
  {task:['Harusnya <code>skor</code> di luar ikut naik jadi 10, tapi masih 0','Bikin <code>menang</code> ngasih balik hasilnya, terus simpan di luar'],code:'skor = 0\n\ndef menang(skor):\n    skor = skor + 10\n\nmenang(skor)\nprint(skor)',sol:'skor = 0\n\ndef menang(skor):\n    skor = skor + 10\n    return skor\n\nskor = menang(skor)\nprint(skor)',out:'10',calls:{'menang(0)':'10','menang(25)':'35'},vars:{skor:'10'},
   hints:['<code>skor</code> di baris 4 itu yang di dalam atau yang di luar?','Dua hal yang kurang: <code>return</code> di dalam, dan <code>=</code> di baris yang manggil','Bentuknya: <code>nilai = tambah(nilai)</code>']},
  {task:['Harusnya <code>suhu</code> di luar ikut turun jadi 26, tapi masih 30','Bikin <code>dinginin</code> ngasih balik hasilnya, terus simpan di luar'],code:'suhu = 30\n\ndef dinginin(suhu):\n    suhu = suhu - 4\n\ndinginin(suhu)\nprint(suhu)',sol:'suhu = 30\n\ndef dinginin(suhu):\n    suhu = suhu - 4\n    return suhu\n\nsuhu = dinginin(suhu)\nprint(suhu)',out:'26',calls:{'dinginin(30)':'26','dinginin(10)':'6'},vars:{suhu:'26'},no:['26'],
   hints:['<code>suhu</code> di baris 4 itu yang di dalam atau yang di luar?','Dua hal yang kurang: <code>return</code> di dalam, dan <code>=</code> di baris yang manggil','Bentuknya: <code>nilai = tambah(nilai)</code>']}],
 benerin:[
  {task:['Harusnya output-nya 20, tapi malah error','<code>luas</code> udah dihitung, kok dibilang gak dikenal?'],code:'def hitung(p, l):\n    luas = p * l\n\nhitung(4, 5)\nprint(luas)',sol:'def hitung(p, l):\n    luas = p * l\n    return luas\n\nluas = hitung(4, 5)\nprint(luas)',out:'20',calls:{'hitung(4, 5)':'20','hitung(2, 3)':'6'},no:['20'],
   hints:['<code>luas</code> dibikinnya di kotak yang mana?','Begitu fungsinya selesai, <code>luas</code> ikut ilang. Hasilnya harus dikirim balik','<code>return</code> di dalam, terus di luar disimpan: <code>x = f(1)</code>']},
  {task:['Harusnya output-nya 70, tapi malah error','Kirim <code>total</code> ke <code>bayar</code> sebagai parameter pertama'],code:'total = 100\n\ndef bayar(harga):\n    total = total - harga\n    return total\n\nprint(bayar(30))',sol:'total = 100\n\ndef bayar(total, harga):\n    total = total - harga\n    return total\n\nprint(bayar(total, 30))',out:'70',calls:{'bayar(100, 30)':'70','bayar(50, 5)':'45'},no:['70'],
   hints:['Baris 4 bikin <code>total</code> di dalam. Waktu sisi kanannya dihitung, isinya udah ada belum?','Fungsinya butuh dua nilai: <code>total</code> dan <code>harga</code>','Dua parameter: <code>def f(a, b):</code>, manggilnya <code>f(1, 2)</code>']}],
 bikin:[
  {task:['Tulis fungsi <code>naik(level)</code> yang ngasih balik level tambah 1. Di luar, simpan 3 di <code>level</code>, naikin dua kali lewat fungsi itu, terus print','Output-nya 5'],code:'',sol:'def naik(level):\n    return level + 1\n\nlevel = 3\nlevel = naik(level)\nlevel = naik(level)\nprint(level)',out:'5',calls:{'naik(3)':'4','naik(10)':'11'},vars:{level:'5'},no:['5'],use:'naik',
   hints:['Bikin fungsinya dulu, baru kode di luarnya','Tiap kali manggil, hasilnya disimpan lagi ke <code>level</code>','Bentuknya: <code>uang = potong(uang)</code>']},
  {task:['Tulis fungsi <code>isi(air)</code> yang ngasih balik air tambah 25. Di luar, simpan 10 di <code>air</code>, isi dua kali lewat fungsi itu, terus print','Output-nya 60'],code:'',sol:'def isi(air):\n    return air + 25\n\nair = 10\nair = isi(air)\nair = isi(air)\nprint(air)',out:'60',calls:{'isi(10)':'35','isi(0)':'25'},vars:{air:'60'},no:['60'],use:'isi',
   hints:['Bikin fungsinya dulu, baru kode di luarnya','Tiap kali manggil, hasilnya disimpan lagi ke <code>air</code>','Bentuknya: <code>uang = potong(uang)</code>']}],
 kertas:[
  {code:'x = 1\n\ndef f(x):\n    x = x + 1\n    print(x)\n    return x * 2\n\ny = f(5)\nprint(x)\nprint(y)',hints:['Gambar dua kotak: kode utama dan <code>f</code>. Tulis <code>x</code> di masing-masing','Waktu <code>f(5)</code> jalan, <code>x</code> di dalam mulai dari berapa?','Habis <code>f</code> selesai, <code>x</code> di kode utama masih 1']},
  {code:'a = 2\nb = 3\n\ndef g(a):\n    b = a * 10\n    return b\n\nprint(g(b))\nprint(a)\nprint(b)',hints:['Gambar dua kotak: kode utama dan <code>g</code>. Tulis <code>a</code> dan <code>b</code> di masing-masing','Yang dikirim ke <code>g</code> itu isi <code>b</code>, dan masuknya ke <code>a</code>','Baris 5 ngisi <code>b</code> yang di dalam. Yang di luar gimana?']}]},

{n:9,title:'Small functions',phase:'Phase B: Functions',
 ver:[
  {label:'dobel(a) + b',code:'def dobel(n):\n    return n * 2\n\ndef paket(a, b):\n    return dobel(a) + b\n\nprint(paket(3, 4))',notes:[
   ['Python kenalan sama <code>dobel</code>','Tugasnya satu: ngali 2'],
   ['Python kenalan sama <code>paket</code>','Di dalamnya ada yang manggil <code>dobel</code>'],
   ['Masuk ke <code>paket</code> dulu','3 masuk ke <code>a</code>, 4 masuk ke <code>b</code>'],
   ['<code>paket</code> butuh <code>dobel(a)</code>, jadi masuk lagi','Yang dikirim cuma isi <code>a</code>, yaitu 3. <code>paket</code> nunggu'],
   ['<code>dobel</code> ngirim balik 6','Ngirimnya ke <code>paket</code>, bukan ke output'],
   ['6 + 4 jadi 10, dikirim balik','<code>paket</code> baru bisa lanjut setelah <code>dobel</code> selesai'],
   ['Baru sekarang ada yang ditulis','Fungsi kecilnya selesai duluan, yang manggil belakangan']]},
  {label:'dobel(a + b)',code:'def dobel(n):\n    return n * 2\n\ndef paket(a, b):\n    return dobel(a + b)\n\nprint(paket(3, 4))',ask:['Sekarang output-nya berapa?','Liat apa aja yang ada di dalam kurung <code>dobel</code>'],notes:[
   ['Python kenalan sama <code>dobel</code>','Sama kayak tadi'],
   ['Python kenalan sama <code>paket</code>','Sekarang <code>b</code> ikut masuk ke kurung'],
   ['Masuk ke <code>paket</code>','3 masuk ke <code>a</code>, 4 masuk ke <code>b</code>'],
   ['Yang di dalam kurung dihitung dulu: 7','Baru 7 itu dikirim ke <code>dobel</code>'],
   ['<code>dobel</code> ngirim balik 14','Fungsinya gak berubah, yang dikirim yang beda'],
   ['<code>paket</code> tinggal nerusin 14','Gak ada lagi yang ditambahin'],
   ['Output-nya 14','Beda letak kurung, beda hasil']]}],
 sw:{l:5,btn:['Masukin b ke kurung','Keluarin lagi b-nya'],pre:['    return ','    return '],old:'dobel(a) + b',nw:'dobel(a + b)',post:['','']},
 ask:{q:'Apa output-nya?',r:2,opts:[
  ['14',['Itu kalau dua-duanya didobel','Yang ada di dalam kurung dobel apa aja?'],'Yang dikirim ke dobel cuma a. b baru ditambahin setelah dobel selesai.'],
  ['7',['Itu 3 + 4','dobel(a) ngasih balik berapa?'],'a gak dipakai apa adanya. Dia lewat dobel dulu, jadi 6.'],
  ['10',['dobel(3) ngasih balik 6','6 + 4 jadi 10'],''],
  ['Error',['Fungsi boleh manggil fungsi lain','dobel udah dibikin sebelum dipakai?'],'Fungsi boleh manggil fungsi lain, asal yang dipanggil udah dibikin.']]},
 points:[
  ['Dikerjain dari yang paling dalam','Di <code>f(g(2))</code>, <code>g(2)</code> selesai dulu, hasilnya baru masuk ke <code>f</code>.',
   {c:"def dobel(n):\n    return n * 2\n\nprint(dobel(dobel(3)))",l:[4],n:{4:"dobel(3) dulu, jadi 6"},o:"12"}],
  ['Yang manggil nunggu sampai yang dipanggil selesai','<code>paket</code> berhenti sebentar, <code>dobel</code> kerja, baru <code>paket</code> lanjut dari tempat tadi.',
   {v:0,l:[5],n:{2:"ngirim 6",5:"nunggu dobel dulu"},o:"10"}],
  ['Satu fungsi, satu tugas','Fungsi kecil gampang dites sendiri. Kalau hasil akhirnya salah, kamu tau harus ngecek yang mana.',
   {c:"def dobel(n):\n    return n * 2\n\nprint(dobel(3))\nprint(dobel(0))",l:[4,5],n:{4:"harusnya 6",5:"harusnya 0"},o:"6\n0"}],
  ['Bingung mulai dari mana? Cari bagian yang berulang','Kasih nama, jadiin fungsi, tes dulu. Baru pakai buat nyusun yang besar. Mission 1 isinya persis latihan ini, tapi pakai gambar.',
   {c:"def garis():\n    print(\"-----\")\n\ngaris()\nprint(\"Menu\")\ngaris()",l:[4,6],n:{1:"yang berulang dikasih nama"},o:"-----\nMenu\n-----"}]],
 quiz:{q:'Apa output-nya?',code:'def kotak(n):\n    return "#" * n\n\nprint(kotak(2) + "." + kotak(1))',r:1,opts:[
  ['###.',['Titiknya ditaruh di antara dua panggilan','Tempelin dari kiri ke kanan'],''],
  ['##.#',['kotak(2) jadi ##, kotak(1) jadi #','Titiknya nempel di tengah'],''],
  ['2.1',['kotak gak ngasih balik angkanya','Teks # dikali 2 jadi apa?'],''],
  ['Error',['Teks dikali angka itu boleh','Hasilnya teks juga, jadi bisa ditempel'],'']]},
 susun:[
  {out:'+----+',lines:['def garis(n):','    return "-" * n','def bingkai(n):','    return "+" + garis(n) + "+"','print(bingkai(4))'],extra:['    return "+" + garis + "+"'],hints:['Bagian yang berulang itu garisnya. Fungsi mana yang ngurus itu?','Ada dua potongan yang mirip. Mana yang beneran manggil <code>garis</code>?']},
  {out:'<ooo>',lines:['def isi(n):','    return "o" * n','def sate(n):','    return "<" + isi(n) + ">"','print(sate(3))'],extra:['    return "<" + isi + ">"'],hints:['Bagian yang berulang itu isinya. Fungsi mana yang ngurus itu?','Ada dua potongan yang mirip. Mana yang beneran manggil <code>isi</code>?']}],
 ubah:[
  {task:['Tambahin fungsi <code>tutup(n)</code> yang ngasih balik <code>+</code>, garis sebanyak n, terus <code>+</code>','Pakai buat ngeprint baris atas dan bawah kotaknya'],code:'def tengah(n):\n    return "|" + "o" * n + "|"\n\nprint(tengah(3))',sol:'def tengah(n):\n    return "|" + "o" * n + "|"\n\ndef tutup(n):\n    return "+" + "-" * n + "+"\n\nprint(tutup(3))\nprint(tengah(3))\nprint(tutup(3))',out:'+---+\n|ooo|\n+---+',calls:{'tutup(3)':"'+---+'",'tutup(1)':"'+-+'"},use:'tutup',
   hints:['Baris atas dan bawah sama persis. Cukup berapa fungsi?','<code>tutup</code> bentuknya mirip <code>tengah</code>, beda tandanya aja','Ngulang teks: <code>"=" * n</code>']},
  {task:['Tambahin fungsi <code>ujung(n)</code> yang ngasih balik <code>*</code>, tanda <code>=</code> sebanyak n, terus <code>*</code>','Pakai buat ngeprint baris atas dan bawah papannya'],code:'def tengah(n):\n    return "[" + "." * n + "]"\n\nprint(tengah(4))',sol:'def tengah(n):\n    return "[" + "." * n + "]"\n\ndef ujung(n):\n    return "*" + "=" * n + "*"\n\nprint(ujung(4))\nprint(tengah(4))\nprint(ujung(4))',out:'*====*\n[....]\n*====*',calls:{'ujung(4)':"'*====*'",'ujung(1)':"'*=*'"},use:'ujung',
   hints:['Baris atas dan bawah sama persis. Cukup berapa fungsi?','<code>ujung</code> bentuknya mirip <code>tengah</code>, beda tandanya aja','Ngulang teks: <code>"o" * n</code>']}],
 benerin:[
  {task:['Diskon 10 berlaku buat tiap barang, jadi 3 barang harga 50 harusnya 120, tapi keluarnya 140','<code>diskon</code> udah bener. Cek cara <code>bayar</code> makainya'],code:'def diskon(harga):\n    return harga - 10\n\ndef bayar(harga, jumlah):\n    return diskon(harga * jumlah)\n\nprint(bayar(50, 3))',sol:'def diskon(harga):\n    return harga - 10\n\ndef bayar(harga, jumlah):\n    return diskon(harga) * jumlah\n\nprint(bayar(50, 3))',out:'120',calls:{'bayar(50, 3)':'120','bayar(20, 2)':'20','diskon(30)':'20'},no:['120'],
   hints:['Sekarang diskonnya kepotong berapa kali?','Harga satu barang didiskon dulu, baru dikali jumlah','Kali di luar kurung: <code>f(a) * b</code>']},
  {task:['<code>empat(n)</code> harusnya n kali 4 lewat <code>dobel</code> dua kali, tapi malah error','Harusnya output-nya 12'],code:'def dobel(n):\n    return n * 2\n\ndef empat(n):\n    return dobel(dobel)\n\nprint(empat(3))',sol:'def dobel(n):\n    return n * 2\n\ndef empat(n):\n    return dobel(dobel(n))\n\nprint(empat(3))',out:'12',calls:{'empat(3)':'12','empat(5)':'20'},no:['12'],
   hints:['Yang dikirim ke <code>dobel</code> yang luar itu angka atau fungsinya?','<code>dobel</code> yang di dalam belum dikasih kurung dan nilai','Fungsi di dalam fungsi: <code>f(f(1))</code>']}],
 bikin:[
  {task:['Tulis <code>menit(jam)</code> yang ngasih balik jam kali 60. Terus tulis <code>lama(mulai, selesai)</code> yang ngasih balik selisih menitnya','<code>lama</code> wajib manggil <code>menit</code> dua kali. Contoh: lama(9, 11) itu 120'],code:'',sol:'def menit(jam):\n    return jam * 60\n\ndef lama(mulai, selesai):\n    return menit(selesai) - menit(mulai)',calls:{'menit(2)':'120','lama(9, 11)':'120','lama(1, 2)':'60'},use:'menit',
   hints:['Mana yang lebih kecil dan bisa dites duluan?','Tulis <code>menit</code> dulu. Di <code>lama</code>, ubah dua-duanya jadi menit, baru dikurangi','Contoh gabungin dua panggilan: <code>return f(b) - f(a)</code>']},
  {task:['Tulis <code>harga(kg)</code> yang ngasih balik kg kali 8. Terus tulis <code>dua(a, b)</code> yang ngasih balik total harga dua karung','<code>dua</code> wajib manggil <code>harga</code> dua kali. Contoh: dua(1, 2) itu 24'],code:'',sol:'def harga(kg):\n    return kg * 8\n\ndef dua(a, b):\n    return harga(a) + harga(b)',calls:{'harga(3)':'24','dua(1, 2)':'24','dua(5, 0)':'40'},use:'harga',
   hints:['Mana yang lebih kecil dan bisa dites duluan?','Tulis <code>harga</code> dulu. Di <code>dua</code>, hitung harga tiap karung, baru dijumlahin','Contoh gabungin dua panggilan: <code>return f(a) + f(b)</code>']}],
 kertas:[
  {code:'def f(x):\n    return x + 1\n\ndef g(x):\n    return f(x) * 2\n\nprint(g(3))\nprint(f(g(1)))\nprint(g(f(0)))',hints:['Mulai dari kurung yang paling dalam','<code>g(3)</code>: hitung <code>f(3)</code> dulu, baru dikali 2','<code>g(1)</code> itu 4, terus 4 masuk ke <code>f</code>']},
  {code:'def a(n):\n    print("a")\n    return n + 2\n\ndef b(n):\n    print("b")\n    return a(n) * 3\n\nprint(b(1))\nprint(a(0))',hints:['Waktu <code>b(1)</code> jalan, huruf apa yang ditulis duluan?','<code>a</code> dipanggil dari dalam <code>b</code>, jadi dia juga nulis ke output','Hasil <code>b(1)</code> baru di-print setelah dua huruf itu muncul']}]},

{n:10,title:'while loops',phase:'Phase C: Loops',
 ver:[
  {label:'n > 0',code:'n = 2\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("Selesai")',notes:[
   ['<code>n</code> mulai dari 2','Ini nilai awalnya'],
   ['2 lebih dari 0, jadi masuk','<code>while</code> ngecek syarat dulu sebelum tiap putaran'],
   ['Nulis 2','Putaran pertama'],
   ['<code>n</code> turun jadi 1','Isi pengulangan habis, Python balik ke atas buat ngecek lagi'],
   ['1 masih lebih dari 0, masuk lagi','Putaran kedua'],
   ['Nulis 1','Kodenya sama, isi <code>n</code> yang beda'],
   ['<code>n</code> turun jadi 0','Balik lagi ke atas'],
   ['0 gak lebih dari 0, jadi berhenti','Isi pengulangannya dilewatin'],
   ['Lanjut ke bawah pengulangan','Sekarang <code>n</code> isinya 0, bukan 1']]},
  {label:'n >= 0',code:'n = 2\nwhile n >= 0:\n    print(n)\n    n = n - 1\nprint("Selesai")',ask:['Sekarang ada berapa putaran?','Bedanya cuma satu tanda. Tebak di kepala dulu'],notes:[
   ['<code>n</code> mulai dari 2','Sama kayak tadi'],
   ['2 lebih dari 0, jadi masuk','Putaran pertama'],
   ['Nulis 2','Sama kayak tadi'],
   ['<code>n</code> turun jadi 1','Balik ke atas'],
   ['1 lebih dari 0, masuk lagi','Putaran kedua'],
   ['Nulis 1','Sama kayak tadi'],
   ['<code>n</code> turun jadi 0','Tadi berhentinya di sini'],
   ['0 sama dengan 0, jadi masih masuk','<code>>=</code> artinya lebih dari atau sama dengan'],
   ['Nulis 0','Kelebihan satu putaran dibanding tadi'],
   ['<code>n</code> turun jadi -1','Balik ke atas'],
   ['-1 kurang dari 0, baru berhenti','Isi pengulangannya dilewatin'],
   ['Lanjut ke bawah','Satu tanda <code>=</code> nambah satu putaran. Ini salah yang paling sering di loop']]}],
 sw:{l:2,btn:['Ganti jadi >=','Balik ke >'],pre:['while n ','while n '],old:'>',nw:'>=',post:[' 0:',' 0:']},
 ask:{q:'Apa output-nya?',r:1,opts:[
  ['2, 1, 0, Selesai',['Waktu n isinya 0, syaratnya dicek lagi','0 lebih dari 0 gak?'],'Waktu n jadi 0, syaratnya udah salah. Jadi 0 gak sempat di-print.'],
  ['2, 1, Selesai',['Waktu n isinya 0, syaratnya salah','Jadi berhenti sebelum 0 di-print'],''],
  ['2, Selesai',['Itu kalau pakai if','while balik lagi ke atas gak?'],'Itu cara kerja if. Kalau while, habis isinya selesai, Python balik ke atas dan ngecek lagi.'],
  ['2 terus, gak berhenti',['Itu kejadian kalau n gak pernah berubah','Baris 4 ngapain?'],'Baris 4 ngurangin n tiap putaran, jadi lama lama syaratnya salah dan berhenti.']]},
 points:[
  ['Syaratnya dicek sebelum tiap putaran','Kalau bener, masuk. Kalau salah, lewat. Kalau dari awal udah salah, isinya gak pernah jalan.',
   {c:"n = 0\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint(\"Selesai\")",l:[2],n:{1:"n = 0",2:"dari awal salah, lewat"},o:"Selesai"}],
  ['Harus ada yang berubah di dalam','Kalau <code>n</code> gak pernah berubah, syaratnya bener terus dan programnya gak berhenti.',
   {c:"n = 2\nwhile n > 0:\n    print(n)\nprint(\"Selesai\")",l:[2,3],n:{2:"bener terus",3:"n gak pernah berubah",4:"gak pernah sampai sini"},o:"2\n2\n2\n...",loop:true}],
  ['Ngumpulin hasil butuh wadah di luar','Siapin <code>total = 0</code> sebelum pengulangan, terus tiap putaran <code>total = total + n</code>. Kalau dikali, mulainya dari 1.',
   {c:"total = 0\nn = 3\nwhile n > 0:\n    total = total + n\n    n = n - 1\nprint(total)",l:[1,4],n:{1:"wadahnya",4:"3, lalu 2, lalu 1"},o:"6"}],
  ['Bikin tabel kalau bingung','Satu kolom buat tiap variabel, satu baris buat tiap putaran. Namanya trace table, dan ini andalan di midterm.',
   {v:0,l:[2],n:{},t:[["n","n > 0","Output"],["2","bener","2"],["1","bener","1"],["0","salah","Selesai"]]}]],
 quiz:{q:'Di akhir, n isinya berapa?',code:'n = 1\nwhile n < 10:\n    n = n * 3',r:3,opts:[
  ['9',['Waktu n isinya 9, syaratnya dicek lagi','9 kurang dari 10 gak?'],''],
  ['10',['n selalu dikali 3','1, 3, 9, terus berapa?'],''],
  ['Gak berhenti',['n berubah tiap putaran','Ada saatnya n nyampe 10 atau lebih gak?'],''],
  ['27',['9 masih kurang dari 10, jadi dikali sekali lagi','27 baru bikin syaratnya salah'],'']]},
 susun:[
  {out:'1\n2\n3',lines:['n = 1','while n <= 3:','    print(n)','    n = n + 1'],extra:['while n < 3:'],hints:['1 harus ditulis dulu sebelum <code>n</code> naik','Ada dua syarat yang mirip. Mana yang masih ngizinin 3 masuk?']},
  {out:'10\n8\n6',lines:['n = 10','while n >= 6:','    print(n)','    n = n - 2'],extra:['while n > 6:'],hints:['10 harus ditulis dulu sebelum <code>n</code> turun','Ada dua syarat yang mirip. Mana yang masih ngizinin 6 masuk?']}],
 ubah:[
  {task:['Jangan print tiap angka. Jumlahin semuanya, terus print totalnya sekali aja di akhir','1 + 2 + 3 + 4 itu 10. Biarin Python yang ngitung'],code:'n = 1\nwhile n <= 4:\n    print(n)\n    n = n + 1',sol:'n = 1\ntotal = 0\nwhile n <= 4:\n    total = total + n\n    n = n + 1\nprint(total)',out:'10',must:['while'],no:['10'],
   hints:['Butuh wadah buat nampung jumlahnya. Mulainya dari berapa?','Wadahnya disiapin sebelum <code>while</code>, ditambah di dalam, di-print di luar','Bentuknya: <code>total = total + n</code>']},
  {task:['Jangan print tiap angka. Kaliin semuanya, terus print hasilnya sekali aja di akhir','2 x 3 x 4 itu 24. Biarin Python yang ngitung'],code:'n = 2\nwhile n <= 4:\n    print(n)\n    n = n + 1',sol:'n = 2\nhasil = 1\nwhile n <= 4:\n    hasil = hasil * n\n    n = n + 1\nprint(hasil)',out:'24',must:['while'],no:['24'],
   hints:['Butuh wadah buat nampung hasilnya. Kalau mulai dari 0, dikali apa pun jadi berapa?','Wadahnya disiapin sebelum <code>while</code>, dikali di dalam, di-print di luar','Bentuknya: <code>hasil = hasil * n</code>']}],
 benerin:[
  {task:['Harusnya nulis 0 sampai 4, tapi gak berhenti','Semua barisnya udah ada. Cek tempatnya'],code:'air = 0\nwhile air < 5:\n    print(air)\nair = air + 1',sol:'air = 0\nwhile air < 5:\n    print(air)\n    air = air + 1',out:'0\n1\n2\n3\n4',must:['while'],
   hints:['Baris mana yang bikin <code>air</code> naik? Dia ada di dalam pengulangan gak?','Yang ikut diulang cuma baris yang menjorok','Baris 4 perlu digeser 4 spasi']},
  {task:['Harusnya 1 + 2 + 3 jadi 6, tapi keluarnya 3','Semua barisnya udah ada. Cek tempatnya'],code:'n = 1\nwhile n <= 3:\n    total = 0\n    total = total + n\n    n = n + 1\nprint(total)',sol:'n = 1\ntotal = 0\nwhile n <= 3:\n    total = total + n\n    n = n + 1\nprint(total)',out:'6',must:['while'],no:['6'],
   hints:['Tiap putaran, isi <code>total</code> diapain dulu?','Baris 3 ikut diulang, jadi jumlahnya balik ke 0 terus','Wadah disiapin sekali aja, sebelum <code>while</code>']}],
 bikin:[
  {task:['Tulis fungsi <code>jumlah(n)</code> yang ngasih balik 1 + 2 + ... + n, pakai <code>while</code>','Contoh: jumlah(5) itu 15, jumlah(0) itu 0'],code:'',sol:'def jumlah(n):\n    total = 0\n    i = 1\n    while i <= n:\n        total = total + i\n        i = i + 1\n    return total',calls:{'jumlah(5)':'15','jumlah(1)':'1','jumlah(0)':'0','jumlah(10)':'55'},must:['while'],
   hints:['Butuh dua variabel: satu buat jumlahnya, satu buat angka yang lagi dihitung','Siapin dua-duanya sebelum <code>while</code>. <code>return</code> ditaruh sejajar sama <code>while</code>','Isi pengulangannya dua baris: <code>total = total + i</code>, terus <code>i = i + 1</code>']},
  {task:['Tulis fungsi <code>dobel(n)</code> yang ngasih balik angka 1 yang dikali 2 sebanyak n kali, pakai <code>while</code>','Contoh: dobel(3) itu 8, dobel(0) itu 1'],code:'',sol:'def dobel(n):\n    hasil = 1\n    i = 0\n    while i < n:\n        hasil = hasil * 2\n        i = i + 1\n    return hasil',calls:{'dobel(3)':'8','dobel(1)':'2','dobel(0)':'1','dobel(5)':'32'},must:['while'],
   hints:['Butuh dua variabel: satu buat hasilnya, satu buat ngitung udah berapa putaran','Siapin dua-duanya sebelum <code>while</code>. <code>return</code> ditaruh sejajar sama <code>while</code>','Isi pengulangannya dua baris: <code>hasil = hasil * 2</code>, terus <code>i = i + 1</code>']}],
 kertas:[
  {code:'a = 1\nb = 10\nwhile a < b:\n    a = a * 2\n    b = b - 1\nprint(a)\nprint(b)',hints:['Bikin tabel dua kolom: a dan b. Satu baris buat tiap putaran','Syaratnya dicek lagi tiap habis baris 5, pakai isi yang baru','Habis putaran kedua: a isinya 4, b isinya 8']},
  {code:'n = 5\nt = 0\nwhile n > 0:\n    if n % 2 == 1:\n        t = t + n\n    n = n - 1\n    print(t)',hints:['Bikin tabel dua kolom: n dan t. Satu baris buat tiap putaran','<code>t</code> cuma nambah waktu <code>n</code> ganjil','<code>print</code> ada di dalam pengulangan, jadi jalan di tiap putaran']}]},

{n:11,title:'for loops',phase:'Phase C: Loops',
 ver:[
  {label:'range(1, 4)',code:'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)',notes:[
   ['Siapin wadah, mulai dari 0','Ditaruh di luar pengulangan, jadi cuma sekali'],
   ['<code>i</code> diisi 1','<code>range(1, 4)</code> isinya 1, 2, 3'],
   ['0 + 1 jadi 1','Putaran pertama selesai'],
   ['<code>i</code> diisi 2','Naiknya otomatis, gak perlu <code>i = i + 1</code>'],
   ['1 + 2 jadi 3','Putaran kedua selesai'],
   ['<code>i</code> diisi 3','Ini yang terakhir'],
   ['3 + 3 jadi 6','Putaran ketiga selesai'],
   ['Isi <code>range</code> udah habis','4 gak ikut. Angka kedua di <code>range</code> itu batas, bukan isinya'],
   ['Output-nya 6','<code>print</code> di luar pengulangan, jadi nulisnya sekali']]},
  {label:'range(1, 5)',code:'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)',ask:['Sekarang output-nya berapa?','Batasnya naik satu. Tebak di kepala dulu'],notes:[
   ['Siapin wadah, mulai dari 0','Sama kayak tadi'],
   ['<code>i</code> diisi 1','<code>range(1, 5)</code> isinya 1, 2, 3, 4'],
   ['0 + 1 jadi 1','Sama kayak tadi'],
   ['<code>i</code> diisi 2','Sama kayak tadi'],
   ['1 + 2 jadi 3','Sama kayak tadi'],
   ['<code>i</code> diisi 3','Tadi ini yang terakhir'],
   ['3 + 3 jadi 6','Tadi berhentinya di sini'],
   ['<code>i</code> diisi 4','Sekarang 4 ikut'],
   ['6 + 4 jadi 10','Putaran keempat selesai'],
   ['Isi <code>range</code> udah habis','5 gak ikut'],
   ['Output-nya 10','Mau sampai 4, tulis batasnya 5. Mau sampai <code>n</code>, tulis <code>n + 1</code>']]}],
 sw:{l:2,btn:['Naikin batasnya','Balikin batasnya'],pre:['for i in range(1, ','for i in range(1, '],old:'4',nw:'5',post:['):','):']},
 ask:{q:'Apa output-nya?',r:0,opts:[
  ['6',['range(1, 4) isinya 1, 2, 3','1 + 2 + 3 jadi 6'],''],
  ['10',['Itu 1 + 2 + 3 + 4','4 ikut masuk gak?'],'4 itu batasnya, gak ikut. range(1, 4) isinya cuma 1, 2, 3.'],
  ['3',['Itu isi i yang terakhir','total ketimpa, atau ditambah terus?'],'total gak ketimpa i. Tiap putaran, i ditambahin ke isi total yang lama.'],
  ['1, 3, 6',['Itu isi total tiap putaran','print ada di dalam atau di luar pengulangan?'],'print gak menjorok, jadi dia di luar pengulangan dan cuma jalan sekali di akhir.']]},
 points:[
  ['Batas akhir <code>range</code> gak ikut','<code>range(1, 4)</code> isinya 1, 2, 3. <code>range(4)</code> mulai dari 0: 0, 1, 2, 3.',
   {c:"for i in range(1, 4):\n    print(i)",l:[1],n:{1:"4 gak ikut"},o:"1\n2\n3"}],
  ['Angka ketiga itu lompatannya','<code>range(2, 9, 2)</code> isinya 2, 4, 6, 8. Kalau minus, jalannya mundur: <code>range(3, 0, -1)</code> isinya 3, 2, 1.',
   {c:"for i in range(2, 9, 2):\n    print(i)",l:[1],n:{1:"lompat 2"},o:"2\n4\n6\n8"}],
  ['<code>for</code> kalau tau berapa kali, <code>while</code> kalau enggak','Di <code>for</code>, <code>i</code> ganti sendiri dan pasti berhenti. Di <code>while</code>, kamu yang ngurus.',
   {c:"for i in range(2):\n    print(i)\n\ni = 0\nwhile i < 2:\n    print(i)\n    i = i + 1",l:[1,7],n:{1:"i ganti sendiri",7:"kamu yang ganti"},o:"0\n1\n0\n1"}],
  ['Pola ngumpulin: siapin, ulangi, pakai','Wadahnya di atas pengulangan, ditambah di dalam, dipakai di bawah. Namanya accumulator.',
   {v:0,l:[1,3,4],n:{1:"siapin",3:"ulangi",4:"pakai"},o:"6"}]],
 quiz:{q:'Angka apa aja yang muncul?',code:'for i in range(3):\n    print(i)',r:2,opts:[
  ['1, 2, 3',['Jumlah angkanya udah bener, tiga','Kalau cuma satu angka, mulainya dari berapa?'],''],
  ['0, 1, 2, 3',['Mulainya udah bener','Batas akhirnya ikut gak?'],''],
  ['0, 1, 2',['Mulai dari 0, berhenti sebelum 3','Jadi tetap tiga putaran'],''],
  ['3',['range(3) itu deretan angka, bukan satu angka','Mulainya dari berapa?'],'']]},
 susun:[
  {out:'20',lines:['total = 0','for i in range(2, 9, 2):','    total = total + i','print(total)'],extra:['    total = i'],hints:['2 + 4 + 6 + 8. Wadahnya disiapin kapan?','Ada potongan yang nimpa <code>total</code>, bukan nambahin']},
  {out:'24',lines:['hasil = 1','for i in range(2, 5):','    hasil = hasil * i','print(hasil)'],extra:['hasil = 0'],hints:['2 x 3 x 4. Wadahnya disiapin kapan?','Kalau mulai dari 0, dikali apa pun jadi berapa?']}],
 ubah:[
  {task:['Ganti <code>while</code> jadi <code>for</code>, output-nya tetap sama','Jadinya lebih pendek, soalnya <code>for</code> ngurus angkanya sendiri'],code:'n = 0\nwhile n < 4:\n    print(n)\n    n = n + 1',sol:'for n in range(4):\n    print(n)',out:'0\n1\n2\n3',must:['for'],
   hints:['Angka pertamanya berapa? Yang terakhir berapa?','Baris 1 dan baris 4 gak perlu lagi','Bentuknya: <code>for i in range(10):</code>']},
  {task:['Ganti <code>while</code> jadi <code>for</code>, output-nya tetap sama','Jadinya lebih pendek, soalnya <code>for</code> ngurus angkanya sendiri'],code:'n = 3\nwhile n < 7:\n    print(n)\n    n = n + 1',sol:'for n in range(3, 7):\n    print(n)',out:'3\n4\n5\n6',must:['for'],
   hints:['Angka pertamanya berapa? Yang terakhir berapa?','Baris 1 dan baris 4 gak perlu lagi','Bentuknya: <code>for i in range(1, 10):</code>']}],
 benerin:[
  {task:['Harusnya 1 sampai 10 dijumlahin jadi 55, tapi keluarnya 45','Gak ada error. Bedanya pas 10'],code:'total = 0\nfor i in range(1, 10):\n    total = total + i\nprint(total)',sol:'total = 0\nfor i in range(1, 11):\n    total = total + i\nprint(total)',out:'55',must:['for'],no:['55'],
   hints:['Angka terakhir yang masuk ke <code>i</code> berapa?','Batas akhir <code>range</code> gak ikut','Mau sampai 5, tulisnya <code>range(1, 6)</code>']},
  {task:['<code>jumlah(4)</code> harusnya 10, tapi keluarnya 1','Hitungannya udah bener. Cek tempat <code>return</code>'],code:'def jumlah(n):\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i\n        return total\n\nprint(jumlah(4))',sol:'def jumlah(n):\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i\n    return total\n\nprint(jumlah(4))',out:'10',calls:{'jumlah(4)':'10','jumlah(6)':'21'},must:['for'],no:['10'],
   hints:['Begitu ketemu <code>return</code>, fungsinya masih lanjut gak?','<code>return</code> sekarang ada di dalam pengulangan, jadi jalan di putaran pertama','Mundurin 4 spasi, biar sejajar sama <code>for</code>']}],
 bikin:[
  {task:['Tulis fungsi <code>jumlah_kuadrat(n)</code> yang ngasih balik 1 x 1 + 2 x 2 + ... + n x n, pakai <code>for</code>','Contoh: jumlah_kuadrat(3) itu 14'],code:'',sol:'def jumlah_kuadrat(n):\n    total = 0\n    for i in range(1, n + 1):\n        total = total + i * i\n    return total',calls:{'jumlah_kuadrat(3)':'14','jumlah_kuadrat(1)':'1','jumlah_kuadrat(0)':'0','jumlah_kuadrat(5)':'55'},must:['for'],
   hints:['Polanya tiga bagian: siapin wadah, ulangi, kasih balik','Mau <code>n</code> ikut, batas <code>range</code>-nya berapa? <code>return</code> sejajar sama <code>for</code>','Contoh buat jumlah biasa: <code>total = total + i</code> di dalam <code>for i in range(1, n + 1):</code>']},
  {task:['Tulis fungsi <code>kelipatan(k, n)</code> yang ngasih balik ada berapa kelipatan k dari 1 sampai n, pakai <code>for</code>','Contoh: kelipatan(3, 10) itu 3, soalnya ada 3, 6, dan 9'],code:'',sol:'def kelipatan(k, n):\n    ada = 0\n    for i in range(1, n + 1):\n        if i % k == 0:\n            ada = ada + 1\n    return ada',calls:{'kelipatan(3, 10)':'3','kelipatan(5, 20)':'4','kelipatan(7, 6)':'0'},must:['for'],
   hints:['Polanya tiga bagian: siapin wadah, ulangi, kasih balik','Di dalam pengulangan, cek dulu sisanya 0 atau enggak. Kalau iya, wadahnya tambah 1','Contoh ngecek genap: <code>if i % 2 == 0:</code>']}],
 kertas:[
  {code:'t = 0\nfor i in range(1, 8, 3):\n    t = t + i\n    print(t)\nprint(i)',hints:['Tulis dulu isi <code>range</code>-nya: mulai 1, lompat 3, berhenti sebelum 8','<code>print(t)</code> ada di dalam pengulangan, jadi jalan di tiap putaran','Habis pengulangan, <code>i</code> masih nyimpen angka terakhirnya']},
  {code:'k = 10\nfor i in range(4):\n    if i == 2:\n        k = k - 5\n    k = k + i\nprint(k)\nprint(i)',hints:['Bikin tabel dua kolom: i dan k. Mulai dari i = 0','Baris 5 jalan di tiap putaran, baris 4 cuma waktu i = 2','Habis putaran i = 1: k isinya 11']}]},

{n:12,title:'break, continue',phase:'Phase C: Loops',
 ver:[
  {label:'break',code:'for i in range(1, 5):\n    if i == 3:\n        break\n    print(i)\nprint("Selesai")',notes:[
   ['<code>i</code> diisi 1','<code>range(1, 5)</code> isinya 1, 2, 3, 4'],
   ['1 bukan 3, jadi dilewatin','Syaratnya dicek di tiap putaran'],
   ['Nulis 1','Putaran pertama selesai'],
   ['<code>i</code> diisi 2','Putaran kedua'],
   ['2 bukan 3, jadi dilewatin','Sama kayak tadi'],
   ['Nulis 2','Putaran kedua selesai'],
   ['<code>i</code> diisi 3','Putaran ketiga'],
   ['3 sama dengan 3, jadi masuk','Di dalamnya ada <code>break</code>'],
   ['<code>break</code> langsung keluar dari pengulangan','Baris 4 gak sempat jalan, dan 4 gak pernah kebagian putaran'],
   ['Lanjut ke bawah pengulangan','Yang berhenti cuma pengulangannya, programnya tetap jalan']]},
  {label:'continue',code:'for i in range(1, 5):\n    if i == 3:\n        continue\n    print(i)\nprint("Selesai")',ask:['Sekarang apa yang muncul?','Baris 3 jadi <code>continue</code>. Tebak di kepala dulu'],notes:[
   ['<code>i</code> diisi 1','Sama kayak tadi'],
   ['1 bukan 3, jadi dilewatin','Sama kayak tadi'],
   ['Nulis 1','Sama kayak tadi'],
   ['<code>i</code> diisi 2','Sama kayak tadi'],
   ['2 bukan 3, jadi dilewatin','Sama kayak tadi'],
   ['Nulis 2','Sama kayak tadi'],
   ['<code>i</code> diisi 3','Putaran ketiga'],
   ['3 sama dengan 3, jadi masuk','Di dalamnya sekarang <code>continue</code>'],
   ['<code>continue</code> loncat balik ke atas','Baris 4 dilewatin, tapi pengulangannya belum selesai'],
   ['<code>i</code> diisi 4','Tadi gak pernah nyampe sini'],
   ['4 bukan 3, jadi dilewatin','Putaran keempat jalan kayak biasa'],
   ['Nulis 4','Yang hilang cuma 3'],
   ['Isi <code>range</code> udah habis','Pengulangannya selesai sendiri'],
   ['Lanjut ke bawah pengulangan','<code>break</code> nyetop semuanya, <code>continue</code> cuma ngelewatin satu putaran']]}],
 sw:{l:3,btn:['Ganti jadi continue','Balik ke break'],pre:['        ','        '],old:'break',nw:'continue',post:['','']},
 ask:{q:'Apa output-nya?',r:2,opts:[
  ['1, 2, 3, Selesai',['Waktu i isinya 3, baris mana yang jalan duluan?','break ada di atas print'],'break jalan sebelum print. Begitu i isinya 3, Python udah keluar duluan.'],
  ['1, 2, 4, Selesai',['Itu kalau cuma 3 yang dilewatin','Habis break, masih ada putaran berikutnya gak?'],'Itu cara kerja continue. Kalau break, putaran sisanya ikut batal.'],
  ['1, 2, Selesai',['break keluar dari pengulangan','Baris di bawah pengulangan tetap jalan'],''],
  ['1, 2',['Yang berhenti itu pengulangannya atau programnya?','Baris 5 ada di dalam atau di luar pengulangan?'],'break cuma keluar dari pengulangan. Baris 5 ada di luar, jadi tetap jalan.']]},
 points:[
  ['<code>break</code> nyetop pengulangan','Sisa putarannya batal, Python lanjut ke bawah pengulangan. Cocok buat nyari satu yang pertama, terus udahan.',
   {c:"for i in range(10, 20):\n    if i % 7 == 0:\n        print(i)\n        break",l:[4],n:{2:"14 yang pertama cocok",4:"15 sampai 19 gak dicek"},o:"14"}],
  ['<code>continue</code> ngelewatin sisa satu putaran','Python balik ke atas dan lanjut ke putaran berikutnya. Baris di bawah <code>continue</code> gak jalan di putaran itu.',
   {c:"for i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    print(i)",l:[3],n:{3:"genap, balik ke atas",4:"cuma ganjil yang sampai sini"},o:"1\n3\n5"}],
  ['Di <code>while</code>, ubah dulu baru <code>continue</code>','<code>for</code> ganti angka sendiri. Di <code>while</code> kamu yang ngurus, jadi kalau baris itu kelewat, programnya gak berhenti.',
   {c:"n = 0\nwhile n < 4:\n    n = n + 1\n    if n == 2:\n        continue\n    print(n)",l:[3,5],n:{3:"naik dulu",5:"aman, n udah naik"},o:"1\n3\n4"}],
  ['<code>% 10</code> ngambil digit terakhir, <code>// 10</code> ngebuangnya','Ulangi sampai angkanya jadi 0, semua digit kebaca dari belakang. Habis itu <code>n</code> isinya 0, angka aslinya udah hilang.',
   {c:"n = 472\nwhile n > 0:\n    print(n % 10)\n    n = n // 10",l:[3,4],n:{3:"ambil",4:"buang"},t:[["n","n % 10","n // 10"],["472","2","47"],["47","7","4"],["4","4","0"]]}]],
 quiz:{q:'Angka apa aja yang muncul?',code:'n = 538\nwhile n > 0:\n    n = n // 10\n    print(n)',r:1,opts:[
  ['8, 3, 5',['Itu digitnya, hasil dari % 10','// 10 ngambil digit terakhir atau ngebuangnya?'],''],
  ['53, 5, 0',['n dibagi dulu, baru di-print','Waktu n isinya 5, masih ada satu putaran lagi'],''],
  ['538, 53, 5',['Urutan di dalam pengulangannya gimana?','print jalan sebelum atau sesudah n dibagi?'],''],
  ['53, 5',['Waktu n isinya 5, syaratnya masih bener gak?','5 // 10 hasilnya berapa?'],'']]},
 susun:[
  {out:'2\n7\n4',lines:['n = 472','while n > 0:','    print(n % 10)','    n = n // 10'],extra:['    n = n % 10'],hints:['Digit terakhirnya ditulis dulu, baru dibuang','Ada dua baris yang ngubah <code>n</code>. Mana yang ngebuang digit terakhir?']},
  {out:'905\n90\n9',lines:['n = 905','while n > 0:','    print(n)','    n = n // 10'],extra:['    n = n % 10'],hints:['905 harus ditulis dulu sebelum digitnya dibuang','Ada dua baris yang ngubah <code>n</code>. Mana yang ngebuang digit terakhir?']}],
 ubah:[
  {task:['Kode ini nulis semua kelipatan 6. Ubah biar berhenti habis ketemu yang pertama','Output-nya jadi 24 aja. Biarin Python yang nyari'],code:'for i in range(20, 40):\n    if i % 6 == 0:\n        print(i)',sol:'for i in range(20, 40):\n    if i % 6 == 0:\n        print(i)\n        break',out:'24',must:['break'],no:['24'],
   hints:['Habis ketemu satu, putaran sisanya masih perlu gak?','Tambah satu baris di dalam <code>if</code>, habis <code>print</code>','Contoh: <code>if i == 3:</code>, di dalamnya ada <code>print(i)</code>, terus <code>break</code>']},
  {task:['Kode ini nulis 1 sampai 7. Ubah biar kelipatan 3 dilewatin, pakai <code>continue</code>','Output-nya jadi 1, 2, 4, 5, 7'],code:'for i in range(1, 8):\n    print(i)',sol:'for i in range(1, 8):\n    if i % 3 == 0:\n        continue\n    print(i)',out:'1\n2\n4\n5\n7',must:['continue'],
   hints:['Gimana cara ngecek <code>i</code> itu kelipatan 3?','Ngeceknya harus sebelum atau sesudah <code>print</code>?','Contoh buat ngelewatin genap: <code>if i % 2 == 0:</code>, di dalamnya <code>continue</code>']}],
 benerin:[
  {task:['Harusnya nulis 0, 1, 3, 4, tapi programnya gak selesai-selesai','Macetnya pas <code>n</code> isinya 2'],code:'n = 0\nwhile n < 5:\n    if n == 2:\n        continue\n    print(n)\n    n = n + 1',sol:'n = 0\nwhile n < 5:\n    if n == 2:\n        n = n + 1\n        continue\n    print(n)\n    n = n + 1',out:'0\n1\n3\n4',must:['while'],
   hints:['Waktu <code>n</code> isinya 2, baris mana aja yang jalan?','<code>continue</code> balik ke atas, jadi baris 6 gak kebagian. <code>n</code> tetap 2 terus','<code>n</code> harus naik dulu sebelum <code>continue</code>']},
  {task:['<code>banyak_digit(472)</code> harusnya 3, tapi keluarnya 2','Ada satu digit yang gak kehitung. Cek syaratnya'],code:'def banyak_digit(n):\n    ada = 0\n    while n > 10:\n        ada = ada + 1\n        n = n // 10\n    return ada\n\nprint(banyak_digit(472))',sol:'def banyak_digit(n):\n    ada = 0\n    while n > 0:\n        ada = ada + 1\n        n = n // 10\n    return ada\n\nprint(banyak_digit(472))',out:'3',calls:{'banyak_digit(472)':'3','banyak_digit(10)':'2','banyak_digit(8)':'1'},must:['while'],no:['3'],
   hints:['Isi <code>n</code> berapa waktu pengulangannya berhenti?','472, 47, 4. Waktu sisanya 4, masih ada digit yang harus dihitung','Berhentinya pas digitnya udah habis, yaitu waktu <code>n</code> jadi 0']}],
 bikin:[
  {task:['Tulis fungsi <code>jumlah_digit(n)</code> yang ngasih balik jumlah semua digit n, pakai <code>while</code>','Contoh: jumlah_digit(472) itu 13, dari 4 + 7 + 2'],code:'',sol:'def jumlah_digit(n):\n    total = 0\n    while n > 0:\n        total = total + n % 10\n        n = n // 10\n    return total',calls:{'jumlah_digit(472)':'13','jumlah_digit(5)':'5','jumlah_digit(1009)':'10','jumlah_digit(0)':'0'},must:['while'],
   hints:['Polanya tiga bagian: siapin wadah, ulangi sampai <code>n</code> jadi 0, kasih balik','Tiap putaran ada dua kerjaan: digit terakhir masuk ke wadah, terus digit itu dibuang dari <code>n</code>','Isi pengulangannya: <code>total = total + n % 10</code>, terus <code>n = n // 10</code>']},
  {task:['Tulis fungsi <code>hitung(n, d)</code> yang ngasih balik berapa kali digit d muncul di n, pakai <code>while</code>','Contoh: hitung(5255, 5) itu 3'],code:'',sol:'def hitung(n, d):\n    ada = 0\n    while n > 0:\n        if n % 10 == d:\n            ada = ada + 1\n        n = n // 10\n    return ada',calls:{'hitung(5255, 5)':'3','hitung(123, 9)':'0','hitung(900, 0)':'2','hitung(7, 7)':'1'},must:['while'],
   hints:['Polanya tiga bagian: siapin wadah, ulangi sampai <code>n</code> jadi 0, kasih balik','Tiap putaran, cek digit terakhirnya sama dengan <code>d</code> atau enggak. Habis itu digitnya selalu dibuang','Ngeceknya: <code>if n % 10 == d:</code>. Baris <code>n = n // 10</code> sejajar sama <code>if</code>, bukan di dalamnya']}],
 kertas:[
  {code:'t = 0\nfor i in range(1, 10):\n    if i % 2 == 0:\n        continue\n    if i > 6:\n        break\n    t = t + i\n    print(t)\nprint(i)',hints:['Bikin tabel dua kolom: i dan t. Genap gak ngubah <code>t</code>','Baris 7 dan 8 cuma jalan kalau dua <code>if</code> di atasnya dilewatin','Habis <code>break</code>, <code>i</code> masih nyimpen angka terakhirnya']},
  {code:'n = 3184\nk = 0\nwhile n > 0:\n    d = n % 10\n    n = n // 10\n    if d < 3:\n        continue\n    k = k * 10 + d\n    print(k)\nprint(n)',hints:['Bikin tabel tiga kolom: d, n, dan k. Satu baris buat tiap putaran','Digitnya kebaca dari belakang: 4 dulu, baru 8','Habis putaran kedua: d isinya 8, n isinya 31, k isinya 48']}]},

{n:13,title:'String slicing',phase:'Phase C: Loops',
 ver:[
  {label:'kata[1:4]',code:'kata = "komputer"\npotong = kata[1:4]\nprint(potong)',notes:[
   ['<code>kata</code> isinya 8 huruf','Nomornya 0 sampai 7'],
   ['Diambil huruf nomor 1, 2, dan 3','4 itu batas, jadi gak ikut. Aturannya sama kayak <code>range(1, 4)</code>'],
   ['Output-nya <code>omp</code>','<code>kata</code> sendiri gak berubah, yang dibikin itu potongan baru']]},
  {label:'kata[1:40]',code:'kata = "komputer"\npotong = kata[1:40]\nprint(potong)',ask:['Hurufnya cuma 8. Sekarang gimana?','Batasnya jadi 40. Tebak di kepala dulu'],notes:[
   ['<code>kata</code> isinya 8 huruf','Sama kayak tadi'],
   ['Diambil dari nomor 1 sampai habis','Batas yang kelewatan gak bikin error, Python berhenti di huruf terakhir'],
   ['Output-nya <code>omputer</code>','Beda sama <code>kata[40]</code>. Ngambil satu huruf yang gak ada tetap error']]}],
 sw:{l:2,btn:['Jauhin batasnya','Balikin batasnya'],pre:['potong = kata[1:','potong = kata[1:'],old:'4',nw:'40',post:[']',']']},
 ask:{q:'Apa output-nya?',r:1,opts:[
  ['ompu',['Mulainya udah bener, dari nomor 1','Huruf nomor 4 ikut gak?'],'4 itu batasnya, gak ikut. Yang keambil nomor 1, 2, dan 3.'],
  ['omp',['Nomor 1, 2, dan 3','4 itu batas, jadi gak ikut'],''],
  ['komp',['Itu empat huruf pertama','Nomor huruf pertama itu 0 atau 1?'],'Nomor mulai dari 0, jadi nomor 1 itu huruf kedua: o. Dan 4 itu batas, bukan jumlah huruf.'],
  ['kom',['Jumlah hurufnya udah bener, tiga','Nomor 1 itu huruf ke berapa?'],'k itu nomor 0. Nomor 1 itu o, jadi potongannya mulai dari o.']]},
 points:[
  ['<code>kata[a:b]</code> mulai dari a, berhenti sebelum b','Jumlah hurufnya b dikurangi a. Namanya slicing.',
   {c:"kata = \"komputer\"\nprint(kata[1:4])\nprint(kata[4:8])",l:[2],n:{2:"nomor 1, 2, 3",3:"nomor 4, 5, 6, 7"},o:"omp\nuter"}],
  ['Kosong artinya mentok sampai ujung','<code>kata[:3]</code> dari awal, <code>kata[3:]</code> sampai habis. Dua potongan itu kalau digabung balik jadi kata utuh.',
   {c:"kata = \"komputer\"\nprint(kata[:3])\nprint(kata[3:])",l:[2,3],n:{2:"tiga huruf pertama",3:"sisanya"},o:"kom\nputer"}],
  ['Angka ketiga itu lompatannya','Sama kayak di <code>range</code>. Kalau -1, jalannya mundur, jadi katanya kebalik.',
   {c:"kata = \"komputer\"\nprint(kata[::2])\nprint(kata[::-1])",l:[3],n:{2:"lompat 2",3:"dari belakang"},o:"kmue\nretupmok"}],
  ['<code>for</code> bisa jalan per huruf','Wadahnya mulai dari teks kosong <code>""</code>. Huruf baru ditempel di kanan: urut. Ditempel di kiri: kebalik.',
   {c:"urut = \"\"\nbalik = \"\"\nfor ch in \"abc\":\n    urut = urut + ch\n    balik = ch + balik\nprint(urut)\nprint(balik)",l:[3],n:{3:"ch diisi a, b, lalu c",4:"tempel di kanan",5:"tempel di kiri"},o:"abc\ncba"}]],
 quiz:{q:'Apa output-nya?',code:'kata = "belajar"\nprint(kata[2:5])',r:3,opts:[
  ['laja',['Mulainya udah bener','Huruf nomor 5 ikut gak?'],''],
  ['elaj',['Jumlah hurufnya 5 dikurangi 2','Huruf nomor 2 itu e atau l?'],''],
  ['ela',['Jumlah hurufnya udah bener, tiga','Nomor mulai dari 0. Nomor 2 itu huruf apa?'],''],
  ['laj',['Nomor 2, 3, dan 4','Jumlahnya 5 dikurangi 2, jadi tiga huruf'],'']]},
 susun:[
  {out:'ipok',lines:['hasil = ""','for ch in "kopi":','    hasil = ch + hasil','print(hasil)'],extra:['    hasil = hasil + ch'],hints:['Huruf yang baru datang harus ada di depan atau di belakang?','Putaran pertama k, putaran kedua harus jadi ok']},
  {out:'k-o-p-i-',lines:['hasil = ""','for ch in "kopi":','    hasil = hasil + ch + "-"','print(hasil)'],extra:['    hasil = ch + "-"'],hints:['Wadahnya disiapin kapan?','Ada potongan yang nimpa <code>hasil</code>, bukan nambahin']}],
 ubah:[
  {task:['Print empat huruf pertama dari <code>kota</code>, terus sisanya','Potong dari <code>kota</code>, jangan ketik hurufnya'],code:'kota = "Surabaya"\nprint(kota)',sol:'kota = "Surabaya"\nprint(kota[:4])\nprint(kota[4:])',out:'Sura\nbaya',vars:{kota:"'Surabaya'"},must:['slice'],no:["'Sura'","'baya'"],
   hints:['Empat huruf pertama itu nomor berapa sampai berapa?','Butuh dua <code>print</code>. Batas potongan pertama jadi awal potongan kedua','Contoh dua huruf pertama: <code>kata[:2]</code>, sisanya <code>kata[2:]</code>']},
  {task:['Print tiga huruf pertama dari <code>kode</code>, terus sisanya','Potong dari <code>kode</code>, jangan ketik isinya'],code:'kode = "INV2027"\nprint(kode)',sol:'kode = "INV2027"\nprint(kode[:3])\nprint(kode[3:])',out:'INV\n2027',vars:{kode:"'INV2027'"},must:['slice'],no:["'INV'","'2027'",'2027'],
   hints:['Tiga huruf pertama itu nomor berapa sampai berapa?','Butuh dua <code>print</code>. Batas potongan pertama jadi awal potongan kedua','Contoh dua huruf pertama: <code>kata[:2]</code>, sisanya <code>kata[2:]</code>']}],
 benerin:[
  {task:['Harusnya keluar <code>jalan</code>, tapi huruf terakhirnya ilang','Gak ada error. Cek batasnya'],code:'kata = "perjalanan"\nprint(kata[3:7])',sol:'kata = "perjalanan"\nprint(kata[3:8])',out:'jalan',vars:{kata:"'perjalanan'"},must:['slice'],no:["'jalan'"],
   hints:['Huruf <code>n</code> yang pertama itu nomor berapa?','Batas akhir gak ikut, jadi nomor 7 belum keambil','Mau nomor 2 sampai 5 ikut semua, tulisnya <code>kata[2:6]</code>']},
  {task:['<code>balik("kopi")</code> harusnya <code>ipok</code>, tapi keluarnya tetap <code>kopi</code>','Pengulangannya udah bener. Cek cara nempelnya'],code:'def balik(kata):\n    hasil = ""\n    for ch in kata:\n        hasil = hasil + ch\n    return hasil\n\nprint(balik("kopi"))',sol:'def balik(kata):\n    hasil = ""\n    for ch in kata:\n        hasil = ch + hasil\n    return hasil\n\nprint(balik("kopi"))',out:'ipok',calls:{'balik("kopi")':"'ipok'",'balik("ab")':"'ba'",'balik("")':"''"},no:["'ipok'"],
   hints:['Habis putaran kedua, isi <code>hasil</code> harusnya apa?','Di baris 4, huruf baru ditempel di kanan. Urutannya jadi sama kayak aslinya','<code>"b" + "a"</code> jadi <code>"ba"</code>. Yang ditulis duluan ada di kiri']}],
 bikin:[
  {task:['Tulis fungsi <code>hapus(kata, h)</code> yang ngasih balik <code>kata</code> tanpa huruf <code>h</code>, pakai <code>for</code>','Contoh: hapus("pepaya", "p") itu "eaya"'],code:'',sol:'def hapus(kata, h):\n    hasil = ""\n    for ch in kata:\n        if ch != h:\n            hasil = hasil + ch\n    return hasil',calls:{'hapus("pepaya", "p")':"'eaya'",'hapus("kopi", "z")':"'kopi'",'hapus("aaa", "a")':"''"},must:['for'],
   hints:['Polanya tiga bagian: siapin wadah, ulangi per huruf, kasih balik','Di dalam pengulangan, tempel hurufnya cuma kalau bukan <code>h</code>','Ngeceknya: <code>if ch != h:</code>. Wadahnya mulai dari <code>""</code>']},
  {task:['Tulis fungsi <code>hitung(kata, h)</code> yang ngasih balik berapa kali huruf <code>h</code> muncul, pakai <code>for</code>','Contoh: hitung("pepaya", "a") itu 2'],code:'',sol:'def hitung(kata, h):\n    ada = 0\n    for ch in kata:\n        if ch == h:\n            ada = ada + 1\n    return ada',calls:{'hitung("pepaya", "a")':'2','hitung("kopi", "z")':'0','hitung("", "a")':'0','hitung("aaa", "a")':'3'},must:['for'],
   hints:['Polanya tiga bagian: siapin wadah, ulangi per huruf, kasih balik','Wadahnya angka. Tambah 1 tiap ketemu huruf yang sama','Ngeceknya: <code>if ch == h:</code>. Huruf per huruf: <code>for ch in kata:</code>']},
  {task:['Tulis fungsi <code>tukar(kata)</code> yang nuker huruf pertama sama huruf terakhir, pakai slicing','Contoh: tukar("kopi") itu "iopk". Hurufnya minimal dua'],code:'',sol:'def tukar(kata):\n    return kata[-1] + kata[1:-1] + kata[0]',calls:{'tukar("kopi")':"'iopk'",'tukar("ab")':"'ba'",'tukar("rumah")':"'humar'"},must:['slice'],
   hints:['Hasilnya tiga bagian ditempel. Apa aja?','Huruf terakhir, terus bagian tengah, terus huruf pertama','Bagian tengah itu dari nomor 1, berhenti sebelum yang terakhir: <code>kata[1:-1]</code>']}],
 kertas:[
  {code:'kata = "semangat"\nprint(kata[:3])\nprint(kata[3:6])\nprint(kata[6:20])\nprint(kata[::2])\nprint(kata[-3:])',hints:['Tulis nomor di bawah tiap huruf, mulai dari 0','Batas akhir gak ikut. Batas yang kelewatan gak bikin error','<code>kata[-3:]</code> mulai dari huruf ketiga dari belakang, terus sampai habis']},
  {code:'hasil = ""\nfor ch in "pagi":\n    if ch == "g":\n        continue\n    hasil = ch + hasil\n    print(hasil)\nprint(hasil[1:])',hints:['Bikin tabel dua kolom: ch dan hasil','Huruf baru ditempel di kiri. Waktu ch isinya g, baris 5 dan 6 dilewatin','Habis putaran kedua, <code>hasil</code> isinya <code>ap</code>']}]},

{n:14,title:'Recursion',phase:'Phase C: Loops',
 ver:[
  {label:'return 0',code:'def jumlah(n):\n    if n == 0:\n        return 0\n    return n + jumlah(n - 1)\n\nprint(jumlah(3))',notes:[
   ['Python kenalan sama <code>jumlah</code>','Isinya belum dijalanin'],
   ['<code>jumlah(3)</code> dipanggil','3 masuk ke <code>n</code>'],
   ['3 bukan 0, jadi dilewatin','Lanjut ke baris 4: 3 + <code>jumlah(2)</code>'],
   ['Butuh <code>jumlah(2)</code> dulu, jadi dipanggil','<code>jumlah(3)</code> belum selesai, dia nunggu di baris 4'],
   ['2 bukan 0, jadi dilewatin','Lanjut ke baris 4: 2 + <code>jumlah(1)</code>'],
   ['<code>jumlah(1)</code> dipanggil','Tiap panggilan punya <code>n</code> sendiri. Sekarang ada dua yang nunggu'],
   ['1 bukan 0, jadi dilewatin','Lanjut ke baris 4: 1 + <code>jumlah(0)</code>'],
   ['<code>jumlah(0)</code> dipanggil','Ini yang paling bawah. Tiga yang lain nunggu'],
   ['0 sama dengan 0, jadi masuk','Gak perlu manggil lagi'],
   ['<code>jumlah(0)</code> ngirim balik 0','Turunnya selesai. Dari sini jawabannya jalan naik'],
   ['1 + 0, ngirim balik 1','<code>jumlah(1)</code> selesai nunggu, baru bisa ngitung'],
   ['2 + 1, ngirim balik 3','<code>jumlah(2)</code> selesai'],
   ['3 + 3, ngirim balik 6','<code>jumlah(3)</code> selesai, panggilan pertama malah yang terakhir beres'],
   ['Output-nya 6','3 + 2 + 1 + 0']]},
  {label:'return 10',code:'def jumlah(n):\n    if n == 0:\n        return 10\n    return n + jumlah(n - 1)\n\nprint(jumlah(3))',ask:['Sekarang output-nya berapa?','Yang berubah cuma jawaban paling bawah. Tebak di kepala dulu'],notes:[
   ['Python kenalan sama <code>jumlah</code>','Sama kayak tadi'],
   ['<code>jumlah(3)</code> dipanggil','Sama kayak tadi'],
   ['3 bukan 0, jadi dilewatin','Sama kayak tadi'],
   ['<code>jumlah(2)</code> dipanggil','Sama kayak tadi'],
   ['2 bukan 0, jadi dilewatin','Sama kayak tadi'],
   ['<code>jumlah(1)</code> dipanggil','Sama kayak tadi'],
   ['1 bukan 0, jadi dilewatin','Sama kayak tadi'],
   ['<code>jumlah(0)</code> dipanggil','Turunnya persis sama, soalnya yang berubah cuma baris 3'],
   ['0 sama dengan 0, jadi masuk','Di dalamnya sekarang 10'],
   ['<code>jumlah(0)</code> ngirim balik 10','Bedanya mulai dari sini'],
   ['1 + 10, ngirim balik 11','Tadi 1'],
   ['2 + 11, ngirim balik 13','Tadi 3'],
   ['3 + 13, ngirim balik 16','Tadi 6'],
   ['Output-nya 16','10 itu titik awal buat jalan naik, bukan jawaban akhirnya']]}],
 sw:{l:3,btn:['Ganti jadi return 10','Balik ke return 0'],pre:['        return ','        return '],old:'0',nw:'10',post:['','']},
 ask:{q:'Apa output-nya?',r:2,opts:[
  ['0',['return 0 emang jalan, tapi di panggilan yang mana?','Panggilan lain masih nunggu jawabannya gak?'],'0 itu jawaban jumlah(0) aja. Habis itu jumlah(1), jumlah(2), dan jumlah(3) masih nambahin n masing-masing.'],
  ['5',['Itu 3 + 2','jumlah(2) itu 2, atau masih ada lanjutannya?'],'jumlah(2) bukan 2. Dia 2 + jumlah(1), dan jumlah(1) itu 1 + jumlah(0).'],
  ['6',['3 + 2 + 1 + 0','Tiap panggilan nambahin n miliknya sendiri'],''],
  ['Error',['Fungsi boleh gak manggil dirinya sendiri?','Ada yang bikin dia berhenti gak?'],'Fungsi boleh manggil dirinya sendiri. Dia berhenti waktu n jadi 0, jadi gak error.']]},
 points:[
  ['Rekursi = fungsi yang manggil dirinya sendiri','Soalnya harus makin kecil tiap dipanggil. <code>jumlah(3)</code> itu 3 ditambah <code>jumlah(2)</code>.',
   {v:0,l:[4],n:{4:"n makin kecil"},o:"6"}],
  ['Harus ada yang bikin berhenti','Namanya base case: soal paling kecil yang jawabannya langsung ketauan. Kalau gak ada, dia manggil terus sampai error.',
   {c:"def jumlah(n):\n    return n + jumlah(n - 1)\n\nprint(\"Mulai\")\nprint(jumlah(3))",l:[2],n:{2:"gak pernah berhenti"},o:"Mulai",e:"RecursionError"}],
  ['Turun dulu, baru naik','Turun: manggil terus, semuanya nunggu. Naik: jawaban dikirim balik satu per satu, mulai dari yang paling bawah.',
   {c:"def jumlah(n):\n    if n == 0:\n        return 0\n    return n + jumlah(n - 1)\nprint(jumlah(3))",l:[3,4],n:{3:"mulai naik",4:"turun, lalu nunggu"},t:[["panggilan","ngirim balik"],["jumlah(0)","0"],["jumlah(1)","1 + 0 = 1"],["jumlah(2)","2 + 1 = 3"],["jumlah(3)","3 + 3 = 6"]]}],
  ['Baris di bawah panggilan jalan waktu naik','Tiap panggilan nyimpen <code>n</code> sendiri, jadi habis nunggu, <code>n</code>-nya masih yang lama.',
   {c:"def f(n):\n    if n > 0:\n        print(n)\n        f(n - 1)\n        print(n)\n\nf(2)",l:[3,5],n:{3:"waktu turun: 2, 1",5:"waktu naik: 1, 2"},o:"2\n1\n1\n2"}]],
 quiz:{q:'Angka apa aja yang muncul?',code:'def f(n):\n    if n > 0:\n        f(n - 1)\n        print(n)\n\nf(3)',r:0,opts:[
  ['1, 2, 3',['print ada di bawah panggilan, jadi jalannya waktu naik','Yang paling bawah selesai duluan'],''],
  ['3, 2, 1',['Itu kalau print-nya di atas f(n - 1)','Sebelum sempat print, f(3) ngapain dulu?'],''],
  ['3',['f(3) emang print 3, tapi dia manggil siapa dulu?','Tiap panggilan punya print-nya sendiri'],''],
  ['0, 1, 2, 3',['Urutannya udah bener, dari bawah ke atas','Waktu n isinya 0, syaratnya kepenuhi gak?'],'']]},
 susun:[
  {out:'24',lines:['def faktorial(n):','    if n == 0:','        return 1','    return n * faktorial(n - 1)','print(faktorial(4))'],extra:['        return 0'],hints:['4 x 3 x 2 x 1. Yang bikin berhenti ditaruh di mana?','Kalau yang paling bawah ngirim 0, dikali apa pun jadi berapa?']},
  {out:'16',lines:['def pangkat(n):','    if n == 0:','        return 1','    return 2 * pangkat(n - 1)','print(pangkat(4))'],extra:['    return 2 * pangkat(n)'],hints:['2 x 2 x 2 x 2. Yang bikin berhenti ditaruh di mana?','Dua potongan mirip banget. Di mana yang soalnya makin kecil?']}],
 ubah:[
  {task:['Kode ini nulis 3, 2, 1. Ubah biar nulisnya 1, 2, 3','Tetap rekursi, dan <code>f(3)</code> jangan diganti'],code:'def f(n):\n    if n > 0:\n        print(n)\n        f(n - 1)\n\nf(3)',sol:'def f(n):\n    if n > 0:\n        f(n - 1)\n        print(n)\n\nf(3)',out:'1\n2\n3',says:{'f(5)':'1\n2\n3\n4\n5'},rec:['f'],
   hints:['Sekarang <code>print</code> jalan waktu turun atau waktu naik?','Yang paling bawah harus nulis duluan. Isi <code>if</code> cukup diubah urutannya','Baris di bawah panggilan baru jalan habis panggilannya selesai']},
  {task:['<code>jumlah(3)</code> sekarang 3 + 2 + 1. Ubah jadi 3 x 3 + 2 x 2 + 1 x 1','Output-nya jadi 14. Cukup satu baris'],code:'def jumlah(n):\n    if n == 0:\n        return 0\n    return n + jumlah(n - 1)\n\nprint(jumlah(3))',sol:'def jumlah(n):\n    if n == 0:\n        return 0\n    return n * n + jumlah(n - 1)\n\nprint(jumlah(3))',out:'14',calls:{'jumlah(1)':'1','jumlah(4)':'30'},rec:['jumlah'],no:['14'],
   hints:['Tiap panggilan nyumbang berapa?','Sekarang <code>jumlah(3)</code> nyumbang 3. Harusnya 3 x 3. Sisanya tetap urusan <code>jumlah(2)</code>','Kalau mau nyumbang dua kalinya: <code>return 2 * n + jumlah(n - 1)</code>']},
  {task:['Kode ini nulis 3, 2, 1. Tambah satu baris biar lanjut 1, 2, 3','Output-nya jadi 3, 2, 1, 1, 2, 3'],code:'def f(n):\n    if n > 0:\n        print(n)\n        f(n - 1)\n\nf(3)',sol:'def f(n):\n    if n > 0:\n        print(n)\n        f(n - 1)\n        print(n)\n\nf(3)',out:'3\n2\n1\n1\n2\n3',says:{'f(2)':'2\n1\n1\n2'},rec:['f'],
   hints:['Bagian 1, 2, 3 itu ditulis waktu turun atau waktu naik?','Barisnya ditaruh di bawah <code>f(n - 1)</code>, masih di dalam <code>if</code>','Tiap panggilan masih inget <code>n</code> miliknya, jadi tinggal di-print lagi']}],
 benerin:[
  {task:['Harusnya 6, tapi malah error <code>None</code>','Base case-nya udah bener. Cek baris terakhir di fungsinya'],code:'def jumlah(n):\n    if n == 0:\n        return 0\n    n + jumlah(n - 1)\n\nprint(jumlah(3))',sol:'def jumlah(n):\n    if n == 0:\n        return 0\n    return n + jumlah(n - 1)\n\nprint(jumlah(3))',out:'6',calls:{'jumlah(4)':'10','jumlah(0)':'0'},rec:['jumlah'],no:['6'],
   hints:['<code>jumlah(1)</code> ngirim balik apa ke <code>jumlah(2)</code>?','Baris 4 udah ngitung, tapi hasilnya gak dikirim ke yang nunggu','Yang ngirim balik nilai itu cuma <code>return</code>']},
  {task:['Harusnya 24, tapi fungsinya manggil terus sampai error','Base case-nya ada, tapi gak pernah kecapai'],code:'def faktorial(n):\n    if n == 0:\n        return 1\n    return n * faktorial(n)\n\nprint(faktorial(4))',sol:'def faktorial(n):\n    if n == 0:\n        return 1\n    return n * faktorial(n - 1)\n\nprint(faktorial(4))',out:'24',calls:{'faktorial(5)':'120','faktorial(0)':'1'},rec:['faktorial'],no:['24'],
   hints:['<code>faktorial(4)</code> manggil faktorial berapa?','<code>n</code> gak pernah berubah, jadi gak pernah sampai 0','Soalnya harus makin kecil tiap dipanggil, kayak <code>jumlah(n - 1)</code>']},
  {task:['<code>faktorial(4)</code> harusnya 24, tapi keluarnya 0','Gak ada error, dan rekursinya jalan sampai bawah'],code:'def faktorial(n):\n    if n == 0:\n        return 0\n    return n * faktorial(n - 1)\n\nprint(faktorial(4))',sol:'def faktorial(n):\n    if n == 0:\n        return 1\n    return n * faktorial(n - 1)\n\nprint(faktorial(4))',out:'24',calls:{'faktorial(5)':'120','faktorial(1)':'1'},rec:['faktorial'],no:['24'],
   hints:['Yang paling bawah ngirim balik berapa?','<code>faktorial(1)</code> itu 1 x yang dikirim dari bawah. Harusnya jadi 1','Kalau dijumlah, mulainya dari 0. Kalau dikali, mulainya dari angka yang gak ngubah apa-apa']}],
 bikin:[
  {task:['Tulis fungsi <code>pangkat(a, n)</code> yang ngasih balik <code>a</code> dikali sebanyak <code>n</code> kali, pakai rekursi','Contoh: pangkat(2, 5) itu 32. Kalau n isinya 0, hasilnya 1. Tanpa <code>for</code> dan <code>while</code>'],code:'',sol:'def pangkat(a, n):\n    if n == 0:\n        return 1\n    return a * pangkat(a, n - 1)',calls:{'pangkat(2, 5)':'32','pangkat(7, 0)':'1','pangkat(5, 1)':'5','pangkat(3, 4)':'81'},rec:['pangkat'],
   hints:['Ada dua bagian. Kapan berhentinya? Kalau belum, soal yang lebih kecilnya apa?','Berhenti waktu <code>n</code> jadi 0. Selain itu, <code>a</code> dikali hasil dari pangkat yang lebih kecil','Mirip faktorial: <code>return n * faktorial(n - 1)</code>. Di sini <code>a</code> ikut dikirim terus']},
  {task:['Tulis fungsi <code>jumlah_digit(n)</code> yang ngasih balik jumlah semua digit n, pakai rekursi','Contoh: jumlah_digit(472) itu 13. Tanpa <code>for</code> dan <code>while</code>'],code:'',sol:'def jumlah_digit(n):\n    if n == 0:\n        return 0\n    return n % 10 + jumlah_digit(n // 10)',calls:{'jumlah_digit(472)':'13','jumlah_digit(5)':'5','jumlah_digit(0)':'0','jumlah_digit(1009)':'10'},rec:['jumlah_digit'],
   hints:['Ada dua bagian. Kapan berhentinya? Kalau belum, soal yang lebih kecilnya apa?','Digit terakhir ditambah jumlah digit dari sisanya. Berhenti waktu digitnya habis','Digit terakhir <code>n % 10</code>, sisanya <code>n // 10</code>']},
  {task:['Tulis fungsi <code>balik(kata)</code> yang ngasih balik <code>kata</code> dari belakang ke depan, pakai rekursi','Contoh: balik("kopi") itu "ipok". Tanpa <code>for</code> dan <code>while</code>'],code:'',sol:'def balik(kata):\n    if kata == "":\n        return ""\n    return balik(kata[1:]) + kata[0]',calls:{'balik("kopi")':"'ipok'",'balik("a")':"'a'",'balik("")':"''",'balik("rumah")':"'hamur'"},rec:['balik'],
   hints:['Ada dua bagian. Kapan berhentinya? Kalau belum, soal yang lebih kecilnya apa?','Kata yang lebih kecil itu kata tanpa huruf pertama. Huruf pertamanya ditaruh di mana?','Kata tanpa huruf pertama: <code>kata[1:]</code>. Berhenti waktu katanya <code>""</code>']}],
 kertas:[
  {code:'def f(n):\n    print(n)\n    if n <= 1:\n        return 1\n    return n * f(n - 2)\n\nprint(f(5))',hints:['Tulis panggilannya ke bawah: f(5), f(3), dan seterusnya','Waktu turun, tiap panggilan nulis <code>n</code> miliknya dulu','Waktu naik, hitung dari yang paling bawah: f(1) ngirim 1 ke f(3)']},
  {code:'def g(n):\n    if n == 0:\n        return 0\n    k = g(n // 10)\n    print(n)\n    return k + 1\n\nprint(g(472))',hints:['Tulis panggilannya ke bawah: g(472), g(47), dan seterusnya sampai 0','<code>print(n)</code> ada di bawah panggilan, jadi jalannya waktu naik','<code>k</code> itu jawaban dari panggilan di bawahnya. Tiap naik satu, tambah 1']},
  {code:'def h(s):\n    if s == "":\n        return "."\n    return h(s[1:]) + s[0]\n\nprint(h(""))\nprint(h("abc"))',hints:['<code>s[1:]</code> itu teks tanpa huruf pertama: "abc", "bc", "c", ""','Yang paling bawah ngirim balik titik','Tiap naik satu, huruf pertama miliknya ditempel di kanan']}]},

{n:15,title:'Loop, recursion',phase:'Phase C: Loops',
 ver:[
  {label:'loop(3)',code:'def loop(n):\n    hasil = 1\n    for i in range(n):\n        hasil = hasil * 2\n    return hasil\n\ndef rekursi(n):\n    if n == 0:\n        return 1\n    return rekursi(n - 1) * 2\nprint(loop(3))',notes:[
   ['Python kenalan sama <code>loop</code>','Isinya belum dijalanin'],
   ['Python kenalan sama <code>rekursi</code>','Yang ini belum dipanggil sama sekali'],
   ['<code>loop(3)</code> dipanggil','3 masuk ke <code>n</code>'],
   ['Wadahnya mulai dari 1','Mau dikali terus, jadi jangan mulai dari 0'],
   ['Putaran pertama','<code>range(3)</code> isinya 0, 1, 2. Tiga putaran'],
   ['1 x 2 jadi 2','Kotak yang sama diisi ulang'],
   ['Putaran kedua','<code>i</code> cuma buat ngitung putaran'],
   ['2 x 2 jadi 4','Isi lamanya ketimpa'],
   ['Putaran ketiga','Ini yang terakhir'],
   ['4 x 2 jadi 8','Udah dikali 2 tiga kali'],
   ['Isi <code>range</code> udah habis','Lanjut ke bawah pengulangan'],
   ['8 dikirim balik','Dari awal sampai akhir cuma ada satu panggilan'],
   ['Output-nya 8','1 x 2 x 2 x 2']]},
  {label:'rekursi(3)',code:'def loop(n):\n    hasil = 1\n    for i in range(n):\n        hasil = hasil * 2\n    return hasil\n\ndef rekursi(n):\n    if n == 0:\n        return 1\n    return rekursi(n - 1) * 2\nprint(rekursi(3))',ask:['Kalau lewat <code>rekursi</code>, output-nya berapa?','Baca baris 7 sampai 10. Cari yang mirip sama <code>loop</code>'],notes:[
   ['Python kenalan sama <code>loop</code>','Sekarang gantian dia yang gak dipanggil'],
   ['Python kenalan sama <code>rekursi</code>','Isinya belum dijalanin'],
   ['<code>rekursi(3)</code> dipanggil','3 masuk ke <code>n</code>'],
   ['3 bukan 0, jadi dilewatin','Butuh <code>rekursi(2)</code> dulu'],
   ['<code>rekursi(2)</code> dipanggil','Yang tadi nunggu'],
   ['2 bukan 0, jadi dilewatin','Butuh <code>rekursi(1)</code> dulu'],
   ['<code>rekursi(1)</code> dipanggil','Dua yang nunggu'],
   ['1 bukan 0, jadi dilewatin','Butuh <code>rekursi(0)</code> dulu'],
   ['<code>rekursi(0)</code> dipanggil','Tiga yang nunggu. Di <code>loop</code> gak ada yang nunggu sama sekali'],
   ['0 sama dengan 0, jadi masuk','Ini base case-nya'],
   ['1 dikirim balik','Sama kayak <code>hasil = 1</code> di <code>loop</code>'],
   ['1 x 2, ngirim balik 2','Sama kayak putaran pertama'],
   ['2 x 2, ngirim balik 4','Sama kayak putaran kedua'],
   ['4 x 2, ngirim balik 8','Sama kayak putaran ketiga'],
   ['Output-nya 8 juga','Satu soal, dua cara, hitungannya sama persis']]}],
 sw:{l:11,btn:['Pakai rekursi','Balik ke loop'],pre:['print(','print('],old:'loop(3)',nw:'rekursi(3)',post:[')',')']},
 ask:{q:'<code>print(loop(3))</code> nulis apa?',r:3,opts:[
  ['6',['Itu 3 x 2','Tiap putaran, hasil ditambah 2 atau dikali 2?'],'hasil bukan ditambah 2, tapi dikali 2 tiap putaran: 1, 2, 4, 8.'],
  ['4',['Itu habis dua putaran','range(3) isinya berapa angka?'],'range(3) isinya 0, 1, 2. Mulainya dari 0, tapi tetap tiga putaran.'],
  ['16',['Itu habis empat putaran','3 ikut masuk ke range(3) gak?'],'range(3) berhenti sebelum 3, jadi cuma tiga putaran.'],
  ['8',['1 x 2 x 2 x 2','Tiga putaran, tiap putaran dikali 2'],'']]},
 points:[
  ['Nilai awal wadah sama dengan base case','Dua-duanya jawaban waktu belum ada yang dikerjain.',
   {c:"def loop(n):\n    hasil = 1\n    for i in range(n):\n        hasil = hasil * 2\n    return hasil\ndef rekursi(n):\n    if n == 0:\n        return 1\n    return rekursi(n - 1) * 2\nprint(loop(3) == rekursi(3))",l:[2,8],n:{2:"wadah mulai dari 1",8:"yang paling bawah ngirim 1"},o:"True"}],
  ['Satu putaran sama dengan satu panggilan','Isi pengulangan pindah jadi baris <code>return</code>. <code>hasil</code> diganti jadi panggilan yang lebih kecil.',
   {c:"def rekursi(n):\n    if n == 0:\n        return 1\n    return rekursi(n - 1) * 2\nprint(rekursi(3))",l:[4],n:{3:"pengganti wadah awal",4:"pengganti isi putaran"},t:[["putaran","hasil","panggilan","ngirim balik"],["belum","1","rekursi(0)","1"],["1","2","rekursi(1)","2"],["2","4","rekursi(2)","4"],["3","8","rekursi(3)","8"]]}],
  ['Yang mengecil gak harus <code>n - 1</code>','Angka bisa dikurangi, digit dibuang pakai <code>// 10</code>, teks dipotong pakai <code>[1:]</code>. Base case-nya ikut nyesuain.',
   {c:"def panjang(s):\n    if s == \"\":\n        return 0\n    return 1 + panjang(s[1:])\n\nprint(panjang(\"kopi\"))",l:[2,4],n:{2:"teksnya habis",4:"buang huruf pertama"},o:"4"}],
  ['Rekursi numpuk, loop enggak','Loop ngisi ulang satu kotak. Rekursi bikin kotak baru tiap panggilan, jadi kalau kedalaman, Python nyerah.',
   {c:"def rekursi(n):\n    if n == 0:\n        return 0\n    return n + rekursi(n - 1)\n\nprint(rekursi(10))\nprint(rekursi(5000))",l:[7],n:{6:"aman",7:"kebanyakan yang nunggu"},o:"55",e:"RecursionError"}]],
 quiz:{q:'Kalau ini ditulis pakai loop, wadahnya mulai dari berapa?',code:'def f(n):\n    if n == 0:\n        return 5\n    return f(n - 1) + 2\n\nprint(f(3))',r:1,opts:[
  ['0',['0 emang sering dipakai buat jumlah, tapi gak selalu','Panggilan paling bawah ngirim balik berapa?'],''],
  ['5',['Nilai awal wadah sama dengan base case','Habis itu ditambah 2 sebanyak tiga putaran, jadi 11'],''],
  ['2',['2 itu yang ditambah tiap putaran','Sebelum ada yang ditambah, isinya berapa?'],''],
  ['3',['3 itu jumlah putarannya','Waktu n jadi 0, yang dikirim balik berapa?'],'']]},
 susun:[
  {out:'ipok',lines:['def balik(s):','    if s == "":','        return ""','    return balik(s[1:]) + s[0]','print(balik("kopi"))'],extra:['    return s[0] + balik(s[1:])'],hints:['Ini cara rekursi. Yang bikin berhenti ditaruh di mana?','Huruf pertama harus pindah ke ujung mana?']},
  {out:'ipok',lines:['def balik(s):','    hasil = ""','    for ch in s:','        hasil = ch + hasil','    return hasil','print(balik("kopi"))'],extra:['        hasil = hasil + ch'],hints:['Ini cara loop. Siapin wadah, ulangi, kasih balik','Huruf yang baru datang ditempel di kiri atau di kanan?']}],
 ubah:[
  {task:['Ganti rekursinya jadi <code>for</code>, hasilnya tetap sama','Tabungan awalnya 100, tiap minggu nambah 20'],code:'def tabungan(minggu):\n    if minggu == 0:\n        return 100\n    return tabungan(minggu - 1) + 20\n\nprint(tabungan(3))',sol:'def tabungan(minggu):\n    hasil = 100\n    for i in range(minggu):\n        hasil = hasil + 20\n    return hasil\n\nprint(tabungan(3))',out:'160',calls:{'tabungan(0)':'100','tabungan(5)':'200'},loop:['tabungan'],must:['for'],no:['160'],
   hints:['Base case-nya ngirim balik berapa? Itu jadi apa di versi loop?','Wadah mulai dari 100, diulang sebanyak <code>minggu</code>, tiap putaran tambah 20','Contoh: <code>hasil = 1</code>, terus <code>for i in range(n):</code>, di dalamnya <code>hasil = hasil * 2</code>']},
  {task:['Ganti <code>for</code> jadi rekursi, hasilnya tetap sama','Stok awalnya 50, tiap hari kejual 4'],code:'def stok(hari):\n    sisa = 50\n    for i in range(hari):\n        sisa = sisa - 4\n    return sisa\n\nprint(stok(3))',sol:'def stok(hari):\n    if hari == 0:\n        return 50\n    return stok(hari - 1) - 4\n\nprint(stok(3))',out:'38',calls:{'stok(0)':'50','stok(10)':'10'},rec:['stok'],no:['38'],
   hints:['Nilai awal wadahnya berapa? Itu jadi apa di versi rekursi?','Waktu <code>hari</code> 0, belum ada yang kejual. Selain itu, stok kemarin dikurangi 4','Contoh: <code>if n == 0:</code> ngasih balik 1, selain itu <code>return rekursi(n - 1) * 2</code>']}],
 benerin:[
  {task:['<code>jumlah(3)</code> harusnya 6, tapi keluarnya 3','Ini loop yang diubah jadi rekursi, tapi wadahnya masih kebawa'],code:'def jumlah(n):\n    total = 0\n    if n > 0:\n        total = total + n\n        jumlah(n - 1)\n    return total\n\nprint(jumlah(3))',sol:'def jumlah(n):\n    if n == 0:\n        return 0\n    return n + jumlah(n - 1)\n\nprint(jumlah(3))',out:'6',calls:{'jumlah(4)':'10','jumlah(0)':'0'},rec:['jumlah'],no:['6'],
   hints:['<code>total</code> di <code>jumlah(3)</code> sama gak dengan <code>total</code> di <code>jumlah(2)</code>?','Tiap panggilan bikin <code>total</code> baru dari 0. Jawaban <code>jumlah(n - 1)</code> di baris 5 gak dipakai siapa-siapa','Jawaban dari bawah harus ikut dihitung, kayak <code>n + jumlah(n - 1)</code>']},
  {task:['<code>banyak_digit(472)</code> harusnya 3, tapi keluarnya 0','Di versi loop, tiap putaran ada <code>ada = ada + 1</code>. Di sini ilang'],code:'def banyak_digit(n):\n    if n == 0:\n        return 0\n    return banyak_digit(n // 10)\n\nprint(banyak_digit(472))',sol:'def banyak_digit(n):\n    if n == 0:\n        return 0\n    return banyak_digit(n // 10) + 1\n\nprint(banyak_digit(472))',out:'3',calls:{'banyak_digit(5)':'1','banyak_digit(10)':'2'},rec:['banyak_digit'],no:['3'],
   hints:['Yang paling bawah ngirim 0. Waktu naik, 0 itu diapain?','Tiap panggilan ngebuang satu digit, jadi harus nyumbang satu hitungan','Contoh: panjang teks itu <code>1 + panjang(s[1:])</code>']}],
 bikin:[
  {task:['Tulis <code>hitung_loop(kata, h)</code> pakai <code>for</code> dan <code>hitung_rekursi(kata, h)</code> pakai rekursi','Dua-duanya ngasih balik berapa kali huruf h muncul di kata. Contoh: hitung_loop("pepaya", "p") itu 2'],code:'',sol:'def hitung_loop(kata, h):\n    ada = 0\n    for ch in kata:\n        if ch == h:\n            ada = ada + 1\n    return ada\n\ndef hitung_rekursi(kata, h):\n    if kata == "":\n        return 0\n    if kata[0] == h:\n        return 1 + hitung_rekursi(kata[1:], h)\n    return hitung_rekursi(kata[1:], h)',calls:{'hitung_loop("pepaya", "p")':'2','hitung_loop("", "a")':'0','hitung_loop("aaa", "a")':'3','hitung_rekursi("pepaya", "p")':'2','hitung_rekursi("", "a")':'0','hitung_rekursi("aaa", "a")':'3'},loop:['hitung_loop'],rec:['hitung_rekursi'],
   hints:['Mulai dari yang loop. Nilai awal wadahnya jadi base case di yang rekursi','Di yang rekursi, cek huruf pertama aja. Sisanya, <code>kata[1:]</code>, urusan panggilan berikutnya','Kalau huruf pertamanya cocok: 1 + jawaban dari sisanya. Kalau enggak: jawaban dari sisanya aja']},
  {task:['Tulis <code>jumlah_loop(a, b)</code> pakai <code>for</code> dan <code>jumlah_rekursi(a, b)</code> pakai rekursi','Dua-duanya ngasih balik a ditambah terus sampai b. Contoh: jumlah_loop(3, 6) itu 18. Kalau a lebih besar dari b, hasilnya 0'],code:'',sol:'def jumlah_loop(a, b):\n    total = 0\n    for i in range(a, b + 1):\n        total = total + i\n    return total\n\ndef jumlah_rekursi(a, b):\n    if a > b:\n        return 0\n    return a + jumlah_rekursi(a + 1, b)',calls:{'jumlah_loop(3, 6)':'18','jumlah_loop(5, 5)':'5','jumlah_loop(4, 2)':'0','jumlah_rekursi(3, 6)':'18','jumlah_rekursi(5, 5)':'5','jumlah_rekursi(4, 2)':'0'},loop:['jumlah_loop'],rec:['jumlah_rekursi'],
   hints:['Mulai dari yang loop. Nilai awal wadahnya jadi base case di yang rekursi','Di yang rekursi, <code>a</code> naik satu tiap panggilan. Berhentinya waktu <code>a</code> udah lewat <code>b</code>','3 + 4 + 5 + 6 itu 3 ditambah jumlah dari 4 sampai 6']}],
 kertas:[
  {code:'def f(n):\n    if n == 0:\n        return ""\n    return str(n) + f(n - 1)\n\ndef g(n):\n    s = ""\n    for i in range(1, n + 1):\n        s = s + str(i)\n    return s\n\nprint(f(4))\nprint(g(4))\nprint(f(2) + g(2))\nprint(f(3) == g(3))',hints:['<code>str(n)</code> itu teks, jadi <code>+</code> artinya nempel, bukan nambah','Di <code>f</code>, <code>n</code> miliknya ditulis duluan, baru jawaban dari bawah. Di <code>g</code>, angka baru ditempel di kanan','Baris terakhir ngebandingin dua teks. Urutannya sama gak?']},
  {code:'def f(n):\n    if n < 10:\n        return n\n    return f(n // 10)\n\nk = 538\nwhile k > 9:\n    k = k // 10\n    print(k)\nprint(f(538))\nprint(f(7) + k)',hints:['Dua-duanya ngebuang digit terakhir. Berhentinya kapan?','<code>print(k)</code> ada di dalam pengulangan. Di <code>f</code> gak ada <code>print</code>','7 udah di bawah 10, jadi <code>f(7)</code> langsung ngirim balik 7']}]},

{n:16,title:'Pattern to code',phase:'Phase D: Problems',
 ver:[
  {label:'2 * k',code:'total = 0\nfor k in range(1, 4):\n    total = total + 2 * k\n    print(total)',notes:[
   ['Siapin wadah, mulai dari 0','Belum ada yang ditambahin'],
   ['<code>k</code> diisi 1','<code>k</code> itu nomor langkahnya'],
   ['0 + 2 jadi 2','Di langkah 1, tambahannya 2 x 1'],
   ['Nulis 2','Langkah pertama selesai'],
   ['<code>k</code> diisi 2','Langkah kedua'],
   ['2 + 4 jadi 6','Tambahannya sekarang 2 x 2. Ikut gede bareng <code>k</code>'],
   ['Nulis 6','Langkah kedua selesai'],
   ['<code>k</code> diisi 3','Langkah ketiga'],
   ['6 + 6 jadi 12','Tambahannya 2 x 3'],
   ['Nulis 12','Hasilnya 2, 6, 12. Tambahannya 2, 4, 6'],
   ['Isi <code>range</code> udah habis','Selesai']]},
  {label:'2 * k + 3',code:'total = 0\nfor k in range(1, 4):\n    total = total + 2 * k + 3\n    print(total)',ask:['Sekarang apa aja yang muncul?','Tulis dulu tambahannya di tiap langkah, baru dijumlahin'],notes:[
   ['Siapin wadah, mulai dari 0','Sama kayak tadi'],
   ['<code>k</code> diisi 1','Sama kayak tadi'],
   ['0 + 5 jadi 5','2 x 1 + 3 jadi 5. Tadi 2'],
   ['Nulis 5','Langkah pertama selesai'],
   ['<code>k</code> diisi 2','Sama kayak tadi'],
   ['5 + 7 jadi 12','2 x 2 + 3 jadi 7. Tadi 4'],
   ['Nulis 12','Langkah kedua selesai'],
   ['<code>k</code> diisi 3','Sama kayak tadi'],
   ['12 + 9 jadi 21','2 x 3 + 3 jadi 9. Tadi 6'],
   ['Nulis 21','Tambahannya 5, 7, 9. Tetap naik 2, cuma mulainya digeser 3'],
   ['Isi <code>range</code> udah habis','Selesai']]}],
 sw:{l:3,btn:['Geser tambahannya','Balikin tambahannya'],pre:['    total = total + ','    total = total + '],old:'2 * k',nw:'2 * k + 3',post:['','']},
 ask:{q:'Angka apa aja yang muncul?',r:0,opts:[
  ['2, lalu 6, lalu 12',['Tambahannya 2, 4, 6','0 + 2, lalu 2 + 4, lalu 6 + 6'],''],
  ['2, lalu 4, lalu 6',['Itu isi 2 * k','2 * k itu hasilnya, atau tambahannya?'],'2, 4, 6 itu tambahannya. Yang ditulis total, jadi tiap langkah numpuk di atas hasil sebelumnya.'],
  ['12',['12 emang hasil terakhirnya','print ada di dalam atau di luar pengulangan?'],'print menjorok, jadi dia jalan di tiap putaran. Muncul tiga angka.'],
  ['2, lalu 4, lalu 8',['Itu kalau tiap langkah dikali 2','total ditambah 2 * k, bukan dikali 2'],'Yang dikali 2 itu k, bukan total. total cuma ditambahin.']]},
 points:[
  ['Tulis tabelnya, terus liat selisihnya','Misal diminta bikin 2, 6, 12. Jangan liat angkanya doang, liat dari satu angka ke angka berikutnya nambah berapa.',
   {v:0,l:[3],n:{3:"nambah 2 x k"},t:[["k","hasil","nambah"],["1","2","2"],["2","6","4"],["3","12","6"]]}],
  ['Ubah jadi kalimat, baru jadi kode','Kalimatnya selalu sama: hasil baru itu hasil lama, terus diapain.',
   {c:"total = 0\nfor k in range(1, 4):\n    total = total + 5\nprint(total)",l:[3],n:{3:"baris ini yang ganti"},t:[["pola","baris kodenya"],["nambah 5, 5, 5","total = total + 5"],["nambah 2, 4, 6","total = total + 2 * k"],["nambah 5, 7, 9","total = total + 2 * k + 3"],["dikali 3 terus","total = total * 3"]]}],
  ['Cari rumus: liat naiknya, terus geser','5, 7, 9 naiknya 2, jadi pakai <code>2 * k</code>. Itu ngasih 2, 4, 6. Kurang 3, jadi ditambah 3.',
   {c:"for k in range(1, 4):\n    print(2 * k + 3)",l:[2],n:{2:"naik 2, geser 3"},o:"5\n7\n9"}],
  ['Coba di angka kecil dulu','Cek n = 1 dan n = 2 pakai tangan. Kalau dua itu cocok, biasanya nilai awal dan batas <code>range</code> udah bener.',
   {c:"def kursi(n):\n    total = 0\n    for k in range(1, n + 1):\n        total = total + 2 * k + 3\n    return total\n\nprint(kursi(1))\nprint(kursi(2))",l:[7,8],n:{7:"harusnya 5",8:"harusnya 5 + 7"},o:"5\n12"}]],
 quiz:{q:'Rumus mana yang ngasih angka yang sama buat k = 1, 2, 3, 4?',code:'h = 3\nprint(h)\nfor i in range(3):\n    h = h + 4\n    print(h)',r:2,opts:[
  ['3 * k',['Cocok di k = 1','Di k = 2 hasilnya 6. Harusnya berapa?'],''],
  ['4 * k + 3',['Naiknya udah bener, 4','Di k = 1 hasilnya 7. Harusnya berapa?'],''],
  ['4 * k - 1',['Naiknya 4, jadi 4 * k','Itu ngasih 4, 8, 12, 16. Kelebihan 1, jadi dikurangi 1'],''],
  ['k + 4',['Naiknya k + 4 tiap langkah berapa?','Angkanya 3, 7, 11, 15. Naiknya 4, bukan 1'],'']]},
 susun:[
  {out:'1\n3\n6\n10',lines:['total = 0','for k in range(1, 5):','    total = total + k','    print(total)'],extra:['    total = total + 1'],hints:['Dari 1 ke 3, terus ke 6, terus ke 10. Nambahnya berapa aja?','Tambahannya 1, 2, 3, 4. Itu tetap atau ikut <code>k</code>?']},
  {out:'5\n12\n21',lines:['total = 0','for k in range(1, 4):','    total = total + 2 * k + 3','    print(total)'],extra:['    total = total + 2 * k'],hints:['Dari 0 ke 5, terus ke 12, terus ke 21. Nambahnya berapa aja?','Tambahannya 5, 7, 9. Coba masukin k = 1 ke dua potongan yang mirip']}],
 ubah:[
  {task:['Sekarang nambahnya 4 terus. Ubah biar nambahnya 4, 8, 12','Output-nya jadi 4, 12, 24. Cukup satu baris'],code:'total = 0\nfor k in range(1, 4):\n    total = total + 4\n    print(total)',sol:'total = 0\nfor k in range(1, 4):\n    total = total + 4 * k\n    print(total)',out:'4\n12\n24',must:['for'],no:['12','24'],
   hints:['Di k = 1 nambah 4, di k = 2 nambah 8. Hubungannya sama <code>k</code> apa?','Baris 3 belum pakai <code>k</code>, makanya tambahannya gak berubah','Kalau mau nambah 10, 20, 30: <code>total = total + 10 * k</code>']},
  {task:['Sekarang nambahnya 2, 4, 6. Ubah biar nambahnya 3, 5, 7','Output-nya jadi 3, 8, 15. Cukup satu baris'],code:'total = 0\nfor k in range(1, 4):\n    total = total + 2 * k\n    print(total)',sol:'total = 0\nfor k in range(1, 4):\n    total = total + 2 * k + 1\n    print(total)',out:'3\n8\n15',must:['for'],no:['8','15'],
   hints:['3, 5, 7 naiknya berapa? Sama gak dengan 2, 4, 6?','Naiknya udah bener. Tiap tambahannya cuma kurang 1','Geser rumus itu tinggal ditambah di belakang, kayak <code>2 * k + 3</code>']}],
 benerin:[
  {task:['Satu kotak pagar butuh 4 batang, tiap kotak berikutnya nambah 3. <code>batang(2)</code> harusnya 7, tapi keluarnya 6','Tambahannya udah bener. Cek awalnya'],code:'def batang(n):\n    total = 0\n    for k in range(n):\n        total = total + 3\n    return total\n\nprint(batang(2))',sol:'def batang(n):\n    total = 1\n    for k in range(n):\n        total = total + 3\n    return total\n\nprint(batang(2))',out:'7',calls:{'batang(1)':'4','batang(5)':'16'},no:['7'],
   hints:['Tabelnya 4, 7, 10. Kalau mundur satu langkah dari 4, jadi berapa?','Semua hasilnya kurang 1. Yang salah nilai awalnya, bukan tambahannya','Sebelum ada kotak, udah ada satu batang di pinggir']},
  {task:['Meja 1 dapet 2 kue, meja 2 dapet 4, meja 3 dapet 6. <code>kue(3)</code> harusnya 12, tapi keluarnya 6','Rumusnya udah bener. Cek <code>k</code> mulai dari berapa'],code:'def kue(n):\n    total = 0\n    for k in range(n):\n        total = total + 2 * k\n    return total\n\nprint(kue(3))',sol:'def kue(n):\n    total = 0\n    for k in range(1, n + 1):\n        total = total + 2 * k\n    return total\n\nprint(kue(3))',out:'12',calls:{'kue(1)':'2','kue(4)':'20'},no:['12'],
   hints:['Di <code>range(3)</code>, isi <code>k</code> apa aja?','<code>k</code> isinya 0, 1, 2. Meja 0 gak ada, dan meja 3 kelewat','Mau 1 sampai <code>n</code> ikut: <code>range(1, n + 1)</code>']}],
 bikin:[
  {task:['Tulis fungsi <code>lampu(n)</code>. Buat n = 1, 2, 3, 4 hasilnya 4, 10, 18, 28','Cari selisihnya dulu. Pakai pengulangan atau rumus langsung, dua-duanya boleh'],code:'',sol:'def lampu(n):\n    total = 0\n    for k in range(1, n + 1):\n        total = total + 2 * k + 2\n    return total',calls:{'lampu(1)':'4','lampu(2)':'10','lampu(4)':'28','lampu(6)':'54'},
   hints:['Dari 4 ke 10, ke 18, ke 28. Nambahnya berapa aja?','Tambahannya 4, 6, 8, 10. Naiknya 2, jadi mulai dari <code>2 * k</code>, terus geser','Kalau tambahannya 5, 7, 9, rumusnya <code>2 * k + 3</code>']},
  {task:['Tulis fungsi <code>bakteri(n)</code>. Buat n = 1, 2, 3, 4 hasilnya 3, 7, 15, 31','Selisihnya ikut dobel, jadi coba hubungin tiap angka sama angka sebelumnya'],code:'',sol:'def bakteri(n):\n    hasil = 1\n    for k in range(n):\n        hasil = hasil * 2 + 1\n    return hasil',calls:{'bakteri(1)':'3','bakteri(2)':'7','bakteri(4)':'31','bakteri(6)':'127'},
   hints:['3 diapain biar jadi 7? Cara yang sama cocok gak buat 7 ke 15?','Hasil baru itu hasil lama dikali 2, terus ditambah 1','Cari nilai awalnya: angka berapa yang dikali 2 ditambah 1 jadi 3?']}],
 kertas:[
  {code:'a = 1\nfor k in range(1, 5):\n    a = a + 2 * k - 1\n    print(a)\nprint(a - 1)',hints:['Bikin tabel tiga kolom: k, 2 * k - 1, dan a','Tambahannya 1, 3, 5, 7','<code>print(a - 1)</code> di luar pengulangan, jadi jalannya sekali']},
  {code:'a = 2\nfor k in range(3):\n    a = a * 2 + k\n    print(a)\nprint(k)',hints:['Bikin tabel dua kolom: k dan a. <code>k</code> mulai dari 0','Dikali dulu, baru ditambah <code>k</code>','Habis putaran kedua: k isinya 1, a isinya 9']}]},

{n:17,title:'Nested loops',phase:'Phase D: Problems',
 ver:[
  {label:'range(3)',code:'for i in range(2):\n    for j in range(3):\n        print(i, j)',notes:[
   ['<code>i</code> diisi 0','Ini baris pertama di grid. Loop luar jalan duluan'],
   ['<code>j</code> diisi 0','Sekarang giliran loop dalam'],
   ['Nulis 0 0','<code>print</code> dua nilai, dipisah spasi'],
   ['<code>j</code> diisi 1','<code>i</code> tetap 0. Yang maju cuma loop dalam'],
   ['Nulis 0 1','Geser satu kolom'],
   ['<code>j</code> diisi 2','Kolom terakhir'],
   ['Nulis 0 2','Satu baris penuh'],
   ['Loop dalam habis','Baru sekarang loop luar boleh maju'],
   ['<code>i</code> diisi 1','Pindah ke baris kedua'],
   ['<code>j</code> balik ke 0','Loop dalam mulai lagi dari awal'],
   ['Nulis 1 0','Kolom pertama lagi'],
   ['<code>j</code> diisi 1','<code>i</code> tetap 1'],
   ['Nulis 1 1','Geser satu kolom'],
   ['<code>j</code> diisi 2','Kolom terakhir'],
   ['Nulis 1 2','Semua kotak udah kena'],
   ['Loop dalam habis','Balik ke loop luar'],
   ['Loop luar habis juga','2 baris x 3 kolom, jadi 6 kali print']]},
  {label:'range(i + 1)',code:'for i in range(2):\n    for j in range(i + 1):\n        print(i, j)',ask:['Sekarang ada berapa baris output?','Batas loop dalam ikut <code>i</code>. Tebak di kepala dulu'],notes:[
   ['<code>i</code> diisi 0','Sama kayak tadi'],
   ['<code>j</code> diisi 0','Batasnya 0 + 1, jadi isinya cuma 0'],
   ['Nulis 0 0','Cuma ini di baris pertama'],
   ['Loop dalam habis','Tadi masih ada dua kolom lagi'],
   ['<code>i</code> diisi 1','Pindah ke baris kedua'],
   ['<code>j</code> diisi 0','Batasnya sekarang 1 + 1, jadi isinya 0 dan 1'],
   ['Nulis 1 0','Kolom pertama'],
   ['<code>j</code> diisi 1','Baris ini lebih panjang satu'],
   ['Nulis 1 1','Kolom kedua'],
   ['Loop dalam habis','Balik ke loop luar'],
   ['Loop luar habis juga','Bentuknya jadi segitiga: 1 kotak, lalu 2 kotak']]}],
 sw:{l:2,btn:['Batasnya ikut i','Balik ke range(3)'],pre:['    for j in range(','    for j in range('],old:'3',nw:'i + 1',post:['):','):']},
 ask:{q:'Ada berapa baris di output?',r:3,opts:[
  ['2',['Itu jumlah putaran loop luar','Di tiap putaran luar, print jalan berapa kali?'],'Loop luar emang cuma 2 putaran, tapi di tiap putaran itu loop dalam jalan 3 kali.'],
  ['3',['Itu loop dalam kalau cuma jalan sekali','Waktu i ganti, loop dalam mulai lagi gak?'],'Loop dalam mulai lagi dari awal tiap i ganti. Jadi 3 kali buat i = 0, dan 3 kali lagi buat i = 1.'],
  ['5',['Itu 2 + 3','Dua loop itu gantian, atau yang satu di dalam yang lain?'],'Loop dalam ada di dalam loop luar, jadi dikali, bukan ditambah: 2 x 3.'],
  ['6',['2 putaran luar, masing-masing 3 putaran dalam','2 x 3 jadi 6'],'']]},
 points:[
  ['Loop dalam muter penuh tiap loop luar maju satu','Kayak baca tabel: satu baris dari kiri ke kanan, baru turun ke baris berikutnya. Tiap pindah baris, <code>j</code> mulai lagi dari 0.',
   {v:0,l:[1,2],n:{1:"i itu baris",2:"j itu kolom"},o:"0 0\n0 1\n0 2\n1 0\n1 1\n1 2"}],
  ['Gambar satu baris dulu, baru di-print','Loop dalam ngumpulin teksnya, loop luar nge-print sekali per baris. Makanya <code>print</code> sejajar sama <code>for j</code>, bukan di dalamnya.',
   {c:"for i in range(2):\n    baris = \"\"\n    for j in range(4):\n        baris = baris + \"*\"\n    print(baris)",l:[2,5],n:{2:"kosongin dulu",5:"baru print"},o:"****\n****"}],
  ['Wadahnya harus dikosongin di dalam loop luar','Kalau <code>baris = ""</code> ditaruh paling atas, isi baris lama kebawa ke baris berikutnya.',
   {c:"baris = \"\"\nfor i in range(2):\n    for j in range(4):\n        baris = baris + \"*\"\n    print(baris)",l:[1],n:{1:"salah tempat, cuma sekali"},o:"****\n********"}],
  ['Batas loop dalam boleh ikut <code>i</code>','Tiap baris jadi beda panjangnya. Bikin tabel dulu: baris ke berapa, butuh berapa kolom.',
   {c:"for i in range(3):\n    baris = \"\"\n    for j in range(i + 1):\n        baris = baris + \"*\"\n    print(baris)",l:[3],n:{3:"1, 2, 3 kolom"},o:"*\n**\n***"}]],
 quiz:{q:'Apa aja yang muncul?',code:'for i in range(1, 4):\n    baris = ""\n    for j in range(i):\n        baris = baris + str(i)\n    print(baris)',r:1,opts:[
  ['111, 222, 333',['Angkanya udah bener','Waktu i isinya 1, loop dalam jalan berapa kali?'],''],
  ['1, 22, 333',['Loop dalam jalan sebanyak i','Yang ditempel juga i'],''],
  ['1, 12, 123',['Panjangnya udah bener','Yang ditempel itu i atau j?'],''],
  ['1, 2, 3',['Waktu i isinya 2, loop dalam jalan berapa kali?','Tiap putaran dalam nempel satu angka lagi'],'']]},
 susun:[
  {out:'***\n***',lines:['for i in range(2):','    baris = ""','    for j in range(3):','        baris = baris + "*"','    print(baris)'],extra:['        print(baris)'],hints:['Satu baris itu: kosongin, isi, baru print','Ada dua <code>print</code>, bedanya jarak awal. Mana yang jalan sekali per baris?']},
  {out:'1\n12\n123',lines:['for i in range(1, 4):','    baris = ""','    for j in range(1, i + 1):','        baris = baris + str(j)','    print(baris)'],extra:['        baris = baris + str(i)'],hints:['Satu baris itu: kosongin, isi, baru print','Di satu baris angkanya naik. Yang naik di dalam satu baris itu <code>i</code> atau <code>j</code>?']}],
 ubah:[
  {task:['Kode ini nulis kotak 4 x 4. Ubah jadi segitiga','Baris pertama satu bintang, baris terakhir empat'],code:'for i in range(4):\n    baris = ""\n    for j in range(4):\n        baris = baris + "*"\n    print(baris)',sol:'for i in range(4):\n    baris = ""\n    for j in range(i + 1):\n        baris = baris + "*"\n    print(baris)',out:'*\n**\n***\n****',must:['for'],no:["'**'","'***'","'****'"],
   hints:['Waktu <code>i</code> isinya 0, butuh berapa bintang? Waktu 3?','Yang nentuin panjang satu baris itu batas di baris 3','Bikin tabel: i = 0, 1, 2, 3 butuh 1, 2, 3, 4. Rumusnya dari <code>i</code> apa?']},
  {task:['Kode ini nulis kotak 4 x 4. Ubah jadi segitiga kebalik','Baris pertama empat bintang, baris terakhir satu'],code:'for i in range(4):\n    baris = ""\n    for j in range(4):\n        baris = baris + "*"\n    print(baris)',sol:'for i in range(4):\n    baris = ""\n    for j in range(4 - i):\n        baris = baris + "*"\n    print(baris)',out:'****\n***\n**\n*',must:['for'],no:["'**'","'***'","'****'"],
   hints:['Waktu <code>i</code> isinya 0, butuh berapa bintang? Waktu 3?','Yang nentuin panjang satu baris itu batas di baris 3','Bikin tabel: i = 0, 1, 2, 3 butuh 4, 3, 2, 1. Makin besar <code>i</code>, makin dikit']}],
 benerin:[
  {task:['Harusnya dua baris isi tiga bintang, tapi baris keduanya jadi enam','Gak ada error. Cek kapan wadahnya dikosongin'],code:'baris = ""\nfor i in range(2):\n    for j in range(3):\n        baris = baris + "*"\n    print(baris)',sol:'for i in range(2):\n    baris = ""\n    for j in range(3):\n        baris = baris + "*"\n    print(baris)',out:'***\n***',must:['for'],no:["'***'"],
   hints:['Waktu <code>i</code> ganti jadi 1, isi <code>baris</code> apa?','Baris 1 cuma jalan sekali, jadi bintang yang lama kebawa','Pindahin ke dalam loop luar, di atas <code>for j</code>']},
  {task:['<code>kursi(3, 4)</code> harusnya 12, tapi keluarnya 4','Cuma satu baris kursi yang kehitung'],code:'def kursi(r, k):\n    total = 0\n    for i in range(r):\n        for j in range(k):\n            total = total + 1\n        return total\n\nprint(kursi(3, 4))',sol:'def kursi(r, k):\n    total = 0\n    for i in range(r):\n        for j in range(k):\n            total = total + 1\n    return total\n\nprint(kursi(3, 4))',out:'12',calls:{'kursi(2, 5)':'10','kursi(1, 3)':'3'},must:['for'],no:['12'],
   hints:['<code>return</code> jalan waktu <code>i</code> isinya berapa?','<code>return</code> masih di dalam loop luar, jadi fungsinya selesai di baris kursi pertama','Mundurin 4 spasi, biar sejajar sama <code>for i</code>']}],
 bikin:[
  {task:['Tulis fungsi <code>papan(n)</code> yang nge-print papan catur n x n, pakai <code>#</code> dan titik','Kotak pojok kiri atas selalu <code>#</code>, terus gantian. papan(3) nulis #.# lalu .#. lalu #.#'],code:'',sol:'def papan(n):\n    for i in range(n):\n        baris = ""\n        for j in range(n):\n            if (i + j) % 2 == 0:\n                baris = baris + "#"\n            else:\n                baris = baris + "."\n        print(baris)',says:{'papan(3)':'#.#\n.#.\n#.#','papan(2)':'#.\n.#','papan(1)':'#'},must:['for'],
   hints:['Mulai dari kotak biasa n x n dulu. Habis itu baru pikirin kapan titik, kapan #','Tulis nomor baris dan kolom tiap #: 0 0, 0 2, 1 1, 2 0, 2 2. Coba jumlahin','Kalau <code>(i + j) % 2 == 0</code> tempel #, selain itu titik']},
  {task:['Tulis fungsi <code>tangga(n)</code> yang nge-print tangga rata kanan, pakai <code>#</code> dan titik','Tiap baris panjangnya n. tangga(3) nulis ..# lalu .## lalu ###'],code:'',sol:'def tangga(n):\n    for i in range(1, n + 1):\n        baris = ""\n        for j in range(n - i):\n            baris = baris + "."\n        for j in range(i):\n            baris = baris + "#"\n        print(baris)',says:{'tangga(3)':'..#\n.##\n###','tangga(1)':'#','tangga(4)':'...#\n..##\n.###\n####'},must:['for'],
   hints:['Bikin tabel: baris ke berapa, berapa titik, berapa #','Satu baris isinya dua bagian: titik dulu, baru #. Dua loop dalam, satu wadah','Di baris ke-i ada <code>n - i</code> titik dan <code>i</code> pagar']}],
 kertas:[
  {code:'for i in range(1, 4):\n    for j in range(i, 4):\n        if i * j % 2 == 0:\n            print(i * j)',hints:['Tulis semua pasangan i dan j. <code>j</code> mulai dari <code>i</code>, bukan dari 1','Pasangannya: 1 1, 1 2, 1 3, 2 2, 2 3, 3 3','Yang di-print cuma hasil kali yang genap']},
  {code:'t = 0\nfor i in range(3):\n    for j in range(3):\n        if j == i:\n            break\n        t = t + 1\n    print(t)',hints:['<code>break</code> cuma keluar dari loop dalam. Loop luar tetap lanjut','Waktu i isinya 0, <code>break</code> langsung jalan sebelum <code>t</code> ditambah','<code>t</code> gak pernah balik ke 0, jadi numpuk terus']}]},

{n:18,title:'Helpers, debug',phase:'Phase D: Problems',
 ver:[
  {label:'baris(i)',code:'def baris(k):\n    return "#" * k\n\ndef gambar(n):\n    for i in range(1, n + 1):\n        print(baris(i))\n\ngambar(2)',notes:[
   ['Python kenalan sama <code>baris</code>','Kerjaannya satu: bikin teks sepanjang <code>k</code>'],
   ['Python kenalan sama <code>gambar</code>','Dia yang ngatur, tapi gak bikin teksnya sendiri'],
   ['<code>gambar(2)</code> dipanggil','2 masuk ke <code>n</code>'],
   ['<code>i</code> diisi 1','Baris pertama'],
   ['<code>baris(1)</code> dipanggil','<code>gambar</code> nunggu sebentar'],
   ['<code>"#"</code> dikirim balik','<code>baris</code> gak nge-print apa-apa, cuma ngasih teksnya'],
   ['Nulis #','Yang nge-print itu <code>gambar</code>'],
   ['<code>i</code> diisi 2','Baris kedua'],
   ['<code>baris(2)</code> dipanggil','Fungsi yang sama dipakai lagi, angkanya beda'],
   ['<code>"##"</code> dikirim balik','Panjangnya ikut <code>k</code>'],
   ['Nulis ##','Baris kedua selesai'],
   ['Isi <code>range</code> udah habis','<code>gambar</code> selesai'],
   ['Balik ke kode utama','Dua fungsi, masing-masing satu kerjaan']]},
  {label:'baris(n - i + 1)',code:'def baris(k):\n    return "#" * k\n\ndef gambar(n):\n    for i in range(1, n + 1):\n        print(baris(n - i + 1))\n\ngambar(2)',ask:['Sekarang gambarnya jadi gimana?','<code>baris</code> gak diubah sama sekali. Tebak di kepala dulu'],notes:[
   ['Python kenalan sama <code>baris</code>','Sama persis kayak tadi'],
   ['Python kenalan sama <code>gambar</code>','Yang beda cuma angka yang dikirim'],
   ['<code>gambar(2)</code> dipanggil','Sama kayak tadi'],
   ['<code>i</code> diisi 1','Sama kayak tadi'],
   ['<code>baris(2)</code> dipanggil','2 - 1 + 1 jadi 2. Tadi 1'],
   ['<code>"##"</code> dikirim balik','Yang panjang sekarang duluan'],
   ['Nulis ##','Baris pertama'],
   ['<code>i</code> diisi 2','Sama kayak tadi'],
   ['<code>baris(1)</code> dipanggil','2 - 2 + 1 jadi 1'],
   ['<code>"#"</code> dikirim balik','Makin pendek'],
   ['Nulis #','Segitiganya kebalik'],
   ['Isi <code>range</code> udah habis','<code>gambar</code> selesai'],
   ['Balik ke kode utama','Gambarnya ganti, helper-nya tetap. Itu untungnya dipisah']]}],
 sw:{l:6,btn:['Balik gambarnya','Balikin kayak tadi'],pre:['        print(baris(','        print(baris('],old:'i',nw:'n - i + 1',post:['))','))']},
 ask:{q:'Apa yang muncul?',r:1,opts:[
  ['##, lalu ##',['n emang 2, tapi yang dikirim ke baris itu apa?','Putaran pertama, isi i berapa?'],'Yang dikirim ke baris itu i, bukan n. Jadi panjangnya ganti tiap putaran: 1, lalu 2.'],
  ['#, lalu ##',['i isinya 1, lalu 2','baris ngasih teksnya, gambar yang nge-print'],''],
  ['##',['Itu baris terakhirnya','print ada di dalam pengulangan gak?'],'print ada di dalam for, jadi jalan di tiap putaran. Ada dua baris.'],
  ['Gak ada output',['baris emang gak nge-print','Hasil dari baris dipakai buat apa di gambar?'],'baris cuma ngirim balik teks, tapi gambar langsung nge-print teks itu.']]},
 points:[
  ['Tulis yang utama dulu, anggap helper-nya udah ada','Mikirin satu hal aja tiap kali. <code>gambar</code> gak peduli gimana cara <code>baris</code> bikin teksnya.',
   {v:0,l:[6],n:{2:"ditulis belakangan",6:"pakai dulu"},o:"#\n##"}],
  ['Helper ngasih balik, yang utama nge-print','Kalau helper-nya <code>return</code>, hasilnya masih bisa ditempel, dihitung, atau dibandingin.',
   {c:"def ulang(ch, k):\n    return ch * k\n\nfor i in range(1, 4):\n    titik = ulang(\".\", 3 - i)\n    pagar = ulang(\"#\", i)\n    print(titik + pagar)",l:[2,7],n:{2:"return",7:"baru di sini"},o:"..#\n.##\n###"}],
  ['Dipisah jadi fungsi, variabelnya gak tabrakan','Dua-duanya pakai <code>i</code>, tapi beda kotak. Kalau ditumpuk jadi satu nested loop, namanya harus beda. <code>prima</code> juga langsung berhenti begitu ketemu satu pembagi.',
   {c:"def prima(n):\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\nada = 0\nfor i in range(2, 10):\n    if prima(i):\n        ada = ada + 1\nprint(ada)",l:[2,7],n:{5:"lolos semua"},o:"4"}],
  ['Hasilnya salah? Intip isinya pakai <code>print</code>','Taruh <code>print</code> sebelum baris yang dicurigai, bandingin sama tabel di kertas. Baris pertama yang beda, di situ bug-nya. Di sini <code>total</code> ketimpa terus, bukan ditambah. Kalau udah ketemu, hapus <code>print</code>-nya.',
   {c:"total = 0\nfor i in range(3):\n    print(i, total)\n    total = i\nprint(total)",l:[3],n:{3:"ngintip",4:"ketauan: ketimpa"},o:"0 0\n1 0\n2 1\n2"}]],
 quiz:{q:'Apa output-nya?',code:'def dobel(n):\n    return n * 2\n\ndef total(n):\n    t = 0\n    for i in range(1, n + 1):\n        t = t + dobel(i)\n    return t\n\nprint(total(3))',r:3,opts:[
  ['6',['dobel(3) emang 6','Yang dijumlahin cuma dobel(3), atau ada yang lain?'],''],
  ['2',['Itu habis putaran pertama','return t ada di dalam atau di luar pengulangan?'],''],
  ['Error',['Dua fungsi boleh punya parameter dengan nama yang sama','n di dobel dan n di total itu beda kotak'],''],
  ['12',['2 + 4 + 6','dobel dipanggil sekali di tiap putaran'],'']]},
 susun:[
  {out:'14',lines:['def kuadrat(n):','    return n * n','total = 0','for i in range(1, 4):','    total = total + kuadrat(i)','print(total)'],extra:['    total = kuadrat(i)'],hints:['1 + 4 + 9. Helper-nya dulu, baru pola ngumpulin','Ada potongan yang nimpa <code>total</code>, bukan nambahin']},
  {out:'---\n--\n-',lines:['def garis(n):','    return "-" * n','for i in range(3, 0, -1):','    print(garis(i))'],extra:['    garis(i)'],hints:['Helper-nya dulu, baru dipakai','<code>garis</code> cuma ngasih balik teks. Siapa yang nulis ke output?']}],
 ubah:[
  {task:['Hitungan yang sama ditulis dua kali. Pindahin ke fungsi <code>bayar(harga, jumlah)</code>','Ongkirnya selalu 5. Output-nya tetap 41 dan 45'],code:'print(12 * 3 + 5)\nprint(20 * 2 + 5)',sol:'def bayar(harga, jumlah):\n    return harga * jumlah + 5\n\nprint(bayar(12, 3))\nprint(bayar(20, 2))',out:'41\n45',calls:{'bayar(10, 1)':'15','bayar(7, 0)':'5'},use:'bayar',no:['41','45'],
   hints:['Apa yang beda di dua baris itu? Apa yang sama?','Yang beda jadi parameter, yang sama jadi isi fungsinya','Contoh buat luas: <code>def luas(p, l):</code>, isinya <code>return p * l</code>']},
  {task:['Hitungan yang sama ditulis dua kali. Pindahin ke fungsi <code>keliling(p, l)</code>','Output-nya tetap 14 dan 12'],code:'print(2 * (3 + 4))\nprint(2 * (5 + 1))',sol:'def keliling(p, l):\n    return 2 * (p + l)\n\nprint(keliling(3, 4))\nprint(keliling(5, 1))',out:'14\n12',calls:{'keliling(1, 1)':'4','keliling(10, 5)':'30'},use:'keliling',no:['14','12'],
   hints:['Apa yang beda di dua baris itu? Apa yang sama?','Yang beda jadi parameter, yang sama jadi isi fungsinya','Contoh buat luas: <code>def luas(p, l):</code>, isinya <code>return p * l</code>']}],
 benerin:[
  {task:['1 + 1 x 2 + 1 x 2 x 3 harusnya 9, tapi <code>jumlah(3)</code> ngasih 12','Dua pola digabung: kali di dalam, tambah di luar. Cek nama wadahnya'],code:'def jumlah(n):\n    hasil = 0\n    for i in range(1, n + 1):\n        hasil = 1\n        for j in range(1, i + 1):\n            hasil = hasil * j\n        hasil = hasil + hasil\n    return hasil\n\nprint(jumlah(3))',sol:'def jumlah(n):\n    hasil = 0\n    for i in range(1, n + 1):\n        kali = 1\n        for j in range(1, i + 1):\n            kali = kali * j\n        hasil = hasil + kali\n    return hasil\n\nprint(jumlah(3))',out:'9',calls:{'jumlah(1)':'1','jumlah(4)':'33'},no:['9'],
   hints:['Ada dua wadah: buat kali dan buat tambah. Namanya apa aja sekarang?','Baris 4 ngehapus jumlah yang udah dikumpulin, soalnya namanya sama','Kasih nama lain buat wadah yang di dalam, di baris 4, 6, dan 7']},
  {task:['<code>genap_semua(418)</code> harusnya False, soalnya ada angka 1. Tapi keluarnya True','Coba <code>print(n)</code> di baris 3, liat berapa digit yang sempat dicek'],code:'def genap_semua(n):\n    while n > 0:\n        if n % 2 == 1:\n            return False\n        else:\n            return True\n        n = n // 10\n\nprint(genap_semua(418))',sol:'def genap_semua(n):\n    while n > 0:\n        if n % 2 == 1:\n            return False\n        n = n // 10\n    return True\n\nprint(genap_semua(418))',out:'False',calls:{'genap_semua(248)':'True','genap_semua(18)':'False','genap_semua(6)':'True'},must:['while'],
   hints:['Waktu digit terakhirnya genap, fungsinya lanjut ngecek gak?','<code>return True</code> jalan di digit pertama. Padahal satu digit genap belum bukti semuanya genap','Ketemu yang ganjil boleh langsung False. True baru boleh habis semua digit dicek']}],
 bikin:[
  {task:['Tulis <code>jumlah_faktor(n)</code>, terus <code>sempurna(n)</code> yang manggil dia','Faktor itu angka yang ngebagi habis n, tanpa n sendiri: jumlah_faktor(6) itu 1 + 2 + 3 = 6. sempurna(n) ngasih True kalau jumlah faktornya sama dengan n'],code:'',sol:'def jumlah_faktor(n):\n    total = 0\n    for i in range(1, n):\n        if n % i == 0:\n            total = total + i\n    return total\n\ndef sempurna(n):\n    return jumlah_faktor(n) == n',calls:{'jumlah_faktor(6)':'6','jumlah_faktor(10)':'8','jumlah_faktor(7)':'1','sempurna(6)':'True','sempurna(28)':'True','sempurna(10)':'False'},pakai:['sempurna','jumlah_faktor'],
   hints:['Kerjain helper-nya dulu sampai bener, baru yang kedua','<code>jumlah_faktor</code> itu pola ngumpulin, tapi cuma nambah kalau <code>i</code> ngebagi habis <code>n</code>','<code>sempurna</code> cukup satu baris: bandingin hasil helper-nya sama <code>n</code> pakai <code>==</code>']},
  {task:['Tulis <code>jumlah_digit(n)</code>, terus <code>cocok(n)</code> yang manggil dia','jumlah_digit(18) itu 9. cocok(n) ngasih True kalau n habis dibagi jumlah digitnya, jadi cocok(18) itu True'],code:'',sol:'def jumlah_digit(n):\n    total = 0\n    while n > 0:\n        total = total + n % 10\n        n = n // 10\n    return total\n\ndef cocok(n):\n    return n % jumlah_digit(n) == 0',calls:{'jumlah_digit(18)':'9','jumlah_digit(405)':'9','cocok(18)':'True','cocok(19)':'False','cocok(12)':'True','cocok(405)':'True'},pakai:['cocok','jumlah_digit'],
   hints:['Kerjain helper-nya dulu sampai bener, baru yang kedua','<code>jumlah_digit</code> pernah kamu bikin di Unit 12. Ambil digit terakhir, buang, ulangi','<code>cocok</code> cukup satu baris: sisa baginya sama dengan 0 atau enggak']}],
 kertas:[
  {code:'def f(n):\n    t = 0\n    for i in range(1, n):\n        if n % i == 0:\n            t = t + i\n    return t\n\ndef g(a, b):\n    return f(a) == b\n\nprint(f(6))\nprint(f(8))\nprint(g(4, 3))\nprint(f(f(10)))',hints:['<code>f</code> ngumpulin semua angka di bawah n yang ngebagi habis n','Buat 8: yang masuk 1, 2, dan 4','<code>f(f(10))</code> dihitung dari dalam dulu: f(10) itu 1 + 2 + 5']},
  {code:'def bar(k, ch):\n    return ch * k\n\nfor i in range(1, 4):\n    print(bar(4 - i, ".") + bar(2 * i - 1, "#"))',hints:['Bikin tabel: i, 4 - i, dan 2 * i - 1','Titiknya 3, 2, 1. Pagarnya 1, 3, 5','Tiap baris: titiknya dulu, langsung disambung pagar tanpa spasi']}]},

{n:19,title:'Tuples, boxes',phase:'Phase D: Problems',
 ver:[
  {label:'y = x',code:'x = (1, 2)\ny = x\nprint(x is y)\nprint(x == y)',notes:[
   ['Dua nilai diikat jadi satu tuple','<code>x</code> gak nyimpen isinya langsung. <code>x</code> nunjuk ke kotak yang isinya 1 dan 2'],
   ['<code>y</code> nunjuk ke kotak yang sama','Yang disalin itu panahnya, bukan kotaknya. Kotaknya tetap satu'],
   ['<code>is</code> nanya: kotaknya sama gak?','Dua panah ke satu kotak, jadi True'],
   ['<code>==</code> nanya: isinya sama gak?','Kotaknya aja sama, isinya pasti sama juga']]},
  {label:'y = (1, 2)',code:'x = (1, 2)\ny = (1, 2)\nprint(x is y)\nprint(x == y)',ask:['Sekarang jawabannya masih sama gak?','Isinya ditulis sama persis. Tebak di kepala dulu'],notes:[
   ['Kotak pertama dibikin','Sama kayak tadi'],
   ['Kotak kedua dibikin','Tiap tulis <code>(1, 2)</code>, Python bikin kotak baru. Isinya kebetulan sama'],
   ['Kotaknya beda, jadi False','Dua panah, dua kotak'],
   ['Isinya sama, jadi True','<code>==</code> ngebandingin isinya satu satu, gak peduli kotaknya yang mana']]}],
 sw:{l:2,btn:['Bikin kotak sendiri','Balik ke y = x'],pre:['y = ','y = '],old:'x',nw:'(1, 2)',post:['','']},
 ask:{q:'Apa yang muncul?',r:2,opts:[
  ['True, lalu False',['y = x bikin y sama persis kayak x','Kalau kotaknya sama, isinya bisa beda gak?'],'Kalau dua nama nunjuk ke kotak yang sama, isinya udah pasti sama. Jadi == gak mungkin False.'],
  ['False, lalu True',['Itu kalau kotaknya ada dua','Di kode ini ada berapa kali tuple ditulis?'],'Tuple-nya cuma ditulis sekali. y = x gak nyalin kotaknya, cuma nambah satu panah lagi.'],
  ['True, lalu True',['Satu kotak, dua nama','Kotaknya sama, jadi isinya juga sama'],''],
  ['Error',['is dan == dua duanya boleh dipakai buat tuple','Yang satu nanya kotak, yang satu nanya isi'],'is itu kata asli Python, sama kayak and dan or. Gunanya ngecek dua nama nunjuk ke kotak yang sama atau enggak.']]},
 points:[
  ['Tuple itu beberapa nilai yang diikat jadi satu','Isinya boleh campur: teks, angka, True. Cara ngambilnya sama kayak teks: nomor mulai dari 0, <code>-1</code> yang terakhir, slicing juga bisa. Bedanya, slicing ngasih balik tuple, bukan isinya.',
   {c:'ayu = ("Ayu", 19, True)\nprint(ayu[0])\nprint(ayu[-1])\nprint(ayu[1:])\nprint(len(ayu))',l:[1],n:{2:'satu isi',4:'tetap tuple'},o:"Ayu\nTrue\n(19, True)\n3"}],
  ['Gambarnya: nama itu panah, tuple itu kotak','Kotak yang isinya tuple lain gambarnya panah juga. <code>y[0][1]</code> dibaca dari kiri: ikutin panah <code>y</code>, masuk ke kotak nomor 0, terus ambil nomor 1. Gambar ini yang dipakai di kelas, namanya box-and-pointer.',
   {c:'y = ((1, 2), 5)\nprint(y[0])\nprint(y[0][1])\nprint(len(y))',l:[3],n:{2:'kotak di dalam',4:'isinya dua, bukan tiga'},o:'(1, 2)\n2\n2',b:{v:[['y',0]],h:[[1,'5'],['1','2']]}}],
  ['Isi kotak gak bisa diganti, panahnya bisa','Itu artinya immutable. Mau ganti satu isi? Bikin tuple baru dari potongan yang lama, terus arahin namanya ke situ. Teks juga sama aturannya.',
   {c:'x = (1, 2)\nx = (3,) + x[1:]\nprint(x)\nx[0] = 9',l:[2,4],n:{2:'kotak baru, boleh',4:'ngubah isi, gak boleh'},o:'(3, 2)',e:'TypeError'}],
  ['Tuple isi satu butuh koma','Yang bikin tuple itu komanya, bukan kurungnya. <code>(5)</code> cuma angka 5 yang dikasih kurung, kayak di matematika.',
   {c:'a = (5)\nb = (5,)\nprint(a)\nprint(b)\nprint((1, 2) + b)',l:[1,2],n:{1:'angka biasa',2:'tuple isi satu'},o:'5\n(5,)\n(1, 2, 5)'}],
  ['<code>+</code> nyambung isinya, koma ngebungkus kotaknya','<code>a + b</code> jadi satu tuple panjang. <code>(a, b)</code> jadi tuple isi dua, dan tiap isinya tuple. <code>in</code> cuma ngecek lapis paling luar, gak masuk ke kotak di dalam.',
   {c:'a = (1, 2)\nb = (3, 4)\nprint(a + b)\nt = (a, b)\nprint(t)\nprint(1 in t)\nprint(a in t)',l:[3,4],n:{3:'isinya empat',4:'isinya dua',6:'1 ada di lapis dalam'},o:'(1, 2, 3, 4)\n((1, 2), (3, 4))\nFalse\nTrue',b:{v:[['a',0],['b',1],['t',2]],h:[['1','2'],['3','4'],[0,1]]}}],
  ['Ngumpulin ke tuple: mulai dari <code>()</code>, tambah <code>(isi,)</code>','Polanya sama kayak ngumpulin jumlah. Wadahnya tuple kosong, tiap putaran disambung satu tuple isi satu. Kalau isinya sendiri sebuah tuple, tetap harus dibungkus lagi, biar gak lebur.',
   {c:'hasil = ()\nfor n in (3, 8, 5):\n    if n > 4:\n        hasil = hasil + (n,)\nprint(hasil)',l:[1,4],n:{1:'wadah kosong',4:'jangan lupa koma'},o:'(8, 5)'}],
  ['<code>==</code> ngecek isi, <code>is</code> ngecek kotak','Hampir selalu yang kamu butuh itu <code>==</code>. Catatan: Python asli kadang ngehemat, dua tuple yang ditulis sama persis dijadiin satu kotak, jadi <code>is</code> bisa jawab True. Di ujian, hemat itu dianggap gak ada, jadi jawabannya False. App ini ngikutin aturan ujian.',
   {c:'x = (1, 2)\ny = (1, 2)\nz = x\nprint(x == y)\nprint(x is y)\nprint(x is z)',l:[2,3],n:{2:'kotak baru',3:'panah baru, kotak lama'},o:'True\nFalse\nTrue',b:{v:[['x',0],['y',1],['z',0]],h:[['1','2'],['1','2']]}}]],
 quiz:{q:'Apa aja yang muncul?',code:'t = (1, (2, 3), 4)\nprint(len(t))\nprint(t[1][0])\nprint(3 in t)',r:1,opts:[
  ['4, lalu 2, lalu True',['Hitung isi lapis paling luar aja','(2, 3) itu satu isi, bukan dua'],''],
  ['3, lalu 2, lalu False',['(2, 3) dihitung satu isi','3 ada di kotak dalam, dan in cuma liat lapis luar'],''],
  ['3, lalu 2, lalu True',['Dua yang pertama udah bener','in ngecek isi t satu satu: 1, (2, 3), 4. Ada yang sama dengan 3?'],''],
  ['3, lalu 1, lalu False',['t[1] itu isi nomor 1, bukan yang pertama','Nomor mulai dari 0, jadi t[1] itu (2, 3)'],'']]},
 susun:[
  {out:'(2, 4)',lines:['def genap(t):','    hasil = ()','    for n in t:','        if n % 2 == 0:','            hasil = hasil + (n,)','    return hasil','print(genap((1, 2, 3, 4)))'],extra:['            hasil = hasil + (n)'],hints:['Pola ngumpulin: wadah kosong, ulangi, tambah, baru kirim balik','Dua potongan mirip, bedanya satu koma. Yang mana yang beneran tuple?']},
  {out:'(3, 7)',lines:['titik = (3, 4)','titik = (titik[0], 7)','print(titik)'],extra:['titik[1] = 7'],hints:['Isi nomor 1 mau diganti jadi 7, isi nomor 0 tetap','Isi tuple gak bisa diganti langsung. Bikin tuple baru, simpan ke nama yang sama']}],
 ubah:[
  {task:['Kode ini ngumpulin nama semua orang. Ubah jadi ngumpulin umurnya','Tiap orang itu tuple: nama dulu, baru umur'],code:'data = (("Ayu", 19), ("Raka", 21), ("Sari", 18))\nhasil = ()\nfor orang in data:\n    hasil = hasil + (orang[0],)\nprint(hasil)',sol:'data = (("Ayu", 19), ("Raka", 21), ("Sari", 18))\nhasil = ()\nfor orang in data:\n    hasil = hasil + (orang[1],)\nprint(hasil)',out:'(19, 21, 18)',must:['for'],
   hints:['Di putaran pertama, <code>orang</code> isinya apa?','<code>orang</code> itu <code>("Ayu", 19)</code>. Nama ada di nomor 0','Umur ada di nomor sebelahnya. Komanya jangan ikut kehapus']},
  {task:['Ganti isi pertama <code>x</code> jadi 9, pakai slicing','Jangan nulis ulang 2 dan 3. Ambil dari x yang lama'],code:'x = (1, 2, 3)\nprint(x)',sol:'x = (1, 2, 3)\nx = (9,) + x[1:]\nprint(x)',out:'(9, 2, 3)',must:['slice'],
   hints:['Isi tuple bisa diganti langsung gak?','Tambah satu baris sebelum <code>print</code>: tuple baru yang disimpan ke <code>x</code>','Contoh buat teks: <code>s = "b" + s[1:]</code>. Di tuple, yang di depan juga harus tuple']}],
 benerin:[
  {task:['<code>besar(t, batas)</code> ngumpulin semua angka yang lebih dari batas','Sekarang malah error di tengah jalan'],code:'def besar(t, batas):\n    hasil = ()\n    for n in t:\n        if n > batas:\n            hasil = hasil + (n)\n    return hasil\n\nprint(besar((4, 9, 7), 5))',sol:'def besar(t, batas):\n    hasil = ()\n    for n in t:\n        if n > batas:\n            hasil = hasil + (n,)\n    return hasil\n\nprint(besar((4, 9, 7), 5))',out:'(9, 7)',calls:{'besar((1, 2), 5)':'()','besar((8, 1, 6), 0)':'(8, 1, 6)'},
   hints:['<code>(n)</code> itu tuple atau angka?','Di baris 5, tuple disambung sama angka biasa','Yang bikin tuple itu koma: <code>(5,)</code>']},
  {task:['<code>pasangan(3)</code> harusnya ((1, 1), (2, 4), (3, 9)), tapi keluarnya (1, 1, 2, 4, 3, 9)','Tiap pasangan harus tetap jadi kotak sendiri'],code:'def pasangan(n):\n    hasil = ()\n    for i in range(1, n + 1):\n        hasil = hasil + (i, i * i)\n    return hasil\n\nprint(pasangan(3))',sol:'def pasangan(n):\n    hasil = ()\n    for i in range(1, n + 1):\n        hasil = hasil + ((i, i * i),)\n    return hasil\n\nprint(pasangan(3))',out:'((1, 1), (2, 4), (3, 9))',calls:{'pasangan(1)':'((1, 1),)','pasangan(0)':'()'},must:['for'],
   hints:['<code>+</code> nyambung isi, atau ngebungkus kotak?','<code>(i, i * i)</code> disambung, jadi dua isinya lebur ke <code>hasil</code>','Yang mau ditambah itu satu isi, dan isinya kebetulan tuple. Bungkus sekali lagi, jangan lupa koma']}],
 bikin:[
  {task:['Tulis fungsi <code>balik(t)</code> yang ngasih balik tuple dengan urutan kebalik','balik((1, 2, 3)) itu (3, 2, 1). Isinya boleh apa aja, termasuk tuple lain'],code:'',sol:'def balik(t):\n    hasil = ()\n    for x in t:\n        hasil = (x,) + hasil\n    return hasil',calls:{'balik((1, 2, 3))':'(3, 2, 1)','balik(())':'()','balik((5,))':'(5,)','balik(((1, 2), 3))':'(3, (1, 2))'},
   hints:['Ini mirip balik teks di Unit 13. Wadah kosongnya tuple itu apa?','Isi yang baru ditempel di depan atau di belakang?','Di teks: <code>hasil = ch + hasil</code>. Di tuple, <code>ch</code>-nya dibungkus dulu pakai koma']},
  {task:['Tulis fungsi <code>ganti(t, i, baru)</code> yang ngasih balik tuple baru, isi nomor i diganti jadi baru','ganti((1, 2, 3), 1, 9) itu (1, 9, 3). Nomornya selalu ada di tuple'],code:'',sol:'def ganti(t, i, baru):\n    return t[:i] + (baru,) + t[i + 1:]',calls:{'ganti((1, 2, 3), 1, 9)':'(1, 9, 3)','ganti((1, 2, 3), 0, 9)':'(9, 2, 3)','ganti((1, 2, 3), 2, 9)':'(1, 2, 9)','ganti((4, 4, 4), 1, 7)':'(4, 7, 4)','ganti((7,), 0, (1, 2))':'((1, 2),)'},
   hints:['Hasilnya tiga bagian: sebelum nomor i, isi baru, sesudah nomor i','Bagian pertama <code>t[:i]</code>. Bagian terakhir mulai dari nomor berapa?','Disambung pakai <code>+</code>, jadi ketiganya harus tuple. Isi barunya dibungkus dulu']},
  {task:['Tulis fungsi <code>cari(data, nama)</code> yang ngasih balik nilai punya nama itu','data isinya pasangan nama dan nilai, misalnya (("Ayu", 80), ("Raka", 65)). Kalau namanya gak ada, kirim -1'],code:'',sol:'def cari(data, nama):\n    for orang in data:\n        if orang[0] == nama:\n            return orang[1]\n    return -1',calls:{'cari((("Ayu", 80), ("Raka", 65)), "Ayu")':'80','cari((("Ayu", 80), ("Raka", 65)), "Raka")':'65','cari((("Ayu", 80), ("Raka", 65)), "Sari")':'-1','cari((), "Ayu")':'-1'},
   hints:['Tiap putaran, kamu megang satu pasangan. Nama di nomor berapa?','Ketemu satu langsung <code>return</code>. Kapan boleh bilang gak ada?','-1 baru dikirim habis semua dicek, jadi <code>return -1</code> sejajar sama <code>for</code>']}],
 kertas:[
  {code:'a = (1, 2)\nb = a\na = a + (3,)\nprint(b)\nprint(a is b)\nprint(a[:2] == b)\nprint(len((a, b)))',hints:['Gambar dulu kotak dan panahnya. Habis baris 3 ada berapa kotak?','Baris 3 bikin kotak baru dan mindahin panah <code>a</code>. Panah <code>b</code> gak ikut pindah','<code>(a, b)</code> itu ngebungkus, bukan nyambung. Isinya ada berapa?']},
  {code:'t = (4, (5, 6), "7")\nprint(t[1:2])\nprint(t[1][1])\nprint(5 in t)\nprint(t[5:])\nprint(t[3])',hints:['Slicing selalu ngasih tuple, walaupun isinya cuma satu. Nulisnya pakai koma','<code>in</code> cuma liat lapis paling luar','Slicing yang kelewatan gak error, cuma kosong. Ambil satu isi yang kelewatan beda ceritanya']}]},

{n:20,title:'Abstraction',phase:'Phase D: Problems',
 ver:[
  {label:'(nama, umur)',code:'def orang(nama, umur):\n    return (nama, umur)\n\ndef ambil_umur(p):\n    return p[-1]\n\nayu = orang("Ayu", 19)\nprint(ambil_umur(ayu))\nprint(ayu[1])',notes:[
   ['Python kenalan sama <code>orang</code>','Kerjaannya bikin data satu orang. Fungsi kayak gini namanya constructor'],
   ['Python kenalan sama <code>ambil_umur</code>','Kerjaannya ngambil satu bagian dari data itu. Namanya selector'],
   ['<code>orang("Ayu", 19)</code> dipanggil','Dua nilai masuk'],
   ['Dua nilai itu dibungkus jadi tuple','Cuma fungsi ini yang mutusin susunannya'],
   ['<code>ayu</code> nunjuk ke kotaknya','Isinya nama dulu, baru umur'],
   ['<code>ambil_umur(ayu)</code> dipanggil','Kotaknya dikirim lewat <code>p</code>. Kotaknya tetap satu'],
   ['19 dikirim balik','Selector ini tau umur ada di paling belakang'],
   ['Nulis 19','Yang manggil gak perlu tau umur disimpan di mana'],
   ['Nulis 19 juga','Langsung ngintip nomor 1. Hasilnya sama, tapi cuma kebetulan susunannya begini']]},
  {label:'(nama, "SG", umur)',code:'def orang(nama, umur):\n    return (nama, "SG", umur)\n\ndef ambil_umur(p):\n    return p[-1]\n\nayu = orang("Ayu", 19)\nprint(ambil_umur(ayu))\nprint(ayu[1])',ask:['Cara nyimpennya ganti. Baris mana yang masih bener?','Sekarang negaranya ikut disimpan di tengah. Baris 8 dan 9 gak diubah'],notes:[
   ['Constructor-nya yang diubah','Sekarang isinya tiga'],
   ['Selector-nya sama persis','Paling belakang masih umur'],
   ['<code>orang("Ayu", 19)</code> dipanggil','Cara manggilnya gak berubah'],
   ['Kotaknya sekarang isi tiga','<code>"SG"</code> nyempil di nomor 1'],
   ['<code>ayu</code> nunjuk ke kotak itu','Umur pindah ke nomor 2'],
   ['<code>ambil_umur(ayu)</code> dipanggil','Sama kayak tadi'],
   ['Tetap 19 yang dikirim','Selector tau tempatnya'],
   ['Masih bener','Yang lewat selector selamat'],
   ['Rusak, jadi SG','Gak ada error sama sekali. Ini bahayanya ngintip langsung: salahnya diem-diem']]}],
 sw:{l:2,btn:['Ganti isi kotaknya','Balikin isinya'],pre:['    return (nama, ','    return (nama, '],old:'umur',nw:'"SG", umur',post:[')',')']},
 ask:{q:'Apa yang muncul?',r:0,opts:[
  ['19, lalu 19',['Paling belakang itu umur','Nomor 1 juga umur, soalnya isinya cuma dua'],''],
  ['19, lalu Ayu',['Yang pertama udah bener','Nomor mulai dari 0. Jadi nomor 1 itu yang mana?'],'Nomor mulai dari 0. ayu[0] itu "Ayu", ayu[1] itu 19.'],
  ['Ayu, lalu 19',['Yang kedua udah bener','p[-1] itu isi yang paling depan atau paling belakang?'],'p[-1] ngambil dari belakang, jadi yang keluar umur, bukan nama.'],
  ['Error',['ayu itu tuple, boleh diambil isinya pakai nomor','orang itu nama fungsi biasa'],'Gak ada yang salah tulis. orang ngasih balik tuple, jadi ayu boleh dikirim ke fungsi lain atau diambil isinya.']]},
 points:[
  ['ADT itu data plus fungsi buat ngurusnya','Singkatan dari abstract data type. Ada dua jenis fungsi yang wajib: <strong>constructor</strong> buat bikin datanya, <strong>selector</strong> buat ngambil bagiannya. Habis itu, kamu mikirnya "orang", bukan "tuple yang nomor 1-nya umur".',
   {c:'def orang(nama, umur):\n    return (nama, umur)\ndef ambil_nama(p):\n    return p[0]\ndef ambil_umur(p):\n    return p[1]\n\nayu = orang("Ayu", 19)\nprint(ambil_nama(ayu), ambil_umur(ayu))',l:[1,3,5],n:{1:'constructor',3:'selector',5:'selector'},o:'Ayu 19',b:{v:[['ayu',0]],h:[["'Ayu'",'19']]}}],
  ['Selain constructor dan selector, gak boleh ada <code>[ ]</code>','Batas ini namanya abstraction barrier. Fungsi di atasnya cuma boleh pakai fungsi yang udah disediain, gak boleh tau isinya disusun gimana. Di ujian, ngelanggar ini kena potong nilai, walaupun hasilnya bener.',
   {c:'def orang(nama, umur):\n    return (nama, umur)\ndef ambil_umur(p):\n    return p[1]\n\ndef lebih_tua(a, b):\n    return ambil_umur(a) > ambil_umur(b)\n\nprint(lebih_tua(orang("Ayu", 19), orang("Raka", 21)))',l:[4,7],n:{4:'boleh, ini selector',7:'gak ada [ ]'},o:'False'}],
  ['Untungnya kerasa waktu cara nyimpennya ganti','Susunannya dibalik jadi umur dulu. Yang ikut diubah cuma constructor dan selector. <code>lebih_tua</code> gak disentuh sama sekali, dan tetap jalan.',
   {c:'def orang(nama, umur):\n    return (umur, nama)\ndef ambil_umur(p):\n    return p[0]\n\ndef lebih_tua(a, b):\n    return ambil_umur(a) > ambil_umur(b)\n\nprint(lebih_tua(orang("Ayu", 19), orang("Raka", 21)))',l:[2,4],n:{2:'diubah',4:'ikut diubah',7:'tetap'},o:'False'}],
  ['Mau ngasih balik data baru? Lewat constructor lagi','Nulis <code>return (ambil_nama(p), ambil_umur(p) + 1)</code> juga ngelanggar, soalnya itu nebak susunannya. Tuple gak bisa diubah, jadi "ulang tahun" artinya bikin orang baru. Yang lama gak berubah.',
   {c:'def orang(nama, umur):\n    return (nama, umur)\ndef ambil_nama(p):\n    return p[0]\ndef ambil_umur(p):\n    return p[1]\n\ndef ulang_tahun(p):\n    return orang(ambil_nama(p), ambil_umur(p) + 1)\n\nayu = orang("Ayu", 19)\nbaru = ulang_tahun(ayu)\nprint(ambil_umur(ayu), ambil_umur(baru))',l:[9],n:{9:'constructor lagi'},o:'19 20',b:{v:[['ayu',0],['baru',1]],h:[["'Ayu'",'19'],["'Ayu'",'20']]}}],
  ['ADT boleh ditumpuk di atas ADT lain','Garis dibikin dari dua titik. <code>awal(g)</code> ngasih titik, jadi bagiannya diambil lewat selector titik: <code>ambil_x(awal(g))</code>. Tiap lapis cuma ngomong sama lapis tepat di bawahnya.',
   {c:'def titik(x, y):\n    return (x, y)\ndef ambil_x(p):\n    return p[0]\ndef garis(a, b):\n    return (a, b)\ndef awal(g):\n    return g[0]\ndef akhir(g):\n    return g[1]\n\ng = garis(titik(1, 4), titik(6, 4))\nprint(ambil_x(akhir(g)) - ambil_x(awal(g)))',l:[13],n:{13:'dari dalam ke luar'},o:'5',b:{v:[['g',0]],h:[[1,2],['1','4'],['6','4']]}}],
  ['Dua jenis lagi: predicate dan printer','<strong>Predicate</strong> ngejawab True atau False, misalnya <code>sama(p, q)</code>. <strong>Printer</strong> nampilin datanya biar enak dibaca. Di pecahan, 1/2 dan 2/4 itu sama nilainya walaupun isi kotaknya beda, jadi <code>==</code> gak cukup.',
   {c:'def pecahan(a, b):\n    return (a, b)\ndef atas(p):\n    return p[0]\ndef bawah(p):\n    return p[1]\n\ndef sama(p, q):\n    return atas(p) * bawah(q) == atas(q) * bawah(p)\n\np = pecahan(1, 2)\nq = pecahan(2, 4)\nprint(p == q)\nprint(sama(p, q))',l:[9],n:{9:'predicate',13:'isinya beda',14:'nilainya sama'},o:'False\nTrue'}]],
 quiz:{q:'Apa output-nya?',code:'def pecahan(a, b):\n    return (b, a)\n\ndef atas(p):\n    return p[1]\n\np = pecahan(3, 4)\nprint(atas(p))\nprint(p[0])',r:3,opts:[
  ['4, lalu 3',['Liat baris 2, urutannya gimana?','Selector-nya udah nyesuaiin sama susunan itu'],''],
  ['3, lalu 3',['Yang pertama udah bener','p[0] ngintip langsung. Yang disimpan di depan itu a atau b?'],''],
  ['4, lalu 4',['Yang kedua udah bener','atas ngambil nomor 1. Di (b, a), nomor 1 itu siapa?'],''],
  ['3, lalu 4',['Lewat selector dapet angka yang bener','Ngintip langsung malah dapet penyebutnya'],'']]},
 susun:[
  {out:'7',lines:['def titik(x, y):','    return (x, y)','def ambil_y(p):','    return p[1]','print(ambil_y(titik(3, 7)))'],extra:['    return p[0]'],hints:['Constructor dulu, selector, baru dipakai','Yang dicari <code>y</code>. Di susunan <code>(x, y)</code>, itu nomor berapa?']},
  {out:'13',lines:['def titik(x, y):','    return (x, y)','def ambil_x(p):','    return p[0]','def geser(p, n):','    return ambil_x(p) + n','print(geser(titik(3, 4), 10))'],extra:['    return p + n'],hints:['Constructor, selector, baru fungsi yang makai dua duanya','<code>p</code> itu titik, bukan angka. Ambil dulu bagiannya lewat selector']}],
 ubah:[
  {task:['Ganti cara nyimpen buku: harga dulu, baru judul','Fungsi mana aja yang harus ikut diubah? Baris 10 sampai 12 gak usah disentuh'],code:"def buku(judul, harga):\n    return (judul, harga)\n\ndef ambil_judul(b):\n    return b[0]\n\ndef ambil_harga(b):\n    return b[1]\n\nb = buku(\"Kancil\", 30)\nprint(ambil_judul(b), ambil_harga(b))\nprint(b)",sol:"def buku(judul, harga):\n    return (harga, judul)\n\ndef ambil_judul(b):\n    return b[1]\n\ndef ambil_harga(b):\n    return b[0]\n\nb = buku(\"Kancil\", 30)\nprint(ambil_judul(b), ambil_harga(b))\nprint(b)",out:"Kancil 30\n(30, 'Kancil')",calls:{"ambil_judul(buku('A', 5))":"'A'","ambil_harga(buku('A', 5))":'5',"buku('A', 5)":"(5, 'A')"},
   hints:['Siapa yang mutusin susunan isinya?','Ubah baris 2 dulu. Kalau cuma itu, selector-nya masih nunjuk ke tempat yang bener gak?','Judul sekarang ada di nomor 1, harga di nomor 0']},
  {task:['<code>lebih_mahal</code> udah bener hasilnya, tapi ngintip isi kotaknya. Ubah biar lewat selector','Kode ini bakal dicoba juga dengan cara nyimpen yang beda'],code:'def buku(judul, harga):\n    return (judul, harga)\n\ndef ambil_judul(b):\n    return b[0]\n\ndef ambil_harga(b):\n    return b[1]\n\ndef lebih_mahal(a, b):\n    if a[1] > b[1]:\n        return a[0]\n    return b[0]\n\nprint(lebih_mahal(buku("Kancil", 30), buku("Timun", 45)))',sol:'def buku(judul, harga):\n    return (judul, harga)\n\ndef ambil_judul(b):\n    return b[0]\n\ndef ambil_harga(b):\n    return b[1]\n\ndef lebih_mahal(a, b):\n    if ambil_harga(a) > ambil_harga(b):\n        return ambil_judul(a)\n    return ambil_judul(b)\n\nprint(lebih_mahal(buku("Kancil", 30), buku("Timun", 45)))',out:'Timun',calls:{'lebih_mahal(buku("A", 9), buku("B", 5))':"'A'",'lebih_mahal(buku("A", 1), buku("B", 5))':"'B'"},adt:['lebih_mahal'],tukar:'def buku(judul, harga):\n    return (harga, "stok", judul)\ndef ambil_judul(b):\n    return b[2]\ndef ambil_harga(b):\n    return b[0]',
   hints:['Ada berapa <code>[ ]</code> di dalam <code>lebih_mahal</code>?','<code>a[1]</code> itu harga. Fungsi apa yang udah ada buat ngambil harga?','<code>a[0]</code> dan <code>b[0]</code> itu judul. Ganti juga, jangan cuma harganya']}],
 benerin:[
  {task:['Habis ulang tahun, umur Ayu harusnya 20. Tapi keluarnya malah nama','Gak ada error. Cek siapa yang bikin data barunya'],code:'def orang(nama, umur):\n    return (umur, nama)\n\ndef ambil_nama(p):\n    return p[1]\n\ndef ambil_umur(p):\n    return p[0]\n\ndef ulang_tahun(p):\n    return (ambil_nama(p), ambil_umur(p) + 1)\n\nayu = ulang_tahun(orang("Ayu", 19))\nprint(ambil_umur(ayu))',sol:'def orang(nama, umur):\n    return (umur, nama)\n\ndef ambil_nama(p):\n    return p[1]\n\ndef ambil_umur(p):\n    return p[0]\n\ndef ulang_tahun(p):\n    return orang(ambil_nama(p), ambil_umur(p) + 1)\n\nayu = ulang_tahun(orang("Ayu", 19))\nprint(ambil_umur(ayu))',out:'20',calls:{'ambil_umur(ulang_tahun(orang("Raka", 7)))':'8','ambil_nama(ulang_tahun(orang("Raka", 7)))':"'Raka'"},adt:['ulang_tahun'],tukar:'def orang(nama, umur):\n    return (nama, 0, umur)\ndef ambil_nama(p):\n    return p[0]\ndef ambil_umur(p):\n    return p[2]',no:['20'],
   hints:['Susunan aslinya nama dulu atau umur dulu?','Baris 11 bikin tuple sendiri, dan susunannya beda sama yang di baris 2','Jangan nebak susunannya. Suruh <code>orang</code> yang bikin']},
  {task:['<code>panjang(g)</code> harusnya 5, tapi malah error','Garis dibikin dari titik. Cek <code>awal(g)</code> itu ngasih apa'],code:'def titik(x, y):\n    return (x, y)\n\ndef ambil_x(p):\n    return p[0]\n\ndef garis(a, b):\n    return (a, b)\n\ndef awal(g):\n    return g[0]\n\ndef akhir(g):\n    return g[1]\n\ndef panjang(g):\n    return akhir(g) - awal(g)\n\nprint(panjang(garis(titik(1, 4), titik(6, 4))))',sol:'def titik(x, y):\n    return (x, y)\n\ndef ambil_x(p):\n    return p[0]\n\ndef garis(a, b):\n    return (a, b)\n\ndef awal(g):\n    return g[0]\n\ndef akhir(g):\n    return g[1]\n\ndef panjang(g):\n    return ambil_x(akhir(g)) - ambil_x(awal(g))\n\nprint(panjang(garis(titik(1, 4), titik(6, 4))))',out:'5',calls:{'panjang(garis(titik(0, 0), titik(9, 0)))':'9','panjang(garis(titik(2, 1), titik(3, 1)))':'1'},adt:['panjang'],tukar:'def titik(x, y):\n    return (y, x)\ndef ambil_x(p):\n    return p[1]\ndef garis(a, b):\n    return (b, a)\ndef awal(g):\n    return g[1]\ndef akhir(g):\n    return g[0]',no:['5'],
   hints:['<code>awal(g)</code> itu angka atau titik?','Dua titik gak bisa dikurangin. Yang bisa dikurangin itu x-nya','Bungkus lagi pakai selector titik: <code>ambil_x(...)</code>, di dua duanya']}],
 bikin:[
  {task:['Bikin ADT pecahan: <code>pecahan(a, b)</code>, <code>atas(p)</code>, <code>bawah(p)</code>, terus <code>kali(p, q)</code>','kali ngasih balik pecahan baru: atas kali atas, bawah kali bawah. Isinya mau disusun gimana, terserah kamu. kali gak boleh pakai [ ]'],code:'',sol:'def pecahan(a, b):\n    return (a, b)\n\ndef atas(p):\n    return p[0]\n\ndef bawah(p):\n    return p[1]\n\ndef kali(p, q):\n    return pecahan(atas(p) * atas(q), bawah(p) * bawah(q))',calls:{'atas(pecahan(3, 7))':'3','bawah(pecahan(3, 7))':'7','atas(kali(pecahan(2, 3), pecahan(4, 5)))':'8','bawah(kali(pecahan(2, 3), pecahan(4, 5)))':'15'},adt:['kali'],tukar:'def pecahan(a, b):\n    return (b, "per", a)\ndef atas(p):\n    return p[2]\ndef bawah(p):\n    return p[0]',
   hints:['Mulai dari constructor: dua nilai masuk, satu tuple keluar','Selector ngikutin susunan yang kamu pilih. Habis itu <code>kali</code> gak boleh tau susunannya','<code>kali</code> cukup satu baris: <code>return pecahan(..., ...)</code>, isinya dihitung lewat <code>atas</code> dan <code>bawah</code>']},
  {task:['Bikin ADT barang: <code>barang(nama, stok)</code>, <code>ambil_nama(b)</code>, <code>ambil_stok(b)</code>, terus <code>jual(b, n)</code>','jual ngasih balik barang baru yang stoknya berkurang n. Kalau stoknya kurang dari n, kirim balik barang yang sama. jual gak boleh pakai [ ]'],code:'',sol:'def barang(nama, stok):\n    return (nama, stok)\n\ndef ambil_nama(b):\n    return b[0]\n\ndef ambil_stok(b):\n    return b[1]\n\ndef jual(b, n):\n    if ambil_stok(b) < n:\n        return b\n    return barang(ambil_nama(b), ambil_stok(b) - n)',calls:{'ambil_nama(barang("teh", 5))':"'teh'",'ambil_stok(barang("teh", 5))':'5','ambil_stok(jual(barang("teh", 5), 2))':'3','ambil_nama(jual(barang("teh", 5), 2))':"'teh'",'ambil_stok(jual(barang("teh", 5), 5))':'0','ambil_stok(jual(barang("teh", 5), 6))':'5'},adt:['jual'],tukar:'def barang(nama, stok):\n    return (stok, nama)\ndef ambil_nama(b):\n    return b[1]\ndef ambil_stok(b):\n    return b[0]',
   hints:['Kerjain constructor dan dua selector dulu, baru <code>jual</code>','Di <code>jual</code>, cek dulu stoknya cukup atau enggak','Stoknya gak bisa diubah langsung. Bikin barang baru: namanya dari selector, stoknya dikurangin']},
  {task:['ADT barangnya udah ada. Tulis <code>habis(toko)</code> yang ngasih balik tuple nama barang yang stoknya 0','toko itu tuple isi barang. habis gak boleh pakai [ ]'],code:'def barang(nama, stok):\n    return (nama, stok)\n\ndef ambil_nama(b):\n    return b[0]\n\ndef ambil_stok(b):\n    return b[1]\n',sol:'def barang(nama, stok):\n    return (nama, stok)\n\ndef ambil_nama(b):\n    return b[0]\n\ndef ambil_stok(b):\n    return b[1]\n\ndef habis(toko):\n    hasil = ()\n    for b in toko:\n        if ambil_stok(b) == 0:\n            hasil = hasil + (ambil_nama(b),)\n    return hasil',calls:{'habis((barang("teh", 0), barang("kopi", 4), barang("roti", 0)))':"('teh', 'roti')",'habis((barang("kopi", 4),))':'()','habis(())':'()'},adt:['habis'],tukar:'def barang(nama, stok):\n    return (stok, nama)\ndef ambil_nama(b):\n    return b[1]\ndef ambil_stok(b):\n    return b[0]',
   hints:['Ini pola ngumpulin ke tuple dari Unit 19. Wadahnya mulai dari apa?','Tiap putaran kamu megang satu barang. Cek stoknya lewat selector','Yang dikumpulin itu namanya, bukan barangnya. Bungkus dulu: <code>(..., )</code>']}],
 kertas:[
  {code:'def titik(x, y):\n    return (y, x)\n\ndef ambil_x(p):\n    return p[1]\n\ndef ambil_y(p):\n    return p[0]\n\na = titik(2, 5)\nprint(ambil_x(a))\nprint(a)\nb = titik(ambil_y(a), ambil_x(a) + 1)\nprint(ambil_x(b), ambil_y(b))\nprint(a == b)',hints:['Constructor-nya nyimpen kebalik: y dulu, baru x','<code>print(a)</code> nampilin isi kotaknya apa adanya, bukan lewat selector','Buat <code>b</code>, hitung dulu dua nilai yang dikirim ke <code>titik</code>, baru dibalik susunannya']},
  {code:'def tambah(k, nama, n):\n    return k + ((nama, n),)\n\ndef total(k):\n    t = 0\n    for b in k:\n        t = t + b[1]\n    return t\n\nk = ()\ntambah(k, "teh", 2)\nprint(len(k))\nk = tambah(k, "kopi", 3)\nk = tambah(k, "roti", 4)\nprint(total(k))\nprint(k[0])\nprint(k[1][0][0])',hints:['<code>tambah</code> ngasih balik tuple baru. Di baris 11, hasilnya disimpan gak?','Waktu tuple di-print, teks di dalamnya tetap pakai kutip satu','<code>k[1][0][0]</code> dibaca dari kiri: isi nomor 1, terus namanya, terus huruf pertamanya']}]}
];
