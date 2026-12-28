// Todo lo que cambia de la invitación está aquí. Un campo vacío ("") no se muestra.
// Este archivo es PÚBLICO en GitHub: no pongas nombres ni teléfonos de invitados.
window.BODA = {
  novios: ["Angie", "David"],
  frase: "Buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.",
  fraseCita: "Mateo 6:33",
  texto: "Nos casamos, y nos hace muy felices invitarte a celebrarlo con nosotros.",

  // Canción: sube tu archivo a la carpeta "musica" con el nombre cancion.mp3. Vacío = sin música.
  musica: "musica/cancion.mp3",
  musicaDesde: 1.1,  // segundo en el que empieza a sonar

  ceremonia: "2027-06-13T12:00:00-05:00",   // hora a la que llega a cero el conteo
  fin: "2027-06-13T17:00:00-05:00",         // solo para el calendario
  fechaTexto: "Domingo 13 de junio de 2027",
  llegadaTexto: "Entre las 11:00 y las 11:30 a. m.",
  confirmarAntes: "14 de marzo de 2027",

  lugar: "Hacienda La Victoria",
  salon: "Salón Garden",
  ciudad: "Subachoque, Cundinamarca",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hacienda+La+Victoria+Subachoque+Cundinamarca",
  parqueadero: "Hay parqueadero en la hacienda",
  llegar: "Cada invitado llega por su cuenta.",

  personal: "Esta invitación es personal: el lugar reservado es solo para ti. No podremos recibir acompañantes ni niños.",

  // Nuestra historia: las paradas del mapa, en orden. La última es la X.
  // "foto" es opcional y solo se ve al tocar la parada.
  historia: [
    { titulo: "Nos conocimos", fecha: "2018", dibujo: "arte/h1.svg", foto: "",
      texto: "En la Universidad Nacional, sede Bogotá. Aquí empieza el mapa." },
    { titulo: "Primera salida", fecha: "Marzo de 2019", dibujo: "arte/h2.svg", foto: "",
      texto: "Fuimos a la Torre Colpatria, con Bogotá a nuestros pies." },
    { titulo: "Novios", fecha: "11 de mayo de 2019", dibujo: "arte/h3.svg", foto: "",
      texto: "La nota venía escondida dentro de un globo. A Angie le tocó explotarlo." },
    { titulo: "Santa Marta", fecha: "Junio de 2025", dibujo: "arte/h4.svg", foto: "fotos/3-playa.jpg",
      texto: "Un viaje, el mar y este atardecer." },
    { titulo: "La pedida de mano", fecha: "7 de febrero de 2026", dibujo: "arte/h5.svg", foto: "fotos/2-anillo.jpg",
      texto: "En Barranquilla. La respuesta fue sí." },
    { titulo: "La X marca el lugar", fecha: "13 de junio de 2027", dibujo: "arte/h6.svg", foto: "",
      texto: "Nuestra boda, en la Hacienda La Victoria. Aquí queremos verte." },
  ],

  programa: [
    ["11:00 a 11:30 a. m.", "Llegada", "arte/t_llegada.webp"],
    ["12:00 m.", "Ceremonia", "arte/t_ceremonia.webp"],
    ["1:00 p. m.", "Almuerzo", "arte/t_almuerzo.webp"],
    ["2:00 a 5:00 p. m.", "Actividades", "arte/t_actividades.webp"],
  ],

  vestuario: {
    resumen: "Formal campestre",
    ella: "Vestido largo o midi, o pantalón y blusa formal",
    el: "Pantalón de dril o lino y camisa lisa",
    colores: [["#8f9d78", "Salvia"], ["#8a9ea9", "Azul gris"], ["#c07f64", "Terracota"], ["#2f4256", "Azul noche"]],
    reservados: "Se reservan el blanco, el hueso y el marfil para la novia.",
    notas: "Hay césped: ve con tacón ancho o zapato plano. Lleva un abrigo, porque en Subachoque hace frío.",
  },
  regalos: {
    resumen: "Lluvia de sobres",
    texto: "Tu compañía es lo más importante. Si quieres darnos un detalle, tendremos lluvia de sobres.",
  },

  // {confirmarAntes} y {llegadaTexto} se reemplazan solos por los datos de arriba.
  preguntas: [
    ["¿Puedo llevar acompañante?", "La invitación es personal y el lugar es solo para ti."],
    ["¿Pueden ir niños?", "Esta vez no podremos recibir niños. Gracias por entendernos."],
    ["¿A qué hora debo llegar?", "{llegadaTexto} La ceremonia empieza a las 12:00 m."],
    ["¿Hay parqueadero?", "Sí, hay parqueadero en la hacienda."],
    ["¿Habrá licor?", "No. Celebraremos sin licor y te agradecemos no ingresar bebidas alcohólicas."],
    ["¿Y si tengo una alergia o no como algo?", "Cuéntanos en el formulario de confirmación."],
    ["¿Hasta cuándo puedo confirmar?", "Hasta el {confirmarAntes}. Si algo cambia, abre tu mismo enlace y envía la respuesta de nuevo."],
  ],

  contacto: { nombre: "Adriana Virviescas", rol: "Nuestra wedding planner", whatsapp: "573013898771" },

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
