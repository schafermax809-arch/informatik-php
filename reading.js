'use strict';
let readingObserver=null;
let timerLabelObserver=null;
function mountReading(){
 readingObserver?.disconnect();readingObserver=null;
 timerLabelObserver?.disconnect();timerLabelObserver=null;
 const timer=document.querySelector('#exam-timer');if(timer){const sync=()=>timer.classList.toggle('is-label',!/^\d{2}:\d{2}$/.test(timer.textContent));sync();timerLabelObserver=new MutationObserver(sync);timerLabelObserver.observe(timer,{childList:true,characterData:true,subtree:true});}
 const sections=document.querySelectorAll('.reading-section');if(!sections.length)return;
 readingObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){document.querySelectorAll('[data-reading-target]').forEach(button=>button.classList.toggle('active',button.dataset.readingTarget===entry.target.id));}},{rootMargin:'-10% 0px -65% 0px',threshold:0});
 sections.forEach(section=>readingObserver.observe(section));
}
document.addEventListener('click',event=>{const button=event.target.closest('[data-reading-target]');if(!button)return;const target=document.getElementById(button.dataset.readingTarget);if(!target)return;document.querySelectorAll('[data-reading-target]').forEach(b=>b.classList.toggle('active',b===button));target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});});
window.addEventListener('hashchange',mountReading);
mountReading();
