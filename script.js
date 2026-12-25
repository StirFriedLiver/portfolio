'use strict';
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('is-open',!open)});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle?.setAttribute('aria-expanded','false');nav.classList.remove('is-open')}));
document.querySelector('[data-year]').textContent=new Date().getFullYear();
const jump=document.querySelector('#page-jump');
jump?.addEventListener('change',()=>document.getElementById(jump.value)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
if(jump&&'IntersectionObserver'in window){const io=new IntersectionObserver(list=>{for(const x of list)if(x.isIntersecting)jump.value=x.target.id},{rootMargin:'-12% 0px -62% 0px'});document.querySelectorAll('.comic-page').forEach(n=>io.observe(n))}
const viewer=document.querySelector('#viewer'),viewerImg=document.querySelector('#viewer-image'),counter=document.querySelector('#viewer-counter'),prev=document.querySelector('[data-prev]'),next=document.querySelector('[data-next]'),original=document.querySelector('#viewer-original');
const gallery=[...document.querySelectorAll('[data-lightbox]:not([data-reader-open])')];let position=0,lastFocus=null;
function display(n){position=Math.max(0,Math.min(n,gallery.length-1));const el=gallery[position];if(!el)return;viewerImg.src=el.dataset.full;viewerImg.alt=el.dataset.alt;counter.textContent=(position+1)+' / '+gallery.length;original.href=el.dataset.full;prev.disabled=position===0;next.disabled=position===gallery.length-1}
function open(n,trigger){lastFocus=trigger;display(n);viewer.showModal();viewer.querySelector('[data-close]').focus()}
gallery.forEach((el,i)=>el.addEventListener('click',()=>open(i,el)));
document.querySelector('[data-reader-open]')?.addEventListener('click',e=>{const i=jump?Math.max(0,jump.selectedIndex):0;open(i,e.currentTarget)});
prev.addEventListener('click',()=>display(position-1));next.addEventListener('click',()=>display(position+1));viewer.querySelector('[data-close]').addEventListener('click',()=>viewer.close());
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();display(position-1)}if(e.key==='ArrowRight'){e.preventDefault();display(position+1)}});
viewer.addEventListener('close',()=>{viewerImg.removeAttribute('src');lastFocus?.focus()});
