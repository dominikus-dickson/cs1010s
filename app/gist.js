/* Tempat simpan lama (sebelum v1.5). Cuma dibaca sekali buat mindahin progres ke akun. Gist-nya sendiri gak dihapus. */
const K='cs1010s-sinkron',FILE='cs1010s-progres.json';
let C=null;try{C=JSON.parse(localStorage.getItem(K))}catch{}
export const has=()=>!!(C?.token&&C.id);
export async function read(){const r=await fetch('https://api.github.com/gists/'+C.id,{cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+C.token}});
 if(!r.ok)throw new Error('github '+r.status);const f=(await r.json()).files?.[FILE];if(!f)return null;
 return JSON.parse(f.truncated?await (await fetch(f.raw_url)).text():f.content)}
export function forget(){C=null;localStorage.removeItem(K)}
