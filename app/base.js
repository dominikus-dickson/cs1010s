/* Dipindah apa adanya dari prototype/tampilan-app.html: ikon, logo, alat kecil */
export const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
export const ic=(d,s=20,w=1.8)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const I={
 learn:'<path d="M4 5h16M4 12h10M4 19h6"/><circle cx="19" cy="17" r="2.5" fill="currentColor"/>',
 map:'<circle cx="5" cy="5" r="2.500"/><circle cx="19" cy="12" r="2.500"/><circle cx="5" cy="19" r="2.500"/><path d="M7.500 5.500L16.700 11M16.700 13L7.500 18.500"/>',
 play:'<path d="M7 4l12 8-12 8z"/>',
 dash:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.400c2.100.8 3.500 2.800 3.500 5.600"/>',
 bank:'<path d="M4 4h7v7H4zM13 13h7v7h-7zM16.500 4v7M13 7.500h7M4 16.500h7"/>',
 book:'<path d="M5 3h14v18H5zM9.500 9.500l5 5M14.500 9.500l-5 5"/>',
 exam:'<circle cx="12" cy="13" r="8"/><path d="M12 8.500V13l3 2M9.500 2h5"/>',
 set:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/>',
 down:'<path d="M12 5v14M6 13l6 6 6-6"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 fwd:'<path d="M5 12h14M13 6l6 6-6 6"/>',bwd:'<path d="M19 12H5M11 6l-6 6 6 6"/>',spin:'<path d="M4 5v5h5M4.600 10a8 8 0 1 1-.4 4.500"/>',
 fold:'<rect x="3" y="4.500" width="18" height="15" rx="3.500"/><rect x="5.500" y="7" width="5.500" height="10" rx="1.200" fill="currentColor" stroke="none"/>',
 ok:'<path pathLength="1" d="M4 12.500l5 5L20 6.500"/>',x:'<path pathLength="1" d="M6 6l12 12"/><path pathLength="1" d="M18 6L6 18"/>'};
/* logo: 1010 dari CS1010S. tiap angka punya petak sendiri dan diganti satu per satu, dari samping atau dari atas bawah.
   petak mana, kapan, dan berapa kali diacaknya selalu beda. baris tengah selalu berakhir di 1010 */
export const LOGO='<canvas class="bin" width="240" height="240" aria-hidden="true"></canvas>';
const rnd=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.floor(Math.random()*a.length)];
const LG={goal:[1,0,1,0],rows:[-2,-1,0,1,2].map(p=>({p,n:p?6:4})),plan:[],next:900,side:0,last:-1};
LG.rows.forEach(R=>R.c=Array.from({length:R.n},(_,k)=>({v:R.p?+(Math.random()<.5):LG.goal[k],o:0,t:-1e4,d:1,x:1,y:0})));
function flip(q,v,now,d,x,y){Object.assign(q,{o:q.v,v,t:now,d,x,y})}
/* rencana baris tengah: acak beberapa angka, lalu benerin yang salah satu per satu, urutannya juga acak */
function shuffleLogo(){const v=LG.goal.slice(),P=[];let k=-1;
 for(let n=Math.round(rnd(2,8));n>0;n--){k=any([0,1,2,3].filter(x=>x!=k));v[k]=Math.random()<.8?1-v[k]:v[k];P.push([k,v[k],rnd(70,430)])}
 [0,1,2,3].filter(x=>v[x]!=LG.goal[x]).sort(()=>Math.random()-.5).forEach(x=>P.push([x,LG.goal[x],rnd(140,520)]));
 P[P.length-1][2]=rnd(900,2600);LG.plan=P}
function stepLogo(now){
 if(now>=LG.next){if(!LG.plan.length)shuffleLogo();const [k,v,w]=LG.plan.shift();const up=Math.random()<.5,d=any([-1,1]);flip(LG.rows[2].c[k],v,now,rnd(200,340),up?0:d,up?d:0);LG.next=now+w}
 if(now>=LG.side){const R=LG.rows[any([0,1,3,4])],q=any(R.c),h=Math.random()<.5;if(now-q.t>q.d)flip(q,Math.random()<.7?1-q.v:q.v,now,rnd(240,620),h?any([-1,1]):0,h?0:any([-1,1]));LG.side=now+rnd(30,210)}}
function drawLogo(c,now){const g=c.getContext('2d'),W=c.width;g.clearRect(0,0,W,W);g.textAlign='center';g.textBaseline='middle';
 for(const {p,n,c:cells} of LG.rows){const k=Math.cos(p*.58),near=p?0:1,font=W*.37*k,cw=font*.635,ch=font*.86,y=W/2+Math.sin(p*.58)*W*.47;
  g.font=`700 ${font}px "Cascadia Code",Consolas,monospace`;g.fillStyle=near?'#eafff3':'#1ed47c';
  cells.forEach((q,m)=>{const x=W/2+(m-(n-1)/2)*cw,u=Math.max(0,Math.min(1,(now-q.t)/q.d)),e=1-(1-u)**3,al=(near?1:.5*k*k)*Math.min(1,Math.max(0,(W*.52-Math.abs(x-W/2))/(W*.12)));
   if(al<=0)return;g.save();g.beginPath();g.rect(x-cw/2,y-ch/2,cw,ch);g.clip();
   if(u<1){g.globalAlpha=al*(1-e);g.fillText(q.o,x+q.x*cw*e,y+q.y*ch*e)}
   g.globalAlpha=al*(u<1?.25+.75*e:1);g.fillText(q.v,x-q.x*cw*(1-e),y-q.y*ch*(1-e));g.restore()})}
 g.globalAlpha=1}
export function spinLogo(){const c=$('.bin');const f=n=>{if(calm())drawLogo(c,1e12);else{stepLogo(n);drawLogo(c,n)}requestAnimationFrame(f)};requestAnimationFrame(f)}
export const token=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
export const calm=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ganti isi cuma kalau beda, jadi yang tetap gak ikut kedip */
export function put(e,html){if(e._h===html)return false;const first=e._h===undefined;e._h=html;e.innerHTML=html;return !first}
export const fadeIn=(e,o={})=>e.animate([{opacity:0,transform:calm()?'none':`translateY(${o.y||0}px)`},{opacity:1,transform:'none'}],{duration:o.d||220,delay:o.w||0,easing:token('--out'),fill:'backwards'});
(()=>{const c=document.createElement('canvas');c.width=c.height=64;drawLogo(c,0);document.head.insertAdjacentHTML('beforeend',`<link rel="icon" href="${c.toDataURL()}">`)})();
