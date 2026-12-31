/* =====================================================================
   CHEQUEO DEL BLOG — corre solo antes de cada build (npm run build).
   Frena la publicación si un artículo cuenta el proceso de investigación
   en vez de informar al lector: "no pudimos abrir", "no verificado",
   "devolvió error", "leímos", etc.
   También revisa que la categoría esté dentro de la línea editorial: IA
   aplicada a PyMEs (ver el encabezado de src/data/blog.ts).
   Regla: el artículo dice sólo lo confirmado. Lo que quedó abierto se
   convierte en una acción para quien lee ("pedile a tu proveedor…"),
   nunca en un relato de lo que intentamos.
   ===================================================================== */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const carpeta = fileURLToPath(new URL("../src/data/", import.meta.url));
const archivos = readdirSync(carpeta).filter((f) => /^blog.*\.ts$/.test(f));

const prohibidas = [
  /no pudimos/i,
  /no pude\b/i,
  /pudimos (confirmar|verificar|leer|ver|abrir|cotejar)/i,
  /no se pudo (leer|abrir|ver|verificar|confirmar)/i,
  /no (verificado|confirmado)/i,
  /sin confirmar/i,
  /no (verificamos|confirmamos|encontramos|hallamos|logramos|logré)/i,
  /(devolvió|dio) (un )?error/i,
  /(intentar|intentamos) abrir/i,
  /\b(no )?leímos\b/i,
  /(?<![\p{L}])leí(?![\p{L}])/iu,
  /(en|según) lo que (pudimos )?leer/i,
  /(texto|resumen|página)s? que (leímos|obtuvimos|pudimos)/i,
  /nos quedó/i,
  /lo que no (sabemos|se sabe) de/i,
];

/* Categorías dentro de la línea editorial (IA aplicada a PyMEs). Una
   categoría nueva —como "Administración" o "Impuestos"— suele ser señal de
   un tema fuera de línea: obliga a frenar y decidir si el artículo va. */
const categoriasPermitidas = new Set([
  "Novedades", "Casos", "Método", "Herramientas", "Seguridad", "Ventas", "Equipos",
  "Adopción", "Datos", "Decisiones", "Costos", "Futuro del trabajo", "Liderazgo",
]);

let hallazgos = 0;
for (const archivo of archivos) {
  const lineas = readFileSync(join(carpeta, archivo), "utf8").split(/\r?\n/);
  lineas.forEach((linea, i) => {
    const cat = linea.match(/^\s*categoria:\s*"([^"]+)"/);
    if (cat && !categoriasPermitidas.has(cat[1])) {
      hallazgos++;
      console.error(`✗ ${archivo}:${i + 1}  categoría fuera de línea editorial: «${cat[1]}»
    ¿Trata de IA aplicada a PyMEs? Si no, no va al blog.`);
    }
    if (/^\s*(\/\*|\*|\/\/)/.test(linea)) return; // comentarios internos
    for (const re of prohibidas) {
      if (re.test(linea)) {
        hallazgos++;
        console.error(`✗ ${archivo}:${i + 1}  «${linea.match(re)[0]}»\n    ${linea.trim().slice(0, 160)}`);
        break;
      }
    }
  });
}

if (hallazgos) {
  console.error(
    `\n${hallazgos} frase(s) que cuentan el proceso de investigación en lugar de informar.\n` +
      "Sacá el dato, conseguilo en otra fuente, o pasalo a una acción para el lector.",
  );
  process.exit(1);
}

/* LARGO MÍNIMO — artículos y respuestas cortas no posicionan en buscadores
   ni en las IAs. Cada artículo: 1.500 palabras o más (cada texto contado una
   vez, sin etiquetas ni enlaces), línea «para quién», claves, 5 preguntas
   frecuentes o más con respuestas de 50 palabras o más, y una fecha propia
   (un artículo por día) con su fechaLabel correspondiente. */
const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto",
  "septiembre", "octubre", "noviembre", "diciembre"];
const palabras = (s) =>
  s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
const palabrasCuerpo = (c) => {
  let total = 0;
  for (const m of c.matchAll(/(tipo|url|label)?(:\s*)?"((?:[^"\\]|\\.)*)"/g)) if (!m[1]) total += palabras(m[3]);
  return total;
};
const SIN_EJEMPLOS_DESDE = "2026-12-18";
const fechas = new Map();
let cortos = 0;
for (const archivo of archivos) {
  const texto = readFileSync(join(carpeta, archivo), "utf8").replace(/\r\n/g, "\n");
  for (const parte of texto.split(/\n\s{4}slug: "/).slice(1)) {
    const slug = parte.slice(0, parte.indexOf('"'));
    const cabeza = parte.slice(0, parte.indexOf("cuerpo:"));
    let cuerpo = parte.slice(parte.indexOf("cuerpo:"));
    const corte = cuerpo.search(/\n\];/);
    if (corte > 0) cuerpo = cuerpo.slice(0, corte);
    const problemas = [];
    const total = palabrasCuerpo(cuerpo);
    if (total < 1500) problemas.push(`${total} palabras (mínimo 1.500)`);
    /* Sin ejemplos ni casos armados (ver CLAUDE.md). Los artículos anteriores
       a la regla quedan exceptuados hasta que se reescriban (los de dirección
       «ejemplo-…» y «15-ejemplos-…» ya se reescribieron y se controlan). */
    const desde = cabeza.match(/\n\s*fecha: "([^"]+)"/)?.[1] ?? "";
    const armado = `${slug} ${cabeza} ${cuerpo}`
      .replace(/\b(?:15-)?ejemplos?-[a-z0-9-]+/g, "") /* direcciones heredadas */
      .match(
      /\bejemplos?\b|\(supuesto|supongamos|imaginemos|datos supuestos|(caso|escenario) (inventado|armado)/i,
    );
    if ((desde >= SIN_EJEMPLOS_DESDE || /^(15-)?ejemplos?-/.test(slug)) && armado) problemas.push(`menciona un ejemplo o caso armado: «${armado[0]}»`);
    if (!/\n\s{4}paraQuien:/.test(cabeza)) problemas.push("falta paraQuien");
    if (!/\n\s{4}claves:/.test(cabeza)) problemas.push("faltan claves");
    const faqs = [...cuerpo.matchAll(/texto:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g)]
      .map((m) => m[1]).filter((s) => /^\*\*¿/.test(s))
      .map((s) => palabras(s.replace(/^\*\*[^*]+\*\*\s*/, "")));
    if (faqs.length < 5) problemas.push(`${faqs.length} preguntas frecuentes (mínimo 5)`);
    const cortas = faqs.filter((n) => n < 50).length;
    if (cortas) problemas.push(`${cortas} respuesta(s) frecuente(s) de menos de 50 palabras`);
    const fecha = cabeza.match(/\n\s*fecha: "(\d{4})-(\d\d)-(\d\d)"/);
    const etiqueta = cabeza.match(/\n\s*fechaLabel: "([^"]*)"/);
    if (fecha) {
      const esperada = `${+fecha[3]} de ${meses[+fecha[2] - 1]} de ${fecha[1]}`;
      if (!etiqueta || etiqueta[1] !== esperada) problemas.push(`fechaLabel no coincide con la fecha (${esperada})`);
      const clave = fecha.slice(1).join("-");
      if (fechas.has(clave)) problemas.push(`misma fecha que ${fechas.get(clave)}`);
      fechas.set(clave, slug);
    }
    if (problemas.length) {
      cortos++;
      console.error(`✗ ${archivo}  ${slug}\n    ${problemas.join(" · ")}`);
    }
  }
}
/* Cada artículo necesita su frase para el recuadro de INTEGRA del medio. */
const puentes = readFileSync(join(carpeta, "blogPuentes.ts"), "utf8");
/* Los de la rutina diaria la llevan en su propio archivo. */
const conFrasePropia = new Set();
for (const archivo of archivos.filter((f) => f.startsWith("blog-dia-"))) {
  const texto = readFileSync(join(carpeta, archivo), "utf8").replace(/\r\n/g, "\n");
  const slugs = [...texto.matchAll(/\n\s{4}slug: "([^"]+)"/g)].map((m) => m[1]);
  const subtitulos = [...texto.matchAll(/tipo: "subtitulo"/g)].length;
  if (/\nexport const puente =\s*"[^"]+"/.test(texto) && slugs.length === 1) conFrasePropia.add(slugs[0]);
  if (subtitulos < 4) {
    cortos++;
    console.error(`✗ ${archivo}  menos de 4 subtítulos: el recuadro de INTEGRA no aparecería`);
  }
}
/* El recuadro es chico: la frase tiene que entrar en dos líneas en el celular. */
const MAXIMO_FRASE = 60;
const frases = archivos
  .filter((f) => f === "blogPuentes.ts" || f.startsWith("blog-dia-"))
  .flatMap((f) => {
    const texto = readFileSync(join(carpeta, f), "utf8");
    const patron = f === "blogPuentes.ts" ? /^  "[^"]+":\s*"((?:[^"\\]|\\.)*)"/gm : /^export const puente =\s*"((?:[^"\\]|\\.)*)"/gm;
    return [...texto.matchAll(patron)].map((m) => [f, m[1]]);
  });
for (const [archivo, frase] of frases) {
  if (frase.length > MAXIMO_FRASE) {
    cortos++;
    console.error(`✗ ${archivo}  frase de INTEGRA de ${frase.length} caracteres (máximo ${MAXIMO_FRASE}): «${frase}»`);
  }
}
for (const slug of fechas.values()) {
  if (!conFrasePropia.has(slug) && !puentes.includes(`"${slug}":`)) {
    cortos++;
    console.error(`✗ falta la frase del recuadro de INTEGRA: ${slug}`);
  }
}

if (cortos) {
  console.error(`\n${cortos} problema(s) de largo, ficha, contenido o frase de INTEGRA. Corregí antes de publicar.`);
  process.exit(1);
}
console.log(`✓ Blog: ${archivos.length} archivos revisados, sin frases de proceso; ${fechas.size} artículos completos, uno por día.`);
