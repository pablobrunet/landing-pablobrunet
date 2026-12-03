/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 3 de 5)
   3 ejemplos armados + 3 de metodología
   ===================================================================== */
import type { Post } from "./blog";

export const blogDic3: Post[] = [
  /* =================================================================
     E5 — EJEMPLO ARMADO: HOTEL PEQUEÑO
     ================================================================= */
  {
    slug: "ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia",
    titulo: "Un hotel de doce habitaciones y las mismas veinte preguntas de siempre: cómo responder rápido sin perder el trato personal",
    tituloSeo: "Hotel pequeño: responder consultas de huéspedes con IA",
    categoria: "Casos",
    fecha: "2026-11-22",
    fechaLabel: "22 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un hotel pequeño que recibe consultas por WhatsApp, mail y mensajes de plataformas. Cómo se prepara una hoja de datos, qué redacta la IA, qué sigue siendo siempre humano (tarifas y disponibilidad) y qué medir.",
    img: "/images/blog/ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que los cambies por los de tu alojamiento.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un hotel de doce habitaciones tiene a una persona en recepción que también atiende teléfonos, cobra y coordina limpieza. Las consultas llegan por tres lugares y se repiten: horario de check-in, si aceptan mascotas, si hay estacionamiento, cómo llegar desde la terminal, qué incluye el desayuno. Las que llegan de noche se contestan a la mañana, y a veces el huésped ya reservó en otro lugar.",
      },
      {
        tipo: "subtitulo",
        texto: "El primer paso no es la IA: es una hoja de datos",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de usar cualquier herramienta, el hotel escribe **una hoja con todo lo que se pregunta y su respuesta correcta**: horarios, políticas, servicios, cómo llegar, qué hay cerca. Una página, revisada por el dueño. Esa hoja es el único lugar de donde la IA puede sacar información.",
      },
      {
        tipo: "tabla",
        titulo: "Qué contesta la IA y qué no",
        columnas: ["Tipo de consulta", "Quién responde"],
        filas: [
          ["Horarios, políticas, servicios, cómo llegar", "La IA redacta desde la hoja; recepción aprueba"],
          ["Disponibilidad de fechas", "Una persona, mirando el sistema"],
          ["Tarifas y descuentos", "Una persona"],
          ["Reclamos y situaciones delicadas", "Una persona, sin excepción"],
          ["Pedidos especiales (cuna, dieta, llegada tarde)", "La IA arma el borrador; una persona confirma"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Atención de consultas por día (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Consultas por día", "25", "25"],
          ["Minutos por consulta", "4", "2 (revisar y enviar)"],
          ["Minutos por día", "100", "50"],
          ["Tiempo hasta la primera respuesta", "Horas; de noche, a la mañana siguiente", "Dentro de la hora en horario de atención"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Casi una hora diaria liberada para quien está en recepción. Pero lo que cuenta para un alojamiento es la velocidad: quien consulta suele escribirles a varios lugares, y el que responde primero y con claridad tiene ventaja. El indicador sería **cuántas consultas quedan sin responder pasadas 24 horas**, antes y después.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal",
      },
      {
        tipo: "lista",
        items: [
          "**Una política vieja en la hoja.** Si cambió el horario de check-in y la hoja no, la IA lo repite con total seguridad.",
          "**Prometer lo que no se puede.** «Sí, aceptamos mascotas» sin aclarar tamaño o costo. La hoja tiene que decir los límites.",
          "**Perder el trato personal.** Un mensaje perfecto pero frío no es el estilo de un hotel chico. Se incluye en la instrucción el tono de la casa y un ejemplo.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta un bot que conteste solo?** No para empezar. Con borradores y una persona que aprueba ya se gana mucho. Si más adelante se automatiza, conviene mirar qué [cuesta un bot en WhatsApp](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale) y cómo [prepararse para el pico](/blog/diciembre-pico-de-consultas-whatsapp-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y los mensajes en otros idiomas?** Es una de las tareas donde la IA ayuda más, pero una persona que sepa el idioma debería revisar la primera tanda.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés armar la hoja de datos de tu alojamiento y probar con tus consultas reales, lo hacemos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E6 — EJEMPLO ARMADO: ESTUDIO DE ARQUITECTURA
     ================================================================= */
  {
    slug: "ejemplo-estudio-de-arquitectura-propuestas-con-ia",
    titulo: "Un estudio de arquitectura y sus propuestas de honorarios: cómo salir de la página en blanco sin perder criterio",
    tituloSeo: "Estudio de arquitectura: propuestas con ayuda de IA",
    categoria: "Casos",
    fecha: "2026-11-26",
    fechaLabel: "26 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un estudio de tres profesionales que arma unas seis propuestas por mes. Cómo se prepara el borrador con las notas de la primera reunión y un modelo propio, qué decide siempre el arquitecto y cuánto podría adelantarse la respuesta al cliente.",
    img: "/images/blog/ejemplo-estudio-de-arquitectura-propuestas-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-estudio-de-arquitectura-propuestas-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que hagas la cuenta de tu estudio.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un estudio de tres profesionales recibe consultas de remodelaciones y obras chicas. Después de la primera reunión con el cliente, hay que armar una propuesta: alcance, etapas, honorarios y condiciones. Cada una lleva unas cinco horas porque cada vez se arma casi de cero, y mientras tanto el cliente espera, compara y a veces elige a quien le contestó antes.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea: del borrador a la propuesta",
      },
      {
        tipo: "parrafo",
        texto:
          "El arquitecto anota durante la reunión lo que el cliente pidió, el presupuesto que maneja y lo que le preocupa. Con esas notas y **el modelo de propuesta del estudio**, la IA arma un primer borrador: descripción del trabajo, etapas y condiciones. El arquitecto pone el criterio: alcance real, honorarios y plazos.",
      },
      {
        tipo: "tabla",
        titulo: "Qué hace cada uno",
        columnas: ["Parte de la propuesta", "Quién la define"],
        filas: [
          ["Descripción de lo que el cliente pidió", "La IA, desde las notas; el arquitecto corrige"],
          ["Etapas y entregables", "El modelo del estudio; el arquitecto adapta"],
          ["Honorarios", "El arquitecto, siempre"],
          ["Plazos", "El arquitecto, según su agenda real"],
          ["Condiciones generales", "Texto fijo del estudio, revisado por quien corresponda"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Propuestas por mes (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Propuestas por mes", "6", "6"],
          ["Horas por propuesta", "5", "2,5"],
          ["Horas al mes", "30", "15"],
          ["Días entre la reunión y la propuesta", "5", "2"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Quince horas al mes es mucho para un estudio chico, pero lo que importa es el tiempo de respuesta: pasar de cinco a dos días entre la reunión y la propuesta puede hacer la diferencia con el cliente que está comparando. El indicador a seguir: de las propuestas enviadas, cuántas se aceptan, antes y después.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal",
      },
      {
        tipo: "lista",
        items: [
          "**Alcance ambiguo.** Un borrador prolijo que dice «incluye todo» genera problemas más adelante. El alcance se escribe con lo que se incluye y lo que no.",
          "**Normativa inventada.** La IA no debe citar artículos del código de edificación ni requisitos municipales: eso lo verifica el profesional contra la fuente.",
          "**Honorarios que no reflejan el trabajo.** La IA no sabe cuánto cuesta tu hora ni tu complejidad. No se le pide.",
          "**Datos del cliente.** Direcciones y nombres, en un plan de empresa.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "parrafo",
        texto:
          "Con las próximas tres propuestas reales: el arquitecto las arma como siempre y compara el tiempo y el contenido con el borrador de la IA. Si el borrador le ahorra más de una hora y no obliga a rehacer secciones enteras, se sigue. Para armar el modelo de instrucciones se puede usar [esta plantilla](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Le molesta al cliente que se use IA?** Lo que le interesa es la respuesta clara y a tiempo. Si querés ser transparente, la [política de uso de IA de una página](/blog/politica-de-uso-de-ia-en-una-pagina) ayuda a explicarlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para las memorias descriptivas?** Para el primer borrador, sí; el contenido técnico lo revisa el profesional.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés probar esto con tus propuestas reales, lo hacemos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E7 — EJEMPLO ARMADO: AGROPECUARIA
     ================================================================= */
  {
    slug: "ejemplo-agropecuaria-asesoramiento-de-insumos-con-ia",
    titulo: "Una agropecuaria y las consultas sobre productos: cómo encontrar rápido la hoja técnica correcta sin reemplazar al ingeniero agrónomo",
    tituloSeo: "Agropecuaria: consultas de insumos con IA, con límites",
    categoria: "Casos",
    fecha: "2026-11-30",
    fechaLabel: "30 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un comercio de insumos agropecuarios donde el mostrador pasa horas buscando datos de productos en hojas técnicas. Cómo se organizaría un buscador con las hojas del fabricante, qué consultas siempre pasan al profesional matriculado y qué medir.",
    img: "/images/blog/ejemplo-agropecuaria-asesoramiento-de-insumos-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-agropecuaria-asesoramiento-de-insumos-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que los reemplaces por los de tu comercio.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Una agropecuaria con tres vendedores y un ingeniero agrónomo atiende a productores de la zona. Una parte importante de las consultas son del tipo «¿se puede mezclar esto con aquello?», «¿qué plazo de carencia tiene?», «¿cuánto rinde un bidón?». Para contestar, el vendedor busca en hojas técnicas de los fabricantes, y a veces tiene que interrumpir al ingeniero.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea: encontrar rápido lo que dice el fabricante",
      },
      {
        tipo: "parrafo",
        texto:
          "Se cargan en una herramienta de IA **sólo las hojas técnicas y marbetes oficiales** de los productos que la casa vende. El vendedor pregunta y la herramienta responde con lo que dice el documento, citando de qué hoja lo sacó. No «sabe» de agronomía: busca y resume lo que está escrito.",
      },
      {
        tipo: "tabla",
        titulo: "Qué responde la herramienta y qué no",
        columnas: ["Consulta", "Cómo se resuelve"],
        filas: [
          ["Qué dice la hoja del fabricante (rendimiento, presentación, plazo de carencia)", "La herramienta, citando el documento; el vendedor lo verifica"],
          ["Qué dosis usar en un lote concreto", "El ingeniero agrónomo"],
          ["Compatibilidad entre dos productos", "El ingeniero agrónomo, con la hoja a la vista"],
          ["Qué hacer ante una plaga o problema en el cultivo", "El ingeniero agrónomo"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Consultas de producto por día (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Consultas sobre datos de producto", "20", "20"],
          ["Minutos por consulta", "8", "3"],
          ["Horas por día", "2,7", "1"],
          ["Interrupciones al ingeniero", "A medir", "A medir"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con esos supuestos serían unas **1,7 horas por día** menos en búsquedas. Pero el indicador que más importa en este negocio es otro: cuántas veces por semana el ingeniero tiene que dejar lo que está haciendo para contestar algo que figuraba en una hoja. Si esa cifra baja, su tiempo vuelve a visitas y asesoramiento, que es lo que el cliente valora.",
      },
      {
        tipo: "subtitulo",
        texto: "Los límites que no se discuten",
      },
      {
        tipo: "lista",
        items: [
          "**Sólo documentos oficiales.** Si la herramienta tiene acceso a internet abierto, puede traer datos de cualquier lugar.",
          "**La recomendación técnica es de un profesional matriculado.** La herramienta busca lo que dice el fabricante; no decide qué aplicar.",
          "**Hojas actualizadas.** Un producto cambia de formulación o de normativa y la hoja vieja queda cargada. Alguien tiene que ser responsable de reemplazarla.",
          "**Si no está en la hoja, la respuesta es «no figura»**, y el vendedor consulta.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "parrafo",
        texto:
          "Con cincuenta preguntas reales de las últimas semanas, cuyas respuestas ya se conocen. Se mide cuántas contestó bien, cuántas dijo «no figura» y cuántas inventó. Si inventa una sola vez, se revisa cómo está cargada la información antes de usarla en el mostrador. Más sobre cómo decidir si seguir o parar en [esta nota](/blog/cuando-abandonar-una-prueba-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para otros rubros con mucha documentación?** Sí: ferreterías, distribuidoras de insumos médicos o eléctricos, cualquier negocio con manuales y fichas. Tenés más ejemplos en [15 ejemplos de IA aplicada a PyMEs](/blog/15-ejemplos-reales-de-ia-aplicada-a-pymes).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y los datos de los productores?** Que quede fuera de la herramienta. La búsqueda no los necesita.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ver cómo sería con las hojas técnicas de tu negocio, lo trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     M1 — MAPA DE TAREAS
     ================================================================= */
  {
    slug: "mapa-de-tareas-para-elegir-que-automatizar-primero",
    titulo: "El mapa de tareas: cómo listar lo que hace tu equipo y elegir qué mejorar primero, en una hora",
    tituloSeo: "Mapa de tareas: qué automatizar primero con IA",
    categoria: "Método",
    fecha: "2026-10-12",
    fechaLabel: "12 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Antes de elegir una herramienta hay que saber qué tareas se repiten y cuáles cuestan más tiempo o errores. Un ejercicio de una hora, con una tabla de cuatro columnas, que ordena la discusión y evita empezar por lo que más suena en lugar de lo que más conviene.",
    img: "/images/blog/mapa-de-tareas-para-elegir-que-automatizar-primero.jpg",
    imgLabel: "/images/blog/mapa-de-tareas-para-elegir-que-automatizar-primero.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "El problema más común de una PyME que quiere usar IA no es falta de herramientas: es no saber por dónde arrancar. Se prueba lo que mostró un conocido o lo que apareció en las redes, y a los tres meses nadie sabe si sirvió. El mapa de tareas es la forma más simple que encontramos de ordenar ese comienzo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué necesitás",
      },
      {
        tipo: "lista",
        items: [
          "**Una hora**, con una planilla compartida y entre tres y seis personas de distintas áreas.",
          "**Un criterio de tarea:** algo que se hace más de una vez por semana, con pasos que se pueden explicar.",
          "**La regla de no hablar de herramientas.** Todavía no se nombra ninguna.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: cada persona lista sus tareas (15 minutos)",
      },
      {
        tipo: "parrafo",
        texto:
          "Que cada una anote, en una línea, cinco tareas repetitivas de su semana: «contesto consultas de precio», «paso pedidos a la planilla», «armo el informe de lunes». Sin filtrar.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: completar cuatro columnas (20 minutos)",
      },
      {
        tipo: "tabla",
        titulo: "El mapa, con dos tareas de ejemplo",
        columnas: ["Tarea", "Veces por semana", "Minutos cada vez", "¿Tiene reglas claras?", "¿Un error sale caro?"],
        filas: [
          ["Contestar consultas de precio", "30", "4", "Sí", "No"],
          ["Preparar informe de ventas", "1", "90", "A medias", "Sí"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Las dos primeras columnas dan el **tiempo total**: 30 × 4 = 120 minutos por semana en la primera tarea, 90 en la segunda. Las otras dos dicen qué tan **fácil y seguro** es probar con IA: una tarea con reglas claras y donde un error no es grave es mejor candidata que una difusa y delicada.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: elegir tres (15 minutos)",
      },
      {
        tipo: "parrafo",
        texto:
          "Sumá puntos: 1 por cada tarea que consume más de dos horas por semana, 1 por tener reglas claras y 1 si un error no es caro. Las tres con más puntos pasan a la siguiente ronda. En el ejemplo, la consulta de precios sale primera: se hace mucho, tiene reglas y un error es fácil de corregir.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: elegir una y fijar cómo se mide (10 minutos)",
      },
      {
        tipo: "lista",
        items: [
          "**Una sola tarea**, para no dispersarse. Por eso existe el [límite de iniciativas en curso](/blog/limite-de-iniciativas-de-ia-en-curso).",
          "**Un número de partida:** cuánto tarda hoy, cuántos errores tiene.",
          "**Una fecha para revisar:** en dos o tres semanas, con quien la hace.",
        ],
      },
      {
        tipo: "cita",
        texto: "Una tarea elegida por números es más fácil de defender que una elegida por entusiasmo.",
      },
      {
        tipo: "subtitulo",
        texto: "Errores comunes",
      },
      {
        tipo: "lista",
        items: [
          "**Que lo haga una sola persona.** Cada área ve sólo sus tareas; el mapa se arma entre varios.",
          "**Anotar proyectos en lugar de tareas.** «Mejorar la atención al cliente» no es una tarea.",
          "**Elegir lo más vistoso.** La tarea aburrida que se repite cincuenta veces suele rendir más.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si el dueño quiere empezar por otra cosa?** Mostrale el mapa. Si la tarea que quiere no sale en las primeras, es una conversación con números y no con opiniones. Ya hablamos de ese caso en [El dueño quiere hacer algo con IA](/blog/el-dueno-quiere-hacer-algo-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué sigue después?** Una [lista de pasos para los primeros 30 días](/blog/primeros-30-dias-de-ia-en-una-pyme-semana-por-semana) y la guía de [por dónde empezar](/blog/por-donde-empezar-a-implementar-ia-en-una-empresa).",
      },
      {
        tipo: "parrafo",
        texto:
          "Este ejercicio es la primera parte del [Programa INTEGRA](/programa-integra). Si querés hacerlo con tu equipo y con acompañamiento, el primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     M2 — PLANTILLA DE INSTRUCCIONES
     ================================================================= */
  {
    slug: "plantilla-de-instrucciones-para-tareas-repetidas-con-ia",
    titulo: "Una plantilla de instrucciones para tareas repetidas: siete partes que hacen que la IA responda igual de bien todas las veces",
    tituloSeo: "Plantilla de instrucciones para IA en tareas repetidas",
    categoria: "Método",
    fecha: "2026-10-19",
    fechaLabel: "19 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Lo que diferencia a quien consigue buenos resultados con IA de quien no es, casi siempre, la instrucción. Una plantilla de siete partes que se copia y se completa, con un ejemplo hecho para responder un reclamo por demora, y cómo mejorarla con cada error.",
    img: "/images/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia.jpg",
    imgLabel: "/images/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Cuando una tarea se hace una vez, un pedido en el chat alcanza. Cuando se repite veinte veces por semana y la hacen distintas personas, hace falta algo más estable: una instrucción escrita que se pueda reutilizar y mejorar. Esta es la plantilla que usamos como punto de partida.",
      },
      {
        tipo: "subtitulo",
        texto: "Las siete partes",
      },
      {
        tipo: "tabla",
        titulo: "La plantilla",
        columnas: ["Parte", "Qué se escribe", "Ejemplo"],
        filas: [
          ["1. Objetivo", "Para qué sirve, en una frase", "Responder reclamos por demora en la entrega"],
          ["2. Quién la usa", "Rol y situación", "Una persona de atención al cliente, con un mensaje enojado"],
          ["3. Datos de entrada", "Qué información se le da siempre", "Número de pedido, fecha prometida, estado actual"],
          ["4. Pasos", "Lista numerada, corta", "1. Reconocer la demora. 2. Decir el estado. 3. Ofrecer la opción A o B"],
          ["5. Formato", "Cómo debe verse la salida", "Máximo 6 líneas, sin saludos largos"],
          ["6. Límites", "Lo que no debe hacer", "No prometer fechas. No ofrecer descuentos. No pedir disculpas más de una vez"],
          ["7. Ejemplo", "Un modelo bueno, real, sin datos de clientes", "Una respuesta que hayan aprobado"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo completo",
      },
      {
        tipo: "cita",
        texto:
          "Objetivo: responder reclamos por demora. Sos parte del equipo de atención de una tienda. Cuando te pase el número de pedido, la fecha prometida y el estado, escribí una respuesta de hasta seis líneas, en tono amable y directo. Pasos: reconocé la demora, decí el estado actual, ofrecé esperar o cancelar. No prometas fechas nuevas ni descuentos. Si falta algún dato, pedilo antes de responder.",
      },
      {
        tipo: "subtitulo",
        texto: "Por qué funciona",
      },
      {
        tipo: "lista",
        items: [
          "**Los límites evitan los errores caros.** Decirle qué no hacer pesa tanto como decirle qué hacer.",
          "**El ejemplo fija el tono.** Un buen modelo enseña más que tres párrafos de descripción.",
          "**«Si falta un dato, pedilo»** reduce las respuestas inventadas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo mejorarla: el cuaderno de errores",
      },
      {
        tipo: "parrafo",
        texto:
          "La primera versión nunca es la mejor. Durante dos semanas, anotá cada vez que la respuesta no sirvió y por qué: «ofreció un descuento», «escribió demasiado», «no pidió el número de pedido». Cada error se convierte en una línea de la instrucción. A las dos semanas, la plantilla ya está mucho mejor que el primer día.",
      },
      {
        tipo: "subtitulo",
        texto: "Dónde guardarla",
      },
      {
        tipo: "parrafo",
        texto:
          "En un lugar donde la encuentre todo el equipo: una carpeta compartida con el nombre de la tarea y la fecha de la última mejora. Lo desarrollamos en [la biblioteca de IA del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona). Y si más adelante cambiás de herramienta, esa instrucción viaja con vos, como vimos en [skills y estándares abiertos](/blog/skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta que sea larga?** No. Una tarea simple puede entrar en diez líneas. Lo importante es que tenga las siete partes.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve igual en ChatGPT, Claude y Gemini?** En general sí: son partes de cualquier buen pedido. Los resultados pueden variar por herramienta, y lo ideal es probarla en la que vayas a usar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo reviso lo que sale?** Con [una lista de control](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) armamos estas instrucciones con las tareas reales de tu equipo, no con ejemplos de internet. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     M3 — LISTA DE CONTROL PARA REVISAR LA SALIDA
     ================================================================= */
  {
    slug: "lista-de-control-para-revisar-lo-que-escribe-la-ia",
    titulo: "Lista de control: siete cosas para revisar antes de enviar algo que escribió la IA",
    tituloSeo: "Lista de control para revisar textos hechos con IA",
    categoria: "Método",
    fecha: "2026-10-22",
    fechaLabel: "22 de octubre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "La IA se equivoca con total seguridad, y en una empresa lo que sale con tu firma es tuyo. Siete chequeos que se hacen en dos minutos, y una regla para decidir cuánta revisión necesita cada tipo de texto según lo que pasa si sale mal.",
    img: "/images/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia.jpg",
    imgLabel: "/images/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "El error más caro con IA no es que se equivoque: es que nadie lo revise porque «lo escribió la computadora». Una lista corta, impresa al lado de la pantalla, cambia eso. Esta es la que proponemos como punto de partida.",
      },
      {
        tipo: "subtitulo",
        texto: "Los siete chequeos",
      },
      {
        tipo: "tabla",
        titulo: "Antes de enviar",
        columnas: ["Chequeo", "Qué mirar"],
        filas: [
          ["1. Datos", "¿Cada dato (fechas, medidas, nombres) coincide con el documento original?"],
          ["2. Números", "¿Las cuentas dan? Repetí una a mano"],
          ["3. Nombres y empresas", "¿Está bien escrito el nombre del cliente y de su empresa?"],
          ["4. Promesas", "¿Dice algo que la empresa no puede cumplir (plazo, precio, garantía)?"],
          ["5. Tono", "¿Suena a nosotros? ¿Lo firmaríamos?"],
          ["6. Datos sensibles", "¿Hay información de otra persona que no debería estar?"],
          ["7. Fuente", "¿Cada afirmación importante sale de un documento nuestro o de uno confiable?"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cuánta revisión según lo que está en juego",
      },
      {
        tipo: "parrafo",
        texto:
          "No todo merece el mismo cuidado. La regla es simple: cuanto más cuesta un error, más revisión.",
      },
      {
        tipo: "tabla",
        titulo: "Nivel de revisión",
        columnas: ["Riesgo", "Ejemplos", "Revisión"],
        filas: [
          ["Bajo", "Borrador interno, ideas, resumen para uno mismo", "Una lectura"],
          ["Medio", "Mensaje a un cliente, publicación, respuesta de consulta", "Los siete chequeos"],
          ["Alto", "Presupuestos, contratos, cartas por reclamos, datos fiscales", "Los siete chequeos y una segunda persona"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Los errores más típicos",
      },
      {
        tipo: "lista",
        items: [
          "**Datos inventados con apariencia de verdad:** una fecha, un artículo de una norma, una cifra de un informe que no existe.",
          "**Un número que no cierra:** suma mal y lo presenta ordenado.",
          "**Una promesa que se le escapa:** «le entregamos el jueves» cuando nadie lo dijo.",
          "**El nombre equivocado:** otro cliente de un pedido anterior.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se vuelve un hábito",
      },
      {
        tipo: "lista",
        items: [
          "**Imprimila o dejala fijada** donde se escribe.",
          "**Anotá los errores que aparezcan** y devolvelos a la [instrucción](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
          "**Definí quién revisa lo de riesgo alto**, con nombre. Si no hay una persona, nadie lo hace.",
          "**Hablalo en la reunión semanal.** Un [momento corto para compartir errores](/blog/reunion-semanal-de-adopcion-de-ia) evita que se repitan.",
        ],
      },
      {
        tipo: "cita",
        texto: "La IA escribe rápido. La responsabilidad de lo que sale sigue siendo de quien lo envía.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿No es perder el tiempo que ahorra la IA?** Revisar lleva menos que escribir de cero, y se hace más rápido con la práctica. Medirlo es parte de [cómo saber si la IA sirve](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta avisarle al cliente que se usó IA?** Es una decisión de cada empresa; lo importante es tener una postura clara. En [el criterio común de IA](/blog/criterio-comun-de-ia-en-la-empresa) está cómo ponerla por escrito.",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) dejamos listas de control para cada tarea que se automatiza. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },
];
