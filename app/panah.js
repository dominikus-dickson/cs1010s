/* Kotak dan panah, notasinya sama kayak di Lecture 6: variabel = kotak terbuka yang panahnya boleh dipindah,
   tuple = kotak tertutup yang isinya gak bisa diganti, list = kotak tanpa tutup (Lecture 8) yang isinya bisa diganti, tuple di dalam tuple = panah ke kotak lain.
   Tiap tuple digambar sekali. Kalau dua nama nunjuk ke kotak yang sama, dua panahnya masuk ke situ, itu artinya `is`. */
import {esc} from './check.js';
const H=30,LV=68,GAP=26,CH=8.6,OPEN=40,TOP=20;
const wide=t=>Math.max(34,String(t).length*CH+16);
/* V = [[nama, nomor kotak, dari fungsi mana, baru diisi?]], heap = [[isi, ...]]. isi angka = nomor kotak lain.
   open = nomor kotak yang list, ubah = [[nomor kotak, nomor isi]] yang baru berubah */
export function susun(V,heap){const depth=heap.map(()=>-1),own=heap.map(()=>null),go=(i,d,from,path=[])=>{if(path.includes(i)||d<=depth[i])return;depth[i]=d;own[i]=from;heap[i].forEach(x=>typeof x=='number'&&go(x,d+1,i,[...path,i]))};
 V.forEach(v=>go(v[1],0,null));
 const B=heap.map((row,i)=>{const names=V.filter(v=>v[1]==i),cols=row.map(x=>typeof x=='number'?38:wide(x)),lab=names.length?Math.max(...names.map(v=>Math.max(v[0].length*CH,v[2]?v[2].length*6.6:0)))+8:0;
  return{i,row,cols,names,lab,pre:names.length?lab+OPEN+34:0,w:cols.reduce((a,b)=>a+b,0)||34,h:Math.max(1,names.length)*(H+10)-10}});
 /* geser = anak pertama jangan terlalu ke kiri, nanti panahnya nyoret isi di sebelahnya */
 const kids=i=>B.filter(b=>own[b.i]===i),geser=b=>{const k=b.row.findIndex(x=>typeof x=='number');return k<1?0:Math.max(0,b.pre+b.cols.slice(0,k).reduce((a,c)=>a+c,0)+19-64)};
 const span=i=>{const b=B[i];return b.span=Math.max(b.pre+b.w,kids(i).reduce((s,k)=>s+span(k.i)+GAP,geser(b)-GAP))};
 const tall=[];B.forEach((b,i)=>{if(depth[i]>=0)tall[depth[i]]=Math.max(tall[depth[i]]||0,b.h)});
 const y=d=>tall.slice(0,d).reduce((s,h)=>s+h+LV-H,TOP);
 const put=(i,x)=>{const b=B[i];b.x=x+b.pre;b.y=y(depth[i]);let k=x+geser(b);kids(i).forEach(c=>{put(c.i,k);k+=c.span+GAP})};
 let x=0;B.forEach((b,i)=>{if(depth[i]==0){span(i);put(i,x);x+=b.span+GAP}});
 return{B:B.filter((b,i)=>depth[i]>=0),w:Math.max(0,x-GAP),h:y(tall.length-1)+(tall.at(-1)||0)}}
const garis=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),p=(t,r)=>`${(x2-r*Math.cos(a+t)).toFixed(1)} ${(y2-r*Math.sin(a+t)).toFixed(1)}`;
 return `<path d="M${x1} ${y1}L${x2} ${y2}"/><path class="pn-h" d="M${x2} ${y2}L${p(.42,9)}L${p(-.42,9)}Z"/>`};
export function gambar(V,heap,open=[],ubah=[]){if(!V.length)return'';const {B,w,h}=susun(V,heap),by=[];B.forEach(b=>by[b.i]=b);let kotak='',panah='';
 for(const b of B){let x=b.x;
  b.row.forEach((v,k)=>{const c=b.cols[k],ref=typeof v=='number',baru=ubah.some(u=>u[0]==b.i&&u[1]==k);
   kotak+=`<g class="${baru?'pn-b':''}">${open.includes(b.i)?`<path d="M${x} ${b.y}V${b.y+H}H${x+c}"/>`:`<rect x="${x}" y="${b.y}" width="${c}" height="${H}"/>`}<text class="pn-n" x="${x+c/2}" y="${b.y-5}">${v=='...'?'':k}</text>`+(ref?`<circle cx="${x+c/2}" cy="${b.y+H/2}" r="3.5"/>`:`<text x="${x+c/2}" y="${b.y+20}">${esc(v)}</text>`)+'</g>';
   if(ref){const t=by[v],n=t.row.length;panah+=garis(x+c/2,b.y+H/2,t.x+Math.min(t.w/2,(t.cols[0]||34)*.72),t.y-(n?16:0))}x+=c});if(!b.row.length)kotak+=`<path d="M${b.x} ${b.y}V${b.y+H}H${b.x+b.w}"/>`;
  b.names.forEach(([nm,,fn,baru],k)=>{const y=b.y+k*(H+10),l=b.x-34-OPEN;
   kotak+=`<g class="${baru?'pn-b':''}"><path class="pn-o" d="M${l} ${y}V${y+H}H${l+OPEN}"/><text class="pn-v" x="${l-7}" y="${y+(fn?14:20)}">${esc(nm)}</text>${fn?`<text class="pn-f" x="${l-7}" y="${y+27}">${esc(fn)}</text>`:''}<circle cx="${l+15}" cy="${y+H/2}" r="3.5"/>${garis(l+15,y+H/2,b.x-1,k?b.y+H-5+Math.min(k-1,1)*4:y+H/2)}</g>`})}
 const say=V.map(v=>`${v[0]} nunjuk ke kotak ${v[1]+1}`).join(', ');
 return `<svg class="panah" role="img" aria-label="Kotak dan panah: ${esc(say)}" width="${Math.ceil(w+4)}" height="${Math.ceil(h+4)}" viewBox="-2 0 ${Math.ceil(w+4)} ${Math.ceil(h+4)}">${kotak}${panah}</svg>`}
/* dari satu langkah mesin */
export function kotak(c){if(!c?.heap)return'';const V=[],many=c.frames.length>1,top=c.frames.at(-1);
 for(const f of c.frames)for(const v of f.vars)if(v[2]!==undefined)V.push([v[0],v[2],many&&f.id?f.fn.replace(/[<>]/g,''):'',f==top&&!!c.set?.includes(v[0])]);
 return gambar(V,c.heap,c.open,c.ubah)}
