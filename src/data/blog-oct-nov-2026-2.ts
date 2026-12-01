/* =====================================================================
   BLOG — TANDA OCTUBRE-NOVIEMBRE 2026 (parte 2 de 4)
   ===================================================================== */
import type { Post } from "./blog";

export const blogOctNov2: Post[] = [
  /* =================================================================
     N15 — QUÉ MODELO DE IA USAR PARA CADA TAREA
     ================================================================= */
  {
    slug: "que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026",
    titulo: "Haiku, Fable, Neon, GPT-6.2: qué modelo de IA usar para cada tarea de tu empresa",
    tituloSeo: "Qué modelo de IA usar para cada tarea (noviembre 2026)",
    categoria: "Herramientas",
    fecha: "2026-11-24",
    fechaLabel: "24 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "En noviembre salieron cuatro modelos nuevos y cada uno se presenta como el mejor. Para una PyME la pregunta útil es otra: qué tarea tenés que resolver. Una guía para elegir entre modelos rápidos y modelos potentes, con los precios publicados.",
    img: "/images/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026.jpg",
    imgLabel: "/images/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Entre el 9 y el 23 de noviembre salieron Claude Fable 5.2, Gemini 4 Neon y GPT-6.2, y un mes antes Claude Haiku 5.5. Cada lanzamiento vino con gráficos que muestran que ese modelo le gana a los demás en algo. Si tenés una PyME, la tentación es preguntarse «¿cuál es el mejor?». Es la pregunta equivocada.",
      },
      {
        tipo: "parrafo",
        texto:
          "La pregunta útil es **qué tarea querés resolver**. Porque para resumir cien correos no necesitás el modelo más potente del mercado, y para analizar un contrato complicado no conviene el más barato. Elegir bien es, sobre todo, no pagar de más ni quedarse corto.",
      },
      {
        tipo: "subtitulo",
        texto: "En resumen",
      },
      {
        tipo: "parrafo",
        texto:
          "Cada empresa grande de IA tiene hoy **modelos rápidos y baratos** para tareas repetitivas de volumen y **modelos potentes** para tareas que requieren razonar. Si usás ChatGPT, Claude o Gemini desde el chat con un plan pago, los modelos se actualizan solos y casi siempre podés elegir cuál usar. La diferencia de precio importa de verdad cuando automatizás una tarea que corre cientos de veces por día.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué salió en estos dos meses?",
      },
      {
        tipo: "tabla",
        titulo: "Los modelos nuevos de octubre y noviembre",
        columnas: ["Modelo", "Fecha", "Para qué está pensado", "Precio por millón de tokens (entrada / salida)"],
        filas: [
          ["Claude Haiku 5.5", "7 de octubre", "Volumen: resumir, clasificar, atención en vivo", "US$ 0,10 / US$ 0,50"],
          ["Claude Fable 5.2", "9 de noviembre", "Trabajo complejo y de varios pasos", "US$ 8 / US$ 40"],
          ["Gemini 4 Neon", "18 de noviembre", "Uso general avanzado", "US$ 3 / US$ 15"],
          ["GPT-6.2", "23 de noviembre", "Chat de ChatGPT en planes pagos: imágenes, instrucciones, búsqueda", "Sin precio de API verificado"],
          ["GPT-6.1 Sol (referencia)", "29 de septiembre", "Tareas profesionales y uso de computadora", "US$ 2 / US$ 10"],
        ],
        fuente:
          "Precios de API publicados por cada empresa. Haiku 5.5, para pedidos de hasta 100.000 tokens. Estado al 30/11/2026.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un token es, más o menos, tres cuartos de una palabra. Un millón de tokens equivale a unas 750.000 palabras, varios libros. Para el uso normal desde el chat no tenés que pensar en tokens: pagás la suscripción. Estos precios importan cuando un sistema usa el modelo de forma automática, por ejemplo para clasificar cada correo que entra.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cuándo alcanza con un modelo rápido?",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando la tarea es repetitiva, tiene un objetivo claro y se puede revisar fácil. Anthropic presenta [Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5) justamente para eso: resúmenes, clasificación, soporte en vivo. Cuesta alrededor de un 75 % menos que su versión anterior. Ejemplos en una PyME:",
      },
      {
        tipo: "lista",
        items: [
          "Clasificar los correos que entran: pedido, reclamo, factura, consulta.",
          "Extraer datos de remitos o facturas a una planilla.",
          "Resumir las consultas del día de WhatsApp.",
          "Responder preguntas frecuentes con información que ya está escrita.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Cuándo conviene un modelo potente?",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando la tarea requiere juntar información de varios lados, razonar o decidir algo con matices. Anthropic describe [Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2) como su modelo más capaz y lo incluye en los planes Pro y Team con un límite de hasta la mitad del uso semanal. Google presenta [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) para quienes pagan Google AI Pro o Ultra. Ejemplos:",
      },
      {
        tipo: "lista",
        items: [
          "Analizar un contrato o un pliego de licitación y marcar los riesgos.",
          "Armar un presupuesto complejo a partir de un pedido desordenado.",
          "Preparar el análisis de ventas del trimestre con varias planillas.",
          "Revisar un procedimiento interno y proponer cómo simplificarlo.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Una forma simple de elegir",
      },
      {
        tipo: "tabla",
        titulo: "Tres preguntas para elegir el modelo",
        columnas: ["Pregunta", "Si la respuesta es sí", "Si la respuesta es no"],
        filas: [
          ["¿La tarea se repite decenas o cientos de veces por día?", "Modelo rápido: el costo se multiplica", "Da igual el precio: elegí por calidad"],
          ["¿Un error se detecta fácil al revisar?", "Modelo rápido, con revisión", "Modelo potente, y revisión igual"],
          ["¿Hay que juntar información de varios documentos?", "Modelo potente", "Modelo rápido alcanza"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no cambia con cada lanzamiento",
      },
      {
        tipo: "parrafo",
        texto:
          "Te va a pasar: alguien del equipo leyó que salió un modelo nuevo y propone cambiar de herramienta. Antes de hacerlo, probá con una tarea real tuya, no con los ejemplos del anuncio. En mi experiencia, la diferencia entre el mejor y el segundo mejor modelo casi nunca es lo que frena a una PyME. Lo que la frena es no tener la tarea bien definida, no tener los datos ordenados o que lo aprendido no llegue al resto del equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y hay algo más: cambiar de herramienta tiene un costo oculto. Las instrucciones guardadas, los proyectos y la costumbre del equipo no se mudan solos. Si tu herramienta actual hace bien la tarea, el modelo nuevo de la competencia no es motivo suficiente.",
      },
      {
        tipo: "cita",
        texto: "El mejor modelo es el que resuelve bien tu tarea al menor costo. No el que ganó el gráfico de la semana.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo elegir el modelo en el chat?** En los planes pagos de ChatGPT, Claude y Gemini, sí: hay un selector. En los gratuitos, normalmente usás el que te asignan.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿GPT-6.2 está en el plan gratuito?** No. Según las [notas de versión de OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), llegó el 23 de noviembre a Plus, Pro, Business y Enterprise.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene pagar dos herramientas?** Pocas veces. Si querés comparar, revisá [esta nota sobre ChatGPT, Gemini o Claude](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre).",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) elegimos la herramienta y el modelo según las tareas reales de tu empresa, no según el último anuncio. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Anthropic — Claude Haiku 5.5 (7 de octubre de 2026)", url: "https://www.anthropic.com/claude-haiku-5-5" },
          { label: "Anthropic — Claude Fable 5.2 y Mythos 5.2 (9 de noviembre de 2026)", url: "https://www.anthropic.com/claude-fable-and-mythos-5-2" },
          { label: "Google — Introducing Gemini 4 Neon (18 de noviembre de 2026)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
          { label: "Google AI Studio — Precios de la API de Gemini", url: "https://aistudio.google.com/docs/pricing" },
          { label: "OpenAI — Introducing GPT-6.1 Sol (29 de septiembre de 2026)", url: "https://openai.com/index/introducing-gpt-6-1-sol/" },
          { label: "OpenAI — ChatGPT Release Notes", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
        ],
      },
    ],
  },

  /* =================================================================
     N14 — IA QUE USA LA COMPUTADORA: QUÉ TAREAS DELEGAR
     ================================================================= */
  {
    slug: "ia-que-usa-la-computadora-que-tareas-delegar",
    titulo: "La IA ya puede usar tu computadora: qué tareas delegarle y cuáles todavía no",
    tituloSeo: "IA que usa la computadora: qué tareas delegar",
    categoria: "Método",
    fecha: "2026-11-23",
    fechaLabel: "23 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Claude, ChatGPT y Copilot ya pueden ver la pantalla y trabajar en tus programas como lo haría una persona. Qué se habilitó en noviembre, qué tareas de una PyME tienen sentido para delegar, cuáles no y las reglas mínimas antes de dejar que la IA haga clics.",
    img: "/images/blog/ia-que-usa-la-computadora-que-tareas-delegar.jpg",
    imgLabel: "/images/blog/ia-que-usa-la-computadora-que-tareas-delegar.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Durante dos años, la IA en la oficina fue un chat: vos preguntabas, ella respondía, y después vos copiabas y pegabas. En noviembre de 2026 eso cambió de forma visible. Las tres empresas grandes habilitaron, para los planes de empresa, que la IA **use la computadora**: que vea la pantalla, abra programas, complete formularios y se mueva entre planillas.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para una PyME, esto es más relevante que cualquier modelo nuevo. Muchas tareas administrativas no se automatizaban porque el programa que usás no tiene forma de conectarse con nada: el sistema de gestión viejo, la web del banco, el portal de un proveedor. Una IA que hace clics como una persona puede, en teoría, trabajar ahí. La pregunta es en qué casos conviene.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué se habilitó en noviembre?",
      },
      {
        tipo: "tabla",
        titulo: "IA que usa la computadora, a noviembre de 2026",
        columnas: ["Herramienta", "Qué hace", "Para quién"],
        filas: [
          ["Claude (uso de computadora)", "Ve la pantalla y trabaja en las aplicaciones que le permitas", "Team y Enterprise, en beta desde el 20 de noviembre"],
          ["ChatGPT, plugin de contabilidad", "Concilia movimientos y arma asientos desde la app de escritorio", "Según plan y espacio de trabajo, desde el 18 de noviembre"],
          ["Microsoft Copilot Autopilot", "Hace tareas de varios pasos por su cuenta", "Sólo clientes del programa Frontier, desde el 17 de noviembre"],
        ],
        fuente:
          "Fuentes: notas de versión de Claude y de ChatGPT, blog de Microsoft Copilot. Estado al 30/11/2026.",
      },
      {
        tipo: "parrafo",
        texto:
          "Según las [notas de versión de Claude](https://support.claude.com/en/articles/12138966-release-notes), la función existía desde marzo como prueba para los planes individuales Pro y Max, y el 20 de noviembre llegó en beta a los planes de equipo. El plugin de contabilidad de ChatGPT, según sus [notas de versión](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), necesita la app de escritorio con el uso de computadora configurado. Y Microsoft presentó Autopilot en [Ignite](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/), pero por ahora sólo para un grupo reducido de clientes.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué tareas tiene sentido delegar?",
      },
      {
        tipo: "parrafo",
        texto:
          "Mi criterio es que una tarea es buena candidata cuando cumple tres condiciones: **se repite igual**, **el resultado se puede revisar en un minuto** y **un error no sale de la empresa** antes de que alguien lo vea.",
      },
      {
        tipo: "lista",
        items: [
          "**Pasar datos de un lugar a otro.** Copiar los pedidos que llegan por mail al sistema de gestión, o los datos de facturas de proveedores a una planilla.",
          "**Descargar y ordenar.** Bajar los extractos del banco, los comprobantes de un portal o los reportes de una plataforma y dejarlos en la carpeta correcta.",
          "**Preparar, no enviar.** Armar el borrador de la conciliación, del informe semanal o de la respuesta a un proveedor, para que una persona lo revise.",
          "**Revisar listas.** Comparar el stock del sistema contra la planilla del depósito y marcar las diferencias.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué tareas todavía no?",
      },
      {
        tipo: "lista",
        items: [
          "**Pagos y transferencias.** Que prepare la lista de pagos, sí. Que entre al home banking y confirme, no.",
          "**Lo que se envía a clientes sin revisión.** Un precio mal puesto o un mensaje fuera de tono cuesta más que el tiempo que ahorra.",
          "**Tareas que nadie hace igual dos veces.** Si ni el equipo sabe bien cómo se hace, la IA tampoco va a saber.",
          "**Sistemas con datos sensibles sin permisos separados.** Si la IA entra con el usuario del dueño, ve todo lo que ve el dueño.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las reglas mínimas antes de dejarla hacer clics",
      },
      {
        tipo: "lista",
        items: [
          "**Un usuario propio para la IA**, con acceso sólo a lo que necesita esa tarea, no la cuenta de una persona.",
          "**Aprobación humana para todo lo que sale afuera**: correos, mensajes, publicaciones, pagos.",
          "**Empezar mirando.** Las primeras veces, que alguien vea lo que hace en la pantalla. Es la mejor forma de detectar errores de criterio.",
          "**Escribir la tarea paso a paso.** Lo mismo que le explicarías a alguien nuevo. Si no se puede escribir, no está lista para delegar.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Y cuánto ahorra de verdad?",
      },
      {
        tipo: "parrafo",
        texto:
          "Hoy, una IA que usa la computadora es más lenta que una persona entrenada haciendo la misma tarea, y a veces se equivoca en cosas que una persona no se equivocaría, como un botón que cambió de lugar. Lo que ahorra no es velocidad sino **atención**: la persona deja de hacer la tarea y pasa a revisarla. Si revisar lleva dos minutos y hacer llevaba veinte, el negocio es claro. Si revisar lleva lo mismo que hacer, no hay ahorro. Antes de delegar, medí cuánto tarda hoy la tarea, como explico en [esta nota sobre cómo medir](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "cita",
        texto:
          "Una IA que hace clics no reemplaza a quien hace la tarea. Lo convierte en quien la revisa. Eso sólo funciona si revisar es mucho más rápido que hacer.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es lo mismo que un agente?** Es una de las formas en que trabaja un agente: en lugar de conectarse por un enchufe técnico, usa la pantalla. Lo expliqué en [esta nota sobre agentes](/blog/que-es-agente-ia-diferencia-chatbot).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo probarlo con un plan individual?** En Claude, los planes Pro y Max tienen la función como prueba desde marzo. Para una empresa, conviene hacerlo con un plan de equipo, donde el administrador controla los permisos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Funciona con cualquier programa?** Con los que se ven en pantalla, en general sí. Pero cuanto más cambia la pantalla de un día para otro, más errores comete.",
      },
      {
        tipo: "parrafo",
        texto:
          "Elegir qué tareas delegar, armar el paso a paso y definir quién revisa es justamente el trabajo del [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Claude Help Center — Release notes (uso de computadora para Team y Enterprise, 20 de noviembre de 2026)", url: "https://support.claude.com/en/articles/12138966-release-notes" },
          { label: "OpenAI — ChatGPT Release Notes (plugin de contabilidad, 18 de noviembre de 2026)", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
          { label: "Microsoft — Copilot at Microsoft Ignite (17 de noviembre de 2026)", url: "https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/" },
        ],
      },
    ],
  },

  /* =================================================================
     N13 — ESTAFAS CON VOZ CLONADA: PROTOCOLO PARA TRANSFERENCIAS
     ================================================================= */
  {
    slug: "estafas-voz-clonada-empresas-protocolo-transferencias",
    titulo: "«Soy yo, transferí urgente»: cómo proteger a tu empresa de las estafas con voz clonada",
    tituloSeo: "Estafas con voz clonada: protocolo para empresas",
    categoria: "Seguridad",
    fecha: "2026-11-21",
    fechaLabel: "21 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Con un audio de pocos segundos se puede clonar la voz del dueño y pedirle una transferencia a administración por WhatsApp. Qué dicen los datos en Argentina, cómo funciona la estafa y un protocolo de cinco reglas que cuesta cero y conviene tener escrito antes de diciembre.",
    img: "/images/blog/estafas-voz-clonada-empresas-protocolo-transferencias.jpg",
    imgLabel: "/images/blog/estafas-voz-clonada-empresas-protocolo-transferencias.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Viernes, 18:40. La persona de administración recibe un audio de WhatsApp. Es la voz del dueño, con su forma de hablar: «Che, estoy en una reunión, no puedo atender. Necesito que le transfieras ya al proveedor nuevo, te paso el CBU. Es urgente, después te explico». Suena real porque, técnicamente, lo es: es su voz. Pero no la grabó él.",
      },
      {
        tipo: "parrafo",
        texto:
          "Clonar una voz hoy requiere unos segundos de audio, que cualquier dueño de PyME tiene dando vueltas en un video de Instagram, una entrevista o un audio reenviado. Y las estafas que usan esta técnica ya no apuntan sólo a familias: apuntan a empresas, donde una transferencia puede ser mucho más grande.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué dicen los datos?",
      },
      {
        tipo: "parrafo",
        texto:
          "Según una nota de [APF Digital del 20 de noviembre](https://www.apfdigital.com.ar/noticias/2026/11/20/480018-crecen-las-estafas-por-whatsapp-con-voces-clonadas-con-inteligencia-artificial) que cita datos de la Revista Mercado, las estafas de ingeniería social —las que engañan a una persona para que haga algo— crecieron un **183 %** interanual en Argentina, y el uso de deepfakes para fraude, un **66 %**. La misma nota cita una encuesta de CertiSur y D'Alessio IROL: el **43 %** de los argentinos sufrió una ciberestafa o un hackeo, y el **31 %** de los intentos de engaño llegó por WhatsApp.",
      },
      {
        tipo: "dato",
        valor: "40 %",
        texto:
          "de los argentinos confía en las medidas contra el fraude de bancos y empresas. Un año antes era el 83 %. (CertiSur y D'Alessio IROL, citado por APF Digital)",
      },
      {
        tipo: "parrafo",
        texto:
          "El caso más conocido a nivel mundial es el de la consultora Arup, que en enero de 2024 perdió unos US$ 25 millones después de una videollamada en la que todos los «directivos» eran falsos, según recuerda [Infobae](https://www.infobae.com/tecno/2026/05/12/fraudes-corporativos-con-ia-asi-copian-voces-y-rostros-de-directivos-para-cometer-estafas/). Una PyME no mueve esas cifras, pero una transferencia de unos millones de pesos puede ser el sueldo de todo el equipo.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo funciona la estafa?",
      },
      {
        tipo: "lista",
        items: [
          "**Consiguen la voz.** De redes sociales, videos, entrevistas o audios que circularon.",
          "**Consiguen el contexto.** Quién paga en la empresa, cómo se llama el contador, qué proveedores hay. Mucho de eso está en LinkedIn, en la web o en un chat filtrado.",
          "**Crean urgencia.** Viernes a la tarde, el dueño «en una reunión», un proveedor «que corta el servicio». La urgencia es lo que hace que nadie verifique.",
          "**Piden algo fuera de lo normal.** Un CBU nuevo, un pago por adelantado, un cambio de cuenta de un proveedor conocido.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "El protocolo de cinco reglas",
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta tecnología para defenderse. Hace falta un acuerdo escrito que todos conozcan, y que el dueño respete primero. Este es el que propongo:",
      },
      {
        tipo: "lista",
        items: [
          "**Ninguna transferencia se ordena sólo por audio, mensaje o llamada.** Aunque sea la voz del dueño. Siempre se confirma por un segundo canal.",
          "**El segundo canal lo elige quien paga, no quien pide.** Si llega un audio, se llama al número guardado de siempre, no al que mandó el mensaje.",
          "**Una palabra clave interna** para pedidos urgentes, que no esté escrita en ningún chat. Si quien pide no la sabe, no se paga.",
          "**Todo cambio de CBU de un proveedor se verifica** llamando al proveedor a un teléfono conocido, nunca al que viene en el mail del cambio.",
          "**Quien frena una transferencia dudosa nunca está en falta.** Esto lo tiene que decir el dueño en voz alta. Si la persona de administración tiene miedo de demorar un pago, la regla no sirve.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La quinta es la más importante. Las estafas funcionan porque la persona que paga siente que no puede hacer esperar al jefe. Si el jefe dejó claro que prefiere esperar diez minutos a perder plata, la estafa pierde su herramienta principal.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Y la IA puede ayudar a defenderse?",
      },
      {
        tipo: "parrafo",
        texto:
          "Algo, pero menos de lo que se vende. Hay herramientas que intentan detectar voces sintéticas, pero hoy ninguna es confiable al cien por ciento, y en una PyME no tiene sentido pagarlas antes de tener el protocolo. Donde sí sirve la IA es en lo cotidiano: armar el protocolo, convertirlo en un cartel claro para administración, o revisar los mails de cambio de datos bancarios y marcar los que tienen señales raras. Con la regla escrita, la IA ayuda; sin la regla, ninguna herramienta alcanza.",
      },
      {
        tipo: "cita",
        texto: "La mejor defensa contra una voz clonada no es otra IA. Es una regla escrita y un dueño que la respeta.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene dejar de publicar videos para que no clonen mi voz?** No hace falta. Es casi imposible que tu voz no esté en ningún lado. Es más efectivo el protocolo que esconderse.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago si ya transferimos?** Llamá de inmediato al banco para intentar frenar la operación, guardá todos los mensajes y hacé la denuncia. La rapidez cambia el resultado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si el pedido es por videollamada?** La misma regla: se confirma por un segundo canal. Las videollamadas falsas ya existen.",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando acompañamos a una empresa en el [Programa INTEGRA](/programa-integra), el uso seguro de la IA es parte del trabajo desde el primer día: qué datos se comparten, qué se automatiza y qué siempre pasa por una persona. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "APF Digital — Crecen las estafas por WhatsApp con voces clonadas con inteligencia artificial (20 de noviembre de 2026)", url: "https://www.apfdigital.com.ar/noticias/2026/11/20/480018-crecen-las-estafas-por-whatsapp-con-voces-clonadas-con-inteligencia-artificial" },
          { label: "Infobae — Fraudes corporativos con IA: así copian voces y rostros de directivos (12 de mayo de 2026)", url: "https://www.infobae.com/tecno/2026/05/12/fraudes-corporativos-con-ia-asi-copian-voces-y-rostros-de-directivos-para-cometer-estafas/" },
        ],
      },
    ],
  },

  /* =================================================================
     N12 — EL PERFIL DE TU NEGOCIO EN CHATGPT (BUSINESS HUB)
     ================================================================= */
  {
    slug: "perfil-de-tu-negocio-en-chatgpt-business-hub",
    titulo: "Tu negocio ya puede tener perfil dentro de ChatGPT: qué es Business Hub y qué conviene hacer",
    tituloSeo: "Business Hub: el perfil de tu negocio en ChatGPT",
    categoria: "Ventas",
    fecha: "2026-11-20",
    fechaLabel: "20 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "OpenAI lanzó Businesses in ChatGPT: cualquier negocio puede reclamar su perfil, corregir sus datos, cargar productos y ver cuántas veces lo mencionan. Desde el 19 de noviembre, los asistentes propios también llegan a comercios fuera de Estados Unidos. Qué es, qué no hace y por dónde empezar.",
    img: "/images/blog/perfil-de-tu-negocio-en-chatgpt-business-hub.jpg",
    imgLabel: "/images/blog/perfil-de-tu-negocio-en-chatgpt-business-hub.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Hacé la prueba: abrí ChatGPT y preguntale algo que preguntaría un cliente tuyo. «¿Dónde compro repuestos de bombas en Santa Fe?», «¿quién hace instalaciones eléctricas industriales en Rosario?». Fijate si aparecés, qué dice de vos y al lado de quién. Para muchas PyMEs, la respuesta es incómoda: o no aparecen, o aparecen con un teléfono viejo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Hasta noviembre, eso no se podía corregir. ChatGPT armaba su respuesta con lo que encontraba en internet. El 10 de noviembre OpenAI lanzó en beta [Businesses in ChatGPT](https://openai.com/index/introducing-businesses-chatgpt/), y ahora el negocio puede decir quién es.",
      },
      {
        tipo: "subtitulo",
        texto: "En resumen",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay dos piezas. **Business Hub** es el panel donde reclamás y verificás el perfil de tu negocio, corregís datos, cargás productos con precio y disponibilidad, y ves métricas de cuántas veces te mencionan. **Business Agents** son asistentes con la información de tu negocio que responden preguntas de clientes dentro de ChatGPT. El perfil está disponible donde ChatGPT funciona. Los asistentes empezaron en Estados Unidos y desde el 19 de noviembre se abrieron a comercios electrónicos y servicios online de otros países. OpenAI no publicó un precio.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué se puede hacer en Business Hub?",
      },
      {
        tipo: "lista",
        items: [
          "**Reclamar y verificar el perfil.** La verificación se hace con un proveedor externo, Persona, según la [ayuda de OpenAI](https://help.openai.com/en/articles/20001635).",
          "**Corregir los datos del negocio**: descripción, sitio web, información de contacto.",
          "**Cargar productos** con precio y disponibilidad. Si tenés tienda en Shopify, se conecta directamente.",
          "**Ver métricas**: menciones, clics a tu sitio y los temas por los que te encuentran, siempre en forma agregada.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Y qué es un Business Agent?",
      },
      {
        tipo: "parrafo",
        texto:
          "Es un asistente de tu negocio dentro de ChatGPT, en un chat separado del general. Responde preguntas sobre tus productos y tus políticas —envíos, cambios, garantías— con la información que vos cargaste. Hay que revisarlo y publicarlo, y requiere sitio web y verificación. Según la [política de OpenAI](https://openai.com/policies/business-agents-policy/), la verificación no garantiza que te aprueben: OpenAI mira el rubro y el uso previsto antes de publicarlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Además, los negocios pueden patrocinar su asistente como destino de los anuncios de ChatGPT, marcados como patrocinados. No pude confirmar que los anuncios de ChatGPT estén disponibles para anunciantes de Argentina.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no hace (y conviene saber)",
      },
      {
        tipo: "lista",
        items: [
          "**No garantiza más visibilidad.** Tener el perfil verificado no te pone primero en las respuestas.",
          "**Los asistentes no venden ni reservan.** Responden y derivan a tu sitio; la compra sigue siendo en tu tienda.",
          "**Un perfil publicado no se despublica por soporte**, según la ayuda de OpenAI. Revisá bien antes de publicar.",
          "**Los locales físicos tienen limitaciones fuera de Estados Unidos.** Por ahora es más útil para quien vende online.",
          "**OpenAI dice que no comparte con el negocio las conversaciones** de los usuarios, tampoco las que tienen con tu asistente.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Le conviene a mi PyME?",
      },
      {
        tipo: "parrafo",
        texto:
          "Si vendés online o das un servicio que la gente busca, mi criterio es que **vale la pena reclamar el perfil ahora**, aunque no publiques el asistente todavía. Es gratis al menos por ahora, te permite corregir lo que ChatGPT dice de vos y las métricas te muestran algo que hoy no sabés: si los clientes te encuentran por esta vía. El asistente lo dejaría para un segundo paso, cuando tengas escritas las respuestas a las preguntas frecuentes de tus clientes.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu negocio vende sólo a otras empresas por contacto directo, es menos urgente. Igual conviene hacer la prueba de preguntarle a ChatGPT por tu rubro y ver qué responde.",
      },
      {
        tipo: "subtitulo",
        texto: "Por dónde empezar, en cuatro pasos",
      },
      {
        tipo: "lista",
        items: [
          "**Hacé la prueba del cliente.** Cinco preguntas como las haría un cliente, y anotá qué responde ChatGPT.",
          "**Ordená tu información.** Descripción del negocio, zona de cobertura, horarios, políticas de envío y cambios. Lo mismo que tendría que estar en tu web.",
          "**Reclamá el perfil** desde Business Hub, en la barra lateral de ChatGPT en la web, y completá la verificación.",
          "**Mirá las métricas en un mes.** Si aparecen menciones y clics, vale la pena invertir en el catálogo y en el asistente.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "El paso dos es el que más trabajo lleva y el que más rinde: esa misma información ordenada sirve para tu web, para el bot de WhatsApp y para cualquier asistente que quieras armar después. Escribí sobre algo parecido en [esta nota sobre comprar desde ChatGPT](/blog/comprar-desde-chatgpt-argentina-comercio).",
      },
      {
        tipo: "cita",
        texto:
          "Tus clientes ya le preguntan a la IA dónde comprar. Ahora, por primera vez, podés decirle quién sos en lugar de esperar que lo adivine.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta?** OpenAI no publicó precio. Varias coberturas lo describen como gratis en el lanzamiento.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito un plan pago de ChatGPT?** No hace falta cuenta de anuncios ni contrato de empresa para reclamar el perfil.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Funciona en Argentina?** El perfil está disponible donde funciona ChatGPT. Para los asistentes, OpenAI habla de comercios «fuera de Estados Unidos» sin publicar una lista de países, así que hay que probar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Ordenar la información comercial de tu empresa para que la usen tu equipo, tu web y los asistentes de IA es un trabajo que hacemos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — Introducing businesses in ChatGPT (10 de noviembre de 2026, actualizado el 19)", url: "https://openai.com/index/introducing-businesses-chatgpt/" },
          { label: "OpenAI Help Center — Businesses in ChatGPT", url: "https://help.openai.com/en/articles/20001635" },
          { label: "OpenAI — Business Agents Policy (10 de noviembre de 2026)", url: "https://openai.com/policies/business-agents-policy/" },
          { label: "TechCrunch — OpenAI rolls out new business profiles (10 de noviembre de 2026)", url: "https://techcrunch.com/2026/11/10/openai-rolls-out-new-business-profiles-making-chatgpt-just-a-little-bit-more-like-google/" },
        ],
      },
    ],
  },

  /* =================================================================
     N11 — VACACIONES DE ENERO SIN QUE SE FRENE LA EMPRESA
     ================================================================= */
  {
    slug: "vacaciones-sin-que-se-frene-la-empresa-ia",
    titulo: "Enero sin que se frene nada: cómo usar la IA para que la empresa no dependa de quien se va de vacaciones",
    tituloSeo: "Vacaciones sin que se frene la empresa: traspasos con IA",
    categoria: "Equipos",
    fecha: "2026-11-19",
    fechaLabel: "19 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "En enero se va de vacaciones la persona que sabe cómo se hace cada cosa, y la empresa queda esperando que vuelva. Cómo usar la IA en diciembre para escribir los procedimientos que sólo están en la cabeza de alguien, armar el traspaso y que el que queda pueda preguntar sin llamar a la playa.",
    img: "/images/blog/vacaciones-sin-que-se-frene-la-empresa-ia.jpg",
    imgLabel: "/images/blog/vacaciones-sin-que-se-frene-la-empresa-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Todos los eneros, en muchas PyMEs argentinas, pasa la misma escena. La persona de administración se fue quince días a la costa. Llega una factura con un formato raro, un cliente pide una nota de crédito o hay que cargar algo en el portal de un proveedor. Nadie sabe bien cómo se hace. Alguien termina mandándole un WhatsApp: «perdoná que te moleste…».",
      },
      {
        tipo: "parrafo",
        texto:
          "No es un problema de vacaciones. Es un problema de **conocimiento que vive en la cabeza de una sola persona**. Las vacaciones sólo lo hacen visible. Y es justamente el tipo de problema donde la IA ayuda mucho, aunque no de la forma que uno imagina.",
      },
      {
        tipo: "subtitulo",
        texto: "En resumen",
      },
      {
        tipo: "parrafo",
        texto:
          "La IA no reemplaza a quien se va. Lo que hace es **bajar muchísimo el costo de escribir cómo se hacen las cosas**, que es lo que nadie hace porque lleva tiempo. Con dos o tres semanas de diciembre alcanza para dejar escritos los procedimientos críticos, armar un traspaso ordenado y cargar todo en un asistente al que el que queda le pueda preguntar.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Por qué nadie escribe los procedimientos?",
      },
      {
        tipo: "parrafo",
        texto:
          "Porque escribir un procedimiento desde cero es aburrido, lleva horas y siempre hay algo más urgente. Y porque quien sabe hacer la tarea la hace en automático: le cuesta explicar los pasos que da sin pensar. El resultado es que el manual de procedimientos de la mayoría de las PyMEs es una carpeta de 2019 que nadie actualizó.",
      },
      {
        tipo: "parrafo",
        texto:
          "La IA cambia la ecuación: ya no hace falta sentarse a escribir. Alcanza con **contar** cómo se hace la tarea —en voz alta, en un audio, mientras se la hace— y pedirle a la IA que lo convierta en un paso a paso.",
      },
      {
        tipo: "subtitulo",
        texto: "El método en cuatro pasos",
      },
      {
        tipo: "lista",
        items: [
          "**Hacer la lista de tareas críticas.** Las que, si nadie las hace en enero, generan un problema: pagos, facturación, pedidos a proveedores, respuestas a clientes grandes. Rara vez son más de diez por persona.",
          "**Grabar a quien las hace.** Un audio de cinco minutos explicando la tarea mientras la hace, o una grabación de pantalla con la explicación. Sin preparar nada.",
          "**Pedirle a la IA el procedimiento.** Con la transcripción, que arme un paso a paso numerado, con los casos especiales y una sección de «qué hacer si algo sale distinto».",
          "**Que lo pruebe otra persona.** El que va a quedar a cargo hace la tarea siguiendo el procedimiento, con quien la sabe al lado. Lo que no se entiende, se corrige en el momento.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "El paso cuatro es el que más se saltea y el que más importa. Un procedimiento que no probó nadie más que su autor siempre tiene huecos, y se descubren justo el día en que el autor no está.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un pedido que funciona para el paso tres: «Esta es la transcripción de una compañera explicando cómo hace la conciliación de cobranzas. Convertila en un procedimiento paso a paso para alguien que nunca la hizo. Marcá con [CONFIRMAR] todo lo que no quede claro en la transcripción, en lugar de suponerlo».",
      },
      {
        tipo: "subtitulo",
        texto: "El traspaso: una hoja por persona",
      },
      {
        tipo: "tabla",
        titulo: "Modelo de hoja de traspaso",
        columnas: ["Sección", "Qué va"],
        filas: [
          ["Pendientes en curso", "Lo que quedó abierto, en qué estado está y qué falta"],
          ["Fechas de enero", "Vencimientos, pagos programados, entregas comprometidas"],
          ["Tareas críticas", "Enlace al procedimiento de cada una"],
          ["Contactos", "A quién llamar en cada proveedor, banco o cliente clave"],
          ["Cuándo sí molestar", "Las dos o tres situaciones en las que vale la pena llamar a quien está de vacaciones"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La IA puede armar el borrador de esta hoja a partir de los correos y la agenda de las últimas semanas de quien se va. La persona sólo tiene que corregir y completar. Lo que antes llevaba una tarde entera se hace en media hora.",
      },
      {
        tipo: "subtitulo",
        texto: "Un asistente al que preguntarle en enero",
      },
      {
        tipo: "parrafo",
        texto:
          "Con los procedimientos escritos, se pueden cargar en un proyecto de ChatGPT o Claude, o en un skill de Gemini, con la cuenta de empresa. El que queda le pregunta «¿cómo se hace una nota de crédito para un cliente del exterior?» y recibe la respuesta según el procedimiento de tu empresa, no una respuesta genérica. Si la respuesta no está en los documentos, el asistente tiene que decirlo, y ahí sí se llama.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que queda después de enero",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo mejor de este trabajo es que no sirve sólo para las vacaciones. Los mismos procedimientos sirven para incorporar a alguien nuevo, para cubrir una licencia y, sobre todo, para empezar a automatizar: **no se puede automatizar lo que no está escrito**. Muchas de las empresas que después mejoran sus procesos con IA empezaron exactamente así. Lo desarrollé en [esta nota sobre no depender de una persona](/blog/adopcion-de-ia-sin-depender-de-una-persona).",
      },
      {
        tipo: "cita",
        texto:
          "Las vacaciones no crean el problema de que todo dependa de una persona. Lo muestran. Diciembre es el mejor momento para resolverlo.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta uso para transcribir?** Casi todas las herramientas de IA aceptan audio. Para procedimientos con datos internos, usá la cuenta de empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si la persona no quiere que se escriba lo que sabe?** Pasa, y es entendible: a veces se siente que lo que uno sabe es lo que lo hace necesario. Conviene plantearlo como lo que es: que pueda irse de vacaciones sin que la llamen.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántos procedimientos hay que escribir?** Los críticos primero. Diez bien escritos y probados valen más que cincuenta que nadie leyó.",
      },
      {
        tipo: "parrafo",
        texto:
          "Que el conocimiento de la empresa no dependa de una persona es uno de los ejes del [Programa INTEGRA](/programa-integra), porque sin eso ninguna mejora se sostiene. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },
];
