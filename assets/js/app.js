'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const menu = $('.menu'), nav = $('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Cerrar menú');nav.classList.add('open');}});
$$('a',nav).forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const models={basic:{name:'PNEUCAL BASIC',image:'assets/img/pneucal-basic.webp'},origin:{name:'PNEUCAL ORIGIN',image:'assets/img/pneucal-origin.webp'}};
const heroImage=$('#hero-image'), heroModel=$('#hero-model'), stage=$('.hero-stage'), product=$('#hero-product');
Object.values(models).forEach(model=>{const img=new Image();img.src=model.image;});
$$('[data-model]').forEach(button=>button.addEventListener('click',()=>{if(button.getAttribute('aria-pressed')==='true')return;const model=models[button.dataset.model];heroImage.src=model.image;heroImage.alt='Vista exterior del dispositivo '+model.name;heroModel.textContent=model.name;heroImage.classList.remove('changing');void heroImage.offsetWidth;heroImage.classList.add('changing');$$('[data-model]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));}));
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();product.style.setProperty('--tx',`${((e.clientX-r.left)/r.width-.5)*13}px`);product.style.setProperty('--ty',`${((e.clientY-r.top)/r.height-.5)*10}px`);});stage.addEventListener('pointerleave',()=>{product.style.setProperty('--tx','0px');product.style.setProperty('--ty','0px');});}
const dialog=$('#image-dialog'), dialogImage=$('#dialog-image');let lastTrigger=null;
$$('[data-image]').forEach(button=>button.addEventListener('click',()=>{lastTrigger=button;dialogImage.src=button.dataset.image;dialogImage.alt=button.dataset.caption;$('#image-caption').textContent=button.dataset.caption;dialog.showModal();}));
$('#close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>lastTrigger?.focus());
const video=$('#demo-video'), placeholder=$('#video-placeholder');
function available(){video.hidden=false;placeholder.hidden=true;}
function unavailable(){video.hidden=true;placeholder.hidden=false;}
video.addEventListener('loadedmetadata',available);video.addEventListener('error',unavailable);$('source',video).addEventListener('error',unavailable);if(video.readyState>=1)available();
$('#year').textContent=new Date().getFullYear();
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.08});$$('.benefits article,.model-card,.integration-grid article,.cal-visual,.compat').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-ready');observer.observe(el);}});}
