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
    fecha: "2026-11-24",
    fechaLabel: "24 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "OpenAI lanzó en dos días un plugin de ventas con más de 30 conexiones a CRM y herramientas comerciales, y otro de contabilidad que concilia movimientos y arma asientos. Qué hace cada uno, quién puede usarlos y por qué en una PyME argentina conviene empezar por la tarea y no por el plugin.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien lleva ventas o administración y escuchó que ChatGPT ahora se conecta con el CRM y concilia cuentas.",
    claves: [
      "**Qué lanzó OpenAI:** ChatGPT for Sales el 17 de noviembre, con más de 30 conexiones a herramientas comerciales, y un plugin de contabilidad el 18 que concilia movimientos y arma asientos.",
      "**Dónde tiene sentido probarlos:** preparar reuniones con clientes, cargar el CRM después de una llamada, conciliar el extracto bancario y armar el borrador del cierre de mes.",
      "**Tres reglas para contabilidad:** la IA prepara y una persona aprueba, plan de empresa y no cuenta personal, y empezar con un mes ya cerrado.",
      "**Primero la tarea, después el plugin:** si la tarea no está ordenada, el plugin no la ordena.",
    ],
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
        fuente: "OpenAI, Introducing ChatGPT for Sales y ChatGPT Release Notes. Estado al 30/11/2026.",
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
        texto: "Cómo probar el plugin de contabilidad con un mes cerrado",
      },
      {
        tipo: "parrafo",
        texto:
          "La prueba más segura es repetir un trabajo que ya se hizo y cuyo resultado se conoce. Así se compara sin riesgo:",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí un mes ya conciliado y cerrado,** con el extracto bancario y el mayor de la cuenta.",
          "**Pedile a la IA que concilie ese mes** y que marque las partidas que no encuentra.",
          "**Compará su resultado con el que hizo tu equipo:** cuántas partidas coincidieron, cuántas marcó bien como pendientes y cuántas confundió.",
          "**Medí el tiempo** que llevó revisar su trabajo contra el que llevó hacerlo a mano.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si coincidió en casi todo y la revisión llevó mucho menos tiempo, se puede pasar al mes en curso, siempre con aprobación de una persona. Lo desarrollamos para tareas de administración en la [guía de IA para administración: cobranzas, conciliaciones y reportes](/blog/ia-para-administracion-pyme-cobranzas-conciliaciones-reportes).",
      },
      {
        tipo: "subtitulo",
        texto: "Y si no tenés CRM: la versión simple para ventas",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas PyMEs no tienen un CRM, y está bien. Las mismas tareas se pueden hacer con una planilla y un proyecto de ChatGPT o Claude con la información de los clientes. Por ejemplo, para preparar una reunión:",
      },
      {
        tipo: "cita",
        texto:
          "Con la información de este cliente (historial de compras, últimos presupuestos y notas de la última reunión), prepará un resumen de una página para la reunión de mañana: qué compró, qué tiene pendiente, qué podríamos ofrecerle y qué preguntas conviene hacer. No inventes datos que no estén en la información.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo explicamos completo en [IA para ventas en una PyME: presupuestos y seguimiento de clientes](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes). Y si querés que la IA trabaje con tus documentos, mirá [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué preguntarle al contador antes de probar",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la contabilidad la lleva un estudio externo, conviene sumarlo desde el principio. Es quien mejor sabe dónde se equivoca una conciliación y qué errores tienen consecuencias. Antes de probar el plugin, hacele estas preguntas:",
      },
      {
        tipo: "lista",
        items: [
          "**¿Qué parte del trabajo mensual te lleva más tiempo** y es puramente mecánica?",
          "**¿En qué formato necesitás recibir la información** para que te sirva sin rehacerla?",
          "**¿Qué errores son los más frecuentes** en la información que te mandamos hoy?",
          "**¿Estarías dispuesto a revisar una conciliación hecha con IA** de un mes ya cerrado, para comparar con la tuya?",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con esas respuestas, la prueba se diseña para resolver un problema real del estudio y de la empresa, no para usar una función nueva. Muchas veces el mayor ahorro no está en la conciliación, sino en mandarle al contador la información ordenada y completa desde el primer día del mes, lo que acorta el cierre para los dos.",
      },
      {
        tipo: "subtitulo",
        texto: "Ventas: qué medir si probás el plugin con el CRM",
      },
      {
        tipo: "parrafo",
        texto:
          "En ventas, la prueba se mide con tres números simples: cuánto tiempo lleva preparar una reunión con un cliente, cuánto tarda la carga del CRM después de una llamada y cuántos datos quedan sin cargar al final de la semana. Si el plugin baja los dos primeros y casi no quedan datos sin cargar, vale la pena. Si los vendedores dejan de usarlo a la segunda semana, hay que preguntarles por qué antes de culpar a la herramienta: muchas veces el problema es que el CRM está desordenado o que nadie pidió esos datos.",
      },
      {
        tipo: "parrafo",
        texto:
          "En los dos casos, la regla de fondo es la misma que para cualquier herramienta: primero la tarea, después el plugin. Si la tarea no está ordenada, el plugin la va a hacer más rápido, pero igual de desordenada.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Están disponibles en Argentina?** OpenAI dice que la disponibilidad depende del plan, la región y la configuración de la cuenta, sin publicar una lista de países. Lo más directo es entrar a la sección de plugins de la cuenta de la empresa y ver si aparecen. Si no están, las mismas tareas se pueden hacer con proyectos y planillas mientras tanto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Reemplaza al contador?** No. El plugin prepara el trabajo repetitivo, como cruzar movimientos bancarios o armar borradores de asientos, pero el criterio fiscal, las decisiones y la responsabilidad profesional siguen siendo del contador. Lo que puede cambiar es en qué usa su tiempo: menos carga de datos y más análisis y asesoramiento para la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tiene de distinto a pedirle lo mismo en el chat?** Las conexiones y el uso de la computadora: en lugar de subir archivos y copiar respuestas, el plugin trabaja directamente sobre tus programas, como el CRM o el sistema contable. Eso ahorra pasos, pero también exige más cuidado con los permisos. Lo explicamos en la nota sobre la IA que usa la computadora.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro darle acceso al sistema contable?** Puede serlo con reglas claras: usar un plan de empresa, empezar con permisos de sólo lectura, probar con un mes ya cerrado y que toda acción que modifique registros la apruebe una persona. Conviene también que el contador participe en la prueba, porque es quien mejor detecta los errores que importan.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué conviene probar primero, ventas o contabilidad?** Depende de dónde se pierde más tiempo en tu empresa. Si los vendedores tardan en preparar reuniones o en cargar datos después de cada llamada, ventas. Si la conciliación bancaria lleva días cada mes, contabilidad. En cualquier caso, una sola tarea por vez, medida antes y después, para saber si de verdad ahorra tiempo.",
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
    fecha: "2026-11-23",
    fechaLabel: "23 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Los Gems de Gemini pasan a un segundo plano y llegan los skills: instrucciones guardadas que se comparten con el equipo, pueden incluir archivos de Drive y se usan dentro de Gmail, Docs y Drive. Qué cambia, qué planes lo tienen y cómo armar los primeros tres.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si tu empresa trabaja con Google Workspace y querés que todo el equipo use las mismas instrucciones con Gemini.",
    claves: [
      "**Qué cambia:** los Gems pasan a segundo plano y llegan los skills, instrucciones guardadas que se comparten y funcionan dentro de Gmail, Docs y Drive.",
      "**Tres diferencias con un Gem:** se comparte, puede incluir archivos y funciona donde trabajás.",
      "**Tres skills para armar esta semana:** responder consultas con el tono de la empresa, resumir un hilo de correos para el jefe y armar el informe semanal del área.",
      "**Los Gems de cuentas de empresa** no se pierden antes del 1 de marzo de 2027.",
    ],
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
          "Google Workspace, About the transition from Gems to skills, y Workspace Updates del 16 de noviembre de 2026.",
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
        texto: "Cómo escribir un skill que funcione",
      },
      {
        tipo: "parrafo",
        texto:
          "Un skill es tan bueno como la instrucción que tiene adentro. Proponemos escribirlo con esta estructura, la misma que usamos para cualquier tarea repetida:",
      },
      {
        tipo: "lista",
        items: [
          "**Para qué sirve,** en una línea.",
          "**Quién lo usa** y en qué momento.",
          "**Qué datos necesita:** el correo, la planilla, el documento.",
          "**Los pasos,** como se los explicarías a alguien nuevo.",
          "**El formato del resultado:** largo, tono, estructura.",
          "**Los límites:** qué no hacer, qué no prometer.",
          "**Un ejemplo bueno** de resultado.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Para qué sirve: resumir un hilo de correos largo para que el gerente decida rápido. Pasos: 1) en tres líneas, de qué trata el hilo; 2) qué se decidió y qué está pendiente; 3) qué tiene que decidir el gerente, con las opciones que aparecen en los correos. Límites: no agregues opiniones ni datos que no estén en los correos. Formato: menos de 150 palabras.",
      },
      {
        tipo: "parrafo",
        texto:
          "La estructura completa está en la [plantilla de instrucciones en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia). Y si querés que tus skills también sirvan en otras herramientas, mirá [skills: instrucciones que viajan entre herramientas](/blog/skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo compartirlos con el equipo sin que se desordenen",
      },
      {
        tipo: "lista",
        items: [
          "**Una persona a cargo** de revisar los skills compartidos, para que no haya cinco versiones del mismo.",
          "**Nombres claros,** que digan la tarea: «Responder consulta de envío», no «Skill de Juan».",
          "**Una copia del texto en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona),** para no depender de la herramienta.",
          "**Una revisión mensual** de los que se usan y los que no.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si estás evaluando qué incluye tu edición de Workspace, lo repasamos en [Google Workspace con Gemini: planes y precios para PyMEs](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo pasar los Gems que ya tenés a skills",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu equipo ya armó Gems, no hace falta empezar de cero. Proponemos este orden para pasarlos a skills antes de la fecha de cierre:",
      },
      {
        tipo: "lista",
        items: [
          "**Hacé la lista de Gems activos** en la empresa, con quién los creó y para qué tarea.",
          "**Preguntá cuáles se usan de verdad** en las últimas semanas. Los que nadie usa, se archivan.",
          "**Copiá el texto de cada Gem que se usa** en un documento de la empresa, antes de cualquier cambio.",
          "**Pasalo a skill y probalo** con cinco casos reales, comparando con lo que daba el Gem.",
          "**Compartilo con el equipo** y avisá cuál reemplaza a cuál.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Lo más común es descubrir que había varios Gems casi iguales, armados por distintas personas para la misma tarea. Es un buen momento para unificarlos en un solo skill, con lo mejor de cada uno, y dejar uno solo compartido para todo el equipo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué tareas no conviene convertir en skill",
      },
      {
        tipo: "parrafo",
        texto:
          "Las que cambian cada vez, las que requieren decisiones que la empresa no quiere delegar y las que se hacen una o dos veces por año. Un skill rinde cuando la tarea se repite con la misma lógica; si cada caso es distinto, el skill termina siendo una instrucción genérica que no aporta más que un pedido bien escrito en el momento.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un buen criterio para decidir: si en el último mes la misma tarea se pidió al menos cuatro veces con un pedido parecido, merece un skill. Si se pidió una vez, alcanza con escribir bien el pedido en el momento. Y si cada persona del equipo la pide de una forma distinta, ese es justamente el caso donde un skill compartido más rinde, porque unifica criterios y resultados.",
      },
      {
        tipo: "parrafo",
        texto: "Ante la duda, empezá por el skill y medí si se usa.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Pierdo mis Gems?** En las cuentas de empresa, no antes del 1 de marzo de 2027, según el calendario publicado por Google. Los Gems que queden para ese momento se convierten en borradores inactivos. Conviene aprovechar estos meses para pasar a skills los que se usan de verdad y guardar el texto de cada instrucción en un documento de la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay algo parecido en ChatGPT o Claude?** Sí. En ChatGPT están los GPTs y los proyectos, y en Claude los proyectos y los skills. La lógica es la misma en todos: instrucciones y archivos guardados que se comparten con el equipo para que todos trabajen igual. Por eso conviene guardar el texto de cada instrucción aparte: así sirve aunque cambies de herramienta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién debería armarlos?** Quien mejor hace la tarea, no quien más sabe de IA. La persona que responde bien las consultas de clientes sabe qué tono usar y qué no prometer; eso es lo que tiene que quedar escrito. Después, alguien con práctica en IA puede ajustar la redacción para que la herramienta la entienda mejor y la pruebe con casos reales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un skill de Gemini?** Es una instrucción guardada en Gemini que se puede compartir con el equipo, incluir archivos de Drive y usar dentro de Gmail, Docs y Drive. Sirve para tareas que se repiten: en lugar de que cada persona escriba su propio pedido, todos usan la misma instrucción probada, con el tono y los criterios de la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué plan de Google Workspace hace falta?** Los skills están disponibles en las ediciones de Workspace que incluyen Gemini, y Google los fue habilitando por etapas desde octubre de 2026. Para saber si tu cuenta los tiene, conviene revisar la consola de administración o consultar al administrador de la cuenta de la empresa antes de planificar el trabajo con el equipo.",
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
    fecha: "2026-11-21",
    fechaLabel: "21 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Las herramientas de IA ya toman notas solas en Meet, Teams o Zoom, y en noviembre Claude se sumó con Claude Meetings. Pero un acta automática no arregla una reunión desordenada. Tres hábitos para que de cada reunión salgan tareas con dueño y fecha, y lo que conviene decidir antes de dejar entrar a la IA.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien coordina reuniones de equipo o con clientes y siente que se habla mucho y se hace poco.",
    claves: [
      "**Las herramientas ya existen:** Meet, Teams y Zoom toman notas solas, y en noviembre se sumó Claude Meetings.",
      "**Tres hábitos que importan más que la herramienta:** pedir al final la lista de tareas con dueño y fecha, revisarla al empezar la siguiente y separar lo decidido de lo hablado.",
      "**Antes de invitar a la IA:** avisar siempre que está en la llamada, definir en qué reuniones no entra y dónde quedan las notas.",
      "**En reuniones presenciales,** se puede grabar el audio con permiso y pedir el resumen después.",
    ],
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
        fuente: "Claude, artículo sobre Claude Meetings. Estado al 30/11/2026.",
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
        texto: "Una instrucción para sacar tareas de cualquier reunión",
      },
      {
        tipo: "parrafo",
        texto: "Sirve con cualquier herramienta que genere una transcripción:",
      },
      {
        tipo: "cita",
        texto:
          "Con la transcripción de esta reunión, armá: 1) las decisiones tomadas, 2) las tareas, cada una con responsable y fecha si se dijo, y 3) los temas que quedaron abiertos. Si una tarea no tiene responsable o fecha, marcalo. No agregues nada que no se haya dicho.",
      },
      {
        tipo: "parrafo",
        texto:
          "La lista se manda a todos los participantes el mismo día. Si una tarea quedó sin responsable, la persona que coordina la asigna en ese momento.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto tiempo se recupera",
      },
      {
        tipo: "parrafo",
        texto:
          "Hagamos la cuenta. Si una reunión semanal de seis personas dura una hora y, por falta de tareas claras, cada semana se dedican quince minutos a repasar lo que ya se había hablado, son una hora y media de trabajo por semana, unas seis por mes. Con la lista de tareas y su revisión al principio, ese tiempo baja mucho. Para hacer la cuenta en tu empresa, mirá [cómo calcular cuánto tiempo ahorra una tarea con IA](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué herramienta conviene",
      },
      {
        tipo: "parrafo",
        texto:
          "Depende de dónde se hacen las reuniones y del plan que ya pagás. Si usás Google Meet, mirá primero qué trae tu edición de Workspace. Si usás Zoom o Teams, revisá sus funciones incluidas antes de sumar otra herramienta. Comparamos opciones con precios en [notas de reuniones con IA: Otter, Fathom y Google Meet](/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa).",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si la reunión que querés ordenar es la de seguimiento de la IA en la empresa, tenemos un formato de [sesenta minutos por semana](/blog/reunion-semanal-de-adopcion-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué reuniones conviene ordenar primero",
      },
      {
        tipo: "parrafo",
        texto:
          "No todas las reuniones necesitan acta. Conviene empezar por las que se repiten y de las que salen tareas para varias personas: la reunión semanal del equipo, la de seguimiento con un cliente importante y la de planificación con proveedores. Las charlas informales o las reuniones de una sola vez rara vez justifican el trabajo de grabar, resumir y revisar.",
      },
      {
        tipo: "lista",
        items: [
          "**Reunión semanal del equipo:** el acta con tareas es lo que más rinde, porque se revisa a la semana siguiente.",
          "**Reuniones con clientes:** el resumen con lo acordado se manda al cliente el mismo día, lo que evita malentendidos.",
          "**Reuniones con proveedores:** sirve para dejar por escrito plazos, precios y condiciones conversadas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo revisar el resumen en cinco minutos",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de mandar el resumen, quien coordinó la reunión revisa cuatro cosas: que estén todas las decisiones, que cada tarea tenga el responsable correcto, que las fechas sean las que se dijeron y que no haya nada que no se haya hablado. Es una revisión de cinco minutos, y evita el error más común de cualquier herramienta: atribuirle una tarea a la persona equivocada o inventar una fecha que nadie mencionó.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con el tiempo, esta revisión se vuelve más rápida, porque se aprende dónde se equivoca la herramienta con las reuniones de la empresa: nombres propios, productos con siglas o términos del rubro. Anotar esos errores en la ficha de la tarea ayuda a que la próxima persona que coordine sepa dónde mirar.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con las tareas que quedan sin cumplir",
      },
      {
        tipo: "parrafo",
        texto:
          "Aunque todo esté escrito, algunas tareas van a quedar pendientes de una semana a la otra. Lo importante es que no desaparezcan. Al empezar cada reunión, se revisa la lista anterior: lo cumplido se tacha, lo que sigue pendiente se vuelve a asignar con nueva fecha y lo que dejó de tener sentido se cierra explícitamente. Si una misma tarea aparece pendiente tres semanas seguidas, es una señal: o la persona no tiene tiempo, o la tarea no está clara, o no es prioridad. En cualquiera de los tres casos, conviene decidirlo en voz alta en lugar de arrastrarla.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Claude Meetings funciona con Zoom o Teams?** Por ahora, sólo con Google Meet, y sólo en los planes Team y Enterprise de Claude. Si tu empresa usa Zoom o Teams, conviene revisar primero las funciones de notas que esas plataformas ya incluyen, o comparar con otras herramientas de notas de reuniones que sí se conectan con ellas antes de sumar una suscripción nueva.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Entienden reuniones en español?** Sí, las principales herramientas trabajan en español. Igual, la primera vez conviene revisar el resumen con cuidado: los nombres propios, los productos y los términos de tu rubro son donde más se equivoca cualquier herramienta. Con buen audio, un micrófono cerca de quien habla y turnos claros para hablar, los resultados mejoran mucho.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si las reuniones son presenciales?** Se puede grabar el audio con un celular, con el permiso de todos los presentes, y pedirle a la IA el resumen y las tareas después. Lo importante no cambia: que de la reunión salgan tareas con responsable y fecha, que se manden a todos el mismo día y que se revisen al empezar la reunión siguiente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay que avisar que la IA está tomando notas?** Sí, siempre. Es una cuestión de confianza con el equipo y con los clientes, y en muchos casos también de cumplir con la protección de datos personales. Conviene decirlo al empezar, explicar para qué se usan las notas y dónde quedan, y respetar a quien prefiera que una reunión no se grabe.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿El acta automática reemplaza a quien coordina la reunión?** No. La IA escribe lo que se dijo, pero no decide qué es importante, no asigna responsables que nadie nombró y no hace que las tareas se cumplan. Quien coordina sigue siendo necesario para cerrar cada tema con una decisión, revisar la lista al principio de la siguiente reunión y hacer el seguimiento.",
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
    fecha: "2026-11-20",
    fechaLabel: "20 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Anthropic lanzó Claude for Manufacturing, con tareas armadas para cotizar, reportar calidad, pedir a proveedores y resumir la producción. Más allá del producto, muestra dónde está el tiempo perdido en una industria chica. Qué hace, para quién es y cómo empezar aunque no uses NetSuite ni Infor.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve especialmente a industrias y talleres, donde el tiempo perdido suele estar en la oficina y no en la máquina.",
    claves: [
      "**Qué es Claude for Manufacturing:** tareas armadas por Anthropic para cotizar, reportar calidad, pedir a proveedores y resumir la producción.",
      "**Dónde se pierde tiempo en una industria chica:** presupuestos que tardan días, reportes de calidad a mano y pedidos que dependen de una persona.",
      "**Por qué empezar por las cotizaciones:** se repiten, tienen un resultado claro y su demora cuesta ventas.",
      "**Tres cuidados:** los precios los aprueba una persona, los costos tienen que estar al día y la información técnica de clientes es confidencial.",
    ],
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
        texto: "Cómo empezar sin NetSuite ni Infor",
      },
      {
        tipo: "parrafo",
        texto:
          "La mayoría de las industrias PyME argentinas no usa esos sistemas, y no hace falta para empezar. Con una planilla de costos actualizada y un proyecto en cualquier herramienta de IA de empresa, se puede armar el primer borrador de cotización:",
      },
      {
        tipo: "lista",
        items: [
          "**Juntá en una planilla** los costos de materiales, horas de máquina y mano de obra, con fecha de actualización.",
          "**Sumá tres o cuatro cotizaciones reales** ya enviadas, como ejemplo del formato.",
          "**Escribí las reglas:** margen, redondeos, plazo de validez, condiciones de pago.",
          "**Pedile a la IA el borrador** con un pedido real y compará con lo que hubieras hecho a mano.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Con la planilla de costos y las reglas de cotización, prepará un borrador de presupuesto para este pedido: [descripción, cantidades, plano o especificación]. Mostrá el cálculo de cada ítem. Si falta un costo o una medida, marcalo y no lo completes. El precio final lo revisa y aprueba una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo desarrollamos en [cotizaciones en talleres metalúrgicos](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia), y paso a paso en [IA para ventas: presupuestos y seguimiento](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes).",
      },
      {
        tipo: "subtitulo",
        texto: "Después de las cotizaciones: calidad y proveedores",
      },
      {
        tipo: "lista",
        items: [
          "**Reportes de calidad:** a partir de las notas del control o de fotos, la IA arma el reporte con el formato de siempre. Una persona revisa y firma.",
          "**Pedidos a proveedores:** con el stock mínimo y el consumo del mes, la IA prepara los pedidos para que compras los revise.",
          "**Resumen de producción:** con los partes diarios, un resumen semanal para el dueño con lo que se produjo, lo que se demoró y por qué.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para elegir con qué tarea arrancar en tu planta, usá el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero). Y si tu sistema de gestión no se conecta con nada, mirá [ordenar planillas y carpetas antes de usar IA](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo de cotización en un taller de mecanizado",
      },
      {
        tipo: "parrafo",
        texto:
          "Un taller de mecanizado de doce personas tardaba entre dos y tres días en responder cada pedido de cotización, porque el dueño era el único que sabía calcular tiempos de máquina y buscaba precios de material en correos viejos. Con una planilla de costos de material actualizada cada lunes, una tabla de tiempos por tipo de operación y cinco cotizaciones reales como ejemplo, armaron un proyecto de IA que preparaba el borrador. El dueño seguía revisando y aprobando cada precio, pero en lugar de armar la cotización desde cero, corregía un borrador ya calculado.",
      },
      {
        tipo: "parrafo",
        texto:
          "Después de un mes, el tiempo de respuesta bajó a un día en la mayoría de los pedidos. El cambio más importante, según el propio dueño, no fue el tiempo, sino que el hijo que trabaja en ventas pudo empezar a preparar cotizaciones solo, con el dueño revisando al final. El conocimiento que estaba en una sola cabeza empezó a quedar escrito en la tabla de tiempos y en las reglas de cotización.",
      },
      {
        tipo: "cita",
        texto:
          "Lo que más valor tuvo no fue la IA: fue escribir por primera vez cómo calculábamos los tiempos de máquina.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene medir en una industria",
      },
      {
        tipo: "lista",
        items: [
          "**Tiempo de respuesta a cada pedido de cotización,** desde que llega hasta que sale.",
          "**Porcentaje de cotizaciones que se aprueban sin cambios** en la revisión del responsable.",
          "**Cotizaciones ganadas sobre enviadas,** antes y después, para ver si responder más rápido vende más.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con estos tres números, en dos meses se sabe si el cambio vale la pena. Y si el porcentaje de cotizaciones aprobadas sin cambios es bajo, el problema suele estar en la planilla de costos o en las reglas de cotización, no en la herramienta: conviene revisar esos datos antes de cambiar de producto o abandonar la prueba.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito el plan Team para hacer esto?** Para usar el paquete de Anthropic, sí, porque viene en los planes de equipo de Claude. Pero para empezar con cotizaciones a partir de planillas, alcanza cualquier plan de empresa de ChatGPT, Claude o Gemini: lo que importa es tener los costos ordenados, las reglas de cotización escritas y una persona que apruebe cada precio.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si mi sistema de gestión no se conecta con nada?** Se puede trabajar con exportaciones a planilla: una vez por semana, o cuando se actualizan los costos, se exporta la información necesaria y se carga en el proyecto de IA. También existen herramientas de IA que usan la computadora como una persona, aunque conviene empezar por lo más simple y ver si la tarea vale la pena.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tarea de una fábrica conviene resolver primero con IA?** Casi siempre, las cotizaciones: se repiten, tienen un resultado claro, su demora cuesta ventas y dependen de pocas personas. Si los presupuestos tardan días porque hay que buscar costos y armar el documento, ahí hay un ahorro grande. Después vienen los reportes de calidad, los pedidos a proveedores y los resúmenes de producción.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro cargar planos o especificaciones de clientes?** Con cuidado. La información técnica de los clientes suele ser confidencial, y algunos contratos lo dicen expresamente. Conviene usar un plan de empresa, cargar sólo lo necesario para la tarea y revisar los contratos antes. Si un cliente prohíbe compartir sus planos con herramientas externas, esa cotización se hace sin IA.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo puede ahorrar una industria PyME?** Depende de la tarea y de cómo se hace hoy. En cotizaciones, el ahorro suele estar en buscar costos y armar el documento, no en el cálculo. La única forma de saberlo es medir: cuánto tarda hoy una cotización típica y cuánto tarda con el borrador de la IA más la revisión, durante dos semanas.",
      },
      {
        tipo: "parrafo",
        texto:
          "En las industrias que acompañamos en el [Programa INTEGRA](/programa-integra), cotizaciones y compras suelen estar entre las primeras tareas que miramos. Hay más en la lista de [15 tareas donde aplicar IA, área por área](/blog/15-ejemplos-reales-de-ia-aplicada-a-pymes). El primer paso es una Consultoría Estratégica Gratuita.",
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
    fecha: "2026-10-19",
    fechaLabel: "19 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "En diciembre las consultas por WhatsApp se multiplican y el equipo es el mismo. Qué se puede preparar en noviembre para responder rápido sin contratar a nadie: preguntas frecuentes escritas, respuestas armadas, IA que redacta y una persona que aprueba. Y qué cuesta hoy un agente en WhatsApp.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a comercios y empresas de servicios que reciben muchas consultas por WhatsApp en las fiestas.",
    claves: [
      "**Cinco pasos:** contar antes de automatizar, escribir las respuestas, elegir el nivel de automatización, definir cuándo se deriva a una persona y medir en enero.",
      "**Tres niveles:** respuestas rápidas, IA que redacta y persona que envía, o agente en WhatsApp.",
      "**Para la mayoría de las PyMEs, el segundo nivel alcanza:** rápido, sin riesgo de respuestas equivocadas.",
      "**La regla de la derivación:** reclamos, pagos y casos fuera de lo común van siempre a una persona.",
    ],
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
        texto: "Las diez consultas que más se repiten en diciembre",
      },
      {
        tipo: "parrafo",
        texto:
          "En los comercios y empresas de servicios que acompañamos, las consultas de fin de año se parecen mucho. Si tenés escritas las respuestas a estas diez, resolvés la mayor parte del volumen:",
      },
      {
        tipo: "lista",
        items: [
          "**Horarios de atención** en las fiestas y los días hábiles entre el 24 y el 2.",
          "**Si llega antes del 24 o del 31,** según la zona.",
          "**Stock** de los productos más pedidos.",
          "**Formas de pago** y cuotas vigentes.",
          "**Cambios y devoluciones** de regalos, con plazos.",
          "**Retiro en el local** y horarios de retiro.",
          "**Costo de envío** por zona.",
          "**Facturación:** si hacen factura A o B.",
          "**Seguimiento de un pedido** ya hecho.",
          "**Envoltorio para regalo** o tarjeta.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Una instrucción para el segundo nivel",
      },
      {
        tipo: "cita",
        texto:
          "Sos parte del equipo de atención de [empresa]. Con las respuestas frecuentes cargadas en este proyecto, prepará una respuesta corta y cordial a este mensaje de un cliente. Usá sólo la información de las respuestas; si la pregunta no está cubierta, decí «Esto lo consulto y te respondo» y marcalo para una persona. Nunca confirmes stock, precios especiales ni fechas de entrega que no estén en las respuestas.",
      },
      {
        tipo: "parrafo",
        texto:
          "La persona que atiende copia el mensaje del cliente, recibe el borrador, lo revisa y lo envía. Lo explicamos completo en la [guía de atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes). Si estás evaluando un agente automático, mirá también [Meta Business Agent: qué es y qué revisar](/blog/meta-business-agent-whatsapp-que-es-que-revisar) y [cuánto sale un bot de WhatsApp con IA](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo organizar al equipo durante el pico",
      },
      {
        tipo: "parrafo",
        texto:
          "Las respuestas escritas y la IA ayudan, pero en diciembre también importa cómo se reparte el trabajo. Estas reglas simples evitan que las consultas se pierdan entre varias personas:",
      },
      {
        tipo: "lista",
        items: [
          "**Una persona a cargo de WhatsApp en cada turno,** con nombre y horario, para que nadie suponga que otro ya respondió.",
          "**Etiquetas en WhatsApp Business** para marcar las conversaciones: nueva, en espera de stock, derivada, resuelta.",
          "**Una revisión al cierre de cada día** de las conversaciones sin responder, para que ninguna quede para el día siguiente.",
          "**Un lugar para anotar las preguntas nuevas** que no estaban en las respuestas escritas, que se suman a la lista al día siguiente.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con estas reglas, la IA rinde más, porque cada borrador lo revisa alguien que sabe que esa conversación es suya. Sin ellas, aunque las respuestas salgan rápido, siempre hay clientes que quedan sin respuesta porque cada uno pensó que lo había contestado otro.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con los mensajes fuera de horario",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas consultas de diciembre llegan de noche o en feriados. Un mensaje de ausencia bien escrito, con los horarios de atención, las respuestas a las tres preguntas más comunes y el aviso de cuándo se va a responder, resuelve buena parte sin ninguna automatización. Pedile a la IA que lo redacte con el tono de tu empresa y revisalo antes de cargarlo: es un trabajo de diez minutos que ahorra muchas consultas repetidas.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si querés ir un paso más allá, sumá al mensaje de ausencia un enlace a una página con las preguntas frecuentes de fin de año: horarios de las fiestas, fechas límite de envío y políticas de cambio de regalos. Esa misma página sirve para responder por correo y por redes, y le da a la IA una fuente clara de información para los borradores.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo cargar las respuestas en ChatGPT o Claude?** Sí, en un proyecto o en instrucciones guardadas, para que cada borrador use la misma información. Si vas a pegar consultas con datos de clientes, como nombres, direcciones o números de pedido, usá un plan de empresa y no una cuenta personal. Y actualizá las respuestas cuando cambien horarios, precios o condiciones de envío.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿El cliente se da cuenta de que respondió una IA?** En el segundo nivel no hace falta avisar, porque la respuesta la revisa y la envía una persona: la IA sólo prepara el borrador. Si usás un agente automático que responde solo, conviene decirlo al principio de la conversación. Avisar genera confianza y evita enojos cuando el cliente necesita hablar con una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene un agente automático para diciembre?** Para la mayoría de las PyMEs, no en el primer diciembre. Armar un agente bien probado lleva semanas, y en el pico de consultas un error se multiplica rápido. El segundo nivel —la IA redacta y una persona envía— da casi toda la velocidad sin el riesgo. El agente se puede evaluar en enero, con los datos del pico.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo sé cuántas consultas recibo?** Contalas durante una semana normal de noviembre: cuántos mensajes llegan por día, de qué temas y cuánto tarda el equipo en responder. Con esa base, se puede estimar el pico de diciembre y saber qué respuestas escribir primero. Sin contar antes, es imposible saber si la IA ayudó o no.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago en enero con lo aprendido?** Medir: cuántas consultas llegaron, cuánto se tardó en responder, cuántas resolvieron las respuestas escritas y cuántas tuvieron que ir a una persona. Con esos datos, se ajustan las respuestas, se suman las preguntas que faltaron y se decide si conviene pasar a un nivel más automático para el próximo pico.",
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
