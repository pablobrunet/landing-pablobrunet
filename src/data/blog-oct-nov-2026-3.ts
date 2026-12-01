/* =====================================================================
   BLOG — TANDA OCTUBRE-NOVIEMBRE 2026 (parte 3 de 4)
   ===================================================================== */
import type { Post } from "./blog";

export const blogOctNov3: Post[] = [
  /* =================================================================
     N10 — CHATGPT PARA VENTAS Y CONTABILIDAD
     ================================================================= */
  {
    slug: "chatgpt-plugins-ventas-contabilidad-pyme",
    titulo: "ChatGPT para ventas y contabilidad: qué hacen los plugins nuevos y qué revisar antes de activarlos",
    tituloSeo: "ChatGPT para ventas y contabilidad: los plugins nuevos",
    categoria: "Herramientas",
    fecha: "2026-11-18",
    fechaLabel: "18 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "OpenAI lanzó en dos días un plugin de ventas con más de 30 conexiones a CRM y herramientas comerciales, y otro de contabilidad que concilia movimientos y arma asientos. Qué hace cada uno, quién puede usarlos y por qué en una PyME argentina conviene empezar por la tarea y no por el plugin.",
    img: "/images/blog/chatgpt-plugins-ventas-contabilidad-pyme.jpg",
    imgLabel: "/images/blog/chatgpt-plugins-ventas-contabilidad-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Durante mucho tiempo, ChatGPT fue el mismo producto para todos: un chat. En noviembre OpenAI empezó a armar versiones para áreas específicas de la empresa. El 17 presentó [ChatGPT for Sales](https://openai.com/index/introducing-chatgpt-for-sales/) y el 18 sumó un plugin de contabilidad, según sus [notas de versión](https://help.openai.com/en/articles/6825453-chatgpt-release-notes). Son dos de las áreas donde las PyMEs pierden más tiempo, así que vale la pena mirarlos con calma.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué es un plugin, en este caso?",
      },
      {
        tipo: "parrafo",
        texto:
          "Es un paquete que se instala dentro de ChatGPT y trae dos cosas: **flujos de trabajo armados** para un área (por ejemplo, preparar una reunión con un cliente) y **conexiones** con los programas que usa esa área. En los planes Business y Enterprise, el administrador decide si se habilita.",
      },
      {
        tipo: "subtitulo",
        texto: "ChatGPT for Sales: qué hace",
      },
      {
        tipo: "parrafo",
        texto:
          "Según OpenAI, el plugin de ventas trae flujos pensados para vendedores —investigar a un cliente antes de una reunión, preparar una propuesta, actualizar el CRM después de una llamada— y más de 30 conexiones con herramientas de socios como Salesforce, HubSpot, Apollo, Gong y Docusign. La disponibilidad «varía según plan, región y configuración del espacio de trabajo», y no hay precio publicado aparte.",
      },
      {
        tipo: "subtitulo",
        texto: "El plugin de contabilidad: qué hace",
      },
      {
        tipo: "parrafo",
        texto:
          "Concilia transacciones, arma asientos a partir de facturas y prepara reportes de cierre de mes, usando los registros y plantillas que le des. Se instala desde la **app de escritorio** de ChatGPT, en Mac o Windows, y necesita tener configurado el uso de computadora: trabaja sobre la pantalla, como lo haría una persona. En los planes Enterprise lo tiene que aprobar el administrador.",
      },
      {
        tipo: "tabla",
        titulo: "Los dos plugins, lado a lado",
        columnas: ["", "Ventas", "Contabilidad"],
        filas: [
          ["Fecha", "17 de noviembre de 2026", "18 de noviembre de 2026"],
          ["Qué hace", "Investiga clientes, prepara propuestas, actualiza el CRM", "Concilia, arma asientos, prepara el cierre de mes"],
          ["Cómo trabaja", "Conexiones con más de 30 herramientas", "App de escritorio con uso de computadora"],
          ["Quién lo habilita", "El administrador, en Business y Enterprise", "El administrador, en Enterprise"],
          ["Precio aparte", "No publicado", "No publicado"],
        ],
        fuente: "Fuentes: OpenAI, Introducing ChatGPT for Sales y ChatGPT Release Notes. Estado al 30/11/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que hay que mirar antes de entusiasmarse",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas de las conexiones son con programas que en Argentina usan pocas PyMEs. Si tu equipo comercial trabaja con una planilla de Google y WhatsApp, los 30 conectores de ventas no te sirven de mucho. Y en contabilidad, el plugin no conoce las particularidades argentinas —retenciones, percepciones, el plan de cuentas de tu contador— salvo que se las expliques con plantillas y ejemplos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Eso no los hace inútiles. Lo que significa es que la pregunta correcta no es «¿activo el plugin?» sino «¿qué tarea de mi área comercial o administrativa me está costando más tiempo, y este plugin la resuelve con mis programas?».",
      },
      {
        tipo: "subtitulo",
        texto: "Tareas donde tiene sentido probarlos",
      },
      {
        tipo: "lista",
        items: [
          "**Preparar reuniones con clientes.** Juntar lo que se habló antes, qué compró y qué reclamos tuvo, en una hoja para el vendedor.",
          "**Cargar el CRM después de una llamada.** La tarea que todos los vendedores postergan y que deja al CRM desactualizado.",
          "**Conciliar el extracto bancario** contra los registros de cobranzas, con una persona revisando las diferencias.",
          "**Armar el borrador del cierre de mes** para que el contador lo revise, en lugar de empezar de cero.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Tres reglas para contabilidad, en particular",
      },
      {
        tipo: "lista",
        items: [
          "**La IA prepara, una persona aprueba.** Ningún asiento se registra sin que alguien de administración lo revise.",
          "**Plan de empresa, no cuenta personal.** Los datos contables y bancarios no van a una cuenta gratuita.",
          "**Empezá con un mes cerrado.** Probalo con un mes que ya se concilió a mano y compará resultados. Así sabés cuánto se equivoca antes de confiar.",
        ],
      },
      {
        tipo: "cita",
        texto: "Un plugin no sabe cómo trabaja tu empresa. Primero se escribe la tarea, después se elige la herramienta.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Están disponibles en Argentina?** OpenAI dice que depende del plan, la región y la configuración. Lo más directo es buscarlo en la sección de plugins de tu cuenta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Reemplaza al contador?** No. Prepara el trabajo repetitivo; el criterio fiscal y la responsabilidad siguen siendo del profesional.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tiene de distinto a pedirle lo mismo en el chat?** Las conexiones y el uso de computadora: en lugar de subir archivos y copiar respuestas, trabaja sobre tus programas. Más sobre eso en [esta nota sobre la IA que usa la computadora](/blog/ia-que-usa-la-computadora-que-tareas-delegar).",
      },
      {
        tipo: "parrafo",
        texto:
          "Ventas y administración son las dos áreas por donde más seguido empezamos en el [Programa INTEGRA](/programa-integra), porque ahí el tiempo ahorrado se ve rápido en los números. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — Introducing ChatGPT for Sales (17 de noviembre de 2026)", url: "https://openai.com/index/introducing-chatgpt-for-sales/" },
          { label: "OpenAI — ChatGPT Release Notes (plugin de contabilidad, 18 de noviembre de 2026)", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
        ],
      },
    ],
  },

  /* =================================================================
     N09 — SKILLS DE GEMINI REEMPLAZAN A LOS GEMS
     ================================================================= */
  {
    slug: "skills-de-gemini-reemplazan-gems-equipo",
    titulo: "Google cambia los Gems por skills: cómo armar instrucciones que use todo tu equipo",
    tituloSeo: "Skills de Gemini: instrucciones compartidas para el equipo",
    categoria: "Adopción",
    fecha: "2026-11-17",
    fechaLabel: "17 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Los Gems de Gemini pasan a un segundo plano y llegan los skills: instrucciones guardadas que se comparten con el equipo, pueden incluir archivos de Drive y se usan dentro de Gmail, Docs y Drive. Qué cambia, qué planes lo tienen y cómo armar los primeros tres.",
    img: "/images/blog/skills-de-gemini-reemplazan-gems-equipo.jpg",
    imgLabel: "/images/blog/skills-de-gemini-reemplazan-gems-equipo.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En casi todas las empresas que visito pasa lo mismo: hay una persona que aprendió a pedirle bien las cosas a la IA. Tiene sus instrucciones guardadas, sabe qué ejemplos darle, y le salen respuestas buenas. El resto del equipo escribe «haceme un mail» y recibe algo genérico. El conocimiento existe, pero no se contagia.",
      },
      {
        tipo: "parrafo",
        texto:
          "Google acaba de cambiar la herramienta que mejor podía resolver eso. Los Gems —las instrucciones guardadas de Gemini— se reemplazan por **skills**, que se pueden compartir con el equipo y usar dentro de los programas de trabajo.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cambió y cuándo?",
      },
      {
        tipo: "tabla",
        titulo: "El calendario de la transición",
        columnas: ["Fecha", "Qué pasa"],
        filas: [
          ["13 de octubre de 2026", "Los skills empiezan a llegar a todos los usuarios de la app de Gemini"],
          ["9 de noviembre de 2026", "Los skills llegan a Gmail, Docs, Slides, Drive y Chat en la web"],
          ["12 de noviembre de 2026", "Se pueden compartir skills y sumarles archivos de Drive, Gemini Notebook y Google Photos"],
          ["17 de noviembre de 2026", "Los Gems pasan a la sección de Configuración de la app"],
          ["No antes del 1 de marzo de 2027", "Fin de los Gems en las cuentas de empresa"],
        ],
        fuente:
          "Fuente: Google Workspace, About the transition from Gems to skills, y Workspace Updates del 16 de noviembre de 2026.",
      },
      {
        tipo: "parrafo",
        texto:
          "Según la [ayuda de Google Workspace](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills), los skills dentro de Gmail, Docs y Drive están disponibles para usuarios mayores de 18 años con Business Starter, Standard o Plus, entre otras ediciones. En la app de Gemini, para todas las ediciones de Workspace.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué tiene de nuevo un skill respecto de un Gem?",
      },
      {
        tipo: "lista",
        items: [
          "**Se comparte.** Una persona lo arma y el resto del equipo lo usa. Compartir está activado por defecto y el administrador lo puede apagar. Por ahora se comparte desde la web, no desde el celular.",
          "**Puede incluir archivos.** Por ejemplo, la lista de precios o el manual de procedimientos de Drive. Hasta 100 MB por skill, según el [anuncio de Google](https://workspaceupdates.googleblog.com/2026/11/share-skills-add-files-from-Drive-Notebook-Photos-to-skills-Gemini-app.html). Ojo: si incluye archivos de Drive, también hay que compartir esos archivos.",
          "**Funciona donde trabajás.** Se usa dentro de Gmail, Docs y Drive, no sólo en el chat aparte.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Tres skills para armar esta semana",
      },
      {
        tipo: "parrafo",
        texto:
          "La forma más rápida de que sirva es empezar por tareas que todo el equipo hace y que hoy cada uno hace distinto:",
      },
      {
        tipo: "lista",
        items: [
          "**Responder consultas de clientes con el tono de la empresa.** Instrucciones sobre cómo hablamos (de vos o de usted, qué no prometemos nunca), con la lista de precios vigente y las políticas de envío como archivos.",
          "**Resumir un hilo de correos para el jefe.** Qué se pidió, qué se respondió, qué quedó pendiente y quién lo tiene. Siempre en el mismo formato.",
          "**Armar el informe semanal del área.** Con la plantilla de siempre como archivo, para que todos los informes salgan iguales y se puedan comparar.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que nadie te avisa",
      },
      {
        tipo: "parrafo",
        texto:
          "Un skill compartido es tan bueno como su mantenimiento. Si incluye la lista de precios de octubre y nadie la actualiza, en diciembre el equipo entero va a responder con precios viejos, y con más confianza que antes. Cada skill necesita **un responsable** que lo revise cuando cambia algo. Esto es lo que más falla y lo que menos se planifica.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si tu empresa tiene Gems armados, no esperes a marzo. Revisá cuáles se usan de verdad, pasá esos a skills y compartilos. Los que nadie usa, dejalos ir.",
      },
      {
        tipo: "cita",
        texto:
          "Una buena instrucción guardada en la cuenta de una sola persona es un truco. Compartida con el equipo y con alguien que la mantiene, es una forma de trabajar.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Pierdo mis Gems?** En las cuentas de empresa, no antes del 1 de marzo de 2027. Los que queden se convierten en borradores inactivos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay algo parecido en ChatGPT o Claude?** Sí: los GPTs y proyectos en ChatGPT, y los proyectos y skills en Claude. La lógica es la misma: instrucciones y archivos compartidos con el equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién debería armarlos?** Quien mejor hace la tarea, no quien más sabe de IA. Después alguien con práctica en IA puede ajustar la redacción.",
      },
      {
        tipo: "parrafo",
        texto:
          "Que lo que aprende una persona llegue a todo el equipo es el centro del [Programa INTEGRA](/programa-integra). Lo trabajamos en [esta nota sobre criterio común](/blog/criterio-comun-de-ia-en-la-empresa) y en cada empresa que acompañamos. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Google Workspace — About the transition from Gems to skills", url: "https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/about-the-transition-to-skills" },
          { label: "Google Workspace Updates — Share skills and add files from Drive, Notebook and Photos (16 de noviembre de 2026)", url: "https://workspaceupdates.googleblog.com/2026/11/share-skills-add-files-from-Drive-Notebook-Photos-to-skills-Gemini-app.html" },
        ],
      },
    ],
  },

  /* =================================================================
     N08 — CLAUDE MEETINGS, SHEETS Y WHITEBOARDS
     ================================================================= */
  {
    slug: "reuniones-con-ia-actas-y-tareas",
    titulo: "Reuniones que terminan en tareas: cómo usar la IA para que lo que se decide se haga",
    tituloSeo: "Reuniones con IA: actas y tareas con dueño",
    categoria: "Método",
    fecha: "2026-11-14",
    fechaLabel: "14 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Las herramientas de IA ya toman notas solas en Meet, Teams o Zoom, y en noviembre Claude se sumó con Claude Meetings. Pero un acta automática no arregla una reunión desordenada. Tres hábitos para que de cada reunión salgan tareas con dueño y fecha, y lo que conviene decidir antes de dejar entrar a la IA.",
    img: "/images/blog/reuniones-con-ia-actas-y-tareas.jpg",
    imgLabel: "/images/blog/reuniones-con-ia-actas-y-tareas.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una reunión de una hora con seis personas son seis horas de trabajo de la empresa. Y en muchas PyMEs, de esas seis horas sale poco por escrito: alguien anota en un cuaderno, otro se acuerda a medias, y la semana siguiente se vuelve a discutir lo mismo. No es falta de voluntad. Tomar notas mientras se participa es difícil.",
      },
      {
        tipo: "parrafo",
        texto:
          "Hoy casi todas las herramientas que usa una PyME tienen alguna forma de tomar notas con IA: Gemini en Google Meet, Copilot en Teams, el asistente de Zoom. Y el 12 de noviembre se sumó una más, [Claude Meetings](https://claude.com/resources/articles/claude-meetings). Pero tener la herramienta no alcanza. Veo seguido empresas con actas automáticas impecables que nadie vuelve a abrir. El problema nunca fue escribir el acta: era que lo acordado se convierta en trabajo.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué herramienta usar?",
      },
      {
        tipo: "parrafo",
        texto:
          "La que ya está donde se reúne tu equipo. Si usan Google Meet y tienen Workspace, empezá por Gemini; si usan Teams y Microsoft 365, por Copilot. Sumar otra herramienta sólo para tomar notas rara vez se justifica. La novedad de noviembre, Claude Meetings, se suma a la llamada de Google Meet como un participante visible, toma notas, responde preguntas durante la reunión y puede armar documentos o pizarras mientras se habla. Guarda la transcripción y un resumen, pero **no guarda el audio**.",
      },
      {
        tipo: "tabla",
        titulo: "Claude Meetings en la beta, para quien ya usa Claude",
        columnas: ["", "Detalle"],
        filas: [
          ["Planes", "Team y Enterprise"],
          ["Plataforma", "Sólo Google Meet, por ahora"],
          ["Activación", "En Team viene activado y el administrador lo puede apagar; en Enterprise lo activa el administrador"],
          ["Costo en la beta", "Notas y transcripciones sin costo; respuestas también, salvo las que usan conectores"],
          ["Documentos y pizarras durante la llamada", "Sin costo hasta el 10 de febrero de 2027"],
        ],
        fuente: "Fuente: Claude, artículo sobre Claude Meetings. Estado al 30/11/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Tres hábitos para que la reunión sirva",
      },
      {
        tipo: "parrafo",
        texto:
          "Una herramienta que toma notas no arregla una reunión mal planteada: sólo deja por escrito el desorden. Lo que propongo es usarla para sostener tres hábitos simples:",
      },
      {
        tipo: "lista",
        items: [
          "**Al terminar, pedir la lista de tareas con dueño y fecha.** «¿Qué quedó para hacer, quién lo tiene y para cuándo?». Si una tarea no tiene dueño, se asigna antes de cortar.",
          "**Al empezar la siguiente, revisar esa lista.** Es la mejor forma de que lo acordado se cumpla.",
          "**Separar lo que se decidió de lo que se habló.** Un acta útil tiene tres o cuatro decisiones, no la transcripción de todo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Es exactamente lo que hacemos en la reunión semanal de seguimiento que propongo en [esta nota sobre los sesenta minutos por semana](/blog/reunion-semanal-de-adopcion-de-ia): una herramienta así la hace más fácil de sostener.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene decidir antes de invitarlo",
      },
      {
        tipo: "lista",
        items: [
          "**Avisar siempre que Claude está en la llamada**, sobre todo si hay clientes o proveedores. Que sea visible no alcanza: hay que decirlo.",
          "**En qué reuniones no entra.** Temas de personal, sueldos, conflictos. Es mejor tener la regla escrita que decidirlo en el momento.",
          "**Dónde quedan las notas y quién las ve.** Que el acta de la reunión de dirección no termine en la carpeta compartida de todos.",
          "**Si tu empresa tiene requisitos especiales de privacidad:** Anthropic aclara que no funciona con algunas configuraciones de retención de datos de Enterprise.",
        ],
      },
      {
        tipo: "cita",
        texto: "Una reunión no termina cuando se corta la llamada. Termina cuando cada tarea tiene dueño y fecha.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Claude Meetings funciona con Zoom o Teams?** Por ahora, sólo con Google Meet, y sólo en los planes Team y Enterprise.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Entienden reuniones en español?** Sí, las principales herramientas trabajan en español. Igual, la primera vez revisá el resumen con cuidado: los nombres propios y los términos de tu rubro son donde más se equivoca cualquier herramienta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si las reuniones son presenciales?** Se puede grabar el audio con el permiso de todos y pedirle a la IA el resumen y las tareas después. Lo importante no cambia: tareas con dueño y fecha.",
      },
      {
        tipo: "parrafo",
        texto:
          "Que lo que se decide se haga es la mitad del trabajo de cualquier cambio en una empresa. En el [Programa INTEGRA](/programa-integra) lo sostenemos con una reunión corta por semana y tareas con dueño. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Claude — Claude Meetings (12 de noviembre de 2026)", url: "https://claude.com/resources/articles/claude-meetings" },
          { label: "Claude — Sheets, Whiteboards y Claude Data (10 de noviembre de 2026)", url: "https://claude.com/resources/articles/sheets-whiteboards-data" },
          { label: "Claude Help Center — Release notes", url: "https://support.claude.com/en/articles/12138966-release-notes" },
        ],
      },
    ],
  },

  /* =================================================================
     N07 — CLAUDE FOR MANUFACTURING: IA EN LA FÁBRICA PYME
     ================================================================= */
  {
    slug: "ia-en-la-industria-pyme-claude-for-manufacturing",
    titulo: "IA en una fábrica PyME: cotizaciones, calidad y pedidos a proveedores",
    tituloSeo: "IA en la industria PyME: cotizaciones, calidad y compras",
    categoria: "Casos",
    fecha: "2026-11-13",
    fechaLabel: "13 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Anthropic lanzó Claude for Manufacturing, con tareas armadas para cotizar, reportar calidad, pedir a proveedores y resumir la producción. Más allá del producto, muestra dónde está el tiempo perdido en una industria chica. Qué hace, para quién es y cómo empezar aunque no uses NetSuite ni Infor.",
    img: "/images/blog/ia-en-la-industria-pyme-claude-for-manufacturing.jpg",
    imgLabel: "/images/blog/ia-en-la-industria-pyme-claude-for-manufacturing.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Cuando se habla de IA en la industria, la imagen suele ser la de robots y sensores. En una fábrica PyME argentina, el tiempo perdido casi nunca está en la máquina. Está en la oficina de al lado: en el presupuesto que tarda tres días porque hay que buscar el costo de cada pieza, en el informe de calidad que se escribe a mano, en el pedido al proveedor que se arma copiando de una planilla.",
      },
      {
        tipo: "parrafo",
        texto:
          "El 12 de noviembre Anthropic lanzó [Claude for Manufacturing](https://claude.com/resources/articles/claude-for-manufacturing), y lo interesante no es tanto el producto como las tareas que eligió. Son exactamente esas.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué es Claude for Manufacturing?",
      },
      {
        tipo: "parrafo",
        texto:
          "Es un paquete para Claude con **17 tareas armadas** (Anthropic las llama skills) y **cuatro conectores**: Autodesk Fusion, Infor, Microsoft 365 y Oracle NetSuite. Ayuda a redactar cotizaciones, reportes de calidad, pedidos a proveedores y reportes de producción. Se instala en los planes Team o Enterprise, y todo lo que prepara pasa por revisión humana antes de enviarse o aplicarse.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Le sirve a una industria PyME argentina?",
      },
      {
        tipo: "parrafo",
        texto:
          "Los conectores, a pocas: la mayoría de las industrias chicas no usa NetSuite ni Infor, sino un sistema de gestión local, planillas o los dos. Pero las tareas sí son las de cualquier fábrica, y muchas se pueden empezar a mejorar con lo que ya tenés: planillas exportadas, plantillas de documentos y un plan de IA de empresa. Mi recomendación es usar este lanzamiento como mapa de dónde mirar, no como algo para comprar.",
      },
      {
        tipo: "tabla",
        titulo: "Cuatro tareas de una industria PyME y cómo empezar",
        columnas: ["Tarea", "Dónde se pierde el tiempo", "Cómo empezar con IA"],
        filas: [
          ["Cotizaciones", "Buscar costos, armar el texto, revisar condiciones", "Plantilla de cotización más planilla de costos; la IA arma el borrador y una persona lo aprueba"],
          ["Reportes de calidad", "Escribir el informe de cada no conformidad", "Fotos y notas del operario; la IA redacta el informe en el formato de la empresa"],
          ["Pedidos a proveedores", "Revisar stock, calcular cantidades, escribir el pedido", "Planilla de stock y consumos; la IA propone el pedido y compras lo confirma"],
          ["Reporte de producción", "Juntar datos de turnos y planillas", "Planillas de cada turno; la IA arma el resumen semanal con desvíos"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Por qué empezaría por las cotizaciones",
      },
      {
        tipo: "parrafo",
        texto:
          "Porque es donde el tiempo se convierte en plata más directo: el que responde un pedido de presupuesto en el día suele llegar antes que el que tarda tres. Y es una tarea con un formato que se repite, datos que existen y un resultado fácil de revisar. Si además se registra cuánto tarda cada presupuesto antes y después, en un mes tenés un número para mostrar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo que hace falta para empezar no es tecnología sino orden: **una planilla de costos actualizada** y **una plantilla de cotización** que todos usen igual. Sin eso, ninguna herramienta va a cotizar bien.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene cuidar",
      },
      {
        tipo: "lista",
        items: [
          "**Los precios los aprueba una persona.** La IA arma el borrador; el precio final y las condiciones las decide quien tiene la responsabilidad comercial.",
          "**Los costos tienen que estar al día.** Con inflación, una planilla de costos de hace dos meses produce cotizaciones que pierden plata.",
          "**La información técnica de clientes es confidencial.** Planos y especificaciones van a un plan de empresa, nunca a una cuenta personal.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "En una fábrica PyME, la IA no entra primero por la máquina. Entra por la oficina donde se cotiza, se compra y se reporta.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito el plan Team para hacer esto?** Para el paquete de Anthropic, sí. Para empezar con cotizaciones usando planillas, alcanza cualquier plan de empresa de ChatGPT, Claude o Gemini.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si mi sistema de gestión no se conecta con nada?** Se puede trabajar con exportaciones a planilla, o con una IA que use la computadora como explico en [esta nota](/blog/ia-que-usa-la-computadora-que-tareas-delegar).",
      },
      {
        tipo: "parrafo",
        texto:
          "En las industrias que acompañamos en el [Programa INTEGRA](/programa-integra), cotizaciones y compras suelen estar entre las primeras tareas que miramos. Más ejemplos en [esta nota con 15 casos reales](/blog/15-ejemplos-reales-de-ia-aplicada-a-pymes). El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Claude — Claude for Manufacturing (12 de noviembre de 2026)", url: "https://claude.com/resources/articles/claude-for-manufacturing" },
        ],
      },
    ],
  },

  /* =================================================================
     N06 — DICIEMBRE: EL PICO DE CONSULTAS CON IA
     ================================================================= */
  {
    slug: "diciembre-pico-de-consultas-whatsapp-con-ia",
    titulo: "Diciembre sin colapsar: cómo atender el pico de consultas de fin de año con ayuda de la IA",
    tituloSeo: "Diciembre: atender el pico de consultas con IA",
    categoria: "Ventas",
    fecha: "2026-11-10",
    fechaLabel: "10 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "En diciembre las consultas por WhatsApp se multiplican y el equipo es el mismo. Qué se puede preparar en noviembre para responder rápido sin contratar a nadie: preguntas frecuentes escritas, respuestas armadas, IA que redacta y una persona que aprueba. Y qué cuesta hoy un agente en WhatsApp.",
    img: "/images/blog/diciembre-pico-de-consultas-whatsapp-con-ia.jpg",
    imgLabel: "/images/blog/diciembre-pico-de-consultas-whatsapp-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En muchos comercios y empresas de servicios, diciembre concentra una parte enorme de las ventas del año. Y con las ventas llegan las consultas: «¿tienen stock?», «¿llega antes del 24?», «¿hasta qué hora abren?», «¿aceptan tal tarjeta?». El equipo es el mismo de marzo, pero los mensajes se triplican. Lo que no se responde rápido, se pierde.",
      },
      {
        tipo: "parrafo",
        texto:
          "La buena noticia es que la mayor parte de esas consultas se repiten, y eso es justo lo que la IA hace bien. La mala es que no se arma en una semana. Si querés llegar a diciembre preparado, el momento es noviembre.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: contar antes de automatizar",
      },
      {
        tipo: "parrafo",
        texto:
          "Durante una semana, que alguien anote las consultas que entran y las agrupe. Casi siempre aparece el mismo patrón: diez o quince preguntas explican la mayoría de los mensajes. Ese número te dice dónde está el ahorro y te da un punto de partida para medir después. Lo expliqué con más detalle en [esta nota sobre cuánto sale un bot de WhatsApp](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: escribir las respuestas, no improvisarlas",
      },
      {
        tipo: "parrafo",
        texto:
          "Con las preguntas frecuentes identificadas, se escribe la respuesta correcta de cada una: horarios especiales de diciembre, fechas límite de envío, medios de pago, cambios y devoluciones. Una IA te ayuda a redactarlas en el tono de tu negocio, pero el contenido lo define quien conoce el negocio. Este documento es la pieza más valiosa: sirve para el equipo, para la web y para cualquier asistente que armes después.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: elegir el nivel de automatización",
      },
      {
        tipo: "tabla",
        titulo: "Tres niveles, de menos a más",
        columnas: ["Nivel", "Cómo funciona", "Cuándo conviene"],
        filas: [
          ["Respuestas rápidas", "Atajos guardados en WhatsApp Business con las respuestas escritas", "Pocas consultas o equipo chico; costo cero"],
          ["IA que redacta, persona que envía", "El equipo pega la consulta en una IA con las respuestas cargadas y revisa antes de enviar", "Consultas variadas; se gana velocidad sin perder control"],
          ["Agente en WhatsApp", "Un asistente responde solo y deriva a una persona lo que no sabe", "Mucho volumen y consultas muy repetidas"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para la mayoría de las PyMEs, el segundo nivel es el punto justo para este diciembre: se arma en días, no cambia cómo atiende el negocio y una persona sigue viendo cada respuesta. Un agente que responde solo puede ser buena idea, pero instalarlo en diciembre, en plena temporada alta y sin haberlo probado, es arriesgado.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cuánto cuesta un agente en WhatsApp hoy?",
      },
      {
        tipo: "parrafo",
        texto:
          "Meta tiene su propio agente para atender clientes, Meta Business Agent, [disponible en todo el mundo desde junio](https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/). Para las empresas que usan WhatsApp conectado a un sistema, desde el 1 de agosto sus respuestas se cobran según el uso —Meta estima unos 4 o 5 centavos de dólar por mensaje—, y desde el 1 de octubre se cobran los mensajes de servicio por encima de los primeros 1.000 por número y por mes, según la [documentación de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages). Si atendés desde la app de WhatsApp Business en el celular, esto no te toca.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: la regla de la derivación",
      },
      {
        tipo: "parrafo",
        texto:
          "Cualquiera sea el nivel que elijas, definí qué consultas **siempre** pasan a una persona: reclamos, pedidos grandes, clientes enojados, cualquier cosa que implique dinero o una excepción. La IA sirve para lo repetido; lo delicado lo atiende alguien con nombre.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: medir en enero",
      },
      {
        tipo: "parrafo",
        texto:
          "Anotá en diciembre cuánto tardás en responder y cuántas consultas quedan sin respuesta. En enero, con el pico pasado, comparás con la semana de noviembre que contaste. Si funcionó, ya tenés el argumento para dar el paso siguiente. Si no, sabés qué ajustar antes del próximo pico.",
      },
      {
        tipo: "cita",
        texto:
          "La IA no te salva el diciembre si la armás el 20. Te lo salva si en noviembre escribiste las respuestas que tu equipo da cien veces por día.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo cargar las respuestas en ChatGPT o Claude?** Sí, en un proyecto o en instrucciones guardadas. Usá un plan de empresa si vas a pegar consultas con datos de clientes.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿El cliente se da cuenta de que respondió una IA?** En el segundo nivel, no hace falta: la respuesta la revisa y la envía una persona. Si usás un agente automático, conviene decirlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Ordenar la atención al cliente para que el equipo responda más rápido sin agrandarse es una de las tareas con las que más seguido empezamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "TechCrunch — Meta's AI agent for WhatsApp Business is now available globally (3 de junio de 2026)", url: "https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/" },
          { label: "Meta for Developers — Upcoming pricing updates for Meta Business Agent, service and utility messages", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages" },
          { label: "Techweez — WhatsApp Business to charge for service messages above 1,000 (28 de septiembre de 2026)", url: "https://techweez.com/2026/09/28/whatsapp-business-pricing-october-2026/" },
        ],
      },
    ],
  },
];
