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
    fecha: "2026-11-18",
    fechaLabel: "18 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Una promoción que termina el 6, la voz de ChatGPT que cambia el 11, un descuento de Google que empieza el 17 y un beneficio de Zapier que vence el 5 de enero. Las fechas de las herramientas de IA que pueden mover un gasto o una tarea de tu empresa, ordenadas en un solo lugar.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien paga las suscripciones de la empresa y quiere cerrar el año sin gastos sorpresa.",
    claves: [
      "**Cinco fechas para agendar:** 6 y 11 de diciembre, 17 de diciembre, 5 de enero y 13–14 de enero.",
      "**Qué hacer con cada una:** cruzarla con lo que ya pagás y decidir si cambia algo en tu empresa.",
      "**No contratar por una promoción:** primero la tarea, después la herramienta.",
      "**Diciembre es buen mes para revisar suscripciones** y armar el plan de IA de 2027.",
    ],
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
          ["11 de dic", "OpenAI retira las voces Advanced y Standard de ChatGPT Voice; las reemplaza GPT-Live", "Si alguien de tu equipo usa el modo voz, que lo pruebe antes"],
          ["17 de dic", "Google Workspace empieza un precio introductorio para clientes nuevos (30% en Starter y 20% en Standard, para los primeros 20 usuarios, por 12 meses)", "Sólo si todavía no usás Workspace; confirmá las condiciones en el alta"],
          ["5 de ene", "Zapier deja de ofrecer gratis las llamadas por MCP (la conexión con asistentes de IA) después de esta fecha", "Si ya conectaste Zapier a un asistente, revisá cuánto consume"],
          ["13 y 14 de ene", "Termina la prueba sin costo de los asistentes personales «dots» para ChatGPT Enterprise; la facturación empieza el 14", "Sólo aplica a Enterprise"],
        ],
        fuente: "páginas oficiales de Adobe, OpenAI, Google Workspace y Zapier, consultadas el 3/12/2026.",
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
        texto: "Cómo convertir el calendario en decisiones",
      },
      {
        tipo: "parrafo",
        texto:
          "Una fecha sólo importa si cambia algo en tu empresa. Para cada una del cuadro, hacé tres preguntas: **¿usamos esa herramienta?, ¿cambia lo que pagamos? y ¿cambia una tarea que alguien hace todos los días?** Si las tres respuestas son no, la fecha no es para vos. Si alguna es sí, anotá quién se ocupa y antes de qué día.",
      },
      {
        tipo: "tabla",
        titulo: "Una planilla simple para el cierre de año",
        columnas: ["Fecha", "Herramienta", "¿La usamos?", "Qué decidimos", "Responsable"],
        filas: [
          ["(fecha del cuadro)", "(nombre)", "Sí / No", "Aprovechar, dar de baja o no hacer nada", "(persona)"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Aprovechar diciembre para revisar lo que pagás",
      },
      {
        tipo: "parrafo",
        texto:
          "Fin de año es el mejor momento para mirar todas las suscripciones de IA juntas. Muchas empresas descubren que pagan dos herramientas que hacen lo mismo, o licencias de personas que ya no las usan. Proponemos una revisión de una hora con tres pasos:",
      },
      {
        tipo: "lista",
        items: [
          "**Listar todo lo que se paga,** con el resumen de la tarjeta de la empresa a la vista.",
          "**Al lado de cada suscripción, escribir la tarea que resuelve** y quién la usa. Si no hay tarea, es candidata a darse de baja.",
          "**Decidir antes de la renovación,** no después del débito.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Lo explicamos paso a paso en [por qué tu PyME paga suscripciones de IA que no usa](/blog/auditar-suscripciones-de-ia-pyme). Y para comparar antes de sumar algo nuevo, está la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no está en el calendario pero conviene mirar",
      },
      {
        tipo: "lista",
        items: [
          "**Asistentes que trabajan solos.** OpenAI amplió «dots» a más planes el 2 de diciembre; si tu equipo usa ChatGPT Plus o Business, puede aparecer activado. Lo contamos en [cómo armar el primer dots para tu empresa](/blog/dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa).",
          "**Las vacaciones del equipo.** Enero suele ser el mes con menos gente: buen momento para que las tareas con IA estén escritas en fichas y no dependan de una persona.",
          "**El pico de consultas de diciembre.** Si tu empresa recibe más mensajes en las fiestas, mirá [diciembre, pico de consultas por WhatsApp](/blog/diciembre-pico-de-consultas-whatsapp-con-ia).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Para arrancar 2027 con un plan",
      },
      {
        tipo: "parrafo",
        texto:
          "Las fechas de las herramientas cambian todos los meses, y este calendario va a quedar viejo en febrero; por eso lo importante es el hábito de revisarlas, no la lista. Lo que no cambia es la pregunta de fondo: **qué tareas de tu empresa conviene resolver con IA el año que viene y en qué orden**. Si querés armar esa lista con tu equipo, es lo primero que hacemos en el [Programa INTEGRA](/programa-integra), y lo podés conversar en una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "subtitulo",
        texto: "Quién se ocupa de las fechas en una PyME",
      },
      {
        tipo: "parrafo",
        texto:
          "En la mayoría de las PyMEs, las suscripciones las contrató cada uno por su cuenta y los avisos llegan a casillas personales. Por eso las fechas se pierden. Proponemos tres cambios simples, que se hacen en una tarde:",
      },
      {
        tipo: "lista",
        items: [
          "**Una sola persona responsable** de las herramientas que se pagan, aunque no sea quien las usa.",
          "**Una casilla compartida** (por ejemplo, la de administración) como contacto de facturación en cada herramienta.",
          "**Una planilla con cada suscripción:** herramienta, plan, cantidad de usuarios, costo mensual, fecha de renovación y para qué tarea se usa.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con eso, este calendario se cruza en diez minutos con lo que paga tu empresa, y el próximo también.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué tareas preparar para el arranque de 2027",
      },
      {
        tipo: "parrafo",
        texto:
          "Además de las fechas de las herramientas, diciembre es un buen momento para dejar listas las tareas que más se usan en enero, cuando falta gente:",
      },
      {
        tipo: "lista",
        items: [
          "**Las respuestas a clientes** sobre horarios de verano, vacaciones y demoras, escritas y cargadas como respuestas tipo.",
          "**Los procedimientos de las tareas críticas** de quien se va de vacaciones. Lo explicamos en [enero sin que se frene nada](/blog/vacaciones-sin-que-se-frene-la-empresa-ia).",
          "**El cierre del año en números:** pedile a la IA un resumen de ventas, cobranzas o consultas del año a partir de tus planillas, para la reunión de planificación.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Con este resumen de ventas mensuales de 2026, armá un informe de una página para la reunión de planificación: los tres meses más altos y más bajos, los cinco clientes que más crecieron y los que más cayeron, y tres preguntas que convendría responder para 2027. Mostrá los números de cada conclusión.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si el año que viene querés que la IA sea parte del plan y no una promesa, empezá por [la hoja de ruta de IA para 2027](/blog/hoja-de-ruta-ia-2027-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Un recordatorio que se arma solo",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu empresa usa Google Calendar u Outlook, cargá cada fecha del cuadro como un evento con aviso una semana antes, invitando a la persona responsable de las suscripciones. En el evento, pegá el enlace a la página de facturación de la herramienta y una línea con la decisión que hay que tomar. Así, el aviso no dice sólo «vence algo», sino qué hacer y dónde. Es un trabajo de quince minutos que evita perder promociones o pagar renovaciones que nadie quería.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si te sirve este formato, guardá la planilla de cierre de año como plantilla. En marzo, junio y septiembre se puede repetir el mismo ejercicio con las fechas del trimestre, en media hora y sin sorpresas en la tarjeta.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Estas fechas valen para Argentina?** La mayoría de estas fechas son globales, pero algunas promociones y precios dependen del país, de la moneda de facturación o del plan. Antes de decidir, entrá a la página de facturación de cada herramienta con la cuenta de la empresa y confirmá qué aparece para vos. Si el precio está en dólares, calculá el costo en pesos con el tipo de cambio de tu tarjeta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay alguna herramienta que cambie sí o sí lo que pago?** Depende de qué uses. Los cambios de precio o de plan sólo afectan si tenés esa herramienta contratada, y casi siempre se avisan por correo al administrador de la cuenta. Por eso conviene que los avisos de facturación lleguen a una casilla que alguien lea, no al correo personal de quien contrató la herramienta hace dos años.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene aprovechar los descuentos de fin de año?** Sólo si la herramienta resuelve una tarea que tu empresa ya hace y que ya probaste. Un descuento sobre algo que nadie usa sigue siendo un gasto. La regla que recomendamos es simple: primero se elige la tarea, después la herramienta y recién al final se mira el precio o la promoción vigente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo me entero de los cambios que vienen?** La forma más simple es que una persona de la empresa reciba los avisos de facturación y novedades de cada herramienta que se paga, y que una vez por mes los repase en la reunión del equipo. También publicamos en este blog los cambios que afectan a PyMEs, con lo que conviene hacer en cada caso.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago en enero, con medio equipo de vacaciones?** Es un buen mes para ordenar: pasar a fichas las tareas que ya funcionan con IA, revisar suscripciones y elegir la primera tarea a probar en febrero. Con menos urgencias, hay más tiempo para pensar. Lo que no conviene es lanzar una herramienta nueva con la mitad del equipo ausente, porque la prueba no va a representar el trabajo real.",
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
    fecha: "2026-11-15",
    fechaLabel: "15 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "OpenAI y Anthropic lanzaron asistentes que no esperan a que les preguntes: revisan tus cuentas, te mandan un resumen y piden permiso antes de actuar. Qué hacen, dónde están disponibles hoy y qué tarea de una PyME conviene mirar primero.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si alguien de tu equipo ya usa ChatGPT o Claude y te preguntás si conviene dejar que la IA trabaje sin que le pregunten.",
    claves: [
      "**Qué cambia:** dots (OpenAI) y Claude Duet (Anthropic) revisan las cuentas conectadas, avisan y piden permiso antes de actuar.",
      "**Disponibilidad:** dots está en Plus, Pro y Business desde el 2 de diciembre; Duet sigue en vista previa para Pro y Max en Estados Unidos.",
      "**Tareas de PyME para mirar primero:** seguimiento de presupuestos, cobranzas y resumen de la mañana.",
      "**Antes de dejarlo entrar:** a qué cuentas se conecta, qué puede hacer sin preguntar, quién lo supervisa y si tu plan lo permite.",
    ],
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
        ],
        fuente: "OpenAI (2/12/2026) y Anthropic (21/10/2026).",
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
        texto: "Un ejemplo concreto: el seguimiento de presupuestos",
      },
      {
        tipo: "parrafo",
        texto:
          "En muchas PyMEs, los presupuestos se mandan y después nadie los sigue. Un asistente de este tipo podría revisar cada mañana los presupuestos enviados hace más de cinco días sin respuesta, preparar un mensaje de seguimiento para cada uno y dejarlo listo para que el vendedor lo revise y lo envíe. La persona sigue decidiendo; lo que cambia es que nadie tiene que acordarse.",
      },
      {
        tipo: "cita",
        texto:
          "Todas las mañanas, revisá los correos con presupuestos enviados hace más de cinco días que no tienen respuesta. Para cada uno, prepará un mensaje corto de seguimiento con el número de presupuesto y el producto. No envíes nada: dejá los borradores y mandame la lista.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés armarlo paso a paso, lo explicamos en [cómo armar el primer dots para tu empresa](/blog/dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa). Para la tarea de fondo, mirá [IA para ventas en una PyME: presupuestos y seguimiento](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué no conviene delegarle todavía",
      },
      {
        tipo: "lista",
        items: [
          "**Nada que se envíe a un cliente sin revisión.** Aunque pidan permiso, conviene que los primeros meses todo pase por una persona.",
          "**Pagos y compras.** Por ahora, aunque existan funciones de pago con asistentes, una PyME no tiene por qué habilitarlas.",
          "**Cuentas con datos sensibles** de clientes o empleados, hasta tener reglas escritas.",
          "**Tareas que nadie sabe hacer bien a mano.** Si la tarea no está ordenada, el asistente la va a desordenar más rápido.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probarlo en una PyME sin riesgos",
      },
      {
        tipo: "lista",
        items: [
          "**Una persona, una tarea, dos semanas.** Por ejemplo, el resumen de la mañana del dueño o del gerente comercial.",
          "**Conectar sólo lo necesario:** si la tarea es el correo, no conectes también el Drive y el calendario.",
          "**Revisar todo lo que propone** y anotar cuántas veces acertó y cuántas hubo que corregir.",
          "**Decidir con esa cuenta:** si acierta y ahorra tiempo, se suma otra tarea; si no, se apaga.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para comparar las tres opciones que hay hoy, incluida la de xAI, tenemos [dots, Claude Duet y Grok Bot comparados para PyMEs](/blog/dots-claude-duet-grok-bot-comparados-pymes). Y para dejar escrito qué se permite, sumá una línea en la [política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué preguntarse antes de activarlo en la empresa",
      },
      {
        tipo: "parrafo",
        texto:
          "Que un asistente esté disponible en tu plan no significa que convenga activarlo para todos. Estas preguntas ayudan a decidir:",
      },
      {
        tipo: "lista",
        items: [
          "**¿Qué tarea concreta va a hacer?** «Ayudar con el correo» no es una tarea; «preparar cada mañana los seguimientos de presupuestos sin respuesta» sí.",
          "**¿Quién va a revisar lo que propone,** y en qué momento del día?",
          "**¿Qué cuentas necesita y cuáles no?** Si la tarea es el correo de ventas, no hace falta el Drive de administración.",
          "**¿Cómo lo apagamos** si algo sale mal, y quién puede hacerlo?",
          "**¿Está escrito en nuestras reglas de uso de IA?** Si no, sumalo antes de activarlo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si alguna respuesta no está clara, conviene esperar. Estos asistentes cambian rápido, y unas semanas de espera no hacen perder nada, mientras que un asistente mal configurado con acceso al correo de la empresa sí puede generar problemas.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene medir en las primeras semanas",
      },
      {
        tipo: "lista",
        items: [
          "**Cuántas propuestas hizo** y cuántas se aceptaron sin cambios.",
          "**Cuántas hubo que corregir** y por qué: datos equivocados, tono, momento.",
          "**Cuánto tiempo llevó revisar** sus propuestas, comparado con hacer la tarea a mano.",
          "**Si se le escapó algo** que antes no se escapaba.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con dos semanas de estos números, la decisión de seguir, ajustar o apagar se toma sola. Lo explicamos con más detalle en [cómo medir si la IA le sirve a tu PyME](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no cambia aunque el asistente trabaje solo",
      },
      {
        tipo: "parrafo",
        texto:
          "Un asistente que revisa las cuentas y propone tareas no reemplaza el orden de la empresa: lo necesita. Si los presupuestos no tienen un formato común, si el correo de ventas mezcla temas o si no está claro quién responde cada cosa, el asistente va a proponer cosas desordenadas. Por eso, antes de activarlo, conviene tener escrita la tarea, ordenadas las carpetas o etiquetas que va a mirar y definido quién revisa. Es el mismo trabajo que pide cualquier tarea con IA, y el que más rinde a largo plazo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si después de leer todo esto la duda es por dónde arrancar, la respuesta es la misma que para cualquier herramienta: una tarea, una persona, dos semanas y una medición. El asistente es nuevo; el método para probarlo, no.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Están disponibles en Argentina?** Dots, de OpenAI, está disponible desde el 2 de diciembre de 2026 en los planes Plus de todo el mundo, en Pro y en Business, así que una PyME argentina con esos planes puede usarlo. Claude Duet, de Anthropic, sigue en vista previa con lista de espera para usuarios de Pro y Max en Estados Unidos, por lo que todavía no es una opción para la mayoría.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es lo mismo que un agente?** Es un tipo de agente. La diferencia con los agentes que ya conocíamos es que no esperan a que les pidas algo: revisan tus cuentas conectadas cada cierto tiempo, detectan pendientes y te avisan o preparan un borrador. Antes de enviar un mensaje, pagar o borrar algo, piden tu aprobación. Por eso conviene definir bien qué cuentas se conectan.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta?** Dots viene incluido en los planes que lo tienen, con un uso ampliado por un tiempo, y sus tareas cuentan dentro del límite del plan. En Enterprise es gratis hasta el 13 de enero de 2027 y se factura desde el 14. Claude Duet está en vista previa y conviene esperar a que Anthropic publique sus condiciones antes de pensar en el costo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tarea de una PyME conviene probar primero?** Una que se repite, que hoy depende de que alguien se acuerde y cuyo error no es grave: el seguimiento de presupuestos sin respuesta, los recordatorios de cobranza o un resumen de la mañana con lo pendiente. Todas dejan borradores para que una persona revise y envíe, así que el riesgo es bajo y el ahorro se mide fácil.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro conectar el correo de la empresa?** Puede serlo con cuidados: usar el plan de trabajo y no una cuenta personal, conectar sólo las cuentas que la tarea necesita, revisar qué puede hacer sin preguntar y que una persona supervise lo que propone. También conviene dejar escrito en la política de la empresa qué asistentes se permiten y con qué cuentas.",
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
     N4 — ANUNCIOS EN CHATGPT
     ================================================================= */
  {
    slug: "anuncios-en-chatgpt-que-se-sabe-y-que-no-argentina",
    titulo: "Anuncios en ChatGPT: lo que se sabe, lo que no está confirmado y cómo mirarlo desde una PyME argentina",
    tituloSeo: "Anuncios en ChatGPT: qué se sabe para Argentina",
    categoria: "Novedades",
    fecha: "2026-11-14",
    fechaLabel: "14 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "ChatGPT tiene anuncios en los planes gratuitos. Una nota de Tiendanube afirma que ya están disponibles en Argentina desde el 21 de octubre, con un mínimo diario de 25 dólares. Separamos qué está confirmado por OpenAI, qué dice sólo una fuente de terceros y qué prueba conviene hacer antes de poner plata.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien maneja la publicidad digital de la empresa o vende por internet.",
    claves: [
      "**Confirmado por OpenAI:** la prueba de anuncios en Estados Unidos desde el 9 de febrero de 2026 y que no hay anuncios en Plus, Pro, Business, Enterprise y Education.",
      "**Dicho por una sola fuente:** que están disponibles en Argentina desde el 21 de octubre, con un mínimo de 25 dólares diarios.",
      "**Qué hacer:** mirar antes de pagar, pensar en quién ve el anuncio, probar con un monto que puedas perder y medir contra lo que ya funciona.",
      "**Lo que sirve igual:** que tu empresa aparezca bien en las respuestas de la IA sin pagar.",
    ],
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
          "Una aclaración: es una nota de una plataforma de tiendas online, no de OpenAI. Antes de planear nada, confirmá en el administrador de anuncios que Argentina figure.",
      },
      {
        tipo: "tabla",
        titulo: "Qué dice cada fuente",
        columnas: ["Dato", "Estado"],
        filas: [
          ["Prueba de anuncios en EE. UU. desde el 9/2/2026", "Confirmado por OpenAI"],
          ["Sin anuncios en Plus, Pro, Business, Enterprise y Education", "Confirmado por OpenAI"],
          ["Disponible en Argentina desde el 21/10/2026", "Según Tiendanube"],
          ["Presupuesto diario mínimo de 25 dólares", "Según Tiendanube"],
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
        texto: "Quién ve los anuncios, y por qué importa",
      },
      {
        tipo: "parrafo",
        texto:
          "Si los anuncios aparecen sólo en los planes gratuitos, el público que los ve es el que usa ChatGPT sin pagar. Para un comercio que vende a consumidores, puede ser mucha gente. Para una PyME que vende a otras empresas, puede ser menos útil: muchos de sus compradores usan planes de trabajo, donde no hay anuncios. **Antes de poner plata, pensá si tu cliente típico está en ese público.**",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo aparecer en las respuestas sin pagar",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay algo que conviene hacer con o sin anuncios: que tu empresa aparezca bien cuando alguien le pregunta a una IA por un proveedor como vos. Las IA arman sus respuestas con lo que encuentran publicado. Lo que ayuda:",
      },
      {
        tipo: "lista",
        items: [
          "**Una web con lo que hacés, dónde y para quién,** escrito en palabras simples, como lo diría un cliente.",
          "**Preguntas frecuentes reales** con respuestas completas: horarios, zonas de entrega, formas de pago, plazos.",
          "**Datos consistentes** en la web, en Google Maps y en las redes: mismo nombre, dirección y teléfono.",
          "**Reseñas de clientes reales** en Google y en las plataformas de tu rubro.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Es el mismo trabajo que sirve para Google, y no depende de ninguna promoción. Si vendés por internet, mirá también [qué preparar en tu tienda para los asistentes que compran](/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda).",
      },
      {
        tipo: "subtitulo",
        texto: "Si decidís probar: una prueba chica y medible",
      },
      {
        tipo: "lista",
        items: [
          "**Un producto o servicio, no todo el catálogo.**",
          "**Un presupuesto cerrado,** que puedas perder sin problema, y una fecha de fin.",
          "**Una forma de saber de dónde llegó cada consulta:** un enlace propio o una pregunta al cliente.",
          "**La misma medición que usás en otros anuncios:** costo por consulta y por venta.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si al terminar la prueba el costo por venta es mejor que el de tus anuncios actuales, se sigue. Si no, se apaga sin culpa. Para hacer esta cuenta con orden, mirá [cómo calcular cuánto tiempo y plata ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo saber qué dice hoy ChatGPT de tu empresa",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de pensar en anuncios, conviene saber cómo aparece tu empresa cuando nadie paga. Es una prueba de media hora que recomendamos repetir cada tres meses:",
      },
      {
        tipo: "lista",
        items: [
          "**Abrí ChatGPT sin iniciar sesión** o con una cuenta que no use tu empresa, para ver lo que ve un cliente cualquiera.",
          "**Hacé cinco preguntas como las haría un cliente:** por tu rubro y tu ciudad, por tu empresa por su nombre, por un producto concreto, por una comparación con un competidor y por un dato práctico, como horarios o formas de pago.",
          "**Anotá en una planilla** si aparecés, qué dice de vos, si los datos son correctos y quién aparece al lado.",
          "**Repetí las mismas preguntas en Gemini y en Claude,** porque cada asistente arma sus respuestas con fuentes distintas.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si los datos son viejos o están mal, la corrección no se hace en ChatGPT: se hace en tu web, en Google Maps y en los perfiles donde estás publicado. Si tu negocio puede reclamar su perfil, también sirve: lo explicamos en [el perfil de tu negocio dentro de ChatGPT](/blog/perfil-de-tu-negocio-en-chatgpt-business-hub).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué preguntarle a una agencia antes de probar",
      },
      {
        tipo: "parrafo",
        texto:
          "Si una agencia te ofrece anuncios en ChatGPT, pedí respuestas por escrito a estas preguntas antes de poner un peso:",
      },
      {
        tipo: "lista",
        items: [
          "**¿Dónde está publicada la información oficial** sobre anuncios en Argentina? Pedí el enlace.",
          "**¿Cuál es el mínimo de inversión diaria** y cómo se factura: en dólares o en pesos, con qué impuestos.",
          "**¿Qué métricas se pueden ver:** impresiones, clics, consultas, ventas.",
          "**¿Cómo se va a medir contra tus anuncios actuales** en Google o Meta.",
          "**¿Qué pasa si la prueba no funciona:** cómo se corta y qué queda pago.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Una prueba de anuncios que no se puede medir no es una prueba: es un gasto con esperanza.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la agencia no puede responder con fuentes, es una señal de que todavía es temprano. Mientras tanto, el trabajo que rinde seguro es el de la información publicada, que sirve para ChatGPT, para Google y para el cliente que entra directo a tu web.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué vamos a mirar en los próximos meses",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay tres señales que van a decir si los anuncios en ChatGPT tienen sentido para una PyME argentina: que OpenAI publique información oficial para el país, con condiciones y precios en su propio sitio; que aparezcan herramientas de medición comparables a las de Google o Meta; y que haya experiencias locales con números, no sólo anuncios de lanzamiento. Cuando esas tres cosas pasen, vale la pena una prueba chica. Mientras tanto, el tiempo rinde más en ordenar la información publicada de tu empresa, que mejora cómo aparecés con o sin anuncios.",
      },
      {
        tipo: "parrafo",
        texto:
          "Vamos a actualizar esta nota cuando haya información oficial de OpenAI para Argentina. Si tu empresa hace una prueba antes, guardá los números: son la mejor fuente para decidir si seguir o no.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Mis clientes me van a encontrar en ChatGPT sin pagar?** Pueden encontrarte si tu empresa tiene información clara y consistente publicada: una web con lo que hacés y dónde, preguntas frecuentes con respuestas completas, datos iguales en Google Maps y redes, y reseñas reales. Las IA arman sus respuestas con lo que encuentran. Ese trabajo sirve con o sin anuncios, y también mejora cómo aparecés en Google.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene esperar?** Para la mayoría de las PyMEs, sí: hay pocas fuentes confirmadas sobre cómo funcionan los anuncios en Argentina, el mínimo diario que se menciona no es chico y todavía no hay experiencia local para comparar. Mientras tanto, conviene mejorar cómo aparece tu empresa en las respuestas sin pagar, que es un trabajo que rinde igual.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién ve los anuncios de ChatGPT?** Según lo que confirmó OpenAI, los anuncios no aparecen en los planes Plus, Pro, Business, Enterprise ni Education. Eso significa que los ven quienes usan los planes gratuitos o de menor precio. Para una PyME que vende a consumidores puede ser un público grande; para una que vende a empresas, conviene pensar si sus compradores están ahí.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta anunciar en ChatGPT?** OpenAI no publicó un precio para Argentina en las fuentes oficiales que conocemos. Una nota de terceros menciona un mínimo diario de 25 dólares, que no está confirmado por OpenAI. Si querés probar, consultá las condiciones vigentes en la plataforma de anuncios con la cuenta de la empresa y definí un presupuesto cerrado antes de empezar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo mido si un anuncio en ChatGPT funciona?** Igual que cualquier otro anuncio: con un enlace propio o una pregunta al cliente para saber de dónde llegó cada consulta, y con el costo por consulta y por venta. Compará esos números con los de tus anuncios actuales en Google o Meta durante el mismo período. Si no podés medir de dónde llega la consulta, no conviene probar.",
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
    fecha: "2026-12-02",
    fechaLabel: "2 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Workspace Studio permite armar flujos que usan Gemini dentro de Gmail, Drive, Docs, Sheets, Calendar, Meet y Chat. En noviembre Google sumó un control para que el administrador decida qué flujos pueden escribirle a otras personas. Qué cambió y cómo empezar sin que se desordene.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si tu empresa ya trabaja con Gmail, Drive y Sheets y querés automatizar tareas sin sumar otra plataforma.",
    claves: [
      "**Qué es:** flujos que se disparan con un evento (llega un correo, se carga una fila) y hacen una tarea con Gemini dentro de Workspace.",
      "**Qué cambió en noviembre:** el administrador puede decidir qué flujos pueden escribirles a otras personas.",
      "**Tres flujos para empezar:** aviso de consulta nueva, resumen de planilla y preparación de reunión.",
      "**Reglas para que no se desordene:** un responsable por flujo, empezar con acciones que sólo te afectan a vos, una lista de flujos activos y revisar qué datos toca cada uno.",
    ],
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
        texto: "Antes de contar con esto",
      },
      {
        tipo: "lista",
        items: [
          "**Precio y edición.** Mirá en la consola de administración si Studio viene incluido en tu edición de Workspace y si hay un costo aparte.",
          "**Disponibilidad en tu país e idioma.** Abrí Studio con tu cuenta: si aparece, lo tenés disponible.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Abrí Studio en tu cuenta y fijate si aparece. Si está, probalo; si no, no lo des por hecho.",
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
        texto: "Cómo pensar un flujo antes de armarlo",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de abrir Workspace Studio, escribí el flujo en cuatro líneas. Si no entra en cuatro líneas, es demasiado grande para empezar:",
      },
      {
        tipo: "lista",
        items: [
          "**Qué lo dispara:** llega un correo con cierto asunto, se agrega una fila, se acerca una reunión.",
          "**Qué hace Gemini:** resume, clasifica, extrae datos o prepara un borrador.",
          "**A dónde va el resultado:** un mensaje en Chat, una fila en una planilla, un borrador en Gmail.",
          "**Quién revisa:** la persona responsable, antes de que el resultado llegue a un cliente.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Cuando llegue un correo al buzón de ventas con la palabra «presupuesto», extraé el nombre del cliente, el producto y la cantidad, agregá una fila en la planilla «Consultas» y avisame por Chat. No respondas al cliente.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo completo: el aviso de consulta nueva",
      },
      {
        tipo: "parrafo",
        texto:
          "Una distribuidora recibe consultas por el formulario de la web, que llegan a un buzón compartido. Muchas quedaban sin responder hasta el día siguiente porque nadie miraba el buzón a tiempo. Con un flujo simple, cada consulta nueva genera un aviso en Chat al vendedor de turno con un resumen de tres líneas: quién es, qué pide y si es urgente. La respuesta al cliente la sigue escribiendo una persona. Lo que cambia es que nadie se entera tarde.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para ver cómo pensar este tipo de tareas en general, mirá la [guía para automatizar tareas con IA en una PyME](/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso). Y si tu empresa no trabaja sólo con Google, compará con [Zapier, Make o n8n](/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué revisar en la consola de administración",
      },
      {
        tipo: "lista",
        items: [
          "**Si tu edición de Workspace incluye Studio** y Gemini. Lo repasamos en [Workspace con Gemini: planes y precios](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes).",
          "**Quiénes pueden crear flujos.** Para empezar, conviene que sean pocas personas.",
          "**Si los flujos pueden escribirles a otras personas** dentro o fuera de la empresa: el control nuevo de noviembre sirve justamente para eso.",
          "**Qué pasa cuando alguien deja la empresa:** sus flujos tienen que pasar a otra persona antes de que se desactive la cuenta.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Cada flujo activo merece una ficha en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona): qué hace, quién lo cuida, qué datos toca y qué hacer si falla. Así un flujo no se convierte en algo que «anda solo» y nadie entiende.",
      },
      {
        tipo: "subtitulo",
        texto: "Errores comunes en los primeros flujos",
      },
      {
        tipo: "lista",
        items: [
          "**Disparadores demasiado amplios.** Un flujo que se activa con «cualquier correo nuevo» se dispara cientos de veces por día. Conviene filtrar por remitente, asunto o etiqueta.",
          "**Resultados que nadie mira.** Si el flujo deja filas en una planilla que nadie abre, no sirve. Cada resultado tiene que llegar a una persona que lo use.",
          "**Pasos de IA sin límites.** Si el paso de Gemini no dice qué hacer cuando falta un dato, va a completarlo como pueda. Escribí la instrucción con límites, igual que cualquier otra.",
          "**Flujos que escriben a clientes desde el primer día.** Empezá siempre con resultados internos, y sumá envíos externos sólo después de semanas de funcionamiento sin errores.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo medir si un flujo vale la pena",
      },
      {
        tipo: "parrafo",
        texto:
          "Un flujo ahorra tiempo sólo si reemplaza algo que alguien hacía a mano. Antes de armarlo, anotá cuántas veces por semana pasa la tarea y cuánto tarda; después de un mes, mirá cuántas veces se disparó el flujo y cuánto tiempo llevó revisar sus resultados. La cuenta completa está en [cómo calcular cuánto tiempo ahorra una tarea con IA](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Si después de un mes el flujo se disparó pocas veces o la revisión lleva casi lo mismo que la tarea a mano, apagalo sin culpa y probá otro. Un flujo apagado con un registro de por qué no funcionó es tan útil como uno que sí.",
      },
      {
        tipo: "subtitulo",
        texto: "Studio, Zapier o una persona: cómo elegir para cada tarea",
      },
      {
        tipo: "parrafo",
        texto:
          "No toda tarea repetida merece un flujo. Si pasa pocas veces por semana y lleva dos minutos, el flujo cuesta más de armar y mantener que lo que ahorra. Si pasa todos los días, toca sólo programas de Google y el resultado se revisa fácil, Studio es la opción más simple. Si necesita conectar programas de otras empresas, conviene una plataforma de automatización. Y si cada caso es distinto y requiere criterio, lo mejor sigue siendo una persona con buenas instrucciones de IA a mano. Hacer esta pregunta antes de armar el flujo evita la mayor parte de los flujos abandonados.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un último consejo práctico: poné en el nombre de cada flujo la tarea que resuelve y la persona responsable, por ejemplo «Aviso de consulta nueva — Laura». Cuando haya diez flujos, vas a agradecer saber qué hace cada uno sin abrirlo.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Reemplaza a Zapier o Make?** Para tareas que pasan todas dentro de Google —Gmail, Drive, Sheets, Calendar, Meet y Chat—, puede alcanzar sin sumar otra plataforma. Si necesitás conectar programas de otras empresas, como un sistema de gestión, una tienda online o un CRM, las plataformas como Zapier, Make o n8n siguen siendo más flexibles. Muchas PyMEs terminan usando las dos cosas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito saber programar?** No. Los flujos se arman describiendo lo que querés y eligiendo opciones, sin escribir código. Lo que sí hace falta es tener la tarea clara: qué la dispara, qué hace la IA, a dónde va el resultado y quién lo revisa. Una persona ordenada de administración o ventas puede armar los primeros flujos sin ayuda técnica.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es Google Workspace Studio?** Es una función de Google Workspace para armar flujos automáticos que usan Gemini dentro de Gmail, Drive, Docs, Sheets, Calendar, Meet y Chat. Un flujo se dispara con un evento, como un correo nuevo o una fila agregada, y hace una tarea: resumir, clasificar, extraer datos o preparar un borrador. Su disponibilidad depende de la edición de Workspace.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué flujo conviene armar primero?** Uno cuyo resultado te llegue sólo a vos, para que un error no afecte a nadie más: el aviso de consulta nueva, el resumen semanal de una planilla o la preparación de una reunión con los correos relacionados. Después de dos o tres semanas funcionando bien, se puede pasar a flujos que avisen a otras personas del equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro dejar que un flujo lea el correo de la empresa?** Puede serlo si el flujo lee sólo lo que necesita, una persona es responsable de él y el administrador revisa qué flujos existen y qué pueden hacer. El control que Google sumó en noviembre permite decidir qué flujos pueden escribirles a otras personas. Conviene dejar escritas estas reglas en la política de uso de IA de la empresa.",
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
    fecha: "2026-11-07",
    fechaLabel: "7 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Anthropic donó el formato «Agent Skills» a una fundación abierta y más de 70 plataformas ya lo usan. Para una PyME significa que lo que le enseñás a la IA —cómo cotizás, cómo respondés un reclamo— no queda atado a una sola marca. Qué es un skill y cómo escribir el primero.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si ya le enseñaste a la IA cómo trabaja tu empresa, o estás por hacerlo, y no querés quedar atado a una sola marca.",
    claves: [
      "**Qué pasó:** Anthropic donó el formato «Agent Skills» a una fundación abierta y más de 70 plataformas ya lo usan.",
      "**Qué es un skill:** instrucciones escritas una vez —para qué sirve, pasos, límites y un ejemplo bueno— que la IA usa cuando hace falta.",
      "**Qué escribir primero:** cómo respondemos un reclamo, cómo armamos un presupuesto o cómo describimos un producto.",
      "**Por qué importa:** lo que le enseñás a la IA queda en la empresa aunque cambies de herramienta.",
    ],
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
        texto: "Cómo escribir el primer skill, paso a paso",
      },
      {
        tipo: "parrafo",
        texto:
          "Un skill no es más que un texto ordenado. Si ya escribiste una instrucción que funciona para una tarea, tenés el 80 % hecho. Proponemos estos pasos:",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí una tarea que se repita** y que hoy salga bien sólo cuando la hace una persona en particular.",
          "**Escribí para qué sirve** en una línea: «Para responder reclamos por demoras en la entrega».",
          "**Escribí los pasos** como se los explicarías a alguien nuevo.",
          "**Agregá los límites:** qué no hacer, qué no prometer, cuándo derivar a una persona.",
          "**Sumá un ejemplo bueno** de una respuesta real que salió bien, sin datos del cliente.",
          "**Probalo con diez casos reales** y corregí lo que falle.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Para qué sirve: responder reclamos por demoras en la entrega. Pasos: 1) pedir disculpas sin dar excusas, 2) confirmar el número de pedido, 3) dar la nueva fecha si figura en el sistema, 4) ofrecer una solución si la demora supera los cinco días. Límites: no prometer fechas que no estén confirmadas, no ofrecer descuentos, derivar a una persona si el cliente menciona un reclamo formal.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés una estructura más completa, usá la [plantilla de instrucciones en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia): un skill bien escrito es esa plantilla guardada para que la IA la use sola.",
      },
      {
        tipo: "subtitulo",
        texto: "Dónde guardarlos para que sean de la empresa",
      },
      {
        tipo: "parrafo",
        texto:
          "El valor de un skill está en que no dependa de una persona ni de una herramienta. Por eso conviene guardar el texto en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona), además de cargarlo en la herramienta que usen. Si mañana cambian de herramienta, el texto sigue ahí y se vuelve a cargar. En Google, las [skills de Gemini reemplazan a los Gems](/blog/skills-de-gemini-reemplazan-gems-equipo) con una lógica parecida.",
      },
      {
        tipo: "subtitulo",
        texto: "Los cuidados con skills de terceros",
      },
      {
        tipo: "lista",
        items: [
          "**Leé el texto completo antes de usarlo.** Un skill puede incluir instrucciones que no querés, como enviar datos a otro lado.",
          "**Preferí los de fuentes conocidas** y los que no piden acceso a cuentas que no hacen falta.",
          "**Adaptalos a tu empresa:** un skill genérico de «responder reclamos» no conoce tus plazos ni tus políticas.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra), cada tarea que el equipo resuelve con IA termina escrita de esta forma, para que quede en la empresa y no en la cabeza de quien la descubrió.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo completo: el skill para armar un presupuesto",
      },
      {
        tipo: "parrafo",
        texto:
          "Para que se vea cómo queda un skill terminado, este es el de una distribuidora que arma presupuestos con su lista de precios. Está escrito en el mismo formato que se carga en cualquier herramienta compatible:",
      },
      {
        tipo: "lista",
        items: [
          "**Para qué sirve:** preparar el borrador de un presupuesto a partir de un pedido de un cliente.",
          "**Qué necesita:** el pedido (productos y cantidades) y la lista de precios vigente, que está en el archivo adjunto al skill.",
          "**Pasos:** 1) identificar cada producto en la lista; 2) calcular cada línea con el precio y la cantidad; 3) aplicar la bonificación por volumen según la tabla; 4) sumar el total y el IVA; 5) agregar plazo de entrega y validez de la oferta.",
          "**Formato:** tabla con producto, cantidad, precio unitario y subtotal; total al pie; condiciones en tres líneas.",
          "**Límites:** no inventar precios; si un producto no está en la lista, marcar «FALTA PRECIO»; no ofrecer descuentos fuera de la tabla; validez máxima de 7 días.",
          "**Ejemplo bueno:** un presupuesto real ya enviado, sin el nombre del cliente.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Fijate que el skill no dice «sos un experto en ventas» ni nada parecido: dice qué hacer, con qué datos y qué no hacer. Eso es lo que hace que funcione igual en cualquier herramienta.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo saber si un skill está bien escrito",
      },
      {
        tipo: "lista",
        items: [
          "**Otra persona del equipo lo entiende** sin preguntarte nada.",
          "**Con diez casos reales,** nueve o diez salen bien sin corregir.",
          "**Cuando falta un dato,** el resultado lo marca en lugar de inventarlo.",
          "**Cuando cambia algo de la empresa** —un precio, una política—, se sabe exactamente qué parte del skill actualizar.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si un skill falla en alguno de estos puntos, casi siempre el problema está en los pasos o en los límites, no en la herramienta. Volvé a escribirlo como se lo explicarías a alguien que entra a trabajar mañana. Para una tarea de ventas completa, mirá [IA para ventas: presupuestos y seguimiento de clientes](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes).",
      },
      {
        tipo: "subtitulo",
        texto: "Cuántos skills necesita una PyME",
      },
      {
        tipo: "parrafo",
        texto:
          "Menos de los que parece. Una PyME de 20 personas suele resolver la mayor parte de sus tareas repetidas con cinco a diez skills bien escritos: uno o dos por área, para las tareas que más tiempo llevan. Más que eso, y empiezan a superponerse y a quedar desactualizados. Conviene empezar con uno, probarlo con diez casos, compartirlo con el equipo y recién después escribir el siguiente. Un skill que todo el equipo usa vale más que diez que sólo conoce quien los escribió.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y cuando un skill deje de usarse, no lo borres: movelo a una carpeta de archivados con una línea que explique por qué. Muchas veces vuelve a servir cuando cambia una herramienta o un proceso de la empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Tengo que usar Claude para tener skills?** No. Anthropic creó el formato, pero lo donó a una fundación abierta y más de 70 plataformas ya lo usan. Google, por ejemplo, tiene skills en Gemini con una lógica parecida. Lo importante es que el texto del skill es tuyo: lo escribís una vez, lo guardás en la empresa y lo cargás en la herramienta que estés usando en cada momento.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es la ventaja si todavía no uso ninguna?** Que lo que escribas hoy no se pierde si mañana cambiás de herramienta. Si estás por empezar, conviene escribir las instrucciones de tus tareas con este formato desde el principio: para qué sirve, pasos, límites y un ejemplo bueno. Así, cualquier herramienta que elijas va a poder usarlas, y el equipo tiene una referencia escrita.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro bajar skills de otros?** Con cuidado. Un skill es un conjunto de instrucciones y, a veces, archivos que la IA va a seguir; uno mal intencionado podría pedirle que haga cosas que no querés, como enviar datos a otro lugar. Antes de usar uno de terceros, leelo completo, preferí fuentes conocidas y adaptalo a tu empresa. Los mejores skills suelen ser los propios.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un skill de IA?** Es un conjunto de instrucciones escritas para una tarea concreta, con para qué sirve, los pasos, los límites y un ejemplo de resultado bueno, que la IA usa cuando hace falta. Funciona como el manual de una tarea: en lugar de explicarle cada vez cómo responder un reclamo o armar un presupuesto, se lo dejás escrito una vez y lo aplica.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tarea conviene convertir primero en un skill?** Una que se repita varias veces por semana, que hoy salga bien sólo cuando la hace una persona en particular y cuyo resultado se pueda revisar fácil: responder un tipo de reclamo, armar un presupuesto estándar o describir un producto. Probala con diez casos reales antes de compartirla con el equipo y anotá lo que haya que corregir.",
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
