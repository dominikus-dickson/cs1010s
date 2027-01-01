/* Halaman Mistakes: soal yang pernah salah, diklik buat diulang dari awal */
import {$,ic,I,put} from './base.js';
import {STEPS} from './units.js';
const row=x=>`<button class="m-p" data-a="redo" data-i="${x.i}" data-k="${x.key}" data-d="redo"><b>${x.unit}</b><span><strong>${x.text}</strong><small>${STEPS[x.s]}${x.v?`, soal ${x.v+1}`:''}</small></span><em class="${x.ok?'ok':''}">${x.ok?ic(I.ok,18,2.8)+'Udah bener':`${x.n}x salah`}</em></button>`;
const part=(t,L)=>L.length?`<h3>${t}<span>${L.length}</span></h3><div class="d-list">${L.map(row).join('')}</div>`:'';
export const root=()=>$('.salah');
export function draw(L){const todo=L.filter(x=>!x.ok),fix=L.filter(x=>x.ok);
 put(root(),!L.length?`<div class="d-none"><p>Belum ada soal yang salah</p><small>Nanti yang salah kekumpul di sini buat diulang</small></div>`
  :`<header class="d-h"><div><h2>${todo.length?`${todo.length} soal buat diulang`:'Semua udah bener'}</h2><p>Sekali coba langsung bener, soalnya pindah ke bawah</p></div></header>`+part('Perlu diulang',todo)+part('Udah bener',fix))}
