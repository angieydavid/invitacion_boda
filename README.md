# Invitación de la boda de Angie y David

Página: https://angieydavid.github.io/invitacion_boda/ (link corto para compartir: https://angieydavid.github.io)

| Quiero cambiar | Dónde |
| --- | --- |
| Textos, fechas, programa, paleta, preguntas, historia | `config.js` |
| Fotos de ustedes | carpeta `fotos` (ahí se explica cuál va en cada lugar) |
| Imágenes de ejemplo del vestuario | carpetas `vestuario/mujeres` y `vestuario/hombres` |
| QR de la lluvia de sobres | carpeta `regalos` |
| Canción | `musica/cancion.mp3` |
| Dibujos, texturas, sobre, encaje y borde rasgado de las fotos | carpeta `arte` |
| Recordatorio de la portada | textos en `config.js` (`estampilla`); el papel es `arte/estampilla.webp` y el matasellos toma la fecha de `confirmarAntes` |
| Playlist | enlace y textos en `config.js` (`playlist`), foto `fotos/11-baile.jpg`, código de Spotify `arte/spotify.svg` |
| Contador | empieza en `fecha` y, desde `casados`, cuenta el tiempo de casados (`config.js`) |
| Imagen resumen para quien confirma | textos en `config.js` (`resumen`), diseño en `resumen.js` |
| Copia de los novios (no suma en el Excel) | se abre en https://angieydavid.github.io/?i=novios; textos en `config.js` (`copiaNovios`) |
| Diseño | `index.html` |

**Para cambiar un texto:** abre `config.js`, toca el lápiz, edita solo lo que está entre comillas y presiona *Commit changes*. La página se actualiza en uno o dos minutos. Si no ves el cambio, sube el número de `config.js?v=15` en `index.html`.

**Para subir una imagen:** entra a la carpeta y usa *Add file*, *Upload files*. La página encuentra sola lo que haya en `vestuario` y `regalos`.

**Si cambia la fecha o la hora:** cámbiala en `config.js` y también en `boda.ics`, que es el calendario de los iPhone.

**Invitados y confirmaciones:** están en la hoja de cálculo, por medio de Apps Script. Al escribir un nombre en la columna Invitación, el código y el enlace `?i=código` de esa fila salen solos. La última respuesta reemplaza la anterior.

**Este repositorio es público:** aquí no van nombres, teléfonos ni enlaces de invitados.
