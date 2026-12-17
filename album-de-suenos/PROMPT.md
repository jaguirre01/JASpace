# Prompts

Hay tres, según lo que quieras hacer. Cambia lo que está entre corchetes.

## 1. Convertir tus ideas en un álbum

Sirve con cualquier asistente de IA y no hace falta programar. Guarda la respuesta como `mi-album.json` y ábrela en Mis datos > Abrir copia. Eso reemplaza el álbum actual.

```text
Ayúdame a convertir mis ideas en un vision board.

El álbum es: [individual / en pareja]
Nombres: [TU NOMBRE] [NOMBRE DE TU PAREJA, si aplica]
Año: [AÑO]
Ideas, como me salgan:
[ESCRIBE TUS IDEAS]

Primero señala las ideas demasiado vagas y propón para cada una una versión que se pueda medir. Espera mi respuesta.

Después entrega un único bloque JSON, sin comentarios, con esta forma:
{
 "version": 1,
 "modo": "individual" o "pareja",
 "ajustes": {"titulo": "", "frase": "", "anio": 2027, "cita": "domingo", "p1": "", "p2": ""},
 "suenos": [{
   "titulo": "", "area": "", "de": "p1", "porque": "", "fecha": "AAAA-MM-DD",
   "grande": false, "ilustracion": "", "foto": "", "anio": 2027, "cumplido": "",
   "pasos": [{"texto": "", "fecha": "AAAA-MM-DD", "listo": false}]
 }],
 "momentos": []
}

Reglas:
- area: Relaciones, Experiencias, Crecimiento personal, Trabajo, Salud, o Dinero y hogar.
- de: "p1", "p2" o "juntos". En un álbum individual, siempre "p1".
- ilustracion: volcan, avion, playa, cena, frasco, casa, libro, escalera, lampara, camino, fruta, luna, tazas, camara, guitarra o perro.
- Título de máximo 80 caracteres, que empiece con un verbo.
- De tres a cinco pasos concretos por sueño. El primero debe poder hacerse esta semana.
- Pon "grande": true en uno o dos sueños, no más.
- No inventes sueños que no mencioné.
```

## 2. Continuar este proyecto

Adjunta la carpeta del repositorio o ábrela con un asistente de código.

```text
Actúa como director de diseño y desarrollador web. Vas a continuar Álbum de sueños, un vision board que ya funciona. Lee README.md, js/modelo.js y js/app.js antes de cambiar algo.

Lo que quiero cambiar: [DESCRIBE EL CAMBIO]

Conserva:
- HTML, CSS y JavaScript sin frameworks ni compilación. Nada de librerías externas.
- Código y datos separados. Ningún dato personal ni token en el repositorio público.
- Los dos modos. Pasar de pareja a individual no borra nada.
- El formato de datos/esquema.json. Si debe cambiar, sube VERSION en js/modelo.js y convierte los álbumes anteriores.
- Cada cambio es una operación en aplicar(). Así se combinan los cambios de dos personas.
- El diseño de estampillas: vino, rosa, amarillo y papel blanco; Yeseva One en títulos y Albert Sans en textos.

Haz ediciones puntuales, sin reescribir lo que ya funciona. Escapa todo texto del usuario antes de ponerlo en la página. Ejecuta node --test y prueba en 390 px y 1280 px, en ambos modos. Al terminar, sube el número de CACHE en sw.js.
```

## 3. Crear el tuyo desde cero

Para quien quiere la misma idea con otra personalidad visual.

```text
Actúa como director de diseño y desarrollador web. Crea un vision board que funcione de verdad, no una maqueta.

Para quién: [una persona / una pareja / una familia / un equipo]
Áreas de vida: [LISTA, o recomienda las mejores]
Sensación que debe dar: [tres palabras]
Concepto visual: [un objeto real que sirva de metáfora, como estampillas, boletos, un mapa o un jardín; o propón tres y déjame elegir]

Funciones:
- Cada meta tiene dueño, área, razón, fecha, pasos e imagen. El avance sale de los pasos cumplidos.
- Agregar, editar, borrar con opción de deshacer, marcar pasos y celebrar al cumplir una meta.
- Filtros, próximos pasos con fecha y un momento fijo al mes para revisar.
- Un tablero por año, sin perder los anteriores.

Datos:
- Un solo JSON con número de versión, guardado en el navegador, que se descarga y se vuelve a abrir.
- Sincronización opcional entre dispositivos por medio de un archivo en un repositorio privado de GitHub, sin sobrescribir los cambios de otra persona.
- Valida todo JSON que se abra y escapa todo texto antes de mostrarlo.

Técnica:
- HTML, CSS y JavaScript sin compilación, publicable en GitHub Pages. Instalable y disponible sin internet.
- Funciona desde 340 px de ancho. Se puede usar con teclado y respeta la preferencia de menos movimiento.

Diseño:
- La metáfora manda en toda la pantalla. El avance se ve en el dibujo, no solo en un número.
- Ilustraciones propias en SVG, con formas grandes y pocos colores.
- Evita lo genérico: tarjetas idénticas, degradados morados, emojis como iconos y frases motivacionales vacías.

Entrega el proyecto completo con README y datos de ejemplo. Pruébalo en celular y computadora antes de dármelo.
```
