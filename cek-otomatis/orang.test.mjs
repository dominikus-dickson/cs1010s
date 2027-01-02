/* Ringkasan progres buat dashboard */
import test from 'node:test';import assert from 'node:assert/strict';
import {person,ago} from '../app/orang.js';import {UNITS} from '../app/units.js';
const done=(...s)=>Array.from({length:8},(_,i)=>s.includes(i));
test('ngitung langkah, unit tamat, dan lagi di mana',()=>{const p=person('kawan1',{t:9,ui:{unit:0},units:{0:{done:done(0,1,2,3,4,5,6,7),at:8,t:5},3:{done:done(0,1),at:2,t:8}}});
 assert.deepEqual([p.steps,p.full,p.now.n,p.now.at,p.total],[10,1,3,2,UNITS.length*8])});
test('kode: cuma yang beneran ditulis, urut per soal',()=>{const q=UNITS[2].ubah[0].code,p=person('x',{units:{2:{done:done(),code:{'4-1':'b','4-0':q,'5-0':'c','6-0':'  ','9-0':'z','4-99':'z','4-x':'z'}}}});
 assert.deepEqual(p.units[2].code.map(c=>[c.s,c.v,c.text]),[[4,1,'b'],[5,0,'c']])});
test('isi yang rusak gak bikin dashboard mati',()=>{for(const D of [null,1,'x',{},{units:null},{units:{0:null,1:{done:'x',at:'<b>',code:[1]},2:{done:[1,'true'],at:-3}}},{t:'x',units:{5:{at:99}}}]){const p=person('x',D);assert.equal(p.steps,0);assert.equal(p.units.length,UNITS.length);assert(p.units.every(u=>u.at>=0&&u.at<=8))}});
test('terakhir aktif',()=>{const now=new Date(2027,0,10,15,0).getTime(),at=(...a)=>ago(new Date(2027,0,...a).getTime(),now);
 assert.deepEqual([ago(0),ago(now+9e5,now),at(10,14,48),at(10,9,0),at(9,23,0),at(6,9,0),at(1,9,0)],['Belum pernah','Barusan','12 menit lalu','6 jam lalu','Kemarin','4 hari lalu','1 Jan 2027'])});

test('nilai simulasi: yang paling bagus, angka ngawur dibuang',()=>{const f=ujian=>person('x',{units:{'pe1-1':{ujian}}}).exams;
 assert.deepEqual(f({hasil:{skor:4.5},lalu:[[1,7],[2,99],'x']}),[{name:'PE1, paper 1',skor:7,dari:10,kali:2}]);for(const u of [null,1,{},{mulai:5},{hasil:{skor:'<b>'}},{hasil:{skor:-1},lalu:'x'}])assert.deepEqual(f(u),[])});
