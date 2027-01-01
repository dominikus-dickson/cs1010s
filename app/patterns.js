/* Halaman Patterns: pola yang udah kebuka, dan lembar cetaknya. Isinya di pola.js */
import {$,ic,I,put} from './base.js';
import {hi} from './code.js';
import {POLA,esc,sheet} from './pola.js';
export const root=()=>$('.pola');
/* beres(n) = unit n udah selesai. idx(n) = urutan unit itu di daftar */
export function draw(beres,idx){const L=POLA.filter(p=>beres(p.n)),no=POLA.filter(p=>!beres(p.n));
 put(root(),`<header class="d-h"><div><h2>${L.length} dari ${POLA.length} pola</h2><p>Pola kebuka kalau unitnya udah beres</p></div>${L.length?'<button class="d-back p-c" data-a="cetak" data-d="cetak">Cetak A4</button>':''}</header>`
  +(L.length?`<div class="p-g">${L.map(p=>`<article class="p-k"><h3>${p.name}<small>Unit ${p.n}</small></h3><p>${esc(p.when)}</p><div class="eg-c">${p.code.split('\n').map((t,i)=>`<div class="egl"><span>${i+1}</span><pre>${hi(t)}</pre></div>`).join('')}</div></article>`).join('')}</div>`:'')
  +(no.length?`<h3 class="p-t">Belum kebuka<span>${no.length}</span></h3><div class="d-list">${no.map(p=>`<button class="m-p" data-a="unit" data-i="${idx(p.n)}" data-d="unit"><b>${p.n}</b><span><strong>${p.name}</strong><small>${esc(p.when)}</small></span><em>${ic(I.fwd,18,2.2)}</em></button>`).join('')}</div>`:''))}
export function print(beres){$('.cetak')?.remove();const e=document.createElement('div');e.className='cetak';e.innerHTML=sheet(POLA.filter(p=>beres(p.n)));document.body.append(e);window.print()}
