(()=>{'use strict';
for(const panel of document.querySelectorAll('[data-share-url]')){
 const url=panel.dataset.shareUrl,title=panel.dataset.shareTitle,input=panel.querySelector('.atlas-share-url'),status=panel.querySelector('.atlas-share-status'),copy=panel.querySelector('[data-share-copy]'),share=panel.querySelector('[data-share-native]');
 const announce=message=>{status.textContent=message;};
 copy.addEventListener('click',async()=>{try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);announce('Bağlantı kopyalandı.');return;}}catch{}input.focus();input.select();input.setSelectionRange(0,input.value.length);try{if(document.execCommand('copy')){announce('Bağlantı kopyalandı.');return;}}catch{}announce('Bağlantı seçildi. Kopyalamak için Ctrl+C veya telefonun kopyala seçeneğini kullan.');});
 if(typeof navigator.share==='function'){share.hidden=false;share.addEventListener('click',async()=>{try{await navigator.share({title,url});announce('Paylaşım işlemi tamamlandı.');}catch(e){if(e.name!=='AbortError')announce('Paylaşım açılamadı. Bağlantıyı kopyalayabilirsin.');}});}
}
})();