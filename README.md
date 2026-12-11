# Rutina Juji

Rutina de gimnasio para principiantes: dos entrenos (Día A y Día B) de 5 ejercicios cada uno, con animación, vídeo de técnica, foto de la máquina, registro de peso y repeticiones, historial, gráfico de evolución y copias de seguridad.

Es una página web que funciona como una app: se instala en la pantalla de inicio del iPhone y funciona sin cobertura una vez abierta con conexión.

**Dirección:** https://xiansorteos-cloud.github.io/rutina-juji/

## Instalarla en el iPhone

1. Abre la dirección de arriba en **Safari** (tiene que ser Safari).
2. Pulsa el botón **Compartir** (el cuadrado con la flecha hacia arriba).
3. Baja y pulsa **Añadir a pantalla de inicio**. Si no lo ves, pulsa antes **Ver más**.
4. Deja el nombre «Rutina Juji» y pulsa **Añadir**.
5. A partir de ahora, ábrela **siempre desde ese icono**, no desde Safari: los datos del icono y los de Safari se guardan por separado.

## Cambiar una foto por la de tu gimnasio (sin tocar el código)

Cada tarjeta lee su foto de la carpeta `img/maquinas/`. Para cambiar una foto basta con subir otra **con el mismo nombre**:

| Ejercicio | Archivo |
|---|---|
| Hip thrust en máquina | `ht.jpg` (ahora no hay foto) |
| Sentadilla goblet, Peso muerto rumano y Curl de bíceps | `mancuernas.jpg` (la comparten las tres) |
| Jalón al pecho | `lat.jpg` |
| Abducción de cadera | `abd.jpg` |
| Prensa de piernas | `lp.jpg` |
| Curl femoral sentado | `lc.jpg` (ahora no hay foto) |
| Patada de glúteo en polea | `kb.jpg` |
| Remo sentado en polea | `row.jpg` |

Pasos en la web de GitHub (desde el ordenador o el móvil):

1. Haz la foto y cámbiale el nombre al de la tabla, por ejemplo `lat.jpg`. Tiene que terminar en `.jpg`, en minúsculas.
2. Entra en el repositorio, abre la carpeta `img` y luego `maquinas`.
3. Pulsa **Add file** → **Upload files** y arrastra (o elige) la foto.
4. Abajo, pulsa **Commit changes**. Si ya había una foto con ese nombre, se sustituye.
5. En uno o dos minutos la web está actualizada. En el iPhone de Juji la foto nueva aparece la segunda vez que abra la app con conexión (la primera vez la descarga).

Consejos:

- Mejor en horizontal y que se vea la máquina entera. Se muestra en un recuadro 4:3 sin recortar.
- Que pese poco (menos de 300 KB si puedes): las fotos del iPhone pesan varios MB. Una forma fácil de reducirla es enviártela por WhatsApp y guardar la que recibes.
- Si es una foto tuya, debajo seguiría saliendo el crédito del autor de la foto anterior («Foto: …»). Para quitarlo: abre `index.html`, pulsa el lápiz (**Edit this file**), busca el nombre del archivo (por ejemplo `lat.jpg`) y en esa línea (en cada línea donde aparezca, si son las mancuernas) borra el trozo que empieza por `,cr:"` y termina justo antes de `}` (incluye también el `,u:"…"`). Pulsa **Commit changes**. Si no quieres tocar nada, no pasa nada: solo es el texto del crédito.
- Para `ht.jpg` y `lc.jpg`, que ahora no tienen foto, basta con subirla: aparecerá sola.

## Archivos

- `index.html`: la app entera.
- `manifest.webmanifest` e `icons/`: lo que hace falta para instalarla como app.
- `sw.js`: hace que funcione sin cobertura (guarda la app y las fotos en el móvil).
- `img/maquinas/`: fotos de las máquinas. Autores y licencias en [CREDITOS.md](CREDITOS.md).
- `herramientas/generar_iconos.py`: script que genera los iconos (`python3 herramientas/generar_iconos.py`).
- `.nojekyll`: indica a GitHub Pages que publique los archivos tal cual.

Los datos de entrenamiento se guardan solo en el navegador del móvil, nunca en este repositorio. Conviene exportar una copia JSON de vez en cuando desde «Mi progreso».
