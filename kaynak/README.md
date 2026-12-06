# fx.js kaynağı

`/fx.js` bu dosyadan üretilir (küçültülmüş paket).

Yeniden üretmek için three.js, GSAP ve Lenis depolarını `../ext/libs/` altına klonla ve şunu çalıştır:

    bun build kaynak/fx.js --minify --target=browser --format=esm --outfile=fx.js
