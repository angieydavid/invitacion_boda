// Todo lo que cambia de la invitación está aquí. Un campo vacío ("") no se muestra.
// Este archivo es PÚBLICO en GitHub: no pongas nombres ni teléfonos de invitados.
window.BODA = {
  novios: ["Angie", "David"],
  frase: "Busquen el reino de Dios por encima de todo lo demás y lleven una vida justa, y él les dará todo lo que necesiten.",
  fraseCita: "Mateo 6:33 (NTV)",
  frase2: "¿Qué podemos decir acerca de cosas tan maravillosas como estas? Si Dios está a favor de nosotros, ¿quién podrá ponerse en nuestra contra?",
  frase2Cita: "Romanos 8:31 (NTV)",   // va entre el programa y las fotos
  // Nota que se ve antes de abrir el sobre. Sirve igual para uno o para varios invitados.
  antes: "Recomendamos subir el volumen y tomarse un momento para leer la invitación. Hay varios detalles que no queremos que pasen por alto.",
  texto: "Nos casamos, y nos hace muy felices invitarte a celebrarlo con nosotros.",
  textoVarios: "Nos casamos, y nos hace muy felices invitarlos a celebrarlo con nosotros.",  // cuando la invitación es para dos o más

  // Canción: el archivo que está en la carpeta "musica". Si suben otra como cancion.mp3, esa manda. Vacío = sin música.
  musica: "musica/cancion.mp3.mp3",
  musicaDesde: 1.1,  // segundo en el que empieza a sonar

  // Si cambias la fecha o la hora, cámbialas también en boda.ics (el calendario de los iPhone).
  ceremonia: "2027-06-13T12:00:00-05:00",   // hora a la que llega a cero el conteo
  casados: "2027-06-13T13:00:00-05:00",     // desde esta hora el conteo muestra el tiempo que llevan casados
  fin: "2027-06-13T17:00:00-05:00",         // solo para el calendario
  fechaTexto: "Domingo 13 de junio de 2027",
  llegadaTexto: "Entre las 11:00 y las 11:30 a. m.",
  confirmarAntes: "14 de marzo de 2027",

  // El botón de confirmar está solo al final. En la portada lo recuerda una estampilla: letra grande y debajo la pequeña.
  // El matasellos toma solo la fecha de confirmarAntes.
  estampilla: ["Recuerda confirmar", "tu asistencia al final de la invitación"],
  estampillaVarios: ["Recuerden confirmar", "su asistencia al final de la invitación"],
  // Y este es el recordatorio de la parada "Nuestra boda".
  recordatorio: "Recuerda confirmar tu asistencia al final de la invitación. Tienes hasta el {confirmarAntes}.",
  recordatorioVarios: "Recuerden confirmar su asistencia al final de la invitación. Tienen hasta el {confirmarAntes}.",

  salon: "Salón Garden",
  lugar: "Hacienda La Victoria",
  ciudad: "Subachoque, Cundinamarca",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hacienda+La+Victoria+Subachoque+Cundinamarca",
  parqueadero: "Hay parqueadero en la hacienda",
  llegar: "Cada invitado llega por su cuenta.",

  // Tarjeta del invitado. La segunda se usa cuando la invitación tiene más de un cupo.
  personal: "Esta invitación es personal: el lugar reservado es solo para ti. No podremos recibir acompañantes ni niños.",
  personalVarios: "Esta invitación es personal: los {cupos} lugares reservados son solo para ustedes. No podremos recibir más acompañantes ni niños.",

  // Nuestra historia: las paradas del mapa, en orden. La cuarta es la pausa, donde el camino se separa.
  // Lo demás es opcional y solo se ve al tocar el dibujo: "texto", "cara" (dibujo pequeño junto al texto),
  // "verso" (el versículo y su cita) y "fotos" (una o dos, salen a color). Si una foto lleva letrero, va así: ["archivo", "nombre", "fecha"].
  historia: [
    { titulo: "Nos conocimos", lugar: "Universidad Nacional", fecha: "2018", dibujo: "arte/h1.svg",
      texto: "En la sede Bogotá. Aquí empieza el mapa." },
    { titulo: "Primera salida", lugar: "Torre Colpatria", fecha: "Marzo de 2019", dibujo: "arte/h2.svg",
      texto: "Con Bogotá a nuestros pies." },
    { titulo: "Novios", lugar: "", fecha: "11 de mayo de 2019", dibujo: "arte/h3.svg",
      texto: "Chiste interno", cara: "arte/guino.svg" },
    { titulo: "Una pausa", lugar: "", fecha: "Mayo de 2021", dibujo: "arte/h4.svg",
      texto: "Tomamos caminos distintos, y cada uno creció por su lado.",
      verso: ["... más bien dejen que Dios los transforme en personas nuevas al cambiarles la manera de pensar.", "Romanos 12:2 (NTV)"] },
    { titulo: "Nos reencontramos", lugar: "Estación Universidad Nacional", fecha: "Octubre de 2022", dibujo: "arte/h5.svg",
      texto: "Dios hizo posible lo imposible...",
      verso: ["Todo tiene su tiempo, y todo lo que se quiere debajo del cielo tiene su hora.", "Eclesiastés 3:1 (RVR)"] },
    { titulo: "Nos graduamos", lugar: "Universidad Nacional", fecha: "2023 y 2024", dibujo: "arte/grado.svg",
      texto: "Los dos, en la misma universidad donde nos conocimos.",
      fotos: [["fotos/8-grado-david.jpg", "David", "14 de abril de 2023"], ["fotos/9-grado-angie.jpg", "Angie", "27 de septiembre de 2024"]] },
    { titulo: "Santa Marta", lugar: "", fecha: "Junio de 2025", dibujo: "arte/h6.svg", fotos: ["fotos/3-playa.jpg"],
      texto: "Un viaje, el mar y este atardecer." },
    { titulo: "La pedida de mano", lugar: "Barranquilla", fecha: "7 de febrero de 2026", dibujo: "arte/h7.svg", fotos: ["fotos/2-anillo.jpg", "fotos/7-cachete.jpg"],
      texto: "La respuesta fue sí." },
    { titulo: "Nuestra boda", lugar: "Salón Garden", fecha: "13 de junio de 2027", dibujo: "arte/h8.svg", fotos: ["fotos/10-manos.jpg"],
      texto: "La X marca el lugar: el Salón Garden de la Hacienda La Victoria. Aquí queremos verte." },
  ],

  programa: [
    ["11:00 a 11:30 a. m.", "Llegada", "arte/t_llegada.webp"],
    ["12:00 m.", "Ceremonia", "arte/t_ceremonia.webp"],
    ["1:00 p. m.", "Almuerzo", "arte/t_almuerzo.webp"],
    ["2:00 a 5:00 p. m.", "Actividades", "arte/t_actividades.webp"],
  ],

  // La playlist de la boda. "codigo" es la imagen del código de Spotify, y sale debajo de la foto. Para no mostrarla: playlist: "".
  playlist: {
    titulo: "Nuestra playlist",
    texto: "Las canciones que sonarán en nuestra boda, para ir escuchándolas desde ya.",
    enlace: "https://open.spotify.com/playlist/3ABAgRw2d7aQZt5raq6nyD",
    codigo: "arte/spotify.svg",
    foto: "fotos/11-baile.jpg",
  },

  // Las imágenes de ejemplo salen solas de las carpetas vestuario/mujeres y vestuario/hombres.
  vestuario: {
    resumen: "Formal campestre",
    mujeres: "Vestido largo o vestido midi formal (a media pierna, siempre por debajo de la rodilla). Lo importante es que te sientas cómoda y bonita. Sin escote profundo.",
    mujeresNota: "Recomendación importante: tacón grueso, porque hay césped.",
    hombres: "Traje formal, o saco con pantalón de vestir. La corbata es opcional y no hace falta smoking.",
    hombresNota: "El saco sí es importante: camisa y pantalón solos no bastan.",
    paletaTexto: "Son ideas para inspirarte, no una regla. Cualquier tono parecido queda muy bien.",
    paleta: [
      ["Azules", [["#a9c0d2", "Cielo"], ["#8a9ea9", "Azul gris"], ["#567a9b", "Acero"], ["#2f4256", "Azul noche"]]],
      ["Verdes", [["#bcc8a8", "Eucalipto"], ["#8f9d78", "Salvia"], ["#7c874b", "Oliva"], ["#4a5a3b", "Bosque"]]],
      ["Naranjas y amarillos", [["#ecd290", "Mantequilla"], ["#d9a945", "Mostaza"], ["#e0a07a", "Durazno"], ["#bd6f4e", "Terracota"]]],
      ["Rosados y morados", [["#e5bcb3", "Rosa palo"], ["#c4878a", "Rosa viejo"], ["#a78bab", "Lavanda"], ["#6b4a68", "Ciruela"]]],
    ],
    reservados: "Se reservan el blanco, el hueso y el marfil para la novia.",
    notas: "Lleva un abrigo, porque en Subachoque hace frío.",
  },

  // El QR aparece solo cuando hay una imagen en la carpeta "regalos".
  // "llave" es la llave Bre-B que el invitado podrá copiar. Usa una que empiece con @, no la cédula ni el celular.
  regalos: {
    resumen: "Lluvia de sobres",
    texto: "Tu compañía es lo más importante. Si quieres darnos un detalle, tendremos lluvia de sobres.",
    textoQR: "Tu compañía es lo más importante. Si quieres darnos un detalle, nuestra lluvia de sobres es por aquí.",
    llave: "TXX220",
  },

  // {confirmarAntes} y {llegadaTexto} se reemplazan solos por los datos de arriba.
  preguntas: [
    ["¿Puedo llevar acompañante?", "La invitación es personal: los lugares son solo para quienes aparecen en ella."],
    ["¿Pueden ir niños?", "Esta vez no podremos recibir niños. Gracias por entendernos."],
    ["¿Dónde es la celebración?", "En el Salón Garden de la Hacienda La Victoria, en Subachoque, Cundinamarca."],
    ["¿A qué hora debo llegar?", "{llegadaTexto} La ceremonia empieza a las 12:00 m."],
    ["¿Hay parqueadero?", "Sí, hay parqueadero en la hacienda."],
    ["¿Habrá licor?", "No. Celebraremos sin licor y te agradecemos no ingresar bebidas alcohólicas."],
    ["¿Hasta cuándo puedo confirmar?", "Hasta el {confirmarAntes}. Si algo cambia, abre tu mismo enlace y envía la respuesta de nuevo."],
  ],

  // Imagen resumen para el día de la boda. Solo la ve quien confirma que va. La fecha, las horas, el lugar, el contacto
  // y el nombre del invitado salen solos. Para no mostrarla: resumen: "".
  resumen: {
    titulo: "Para ese día",
    texto: "Esta imagen tiene lo necesario para el día de la boda. Se puede guardar en el celular y tenerla a la mano.",
    vestuario: "Tacón grueso por el césped y abrigo para el frío.",
    detalles: "Mapa y más detalles en la invitación",
    codigo: "Escanea el código o mantenlo presionado para abrirla.",
  },

  // La copia de los novios, para guardarla: se abre con ?i=novios. Es la misma de los invitados con estos textos,
  // no pide confirmar y no suma en el Excel. El matasellos lleva la fecha de la boda. Para quitarla: copiaNovios: "".
  copiaNovios: {
    estampilla: ["Para nosotros", "nuestra copia, para siempre"],
    personal: "Los dos lugares que no pueden faltar ya están reservados.",
    resumen: {
      titulo: "Nuestra copia",
      texto: "Es de nosotros dos, sin nada que confirmar. Después de la boda, el contador sigue solo y suma el tiempo que llevamos casados.",
    },
  },

  contacto: { nombre: "Adriana Virviescas", rol: "Coordinadora del evento", whatsapp: "573013898771" },

  // Para cambiar una foto: sube otra a la carpeta "fotos" con el MISMO nombre.
  // El segundo dato es qué parte se ve si hay que recortar (horizontal y vertical).
  // Tono de las fotos: "" = color original; "grayscale(1)" = blanco y negro.
  filtroFotos: "grayscale(1) contrast(1.06) brightness(1.03)",
  fotos: {
    portada: ["fotos/1-portada.jpg", "50% 30%"],
    grande: ["fotos/2-anillo.jpg", "50% 45%"],
    atras: ["fotos/6-mar.jpg", "50% 30%"],
    tira: [
      ["fotos/3-playa.jpg", "46% 62%"],
      ["fotos/4-bengalas.jpg", "50% 32%"],
      ["fotos/5-beso.jpg", "50% 50%"],
    ],
  },

  // URL de Apps Script (termina en /exec). Vacío = modo muestra, no guarda nada.
  api: "https://script.google.com/macros/s/AKfycbzfUxMydgLN9_J3fdn8x2hcbLnkdlizloFQD5eYWqb0qR9A4VSWm15HUw4YvBWtgF0F5g/exec",
};
