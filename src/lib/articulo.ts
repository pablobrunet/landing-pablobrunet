/* =====================================================================
   ARMADO DEL ARTÍCULO DEL BLOG
   ---------------------------------------------------------------------
   Los artículos se escriben como una lista simple de bloques. Acá se
   les suma, sin tocar el texto de cada uno:

   1. Preguntas frecuentes reales: la sección "Preguntas frecuentes" (cada
      pregunta escrita como **¿…?** al empezar un párrafo) se convierte en
      un bloque de preguntas y respuestas. Se ve igual para el lector, y
      además sale con el marcado FAQPage que leen Google y los asistentes
      de IA.
   2. Botones de contacto: uno a mitad del artículo y otro al final.
   3. Artículos relacionados por tema, no por orden de la lista.
   ===================================================================== */
import type { Bloque, Post } from "../data/blog";

const ES_PREGUNTA = /^\*\*(¿[^*]+\?)\*\*\s*([\s\S]*)$/;

export interface ArticuloArmado {
  cuerpo: Bloque[];
  faq: { q: string; a: string }[];
}

export function armarCuerpo(original: Bloque[]): ArticuloArmado {
  const cuerpo: Bloque[] = [];
  const faq: { q: string; a: string }[] = [];

  for (let i = 0; i < original.length; i++) {
    const b = original[i];
    const esTituloFaq = b.tipo === "subtitulo" && /^preguntas frecuentes\.?$/i.test(b.texto.trim());
    if (!esTituloFaq) {
      cuerpo.push(b);
      continue;
    }
    // Recoge los párrafos que siguen y empiezan con una pregunta.
    cuerpo.push(b);
    const items: { q: string; a: string }[] = [];
    let j = i + 1;
    while (j < original.length) {
      const sig = original[j];
      if (sig.tipo !== "parrafo") break;
      const m = sig.texto.match(ES_PREGUNTA);
      if (!m) break;
      items.push({ q: m[1], a: m[2].trim() });
      j++;
    }
    if (items.length > 0) {
      cuerpo.push({ tipo: "faq", items });
      faq.push(...items);
      i = j - 1;
    }
  }

  // Botón del medio: antes del subtítulo más cercano a la mitad del texto
  // (sólo si el artículo es lo bastante largo y ese tramo no es la FAQ).
  const subtitulos = cuerpo
    .map((b, idx) => ({ b, idx }))
    .filter(({ b }) => b.tipo === "subtitulo")
    .filter(({ b }) => b.tipo === "subtitulo" && !/^preguntas frecuentes/i.test(b.texto));
  if (cuerpo.length >= 10 && subtitulos.length >= 3) {
    const mitad = cuerpo.length / 2;
    const elegido = subtitulos.reduce((mejor, s) =>
      Math.abs(s.idx - mitad) < Math.abs(mejor.idx - mitad) ? s : mejor,
    );
    cuerpo.splice(elegido.idx, 0, { tipo: "cta", variante: "medio" });
  }

  // Botón del final: antes de las fuentes (o al cierre si no hay).
  const idxFuentes = cuerpo.findIndex((b) => b.tipo === "fuentes");
  const final: Bloque = { tipo: "cta", variante: "final" };
  if (idxFuentes >= 0) cuerpo.splice(idxFuentes, 0, final);
  else cuerpo.push(final);

  return { cuerpo, faq };
}

/* Palabras que no sirven para decir de qué trata un artículo. */
const COMUNES = new Set([
  "para", "como", "cómo", "cuál", "cual", "qué", "que", "una", "unos", "unas", "con", "sin",
  "los", "las", "del", "por", "sus", "pyme", "pymes", "empresa", "empresas", "tu", "tus",
  "más", "mas", "hay", "ser", "esta", "este", "cuando", "cuándo", "antes", "desde", "sobre",
  "entre", "según", "segun", "conviene", "puede", "hacer", "usar", "cada", "todo", "toda",
]);

const palabras = (texto: string) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3 && !COMUNES.has(w));

/* Cada artículo aparece como relacionado en al menos esta cantidad de otros
   artículos. Sumado al índice del blog, ninguno queda con menos de 3 páginas
   que lo enlacen: a lo que casi nadie enlaza, Google lo visita poco. */
const MINIMO_ENLACES = 2;

/* El reparto se calcula una sola vez, para todos los artículos juntos. */
const repartos = new WeakMap<Post[], Map<string, Post[]>>();

function repartir(todos: Post[], n: number): Map<string, Post[]> {
  const titulo = new Map(todos.map((p) => [p.slug, palabras(p.titulo)]));
  const afinidad = (desde: Post, hacia: Post) => {
    const mias = new Set(titulo.get(desde.slug));
    const comunes = titulo.get(hacia.slug)!.filter((w) => mias.has(w)).length;
    return (desde.categoria === hacia.categoria ? 2 : 0) + comunes * 3;
  };
  const enlaces = new Map(todos.map((p) => [p.slug, 0]));
  const sumar = (p: Post, cuanto: number) => enlaces.set(p.slug, enlaces.get(p.slug)! + cuanto);
  const elegidos = new Map<string, Post[]>();

  // 1. Los n más cercanos en tema; a igualdad, el que menos enlaces lleva
  //    juntados y, después, el más reciente.
  for (const post of todos) {
    const lista = todos
      .filter((p) => p.slug !== post.slug)
      .sort(
        (a, b) =>
          afinidad(post, b) - afinidad(post, a) ||
          enlaces.get(a.slug)! - enlaces.get(b.slug)! ||
          b.fecha.localeCompare(a.fecha),
      )
      .slice(0, n);
    lista.forEach((p) => sumar(p, 1));
    elegidos.set(post.slug, lista);
  }

  // 2. A los que quedaron cortos se les hace lugar en el artículo más afín,
  //    en reemplazo de un relacionado al que le sobran enlaces.
  for (const destino of todos) {
    const origenes = todos
      .filter((p) => p.slug !== destino.slug)
      .sort((a, b) => afinidad(b, destino) - afinidad(a, destino) || b.fecha.localeCompare(a.fecha));
    for (const origen of origenes) {
      if (enlaces.get(destino.slug)! >= MINIMO_ENLACES) break;
      const lista = elegidos.get(origen.slug)!;
      if (lista.includes(destino)) continue;
      const sale = lista
        .filter((p) => enlaces.get(p.slug)! > MINIMO_ENLACES)
        .sort((a, b) => afinidad(origen, a) - afinidad(origen, b))[0];
      if (!sale) continue;
      lista[lista.indexOf(sale)] = destino;
      sumar(sale, -1);
      sumar(destino, 1);
    }
  }

  return elegidos;
}

/** Los n artículos relacionados de uno: cercanos en tema (misma categoría y
    palabras en común en el título), repartidos para que todos reciban enlaces. */
export function relacionados(post: Post, todos: Post[], n = 3): Post[] {
  let reparto = repartos.get(todos);
  if (!reparto) repartos.set(todos, (reparto = repartir(todos, n)));
  return reparto.get(post.slug) ?? [];
}
