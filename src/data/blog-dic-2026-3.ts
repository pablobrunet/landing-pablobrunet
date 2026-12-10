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
    fecha: "2026-10-29",
    fechaLabel: "29 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un hotel pequeño que recibe consultas por WhatsApp, mail y mensajes de plataformas. Cómo se prepara una hoja de datos, qué redacta la IA, qué sigue siendo siempre humano (tarifas y disponibilidad) y qué medir.",
    paraQuien: "dueños y encargados de hoteles, cabañas, hosterías y alojamientos chicos de Argentina, y de cualquier negocio que responde las mismas preguntas todos los días.",
    claves: [
      "**El punto de partida no es un bot:** es una hoja de datos con las veinte respuestas de siempre, escrita y revisada.",
      "**La IA redacta, una persona confirma:** tarifas y disponibilidad siempre las confirma alguien del hotel.",
      "**Qué se gana:** respuestas más rápidas y parejas, sin perder el trato personal que eligen los huéspedes.",
      "**Cómo saber si sirve:** medir tiempo hasta la primera respuesta y reservas cerradas por consulta, antes y después.",
    ],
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
        texto: "Cómo aplicarlo en tu alojamiento, paso a paso",
      },
      {
        tipo: "parrafo",
        texto:
          "El ejemplo sirve para un hotel, pero el método vale para cualquier alojamiento chico: cabañas, hosterías, departamentos temporarios. Lo ordenamos en los cuatro pasos que usamos en el [Método INTEGRA](/programa-integra): ordenar, elegir, probar y decidir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Ordenar: juntar las preguntas reales.** Bajá los chats de WhatsApp, los correos y los mensajes de las plataformas de reservas de las últimas cuatro semanas. Borrá nombres y teléfonos y pedile a la IA que agrupe las preguntas por tema. En casi todos los alojamientos aparecen las mismas: horario de ingreso y salida, desayuno, estacionamiento, mascotas, cómo llegar, formas de pago, política de cancelación, si hay cuna, si se puede hacer el ingreso más temprano.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. Elegir: escribir la hoja de datos.** Para cada tema, una respuesta correcta y corta, revisada por quien atiende la recepción. Lo que cambia según la fecha —tarifas, disponibilidad, promociones— no va en la hoja: queda marcado como «lo confirma una persona». Esa hoja es lo que la IA va a usar para redactar, y también sirve para capacitar a quien entra a trabajar en temporada.",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. Probar: dos semanas con borradores.** Quien atiende pega cada consulta en ChatGPT, Claude o Gemini, con la hoja de datos adjunta en un proyecto, y recibe un borrador. Lo corrige y lo envía. Durante esas dos semanas se anota cuánto tarda cada respuesta y qué hubo que corregir. Si la corrección es siempre la misma, se mejora la hoja de datos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**4. Decidir: qué queda.** Al final, con los números a la vista, se decide si los borradores siguen, si se suman respuestas rápidas en WhatsApp Business o si conviene un asistente que responda solo las preguntas generales. Lo analizamos en [Meta Business Agent en WhatsApp](/blog/meta-business-agent-whatsapp-que-es-que-revisar) y en la [guía de atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué herramienta usar",
      },
      {
        tipo: "lista",
        items: [
          "**Para redactar con la hoja de datos:** cualquiera de las tres grandes (ChatGPT, Claude o Gemini) con un proyecto o espacio donde quede guardada la hoja. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
          "**Para responder rápido en WhatsApp:** las respuestas rápidas de WhatsApp Business, que son gratis, cargadas con las respuestas de la hoja.",
          "**Para huéspedes de otros países:** la misma herramienta traduce el borrador; una persona revisa que el tono y los datos se mantengan.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir",
      },
      {
        tipo: "parrafo",
        texto:
          "Tres números alcanzan: **tiempo hasta la primera respuesta** (tomá una muestra de 20 consultas por semana), **consultas que terminan en reserva** y **errores en lo que se respondió**. Medilos dos semanas antes de cambiar nada y dos semanas después. Si el tiempo baja y las reservas no caen, la prueba funcionó. Si querés el método completo, está en [cómo medir si la IA le sirve a tu PyME](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Las consultas que más se repiten en un alojamiento chico",
      },
      {
        tipo: "parrafo",
        texto:
          "En hoteles, cabañas y hosterías de pocas habitaciones, las consultas se parecen mucho entre sí. Si la hoja de datos responde estas, cubre la mayor parte del volumen:",
      },
      {
        tipo: "lista",
        items: [
          "**Disponibilidad y precio** para fechas concretas, con y sin desayuno.",
          "**Horarios de ingreso y salida,** y si se puede llegar antes o irse más tarde.",
          "**Cómo llegar,** con referencias para quien viene en auto y en transporte público.",
          "**Mascotas, niños y camas adicionales.**",
          "**Formas de pago, seña y política de cancelación.**",
          "**Estacionamiento, wifi, aire acondicionado o calefacción.**",
          "**Qué hacer cerca:** restaurantes, paseos y distancias.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La disponibilidad y el precio son los datos más delicados, porque cambian todos los días. La IA no debería confirmar nunca una reserva ni un precio por su cuenta: puede preparar la respuesta con la información general y dejar marcado que la disponibilidad la confirma una persona mirando el sistema de reservas.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo responder en otros idiomas",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchos alojamientos reciben consultas en portugués o en inglés, sobre todo en temporada. La IA ayuda mucho en esto: puede preparar la respuesta en el idioma del huésped a partir de la hoja de datos en español. Conviene revisar que los datos —horarios, precios, direcciones— queden iguales en la traducción, y tener escritas en cada idioma las tres o cuatro frases que más se usan, para que el tono sea siempre el mismo.",
      },
      {
        tipo: "cita",
        texto:
          "Respondé esta consulta en el mismo idioma en que está escrita, con la información de la hoja de datos del alojamiento. No confirmes disponibilidad ni precio final: indicá que lo confirmamos en el día. Tono cordial y breve.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta un bot que conteste solo?** No para empezar. En un alojamiento chico, la mayor mejora viene de tener las respuestas de siempre escritas y de que la IA prepare borradores que una persona revisa. Eso ya acelera mucho y mantiene el trato personal. Un bot que responda solo tiene sentido después, sólo para preguntas generales, y con derivación rápida a una persona para tarifas, disponibilidad y pedidos especiales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y los mensajes en otros idiomas?** La IA traduce bien los borradores, así que una recepción que sólo habla español puede responder en inglés o portugués con buena calidad. Conviene que alguien revise que los datos —horarios, precios, condiciones— no cambien al traducir, y mantener el mismo tono cordial. Para frases que se usan siempre, lo mejor es guardar la traducción revisada en la hoja de datos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué datos de los huéspedes se pueden subir a la IA?** Lo mínimo necesario para responder la consulta. Para redactar un borrador no hace falta el nombre completo, el documento ni el teléfono del huésped. Usá un plan de trabajo, no una cuenta personal gratuita, y escribí en la política del hotel qué datos se pueden subir. Los datos de pago nunca deberían pasar por una herramienta de IA de uso general.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo puede ahorrar un hotel chico con IA en las consultas?** Depende del volumen de consultas y de cuánto se tarda hoy en responder. El ejemplo del artículo usa supuestos para que hagas tu propia cuenta. La forma seria de saberlo es medir: anotá durante dos semanas cuánto lleva responder y cuántas consultas llegan, probá con borradores de IA otras dos semanas y compará, contando también el tiempo de revisar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede confirmar reservas o disponibilidad?** No conviene que lo haga sola. La disponibilidad y las tarifas cambian todo el tiempo y un error genera una sobreventa o un huésped enojado. La IA puede preparar la respuesta con los datos que le da una persona, pero la confirmación la hace siempre alguien del alojamiento, mirando el sistema de reservas o la planilla actualizada.",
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
    fecha: "2026-11-01",
    fechaLabel: "1 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un estudio de tres profesionales que arma unas seis propuestas por mes. Cómo se prepara el borrador con las notas de la primera reunión y un modelo propio, qué decide siempre el arquitecto y cuánto podría adelantarse la respuesta al cliente.",
    paraQuien: "socios y profesionales de estudios de arquitectura, ingeniería, diseño y otros servicios profesionales que arman propuestas de honorarios en Argentina.",
    claves: [
      "**La tarea:** pasar de las notas de la primera reunión a un borrador de propuesta con el modelo propio del estudio.",
      "**Lo que decide siempre el profesional:** alcance, honorarios, plazos y criterio técnico.",
      "**Qué se gana:** responder antes al cliente, con propuestas más prolijas y parejas entre socios.",
      "**Cómo probarlo:** con las próximas cinco propuestas, midiendo días hasta el envío y propuestas aceptadas.",
    ],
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
        texto: "Cómo armar el modelo de propuesta del estudio",
      },
      {
        tipo: "parrafo",
        texto:
          "La calidad del borrador depende casi por completo del modelo que le das a la IA. Antes de la primera prueba, juntá tres propuestas que hayan salido bien —idealmente de tipos de obra distintos— y armá con ellas un documento base con las secciones fijas del estudio:",
      },
      {
        tipo: "lista",
        items: [
          "**Presentación del estudio:** quiénes son, qué hacen, obras de referencia. Se escribe una vez y se reutiliza.",
          "**Entendimiento del encargo:** lo que el cliente pidió, con sus palabras. Esta parte la arma la IA a partir de las notas de la reunión.",
          "**Alcance:** etapas incluidas (anteproyecto, proyecto, documentación, dirección de obra) y lo que queda afuera.",
          "**Honorarios y forma de pago:** siempre los completa el profesional.",
          "**Plazos y próximos pasos:** con fechas que el estudio puede cumplir.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Guardalo en un proyecto de ChatGPT o Claude junto con las instrucciones, para no repetir todo en cada propuesta. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
      },
      {
        tipo: "subtitulo",
        texto: "Una instrucción para empezar",
      },
      {
        tipo: "cita",
        texto:
          "Con las notas de la reunión adjuntas y el modelo de propuesta del estudio, redactá el borrador de las secciones «Entendimiento del encargo» y «Alcance». Usá sólo lo que dicen las notas. Lo que no esté claro (superficie, etapas, plazos), marcalo entre corchetes con la pregunta para el cliente. No completes honorarios.",
      },
      {
        tipo: "parrafo",
        texto:
          "La última línea es la más importante: **los honorarios no se delegan**. La IA puede ayudar a ordenar cómo se presentan, pero el número sale del criterio del estudio, de su forma de calcular y de lo que conoce del cliente.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir y cómo decidir",
      },
      {
        tipo: "parrafo",
        texto:
          "Con las próximas cinco propuestas, anotá tres cosas: **días entre la primera reunión y el envío**, **horas de trabajo de cada propuesta** y **si el cliente la aceptó**. Compará con las cinco anteriores. Si el plazo de envío baja y la tasa de aceptación no cae, la prueba funcionó y conviene dejar el modelo como forma de trabajo del estudio. Para la cuenta de horas, usá la guía de [cómo calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "El mismo método sirve para cualquier servicio profesional que arma propuestas: estudios contables, consultoras, agencias, ingenierías. Lo contamos desde el lado comercial en la [guía de IA para ventas](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo adaptar el ejemplo a tu estudio",
      },
      {
        tipo: "parrafo",
        texto:
          "Los supuestos son de un estudio de arquitectura chico, pero el método sirve para cualquier empresa que arma propuestas a medida: estudios de ingeniería, diseño, consultoras, empresas constructoras. La pieza central es el modelo de propuesta del estudio, con sus secciones fijas y sus textos de base. Sin ese modelo, la IA arma propuestas genéricas que hay que reescribir; con él, prepara un borrador que se parece a lo que el estudio ya manda y que sólo hay que ajustar.",
      },
      {
        tipo: "lista",
        items: [
          "**Las secciones fijas:** presentación del estudio, alcance, etapas, honorarios, plazos y condiciones.",
          "**Los textos que se repiten** en cada propuesta, revisados y aprobados una vez.",
          "**Dos o tres propuestas reales** ya enviadas, como ejemplo de tono y nivel de detalle.",
          "**Las reglas de honorarios,** que nunca calcula la IA sola: el borrador deja el espacio marcado para que lo complete una persona.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que la propuesta no puede perder",
      },
      {
        tipo: "parrafo",
        texto:
          "Una propuesta de un estudio vende, sobre todo, la comprensión del proyecto del cliente. Por eso, la parte que describe qué entendió el estudio de lo que el cliente necesita conviene escribirla siempre a partir de las notas de la reunión, revisarla con especial cuidado y personalizarla. La IA ayuda a ordenar esas notas y a redactar con claridad, pero si el cliente siente que recibió un texto genérico, la propuesta pierde fuerza aunque esté prolija. El ahorro de tiempo tiene que ir a las secciones fijas, no a la que demuestra que el estudio escuchó.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo seguir después de la primera propuesta",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando el modelo funciona para propuestas, el mismo material sirve para otras piezas del estudio que hoy llevan tiempo: el informe de avance de obra para el cliente, el acta de cada visita y el resumen de cambios pedidos durante el proyecto. En todos los casos la lógica es la misma: un modelo con secciones fijas, notas reales como punto de partida y una persona del estudio que revisa antes de enviar. Conviene sumar estas tareas de a una, midiendo el tiempo antes y después, para saber cuál rinde más en tu estudio.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Le molesta al cliente que se use IA?** En general, al cliente le importa que la propuesta llegue rápido, que entienda bien lo que pidió y que los honorarios sean claros. Si la IA ayuda a redactar pero el criterio, el alcance y el número son del estudio, la propuesta sigue siendo del estudio. Lo que sí molesta es recibir un texto genérico que no refleja la conversación, y eso se evita revisando.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para las memorias descriptivas?** Sirve para un primer borrador a partir de las notas del proyecto, de la misma forma que con las propuestas: con un modelo del estudio y la instrucción de no inventar datos técnicos. Las superficies, materiales, normas y decisiones de diseño las verifica siempre el profesional. Es una tarea donde la IA ahorra tiempo de redacción, no de criterio.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta de IA conviene para un estudio de arquitectura?** Para redactar propuestas y memorias alcanza con ChatGPT, Claude o Gemini en un plan de trabajo, que permita guardar el modelo del estudio en un proyecto y no use los datos para entrenar. Elegí la que el equipo ya conoce. Las herramientas de imágenes con IA son otro tema, con sus propios cuidados sobre derechos y uso comercial.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede calcular honorarios?** Puede ayudar con cuentas si le das la fórmula del estudio y los datos, pero el número final no conviene delegarlo. Los honorarios dependen de la complejidad, del cliente, de la competencia y del criterio de los socios, cosas que la IA no conoce. Si se usa para calcular, cada número se verifica a mano antes de enviarlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo se ahorra con propuestas armadas con IA?** Depende de cuánto lleva hoy cada propuesta y de cuán bueno sea el modelo del estudio. El ejemplo del artículo usa supuestos para que hagas tu cuenta. La forma de saberlo es medir con las próximas cinco propuestas: horas de trabajo y días hasta el envío, comparados con las cinco anteriores, sumando el tiempo de revisión.",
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
    fecha: "2026-11-06",
    fechaLabel: "6 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un comercio de insumos agropecuarios donde el mostrador pasa horas buscando datos de productos en hojas técnicas. Cómo se organizaría un buscador con las hojas del fabricante, qué consultas siempre pasan al profesional matriculado y qué medir.",
    paraQuien: "dueños y encargados de agronomías, comercios de insumos agropecuarios, veterinarias y distribuidoras técnicas de Argentina.",
    claves: [
      "**La tarea:** encontrar rápido en las hojas técnicas del fabricante el dato que pide el cliente en el mostrador.",
      "**El límite que no se discute:** las recomendaciones de uso y dosis las da el profesional matriculado.",
      "**Qué se gana:** menos tiempo buscando PDFs, respuestas con la fuente a la vista y menos consultas que esperan al ingeniero.",
      "**Cómo probarlo:** con las hojas de los 50 productos más vendidos y un registro de consultas durante tres semanas.",
    ],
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
        texto: "Cómo armar la biblioteca de hojas técnicas",
      },
      {
        tipo: "parrafo",
        texto:
          "Todo depende de que los documentos estén ordenados. Antes de cualquier herramienta, conviene hacer este trabajo, que además sirve aunque nunca se use IA:",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí los 50 productos más consultados,** no todo el catálogo. Con eso se cubre la mayoría de las consultas del mostrador.",
          "**Bajá la hoja técnica y la etiqueta oficial de cada uno** desde el sitio del fabricante, en su versión vigente.",
          "**Nombrá los archivos igual:** marca, producto y fecha de la versión. Así se sabe cuál es la vigente.",
          "**Guardalos en una carpeta compartida** con un responsable de actualizarla cuando el fabricante publica una versión nueva.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con esa carpeta, se puede armar un proyecto en ChatGPT o Claude, o usar Gemini con los archivos de Drive, para que la IA responda **sólo con lo que dicen esos documentos y citando de dónde sale cada dato**. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos). Si la carpeta está desordenada, empezá por [ordenar planillas y carpetas](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Una instrucción para el mostrador",
      },
      {
        tipo: "cita",
        texto:
          "Respondé sólo con la información de las hojas técnicas cargadas. Para cada dato, indicá el producto, el documento y la sección de donde sale. Si la consulta es sobre dosis, mezclas, aplicación en un cultivo puntual o algo que no está en los documentos, respondé: «Esta consulta la responde el ingeniero agrónomo».",
      },
      {
        tipo: "parrafo",
        texto:
          "Esa última regla es la que protege al negocio y al productor. La IA ayuda a encontrar, no a recomendar. En el rubro agropecuario, una recomendación equivocada puede costar una cosecha, y la responsabilidad profesional no se delega.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir durante la prueba",
      },
      {
        tipo: "parrafo",
        texto:
          "Durante tres semanas, quien atiende el mostrador anota en una planilla cada consulta: qué se preguntó, si la IA encontró el dato, si el dato era correcto (verificado en la hoja) y si la consulta tuvo que pasar al ingeniero. Con eso se responden dos preguntas: **¿cuánto tiempo se ahorra buscando?** y **¿cuántas consultas se resuelven sin esperar al profesional?** Si las respuestas son buenas, se suman más productos. Si la IA se equivoca seguido, se revisa la carpeta y las instrucciones antes de seguir.",
      },
      {
        tipo: "parrafo",
        texto:
          "El mismo método sirve para cualquier rubro con mucha documentación técnica: ferreterías industriales, repuestos, insumos médicos, materiales de construcción. Lo contamos también en [IA en una fábrica PyME](/blog/ia-en-la-industria-pyme-claude-for-manufacturing).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo adaptar el ejemplo a tu comercio",
      },
      {
        tipo: "parrafo",
        texto:
          "Los supuestos son de un comercio de insumos agropecuarios, pero el método sirve para cualquier empresa que asesora con información técnica de fabricantes: ferreterías industriales, veterinarias, casas de repuestos, distribuidoras de productos de limpieza profesional. En todos los casos, el vendedor pierde tiempo buscando en hojas técnicas, y el error de dar un dato equivocado tiene consecuencias. Lo que cambia es la biblioteca de documentos: hojas técnicas, fichas de seguridad, manuales o catálogos, según el rubro.",
      },
      {
        tipo: "parrafo",
        texto:
          "La regla que no cambia es la de los límites: la IA encuentra y resume lo que dice el fabricante, citando el documento, y el profesional decide qué recomendar. En rubros donde un error puede afectar la salud, un cultivo o un animal, esa regla no se negocia, y conviene que esté escrita en la instrucción y en la política de la empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con las preguntas que la biblioteca no responde",
      },
      {
        tipo: "parrafo",
        texto:
          "Durante la prueba van a aparecer consultas que ningún documento cubre. Es información valiosa: anotalas en una lista, con la fecha y quién preguntó. Algunas se resuelven pidiendo al fabricante un documento que falta; otras muestran que el comercio necesita una respuesta propia, escrita por el profesional, que se suma a la biblioteca. Con el tiempo, esa lista se achica y la biblioteca cubre casi todo lo que se pregunta en el mostrador.",
      },
      {
        tipo: "cita",
        texto:
          "Si la respuesta no está en los documentos cargados, decí «No figura en las hojas técnicas cargadas» y sugerí consultar al profesional. No completes con información general.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para que la prueba sea útil, conviene que la haga una sola persona del mostrador durante las dos primeras semanas, anotando cada consulta, cuánto tardó en responder y si la respuesta de la IA coincidía con lo que dice la hoja técnica. Con esos datos, la decisión de sumar al resto del equipo deja de ser una cuestión de gustos.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para otros rubros con mucha documentación?** Sí. El método —juntar los documentos oficiales vigentes, ordenarlos y pedirle a la IA que responda sólo con ellos y citando la fuente— sirve para ferreterías industriales, casas de repuestos, insumos médicos o materiales de construcción. En todos los casos conviene definir qué consultas pasan siempre a un profesional y empezar con los productos más consultados, no con todo el catálogo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y los datos de los productores?** Para buscar un dato en una hoja técnica no hace falta subir datos del productor ni de su campo. Si en algún momento se usan datos de clientes, conviene hacerlo en un plan de trabajo, no en una cuenta personal gratuita, y tener escrito qué información se puede subir. Los datos comerciales de cada cliente son parte del valor del negocio.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede recomendar dosis o productos?** No conviene. Las recomendaciones de uso, dosis y mezclas son responsabilidad del profesional matriculado, que conoce el lote, el cultivo y las condiciones. La IA puede ayudar a encontrar rápido lo que dice la etiqueta o la hoja técnica del fabricante, citando la fuente, pero cualquier recomendación la da el ingeniero agrónomo, como siempre.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si la IA inventa un dato técnico?** Es el riesgo principal, y por eso la instrucción le pide que cite el documento y la sección de cada dato. Si no puede citar, no responde. Durante la prueba se verifica cada respuesta contra la hoja original. Si aparecen errores, se revisa si la carpeta tiene versiones viejas o duplicadas y se ajustan las instrucciones antes de seguir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta armar un buscador de hojas técnicas con IA?** Para un comercio, se puede empezar con un plan de trabajo de ChatGPT, Claude o Gemini, de unos 20 a 30 dólares por persona por mes, más el tiempo de ordenar los documentos. No hace falta un desarrollo a medida para la primera prueba. Si funciona y el volumen crece, recién ahí puede tener sentido una herramienta más específica.",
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
    fecha: "2026-10-03",
    fechaLabel: "3 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Antes de elegir una herramienta hay que saber qué tareas se repiten y cuáles cuestan más tiempo o errores. Un ejercicio de una hora, con una tabla de cuatro columnas, que ordena la discusión y evita empezar por lo que más suena en lugar de lo que más conviene.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve como primer paso antes de elegir cualquier herramienta de IA.",
    claves: [
      "**Qué es:** una tabla de cuatro columnas con las tareas de cada persona, cuánto tiempo llevan, cada cuánto se repiten y qué errores generan.",
      "**Cuánto lleva:** una hora con el equipo, dividida en cuatro pasos.",
      "**Para qué sirve:** elegir la primera tarea a mejorar con IA por lo que más conviene, no por lo que más suena.",
      "**Qué sale al final:** tres candidatas y una elegida, con la forma de medir si mejoró.",
    ],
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
        texto: "Un ejemplo completo: una distribuidora de 12 personas",
      },
      {
        tipo: "parrafo",
        texto:
          "Para que se vea cómo queda, este es un mapa resumido de una distribuidora de alimentos de 12 personas. Es un ejemplo armado, con números supuestos, pero con las tareas que más aparecen en el rubro.",
      },
      {
        tipo: "tabla",
        titulo: "Mapa de tareas (extracto)",
        columnas: ["Tarea", "Quién", "Frecuencia", "Tiempo por semana", "Errores o problemas"],
        filas: [
          ["Pasar pedidos de WhatsApp a la planilla", "Administración", "Todos los días", "6 horas", "Productos mal cargados"],
          ["Armar presupuestos para clientes nuevos", "Ventas", "10 por semana", "4 horas", "Demora de 2 días"],
          ["Recordatorios de cobranza", "Administración", "Semanal", "2 horas", "Se olvidan clientes"],
          ["Informe de ventas para el dueño", "Administración", "Mensual", "1 hora por semana en promedio", "Llega tarde"],
          ["Responder consultas de precios", "Ventas", "Todos los días", "5 horas", "Precios desactualizados"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con esta tabla, la discusión cambia. Ya no es «¿qué hacemos con IA?», sino «¿qué tarea de estas conviene mejorar primero?». En este caso, pasar pedidos a la planilla es la más costosa en tiempo y en errores, y es candidata natural. Lo desarrollamos como caso en [una distribuidora y sus pedidos por WhatsApp](/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo puntuar las candidatas",
      },
      {
        tipo: "parrafo",
        texto:
          "Si hay empate entre varias tareas, puntuá cada una del 1 al 3 en cuatro criterios y sumá:",
      },
      {
        tipo: "lista",
        items: [
          "**Tiempo:** cuántas horas por semana consume (3 = mucho).",
          "**Frecuencia:** cada cuánto se repite (3 = todos los días).",
          "**Riesgo:** qué pasa si sale mal durante la prueba (3 = el error no llega a un cliente).",
          "**Datos:** si la información necesaria ya está en algo digital (3 = sí, ordenada).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La que más suma va primero. Es el mismo criterio que usamos en el segundo tramo del [Método INTEGRA](/programa-integra), «elegimos qué probar primero».",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con el mapa después",
      },
      {
        tipo: "parrafo",
        texto:
          "El mapa no se tira después de elegir la primera tarea. Se guarda y se revisa cada mes: las tareas resueltas se marcan, aparecen tareas nuevas y se elige la siguiente. Es la base de la [reunión semanal de adopción](/blog/reunion-semanal-de-adopcion-de-ia) y de la [hoja de ruta de IA](/blog/hoja-de-ruta-ia-2027-pyme) del año. Si una tarea elegida se prueba y no funciona, se vuelve al mapa y se toma la siguiente, sin dramatizar: ver [cómo descartar una iniciativa con evidencia](/blog/descartar-una-iniciativa-de-ia-con-evidencia).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo hacer el mapa si la empresa tiene varias áreas",
      },
      {
        tipo: "parrafo",
        texto:
          "En una empresa de 30 o 40 personas, hacer el mapa con todos a la vez es difícil. Funciona mejor por áreas, en sesiones cortas, con el responsable de cada una:",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** ventas y atención al cliente, que suelen tener más tareas repetidas.",
          "**Semana 2:** administración y compras.",
          "**Semana 3:** operaciones, logística o producción.",
          "**Semana 4:** se juntan los mapas y la dirección elige, con los responsables, la primera tarea de la empresa.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Cada sesión dura alrededor de una hora y sigue los mismos cuatro pasos. Al final del mes, la empresa tiene una lista completa de tareas candidatas, con tiempos y frecuencias, y una primera tarea elegida con criterio. Ese mapa sirve para todo el año: cada vez que se cierra una prueba, se vuelve a él para elegir la siguiente.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué tareas suelen aparecer arriba en el mapa",
      },
      {
        tipo: "parrafo",
        texto:
          "En las PyMEs que acompañamos, las tareas que suelen quedar mejor puntuadas son parecidas: armar presupuestos, responder consultas frecuentes de clientes, cargar facturas o pedidos que llegan por correo, preparar recordatorios de cobranza y armar el informe mensual. Tienen en común que se repiten mucho, que hoy las hace una persona a mano y que el resultado se revisa fácil. No es una regla: en tu empresa puede aparecer otra cosa arriba, y justamente para eso sirve hacer el mapa en lugar de copiar lo que hacen otros.",
      },
      {
        tipo: "cita",
        texto:
          "El mapa no elige por vos: te muestra dónde se va el tiempo para que elijas con datos y no con lo que viste en las redes.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuándo volver a hacer el mapa",
      },
      {
        tipo: "parrafo",
        texto:
          "El mapa no es para siempre. Conviene repetirlo una vez por año, o antes si la empresa cambia mucho: entra un cliente grande, se suma un área, cambia el sistema de gestión o se va una persona clave. En cada repaso aparecen tareas nuevas y otras que ya se resolvieron. Lo importante es que la elección de qué probar siga saliendo de los datos del equipo y no de la última novedad que apareció en las noticias.",
      },
      {
        tipo: "parrafo",
        texto: "Así, el mapa acompaña el crecimiento de la empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si el dueño quiere empezar por otra cosa?** Vale la pena escucharlo y ponerlo en el mapa como una tarea más, con las mismas columnas. Muchas veces la idea del dueño resulta ser la mejor candidata; otras veces el mapa muestra que hay algo que cuesta más tiempo o más errores. Lo importante es que la decisión se tome mirando la tabla con el equipo y no por quién insiste más.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué sigue después?** Con la tarea elegida, se fija cómo se va a medir: cuánto tiempo lleva hoy y cuántos errores genera. Después se prueba con IA durante dos a cuatro semanas, con una persona responsable y una instrucción escrita, y al final se decide si se adopta, se ajusta o se descarta. El mapa se guarda para elegir la siguiente tarea.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un mapa de tareas?** Es una tabla donde cada persona del equipo lista las tareas que hace, cada cuánto, cuánto tiempo le llevan y qué problemas o errores generan. Sirve para ver de un vistazo dónde se va el tiempo de la empresa y elegir con criterio qué mejorar primero con IA, en lugar de empezar por lo que mostró un conocido o lo que está de moda.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo lleva hacer un mapa de tareas?** Alrededor de una hora con el equipo: quince minutos para que cada persona liste sus tareas, veinte para completar las columnas, quince para elegir tres candidatas y diez para elegir una y fijar cómo se mide. En empresas más grandes se puede hacer por área. No hace falta una herramienta especial: una planilla compartida alcanza.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tarea conviene elegir primero?** Una que se repita seguido, que consuma bastante tiempo, cuyos datos ya estén en algo digital y donde un error durante la prueba no llegue a un cliente. En muchas PyMEs argentinas resultan ser pasar pedidos de WhatsApp a una planilla, armar presupuestos o enviar recordatorios de cobranza. Si hay empate, puntuá cada criterio del 1 al 3 y sumá.",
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
    fecha: "2026-10-05",
    fechaLabel: "5 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Lo que diferencia a quien consigue buenos resultados con IA de quien no es, casi siempre, la instrucción. Una plantilla de siete partes que se copia y se completa, con un ejemplo hecho para responder un reclamo por demora, y cómo mejorarla con cada error.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve para cualquier tarea que se repite y la hacen distintas personas.",
    claves: [
      "**Siete partes:** objetivo, quién la usa, datos de entrada, pasos, formato, límites y un ejemplo aprobado.",
      "**Para qué sirve:** que la IA responda igual de bien todas las veces y sin importar quién la usa.",
      "**Cómo mejorarla:** un cuaderno de errores donde cada falla se convierte en una regla nueva.",
      "**Dónde guardarla:** en un proyecto compartido o en la biblioteca del equipo, nunca en el historial de una persona.",
    ],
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
        texto: "Tres plantillas más, listas para adaptar",
      },
      {
        tipo: "parrafo",
        texto:
          "El ejemplo del reclamo por demora sirve para atención al cliente. Estas tres cubren otras áreas donde más se repiten las tareas en una PyME. Están resumidas: al pasarlas a la plantilla, sumales los pasos numerados y un ejemplo real aprobado.",
      },
      {
        tipo: "lista",
        items: [
          "**Presupuestos (ventas).** Rol: asistente comercial de [empresa]. Contexto: vendemos [rubro] a [tipo de clientes]. Tarea: armar el borrador del presupuesto. Datos: pedido del cliente, lista de precios y dos presupuestos modelo. Formato: el de los modelos. Reglas: sólo precios de la lista; no ofrecer descuentos. Si falta algo: marcarlo entre corchetes con la pregunta para el cliente.",
          "**Recordatorio de cobranza (administración).** Rol: responsable de cobranzas. Contexto: clientes con los que queremos seguir trabajando. Tarea: redactar un recordatorio por cliente. Datos: planilla de facturas vencidas. Formato: mensaje de WhatsApp de no más de 4 líneas. Reglas: cordial hasta 10 días de atraso, firme después de 30; no amenazar. Si falta algo: no incluir montos que no estén en la planilla.",
          "**Informe mensual (dirección).** Rol: analista administrativo. Contexto: el informe lo lee el dueño en cinco minutos. Tarea: resumir el mes. Datos: planillas de ventas, cobranzas y gastos. Formato: una página con qué pasó, qué cambió y qué decidir. Reglas: indicar de qué fila sale cada número. Si falta algo: decirlo al final, no estimar.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Tenemos veinticinco más, por área, en [25 instrucciones para ChatGPT listas para usar en una PyME](/blog/25-instrucciones-para-chatgpt-listas-para-usar-en-una-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Los errores más comunes al escribir instrucciones",
      },
      {
        tipo: "lista",
        items: [
          "**Pedir sin contexto.** «Escribí un correo para un cliente» da un resultado genérico. Contale quién es el cliente, qué pasó y qué querés lograr.",
          "**No decir qué hacer si falta información.** Sin esa regla, la IA completa con lo más probable, que muchas veces es falso.",
          "**No dar un ejemplo.** Un buen resultado de muestra vale más que tres párrafos de explicación.",
          "**Escribirla una vez y no mejorarla.** Las mejores instrucciones son las que se corrigieron diez veces con errores reales.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo saber si la instrucción ya está lista",
      },
      {
        tipo: "parrafo",
        texto:
          "Una buena prueba: dale la instrucción a dos personas distintas del equipo, con los mismos datos, y compará los resultados. Si salen parecidos y los dos sirven sin muchas correcciones, la instrucción está lista para guardarse en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona). Si salen muy distintos, falta precisar el formato o las reglas. Medir cuánto se corrige cada resultado también sirve: ver [cómo calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Las instrucciones escritas son la base de lo que hacemos en el [Método INTEGRA](/programa-integra): que lo que funciona quede en la empresa y no en la cabeza de una persona.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo pasar de una instrucción a una plantilla del equipo",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas veces la mejor instrucción de una tarea está en el historial de chat de una persona. Para convertirla en una plantilla que use todo el equipo, proponemos este recorrido de una semana:",
      },
      {
        tipo: "lista",
        items: [
          "**Día 1:** la persona que mejor hace la tarea copia la instrucción que usa hoy y la pega en la plantilla de siete partes, completando lo que falta.",
          "**Día 2:** otra persona del equipo la prueba con cinco casos reales, sin ayuda, y anota dónde se trabó.",
          "**Día 3:** se corrige la plantilla con esas notas.",
          "**Días 4 y 5:** se prueba con diez casos más y se cuenta cuántos salen bien sin corregir.",
          "**Al final de la semana:** si nueve o diez salen bien, la plantilla se guarda en la biblioteca y se comparte con el equipo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Este recorrido parece lento, pero ahorra semanas: una plantilla probada por dos personas funciona para todos, mientras que una instrucción que sólo probó su autor suele fallar en cuanto la usa otro, porque depende de cosas que esa persona sabe y no escribió.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer cuando la tarea cambia",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando cambia algo de la tarea —un precio, una política, un formato—, la plantilla se actualiza en el mismo momento, se anota la fecha del cambio y se avisa al equipo. Conviene que cada plantilla tenga una persona responsable, que es quien la actualiza y quien recibe las dudas. Si una plantilla queda desactualizada, el equipo deja de confiar en ella y vuelve a escribir pedidos sueltos, que es justamente lo que la plantilla venía a evitar.",
      },
      {
        tipo: "parrafo",
        texto: "Una plantilla viva vale más que diez guardadas y olvidadas.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta que sea larga?** No. Una buena instrucción puede entrar en diez líneas si cada una de las siete partes está clara. Lo que importa es que tenga el objetivo, quién la usa, los datos de entrada, los pasos, el formato, los límites y un ejemplo aprobado. Las instrucciones demasiado largas suelen tener reglas que se contradicen. Mejor corta y corregida con errores reales que larga y sin probar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve igual en ChatGPT, Claude y Gemini?** Sí. Está escrita en lenguaje común y funciona en las tres herramientas. Puede haber diferencias de estilo o de cómo manejan archivos grandes, así que si el equipo usa más de una, conviene probar la instrucción en todas y anotar si alguna necesita un ajuste. En las tres se puede guardar dentro de un proyecto o espacio para no copiarla cada vez.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo reviso lo que sale?** Con una lista de control corta: que los datos y los números coincidan con la fuente, que los nombres estén bien escritos, que no se prometa nada que no se pueda cumplir, que el tono sea el de la empresa y que no haya datos sensibles de más. Para textos que salen a clientes, siempre los lee una persona antes de enviar. Tenemos la lista completa de siete puntos en el blog.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es una plantilla de instrucciones para IA?** Es un texto fijo, con partes para completar, que se usa cada vez que se hace la misma tarea con IA. Incluye el objetivo, quién la usa y en qué situación, los datos de entrada, los pasos, el formato, los límites y un ejemplo de buen resultado. Sirve para que el resultado sea parejo sin importar quién la usa, y para mejorar la tarea con el tiempo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Dónde conviene guardar las instrucciones del equipo?** En un lugar compartido: un proyecto de ChatGPT o Claude por área, un documento en Drive o una carpeta con una instrucción por tarea y un ejemplo de buen resultado. Lo importante es que no queden en el historial de una persona, porque cuando esa persona falta, el equipo vuelve a empezar de cero. Conviene que cada instrucción tenga un responsable de mantenerla.",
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
    fecha: "2026-10-07",
    fechaLabel: "7 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA se equivoca con total seguridad, y en una empresa lo que sale con tu firma es tuyo. Siete chequeos que se hacen en dos minutos, y una regla para decidir cuánta revisión necesita cada tipo de texto según lo que pasa si sale mal.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve para cualquier persona del equipo que envíe textos escritos con ayuda de la IA.",
    claves: [
      "**Siete chequeos en dos minutos:** datos, números, nombres, promesas, tono, datos sensibles y fuente.",
      "**La regla:** cuánta revisión necesita un texto depende de qué pasa si sale mal, no de quién lo escribió.",
      "**Lo más peligroso:** datos inventados dichos con total seguridad, sobre todo precios, fechas y normas.",
      "**Cómo se vuelve hábito:** la lista impresa al lado de la pantalla y un registro de errores encontrados.",
    ],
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
        texto: "Cómo aplicar la lista en cada área",
      },
      {
        tipo: "parrafo",
        texto:
          "Los siete chequeos valen para todo, pero cada área tiene su error típico. Conviene que cada equipo sume a la lista general uno o dos puntos propios:",
      },
      {
        tipo: "tabla",
        titulo: "El chequeo extra de cada área",
        columnas: ["Área", "Qué revisar además", "Por qué"],
        filas: [
          ["Ventas", "Que cada precio coincida con la lista vigente", "La IA puede usar un precio viejo de un presupuesto anterior"],
          ["Atención al cliente", "Que no se prometa un plazo ni una solución que nadie aprobó", "Un compromiso escrito es difícil de deshacer"],
          ["Administración", "Que cada número tenga indicada la fila o el comprobante de origen", "Las sumas y lecturas de PDF fallan"],
          ["Recursos humanos", "Que no haya juicios sobre personas ni datos personales de más", "Riesgo legal y de trato"],
          ["Redes y web", "Que no haya marcas, nombres o imágenes de terceros sin permiso", "Lo publicado lo ve todo el mundo"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: el mismo correo antes y después de revisar",
      },
      {
        tipo: "parrafo",
        texto:
          "Un vendedor le pide a la IA un correo para confirmar un pedido. El borrador dice: «Confirmamos su pedido de 40 unidades a $12.500 cada una, con entrega el lunes 15 sin cargo». Al pasar la lista aparecen tres problemas: el precio era de la lista anterior (chequeo de cifras), el cliente había pedido 45 unidades (chequeo de datos) y nadie había aprobado el envío sin cargo (chequeo de promesas). Dos minutos de revisión evitaron una diferencia de precio, un faltante y un costo de envío regalado.",
      },
      {
        tipo: "parrafo",
        texto:
          "Ese ejemplo resume por qué la lista existe: **la IA escribe bien y se equivoca con naturalidad**. El texto suena correcto, y por eso el error pasa si nadie lo busca a propósito.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo convertirla en un hábito del equipo",
      },
      {
        tipo: "lista",
        items: [
          "**Imprimila y pegala al lado de la pantalla** de quienes más textos envían.",
          "**Llevá un registro de errores encontrados** durante el primer mes: qué chequeo lo detectó y qué habría pasado si salía.",
          "**Revisá el registro en la [reunión semanal](/blog/reunion-semanal-de-adopcion-de-ia)** y corregí las instrucciones que generan siempre el mismo error. Muchas veces el problema no es la revisión sino la [instrucción](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
          "**Escribila en la [política de uso de IA](/blog/politica-de-uso-de-ia-en-una-pagina)** como regla de la empresa: nada sale sin revisión.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Revisar no le quita sentido a la IA: el tiempo de revisión es una fracción del que llevaba escribir desde cero. Si querés calcular el ahorro neto, contando la revisión, usá la guía de [cómo calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia). Y si estás empezando a ordenar cómo usa la IA tu equipo, repasá [los errores más comunes al implementar IA](/blog/errores-comunes-al-implementar-ia-en-una-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto tiempo lleva revisar con la lista",
      },
      {
        tipo: "parrafo",
        texto:
          "Una de las dudas más comunes es si revisar con la lista no se come el tiempo que ahorra la IA. En la práctica, una revisión con los siete chequeos lleva entre uno y tres minutos para un correo o una respuesta a un cliente, y algo más para un documento con números. Comparado con escribir desde cero, el ahorro sigue siendo grande. Lo que sí cambia es dónde se pone la atención: en lugar de redactar, la persona revisa datos, números, nombres y promesas, que es justamente donde un error cuesta caro.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con el tiempo, la revisión se vuelve más rápida, porque cada persona aprende dónde suele equivocarse la IA en su tarea. Conviene anotar esos errores típicos en la ficha de cada tarea, para que quien la haga por primera vez sepa dónde mirar primero.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer cuando la revisión encuentra un error",
      },
      {
        tipo: "lista",
        items: [
          "**Corregir el resultado** antes de enviarlo, por supuesto.",
          "**Anotar el error** en el cuaderno de errores de la tarea, con un ejemplo.",
          "**Si el error se repite,** ajustar la instrucción para prevenirlo: por ejemplo, pedir que marque los datos que no encuentra en lugar de completarlos.",
          "**Si el error fue grave,** contarlo en la reunión semanal, sin buscar culpables, para que todo el equipo sepa qué mirar.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Así, cada error encontrado mejora la instrucción y la revisión de todos, en lugar de quedar como una corrección aislada que nadie más conoce.",
      },
      {
        tipo: "subtitulo",
        texto: "Una versión corta para pegar al lado de la pantalla",
      },
      {
        tipo: "parrafo",
        texto:
          "Para que la lista se use, conviene tenerla a la vista. Esta versión resumida entra en una tarjeta:",
      },
      {
        tipo: "lista",
        items: [
          "**¿Los datos son los míos?** Nombres, fechas, montos y códigos, uno por uno.",
          "**¿Las cuentas dan?** Sumas, porcentajes y totales, con calculadora.",
          "**¿Promete algo que no podemos cumplir?** Plazos, precios, garantías.",
          "**¿Inventó algo?** Datos, citas o políticas que no estaban en lo que le di.",
          "**¿Suena a nosotros?** Tono, trato y firma.",
          "**¿Tiene datos que no deberían salir?** Información de otros clientes o interna.",
          "**¿Lo mandaría con mi nombre?** Si la respuesta es no, todavía no está listo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La última pregunta resume todas: quien envía es responsable de lo que dice el texto, lo haya escrito una persona o una IA.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿No es perder el tiempo que ahorra la IA?** No. Revisar un texto con la lista lleva uno o dos minutos; escribirlo desde cero llevaba mucho más. El ahorro neto sigue siendo grande. Lo que sí hace perder tiempo, y plata, es un error que llega a un cliente: un precio equivocado, una fecha que no se cumple o un dato inventado. La revisión es parte del costo de usar IA, y conviene contarla al medir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta avisarle al cliente que se usó IA?** No hay una obligación general en Argentina para avisar que un correo o un presupuesto se redactó con ayuda de IA. Lo importante es que lo que se envía sea correcto y que la empresa se haga cargo de su contenido. Distinto es cuando el cliente conversa con un bot: ahí sí conviene decirle que habla con una IA y ofrecer siempre una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hay que revisar en un texto escrito por IA?** Siete cosas: que los datos coincidan con el documento original, que las cuentas den, que los nombres de clientes y empresas estén bien escritos, que no se prometa nada que la empresa no puede cumplir, que el tono sea el de la empresa, que no haya datos sensibles de otras personas y que cada afirmación importante tenga una fuente confiable. Cada área puede sumar uno o dos chequeos propios, como precios en ventas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Todos los textos necesitan la misma revisión?** No. La revisión depende de qué pasa si el texto sale mal. Un resumen interno para uno mismo necesita poco; un presupuesto, un correo a un cliente o una publicación en redes necesitan la lista completa; un contrato o un texto legal necesita además la mirada de un profesional. La regla es simple: cuanto más cuesta el error, más revisión.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por qué la IA inventa datos?** Porque genera la respuesta más probable según lo que aprendió, no la busca ni la verifica. Cuando le falta un dato, tiende a completar con algo que suena correcto. Por eso conviene pedirle en las instrucciones que marque lo que falta en lugar de completarlo, y revisar siempre precios, fechas, cifras y normas contra la fuente original antes de usarlos.",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) dejamos listas de control para cada tarea que se automatiza. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },
];
