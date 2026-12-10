/* =====================================================================
   BLOG — TANDA OCTUBRE-NOVIEMBRE 2026 (parte 1 de 4)
   ---------------------------------------------------------------------
   Mismo formato que src/data/blog.ts. Las portadas se esperan en
   /images/blog/<slug>.png: mientras `img` esté vacío, el sitio muestra
   el marco vacío con la ruta donde va la foto.
   Cifras verificadas contra la fuente el 30 de noviembre de 2026.
   ===================================================================== */
import type { Post } from "./blog";

export const blogOctNov1: Post[] = [
  /* =================================================================
     N20 — NOVEDADES DE IA PARA PYMES: OCTUBRE Y NOVIEMBRE DE 2026
     ================================================================= */
  {
    slug: "novedades-ia-pymes-octubre-noviembre-2026",
    titulo: "Novedades de IA para PyMEs: lo que pasó en octubre y noviembre de 2026",
    tituloSeo: "Novedades de IA para PyMEs: octubre y noviembre 2026",
    categoria: "Novedades",
    fecha: "2026-12-01",
    fechaLabel: "1 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Tu negocio puede tener perfil dentro de ChatGPT, Copilot se vende sin Microsoft 365, Claude entra a las reuniones y Google cambia los Gems por skills. Dos meses filtrados por una sola pregunta: qué cambia para tu empresa.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si no tuviste tiempo de seguir las noticias de IA y querés saber qué cambia para tu empresa.",
    claves: [
      "**Negocios dentro de ChatGPT:** cualquier negocio puede reclamar su perfil en Business Hub.",
      "**La IA empieza a usar tus programas:** Claude, ChatGPT y Copilot pueden trabajar en la computadora en planes de empresa.",
      "**Modelos nuevos y cambios de producto:** Haiku 5.5, Fable 5.2, Gemini 4 Neon y GPT-6.2; Claude en las reuniones, skills en lugar de Gems y Copilot sin Microsoft 365.",
      "**Tres cosas para revisar antes de fin de año:** la facturación, qué dice ChatGPT de tu negocio y quién puede pedir una transferencia.",
    ],
    img: "/images/blog/novedades-ia-pymes-octubre-noviembre-2026.jpg",
    imgLabel: "/images/blog/novedades-ia-pymes-octubre-noviembre-2026.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Octubre fue tranquilo y noviembre fue una avalancha. En tres semanas salieron modelos nuevos de Anthropic, Google y OpenAI, ChatGPT abrió un lugar para que los negocios tengan su propio perfil, Microsoft cambió cómo se vende Copilot y las tres empresas grandes empujaron la misma idea: que la IA no sólo conteste, sino que haga cosas dentro de tus programas.",
      },
      {
        tipo: "parrafo",
        texto:
          "Como siempre, este resumen deja afuera lo que sólo le importa a quien programa. Cada novedad tiene su fecha, su fuente y un párrafo con lo que haría yo con ella. Si te alcanza con la versión corta: **nada de esto te obliga a cambiar de herramienta, pero hay tres cosas que conviene revisar antes de fin de año**. Están al final.",
      },
      {
        tipo: "tabla",
        titulo: "Los dos meses en una tabla",
        columnas: ["Fecha", "Novedad"],
        filas: [
          ["7 de octubre", "Anthropic lanza Claude Haiku 5.5, su modelo chico, un 75 % más barato que el anterior"],
          ["13 de octubre", "Google empieza a reemplazar los Gems de Gemini por «skills»"],
          ["14 de octubre", "Microsoft avisa a sus partners que Copilot se podrá comprar sin Microsoft 365 desde el 1 de diciembre"],
          ["1 de noviembre", "Rige la prórroga de 21 días para gestionar la factura de crédito electrónica MiPyME"],
          ["2 al 4 de noviembre", "CyberMonday, con un asistente de IA en el sitio oficial"],
          ["9 de noviembre", "Anthropic lanza Claude Fable 5.2"],
          ["10 de noviembre", "OpenAI lanza Businesses in ChatGPT; Anthropic suma planillas, pizarras y Claude Data"],
          ["12 de noviembre", "Claude Meetings entra a Google Meet; Anthropic presenta Claude for Manufacturing"],
          ["17 y 18 de noviembre", "ChatGPT suma un plugin de ventas y otro de contabilidad; Google lanza Gemini 4 Neon"],
          ["20 de noviembre", "Claude puede usar la computadora en los planes Team y Enterprise"],
          ["23 de noviembre", "GPT-6.2 llega a ChatGPT en los planes pagos"],
          ["24 de noviembre", "Google habilita los conectores oficiales de Workspace para agentes de IA"],
        ],
        fuente: "Estado al 30 de noviembre de 2026. Fuentes al pie.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Tu negocio puede aparecer dentro de ChatGPT?",
      },
      {
        tipo: "parrafo",
        texto:
          "Sí, y es la novedad del bimestre que más le toca a una PyME que vende. El 10 de noviembre OpenAI lanzó en beta [Businesses in ChatGPT](https://openai.com/index/introducing-businesses-chatgpt/): un espacio llamado Business Hub donde una empresa puede reclamar y verificar su perfil, corregir sus datos, cargar productos con precio y disponibilidad, y ver cuántas veces la mencionan y cuántos clics recibe su sitio. También permite publicar un Business Agent, un asistente con la información del negocio que responde preguntas de clientes. Al principio era sólo para Estados Unidos; desde el 19 de noviembre se suman negocios de comercio electrónico y servicios online de otros países.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Qué cambia para tu empresa.** Mucha gente ya le pregunta a ChatGPT «dónde compro tal cosa» o «quién hace tal servicio». Hasta ahora, lo que respondía sobre tu negocio salía de lo que encontraba en internet, y vos no podías corregirlo. Ahora sí. Lo desarmé paso a paso en [esta nota sobre el perfil de tu negocio en ChatGPT](/blog/perfil-de-tu-negocio-en-chatgpt-business-hub).",
      },
      {
        tipo: "subtitulo",
        texto: "La IA empieza a usar tus programas",
      },
      {
        tipo: "parrafo",
        texto:
          "Es la tendencia de fondo. El 20 de noviembre Anthropic habilitó en beta que Claude [use la computadora](https://support.claude.com/en/articles/12138966-release-notes) en los planes Team y Enterprise: ve la pantalla y trabaja en las aplicaciones que le permitas. El 18, OpenAI sumó un plugin de contabilidad que concilia movimientos y arma asientos usando la app de escritorio de ChatGPT, según sus [notas de versión](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). Y el 17 presentó [ChatGPT for Sales](https://openai.com/index/introducing-chatgpt-for-sales/), con más de 30 conexiones a programas de ventas como Salesforce y HubSpot.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Qué cambia para tu empresa.** La pregunta deja de ser «qué le pregunto a la IA» y pasa a ser «qué tarea le dejo hacer, con qué permisos y quién revisa». Escribí sobre [qué tareas conviene delegar a una IA que usa la computadora](/blog/ia-que-usa-la-computadora-que-tareas-delegar) y sobre [los plugins de ventas y contabilidad de ChatGPT](/blog/chatgpt-plugins-ventas-contabilidad-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Modelos nuevos: Haiku 5.5, Fable 5.2, Gemini 4 Neon y GPT-6.2",
      },
      {
        tipo: "parrafo",
        texto:
          "Anthropic lanzó el 7 de octubre [Claude Haiku 5.5](https://www.anthropic.com/claude-haiku-5-5), pensado para trabajo de volumen, y el 9 de noviembre [Claude Fable 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2), su modelo más capaz de uso general. Google presentó el 18 [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), disponible en la app de Gemini para quienes pagan Google AI Pro o Ultra. Y el 23 OpenAI llevó GPT-6.2 a la pestaña de chat de los planes pagos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Qué cambia para tu empresa.** Muy poco, si ya usás alguna de las tres. Los modelos se actualizan solos dentro de la suscripción. Lo útil es otra cosa: dejar de elegir por el modelo de moda y elegir según la tarea. Lo ordené en [esta guía sobre qué modelo usar para qué](/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026).",
      },
      {
        tipo: "subtitulo",
        texto: "Claude entra a las reuniones y Google cambia los Gems por skills",
      },
      {
        tipo: "parrafo",
        texto:
          "El 12 de noviembre Anthropic lanzó en beta [Claude Meetings](https://claude.com/resources/articles/claude-meetings): Claude se suma a una llamada de Google Meet, toma notas y arma documentos mientras se habla. Es para los planes Team y Enterprise. Dos días antes había sumado planillas y pizarras propias. En paralelo, Google empezó a reemplazar los Gems, las instrucciones guardadas de Gemini, por [skills](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills) que se pueden compartir con el equipo y usar dentro de Gmail, Docs y Drive.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Qué cambia para tu empresa.** Las dos novedades apuntan al mismo problema, que es el que más veo en las PyMEs: lo que una persona aprendió a hacer con IA no llega al resto. Una instrucción compartida o un acta que se escribe sola son maneras concretas de que el uso se contagie. Más detalle en [la nota sobre reuniones que terminan en tareas](/blog/reuniones-con-ia-actas-y-tareas) y en [la de skills de Gemini](/blog/skills-de-gemini-reemplazan-gems-equipo).",
      },
      {
        tipo: "subtitulo",
        texto: "Microsoft: Copilot sin Microsoft 365",
      },
      {
        tipo: "parrafo",
        texto:
          "Desde el 1 de diciembre Copilot se puede comprar sin tener antes un plan de Microsoft 365, según el [aviso de Microsoft a sus partners](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october). En Ignite, su conferencia del 17 al 20 de noviembre, Microsoft además dejó disponible para todos Office dentro de Copilot: Word, Excel y PowerPoint en la misma pantalla del chat.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Qué cambia para tu empresa.** Si tu equipo trabaja en Excel y Outlook pero no tenía Microsoft 365 contratado, se abre una opción que antes no existía. Antes de comprar, leé [la nota sobre Copilot sin Microsoft 365](/blog/copilot-sin-microsoft-365-conviene-pyme): las promociones vencen el 31 de diciembre y el precio para Argentina hay que pedírselo a un partner.",
      },
      {
        tipo: "subtitulo",
        texto: "En Argentina: CyberMonday y estafas",
      },
      {
        tipo: "parrafo",
        texto:
          "El CyberMonday del 2 al 4 de noviembre tuvo por primera vez un asistente de IA en el sitio oficial. Y crecieron las estafas con voces clonadas por WhatsApp, que ya apuntan a empresas y no sólo a familias.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Qué cambia para tu empresa.** Lo de las estafas es urgente: un protocolo de dos reglas para transferencias cuesta cero y evita el peor día del año. Lo armé en [esta nota](/blog/estafas-voz-clonada-empresas-protocolo-transferencias).",
      },
      {
        tipo: "subtitulo",
        texto: "Las tres cosas que revisaría antes de fin de año",
      },
      {
        tipo: "lista",
        items: [
          "**Que tu sistema de facturación ya mande la condición frente al IVA.** Es una pregunta de un minuto a tu proveedor de software, y evita facturas rechazadas en plena temporada alta.",
          "**Qué dice ChatGPT de tu negocio.** Preguntale con las palabras que usaría un cliente y mirá si aparecés, con qué datos y al lado de quién. Si vendés online, evaluá reclamar el perfil.",
          "**Quién puede pedir una transferencia y cómo se confirma.** Escribilo, aunque sea en una hoja, y contáselo a quien paga.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Noviembre trajo más herramientas que nunca para que la IA haga cosas. Por eso mismo, lo que más vale ahora es tener claro qué tareas le dejás hacer y quién revisa.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ordenar todo esto para tu empresa sin correr detrás de cada lanzamiento, en el [Programa INTEGRA](/programa-integra) trabajamos justamente eso: elegir por dónde empezar, medir si mejora el resultado y lograr que el uso se contagie al equipo. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál fue la novedad de IA más importante para las PyMEs en octubre y noviembre de 2026?** Para la mayoría, que la IA empezó a trabajar dentro de los programas de la empresa: usar la computadora, conectarse a Gmail, Drive o el CRM y preparar tareas completas. Eso cambia el tipo de trabajo que se puede delegar. También importa que cualquier negocio pueda reclamar su perfil dentro de ChatGPT con Business Hub.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Tengo que cambiar de herramienta por los modelos nuevos?** No. Los modelos nuevos llegan cada pocas semanas y para las tareas de una PyME la diferencia suele ser chica. Conviene seguir con la herramienta que el equipo ya usa bien y, si aparece una tarea que no sale, probar con diez casos reales si otro modelo la resuelve mejor antes de cambiar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué conviene hacer antes de fin de año?** Tres cosas: revisar que el sistema de facturación cumpla los cambios vigentes, hacer la prueba de preguntarle a ChatGPT por tu negocio para ver qué dice y escribir quién puede pedir una transferencia y cómo se confirma, por las estafas con voz clonada. Ninguna lleva más de una hora y las tres evitan problemas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Copilot sin Microsoft 365 le conviene a una PyME?** Puede convenir si la empresa usa Excel y Outlook con licencias sueltas y quiere IA dentro de esos programas sin pasar a Microsoft 365 completo. Si ya usa Google Workspace, o ya paga ChatGPT o Claude, conviene menos. Antes de pagar, hay que confirmar con el proveedor el precio en pesos y qué incluye.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Dónde sigo las novedades sin perder tiempo?** Lo más práctico es que una persona de la empresa reciba los avisos de las herramientas que se pagan y los repase una vez por mes en la reunión del equipo. En este blog publicamos cada dos meses un resumen filtrado por una sola pregunta: qué cambia para tu empresa, con lo que conviene hacer en cada caso.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — Introducing businesses in ChatGPT (10 de noviembre de 2026, actualizado el 19)", url: "https://openai.com/index/introducing-businesses-chatgpt/" },
          { label: "OpenAI — Introducing ChatGPT for Sales (17 de noviembre de 2026)", url: "https://openai.com/index/introducing-chatgpt-for-sales/" },
          { label: "OpenAI — ChatGPT Release Notes", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
          { label: "Anthropic — Claude Haiku 5.5 (7 de octubre de 2026)", url: "https://www.anthropic.com/claude-haiku-5-5" },
          { label: "Anthropic — Claude Fable 5.2 y Mythos 5.2 (9 de noviembre de 2026)", url: "https://www.anthropic.com/claude-fable-and-mythos-5-2" },
          { label: "Claude — Claude Meetings (12 de noviembre de 2026)", url: "https://claude.com/resources/articles/claude-meetings" },
          { label: "Claude Help Center — Release notes", url: "https://support.claude.com/en/articles/12138966-release-notes" },
          { label: "Google — Introducing Gemini 4 Neon (18 de noviembre de 2026)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
          { label: "Google Workspace — About the transition from Gems to skills", url: "https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills" },
          { label: "Microsoft Partner Center — October 2026 announcements", url: "https://learn.microsoft.com/en-us/partner-center/announcements/2026-october" },
          { label: "Microsoft — Copilot at Microsoft Ignite (17 de noviembre de 2026)", url: "https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/" },
        ],
      },
    ],
  },

  /* =================================================================
     N19 — HOJA DE RUTA DE IA PARA 2027
     ================================================================= */
  {
    slug: "hoja-de-ruta-ia-2027-pyme",
    titulo: "Cómo armar la hoja de ruta de IA de tu PyME para 2027",
    tituloSeo: "Hoja de ruta de IA para tu PyME en 2027",
    categoria: "Método",
    fecha: "2026-11-05",
    fechaLabel: "5 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Diciembre es el mes en que se arma el presupuesto y se promete «este año sí hacemos algo con IA». Una forma de planificar 2027 en una tarde: tres resultados de negocio, una tarea por trimestre, quién la sostiene y cómo se sabe si funcionó.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien arma el presupuesto y el plan del año que viene y quiere que la IA no quede en una promesa.",
    claves: [
      "**Cinco pasos en una tarde:** tres resultados de negocio, una tarea por trimestre, un responsable, cómo se mide y, recién al final, herramientas y presupuesto.",
      "**Resultados, no proyectos:** «responder presupuestos en un día» en lugar de «usar IA en ventas».",
      "**Una tarea por trimestre,** no cinco a la vez.",
      "**El responsable no tiene que ser «el que sabe de IA»:** tiene que ser quien sufre el problema.",
    ],
    img: "/images/blog/hoja-de-ruta-ia-2027-pyme.jpg",
    imgLabel: "/images/blog/hoja-de-ruta-ia-2027-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Todos los diciembres pasa lo mismo. Se cierra el año, se arma el presupuesto, y en algún momento de la reunión alguien dice: «el año que viene tenemos que meternos en serio con la IA». Se anota, todos asienten y en marzo nadie se acuerda quién se iba a encargar.",
      },
      {
        tipo: "parrafo",
        texto:
          "No es falta de ganas. Es que «meterse con la IA» no es un objetivo, es una frase. Y una frase no se puede asignar, medir ni cerrar. Esta nota propone una forma de convertir esa frase en una hoja de ruta de una página, que se arma en una tarde y se revisa una vez por trimestre.",
      },
      {
        tipo: "subtitulo",
        texto: "En resumen",
      },
      {
        tipo: "parrafo",
        texto:
          "Una buena hoja de ruta de IA para una PyME no empieza por las herramientas. Empieza por **tres resultados de negocio** que querés mover en 2027, baja a **una tarea concreta por trimestre**, le pone **un responsable con nombre y apellido** y define **cómo se va a saber si funcionó**. Todo lo demás —qué plan contratar, qué modelo usar— se decide después y se puede cambiar sin romper nada.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Por qué la mayoría de los planes de IA no llegan a marzo?",
      },
      {
        tipo: "parrafo",
        texto:
          "Una encuesta nacional sobre adopción de IA en PyMEs industriales y de software, hecha por el CEPE de la Universidad Torcuato Di Tella y Fundar con relevamiento de la Fundación Observatorio PyME, da tres pistas. Entre las empresas que ya usan IA, el **57,4 % no mide si le sirve**, apenas el **7,5 % tiene un presupuesto específico** y sólo el **3,3 % tiene una política escrita**, según el [resumen de Grupo PIA](https://www.grupopia.com/encuesta-ia-pymes-argentinas-2026).",
      },
      {
        tipo: "dato",
        valor: "57,4 %",
        texto: "de las PyMEs argentinas que usan IA no mide si le sirve. Sin medición, no hay forma de saber qué seguir haciendo en 2027.",
      },
      {
        tipo: "parrafo",
        texto:
          "Las tres cosas tienen la misma raíz: la IA entró a la empresa por el lado de las personas —alguien empezó a usar ChatGPT— y no por el lado del negocio. Entonces nadie la planifica, nadie la presupuesta y nadie la mide. La hoja de ruta sirve justamente para dar vuelta ese orden.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: ¿qué tres resultados querés mover en 2027?",
      },
      {
        tipo: "parrafo",
        texto:
          "No pienses en IA todavía. Pensá en el negocio. ¿Dónde se te va el tiempo, dónde se cometen errores que cuestan plata, dónde perdés ventas por tardar? Elegí tres, y escribilos como resultado, no como actividad.",
      },
      {
        tipo: "tabla",
        titulo: "Actividad o resultado",
        columnas: ["Así no", "Así sí"],
        filas: [
          ["Usar IA en ventas", "Responder presupuestos en el día, no en tres días"],
          ["Automatizar administración", "Cerrar el mes en cinco días hábiles en lugar de doce"],
          ["Capacitar al equipo en IA", "Que la atención al cliente resuelva sin escalar el 70 % de las consultas"],
          ["Implementar un agente", "Bajar a la mitad los errores de carga de pedidos"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si te cuesta elegir, mirá dónde se acumula trabajo a fin de mes, qué tarea depende de una sola persona y qué reclamos de clientes se repiten. Ahí suele estar.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: una tarea por trimestre, no cinco a la vez",
      },
      {
        tipo: "parrafo",
        texto:
          "Para cada resultado, buscá la tarea concreta que más lo frena. «Responder presupuestos en el día» se frena, por ejemplo, en que armar cada presupuesto lleva una hora de buscar precios y copiar textos. Esa es la tarea. Y una por trimestre: cuando se abren cinco frentes a la vez, ninguno cierra. Lo expliqué en detalle en [esta nota sobre iniciativas que nunca cierran](/blog/limite-de-iniciativas-de-ia-en-curso).",
      },
      {
        tipo: "tabla",
        titulo: "Un ejemplo de hoja de ruta 2027 para una distribuidora",
        columnas: ["Trimestre", "Tarea", "Responsable", "Cómo sabemos que funcionó"],
        filas: [
          ["Enero-marzo", "Armado de presupuestos con plantilla e IA", "Jefa comercial", "Tiempo medio por presupuesto, de 60 a 15 minutos"],
          ["Abril-junio", "Carga de pedidos que llegan por mail y WhatsApp", "Encargado de depósito", "Errores de carga por mes, a la mitad"],
          ["Julio-septiembre", "Conciliación de cobranzas", "Administración", "Días para cerrar el mes, de 12 a 6"],
          ["Octubre-diciembre", "Repaso, ajuste y hoja de ruta 2028", "Dirección", "Qué se sostiene sin ayuda externa"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: un responsable que no sea «el que sabe de IA»",
      },
      {
        tipo: "parrafo",
        texto:
          "El error más común es poner como responsable a la persona más entusiasta con la tecnología. Funciona tres meses y después esa persona se cansa, se va o la absorbe otra urgencia. El responsable tiene que ser **el dueño de la tarea**: la jefa comercial para los presupuestos, el encargado de depósito para los pedidos. Si la tarea mejora, es mérito de su área; si no mejora, es su área la que tiene que decir por qué. Lo desarrollé en [esta nota sobre no depender de una persona](/blog/adopcion-de-ia-sin-depender-de-una-persona).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: decidir cómo se mide antes de empezar",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de tocar nada, medí cómo está hoy: cuánto tarda, cuántos errores hay, cuántos reclamos. Con dos semanas de registro alcanza. Sin ese punto de partida, en junio vas a tener una sensación («parece que anda mejor») y no un número. En [esta guía sobre cómo medir si la IA te sirve](/blog/como-medir-si-ia-sirve-pyme) hay ejemplos para tareas comunes.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: recién ahora, herramientas y presupuesto",
      },
      {
        tipo: "parrafo",
        texto:
          "Con las tareas elegidas, la pregunta de qué contratar se vuelve mucho más fácil. Muchas veces alcanza con lo que ya pagás: si tu empresa usa Google Workspace o Microsoft 365, ya tiene IA adentro. Otras veces hace falta un plan de empresa de ChatGPT, Claude o Gemini, o un desarrollo a medida. Reservá presupuesto para tres cosas: licencias, horas de tu equipo —que es el costo que nadie anota— y, si hace falta, ayuda externa. En [esta nota sobre cuánto cuesta implementar IA](/blog/cuanto-cuesta-implementar-ia-pyme-2026) están los números.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Y qué hacemos con las novedades que salgan en el año?",
      },
      {
        tipo: "parrafo",
        texto:
          "Van a salir muchas. Solamente en noviembre de 2026 salieron cuatro modelos nuevos. La regla que propongo es simple: una novedad entra a la hoja de ruta sólo si resuelve mejor una tarea que ya está en la lista. Si no, se anota y se mira en la revisión trimestral. Así el plan no cambia cada vez que sale un titular.",
      },
      {
        tipo: "cita",
        texto:
          "Una hoja de ruta de IA no es una lista de herramientas para probar. Es una lista de problemas del negocio, con nombre, fecha y número.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo de hoja de ruta completa",
      },
      {
        tipo: "parrafo",
        texto:
          "Así quedaría la hoja de ruta de una distribuidora de 25 personas, armada en una tarde con el dueño, la gerente comercial y el responsable de administración:",
      },
      {
        tipo: "lista",
        items: [
          "**Resultado 1:** responder todos los presupuestos en el día. Tarea del primer trimestre: borradores de presupuesto con IA a partir de la lista de precios. Responsable: gerente comercial.",
          "**Resultado 2:** cobrar en término. Tarea del segundo trimestre: recordatorios de cobranza preparados por IA y revisados por administración. Responsable: administración.",
          "**Resultado 3:** que nadie sea imprescindible. Tarea del tercer trimestre: procedimientos escritos de las diez tareas críticas. Responsable: dueño.",
          "**Cuarto trimestre:** revisar lo hecho y elegir lo que sigue.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Cada tarea se mide antes de empezar: cuánto tarda hoy un presupuesto, qué porcentaje se cobra en término, cuántas tareas dependen de una sola persona. Para hacer esa medición, mirá [cómo calcular cuánto tiempo ahorra una tarea con IA](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés armarla acompañado, el primer tramo del [Programa INTEGRA](/programa-integra) es justamente ordenar el punto de partida y elegir qué probar primero; podés conversarlo en una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo lleva armarla?** Una tarde con las personas que dirigen cada área: tres o cuatro horas alcanzan para definir los tres resultados, elegir una tarea por trimestre, nombrar responsables y acordar cómo se mide. Lo que lleva más tiempo no es escribirla, sino ponerse de acuerdo en cuáles son los tres resultados que de verdad importan para el negocio.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si en el primer trimestre no funciona?** Es información valiosa. Si la tarea no mejoró, se analiza por qué: la tarea no era la adecuada, faltaron datos ordenados, el equipo no tuvo tiempo o la herramienta no servía. Con eso se decide si se ajusta o se cambia. Cerrar algo con evidencia es parte del plan, no un fracaso.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta alguien que sepa de IA?** Para armar la hoja de ruta, no. Lo que hace falta es conocer el negocio y saber qué resultados importan. Para ejecutarla ayuda tener a alguien que conozca las herramientas, de adentro o de afuera, pero quien decide qué tarea mejorar es el negocio, no el técnico. Si no, se terminan eligiendo herramientas en lugar de problemas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es una hoja de ruta de IA para una PyME?** Es un plan de una página que dice qué resultados de negocio se quieren mejorar con IA en el año, qué tarea se trabaja en cada trimestre, quién es responsable de cada una y cómo se va a saber si funcionó. No es una lista de herramientas: las herramientas se eligen al final, en función de las tareas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto presupuesto hay que asignar?** Depende de las tareas elegidas, pero para una PyME el primer año suele alcanzar con licencias de una herramienta general para quienes la usan y algunas horas del equipo cada semana. Lo importante es que el monto esté asignado de antemano, para que cada gasto no se discuta desde cero y las pruebas no se frenen a mitad de camino.",
      },
      {
        tipo: "parrafo",
        texto:
          "Armar esta hoja de ruta con tu equipo es justamente el primer paso del [Programa INTEGRA](/programa-integra): elegimos juntos las tareas que mueven el negocio, medimos el punto de partida y acompañamos hasta que el cambio se sostiene sin nosotros. Si querés arrancar 2027 con un plan concreto, el primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Grupo PIA — Encuesta de IA en pymes argentinas 2026 (resumen de la encuesta CEPE-UTDT, Fundar y Fundación Observatorio PyME)", url: "https://www.grupopia.com/encuesta-ia-pymes-argentinas-2026" },
        ],
      },
    ],
  },

  /* =================================================================
     N18 — COPILOT SIN MICROSOFT 365
     ================================================================= */
  {
    slug: "copilot-sin-microsoft-365-conviene-pyme",
    titulo: "Copilot sin Microsoft 365: qué cambia desde el 1 de diciembre y cuándo le conviene a una PyME",
    tituloSeo: "Copilot sin Microsoft 365: ¿le conviene a tu PyME?",
    categoria: "Herramientas",
    fecha: "2026-11-30",
    fechaLabel: "30 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Desde el 1 de diciembre Microsoft vende Copilot sin exigir un plan de Microsoft 365. Qué se puede comprar, cuánto sale según lo publicado, qué promociones vencen el 31 de diciembre y las preguntas que conviene hacerle al proveedor antes de pagar.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si tu empresa usa Excel y Outlook y te preguntás si conviene sumar Copilot.",
    claves: [
      "**Qué cambió el 1 de diciembre:** Microsoft vende Copilot sin exigir un plan de Microsoft 365.",
      "**Opciones publicadas:** Copilot Business agregado a Microsoft 365, Copilot solo de 1 a 300 usuarios y una prueba gratis de 30 días.",
      "**Cuándo conviene mirarlo:** si el equipo trabaja con Excel y Outlook y no paga otra herramienta de IA.",
      "**Cinco preguntas para el partner** antes de pagar: precio en pesos, mínimo de usuarios, qué incluye, permanencia y cómo se da de baja.",
    ],
    img: "/images/blog/copilot-sin-microsoft-365-conviene-pyme.jpg",
    imgLabel: "/images/blog/copilot-sin-microsoft-365-conviene-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Hasta ahora, para tener Copilot en una empresa había que tener primero Microsoft 365: era un agregado, no un producto que se pudiera comprar solo. Para muchas PyMEs argentinas eso era una barrera, porque usan Excel y Outlook con licencias sueltas, o directamente trabajan con Gmail y tienen Office instalado en dos computadoras.",
      },
      {
        tipo: "parrafo",
        texto:
          "Desde el 1 de diciembre de 2026 eso cambia. Microsoft avisó a sus partners que [las versiones de Microsoft 365 Copilot sin requisito de suscripción base estarán disponibles el 1 de diciembre](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october), y [GeekWire](https://www.geekwire.com/2026/copilot-without-m365-and-more-news-you-didnt-hear-but-maybe-should-have-at-microsoft-ignite/) lo confirmó durante Ignite, la conferencia de Microsoft de noviembre.",
      },
      {
        tipo: "subtitulo",
        texto: "En resumen",
      },
      {
        tipo: "parrafo",
        texto:
          "Copilot pasa a ser un producto que se compra solo. Según GeekWire, el precio de lista para pequeñas empresas es de **US$ 21 por usuario por mes** antes de descuentos, el mismo que hoy figura en la página de Microsoft para el agregado Copilot Business. Hay promociones que **vencen el 31 de diciembre** y se compran a través de partners. Microsoft no publicó precios ni disponibilidad para Argentina: eso hay que preguntarlo.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué es exactamente lo que se puede comprar?",
      },
      {
        tipo: "parrafo",
        texto:
          "Copilot es el asistente de IA de Microsoft. En la versión de empresa trabaja con tus correos, documentos, reuniones y planillas, y desde Ignite incluye Office dentro de Copilot: [Word, Excel y PowerPoint en la misma pantalla del chat](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/), ya disponible para todos los que tengan la licencia. También presentó «Home», donde se juntan el chat y Cowork, la función que hace tareas de varios pasos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo nuevo no es el producto sino cómo se vende: ya no hace falta tener un plan de Microsoft 365 Business Basic, Standard o Premium para contratarlo. Los planes Business de Microsoft están pensados para empresas de hasta 300 usuarios.",
      },
      {
        tipo: "tabla",
        titulo: "Lo que está publicado (precios de lista en dólares, por usuario)",
        columnas: ["Oferta", "Precio o condición", "Hasta cuándo"],
        filas: [
          ["Copilot Business, agregado a Microsoft 365", "US$ 21 por mes con pago anual (promoción a US$ 18); US$ 25,20 con pago mensual", "Promoción hasta el 31/12/2026"],
          ["Copilot sin Microsoft 365", "US$ 21 por mes antes de descuentos, según GeekWire", "Desde el 1/12/2026"],
          ["Microsoft 365 Business Basic + Copilot Business", "25 % de descuento, vía partner", "Hasta el 31/12/2026"],
          ["Copilot Business solo, de 1 a 300 usuarios", "15 % de descuento en suscripción anual, vía partner", "Hasta el 31/12/2026"],
          ["Prueba gratis de 30 días («Copilot in 30»)", "Vía partner, para clientes existentes", "Hasta el 31/3/2027"],
        ],
        fuente:
          "página de precios de Microsoft para Estados Unidos, avisos de Microsoft Partner Center de octubre y noviembre de 2026 y GeekWire. Estado al 30/11/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Le conviene a una PyME argentina?",
      },
      {
        tipo: "parrafo",
        texto:
          "Depende de dónde vive el trabajo de tu equipo. Mi criterio, que es eso, un criterio y no una recomendación de Microsoft, es este:",
      },
      {
        tipo: "lista",
        items: [
          "**Conviene mirarlo** si tu equipo pasa el día en Excel, Word y Outlook, y lo que más tiempo le come son planillas, informes y correos. Ahí Copilot trabaja sobre los archivos que ya existen, sin copiar y pegar.",
          "**Conviene menos** si tu empresa trabaja en Gmail y Google Drive. En ese caso, Gemini ya está dentro de Google Workspace y sumar Copilot es pagar dos veces por lo mismo.",
          "**No conviene todavía** si no tenés elegida la tarea que querés mejorar. Pagar 21 dólares por persona para que «prueben» es la forma más rápida de terminar [pagando suscripciones que nadie usa](/blog/auditar-suscripciones-de-ia-pyme).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que hay que leer en la letra chica",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay tres cosas que conviene saber antes de firmar. Primero, **el cobro por uso**: según Partner Center, Microsoft postergó para enero a marzo de 2027 un esquema de cobro por consumo, y funciones como Cowork y Autopilot se cobran por uso aparte de la licencia. Es decir, la licencia no siempre cubre todo. Segundo, **las promociones se compran por partners** —los revendedores autorizados de Microsoft—, no en la web. Tercero, **los precios publicados son para Estados Unidos**: el precio final en Argentina, con impuestos y en la moneda de facturación, sólo te lo da un partner local.",
      },
      {
        tipo: "subtitulo",
        texto: "Cinco preguntas para hacerle al partner",
      },
      {
        tipo: "lista",
        items: [
          "¿Cuál es el precio final por usuario en Argentina, con impuestos, y en qué moneda se factura?",
          "¿Qué funciones incluye la licencia y cuáles se cobran por uso aparte?",
          "¿Puedo empezar con la prueba de 30 días para cinco personas antes de comprar para todos?",
          "¿La suscripción anual se puede reducir si algunas personas no la usan?",
          "¿Quién configura los permisos para que Copilot no vea carpetas que no debería ver?",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La última pregunta es la más importante y la que menos se hace. Copilot ve todo lo que el usuario puede ver. Si en tu empresa las carpetas compartidas son un desorden y cualquiera puede abrir la planilla de sueldos, Copilot también la va a encontrar. Ordenar los permisos antes es parte de la implementación, no un detalle técnico.",
      },
      {
        tipo: "cita",
        texto:
          "Que Copilot se pueda comprar solo no cambia la pregunta de fondo: qué tarea de tu equipo va a mejorar y cómo te vas a dar cuenta.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probarlo en 30 días sin perder tiempo",
      },
      {
        tipo: "parrafo",
        texto: "La prueba gratis sirve si se usa con un plan. Proponemos este:",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** dos o tres personas, dos tareas concretas. Por ejemplo, resumen de correos largos en Outlook y análisis de una planilla de ventas en Excel.",
          "**Semanas 2 y 3:** usarlo todos los días en esas tareas y anotar cuánto tiempo lleva cada una con y sin Copilot.",
          "**Semana 4:** comparar con la herramienta que ya usan, si usan alguna, y decidir con números antes de que termine la prueba.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Con esta planilla de ventas del último trimestre, decime qué tres productos crecieron más, cuáles cayeron y en qué clientes. Mostrá los números de cada conclusión y marcá si algún dato parece incompleto.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para comparar con otras opciones con el mismo criterio, usá la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia). Y si tu empresa trabaja con Google, el equivalente es [Workspace con Gemini](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes).",
      },
      {
        tipo: "subtitulo",
        texto: "Tres situaciones típicas y qué recomendamos",
      },
      {
        tipo: "lista",
        items: [
          "**Una empresa de diez personas que usa Excel y Outlook con licencias sueltas y no paga ninguna IA.** Conviene mirarlo: la prueba de 30 días con dos personas y dos tareas concretas dice rápido si vale la pena.",
          "**Una empresa que ya usa Google Workspace.** Conviene menos: Gemini ya viene en su plan y cambiar de plataforma sólo por la IA rara vez se justifica.",
          "**Una empresa que ya paga ChatGPT o Claude y el equipo lo usa bien.** No conviene todavía, salvo que haya una tarea concreta dentro de Excel u Outlook que no se resuelva con lo que ya tienen.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "En los tres casos, la decisión se toma con una tarea y una medición, no con la lista de funciones. Si querés ordenar esa comparación, la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia) sirve para Copilot igual que para cualquier otra herramienta, y te obliga a mirar el costo total en pesos, qué pasa con tus datos y cómo te vas si no funciona.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un detalle que suele olvidarse: si la prueba gratuita termina y nadie la dio de baja, empieza a cobrarse. Anotá la fecha de fin en el calendario de quien paga, con una semana de aviso, y decidí antes de que llegue.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es lo mismo que el Copilot gratis de Windows?** No. El Copilot gratuito es un chat general, como cualquier asistente de IA. El Copilot de empresa trabaja con tus archivos, correos y reuniones de trabajo dentro de Outlook, Word, Excel y Teams, con la protección de datos de las cuentas de empresa. Para usar IA con información de la empresa, conviene el de empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo comprarlo para una sola persona?** Según lo publicado, la promoción vigente es para compras de 1 a 300 usuarios, así que se puede empezar chico, con una o dos personas que hagan las tareas donde más rinde. Conviene confirmar con el partner de Microsoft el mínimo para tu caso, el precio en pesos y si hay permanencia mínima antes de contratar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si ya pago ChatGPT o Claude?** Antes de sumar otra suscripción, mirá cuál usa de verdad tu equipo y para qué tareas. Copilot tiene sentido si las tareas pasan dentro de Outlook y Excel y el equipo prefiere no salir de ahí. Si ya resolvés bien esas tareas con otra herramienta, pagar dos rara vez se justifica. Comparamos opciones en otra nota del blog.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta Copilot para empresas sin Microsoft 365?** Microsoft publicó precios en dólares por usuario y por mes, con promociones que vencen el 31 de diciembre de 2026. El precio final en pesos depende del partner y de las condiciones de facturación. Antes de decidir, pedí una cotización por escrito con el precio en pesos, el plazo de la promoción y qué pasa después.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Copilot funciona bien en español?** Sí, Copilot trabaja en español dentro de Outlook, Word, Excel y Teams. Igual conviene probarlo con tus propios documentos y correos, porque los términos de tu rubro y los nombres de clientes y productos son donde más se equivocan todas las herramientas. La prueba gratis de 30 días sirve para comprobarlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Elegir la herramienta según las tareas reales de tu equipo, y no según la promoción del mes, es parte de lo que trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Microsoft Partner Center — October 2026 announcements (Copilot offers and name updates, 14 de octubre)", url: "https://learn.microsoft.com/en-us/partner-center/announcements/2026-october" },
          { label: "Microsoft Partner Center — November 2026 announcements", url: "https://learn.microsoft.com/en-us/partner-center/announcements/2026-november" },
          { label: "GeekWire — Copilot without M365, and more news you didn't hear at Microsoft Ignite (24 de noviembre de 2026)", url: "https://www.geekwire.com/2026/copilot-without-m365-and-more-news-you-didnt-hear-but-maybe-should-have-at-microsoft-ignite/" },
          { label: "Microsoft — Copilot at Microsoft Ignite (17 de noviembre de 2026)", url: "https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/" },
          { label: "Microsoft — Precios de Microsoft 365 Copilot Business (Estados Unidos)", url: "https://www.microsoft.com/en-us/copilot/pricing/business" },
        ],
      },
    ],
  },

  /* =================================================================
     N16 — QUÉ ES UN CONECTOR (MCP) Y POR QUÉ LE IMPORTA A UNA PYME
     ================================================================= */
  {
    slug: "conectores-ia-mcp-explicado-para-pymes",
    titulo: "Conectores de IA: qué son, por qué todos los lanzan y qué tiene que decidir tu empresa",
    tituloSeo: "Conectores de IA (MCP) explicados para PyMEs",
    categoria: "Herramientas",
    fecha: "2026-12-03",
    fechaLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Google, Meta, Mercado Libre y las herramientas de IA hablan de «servidores MCP». Qué es un conector dicho en criollo, qué cambió en noviembre con Google Workspace y las cuatro decisiones que una PyME tiene que tomar antes de conectar la IA a sus programas.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si escuchaste hablar de «MCP» o de conectar la IA a tus programas y querés entender qué decidir.",
    claves: [
      "**Qué es un conector:** el enchufe que deja que la IA lea o use un programa, como Gmail, Drive, el CRM o la tienda online.",
      "**Qué cambió en noviembre:** Google lanzó servidores MCP para Workspace, y Meta y Mercado Libre tienen los suyos.",
      "**Cuatro decisiones:** leer o también hacer, qué ve, quién aprueba y quién lo puede activar.",
      "**Por dónde empezar:** un conector, sólo lectura, una carpeta acotada y una tarea concreta.",
    ],
    img: "/images/blog/conectores-ia-mcp-explicado-para-pymes.jpg",
    imgLabel: "/images/blog/conectores-ia-mcp-explicado-para-pymes.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Si leés novedades de IA, en los últimos meses apareció una sigla en todos lados: MCP. Google lanzó «servidores MCP» para Workspace, Meta lanzó uno para WhatsApp Business, Mercado Libre recomienda usar el suyo. Suena técnico, y en parte lo es, pero la idea de fondo es simple y le importa a cualquier empresa que use IA.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué es un conector, dicho en criollo?",
      },
      {
        tipo: "parrafo",
        texto:
          "Una IA como ChatGPT, Claude o Gemini, sola, sólo sabe lo que le escribís. Un **conector** es un enchufe que le permite leer o hacer cosas en otro programa: buscar un correo en tu Gmail, leer una planilla de Drive, consultar un pedido en tu sistema. MCP (Model Context Protocol) es simplemente el formato estándar de ese enchufe, que hoy usan casi todas las herramientas. Por eso todos los lanzan: es la manera de que su programa «se enchufe» a cualquier IA.",
      },
      {
        tipo: "parrafo",
        texto:
          "La diferencia práctica es grande. Sin conector, alguien del equipo descarga la planilla, la sube al chat, copia la respuesta y la pega en otro lado. Con conector, la IA va a buscar el dato directamente. Ahorra tiempo, pero también le da a la IA acceso a cosas que antes no veía.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cambió en noviembre?",
      },
      {
        tipo: "parrafo",
        texto:
          "El 24 de noviembre Google dejó disponibles para todos sus clientes los [conectores oficiales de Workspace](https://workspaceupdates.googleblog.com/2026/11/) para Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat y Tareas. Con dos fechas que importan: desde el **1 de febrero de 2027** los agentes de IA que trabajen con Workspace tienen que usar estos conectores, y desde el **1 de abril de 2027** el uso muy intensivo se cobra (el uso estándar sigue sin costo). Además, el administrador puede controlar desde la consola qué agentes acceden, pedir confirmación humana y ver un registro de lo que hicieron.",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes, en septiembre, Meta había lanzado un conector para que una IA pueda configurar la cuenta de WhatsApp Business —números, plantillas de mensajes—, según [TechRadar](https://www.techradar.com/pro/you-can-now-let-ai-handle-the-setup-of-your-meta-whatsapp-business-chats). Y Anthropic lanzó en noviembre [Claude Data](https://claude.com/resources/articles/sheets-whiteboards-data), que responde preguntas sobre tus datos a través de un conector con tu CRM o tu base de datos.",
      },
      {
        tipo: "tabla",
        titulo: "Ejemplos de conectores que una PyME puede usar hoy",
        columnas: ["Programa", "Qué le permite a la IA", "Pregunta antes de activarlo"],
        filas: [
          ["Gmail y Calendar", "Buscar correos, resumir hilos, proponer reuniones", "¿Puede enviar correos o sólo redactar borradores?"],
          ["Drive y Sheets", "Leer documentos y planillas para responder", "¿Qué carpetas ve? ¿Las de toda la empresa?"],
          ["CRM", "Consultar clientes, oportunidades y ventas", "¿Puede modificar registros o sólo leer?"],
          ["Tienda online", "Ver pedidos, stock y productos", "¿Puede cambiar precios o publicar?"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuatro decisiones que tiene que tomar tu empresa",
      },
      {
        tipo: "parrafo",
        texto:
          "El conector lo pone el proveedor. Qué entra, quién lo usa y con qué permisos, lo decidís vos. Estas son las cuatro preguntas que haría antes de activar cualquiera:",
      },
      {
        tipo: "lista",
        items: [
          "**¿Leer o también hacer?** Arrancá siempre con permisos de sólo lectura. Que la IA pueda buscar un dato es muy distinto a que pueda enviar un correo o cambiar un precio.",
          "**¿Qué ve?** Un conector a Drive ve lo mismo que la persona que lo conectó. Si esa persona tiene acceso a todo, la IA también. Ordená los permisos primero.",
          "**¿Quién aprueba?** Para cualquier acción que salga de la empresa —un mail a un cliente, un mensaje, un pago—, que haya una persona que confirme antes.",
          "**¿Quién lo puede activar?** En los planes de empresa, el administrador decide qué conectores se habilitan. Si cada uno conecta lo que quiere desde su cuenta personal, nadie sabe qué tiene acceso a qué.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Por dónde empezaría?",
      },
      {
        tipo: "parrafo",
        texto:
          "Por un conector de sólo lectura a una sola fuente, para una tarea concreta. Por ejemplo: conectar el Drive de administración para que la IA responda preguntas sobre los procedimientos internos, o el calendario para que prepare el resumen de la semana. Dos semanas de uso alcanzan para ver si ahorra tiempo de verdad. Después se suma la siguiente. Lo que no haría nunca es conectar todo de una vez «para ver qué pasa».",
      },
      {
        tipo: "cita",
        texto:
          "Un conector convierte a la IA de alguien que opina en alguien que hace. Por eso la pregunta ya no es qué sabe, sino qué le dejás tocar.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: conectar Drive para responder consultas internas",
      },
      {
        tipo: "parrafo",
        texto:
          "Una empresa de servicios tiene sus procedimientos en una carpeta de Drive y el equipo pregunta lo mismo una y otra vez. Con un conector de sólo lectura a esa carpeta, la IA responde citando el documento. Los pasos:",
      },
      {
        tipo: "lista",
        items: [
          "**Ordená la carpeta:** sólo los documentos vigentes, sin duplicados.",
          "**Conectá sólo esa carpeta,** con permisos de lectura.",
          "**Probá con diez preguntas** cuya respuesta conocés.",
          "**Pedí que cite el documento** de donde sale cada respuesta.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Respondé sólo con la información de los documentos de la carpeta «Procedimientos». Indicá de qué documento sale cada dato. Si no está, decí «No figura en los procedimientos».",
      },
      {
        tipo: "subtitulo",
        texto: "Las preguntas que conviene hacerle a un proveedor",
      },
      {
        tipo: "lista",
        items: [
          "**¿El conector es oficial** de la empresa dueña del programa, o de un tercero?",
          "**¿Qué permisos pide** y se pueden limitar a sólo lectura?",
          "**¿Dónde quedan los datos** que pasan por el conector?",
          "**¿Cómo se desconecta** y qué pasa con lo que ya leyó?",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para entender cómo encaja con los agentes y la IA que usa la computadora, mirá [qué es un agente de IA](/blog/que-es-agente-ia-diferencia-chatbot) y [la IA que usa tu computadora](/blog/ia-que-usa-la-computadora-que-tareas-delegar). Y para usar documentos sin conectores, [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se ve una empresa con conectores bien ordenados",
      },
      {
        tipo: "parrafo",
        texto:
          "Después de unos meses, una PyME que ordenó sus conectores suele tener tres o cuatro activos, todos con una persona responsable y anotados en una lista: el correo de un área, una carpeta de procedimientos, la planilla de precios y, a veces, el CRM. Cada uno tiene permisos de sólo lectura salvo que una tarea concreta necesite escribir, y en ese caso la acción pasa siempre por la aprobación de una persona. La lista se revisa cada tres meses y, cuando alguien deja la empresa, sus conectores se desconectan el mismo día.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo contrario también se ve seguido: conectores activados por cada persona desde su cuenta, sin que nadie sepa cuántos hay ni qué pueden ver. Ordenarlo lleva una tarde y evita la mayor parte de los riesgos. Si tu empresa trabaja con Google, mirá además qué permite el administrador en [Workspace Studio](/blog/google-workspace-studio-automatizar-sin-programar), que usa la misma lógica de permisos.",
      },
      {
        tipo: "cita",
        texto:
          "Un conector que nadie sabe que existe es una puerta abierta que nadie vigila.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué conectores vienen ya listos y cuáles hay que armar",
      },
      {
        tipo: "parrafo",
        texto:
          "Las herramientas de IA más usadas traen conectores listos para los programas más comunes: Gmail, Google Drive, Calendar, Outlook, OneDrive y, cada vez más, CRM y tiendas online conocidas. Se activan desde la configuración en pocos minutos y, en los planes de empresa, el administrador decide cuáles se permiten. Para un sistema de gestión propio o poco conocido, en cambio, normalmente hay que armar el conector o pedírselo al proveedor del sistema. Antes de encargar uno a medida, conviene preguntar si una exportación periódica a planilla resuelve la tarea: muchas veces alcanza y evita mantener una conexión técnica.",
      },
      {
        tipo: "parrafo",
        texto:
          "La exportación es menos elegante, pero más fácil de controlar y de mantener.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito un programador para usar conectores?** Para los conectores que ya vienen en ChatGPT, Claude o Gemini, como Gmail, Drive o Calendar, no: se activan desde la configuración en pocos minutos. Para conectar un sistema propio, como un sistema de gestión hecho a medida, sí suele hacer falta ayuda técnica, porque hay que armar el conector o configurarlo con cuidado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Un conector es lo mismo que un agente?** No. El conector es el enchufe: permite que la IA lea o use un programa. El agente es la IA que usa ese enchufe para hacer una tarea de varios pasos, como buscar un dato en el CRM, armar un correo y dejarlo listo. Un agente puede usar varios conectores; un conector solo no hace nada.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro?** Tan seguro como los permisos que le des. Con sólo lectura, una carpeta o un programa acotado y aprobación humana para cualquier acción que salga de la empresa, el riesgo es bajo. Lo riesgoso es conectar todo con permisos amplios desde cuentas personales, porque nadie sabe qué tiene acceso a qué.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es MCP?** Es un estándar abierto para conectar herramientas de IA con programas y datos, una especie de enchufe común. Gracias a él, un mismo conector puede funcionar con varias herramientas de IA. Por eso Google, Meta, Mercado Libre y otras empresas lanzan «servidores MCP»: así cualquier IA compatible puede trabajar con sus servicios.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué conector conviene activar primero?** Uno de sólo lectura a la fuente de información que más se consulta: una carpeta de Drive con procedimientos, el correo de un área o la planilla de precios. Lo ideal es que resuelva una tarea concreta, como responder preguntas internas, y que se pueda probar con diez casos de respuesta conocida antes de sumar más.",
      },
      {
        tipo: "parrafo",
        texto:
          "Decidir qué se conecta, con qué permisos y para qué tarea es parte de lo que trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Google Workspace Updates — noviembre de 2026 (MCP servers, CLI, usage tiers and admin policies, 24 de noviembre)", url: "https://workspaceupdates.googleblog.com/2026/11/" },
          { label: "Google for Developers — Configure Workspace MCP servers", url: "https://developers.google.com/workspace/guides/configure-mcp-servers" },
          { label: "TechRadar — You can now let AI handle the setup of your Meta WhatsApp Business chats", url: "https://www.techradar.com/pro/you-can-now-let-ai-handle-the-setup-of-your-meta-whatsapp-business-chats" },
          { label: "Claude — Sheets, Whiteboards y Claude Data (10 de noviembre de 2026)", url: "https://claude.com/resources/articles/sheets-whiteboards-data" },
        ],
      },
    ],
  },
];
