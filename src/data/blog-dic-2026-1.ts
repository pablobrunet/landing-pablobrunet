/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 1 de 5) — NOVEDADES
   ===================================================================== */
import type { Post } from "./blog";

export const blogDic1: Post[] = [
  /* =================================================================
     N1 — CALENDARIO DE IA DICIEMBRE-ENERO
     ================================================================= */
  {
    slug: "calendario-ia-pymes-diciembre-2026-enero-2027",
    titulo: "Calendario de IA para PyMEs: qué vence y qué cambia entre diciembre y enero",
    tituloSeo: "Calendario de IA para PyMEs: diciembre y enero",
    categoria: "Novedades",
    fecha: "2026-12-03",
    fechaLabel: "3 de diciembre de 2026",
    lectura: "6 min de lectura",
    resumen:
      "Una promoción que termina el 6, la voz de ChatGPT que cambia el 11, un descuento de Google que empieza el 17 y un beneficio de Zapier que vence el 5 de enero. Las fechas de las herramientas de IA que pueden mover un gasto o una tarea de tu empresa, ordenadas en un solo lugar.",
    img: "/images/blog/calendario-ia-pymes-diciembre-2026-enero-2027.jpg",
    imgLabel: "/images/blog/calendario-ia-pymes-diciembre-2026-enero-2027.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Diciembre es el mes en que se cierran presupuestos, se renuevan suscripciones y se pierden promociones por no haberlas visto. Revisamos las páginas oficiales de las herramientas de IA que más usan las PyMEs y juntamos las fechas que importan. No son todas las novedades del mes: son las que tienen un día concreto para actuar.",
      },
      {
        tipo: "tabla",
        titulo: "Las fechas, en orden",
        columnas: ["Fecha", "Qué pasa", "Qué conviene hacer"],
        filas: [
          ["6 de dic", "Termina la promoción de Adobe Firefly en sus planes Pro y Pro Plus (50% y 60% de descuento por 6 meses, según su página de planes)", "Si ya lo ibas a contratar, decidilo antes; si no, ignorala"],
          ["7 de dic", "Última fecha de una promoción para sumarse a ChatGPT Business", "Si estás evaluando el plan de equipo, miralo ahora; el detalle de la promoción no figura en lo que pudimos leer"],
          ["11 de dic", "OpenAI retira las voces Advanced y Standard de ChatGPT Voice; las reemplaza GPT-Live", "Si alguien de tu equipo usa el modo voz, que lo pruebe antes"],
          ["17 de dic", "Google Workspace empieza un precio introductorio para clientes nuevos (30% en Starter y 20% en Standard, para los primeros 20 usuarios, por 12 meses)", "Sólo si todavía no usás Workspace; confirmá las condiciones en el alta"],
          ["1 de ene", "Meta tiene un archivo de tarifas en pesos con vigencia desde esa fecha para WhatsApp Business", "Si pagás mensajes de WhatsApp, revisá qué cambia; no pudimos abrir el archivo"],
          ["5 de ene", "Zapier deja de ofrecer gratis las llamadas por MCP (la conexión con asistentes de IA) después de esta fecha", "Si ya conectaste Zapier a un asistente, revisá cuánto consume"],
          ["13 y 14 de ene", "Termina la prueba sin costo de los asistentes personales «dots» para ChatGPT Enterprise; la facturación empieza el 14", "Sólo aplica a Enterprise"],
        ],
        fuente: "páginas oficiales de Adobe, OpenAI, Google Workspace, Meta y Zapier, consultadas el 3/12/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que nos quedó sin confirmar",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos aclaraciones para no pasarte información de más. Primero: no pudimos abrir la tabla de tarifas de WhatsApp en pesos; sabemos que existe con vigencia desde el 1 de enero, pero no qué cambia. Segundo: el texto de la promoción de ChatGPT Business no explica en qué consiste. Cuando una fecha es incierta preferimos decirlo.",
      },
      {
        tipo: "subtitulo",
        texto: "Más allá de las herramientas",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay una fecha que no es de IA pero que le toca de cerca a cualquier administración: desde el 1 de diciembre, ARCA puede rechazar el pedido de CAE si la factura no informa la condición de IVA del cliente. Lo explicamos en [esta nota](/blog/arca-condicion-iva-factura-electronica-diciembre-2026).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo usar este calendario",
      },
      {
        tipo: "lista",
        items: [
          "**Anotá las fechas en la agenda de la persona que paga las suscripciones**, no en la tuya. Es quien puede decidir sin esperar.",
          "**Cruzalo con lo que ya pagás.** Si tenés una [lista de suscripciones de IA](/blog/auditar-suscripciones-de-ia-pyme), marcá cuáles se renuevan en estas semanas.",
          "**No contrates por una promoción.** Una promoción es una razón para decidir antes, no para decidir sí. Primero la tarea; después la herramienta.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Estas fechas valen para Argentina?** Los vencimientos de promociones y retiros de funciones son globales según las páginas que leímos. Los precios están en dólares y las promociones pueden tener condiciones por país: confirmalo en el alta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay alguna herramienta que cambie sí o sí lo que pago?** Sólo WhatsApp tiene un cambio de tarifas fechado para enero, y no pudimos ver su alcance. Para el resto, depende de si estás en la promoción o en el plan afectado.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ordenar qué herramientas te sirven de verdad antes de que se renueve algo, en el [Programa INTEGRA](/programa-integra) arrancamos por ahí. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Adobe — Planes de Firefly", url: "https://www.adobe.com/products/firefly/plans.html" },
          { label: "OpenAI — ChatGPT Release Notes (voz y GPT-Live)", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
          { label: "Google Workspace — Precios", url: "https://workspace.google.com/pricing" },
          { label: "Meta — Precios de WhatsApp Business", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
          { label: "Zapier — Precios", url: "https://zapier.com/pricing" },
          { label: "OpenAI — Llevamos dots a más personas en ChatGPT", url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/" },
        ],
      },
    ],
  },

  /* =================================================================
     N2 — ASISTENTES QUE TRABAJAN SOLOS: DOTS Y CLAUDE DUET
     ================================================================= */
  {
    slug: "asistentes-que-trabajan-solos-dots-claude-duet-pymes",
    titulo: "Asistentes que trabajan solos: qué son «dots» y Claude Duet, y si te sirven hoy",
    tituloSeo: "Asistentes de IA proactivos: dots y Claude Duet",
    categoria: "Novedades",
    fecha: "2026-12-02",
    fechaLabel: "2 de diciembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "OpenAI y Anthropic lanzaron asistentes que no esperan a que les preguntes: revisan tus cuentas, te mandan un resumen y piden permiso antes de actuar. Qué hacen, dónde están disponibles hoy y qué tarea de una PyME conviene mirar primero.",
    img: "/images/blog/asistentes-que-trabajan-solos-dots-claude-duet-pymes.jpg",
    imgLabel: "/images/blog/asistentes-que-trabajan-solos-dots-claude-duet-pymes.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Hasta ahora, usar IA era conversar: preguntás, responde. Lo nuevo es que el asistente trabaja entre conversaciones. Mira tus cuentas conectadas, detecta algo y te avisa. OpenAI lo llama «dots» y Anthropic, Claude Duet. Ninguno está pensado todavía para equipos enteros, pero muestran para dónde va la herramienta.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué es cada uno",
      },
      {
        tipo: "parrafo",
        texto:
          "**Dots, de OpenAI.** Según la [nota oficial](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/), son agentes proactivos con su propia computadora en la nube: pueden revisar cuentas, avisar cambios de precio y proponer seguimientos. Piden aprobación antes de las acciones importantes. Se lanzaron el 29 de septiembre y el 2 de diciembre se ampliaron: están en ChatGPT Plus, Pro y Business, y activados por defecto en Enterprise.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Claude Duet, de Anthropic.** Es una app en vista previa de investigación: manda un resumen diario, revisa las aplicaciones conectadas cada pocas horas y pide aprobación antes de enviar mensajes, pagar, firmar o borrar. Está en lista de espera y, según Anthropic, empieza con usuarios de Pro, Max y Ultra en Estados Unidos.",
      },
      {
        tipo: "tabla",
        titulo: "Dos asistentes proactivos, lado a lado",
        columnas: ["", "Dots (OpenAI)", "Claude Duet (Anthropic)"],
        filas: [
          ["Estado", "Disponible en planes pagos", "Vista previa, lista de espera"],
          ["Cuándo actúa", "Entre conversaciones, con su propia computadora en la nube", "Resumen diario y revisión cada pocas horas"],
          ["Pide permiso", "Para acciones importantes", "Antes de enviar mensajes, pagar, firmar o borrar"],
          ["Costo aparte", "No: incluido, con uso ampliado de forma temporal", "No: incluido, con los mismos límites de uso"],
          ["Argentina", "No confirmado", "No confirmado; empieza en Estados Unidos"],
        ],
        fuente: "OpenAI (2/12/2026) y Anthropic (21/10/2026). La disponibilidad en Argentina no figura en ninguna de las dos.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué tarea de una PyME podría encajar",
      },
      {
        tipo: "parrafo",
        texto:
          "No pruebes un asistente proactivo con la cuenta de la empresa el primer día. Elegí una tarea que hoy se hace tarde porque nadie se acuerda:",
      },
      {
        tipo: "lista",
        items: [
          "**Seguimiento de presupuestos enviados.** Una lista de los que llevan más de cinco días sin respuesta, con un borrador de mensaje para cada uno.",
          "**Cobranzas.** Facturas vencidas y un borrador de recordatorio para que lo apruebe una persona.",
          "**Resumen de la mañana.** Qué mails importantes llegaron, qué reuniones hay y qué quedó pendiente de ayer.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene mirar antes de dejarlo entrar",
      },
      {
        tipo: "lista",
        items: [
          "**A qué cuentas se conecta.** Un asistente que revisa el mail y el calendario ve todo lo que hay ahí. Mejor una cuenta de trabajo que una personal.",
          "**Qué puede hacer sin preguntar.** Que pida permiso para mandar, pagar o borrar es lo mínimo; revisalo en la configuración.",
          "**Quién lo supervisa.** Alguien tiene que leer el resumen y aprobar o rechazar. Si nadie lo hace, el asistente sólo suma ruido.",
          "**Si está permitido en tu plan.** En los planes de equipo, lo habilita el administrador.",
        ],
      },
      {
        tipo: "cita",
        texto: "Un asistente que actúa solo necesita lo mismo que un empleado nuevo: acceso acotado, tareas claras y alguien que le revise el trabajo.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Están disponibles en Argentina?** No lo pudimos confirmar: ni OpenAI ni Anthropic nombran el país en sus notas. Probalo en tu cuenta antes de planificar algo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es lo mismo que un agente?** Se parecen. Si querés la diferencia con un chatbot, está en [esta nota](/blog/que-es-agente-ia-diferencia-chatbot).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta?** No tienen precio aparte; usan los límites de tu plan. Las tareas grandes consumen más.",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de dejar que una herramienta actúe sola, conviene tener claro qué tarea le vas a dar y quién la supervisa. Ese es el trabajo que hacemos en el [Programa INTEGRA](/programa-integra), y se empieza con una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — Bringing dots to more people in ChatGPT (2 de diciembre de 2026)", url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/" },
          { label: "OpenAI — ChatGPT Release Notes", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
          { label: "Anthropic — Claude Duet", url: "https://claude.com/resources/articles/claude-duet" },
        ],
      },
    ],
  },

  /* =================================================================
     N3 — WHATSAPP BUSINESS: MENSAJES DE SERVICIO
     ================================================================= */
  {
    slug: "whatsapp-business-mensajes-de-servicio-cobro-que-revisar",
    titulo: "WhatsApp Business ya cobra los mensajes de servicio sobre los 1.000 gratis: qué revisar si usás un bot",
    tituloSeo: "WhatsApp Business: se cobran mensajes de servicio",
    categoria: "Novedades",
    fecha: "2026-12-01",
    fechaLabel: "1 de diciembre de 2026",
    lectura: "6 min de lectura",
    resumen:
      "Desde el 1 de octubre, Meta cobra los mensajes de servicio que pasan de 1.000 por mes y por número, y corta la entrega si no hay un medio de pago cargado. Qué dice la página de precios de Meta, qué se sabe del agente de IA de Meta y qué revisar en la cuenta de tu negocio.",
    img: "/images/blog/whatsapp-business-mensajes-de-servicio-cobro-que-revisar.jpg",
    imgLabel: "/images/blog/whatsapp-business-mensajes-de-servicio-cobro-que-revisar.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Si tu negocio atiende por WhatsApp con un proveedor o con la API oficial, hay un cambio de reglas que conviene conocer. En el diciembre de más consultas, un bot que se queda sin medio de pago o que cuesta más de lo pensado te complica justo cuando más lo necesitás.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambió el 1 de octubre",
      },
      {
        tipo: "parrafo",
        texto:
          "Según la [página de precios de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), desde el 1 de octubre de 2026 los mensajes de servicio —los que respondés cuando el cliente te escribió primero— tienen **1.000 gratis por mes y por número de WhatsApp Business**. Lo que pase de ahí se cobra. La cuota no se acumula: lo que no usás en un mes se pierde.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y hay una condición que no es menor: si al 30 de septiembre no había un medio de pago cargado, los mensajes de servicio dejaron de entregarse desde el 1 de octubre. Si tu bot de golpe «no contesta», ese es el primer lugar donde mirar.",
      },
      {
        tipo: "dato",
        valor: "1.000",
        texto: "mensajes de servicio gratis por mes y por número de WhatsApp Business. La cuota no se acumula.",
      },
      {
        tipo: "subtitulo",
        texto: "El agente de IA de Meta: qué se sabe",
      },
      {
        tipo: "parrafo",
        texto:
          "Meta sumó, desde el 1 de julio de 2026, una categoría llamada Business Agent, que cobra **2 dólares por millón de tokens**. Según Meta, un mensaje consume entre 20.000 y 25.000 tokens, o sea unos **4 a 5 centavos de dólar por mensaje** (una estimación de la propia empresa). Lo que no pudimos confirmar es si ese agente está disponible en Argentina.",
      },
      {
        tipo: "tabla",
        titulo: "Cuentas rápidas con un ejemplo",
        columnas: ["Mensajes de servicio al mes", "Lo que se cobra", "Comentario"],
        filas: [
          ["Hasta 1.000", "Nada", "Entra todo en la cuota gratuita"],
          ["1.500", "Los 500 que pasan de 1.000", "La tarifa depende del país y de tu proveedor"],
          ["Un mes con pocas consultas", "Nada", "Lo que no usás no se acumula para el mes siguiente"],
        ],
        fuente: "Meta for Developers, WhatsApp Business Platform — Pricing. Consultado el 3/12/2026. La tarifa exacta por mensaje en pesos no la pudimos verificar.",
      },
      {
        tipo: "subtitulo",
        texto: "Cinco cosas para revisar esta semana",
      },
      {
        tipo: "lista",
        items: [
          "**Que haya un medio de pago cargado** en la cuenta de tu proveedor o de Meta.",
          "**Cuántos mensajes de servicio mandás por mes y por número.** Tu proveedor lo debería mostrar.",
          "**Si usás más de un número.** La cuota es por número; juntar o separar cambia la cuenta.",
          "**Quién responde:** una persona, un bot de reglas o un agente de IA. Cada uno tiene un costo distinto.",
          "**Qué cobra tu proveedor además de Meta.** Muchos suman un costo propio por mensaje o por mes.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La tarifa en pesos cambia en enero?** Existe un archivo de tarifas en pesos con vigencia desde el 1 de enero de 2027 que no pudimos abrir. Lo más seguro es consultarlo con tu proveedor. En el [calendario de fechas](/blog/calendario-ia-pymes-diciembre-2026-enero-2027) lo dejamos anotado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Aplica a la app WhatsApp Business común?** Lo que leímos es de la plataforma para empresas (la API). Si usás sólo la app en el celular, no figura en esa página.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto sale un bot?** Hicimos las cuentas en [esta nota](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale), y sobre el pico de diciembre hablamos [acá](/blog/diciembre-pico-de-consultas-whatsapp-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Decidir si una atención por WhatsApp se automatiza o se sigue haciendo a mano empieza por medir cuántas consultas son repetidas. Lo trabajamos en el [Programa INTEGRA](/programa-integra); el primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Meta for Developers — WhatsApp Business Platform, precios", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
        ],
      },
    ],
  },

  /* =================================================================
     N4 — ANUNCIOS EN CHATGPT
     ================================================================= */
  {
    slug: "anuncios-en-chatgpt-que-se-sabe-y-que-no-argentina",
    titulo: "Anuncios en ChatGPT: lo que se sabe, lo que no está confirmado y cómo mirarlo desde una PyME argentina",
    tituloSeo: "Anuncios en ChatGPT: qué se sabe para Argentina",
    categoria: "Novedades",
    fecha: "2026-12-02",
    fechaLabel: "2 de diciembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "ChatGPT tiene anuncios en los planes gratuitos. Una nota de Tiendanube afirma que ya están disponibles en Argentina desde el 21 de octubre, con un mínimo diario de 25 dólares. Separamos qué está confirmado por OpenAI, qué dice sólo una fuente de terceros y qué prueba conviene hacer antes de poner plata.",
    img: "/images/blog/anuncios-en-chatgpt-que-se-sabe-y-que-no-argentina.jpg",
    imgLabel: "/images/blog/anuncios-en-chatgpt-que-se-sabe-y-que-no-argentina.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Muchos clientes ya empiezan a buscar proveedores preguntándole a una IA, y era cuestión de tiempo para que aparecieran los anuncios ahí. Esta nota separa con cuidado lo que está confirmado de lo que no, porque hay mucho entusiasmo y pocas fuentes.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo confirmado",
      },
      {
        tipo: "parrafo",
        texto:
          "Según las [notas de versión de OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), el 9 de febrero de 2026 empezó una prueba de anuncios en Estados Unidos, para adultos con sesión iniciada en los planes Free y Go. El texto es claro en un punto: «Plus, Pro, Business, Enterprise y Education no tienen anuncios».",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que dice una sola fuente",
      },
      {
        tipo: "parrafo",
        texto:
          "Una [nota de Tiendanube](https://www.tiendanube.com/blog/chatgpt-ads/) (1 de diciembre, actualizada el 2) afirma que ChatGPT Ads está disponible en **Argentina, Chile, Colombia y México desde el 21 de octubre de 2026**. Dice que los anuncios aparecen sólo en los planes Free y Go, para personas identificadas mayores de 18, separados de la respuesta y marcados como patrocinados, y que el presupuesto diario mínimo es de **25 dólares** (en pesos argentinos; hay que consultar el mínimo vigente en el administrador de anuncios).",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos advertencias. Es un artículo de marketing de una plataforma de tiendas online, no de OpenAI, y no pudimos cotejarlo con una fuente de OpenAI. Además, el mismo texto se contradice en un detalle: un apartado de requisitos pide estar en México para una integración técnica, mientras otra sección dice que funciona en Argentina.",
      },
      {
        tipo: "tabla",
        titulo: "Qué está confirmado y qué no",
        columnas: ["Dato", "Estado"],
        filas: [
          ["Prueba de anuncios en EE. UU. desde el 9/2/2026", "Confirmado por OpenAI"],
          ["Sin anuncios en Plus, Pro, Business, Enterprise y Education", "Confirmado por OpenAI"],
          ["Disponible en Argentina desde el 21/10/2026", "Sólo Tiendanube; sin confirmar"],
          ["Presupuesto diario mínimo de 25 dólares", "Sólo Tiendanube; sin confirmar"],
          ["Resultados y costos por clic en Argentina", "No hay datos públicos verificables"],
        ],
        fuente: "OpenAI, ChatGPT Release Notes; Tiendanube, ChatGPT Ads (2/12/2026). Consultadas el 3/12/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué haría una PyME con esto",
      },
      {
        tipo: "lista",
        items: [
          "**Mirar antes de pagar.** Entrá al administrador de anuncios, si tenés acceso, y verificá si Argentina figura de verdad.",
          "**Pensar en quién está viendo el anuncio.** Los anuncios sólo aparecen en los planes gratuitos. Si tus clientes son profesionales con planes pagos, no los van a ver.",
          "**Probar con un monto que puedas perder.** Con un mínimo diario de 25 dólares, un mes de prueba ya es una decisión de presupuesto.",
          "**Medir contra lo que ya funciona.** Comparalo con el costo por consulta de tus campañas actuales; si no medís eso, [empezá por ahí](/blog/como-medir-si-ia-sirve-pyme).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si manejás Google Ads, hay otra novedad parecida que ya explicamos: [qué revisar en las campañas con AI Max](/blog/google-ads-ai-max-que-revisar-campanas).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Mis clientes me van a encontrar en ChatGPT sin pagar?** Eso es otra cosa: es que tu negocio aparezca en las respuestas. Para eso conviene tener información clara y actualizada. Lo vimos en la nota sobre [comprar desde ChatGPT](/blog/comprar-desde-chatgpt-argentina-comercio).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene esperar?** Si no tenés una campaña medida hoy, sí. Un canal nuevo sin datos propios es una apuesta.",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de sumar un canal publicitario nuevo, conviene saber qué canales ya te traen clientes. Eso lo ordenamos en el [Programa INTEGRA](/programa-integra); el primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — ChatGPT Release Notes (prueba de anuncios, 9 de febrero de 2026)", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
          { label: "Tiendanube — ChatGPT Ads: qué es y cómo funcionan los anuncios", url: "https://www.tiendanube.com/blog/chatgpt-ads/" },
        ],
      },
    ],
  },

  /* =================================================================
     N5 — GOOGLE WORKSPACE STUDIO
     ================================================================= */
  {
    slug: "google-workspace-studio-automatizar-sin-programar",
    titulo: "Google Workspace Studio: automatizar tareas de Gmail, Drive y Sheets sin programar, y qué controles tiene el administrador",
    tituloSeo: "Google Workspace Studio: automatizaciones sin código",
    categoria: "Novedades",
    fecha: "2026-11-24",
    fechaLabel: "24 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Workspace Studio permite armar flujos que usan Gemini dentro de Gmail, Drive, Docs, Sheets, Calendar, Meet y Chat. En noviembre Google sumó un control para que el administrador decida qué flujos pueden escribirle a otras personas. Qué leímos, qué no pudimos confirmar y cómo empezar sin que se desordene.",
    img: "/images/blog/google-workspace-studio-automatizar-sin-programar.jpg",
    imgLabel: "/images/blog/google-workspace-studio-automatizar-sin-programar.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Si tu empresa ya trabaja con Google, esta es la forma más cercana de automatizar sin sumar otra herramienta: flujos que se disparan con un evento (llega un mail, se carga una fila) y hacen una tarea con ayuda de Gemini. En noviembre Google publicó dos novedades de administración que dicen mucho de cómo conviene usarlo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambió en noviembre",
      },
      {
        tipo: "parrafo",
        texto:
          "El 19 de noviembre, según el [blog de novedades de Workspace](https://workspaceupdates.googleblog.com/2026/11/new-admin-setting-to-control-collaboration-steps-in-Workspace-Studio-flows.html), apareció un control de administrador, activado por defecto, para los pasos de colaboración de los flujos. Un flujo puede enviar mails, publicar en Chat y editar archivos compartidos; si el administrador lo restringe, los pasos que llegan a otras personas fallan al ejecutarse. Las acciones que sólo afectan al creador —notificaciones, borradores, editar sus propios archivos— siguen funcionando.",
      },
      {
        tipo: "parrafo",
        texto:
          "El 20 de noviembre se sumó el soporte de [regiones de datos](https://workspaceupdates.googleblog.com/2026/11/google-workspace-studio-support-for-Data-Regions-is-now-generally-available.html): las integraciones centrales (Gmail, Drive, Docs, Sheets, Calendar, Meet y Chat) pueden quedar dentro de una región de EE. UU. o de la Unión Europea. Si se desactiva el procesamiento fuera de la región, se bloquean pasos como Tasks, Forms y Webhooks y quedan deshabilitados los pasos de IA.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no pudimos confirmar",
      },
      {
        tipo: "lista",
        items: [
          "**Precio propio.** No encontramos uno publicado. Un add-on llamado «AI Expanded Access» menciona más automatizaciones de Workspace Studio, sin precio visible.",
          "**Disponibilidad por idioma y país.** No encontramos información sobre Argentina. La página de producto de Studio devolvió error al intentar abrirla.",
          "**En qué ediciones viene incluido** a partir del texto de la página de precios.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Por eso la recomendación es práctica: abrí Studio en tu cuenta y verificá si aparece. Si está, probalo; si no, no lo des por hecho.",
      },
      {
        tipo: "subtitulo",
        texto: "Tres flujos para probar primero",
      },
      {
        tipo: "tabla",
        titulo: "Tareas chicas, con resultado medible",
        columnas: ["Flujo", "Dispara", "Qué hace", "Qué mirar"],
        filas: [
          ["Aviso de consulta nueva", "Llega un mail a una casilla de ventas", "Te avisa en Chat con un resumen de dos líneas", "Cuánto tardás en responder antes y después"],
          ["Resumen de planilla", "Se agrega una fila en Sheets", "Arma un borrador de mail al responsable", "Cuántas filas quedaban sin revisar"],
          ["Preparación de reunión", "Un evento nuevo en el calendario", "Te deja un borrador con lo hablado la vez anterior", "Minutos de preparación por reunión"],
        ],
        fuente: "Ejemplos de tareas; no corresponden a clientes ni a resultados medidos.",
      },
      {
        tipo: "subtitulo",
        texto: "Reglas para que no se desordene",
      },
      {
        tipo: "lista",
        items: [
          "**Una persona responsable por cada flujo.** Con nombre, no «el área».",
          "**Empezar con acciones que sólo te afectan a vos.** Notificaciones y borradores primero; mandar mails a clientes, más adelante.",
          "**Un cuaderno con la lista de flujos activos.** Si alguien se va, hay que saber qué se apaga.",
          "**Revisar qué datos toca cada flujo.** No es lo mismo una planilla de stock que una de sueldos.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Reemplaza a Zapier o Make?** Para tareas dentro de Google, puede alcanzar. Para conectar programas de distintas empresas, se usan otras. Comparamos tres en [esta nota](/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito saber programar?** No: los flujos se arman con pasos y lenguaje natural. Igual, hay que tener claro qué querés que pase, y eso se aprende [mapeando las tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero).",
      },
      {
        tipo: "parrafo",
        texto:
          "Automatizar bien es elegir la tarea correcta, no tener la herramienta más nueva. En el [Programa INTEGRA](/programa-integra) empezamos por ahí; el primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Google Workspace Updates — Control de pasos de colaboración en Workspace Studio (19 de noviembre de 2026)", url: "https://workspaceupdates.googleblog.com/2026/11/new-admin-setting-to-control-collaboration-steps-in-Workspace-Studio-flows.html" },
          { label: "Google Workspace Updates — Regiones de datos en Workspace Studio (20 de noviembre de 2026)", url: "https://workspaceupdates.googleblog.com/2026/11/google-workspace-studio-support-for-Data-Regions-is-now-generally-available.html" },
        ],
      },
    ],
  },

  /* =================================================================
     N6 — AGENT SKILLS COMO ESTÁNDAR ABIERTO
     ================================================================= */
  {
    slug: "skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas",
    titulo: "Skills: instrucciones que escribís una vez y funcionan en varias herramientas de IA",
    tituloSeo: "Skills de IA: un estándar abierto para tus tareas",
    categoria: "Novedades",
    fecha: "2026-10-26",
    fechaLabel: "26 de octubre de 2026",
    lectura: "6 min de lectura",
    resumen:
      "Anthropic donó el formato «Agent Skills» a una fundación abierta y más de 70 plataformas ya lo usan. Para una PyME significa que lo que le enseñás a la IA —cómo cotizás, cómo respondés un reclamo— no queda atado a una sola marca. Qué es un skill y cómo escribir el primero.",
    img: "/images/blog/skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas.jpg",
    imgLabel: "/images/blog/skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una de las preguntas más comunes cuando una PyME empieza con IA es: «si invierto tiempo en enseñarle a una herramienta cómo trabajamos, ¿y si mañana cambiamos de herramienta?». Una novedad de octubre responde parte de esa duda.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué pasó",
      },
      {
        tipo: "parrafo",
        texto:
          "El 22 de octubre, Anthropic [anunció](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) que donó el estándar abierto Agent Skills a la Agentic AI Foundation, que depende de la Linux Foundation. Según el texto, más de 70 plataformas de agentes —entre ellas ChatGPT, Cursor, GitHub Copilot y VS Code— ya lo integraron, con un millón de skills publicadas y casi 280 millones de instalaciones.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué es un skill, en simple",
      },
      {
        tipo: "parrafo",
        texto:
          "Una carpeta con un archivo de texto (se llama SKILL.md) que le enseña a la IA una tarea concreta: qué hacer, en qué orden, con qué formato y qué no tocar. Es, en esencia, un instructivo escrito para una IA en lugar de un empleado nuevo.",
      },
      {
        tipo: "parrafo",
        texto:
          "No es un producto para PyMEs ni algo que tengas que instalar mañana. Lo que importa es la idea: **tus instrucciones son un activo de la empresa**, y conviene escribirlas de una forma que se pueda llevar a otra herramienta.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué escribir primero",
      },
      {
        tipo: "lista",
        items: [
          "**Cómo respondemos un reclamo.** Tono, qué ofrecemos, hasta dónde se puede llegar sin consultar.",
          "**Cómo armamos un presupuesto.** Qué datos pedir, cómo se calcula, qué texto va al final.",
          "**Cómo describimos un producto.** Largo, palabras que sí y que no usamos, datos que siempre van.",
        ],
      },
      {
        tipo: "tabla",
        titulo: "Cómo se ve un instructivo útil",
        columnas: ["Parte", "Qué incluye", "Ejemplo"],
        filas: [
          ["Para qué sirve", "Una frase", "Responder reclamos por demoras de entrega"],
          ["Pasos", "Lista numerada, corta", "1. Pedir número de pedido. 2. Revisar estado. 3. Ofrecer la opción A o B"],
          ["Límites", "Lo que no debe hacer", "No prometer fechas; no ofrecer descuentos"],
          ["Ejemplo bueno", "Una respuesta modelo", "Un mensaje real, sin datos de clientes"],
        ],
      },
      {
        tipo: "cita",
        texto: "Si no sabés explicarle la tarea a una persona nueva, tampoco se la vas a poder explicar a la IA.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Tengo que usar Claude para tener skills?** No. El estándar es abierto, y Google también cambió sus Gems por skills; lo contamos en [esta nota](/blog/skills-de-gemini-reemplazan-gems-equipo).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es la ventaja si todavía no uso ninguna?** Que cuando escribas las instrucciones, las escribas bien. Tenemos una [plantilla para tareas repetidas](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro bajar skills de otros?** Es como instalar un programa: tiene que venir de una fuente confiable. Las cifras de Anthropic hablan de volumen, no de calidad.",
      },
      {
        tipo: "parrafo",
        texto:
          "Convertir lo que sabe tu equipo en instrucciones claras es parte central del [Programa INTEGRA](/programa-integra): lo que se aprende no queda en una sola persona. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Anthropic — Donating Agent Skills to the Agentic AI Foundation (22 de octubre de 2026)", url: "https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation" },
        ],
      },
    ],
  },
];
