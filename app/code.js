/* Warna kode ala VS Code, dan kotak ketiknya */
import {$} from './base.js';
import {esc} from './check.js';
const KW=/^(def|class|and|or|not|in|is|None|True|False|lambda|global|nonlocal)$/,CTL=/^(return|if|elif|else|for|while|break|continue|pass|import|from|as|try|except|finally|raise|with|assert|del|yield)$/;
export const hi=s=>s.replace(/(#.*)|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(\d+(?:\.\d+)?)|([^\W\d]\w*)(?=(\s*\()?)|([&<>])/gu,(m,com,str,num,id,call)=>{
 const k=com?'com':str?'str':num?'num':id?KW.test(id)?'kw':CTL.test(id)?'ctl':call?'fn':'va':'';return k?`<span class="${k}">${esc(m)}</span>`:esc(m)});

/* posisi di layar dari potongan kode [baris, huruf awal, huruf akhir] */
export function spot([line,a,b]){const p=$(`.ln[data-l="${line}"] pre`);if(!p)return null;
 const w=document.createTreeWalker(p,4),r=document.createRange();let n,at=0,el=null;
 while(n=w.nextNode()){const len=n.data.length;
  if(!el&&a<at+len){r.setStart(n,a-at);el=n.parentElement}
  if(el&&b<=at+len){r.setEnd(n,b-at);return{el,rect:r.getBoundingClientRect()}}
  at+=len}
 return null}

/* execCommand dipakai supaya Ctrl+Z tetap jalan */
const insert=t=>document.execCommand('insertText',false,t);
/* Garis ketiknya digambar sendiri di lapisan tulisan yang keliatan, jadi gak mungkin beda posisi.
   Bawaan iPhone digambar dari kotak ketik yang transparan, dan di situ bisa meleset. */
let E=null;
function caret(){if(!E?.e.isConnected)return;const {e,c}=E,p=e.selectionDirection=='backward'?e.selectionStart:e.selectionEnd,L=e.value.slice(0,p).split('\n'),n=L.length,key=p+e.value;
 c.style.top=10+(n-1)*33+'px';c.firstChild.textContent=L[n-1];
 const on=document.activeElement==e;e.parentElement.querySelectorAll('.rows .ln').forEach((x,i)=>x.classList.toggle('lnow',on&&i==n-1));
 if(E.key!==key){E.key=key;const b=c.lastChild;b.style.animation='none';void b.offsetWidth;b.style.animation=''}}
document.addEventListener('selectionchange',caret);
/* ketukan jari: dihitung dari tulisan yang keliatan. bawaan iPhone suka loncat ke ujung kata */
function tap(k){const {e,c}=E,a=$('#app').getBoundingClientRect(),z=matchMedia('(max-width:900px)').matches?innerWidth/a.width:1,r=e.getBoundingClientRect(),w=c.children[1].getBoundingClientRect().width*z/10,h=r.height*z/(e.offsetHeight/33),L=e.value.split('\n');
 const n=Math.floor((k.clientY-r.top*z)/h),line=Math.max(0,Math.min(L.length-1,n)),col=n>=L.length?L[line].length:Math.max(0,Math.min(L[line].length,Math.round((k.clientX-r.left*z)/w)));
 return L.slice(0,line).reduce((s,x)=>s+x.length+1,0)+col}
/* balikin [kotak ketik, garis ketik] */
export function editor(value,on){const e=document.createElement('textarea');
 Object.assign(e,{className:'ed',value,spellcheck:false,placeholder:'Ketik kodenya di sini'});
 e.setAttribute('aria-label','Kode kamu');e.setAttribute('autocapitalize','off');e.setAttribute('autocomplete','off');e.setAttribute('autocorrect','off');
 const fit=()=>{const L=e.value.split('\n');e.style.height=L.length*33+'px';e.style.width=`max(calc(100% - var(--gut,58px)), ${Math.max(...L.map(x=>x.length))+1}ch)`};fit();
 e.addEventListener('input',()=>{/* keyboard HP suka ngubah kutip lurus jadi melengkung, dan Python gak kenal itu */
  if(/[\t\r\u2018\u2019\u201c\u201d]/.test(e.value)){const p=e.selectionStart;e.value=e.value.replace(/\t/g,'    ').replace(/\r/g,'').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"');e.selectionEnd=p}fit();on(e.value);caret()});
 const c=document.createElement('div');c.className='caret';c.setAttribute('aria-hidden','true');c.innerHTML=`<span></span><s>${'0'.repeat(10)}</s><i></i>`;E={e,c};
 const me=E;['focus','blur'].forEach(t=>e.addEventListener(t,()=>{if(t=='focus')E=me}));['focus','blur'].forEach(t=>e.addEventListener(t,()=>setTimeout(caret)));
 let touch=false;e.addEventListener('pointerdown',k=>{touch=k.pointerType=='touch'});
 e.addEventListener('click',k=>{if(!touch||k.detail>1||e.selectionStart!=e.selectionEnd)return;const p=tap(k),v=e.value,set=()=>{if(e.value===v&&e.selectionStart==e.selectionEnd)e.setSelectionRange(p,p);caret()};set();setTimeout(set,40)});
 let out=false;
 e.addEventListener('keydown',k=>{if(k.ctrlKey||k.metaKey||k.altKey||k.isComposing)return;
  const s=e.selectionStart,t=e.selectionEnd,v=e.value,a=v.lastIndexOf('\n',s-1)+1,before=v.slice(a,s);
  if(k.key=='Escape'){out=true;return}
  if(k.key=='Tab'&&!out){k.preventDefault();
   if(k.shiftKey||v.slice(s,t).includes('\n')){const z=v.indexOf('\n',t)<0?v.length:v.indexOf('\n',t),old=v.slice(a,z);
    const nw=old.split('\n').map(x=>k.shiftKey?x.replace(/^ {1,4}/,''):'    '+x).join('\n');
    if(nw!==old){e.setSelectionRange(a,z);insert(nw);if(s==t){const p=Math.max(a,s+nw.length-old.length);e.setSelectionRange(p,p)}else e.setSelectionRange(a,a+nw.length)}
   }else insert(' '.repeat(4-(s-a)%4))}
  else if(k.key=='Enter'){k.preventDefault();insert('\n'+before.match(/^ */)[0]+(/:\s*(#.*)?$/.test(before)?'    ':''))}
  /* mundur satu tingkat jarak: pilih spasinya, lalu biarin Backspace biasa yang kerja */
  else if(k.key=='Backspace'&&s==t&&/^ +$/.test(before))e.setSelectionRange(s-((before.length-1)%4+1),s);
  out=false});
 return[e,c]}
