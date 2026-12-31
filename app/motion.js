import {$,$$,token,calm,fadeIn} from './base.js';
import {VIEW} from './view.js';

/* ---------- gerak nilai ----------
 *    0  sorotan meluncur ke baris baru
 *  140  nilai terangkat dari tulisan aslinya
 *  140+ meluncur, makin pelan pas mau sampai
 *  akhir  posisi, ukuran, dan warnanya sama persis dengan nilai di tujuan, jadi gak ada yang "muncul" atau "hilang" */
export const FLY={wait:140,min:520,max:760,perPx:.55,gap:90,land:640};
let fl=[];
export function stop(){const x=fl;fl=[];x.forEach(f=>{f.an.forEach(a=>a.cancel());f.c.remove();f.to.style.opacity=''})}
/* from: {el, rect}. rect = posisi potongan kodenya, el = sumber ukuran dan warna huruf */
export function glide(from,to,text,same,i){
 const c=document.createElement('div');c.className='tok';c.setAttribute('aria-hidden','true');c.innerHTML='<i></i><span></span>';c.lastChild.textContent=text;document.body.append(c);
 const fs=e=>parseFloat(getComputedStyle(e).fontSize)/20*VIEW.z,A=from.rect,B=to.getBoundingClientRect(),w=c.offsetWidth,h=c.offsetHeight;
 const at=(r)=>[r.left+r.width/2-w/2,r.top+r.height/2-h/2],[x,y]=at(A),[X,Y]=at(B),d=Math.hypot(X-x,Y-y),k0=same?fs(from.el):VIEW.z,k1=fs(to);
 const bow=Math.abs(X-x)>40&&Math.abs(Y-y)>40?Math.min(d*.1,28)*Math.sign(X-x||1):0,fr=[];
 for(let n=0;n<=30;n++){const t=n/30,b=Math.sin(Math.PI*t);fr.push({transform:`translate(${x+(X-x)*t+bow*b}px,${y+(Y-y)*t}px) scale(${k0+(k1-k0)*t+.08*b})`})}
 const o={duration:Math.min(FLY.max,Math.max(FLY.min,360+d*FLY.perPx)),delay:FLY.wait+i*FLY.gap,easing:token('--move'),fill:'both'},lin={...o,easing:'linear'};
 const src=getComputedStyle(from.el).color,dst=getComputedStyle(to).color;
 const an=[c.animate(fr,o),c.firstChild.animate([{opacity:same?0:1},{opacity:1,offset:.22},{opacity:1,offset:.74},{opacity:0}],lin),
  c.animate([{color:same?src:'#fff'},{color:'#fff',offset:.22},{color:'#fff',offset:.74},{color:dst}],lin)];
 if(!same)an.push(c.animate([{opacity:0},{opacity:1}],{duration:140,delay:Math.max(0,o.delay-140),fill:'both'}));
 to.style.opacity=0;const f={an,c,to};fl.push(f);
 an[0].onfinish=()=>{to.style.opacity='';c.remove();an.forEach(a=>a.cancel());fl=fl.filter(q=>q!=f);
  const cl=to.closest('.cell');if(cl)cl.animate([{boxShadow:'inset 0 0 0 2px #3781fc'},{boxShadow:'inset 0 0 0 1px #ffffff24'}],{duration:600,easing:'ease'})};}

/* ---------- menang dan kalah ---------- */
const FX={fill:260,draw:260,shake:360,glow:900,bits:26};
function glow(win){const card=$('.tutor');card.style.setProperty('--fx',token(win?'--ok':'--bad'));
 card.animate([{opacity:0},{opacity:win?.75:.6,offset:.18},{opacity:0}],{duration:win?FX.glow:620,easing:'ease',pseudoElement:'::after'})}
/* b = pilihan yang diklik, atau null kalau soalnya nulis kode */
export function verdict(win,b,first){glow(win);if(calm())return;const out=token('--out'),v=$('.verdict');
 if(v)fadeIn(v,{y:win?10:-6,d:320,w:win?160:80});
 if(!b){if(win&&v)setTimeout(()=>bits(v),170);return}
 if(first)fadeIn($('[data-r=box] .row'),{y:8,d:280,w:160});
 $$('path',b).forEach((x,n)=>x.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:FX.draw,delay:(win?180:60)+n*110,easing:out,fill:'backwards'}));
 const fill=document.createElement('i');fill.className='fill';b.prepend(fill);
 if(win){fill.style.transformOrigin='100% 50%';fill.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:FX.fill,easing:token('--move'),fill:'forwards'}).onfinish=()=>fill.remove();
  b.animate([{transform:'scale(1)'},{transform:'scale(.97)',offset:.2},{transform:'scale(1.035)',offset:.55},{transform:'scale(1)'}],{duration:460,easing:'ease-out'});
  setTimeout(()=>bits(b),170);
 }else{fill.animate([{opacity:.75},{opacity:0}],{duration:420,easing:'ease',fill:'forwards'}).onfinish=()=>fill.remove();
  b.animate([0,-10,10,-6,6,-3,0].map(x=>({transform:`translateX(${x}px)`})),{duration:FX.shake,easing:'ease-out'});}}
/* ---------- ganti satu kata di kode ----------
 *    0  baris lain meredup, kata lama dicoret merah
 *  650  kata lama dikikis, kata baru diketik, barisnya hijau */
const ED={mark:650,cut:34,type:62,rest:420};let edT=[],back=null;
export function swapEnd(){edT.forEach(clearTimeout);edT=[];$('.lines')?.classList.remove('edit','cutting','typing');back?.();back=null}
export function swapCode(w,to,hi){swapEnd();const L=$('.lines'),p=$('.ln.swl pre');if(calm()||!p)return;
 const old=to?w.old:w.nw,nw=to?w.nw:w.old,a=w.pre[1-to],b=w.pre[to],was=w.post[1-to],will=w.post[to],final=p.innerHTML;let at=0;
 back=()=>{p.innerHTML=final};
 const show=(h,ms)=>{edT.push(setTimeout(()=>{p.innerHTML=h},at));at+=ms},esc=s=>s.replace(/</g,'&lt;');
 L.classList.add('edit','cutting');
 show(`${hi(a)}<span class="oldw">${esc(old)}</span>${hi(was)}`,ED.mark);
 for(let n=old.length-1;n>=0;n--)show(`${hi(a)}<span class="oldw">${esc(old.slice(0,n))}</span><i class="car"></i>${hi(was)}`,ED.cut);
 edT.push(setTimeout(()=>L.classList.replace('cutting','typing'),at));
 for(let n=1;n<=nw.length;n++)show(`${hi(b)}${hi(nw.slice(0,n))}<i class="car"></i>${hi(will)}`,ED.type);
 edT.push(setTimeout(swapEnd,at+ED.rest))}
function bits(b){if(!b.isConnected)return;const r=b.getBoundingClientRect(),col=['#34d399','#a7f3d0','#6bb8ff','#1951fc','#f2f3f7'];
 for(let n=0;n<FX.bits;n++){const e=document.createElement('div'),long=n%3;e.className='bit';e.style.cssText+=`width:${long?6:8}px;height:${long?12:8}px;border-radius:${long?2:9}px;background:${col[n%5]}`;document.body.append(e);
  const x0=r.left+r.width*(.12+.76*n/(FX.bits-1)),y0=r.top+r.height/2,vx=(n/(FX.bits-1)-.5)*330+(Math.random()-.5)*110,vy=-(250+Math.random()*230),spin=(Math.random()-.5)*900,T=1.05+Math.random()*.35,fr=[];
  for(let q=0;q<=20;q++){const t=q/20*T;fr.push({transform:`translate(${x0+vx*t*(1-.18*t)}px,${y0+vy*t+430*t*t}px) rotate(${spin*t}deg)`,opacity:q<14?1:(20-q)/6})}
  e.animate(fr,{duration:T*1000,easing:'linear'}).onfinish=()=>e.remove();}}
