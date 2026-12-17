/* Modelo de datos. No toca la pantalla ni la red, así que se puede probar con Node. */
(()=>{
const VERSION=1, MAX_FOTO=400000;
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const nuevoId=()=>Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);

/* Áreas: nombre, color, ilustración por defecto */
const AREAS=[['Relaciones','#d8324f','cena'],['Experiencias','#d95a17','volcan'],['Crecimiento personal','#5b3fc4','libro'],['Trabajo','#1763c7','escalera'],['Salud','#0c8050','camino'],['Dinero y hogar','#a06600','frasco']];
const area=n=>AREAS.find(a=>norm(a[0])===norm(n))||[n||'Sin área','#7a5565','tazas'];

/* Fechas siempre como texto AAAA-MM-DD en hora local */
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fecha=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');if(!m)return null;const d=new Date(+m[1],m[2]-1,+m[3]);return iso(d)===s?d:null};

const texto=(v,n)=>String(v??'').trim().slice(0,n);
const dia=v=>fecha(v)?v:'';
const id=v=>/^[\w-]{1,40}$/.test(v??'')?String(v):nuevoId();
const foto=v=>{v=String(v??'');return v.length<=MAX_FOTO&&/^(data:image\/(jpeg|png|webp);base64,[\w+/=]+|https:\/\/[^\s"'<>]+)$/.test(v)?v:''};
const anio=(v,d)=>Number.isInteger(+v)&&+v>=2000&&+v<=2100?+v:d;

function nuevo({modo='individual',p1='Yo',p2='',anio:a=new Date().getFullYear()}={}){
 const dos=modo==='pareja';
 return{version:VERSION,modo,ajustes:{titulo:(dos?'Nuestro ':'Mi ')+a,frase:dos?'Lo que soñamos juntos también lo planeamos juntos.':'Lo que pongo a la vista se vuelve más fácil de cumplir.',anio:a,cita:'domingo',p1,p2:p2||'Mi pareja'},suenos:[],momentos:[]}}

function sueno(s,a){
 const unico=new Set();
 return{id:id(s.id),titulo:texto(s.titulo,80),area:texto(s.area,40),de:['p1','p2','juntos'].includes(s.de)?s.de:'p1',porque:texto(s.porque,300),fecha:dia(s.fecha),grande:!!s.grande,ilustracion:texto(s.ilustracion,30),foto:foto(s.foto),anio:anio(s.anio,a),cumplido:dia(s.cumplido),
  pasos:(Array.isArray(s.pasos)?s.pasos:[]).slice(0,60).map(p=>{let i=id(p?.id);if(unico.has(i))i=nuevoId();unico.add(i);return{id:i,texto:texto(p?.texto,120),fecha:dia(p?.fecha),listo:p?.listo===true}}).filter(p=>p.texto)}}

/* Recibe cualquier JSON y devuelve un álbum válido, o explica por qué no puede. */
function normalizar(x){
 if(!x||typeof x!=='object'||!Array.isArray(x.suenos))throw Error('Este archivo no es un álbum: falta la lista "suenos".');
 if(+x.version>VERSION)throw Error('Este álbum es de una versión más nueva. Actualiza la aplicación.');
 const b=nuevo({modo:x.modo==='pareja'?'pareja':'individual'}),a=x.ajustes||{},n=anio(a.anio,b.ajustes.anio),vistos=new Set();
 return{version:VERSION,modo:b.modo,
  ajustes:{titulo:texto(a.titulo,40)||b.ajustes.titulo,frase:a.frase==null?b.ajustes.frase:texto(a.frase,160),anio:n,cita:texto(a.cita,12)||'domingo',p1:texto(a.p1,24)||'Yo',p2:texto(a.p2,24)||'Mi pareja'},
  suenos:x.suenos.filter(s=>s&&texto(s.titulo,80)).map(s=>{const r=sueno(s,n);if(vistos.has(r.id))r.id=nuevoId();vistos.add(r.id);return r}),
  momentos:(Array.isArray(x.momentos)?x.momentos:[]).filter(m=>m&&texto(m.texto,400)).map(m=>({id:id(m.id),fecha:dia(m.fecha),texto:texto(m.texto,400)}))}}

/* Cada cambio es una operación pequeña: se aplica en pantalla y se repite sobre la copia de la nube. */
function aplicar(d,o){
 const s=d.suenos.find(s=>s.id===o.id);
 switch(o.accion){
  case'paso':{const p=s?.pasos.find(p=>p.id===o.paso);if(p)p.listo=o.listo;break}
  case'cumplir':if(s)s.cumplido=o.fecha;break;
  case'guardar':{const n=sueno(o.sueno,d.ajustes.anio),i=d.suenos.findIndex(x=>x.id===n.id);i<0?d.suenos.push(n):d.suenos[i]=n;break}
  case'borrar':d.suenos=d.suenos.filter(x=>x.id!==o.id);break;
  case'momento':if(!d.momentos.some(m=>m.id===o.momento.id))d.momentos.push(o.momento);break;
  case'borrarMomento':d.momentos=d.momentos.filter(m=>m.id!==o.id);break;
  case'ajustes':d.modo=o.modo;d.ajustes={...d.ajustes,...o.ajustes};break;
  case'reemplazar':return normalizar(o.datos);
  default:throw Error('Operación desconocida: '+o.accion)}
 return d}

const avance=s=>s.cumplido?100:s.pasos.length?Math.round(100*s.pasos.filter(p=>p.listo).length/s.pasos.length):0;
const copia=x=>JSON.parse(JSON.stringify(x));
globalThis.Album={...globalThis.Album,VERSION,MAX_FOTO,AREAS,area,norm,nuevoId,iso,fecha,nuevo,normalizar,aplicar,avance,copia};
})();
