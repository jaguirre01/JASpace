/* Direcciones donde el proyecto solo se ofrece para descargar.
   En ellas el álbum no se abre: lleva a la página de descarga.
   Las copias descargadas o publicadas por otras personas no se ven afectadas. */
(()=>{
const SOLO_DESCARGA=['jaguirre01.github.io'];
if(!SOLO_DESCARGA.includes(location.hostname))return;
document.documentElement.dataset.sitio='descarga';
const destino=document.currentScript.dataset.destino;
if(destino)location.replace(new URL(destino,location.href.split('#')[0]));
})();
