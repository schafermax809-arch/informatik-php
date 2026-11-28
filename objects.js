'use strict';
// A small visual response; the objects remain standard accessible links.
document.addEventListener('pointerover',event=>{const phone=event.target.closest('.phone-object');if(!phone)return;phone.querySelector('.phone-ok').textContent='LOS GEHT’S.';});
document.addEventListener('pointerout',event=>{const phone=event.target.closest('.phone-object');if(!phone||phone.contains(event.relatedTarget))return;phone.querySelector('.phone-ok').textContent='QUIZ?  [OK]';});
