/* Simpan progres di satu Gist rahasia milik kamu sendiri. Kuncinya (token) cuma ada di browser perangkat ini,
   gak pernah ikut ke cadangan, progres.json, atau Gist-nya. */
const API='https://api.github.com/gists',FILE='cs1010s-progres.json',K='cs1010s-sinkron';
let C=null;try{C=JSON.parse(localStorage.getItem(K))}catch{}
let state=C?.token?'ok':'off',tell=[];
export const on=()=>!!C?.token;
export const status=()=>state;
export const onStatus=f=>tell.push(f);
const set=s=>{state=s;tell.forEach(f=>f(s))};
export const lost=()=>{if(C?.token&&state!='denied')set('offline')};
async function call(url,o={},token=C?.token){let r;
 try{r=await fetch(url,{cache:'no-store',...o,headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,...(o.body?{'Content-Type':'application/json'}:{})}})}catch(e){set('offline');throw e}
 if(!r.ok){set(r.status==401||r.status==403?'denied':'offline');const e=new Error('github '+r.status);e.code=r.status;throw e}
 return r.json()}
export async function connect(token){let id;
 for(let p=1;p<=10&&!id;p++){const L=await call(`${API}?per_page=100&page=${p}`,{},token);id=L.find(g=>g.files?.[FILE])?.id;if(L.length<100)break}
 id??=(await call(API,{method:'POST',body:JSON.stringify({description:'Progres app CS1010S',public:false,files:{[FILE]:{content:'{"t":0,"units":{},"ui":{}}'}}})},token)).id;
 C={token,id};localStorage.setItem(K,JSON.stringify(C));set('ok')}
export function off(){C=null;localStorage.removeItem(K);set('off')}
export async function pull(){const g=await call(`${API}/${C.id}`),f=g.files?.[FILE];set('ok');if(!f)return null;
 try{return JSON.parse(f.truncated?await (await fetch(f.raw_url)).text():f.content)}catch{return null}}
export async function push(D,keepalive=false){await call(`${API}/${C.id}`,{method:'PATCH',body:JSON.stringify({files:{[FILE]:{content:JSON.stringify(D)}}}),keepalive});set('ok')}
