/* =====================================================================
   TRAZOS DE ANOTACIÓN — landing en papel (/programa-integra-2)
   ---------------------------------------------------------------------
   Líneas punteadas que serpentean por detrás del contenido, como quien
   une dos cosas en un cuaderno. No es una línea continua: cada trazo va
   de un lugar a otro y se dibuja a medida que se baja. Todos nacen desde
   atrás de una pieza, sin punto de salida. Hay dos clases: los que
   terminan en punta de flecha (señalan algo) y los conectores
   (`conector: true`), que se pierden detrás de la pieza que sigue.

     1  foto del hero   → video                          (flecha)
     2  el problema     → hoja "Hoy y día 60"            (flecha)
     3  "Así se vive": ventana 1 → 2 → 3 → 4             (conectores)
     4  última cifra de resultados → tarjeta de la garantía (conector)
     5  preguntas       → etiqueta "Primer paso"         (flecha)

   Cada recorrido es UNA sola curva (Bézier cúbica), calculada sobre la
   posición real de las piezas: así acompaña cualquier ancho y nunca
   tiene quiebres. No encadenar puntos intermedios: ahí aparecen los
   codos. En una sola columna (≤ 1000 px) usan los huecos entre bloques,
   para no cruzar texto.

   Estilos: .ip-trazo en styles/integra-papel.css. Sin JavaScript no se
   dibujan: son un adorno.
   ===================================================================== */

type Punto = [number, number];
/** Salida, los dos puntos que tiran de la curva y llegada. */
type Curva = [Punto, Punto, Punto, Punto];

interface Caja {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Borde derecho, borde inferior y centro. */
  r: number;
  b: number;
  cx: number;
  cy: number;
}

interface Trazo {
  /** Selectores de las piezas que une (se toma la primera de cada uno). */
  piezas: string[];
  /** 1: pasa también por detrás de la tira de logos y del color de las
      bandas. 3: por encima del color de las bandas. Siempre por detrás
      de textos y tarjetas. */
  capa: 1 | 3;
  /** Sin flecha: los dos extremos quedan bajo las tarjetas. */
  conector?: boolean;
  ancho: (c: Caja[], anchoPagina: number) => Curva;
  angosto: (c: Caja[], anchoPagina: number) => Curva;
}

/* Una ese: sale hacia abajo y llega desde arriba. `tiron` (de 0 a 1) es
   cuánto se sostiene vertical antes de cruzar. */
function ese(desde: Punto, hasta: Punto, tiron = 0.75): Curva {
  const largo = (hasta[1] - desde[1]) * tiron;
  return [desde, [desde[0], desde[1] + largo], [hasta[0], hasta[1] - largo], hasta];
}

/* "Así se vive por dentro": de la ventana de un momento a la del
   siguiente, que está del otro lado. Sale de abajo de una y entra por
   arriba de la otra; los extremos van bien metidos bajo las ventanas
   para que a la vista quede la parte más abierta de la curva. En una
   sola columna entre ambas está el texto, así que arranca debajo de él. */
function entreVentanas(n: number): Trazo {
  const fila = (i: number) => `.ex--papel .fila:nth-child(${i})`;
  return {
    piezas: [`${fila(n)} .vi`, `${fila(n + 1)} .vi`, `${fila(n)} .fila__txt`],
    capa: 3,
    conector: true,
    ancho: ([a, b]) => {
      const lado = Math.sign(b.cx - a.cx) || 1;
      return ese([a.cx - lado * a.w * 0.1, a.b - 80], [b.cx + lado * b.w * 0.1, b.y + 80]);
    },
    angosto: ([, b, texto]) => {
      const lado = n % 2 ? 1 : -1;
      return ese([b.cx - lado * b.w * 0.2, texto.b + 14], [b.cx + lado * b.w * 0.18, b.y + 50], 0.7);
    },
  };
}

const TRAZOS: Trazo[] = [
  {
    piezas: [".ip-hero__foto", ".ip-logos", ".ip-vsl__titulo", ".ip-vsl__marco"],
    capa: 1,
    /* Un solo arco por el margen derecho, que entra al video de costado. */
    ancho: ([foto, , , video], W) => {
      const aire = Math.min(1, Math.max(0.2, (W - video.r - 10) / 180));
      const desde: Punto = [foto.x + foto.w * 0.74, foto.b - 40];
      const hasta: Punto = [video.r + Math.max(14, 30 * aire), video.y + video.h * 0.4];
      const alto = hasta[1] - desde[1];
      return [
        desde,
        [video.r + 175 * aire, desde[1] + alto * 0.4],
        [video.r + 190 * aire, hasta[1] - alto * 0.28],
        hasta,
      ];
    },
    angosto: ([foto, , titulo], W) => {
      const desde: Punto = [foto.x + foto.w * 0.7, foto.b - 40];
      const hasta: Punto = [W * 0.52, titulo.y - 14];
      return [desde, [desde[0] + 110, desde[1] + 170], [hasta[0] - 130, hasta[1] - 150], hasta];
    },
  },
  {
    piezas: [".ip-tarjeta:last-child", ".ip-cuaderno", ".ip-cambio .ip-kick"],
    capa: 3,
    ancho: ([nota, hoja]) => {
      const desde: Punto = [nota.x + nota.w * 0.55, nota.b - 30];
      const hasta: Punto = [hoja.x + hoja.w * 0.76, hoja.y - 28];
      const alto = hasta[1] - desde[1];
      return [
        desde,
        [desde[0] + 150, desde[1] + alto * 0.6],
        [hasta[0] - 130, hasta[1] - alto * 0.6],
        hasta,
      ];
    },
    angosto: ([nota, , etiqueta]) => {
      const desde: Punto = [nota.x + nota.w * 0.3, nota.b - 20];
      const hasta: Punto = [nota.x + nota.w * 0.55, etiqueta.y - 14];
      return [desde, [desde[0] - 60, desde[1] + 80], [hasta[0] + 60, hasta[1] - 70], hasta];
    },
  },
  entreVentanas(1),
  entreVentanas(2),
  entreVentanas(3),
  {
    /* Nace detrás de la banda azul de resultados, debajo de la última
       cifra (capa 1: por detrás del color, así asoma recién en el borde
       de la banda) y se mete bajo la tarjeta de la garantía. */
    piezas: [".ip-cifra:last-child", ".ip-res", ".ip-certificado"],
    capa: 1,
    conector: true,
    ancho: ([cifra, banda, certificado]) =>
      ese([cifra.cx, banda.b - 60], [certificado.x + certificado.w * 0.66, certificado.y + 60]),
    angosto: ([cifra, banda, certificado]) =>
      ese([cifra.cx, banda.b - 50], [certificado.x + certificado.w * 0.55, certificado.y + 50]),
  },
  {
    piezas: [".ip-faq__lista", ".ip-cierre__et"],
    capa: 3,
    /* Sale de atrás de la última pregunta y entra a la etiqueta desde la
       derecha. */
    ancho: ([lista, etiqueta]) => {
      const desde: Punto = [lista.x + lista.w * 0.62, lista.b - 40];
      const hasta: Punto = [etiqueta.r + 18, etiqueta.cy];
      return [desde, [desde[0] - 220, desde[1] + 110], [hasta[0] + 190, hasta[1] + 4], hasta];
    },
    angosto: ([lista, etiqueta]) => {
      const desde: Punto = [lista.x + lista.w * 0.84, lista.b - 40];
      const hasta: Punto = [etiqueta.r + 14, etiqueta.cy];
      return [desde, [desde[0] + 50, desde[1] + 130], [hasta[0] + 110, hasta[1]], hasta];
    },
  },
];

const SVG = "http://www.w3.org/2000/svg";
/** Aire alrededor del recorrido, para que no se corten curvas ni puntas. */
const AIRE = 60;

/* Posición dentro de la página sin contar giros ni animaciones (las
   tarjetas llegan moviéndose: el trazo apunta a donde quedan). */
function caja(el: HTMLElement, raiz: HTMLElement): Caja {
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== raiz) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y, w, h, r: x + w, b: y + h, cx: x + w / 2, cy: y + h / 2 };
}

/* El recorrido en SVG y la dirección con la que llega al final. */
function curva([a, b, c, e]: Curva) {
  const xy = ([x, y]: Punto) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  return {
    d: `M${xy(a)} C${xy(b)} ${xy(c)} ${xy(e)}`,
    llegada: Math.atan2(e[1] - c[1], e[0] - c[0]),
  };
}

/* La punta, dibujada como a mano: dos rayitas apenas desparejas. */
function punta([x, y]: Punto, angulo: number) {
  const lado = (giro: number, largo: number) =>
    `${(x - Math.cos(angulo + giro) * largo).toFixed(1)} ${(y - Math.sin(angulo + giro) * largo).toFixed(1)}`;
  return `M${lado(0.62, 13)} L${x.toFixed(1)} ${y.toFixed(1)} L${lado(-0.55, 11)}`;
}

function crear<K extends keyof SVGElementTagNameMap>(nombre: K, atributos: Record<string, string>) {
  const el = document.createElementNS(SVG, nombre);
  Object.entries(atributos).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

/** Dibuja los trazos y los mantiene al día. Devuelve cómo deshacerlo. */
export function trazarAnotaciones(raiz: HTMLElement, quieto: boolean): () => void {
  const dibujos = TRAZOS.map((trazo, i) => {
    const svg = crear("svg", { class: "ip-trazo", "aria-hidden": "true", focusable: "false" });
    svg.style.zIndex = String(trazo.capa);

    /* La máscara es la misma curva, lisa: al estirarla va descubriendo
       los puntos. */
    const mascara = crear("mask", { id: `ip-trazo-${i}`, maskUnits: "userSpaceOnUse" });
    const pincel = crear("path", { class: "ip-trazo__pincel", pathLength: "1" });
    mascara.append(pincel);

    const linea = crear("path", { class: "ip-trazo__linea", mask: `url(#ip-trazo-${i})` });
    const flecha = crear("path", { class: "ip-trazo__punta" });
    svg.append(mascara, linea);
    if (!trazo.conector) svg.append(flecha);
    /* Antes que el contenido: a igual capa, queda por detrás. */
    raiz.prepend(svg);

    return { trazo, svg, mascara, pincel, linea, flecha, desde: 0, hasta: 0, avance: 0 };
  });

  /* Cuánto va dibujado: arranca cuando el origen sube del 80 % de la
     pantalla y termina cuando el destino llega al 60 %. Lo ya escrito
     no se borra al volver. */
  const avanzar = () => {
    const arriba = raiz.getBoundingClientRect().top;
    const alto = window.innerHeight;
    dibujos.forEach((t) => {
      const recorrido = t.hasta - t.desde + alto * 0.2;
      const p = quieto ? 1 : (alto * 0.8 - (t.desde + arriba)) / recorrido;
      t.avance = Math.min(1, Math.max(t.avance, p));
      t.pincel.style.strokeDashoffset = String(1 - t.avance);
      t.flecha.style.opacity = t.avance > 0.98 ? "1" : "0";
    });
  };

  const trazar = () => {
    const W = raiz.offsetWidth;
    const angosto = window.matchMedia("(max-width: 1000px)").matches;
    dibujos.forEach((t) => {
      const piezas = t.trazo.piezas.map((s) => raiz.querySelector<HTMLElement>(s));
      if (piezas.some((el) => !el)) {
        t.svg.style.display = "none";
        return;
      }
      const cajas = piezas.map((el) => caja(el!, raiz));
      const puntos = (angosto ? t.trazo.angosto : t.trazo.ancho)(cajas, W).map(
        ([x, y]): Punto => [Math.min(W - 10, Math.max(10, x)), y]
      ) as Curva;
      const { d, llegada } = curva(puntos);
      const xs = puntos.map((p) => p[0]);
      const ys = puntos.map((p) => p[1]);
      const x = Math.min(...xs) - AIRE;
      const y = Math.min(...ys) - AIRE;
      const w = Math.max(...xs) - x + AIRE;
      const h = Math.max(...ys) - y + AIRE;

      Object.assign(t.svg.style, { display: "", left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
      t.svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
      Object.entries({ x, y, width: w, height: h }).forEach(([k, v]) => t.mascara.setAttribute(k, String(v)));
      t.linea.setAttribute("d", d);
      t.pincel.setAttribute("d", d);
      t.flecha.setAttribute("d", punta(puntos[puntos.length - 1], llegada));
      t.desde = puntos[0][1];
      t.hasta = puntos[puntos.length - 1][1];
    });
    avanzar();
  };

  /* Un solo recálculo por cuadro, aunque lleguen muchos avisos. */
  const porCuadro = (tarea: () => void) => {
    let pendiente = 0;
    return () => {
      if (pendiente) return;
      pendiente = requestAnimationFrame(() => {
        pendiente = 0;
        tarea();
      });
    };
  };
  const alScroll = porCuadro(avanzar);
  const alCambiar = porCuadro(trazar);

  trazar();
  window.addEventListener("scroll", alScroll, { passive: true });
  window.addEventListener("resize", alCambiar);
  /* La página cambia de alto (preguntas, calendario, tipografía). */
  const observador = "ResizeObserver" in window ? new ResizeObserver(alCambiar) : null;
  observador?.observe(raiz);
  document.fonts?.ready.then(alCambiar);

  return () => {
    window.removeEventListener("scroll", alScroll);
    window.removeEventListener("resize", alCambiar);
    observador?.disconnect();
    dibujos.forEach((t) => t.svg.remove());
  };
}
