/* =====================================================================
   /programa-integra — LANDING EN PAPEL
   ---------------------------------------------------------------------
   Todo el texto de la página vive acá. Si algo cambia, se cambia en este
   archivo y no en el .astro.

   ORIGEN DEL TEXTO
     · Specs de la landing en papel (hero, problema, resultados, garantía,
       cierre): literal.
     · Las preguntas frecuentes parten de la landing actual
       (data/integra2.ts → faq), reescritas acá con el eje de abajo.
       "Quién soy" se escribió para esta página.

   EJE DEL TEXTO (Pablo, 2026-11-27)
     En 60 días instalamos en la empresa un sistema para que el dueño y
     su equipo aprendan a usar IA y sepan dónde y cómo aplicarla para
     mejorar el negocio. Trabajamos juntos sobre los procesos que más
     vale la pena mejorar, los rediseñamos con el equipo y los
     acompañamos hasta que las mejoras funcionen en el día a día.
     No es un curso ni un servicio que entrega automatizaciones: es
     llevar a la empresa a trabajar distinto, destrabando lo que la
     frena por dentro (el día a día, los procesos, los sistemas, las
     personas). Las cinco automatizaciones son la GARANTÍA que vuelve
     tangible ese cambio; nunca se presentan como el resultado final.

   PENDIENTES (no bloquean; mientras falten, la página sale sin ellos):
     · vsl.embed / vsl.portada  → URL del reproductor y foto a cámara
     · testimonios               → video: null = lugar reservado («Próximamente»)
   En `npm run dev` cada pendiente se ve como una etiqueta punteada;
   en el build de producción no aparece nada.

   BORRADOR: `borrador: true` la pone en `noindex` (y no publica los datos
   estructurados). Desde que reemplazó a /programa-integra va en false.
   ===================================================================== */

import type { ImageMetadata } from "astro";
import { integra2 } from "./integra2";
import portadaDipora from "../assets/testimonios/dipora.jpg";
import portadaMilman from "../assets/testimonios/estudio-milman.jpg";
import portadaEfiplast from "../assets/testimonios/efiplast.jpg";

const P = "/images/pablo";

export interface Testimonio {
  /** Ancla estable del caso (/programa-integra#testimonio-…). Está en los
      Destacados de LinkedIn: no se cambia. */
  ancla: string;
  /** Página propia del caso: /programa-integra/testimonio/<slug>. Es el
      enlace para LinkedIn (Destacados) y mensajes: ahí el «#» y el
      «?testimonio=» se pierden porque LinkedIn usa la dirección oficial
      de la página. Una vez publicado, no se cambia. */
  slug: string;
  /** Qué hizo la empresa, en dos o tres frases, para la página propia.
      Sólo datos confirmados (los mismos de la ficha). */
  resumen: string;
  /** null = todavía no se sabe quién habla (lugar reservado). */
  nombre: string | null;
  empresa: string;
  logo: string;
  /** Rubro, en mayúsculas en el sello (como en «Lo que cambió»). */
  rubro: string;
  /** Qué se trabajó, debajo del rubro. */
  detalle?: string;
  /** El resultado del caso, «antes → ahora». Mismos datos que resultados. */
  resultado?: { antes?: string; valor: string; texto: string };
  /** URL de embed de Loom. Se carga recién al hacer clic (con autoplay):
      hasta entonces se ve la portada. null = lugar reservado. */
  video: string | null;
  /** Portada propia (la miniatura de Loom, bajada al repo). */
  portada?: ImageMetadata;
  /** Duración en ISO 8601, sólo para Google: en la página no se muestra
      (Pablo, 2026-12-16). */
  duracionIso?: string;
  /** Fecha de publicación en la página, para Google (AAAA-MM-DD). */
  publicado?: string;
  /** Frases textuales del video, sólo en la página propia del caso. Sin
      minuto ni enlace al video (Pablo, 2026-12-17). Primero el resultado,
      después la experiencia. titulo: aclara a qué se refiere la frase. */
  frases?: { tipo: "Resultado" | "Experiencia"; quien: string; texto: string; titulo?: string }[];
}

/* Mismos bloqueos que el VSL: sin barra superior, título, dueño, botón de
   compartir ni velocidad. El autoplay se suma recién al hacer clic. */
const loomTestimonio = (id: string) =>
  `https://www.loom.com/embed/${id}?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true&hide_speed=true&skip_embed_eovn=true`;

export const integraPapel = {
  borrador: false,

  seo: {
    title: "Programa INTEGRA: IA para PyMEs en 60 días | Pablo Brunet",
    description:
      "En 60 días, vos y tu equipo saben dónde y cómo usar la Inteligencia Artificial para mejorar el negocio. Agendá una Consultoría Estratégica Gratuita.",
  },

  cta: "Agendar Consultoría Estratégica Gratuita",
  ctaCorto: "Agendar consultoría",

  /* Firma junto al logo de INTEGRA y en el pie: es el camino de vuelta
     a la página principal (el logo de INTEGRA sólo sube al inicio). */
  autor: { antes: "por", nombre: "Pablo Brunet", href: "/" },

  nav: [
    { texto: "Cómo funciona", href: "#vsl" },
    { texto: "Testimonios", href: "#testimonios" },
    { texto: "Resultados", href: "#resultados" },
    { texto: "Garantía", href: "#garantia" },
    { texto: "Preguntas", href: "#preguntas" },
  ],

  insignia: {
    texto: "Miembro del OpenAI Partner Network",
    img: "/images/credenciales/openai-partner-network.png",
    ancho: 1125,
    alto: 531,
  },

  hero: {
    kicker: "Para dueños y gerentes de PyMEs",
    h1Antes: "En 60 días,",
    h1Resalte: "vos y tu equipo saben",
    h1Medio: "dónde y cómo usar la Inteligencia Artificial para mejorar el negocio.",
    h1Azul: "Y tus resultados lo confirman.",
    bajada:
      "Trabajamos juntos sobre los procesos que más vale la pena mejorar, los rediseñamos con tu equipo y los acompañamos hasta que funcionen. No es un curso ni un paquete de automatizaciones: es cambiar cómo trabaja tu empresa.",
    secundario: "Mirá cómo lo hacemos",
    /* La imagen es src/assets/hero/integra1.jpg (se importa en el .astro
       para que Astro la comprima): un curso en la UISF. */
    foto: {
      alt: "Pablo Brunet dando un curso de Inteligencia Artificial para empresarios en la Unión Industrial de Santa Fe",
    },
    /* Las tarjetas que van saliendo de atrás de la foto del hero, en este
       orden y en loop (components/PilaTarjetas.astro). La primera de la
       pila es siempre `foto`. La portada (IntegraHome) usa la misma lista.
       `foco` = qué parte se ve al recortar (object-position). */
    pila: [
      { src: `${P}/sauce-viejo-automatizaciones.webp`, ancho: 1600, alto: 1265, foco: "50% 42%", alt: "Pablo Brunet dando el curso de automatizaciones con Inteligencia Artificial en el Parque Industrial Sauce Viejo" },
      { src: `${P}/santa-maria.webp`, ancho: 1600, alto: 897, foco: "50% 45%", alt: "Pablo Brunet con el equipo del Grupo Santa María después de una capacitación en Inteligencia Artificial" },
      { src: `${P}/capital-activa.webp`, ancho: 1600, alto: 1204, foco: "50% 48%", alt: "Pablo Brunet con emprendedores y empresas de Capital Activa en un taller de automatizaciones con Inteligencia Artificial" },
      { src: `${P}/osde.webp`, ancho: 1600, alto: 1280, foco: "60% 45%", alt: "Pablo Brunet dando una capacitación de Inteligencia Artificial a un equipo de trabajo reunido en una sala de OSDE" },
      { src: `${P}/venado-tuerto-pila.webp`, ancho: 1120, alto: 896, foco: "50% 40%", alt: "Pablo Brunet dando un taller de Inteligencia Artificial para negocios en Venado Tuerto, con la sala llena de comerciantes y empresarios" },
      { src: `${P}/estaciones-de-servicio.webp`, ancho: 1600, alto: 1200, foco: "78% 40%", alt: "Pablo Brunet en un taller de IA con directivos de la Cámara de Estaciones de Servicio, de pie frente a la mesa de reuniones" },
      { src: `${P}/el-molino.webp`, ancho: 1600, alto: 1280, foco: "50% 50%", alt: "Pablo Brunet dando una charla de Inteligencia Artificial en El Molino Instituto Tecnológico, con su presentación en la pantalla y la sala llena" },
    ],
  },

  logos: {
    kicker: "Empresas e instituciones que confían",
  },

  vsl: {
    titulo: "En 10 minutos te contamos cómo lo hacemos.",
    /** URL de embed. Loom con la barra superior, el título, el dueño y el
        botón de compartir apagados. Para pasar a Wistia, Vturb o Bunny
        alcanza con cambiar esta dirección. null = pendiente. */
    embed:
      "https://www.loom.com/embed/e59480408f8544a0b67db41f7e856e8f?hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true&hide_speed=true&skip_embed_eovn=true&autoplay=1&muted=1" as
        | string
        | null,
    /** Sin uso: el video arranca solo (en silencio) y su primer cuadro es la
        portada. Se deja por si algún día se quiere una imagen fija. */
    portada: null as string | null,
  },

  /* Álbum de fotos reales, colgadas de una soga que se recorre con
     flechas en loop infinito. El pie lleva sólo el lugar, sin año.
     `r` = inclinación en grados; `y` = cuánto cuelga por debajo de la
     soga, en px. */
  fotos: [
    { src: `${P}/uisf.webp`, lugar: "UISF, Santa Fe", alt: "Pablo Brunet con el equipo de la Unión Industrial de Santa Fe", r: -3, y: 4 },
    { src: `${P}/santa-maria.webp`, lugar: "Grupo Santa María", alt: "Pablo Brunet con el equipo del Grupo Santa María después de una capacitación en Inteligencia Artificial", r: 3, y: 14 },
    { src: `${P}/espacio-demos.webp`, lugar: "Espacio DEMOS, Santa Fe", alt: "Pablo Brunet dando un taller sobre agentes de IA en Espacio DEMOS", r: -2, y: 2 },
    { src: `${P}/capital-activa.webp`, lugar: "Capital Activa, Santa Fe", alt: "Pablo Brunet con emprendedores y empresas de Capital Activa en un taller de automatizaciones con Inteligencia Artificial", r: 4, y: 12 },
    { src: `${P}/sauce-viejo.webp`, lugar: "Parque Industrial Sauce Viejo", alt: "Pablo Brunet con empresas del Parque Industrial Sauce Viejo", r: -3, y: 6 },
    { src: `${P}/club-pyxo.webp`, lugar: "Club PYXO", alt: "Pablo Brunet con empresarios del Club PYXO", r: 2, y: 16 },
    { src: `${P}/estaciones-de-servicio.webp`, lugar: "Cámara de Estaciones de Servicio", alt: "Pablo Brunet en un taller de IA con directivos de la Cámara de Estaciones de Servicio", r: -4, y: 2 },
    { src: `${P}/sauce-viejo-automatizaciones.webp`, lugar: "Automatizaciones, Sauce Viejo", alt: "Pablo Brunet dando el curso de automatizaciones con Inteligencia Artificial en el Parque Industrial Sauce Viejo", r: 3, y: 12 },
    { src: `${P}/venado-tuerto.webp`, lugar: "Venado Tuerto", alt: "Pablo Brunet dando un taller de inteligencia artificial para negocios en Venado Tuerto", r: -2, y: 6 },
    { src: `${P}/cefose-galvez.webp`, lugar: "CeFoSe, Gálvez", alt: "Pablo Brunet con el equipo de CeFoSe Gálvez", r: 2, y: 14 },
  ],

  problema: {
    kicker: "El problema",
    tituloAntes: "Ya usan Inteligencia Artificial. Lo que todavía no cambió es",
    tituloResalte: "cómo trabaja la empresa.",
    bajada:
      "Y no es por falta de herramientas. Lo que frena está adentro: un día a día que no da respiro, procesos que nadie revisó, sistemas que no se hablan y personas que van a distinto ritmo. Lo vemos en casi todas las empresas con las que trabajamos, y casi siempre empieza así:",
    /* `dice`: cómo suena el problema en boca del dueño o del equipo. */
    tarjetas: [
      {
        n: "01",
        dice: "“¿Por dónde arrancamos?”",
        titulo: "No sabés por dónde empezar.",
        texto: "Hay mil usos posibles y ninguna forma clara de elegir cuál vale la pena primero.",
      },
      {
        n: "02",
        dice: "“Eso lo sabe hacer Martín.”",
        titulo: "Lo que uno aprende no llega al resto.",
        texto: "Uno o dos la usan todos los días. El resto sigue igual, y el conocimiento se queda en esas personas.",
      },
      {
        n: "03",
        dice: "“Lo probamos, pero quedó ahí.”",
        titulo: "Las pruebas no se suman.",
        texto: "Cada uno prueba por su lado, nada se mide y nada termina cambiando cómo trabaja la empresa.",
      },
    ],
  },

  /* Hoy → Día 60, como una hoja de cuaderno (Pablo, 2026-11-28): cada
     renglón es un problema de hoy, tachado, y al lado lo que le pasa a
     la empresa al día 60. Sin la tarjeta azul del resultado ni las
     cuatro tarjetitas de ejemplo (el "ritmo semanal" era metodología,
     no lo que gana la empresa). Los problemas son los de la landing
     actual (integra2.resultado.hoy); cada respuesta, en lenguaje llano y
     sobre lo que cambia en la empresa, no sobre cómo lo hacemos.
     Foco en el negocio (Pablo, 2026-11-28): casi todo hablaba del equipo
     (qué sabe, quién se ocupa). Ahora los renglones cuentan lo que se ve
     en el negocio (tiempo, velocidad, errores, números para decidir,
     capacidad sin sumar gente); lo del equipo queda en el último. Sin
     cifras prometidas: las cifras reales están en `resultados`. */
  cambio: {
    kicker: "Hoy y día 60",
    titulo: "De tareas que se comen el día",
    tituloResalte: "a un negocio que rinde más.",
    subtitulo:
      "Esto es lo que cambia en tu empresa entre el primer día y el día 60.",
    etiquetaAntes: "Hoy",
    etiquetaDespues: "Al día 60",
    renglones: [
      /* Máximo 7 renglones (Pablo, 2026-11-28). */
      {
        hoy: "Las tareas que más pesan se hacen a mano, y los errores aparecen tarde.",
        dia60: "Se hacen en menos tiempo y con menos errores, y esas horas vuelven a lo que hace crecer al negocio.",
      },
      {
        hoy: "Los números para decidir están en planillas sueltas o en la cabeza de alguien.",
        dia60: "Los números que importan están a la vista, y se decide con ellos.",
      },
      {
        hoy: "Para atender más trabajo, la única salida parece sumar gente.",
        dia60: "El mismo equipo puede con más, sin vivir apagando incendios.",
      },
      {
        hoy: "Se prueban cosas sueltas que nunca terminan en nada.",
        dia60: "Cada prueba se mide en tiempo, plata o errores, y termina con una respuesta clara: se queda, se cambia o se deja de lado.",
      },
      /* Renglones del equipo que Pablo eligió conservar (2026-11-28).
         "Por dónde arrancar" se sacó: ya es la tarjeta 01 del problema,
         justo arriba. "Sin controles" y "nadie tiene tiempo" van juntos. */
      {
        hoy: "Lo que sabe una persona se queda con ella.",
        dia60: "Lo que aprende uno queda escrito y lo usa todo el equipo.",
      },
      {
        hoy: "Cada uno usa la IA como entiende, y nadie tiene tiempo para ocuparse.",
        dia60: "Hay alguien a cargo, con tiempo para seguirlo, y cada uno sabe qué usar y qué revisar.",
      },
      {
        hoy: "Cuando baja el entusiasmo, todo se apaga.",
        dia60: "Las mejoras siguen andando sin nosotros, y el equipo sabe encontrar las próximas.",
      },
    ],
    pie: "Mismo equipo, otra forma de trabajar. Y se nota en el negocio.",
  },

  /* Mismas escenas que la landing actual, con textos propios de esta
     página, en tono más comercial (Pablo, 2026-11-28): qué gana la
     empresa en cada momento, no sólo qué pasa. El orden importa: el
     componente asigna cada texto a su animación por posición. */
  experiencia: {
    ...integra2.experiencia,
    subtitulo:
      "Un proceso con ritmo, método y acompañamiento de punta a punta. Trabajamos sobre lo que tu equipo ya hace todos los días, así que la empresa avanza sin frenar la operación.",
    momentos: [
      {
        escena: "encuentro",
        titulo: "Cada semana, un paso concreto hacia adelante",
        texto:
          "Nos reunimos en vivo con todo el equipo que participa. Lo que probó uno lo aprovechan todos, las trabas se resuelven ahí mismo y cada área sale sabiendo exactamente qué sigue.",
      },
      {
        escena: "portal",
        titulo: "Todo el equipo avanza, arranque de donde arranque",
        texto:
          "Entre encuentros, el portal le da a cada persona cursos cortos para su nivel. Quien nunca usó IA gana confianza, quien ya la usa va directo a lo que le suma y todos llegan hablando el mismo idioma.",
        indicadores: [
          { valor: "+110", texto: "módulos" },
          { valor: "+70", texto: "casos prácticos" },
          { texto: "documentados en video" },
        ],
      },
      {
        escena: "prueba",
        titulo: "Mejoramos el trabajo que más pesa en tu negocio",
        texto:
          "Elegimos juntos esos procesos y los rediseñamos con quienes los hacen todos los días. Cada cambio se prueba sobre el trabajo real, con una meta que se mide desde el arranque (horas, demoras, errores), y te acompañamos hasta que funcione.",
      },
      {
        escena: "decision",
        titulo: "Dirección decide con resultados a la vista",
        texto:
          "Cada prueba llega con su antes y su después: cuánto tiempo ahorró, qué errores evitó, qué cambió para el cliente. Con eso a la vista decidimos con vos qué se queda, qué se cambia y qué se deja, y cómo llevarlo al resto de la empresa.",
      },
    ],
  },

  resultados: {
    kicker: "Lo que cambió en otras empresas",
    titulo: "En 60 días, en empresas como la tuya.",
    /* Maqueta 2026-12-10: una sola fila, un caso destacado a la izquierda y
       dos a la derecha, cada uno como «antes → ahora» (el antes chico y
       tachado, el ahora grande). Se muestran hasta cuatro. */
    cifras: [
      /* Cada caso lleva un sello como el del VSL: logo de la empresa en una
         tarjeta blanca, el rubro y debajo qué se trabajó (2026-12-10).
         `logo`: ruta del logo (vacía = se muestra el nombre en texto).
         `antes`: cómo era antes del programa. `antesProvisorio: true` = el
         antes es de muestra, sólo se ve en local hasta confirmarlo.
         `ejemplo: true` = caso entero de muestra: NO sale en producción. */
      { valor: "+70 hs", texto: "liberadas por mes, con más de 25 tareas automatizadas en curso.", etiqueta: "Estudio contable", detalle: "De un proceso a todo el estudio", empresa: "Estudio Milman & Asociados", logo: "/images/empresas/estudio-milman.png" },
      { antes: "3 hs", valor: "10 min", texto: "para conciliar los cupones del día.", etiqueta: "Estación de servicio", detalle: "Conciliación de tarjetas", empresa: "Shell Gálvez", logo: "/images/empresas/shell-galvez.png" },
      { valor: "20 %", texto: "del tiempo de máquina se perdía. Hoy lo ven en su tablero.", etiqueta: "Fábrica de plásticos", detalle: "Tablero de producción", empresa: "Efiplast", logo: "/images/empresas/efiplast.png" },
      { valor: "80 hs", texto: "por mes de ahorro estimado en consultas y reuniones entre los vendedores y la oficina.", etiqueta: "Distribuidora de alimentos", detalle: "Tablero para cada vendedor", empresa: "Diporá", logo: "/images/empresas/dipora.png" },
    ] as { valor: string; texto: string; etiqueta: string; detalle: string; empresa: string; logo: string; antes?: string; antesProvisorio?: boolean; ejemplo?: boolean }[],
  },

  dia60: {
    kicker: "Al día 60",
    titulo: "Lo que queda en tu empresa cuando terminamos.",
    /* Etiqueta en la esquina de la tercera tarjeta. */
    meta: "Día 60",
    /* Primero lo que se ve en el negocio, al final el equipo (Pablo,
       2026-11-28). */
    pasos: [
      {
        titulo: "Tareas que cuestan menos",
        texto: "Los procesos que más pesaban, rediseñados con tu equipo: se hacen en menos tiempo, con menos errores, y funcionan en el día a día.",
        icono: "engranaje",
      },
      {
        titulo: "Números para decidir",
        texto: "Sabés cuánto tiempo y cuánto trabajo te ahorra cada cambio, y con eso decidís dónde conviene seguir.",
        icono: "ruta",
      },
      {
        titulo: "Un equipo que sigue solo",
        texto: "Tu equipo sabe dónde y cómo usar la IA, y la empresa sigue mejorando sin depender de nadie de afuera.",
        icono: "bandera",
      },
    ],
  },

  garantia: {
    kicker: "Nuestra garantía",
    textoAntes: "Al día 60, cinco procesos clave del negocio funcionan automatizados y en uso,",
    textoAzul: "o seguimos sin costo hasta lograrlo.",
    /* Qué lugar ocupan: la prueba del cambio, no el objetivo. */
    detalle: "No son el objetivo: son la prueba de que tu empresa ya trabaja distinto.",
    /* La garantía no rige bajo cualquier condición (2026-11-28): Pablo
       las detalla en la reunión comercial. Sin enumerarlas acá. */
    condiciones: "Aplican condiciones, que te contamos en la Consultoría Estratégica Gratuita.",
    sello: "GARANTÍA · DÍA 60 · GARANTÍA · DÍA 60 ·",
    selloNumero: "5",
    selloPie: "procesos en uso",
  },

  /* Va entre «Cómo es estar adentro» y «Lo que cambió en otras empresas»
     (Pablo, 2026-12-15). Videos de Loom. */
  testimonios: {
    kicker: "Testimonios",
    titulo: "Historias reales de dueños de PyMEs que ya aplican el método.",
    subtitulo:
      "Dueños y equipos que ya pasaron por el programa cuentan qué hicieron, cómo lo trabajaron y qué cambió en su empresa.",
    sello: "TESTIMONIO · PROGRAMA INTEGRA · ",
    selloNumero: "60",
    selloPie: "días",
    boton: "Ver el testimonio",
    pendiente: "Video en camino",
    /** Enlace chico junto al botón de cada caso → su página propia. */
    verMas: "Ver más",
    /** Página propia de cada caso (/programa-integra/testimonio/<slug>). */
    pagina: {
      kicker: "Testimonio · Programa INTEGRA",
      frases: "En sus palabras",
      otros: "Otros testimonios",
      todos: "Ver todos los testimonios",
      conocer: "Conocer el Programa INTEGRA",
    },
    /** Cada uno en su fila, todas del mismo tamaño. Vacío = la sección
        no se publica. video: null = el marco queda con «Video en camino». */
    items: [
      /* Orden de Pablo (2026-12-15): Diporá primero (la empresa más cercana
         al cliente que se busca), después Milman y al final Efiplast. Las
         filas alternan: video a la izquierda, a la derecha, a la izquierda. */
      {
        nombre: "Lucas Longhi, Horacio Ceballos y Georgina Giles",
        empresa: "Diporá",
        ancla: "testimonio-dipora",
        slug: "dipora",
        resumen:
          "Diporá es una distribuidora de alimentos. Con el Programa INTEGRA armaron un tablero para cada vendedor y hoy estiman un ahorro de 80 horas por mes en consultas y reuniones entre los vendedores y la oficina. En el video, Lucas, Horacio y Georgina cuentan qué hicieron, cómo lo trabajaron con el equipo y qué cambió en la empresa.",
        logo: "/images/empresas/dipora.png",
        rubro: "Distribuidora de alimentos",
        detalle: "Tablero para cada vendedor",
        resultado: { valor: "80 hs", texto: "por mes de ahorro estimado en consultas y reuniones entre los vendedores y la oficina." },
        video: loomTestimonio("a96edbd6a943439ab4fc65814e3ac3a4"),
        portada: portadaDipora,
        duracionIso: "PT15M5S",
        publicado: "2026-12-17",
        frases: [
          {
            tipo: "Resultado",
            quien: "Equipo de Diporá",
            titulo: "Identificar tareas para después automatizarlas",
            texto: "Hizo que en muchas tareas podamos ser mucho más eficientes.",
          },
          {
            tipo: "Experiencia",
            quien: "Lucas Longhi",
            texto:
              "Ver los resultados y pronto tener alguna resolución práctica que se pueda aplicar en el negocio y que nosotros por ahí no la hubiésemos imaginado o que no la hubiésemos aprendido solo, porque implica mucho de jugar sin una guía, que es más complejo.",
          },
        ],
      },
      {
        nombre: "José Luis Díaz",
        empresa: "Estudio Milman & Asociados",
        ancla: "testimonio-milman",
        slug: "estudio-milman",
        resumen:
          "Estudio Milman & Asociados es un estudio contable. Arrancaron con el Programa INTEGRA por un proceso y lo llevaron a todo el estudio: hoy tienen más de 25 tareas automatizadas en curso y más de 70 horas liberadas por mes. En el video, José Luis cuenta qué hicieron, cómo lo trabajaron con el equipo y qué cambió en el estudio.",
        logo: "/images/empresas/estudio-milman.png",
        rubro: "Estudio contable",
        detalle: "De un proceso a todo el estudio",
        resultado: { valor: "+70 hs", texto: "liberadas por mes, con más de 25 tareas automatizadas en curso." },
        video: loomTestimonio("c69eacbb290743cf8ee7215f59e7437b"),
        portada: portadaMilman,
        duracionIso: "PT13M46S",
        publicado: "2026-12-15",
        frases: [
          {
            tipo: "Resultado",
            quien: "José Luis Díaz",
            titulo: "De horas a menos de cinco minutos para detectar un error de configuración",
            texto: "Ahora, en menos de cinco minutos detectamos el error rápidamente.",
          },
          {
            tipo: "Experiencia",
            quien: "José Luis Díaz",
            texto:
              "Nos ayudó mucho hasta reorganizarnos internamente y obviamente salieron un montón de tareas […] que no sabíamos que se podían llevar adelante.",
          },
        ],
      },
      {
        nombre: "Matías Bernia",
        empresa: "Efiplast",
        ancla: "testimonio-efiplast",
        slug: "efiplast",
        resumen:
          "Efiplast es una fábrica de plásticos. Con el Programa INTEGRA armaron un tablero de producción: el 20 % del tiempo de máquina se perdía y hoy lo ven en su tablero. En el video, Matías cuenta qué hicieron, cómo lo trabajaron con el equipo y qué cambió en la fábrica.",
        logo: "/images/empresas/efiplast.png",
        rubro: "Fábrica de plásticos",
        detalle: "Tablero de producción",
        resultado: { valor: "20 %", texto: "del tiempo de máquina se perdía. Hoy lo ven en su tablero." },
        video: loomTestimonio("51dc1095aee5491293553521db39cd27"),
        portada: portadaEfiplast,
        duracionIso: "PT15M52S",
        publicado: "2026-12-16",
        frases: [
          {
            tipo: "Resultado",
            quien: "Matías Bernia",
            texto: "También nos permitió realizar cotizaciones mucho más rápido. […] Vemos en tiempo real si hay una máquina parada.",
          },
          {
            tipo: "Experiencia",
            quien: "Matías Bernia",
            texto:
              "Con tu metodología de trabajo, con tu plataforma, con toda la enseñanza que nos diste en cuanto a inteligencia artificial, nos vino espectacular.",
          },
        ],
      },
    ] as Testimonio[],
  },

  quien: {
    kicker: "Quién está del otro lado",
    nombre: "Pablo Brunet",
    /* Por qué Pablo pensó el programa (2026-11-28), en primera persona:
       los cursos solos no alcanzan, hay que acompañar y convertirlo en
       un proceso que se sostenga. Sin credenciales ni frase destacada. */
    cuerpo: [
      "Pensé este programa porque vi algo que se repite: con hacer cursos de Inteligencia Artificial no alcanza. Se aprende, hay entusiasmo y en la empresa no se termina implementando nada.",
      "A las PyMEs hay que acompañarlas desde otro lugar. Por eso trabajo con tu equipo para que aprenda a usarla en sus propias tareas y para que eso se convierta, con orden, en un proceso que se sostiene en el tiempo.",
    ],
    /* Las mismas cifras que la página principal (data/sobreMi.ts →
       datos); si cambian allá, cambiarlas acá. Reemplazan a la línea
       "Más de quince años…", que las repetía. */
    indicadores: [
      { valor: "+16", texto: "años trabajando con PyMEs" },
      { valor: "8", texto: "años como consultor" },
      { valor: "+5.000", texto: "personas capacitadas" },
      { valor: "+60", texto: "charlas y eventos" },
    ],
    /* Cuatro fotos de distinto tamaño, apenas encimadas y sin pie. El
       orden fija el lugar: arriba a la izquierda (grande), arriba a la
       derecha, abajo a la izquierda y abajo a la derecha (grande).
       `foco` = qué parte se ve al recortar (object-position). */
    fotos: [
      { src: `${P}/tedindx.webp`, ancho: 1600, alto: 900, foco: "63% center", alt: "Pablo Brunet dando una charla en el escenario de TEDIND-X" },
      { src: `${P}/agroactiva-domo.webp`, ancho: 1600, alto: 1066, foco: "32% center", alt: "Pablo Brunet dando una charla en el domo de AgroActiva" },
      /* La que era la foto del hero: el auditorio lleno de TEDIND-X. */
      { src: `${P}/auditorio.webp`, ancho: 1600, alto: 1200, foco: "center", alt: "Pablo Brunet en el escenario de TEDIND-X, con el auditorio lleno a sus espaldas" },
      { src: `${P}/demos-emprendedores.webp`, ancho: 1600, alto: 1067, foco: "55% center", alt: "Pablo Brunet presentando sobre inteligencia artificial para emprendedores en DEMOS" },
    ],
  },

  /* Parten de las de la landing actual (integra2.faq). Las tres
     primeras y la de las pruebas están reescritas con el eje de la
     página; las demás quedan igual. */
  preguntas: {
    titulo: "Preguntas frecuentes",
    items: [
      {
        q: "¿Esto es otro curso de IA?",
        a: "No. Tampoco es un servicio que te entrega automatizaciones. Es un acompañamiento de 60 días para cambiar cómo trabaja tu empresa con Inteligencia Artificial. Hay cursos, pero son una parte: un curso te enseña a usar una herramienta; lo que casi nunca te dice es en qué procesos de tu empresa conviene usarla, quién se ocupa y cómo se sabe si sirvió.\n\nDurante los 60 días vemos cómo trabaja hoy tu PyME, elegimos juntos los procesos que más vale la pena mejorar, los rediseñamos con tu equipo y los acompañamos hasta que funcionen. Los cursos del portal sirven para que todos lleguen parejos a cada encuentro, no para mirarlos sueltos.",
      },
      {
        q: "¿Ustedes nos implementan las automatizaciones?",
        a: "Las hacemos juntos. El objetivo es que tu equipo aprenda a mejorar sus propios procesos, así que lo hace tu gente, con nosotros al lado en cada paso: elegimos las tareas que más pesan en el negocio, las rediseñamos con quienes las hacen y los acompañamos hasta que la automatización queda funcionando. Así, cuando terminamos, lo aprendido queda adentro de la empresa.\n\nSi alguna mejora necesita un desarrollo a medida o una integración técnica más grande, llega bien definida y probada, y se cotiza como un proyecto aparte.",
      },
      {
        q: "No somos técnicos.",
        a: "Mejor. El programa está pensado para la gente que resuelve el trabajo de todos los días en una PyME: administración, ventas, atención al cliente, compras, dirección. No hace falta saber programar ni entender cómo funciona la IA por dentro.\n\nArrancamos por problemas que ya conocés, como cotizaciones que tardan, respuestas a clientes que se repiten o reportes que se arman a mano. Cada persona empieza desde su nivel, y lo técnico lo resolvemos juntos: quien nunca usó IA se pone al día con los cursos cortos del portal, y quien ya la usa aprovecha para ordenar lo que hace.",
      },
      ...integra2.faq.filter((p) => p.q === "No tenemos tiempo para esto."),
      {
        q: "¿Y si una prueba no sale bien?",
        a: "Es parte del trabajo. Antes de arrancar cada prueba se define qué tiene que pasar para darla por buena, así que al final no se discute por impresiones: se mira lo que pasó.\n\nSi una prueba no funciona, se ajusta o se descarta con el motivo por escrito, y eso también suma: el equipo aprende a decidir y tu PyME no invierte en algo que no iba a rendir. La garantía sigue en pie: si al día 60 no hay al menos cinco procesos automatizados y en uso, seguimos acompañándolos sin costo hasta lograrlo, con las condiciones que te contamos antes de empezar.",
      },
      ...integra2.faq.filter((p) => p.q === "¿Cuánto cuesta?" || p.q === "¿Es presencial?"),
    ],
  },

  /* Antes del calendario, el mismo esquema que /programa-integra
     (integra2.cierre). La línea punteada llega a la etiqueta "Primer
     paso". */
  cierre: {
    etiqueta: integra2.cierre.eyebrow,
    titulo: integra2.cierre.titulo,
    texto: integra2.cierre.subtitulo,
    refuerzos: integra2.cierre.refuerzos,
    cupos: integra2.cierre.cupos,
    /* En el pie va después del nombre de `autor`, que es un enlace. */
    pie: "Santa Fe, Argentina",
    email: "pbrunet@innerflowai.com",
    legales: [
      { texto: "Términos", href: "/legal/terminos" },
      { texto: "Privacidad", href: "/legal/privacidad" },
      { texto: "Cookies", href: "/legal/cookies" },
    ],
  },
};
