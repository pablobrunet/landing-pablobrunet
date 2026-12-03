/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 2 de 5)
   2 novedades + 4 ejemplos armados
   ===================================================================== */
import type { Post } from "./blog";

export const blogDic2: Post[] = [
  /* =================================================================
     N7 — CLAUDE EN SERVIDORES PROPIOS (AWS AI FACTORIES)
     ================================================================= */
  {
    slug: "claude-en-servidores-propios-aws-ai-factories-que-significa-para-pyme",
    titulo: "Claude en un centro de datos propio: no es para una PyME, pero te enseña qué preguntar sobre tus datos",
    tituloSeo: "Claude en servidores propios: qué significa para una PyME",
    categoria: "Novedades",
    fecha: "2026-12-03",
    fechaLabel: "3 de diciembre de 2026",
    lectura: "6 min de lectura",
    resumen:
      "El 2 de diciembre Anthropic anunció que Claude puede correr dentro del centro de datos de una empresa, armado y operado por AWS. Es una oferta para empresas grandes y reguladas, pero deja una buena lista de preguntas para cualquier PyME: dónde viajan tus datos cuando usás IA y quién puede verlos.",
    img: "/images/blog/claude-en-servidores-propios-aws-ai-factories-que-significa-para-pyme.jpg",
    imgLabel: "/images/blog/claude-en-servidores-propios-aws-ai-factories-que-significa-para-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Cada tanto aparece una novedad que no es para vos, pero que te sirve para pensar mejor. Esta es una. Lo primero: **no la necesitás**. Lo segundo: te da el vocabulario para hacerle las preguntas correctas a cualquier proveedor de IA.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué anunció Anthropic",
      },
      {
        tipo: "parrafo",
        texto:
          "Según el [artículo oficial](https://claude.com/resources/articles/run-claude-on-premises-via-AWS-AI-factories) del 2 de diciembre, Claude puede ejecutarse en un centro de datos del cliente, construido y operado por AWS, y servido mediante Amazon Bedrock. Está disponible en «geografías aprobadas», hay que contactar al equipo de cuentas de Anthropic y no tiene precio publicado. También figura una función de seguridad llamada Enterprise Frontier Safeguards, en beta pública.",
      },
      {
        tipo: "parrafo",
        texto:
          "El mismo día aparece en el listado de Anthropic una novedad de Managed Agents para Amazon Bedrock, en vista previa pública. Sólo pudimos leer el título; no la desarrollamos.",
      },
      {
        tipo: "subtitulo",
        texto: "Por qué no es para una PyME",
      },
      {
        tipo: "parrafo",
        texto:
          "Es una instalación a medida, para bancos, salud o gobierno: organizaciones con reglas que les impiden mandar información fuera de su infraestructura. No hay un plan que contrates con tarjeta. Para casi todas las PyMEs, usar un plan de empresa de una herramienta conocida con la configuración correcta ya cubre el riesgo real.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que sí te sirve: las preguntas",
      },
      {
        tipo: "tabla",
        titulo: "Cinco preguntas para cualquier herramienta de IA",
        columnas: ["Pregunta", "Qué buscar en la respuesta"],
        filas: [
          ["¿Se usan mis datos para entrenar el modelo?", "Un «no» escrito en las condiciones del plan de empresa"],
          ["¿Dónde se guardan mis archivos y conversaciones?", "País o región, y por cuánto tiempo"],
          ["¿Quién de mi equipo puede ver qué?", "Permisos por persona o por grupo"],
          ["¿Puedo borrar lo que subí?", "Un procedimiento claro, no sólo «cerrar la sesión»"],
          ["¿Qué pasa si me voy?", "Cómo exportar lo tuyo y qué queda en el proveedor"],
        ],
        fuente: "Preguntas propias; cada proveedor las contesta en sus condiciones comerciales.",
      },
      {
        tipo: "subtitulo",
        texto: "El semáforo que sí aplica a una PyME",
      },
      {
        tipo: "lista",
        items: [
          "**Se puede subir con tranquilidad:** textos de marketing, preguntas frecuentes, procedimientos internos sin datos de personas.",
          "**Subir con cuidado y en plan de empresa:** presupuestos, listas de precios, contratos sin datos personales.",
          "**No subir sin un acuerdo claro:** datos de clientes con nombre y DNI, sueldos, historias clínicas, información bancaria.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Más detalle sobre este tema en [¿Es seguro subir datos de mi empresa a ChatGPT?](/blog/es-seguro-subir-datos-empresa-chatgpt) y en la [política de uso de IA de una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay una versión «privada» para PyMEs?** No una como esta. Lo que existe son los planes de empresa, con condiciones de privacidad distintas a las de los planes personales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Entonces mis datos están seguros en un plan común?** Depende del plan y de lo que subas. Por eso conviene escribir qué se puede y qué no antes de empezar.",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) dejamos esas reglas por escrito desde el principio, adaptadas a tu empresa. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Anthropic — Run Claude on premises via AWS AI Factories (2 de diciembre de 2026)", url: "https://claude.com/resources/articles/run-claude-on-premises-via-AWS-AI-factories" },
          { label: "Anthropic — Recursos", url: "https://claude.com/resources" },
        ],
      },
    ],
  },

  /* =================================================================
     N8 — CHATGPT: RESPUESTAS CON TABLAS Y CALCULADORAS
     ================================================================= */
  {
    slug: "chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar",
    titulo: "ChatGPT ahora responde con tablas, comparaciones y calculadoras: cómo aprovecharlo para cotizar y decidir",
    tituloSeo: "ChatGPT con tablas y calculadoras: úsalo para cotizar",
    categoria: "Novedades",
    fecha: "2026-10-09",
    fechaLabel: "9 de octubre de 2026",
    lectura: "6 min de lectura",
    resumen:
      "Con GPT-6, ChatGPT combina texto con elementos interactivos —comparaciones, diagramas, calculadoras— y empieza a responder mientras sigue pensando. Qué dijo OpenAI, a quién le llega y tres tareas de una PyME donde se nota: comparar proveedores, armar una cotización y entender un número.",
    img: "/images/blog/chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar.jpg",
    imgLabel: "/images/blog/chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La novedad más visible de GPT-6 no es que «sea más inteligente». Es que la respuesta ya no es sólo un bloque de texto: puede traer una tabla comparativa, un diagrama o una calculadora que podés mover. Para quien decide con números todos los días, eso importa.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué dijo OpenAI",
      },
      {
        tipo: "parrafo",
        texto:
          "En sus [notas de versión](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), con fecha 7 de octubre de 2026, OpenAI presenta «Intelligent UI» en ChatGPT: combina texto, visuales y elementos interactivos, y puede empezar a responder mientras todavía piensa. Se lanzó en la pestaña Chat para los planes Plus, Pro, Business y Enterprise, con GPT-6 Sol; Free y Go lo recibieron al día siguiente, con GPT-6 Luna. El modelo de razonamiento del plan Pro usa otro (GPT-6 Astra) y no incluye esta función.",
      },
      {
        tipo: "subtitulo",
        texto: "Tres tareas donde se nota",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Comparar dos o tres proveedores.** Pegás las condiciones de cada uno —precio, plazo, forma de pago— y pedís una tabla. Antes tenías que armarla vos en una planilla.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. Armar una cotización con variables.** «Si el cliente compra 50, 100 o 200 unidades, ¿cuál es el precio por unidad con estos costos?». Una calculadora interactiva te deja ver cómo cambia cada número.",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. Entender un número raro.** Subís un extracto de ventas y preguntás por qué bajó marzo. La respuesta puede venir con un gráfico en lugar de tres párrafos.",
      },
      {
        tipo: "tabla",
        titulo: "Qué le podés pedir y cómo verificarlo",
        columnas: ["Pedido", "Cómo se verifica"],
        filas: [
          ["Comparar tres proveedores", "Chequeá cada dato contra el documento original"],
          ["Calcular un precio por volumen", "Repetí una cuenta a mano en una calculadora"],
          ["Explicar una caída de ventas", "Mirá la planilla: ¿el motivo que da aparece en los datos?"],
        ],
        fuente: "Criterios propios de revisión.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que sigue pasando",
      },
      {
        tipo: "parrafo",
        texto:
          "Que una respuesta sea una calculadora no la vuelve correcta. El modelo puede equivocarse en una cuenta o leer mal un dato, y una tabla prolija transmite más seguridad de la que corresponde. La regla es la de siempre: **la IA propone, una persona verifica**, y más cuando de ahí sale un precio que va a un cliente.",
      },
      {
        tipo: "lista",
        items: [
          "Verificá las tres cuentas más importantes a mano.",
          "No pegues listas de costos reales en una cuenta gratuita.",
          "Guardá el pedido que funcionó: [una plantilla de instrucciones](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia) vale más que cada respuesta.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta pagar?** Los planes gratuitos lo recibieron, con un modelo distinto al de los pagos. Los límites los define OpenAI.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué modelo conviene para cada tarea?** Lo ordenamos en [esta nota](/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026).",
      },
      {
        tipo: "parrafo",
        texto:
          "Las novedades de herramientas sirven cuando se las ata a una tarea concreta. Elegir esa tarea es lo primero que hacemos en el [Programa INTEGRA](/programa-integra), después de una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — ChatGPT Release Notes (7 de octubre de 2026)", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
        ],
      },
    ],
  },

  /* =================================================================
     E1 — EJEMPLO ARMADO: TALLER METALÚRGICO
     ================================================================= */
  {
    slug: "ejemplo-taller-metalurgico-cotizaciones-con-ia",
    titulo: "Un taller metalúrgico y sus cotizaciones: cómo pasar de dos días a media hora, paso a paso",
    tituloSeo: "Taller metalúrgico: cotizar más rápido con IA",
    categoria: "Casos",
    fecha: "2026-11-05",
    fechaLabel: "5 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un taller de seis personas que recibe pedidos de cotización por mail y WhatsApp, con medidas escritas a mano o en fotos. Cómo se organizaría la tarea con IA, cuánto tiempo podría ahorrar y qué hay que revisar para no equivocarse en un precio.",
    img: "/images/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos, puestos para que los reemplaces por los de tu taller.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un taller de seis personas fabrica estructuras, portones y piezas a pedido. Recibe unas doce consultas de cotización por semana, por mail y WhatsApp: a veces un plano, a veces una foto con medidas escritas a lápiz. Quien cotiza es el dueño, que tiene que interpretar el pedido, buscar el precio del material, estimar las horas y escribir una respuesta. En un día movido, el cliente espera dos días y a veces elige a otro.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea, bien definida",
      },
      {
        tipo: "parrafo",
        texto:
          "No se trata de «que la IA cotice». Se trata de que **prepare el borrador** para que el dueño sólo revise. Eso son tres pasos: ordenar el pedido, calcular con la lista del taller y redactar la respuesta.",
      },
      {
        tipo: "tabla",
        titulo: "Cómo quedaría el trabajo dividido",
        columnas: ["Paso", "Quién lo hace", "Con qué"],
        filas: [
          ["Leer el pedido y listar material, medidas y cantidad", "La IA, con revisión", "Mensaje o foto del cliente"],
          ["Preguntar lo que falta", "La IA redacta, el dueño envía", "Una lista fija de preguntas del taller"],
          ["Calcular precio", "Una planilla del taller", "Lista de precios y horas estándar"],
          ["Redactar la respuesta", "La IA, con la plantilla del taller", "Un modelo de cotización"],
          ["Revisar y enviar", "El dueño", "—"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Tiempo por semana, antes y después (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Cotizaciones por semana", "12", "12"],
          ["Minutos por cotización", "35", "15"],
          ["Horas por semana", "7", "3"],
          ["Tiempo de respuesta al cliente", "Hasta 2 días", "Mismo día"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos. Reemplazalos con los tiempos de tu taller.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con esos supuestos, el ahorro sería de unas **4 horas por semana** del dueño. Pero lo que más pesa en el negocio no es la hora ahorrada: es responder el mismo día. En un rubro donde el cliente pide tres precios, el primero que contesta con claridad suele quedarse con la charla.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal",
      },
      {
        tipo: "lista",
        items: [
          "**Medidas mal leídas de una foto.** Una letra poco clara puede convertir 1,20 en 1,70. Regla: toda medida que vino de una foto se confirma con el cliente por escrito.",
          "**Un precio viejo en la lista.** Si el acero subió y la planilla no, el borrador sale mal aunque la IA haga todo bien. Alguien tiene que ser responsable de actualizarla.",
          "**Prometer plazos.** La IA no sabe cuánto trabajo hay en el taller. El plazo lo define una persona.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos semanas, con las cotizaciones de siempre: el dueño cotiza como lo hace hoy y compara con el borrador. Se anotan tres cosas por cotización: cuánto tardó, si el borrador tenía errores y cuáles. Si en diez cotizaciones hay más de dos errores de precio, se ajusta la planilla antes de seguir. Para decidir cuándo parar, tenemos [esta guía](/blog/cuando-abandonar-una-prueba-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta tener un sistema de gestión?** No: alcanza con una planilla ordenada. Cómo prepararla está en [esta nota](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si el pedido viene con un plano técnico?** Ahí el cálculo lo sigue haciendo una persona; la IA puede ayudar con la redacción y las preguntas pendientes.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ver cómo sería esto en tu taller, en el [Programa INTEGRA](/programa-integra) lo hacemos con tus pedidos reales. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E2 — EJEMPLO ARMADO: DISTRIBUIDORA
     ================================================================= */
  {
    slug: "ejemplo-distribuidora-pedidos-por-whatsapp-con-ia",
    titulo: "Una distribuidora y sus pedidos por WhatsApp: cómo pasar de mensajes sueltos a una planilla sin errores",
    tituloSeo: "Distribuidora: pedidos por WhatsApp ordenados con IA",
    categoria: "Casos",
    fecha: "2026-11-09",
    fechaLabel: "9 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: una distribuidora que recibe pedidos de cuarenta comercios por WhatsApp, escritos de mil maneras. Cómo se ordenarían con IA, cuántas horas por día podrían liberarse y qué errores hay que vigilar, porque en un pedido una unidad de más cuesta plata.",
    img: "/images/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que puedas hacer la misma cuenta con los de tu empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Una distribuidora de productos de almacén atiende a unos cuarenta comercios. Los pedidos llegan por WhatsApp, durante la tarde y la noche: «2 cajas de aceite, 1 de fideos, lo de siempre». Dos personas los pasan al sistema al día siguiente. Se pierde tiempo, hay errores y a veces se reparte un producto que no era.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué se le pediría a la IA",
      },
      {
        tipo: "parrafo",
        texto:
          "Una sola cosa: **convertir cada mensaje en un renglón por producto** —código, descripción, cantidad, unidad— usando el catálogo de la distribuidora. Todo lo que no entienda lo marca como dudoso, en lugar de adivinar. Una persona confirma antes de cargar.",
      },
      {
        tipo: "tabla",
        titulo: "Un mensaje, antes y después",
        columnas: ["Lo que escribe el cliente", "Lo que arma la IA"],
        filas: [
          ["«2 cajas aceite girasol 900»", "Código 1012 · Aceite girasol 900 ml · 2 cajas"],
          ["«lo de siempre»", "Dudoso: pedir confirmación del último pedido"],
          ["«1 fideos»", "Dudoso: hay 4 variedades; preguntar cuál"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Carga de pedidos por día (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Pedidos por día", "60", "60"],
          ["Minutos por pedido", "3", "1,5 (revisar y confirmar)"],
          ["Horas por día", "3", "1,5"],
          ["Pedidos con error por semana", "8", "A medir"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con esos números se liberarían unas **7 horas y media por semana**, pero el beneficio que más se nota en una distribuidora es otro: bajar los errores de pedido. Un error significa un reparto de más, una devolución o un cliente molesto. Por eso el indicador principal no es el tiempo sino la cantidad de pedidos con error por semana, medida antes de empezar.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal",
      },
      {
        tipo: "lista",
        items: [
          "**Productos con nombres parecidos.** «Aceite 900» puede ser girasol o mezcla. Si el catálogo no tiene códigos claros, la IA va a elegir mal.",
          "**Unidad confundida.** Caja y unidad no son lo mismo; el catálogo tiene que decir cuántas unidades trae cada caja.",
          "**Pedidos que cambian.** «Mejor sacá lo de las gaseosas» a las 22:00. Hay que definir cuál mensaje vale.",
          "**Datos de clientes en una cuenta gratuita.** Los nombres y las direcciones no deberían estar ahí.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "parrafo",
        texto:
          "Una semana de pedidos viejos, ya cargados a mano. Se le pasan a la IA y se comparan los renglones armados con los reales: cuántos coinciden, en cuántos dudó y en cuántos se equivocó. Si el porcentaje de dudas es muy alto, se arregla el catálogo antes de tocar nada más. Es el mismo criterio que explicamos en [cómo medir si la IA sirve](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿El cliente tiene que cambiar cómo pide?** No. La ventaja es justamente que cada uno sigue escribiendo como quiere.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta atender por WhatsApp con un bot?** Las cuentas están en [esta nota](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale) y lo que cobra Meta, en [esta otra](/blog/whatsapp-business-mensajes-de-servicio-cobro-que-revisar).",
      },
      {
        tipo: "parrafo",
        texto:
          "Para ver qué parte de tus pedidos se puede ordenar así, trabajamos con tus mensajes reales en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E3 — EJEMPLO ARMADO: ESTUDIO CONTABLE
     ================================================================= */
  {
    slug: "ejemplo-estudio-contable-documentacion-de-clientes-con-ia",
    titulo: "Un estudio contable y la documentación que nunca llega completa: cómo hacer el seguimiento sin perseguir a cada cliente",
    tituloSeo: "Estudio contable: seguimiento de documentación con IA",
    categoria: "Casos",
    fecha: "2026-11-12",
    fechaLabel: "12 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un estudio con ochenta clientes que pasa la última semana del mes pidiendo comprobantes. Cómo se ordenaría con una lista por cliente, mensajes redactados por IA y una persona que revisa, y qué datos sensibles requieren cuidado.",
    img: "/images/blog/ejemplo-estudio-contable-documentacion-de-clientes-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-estudio-contable-documentacion-de-clientes-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que puedas reemplazarlos.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un estudio contable atiende a ochenta clientes, entre monotributistas, autónomos y pequeñas sociedades. Cada mes necesita comprobantes, extractos y datos que los clientes mandan tarde, incompletos o por tres canales distintos. La última semana, el equipo la pasa persiguiendo documentación, y el cierre se retrasa por lo que falta.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea: saber qué falta y pedirlo bien",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo que más tiempo consume no es la contabilidad: es **saber, cliente por cliente, qué recibió y qué falta**, y escribir un recordatorio que no suene igual para todos. La IA puede ayudar con las dos cosas, siempre con una lista definida por el estudio.",
      },
      {
        tipo: "tabla",
        titulo: "Cómo se organizaría",
        columnas: ["Paso", "Quién", "Detalle"],
        filas: [
          ["Definir qué se necesita por tipo de cliente", "El estudio, una sola vez", "Una lista distinta para monotributo, autónomo y sociedad"],
          ["Comparar lo recibido con la lista", "La persona del estudio, con ayuda de IA", "Se marca qué falta"],
          ["Redactar el recordatorio", "La IA, con tono del estudio", "Específico: qué falta y para cuándo"],
          ["Revisar y enviar", "Una persona", "Nunca sale sin revisión"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Seguimiento mensual (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Clientes", "80", "80"],
          ["Minutos de seguimiento por cliente", "10", "4"],
          ["Horas al mes", "13", "5"],
          ["Clientes con carpeta completa el día 5", "A medir", "A medir"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Unas 8 horas por mes no parecen mucho, pero lo importante es **cuándo** se liberan: en la semana de cierre, la más cargada. El indicador clave sería cuántos clientes tienen la carpeta completa el día 5; si sube, el cierre se adelanta para todos.",
      },
      {
        tipo: "subtitulo",
        texto: "El cuidado especial: los datos",
      },
      {
        tipo: "parrafo",
        texto:
          "Un estudio maneja datos fiscales y bancarios de terceros. Eso cambia las reglas:",
      },
      {
        tipo: "lista",
        items: [
          "**Plan de empresa, nunca una cuenta personal ni gratuita.**",
          "**Sin CUIT ni claves.** Para redactar un recordatorio no hace falta ningún dato sensible: alcanza con «falta el extracto de marzo».",
          "**Consentimiento y política escritos.** El estudio debería poder explicarle al cliente qué hace con su información.",
          "**La responsabilidad profesional no se delega.** La IA ordena y redacta; el criterio contable lo pone el profesional.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Tenés más sobre esto en la nota de [ARCA y la condición de IVA](/blog/arca-condicion-iva-factura-electronica-diciembre-2026), que muestra cómo revisar una base de clientes sin exponer datos.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Reemplaza a una persona administrativa?** No. Le saca el trabajo de armar cada mensaje de cero, para que dedique su tiempo a lo que requiere criterio.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si un cliente no contesta?** La lista lo marca y lo ve una persona: a veces conviene llamar en lugar de escribir.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu estudio quiere ver cómo se vería esto con sus propios clientes y reglas, lo trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E4 — EJEMPLO ARMADO: TIENDA ONLINE
     ================================================================= */
  {
    slug: "ejemplo-tienda-online-fichas-de-producto-con-ia",
    titulo: "Una tienda online y sus 120 fichas de producto: cómo escribirlas en una semana sin inventar datos",
    tituloSeo: "Tienda online: fichas de producto con IA",
    categoria: "Casos",
    fecha: "2026-11-16",
    fechaLabel: "16 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: una tienda de indumentaria y objetos para el hogar con ciento veinte productos y descripciones desparejas. Cómo se arman fichas consistentes con IA a partir de datos reales, la regla para que no invente materiales ni talles y qué medir.",
    img: "/images/blog/ejemplo-tienda-online-fichas-de-producto-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-tienda-online-fichas-de-producto-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que hagas la cuenta con los tuyos.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Una tienda online vende indumentaria y objetos para el hogar. Tiene ciento veinte productos, y las descripciones las escribieron cuatro personas en distintos momentos: unas largas, otras de una línea, algunas sin materiales ni medidas. Los clientes preguntan por WhatsApp lo que la ficha debería decir, y el equipo repite las mismas respuestas.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea",
      },
      {
        tipo: "parrafo",
        texto:
          "Escribir una ficha **consistente** para cada producto, a partir de datos reales: la ficha técnica del proveedor, las fotos y las medidas que ya tiene la tienda. La IA arma el borrador; una persona lo confirma.",
      },
      {
        tipo: "tabla",
        titulo: "La estructura de cada ficha",
        columnas: ["Parte", "De dónde sale"],
        filas: [
          ["Título corto", "Nombre del producto y característica principal"],
          ["Descripción (3 a 5 líneas)", "Ficha del proveedor, reescrita con el tono de la tienda"],
          ["Datos: material, medidas, cuidados", "Sólo los que figuran en la ficha del proveedor"],
          ["Preguntas frecuentes", "Las consultas que ya llegaron por WhatsApp"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "La regla que evita el problema más grave",
      },
      {
        tipo: "cita",
        texto: "La IA no completa lo que falta. Si el dato no está en la ficha, la ficha dice «consultanos».",
      },
      {
        tipo: "parrafo",
        texto:
          "Una descripción linda con un material inventado es peor que una descripción corta: genera devoluciones y reclamos. En la instrucción se escribe, con todas las letras, que no puede agregar materiales, medidas, talles ni cuidados que no estén en los datos.",
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Redacción de fichas (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Productos", "120", "120"],
          ["Minutos por ficha", "15", "5 (revisar y corregir)"],
          ["Horas en total", "30", "10"],
          ["Consultas por WhatsApp sobre datos básicos", "A medir", "A medir"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Serían unas **20 horas** menos en el armado inicial. Pero lo que realmente pesa en una tienda online es lo que pasa después: si las fichas dicen lo que el cliente quiere saber, bajan las consultas repetidas y, con suerte, las devoluciones por «no era lo que esperaba». Por eso conviene contar, antes de empezar, cuántas consultas de ese tipo llegan por semana.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "lista",
        items: [
          "**Diez productos** de distintas categorías, no los más fáciles.",
          "**Una persona que no escribió las fichas originales** revisa cada dato contra el proveedor.",
          "**Se anota cada error:** material equivocado, medida inventada, tono distinto.",
          "**Si hay más de un error cada diez fichas**, se corrige la instrucción antes de seguir con los otros 110.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y las fotos?** Para ese paso conviene mirar herramientas de imagen; las comparamos en [esta nota](/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para posicionar la tienda en buscadores?** Una ficha clara y completa ayuda tanto a las personas como a los buscadores, incluidos los asistentes de IA. No es una garantía, pero es una mejora que se paga sola.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ver cómo sería con tu catálogo real, lo trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },
];
