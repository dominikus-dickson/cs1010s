/* Catatan kesalahan: nyatet, ngulang, gabungin perangkat, dan ringkasan buat dashboard */
import test from 'node:test';import assert from 'node:assert/strict';
import {note,misses,hardest} from '../app/salah.js';import {merge} from '../app/merge.js';import {person} from '../app/orang.js';
const U=(miss,t=1)=>({done:Array(8).fill(false),at:0,code:{},v:{},t,miss}),D=(t,units)=>({t,units,ui:{}});
test('salah nambah hitungan, bener nandain beres, salah lagi balik ke daftar',()=>{const u={};note(u,'4-0',true,1);assert.deepEqual(u.miss,{});note(u,'4-0',false,2);note(u,'4-0',false,3);assert.deepEqual(u.miss['4-0'],{n:2,ok:false,t:3});
 note(u,'4-0',true,4);assert.deepEqual(u.miss['4-0'],{n:2,ok:true,t:4});note(u,'4-0',false,5);assert.deepEqual(u.miss['4-0'],{n:3,ok:false,t:5})});
test('daftar urut per unit dan langkah, yang rusak dibuang',()=>{const L=misses({3:{miss:{'6-0':{n:1},'2-0':{n:4,ok:true}}},1:{miss:{'4-0':{n:2},'0-0':{n:9},'4-99':{n:1},'2-1':{n:1},'5-0':{n:'x'},'7-0':null,'<b>':{n:1}}},9:null,2:{miss:'x'}});
 assert.deepEqual(L.map(x=>[x.unit,x.key,x.n,x.ok]),[[1,'4-0',2,false],[3,'2-0',4,true],[3,'6-0',1,false]]);assert(L.every(x=>x.text));assert.deepEqual(misses(null),[]);assert.deepEqual(hardest(L),{unit:3,n:5});assert.equal(hardest([]),null)});
test('dua perangkat: catatan digabung per soal, urutan gak ngaruh',()=>{const a=D(10,{1:U({'4-0':{n:3,ok:false,t:5},'2-0':{n:1,ok:false,t:9}},10)}),b=D(20,{1:U({'4-0':{n:2,ok:true,t:8}},20)});
 for(const m of [merge(a,b),merge(b,a)])assert.equal(JSON.stringify(m.units[1].miss),JSON.stringify({'2-0':{n:1,ok:false,t:9},'4-0':{n:3,ok:true,t:8}}));
 assert.equal('miss' in merge(D(1,{0:U({})}),null).units[0],false)});
test('dashboard: jumlah salah per unit dan unit tersulit',()=>{const p=person('x',{units:{1:U({'4-0':{n:2}}),5:U({'2-0':{n:3,ok:true}})}});assert.deepEqual([p.units[1].miss,p.units[5].miss,p.units[0].miss,p.hard.unit],[2,3,0,5]);assert.equal(person('y',null).hard,null)});
