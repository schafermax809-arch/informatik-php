'use strict';
// A small interactive ASCII trace, deliberately separate from the PHP simulator.
let packetRun=0;
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-packet-value]');if(!button)return;
 const value=Number(button.dataset.packetValue),run=++packetRun;
 const field=document.querySelector('#packet-state');if(!field)return;
 document.querySelectorAll('[data-packet-value]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 const stages=[`> Sende ${value} € an den Server …`,`> if (${value} >= 100) : ${value>=100?'TRUE':'FALSE'}`,`> Antwort: ${value>=100?value*0.9:value} € ${value>=100?'[10 % Rabatt]':'[ohne Rabatt]'}`];
 field.textContent=stages[0];let index=1;
 const next=()=>{if(run!==packetRun||!field.isConnected)return;field.textContent=stages[index++];if(index<stages.length)setTimeout(next,650);};
 setTimeout(next,650);
});
