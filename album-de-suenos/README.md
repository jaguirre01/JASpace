# Álbum de sueños

Un vision board donde cada sueño es una estampilla. Sirve para una persona o para una pareja.

**[Descargar el proyecto](https://github.com/jaguirre01/JASpace/archive/refs/heads/main.zip)** | **[Manual de uso](https://jaguirre01.github.io/JASpace/album-de-suenos/manual/)** | **[Prompts](https://github.com/jaguirre01/JASpace/blob/main/album-de-suenos/PROMPT.md)**

![El álbum en pareja](docs/captura.png)

- Cada sueño tiene pasos, y el avance sale de los pasos que se cumplen.
- Al cumplirlo recibe un matasellos con la fecha.
- Hay un álbum por año, y los anteriores se pueden volver a ver.
- Los datos son un archivo JSON que es tuyo. No hay cuentas, servidor propio ni rastreo.
- Funciona en celular y computadora, se instala como aplicación y abre sin internet.

## Descargarlo

1. [Descarga el proyecto](https://github.com/jaguirre01/JASpace/archive/refs/heads/main.zip) y extrae el ZIP.
2. Abre la carpeta `album-de-suenos`.
3. Haz doble clic en `index.html`. No hay que instalar nada ni crear una cuenta.

Es tu propia copia: tus datos se quedan en tu navegador. Para usarla en el teléfono, publícala con los pasos de abajo.

## Probarlo con un servidor local

Hace falta para probar la instalación y el uso sin internet. Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`.

## Publicar tu propia copia con GitHub Pages

1. Crea un repositorio público y sube todo el contenido de esta carpeta.
2. En Settings > Pages, elige Deploy from a branch, rama `main`, carpeta `/ (root)`.
3. En un par de minutos queda en `https://TU-USUARIO.github.io/TU-REPOSITORIO/`.

Las rutas son relativas, así que también funciona como una carpeta dentro de un portal.

## Dónde quedan los datos

| Opción | Para quién | Cómo |
| --- | --- | --- |
| En el navegador | Todos | Es lo normal, sin configurar nada |
| Copia en archivo | Respaldo o cambio de dispositivo | Mis datos > Descargar copia |
| Repositorio privado | Varios dispositivos o pareja | Mis datos > Sincronizar entre dispositivos |

El código y los datos van separados: el código en un repositorio público y `album.json` en **otro repositorio, privado**. La aplicación se niega a conectar con un repositorio público.

### Preparar la sincronización

1. Crea un repositorio privado, por ejemplo `mi-album`.
2. Crea un [token de acceso detallado](https://github.com/settings/personal-access-tokens/new) limitado a ese único repositorio, con permiso Contents en lectura y escritura.
3. Pega ambos datos en la aplicación.
4. Para conectar a tu pareja u otro dispositivo, usa el botón de copiar enlace.

El enlace incluye el token: quien lo tenga puede leer y cambiar ese álbum. Si se filtra, elimina el token en GitHub. Cada cambio queda en el historial del repositorio, así que se puede recuperar una versión anterior.

El token se guarda en el navegador. Si publicas otras páginas en el mismo `usuario.github.io`, comparten ese almacenamiento, así que publica ahí solo código en el que confíes.

## Estructura

```
index.html              Página y diálogos
css/estilos.css         Colores, estampillas y distribución
js/ilustraciones.js     16 dibujos en SVG
js/modelo.js            Áreas, validación del JSON y operaciones
js/ejemplos.js          Sueños de ejemplo
js/nube.js              Sincronización con GitHub
js/sitio.js             Direcciones de solo descarga
js/app.js               Pantalla y eventos
datos/ejemplo.json      Álbum de muestra
datos/esquema.json      Esquema del JSON
manual/                 Manual de uso
promocion/              Infografías y textos para redes
pruebas/                Pruebas del modelo
PROMPT.md               Prompts para continuar o crear el tuyo
```

## Adaptarlo

- **Áreas:** la lista `AREAS` en `js/modelo.js`.
- **Colores:** las variables al inicio de `css/estilos.css`.
- **Ilustraciones:** agrega una entrada en `js/ilustraciones.js`.
- **Enlaces:** cambia `jaguirre01` por tu usuario en `index.html`, `js/app.js` y `manual/index.html`.
- **Pruebas:** `node --test`.

Al publicar un cambio, sube el número de `CACHE` en `sw.js` para que llegue a quienes ya lo instalaron.

¿Quieres hacerlo con ayuda de una IA? Empieza por [PROMPT.md](PROMPT.md).

## Licencia

Código MIT. Las fuentes Yeseva One y Albert Sans usan la licencia SIL OFL, incluida en `fuentes/`.
