import test from 'node:test';import assert from 'node:assert/strict';import {run,version} from './py.mjs';
const P='def tambah(a, b):\n    print(a + b)\n\ntotal = tambah(2, 3)\nprint(total)',Q=P.replace('print(a + b)','return a + b');
const sum=r=>r.steps.map(s=>{const m=s.frames[0],f=s.frames[1],v=Object.fromEntries(m.vars);
 return {l:s.l,w:f?m.line:0,f:f?Object.fromEntries(f.vars):null,t:v.total??null,o:r.out.slice(0,s.out).split('\n').filter(Boolean)}});
const F={a:'2',b:'3'};
test('Python 3.12',()=>assert.match(version,/^3\.12/));
// langkah yang dulu ditulis tangan di prototype/tampilan-app.html
test('Unit 7 print sama dengan prototype',()=>assert.deepEqual(sum(run(P)),[
 {l:1,w:0,f:null,t:null,o:[]},{l:1,w:4,f:F,t:null,o:[]},{l:2,w:4,f:F,t:null,o:['5']},{l:4,w:0,f:null,t:'None',o:['5']},{l:5,w:0,f:null,t:'None',o:['5','None']}]));
test('Unit 7 return sama dengan prototype',()=>assert.deepEqual(sum(run(Q)),[
 {l:1,w:0,f:null,t:null,o:[]},{l:1,w:4,f:F,t:null,o:[]},{l:2,w:4,f:F,t:null,o:[]},{l:4,w:0,f:null,t:'5',o:[]},{l:5,w:0,f:null,t:'5',o:['5']}]));
test('asal dan tujuan nilai',()=>{const p=run(P).steps.map(s=>s.fly||[]),q=run(Q).steps.map(s=>s.fly||[]);
 assert.deepEqual(p[1].map(x=>[x.from,x.v,x.text,x.same]),[[[4,15,16],'a','2',true],[[4,18,19],'b','3',true]]);
 assert.deepEqual(p[2].map(x=>[x.from,x.out,x.text]),[[[2,10,15],true,'5']]);
 assert.equal(p[3][0].from,'exit');assert.deepEqual(q[3][0].from,[2,11,16]);assert.equal(q[4][0].text,'5')});
test('loop tanpa akhir berhenti sendiri',()=>{for(const c of ['while True:\n    pass','x = 0\nwhile True:\n    try:\n        x += 1\n    except:\n        pass','while True:\n    print("a")',...[0,1,2,3].map(n=>'x = 0\n'.repeat(n)+'while True:\n    try:\n        x = 1\n        y = 2\n    except:\n        pass')]){const r=run(c);assert.equal(r.error?.type,'Kelamaan',c)}});
test('rekursi: tiap panggilan punya n sendiri',()=>{const r=run('def f(n):\n    if n == 0:\n        return 1\n    return n * f(n - 1)\nprint(f(3))');assert.equal(r.out,'6\n');
 const d=r.steps.find(s=>s.frames.length==5);assert.deepEqual(d.frames.slice(1).map(f=>f.vars[0][1]),['3','2','1','0'])});
test('rekursi tanpa akhir',()=>assert.equal(run('def f(n):\n    return f(n)\nf(1)').error.type,'RecursionError'));
test('error: baris, output sebelum, pesan',()=>{const r=run('print("a")\nprint(b)\nprint("c")');assert.equal(r.out,'a\n');assert.equal(r.error.type,'NameError');assert.equal(r.error.line,2);assert.equal(r.steps.at(-1).k,'error');
 assert.match(r.error.text,/^Traceback[\s\S]*line 2, in <module>[\s\S]*NameError: name 'b'/);
 const e=run('def f(x):\n    return x + "a"\nf(1)');assert.equal(e.error.line,2);assert.equal(e.steps.at(-1).frames.length,2);
 const s=run('print("a)');assert.equal(s.error.type,'SyntaxError');assert.equal(s.steps.length,0)});
test('except, statement banyak baris, loop, class, huruf non ASCII',()=>{
 assert.deepEqual(run('try:\n    1/0\nexcept ZeroDivisionError:\n    x = 1\nprint(x)').error,null);
 assert.deepEqual(run('print(1,\n  2,\n  3)\nx = 1').steps.map(s=>s.l),[1,4]);
 assert.deepEqual(run('t = 0\nfor i in range(2):\n    t = t + i').steps.map(s=>s.l),[1,2,3,2,3,2]);
 assert.equal(run('class A:\n    def __init__(self):\n        self.x = 1\na = A()\nprint(a.x)').out,'1\n');
 assert.deepEqual(run('print("é", 1)').steps[0].fly[0].from,[1,6,12]);
 assert.equal(run('a, b = 1, 2\na, b = b, a\nprint(a, b)').out,'2 1\n');
 assert.equal(run('').error,null)});
test('pengecekan jawaban',()=>{const r=run(P,{calls:['tambah(1, 1)','x'],vars:['total','z']});assert.deepEqual([r.calls['tambah(1, 1)'].got,r.calls['tambah(1, 1)'].out],['None','2\n']);assert.equal(r.calls.x.error.type,'NameError');assert.deepEqual(r.vars,{total:'None',z:null});assert.equal(r.out,'5\nNone\n')});
