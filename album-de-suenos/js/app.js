/* Pantalla: pinta el álbum y convierte cada acción en una operación del modelo. */
(()=>{
if(document.documentElement.dataset.sitio)return; // ver js/sitio.js
const {ARTE,dibujo,AREAS,area,norm,nuevoId,iso,fecha,nuevo,normalizar,aplicar,avance,copia,ejemplos,nube,MAX_FOTO}=Album;
const $=i=>document.getElementById(i), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const enClaude=!!window.claude?.use; // vista previa dentro de Claude: sin red ni descargas directas
const guarda=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}, lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const hoy=()=>iso(new Date), corta=s=>{const d=fecha(s);return d?`${d.getDate()} ${MES[d.getMonth()]} ${d.getFullYear()}`:''};

/* Estado */
let D=null, ejemplo=!!lee('album-ejemplo'), con=lee('album-nube'), cola=lee('album-cola')||[];
try{const x=lee('album-datos');if(x)D=normalizar(x)}catch{}
let fDe='todos', fArea='', fAnio=null, abierto=null, editando=null, recien=null, ocupado=false, fallo='', ultima=null, espera, fotoNueva='';
const dos=()=>D.modo==='pareja', quien=s=>({p1:D.ajustes.p1,p2:D.ajustes.p2,juntos:'Juntos'})[s.de];

/* Guardar */
function persistir(){if(!guarda('album-datos',D))avisar('No queda espacio en este navegador. Quita alguna foto y descarga una copia.');guarda('album-ejemplo',ejemplo||null);guarda('album-cola',cola.length?cola:null)}
function cambiar(o,msg,deshacer){D=aplicar(D,o);ejemplo=false;if(con){cola.push(o);clearTimeout(espera);espera=setTimeout(sincronizar,900)}persistir();pintar();if(msg)avisar(msg,deshacer)}
async function sincronizar(){
 if(!con||ocupado)return;ocupado=true;const c=con;
 try{
  for(let i=0;;i++){
   const r=await nube.leer(c),n=cola.length;let base=r?normalizar(r.datos):copia(D);
   if(r)for(const o of copia(cola.slice(0,n)))base=aplicar(base,o);
   if(n||!r)try{await nube.escribir(c,base,r?.sha)}catch(e){if(e instanceof nube.Choque&&i<4)continue;throw e}
   if(con!==c)return;
   cola.splice(0,n);for(const o of copia(cola))base=aplicar(base,o);
   D=base;fallo='';ultima=new Date;break}
  persistir();if(!document.querySelector('#dform[open],#dajustes[open]')&&document.activeElement?.id!=='momento')pintar()
 }catch(e){const t=e instanceof TypeError?'Sin conexión':e.message;if(fallo!==t&&t!=='Sin conexión')avisar(t);fallo=t}
 finally{ocupado=false;if(D)pintarEstado();if(con&&cola.length&&!fallo){clearTimeout(espera);espera=setTimeout(sincronizar,900)}}}
async function conectar(c){
 await nube.revisar(c);const r=await nube.leer(c),antes=D&&{D,ejemplo};
 if(r)D=normalizar(r.datos);else if(!D)throw Error('Ese repositorio todavía no tiene un álbum');
 con=c;cola=[];fallo='';ejemplo=false;fAnio=null;guarda('album-nube',c);if(r)ultima=new Date;persistir();pintar();
 if(!r)await sincronizar();
 if(fallo)throw Error(fallo);
 avisar(r?'Álbum sincronizado':'Álbum guardado en tu repositorio',r&&antes&&!antes.ejemplo?()=>{desconectar();D=antes.D;persistir();pintar()}:null)}
function desconectar(){con=null;cola=[];fallo='';ultima=null;guarda('album-nube',null);guarda('album-cola',null)}

/* Dibujos */
const motivo=s=>ARTE[s.ilustracion]?s.ilustracion:area(s.area)[2];
const arte=s=>dibujo(motivo(s))+(s.foto?`<img src="${esc(s.foto)}" alt="" referrerpolicy="no-referrer">`:'');
const mata=(f,n)=>`<svg class="mata ${n?'golpe':''}" viewBox="0 0 170 110" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"><circle cx="55" cy="55" r="51"/><circle cx="55" cy="55" r="31" stroke-width="2"/><path d="M106 32q8-8 16 0t16 0 16 0 14 0M108 47q8-8 16 0t16 0 16 0 12 0M108 62q8-8 16 0t16 0 16 0 12 0M105 77q8-8 16 0t16 0 16 0 14 0"/></g><g fill="currentColor" font-family="Albert Sans,sans-serif" font-weight="700" text-anchor="middle"><text font-size="12.5" textLength="222" text-anchor="start"><textPath href="#aro">${dos()?'Cumplido, lo logramos, ':'Cumplido, lo logré, hoy '}</textPath></text><text x="55" y="53" font-size="14">${f.getDate()} ${MES[f.getMonth()]}</text><text x="55" y="69" font-size="14">${f.getFullYear()}</text></g></svg>`;
const valor=(v,x='')=>`<span class="valor" ${x} aria-label="Avance ${v} por ciento">${v}<small>%</small></span>`;

const delAnio=()=>D.suenos.filter(s=>fAnio==='todos'||s.anio===fAnio), esDe=(s,q)=>!dos()||q==='todos'||s.de===q;
function pintarEstado(){const e=$('estado');e.className=con?(fallo?'falla':'viva'):'local';e.textContent=con?(fallo?(fallo==='Sin conexión'?fallo:'Revisar conexión'):cola.length||ocupado?'Guardando':'Sincronizado'):'En este dispositivo';
 $('origen').textContent=con?(fallo?fallo+'. Tus cambios siguen guardados aquí.':ultima?'Última sincronización: '+ultima.toLocaleTimeString('es',{hour:'numeric',minute:'2-digit'}):'Conectando'):'Tus datos viven solo en este navegador. Descarga una copia de vez en cuando.'}
function filaPaso(p,s,t){const tarde=p.fecha&&!p.listo&&p.fecha<hoy();return`<label class="paso"><input type="checkbox" ${p.listo?'checked':''} data-s="${s.id}" data-p="${p.id}"><span>${esc(p.texto)}${t?`<small>${esc(s.titulo)}${dos()?', '+esc(quien(s)):''}</small>`:''}</span>${p.fecha?`<time class="${tarde?'tarde':''}">${corta(p.fecha)}</time>`:''}</label>`}

function pintar(){
 const hay=!!D;$('bienvenida').hidden=hay;$('inicio').hidden=$('principal').hidden=$('final').hidden=!hay;if(!hay){document.title='Álbum de sueños';return}
 const A=D.ajustes,par=dos();
 if(fAnio==null)fAnio=A.anio;if(!par)fDe='todos';
 document.documentElement.dataset.modo=D.modo;
 document.querySelectorAll('[data-uno]').forEach(e=>{const t=par?e.dataset.dos:e.dataset.uno;if(e.placeholder!==undefined)e.placeholder=t;else e.textContent=t});
 document.title=A.titulo;$('titulo').textContent=A.titulo;$('frase').textContent=A.frase;$('nombres').textContent=par?A.p1+' y '+A.p2:A.p1;$('fig2').style.display=par?'':'none';$('abrazo').style.display=par?'':'none';
 const del=D.suenos.filter(s=>s.anio===A.anio),hechos=del.filter(s=>s.cumplido).length,tot=del.length?Math.round(del.reduce((a,s)=>a+avance(s),0)/del.length):0;
 const ini=new Date(A.anio,0,1),fin=new Date(A.anio+1,0,1),h=fecha(hoy()),dias=Math.round(((h<ini?ini:fin)-h)/864e5);
 $('cuenta').innerHTML=[[del.length,del.length===1?'sueño':'sueños'],[hechos,hechos===1?'cumplido':'cumplidos'],h<fin?[dias,h<ini?(dias===1?'día para empezar':'días para empezar'):(dias===1?'día por delante':'días por delante')]:null].filter(Boolean).map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join('');
 $('total').textContent=tot+'%';$('astro').style.transform=`translateY(${12-tot*1.8}px)`;
 const anios=[...new Set([A.anio,...D.suenos.map(s=>s.anio)])].sort((a,b)=>b-a);if(fAnio!=='todos'&&!anios.includes(fAnio))fAnio=A.anio;
 $('anio').innerHTML=anios.map(a=>`<option value="${a}" ${fAnio===a?'selected':''}>Álbum ${a}</option>`).join('')+(anios.length>1?`<option value="todos" ${fAnio==='todos'?'selected':''}>Todos los años</option>`:'');
 const base=delAnio();
 $('quien').hidden=!par;
 $('quien').innerHTML=[['todos','Todos'],['p1',A.p1],['p2',A.p2],['juntos','Juntos']].map(([k,n])=>`<button type="button" data-q="${k}" aria-pressed="${k===fDe}">${esc(n)} <small>${base.filter(s=>esDe(s,k)).length}</small></button>`).join('');
 const otras=[...new Set(base.map(s=>s.area))].filter(a=>a&&!AREAS.some(x=>norm(x[0])===norm(a)));
 $('areas').innerHTML=`<button type="button" data-a="" aria-pressed="${!fArea}">Todas las áreas</button>`+[...AREAS.map(a=>a[0]),...otras].map(a=>`<button type="button" data-a="${esc(a)}" aria-pressed="${norm(a)===norm(fArea)}"><i style="--c:${area(a)[1]}"></i>${esc(a)} <small>${base.filter(s=>norm(s.area)===norm(a)&&esDe(s,fDe)).length}</small></button>`).join('');
 const V=base.filter(s=>esDe(s,fDe)&&(!fArea||norm(s.area)===norm(fArea)));
 $('album').innerHTML=V.map(s=>{const f=fecha(s.cumplido);return`<button type="button" class="pieza ${s.grande?'gran':''}" data-ver="${s.id}" style="--c:${area(s.area)[1]}"><span class="sello"><span class="arte">${arte(s)}${f?mata(f,recien===s.id):''}</span><span class="base"><span><h3>${esc(s.titulo)}</h3><p>${esc(par?quien(s):area(s.area)[0])}</p></span>${valor(avance(s))}</span></span></button>`}).join('')+`<button type="button" id="vacio" data-ir="nuevo"><b>+</b>${V.length?'Aquí cabe otro sueño':par?'Peguen la primera estampilla':'Pega la primera estampilla'}</button>`;
 recien=null;$('nota').hidden=!ejemplo;
 const pend=V.filter(s=>!s.cumplido).flatMap(s=>s.pasos.filter(p=>!p.listo).map(p=>[p,s])).sort(([a],[b])=>(a.fecha||'9')<(b.fecha||'9')?-1:(a.fecha||'9')>(b.fecha||'9')?1:0);
 $('lista').innerHTML=pend.slice(0,8).map(([p,s])=>filaPaso(p,s,1)).join('')||'<p>No hay pasos pendientes aquí. Abre un sueño y agrega el siguiente.</p>';
 $('resto').textContent=pend.length>8?`Los 8 más cercanos de ${pend.length}`:'';
 const dia=Math.max(0,['domingo','lunes','martes','miercoles','jueves','viernes','sabado'].indexOf(norm(A.cita)));
 let c;for(let m=0;m<3;m++){const p=new Date(h.getFullYear(),h.getMonth()+m,1);c=new Date(p.getFullYear(),p.getMonth(),1+(dia-p.getDay()+7)%7);if(c>=h)break}
 const largo=c.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});$('dia').textContent=+c===+h?'Es hoy':largo[0].toUpperCase()+largo.slice(1);
 $('postales').innerHTML=[...D.momentos].sort((a,b)=>a.fecha<b.fecha?1:-1).map(m=>`<div class="postal"><div><p>${esc(m.texto)}</p><small>${corta(m.fecha)}</small></div><button type="button" data-bm="${m.id}" aria-label="Borrar momento">×</button></div>`).join('');
 pintarEstado();if(abierto)ver(abierto,true)}

function ver(i,ya){
 const s=D.suenos.find(x=>x.id===i);if(!s){abierto=null;if($('dver').open)$('dver').close();return}
 abierto=i;const v=avance(s),f=fecha(s.cumplido),k=[i,s.cumplido,s.foto.length,motivo(s)].join();
 if(!ya||$('varte').dataset.k!==k){$('varte').dataset.k=k;$('varte').innerHTML=arte(s)+(f?mata(f,ya):'')}
 $('vinfo').innerHTML=`<div class="tope"><h2 id="vtit">${esc(s.titulo)}</h2><button type="button" class="cerrar" aria-label="Cerrar">×</button></div>
 <div class="datos">${dos()?`<span>${esc(quien(s))}</span>`:''}<span>${esc(area(s.area)[0])}</span>${s.fecha?`<span>Meta: ${corta(s.fecha)}</span>`:''}</div>
 ${s.porque?`<p style="font-size:18px">${esc(s.porque)}</p>`:''}
 <div style="--c:${area(s.area)[1]};display:flex;gap:14px;align-items:center"><div class="barra" style="flex:1"><i style="width:${v}%"></i></div>${valor(v,'style="font-size:30px"')}</div>
 <div>${s.pasos.map(p=>filaPaso(p,s)).join('')||'<p>Todavía no tiene pasos. Edítalo para agregar el primero.</p>'}</div>
 <div class="acciones">${s.cumplido?'<button type="button" class="tecla" data-x="reabrir">Quitar matasellos</button>':'<button type="button" class="sol" data-x="cumplir">Marcar como cumplido</button>'}<button type="button" class="tecla" data-x="editar">Editar</button><button type="button" class="rojo" data-x="borrar">Borrar</button></div>`;
 if(!$('dver').open){$('dver').showModal();$('dver').scrollTop=0}}

/* Formulario de sueño */
function filaEditable(p={}){const d=document.createElement('div');d.className='fp';d.dataset.id=p.id||nuevoId();d.dataset.listo=p.listo?'1':'';d.innerHTML='<input maxlength="120" aria-label="Paso" placeholder="Siguiente paso concreto"><input type="date" aria-label="Fecha del paso"><button type="button" aria-label="Quitar paso">×</button>';d.children[0].value=p.texto||'';d.children[1].value=p.fecha||'';d.children[2].onclick=()=>d.remove();$('f-pasos').append(d);return d}
$('bpaso').onclick=()=>filaEditable().children[0].focus();
$('f-pasos').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.fp input')){e.preventDefault();filaEditable().children[0].focus()}});
function pintarFoto(){$('fotoahora').innerHTML=(fotoNueva?`<img src="${esc(fotoNueva)}" alt="Foto elegida">`:'')+`<button type="button" class="tecla" id="belegir">${fotoNueva?'Cambiar foto':'Elegir foto'}</button>${fotoNueva?'<button type="button" class="rojo" id="bquitar">Quitar foto</button>':''}`;$('belegir').onclick=()=>$('farchivo').click();if($('bquitar'))$('bquitar').onclick=()=>{fotoNueva='';pintarFoto()}}
$('farchivo').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 const u=URL.createObjectURL(f);try{const im=new Image;im.src=u;await im.decode();let lado=900,d;do{const k=Math.min(1,lado/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);d=c.toDataURL('image/jpeg',.74);lado*=.8}while(d.length>Math.min(MAX_FOTO,170000)&&lado>200);fotoNueva=d;pintarFoto()}catch{avisar('No se pudo leer esa imagen. Prueba con JPG o PNG.')}finally{URL.revokeObjectURL(u)}};
let tocado=false;
function formulario(i){
 const s=D.suenos.find(x=>x.id===i),A=D.ajustes;editando=s?i:null;$('fsueno').reset();$('ftit').textContent=s?'Editar sueño':'Agregar un sueño';
 const areas=AREAS.map(a=>a[0]);if(s?.area&&!areas.some(a=>norm(a)===norm(s.area)))areas.push(s.area);
 $('cquien').hidden=!dos();$('f-de').innerHTML=[['juntos','Juntos'],['p1',A.p1],['p2',A.p2]].map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('');$('f-de').value=s?s.de:!dos()?'p1':fDe==='todos'?'juntos':fDe;
 $('f-area').innerHTML=areas.map(a=>`<option>${esc(a)}</option>`).join('');$('f-area').value=areas.find(a=>norm(a)===norm(s?s.area:fArea||AREAS[1][0]))||areas[0];
 $('f-titulo').value=s?.titulo||'';$('f-porque').value=s?.porque||'';$('f-fecha').value=s?.fecha||'';$('f-anio').value=s?.anio||(fAnio==='todos'?A.anio:fAnio);$('f-grande').checked=!!s?.grande;
 $('f-pasos').innerHTML='';(s?.pasos.length?s.pasos:[{},{}]).forEach(filaEditable);fotoNueva=s?.foto||'';pintarFoto();
 const k=s?motivo(s):area($('f-area').value)[2];tocado=!!s;
 $('motivos').innerHTML='<legend>Ilustración</legend>'+Object.keys(ARTE).map(a=>`<label title="${ARTE[a][0]}"><input type="radio" name="motivo" value="${a}" aria-label="${ARTE[a][0]}" ${a===k?'checked':''}>${dibujo(a)}</label>`).join('');
 $('dform').showModal();$('dform').scrollTop=0}
$('motivos').onchange=()=>tocado=true;
$('f-area').onchange=e=>{if(!tocado)document.querySelector(`#motivos [value=${area(e.target.value)[2]}]`).checked=true};
$('fsueno').onsubmit=e=>{e.preventDefault();const t=$('f-titulo').value.trim();if(!t)return;const v=D.suenos.find(s=>s.id===editando);
 const sueno={id:v?.id||nuevoId(),titulo:t,area:$('f-area').value,de:$('f-de').value,porque:$('f-porque').value,fecha:$('f-fecha').value,grande:$('f-grande').checked,ilustracion:document.querySelector('[name=motivo]:checked').value,foto:fotoNueva,anio:+$('f-anio').value,cumplido:v?.cumplido||'',pasos:[...$('f-pasos').children].map(d=>({id:d.dataset.id,texto:d.children[0].value,fecha:d.children[1].value,listo:!!d.dataset.listo}))};
 $('dform').close();if(fAnio!=='todos')fAnio=sueno.anio;cambiar({accion:'guardar',sueno},v?'Cambios guardados':'Sueño pegado en el álbum')};

/* Avisos */
let reloj;function avisar(t,deshacer){const a=$('aviso');a.textContent=t;if(deshacer){const b=document.createElement('button');b.textContent='Deshacer';b.onclick=()=>{a.hidePopover();deshacer()};a.append(b)}if(a.matches(':popover-open'))a.hidePopover();a.showPopover();clearTimeout(reloj);reloj=setTimeout(()=>a.matches(':popover-open')&&a.hidePopover(),6000)}

/* Datos */
function abrirDatos(){$('fnube').hidden=!!con||enClaude;$('conectada').hidden=!con;$('avisoprevia').hidden=!enClaude;$('cfallo').textContent=fallo;$('cfallo').hidden=!fallo;if(con)$('crepo').textContent=con.repo;$('ddatos').showModal()}
const reemplazar=(n,msg)=>{const a=copia(D),ej=ejemplo;fAnio=null;cambiar({accion:'reemplazar',datos:n},msg,()=>{fAnio=null;cambiar({accion:'reemplazar',datos:a},'Álbum recuperado');ejemplo=ej;persistir();pintar()})};
$('bbajar').onclick=async()=>{const nombre=`album-de-suenos-${hoy()}.json`,b=new Blob([JSON.stringify(D,null,2)],{type:'application/json'});
 try{if(enClaude){const d=await claude.use('downloads');if(!d)throw 0;await d.save({filename:nombre,data:b})}else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nombre;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}}catch{avisar('La copia no se descargó')}};
$('babrir').onclick=$('bimportar').onclick=()=>$('fjson').click();
$('fjson').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let n;try{n=JSON.parse(await f.text())}catch{return avisar('Ese archivo no es un JSON válido')}
 try{n=normalizar(n);if($('ddatos').open)$('ddatos').close();if(D)reemplazar(n,`${n.suenos.length} sueños cargados`);else{D=n;ejemplo=false;persistir();pintar();scrollTo(0,0)}}catch(x){avisar(x.message)}};
$('bvaciar').onclick=()=>{$('ddatos').close();reemplazar({...D,suenos:[],momentos:[]},'Álbum en blanco')};
$('fnube').onsubmit=async e=>{e.preventDefault();const b=$('bconectar');b.disabled=true;b.textContent='Conectando';
 try{await conectar({repo:$('c-repo').value.trim().replace(/^https:\/\/github\.com\//,'').replace(/(\.git)?\/?$/,''),token:$('c-token').value.trim()});$('c-token').value='';$('ddatos').close()}catch(x){avisar(x instanceof TypeError?'No hay conexión con GitHub':x.message)}
 b.disabled=false;b.textContent='Conectar'};
$('bdesconectar').onclick=()=>{desconectar();$('ddatos').close();pintar();avisar('Este dispositivo dejó de sincronizar. Tu álbum sigue aquí.')};
$('bahora').onclick=()=>{$('ddatos').close();sincronizar()};
$('bcompartir').onclick=async()=>{if(location.protocol==='file:')return avisar('Este enlace funciona cuando publicas tu copia en internet. El README explica cómo.');try{await navigator.clipboard.writeText(nube.enlace(con));avisar('Enlace copiado')}catch{avisar('El navegador no dejó copiar el enlace')}};

/* Recomendar: comparte la dirección de descarga, nunca los datos. */
$('brecomendar').onclick=async()=>{const url='https://github.com/jaguirre01/JASpace',text='Pon tus sueños a la vista con Álbum de sueños. Descarga tu copia gratis, para ti o en pareja.';
 if(navigator.share)try{return await navigator.share({title:'Álbum de sueños',text,url})}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text+' '+url);avisar('Enlace copiado para compartir')}catch{avisar('El navegador no dejó copiar el enlace')}};

/* Personalizar */
const ajustarModo=()=>$('cp2').hidden=document.querySelector('[name=amodo]:checked').value!=='pareja';
$('amodos').onchange=ajustarModo;
$('fajustes').onsubmit=e=>{e.preventDefault();const a={};for(const k of['p1','p2','titulo','frase','cita'])a[k]=$('a-'+k).value.trim();a.p2=a.p2||'Mi pareja';a.anio=+$('a-anio').value;$('dajustes').close();fAnio=a.anio;fDe='todos';const ej=ejemplo;cambiar({accion:'ajustes',modo:document.querySelector('[name=amodo]:checked').value,ajustes:a},'Cambios guardados');ejemplo=ej;persistir();pintar()};
$('fmomento').onsubmit=e=>{e.preventDefault();const t=$('momento').value.trim();if(!t)return;$('momento').value='';cambiar({accion:'momento',momento:{id:nuevoId(),fecha:hoy(),texto:t}},'Momento guardado')};

/* Bienvenida */
const base=()=>{const d=new Date;return d.getMonth()>=9?d.getFullYear()+1:d.getFullYear()};
const enPareja=()=>document.querySelector('[name=modo]:checked').value==='pareja';
$('opciones').onchange=()=>{$('cb2').hidden=!enPareja();$('b-p2').required=enPareja()};
$('fbienvenida').onsubmit=e=>{e.preventDefault();const p=enPareja();D=nuevo({modo:p?'pareja':'individual',p1:$('b-p1').value.trim()||'Yo',p2:$('b-p2').value.trim(),anio:base()});ejemplo=e.submitter?.value==='ejemplo';if(ejemplo)D=ejemplos(D);persistir();pintar();scrollTo(0,0)};

/* Eventos */
document.addEventListener('click',e=>{
 if(e.target.matches('dialog')){if(!['dform','dajustes'].includes(e.target.id))e.target.close();return}
 const t=e.target.closest('button');if(!t)return;
 if(t.classList.contains('cerrar'))return t.closest('dialog').close();
 if(t.dataset.ir==='nuevo')return formulario();
 if(t.dataset.ir==='datos'||t.id==='estado')return abrirDatos();
 if(t.dataset.ir==='ajustes'){for(const k in D.ajustes)$('a-'+k).value=k==='cita'?([...$('a-cita').options].find(o=>norm(o.text)===norm(D.ajustes.cita))?.text||'domingo'):D.ajustes[k];document.querySelector(`[name=amodo][value=${D.modo}]`).checked=true;ajustarModo();return $('dajustes').showModal()}
 if(t.dataset.q){fDe=t.dataset.q;pintar();document.querySelector('#quien [aria-pressed=true]').focus();return}
 if('a' in t.dataset){const x=$('areas').scrollLeft;fArea=t.dataset.a;pintar();$('areas').scrollLeft=x;document.querySelector('#areas [aria-pressed=true]').focus({preventScroll:true});return}
 if(t.dataset.ver)return ver(t.dataset.ver);
 if(t.dataset.bm){const m=D.momentos.find(m=>m.id===t.dataset.bm);return cambiar({accion:'borrarMomento',id:m.id},'Momento borrado',()=>cambiar({accion:'momento',momento:m}))}
 if(t.dataset.x){const s=copia(D.suenos.find(s=>s.id===abierto)),x=t.dataset.x;
  if(x==='cumplir'){recien=s.id;cambiar({accion:'cumplir',id:s.id,fecha:hoy()},'Cumplido. Ya tiene su matasellos.')}
  if(x==='reabrir')cambiar({accion:'cumplir',id:s.id,fecha:''},'El sueño vuelve a estar abierto');
  if(x==='editar'){$('dver').close();formulario(s.id)}
  if(x==='borrar'){abierto=null;$('dver').close();cambiar({accion:'borrar',id:s.id},'Sueño borrado',()=>cambiar({accion:'guardar',sueno:s},'Sueño recuperado'))}}
});
document.addEventListener('change',e=>{const i=e.target;if(i.dataset.p){const o={accion:'paso',id:i.dataset.s,paso:i.dataset.p,listo:i.checked};cambiar(o,i.checked?'Paso listo':'Paso pendiente',()=>cambiar({...o,listo:!o.listo}))}});
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
$('dver').addEventListener('close',()=>abierto=null);
$('anio').onchange=e=>{fAnio=e.target.value==='todos'?'todos':+e.target.value;pintar()};

/* Arranque */
pintar();
let invitado=null;try{invitado=nube.deEnlace(location.hash)}catch{avisar('El enlace llegó incompleto. Pide uno nuevo.')}
if(location.hash.startsWith('#conectar='))history.replaceState(null,'',location.pathname+location.search);
if(invitado){$('irepo').textContent=invitado.repo;$('iaviso').hidden=!D||ejemplo;$('bcancelar').onclick=()=>$('dinv').close();
 $('bunirme').onclick=()=>{$('dinv').close();conectar(invitado).catch(x=>avisar(x instanceof TypeError?'No hay conexión con GitHub':x.message))};$('dinv').showModal()}
sincronizar();
const tranquilo=()=>document.visibilityState==='visible'&&!$('dform').open&&!$('dajustes').open;
setInterval(()=>tranquilo()&&sincronizar(),60000);
document.addEventListener('visibilitychange',()=>tranquilo()&&sincronizar());addEventListener('online',sincronizar);
if('serviceWorker' in navigator&&location.protocol.startsWith('http')&&!enClaude)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
