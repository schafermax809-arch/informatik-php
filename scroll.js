'use strict';
// No scroll hijacking: the browser keeps its native scrolling and anchor links.
document.querySelectorAll('.one-panel .object-heading').forEach((heading,index)=>{
 const panel=heading.closest('.one-panel'),page=panel.dataset.view;
 let kind=({labor:'earbuds',quiz:'earbuds',karten:'cassette',klausur:'ticket',spickzettel:'floppy',quellen:'clip'})[page]||(['floppy','clip','earbuds'][index%3]);
 const prop=kind==='cassette'?cassette():kind==='ticket'?ticket():kind==='clip'?paperclip():`<img src="assets/${kind}.png" alt="" width="1280" height="1280" loading="lazy">`;
 heading.insertAdjacentHTML('beforeend',`<div class="page-found-object prop-${kind}" ${kind==='cassette'||kind==='ticket'?'':'aria-hidden="true"'}>${prop}</div><span class="page-asterisk" aria-hidden="true">✳</span>`);
});

const driftRules=[['.phone-object',-.12,5],['.disc-object',.1,-10],['.floppy-cutout',-.06,-7],['.earbuds-cutout',.09,9],['.brain-sticker',-.035,-5],['.hero-paperclip',.06,10],['.receipt-object',-.03,3],['.heading-flower',.08,16],['.desk-break .cassette-cutout',.06,-8],['.desk-break .exam-ticket',-.055,7],['.desk-note',.04,-4],['.desk-paperclip',-.05,12],['.page-found-object',.05,7],['.page-asterisk',-.04,15]];
const driftItems=[];
for(const [selector,speed,turn] of driftRules)document.querySelectorAll(selector).forEach(element=>{element.dataset.drift=String(driftItems.length);driftItems.push({element,speed,turn,container:element.closest('.object-stage,.object-heading,.desk-break,.directory-heading')||element.parentElement});});
const reducedScroll=matchMedia('(prefers-reduced-motion: reduce)');
const progressLine=document.createElement('div');progressLine.className='scroll-progress';progressLine.setAttribute('aria-hidden','true');progressLine.innerHTML='<i></i>';document.body.append(progressLine);
const progressInk=progressLine.firstElementChild;
const visibleDrift=new Set();
const driftObserver=new IntersectionObserver(entries=>{entries.forEach(e=>e.isIntersecting?visibleDrift.add(e.target):visibleDrift.delete(e.target));queueScrollFrame();},{rootMargin:'120px'});
driftItems.forEach(item=>driftObserver.observe(item.element));
const revealTargets=document.querySelectorAll('.directory-heading,.object-chapters>a,.long-chapter>.object-heading,.long-reader>h3,.long-reader>.callout,.long-reader>.concept-grid,.long-tool>.object-heading,.desk-break,.object-practice,.chapter-finish');
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');revealObserver.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px -25px 0px'});
revealTargets.forEach(e=>{e.classList.add('scroll-reveal');revealObserver.observe(e);});
document.documentElement.classList.add('scroll-ready');
let scrollFrame=0;
const pinnedScene=document.querySelector('.scroll-scene');
const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
function renderScroll(){
 scrollFrame=0;
 const height=innerHeight,scroll=scrollY;
 progressInk.style.transform=`scaleX(${scroll/Math.max(1,document.documentElement.scrollHeight-height)})`;
 if(reducedScroll.matches){driftItems.forEach(({element})=>{element.style.removeProperty('translate');element.style.removeProperty('rotate');});pinnedScene.style.setProperty('--scene',.55);return;}
 for(const {element,speed,turn,container} of driftItems){if(!visibleDrift.has(element))continue;const box=container.getBoundingClientRect();const delta=container.classList.contains('object-stage')?-box.top:height*.55-(box.top+Math.min(box.height,height)*.5);const amount=clamp(delta,-650,850);const mobile=innerWidth<700?.55:1;element.style.translate=`0 ${clamp(amount*speed*mobile,-65,80).toFixed(2)}px`;element.style.rotate=`${(clamp(amount/height,-1,1)*turn).toFixed(2)}deg`;}
 const sceneBox=pinnedScene.getBoundingClientRect();const sceneProgress=clamp((68-sceneBox.top)/Math.max(1,sceneBox.height-height+68),0,1);pinnedScene.style.setProperty('--scene',sceneProgress.toFixed(4));
}
function queueScrollFrame(){if(!scrollFrame)scrollFrame=requestAnimationFrame(renderScroll);}
window.addEventListener('scroll',queueScrollFrame,{passive:true});window.addEventListener('resize',queueScrollFrame,{passive:true});reducedScroll.addEventListener('change',queueScrollFrame);
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(scrollFrame);scrollFrame=0;}else queueScrollFrame();});

const landmarks=[document.getElementById('start'),document.getElementById('lernplan'),...document.querySelectorAll('.long-chapter,.long-tool')];
const landmarkObserver=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){const el=entry.target,id=el.id,nav=id.startsWith('kapitel/')?'lernplan':id;document.querySelectorAll('#navigation a').forEach(a=>{const active=a.getAttribute('href')==='#'+nav;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});if(el.dataset.module){const m=modules.find(m=>m.id===el.dataset.module);try{localStorage.setItem('weiter-resume-v1:informatik-php',JSON.stringify({site:'informatik-php',chapter:m.id,title:m.title,course:'main',at:Date.now()}));}catch{}}}
},{rootMargin:'-10% 0px -70% 0px',threshold:0});
landmarks.forEach(e=>landmarkObserver.observe(e));
// Keep old chapter links and direct bookmarks usable in the single document.
if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target)requestAnimationFrame(()=>{target.scrollIntoView({behavior:'instant',block:'start'});queueScrollFrame();});}
queueScrollFrame();
