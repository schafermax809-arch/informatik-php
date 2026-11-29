'use strict';
try{document.documentElement.dataset.theme=localStorage.getItem('php-lernwerkstatt-theme-v1')==='collage'?'collage':'blue';}catch{document.documentElement.dataset.theme='blue';}
try{document.documentElement.dataset.layout=localStorage.getItem('php-lernwerkstatt-layout-v1')==='pages'?'pages':'scroll';}catch{document.documentElement.dataset.layout='scroll';}
