/* Patterns: pola kode yang kepakai terus. Satu pola kebuka kalau unitnya udah beres. Tiap kode dijalanin di cek-otomatis.
   n unit, name, when kapan dipakai, code, o output */
export const POLA=[
 {n:11,name:'Ngumpulin jumlah',when:'Total dari banyak angka. Wadah mulai dari 0',code:'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)',o:'10'},
 {n:11,name:'Ngumpulin hasil kali',when:'Faktorial, pangkat. Wadah mulai dari 1',code:'hasil = 1\nfor i in range(1, 5):\n    hasil = hasil * i\nprint(hasil)',o:'24'},
 {n:11,name:'Hitung yang cocok',when:'Ada berapa yang memenuhi syarat',code:'ada = 0\nfor i in range(1, 11):\n    if i % 3 == 0:\n        ada = ada + 1\nprint(ada)',o:'3'},
 {n:12,name:'Cari yang pertama',when:'Ketemu satu, langsung berhenti',code:'for i in range(20, 40):\n    if i % 7 == 0:\n        print(i)\n        break',o:'21'},
 {n:12,name:'Bongkar digit',when:'Ngolah angka satu digit satu digit, dari belakang',code:'n = 472\nwhile n > 0:\n    print(n % 10)\n    n = n // 10',o:'2\n7\n4'},
 {n:13,name:'Saring huruf',when:'Bikin teks baru dari huruf yang dipilih',code:'hasil = ""\nfor ch in "pepaya":\n    if ch != "p":\n        hasil = hasil + ch\nprint(hasil)',o:'eaya'},
 {n:13,name:'Balik teks',when:'Huruf baru ditempel di kiri. Jalan pintasnya kata[::-1]',code:'hasil = ""\nfor ch in "kopi":\n    hasil = ch + hasil\nprint(hasil)',o:'ipok'},
 {n:14,name:'Rekursi angka',when:'Base case dulu, terus n yang lebih kecil',code:'def jumlah(n):\n    if n == 0:\n        return 0\n    return n + jumlah(n - 1)\nprint(jumlah(4))',o:'10'},
 {n:14,name:'Rekursi teks',when:'Urus huruf pertama, sisanya s[1:]',code:'def balik(s):\n    if s == "":\n        return ""\n    return balik(s[1:]) + s[0]\nprint(balik("kopi"))',o:'ipok'},
 {n:16,name:'Tambahan yang berubah',when:'Selisihnya ikut nomor langkah. Cari rumusnya dari tabel',code:'total = 0\nfor k in range(1, 4):\n    total = total + 2 * k + 3\nprint(total)',o:'21'},
 {n:17,name:'Baris dan kolom',when:'Kosongin, isi satu baris, baru print',code:'for i in range(2):\n    baris = ""\n    for j in range(4):\n        baris = baris + "*"\n    print(baris)',o:'****\n****'},
 {n:17,name:'Segitiga',when:'Batas loop dalam ikut i',code:'for i in range(3):\n    baris = ""\n    for j in range(i + 1):\n        baris = baris + "*"\n    print(baris)',o:'*\n**\n***'},
 {n:18,name:'Cek semuanya',when:'Satu yang gagal langsung False. True baru di akhir',code:'def prima(n):\n    for i in range(2, n):\n        if n % i == 0:\n            return False\n    return True\nprint(prima(7))',o:'True'},
 {n:18,name:'Pakai helper',when:'Satu fungsi satu kerjaan, hasilnya dikirim balik',code:'def kuadrat(n):\n    return n * n\ntotal = 0\nfor i in range(1, 4):\n    total = total + kuadrat(i)\nprint(total)',o:'14'},
 {n:19,name:'Ngumpulin ke tuple',when:'Saring atau ubah isi tuple. Jangan lupa koma',code:'hasil = ()\nfor n in (3, 8, 5):\n    if n > 4:\n        hasil = hasil + (n,)\nprint(hasil)',o:'(8, 5)'},
 {n:19,name:'Ganti satu isi',when:'Tuple gak bisa diubah, jadi bikin yang baru',code:'t = (1, 2, 3)\ni = 1\nt = t[:i] + (9,) + t[i + 1:]\nprint(t)',o:'(1, 9, 3)'},
 {n:20,name:'ADT',when:'Constructor bikin, selector ngambil. Yang lain dilarang pakai [ ]',code:'def titik(x, y):\n    return (x, y)\ndef ambil_x(p):\n    return p[0]\ndef geser(p, n):\n    return ambil_x(p) + n\nprint(geser(titik(3, 4), 10))',o:'13'},
 {n:21,name:'Saring lalu olah',when:'filter milih, map ngolah. Syarat soal nilai asli, jadi saring dulu',code:'t = (1, 2, 3, 4)\na = filter(lambda n: n > 2, t)\nb = map(lambda n: n * n, a)\nprint(tuple(b))',o:'(9, 16)'},
 {n:22,name:'Ngumpulin ke list',when:'append ngubah langsung. Jangan tulis hasil = hasil.append(...)',code:'hasil = []\nfor n in (3, 8, 5):\n    if n > 4:\n        hasil.append(n)\nprint(hasil)',o:'[8, 5]'},
 {n:23,name:'Ubah list asli',when:'Lewat nomornya. Mau yang asli aman? Salin dulu pakai l.copy()',code:'def naikin(l, n):\n    for i in range(len(l)):\n        l[i] = l[i] + n\na = [1, 5]\nnaikin(a, 10)\nprint(a)',o:'[11, 15]'}];
export const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
/* lembar cetak: satu halaman A4, hitam putih */
export const sheet=L=>`<h1>CS1010S: pola kode</h1><div>${L.map(p=>`<section><h2>${p.name}</h2><p>${esc(p.when)}</p><pre>${esc(p.code)}</pre></section>`).join('')}</div>`;
