/* Perangkat pura-pura (laptop, HP, browser yang dipakai berdua) lewat Firebase tiruan. Tiap perangkat = modul sendiri. */
import test from 'node:test';import assert from 'node:assert/strict';
import {cpSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';import {pathToFileURL} from 'node:url';
import {palsu} from './firebase-palsu.mjs';
let F=palsu();const net={up:true,gist:null,file:null,race:null};
const R=(s,b)=>({ok:s<300,status:s,json:async()=>structuredClone(b),text:async()=>JSON.stringify(b)});
globalThis.fetch=async(url,o={})=>{url=String(url);if(!net.up)throw new TypeError('offline');
 if(url=='api/progress'){if(o.method=='PUT'){net.file=JSON.parse(o.body);return R(200,{ok:true})}return R(200,net.file)}
 if(url.startsWith('https://api.github.com/gists/'))return net.gist?R(200,{files:{'cs1010s-progres.json':{content:JSON.stringify(net.gist)}}}):R(500,{});
 if(o.method=='PATCH'&&net.race){const f=net.race;net.race=null;f()}
 return R(...F.handle(o.method||'GET',url,o.headers?.Authorization,String(o.body??'')))};
globalThis.location={hostname:'contoh.github.io',reload(){}};globalThis.addEventListener=()=>{};globalThis.document={hidden:false,addEventListener(){}};
const dirs=[],nap=()=>new Promise(r=>setTimeout(r,5));
const use=m=>globalThis.localStorage={getItem:k=>m[k]??null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]}};
async function device(m){use(m);const d=mkdtempSync(join(tmpdir(),'cs-'));dirs.push(d);for(const f of ['store.js','merge.js','sync.js','akun.js','config.js','gist.js'])cpSync(new URL('../app/'+f,import.meta.url),join(d,f));writeFileSync(join(d,'package.json'),'{"type":"module"}');
 const at=f=>import(pathToFileURL(join(d,f)).href);return{m,akun:await at('akun.js'),sync:await at('sync.js'),store:await at('store.js')}}
const PW=F.users;
/* login lalu buka ulang, sama kayak location.reload() */
async function enter(m,u){let d=await device(m);await d.akun.login(u,PW[u],d.sync.allowed);d=await device(m);await d.store.load();return d}
const old=(...L)=>({t:1000,units:Object.fromEntries(L.map(([n,...s])=>[n,{done:Array.from({length:8},(_,i)=>s.includes(i)),at:0,code:{},v:{},t:1000}])),ui:{}});
const reset=()=>{F=palsu();net.up=true;net.gist=net.file=net.race=null;location.hostname='contoh.github.io'};

test('dua akun di satu browser gak pernah kecampur',async()=>{reset();const m={};
 const a=await enter(m,'dominic');a.store.unit(0).done[0]=true;a.store.unit(0).code.x='punya dominic';a.store.save();await a.store.leave();
 const b=await enter(m,'kawan1');assert.equal(b.store.unit(0).done.some(Boolean),false,'kawan mulai dari nol');b.store.unit(5).done[1]=true;b.store.save();await b.store.leave();
 assert.deepEqual(Object.keys(F.data('dominic').units),['0']);assert.equal(F.data('kawan1').units[5].done[1],true);assert(!JSON.stringify(F.data('kawan1')).includes('punya dominic'));
 const c=await enter(m,'dominic');assert.equal(c.store.unit(0).done[0],true);assert.equal(c.store.unit(5).done[1],false)});
test('ganti akun pas offline: yang belum kekirim gak ilang dan gak nyasar',async()=>{reset();const m={},a=await enter(m,'dominic');
 net.up=false;a.store.unit(2).done[3]=true;a.store.save();await a.store.leave();net.up=true;
 await enter(m,'kawan1').then(b=>b.store.leave());assert.equal(F.data('kawan1')?.units[2],undefined);
 const c=await enter(m,'dominic');await c.store.syncNow();assert.equal(F.data('dominic').units[2].done[3],true)});
test('laptop dan HP satu akun saling nyambung, biarpun nyimpen barengan',async()=>{reset();const a=await enter({},'dominic');a.store.unit(0).done[0]=true;a.store.save();await a.store.syncNow();
 const b=await enter({},'dominic');assert.equal(b.store.unit(0).done[0],true);await nap();b.store.unit(1).done[2]=true;b.store.save();
 /* laptop nyimpen tepat sebelum simpanan HP sampai */
 const D=F.data('dominic');D.units[7]={done:[true,...Array(7).fill(false)],at:0,code:{},v:{},t:Date.now()};use(b.m);
 net.race=()=>{F.docs.dominic={fields:{data:{stringValue:JSON.stringify(D)},t:{integerValue:'1'}},updateTime:'baru'}};
 assert.equal(await b.store.syncNow(),true);const E=F.data('dominic');assert.deepEqual([E.units[0].done[0],E.units[1].done[2],E.units[7].done[0]],[true,true,true]);
 await nap();b.store.wipe();await b.store.flush();const c=await enter({...a.m},'dominic');assert.equal(c.store.unit(0).done.some(Boolean),false,'hapus nyampe ke perangkat lain')});
test('progres lama cuma pindah ke akun pemilik, dan yang lama gak dibuang',async()=>{reset();const G={token:'t',id:'g'};const m={'cs1010s-progres':JSON.stringify(old([0,0,1],[3,2])),'cs1010s-sinkron':JSON.stringify(G)};net.gist=old([1,4]);
 const k=await enter(m,'kawan1');assert.equal(Object.values(k.store.data().units).some(u=>u.done.some(Boolean)),false);await k.store.leave();assert(m['cs1010s-sinkron']);
 const a=await enter(m,'dominic'),D=F.data('dominic');assert.deepEqual([D.units[0].done[1],D.units[3].done[2],D.units[1].done[4]],[true,true,true]);
 assert.equal(m['cs1010s-pindah'],'1');assert.equal(m['cs1010s-sinkron'],undefined,'token lama dilepas setelah kebukti sama');assert(m['cs1010s-progres']);assert(a.store.unit(0).done[0])});
test('GitHub lagi mati waktu pindahan: token lama ditahan, dicoba lagi nanti',async()=>{reset();const m={'cs1010s-sinkron':'{"token":"t","id":"g"}'};
 await enter(m,'dominic');assert(m['cs1010s-sinkron']);assert.equal(m['cs1010s-pindah'],undefined);net.gist=old([6,6]);
 const b=await device(m);await b.store.load();assert.equal(F.data('dominic').units[6].done[6],true);assert.equal(m['cs1010s-sinkron'],undefined)});
test('progres.json di laptop cuma buat pemilik',async()=>{reset();location.hostname='localhost';net.file=old([2,0]);
 const k=await enter({},'kawan1');assert.equal(k.store.unit(2).done[0],false);k.store.unit(9).done[0]=true;k.store.save();await k.store.flush();assert.equal(net.file.units[9],undefined);
 const a=await enter({},'dominic');assert.equal(a.store.unit(2).done[0],true)});
test('login yang salah, gak diizinin, dan dinonaktifin',async()=>{reset();const m={},d=await device(m),no=(u,p,code)=>assert.rejects(d.akun.login(u,p,d.sync.allowed),{code});
 await no('dominic','ngawur','salah');await no('a b','x','salah');await no('asing',PW.asing,'izin');net.up=false;await no('dominic',PW.dominic,'net');net.up=true;assert.equal(d.akun.ready(),false);
 await d.akun.login(' Dominic ',PW.dominic,d.sync.allowed);assert(!JSON.stringify(m).includes(PW.dominic),'password gak pernah disimpan');
 const a=await device(m);await a.store.load();F.dead.add('dominic');await assert.rejects(a.akun.token(true),{code:'mati'});
 a.store.unit(1).done[0]=true;a.store.save();m['cs1010s-akun']=JSON.stringify({...JSON.parse(m['cs1010s-akun']),exp:0});const b=await device(m);await b.store.load();assert.equal(b.store.cloudState(),'off');assert.equal(b.akun.ready(),false);assert.equal(b.akun.user(),'dominic');assert.equal(b.store.unit(1).done[0],true)});
test('lampu: LIVE cuma kalau semua udah sampai akun',async()=>{reset();const a=(await enter({},'dominic')).store;await a.syncNow();assert.equal(a.cloudState(),'live');
 a.unit(3).done[0]=true;a.save();assert.equal(a.cloudState(),'saving');net.up=false;await a.flush();assert.equal(a.cloudState(),'offline');
 net.up=true;await a.tick();assert.equal(a.cloudState(),'live');assert.equal(F.data('dominic').units[3].done[0],true);
 net.up=false;await a.tick();assert.equal(a.cloudState(),'offline');net.up=true;await a.tick();assert.equal(a.cloudState(),'live')});
test('dashboard: pemilik dapet semua orang, kawan ditolak, lampunya gak ikut berubah',async()=>{reset();F.page.n=1;
 const k=await enter({},'kawan1');k.store.unit(4).done[2]=true;k.store.save();await k.store.syncNow();
 await assert.rejects(k.sync.all(),{code:'izin'});assert.equal(k.store.cloudState(),'live');
 const a=await enter({},'dominic');await a.store.syncNow();const L=await a.sync.all();
 assert.deepEqual(L.map(x=>x.name),['dominic','kawan1']);assert.equal(L[1].data.units[4].done[2],true);
 net.up=false;await assert.rejects(a.sync.all(),{code:'net'});net.up=true;assert.equal(a.store.cloudState(),'live')});
test.after(()=>{dirs.forEach(d=>rmSync(d,{recursive:true,force:true}));setTimeout(()=>process.exit(),50)});
