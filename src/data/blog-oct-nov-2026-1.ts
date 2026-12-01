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
    fecha: "2026-11-30",
    fechaLabel: "30 de noviembre de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Tu negocio puede tener perfil dentro de ChatGPT, Copilot se vende sin Microsoft 365, Claude entra a las reuniones, Google cambia los Gems por skills y ARCA rechaza facturas sin un dato del cliente. Dos meses filtrados por una sola pregunta: qué cambia para tu empresa.",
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
          ["1 de diciembre", "ARCA exige la condición frente al IVA del cliente en la factura electrónica"],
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
        texto: "En Argentina: facturación, CyberMonday y estafas",
      },
      {
        tipo: "parrafo",
        texto:
          "Desde el 1 de diciembre ARCA puede rechazar la autorización de una factura emitida desde un sistema si no informa la condición frente al IVA del cliente, según [iProfesional](https://www.iprofesional.com/impuestos/464294-arca-cambia-las-facturas-electronicas-y-hay-plazo-hasta-noviembre-para-evitar-rechazos). El CyberMonday del 2 al 4 de noviembre tuvo por primera vez un asistente de IA en el sitio oficial. Y crecieron las estafas con voces clonadas por WhatsApp, que ya apuntan a empresas y no sólo a familias.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Qué cambia para tu empresa.** Lo de ARCA es urgente si facturás con un sistema: [acá está qué revisar](/blog/arca-condicion-iva-factura-electronica-diciembre-2026). Lo de las estafas también: un protocolo de dos reglas para transferencias cuesta cero y evita el peor día del año. Lo armé en [esta nota](/blog/estafas-voz-clonada-empresas-protocolo-transferencias).",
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
          { label: "iProfesional — ARCA cambia las facturas electrónicas y hay plazo hasta noviembre", url: "https://www.iprofesional.com/impuestos/464294-arca-cambia-las-facturas-electronicas-y-hay-plazo-hasta-noviembre-para-evitar-rechazos" },
          { label: "El Cronista — Factura de crédito electrónica para Pymes, con nuevo plazo (30 de octubre de 2026)", url: "https://www.cronista.com/economia-politica/factura-de-credito-electronica-para-pymes-con-nuevo-plazo-que-deben-hacer-las-empresas-para-cumplir-con-arca/" },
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
    fecha: "2026-11-29",
    fechaLabel: "29 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Diciembre es el mes en que se arma el presupuesto y se promete «este año sí hacemos algo con IA». Una forma de planificar 2027 en una tarde: tres resultados de negocio, una tarea por trimestre, quién la sostiene y cómo se sabe si funcionó.",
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo lleva armarla?** Una tarde con las personas que dirigen cada área. Lo que lleva más tiempo no es escribirla sino ponerse de acuerdo en los tres resultados.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si en el primer trimestre no funciona?** Es información valiosa. Si la tarea no mejoró, se analiza por qué y se decide si se ajusta o se cambia. Cerrar algo con evidencia es parte del plan, no un fracaso.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta alguien que sepa de IA?** Para armar la hoja de ruta, no. Para ejecutarla ayuda tener a alguien que conozca las herramientas, pero el que decide qué tarea mejorar es el negocio, no el técnico.",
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
    fecha: "2026-11-28",
    fechaLabel: "28 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Desde el 1 de diciembre Microsoft vende Copilot sin exigir un plan de Microsoft 365. Qué se puede comprar, cuánto sale según lo publicado, qué promociones vencen el 31 de diciembre y las preguntas que conviene hacerle al proveedor antes de pagar.",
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
          "Fuentes: página de precios de Microsoft para Estados Unidos, avisos de Microsoft Partner Center de octubre y noviembre de 2026 y GeekWire. Estado al 30/11/2026.",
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es lo mismo que el Copilot gratis de Windows?** No. El gratuito es un chat general. El de empresa trabaja con tus archivos y correos de trabajo, con protección de datos de empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo comprarlo para una sola persona?** La promoción del 15 % es para compras de 1 a 300 usuarios, así que se puede empezar chico. Confirmá con el partner el mínimo para tu caso.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si ya pago ChatGPT o Claude?** Antes de sumar otra suscripción, mirá cuál usa de verdad tu equipo y para qué. Comparé las opciones en [esta nota sobre ChatGPT, Gemini o Claude](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre).",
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
     N17 — ARCA: CONDICIÓN FRENTE AL IVA EN LA FACTURA ELECTRÓNICA
     ================================================================= */
  {
    slug: "arca-condicion-iva-factura-electronica-diciembre-2026",
    titulo: "ARCA rechaza facturas sin la condición de IVA del cliente: qué revisar en tu sistema y en tu base de clientes",
    tituloSeo: "ARCA: la condición de IVA del cliente, obligatoria",
    categoria: "Administración",
    fecha: "2026-11-27",
    fechaLabel: "27 de noviembre de 2026",
    lectura: "6 min de lectura",
    resumen:
      "Desde el 1 de diciembre de 2026, si tu sistema de facturación no informa la condición frente al IVA del cliente, ARCA puede rechazar el pedido de CAE. Qué cambia, a quién afecta, cómo usar IA para revisar tu base de clientes sin exponer datos y la prórroga de la factura de crédito MiPyME.",
    img: "/images/blog/arca-condicion-iva-factura-electronica-diciembre-2026.jpg",
    imgLabel: "/images/blog/arca-condicion-iva-factura-electronica-diciembre-2026.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Este no es un artículo sobre IA, o no del todo. Es sobre algo que puede frenar la facturación de tu empresa en plena temporada alta, y que tiene una lección que sirve para cualquier proyecto de automatización: **antes de automatizar, los datos tienen que estar en orden**.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cambia el 1 de diciembre?",
      },
      {
        tipo: "parrafo",
        texto:
          "Según [iProfesional](https://www.iprofesional.com/impuestos/464294-arca-cambia-las-facturas-electronicas-y-hay-plazo-hasta-noviembre-para-evitar-rechazos), ARCA fijó el 30 de noviembre de 2026 como fecha límite para adecuar los sistemas de facturación. Desde el 1 de diciembre, cuando un sistema pide la autorización de una factura (el CAE) por Web Service, tiene que informar la **condición frente al IVA del cliente**: responsable inscripto, monotributista, consumidor final, exento. Si ese dato falta o va mal, ARCA puede rechazar la solicitud. La nota cita como norma la Resolución General 5616/2024.",
      },
      {
        tipo: "dato",
        valor: "1/12",
        texto: "desde esa fecha, una factura pedida por sistema sin la condición de IVA del cliente puede ser rechazada.",
      },
      {
        tipo: "subtitulo",
        texto: "¿A quién le afecta?",
      },
      {
        tipo: "parrafo",
        texto:
          "A las empresas que facturan con un sistema conectado a ARCA: un programa de gestión, un sistema propio, una tienda online o una plataforma que emite la factura automáticamente. Es decir, justo a las que ya automatizaron. Si facturás a mano desde la web de ARCA, la nota no habla de tu caso; confirmalo con tu contador.",
      },
      {
        tipo: "parrafo",
        texto:
          "El cambio tiene dos partes. Una es del proveedor de software, que tiene que agregar el campo. La otra es tuya: **el dato tiene que existir en tu base de clientes**. Un sistema actualizado no sirve si la mitad de las fichas de clientes no tiene cargada la condición de IVA.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene hacer ya",
      },
      {
        tipo: "lista",
        items: [
          "**Preguntarle a tu proveedor de software** si la versión que usás ya envía la condición frente al IVA del receptor, y desde cuándo.",
          "**Exportar la lista de clientes** y ver cuántos no tienen la condición cargada o la tienen mal (por ejemplo, un CUIT de empresa marcado como consumidor final).",
          "**Corregir primero a los que más compran.** Si tenés 2.000 clientes, empezá por los 100 que facturás todos los meses.",
          "**Hacer una factura de prueba** apenas el sistema esté actualizado, antes de la primera venta grande de diciembre.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Dónde entra la IA en todo esto?",
      },
      {
        tipo: "parrafo",
        texto:
          "En la parte más tediosa: revisar la base de clientes. Con una planilla exportada, una IA puede detectar en minutos fichas incompletas, CUIT con formato raro, nombres duplicados escritos de dos maneras o condiciones que no cierran con el tipo de cliente. No decide por vos: te arma la lista de lo que hay que mirar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Pero ojo con dónde la subís. Una lista con CUIT, razones sociales y datos fiscales de tus clientes **no va a una cuenta gratuita ni personal**. Usá un plan de empresa, o quitá antes las columnas que no hacen falta para la revisión. Expliqué el criterio en [esta nota sobre subir datos de la empresa a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt).",
      },
      {
        tipo: "parrafo",
        texto:
          "Un pedido que funciona bien, con una planilla sin datos de contacto: «Revisá esta lista de clientes. Marcá las filas donde falta la condición frente al IVA, donde el CUIT no tiene 11 dígitos y donde el mismo CUIT aparece con dos nombres distintos. No corrijas nada: devolveme sólo la lista de filas a revisar y el motivo».",
      },
      {
        tipo: "subtitulo",
        texto: "La otra novedad: más plazo para la factura de crédito MiPyME",
      },
      {
        tipo: "parrafo",
        texto:
          "Según [El Cronista](https://www.cronista.com/economia-politica/factura-de-credito-electronica-para-pymes-con-nuevo-plazo-que-deben-hacer-las-empresas-para-cumplir-con-arca/), la Resolución 424/2026 prorrogó hasta octubre de 2027 el plazo excepcional de **21 días corridos** para aceptar, cancelar o rechazar una factura de crédito electrónica MiPyME. Rige desde el 1 de noviembre. Si en ese plazo no hacés nada, la factura queda aceptada tácitamente. Los plazos de la ley son más cortos (15 días para aceptar o cancelar y 10 para rechazar), así que es un alivio, pero el olvido sigue costando caro.",
      },
      {
        tipo: "parrafo",
        texto:
          "Es otro buen lugar para una automatización simple: un aviso semanal con las facturas de crédito recibidas y cuántos días les quedan. No hace falta IA para eso; hace falta que alguien lo arme una vez.",
      },
      {
        tipo: "cita",
        texto:
          "Automatizar sobre datos desordenados no ahorra trabajo: lo multiplica. El cambio de ARCA es un buen recordatorio de por dónde se empieza.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si me rechazan una factura?** No se emite: el sistema no obtiene el CAE. Hay que corregir el dato y volver a pedirla. El problema es el tiempo perdido y el cliente esperando.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede consultar la condición de IVA de mis clientes en ARCA?** No conviene usarla para eso. El dato oficial está en la constancia de inscripción de cada CUIT; la IA sirve para encontrar qué fichas revisar, no para reemplazar la consulta.",
      },
      {
        tipo: "parrafo",
        texto:
          "Ordenar la información antes de automatizar es de lo primero que hacemos en el [Programa INTEGRA](/programa-integra), porque es lo que define si una automatización ahorra tiempo o genera problemas nuevos. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "iProfesional — ARCA cambia las facturas electrónicas y hay plazo hasta noviembre para evitar rechazos", url: "https://www.iprofesional.com/impuestos/464294-arca-cambia-las-facturas-electronicas-y-hay-plazo-hasta-noviembre-para-evitar-rechazos" },
          { label: "El Cronista — Factura de crédito electrónica para Pymes, con nuevo plazo (30 de octubre de 2026)", url: "https://www.cronista.com/economia-politica/factura-de-credito-electronica-para-pymes-con-nuevo-plazo-que-deben-hacer-las-empresas-para-cumplir-con-arca/" },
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
    fecha: "2026-11-25",
    fechaLabel: "25 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Google, Meta, Mercado Libre y las herramientas de IA hablan de «servidores MCP». Qué es un conector dicho en criollo, qué cambió en noviembre con Google Workspace y las cuatro decisiones que una PyME tiene que tomar antes de conectar la IA a sus programas.",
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito un programador para usar conectores?** Para los que ya vienen en ChatGPT, Claude o Gemini, no: se activan desde la configuración. Para conectar un sistema propio, sí suele hacer falta ayuda técnica.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Un conector es lo mismo que un agente?** No. El conector es el enchufe; el agente es la IA que lo usa para hacer una tarea de varios pasos. Lo expliqué en [esta nota sobre qué es un agente de IA](/blog/que-es-agente-ia-diferencia-chatbot).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro?** Tan seguro como los permisos que le des. Con sólo lectura, una carpeta acotada y aprobación humana para lo que sale afuera, el riesgo es bajo.",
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
