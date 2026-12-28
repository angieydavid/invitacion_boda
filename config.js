// Todo lo que cambia de la invitación está aquí. Un campo vacío ("") no se muestra.
// Este archivo es PÚBLICO en GitHub: no pongas nombres ni teléfonos de invitados.
window.BODA = {
  novios: ["Angie", "David"],
  frase: "Buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.",
  fraseCita: "Mateo 6:33",
  texto: "Nos casamos, y nos hace muy felices invitarte a celebrarlo con nosotros.",

  ceremonia: "2027-06-13T12:00:00-05:00",   // hora a la que llega a cero el conteo
  fin: "2027-06-13T17:00:00-05:00",         // solo para el calendario
  fechaTexto: "Domingo 13 de junio de 2027",
  llegadaTexto: "Entre las 11:00 y las 11:30 a. m.",
  confirmarAntes: "14 de marzo de 2027",

  lugar: "Hacienda La Victoria",
  salon: "Salón Garden",
  ciudad: "Subachoque, Cundinamarca",
  mapa: "https://www.google.com/maps/search/?api=1&query=Hacienda+La+Victoria+Subachoque+Cundinamarca",
  llegar: "Cada invitado llega por su cuenta. La hacienda tiene parqueadero.",

  programa: [
    ["11:00 a 11:30 a. m.", "Llegada"],
    ["12:00 m.", "Ceremonia"],
    ["1:00 p. m.", "Almuerzo"],
    ["2:00 a 5:00 p. m.", "Actividades"],
  ],

  personal: "Esta invitación es personal: el lugar reservado es solo para ti. No podremos recibir acompañantes ni niños.",

  detalles: [
    ["Vestimenta", "Formal campestre. Vestido midi o largo con tacón ancho o zapato plano, porque hay césped; blazer, con corbata opcional. Trae un abrigo: en Subachoque hace frío. El blanco y el marfil son de la novia."],
    ["Regalos", "Tendremos lluvia de sobres."],
    ["Celebración sin licor", "Te agradecemos no ingresar bebidas alcohólicas."],
  ],
  colores: ["#8f9d78", "#8a9ea9", "#c07f64", "#2f4256"],   // colores sugeridos bajo "Vestimenta"

  contacto: { nombre: "Adriana Virviescas", rol: "Nuestra wedding planner", whatsapp: "573013898771" },

  // Para cambiar una foto: sube otra a la carpeta "fotos" con el MISMO nombre.
  // El segundo dato es qué parte se ve si hay que recortar (horizontal y vertical).
  // Tono de las fotos: "" = color original; "grayscale(1)" = blanco y negro total.
  filtroFotos: "grayscale(.72) sepia(.2) brightness(1.04)",
  fotos: {
    portada: ["fotos/1-portada.jpg", "50% 30%"],
    galeria: [
      ["fotos/2-anillo.jpg", "50% 45%"],
      ["fotos/3-playa.jpg", "50% 40%"],
      ["fotos/4-bengalas.jpg", "50% 30%"],
    ],
  },

  // URL de Apps Script (termina en /exec). Vacío = modo muestra, no guarda nada.
  api: "https://script.google.com/macros/s/AKfycbzfUxMydgLN9_J3fdn8x2hcbLnkdlizloFQD5eYWqb0qR9A4VSWm15HUw4YvBWtgF0F5g/exec",
};
