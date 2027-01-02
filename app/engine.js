/* Antrean ke worker. Kalau satu kode lewat batas waktu, workernya dimatiin dan dibikin baru. */
const LIMIT=10000;
let up=false,w,ready,wait=new Map(),seq=0,chain=Promise.resolve();
function boot(){up=false;const me=w=new Worker('worker.js');
 ready=new Promise((ok,no)=>{me.onmessage=({data:d})=>{if(d.ready){up=true;return ok()}if(d.id===undefined)return no(new Error(d.fail));const p=wait.get(d.id);wait.delete(d.id);p&&(d.fail?p.no(new Error(d.fail)):p.ok(d.res))};
  me.onerror=e=>{e.preventDefault();no(new Error(e.message||'worker gagal'))}});
 ready.catch(()=>{})}
export const isReady=()=>up;
boot();
const stuck={steps:[],out:'',error:{type:'Kelamaan',msg:'baris',line:0,text:''},full:false,defs:[],calls:{},vars:{},facts:null,echo:[],tries:[],tukar:{},habis:[]};
async function one(code,asks){
 try{await ready}catch(e){boot();await ready}
 const id=++seq;return new Promise((ok,no)=>{const t=setTimeout(()=>{wait.delete(id);w.terminate();boot();ok(structuredClone(stuck))},LIMIT);
  wait.set(id,{ok:r=>{clearTimeout(t);ok(r)},no:e=>{clearTimeout(t);no(e)}});w.postMessage({id,code,asks})})}
export const run=(code,asks={})=>chain=chain.catch(()=>{}).then(()=>one(code,asks));
const memo=new Map();
/* inp = yang diketik tiap kali program nanya lewat input() */
const id=(code,inp=[])=>JSON.stringify([code,inp]);
export const known=(code,inp)=>memo.get(id(code,inp))?.res;
export function trace(code,inp=[]){const k=id(code,inp);let m=memo.get(k);if(!m){m={};m.p=run(code,{inp}).then(r=>m.res=r);m.p.catch(()=>memo.delete(k));memo.set(k,m);if(memo.size>40)memo.delete(memo.keys().next().value)}return m.p}
