import {build} from 'esbuild';
import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('8_4_27',{recursive:true});
await build({entryPoints:['worker-source.js'],outfile:'worker.js',bundle:true,platform:'browser',format:'esm',target:'es2022',minify:true,legalComments:'linked',external:['events','worker_threads']});
await copyFile('node_modules/@php-wasm/web-8-4/asyncify/8_4_27/php_8_4.wasm','8_4_27/php_8_4.wasm');
await copyFile('node_modules/@php-wasm/web-8-4/LICENSE','LICENSE');
