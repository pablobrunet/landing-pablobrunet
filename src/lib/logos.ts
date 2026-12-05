/* =====================================================================
   TAMAÑO DE LOS LOGOS EN LOS CARRUSELES
   ---------------------------------------------------------------------
   Con el mismo alto para todos, los logos alargados ocupan varias veces
   más que los cuadrados. Acá se calcula, al compilar el sitio, el tamaño
   de cada uno para que todos tengan un peso visual parecido:

     · misma superficie, sea cual sea la forma
     · los macizos se achican un poco y los de trazo fino se agrandan
     · topes de ancho y alto para que ninguno se dispare

   Se mide el dibujo, no el archivo: los márgenes vacíos o blancos no
   cuentan. Un logo nuevo no necesita ningún dato extra.

   Solo corre en el servidor (usa `sharp` y lee /public del disco).
   ===================================================================== */
import { stat } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

/* Medidas en px de escritorio; en celular el CSS las reduce en proporción. */
const SUPERFICIE = 6200;
const ANCHO_MAX = 200;
const ALTO_MAX = 70;
/* Proporción de "tinta" de un logo típico, y cuánto pesa la diferencia. */
const TINTA_TIPICA = 0.35;
const PESO_TINTA = 0.2;

export interface MedidaLogo {
  ancho: number;
  alto: number;
}

interface Dibujo {
  /* Archivo completo */
  ancho: number;
  alto: number;
  /* Rectángulo que ocupa el dibujo y qué parte de él está pintada */
  dibujoAncho: number;
  dibujoAlto: number;
  tinta: number;
}

const cache = new Map<string, Promise<Dibujo>>();

async function analizar(archivo: string): Promise<Dibujo> {
  /* Los SVG se dibujan a unos 800 px de ancho para medirlos con detalle. */
  let opciones: sharp.SharpOptions = {};
  if (archivo.endsWith(".svg")) {
    const { width = 800 } = await sharp(archivo).metadata();
    opciones = { density: Math.min(2400, Math.max(72, (72 * 800) / width)) };
  }
  const { data, info } = await sharp(archivo, opciones)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let x0 = info.width;
  let y0 = info.height;
  let x1 = -1;
  let y1 = -1;
  let pintados = 0;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4;
      const transparente = data[i + 3] <= 24;
      const blanco = data[i] > 244 && data[i + 1] > 244 && data[i + 2] > 244;
      if (transparente || blanco) continue;
      pintados++;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
  }

  /* Un logo enteramente blanco no deja nada que medir: vale el archivo. */
  if (x1 < 0) {
    return {
      ancho: info.width,
      alto: info.height,
      dibujoAncho: info.width,
      dibujoAlto: info.height,
      tinta: TINTA_TIPICA,
    };
  }

  const dibujoAncho = x1 - x0 + 1;
  const dibujoAlto = y1 - y0 + 1;
  return {
    ancho: info.width,
    alto: info.height,
    dibujoAncho,
    dibujoAlto,
    tinta: pintados / (dibujoAncho * dibujoAlto),
  };
}

/**
 * Tamaño al que hay que mostrar un logo de /public.
 * `anchoMax` es la excepción para los muy alargados, que con el tope
 * general quedarían ilegibles.
 */
export async function medirLogo(src: string, anchoMax = ANCHO_MAX): Promise<MedidaLogo> {
  const archivo = join(process.cwd(), "public", src);
  /* La fecha en la clave: si se reemplaza un archivo, se vuelve a medir. */
  const clave = `${archivo}@${(await stat(archivo)).mtimeMs}`;
  let pendiente = cache.get(clave);
  if (!pendiente) {
    pendiente = analizar(archivo);
    cache.set(clave, pendiente);
  }
  const d = await pendiente;

  const proporcion = d.dibujoAncho / d.dibujoAlto;
  let alto = Math.sqrt(SUPERFICIE / proporcion) * (TINTA_TIPICA / d.tinta) ** PESO_TINTA;
  alto = Math.min(alto, ALTO_MAX, anchoMax / proporcion);

  /* Ese es el tamaño del dibujo; la imagen incluye además sus márgenes. */
  const escala = alto / d.dibujoAlto;
  const redondear = (n: number) => Math.round(n * 10) / 10;
  return { ancho: redondear(d.ancho * escala), alto: redondear(d.alto * escala) };
}
