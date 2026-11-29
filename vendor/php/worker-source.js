import { PHP, loadPHPRuntime } from '@php-wasm/universal';
// The Asyncify build also works in browsers without JSPI or special headers.
import * as loader from './node_modules/@php-wasm/web-8-4/asyncify/php_8_4.js';
let runtime;
async function phpInstance(){
 if(!runtime)runtime=(async()=>{const php=new PHP(await loadPHPRuntime(loader));php.mkdir('/www');return php;})();
 return runtime;
}
self.onmessage=async event=>{
 const {id,code,method='GET',fields=[]}=event.data;
 try{
  const php=await phpInstance();self.postMessage({id,type:'ready'});
  php.writeFile('/www/index.php',code);
  const params=new URLSearchParams(fields).toString();
  const response=await php.run({scriptPath:'/www/index.php',relativeUri:'/index.php'+(method==='GET'&&params?'?'+params:''),method,headers:method==='POST'?{'content-type':'application/x-www-form-urlencoded'}:{},...(method==='POST'?{body:params}:{})});
  const output=response.text;
  if(output.length>262144)throw new Error('Die Ausgabe ist zu groß. Begrenze sie auf ungefähr 250 KB.');
  self.postMessage({id,type:'result',html:output,errors:response.errors||'',exitCode:response.exitCode});
 }catch(error){const raw=error.message||String(error);const message=(raw.includes('=== Stderr ===')?raw.split('=== Stderr ===').pop():raw).trim().replaceAll('/www/index.php','index.php');self.postMessage({id,type:'error',message});}
};
