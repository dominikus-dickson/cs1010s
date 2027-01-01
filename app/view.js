/* Dipindah dari prototype: zoom, geser, ukuran tiap bagian, tooltip */
import {$,$$,calm} from './base.js';
import {stop} from './motion.js';
/* ---------- ukuran tampilan ----------
 * 100% = pas satu layar, berapa pun ukuran layarnya. base = ukuran bawaan yang dipilih Dickson (31 Des 2026).
 * fit = ruang paling sempit yang masih muat. di layar pendek tulisannya berhenti mengecil di .75, isinya yang dirapetin.
 * Ctrl + scroll = zoom ke arah kursor. scroll biasa = geser isi. kalau jadi lebih besar dari layar, geser dengan menahan klik. */
export const VIEW={baseW:1702,baseH:847,fitW:1366,fitH:680,minW:1180,phone:.84,lo:.8,hi:2.7,notch:.0011,ease:.24,u:1,to:1,z:1,raf:0,x:0,y:0};
/* iPhone nge-zoom sendiri kalau huruf di kotak ketik di bawah 16px. dimatiin, cubit buat zoom tetap bisa */
if(/iPhone|iPad/.test(navigator.userAgent))$('meta[name=viewport]').content+=',maximum-scale=1';
function view(){const W=innerWidth,H=innerHeight,big=!matchMedia('(max-width:900px)').matches,D=document.documentElement,st=$('#app').style;
 const fit=big?Math.min(1.8,Math.max(.75,Math.min(W/VIEW.baseW,H/VIEW.baseH)),Math.max(.75,Math.min(W/VIEW.fitW,H/VIEW.fitH))):VIEW.phone,z=VIEW.z=fit*VIEW.u;
 const w=big?Math.max(W/z,VIEW.minW):W/z,h=Math.max(H/z,big?VIEW.fitH:0);
 st.setProperty('--z',z);
 /* layar kecil: lebar ikut CSS. kalau dikunci pakai px, lebarnya nyangkut waktu HP diputer */
 if(big){st.setProperty('--w',w+'px');st.setProperty('--h',h+'px')}else{st.removeProperty('--w');st.removeProperty('--h')}
 D.classList.toggle('big',big);D.classList.toggle('pan',big&&(w*z>W+2||h*z>H+2));sizes()}
function zoomFrame(){const V=VIEW,near=Math.abs(V.to-V.u)<.002||calm(),old=V.z,px=(scrollX+V.x)/old,py=(scrollY+V.y)/old;
 V.u=near?V.to:V.u+(V.to-V.u)*V.ease;view();scrollTo(px*V.z-V.x,py*V.z-V.y);V.raf=near?0:requestAnimationFrame(zoomFrame)}
function zoomTo(u,x=innerWidth/2,y=innerHeight/2){Object.assign(VIEW,{to:Math.min(VIEW.hi,Math.max(VIEW.lo,u)),x,y});stop();hideTip();if(!VIEW.raf)VIEW.raf=requestAnimationFrame(zoomFrame)}
addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();
 const d=Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?33:1)));if(d)zoomTo(VIEW.to*Math.exp(-d*VIEW.notch),e.clientX,e.clientY)},{passive:false});
const full=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()?.catch(()=>{})};
const ZOOM={in:()=>zoomTo(VIEW.to*1.12),out:()=>zoomTo(VIEW.to/1.12),fit:()=>zoomTo(1),full};
addEventListener('keydown',e=>{if(e.altKey||!e.ctrlKey&&!e.metaKey&&e.target.matches?.('textarea,input'))return;const k={'+':'in','=':'in','-':'out','0':'fit'}[e.key]||(!e.ctrlKey&&!e.metaKey&&/^f$/i.test(e.key)?'full':'');if(k&&!(k=='full'&&e.repeat)){e.preventDefault();ZOOM[k]()}});
/* geser layar: tahan klik di bagian yang bukan tombol */
addEventListener('pointerdown',e=>{const D=document.documentElement;if(e.button||e.pointerType!='mouse'||e.target.closest('button,textarea,input,.grip'))return;let S=e.target.closest?.('.lines,.term,.memo,.tutor,.nav');if(S&&S.scrollHeight<=S.clientHeight+1&&S.scrollWidth<=S.clientWidth+1)S=null;
 if(!S&&!D.classList.contains('pan'))return;if(S){const b=S.getBoundingClientRect();if(e.clientX>b.right-12*VIEW.z||e.clientY>b.bottom-12*VIEW.z&&S.scrollWidth>S.clientWidth+1)return}e.preventDefault();
 let x=e.clientX,y=e.clientY;D.classList.add('held');const mv=q=>{S?S.scrollBy((x-q.clientX)/VIEW.z,(y-q.clientY)/VIEW.z):scrollBy(x-q.clientX,y-q.clientY);x=q.clientX;y=q.clientY},end=()=>{D.classList.remove('held');removeEventListener('pointermove',mv);removeEventListener('pointerup',end);removeEventListener('pointercancel',end)};
 addEventListener('pointermove',mv);addEventListener('pointerup',end);addEventListener('pointercancel',end)});
/* ---------- ukuran tiap bagian ----------
 * disimpan sebagai pecahan dari ruang yang ada, jadi tetap pas waktu zoom atau ganti layar.
 * tarik garisnya, klik dua kali buat balik ke awal */
const SIZE={lim:{left:480,tutor:300,code:86,out:72,memo:64},def:{left:.672,code:.475,memo:.187},key:'cs1010s-ukuran-2',v:{}};
try{SIZE.v=JSON.parse(localStorage.getItem(SIZE.key))||{}}catch{}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),box2=q=>{const e=$(q);return[e.offsetWidth,e.offsetHeight]};
function sizes(){const st=$('#app').style,L=SIZE.lim,v={...SIZE.def,...SIZE.v},set=(k,x)=>x==null?st.removeProperty(k):st.setProperty(k,x+'px');
 if(!document.documentElement.classList.contains('big')){['--cl','--rc','--rm'].forEach(k=>st.removeProperty(k));return}
 const [W,H]=box2('.desk'),room=H-24-L.out;
 set('--cl',clamp(v.left*W,L.left,W-12-L.tutor));
 const c=clamp(v.code*H,L.code,room-L.memo),m=clamp(v.memo*H,L.memo,room-c);set('--rc',c);
 /* belum pernah ditarik: panel variabel boleh nambah tinggi kalau isinya banyak */
 if(SIZE.v.memo)set('--rm',m);else st.setProperty('--rm',`minmax(${m}px,max-content)`)}
const GRIP={
 'g-col':{k:'left',x:1,get:()=>box2('.vs')[0],put:n=>{const W=box2('.desk')[0];SIZE.v.left=clamp(n,SIZE.lim.left,W-12-SIZE.lim.tutor)/W}},
 'g-code':{k:'code',get:()=>box2('.vs')[1],put:n=>{const H=box2('.desk')[1];SIZE.v.code=clamp(n,SIZE.lim.code,H-24-SIZE.lim.out-box2('.memo')[1])/H}},
 'g-memo':{k:'memo',sign:-1,get:()=>box2('.memo')[1],put:n=>{const H=box2('.desk')[1];SIZE.v.memo=clamp(n,SIZE.lim.memo,H-24-SIZE.lim.out-box2('.vs')[1])/H}}};
const keep=()=>{try{localStorage.setItem(SIZE.key,JSON.stringify(SIZE.v))}catch{}};
export function resetView(){SIZE.v={};keep();sizes();zoomTo(1)}
export function start(){
$$('.grip').forEach(e=>{const G=GRIP[[...e.classList].find(c=>GRIP[c])],D=document.documentElement,by=(n)=>{stop();G.put(n);sizes()};
 e.addEventListener('pointerdown',p=>{if(p.button)return;p.preventDefault();p.stopPropagation();e.setPointerCapture(p.pointerId);const a=G.x?p.clientX:p.clientY,n0=G.get();e.classList.add('on');D.classList.add('sizing',G.x?'x':'y');
  const mv=q=>by(n0+((G.x?q.clientX:q.clientY)-a)/VIEW.z*(G.sign||1)),end=()=>{e.classList.remove('on');D.classList.remove('sizing','x','y');['pointermove','pointerup','pointercancel'].forEach((k,i)=>e.removeEventListener(k,i?end:mv));keep()};
  e.addEventListener('pointermove',mv);e.addEventListener('pointerup',end);e.addEventListener('pointercancel',end)});
 e.addEventListener('dblclick',()=>{delete SIZE.v[G.k];stop();sizes();keep()});
 e.addEventListener('keydown',k=>{const d={ArrowLeft:G.x&&-16,ArrowRight:G.x&&16,ArrowUp:!G.x&&-16,ArrowDown:!G.x&&16}[k.key];if(d){k.preventDefault();k.stopPropagation();by(G.get()+d*(G.sign||1));keep()}})});
view()}
addEventListener('resize',()=>{if(!$('.desk'))return;stop();view()});addEventListener('scroll',e=>{if(e.target==document)stop()},true);
/* tooltip: yang pertama nunggu, sebelahnya langsung */
const tip=$('#tip');let tt,warm=0;
const tipOn=b=>b.matches('.fold')||$('#app').classList.contains('rail');
function showTip(b,first){tip.textContent=b.dataset.tip;tip.className='show'+(first?' first':'');const r=b.getBoundingClientRect(),side=b.closest('.nav');
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,side?r.right+8:r.left+r.width/2-tip.offsetWidth/2))+'px';tip.style.top=(side?r.top+r.height/2-tip.offsetHeight/2:r.bottom+8)+'px'}
export function hideTip(){clearTimeout(tt);if(tip.className)warm=Date.now();tip.className=''}
document.addEventListener('pointerover',e=>{const b=e.target.closest('[data-tip]');if(!b||!tipOn(b)||e.pointerType=='touch'||b.contains(e.relatedTarget))return;clearTimeout(tt);if(Date.now()-warm<300)showTip(b,false);else tt=setTimeout(()=>showTip(b,true),600)});
document.addEventListener('pointerout',e=>{const b=e.target.closest('[data-tip]');if(b&&!b.contains(e.relatedTarget))hideTip()});
document.addEventListener('focusin',e=>{const b=e.target.closest('[data-tip]');if(b&&tipOn(b)&&b.matches(':focus-visible'))showTip(b,false)});
document.addEventListener('focusout',hideTip);document.addEventListener('pointerdown',hideTip);

