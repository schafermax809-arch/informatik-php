'use strict';
// Change which existing sections are shown, without recreating any exercises.
const layoutGroup=document.createElement('div');layoutGroup.className='preference-row';layoutGroup.setAttribute('role','group');layoutGroup.setAttribute('aria-label','Ansicht wählen');
layoutGroup.innerHTML='<span class="preference-label">Ansicht</span><button type="button" data-layout-choice="scroll" aria-pressed="true">Scrollen</button><button type="button" data-layout-choice="pages" aria-pressed="false">Tabs</button>';
const designGroup=document.createElement('div');designGroup.className='preference-row';designGroup.setAttribute('role','group');designGroup.setAttribute('aria-label','Design wählen');
while(themeControls.firstChild)designGroup.append(themeControls.firstChild);
designGroup.querySelector('.theme-switcher-label').classList.add('preference-label');
themeControls.setAttribute('role','region');themeControls.setAttribute('aria-label','Design und Ansicht');themeControls.append(designGroup,layoutGroup);
// Keep the choices out of the way until the user asks for them.
themeControls.id='display-options';themeControls.setAttribute('popover','auto');
const settingsHeading=document.createElement('div');settingsHeading.className='settings-heading';settingsHeading.innerHTML='<span>Darstellung</span><button type="button" class="settings-close" popovertarget="display-options" popovertargetaction="hide" aria-label="Einstellungen schließen">×</button>';themeControls.prepend(settingsHeading);
const settingsTrigger=document.createElement('button');settingsTrigger.type='button';settingsTrigger.className='view-settings-trigger';settingsTrigger.setAttribute('popovertarget','display-options');settingsTrigger.setAttribute('aria-controls','display-options');settingsTrigger.setAttribute('aria-expanded','false');settingsTrigger.innerHTML='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 5h12M3 13h12"/><circle cx="7" cy="5" r="2"/><circle cx="11" cy="13" r="2"/></svg><span>Ansicht</span>';document.body.append(settingsTrigger);
themeControls.addEventListener('toggle',event=>settingsTrigger.setAttribute('aria-expanded',String(event.newState==='open')));

const pageNodes=[document.getElementById('start'),document.getElementById('lernplan'),...document.querySelectorAll('.long-chapter,.long-tool')];
const pageGroups=[document.getElementById('lernen'),document.getElementById('durchblick'),document.querySelector('.desk-break'),document.querySelector('.object-practice'),document.querySelector('.object-end')];
let currentPage='start';
function normalizePage(id){
 if(id==='lernen')return 'lernplan';if(id==='durchblick')return 'labor';
 return pageNodes.some(node=>node.id===id)?id:'start';
}
function visiblePage(){
 let result='start',best=Infinity;
 for(const node of pageNodes){const box=node.getBoundingClientRect();if(!box.height||node.hidden)continue;const distance=box.top<=120&&box.bottom>120?0:Math.abs(box.top-120);if(distance<best){best=distance;result=node.id;}}
 return result;
}
function updatePageNavigation(id){
 const active=id.startsWith('kapitel/')?'lernplan':id;
 document.querySelectorAll('#navigation a').forEach(a=>{const selected=a.getAttribute('href')==='#'+active;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 document.querySelector('.tools-menu summary').classList.toggle('active',['code','builder','labor','karten','spickzettel','quellen'].includes(active));
 const module=modules.find(m=>'kapitel/'+m.id===id);
 const label=module?.title||navItems.find(n=>n[0]===id)?.[2]||'Start';
 $('#crumb').textContent=label;document.title=label+' · PHP Lernwerkstatt';
}
function showPage(id,{push=false,scroll=true}={}){
 currentPage=normalizePage(id);
 const chapter=currentPage.startsWith('kapitel/');
 pageNodes.forEach(node=>node.hidden=node.id!==currentPage);
 document.getElementById('lernen').hidden=!chapter;
 document.getElementById('durchblick').hidden=true;
 const home=currentPage==='start';
 document.querySelector('.desk-break').hidden=!home;
 document.querySelector('.object-practice').hidden=!home;
 document.querySelector('.object-end').hidden=!home;
 const panel=document.getElementById(currentPage);
 panel.querySelectorAll('.scroll-reveal').forEach(e=>e.classList.add('revealed'));
 if(panel.classList.contains('scroll-reveal'))panel.classList.add('revealed');
 document.querySelectorAll('.tools-menu[open]').forEach(menu=>menu.open=false);
 updatePageNavigation(currentPage);
 if(push&&location.hash!=='#'+currentPage)history.pushState(null,'','#'+currentPage);
 if(scroll)window.scrollTo({top:0,behavior:'instant'});
 window.dispatchEvent(new Event('resize'));
}
function applyLayout(layout,remember=false){
 const next=layout==='pages'?'pages':'scroll';
 const previous=document.documentElement.dataset.layout||'scroll';
 const target=previous==='pages'?currentPage:visiblePage();
 document.documentElement.dataset.layout=next;
 layoutGroup.querySelectorAll('[data-layout-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.layoutChoice===next)));
 if(remember)try{localStorage.setItem('php-lernwerkstatt-layout-v1',next);}catch{toast('Ansicht gewechselt. Die Auswahl kann gerade nicht gespeichert werden.');}
 if(next==='pages'){
  const initial=remember?target:normalizePage(decodeURIComponent(location.hash.slice(1))||'start');
  showPage(initial,{scroll:remember});
  if(remember)history.replaceState(null,'','#'+currentPage);
 }else{
  [...pageNodes,...pageGroups].forEach(node=>node.hidden=false);
  $('#crumb').textContent='Alles auf einer Seite';document.title='PHP — Alles auf einer Seite';
  if(remember&&previous!==next){const node=document.getElementById(target);node?.scrollIntoView({behavior:'instant',block:'start'});}
  window.dispatchEvent(new Event('resize'));
 }
 window.dispatchEvent(new Event('layoutchange'));
}
layoutGroup.addEventListener('click',event=>{const button=event.target.closest('[data-layout-choice]');if(button)applyLayout(button.dataset.layoutChoice,true);});
document.addEventListener('click',event=>{
 if(document.documentElement.dataset.layout!=='pages'||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const link=event.target.closest('a[href^="#"]');if(!link)return;
 const id=decodeURIComponent(link.getAttribute('href').slice(1));if(id==='main')return;
 event.preventDefault();showPage(id,{push:true});
},true);
function restorePageFromHistory(){if(document.documentElement.dataset.layout==='pages')showPage(decodeURIComponent(location.hash.slice(1))||'start');}
window.addEventListener('popstate',restorePageFromHistory);
window.addEventListener('hashchange',restorePageFromHistory);
applyLayout(document.documentElement.dataset.layout||'scroll');
