/* Grid buat nested loop: baris = isi loop luar, kolom = isi loop dalam. Ukurannya dari seluruh jalannya kode, jadi gak berubah di tengah. */
const MAX=12;
const num=(f,k)=>{const v=f.vars.find(x=>x[0]==k)?.[1];return /^-?\d+$/.test(v||'')?+v:null};
/* tiap putaran baru: [langkah ke, id panggilan, isi luar, isi dalam]. isi dalam null = yang maju loop luar.
   lebih dari satu pasangan loop: gridnya gak dipakai, satu gambar gak cukup buat dua loop dalam */
export function visits(r){const N=r.facts?.nest;if(N?.length!=1)return[];const [ol,a,l,b]=N[0],out=[];
 r.steps.forEach((s,i)=>{if(s.k!='for'||s.l!=l&&s.l!=ol||!s.taken)return;const f=s.frames.at(-1),x=num(f,a);if(s.l==ol){if(x!==null)out.push([i,f.id,x,null]);return}const y=num(f,b);if(x!==null&&y!==null)out.push([i,f.id,x,y])});return out}
export function kisi(r,s){const V=r.kisi??=visits(r),[ol,a,il,b]=r.facts?.nest?.[0]||[];if(!V.length)return'';
 const now=r.steps[s],id=(V.findLast(v=>v[0]<=s)||V[0])[1],A=V.filter(v=>v[1]==id),M=A.filter(v=>v[3]!==null),num=k=>[...new Set((k==2?A:M).map(v=>v[k]))].sort((p,q)=>p-q),R=num(2),C=num(3);
 if(!C.length||R.length>MAX||C.length>MAX)return'';
 const seen=M.filter(v=>v[0]<=s),last=seen.at(-1),alive=now.frames.some(f=>f.id==id);
 /* kotak yang lagi dikerjain: hilang begitu loop dalamnya habis atau loop luarnya maju */
 const shut=last&&r.steps.slice(last[0]+1,s+1).some(x=>x.k=='for'&&x.frames.at(-1).id==id&&(x.l==ol||x.l==il)),cur=alive&&last&&!shut?last:null;
 const key=(x,y)=>x+','+y,ok=new Set(seen.map(v=>key(v[2],v[3]))),all=new Set(M.map(v=>key(v[2],v[3])));
 const kecil=R.length>2&&(R.length>3||r.steps.some(x=>x.frames.length>1));
 return `<div class="kisi${kecil?' mini':''}" role="img" aria-label="Grid ${a} dan ${b}${cur?`, sekarang ${a} ${cur[2]} dan ${b} ${cur[3]}`:''}" style="grid-template-columns:auto repeat(${C.length},minmax(26px,38px))"><b>${a}\\${b}</b>${C.map(y=>`<b class="${cur?.[3]==y?'on':''}">${y}</b>`).join('')}${R.map(x=>`<b class="${cur?.[2]==x?'on':''}">${x}</b>`+C.map(y=>{const k=key(x,y);return `<i class="${!all.has(k)?'no':cur&&key(cur[2],cur[3])==k?'on':ok.has(k)?'ok':''}"></i>`}).join('')).join('')}</div>`}
