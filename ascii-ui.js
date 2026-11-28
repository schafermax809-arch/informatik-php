'use strict';
// Every visible frame is built from text characters. No canvas, SVG or CSS borders.
const asciiRoot=document.querySelector('#main');
const asciiObserved=new Set();
const asciiMeasure=document.createElement('span');
asciiMeasure.textContent='MMMMMMMMMM';asciiMeasure.setAttribute('aria-hidden','true');
asciiMeasure.style.cssText='position:absolute;visibility:hidden;pointer-events:none;white-space:pre;left:-10000px;top:0';
document.body.append(asciiMeasure);
function asciiMetrics(el){const c=getComputedStyle(el);asciiMeasure.style.font=c.font;return {ch:asciiMeasure.getBoundingClientRect().width/10||9.6,line:parseFloat(c.lineHeight)||25.6,size:c.fontSize};}
function asciiDrawFrame(el){
 if(!el.isConnected)return;const r=el.getBoundingClientRect();if(r.width<20||r.height<20)return;
 const m=asciiMetrics(el),cols=Math.max(8,Math.floor(r.width/m.ch)),rows=Math.max(3,Math.ceil(r.height/m.line));
 const wire=Array.from(el.children).find(n=>n.classList.contains('ascii-wire'));if(!wire)return;
 const edge='+'+'-'.repeat(cols-2)+'+',side='|'+' '.repeat(cols-2)+'|';
 const label=(el.dataset.asciiLabel||'').toUpperCase();
 const top=label?'+-- '+label.slice(0,cols-8)+' '+ '-'.repeat(Math.max(0,cols-6-Math.min(label.length,cols-8)))+'+':edge;
 const output=[top,...Array(rows-2).fill(side),edge].join('\n');
 wire.style.fontSize=m.size;wire.style.lineHeight=m.line+'px';
 if(wire.textContent!==output)wire.textContent=output;
}
const asciiResize=new ResizeObserver(entries=>entries.forEach(e=>asciiDrawFrame(e.target)));
function asciiFrame(el){if(!el.classList.contains('ascii-frame')){el.classList.add('ascii-frame');const wire=document.createElement('pre');wire.className='ascii-wire';wire.setAttribute('aria-hidden','true');el.append(wire);asciiResize.observe(el);asciiObserved.add(el);}asciiDrawFrame(el);}
function asciiWrap(value,width){const lines=[];let current='';for(const raw of value.split(/\s+/)){let word=raw;if(current&&current.length+word.length+1>width){lines.push(current);current='';}while(word.length>width){if(current){lines.push(current);current='';}lines.push(word.slice(0,width));word=word.slice(width);}if(word)current+=(current?' ':'')+word;}if(current||!lines.length)lines.push(current);return lines;}
function asciiTable(table){
 if(table.dataset.asciiRendered)return;table.dataset.asciiRendered='true';
 const data=Array.from(table.rows).map(row=>Array.from(row.cells).map(c=>c.textContent.trim().replace(/\s+/g,' ')));
 if(!data.length)return;
 const pre=document.createElement('pre');pre.className='ascii-table';pre.setAttribute('aria-hidden','true');
 const count=Math.max(...data.map(r=>r.length)),width=count===2?25:17;
 const lengths=Array.from({length:count},(_,i)=>Math.min(width,Math.max(8,...data.map(r=>(r[i]||'').length))));
 const edge='+'+lengths.map(n=>'-'.repeat(n+2)).join('+')+'+';
 const lines=[edge];data.forEach((row,ri)=>{const wrapped=lengths.map((n,i)=>asciiWrap(row[i]||'',n));for(let line=0;line<Math.max(...wrapped.map(v=>v.length));line++)lines.push('|'+wrapped.map((v,i)=>' '+(v[line]||'').padEnd(lengths[i])+' ').join('|')+'|');lines.push(edge);});
 pre.textContent=lines.join('\n');table.before(pre);table.classList.add('ascii-accessible-table');
}
function asciiSelect(select){
 if(select.dataset.asciiSelect)return;select.dataset.asciiSelect='true';
 const host=document.createElement('div');host.className='ascii-dropdown';select.before(host);host.append(select);select.hidden=true;
 const toggle=document.createElement('button');toggle.type='button';toggle.className='ascii-select-toggle';toggle.textContent=select.selectedOptions[0]?.textContent||'Auswaehlen';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-haspopup','listbox');toggle.setAttribute('aria-label',document.querySelector('label[for="'+select.id+'"]')?.textContent||'Auswahl');host.append(toggle);
 const list=document.createElement('div');list.className='ascii-options';list.hidden=true;list.setAttribute('role','listbox');list.setAttribute('aria-label',toggle.getAttribute('aria-label'));host.append(list);
 Array.from(select.options).forEach(option=>{const b=document.createElement('button');b.type='button';b.textContent=option.textContent;b.setAttribute('role','option');b.setAttribute('aria-selected',String(option.selected));b.addEventListener('click',()=>{select.value=option.value;toggle.textContent=option.textContent;Array.from(list.children).forEach(c=>{if(c.getAttribute('role')==='option')c.setAttribute('aria-selected',String(c===b));});list.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();select.dispatchEvent(new Event('change',{bubbles:true}));});list.append(b);});
 toggle.addEventListener('click',()=>{list.hidden=!list.hidden;toggle.setAttribute('aria-expanded',String(!list.hidden));if(!list.hidden){asciiFrame(list);list.querySelector('[aria-selected="true"]')?.focus();}});
 host.addEventListener('keydown',e=>{if(e.key==='Escape'){list.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus();e.stopPropagation();}});
 host.addEventListener('focusout',()=>{requestAnimationFrame(()=>{if(!host.contains(document.activeElement)){list.hidden=true;toggle.setAttribute('aria-expanded','false');}});});
}
let asciiPending=0;
const asciiMutation=new MutationObserver(records=>{if(records.every(r=>{const el=r.target.nodeType===1?r.target:r.target.parentElement;return el?.closest('.ascii-wire,.ascii-progress,#ascii-scene,#map-status');}))return;asciiSchedule();});
function asciiSchedule(){if(!asciiPending)asciiPending=requestAnimationFrame(asciiPrepare);}
function asciiPrepare(){
 asciiPending=0;asciiMutation.disconnect();
 asciiRoot.querySelectorAll('table').forEach(asciiTable);
 asciiRoot.querySelectorAll('select.field').forEach(asciiSelect);
 asciiRoot.querySelectorAll('input.field').forEach(el=>{if(el.parentElement.classList.contains('ascii-field'))return;const shell=document.createElement('span');shell.className='ascii-field';el.before(shell);shell.append(el);});
 asciiRoot.querySelectorAll('textarea').forEach(el=>{if(el.parentElement.classList.contains('ascii-textarea'))return;const shell=document.createElement('div');shell.className='ascii-textarea';el.before(shell);shell.append(el);});
 asciiRoot.querySelectorAll('.paper,.source-card,.topic-card,.quick-card,.callout,.feedback,.result-box,.flashcard,.exam-status,.ascii-panel,.ascii-textarea').forEach(asciiFrame);
 asciiRoot.querySelectorAll('.progress-track').forEach(el=>{const bar=el.querySelector('i');if(!bar)return;const p=Math.round(parseFloat(bar.style.width)||0),size=24;let text=el.querySelector('.ascii-progress');if(!text){text=document.createElement('span');text.className='ascii-progress';el.append(text);}text.textContent='['+'#'.repeat(Math.round(p/100*size))+'.'.repeat(size-Math.round(p/100*size))+'] '+p+'%';});
 asciiRoot.querySelectorAll('.module-icon,.path-glyph').forEach(el=>{el.textContent=el.textContent.replaceAll('◇','<>').replaceAll('⋮',':');});
 for(const el of asciiObserved)if(!el.isConnected){asciiResize.unobserve(el);asciiObserved.delete(el);}
 if(document.querySelector('#ascii-scene'))asciiDrawMap();
 asciiMutation.observe(asciiRoot,{childList:true,subtree:true});
}
const asciiRooms=[
 {id:'php',name:'WEB',x:2,y:1,key:'A'},
 {id:'formulare',name:'FORMULARE',x:18,y:1,key:'B'},
 {id:'sequenzen',name:'SEQUENZ',x:34,y:1,key:'C'},
 {id:'verzweigungen',name:'IF / ELSE',x:2,y:8,key:'D'},
 {id:'switch',name:'SWITCH',x:18,y:8,key:'E'},
 {id:'diagramme',name:'PAP / EVA',x:34,y:8,key:'F'},
 {id:'umgebung',name:'CODE',x:18,y:15,key:'G'}
];
const asciiPlayer={x:6,y:6};
function asciiMapGrid(){const grid=Array.from({length:21},()=>Array(49).fill(' '));
 for(let y=0;y<21;y++)for(let x=0;x<49;x++){if(y===0||y===20)grid[y][x]=x===0||x===48?'+':'-';else if(x===0||x===48)grid[y][x]='|';else if(y===6||y===13||x===24)grid[y][x]='.';else if((x*7+y*11)%31===0)grid[y][x]=':';}
 for(const room of asciiRooms){const w=13,h=4;for(let dy=0;dy<h;dy++)for(let dx=0;dx<w;dx++){let c=' ';if(dy===0||dy===h-1)c=dx===0||dx===w-1?'+':'-';else if(dx===0||dx===w-1)c='|';grid[room.y+dy][room.x+dx]=c;}grid[room.y+1][room.x+2]=room.key;room.name.slice(0,10).split('').forEach((c,i)=>grid[room.y+2][room.x+1+i]=c);grid[room.y+3][room.x+6]=' ';}
 return grid;
}
function asciiNearest(){return asciiRooms.find(r=>asciiPlayer.x>=r.x-1&&asciiPlayer.x<=r.x+13&&asciiPlayer.y>=r.y&&asciiPlayer.y<=r.y+4);}
function asciiDrawMap(){const map=document.querySelector('#ascii-scene');if(!map)return;const g=asciiMapGrid();g[asciiPlayer.y][asciiPlayer.x]='@';const output=g.map(row=>row.join('')).join('\n');if(map.textContent!==output)map.textContent=output;const station=asciiNearest(),status=document.querySelector('#map-status');if(status)status.textContent=station?'@ bei ['+station.key+'] '+station.name+' | ENTER: Kapitel oeffnen':'@ = du | WASD / Pfeiltasten: bewegen';}
function asciiWalk(dx,dy){const x=asciiPlayer.x+dx,y=asciiPlayer.y+dy,grid=asciiMapGrid();if(y<1||y>=20||x<1||x>=48)return;if('+-|'.includes(grid[y][x]))return;asciiPlayer.x=x;asciiPlayer.y=y;asciiDrawMap();}
document.addEventListener('keydown',event=>{
 if(event.target.id!=='ascii-scene')return;const k=event.key.toLowerCase(),move={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]}[k];
 if(move){event.preventDefault();asciiWalk(...move);}else if(k==='enter'){event.preventDefault();const room=asciiNearest();if(room)location.hash='kapitel/'+room.id;}
});
document.addEventListener('click',event=>{const b=event.target.closest('[data-walk]');if(!b)return;if(b.dataset.walk==='enter'){const r=asciiNearest();if(r)location.hash='kapitel/'+r.id;}else{const [x,y]=b.dataset.walk.split(',').map(Number);asciiWalk(x,y);}});
window.addEventListener('resize',asciiSchedule);
asciiPrepare();
