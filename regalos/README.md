# QR de la lluvia de sobres

Cuando haya una imagen en esta carpeta, el QR aparece solo en "Regalos", con un botón para guardarlo.

1. En la app de su banco creen una **llave Bre-B alfanumérica**, la que empieza con `@`. Así no se publica la cédula ni el celular.
2. En la misma app generen el **QR para recibir** con esa llave, sin un valor fijo, y guarden la imagen.
3. Súbanla aquí con el nombre `qr.png` (*Add file*, *Upload files*). Recorten la captura para que quede solo el QR.
4. Si quieren que la llave también se pueda copiar, escríbanla en `config.js`, en `regalos`, `llave: "@..."`.
5. Antes de enviar las invitaciones, hagan una transferencia pequeña de prueba.

Para quitarlo, borren la imagen y dejen `llave: ""`.
