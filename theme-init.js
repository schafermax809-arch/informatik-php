'use strict';
try{document.documentElement.dataset.theme=localStorage.getItem('php-lernwerkstatt-theme-v1')==='blue'?'blue':'collage';}catch{document.documentElement.dataset.theme='collage';}
try{document.documentElement.dataset.layout=localStorage.getItem('php-lernwerkstatt-layout-v1')==='pages'?'pages':'scroll';}catch{document.documentElement.dataset.layout='scroll';}
