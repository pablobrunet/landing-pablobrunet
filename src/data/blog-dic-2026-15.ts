/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 15)
   Aparecer en las respuestas de la IA, saber si la empresa está lista,
   chatbot en la web, documentar procesos y taller interno de IA.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic15: Post[] = [
  /* =================================================================
     1. APARECER EN LAS RESPUESTAS DE LA IA
     ================================================================= */
  {
    slug: "como-aparecer-en-chatgpt-gemini-y-google-con-ia-pyme",
    titulo: "Cómo hacer que ChatGPT, Gemini y Google con IA recomienden tu negocio (guía para PyMEs, 2026)",
    tituloSeo: "Cómo aparecer en ChatGPT, Gemini y Google con IA",
    categoria: "Ventas",
    fecha: "2026-12-11",
    fechaLabel: "11 de diciembre de 2026",
    lectura: "10 min de lectura",
    resumen:
      "Para que los asistentes de IA mencionen a tu empresa tienen que poder encontrarla, entenderla y confiar en ella. Eso se logra con una ficha de Google completa, un sitio con respuestas claras por servicio y por zona, rastreadores permitidos, datos estructurados y menciones en otros sitios. Es un trabajo de unas semanas, sin trucos ni herramientas especiales.",
    paraQuien: PARA + " Sirve si tu empresa vende servicios o productos y querés que, cuando alguien le pregunte a un asistente de IA por tu rubro y tu zona, tu nombre esté en la respuesta.",
    claves: [
      "**Primero mirá qué dicen hoy:** hacé diez preguntas reales de clientes a ChatGPT, Gemini y Google y anotá si aparecés.",
      "**La base es la misma que en Google:** ficha de empresa completa, sitio claro, reseñas y menciones en otros lugares.",
      "**No bloquees a los buscadores de IA:** revisá el archivo robots.txt y distinguí entre buscar y entrenar.",
      "**Escribí respuestas, no eslóganes:** una página por servicio con precio de referencia, zona, plazos y preguntas frecuentes.",
    ],
    img: "/images/blog/como-aparecer-en-chatgpt-gemini-y-google-con-ia-pyme.jpg",
    imgLabel: "/images/blog/como-aparecer-en-chatgpt-gemini-y-google-con-ia-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Para que un asistente de IA recomiende tu negocio necesita tres cosas: poder encontrar tu información, entender qué hacés y dónde, y encontrar que otras fuentes confiables dicen lo mismo. No existe un botón para pagar y aparecer. Lo que sí existe es un trabajo ordenado sobre tu ficha de Google, tu sitio y tus menciones externas, y se puede hacer en unas pocas semanas.",
      },
      {
        tipo: "parrafo",
        texto:
          "Cada vez más personas le preguntan a ChatGPT, a Gemini o al resumen de IA de Google cosas como «¿quién arregla calderas en Rafaela?» o «¿qué estudio contable trabaja con PyMEs agropecuarias?». La respuesta suele ser corta y nombra a dos o tres empresas. Si la tuya no está, el cliente ni siquiera llega a compararte. Esta guía explica cómo aumentar las chances, sin promesas mágicas.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo deciden los asistentes a quién nombrar?",
      },
      {
        tipo: "parrafo",
        texto:
          "Los asistentes combinan dos fuentes. Una es lo que aprendieron durante su entrenamiento, que puede estar desactualizado. La otra es la búsqueda en la web que hacen en el momento de responder, y es la que más podés influir. Esa búsqueda se apoya en buscadores y en rastreadores propios que leen páginas públicas. Por eso, lo que hace que te nombren se parece mucho a lo que siempre hizo que te encuentren en Google: información clara, actualizada, coherente entre sitios y respaldada por terceros.",
      },
      {
        tipo: "parrafo",
        texto:
          "Google lo dice de forma directa en su documentación: para aparecer en sus funciones de IA, como los resúmenes en la búsqueda, no hay requisitos técnicos adicionales ni un marcado especial. Alcanza con que la página esté indexada y pueda mostrarse con un fragmento de texto. Eso baja el misterio: el trabajo es de contenido y de orden, no de tecnología rara.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: medí dónde estás hoy",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de cambiar nada, armá una lista de diez preguntas que un cliente real le haría a un asistente. Mezclá preguntas de descubrimiento («mejor estudio de arquitectura para una casa en Santa Fe»), de comparación («diferencia entre instalar aire frío-calor o solo frío») y de confianza («¿es confiable la empresa X?»). Hacelas en ChatGPT, en Gemini y en Google, y anotá en una planilla qué empresas nombran, si aparecés vos y qué dicen de tu negocio.",
      },
      {
        tipo: "tabla",
        titulo: "Planilla de medición inicial",
        columnas: ["Pregunta", "Asistente", "¿Aparecemos?", "Quién aparece", "Qué dice de nosotros"],
        filas: [
          ["Mejor [tu rubro] en [tu ciudad]", "ChatGPT", "Sí / No", "Empresas nombradas", "Datos correctos o erróneos"],
          ["Cuánto cuesta [tu servicio principal]", "Gemini", "Sí / No", "Empresas nombradas", "Datos correctos o erróneos"],
          ["Opiniones sobre [tu empresa]", "Google con IA", "Sí / No", "Fuentes citadas", "Datos correctos o erróneos"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Repetí la medición una vez por mes, con las mismas preguntas. Las respuestas de la IA varían de un día a otro, así que no mires una sola vez: mirá si con el tiempo aparecés más seguido. Y fijate en los errores: un teléfono viejo, un horario que cambió o un servicio que ya no ofrecés se corrigen en la fuente de donde lo toman.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: completá y cuidá tu ficha de empresa en Google",
      },
      {
        tipo: "parrafo",
        texto:
          "La ficha de Google (Perfil de Empresa) es una de las fuentes más usadas para negocios locales, tanto por Google como por otros asistentes. Revisá que tenga el nombre exacto de la empresa, la categoría principal correcta, las categorías secundarias, la dirección o zona de servicio, los horarios, el teléfono, el sitio web, fotos reales y una descripción clara de qué hacés. Si cambiaste algo en el negocio, cambialo ahí el mismo día.",
      },
      {
        tipo: "lista",
        items: [
          "**Nombre, dirección y teléfono idénticos** en la ficha, el sitio, las redes y los directorios. Las diferencias confunden.",
          "**Servicios cargados uno por uno,** con una descripción de dos o tres líneas cada uno.",
          "**Reseñas respondidas,** todas, con nombre y de forma específica. Las reseñas sirven como prueba de que la empresa existe y cómo trabaja.",
          "**Preguntas y respuestas** de clientes contestadas, y publicaciones o novedades al menos una vez por mes.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para ordenar las reseñas y no pedirlas de forma torpe, conviene una rutina: cuando termina un trabajo y el cliente quedó conforme, se le envía un mensaje corto con el enlace directo. Sin comprar reseñas ni ofrecer regalos a cambio, porque las plataformas lo penalizan y los asistentes terminan desconfiando de lo que no parece genuino.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: escribí en tu sitio las respuestas que la gente pregunta",
      },
      {
        tipo: "parrafo",
        texto:
          "Un asistente necesita encontrar texto concreto para citar. Una página que dice «soluciones integrales con excelencia» no ofrece nada citable. Una página que dice «instalamos aires acondicionados split en Santa Fe y Santo Tomé; la visita técnica sin cargo; el plazo habitual es de cinco a siete días hábiles desde la confirmación» sí. Cuanto más específica, más fácil de usar.",
      },
      {
        tipo: "lista",
        items: [
          "**Una página por servicio,** con qué incluye, para quién es, cómo se trabaja, plazos habituales y un rango de precios o la forma de calcularlo.",
          "**Una página por zona o sucursal** si atendés en varios lugares, con dirección, mapa y horarios.",
          "**Preguntas frecuentes reales,** con la respuesta en la primera oración. Sacalas de los mensajes que recibís por WhatsApp.",
          "**Quiénes somos:** nombres, matrículas o certificaciones, años de trabajo, rubros que atendés. La confianza se apoya en datos verificables.",
          "**Fecha de actualización** visible en las páginas que cambian, como precios y condiciones.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés una ayuda práctica: pegá en tu asistente de IA los últimos veinte mensajes de clientes y pedile que agrupe las preguntas por tema y proponga una respuesta clara para cada una. Esa lista es el borrador de tu página de preguntas frecuentes. Después la revisás vos, porque los precios, plazos y condiciones tienen que ser los reales. Sobre cómo cargar información de la empresa a un asistente, mirá [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: no le cierres la puerta a los rastreadores",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay un error silencioso y bastante común: un archivo llamado robots.txt, o un ajuste del sitio hecho por la agencia que lo armó, que bloquea a todos los robots de IA «por seguridad». Si bloqueás al rastreador que alimenta la búsqueda de un asistente, ese asistente no puede leer tu sitio y no te nombra. Conviene entender qué hace cada uno.",
      },
      {
        tipo: "tabla",
        titulo: "Qué hace cada rastreador conocido",
        columnas: ["Rastreador", "De quién es", "Para qué sirve", "Qué pasa si lo bloqueás"],
        filas: [
          ["OAI-SearchBot", "OpenAI", "Muestra sitios en los resultados de búsqueda de ChatGPT", "Es menos probable que aparezcas en ChatGPT"],
          ["GPTBot", "OpenAI", "Recoge contenido que puede usarse para entrenar modelos", "No afecta cómo te muestra la búsqueda de ChatGPT"],
          ["ChatGPT-User", "OpenAI", "Visita páginas cuando una persona se lo pide a ChatGPT", "El asistente no puede abrir tu página a pedido"],
          ["Googlebot", "Google", "Indexa páginas para la Búsqueda y sus funciones de IA", "Dejás de aparecer en Google y en sus resúmenes"],
          ["Google-Extended", "Google", "Controla si tu contenido se usa para entrenar Gemini", "No cambia cómo aparecés en la Búsqueda"],
        ],
        fuente: "Documentación pública de OpenAI sobre sus rastreadores y de Google sobre sus rastreadores.",
      },
      {
        tipo: "parrafo",
        texto:
          "La decisión es tuya: algunos negocios prefieren no ceder su contenido para entrenar modelos y bloquean GPTBot o Google-Extended, pero dejan abiertos los que alimentan la búsqueda. Lo importante es que sea una decisión consciente. Pedile a quien administra tu sitio que te muestre el archivo robots.txt y te explique qué está permitido y qué no. Si tu sitio está en una plataforma de tienda o de páginas, revisá en la configuración si hay un ajuste de bloqueo de robots de IA.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: sumá datos estructurados",
      },
      {
        tipo: "parrafo",
        texto:
          "Los datos estructurados son una etiqueta invisible que le dice a los buscadores, en un formato estándar, qué es cada cosa de tu página: el nombre de la empresa, la dirección, los horarios, los servicios, las preguntas frecuentes. Para un negocio local el tipo de dato se llama LocalBusiness. No es obligatorio y no garantiza nada, pero reduce la ambigüedad: la máquina no tiene que adivinar cuál es tu teléfono ni cuál es tu horario.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu sitio está hecho con un gestor de contenidos común, suele haber un complemento que los genera a partir de campos que completás. Si lo armó una agencia, pedile que lo agregue y lo pruebe con la herramienta gratuita de Google para verificar datos estructurados. Esto se hace una vez y se revisa cuando cambian los datos del negocio.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 6: conseguí que otros hablen de vos",
      },
      {
        tipo: "parrafo",
        texto:
          "Los asistentes desconfían de una empresa que sólo habla bien de sí misma. Lo que más pesa es lo que dicen terceros: directorios del rubro, la cámara empresaria de tu ciudad, notas en medios locales, listados de proveedores de tus clientes, perfiles en plataformas del sector, reseñas en sitios especializados. Cada mención coherente con tus datos refuerza la información.",
      },
      {
        tipo: "lista",
        items: [
          "**Cámaras y asociaciones:** pedí que tu perfil incluya el sitio web y una descripción igual a la tuya.",
          "**Clientes y proveedores:** si publican listados de aliados, preguntá si pueden incluirte con un enlace.",
          "**Medios locales:** una nota sobre un trabajo concreto, con datos y nombres, vale más que diez avisos.",
          "**Charlas y publicaciones propias:** artículos firmados con tu nombre y el de la empresa, con la misma presentación en todos lados.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 7: una rutina corta, todos los meses",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** repetí las diez preguntas y actualizá la planilla.",
          "**Semana 2:** respondé reseñas y novedades en la ficha de Google.",
          "**Semana 3:** sumá o mejorá una página de servicio o una respuesta frecuente.",
          "**Semana 4:** revisá que teléfonos, horarios y precios coincidan en el sitio, la ficha y los directorios.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con una rutina así, en dos o tres meses se nota si el nombre aparece con más frecuencia. Si Google Search Console está conectado a tu sitio, también vas a ver qué búsquedas traen visitas y cuáles páginas no se muestran, lo que ayuda a decidir qué escribir después.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no funciona",
      },
      {
        tipo: "lista",
        items: [
          "**Archivos «mágicos» para la IA.** Existen propuestas como llms.txt, un archivo con un resumen del sitio pensado para modelos. Puede sumar como complemento, pero Google aclaró que no necesita ningún archivo especial, y ninguno reemplaza el contenido claro.",
          "**Llenar el sitio de texto generado sin revisar.** Si todas las empresas del rubro publican lo mismo, nadie tiene motivo para citarte.",
          "**Reseñas falsas o compradas.** Las plataformas las detectan y el daño a la confianza es difícil de revertir.",
          "**Prometer en el sitio lo que no cumplís.** Un asistente puede repetir tu promesa y el cliente te la va a reclamar.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: una carpintería de obra en Santa Fe",
      },
      {
        tipo: "parrafo",
        texto:
          "Imaginá una carpintería con ocho personas que trabaja con arquitectos y particulares. Al medir, descubre que cuando le preguntan a un asistente por carpinterías de aberturas en su ciudad, nombra a dos competidoras y a ella no. Al revisar, encuentra que la ficha de Google no tiene servicios cargados, que el sitio sólo tiene una galería de fotos sin texto y que el teléfono del sitio es distinto al de la ficha.",
      },
      {
        tipo: "parrafo",
        texto:
          "En cuatro semanas completa la ficha, escribe una página para cada tipo de trabajo con plazos y rango de precios, publica diez preguntas frecuentes sacadas de sus mensajes y pide a una cámara de la construcción que la incluya en su listado. No hay garantías de resultado, pero cada cambio resuelve una razón concreta por la cual el asistente no tenía de dónde tomar información sobre ella.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Se puede pagar para aparecer en las respuestas de ChatGPT o Gemini?** En las respuestas orgánicas, no: no hay una tarifa que compre la mención. Algunos asistentes y buscadores incorporan o están probando formatos publicitarios, y conviene mirar sus condiciones antes de invertir. Para la mayoría de las PyMEs, la inversión que rinde es la gratuita: ficha completa, sitio claro y menciones externas. Es lo que también mejora el posicionamiento tradicional en Google.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tarda en notarse el cambio?** Depende del punto de partida y de cada asistente. Las correcciones en la ficha de Google suelen reflejarse en días o semanas. Las páginas nuevas necesitan ser rastreadas y, a veces, pasan semanas hasta que aparecen. Lo razonable es medir una vez por mes durante tres meses y comparar. Si no hay cambios en ese plazo, probablemente el problema sea el contenido o la falta de menciones externas, no la paciencia.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito contratar a una agencia?** No para empezar. La medición, la ficha, las respuestas frecuentes y el pedido de menciones los puede hacer alguien del equipo con dos horas semanales. Una agencia o un técnico ayudan con lo que requiere conocimiento del sitio: robots.txt, datos estructurados y velocidad de carga. Si contratás, pedí que te expliquen qué van a cambiar, que te muestren el antes y el después y que el acceso al sitio siga siendo tuyo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si la IA dice cosas incorrectas sobre mi empresa?** Primero buscá de dónde lo toma: una ficha desactualizada, un directorio viejo o una nota antigua suelen ser la causa. Corregí la fuente y publicá en tu sitio la información correcta de forma clara. Algunos asistentes ofrecen un botón para marcar una respuesta como errónea, y vale la pena usarlo. Anotá el error en la planilla y repetí la pregunta al mes siguiente para comprobar si se corrigió.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve igual si vendo sólo por WhatsApp o redes?** Sí, aunque con límites. Un asistente no puede leer un chat privado, pero sí una página pública, una ficha de Google o un perfil abierto. Aunque vendas por mensaje, conviene tener un sitio sencillo con tus servicios, zona, horarios y un botón de contacto, y una ficha de Google cuidada. Es la parte del negocio que sí puede ser encontrada y citada.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago si mis competidores aparecen y yo no?** Mirá qué tienen que vos no: más reseñas, páginas más específicas, menciones en directorios o una ficha más completa. No copies sus textos; copiá la profundidad de la información y volcá tu experiencia real, con casos y datos propios. Con diez respuestas bien hechas, acotadas a tu zona y tu rubro, muchas veces alcanza para empezar a aparecer en las consultas más específicas.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Google Search Central — La búsqueda con funciones de IA y tu sitio web",
            url: "https://developers.google.com/search/docs/appearance/ai-features",
          },
          {
            label: "OpenAI — Rastreadores y agentes de usuario (OAI-SearchBot, GPTBot, ChatGPT-User)",
            url: "https://platform.openai.com/docs/bots",
          },
          {
            label: "Google Search Central — Descripción de los rastreadores de Google (Googlebot, Google-Extended)",
            url: "https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers",
          },
          {
            label: "Google Search Central — Datos estructurados de negocio local (LocalBusiness)",
            url: "https://developers.google.com/search/docs/appearance/structured-data/local-business",
          },
          {
            label: "llms.txt — Propuesta de archivo de resumen para modelos de lenguaje",
            url: "https://llmstxt.org",
          },
        ],
      },
    ],
  },

  /* =================================================================
     2. ¿ESTÁ LISTA TU PYME PARA USAR IA?
     ================================================================= */
  {
    slug: "esta-tu-pyme-lista-para-usar-ia-lista-de-12-puntos",
    titulo: "¿Está tu PyME lista para usar IA? Lista de 12 puntos para saberlo en 20 minutos",
    tituloSeo: "¿Está tu PyME lista para usar IA? Lista de 12 puntos",
    categoria: "Método",
    fecha: "2026-12-12",
    fechaLabel: "12 de diciembre de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Antes de comprar herramientas o armar proyectos, conviene saber en qué punto está la empresa. Estos doce puntos, en cuatro grupos (tareas, información, personas y cuidados), se responden en veinte minutos y muestran por dónde empezar: no hace falta cumplirlos todos, hace falta saber cuáles faltan.",
    paraQuien: PARA + " Sirve si querés incorporar IA pero no sabés por dónde arrancar, o si ya probaste cosas sueltas y querés ordenar el camino.",
    claves: [
      "**Doce preguntas en cuatro grupos:** tareas, información, personas y cuidados.",
      "**No es un examen:** nadie cumple todo. Sirve para ver qué falta y qué conviene hacer primero.",
      "**Una persona a cargo y una tarea concreta** pesan más que la herramienta que elijas.",
      "**El resultado es una acción para esta semana,** no un informe.",
    ],
    img: "/images/blog/esta-tu-pyme-lista-para-usar-ia-lista-de-12-puntos.jpg",
    imgLabel: "/images/blog/esta-tu-pyme-lista-para-usar-ia-lista-de-12-puntos.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una PyME está lista para usar IA cuando puede nombrar una tarea concreta para mejorar, tiene a mano la información que esa tarea necesita, hay una persona dispuesta a probar y a cargo, y existen mínimos cuidados con los datos de clientes. No hace falta tener todo perfecto. Con esta lista de doce puntos podés ver, en veinte minutos, qué tenés y qué te falta.",
      },
      {
        tipo: "parrafo",
        texto:
          "La pregunta «¿por dónde empiezo?» tiene una respuesta distinta para cada empresa. A una le falta una tarea clara, a otra le sobran ganas pero la información está dispersa en diez planillas, y a una tercera le preocupa qué pasa con los datos de los clientes. Contestar las doce preguntas siguientes ayuda a ver cuál es tu caso y a no gastar plata ni tiempo en lo que todavía no corresponde.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo usar esta lista",
      },
      {
        tipo: "parrafo",
        texto:
          "Leé cada punto y respondé con honestidad: **sí** (2 puntos), **a medias** (1 punto) o **no** (0 puntos). Si tenés dudas entre dos respuestas, elegí la más baja. Conviene hacerlo con una segunda persona, porque dueño y equipo suelen ver cosas distintas. Al final sumás y leés qué hacer según el resultado.",
      },
      {
        tipo: "subtitulo",
        texto: "Grupo 1: las tareas (puntos 1 a 3)",
      },
      {
        tipo: "lista",
        items: [
          "**1. Puedo nombrar tres tareas que se repiten todas las semanas y llevan tiempo.** Por ejemplo: responder las mismas consultas, armar presupuestos, pasar datos de un lugar a otro, preparar informes. Si no las podés nombrar, todavía no sabés dónde puede ayudar la IA.",
          "**2. Sé cuánto tiempo lleva cada una.** No hace falta exactitud; alcanza con «dos horas por día» o «medio día por semana». Sin ese dato, después no vas a poder saber si mejoró algo. Mirá cómo hacerlo en [cómo calcular cuánto tiempo ahorra una tarea con IA](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
          "**3. Hay una tarea que, si mejora, el negocio lo nota.** Una respuesta más rápida a los clientes, menos errores en pedidos, presupuestos que salen el mismo día. Si la mejora sólo se notaría en tu escritorio, conviene elegir otra.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Grupo 2: la información (puntos 4 a 6)",
      },
      {
        tipo: "lista",
        items: [
          "**4. Los datos que necesita esa tarea están en un lugar al que se puede acceder.** Lista de precios, historial de clientes, manuales, planillas. Si viven en la cabeza de una persona o en papeles, el primer trabajo es pasarlos a un formato digital.",
          "**5. La información está razonablemente ordenada.** Nombres de archivo claros, una sola versión vigente de cada lista, columnas con el mismo criterio. La IA multiplica el orden, pero también el desorden. Hay una guía en [ordenar planillas y carpetas antes de usar IA](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
          "**6. Alguien sabe cómo se hace la tarea y puede explicarla paso a paso.** Si el proceso cambia cada vez según quién lo haga, primero hay que acordar cómo se hace. Lo trabajamos en [documentar procesos con IA](/blog/documentar-procesos-de-la-empresa-con-ia).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Grupo 3: las personas (puntos 7 a 9)",
      },
      {
        tipo: "lista",
        items: [
          "**7. Hay una persona a cargo de probar y de contarle al resto qué funcionó.** No tiene que ser técnica. Tiene que tener tiempo asignado, aunque sean dos horas por semana, y autoridad para pedir cosas.",
          "**8. Al menos dos personas del equipo quieren probar.** Los equipos que adoptan IA por obligación la abandonan rápido. Si nadie se anota, empezá por lo que le saque trabajo al equipo, no por lo que lo controle.",
          "**9. La dirección está dispuesta a dedicarle tiempo y a aceptar errores al principio.** Si el dueño espera resultados en una semana, el equipo lo percibe y deja de contar lo que sale mal, y sin eso no se aprende. Un camino realista figura en [los primeros 30 días de IA en una PyME](/blog/primeros-30-dias-de-ia-en-una-pyme-semana-por-semana).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Grupo 4: los cuidados (puntos 10 a 12)",
      },
      {
        tipo: "lista",
        items: [
          "**10. Sabemos qué datos no se cargan en una herramienta de IA.** Contraseñas, datos de tarjetas, información de salud, documentos con datos personales de clientes sin necesidad. Un acuerdo escrito de una página alcanza para arrancar: [política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
          "**11. Las cuentas de las herramientas son de la empresa,** no de cada persona con su mail personal. Cuando alguien se va, la empresa conserva lo trabajado y puede quitar el acceso.",
          "**12. Alguien revisa lo que la IA produce antes de que llegue a un cliente.** Ningún texto, número o respuesta sale sin una lectura humana, al menos al principio. Puede ayudar una [lista de control para revisar lo que escribe la IA](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Sumá los puntos y mirá dónde estás",
      },
      {
        tipo: "tabla",
        titulo: "Qué hacer según el resultado",
        columnas: ["Puntaje", "Dónde estás", "Qué hacer esta semana"],
        filas: [
          ["0 a 8", "Todavía sin un punto de partida", "Elegir una tarea (puntos 1 a 3) y medir cuánto tiempo lleva. No compres nada todavía."],
          ["9 a 16", "Hay base, faltan piezas", "Ordená la información y elegí a la persona a cargo (puntos 4 a 7). Después probá con una tarea."],
          ["17 a 24", "Lista para probar con una tarea real", "Elegí una, definí cómo vas a medir y empezá una prueba de dos semanas."],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Mirá también los grupos por separado. Una empresa puede sumar 14 puntos y tener un 0 en cuidados: ahí lo primero es resolver ese grupo, antes que lo demás. Del mismo modo, un puntaje alto con ceros en personas indica que la herramienta va a quedar sin uso. El total sirve para ubicarte, pero el grupo más bajo marca la prioridad.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: una distribuidora de insumos de 22 personas",
      },
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** es un escenario armado para ilustrar la lista, no un cliente real. Una distribuidora responde todos los días consultas de precio y de stock por WhatsApp. Al hacer la lista, saca 14 puntos: tiene tareas claras (1 a 3 con dos puntos cada una), la lista de precios está en una planilla única pero con nombres de columnas distintos en cada hoja (puntos 4 y 5 a medias), no hay nadie con tiempo asignado (punto 7 en cero) y las cuentas de ChatGPT son personales (punto 11 en cero).",
      },
      {
        tipo: "parrafo",
        texto:
          "La lectura es clara. No necesita otra herramienta ni un curso: necesita ordenar la planilla de precios, designar a una persona de administración con dos horas por semana y abrir cuentas de la empresa. Con eso, en dos o tres semanas está en condiciones de probar la primera tarea, que es redactar respuestas de precios y stock desde la planilla.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué no mide esta lista",
      },
      {
        tipo: "parrafo",
        texto:
          "No mide si la IA te va a servir: eso se descubre probando. Tampoco mide si tu empresa «es moderna» o «está atrasada», cosas que no importan para empezar. Mide si hay condiciones mínimas para que una prueba sea útil y no un gasto. Una empresa chica, con papeles y una sola persona que sabe todo, puede estar muy lista si esa persona se anima y tiene una tarea clara.",
      },
      {
        tipo: "subtitulo",
        texto: "Y después de la lista: los tres próximos pasos",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí una sola tarea.** Si tenés dudas, usá el [mapa de tareas para elegir qué automatizar primero](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero).",
          "**Definí una prueba corta,** de dos semanas, con una medida de antes y de después y una fecha para decidir si sigue.",
          "**Repetí la lista en tres meses.** Lo normal es que el puntaje suba solo por haber hecho la prueba, y que aparezcan puntos nuevos para mejorar.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si mi empresa tiene muy poca tecnología?** Eso no impide empezar. Muchas tareas útiles con IA se hacen con un asistente de uso general y archivos comunes, sin sistemas especiales. Lo que hace falta es una tarea clara, información accesible y una persona dispuesta. Si todo está en papel, el primer paso es digitalizar lo que más se consulta, con fotos o escaneos. Con eso ya se puede probar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta un especialista en la empresa para empezar?** No. Para una primera prueba alcanza con una persona curiosa y organizada, que dedique unas horas por semana. Un especialista o un consultor ayuda a elegir bien la tarea, a evitar errores comunes y a acelerar, pero no reemplaza a quien conoce el trabajo. Antes de contratar a alguien, repasá las [diez preguntas antes de contratar a quien implemente IA](/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cada cuánto conviene repetir la lista?** Cada tres meses es un ritmo razonable. En ese tiempo se suelen resolver algunos puntos bajos y aparecen otros. Si cambia algo grande, como un nuevo sistema de gestión, una incorporación importante o un problema con datos, repetila antes. Guardá las respuestas anteriores para comparar y para ver con claridad qué mejoró y qué sigue pendiente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si saco pocos puntos?** Nada grave: significa que hay trabajo previo. Un puntaje bajo es una buena noticia si lo descubrís antes de gastar en herramientas. Concentrate en los grupos con cero y resolvelos de a uno, empezando por una tarea clara y una persona a cargo. Con dos o tres semanas de orden, el puntaje suele subir bastante y la primera prueba sale mucho mejor.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La completo yo solo o con el equipo?** Conviene que la completen al menos dos personas por separado y después comparen. El dueño suele puntuar más alto en personas y cuidados que el equipo, y esa diferencia es información valiosa: indica qué cosas la dirección da por hechas y el equipo no ve. Resolver esas diferencias antes de empezar evita muchos malentendidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para empresas de cualquier rubro?** Sí. Las preguntas no dependen del rubro: hablan de tareas, información, personas y cuidados, que existen en un taller, un comercio, un estudio o una agropecuaria. Lo que cambia es qué tareas aparecen en el grupo 1. Si no sabés qué buscar, mirá [15 ejemplos reales de IA aplicada a PyMEs](/blog/15-ejemplos-reales-de-ia-aplicada-a-pymes) para tener referencias.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Agencia de Acceso a la Información Pública — Protección de datos personales",
            url: "https://www.argentina.gob.ar/aaip/datospersonales",
          },
        ],
      },
    ],
  },

  /* =================================================================
     3. CHATBOT EN LA WEB
     ================================================================= */
  {
    slug: "chatbot-en-la-web-de-tu-empresa-cuando-conviene-y-cuanto-cuesta",
    titulo: "Chatbot en la web de tu empresa: cuándo conviene, cómo armarlo y cómo calcular lo que cuesta",
    tituloSeo: "Chatbot con IA en tu web: cuándo conviene y cuánto cuesta",
    categoria: "Herramientas",
    fecha: "2026-12-13",
    fechaLabel: "13 de diciembre de 2026",
    lectura: "10 min de lectura",
    resumen:
      "Un chatbot con IA en el sitio conviene cuando recibís muchas consultas repetidas, también fuera del horario de atención, y tenés la información ordenada. Se arma con una base de respuestas revisada, límites claros y derivación a una persona. Para calcular el costo hay que sumar la licencia, las horas de armado y el mantenimiento, y compararlo con el tiempo que libera.",
    paraQuien: PARA + " Sirve si tu sitio recibe visitas y consultas que se repiten, y querés saber si un chat con IA te conviene, qué tenés que preparar y qué pedirle a quien lo arme.",
    claves: [
      "**Conviene** con consultas repetidas, visitas fuera de horario y respuestas ya escritas; no conviene si cada consulta es única y delicada.",
      "**La calidad depende de la base de respuestas,** no de la marca del chat: lo que no está escrito, el bot lo inventa.",
      "**Límites y derivación:** precios, plazos y reclamos pasan a una persona, con los datos ya cargados.",
      "**El costo tiene tres partes:** licencia mensual, horas de armado y tiempo de mantenimiento.",
    ],
    img: "/images/blog/chatbot-en-la-web-de-tu-empresa-cuando-conviene-y-cuanto-cuesta.jpg",
    imgLabel: "/images/blog/chatbot-en-la-web-de-tu-empresa-cuando-conviene-y-cuanto-cuesta.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Un chatbot con inteligencia artificial en tu sitio web conviene cuando las visitas hacen siempre las mismas preguntas, llegan fuera del horario en que alguien puede atender y la respuesta correcta ya está escrita en algún lado. No conviene cuando cada consulta es distinta, delicada o depende de un criterio que sólo tiene el dueño. Si decidís armarlo, el éxito depende más de la información que le cargues que de la herramienta que elijas.",
      },
      {
        tipo: "parrafo",
        texto:
          "Hasta hace poco, un chat en el sitio respondía con opciones fijas: «Apretá 1 para horarios, 2 para ventas». Los de ahora, basados en modelos de lenguaje, entienden la pregunta en lenguaje natural y contestan con tus propias palabras. Eso los hace mucho más útiles y también más riesgosos, porque pueden responder con seguridad algo equivocado. Esta guía explica cómo decidir y cómo armarlo con prudencia.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué tipos de chat en la web existen?",
      },
      {
        tipo: "tabla",
        titulo: "Tres formas de atender consultas desde el sitio",
        columnas: ["Opción", "Cómo funciona", "Sirve para", "Limitación"],
        filas: [
          ["Formulario de contacto", "La persona deja sus datos y alguien responde después", "Consultas que necesitan una respuesta personalizada", "Respuesta lenta, y mucha gente no lo completa"],
          ["Chat con opciones fijas", "Menú de botones con respuestas escritas de antemano", "Pocas preguntas muy previsibles", "Se rompe cuando la pregunta no está en el menú"],
          ["Chat con IA y tu información", "Entiende preguntas libres y responde desde los documentos que le cargás", "Muchas preguntas repetidas con variaciones", "Si falta información, puede inventar; requiere revisión y mantenimiento"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para muchas empresas la mejor opción es combinar: un chat con IA para lo repetido y un botón visible para hablar con una persona cuando la pregunta es otra. Y si el canal principal de tus clientes es WhatsApp, quizás convenga empezar por ahí; la comparación está en [atención al cliente con IA: guía para WhatsApp, mail y redes](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cuándo conviene y cuándo no?",
      },
      {
        tipo: "lista",
        items: [
          "**Conviene si** más de la mitad de las consultas que recibís se repiten, el sitio recibe visitas de noche o fines de semana, y las respuestas están claras (precios de referencia, horarios, zonas, formas de pago, plazos).",
          "**Conviene si** hoy se pierden clientes porque nadie responde a tiempo, y vos podés medirlo: consultas sin responder en 24 horas.",
          "**No conviene todavía si** la información cambia todos los días y nadie la mantiene, porque el chat va a repetir datos viejos.",
          "**No conviene si** casi todas las consultas son reclamos o casos complejos: ahí el cliente quiere una persona, y un bot en el medio genera enojo.",
          "**No conviene si** el sitio casi no recibe visitas: primero hay que lograr que lleguen, como se explica en [cómo aparecer en ChatGPT, Gemini y Google con IA](/blog/como-aparecer-en-chatgpt-gemini-y-google-con-ia-pyme).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo armarlo en cinco pasos",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: juntá las preguntas reales",
      },
      {
        tipo: "parrafo",
        texto:
          "Sacá de WhatsApp, del mail y de los llamados las últimas cincuenta consultas. Agrupalas por tema: precios, plazos, zonas, formas de pago, cómo comprar, garantías, devoluciones, horarios. Vas a ver que veinte preguntas cubren casi todo. Esa lista es el corazón del chat.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: escribí las respuestas correctas, una por una",
      },
      {
        tipo: "parrafo",
        texto:
          "Para cada pregunta, escribí la respuesta que querés que dé tu empresa, con las palabras que usarías. Incluí lo que **no** se promete: por ejemplo, «los plazos de entrega son estimados y se confirman al cerrar el pedido». Que la revise el dueño o el responsable comercial. Esta base de respuestas es el único material que el chat debería usar.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: definí qué nunca debe hacer",
      },
      {
        tipo: "lista",
        items: [
          "**No inventar:** si la respuesta no está en la base, tiene que decir que no la tiene y ofrecer el contacto de una persona.",
          "**No prometer** precios finales, descuentos, plazos ni garantías que no estén escritos.",
          "**No pedir datos sensibles** (tarjetas, claves, documentos) dentro del chat.",
          "**No opinar** sobre temas legales, médicos o financieros del cliente.",
          "**Identificarse como asistente automático,** para que nadie crea que habla con una persona.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: diseñá la derivación a una persona",
      },
      {
        tipo: "parrafo",
        texto:
          "El punto más importante es qué pasa cuando el chat no puede ayudar. Tiene que haber siempre un camino visible hacia una persona: un botón, un horario de respuesta y la promesa de qué va a ocurrir. Lo ideal es que el chat le pida al visitante nombre, contacto y un resumen de lo que quiere, y que ese resumen le llegue al equipo por mail o por WhatsApp, para que nadie tenga que volver a preguntar lo mismo.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: probalo con preguntas difíciles antes de publicar",
      },
      {
        tipo: "parrafo",
        texto:
          "Armá una lista de treinta preguntas, incluyendo las trampa: precios que no existen, productos que no vendés, pedidos de descuento, reclamos, preguntas fuera de tema e intentos de que el chat diga algo comprometedor. Pedile a dos personas del equipo, que no hayan participado del armado, que lo prueben. Anotá las respuestas incorrectas y ajustá la base y las reglas. Recién cuando las respuestas son correctas en casi todas, se publica.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué puede salir mal si lo hacés sin cuidado",
      },
      {
        tipo: "parrafo",
        texto:
          "En 2024, un tribunal de Canadá resolvió un caso en el que el chatbot de una aerolínea le dio a un pasajero información equivocada sobre una tarifa por duelo, y la empresa tuvo que responder por lo que su chat había dicho. La defensa de que «el bot es una entidad aparte» no prosperó. La lección es directa: lo que el chat publica en tu sitio lo dice tu empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "En Argentina rige algo parecido. La Ley de Defensa del Consumidor exige dar información cierta, clara y detallada sobre lo que se ofrece, y establece que las precisiones de la publicidad obligan al oferente. Un chat que le dice a un cliente «el envío es gratis» cuando no lo es puede generar un reclamo válido. Por eso la regla de no prometer lo que no está escrito no es un detalle: protege a la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "También hay que cuidar los datos de quien escribe. Si el chat recoge nombres, teléfonos o mails, entran en juego las reglas de protección de datos personales: informar para qué se usan, no pedir más de lo necesario y tener un lugar donde la persona pueda pedir su corrección o baja. Revisá con quien administra tu sitio qué datos guarda el servicio de chat y dónde.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo calcular lo que cuesta?",
      },
      {
        tipo: "parrafo",
        texto:
          "Los precios de estas herramientas cambian seguido y dependen del proveedor y del plan, por eso en lugar de una cifra que quede vieja, conviene que armes la cuenta con tus datos. El costo tiene tres partes.",
      },
      {
        tipo: "tabla",
        titulo: "Las tres partes del costo",
        columnas: ["Parte", "Qué incluye", "Qué preguntarle al proveedor"],
        filas: [
          ["Licencia mensual", "El servicio de chat, a veces por cantidad de conversaciones o de respuestas resueltas", "Qué incluye el plan, qué pasa si me paso del límite, si cobran en dólares y si hay contrato mínimo"],
          ["Armado inicial", "Horas para juntar preguntas, escribir respuestas, configurar y probar", "Cuántas horas estiman, quién las hace y qué me tienen que dar ellos"],
          ["Mantenimiento", "Actualizar respuestas cuando cambian precios o políticas, revisar conversaciones", "Cada cuánto conviene revisar y quién lo hace"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para compararlo con el beneficio, usá una cuenta simple: **consultas por mes × porcentaje que el chat resuelve solo × minutos por consulta ÷ 60 = horas liberadas.** Por ejemplo, si recibís 400 consultas por mes, el chat resolviera 40 % y cada consulta te lleva 4 minutos, son unas 10 horas al mes. Es un supuesto de ejemplo: reemplazalo por tus números reales, y mirá el porcentaje durante la prueba, no antes. Si esas horas valen menos que la licencia más el mantenimiento, no conviene.",
      },
      {
        tipo: "parrafo",
        texto:
          "Sumá otro dato que no entra en la cuenta de horas: las consultas que hoy se pierden porque nadie contesta a tiempo. Si el chat captura aunque sea unos pocos pedidos por mes que antes se perdían, eso puede pesar más que el ahorro de tiempo. Para tener ese dato, anotá durante dos semanas cuántas consultas llegan fuera de horario y cuántas se concretan.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué pedirle a quien lo arme",
      },
      {
        tipo: "lista",
        items: [
          "**Que el chat use sólo tu base de respuestas** y diga «no lo sé» cuando falte información, en lugar de improvisar.",
          "**Que guarde las conversaciones** y puedas leerlas, para detectar preguntas nuevas y errores.",
          "**Que derive a una persona** con un resumen de lo conversado.",
          "**Que aclare que es un asistente automático** y cumpla las reglas de datos personales.",
          "**Que puedas apagarlo vos,** sin depender de nadie, si algo sale mal.",
          "**Que el acceso y la cuenta sean tuyos,** no del proveedor.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo saber si está funcionando",
      },
      {
        tipo: "parrafo",
        texto:
          "Medí cuatro cosas durante el primer mes: cuántas conversaciones tuvo, cuántas resolvió sin intervención, cuántas derivó a una persona y cuántas dejaron un contacto. Leé veinte conversaciones por semana, completas, y marcá las respuestas flojas. Si el chat contesta bien pero casi nadie lo usa, el problema es de visibilidad; si lo usan y se frustran, el problema está en la base de respuestas.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: una tienda de bicicletas con envíos al interior",
      },
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** es un escenario armado, con números de ejemplo. Una tienda de bicicletas con sitio propio recibe consultas sobre talles, envíos al interior, cuotas y garantía. Un tercio llega de noche. Arma una base con veintidós respuestas, le indica al chat que los costos de envío se calculan con el código postal y que, si el cliente pide un descuento, se deriva al vendedor, y lo prueba durante una semana con empleados antes de publicarlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "A las tres semanas revisa las conversaciones: descubre que muchos preguntan por el cambio de talle y no tenía esa respuesta. La agrega. También ve que algunas derivaciones se pierden porque el mail de aviso cae en spam, y cambia el canal. Sin esa revisión, el chat hubiera seguido funcionando a medias, sin que nadie lo notara.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Un chatbot reemplaza a una persona de atención?** No, y no conviene plantearlo así. Resuelve las consultas repetidas y deja tiempo para las que necesitan criterio, empatía o una decisión. En una PyME suele significar que la persona que atendía todo el día pasa a dedicarse a lo importante: cerrar ventas, resolver reclamos, cuidar a los clientes. Si el objetivo es recortar personal, casi seguro la experiencia empeora y se pierden clientes.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo armarlo yo mismo sin saber programar?** En muchos casos sí. Varias plataformas permiten crear un chat con IA cargando documentos o preguntas, y pegando un fragmento de código en el sitio, o instalando un complemento. Lo difícil no es la parte técnica sino escribir buenas respuestas y probarlas. Si tu sitio es complejo o conecta con un sistema de gestión, conviene pedir ayuda a un técnico para la integración.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si el chat se equivoca?** Es una posibilidad real y hay que prepararse. Con una base de respuestas controlada, límites claros y lectura semanal de las conversaciones, los errores bajan mucho, pero no desaparecen. Tené un protocolo de corrección con el cliente, una forma de pausar el chat enseguida y un registro de los incidentes. Lo detallamos en [qué hacer cuando la IA se equivoca con un cliente](/blog/que-hacer-cuando-la-ia-se-equivoca-con-un-cliente).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es mejor un chat en la web o en WhatsApp?** Depende de dónde te escriben hoy tus clientes. Si la mayoría llega por WhatsApp, empezar por ahí tiene más sentido, porque es donde ya están. Si tu negocio vende desde el sitio y las dudas aparecen en plena compra, el chat web captura al cliente en el momento justo. Mirá de dónde vienen tus consultas durante dos semanas y decidí con ese dato, no con la moda.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué información no debería cargar en el chat?** Nada que no quieras que un cliente lea. Si la base incluye costos internos, márgenes, datos de otros clientes o políticas que no querés publicar, el chat puede repetirlos. Cargá sólo contenido público y revisado, igual que si lo publicaras en tu sitio. Para el resto de la información interna conviene usar un asistente de uso interno, con acceso restringido, no uno que habla con el público.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cada cuánto hay que actualizar la base de respuestas?** Cada vez que cambia un precio, un plazo, una zona o una política, el mismo día. Además, una revisión mensual de treinta minutos, leyendo las preguntas nuevas y las respuestas flojas. Asigná a una persona con nombre y apellido: si el mantenimiento es «de todos», no lo hace nadie, y a los dos meses el chat está contando cosas viejas.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "BBC — Air Canada: caso del chatbot y la responsabilidad de la empresa (2024)",
            url: "https://www.bbc.com/travel/article/20240222-air-canada-chatbot-misinformation-what-travellers-should-know",
          },
          {
            label: "Ley 24.240 de Defensa del Consumidor (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/0-4999/638/norma.htm",
          },
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Anthropic — Reduce hallucinations (documentación)",
            url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
          },
        ],
      },
    ],
  },

  /* =================================================================
     4. DOCUMENTAR PROCESOS CON IA
     ================================================================= */
  {
    slug: "documentar-procesos-de-la-empresa-con-ia",
    titulo: "Documentar los procesos de tu empresa con IA: del «lo sabe Marta» al manual en una semana",
    tituloSeo: "Documentar procesos de tu empresa con IA, paso a paso",
    categoria: "Método",
    fecha: "2026-12-14",
    fechaLabel: "14 de diciembre de 2026",
    lectura: "10 min de lectura",
    resumen:
      "Documentar un proceso es contar, paso a paso, cómo se hace una tarea para que la haga otra persona. Con IA se acelera: quien sabe la tarea la cuenta en voz alta, el asistente ordena lo dicho en una ficha de formato fijo y la persona lo corrige. En una semana podés dejar por escrito cinco procesos clave. Además, un proceso escrito es el paso previo para automatizarlo bien.",
    paraQuien: PARA + " Sirve si hay tareas que sólo sabe hacer una persona, si cada uno trabaja a su manera, o si querés automatizar algo y todavía no está claro cómo se hace hoy.",
    claves: [
      "**Contarlo en voz alta** es más rápido que escribirlo: se graba, se transcribe y la IA lo ordena.",
      "**Una ficha de ocho campos,** siempre la misma, para que todos los procesos se lean igual.",
      "**Lo revisa quien hace la tarea,** y lo prueba alguien que no la sabe hacer.",
      "**Cinco procesos en una semana,** empezando por los que duelen cuando falta alguien.",
    ],
    img: "/images/blog/documentar-procesos-de-la-empresa-con-ia.jpg",
    imgLabel: "/images/blog/documentar-procesos-de-la-empresa-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Documentar un proceso es dejar por escrito, en pasos claros, cómo se hace una tarea de la empresa, para que cualquier persona preparada pueda hacerla igual. Con ayuda de IA no hace falta sentarse a redactar manuales: quien conoce la tarea la cuenta en voz alta, el asistente ordena lo que dijo en una ficha, y esa persona corrige lo que falta. Así, en una semana podés tener cinco procesos escritos.",
      },
      {
        tipo: "parrafo",
        texto:
          "En casi toda PyME hay una Marta: la persona que sabe cómo se cargan los pedidos, cómo se arma la liquidación o a quién llamar cuando falla un proveedor. Mientras Marta está, todo funciona. Cuando se enferma, sale de vacaciones o renuncia, la empresa se frena. Y hay otra consecuencia menos visible: lo que no está escrito no se puede mejorar ni automatizar, y la IA tampoco puede ayudar si nadie sabe explicar qué hay que hacer.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Por qué documentar antes de usar IA?",
      },
      {
        tipo: "lista",
        items: [
          "**Para no depender de una persona.** Es el mismo problema que describimos en [adopción de IA sin depender de una persona](/blog/adopcion-de-ia-sin-depender-de-una-persona), pero para todo el trabajo de la empresa.",
          "**Para automatizar lo correcto.** Si cada uno hace la tarea distinto, automatizarla fija un método que quizás no es el mejor. Documentar obliga a elegir cómo se hace.",
          "**Para enseñarle a la IA.** Un proceso escrito se convierte en instrucciones claras para un asistente, que es lo que se necesita para delegar la tarea.",
          "**Para que alguien nuevo aprenda rápido.** Una persona que ingresa puede ser productiva en días, no en meses.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: elegí cinco procesos, no cincuenta",
      },
      {
        tipo: "parrafo",
        texto:
          "No intentes documentar toda la empresa. Elegí cinco con este criterio: se repiten seguido, los hace una sola persona y, si esa persona faltara una semana, se notaría. Algunos ejemplos habituales son: alta de un cliente nuevo, armado y envío de un presupuesto, carga de un pedido, cierre mensual de caja, reclamo de un cliente, alta de un empleado. Anotalos en una lista y ordenalos por urgencia.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si no sabés cuáles elegir, hacé una pregunta al equipo: «¿qué es lo que, si te vas dos semanas, nadie sabe hacer?». Las respuestas marcan los procesos más frágiles. También sirve el [mapa de tareas para elegir qué automatizar primero](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero), porque ahí aparecen las tareas que más tiempo consumen.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: pedile a quien sabe que lo cuente en voz alta",
      },
      {
        tipo: "parrafo",
        texto:
          "Escribir un proceso paso a paso es difícil y aburrido; contarlo es natural. Sentá a la persona frente a la tarea, con el teléfono grabando audio, y pedile que lo haga mientras explica en voz alta qué hace, por qué y qué mira. Quince o veinte minutos suelen alcanzar para un proceso. Si se puede, que alguien le haga preguntas: «¿y si el cliente no tiene CUIT?», «¿y qué hacés cuando falta ese dato?». Esas excepciones son lo más valioso.",
      },
      {
        tipo: "parrafo",
        texto:
          "También se puede grabar la pantalla mientras trabaja. Muchas herramientas de reuniones permiten grabar y transcribir. Cuidá que no se muestren datos personales de clientes, o grabá con datos de prueba. Y avisá a la persona para qué se graba y quién va a tener acceso: es una buena práctica y evita desconfianza.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: pasalo a texto y dejalo ordenar a la IA",
      },
      {
        tipo: "parrafo",
        texto:
          "Convertí el audio en texto con la herramienta de transcripción que ya uses, y pegalo en tu asistente con un pedido fijo como este:",
      },
      {
        tipo: "cita",
        texto:
          "«Te paso la transcripción de una persona explicando cómo hace una tarea en nuestra empresa. Armá una ficha con estos campos: nombre del proceso, para qué sirve, cuándo se hace, quién lo hace, qué se necesita antes de empezar, pasos numerados, casos especiales y cómo se resuelven, errores comunes, y cómo sé que quedó bien hecho. No inventes nada: si falta un dato, escribí entre corchetes qué pregunta hay que hacerle a la persona».",
      },
      {
        tipo: "parrafo",
        texto:
          "La última frase es la clave: obliga al asistente a señalar los vacíos en lugar de rellenarlos con algo verosímil. Lo que vuelve es un borrador ordenado con preguntas pendientes, que es mucho más fácil de completar que una hoja en blanco.",
      },
      {
        tipo: "tabla",
        titulo: "La ficha de proceso: ocho campos fijos",
        columnas: ["Campo", "Qué va", "Ejemplo (alta de cliente)"],
        filas: [
          ["Para qué sirve", "El objetivo en una oración", "Que el cliente quede cargado correctamente para poder facturarle"],
          ["Cuándo se hace", "El disparador", "Cuando un vendedor confirma el primer pedido"],
          ["Quién lo hace", "Rol y suplente", "Administración; suplente: encargada de ventas"],
          ["Qué se necesita", "Datos, accesos, documentos", "CUIT, razón social, condición frente al IVA, dirección de entrega"],
          ["Pasos", "Lista numerada, corta", "1. Verificar datos. 2. Cargar en el sistema. 3. Avisar al vendedor"],
          ["Casos especiales", "Excepciones y cómo se resuelven", "Cliente del exterior: se consulta con la gerencia"],
          ["Errores comunes", "Lo que suele salir mal", "Dirección de entrega incompleta"],
          ["Cómo sé que quedó bien", "Una señal clara", "El cliente figura activo y el vendedor recibió el aviso"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: que la revise quien lo hace",
      },
      {
        tipo: "parrafo",
        texto:
          "La persona que cuenta el proceso lee la ficha y la corrige: agrega lo que faltaba, borra lo que está mal y responde las preguntas entre corchetes. Es el paso donde más se aprende, porque al leerlo escrito aparecen cosas que hace por costumbre y que nunca había dicho. Conviene que lo haga dentro de las 48 horas posteriores a la grabación, cuando todavía lo tiene fresco.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: probalo con alguien que no sabe hacerlo",
      },
      {
        tipo: "parrafo",
        texto:
          "La prueba verdadera de un proceso escrito es que otra persona lo siga y llegue al resultado correcto. Pedile a alguien del equipo que no conozca la tarea que la haga leyendo sólo la ficha, y que anote dónde se trabó o dudó. Cada duda es un lugar donde la ficha está incompleta. Corregí y repetí. Dos rondas suelen alcanzar para dejarlo sólido.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 6: guardalo en un solo lugar, con un responsable",
      },
      {
        tipo: "parrafo",
        texto:
          "Un manual disperso en mails y escritorios deja de existir. Elegí un solo lugar, como una carpeta compartida con un índice, o un documento por proceso, y que todos sepan cuál es. Asigná a una persona la responsabilidad de mantenerlo, y poné en cada ficha la fecha de la última revisión. Esa carpeta puede ser, además, la base de conocimiento que después usen tus asistentes; lo desarrollamos en [la biblioteca de IA del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 7: revisalo cada seis meses",
      },
      {
        tipo: "parrafo",
        texto:
          "Los procesos cambian: llega un sistema nuevo, se modifica una norma, se incorpora un proveedor. Cada seis meses, el responsable pide a quien hace la tarea que lea la ficha y marque lo que ya no es así. Es un trabajo de diez minutos por proceso que evita que el manual se desactualice y la gente deje de confiar en él.",
      },
      {
        tipo: "subtitulo",
        texto: "Un plan de siete días",
      },
      {
        tipo: "lista",
        items: [
          "**Lunes:** elegir los cinco procesos y avisar al equipo para qué se hace.",
          "**Martes:** grabar los dos primeros procesos y pasarlos a texto.",
          "**Miércoles:** generar las fichas con la IA y entregarlas a sus autores para corregir.",
          "**Jueves:** grabar los tres restantes y generar las fichas.",
          "**Viernes:** probar con una persona nueva los procesos corregidos y ajustar.",
          "**Semana siguiente:** corregir los tres últimos y guardar todo en el lugar definido.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué cuidar",
      },
      {
        tipo: "lista",
        items: [
          "**Datos personales.** Las grabaciones y los textos no deberían incluir datos reales de clientes o empleados. Usá ejemplos o tapá los datos antes de pegar nada en un asistente.",
          "**Claves y accesos.** Nunca escribas contraseñas en una ficha. Poné «pedir el acceso a [persona]».",
          "**El miedo a ser reemplazado.** Quien sabe el proceso puede sentir que lo están «vaciando». Explicá que el objetivo es que nadie quede atado a la tarea y que su conocimiento se reconozca, y que él o ella firme el proceso como autor.",
          "**La IA ordena, no sabe cómo trabajás.** Si la ficha dice algo que la persona no dijo, es una invención y hay que borrarla.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: la liquidación de comisiones de una distribuidora",
      },
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** es un escenario armado para ilustrar el método. En una distribuidora, la liquidación mensual de comisiones de los vendedores la hace siempre la misma persona de administración, con una planilla que sólo ella entiende. Cuando se toma vacaciones, la liquidación se atrasa y hay discusiones con los vendedores.",
      },
      {
        tipo: "parrafo",
        texto:
          "La persona graba un día de trabajo mientras explica cada paso. La IA arma la ficha y marca con corchetes tres preguntas: qué se hace con las devoluciones, cómo se tratan los clientes con pagos atrasados y quién aprueba los casos especiales. Las responde, otra compañera sigue la ficha con datos de prueba y se traba en un paso que no figuraba. Se corrige, y el mes siguiente la liquidación la puede hacer cualquiera de las dos. El proceso, ya escrito, queda listo para evaluar qué partes se pueden automatizar.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántos procesos tengo que documentar?** Los que hagan falta para que la empresa no dependa de una persona, y no más. Para empezar, cinco es un número manejable: se completan en una semana y alcanzan para ver cómo funciona el método. Después se suman de a poco, a medida que aparece una necesidad: una incorporación, una automatización o un problema. Intentar documentarlo todo de golpe suele terminar con manuales a medio escribir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta de IA conviene usar?** Cualquier asistente de uso general sirve para ordenar un texto en una ficha: ChatGPT, Claude o Gemini. Lo importante es usar una cuenta de la empresa y no cargar datos personales ni claves. Para la transcripción, muchas aplicaciones de reuniones y los propios asistentes la ofrecen. Elegí la que el equipo ya tenga, porque una herramienta nueva agrega fricción y no mejora el resultado de este trabajo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si la persona no quiere que se grabe su trabajo?** Respetalo y ofrecé alternativas. Puede contar el proceso mientras otra persona toma notas, o escribir un borrador que la IA luego ordene. Lo importante es explicar para qué sirve, que el material no se usa para evaluarla y que va a firmar el proceso como autora. La resistencia suele disminuir cuando ve que el resultado le saca trabajo y la reconoce.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve documentar procesos que van a cambiar pronto?** Sí, con una aclaración. Documentar cómo se hace hoy te permite ver qué mejorar y comparar después. Si se viene un cambio grande, como un sistema nuevo, conviene documentar la versión actual de forma breve y la nueva una vez que esté en marcha. Lo que no sirve es esperar a que todo esté estable: en una PyME nunca lo está, y mientras tanto el conocimiento sigue en una sola cabeza.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que el manual quede olvidado en una carpeta?** Dándole uso. Que las incorporaciones aprendan con las fichas, que los reemplazos de vacaciones las consulten y que se corrijan cada vez que alguien detecte algo desactualizado. Un manual que se usa se mantiene vivo, y uno que no se usa se vuelve viejo en meses. También ayuda tener un responsable con nombre y una revisión fija cada seis meses.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puede la IA documentar procesos mirando la pantalla de la computadora?** Hay herramientas que graban la pantalla y generan pasos a partir de lo que ocurre, y algunos asistentes pueden interpretar capturas. Pueden acelerar el trabajo, pero se equivocan con las decisiones que no se ven en pantalla: por qué se hace algo, qué se mira antes y qué excepciones existen. Esa parte sigue saliendo de la persona que conoce el trabajo, así que la voz sigue siendo lo mejor.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Anthropic — Reduce hallucinations (documentación)",
            url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
          },
        ],
      },
    ],
  },

  /* =================================================================
     5. TALLER INTERNO DE IA DE 90 MINUTOS
     ================================================================= */
  {
    slug: "taller-interno-de-ia-de-90-minutos-para-el-equipo",
    titulo: "Taller interno de IA de 90 minutos: guion para dárselo vos mismo a tu equipo",
    tituloSeo: "Taller interno de IA de 90 minutos para tu equipo",
    categoria: "Equipos",
    fecha: "2026-12-15",
    fechaLabel: "15 de diciembre de 2026",
    lectura: "10 min de lectura",
    resumen:
      "Un taller interno de 90 minutos, con tareas reales del equipo, puede lograr más que un curso largo. El guion tiene seis bloques: encuadre, demostración, práctica con tareas propias, errores y cuidados, compromisos y cierre. Cada persona sale con una tarea para probar en la semana, y a las dos semanas se hace una revisión corta.",
    paraQuien: PARA + " Sirve si querés que tu equipo empiece a usar IA con criterio, sin contratar un curso ni depender de una sola persona que sabe.",
    claves: [
      "**Noventa minutos, seis bloques,** con la mayor parte del tiempo dedicado a practicar con tareas reales.",
      "**Cada persona trae una tarea propia** que le lleve tiempo; no se trabaja con ejemplos de manual.",
      "**Todos se llevan un compromiso:** una tarea para probar durante la semana.",
      "**La revisión a las dos semanas** es lo que hace que el taller tenga efecto.",
    ],
    img: "/images/blog/taller-interno-de-ia-de-90-minutos-para-el-equipo.jpg",
    imgLabel: "/images/blog/taller-interno-de-ia-de-90-minutos-para-el-equipo.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Un taller interno de IA de 90 minutos funciona cuando se dedica casi todo el tiempo a que cada persona practique con una tarea real de su trabajo, con la guía de alguien que ya probó. No hace falta ser experto para dirigirlo: hace falta un guion, una sala con computadoras o teléfonos, y una regla clara de qué datos no se cargan. Esta nota trae el guion completo, minuto a minuto.",
      },
      {
        tipo: "parrafo",
        texto:
          "Capacitar al equipo es una de las preocupaciones más comunes, pero casi siempre se resuelve mal: un curso genérico, un video que nadie termina o una charla de una hora donde la gente asiente y vuelve a trabajar igual. Ya dijimos en [por qué la capacitación de IA no alcanza](/blog/capacitacion-de-ia-no-alcanza) que lo que cambia el trabajo es usar la herramienta sobre tareas propias, con acompañamiento y seguimiento. Un taller bien armado sirve de punto de partida.",
      },
      {
        tipo: "subtitulo",
        texto: "Antes del taller: lo que hay que preparar",
      },
      {
        tipo: "lista",
        items: [
          "**Cuentas listas.** Cada participante con acceso a una herramienta de IA de la empresa, funcionando, antes de entrar. Perder veinte minutos en registrarse arruina el taller.",
          "**Una tarea por persona.** Una semana antes, pedí a cada uno que elija una tarea que le lleve tiempo y que pueda mostrar sin datos sensibles: un mail difícil, un informe, una planilla, un presupuesto, un texto para redes.",
          "**Material de ejemplo anonimizado.** Que cada persona traiga el material de su tarea con los nombres y datos personales tapados o cambiados.",
          "**Un grupo chico.** Entre 5 y 12 personas. Con más gente, la práctica se diluye; si el equipo es grande, hacé dos tandas.",
          "**Una persona que facilite.** Puede ser alguien del equipo que ya usó IA, el dueño o un consultor. Tiene que haber probado todo el guion antes.",
          "**Una hoja con la regla de datos.** Una página con lo que no se carga en una herramienta de IA. Una base sencilla está en [política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "El guion, minuto a minuto",
      },
      {
        tipo: "tabla",
        titulo: "Agenda del taller (90 minutos)",
        columnas: ["Minutos", "Bloque", "Qué se hace"],
        filas: [
          ["0 a 10", "1. Encuadre", "Para qué estamos acá, qué no es esto y la regla de datos"],
          ["10 a 25", "2. Demostración", "El facilitador resuelve una tarea real delante de todos"],
          ["25 a 60", "3. Práctica", "Cada persona trabaja su propia tarea; el facilitador circula"],
          ["60 a 75", "4. Errores y cuidados", "Lo que salió mal, cómo revisar y qué no se hace"],
          ["75 a 85", "5. Compromisos", "Cada uno elige una tarea para probar en la semana"],
          ["85 a 90", "6. Cierre", "Fecha de la revisión y canal para compartir lo que se aprenda"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Bloque 1 (10 minutos): encuadre",
      },
      {
        tipo: "parrafo",
        texto:
          "Empezá por lo que el taller es y lo que no es. Es una práctica para probar la IA con tareas propias y aprender cómo pedir, cómo revisar y qué cuidar. No es una evaluación, no es una presentación de «cómo van a cambiar los puestos» y nadie queda obligado a usar nada después. Decirlo de entrada baja la tensión, sobre todo si hay personas que temen que la IA venga a reemplazarlas. Para esos temores hay más en [por qué un equipo no quiere usar IA](/blog/empleados-no-quieren-usar-ia-por-que-y-que-hacer).",
      },
      {
        tipo: "parrafo",
        texto:
          "Cerrá el encuadre con la regla de datos: qué no se carga en la herramienta (contraseñas, datos de tarjetas, información de salud, documentos con datos personales de clientes sin necesidad) y que todo texto que produzca la IA se lee antes de usarlo. Son dos reglas simples que van a repetirse durante todo el taller.",
      },
      {
        tipo: "subtitulo",
        texto: "Bloque 2 (15 minutos): demostración",
      },
      {
        tipo: "parrafo",
        texto:
          "El facilitador comparte su pantalla y resuelve una tarea concreta, sin cortes, hablando en voz alta. Elegí algo que todos reconozcan: responder un mail de un cliente enojado, convertir notas desordenadas de una reunión en un acta con tareas, o preparar un presupuesto a partir de un pedido por WhatsApp. Mostrá el primer intento, que casi nunca sale perfecto, y cómo se mejora con una segunda instrucción.",
      },
      {
        tipo: "lista",
        items: [
          "**Un buen pedido tiene cuatro partes:** quién sos o para quién escribís, qué querés, con qué información, y cómo querés el resultado (extensión, tono, formato).",
          "**Se corrige conversando:** «más corto», «sacá la tercera frase», «agregá la fecha límite».",
          "**Se pide que pregunte:** «si te falta algún dato, preguntámelo antes de escribir». Evita que invente.",
          "**Se revisa siempre:** se lee el resultado y se contrastan los números y nombres.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés un punto de partida, tenés [25 instrucciones para ChatGPT listas para usar en una PyME](/blog/25-instrucciones-para-chatgpt-listas-para-usar-en-una-pyme) y una [plantilla de instrucciones para tareas repetidas](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia) para repartir como material.",
      },
      {
        tipo: "subtitulo",
        texto: "Bloque 3 (35 minutos): práctica con tareas propias",
      },
      {
        tipo: "parrafo",
        texto:
          "Es el corazón del taller y tiene que ocupar más tiempo que cualquier otro bloque. Cada persona abre su tarea y la resuelve con el asistente. El facilitador circula, mira pantallas y ayuda. Una dinámica que funciona bien es trabajar de a dos: uno escribe el pedido, el otro revisa el resultado y marca lo que corregiría. A los quince minutos se intercambian los roles.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para quien se traba, hay tres salidas. Si no sabe qué pedir, que cuente la tarea como se la contaría a un compañero nuevo y le pida al asistente que le haga las preguntas necesarias. Si el resultado no le gusta, que diga exactamente qué cambiaría. Y si no se le ocurre una tarea, que tome una de la lista de [15 ejemplos reales de IA aplicada a PyMEs](/blog/15-ejemplos-reales-de-ia-aplicada-a-pymes).",
      },
      {
        tipo: "subtitulo",
        texto: "Bloque 4 (15 minutos): errores y cuidados",
      },
      {
        tipo: "parrafo",
        texto:
          "Pedí que cada uno cuente, en una oración, qué salió bien y qué salió mal. Siempre aparece alguien que recibió algo incorrecto: un dato inventado, un cálculo errado, un texto que no sonaba como la empresa. Es el mejor momento para mostrar por qué la IA puede equivocarse con seguridad, y qué hacer. Podés apoyarte en [la IA inventa datos: cómo evitar errores en tu empresa](/blog/la-ia-inventa-datos-como-evitar-errores-en-tu-empresa).",
      },
      {
        tipo: "lista",
        items: [
          "**Números, fechas, nombres y precios** se controlan siempre contra la fuente.",
          "**Si algo suena demasiado bien,** se verifica. Las citas y las normas son lo que más se inventa.",
          "**Nada sale a un cliente** sin que una persona lo lea.",
          "**Si dudás si un dato se puede cargar,** preguntás antes. No hay preguntas tontas con los datos de clientes.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Bloque 5 (10 minutos): compromisos",
      },
      {
        tipo: "parrafo",
        texto:
          "Pedí a cada persona que elija **una tarea de su semana** para hacer con IA, que la escriba en una hoja y que diga cómo va a saber si funcionó: «me lleva 40 minutos y quiero que me lleve 15», «hoy salen con errores y quiero que no». Esa hoja es lo más importante del taller. Sin un compromiso concreto, a los tres días se olvidó todo.",
      },
      {
        tipo: "subtitulo",
        texto: "Bloque 6 (5 minutos): cierre",
      },
      {
        tipo: "parrafo",
        texto:
          "Definí la fecha de la revisión, entre diez y catorce días después, y un canal donde cada uno pueda compartir lo que le funcionó y lo que no. Puede ser un grupo de WhatsApp o una carpeta compartida. Nombrá a una persona que va a recopilar lo que sirva: los pedidos que anduvieron bien son el comienzo de una [biblioteca de IA del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona).",
      },
      {
        tipo: "subtitulo",
        texto: "Después del taller: la revisión de dos semanas",
      },
      {
        tipo: "parrafo",
        texto:
          "A los diez o catorce días, reuní al grupo por 30 minutos. Cada uno cuenta en un minuto qué tarea probó, cuánto tiempo le llevó antes y ahora, y qué problemas encontró. Anotá tres cosas: qué tareas se pueden repetir en todo el equipo, qué necesita ajustes y qué se descarta. Con eso ya tenés material para decidir si seguís con una segunda tanda, con otro grupo o con otro tipo de tarea, y para armar la [reunión semanal de adopción de IA](/blog/reunion-semanal-de-adopcion-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Errores comunes al dar el taller",
      },
      {
        tipo: "lista",
        items: [
          "**Hablar demasiado.** Si la demostración pasa de 15 minutos, la gente se desconecta. Lo importante es que practiquen.",
          "**Mostrar herramientas en lugar de tareas.** A nadie le importa una lista de aplicaciones; le importa resolver su problema del lunes.",
          "**Mezclar jefes y empleados en la práctica** sin cuidado: algunas personas no se animan a equivocarse frente a su jefe. Si pasa, armá grupos separados.",
          "**No hacer la revisión.** Es el error más frecuente y el más costoso: sin seguimiento, el taller es un buen momento sin consecuencias.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: una administradora de consorcios con nueve personas",
      },
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** es un escenario armado para ilustrar el guion. Una administradora de consorcios, con nueve personas, tiene tareas muy repetidas: responder reclamos de vecinos, preparar actas de asamblea y armar comunicados. Antes del taller, cada persona elige una de esas tareas y trae un ejemplo con los nombres cambiados.",
      },
      {
        tipo: "parrafo",
        texto:
          "En el taller, una administrativa descubre que puede pasar las notas de una asamblea a un borrador de acta en minutos, y otra que puede redactar respuestas a reclamos en un tono más claro. Al revisar, ven que el asistente inventó una fecha en un acta: es el ejemplo perfecto para hablar de revisión. Cada una se compromete a usar la herramienta en una tarea durante la semana, y a las dos semanas comparan los tiempos. Con esos datos deciden qué tareas pasan a ser parte del trabajo habitual.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta un experto para dar el taller?** No necesariamente. Alcanza con alguien que haya usado la herramienta en tareas reales, que haya probado el guion antes y que sepa decir «no sé, lo probamos» sin incomodarse. Un consultor puede ayudar a la primera vez y dejar el guion armado para que después lo repita alguien del equipo. Lo que no conviene es improvisar: sin ensayo, la demostración falla justo cuando todos miran.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas veces hay que repetirlo?** Lo ideal es un taller inicial y una sesión corta de seguimiento a las dos semanas. Después, si el equipo lo adopta, alcanza con una reunión breve cada semana o cada quince días para compartir lo que funciona, que es el espacio donde se sigue aprendiendo. Repetir el taller completo sólo tiene sentido con personas nuevas o con un cambio importante de herramienta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta conviene usar en el taller?** La que la empresa ya tenga o vaya a usar. Para un taller de iniciación sirve cualquiera de los asistentes más conocidos, en un plan que permita administrar usuarios si el uso va a continuar. Para decidir entre opciones, mirá [qué se puede hacer gratis con IA y cuándo conviene pagar](/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar). Lo importante es que todos usen la misma, para poder ayudarse.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago con quienes no quieren participar?** No los obligues. La presión genera rechazo y las personas que usan la IA por obligación la abandonan rápido. Invitá, mostrá resultados de quienes sí participaron y ofrecé una segunda oportunidad. A menudo la resistencia se debe a miedo o a una mala experiencia previa, y se suaviza cuando ven a un compañero resolver una tarea que los fastidia a todos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo mido si el taller sirvió?** Con tres datos a las dos semanas: cuántas personas usaron la herramienta en su tarea comprometida, cuánto tiempo ahorraron según cada una y qué problemas aparecieron. No esperes cifras exactas: sirve más ver si hubo uso real y si surgió algo para repetir en todo el equipo. Si casi nadie la usó, el problema suele estar en la tarea elegida o en la falta de seguimiento.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Se puede hacer de forma virtual?** Sí, aunque cuesta más. La práctica funciona mejor con todos en el mismo lugar, porque el facilitador ve las pantallas y ayuda al instante. Si es virtual, reducí el grupo a seis personas, pedí cámaras encendidas en la práctica y usá salas de a dos para el trabajo en parejas. Y dejá más tiempo para el bloque de práctica, porque cada problema técnico lleva más en una videollamada.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Anthropic — Reduce hallucinations (documentación)",
            url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
          },
        ],
      },
    ],
  },
];
