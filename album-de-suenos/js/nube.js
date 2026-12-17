/* Sincronización opcional: un archivo JSON en un repositorio privado de GitHub.
   No hay servidor propio. El navegador habla directo con api.github.com. */
(()=>{
const API='https://api.github.com';
class Choque extends Error{}
async function pedir(c,ruta,op={}){
 const r=await fetch(API+'/repos/'+c.repo+ruta,{...op,cache:'no-store',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}});
 if(r.ok)return r.json();
 if(r.status===404)return null;
 if(r.status===409||r.status===422)throw new Choque('El álbum cambió en otro dispositivo');
 if(r.status===401)throw Error('El token no es válido o ya venció');
 if(r.status===403||r.status===429)throw Error('GitHub no dio permiso. Revisa que el token tenga Contents en lectura y escritura.');
 throw Error('GitHub respondió con el error '+r.status)}
const aBase64=t=>{const b=new TextEncoder().encode(t);let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)};
const deBase64=t=>new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0)));

async function revisar(c){
 if(!/^[\w.-]+\/[\w.-]+$/.test(c.repo))throw Error('Escribe el repositorio como usuario/nombre');
 const r=await pedir(c,'');
 if(!r)throw Error('No encuentro ese repositorio con este token');
 if(!r.private)throw Error('Ese repositorio es público y cualquiera vería tus metas. Usa uno privado.')}
/* Devuelve {datos, sha}, o null si el archivo todavía no existe. */
async function leer(c){
 const r=await pedir(c,'/contents/album.json');if(!r)return null;
 let b=r.content;
 if(!b&&r.size)b=(await pedir(c,'/git/blobs/'+r.sha))?.content; // archivos de más de 1 MB
 let datos;try{datos=JSON.parse(deBase64(b||''))}catch{throw Error('album.json está dañado. Recupera una versión anterior desde el historial de GitHub.')}
 return{datos,sha:r.sha}}
const escribir=(c,datos,sha)=>pedir(c,'/contents/album.json',{method:'PUT',body:JSON.stringify({message:'Actualiza el álbum',content:aBase64(JSON.stringify(datos,null,1)),...(sha&&{sha})})}).then(r=>{if(!r)throw Error('El token no puede escribir en ese repositorio')});

/* El enlace de conexión viaja después de #, que el navegador no envía al servidor. */
const enlace=c=>location.href.split('#')[0]+'#conectar='+encodeURIComponent(aBase64(JSON.stringify({repo:c.repo,token:c.token})));
const deEnlace=h=>{const m=/^#conectar=(.+)/.exec(h);if(!m)return null;const c=JSON.parse(deBase64(decodeURIComponent(m[1])));return{repo:String(c.repo),token:String(c.token)}};
globalThis.Album={...globalThis.Album,nube:{Choque,revisar,leer,escribir,enlace,deEnlace}};
})();
