// Dibuja la imagen resumen para el día de la boda, con los datos de config.js y el nombre del invitado.
// La página solo carga este archivo cuando el invitado confirma que va.
import { generate, correction, mode } from './qr.js';

const W = 1080;
const C = { papel: '#fffdf8', marfil: '#ebdfc9', oliva: '#434b2f', terra: '#b06f55', terra2: '#8a4b34', tinta: '#33382a' };
const SERIF = '"Cormorant Garamond"', TEXTO = 'Figtree', LETRA = '"Pinyon Script"', NOMBRES = 'Playball';

const carga = src => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.crossOrigin = 'anonymous'; i.src = src });

export default async function resumen({ B, nombre, lugares, enlace, figuras }) {
  const R = B.resumen, base = ['lino', 'papel', 'encaje', 'sello', 'flor_azul', 'olivo', 'salon'].map(n => `arte/${n}.webp`);
  const [lino, papel, encaje, sello, flor, olivo, salon, ...dibujos] = await Promise.all([...base, ...B.programa.map(p => p[2]), ...figuras].map(carga));
  const horas = dibujos.splice(0, B.programa.length), letras = JSON.stringify(B) + nombre + '0123456789';
  await Promise.all([`500 90px ${SERIF}`, `600 50px ${SERIF}`, `700 50px ${SERIF}`, `italic 600 50px ${SERIF}`, `400 34px ${TEXTO}`, `600 34px ${TEXTO}`, `700 34px ${TEXTO}`, `400 90px ${LETRA}`, `400 50px ${NOMBRES}`]
    .map(f => document.fonts.load(f, letras).catch(() => {})));

  const lienzo = document.createElement('canvas'), x = lienzo.getContext('2d');
  const sombra = (c = '#0000', b = 0, y = 0) => { x.shadowColor = c; x.shadowBlur = b; x.shadowOffsetY = y };
  const trama = (img, lado, color, rx, ry, w, h) => { // color con textura encima, como en la página
    x.save(); sombra(); x.fillStyle = color; x.fillRect(rx, ry, w, h); x.globalCompositeOperation = 'multiply';
    const p = x.createPattern(img, 'repeat'); p.setTransform(new DOMMatrix().translate(rx, ry).scale(lado / img.width)); x.fillStyle = p; x.fillRect(rx, ry, w, h); x.restore();
  };
  const pone = (img, cx, cy, w, giro = 0, espejo) => { const h = w * img.height / img.width; x.save(); x.translate(cx, cy); x.rotate(giro * Math.PI / 180); if (espejo) x.scale(-1, 1); x.drawImage(img, -w / 2, -h / 2, w, h); x.restore() };
  const renglones = (t, ancho) => { // parte el texto en renglones parejos, sin dejar una palabra sola
    const mide = s => x.measureText(s).width;
    const parte = max => { const l = []; for (const p of t.split(' ')) { const n = l.length ? l[l.length - 1] + ' ' + p : p; if (l.length && mide(n) <= max) l[l.length - 1] = n; else l.push(p) } return l };
    const n = parte(ancho).length; let a = 0, b = ancho;
    while (n > 1 && b - a > 4) { const m = (a + b) / 2; if (parte(m).length > n) a = m; else b = m }
    return parte(b);
  };
  const txt = (t, px, py, fuente, color, { ancho = 520, alto = 1.25, centro } = {}) => { // devuelve la altura donde sigue
    const tam = +fuente.match(/(\d+)px/)[1]; x.font = fuente; x.fillStyle = color; x.textAlign = centro ? 'center' : 'left';
    for (const r of renglones(t, ancho)) { x.fillText(r, px, py + tam * .78); py += tam * alto } return py;
  };

  const pinta = (H, aire) => {
    lienzo.width = W; lienzo.height = H; x.textBaseline = 'alphabetic';
    // ---------- fondo, encaje y papel ----------
    trama(lino, 720, C.marfil, 0, 0, W, H);
    const p = { x: 92, y: 150, w: W - 184, h: H - 236 }, e = 62, k = 87, m = encaje.width - 2 * k, d = 14;
    x.save(); sombra('rgba(72,58,34,.42)', 26, 12); x.fillStyle = C.papel; x.fillRect(p.x - 30, p.y - 30, p.w + 60, p.h + 60); x.restore();
    trama(lino, 720, C.marfil, p.x - 30, p.y - 30, p.w + 60, p.h + 60);
    const borde = (gx, gy, g, largo) => { const n = Math.round(largo / (m * e / k)), l = largo / n; x.save(); x.translate(gx, gy); x.rotate(g * Math.PI / 2);
      x.drawImage(encaje, 0, 0, k, k, -e, -e, e, e); for (let i = 0; i < n; i++) x.drawImage(encaje, k, 0, m, k, i * l, -e, l + .5, e); x.restore() };
    x.save(); sombra('rgba(72,58,34,.35)', 10, 4);
    borde(p.x + d, p.y + d, 0, p.w - 2 * d); borde(p.x + p.w - d, p.y + d, 1, p.h - 2 * d); borde(p.x + p.w - d, p.y + p.h - d, 2, p.w - 2 * d); borde(p.x + d, p.y + p.h - d, 3, p.h - 2 * d);
    sombra('rgba(72,58,34,.3)', 8, 2); x.fillStyle = C.papel; x.fillRect(p.x, p.y, p.w, p.h); x.restore();
    trama(papel, 840, C.papel, p.x, p.y, p.w, p.h);

    // ---------- encabezado ----------
    let y = 252 + aire / 2;
    const partes = [[B.novios[0], `500 132px ${SERIF}`, C.oliva], [' y ', `400 92px ${LETRA}`, C.terra2], [B.novios[1], `500 132px ${SERIF}`, C.oliva]].map(q => { x.font = q[1]; return [...q, x.measureText(q[0]).width] });
    let cx = (W - partes.reduce((s, q) => s + q[3], 0)) / 2; x.textAlign = 'left';
    for (const [t, f, c, w] of partes) { x.font = f; x.fillStyle = c; x.fillText(t, cx, y + 96); cx += w }
    y = txt(B.fechaTexto, W / 2, y + 136, `600 50px ${SERIF}`, C.tinta, { centro: true, ancho: 800 });
    const para = 'Para ' + nombre; x.font = `400 50px ${NOMBRES}`;
    y = txt(para, W / 2, y + 20 + aire / 4, `400 ${renglones(para, 780).length > 1 ? 42 : 50}px ${NOMBRES}`, C.terra2, { centro: true, ancho: 780, alto: 1.2 });
    if (lugares > 1) y = txt(`${lugares} lugares confirmados`, W / 2, y + 6, `600 33px ${TEXTO}`, C.tinta, { centro: true });

    // ---------- programa ----------
    const izq = 288, der = 452, fila = 126 + aire / 6; y += 28 + aire / 2;
    x.strokeStyle = C.terra; x.lineWidth = 3.5; x.beginPath(); x.moveTo(160, y); x.lineTo(160, y + fila * B.programa.length); x.stroke();
    B.programa.forEach(([hora, que], i) => {
      const cy = y + fila * (i + .5), g = horas[i];
      x.save(); x.translate(160, cy); x.rotate(Math.PI / 4); x.fillStyle = C.papel; x.fillRect(-20, -20, 40, 40); x.fillStyle = C.terra; x.fillRect(-11, -11, 22, 22); x.restore();
      pone(g, izq + 20, cy, Math.min(182, 108 * g.width / g.height));
      txt(hora, der, cy - 48, `700 42px ${TEXTO}`, C.tinta); txt(que, der, cy + 3, `italic 600 52px ${SERIF}`, C.terra2);
    });
    y += fila * B.programa.length + 28 + aire / 2;

    // ---------- lugar, vestuario e invitación: dibujo a la izquierda y texto a la derecha, centrados ----------
    const bloque = (alto, dibuja, textos) => {
      x.strokeStyle = 'rgba(89,99,63,.42)'; x.lineWidth = 2; x.beginPath(); x.moveTo(160, y); x.lineTo(W - 160, y); x.stroke(); y += 28 + aire / 2;
      const escribe = y => textos.filter(t => t[0]).reduce((y, [t, f, c, antes = 0, o]) => txt(t, der, y + antes, f, c, o), y);
      x.save(); x.globalAlpha = 0; const mide = escribe(0); x.restore();
      const h = Math.max(alto, mide); dibuja(y + (h - alto) / 2); escribe(y + (h - mide) / 2 + 4); y += h + 24 + aire / 2;
    };
    const titulo = c => [`700 48px ${SERIF}`, c, 0, { alto: 1.08 }], normal = [`400 33px ${TEXTO}`, C.tinta], fuerte = [`600 33px ${TEXTO}`, C.tinta];
    bloque(300 * salon.height / salon.width, y => x.drawImage(salon, izq - 150, y, 300, 300 * salon.height / salon.width),
      [[B.salon, `700 66px ${SERIF}`, C.oliva, 0, { alto: 1.02 }], [B.lugar, `600 46px ${SERIF}`, C.tinta, 0, { alto: 1.12 }], [B.ciudad, ...normal, 4], [B.parqueadero, `600 32px ${TEXTO}`, C.tinta, 4]]);
    bloque(196, y => { let fx = izq - dibujos.reduce((a, g) => a + g.width * 196 / g.height - 6, -6) / 2; for (const g of dibujos) { const w = g.width * 196 / g.height; x.drawImage(g, fx, y, w, 196); fx += w - 6 } },
      [[B.vestuario.resumen, `700 54px ${SERIF}`, C.terra2, 0, { alto: 1.1 }], [R.vestuario, ...normal, 4]]);
    const qr = generate(mode.ascii(enlace), { minCorrectionLevel: correction.M }), mod = Math.floor(280 / qr.size), lado = mod * qr.size, K = B.contacto || {};
    bloque(lado, y => { const qx = Math.round(izq - lado / 2), qy = Math.round(y); x.fillStyle = '#23281a'; for (let j = 0; j < qr.size; j++) for (let i = 0; i < qr.size; i++) if (qr.get(i, j)) x.fillRect(qx + i * mod, qy + j * mod, mod, mod) },
      [[R.detalles, ...titulo(C.oliva)], [R.codigo, ...normal, 4], [K.nombre, ...fuerte, 18], [K.rol, ...normal], [(K.whatsapp || '').replace(/^57(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3'), `700 42px ${TEXTO}`, C.terra2]]);

    // ---------- sello y flores ----------
    x.save(); sombra('rgba(51,40,30,.45)', 14, 8); pone(sello, W / 2, 132, 190); sombra('rgba(51,56,42,.34)', 8, 6);
    pone(olivo, W - 120, 205, 210, 52); pone(flor, W - 78, H - 214, 190, 9, true); x.restore();
    return y;
  };
  // la primera pasada mide; la segunda reparte el espacio que sobra o alarga la imagen si algo no cabe
  const pie = 96, fin = pinta(2160, 0), H = Math.max(2160, Math.ceil(fin + pie));
  pinta(H, Math.max(0, (H - pie - fin) / 6));
  return new Promise(ok => lienzo.toBlob(ok, 'image/jpeg', .92));
}
