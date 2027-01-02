/* Jalanin semua langkah lewat tombol aslinya. Cuma buat ngetes, gak dipakai app. Di console halaman app:
   (await import('/uji.js')).walk(0,'salah')
   mode 'bener': langsung jawaban benar. mode 'salah': salah dua kali, buka jawaban, lalu soal lain. */
import {UNITS} from './units.js';import {clean,paper} from './check.js';import {run} from './engine.js';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],nap=t=>new Promise(r=>setTimeout(r,t));
const until=async(f,w)=>{for(let i=0;i<600;i++){const x=f();if(x)return x;await nap(25)}throw new Error('macet: '+w+' | '+$('[data-r=box]').innerText.slice(0,160))};
const click=async(a,w)=>{const b=await until(()=>!$('.turn')&&$(`${a=='go'?'.dock':'[data-r=box]'} [data-a=${a}]:not(:disabled)`),w+'/'+a);if(a=='go'&&!b.matches('.ready'))throw new Error(w+': tombol lanjut belum biru padahal udah beres');b.click();await nap(30)};
const type=t=>{const e=$('.ed,.ans');e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))};
const text=()=>$('[data-r=box]').innerText,cur=()=>$('.steps .cur')?.textContent.trim();
export async function walk(i,mode='bener'){const u=UNITS[i],log=[],pos=new Set(),spot=q=>{const e=$(q);if(!e)return;let x=0,y=0;for(let n=e;n;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}pos.add(q+' '+x+','+y)},tight=()=>{if(!$('.turn')&&cur()&&$$('.aim').length!=1)log.push(cur()+': yang biru ada '+$$('.aim').length);if($$('.dock .ready,.btns .btn:not(.s):not(.dim):not(:disabled)').length>1)log.push(cur()+': dua tombol biru');if(!$('.turn'))['.dock .l','.dock .r','.btns .btn.s','.btns .btn:not(.s)'].forEach(spot);$$('.btns .cap,.hopb,.links').filter(e=>e.scrollWidth>e.clientWidth+1).forEach(e=>log.push(cur()+': tombol kepanjangan: '+e.innerText));const bad=['.body','.memo','.lines'].filter(q=>$(q).offsetParent&&$(q).scrollHeight>$(q).clientHeight+2||$(q).scrollWidth>$(q).clientWidth+2);if(bad.length)log.push(cur()+' '+(($('.at,.q')||{}).innerText||'').replace(/\n/g,' ')+': gak muat di '+bad)};
 const bad=mode=='salah',pick=async q=>{const w=[0,1,2,3].filter(x=>x!=q.r);if(bad){for(const x of w.slice(0,2)){$(`[data-a=opt][data-i="${x}"]`).click();await nap(30)}tight();await click('tell','pilihan')}else $(`[data-a=opt][data-i="${q.r}"]`).click();await nap(30);tight()};
 $(`.nav [data-a=unit][data-i="${i}"]`).click();await nap(50);while(cur()!='Tebak'){await until(()=>!$('.turn'),'awal');if(cur()=='Tebak')break;$('.dock .l').click();await nap(60)}
 await until(()=>!$('.turn')&&cur()=='Tebak','mulai');await pick(u.ask);await click('go','tebak');await until(()=>!$('.turn')&&cur()=='Liat','liat');if(!$('.hl')?.style.transform)await click('next','liat awal');await until(()=>/Baris 1/.test(text()),'liat');
 for(const [k,v] of u.ver.entries()){if(k){await click('next','ganti');tight();await until(()=>/udah diganti/.test(text()),'layar ganti');await click('next','liat');
  /* mundur nyebrang pergantian kode, lalu balik lagi */
  await click('back','mundur 1');await until(()=>/udah diganti/.test(text()),'mundur ke layar ganti');tight();dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowUp',bubbles:true}));await until(()=>text().includes(u.ver[0].notes.length+' dari '+u.ver[0].notes.length),'mundur ke versi 1');tight();await click('next','maju 1');await click('next','maju 2')}for(let n=1;n<v.notes.length;n++){tight();await click('next','liat '+n)}tight()}
 await click('go','liat');for(let n=0;n<14&&!$("[data-a=opt]");n++){tight();await click('next','paham')}await pick(u.quiz);await click('go','paham');
 for(const k of ['susun','ubah','benerin','bikin','kertas']){const L=u[k],want=['Susun','Ubah','Benerin','Bikin','Kertas'][['susun','ubah','benerin','bikin','kertas'].indexOf(k)];await until(()=>!$('.turn')&&cur()==want,k);const was=!!$('.dock .ready');
  const put=async(q,right)=>{if(k=='susun'){$$('.build .ln[data-a]').forEach(()=>$('.build .ln[data-a]').click());for(const x of right?q.lines:q.lines.slice(1)){$$('.piece').find(p=>p.innerText==x).click();await nap(10)}}
   else if(k=='kertas'){const w=paper(await run(q.code));type(right?w.join('\n'):'salah')}else type(right?q.sol:q.code||'x')};
  const check=async()=>{const old=$('[data-r=box]').innerHTML;await click('check',k);await until(()=>$('.verdict')&&$('[data-r=box]').innerHTML!=old,k+' cek');tight()};
  if(bad){for(let n=0;n<2;n++){await put(L[0],false);await check();if($('.verdict').innerText!='Not quite')throw new Error(k+' salah malah lolos');if(!was&&$('.dock .ready'))throw new Error(k+': tombol lanjut biru padahal salah')}
   await click('tell',k);await until(()=>$('.verdict')?.innerText=='The answer','jawaban');tight();if(!was&&$('.dock .ready'))throw new Error(k+': buka jawaban gak boleh langsung lanjut');await click('other',k)}
  await put(L[bad?1%L.length:0],true);await check();if($('.verdict').innerText!='Correct!')throw new Error(k+' bener malah ditolak: '+text());
  await click('watch',k);while($('[data-r=box] [data-a=next]:not(:disabled)')){tight();await click('next',k)}tight();await click('go',k)}
 await until(()=>!$('.turn')&&/selesai/.test(text()),'selesai');tight();return{unit:u.n,mode,muat:log,posisi:[...pos]}}

/* Tamatin satu unit cuma pakai tombol keyboard, gak ada klik sama sekali: (await import('/uji.js')).keys(0) */
export async function keys(i){const u=UNITS[i],box=()=>$('.ed')||$('.ans'),say=()=>text().replace(/\s+/g,' ').slice(0,90);
 const tap=async(key,o={})=>{(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true,...o}));await nap(40)};
 const step=w=>until(()=>!$('.turn')&&cur()==w,w),need=(x,w)=>{if(!x)throw new Error(w+' | '+say())};
 const goTo=async n=>{while(!$('.sel')||!n($('.sel'))){const b=$('.sel');await tap('ArrowDown');need($('.sel')&&$('.sel')!=b,'pilihan macet')}};
 const quiz=async q=>{const w=[0,1,2,3].find(x=>x!=q.r);await goTo(b=>b.dataset.i==w);await tap('Enter');need($('.opts .bad'),'salah gak kecatat');await goTo(b=>b.dataset.i==q.r);await tap('Enter');need($('.opts .good'),'bener gak kecatat')};
 const at=i-UNITS.findIndex(x=>$('.nav [aria-current=true]').innerText.includes(x.title));for(let n=0;n<Math.abs(at);n++){await tap(at>0?'ArrowDown':'ArrowUp',{altKey:true});await until(()=>!$('.turn'),'unit')}
 while(cur()!='Tebak'){await tap('ArrowLeft');await until(()=>!$('.turn'),'mundur')}
 await quiz(u.ask);await tap('Enter');await step('Liat');
 for(let n=0;n<40&&!$('.dock .ready');n++){await tap('ArrowDown');await nap(60)}
 let n=0;for(;n<40&&!/1 dari/.test($('.at')?.innerText||'')||$('.diff')||$('.ver [aria-pressed=true]').dataset.i=='1';n++){need(n<40,'gak bisa mundur ke awal');await tap('ArrowUp');await nap(60)}
 for(n=0;n<40&&!$('.dock .ready');n++){await tap('ArrowDown');await nap(60)}
 await tap('ArrowRight');await step('Paham');for(n=0;n<14&&!$('[data-a=opt]');n++)await tap('ArrowDown');await quiz(u.quiz);await tap('Enter');
 await step('Susun');const q=u.susun[0];await tap('ArrowDown');await tap('Enter');await tap('Enter');need($$('.build .ln').length==2,'potongan gak masuk');
 await tap('z',{ctrlKey:true});await tap('z',{ctrlKey:true});need(!$('.build .ln'),'ctrl z gak ngosongin');await tap('y',{ctrlKey:true});need($$('.build .ln').length==1,'ctrl y');await tap('z',{ctrlKey:true});
 for(const x of q.lines){await goTo(b=>b.innerText==x);await tap('Enter')}await goTo(b=>b.dataset.a=='check');await tap('Enter');await until(()=>$('.verdict'),'cek susun');need($('.verdict').innerText=='Correct!','susun');
 await goTo(b=>b.dataset.a=='watch');await tap('Enter');await until(()=>$('.at'),'liat per baris');await tap('ArrowDown');await tap('Escape');need(!$('.at'),'esc gak balik');await tap('Enter');
 for(const k of ['ubah','benerin','bikin','kertas']){const want=k[0].toUpperCase()+k.slice(1),q=u[k][0];await step(want);
  /* panah kiri kanan harus jalan walaupun ada kotak ketik */
  await tap('ArrowLeft');await until(()=>!$('.turn')&&cur()!=want,'kiri dari '+want);await tap('ArrowRight');await step(want);
  await tap('Enter');need(document.activeElement==box(),'enter gak masuk kotak');const old=box().value,ans=k=='kertas'?paper(await run(q.code)).join('\n'):q.sol;
  box().select();document.execCommand('insertText',false,'xx');await tap('Enter',{ctrlKey:true});await until(()=>$('.verdict'),'cek salah '+k);need($('.verdict').innerText=='Not quite',k+' salah');need(document.activeElement==box(),'fokus ilang habis dicek');
  await tap('z',{ctrlKey:true});need(box().value==old,k+' ctrl z');box().select();document.execCommand('insertText',false,ans);
  await tap('Escape');need(document.activeElement!=box(),'esc');await goTo(b=>b.dataset.a=='check');await tap('Enter');await until(()=>$('.verdict')?.innerText=='Correct!',k+' bener');await tap('Enter')}
 await until(()=>!$('.turn')&&/selesai/.test(text()),'selesai');return'unit '+u.n+' tamat tanpa mouse'}

/* Cuma ngikutin yang biru, gak pernah mencet yang lain. Harus tamat satu unit tanpa balik ke langkah sebelumnya.
   salah=true: tiap soal salah dulu sekali. (await import('/uji.js')).ikut(0,true) */
export async function ikut(i,salah=false){const u=UNITS[i],trail=[],miss=new Set(),K={Susun:'susun',Ubah:'ubah',Benerin:'benerin',Bikin:'bikin',Kertas:'kertas'};
 const wait=()=>until(()=>!$('.turn')&&!$('[data-r=acts]').innerText.match(/Sebentar|Nyiapin/)&&($('.aim')||!cur()&&/selesai/.test(text())),'gak ada yang biru di '+cur());
 $(`.nav [data-a=unit][data-i="${i}"]`).click();await nap(50);
 for(let n=0;n<400;n++){const a=await wait();if($$('.aim').length>1)throw new Error('lebih dari satu biru di '+cur());
  if(!$('.nav [data-a=unit][aria-current]').textContent.includes(u.title)||trail.at(-1)=='Selesai')return{unit:u.n,langkah:trail,klik:n};
  const w=cur()||'Selesai';if(trail.at(-1)!=w){if(trail.includes(w))throw new Error('muter balik ke '+w);trail.push(w)}if(!a.matches)return{unit:u.n,langkah:trail,klik:n};
  const q=K[w]&&u[K[w]][0],bad=salah&&!miss.has(w);
  if(a.matches('.opts')){const m=w=='Tebak'?u.ask:u.quiz;miss.add(w);$(`[data-a=opt][data-i="${bad?[0,1,2,3].find(x=>x!=m.r):m.r}"]`).click()}
  else if(a.matches('.pool')){const have=$$('.build .ln[data-a] pre').map(e=>e.innerText),L=bad?[...q.lines].reverse():q.lines;$$('.piece').find(p=>p.innerText==L[have.length]).click()}
  else if(a.matches('.vs')&&w=='Susun'){miss.add(w);$$('.build .ln[data-a]').forEach(()=>$('.build .ln[data-a]').click())}
  else if(a.matches('.vs,.ans')){const no=bad;miss.add(w);type(w=='Kertas'?no?'salah':paper(await run(q.code)).join('\n'):no?'zzz = 1':q.sol)}
  else a.click();
  await nap(25)}
 throw new Error('gak kelar kelar di '+cur()+' | '+text().slice(0,120))}
