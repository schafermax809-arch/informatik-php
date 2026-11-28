'use strict';
// Mount the complete learning experience once. Fragments are real anchors.
document.body.dataset.view='onepage';
document.title='PHP — Alles auf einer Seite';
$('#navigation').innerHTML=renderNavigation('start');
$('#crumb').textContent='Alles auf einer Seite';
$('#main').innerHTML=startPage();
const longHome=document.querySelector('.object-home');
const themeStage=document.createElement('div');themeStage.className='theme-stage';themeStage.id='start';const collageStage=document.querySelector('.object-stage');collageStage.before(themeStage);themeStage.append(collageStage);
document.querySelector('.object-directory').id='lernplan';
const longPractice=document.querySelector('.object-practice');
const longEnd=document.querySelector('.object-end');
longEnd.querySelector('span').classList.add('long-progress-count');

function longHeader(parent){
 const h=parent.querySelector('.object-heading h1');
 if(h){const replacement=document.createElement('h2');replacement.innerHTML=h.innerHTML;h.replaceWith(replacement);}
 parent.querySelectorAll('.margin-doodle').forEach(e=>e.remove());
}
const learning=document.createElement('section');learning.className='long-learning';learning.id='lernen';learning.setAttribute('aria-label','Alle sieben Lernkapitel');
for(const [i,m] of modules.entries()){
 const chapter=document.createElement('article');chapter.id='kapitel/'+m.id;chapter.className='long-chapter one-panel';chapter.dataset.view='kapitel';chapter.dataset.module=m.id;chapter.dataset.number=String(i+1).padStart(2,'0');
 chapter.innerHTML=header(m.tag,m.title,m.sub,`Kapitel ${i+1} von 7 · ${m.time} Minuten`)+`<div class="long-reading-grid"><aside class="chapter-margin"><span class="chapter-big-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><span class="chapter-margin-note">ONE THING<br>AT A TIME.</span><a href="#lernplan">Zum Inhaltsverzeichnis</a><span class="chapter-margin-mark" aria-hidden="true">✳</span></aside><div class="long-reader">${m.body()}</div></div><div class="chapter-finish"><button class="btn ${state.done.includes(m.id)?'outline':''}" data-chapter-done="${m.id}" aria-pressed="${state.done.includes(m.id)}">${state.done.includes(m.id)?'Als gelernt markiert':'Als gelernt markieren'}</button><a class="chapter-next" href="#${i<modules.length-1?'kapitel/'+modules[i+1].id:'labor'}">${i<modules.length-1?'Weiter zu Kapitel '+(i+2):'Jetzt ausprobieren'}</a></div>`;
 longHeader(chapter);
 chapter.querySelectorAll('.long-reader h3').forEach(h=>{const h4=document.createElement('h4');h4.innerHTML=h.innerHTML;h.replaceWith(h4);});
 chapter.querySelectorAll('.long-reader h2').forEach(h=>{const h3=document.createElement('h3');h3.innerHTML=h.innerHTML;h.replaceWith(h3);});
 // Prefix embedded SVG IDs so every original diagram stays self-contained.
 chapter.querySelectorAll('.long-reader [id]').forEach(e=>{const old=e.id,next=m.id+'-'+old;e.id=next;chapter.querySelectorAll('[marker-end]').forEach(p=>{if(p.getAttribute('marker-end')==='url(#'+old+')')p.setAttribute('marker-end','url(#'+next+')');});});
 learning.append(chapter);
}
document.querySelector('.object-directory').after(learning);

const scrollScene=document.createElement('section');scrollScene.className='scroll-scene';scrollScene.id='durchblick';scrollScene.setAttribute('aria-label','Vom Durcheinander zum Durchblick');
scrollScene.innerHTML=`<div class="scene-sticky"><span class="scene-eyebrow">ALLES EIN BISSCHEN DURCHEINANDER?</span><div class="scene-copy"><span>CHAOS.</span><strong>DURCHBLICK.</strong></div><img class="scene-phone" src="assets/nokia.png" alt="" width="1024" height="1536"><img class="scene-floppy" src="assets/floppy.png" alt="" width="1280" height="1280"><img class="scene-earbuds" src="assets/earbuds.png" alt="" width="1280" height="1280"><span class="scene-handwriting">eins nach dem anderen.</span><span class="scene-foot">WEITERSCROLLEN. DANN SELBST AUSPROBIEREN.</span></div>`;
longPractice.before(scrollScene);

for(const [id,render] of [['labor',laborPage],['quiz',quizPage],['karten',cardsPage],['klausur',examPage],['spickzettel',cheatPage],['quellen',sourcesPage]]){
 const panel=document.createElement('section');panel.id=id;panel.className='one-panel long-tool';panel.dataset.view=id;panel.innerHTML=render();longHeader(panel);
 panel.querySelectorAll('#print-page').forEach(b=>{b.removeAttribute('id');b.dataset.printSection=id;});
 longEnd.before(panel);
}
updateLab();startQuiz();renderCards();examScore();updateTimer();progress();

function longProgress(){
 const total=state.done.filter(id=>modules.some(m=>m.id===id)).length;
 document.querySelectorAll('.long-progress-count').forEach(e=>e.textContent=`DEIN STAND: ${total}/7 KAPITEL.`);
 document.querySelectorAll('[data-chapter-done]').forEach(b=>{const done=state.done.includes(b.dataset.chapterDone);b.setAttribute('aria-pressed',String(done));b.classList.toggle('outline',done);b.textContent=done?'Als gelernt markiert':'Als gelernt markieren';});
}
longProgress();
document.addEventListener('click',e=>{
 const done=e.target.closest('[data-chapter-done]');
 if(done){const id=done.dataset.chapterDone;state.done=state.done.includes(id)?state.done.filter(v=>v!==id):[...state.done,id];save();progress();longProgress();}
 const print=e.target.closest('[data-print-section]');
 if(print){document.body.classList.add('printing-section');document.getElementById(print.dataset.printSection).classList.add('print-selected');window.print();}
 const anchor=e.target.closest('a[href^="#"]');if(anchor){const target=document.getElementById(decodeURIComponent(anchor.getAttribute('href').slice(1)));if(target){document.querySelectorAll('.tools-menu[open]').forEach(menu=>menu.open=false);}}
});
window.addEventListener('afterprint',()=>{document.body.classList.remove('printing-section');document.querySelectorAll('.print-selected').forEach(e=>e.classList.remove('print-selected'));});
const longTimer=document.querySelector('#exam-timer');
new MutationObserver(()=>longTimer.classList.toggle('is-label',!/^\d{2}:\d{2}$/.test(longTimer.textContent))).observe(longTimer,{childList:true,subtree:true,characterData:true});
