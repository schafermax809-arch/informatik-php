'use strict';
const blueHero=document.createElement('div');blueHero.className='blue-home-hero';blueHero.innerHTML=blueHeroMarkup();
document.querySelector('.theme-stage').append(blueHero);
document.querySelector('.brand').insertAdjacentHTML('beforeend','<span class="blue-brand">PHP Lernwerkstatt<small>INFORMATIK · KLAUSURVORBEREITUNG</small></span>');
const themeControls=document.createElement('div');themeControls.className='theme-switcher';themeControls.setAttribute('role','group');themeControls.setAttribute('aria-label','Design wählen');
themeControls.innerHTML='<span class="theme-switcher-label">Design</span><button type="button" data-design="blue" aria-pressed="false"><i class="blue-swatch" aria-hidden="true"></i>Blau</button><button type="button" data-design="collage" aria-pressed="true"><i class="collage-swatch" aria-hidden="true"></i>Collage</button>';
document.body.append(themeControls);
function applyDesign(design,remember=false){
 const next=design==='blue'?'blue':'collage';
 const current=document.documentElement.dataset.theme;
 const inHero=scrollY<document.querySelector('.theme-stage').offsetHeight;
 const candidates=[...document.querySelectorAll('.long-reader>*,.one-panel>.object-heading,#quiz-area .paper,#cards-area,.exam-task,#lernplan,.object-practice')];
 let scrollAnchor=null,oldTop=0,best=Infinity;
 if(!inHero&&remember)for(const node of candidates){const rect=node.getBoundingClientRect();const distance=Math.abs(rect.top-95);if(rect.height&&rect.bottom>70&&distance<best){best=distance;scrollAnchor=node;oldTop=rect.top;}}
 document.documentElement.dataset.theme=next;
 document.querySelectorAll('[data-collage-style]').forEach(link=>link.disabled=next!=='collage');
 document.querySelectorAll('[data-blue-style]').forEach(link=>link.disabled=next!=='blue');
 themeControls.querySelectorAll('[data-design]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.design===next)));
 document.querySelector('meta[name="theme-color"]').content=next==='blue'?'#2031fa':'#ffffff';
 if(remember)try{localStorage.setItem('php-lernwerkstatt-theme-v1',next);}catch{toast('Design gewechselt. Dieser Browser kann die Auswahl gerade nicht speichern.');}
 if(remember&&current!==next){
  if(inHero)window.scrollTo({top:0,behavior:'instant'});
  else if(scrollAnchor){const newTop=scrollAnchor.getBoundingClientRect().top;window.scrollBy({top:newTop-oldTop,behavior:'instant'});}
 }
 window.dispatchEvent(new Event('designchange'));
 window.dispatchEvent(new Event('resize'));
}
themeControls.addEventListener('click',event=>{const button=event.target.closest('[data-design]');if(button)applyDesign(button.dataset.design,true);});
applyDesign(document.documentElement.dataset.theme);
