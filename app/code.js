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
export function editor(value,on){const e=document.createElement('textarea');
 Object.assign(e,{className:'ed',value,spellcheck:false,placeholder:'Ketik kodenya di sini'});
 e.setAttribute('aria-label','Kode kamu');e.setAttribute('autocapitalize','off');e.setAttribute('autocomplete','off');e.setAttribute('autocorrect','off');
 const fit=()=>{const L=e.value.split('\n');e.style.height=L.length*33+'px';e.style.width=`max(calc(100% - 58px), ${Math.max(...L.map(x=>x.length))+3}ch)`};fit();
 e.addEventListener('input',()=>{/* keyboard HP suka ngubah kutip lurus jadi melengkung, dan Python gak kenal itu */
  if(/[\t\r\u2018\u2019\u201c\u201d]/.test(e.value)){const p=e.selectionStart;e.value=e.value.replace(/\t/g,'    ').replace(/\r/g,'').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"');e.selectionEnd=p}fit();on(e.value)});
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
 return e}
