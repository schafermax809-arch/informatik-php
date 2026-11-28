'use strict';
const clipArt=`<svg viewBox="0 0 52 120" aria-hidden="true"><defs><linearGradient id="wire" x1="0" x2="1"><stop stop-color="#666"/><stop offset=".36" stop-color="#eee"/><stop offset=".55" stop-color="#888"/><stop offset=".8" stop-color="#ddd"/><stop offset="1" stop-color="#555"/></linearGradient></defs><path d="M15 70 V25 C15 6 43 6 43 25 V92 C43 120 5 120 5 92 V29 C5 2 33 2 33 29 V86 C33 101 19 101 19 86 V34" fill="none" stroke="#555" stroke-width="4.5" stroke-linecap="round"/><path d="M15 70 V25 C15 6 43 6 43 25 V92 C43 120 5 120 5 92 V29 C5 2 33 2 33 29 V86 C33 101 19 101 19 86 V34" fill="none" stroke="url(#wire)" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const flowerArt=`<svg viewBox="0 0 130 130" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M64 52 C42 8 67 -7 73 42 C103 -3 125 20 83 53 C136 44 139 75 85 72 C126 101 105 124 76 84 C76 139 46 133 54 84 C16 119 -5 94 42 70 C-9 67 -1 39 45 52 C7 16 32 -3 55 42"/><circle cx="64" cy="64" r="16"/><path d="M57 60 v3 m14 -3 v3 m-16 7 q10 13 21 -1"/></g></svg>`;
let clipSequence=0;
function paperclip(){return clipArt.replaceAll('wire','wire-'+(++clipSequence));}
function cassette(){return `<a class="cassette-cutout" href="#karten" aria-label="Kassette: Karteikarten öffnen"><span class="cassette-shell"><span class="cassette-top"><i>A</i><b>ON REPEAT</b><small>BG13 / C-26</small></span><span class="tape-window"><i></i><em>LEARN / FLIP / REPEAT</em><i></i></span><span class="cassette-base"><i></i><b>••</b><i></i></span><span class="cassette-screw s1">⊕</span><span class="cassette-screw s2">⊕</span><span class="cassette-screw s3">⊕</span><span class="cassette-screw s4">⊕</span></span><span class="cassette-note">für deinen kopf.</span></a>`;}
function ticket(){return `<a class="exam-ticket" href="#klausur" aria-label="Ticket: Probeklausur öffnen"><span class="ticket-side">BG13</span><span class="ticket-copy"><small>ADMIT ONE / GENERALPROBE</small><strong>40 MIN.</strong><span>KEIN SPICKEN. NUR DU.</span></span><i class="ticket-bars"></i></a>`;}
function mountCollage(){
 if(document.querySelector('[data-collage-mounted]'))return;
 const home=document.querySelector('.object-home');
 if(home){
  home.dataset.collageMounted='true';
  const stage=home.querySelector('.object-stage');
  stage.insertAdjacentHTML('beforeend',`<a class="brain-sticker" href="#lernplan" aria-label="Brain loading: Lernpfad öffnen"><span>BRAIN</span><strong>LOADING...</strong><i>● ● ● ○ ○</i></a><span class="hero-paperclip" aria-hidden="true">${paperclip()}</span><a class="floppy-cutout" href="#spickzettel" aria-label="Diskette: Spickzettel öffnen"><img src="assets/floppy.png" alt="Schwarze Diskette mit Aufschrift Save your brain" width="1280" height="1280"><span>nicht vergessen.</span></a><span class="earbuds-cutout" aria-hidden="true"><img src="assets/earbuds.png" alt="" width="1280" height="1280"></span><span class="small-scribble" aria-hidden="true">( ! )</span>`);
  home.querySelector('.directory-heading').insertAdjacentHTML('beforeend',`<span class="heading-flower" aria-hidden="true">${flowerArt}</span>`);
  home.querySelector('.object-directory').insertAdjacentHTML('beforeend',`<span class="red-underline" aria-hidden="true"><svg viewBox="0 0 250 30"><path d="M5 17 Q110 2 245 15 M22 25 Q110 13 229 23"/></svg></span>`);
  home.querySelector('.object-practice').insertAdjacentHTML('beforebegin',`<section class="desk-break" aria-label="Weitere Lernwerkzeuge"><div class="desk-caption"><span>FOUND ON MY DESK.</span><p>Alles ein bisschen<br>durcheinander.<br><em>Im Kopf wird’s klar.</em></p></div>${cassette()}${ticket()}<span class="desk-note" aria-hidden="true"><span class="tape-strip"></span><span>to do:</span><strong>verstehen.<br>nicht auswendig.</strong><svg viewBox="0 0 110 35"><path d="M4 19 l10 8 17 -22 M45 15 Q70 5 106 18"/></svg></span><span class="desk-paperclip" aria-hidden="true">${paperclip()}</span><span class="desk-cross" aria-hidden="true">×</span></section>`);
 }else{
  const heading=document.querySelector('.object-heading');if(!heading)return;heading.dataset.collageMounted='true';
  heading.querySelector('.margin-doodle')?.remove();
  const page=document.body.dataset.view;
  const props={lernplan:['floppy','SAVE YOUR BRAIN.'],kapitel:['floppy','READ. TRY. REPEAT.'],quiz:['earbuds','KOPF AN.'],karten:['cassette','ON REPEAT.'],klausur:['ticket','YOU GOT THIS.'],labor:['earbuds','ENTWIRR DEN CODE.'],spickzettel:['floppy','KEEP THIS.'],quellen:['clip','DIE ORIGINALS.']};
  const [kind,label]=props[page]||props.kapitel;
  let prop=kind==='cassette'?cassette():kind==='ticket'?ticket():kind==='clip'?paperclip():`<img src="assets/${kind}.png" alt="" width="1280" height="1280">`;
  heading.insertAdjacentHTML('beforeend',`<div class="page-found-object prop-${kind}" aria-hidden="${kind==='cassette'||kind==='ticket'?'false':'true'}">${prop}<span class="page-prop-label">${label}</span></div><span class="page-asterisk" aria-hidden="true">✳</span>`);
  const outline=document.querySelector('.lesson-outline');if(outline)outline.insertAdjacentHTML('beforeend',`<div class="margin-memo" aria-hidden="true"><span class="memo-clip">${paperclip()}</span><span>notiz an mich:</span><strong>ich check<br>das schon.</strong><span class="memo-star">☆</span></div>`);
 }
}

mountCollage();
