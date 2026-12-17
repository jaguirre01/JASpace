/* Sueños de ejemplo. Las fechas se calculan desde hoy para que el álbum siempre se vea al día. */
(()=>{
const en=(hoy,n)=>{const d=new Date(hoy);d.setDate(d.getDate()+n);return Album.iso(d)};
/* título, área, de quién, ilustración, días a la meta, por qué, pasos ("*" = listo, "|n" = en n días), extra */
const PAREJA=[
['Ver el amanecer desde un volcán','Experiencias','juntos','volcan',66,'Para empezar el año mirando lejos, los dos.',['*Elegir la fecha','Reservar guía|40','Comprar linternas|52','Subir juntos|66'],{grande:true}],
['Una cena sin teléfonos cada semana','Relaciones','juntos','cena',196,'Dos horas a la semana que son solo nuestras.',['*Escoger el día fijo','Cumplir el primer mes|46','Llegar a seis meses|196']],
['Leer doce libros','Crecimiento personal','p1','libro',365,'Uno al mes, y contarle el mejor al otro.',['*Hacer la lista','Terminar el primero|46','Llegar a seis|196','Llegar a doce|365']],
['Tomar un curso de fotografía','Crecimiento personal','p2','camara',150,'Para guardar bien lo que vamos a vivir.',['*Comparar cursos','*Definir el presupuesto','Inscribirse|56','Entregar el proyecto final|150']],
['Un viaje juntos fuera del país','Experiencias','juntos','avion',241,'Conocer un lugar nuevo para los dos al mismo tiempo.',['*Escoger tres destinos','Votar por uno|32','Reunir la mitad del dinero|135','Comprar boletos|155','Despegar|241'],{grande:true}],
['Liderar mi primer proyecto','Trabajo','p1','lampara',288,'Que el equipo crezca y yo con él.',['*Pedir retroalimentación','Proponer una idea|35','Presentar resultados|191']],
['Dar el siguiente paso en mi carrera','Trabajo','p2','escalera',317,'Porque ya es momento de ir por más.',['*Actualizar el currículum','*Hablar con mi jefatura','Definir el puesto que quiero|72','Aplicar|177']],
['Correr 10 kilómetros','Salud','p1','camino',214,'Energía para todo lo demás.',['*Comprar tenis','Correr 3 km sin parar|60','Correr 5 km|123','Inscribirse en la carrera|165','Cruzar la meta|214']],
['Fondo de viajes','Dinero y hogar','juntos','frasco',227,'Viajar sin regresar con deudas.',['*Abrir la cuenta','*Primer aporte','Llegar al 25%|74','Llegar al 50%|135','Meta completa|227']],
['Dormir ocho horas','Salud','p2','luna',105,'Despertar con ganas, no con sueño.',['Cargar el teléfono fuera del cuarto|19','Dos semanas seguidas|46','Tres meses de hábito|105']],
['Aprender a surfear','Experiencias','juntos','playa',108,'Hacer algo nuevo y reírnos de las caídas.',['Buscar escuela|74','Primera clase|87','Pararse en la tabla|108']],
['Un rincón de la casa a nuestro gusto','Dinero y hogar','juntos','casa',192,'Un espacio que diga quiénes somos.',['*Guardar ideas','Definir presupuesto|80','Comprar lo principal|143','Estrenarlo|192']],
['Empezar nuestro álbum','Relaciones','juntos','tazas',0,'Todo lo demás empieza por ponerlo a la vista.',['*Escoger las áreas','*Pegar la primera estampilla'],{cumplido:true}]];
const SOLO={
'Ver el amanecer desde un volcán':{porque:'Para empezar el año mirando lejos.',pasos:['*Elegir la fecha','Reservar guía|40','Comprar linterna|52','Subir|66']},
'Una cena sin teléfonos cada semana':{titulo:'Cenar con mi familia cada semana',porque:'El tiempo con ellos no se repite.'},
'Leer doce libros':{porque:'Uno al mes, sin excusas.'},
'Tomar un curso de fotografía':{porque:'Para guardar bien lo que voy a vivir.'},
'Un viaje juntos fuera del país':{titulo:'Mi primer viaje por mi cuenta',porque:'Saber que puedo.',pasos:['*Escoger tres destinos','Decidir uno|32','Reunir la mitad del dinero|135','Comprar boletos|155','Despegar|241']},
'Aprender a surfear':{porque:'Hacer algo que siempre dejé para después.'},
'Un rincón de la casa a nuestro gusto':{titulo:'Un rincón de la casa a mi gusto',porque:'Un espacio para pensar y crear.'},
'Empezar nuestro álbum':{titulo:'Empezar mi álbum',area:'Crecimiento personal'}};
function ejemplos(album,hoy=new Date){
 const d=Album.copia(album),solo=d.modo==='individual';
 d.suenos=PAREJA.map(([titulo,area,de,ilustracion,dias,porque,pasos,x={}],i)=>{
  const c=solo&&SOLO[titulo]||{};
  return{id:'ej'+(i+1),titulo:c.titulo||titulo,area:c.area||area,de:solo?'p1':de,porque:c.porque||porque,fecha:en(hoy,dias),grande:!!x.grande,ilustracion,foto:'',anio:d.ajustes.anio,cumplido:x.cumplido?en(hoy,0):'',
   pasos:(c.pasos||pasos).map((p,k)=>{const [t,n]=p.replace(/^\*/,'').split('|');return{id:`ej${i+1}-${k+1}`,texto:t,fecha:n?en(hoy,+n):'',listo:p[0]==='*'}})}});
 d.momentos=[{id:'ejm1',fecha:en(hoy,0),texto:solo?'El día que dejé de guardarlo en la cabeza y lo puse a la vista.':'El día que dejamos de decir "algún día" y lo pusimos a la vista.'}];
 return Album.normalizar(d)}
globalThis.Album={...globalThis.Album,ejemplos};
})();
