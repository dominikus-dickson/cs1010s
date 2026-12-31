/* Dua perangkat pura-pura (laptop dan HP) lewat GitHub tiruan. Tiap perangkat = modul store sendiri. */
import test from 'node:test';import assert from 'node:assert/strict';
import {cpSync,mkdtempSync,rmSync,writeFileSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';import {pathToFileURL} from 'node:url';
const gist={},net={up:true,auth:'kunci',calls:[]};let seq=0;
const J=(x,s=200)=>({ok:s<300,status:s,json:async()=>structuredClone(x)});
globalThis.fetch=async(url,o={})=>{if(!net.up)throw new TypeError('offline');if(!String(url).startsWith('https://api.github.com/gists'))throw new Error('gak boleh ke '+url);
 net.calls.push(o.method||'GET');if(o.headers.Authorization!='Bearer '+net.auth)return J({},401);
 if(url.includes('?'))return J(Object.values(gist).map(g=>({id:g.id,files:Object.fromEntries(Object.keys(g.files).map(k=>[k,{}]))})));
 if(o.method=='POST'){const b=JSON.parse(o.body);assert.equal(b.public,false);const g={id:'g'+Object.keys(gist).length,files:b.files};gist[g.id]=g;return J(g,201)}
 const g=gist[url.split('/').at(-1)];if(!g)return J({},404);if(o.method=='PATCH')Object.assign(g.files,JSON.parse(o.body).files);return J(g)};
globalThis.location={hostname:'contoh.github.io',reload(){}};globalThis.addEventListener=()=>{};globalThis.document={hidden:false,addEventListener(){}};
const dirs=[];
async function device(mem){const d=mkdtempSync(join(tmpdir(),'cs-'));dirs.push(d);for(const f of ['store.js','merge.js','sync.js'])cpSync(new URL('../app/'+f,import.meta.url),join(d,f));writeFileSync(join(d,'package.json'),'{"type":"module"}');
 globalThis.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v},removeItem:k=>{delete mem[k]}};
 const s=await import(pathToFileURL(join(d,'store.js')).href+'?'+seq++);await s.load();return s}
const mem=m=>globalThis.localStorage={getItem:k=>m[k]??null,setItem:(k,v)=>{m[k]=v},removeItem:k=>{delete m[k]}};
const nap=()=>new Promise(r=>setTimeout(r,5));
test('laptop dan HP saling nyambung',async()=>{const L={},H={};
 const a=await device(L);a.unit(0).done[0]=true;a.save();await assert.rejects(a.connect('salah'));a.disconnect();await a.connect('kunci');
 const b=await device(H);await b.connect('kunci');assert.equal(b.unit(0).done[0],true);assert.equal(Object.keys(gist).length,1,'gist-nya cuma satu');
 await nap();b.unit(1).done[2]=true;b.save();await b.flush();
 mem(L);await nap();a.unit(0).done[1]=true;a.save();await a.flush();
 const c=await device({...L});assert.deepEqual([c.unit(0).done[0],c.unit(0).done[1],c.unit(1).done[2]],[true,true,true]);
 /* offline: kesimpen di perangkat, nyusul waktu online */
 mem(H);net.up=false;b.unit(2).done[0]=true;b.save();await b.flush();net.up=true;const b2=await device({...H});assert.equal(b2.unit(2).done[0],true);await b2.flush();
 const d=await device({...L});assert.equal(d.unit(2).done[0],true);
 /* token gak pernah bocor ke data */
 assert(!JSON.stringify(gist).includes('kunci'));assert(!JSON.stringify(d.data()).includes('kunci'));
 /* hapus di satu perangkat, yang lain ikut kosong */
 await nap();d.wipe();await d.flush();const e=await device({...H});assert.equal(e.unit(0).done.some(Boolean),false)});
test('lampu: LIVE cuma kalau semua udah naik ke GitHub',async()=>{const M={},a=await device(M);net.up=true;
 assert.equal(a.cloudState(),'off');await a.connect('kunci');assert.equal(a.cloudState(),'live');
 a.unit(3).done[0]=true;a.save();assert.equal(a.cloudState(),'saving');
 net.up=false;await a.flush();assert.equal(a.cloudState(),'offline');
 /* internet balik: dicoba lagi sendiri tanpa ngerjain apa apa, dan datanya beneran sampai */
 net.up=true;await a.tick();assert.equal(a.cloudState(),'live');
 const b=await device({...M});assert.equal(b.cloudState(),'live');assert.equal(b.unit(3).done[0],true);
 /* internet putus waktu lagi nganggur juga ketauan */
 net.up=false;await b.tick();assert.equal(b.cloudState(),'offline');net.up=true;await b.tick();assert.equal(b.cloudState(),'live');
 /* token dicabut */
 net.auth='baru';await b.tick();assert.equal(b.cloudState(),'denied');net.auth='kunci'});
test.after(()=>{dirs.forEach(d=>rmSync(d,{recursive:true,force:true}));setTimeout(()=>process.exit(),50)});
