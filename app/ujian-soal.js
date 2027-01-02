/* Soal simulasi. Semuanya dibuat baru, bentuknya niru PE1 dan Midterm. Teks soal sengaja Inggris, kayak ujiannya.
   Semua kunci, contoh, dan jawaban salah dijalanin di cek-otomatis/ujian.test.mjs.
   paper: id, kind, name, menit, atas = soal terakhir yang harus udah beres, parts.
   part:  id, m nilai, u unit buat diulang, q teks soal (baris = paragraf), k jenis:
     code    nulis kode. start isi awal, pre fungsi dari soal sebelumnya, calls/says/rec/loop/pakai kayak di check.js, ex contoh yang keliatan, sol kunci
     trace   tulis output dari code
     reason  cari input. items [[output, butuh berapa angka]], from, to, fn. angka yang bener dihitung dari code
     fix     cari dan benerin baris yang salah. code, sol, calls */
export const PAPERS=[
{id:'pe1-1',kind:'PE1',name:'PE1, paper 1',menit:60,atas:18,title:'Lockers',parts:[
 {id:'1A',m:2,u:[12,18],k:'code',debug:true,
  q:['The function <code>digit_sum(n)</code> should return the sum of all digits of a non-negative integer <code>n</code>. The code below runs, but it returns wrong answers.','Find the errors and fix them. Do not rewrite the function from scratch.'],
  start:'def digit_sum(n):\n    total = 0\n    while n > 10:\n        total = n % 10\n        n = n // 10\n    return total\n',
  sol:'def digit_sum(n):\n    total = 0\n    while n > 0:\n        total = total + n % 10\n        n = n // 10\n    return total',
  ex:['digit_sum(472)','digit_sum(5)'],calls:{'digit_sum(472)':'13','digit_sum(5)':'5','digit_sum(0)':'0','digit_sum(10)':'1','digit_sum(100)':'1','digit_sum(99999)':'45','digit_sum(4021)':'7','digit_sum(80)':'8'}},
 {id:'1B',m:3,u:[14],k:'code',
  q:['Take a number, replace it with its digit sum, and repeat until only one digit is left. Each replacement is one <strong>round</strong>. For example 38 → 11 → 2 takes 2 rounds.','Write a <strong>recursive</strong> function <code>rounds(n)</code> that returns how many rounds <code>n</code> needs. A solution that uses a loop inside <code>rounds</code> scores 0 marks.','A correct <code>digit_sum(n)</code> is already provided. You can call it.'],
  pre:'def digit_sum(n):\n    total = 0\n    while n > 0:\n        total = total + n % 10\n        n = n // 10\n    return total\n',start:'',
  sol:'def rounds(n):\n    if n < 10:\n        return 0\n    return 1 + rounds(digit_sum(n))',rec:['rounds'],
  ex:['rounds(38)','rounds(7)','rounds(199)'],calls:{'rounds(38)':'2','rounds(7)':'0','rounds(199)':'3','rounds(0)':'0','rounds(9)':'0','rounds(10)':'1','rounds(999)':'2','rounds(12345)':'2'}},
 {id:'2A',m:2,u:[10,12],k:'code',
  q:['A locker code is <strong>safe</strong> if no two neighbouring digits are equal. 1231 is safe, because the two 1s are not next to each other. 1224 is not safe.','Write a function <code>is_safe(n)</code> that returns <code>True</code> if the code <code>n</code> is safe, and <code>False</code> otherwise. A one-digit code is always safe.'],start:'',
  sol:'def is_safe(n):\n    while n >= 10:\n        if n % 10 == n // 10 % 10:\n            return False\n        n = n // 10\n    return True',
  ex:['is_safe(1231)','is_safe(1224)','is_safe(5)'],calls:{'is_safe(1231)':'True','is_safe(1224)':'False','is_safe(5)':'True','is_safe(1123)':'False','is_safe(4566)':'False','is_safe(1010)':'True','is_safe(100)':'False','is_safe(987654)':'True'}},
 {id:'2B',m:3,u:[11,18],k:'code',
  q:['Write a function <code>count_codes(low, high, r)</code> that returns how many codes from <code>low</code> to <code>high</code> (<strong>both inclusive</strong>) are safe <strong>and</strong> need exactly <code>r</code> rounds.','Correct versions of <code>rounds(n)</code> and <code>is_safe(n)</code> are already provided. You can call them.'],
  pre:'def digit_sum(n):\n    total = 0\n    while n > 0:\n        total = total + n % 10\n        n = n // 10\n    return total\ndef rounds(n):\n    if n < 10:\n        return 0\n    return 1 + rounds(digit_sum(n))\ndef is_safe(n):\n    while n >= 10:\n        if n % 10 == n // 10 % 10:\n            return False\n        n = n // 10\n    return True\n',start:'',
  sol:'def count_codes(low, high, r):\n    count = 0\n    for n in range(low, high + 1):\n        if is_safe(n) and rounds(n) == r:\n            count = count + 1\n    return count',
  ex:['count_codes(10, 20, 2)','count_codes(1, 9, 0)'],calls:{'count_codes(10, 20, 2)':'1','count_codes(1, 9, 0)':'9','count_codes(1, 9, 1)':'0','count_codes(11, 11, 1)':'0','count_codes(38, 38, 2)':'1','count_codes(10, 99, 1)':'41','count_codes(100, 200, 2)':'48','count_codes(50, 40, 1)':'0'}}]},

{id:'pe1-2',kind:'PE1',name:'PE1, paper 2',menit:60,atas:18,title:'Banners',parts:[
 {id:'1A',m:2,u:[11,18],k:'code',debug:true,
  q:['The function <code>stripe(n)</code> should return a string of length <code>n</code> that alternates between <code>#</code> and <code>.</code>, starting with <code>#</code>. The code below runs, but it returns wrong answers.','Find the errors and fix them. Do not rewrite the function from scratch.'],
  start:'def stripe(n):\n    row = "#"\n    for i in range(n):\n        if i % 2 == 0:\n            row = row + "#"\n        else:\n            row = "."\n    return row\n',
  sol:'def stripe(n):\n    row = ""\n    for i in range(n):\n        if i % 2 == 0:\n            row = row + "#"\n        else:\n            row = row + "."\n    return row',
  ex:['stripe(5)','stripe(2)'],calls:{'stripe(5)':"'#.#.#'",'stripe(2)':"'#.'",'stripe(1)':"'#'",'stripe(0)':"''",'stripe(6)':"'#.#.#.'",'stripe(3)':"'#.#'"}},
 {id:'1B',m:3,u:[13],k:'code',
  q:['Shifting a row to the right by one step moves its last character to the front. For example <code>"##."</code> becomes <code>".##"</code>.','Write a function <code>shift(row, k)</code> that returns <code>row</code> after <code>k</code> steps to the right. <code>row</code> is never empty, <code>k</code> is not negative, and <code>k</code> can be larger than the length of <code>row</code>.'],start:'',
  sol:'def shift(row, k):\n    for i in range(k):\n        row = row[-1] + row[:-1]\n    return row',
  ex:['shift("abcd", 1)','shift("abcd", 3)','shift("##.", 4)'],calls:{'shift("abcd", 1)':"'dabc'",'shift("abcd", 3)':"'bcda'",'shift("##.", 4)':"'.##'",'shift("abcd", 0)':"'abcd'",'shift("abcd", 4)':"'abcd'",'shift("a", 7)':"'a'",'shift("abc", 8)':"'bca'",'shift("ab", 100)':"'ab'"}},
 {id:'2A',m:2,u:[17,18],k:'code',
  q:['Write a function <code>banner(row, h)</code> that <strong>prints</strong> <code>h</code> lines. The first line is <code>row</code> itself. Every next line is the line above it, shifted one step to the right. The function does not return anything.','A correct <code>shift(row, k)</code> is already provided. You can call it.'],
  pre:'def shift(row, k):\n    for i in range(k):\n        row = row[-1] + row[:-1]\n    return row\n',start:'',
  sol:'def banner(row, h):\n    for i in range(h):\n        print(shift(row, i))',
  ex:['banner("#..", 3)','banner("ab", 1)'],says:{'banner("#..", 3)':'#..\n.#.\n..#','banner("ab", 1)':'ab','banner("ab", 3)':'ab\nba\nab','banner("#.#.", 2)':'#.#.\n.#.#','banner("x", 2)':'x\nx','banner("abcd", 5)':'abcd\ndabc\ncdab\nbcda\nabcd'}},
 {id:'2B',m:3,u:[12,18],k:'code',
  q:['If you keep shifting a row, it will look like the original again at some point. <code>"#.#."</code> looks the same after 2 steps, <code>"abc"</code> after 3 steps.','Write a function <code>period(row)</code> that returns the <strong>smallest</strong> number of steps, at least 1, after which the row looks like the original again. <code>row</code> is never empty.','A correct <code>shift(row, k)</code> is already provided. You can call it.'],
  pre:'def shift(row, k):\n    for i in range(k):\n        row = row[-1] + row[:-1]\n    return row\n',start:'',
  sol:'def period(row):\n    k = 1\n    while shift(row, k) != row:\n        k = k + 1\n    return k',
  ex:['period("#.#.")','period("abc")','period("####")'],calls:{'period("#.#.")':'2','period("abc")':'3','period("####")':'1','period("a")':'1','period("aab")':'3','period("abcabc")':'3','period("aabaab")':'3','period("#.#")':'3'}}]},

{id:'mid-1',kind:'Midterm',name:'Midterm, paper 1',menit:60,atas:20,title:'Radio signals',parts:[
 {id:'1A',m:4,u:[8],k:'trace',q:['Write the exact output of this program.'],
  code:'x = 4\ny = 9\n\ndef f(y):\n    x = y - 1\n    print(x, y)\n    return x\n\ndef g(x):\n    y = f(x + 2)\n    print(x, y)\n    return x + y\n\nx = 6\ny = g(y - x)\nprint(x, f(y))'},
 {id:'1B',m:4,u:[14],k:'trace',q:['Write the exact output of this program.'],
  code:'def a(n):\n    if n <= 0:\n        return "A"\n    print(n)\n    if n % 2 == 0:\n        return b(n - 3)\n    return a(n - 4)\n\ndef b(n):\n    if n <= 1:\n        return "B"\n    r = a(n - 2)\n    print("b", n)\n    return r\n    print("end")\n\nprint(a(8))\nprint(b(1))'},
 {id:'1C',m:4,u:[12,17],k:'trace',q:['Write the exact output of this program.'],
  code:'def h(n):\n    k = 0\n    while n > 0:\n        n = n - 1\n        if n % 3 == 0:\n            continue\n        for i in range(n):\n            if i * i >= n:\n                break\n            k = k + 1\n        print(n, k)\n\nprint(h(6))'},
 {id:'2',m:6,u:[5],k:'reason',fn:'label',from:20,to:40,
  q:['For each output below, give <strong>two</strong> different inputs <code>n</code> from 20 to 40 (both inclusive) for which <code>label(n)</code> returns exactly that output.','If there is no such input, write <code>NA</code>.'],
  code:'def label(n):\n    res = ""\n    if n % 2 == 0:\n        res = res + "E"\n    if n % 3 == 0:\n        res = res + "T"\n    elif n > 30:\n        res = res + "H"\n    else:\n        res = res + "L"\n    if n % 5 != 0:\n        res = "-" + res\n    return res',
  items:[['-ET',2],['-H',2],['-TH',2]]},
 {id:'3',m:4,u:[13,14],k:'fix',
  q:['<code>only_digits(st)</code> is a recursive function that should return a string with only the digits of <code>st</code>, in the same order. It does not work.','Write the line numbers that are wrong, and the corrected line. Four lines are wrong. Do not rewrite the whole function.'],
  code:'def only_digits(st):\n    if st == "":\n        return 0\n    rest = only_digits(st[0:])\n    if st in "0123456789":\n        return rest + st[0]\n    return rest',
  sol:'def only_digits(st):\n    if st == "":\n        return ""\n    rest = only_digits(st[1:])\n    if st[0] in "0123456789":\n        return st[0] + rest\n    return rest',
  ex:['only_digits("")','only_digits("cs1010s")','only_digits("a7b")'],calls:{'only_digits("")':"''",'only_digits("cs1010s")':"'1010'",'only_digits("a7b")':"'7'",'only_digits("2027")':"'2027'",'only_digits("abc")':"''"}},
 {id:'4A',m:4,u:[13,14],k:'code',kertas:true,rec:['expand'],
  q:['A radio station sends short messages. To save time, a repeated letter is sent as the letter followed by <strong>one digit</strong>, which tells how many times it repeats. The message <code>"a3b1c2"</code> stands for <code>"aaabcc"</code>.','Write a <strong>recursive</strong> function <code>expand(msg)</code> that returns the full text. <code>msg</code> is always letter, digit, letter, digit, and so on. It can be empty.'],start:'',
  sol:'def expand(msg):\n    if msg == "":\n        return ""\n    return msg[0] * int(msg[1]) + expand(msg[2:])',
  ex:['expand("a3b1c2")','expand("")'],calls:{'expand("a3b1c2")':"'aaabcc'",'expand("")':"''",'expand("z1")':"'z'",'expand("x0y2")':"'yy'",'expand("a2a2")':"'aaaa'",'expand("k9")':"'kkkkkkkkk'"}},
 {id:'4B',m:4,u:[14,15],k:'code',kertas:true,rec:['signals'],
  q:['The station also sends signals made of dots and dashes. A dot takes 1 second. A dash takes <code>d</code> seconds, and <code>d</code> is at least 2. There are no pauses.','Write a <strong>recursive</strong> function <code>signals(t, d)</code> that returns how many different signals take <strong>exactly</strong> <code>t</code> seconds. When <code>t</code> is 0 there is one signal: the empty one.','For example, with <code>t = 4</code> and <code>d = 3</code> there are 3 signals: four dots, a dot then a dash, and a dash then a dot.'],start:'',
  sol:'def signals(t, d):\n    if t < 0:\n        return 0\n    if t == 0:\n        return 1\n    return signals(t - 1, d) + signals(t - d, d)',
  ex:['signals(4, 3)','signals(0, 3)','signals(2, 3)'],calls:{'signals(4, 3)':'3','signals(0, 3)':'1','signals(2, 3)':'1','signals(3, 3)':'2','signals(5, 2)':'8','signals(8, 3)':'13','signals(6, 4)':'4','signals(1, 2)':'1'}}]},

{id:'mid-2',kind:'Midterm',name:'Midterm, paper 2',menit:60,atas:20,title:'Parking garage',parts:[
 {id:'1A',m:4,u:[8],k:'trace',q:['Write the exact output of this program.'],
  code:'a = 2\nb = 5\n\ndef p(a, b):\n    a = a + b\n    print(a, b)\n    return a\n\ndef q(b):\n    print(a, b)\n    return p(b, a)\n\na = 3\nb = q(a + b)\nprint(a, b)\nprint(p(b, q(1)))'},
 {id:'1B',m:4,u:[13,14],k:'trace',q:['Write the exact output of this program.'],
  code:'def m(s):\n    if len(s) < 2:\n        return s\n    print(s)\n    t = m(s[1:-1])\n    print(t + s[0])\n    return s[-1] + t\n\nprint(m("planet"))'},
 {id:'1C',m:4,u:[12,17,19],k:'trace',q:['Write the exact output of this program.'],
  code:'def w(n):\n    out = ()\n    for i in range(1, n):\n        n = n - 1\n        if i % 2 == 0:\n            continue\n        j = i\n        while j < n:\n            j = j + 2\n            if j == 5:\n                break\n        out = out + (j,)\n        print(i, j, n)\n    return out\n\nprint(w(6))'},
 {id:'2',m:6,u:[12,19],k:'reason',fn:'pick',from:8,to:15,
  q:['For each output below, give <strong>one</strong> input <code>n</code> from 8 to 15 (both inclusive) for which <code>pick(n)</code> returns exactly that output.','If there is no such input, write <code>NA</code>.'],
  code:'def pick(n):\n    t = ("RED", "BLUE", "GREEN")\n    res = ""\n    while n > 0:\n        res = res + t[n % 3][0]\n        n = n // 2\n    return res',
  items:[['RBGB',1],['BRRB',1],['GRRB',1]]},
 {id:'3',m:4,u:[13,14],k:'fix',
  q:['<code>swap_pairs(st)</code> is a recursive function that should swap every two neighbouring characters: <code>"abcd"</code> becomes <code>"badc"</code>. If the length is odd, the last character stays where it is. It does not work.','Write the line numbers that are wrong, and the corrected line. Four lines are wrong. Do not rewrite the whole function.'],
  code:'def swap_pairs(st):\n    if len(st) > 2:\n        return ""\n    rest = swap_pairs(st[1:])\n    return st[0] + st[1] + rest',
  sol:'def swap_pairs(st):\n    if len(st) < 2:\n        return st\n    rest = swap_pairs(st[2:])\n    return st[1] + st[0] + rest',
  ex:['swap_pairs("abcd")','swap_pairs("abcde")','swap_pairs("")'],calls:{'swap_pairs("abcd")':"'badc'",'swap_pairs("abcde")':"'badce'",'swap_pairs("")':"''",'swap_pairs("a")':"'a'",'swap_pairs("xy")':"'yx'"}},
 {id:'4A',m:3,u:[3,5],k:'code',kertas:true,
  q:['A parking garage is free for stays of up to 30 minutes. Longer stays cost $3 for the first hour, plus $2 for every further hour. A started hour counts as a full hour. Nobody pays more than $15.','Write a function <code>fee(minutes)</code> that returns the cost in dollars, as an integer.'],start:'',
  sol:'def fee(minutes):\n    if minutes <= 30:\n        return 0\n    hours = (minutes + 59) // 60\n    return min(15, 3 + 2 * (hours - 1))',
  ex:['fee(30)','fee(31)','fee(61)'],calls:{'fee(30)':'0','fee(31)':'3','fee(61)':'5','fee(0)':'0','fee(60)':'3','fee(120)':'5','fee(121)':'7','fee(420)':'15','fee(360)':'13','fee(900)':'15'}},
 {id:'4B',m:5,u:[17,19],k:'code',kertas:true,
  q:['The garage keeps a log of one day. The log is a tuple with one pair <code>(arrive, leave)</code> for every car, in whole hours from 0 to 24. A car with <code>(9, 12)</code> is inside during hours 9, 10 and 11, but not during hour 12.','Write a function <code>busiest(log)</code> that returns the hour (0 to 23) with the most cars inside. If several hours tie, return the earliest one. For an empty log, return 0.'],start:'',
  sol:'def busiest(log):\n    best = 0\n    most = 0\n    for h in range(24):\n        cars = 0\n        for car in log:\n            if car[0] <= h and h < car[1]:\n                cars = cars + 1\n        if cars > most:\n            most = cars\n            best = h\n    return best',
  ex:['busiest(((9, 12), (10, 14), (11, 12)))','busiest(())'],calls:{'busiest(((9, 12), (10, 14), (11, 12)))':'11','busiest(())':'0','busiest(((5, 8),))':'5','busiest(((0, 24), (22, 24)))':'22','busiest(((1, 3), (3, 5)))':'1','busiest(((1, 4), (6, 9), (7, 8), (2, 3)))':'2','busiest(((23, 24),))':'23'}}]}];
/* aturan yang ditampilin sebelum mulai. yang angkanya gak ada di materi, dibilang apa adanya */
export const ATURAN={
 PE1:['Empat bagian, 10 nilai. Salah satunya benerin kode yang udah ada','Boleh buka catatan cetak, termasuk lembar Patterns. Internet, ChatGPT, dan app lain enggak','Tombol <strong>Jalanin</strong> bebas dipakai. Tombol <strong>Tes</strong> cuma 5 kali per soal. Di ujian asli juga dibatasi, jumlahnya bisa beda','Kode yang SyntaxError dapet 0 di sini. Di ujian asli hukumannya juga berat','Contoh lolos belum tentu bener. Nilainya dari tes yang gak keliatan'],
 Midterm:['Empat soal, 30 nilai: tracing, reasoning, debugging, nulis fungsi','Gak ada tombol Jalanin. Semuanya dikerjain di kepala dan di kertas','Cuma boleh bawa satu lembar A4 catatan bolak balik. Tanpa kalkulator','Siapin kertas kosong buat coret coretan','Urutan soal bukan urutan susahnya. Kalau mentok, loncat dulu']};
