'use strict';
// Shared structured model: both diagrams describe the same editable algorithm.
(()=>{
let serial=0;
const clone=value=>JSON.parse(JSON.stringify(value));
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nameOK=name=>/^[A-Za-z_][A-Za-z_0-9]{0,23}$/.test(name)&&!['GLOBALS','_POST','_GET','_REQUEST','_SERVER','_ENV','_COOKIE','_FILES','_SESSION','this','true','false'].includes(name);
function prepare(raw){let count=0;function walk(list,depth){if(!Array.isArray(list)||depth>4)throw Error('Höchstens vier verschachtelte Entscheidungen sind möglich.');return list.map(n=>{if(++count>40||!n||!['input','assign','if','output'].includes(n.type))throw Error('Ein Ablauf darf höchstens 40 gültige Bausteine enthalten.');const out={id:'b'+(++serial),type:n.type};for(const key of ['name','expression','condition'])if(key in n){if(typeof n[key]!=='string'||n[key].length>160)throw Error('Eine Beschriftung ist zu lang.');out[key]=n[key];}if(n.type==='input')out.value=Number.isFinite(Number(n.value))?Number(n.value):0;if(n.type==='if'){out.yes=walk(n.yes||[],depth+1);out.no=walk(n.no||[],depth+1);}return out;});}return walk(raw,0);}
function locate(tree,id){for(let i=0;i<tree.length;i++){const node=tree[i];if(node.id===id)return{node,list:tree,index:i};if(node.type==='if'){const found=locate(node.yes,id)||locate(node.no,id);if(found)return found;}}return null;}
function flatten(tree){return tree.flatMap(n=>[n,...(n.type==='if'?[...flatten(n.yes),...flatten(n.no)]:[])]);}
function expression(source,env,syntaxOnly=false){
 if(typeof source!=='string'||!source.trim())throw Error('Ergänze den fehlenden Ausdruck.');if(source.length>160)throw Error('Der Ausdruck ist zu lang.');
 const tokens=[];let i=0;
 while(i<source.length){const rest=source.slice(i);const m=/^(\s+|(?:\d+(?:\.\d*)?|\.\d+)|\$?[A-Za-z_]\w*|===|!==|>=|<=|==|!=|&&|\|\||[+\-*/%()<>!])/.exec(rest);if(!m)throw Error('Unbekanntes Zeichen: '+rest[0]+'. Nutze Zahlen, Variablen und Rechen- oder Vergleichszeichen.');if(!/^\s/.test(m[0]))tokens.push(m[0]);i+=m[0].length;}
 if(tokens.includes('===')||tokens.includes('!=='))throw Error('Nutze im Builder für Zahlenvergleiche == oder !=. Strikte PHP-Typvergleiche gehören in den Codeeditor.');if(tokens.length>100)throw Error('Der Ausdruck ist zu komplex.');let at=0,depth=0;
 const priorities={'||':1,'&&':2,'==':3,'!=':3,'===':3,'!==':3,'<':4,'>':4,'<=':4,'>=':4,'+':5,'-':5,'*':6,'/':6,'%':6};
 function atom(){if(++depth>30)throw Error('Zu viele Klammern.');let t=tokens[at++],v;if(t==='('){v=parse(1);if(tokens[at++]!==')')throw Error('Eine schließende Klammer fehlt.');}else if(['!','-','+'].includes(t)){const x=atom();v=t==='!'?e=>!x(e):t==='-'?e=>-Number(x(e)):e=>Number(x(e));}else if(t&&/^(?:\d|\.)/.test(t)){const number=Number(t);v=()=>number;}else if(t==='true'||t==='false')v=()=>t==='true';else if(t&&/^\$?[A-Za-z_]/.test(t)){const key=t.replace(/^\$/,'');v=e=>{if(!Object.hasOwn(e,key))throw Error('Variable '+key+' wurde noch nicht gesetzt.');return e[key];};}else throw Error('Hier fehlt eine Zahl, Variable oder Klammer.');depth--;return v;}
 function apply(op,a,b){switch(op){case'+':return Number(a)+Number(b);case'-':return a-b;case'*':return a*b;case'/':if(Number(b)===0)throw Error('Division durch null.');return a/b;case'%':if(Math.trunc(Number(b))===0)throw Error('Division durch null.');return Math.trunc(a)%Math.trunc(b);case'<':return a<b;case'>':return a>b;case'<=':return a<=b;case'>=':return a>=b;case'==':return Number(a)===Number(b);case'!=':return Number(a)!==Number(b);case'===':return a===b;case'!==':return a!==b;case'&&':return Boolean(a)&&Boolean(b);case'||':return Boolean(a)||Boolean(b);}}
 function parse(min){let v=atom();while(priorities[tokens[at]]>=min){const op=tokens[at++],right=parse(priorities[op]+1),left=v;v=op==='&&'?e=>Boolean(left(e))&&Boolean(right(e)):op==='||'?e=>Boolean(left(e))||Boolean(right(e)):e=>apply(op,left(e),right(e));}return v;}
 const evaluate=parse(1);if(at!==tokens.length)throw Error('Prüfe den Ausdruck bei „'+tokens[at]+'“. Zuweisungen gehören in einen Berechnungsbaustein.');if(syntaxOnly)return true;const result=evaluate(env);if(typeof result==='number'&&!Number.isFinite(result))throw Error('Das Ergebnis ist keine endliche Zahl.');return result;
}
function run(tree,values={}){const env=Object.create(null),outputs=[],trace=[];let current=null;function sequence(list){for(const n of list){current=n;trace.push(n.id);if(n.type==='input'){if(!nameOK(n.name))throw Error('Ungültiger Variablenname. Nutze zum Beispiel anzahl oder preis.');const value=Object.hasOwn(values,n.name)?values[n.name]:n.value;if(value===''||!Number.isFinite(Number(value)))throw Error('Eingabe '+n.name+' braucht eine gültige Zahl.');env[n.name]=Number(value);}else if(n.type==='assign'){if(!nameOK(n.name))throw Error('Ungültiger Variablenname im Berechnungsbaustein.');env[n.name]=expression(n.expression,env);}else if(n.type==='output')outputs.push(expression(n.expression,env));else sequence(expression(n.condition,env)?n.yes:n.no);}}try{sequence(tree);return{env,outputs,trace};}catch(error){return{env,outputs,trace,error:error.message,nodeId:current?.id};}}
function phpExpr(text){return text.replace(/\$?[A-Za-z_]\w*/g,w=>['true','false'].includes(w)?w:'$'+w.replace(/^\$/,''));}
function toPHP(tree){
 const nodes=flatten(tree),inputs=nodes.filter(n=>n.type==='input');
 for(const n of nodes){if(['input','assign'].includes(n.type)&&!nameOK(n.name))throw Error('Ergänze zuerst gültige Variablennamen.');if(n.type==='if')expression(n.condition,{},true);if(['assign','output'].includes(n.type))expression(n.expression,{},true);}
 const forms=[...new Map(inputs.map(n=>[n.name,n])).values()];
 const declarations='';
 function emit(list,level=0){return list.map(n=>{const p='    '.repeat(level);if(n.type==='input')return p+`$${n.name} = (float) ($_POST["${n.name}"] ?? ${Number(n.value)});`;if(n.type==='assign')return p+`$${n.name} = ${phpExpr(n.expression)};`;if(n.type==='output')return p+`echo "<p>Ausgabe: " . htmlspecialchars((string) (${phpExpr(n.expression)}), ENT_QUOTES, "UTF-8") . "</p>";`;return p+`if (${phpExpr(n.condition)}) {\n`+emit(n.yes,level+1)+'\n'+p+'}'+(n.no.length?' else {\n'+emit(n.no,level+1)+'\n'+p+'}':'');}).join('\n');}
 return '<h1>Mein Ablauf</h1>\n'+(forms.length?'<form method="post" action="">\n'+forms.map(n=>`  <label>${n.name} <input type="number" step="any" name="${n.name}" value="<?= htmlspecialchars((string) ($_POST["${n.name}"] ?? ${Number(n.value)}), ENT_QUOTES, 'UTF-8') ?>" required></label><br>`).join('\n')+'\n  <button>Berechnen</button>\n</form>\n':'')+'<?php\n'+emit(tree)+'\n?>';
}
const typeNames={input:'Eingabe',assign:'Berechnung',if:'Entscheidung',output:'Ausgabe'};
function label(n){return n.type==='input'?'Eingabe: '+(n.name||'…'):n.type==='assign'?(n.name||'…')+' = '+(n.expression||'…'):n.type==='if'?(n.condition||'Bedingung ergänzen')+'?':'Ausgabe: '+(n.expression||'…');}
function lines(text,max=29){const result=[];for(const word of String(text).split(/\s+/)){const chunks=word.match(new RegExp('.{1,'+max+'}','g'))||[''];for(const chunk of chunks){if(!result.length||result[result.length-1].length+chunk.length+1>max)result.push(chunk);else result[result.length-1]+=' '+chunk;}}return result;}
function place(tree,slot,item){
 const next=clone(tree);let destination;
 if(!slot.parent&&slot.branch==='root')destination=next;
 else {const parent=locate(next,slot.parent)?.node;if(parent?.type!=='if'||!['yes','no'].includes(slot.branch))throw Error('Diese Einfügestelle ist nicht mehr verfügbar.');destination=parent[slot.branch];}
 let index=Number(slot.index);if(!Number.isInteger(index)||index<0||index>destination.length)throw Error('Ungültige Einfügestelle.');let node;
 if(item.id){const source=locate(next,item.id);if(!source)throw Error('Der Baustein ist nicht mehr vorhanden.');if(flatten([source.node]).some(n=>n.id===slot.parent))throw Error('Ein Baustein kann nicht in seinen eigenen Zweig verschoben werden.');node=source.node;if(source.list===destination&&source.index<index)index--;source.list.splice(source.index,1);}
 else {const type=item.type;if(!['assign','input','if','output'].includes(type))throw Error('Unbekannter Baustein.');node=prepare([type==='if'?{type,condition:'',yes:[],no:[]}:type==='input'?{type,name:'anzahl',value:1}:type==='assign'?{type,name:'preis',expression:''}:{type,expression:'preis'}])[0];}
 destination.splice(index,0,node);prepare(next);return{tree:next,id:node.id};
}
function svg(tree,mode,{selected='',trace=[],interactive=false}={}){
 const out=[],slots=[],visited=new Set(trace);let marker='diagram-arrow';
 const slot=(x,y,w,h,parent,branch,index,empty=false)=>{if(interactive)slots.push(`<g role="button" tabindex="-1" aria-label="Hier einfügen: ${branch==='root'?'Hauptablauf':branch==='yes'?'Ja-Zweig':'Nein-Zweig'}, Position ${index+1}" data-drop-parent="${parent}" data-drop-branch="${branch}" data-drop-index="${index}" class="diagram-drop${empty?' slot-empty':''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle">${empty?'Baustein hierher ziehen':'+ Hier einfügen'}</text></g>`);};
 const line=(x,y,x2,y2,arrow=false)=>out.push(`<path d="M${x} ${y} L${x2} ${y2}" class="diagram-line"${arrow?' marker-end="url(#'+marker+')"':''}/>`);
 const text=(value,x,y,max=29,anchor='middle')=>out.push(`<text x="${x}" y="${y}" text-anchor="${anchor}" class="diagram-text">${lines(value,max).map((s,i)=>`<tspan x="${x}" dy="${i?18:0}">${escape(s)}</tspan>`).join('')}</text>`);
 const group=n=>out.push(`<g role="button" tabindex="0" aria-label="${escape(typeNames[n.type]+': '+label(n))}" data-diagram-node="${n.id}" class="diagram-node node-${n.type}${selected===n.id?' is-selected':''}${visited.has(n.id)?' is-visited':''}"><title>${escape(label(n))}</title>`);
 let width,height;
 if(mode==='pap'){
  function measure(list){return{width:Math.max(260,...list.map(n=>n.type==='if'?measure(n.yes).width+measure(n.no).width+60:260)),height:list.reduce((sum,n)=>sum+(n.type==='if'?Math.max(measure(n.yes).height,measure(n.no).height,24)+190:112),0)};}
  function sequence(list,cx,y,parent='',branch='root'){for(const [index,n] of list.entries()){slot(cx-108,y+2,216,24,parent,branch,index);line(cx,y,cx,y+28,true);y+=28;group(n);if(n.type==='if'){
    const wrapped=lines(label(n),18),dh=Math.max(96,wrapped.length*34+38),mid=y+dh/2;
    out.push(`<polygon points="${cx},${y} ${cx+120},${mid} ${cx},${y+dh} ${cx-120},${mid}" class="diagram-shape"/>`);text(label(n),cx,mid-(wrapped.length-1)*9+5,18);out.push('</g>');
    const left=measure(n.yes),right=measure(n.no),total=left.width+right.width+60,lc=cx-total/2+left.width/2,rc=cx+total/2-right.width/2,by=y+dh+24;
    line(cx-120,mid,lc,mid);line(lc,mid,lc,by);line(cx+120,mid,rc,mid);line(rc,mid,rc,by);text('Ja',cx-142,mid-12,10);text('Nein',cx+150,mid-12,10);
    const ly=sequence(n.yes,lc,by,n.id,'yes'),ry=sequence(n.no,rc,by,n.id,'no'),join=Math.max(ly,ry)+38;line(lc,ly,lc,join);line(rc,ry,rc,join);line(lc,join,rc,join);out.push(`<circle cx="${cx}" cy="${join}" r="3" fill="#30456d"/>`);y=join;
   }else{
    const h=Math.max(64,lines(label(n),29).length*18+20);
    out.push(n.type==='assign'?`<rect x="${cx-120}" y="${y}" width="240" height="${h}" class="diagram-shape"/>`:`<polygon points="${cx-104},${y} ${cx+128},${y} ${cx+104},${y+h} ${cx-128},${y+h}" class="diagram-shape"/>`);text(label(n),cx,y+23,29);out.push('</g>');y+=h;
   }}if(interactive){slot(cx-108,y+2,216,26,parent,branch,list.length,!list.length);line(cx,y,cx,y+30);y+=30;}return y;}
  width=measure(tree).width+70;const cx=width/2;out.push(`<rect x="${cx-65}" y="16" width="130" height="44" rx="22" class="diagram-terminal"/>`);text('Start',cx,44);const end=sequence(tree,cx,60);line(cx,end,cx,end+34,true);out.push(`<rect x="${cx-65}" y="${end+34}" width="130" height="44" rx="22" class="diagram-terminal"/>`);text('Ende',cx,end+62);height=end+100;
 }else{
  function measure(list){return{width:Math.max(230,...list.map(n=>n.type==='if'?measure(n.yes).width+measure(n.no).width:230)),height:list.length?list.reduce((sum,n)=>sum+(n.type==='if'?88+Math.max(measure(n.yes).height,measure(n.no).height):Math.max(62,lines(label(n),32).length*18+20)),interactive?(list.length+1)*26:0):interactive?64:50};}
  function sequence(list,x,y,w,parent='',branch='root'){if(!list.length){const h=interactive?64:50;out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="diagram-empty"/>`);if(interactive)slot(x+6,y+12,w-12,40,parent,branch,0,true);else text('keine Anweisung',x+w/2,y+30,30);return y+h;}
   for(const [index,n] of list.entries()){if(interactive){slot(x+6,y+1,w-12,24,parent,branch,index);y+=26;}group(n);if(n.type==='if'){
    const left=measure(n.yes),right=measure(n.no),split=w*left.width/(left.width+right.width),bh=Math.max(left.height,right.height);
    out.push(`<rect x="${x}" y="${y}" width="${w}" height="88" class="diagram-shape"/><path d="M${x} ${y} L${x+split} ${y+88} L${x+w} ${y}" class="diagram-line"/>`);text(n.condition||'Bedingung ergänzen',x+w/2,y+19,Math.max(26,Math.floor(w/10)));text('Ja',x+20,y+75,10,'start');text('Nein',x+w-20,y+75,10,'end');out.push('</g>');
    out.push(`<rect x="${x}" y="${y+88}" width="${split}" height="${bh}" class="diagram-empty"/><rect x="${x+split}" y="${y+88}" width="${w-split}" height="${bh}" class="diagram-empty"/>`);
    sequence(n.yes,x,y+88,split,n.id,'yes');sequence(n.no,x+split,y+88,w-split,n.id,'no');y+=88+bh;
   }else{const h=Math.max(62,lines(label(n),32).length*18+20);out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="diagram-shape"/>`);text(label(n),x+w/2,y+24,Math.max(29,Math.floor(w/10)));out.push('</g>');y+=h;}}
   if(interactive){slot(x+6,y+1,w-12,24,parent,branch,list.length);y+=26;}return y;}
  const size=measure(tree);width=size.width+40;height=sequence(tree,20,20,size.width)+20;
 }
 const style=`.diagram-line{fill:none;stroke:#30456d;stroke-width:1.7}.diagram-shape{fill:#f6f8fd;stroke:#30456d;stroke-width:1.7}.node-input .diagram-shape,.node-output .diagram-shape{fill:#eef2ff}.node-if .diagram-shape{fill:#fff6df}.diagram-terminal{fill:#e7ecff;stroke:#30456d;stroke-width:1.7}.diagram-empty{fill:#fff;stroke:#30456d;stroke-width:1.7}.diagram-text{font:14px Arial,sans-serif;fill:#182845;pointer-events:none}.diagram-node{cursor:pointer}.is-visited>.diagram-shape{fill:#e0f3e9;stroke:#277248;stroke-width:2.5}.is-selected>.diagram-shape,.diagram-node:focus>.diagram-shape{stroke:#293ef0;stroke-width:3.5}`;
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="${interactive?'group':'img'}" aria-labelledby="diagram-title"><title id="diagram-title">${mode==='pap'?'Programmablaufplan':'Struktogramm'} deines Ablaufs</title><style>${style}</style><defs><marker id="${marker}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10Z" fill="#30456d"/></marker></defs>${out.join('')}${slots.join('')}</svg>`;
}
window.DiagramCore={clone,prepare,locate,flatten,expression,run,toPHP,svg,place,label,typeNames,nameOK};
})();
