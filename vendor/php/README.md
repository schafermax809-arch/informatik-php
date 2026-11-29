# PHP im Browser

PHP 8.4.27 aus @php-wasm/web-8-4 und @php-wasm/universal, jeweils Version 3.1.66 (WordPress Playground). GPL-2.0-or-later. Der Asyncify-Build wird erst beim ersten PHP-Aufruf geladen. Keine CDN-Abhängigkeit und keine WordPress-Installation.

Quellen: https://github.com/WordPress/wordpress-playground/tree/d8fce746d38e168e6929b1289940339403293679
Dokumentation: https://developer.wordpress.org/playground/developers/architecture/php-wasm-packages/

Build: worker-source.js mit esbuild 0.28.2, Browser/ES2022/ES-Modul; php_8_4.wasm liegt unverändert im vom Loader erwarteten Verzeichnis 8_4_27.

Reproduzieren: In diesem Ordner `npm install --ignore-scripts`, danach `npm run build`. Die Pakete sind exakt gepinnt; der vollständige vorgelagerte Quellstand ist oben verlinkt. Die unveränderte WASM-Datei und der gebündelte Worker gehören gemeinsam zum Release.
