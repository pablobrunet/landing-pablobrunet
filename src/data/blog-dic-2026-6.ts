/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 6) — NOVEDADES DE LAS EMPRESAS
   Formato de cada artículo: recuadro "En resumen" (para quién + claves),
   noticia con fecha y fuente, qué cambia para una PyME argentina, pasos
   ordenados según el Método INTEGRA, preguntas frecuentes de 50 a 80
   palabras y fuentes al pie. Sólo lo confirmado en fuentes; lo que queda
   abierto se vuelve una acción para el lector.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic6: Post[] = [
  /* =================================================================
     N1 — DOTS EN TODOS LOS PLANES PAGOS: CÓMO ARMAR EL PRIMERO
     ================================================================= */
  {
    slug: "dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa",
    titulo: "Dots ya está en ChatGPT Plus: cómo armar el primero para tu empresa, paso a paso (diciembre de 2026)",
    tituloSeo: "Dots en ChatGPT Plus: cómo armar el primero (2026)",
    categoria: "Novedades",
    fecha: "2026-12-04",
    fechaLabel: "4 de diciembre de 2026",
    lectura: "10 min de lectura",
    resumen:
      "Desde el 2 de diciembre de 2026, los dots de ChatGPT —asistentes que siguen trabajando cuando cerrás la conversación— están en los planes Plus, Pro y Business de todo el mundo. Qué son, qué conviene encargarles primero en una PyME, qué permisos darles y cómo saber en dos semanas si sirven.",
    paraQuien: PARA + " Sirve si ya pagás ChatGPT Plus o Business y querés sacarle provecho a dots sin regalarle acceso a todo.",
    claves: [
      "**Qué cambió:** el 2 de diciembre OpenAI habilitó dots en Plus en todo el mundo, además de Pro y Business. En Enterprise vienen activados.",
      "**Para qué sirven:** tareas que se repiten y se revisan, como el resumen de la mañana, el seguimiento de presupuestos o el aviso de vencimientos.",
      "**Qué cuidar:** conectar sólo las cuentas que la tarea necesita y dejar que el dot proponga, pero que una persona apruebe antes de enviar.",
      "**Cómo decidir:** dos semanas de prueba con una sola tarea, contando minutos ahorrados y errores, y una decisión al final: seguir, ajustar o soltar.",
    ],
    img: "/images/blog/dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa.jpg",
    imgLabel: "/images/blog/dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "El 2 de diciembre de 2026 OpenAI [anunció que lleva dots a ChatGPT Plus en todo el mundo](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/). Hasta ese día estaban reservados a los planes más caros. Ahora están en Plus, Pro, Business Standard y Business Premium, y vienen activados por defecto en Enterprise. Para una PyME argentina que ya paga ChatGPT Plus, quiere decir que tiene a mano una herramienta nueva sin pagar un peso más.",
      },
      {
        tipo: "parrafo",
        texto:
          "La pregunta no es si activarlo: es **qué encargarle primero y con qué permisos**. Un dot puede leer tu correo, tu calendario y tus archivos si se lo permitís. Bien usado, te ahorra el rato de cada mañana en el que juntás pendientes. Mal usado, es una persona más con acceso a todo y sin instrucciones claras. Esta guía va paso a paso, con el mismo orden que usamos en el [Método INTEGRA](/programa-integra): primero se ordena, después se elige, se prueba y se decide.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué es un dot, en una oración",
      },
      {
        tipo: "parrafo",
        texto:
          "Un dot es un asistente de ChatGPT que **sigue trabajando cuando cerrás la conversación**. OpenAI lo describe como un asistente personal que puede hacerse cargo de responsabilidades que duran en el tiempo. Corre en una computadora en la nube, puede usar las aplicaciones que conectes —correo, calendario, Google Drive— y los complementos de ChatGPT. Se le puede hablar desde ChatGPT y también desde Slack.",
      },
      {
        tipo: "parrafo",
        texto:
          "La diferencia con el ChatGPT de siempre es la iniciativa. El chat espera a que preguntes. El dot revisa, detecta algo y te avisa, o te deja un borrador listo. El ejemplo que da la propia OpenAI lo resume bien: **redacta un correo y espera tu aprobación para enviarlo**. Esa espera es la parte más importante para una empresa. Si querés la explicación de fondo, tenemos una nota sobre [qué es un agente de IA y en qué se diferencia de un chatbot](/blog/que-es-agente-ia-diferencia-chatbot).",
      },
      {
        tipo: "tabla",
        titulo: "Quién tiene dots desde el 2 de diciembre de 2026",
        columnas: ["Plan de ChatGPT", "¿Tiene dots?", "Detalle"],
        filas: [
          ["Plus", "Sí, en todo el mundo", "Incluido en el plan, con uso ampliado por un tiempo"],
          ["Pro", "Sí", "Incluido en el plan"],
          ["Business Standard y Premium", "Sí", "En todos los tipos de puesto de Business"],
          ["Enterprise", "Sí, activado por defecto", "Sin costo extra hasta el 13 de enero de 2027; se cobra desde el 14"],
          ["Free y Go", "No figuran en el anuncio", "Si los usás, hoy dots no está entre lo incluido"],
        ],
        fuente: "OpenAI — Bringing dots to more people in ChatGPT, 2 de diciembre de 2026.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un detalle del uso: charlar con el dot no tiene costo aparte, pero si el dot arranca una tarea en ChatGPT Work o en Codex —por ejemplo, analizar archivos—, ese trabajo **se descuenta del uso que incluye tu plan**, como cualquier otra tarea. Si tu equipo ya llega justo al límite de mensajes, tenelo en cuenta antes de encargarle tareas pesadas.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: ordenar el punto de partida (antes de tocar nada)",
      },
      {
        tipo: "parrafo",
        texto:
          "El error más común con dots va a ser el mismo de siempre: activarlo y preguntarse «¿y ahora qué le pido?». Antes de abrirlo, anotá en una hoja tres cosas que se repiten todas las semanas y que te comen tiempo de juntar información. No de pensar ni de decidir: de juntar. En una PyME suelen ser estas:",
      },
      {
        tipo: "lista",
        items: [
          "**El resumen de la mañana:** qué correos de clientes quedaron sin respuesta, qué reuniones hay hoy y qué venció ayer.",
          "**El seguimiento de presupuestos:** qué cotizaciones se mandaron hace más de una semana y no tuvieron respuesta.",
          "**Los vencimientos:** pagos a proveedores, renovaciones de servicios, entregas comprometidas en el calendario.",
          "**La preparación de reuniones:** qué se habló la última vez con ese cliente y qué quedó pendiente.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu equipo nunca hizo este ejercicio, el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero) te lleva una hora y sirve para esto y para cualquier otra herramienta de IA que aparezca el mes que viene.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: elegir una sola tarea para empezar",
      },
      {
        tipo: "parrafo",
        texto:
          "De la lista, quedate con **una**. La mejor primera tarea para un dot cumple tres condiciones: pasa seguido (al menos una vez por semana), el resultado se puede revisar en dos minutos y un error no le llega a un cliente. El resumen de la mañana cumple las tres. Responder correos de clientes por su cuenta, no: ahí un error sale de la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "Escribí la instrucción como se la darías a una persona nueva que entra a trabajar el lunes: qué tiene que mirar, qué tiene que dejar afuera, cómo querés recibirlo y qué hacer si no está seguro. Te dejamos un ejemplo para adaptar:",
      },
      {
        tipo: "cita",
        texto:
          "Todos los días hábiles a las 8, revisá mi correo y mi calendario. Haceme una lista corta con: correos de clientes de las últimas 48 horas sin respuesta, reuniones de hoy con lo que quedó pendiente de la anterior y presupuestos enviados hace más de 7 días sin respuesta. No respondas ni envíes nada. Si algo no te queda claro, marcalo con un signo de pregunta.",
      },
      {
        tipo: "parrafo",
        texto:
          "La [plantilla de instrucciones en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia) te sirve para escribir esta y las siguientes. Guardá la versión final en un documento compartido: si mañana la usa otra persona del equipo, no tiene que empezar de cero.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: darle los permisos justos",
      },
      {
        tipo: "parrafo",
        texto:
          "Acá está la decisión más importante, y no es técnica. Un dot puede conectarse con el correo, el calendario y Drive. La regla que usamos con las empresas que acompañamos es **conectar sólo lo que la tarea necesita**. Para el resumen de la mañana alcanzan el correo y el calendario; Drive no hace falta. Cuantas menos cuentas conectadas, menos cosas pueden salir mal.",
      },
      {
        tipo: "lista",
        items: [
          "**Usá la cuenta de la persona que hace la tarea,** no una cuenta compartida de la empresa con acceso a todo.",
          "**Dejá el envío siempre con aprobación.** El dot propone; una persona lee y aprieta enviar.",
          "**No le pases contraseñas por el chat.** Las conexiones se hacen desde la configuración de ChatGPT, no escribiendo claves en una conversación.",
          "**Si están en ChatGPT Business,** hablá con quien administra la cuenta antes de conectar el correo de la empresa. Las reglas de qué se puede conectar conviene que sean las mismas para todos.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si en tu empresa todavía no hay reglas escritas sobre qué datos se pueden subir a una herramienta de IA, este es el momento de escribirlas. Entran en [una página](/blog/politica-de-uso-de-ia-en-una-pagina), y tenemos una nota sobre [si es seguro subir datos de la empresa a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: probar dos semanas y medir",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de arrancar, anotá cuánto tiempo te lleva hoy esa tarea. Si el resumen de la mañana te lleva 25 minutos, ese es el número para comparar. Durante dos semanas, cada día anotá en una planilla tres datos: cuánto tardaste en revisar lo que dejó el dot, si se le escapó algo importante y si dijo algo que no era cierto.",
      },
      {
        tipo: "tabla",
        titulo: "Planilla de prueba de dos semanas (ejemplo)",
        columnas: ["Día", "Minutos sin dot", "Minutos revisando al dot", "¿Se le escapó algo?", "¿Inventó algo?"],
        filas: [
          ["Lunes", "25", "6", "No", "No"],
          ["Martes", "25", "5", "Un correo de un cliente nuevo", "No"],
          ["Miércoles", "25", "4", "No", "No"],
          ["…", "…", "…", "…", "…"],
        ],
        fuente: "Ejemplo ilustrativo. Completala con tus propios datos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con diez días hábiles cargados ya podés decidir con números. Si cada mañana te ahorra 15 o 20 minutos, son entre 5 y 7 horas por mes de una persona. Tenemos una nota sobre [cómo calcular cuánto tiempo ahorra una tarea sin hacerte trampa con los números](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: decidir y pasar a la siguiente",
      },
      {
        tipo: "parrafo",
        texto:
          "Al final de las dos semanas, la prueba se cierra con una de tres palabras: **seguir** (funciona, queda como forma de trabajo), **ajustar** (funciona a medias; se corrige la instrucción y se prueba una semana más) o **soltar** (no ahorra o se equivoca demasiado). Soltar también es un buen resultado: sabés algo que antes no sabías y no seguís pagando atención en algo que no rinde. Lo explicamos en [cómo descartar una iniciativa de IA con evidencia](/blog/descartar-una-iniciativa-de-ia-con-evidencia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la primera tarea quedó, recién ahí sumá la segunda. El seguimiento de presupuestos suele ser buena candidata, porque detrás hay plata: una cotización que nadie siguió es una venta que se enfría.",
      },
      {
        tipo: "subtitulo",
        texto: "Tres errores que vamos a ver mucho este verano",
      },
      {
        tipo: "lista",
        items: [
          "**Encargarle cinco tareas el primer día.** Cuando algo sale mal, no sabés cuál fue. Una por vez.",
          "**Dejar que envíe sin aprobación «porque ya anda bien».** Anda bien hasta el día que le responde a un cliente con el precio viejo. La aprobación cuesta segundos.",
          "**Que lo use una sola persona y nadie más sepa cómo.** Si esa persona se va de vacaciones en enero, el resumen deja de existir. Por eso la instrucción va a un documento compartido. Lo contamos en [si el experto en IA se va, se cae todo](/blog/adopcion-de-ia-sin-depender-de-una-persona).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué pasa con Claude, Gemini y Grok",
      },
      {
        tipo: "parrafo",
        texto:
          "OpenAI no es la única que lanzó asistentes de este tipo. Anthropic tiene Claude Duet (por ahora en lista de espera y sólo en Estados Unidos) y xAI sacó Grok Bot 1.0 en noviembre. Los comparamos en [Dots, Claude Duet y Grok Bot: cuál le sirve a una PyME](/blog/dots-claude-duet-grok-bot-comparados-pymes). Si tu empresa ya trabaja con ChatGPT Plus o Business, dots es el que tenés más a mano: empezá por ahí.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Dots está disponible en Argentina?** Sí, para quien tiene ChatGPT Plus. El anuncio de OpenAI del 2 de diciembre de 2026 dice que dots llega a Plus en todo el mundo, y que también está en Pro, Business Standard y Business Premium. Si tenés Plus y todavía no lo ves en tu cuenta, puede ser que la habilitación vaya llegando de a poco; revisalo en los próximos días antes de pensar en cambiar de plan.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta usar dots en ChatGPT?** No tiene un precio aparte: viene incluido en Plus, Pro y Business, con un uso ampliado por un tiempo según OpenAI. Lo que sí hay que mirar es que las tareas que el dot arranca en ChatGPT Work o en Codex se descuentan del uso que trae tu plan, como cualquier otra. En Enterprise se puede probar sin costo extra hasta el 13 de enero de 2027.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tarea conviene darle primero a un dot en una PyME?** Una que se repita al menos una vez por semana, que se revise en dos minutos y en la que un error no le llegue a un cliente. El resumen de la mañana —correos sin responder, reuniones del día y presupuestos sin respuesta— cumple las tres condiciones. Responder clientes por su cuenta, no: ahí un error sale de la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro conectar el correo de la empresa a un dot?** Puede serlo si se hace con criterio. Conectá sólo las cuentas que la tarea necesita, usá la cuenta de quien hace la tarea y no una compartida, y dejá cualquier envío con aprobación de una persona. Si están en ChatGPT Business, que quien administra la cuenta defina qué se puede conectar, y escribí la regla en la política de uso de IA de la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo sé si el dot realmente me ahorra tiempo?** Medí antes y después. Anotá cuánto te lleva hoy la tarea y, durante dos semanas, cuánto tardás en revisar lo que deja el dot, si se le escapó algo y si dijo algo falso. Con diez días hábiles cargados ya tenés un número. Si ahorra 15 minutos por día, son unas 5 horas por mes de una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar dots si tengo ChatGPT gratis o Go?** Según el anuncio del 2 de diciembre de 2026, no: los planes incluidos son Plus, Pro, Business Standard, Business Premium y Enterprise. Si hoy usás la versión gratuita, conviene primero ordenar qué tareas harías con un dot y recién después evaluar si vale la pena pasar a Plus. Tenemos una nota sobre qué se puede hacer gratis y cuándo conviene pagar.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — Bringing dots to more people in ChatGPT (2 de diciembre de 2026)", url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/" },
        ],
      },
    ],
  },

  /* =================================================================
     N2 — GROK BOT DE XAI
     ================================================================= */
  {
    slug: "grok-bot-xai-que-es-cuanto-cuesta-pyme",
    titulo: "Grok Bot de xAI: qué es, cuánto cuesta y si le sirve a una PyME argentina (diciembre de 2026)",
    tituloSeo: "Grok Bot de xAI: qué es y si le sirve a una PyME",
    categoria: "Novedades",
    fecha: "2026-11-19",
    fechaLabel: "19 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "El 11 de noviembre de 2026 xAI sacó de prueba a Grok Bot y lo presentó como un compañero de trabajo con IA: se comparte en equipo, entra a Slack, Teams y videollamadas, y toma tareas sin que se las pidan. Qué hace, en qué planes está y qué preguntas hacerse antes de sumarlo en una PyME.",
    paraQuien: PARA + " Sirve si tu equipo trabaja en Slack o Microsoft Teams y estás comparando asistentes que trabajan solos.",
    claves: [
      "**Qué es:** el asistente de xAI que trabaja en segundo plano, con su propia computadora en la nube. La versión 1.0 salió el 11 de noviembre de 2026.",
      "**Lo nuevo para equipos:** bots compartidos en Slack y Microsoft Teams, que pueden sumarse a videollamadas y aprender de lo que el equipo les enseña.",
      "**Planes:** no está en los planes gratuitos; arranca en el plan Premium de unos 30 dólares por mes, y para equipos hay plan Teams y Enterprise.",
      "**Antes de sumarlo:** ¿tu equipo ya usa Slack o Teams?, ¿quién aprueba lo que el bot aprende? y ¿qué tarea concreta le vas a dar?",
    ],
    img: "/images/blog/grok-bot-xai-que-es-cuanto-cuesta-pyme.jpg",
    imgLabel: "/images/blog/grok-bot-xai-que-es-cuanto-cuesta-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "El 11 de noviembre de 2026 xAI, la empresa de Elon Musk que hace Grok, [anunció Grok Bot 1.0](https://kju.ai/story/xai-says-grok-bot-1-0-is-out-of-beta) y lo dio por terminado de probar: venía en versión de prueba desde agosto. La presentación lo describe como «compañeros de trabajo con IA» que trabajan junto a todo el equipo. Es la respuesta de xAI a los dots de ChatGPT y a Claude Duet de Anthropic.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para una PyME argentina, la pregunta útil no es si Grok Bot es mejor o peor que los otros. Es más concreta: **¿hay alguna tarea de mi empresa que hoy se haga a mano y que un bot compartido en el chat del equipo pueda resolver?** Si la respuesta es sí, vale la pena mirarlo. Si no, no hace falta correr detrás de cada lanzamiento.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué es Grok Bot",
      },
      {
        tipo: "parrafo",
        texto:
          "Grok Bot es un asistente que **trabaja en segundo plano**, con su propia computadora en la nube. Puede usar el navegador —incluso entrar a sitios con usuario y contraseña—, armar documentos y presentaciones, y conectarse con Gmail, Google Calendar y GitHub. La diferencia con el chat de Grok es que no espera a que le escribas: puede detectar un vencimiento y preparar materiales antes de que se los pidas.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué trae la versión 1.0 para un equipo",
      },
      {
        tipo: "lista",
        items: [
          "**Bots compartidos.** Un bot no es de una sola persona: se comparte con el equipo y se le habla desde Slack o Microsoft Teams.",
          "**Entra a las reuniones.** Se lo puede invitar a una videollamada, sigue la conversación y trae contexto de charlas anteriores.",
          "**Toma tareas sin que se las pidan.** Detecta plazos y prepara cosas por su cuenta. Para eso tiene una revisión automática: pregunta antes de hacer una tarea que nadie le pidió.",
          "**Aprende del equipo, con control.** Lo que el equipo le enseña pasa por la aprobación de un dueño o administrador antes de quedar guardado.",
          "**Compras con aprobación.** Si una tarea implica pagar algo, igual pide permiso. Y si le negás una acción, se frena y no la vuelve a intentar hasta que le escribas de nuevo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Estos controles son la parte más interesante para una empresa. El riesgo de los asistentes que trabajan solos no es que sean poco inteligentes: es que hagan algo que nadie autorizó. Que el bot pregunte antes de actuar por su cuenta y que los aprendizajes pasen por una persona responsable es exactamente lo que le pediríamos a cualquier herramienta de este tipo.",
      },
      {
        tipo: "subtitulo",
        texto: "En qué planes está y cuánto cuesta",
      },
      {
        tipo: "tabla",
        titulo: "Grok Bot por plan (noviembre de 2026)",
        columnas: ["Plan", "¿Incluye Grok Bot?", "Precio aproximado"],
        filas: [
          ["Gratis y Plus", "No", "—"],
          ["Premium", "Sí", "30 dólares por mes"],
          ["Super", "Sí", "100 dólares por mes"],
          ["Ultra", "Sí (incluye reuniones)", "200 dólares por mes"],
          ["Teams", "Sí, con bots compartidos y reuniones", "Desde 30 dólares por usuario por mes"],
          ["Enterprise", "Sí, con bots compartidos y reuniones", "A medida"],
        ],
        fuente: "Resumen de planes publicado por Tech Jacks Solutions y kju.ai a partir de las páginas de xAI, noviembre de 2026. Confirmá el precio vigente en x.ai antes de contratar.",
      },
      {
        tipo: "parrafo",
        texto:
          "El uso funciona con una bolsa semanal que se comparte entre el chat, las imágenes, la voz y el bot, y que se renueva cada semana; si se termina, se puede comprar más. Para una PyME eso significa que **el costo real depende de cuánto lo usen**, no sólo del abono. Antes de pasar a un plan de equipo, probá una semana con una persona y mirá cuánto de la bolsa consume una tarea típica.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si estás comparando con lo que ya pagás: [ChatGPT, Gemini o Claude, cuál conviene para tu empresa](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre) y [cuánto cuesta implementar IA en una PyME](/blog/cuanto-cuesta-implementar-ia-pyme-2026) te dan el marco para no terminar pagando dos o tres herramientas que hacen lo mismo.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Le sirve a una PyME argentina? Cuatro preguntas para decidir",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. ¿Tu equipo ya trabaja en Slack o Microsoft Teams?** La gracia de la versión 1.0 es el bot compartido dentro del chat del equipo. En muchas PyMEs argentinas el equipo se coordina por WhatsApp, no por Slack ni Teams. Si es tu caso, la parte más fuerte de Grok Bot te queda lejos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. ¿Ya pagás otra herramienta que hace lo mismo?** Si tu empresa tiene ChatGPT Plus o Business, ya tiene dots incluidos desde el 2 de diciembre. Sumar Grok Bot sólo tiene sentido si resuelve algo que el otro no. Tenemos una nota sobre [por qué tu PyME paga suscripciones de IA que no usa](/blog/auditar-suscripciones-de-ia-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. ¿Quién aprueba lo que el bot aprende?** Grok Bot pide que un dueño o administrador apruebe lo que el equipo le enseña. Eso exige que haya una persona con tiempo para hacerlo. Si nadie lo va a revisar, el control existe en el papel pero no en la práctica.",
      },
      {
        tipo: "parrafo",
        texto:
          "**4. ¿Qué tarea concreta le vas a dar?** «Para ver qué hace» no es una tarea. «Preparar el resumen de cada reunión semanal de ventas con los pendientes de cada vendedor» sí lo es. Sin una tarea con nombre, cualquier asistente termina siendo un gasto más.",
      },
      {
        tipo: "subtitulo",
        texto: "Una prueba de dos semanas, paso a paso",
      },
      {
        tipo: "parrafo",
        texto:
          "Si las cuatro respuestas te dan luz verde, probalo como probamos cualquier herramienta en el [Método INTEGRA](/programa-integra): una tarea, una persona responsable, dos semanas y una decisión al final.",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí una tarea del equipo, no personal.** Por ejemplo, el resumen de la reunión semanal o la preparación de la agenda con los pendientes de la semana anterior.",
          "**Contratá un solo puesto primero.** El plan Premium alcanza para probar si el bot entiende tu forma de trabajar; el plan Teams viene después.",
          "**Conectá sólo lo necesario.** Si la tarea es el resumen de reuniones, el calendario alcanza; el correo de toda la empresa no hace falta.",
          "**Medí:** minutos que se ahorran por semana, errores detectados y cuánto de la bolsa semanal consume.",
          "**Decidí:** seguir, ajustar o soltar. Si seguís, recién ahí pensá en el plan de equipo.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no conviene hacer",
      },
      {
        tipo: "lista",
        items: [
          "**Darle acceso al correo de toda la empresa para probar.** Los bots pueden entrar a sitios con tus credenciales: cuantas menos cuentas, menos riesgo.",
          "**Dejar que compre o pague sin mirar.** Aunque pida aprobación, la aprobación tiene que leerse, no aceptarse de memoria.",
          "**Sumarlo porque es lo último.** En noviembre salieron GPT-6.2, Claude Fable 5.2 y Gemini 4 Neon. Si cada mes se cambia de herramienta, el equipo no aprende ninguna. Lo explicamos en [qué modelo de IA usar para cada tarea](/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué mirar en el resumen de cuenta antes de decidir",
      },
      {
        tipo: "parrafo",
        texto:
          "Como el uso sale de un fondo semanal compartido, conviene revisar durante la prueba cuánto de ese fondo consumen las tareas del bot y si alcanza para el resto del trabajo del equipo con Grok. Si el bot consume la mayor parte del fondo, el costo real es mayor que el precio del plan, porque obliga a pasar a uno superior. Anotá ese consumo cada semana: es el dato que más pesa a la hora de comparar con otras opciones.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es Grok Bot?** Es el asistente de xAI, la empresa que hace Grok, que trabaja en segundo plano con su propia computadora en la nube. Puede navegar, armar documentos y conectarse con Gmail, Calendar y GitHub. La versión 1.0, del 11 de noviembre de 2026, agregó bots que se comparten en equipo, se usan desde Slack y Microsoft Teams y se pueden invitar a videollamadas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta Grok Bot?** No está en los planes gratuitos. Según el resumen de planes publicado en noviembre de 2026, el más barato que lo incluye es Premium, de unos 30 dólares por mes; siguen Super (100) y Ultra (200). Para equipos está el plan Teams, desde 30 dólares por usuario, y Enterprise a medida. El uso sale de una bolsa semanal, así que confirmá el precio vigente en x.ai antes de contratar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Grok Bot funciona con WhatsApp?** Lo que xAI presentó en la versión 1.0 son bots que trabajan dentro de Slack, Microsoft Teams y videollamadas. WhatsApp no figura entre esos lugares. Para una PyME argentina que se coordina por WhatsApp, esto pesa: la parte más fuerte de Grok Bot, el bot compartido en el chat del equipo, sólo se aprovecha si el equipo ya trabaja en Slack o Teams.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es mejor Grok Bot o los dots de ChatGPT?** Depende de dónde trabaja tu equipo y de qué ya pagás. Si tenés ChatGPT Plus o Business, los dots ya están incluidos desde el 2 de diciembre y no suman costo. Grok Bot se destaca en el trabajo compartido dentro de Slack o Teams. Antes de elegir, definí una tarea concreta y probá con esa; la comparación en abstracto no sirve para decidir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro darle acceso a Grok Bot a las cuentas de la empresa?** Tiene controles útiles: pregunta antes de hacer tareas que nadie le pidió, pide permiso para comprar, se frena si le negás una acción y lo que aprende pasa por un responsable. Igual conviene conectar sólo lo que la tarea necesita, usar la cuenta de quien hace la tarea y tener escrito qué datos de la empresa pueden entrar a una herramienta de IA.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "kju.ai — xAI says Grok Bot 1.0 is out of beta (noviembre de 2026)", url: "https://kju.ai/story/xai-says-grok-bot-1-0-is-out-of-beta" },
          { label: "Tech Jacks Solutions — Introducing Grok Bot 1.0: what it is and who can use it", url: "https://techjacksolutions.com/ai-tools/grok/introducing-grok-bot-1-0/" },
        ],
      },
    ],
  },

  /* =================================================================
     N3 — GEMINI 4 NEON
     ================================================================= */
  {
    slug: "gemini-4-neon-que-cambia-para-una-pyme",
    titulo: "Gemini 4 Neon: qué cambia para una PyME que usa Gemini o Google Workspace (noviembre de 2026)",
    tituloSeo: "Gemini 4 Neon: qué cambia para una PyME (2026)",
    categoria: "Novedades",
    fecha: "2026-11-25",
    fechaLabel: "25 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Google lanzó Gemini 4 Neon el 18 de noviembre de 2026: un modelo pensado para responder rápido en trabajo que exige razonar, con menos errores inventados según Google. Dónde está disponible, qué cambia en el día a día de una PyME que usa Gemini o Workspace y tres tareas para probarlo esta semana.",
    paraQuien: PARA + " Sirve si tu empresa trabaja con Gmail, Drive y Gemini, o si estás eligiendo entre Gemini, ChatGPT y Claude.",
    claves: [
      "**Qué es:** el modelo nuevo de Google, del 18 de noviembre de 2026, que combina buen razonamiento con respuestas rápidas.",
      "**Dónde está:** en la app de Gemini para quienes pagan Google AI Pro o Ultra, en Gemini para empresas y en la API para quien desarrolla.",
      "**Qué cambia en una PyME:** análisis de planillas, resúmenes de documentos largos y borradores de propuestas, más rápido y con menos datos inventados según Google.",
      "**Cómo decidir:** probalo con tres tareas reales y comparalo con lo que ya usás; cambiar de modelo no reemplaza ordenar el trabajo.",
    ],
    img: "/images/blog/gemini-4-neon-que-cambia-para-una-pyme.jpg",
    imgLabel: "/images/blog/gemini-4-neon-que-cambia-para-una-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "El 18 de noviembre de 2026 Google [presentó Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/), un modelo que según la empresa trae «inteligencia de primer nivel» con respuestas rápidas para tareas complejas de trabajo. Se suma a la familia Gemini 4, donde ya estaban Carbon e Hydrogen, y se ubica en el medio: más rápido y barato que el más potente, con un razonamiento que Google pone a la altura de los mejores.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para una PyME argentina que trabaja con Gmail, Drive y Gemini, la noticia importa por una razón concreta: **es probable que ya lo tengas disponible sin hacer nada**. Lo que sigue es qué cambia, dónde aparece y cómo probarlo sin perder una semana.",
      },
      {
        tipo: "subtitulo",
        texto: "Dónde está disponible Gemini 4 Neon",
      },
      {
        tipo: "tabla",
        titulo: "Dónde aparece Gemini 4 Neon",
        columnas: ["Dónde", "Quién lo tiene", "Para qué sirve en una PyME"],
        filas: [
          ["App de Gemini", "Suscriptores de Google AI Pro y Ultra", "El uso diario: escribir, resumir, analizar"],
          ["Gemini para empresas", "Empresas con Gemini en su cuenta de trabajo, desde el selector de modelos", "Trabajar con documentos de la empresa"],
          ["Google Antigravity", "Suscriptores pagos de Google AI Pro y Ultra", "Desarrollo de software"],
          ["API de Gemini (Google AI Studio)", "Quien desarrolla sus propias herramientas", "Bots, automatizaciones y sistemas a medida"],
        ],
        fuente: "Google — Introducing Gemini 4 Neon, 18 de noviembre de 2026.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu empresa usa Google Workspace con Gemini, fijate en el selector de modelos: ahí debería aparecer. Si no estás seguro de qué incluye tu plan, lo repasamos en [Google Workspace con Gemini: qué incluye cada plan y cuánto cuesta](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué dice Google que mejora",
      },
      {
        tipo: "lista",
        items: [
          "**Razonamiento con rapidez.** Google lo presenta como bueno para trabajo que exige pensar y responder rápido a la vez: análisis, programación, tareas de varias etapas.",
          "**Menos datos inventados.** Google afirma que en sus pruebas internas registró la tasa más baja de errores inventados de su historia. Es un dato de la propia empresa; igual hay que revisar.",
          "**Un millón de tokens de contexto.** En la práctica: puede leer documentos muy largos, o muchos juntos, sin perder el hilo.",
          "**Precio para quien desarrolla:** 3 dólares por millón de tokens de entrada y 15 por millón de salida en la API. Para quien usa la app, el precio es el de su suscripción.",
        ],
      },
      {
        tipo: "dato",
        valor: "1 millón",
        texto: "de tokens de contexto: alcanza para leer de una vez el contrato, los anexos y las últimas propuestas de un cliente, y preguntar sobre todo junto.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambia en el día a día de una PyME",
      },
      {
        tipo: "parrafo",
        texto:
          "Un modelo nuevo no cambia el trabajo por sí solo. Lo que cambia es que algunas tareas que antes salían lentas o con errores ahora pueden salir mejor. En las PyMEs que acompañamos, las tareas donde más se nota un modelo con mejor razonamiento son tres:",
      },
      {
        tipo: "parrafo",
        texto:
          "**Analizar planillas.** Pedirle que mire las ventas del trimestre y encuentre qué cliente bajó sus compras, qué producto dejó de rotar o qué semana hubo un pico raro. Un modelo que razona mejor se equivoca menos al cruzar columnas. Aun así, cualquier número que vaya a una decisión se verifica en la planilla original.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Resumir documentos largos.** Contratos, pliegos de licitación, manuales de proveedores. Con un millón de tokens de contexto, puede leerlos completos. Pedile siempre que cite la página o la cláusula de donde saca cada cosa, así lo podés controlar en segundos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Borradores de propuestas y presupuestos.** Partir de tus propuestas anteriores, tu lista de precios y el pedido del cliente para armar un primer borrador. Lo contamos en [cotizaciones en talleres metalúrgicos](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia), con la tarea y la forma de medirla.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probarlo esta semana: tres tareas, una comparación",
      },
      {
        tipo: "parrafo",
        texto:
          "La forma más rápida de saber si Gemini 4 Neon le sirve a tu empresa es compararlo con lo que ya usás, con tareas reales y no con preguntas de prueba. Te proponemos esto:",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí tres tareas que tu equipo hizo la semana pasada** con IA o a mano: un análisis de planilla, un resumen de documento y un borrador.",
          "**Hacé la misma tarea con el mismo pedido** en Gemini 4 Neon y en la herramienta que ya usan (ChatGPT, Claude o el Gemini anterior).",
          "**Puntuá cada respuesta del 1 al 5** en tres cosas: si es correcta, cuánto la tuviste que corregir y cuánto tardó.",
          "**Anotá errores concretos:** un número mal, una cláusula inventada, un nombre equivocado. Eso pesa más que el estilo.",
          "**Decidí:** si gana claramente en dos de tres tareas, vale la pena usarlo para ese tipo de trabajo. Si empata, no cambies nada.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés una forma ordenada de comparar herramientas, sin perderte entre anuncios, usá la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no cambia con un modelo nuevo",
      },
      {
        tipo: "parrafo",
        texto:
          "Noviembre de 2026 fue un mes cargado: OpenAI lanzó GPT-6.2, Anthropic sacó Claude Fable 5.2 y Google, Gemini 4 Neon. Es tentador pensar que el próximo modelo va a resolver lo que el anterior no resolvió. Casi nunca pasa. Si tu equipo usa la IA cada uno a su manera, sin instrucciones guardadas ni una forma de revisar lo que sale, un modelo más potente produce errores más convincentes, no menos trabajo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo que sí cambia los resultados es ordenar: qué tareas se hacen con IA, con qué instrucciones, quién revisa y cómo se mide. Es el trabajo que hacemos en el [Programa INTEGRA](/programa-integra), y vale igual con Gemini, ChatGPT o Claude. Para elegir el modelo según la tarea, tenemos una guía en [qué modelo de IA usar para cada tarea](/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo comparar con lo que ya usás, paso a paso",
      },
      {
        tipo: "parrafo",
        texto:
          "Si ya trabajás con otra herramienta y querés saber si Gemini 4 Neon mejora algo, la comparación más justa es con tus propias tareas:",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí una tarea donde hoy la IA falla** o necesita muchas correcciones, por ejemplo un resumen de un documento largo o un análisis de planilla.",
          "**Prepará cinco casos reales** con resultado conocido, sin datos sensibles si vas a probar desde una cuenta personal.",
          "**Usá la misma instrucción** en tu herramienta actual y en Gemini 4 Neon.",
          "**Contá cuántos resultados sirven sin corregir** y cuántos datos inventados aparecen en cada uno.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Google dice que este modelo tiene su tasa más baja de datos inventados. Esa es justamente la promesa que conviene comprobar con tus casos, porque es la que más importa en una PyME: un resumen que inventa un número o una fecha cuesta más que uno que tarda un poco más. Si la diferencia es clara en tu tarea, vale la pena considerarla; si es chica, quedate con lo que el equipo ya usa bien.",
      },
      {
        tipo: "cita",
        texto:
          "Un modelo nuevo vale lo que mejora en tus tareas, no lo que dice el gráfico del lanzamiento.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para elegir el tipo de modelo según la tarea, mirá [qué modelo de IA usar para cada tarea](/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026).",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si la empresa ya paga Google Workspace con Gemini, la prueba no cuesta nada extra: alcanza con elegir el modelo en el menú y repetir los cinco casos. Es una tarde de trabajo que responde una pregunta concreta, en lugar de una discusión basada en titulares.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es Gemini 4 Neon?** Es un modelo de inteligencia artificial de Google presentado el 18 de noviembre de 2026. Google lo describe como un modelo que combina razonamiento de primer nivel con respuestas rápidas, pensado para trabajo complejo como análisis, programación y tareas de varias etapas. Forma parte de la familia Gemini 4, junto con Carbon e Hydrogen, y tiene una ventana de contexto de un millón de tokens.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo accedo a Gemini 4 Neon desde mi empresa?** Depende de cómo uses Gemini. Si pagás Google AI Pro o Ultra, está en la app de Gemini. Si tu empresa usa Gemini para empresas, aparece en el selector de modelos. Y si desarrollás tus propias herramientas, está en la API desde Google AI Studio. Si no lo ves, revisá con quien administra la cuenta de Google de la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta Gemini 4 Neon?** Para quien lo usa desde la app o desde Workspace, no tiene un costo aparte: viene con la suscripción que ya pagás, como Google AI Pro o la edición de Workspace con Gemini. Para quien lo usa desde la API, Google publicó un precio de 3 dólares por millón de tokens de entrada y 15 dólares por millón de tokens de salida.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Gemini 4 Neon es mejor que ChatGPT o Claude para una PyME?** No hay una respuesta general. Depende de la tarea y de dónde trabaja tu equipo. Si la empresa vive en Gmail y Drive, Gemini tiene la ventaja de estar integrado. La forma seria de decidir es comparar con tres tareas reales de tu empresa y puntuar si la respuesta es correcta, cuánto hubo que corregir y cuánto tardó.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay que cambiar algo en la empresa por el lanzamiento de Gemini 4 Neon?** No hace falta cambiar de herramienta ni rehacer procesos. Lo razonable es probarlo en las tareas donde el modelo anterior fallaba, como análisis de planillas o resúmenes de documentos largos, y dejar registrado si mejora. Si tu equipo guarda sus instrucciones en una biblioteca compartida, se pueden probar en minutos con el modelo nuevo.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Google — Introducing Gemini 4 Neon (18 de noviembre de 2026)", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
        ],
      },
    ],
  },

  /* =================================================================
     N4 — CHATGPT WALLET
     ================================================================= */
  {
    slug: "chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda",
    titulo: "ChatGPT Wallet: cuando quien compra es un asistente de IA, qué tiene que preparar tu tienda (2026)",
    tituloSeo: "ChatGPT Wallet: qué preparar en tu tienda (2026)",
    categoria: "Ventas",
    fecha: "2026-11-22",
    fechaLabel: "22 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "El 13 de noviembre de 2026 OpenAI lanzó ChatGPT Wallet: los dots de ChatGPT ya pueden pagar compras por su usuario, con aprobación por huella o Face ID. Por ahora es sólo para Estados Unidos, pero muestra cómo van a comprar muchos clientes. Qué es y qué puede ordenar hoy una tienda argentina.",
    paraQuien: PARA + " Sirve especialmente a comercios, tiendas online y distribuidoras que venden a consumidores o a otras empresas.",
    claves: [
      "**Qué es:** una billetera dentro de ChatGPT con la que los dots pagan compras sin ver el número de la tarjeta. Cada compra la aprueba la persona.",
      "**Dónde está:** por ahora sólo para suscriptores de ChatGPT Pro en Estados Unidos, mayores de 18 y con tarjetas emitidas allá.",
      "**Por qué importa en Argentina:** los asistentes ya buscan y comparan productos; la compra es el paso siguiente.",
      "**Qué hacer hoy:** catálogo con datos completos, precios y stock al día, políticas de cambio y envío escritas, y el perfil de tu negocio en ChatGPT.",
    ],
    img: "/images/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda.jpg",
    imgLabel: "/images/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "El 13 de noviembre de 2026 OpenAI [presentó ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), una forma de que los agentes de ChatGPT paguen compras en nombre de su usuario. El agente recibe un permiso de pago, no el número de la tarjeta, y **cada compra la aprueba la persona con Face ID o con la huella**. Por ahora funciona a través de los dots de ChatGPT, para suscriptores de ChatGPT Pro en Estados Unidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Que no esté en Argentina no quiere decir que no te toque. Los asistentes de IA ya son el lugar donde mucha gente arranca a buscar qué comprar: lo vimos en [CyberMonday 2026: tus clientes le preguntan a la IA antes de comprarte](/blog/cybermonday-2026-compradores-usan-ia). El pago desde el asistente es el paso que faltaba. Cuando llegue, va a ganar quien tenga su información ordenada.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué es ChatGPT Wallet y cómo funciona",
      },
      {
        tipo: "lista",
        items: [
          "**Una billetera dentro de ChatGPT.** El usuario carga sus tarjetas y el dot puede usarlas para pagar una compra que le encargaron.",
          "**El agente no ve la tarjeta.** Recibe un permiso de pago, no el número. Se mantienen los beneficios de la tarjeta y las protecciones ante reclamos.",
          "**Cada compra se aprueba.** Con Face ID o huella digital. Más adelante OpenAI planea que se puedan fijar límites —de gasto, por ejemplo— para delegar compras sin aprobar una por una, pero eso todavía no está.",
          "**Con las grandes tarjetas.** American Express, Chase, Mastercard y Visa participan del lanzamiento.",
          "**OpenAI no es un banco.** La empresa aclara que no guarda el dinero de los clientes ni da servicios bancarios.",
        ],
      },
      {
        tipo: "tabla",
        titulo: "Quién puede usar ChatGPT Wallet hoy",
        columnas: ["Requisito", "Detalle"],
        filas: [
          ["Plan", "ChatGPT Pro, a través de dots"],
          ["País", "Estados Unidos"],
          ["Edad", "18 años o más"],
          ["Tarjetas", "Emitidas en Estados Unidos y elegibles"],
          ["Costo para comercios", "OpenAI no lo publicó"],
        ],
        fuente: "OpenAI — Introducing ChatGPT Wallet, 13 de noviembre de 2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Por qué le importa a una tienda argentina",
      },
      {
        tipo: "parrafo",
        texto:
          "Hasta ahora, la discusión sobre vender a través de la IA era «que la IA te recomiende». Con ChatGPT Wallet aparece algo nuevo: **el que compra puede ser el asistente**. Imaginá a un cliente que le dice a su asistente «reponé el cartucho de la impresora de la oficina al mejor precio, con entrega antes del viernes». El asistente busca, compara, elige y pide aprobación. El cliente nunca entra a tu tienda.",
      },
      {
        tipo: "parrafo",
        texto:
          "En ese escenario, gana el comercio cuya información un asistente puede leer y confiar: precio claro, stock real, plazo de entrega concreto, política de cambios escrita. Pierde el que tiene «consultar precio», fotos sin descripción y condiciones que sólo se explican por WhatsApp. No es un problema de tecnología: es de orden, y se puede empezar hoy.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué preparar hoy, paso a paso",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Catálogo con datos completos.** Cada producto con nombre claro, medidas, materiales, compatibilidades y para qué sirve. Un asistente no adivina: si la ficha no dice que el cartucho es compatible con tal impresora, no lo va a elegir. Contamos cómo hacerlo con IA sin inventar datos en [fichas de producto en tiendas online](/blog/ejemplo-tienda-online-fichas-de-producto-con-ia), paso a paso y con revisión.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. Precios y stock al día.** Un asistente que encuentra un precio viejo o un producto sin stock lo descarta, y la próxima vez va a otro lado. Si tu catálogo se actualiza a mano una vez por mes, ese es el primer arreglo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. Condiciones escritas en la web.** Envíos (a dónde, cuánto tarda, cuánto cuesta), cambios y devoluciones, medios de pago, factura A o B. Todo lo que hoy se explica por WhatsApp a cada cliente, escrito una vez en una página. Sirve para los asistentes, para Google y para tu propio equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**4. El perfil de tu negocio en ChatGPT.** OpenAI permite que los comercios reclamen su negocio dentro de ChatGPT. Lo explicamos en [Business Hub: tu negocio ya puede tener perfil dentro de ChatGPT](/blog/perfil-de-tu-negocio-en-chatgpt-business-hub). También publicó una guía para comercios que quieran vender a través de sus agentes.",
      },
      {
        tipo: "parrafo",
        texto:
          "**5. Publicaciones de Mercado Libre bien escritas.** Para muchas PyMEs argentinas, la tienda real está en Mercado Libre. Ahí también la búsqueda ya usa IA: lo contamos en [Mercado Libre busca con IA: cómo escribir publicaciones que se encuentren](/blog/mercado-libre-busqueda-con-ia-publicaciones).",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejercicio de diez minutos",
      },
      {
        tipo: "parrafo",
        texto:
          "Abrí ChatGPT, Gemini o Claude y pedile: «Busco [tu producto] en [tu ciudad], con entrega esta semana. ¿Dónde lo compro y a qué precio?». Mirá si aparecés, qué dice de vos y si los datos son correctos. Después hacé la misma pregunta por tu competencia. Lo que encuentres es tu lista de tareas: datos que faltan, precios desactualizados, condiciones que nadie escribió.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que todavía no se sabe",
      },
      {
        tipo: "parrafo",
        texto:
          "OpenAI no publicó cuánto les va a cobrar a los comercios ni cuándo llega ChatGPT Wallet a otros países. Para una tienda argentina, lo razonable es no invertir en nada específico de ChatGPT Wallet todavía y sí invertir en lo que sirve igual: catálogo ordenado y condiciones claras. Si mañana el que llega primero es Google, o Mercado Libre, o Meta, vas a estar listo igual. Repasamos el panorama completo en [comprar desde ChatGPT: qué hay hoy y qué tiene que preparar un comercio argentino](/blog/comprar-desde-chatgpt-argentina-comercio).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué datos de tu catálogo leen los asistentes",
      },
      {
        tipo: "parrafo",
        texto:
          "Un asistente que busca o compra por una persona necesita información estructurada y completa. Estos son los datos que conviene tener al día en cada producto, porque son los que un asistente usa para decidir:",
      },
      {
        tipo: "lista",
        items: [
          "**Nombre claro del producto,** con marca y modelo, sin palabras de relleno.",
          "**Precio final,** con impuestos incluidos, y si hay cuotas, cuántas y con qué recargo.",
          "**Stock real,** sincronizado con lo que hay en el depósito.",
          "**Medidas, materiales y compatibilidad,** escritos como datos y no sólo en una foto.",
          "**Tiempos y costos de envío** por zona, y si hay retiro en local.",
          "**Política de cambios y devoluciones,** visible desde la ficha.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Ninguno de estos datos es nuevo: son los mismos que necesita cualquier comprador. La diferencia es que una persona puede preguntar si falta algo, y un asistente probablemente pase al siguiente producto. Por eso, aunque ChatGPT Wallet todavía no esté disponible en Argentina, ordenar estos datos ya rinde con los compradores de hoy.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo hacerlo sin frenar la tienda",
      },
      {
        tipo: "parrafo",
        texto:
          "Empezá por los veinte productos que más venden. Exportá la información a una planilla, marcá los datos que faltan y completalos en una tarde. La IA puede ayudar a detectar faltantes y a reescribir descripciones con los datos reales, siempre con revisión. Después, seguí con los veinte siguientes cada semana. Lo explicamos en [fichas de producto en tiendas online](/blog/ejemplo-tienda-online-fichas-de-producto-con-ia), con el detalle de qué revisar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un último punto: revisá que la información de cada producto sea la misma en la tienda, en Mercado Libre y en las redes. Si un asistente encuentra dos precios o dos medidas distintas para el mismo producto, va a desconfiar de los dos o va a elegir el equivocado. La consistencia entre canales es uno de los trabajos menos vistosos y más útiles para vender con o sin asistentes que compran.",
      },
      {
        tipo: "parrafo",
        texto:
          "Vamos a actualizar esta nota cuando haya novedades sobre la llegada de estas funciones a la Argentina.",
      },
      {
        tipo: "parrafo",
        texto: "Mientras tanto, el trabajo sobre el catálogo ya rinde hoy.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es ChatGPT Wallet?** Es una billetera dentro de ChatGPT, presentada por OpenAI el 13 de noviembre de 2026, que permite que los dots —los asistentes que trabajan solos— paguen compras en nombre de su usuario. El agente recibe un permiso de pago y no ve el número de la tarjeta, y cada compra la aprueba la persona con Face ID o con su huella digital.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿ChatGPT Wallet funciona en Argentina?** No por ahora. Según OpenAI, arranca para suscriptores de ChatGPT Pro en Estados Unidos, mayores de 18 años y con tarjetas emitidas en ese país. La empresa no publicó fechas para otros países. Igual conviene prepararse, porque los asistentes de IA ya se usan en Argentina para buscar y comparar productos antes de comprar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto le cobra ChatGPT Wallet a un comercio?** OpenAI no publicó cuánto les va a cobrar a los comercios que vendan a través de sus agentes. Por eso no tiene sentido hoy invertir en una integración específica. Lo que sí rinde es ordenar el catálogo, mantener precios y stock al día y escribir las condiciones de envío y cambio, porque sirve para cualquier asistente y también para Google.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tiene que preparar una tienda para vender a asistentes de IA?** Cuatro cosas: fichas de producto con datos completos (medidas, materiales, compatibilidades), precios y stock actualizados, condiciones de envío, cambio y pago escritas en la web, y el perfil del negocio en las plataformas donde se busca. Un asistente elige lo que puede leer y verificar; lo que se explica sólo por WhatsApp, para él no existe.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro dejar que un asistente de IA compre por mí?** ChatGPT Wallet tiene controles: el agente no ve la tarjeta, cada compra se aprueba con biometría y se mantienen las protecciones de la tarjeta ante reclamos. Igual, la aprobación tiene que leerse, no aceptarse de memoria. Para compras de la empresa, conviene definir por escrito quién puede aprobar, hasta qué monto y en qué rubros.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — Introducing ChatGPT Wallet (13 de noviembre de 2026)", url: "https://openai.com/index/introducing-chatgpt-wallet/" },
          { label: "9to5Mac — OpenAI launches ChatGPT Wallet, enabling dot agents to make purchases", url: "https://9to5mac.com/2026/11/13/openai-launches-chatgpt-wallet-enabling-dot-agents-to-make-purchases/" },
        ],
      },
    ],
  },

  /* =================================================================
     N5 — META BUSINESS AGENT EN WHATSAPP
     ================================================================= */
  {
    slug: "meta-business-agent-whatsapp-que-es-que-revisar",
    titulo: "Meta Business Agent en WhatsApp: qué es y qué revisar antes de activarlo en tu PyME (2026)",
    tituloSeo: "Meta Business Agent en WhatsApp: qué revisar (2026)",
    categoria: "Herramientas",
    fecha: "2026-10-31",
    fechaLabel: "31 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Meta lanzó en junio de 2026 un agente de IA que atiende clientes desde WhatsApp Business, Instagram y Messenger: responde consultas, recomienda productos y toma reservas. Qué hace, cuánto cuesta, en qué se diferencia de un bot armado a medida y qué ordenar antes de dejarlo hablar con tus clientes.",
    paraQuien: PARA + " Sirve si tu empresa recibe muchas consultas por WhatsApp y estás pensando en automatizar parte de la atención.",
    claves: [
      "**Qué es:** un agente de IA de Meta que atiende a tus clientes en WhatsApp Business, Instagram y Messenger, con la información de tu negocio.",
      "**Dos versiones:** una para PyMEs, que se configura desde la app de WhatsApp Business, y otra para empresas grandes, que se conecta con sistemas como Shopify o Salesforce.",
      "**Costo:** según Meta, activarlo es gratis al principio; el uso alto se cobra por consumo y se anunciaron planes pagos.",
      "**Antes de activarlo:** escribí las preguntas frecuentes, los precios y las condiciones, definí qué no puede responder y quién toma la conversación cuando hace falta.",
    ],
    img: "/images/blog/meta-business-agent-whatsapp-que-es-que-revisar.jpg",
    imgLabel: "/images/blog/meta-business-agent-whatsapp-que-es-que-revisar.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "WhatsApp es, para la mayoría de las PyMEs argentinas, el canal principal de ventas y atención. Por eso cualquier novedad de Meta sobre WhatsApp Business importa más acá que en otros países. La más grande del año es **Meta Business Agent**: un agente de IA que atiende a los clientes de un negocio, responde consultas, recomienda productos y toma reservas o ventas, dentro de WhatsApp, Instagram y Messenger.",
      },
      {
        tipo: "parrafo",
        texto:
          "Según [Milenio](https://www.milenio.com/tecnologia/que-es-meta-business-agent-whatsapp-ia-atiende-clientes-24-horas), Meta lo lanzó a nivel global el 3 de junio de 2026, después de probarlo en algunos países desde febrero, y lo presentó para América Latina en su evento Meta Conversations LATAM 2026. La habilitación es gradual por país. Antes de pensar en activarlo, conviene entender qué es y qué tenés que tener resuelto.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué es Meta Business Agent",
      },
      {
        tipo: "parrafo",
        texto:
          "Es un asistente de IA que **responde en nombre de tu negocio** a los mensajes de clientes. Usa la información que cargaste en tu perfil de empresa —productos, horarios, ubicación, catálogo— y los límites que vos definís. No es un bot de botones con opciones fijas («marcá 1 para ventas»): entiende lo que el cliente escribe con sus palabras y responde de la misma manera.",
      },
      {
        tipo: "tabla",
        titulo: "Las dos versiones",
        columnas: ["", "Meta Business Agent", "Meta Business Agent Platform"],
        filas: [
          ["Para quién", "PyMEs", "Empresas grandes"],
          ["Dónde se configura", "En la app de WhatsApp Business", "Con acceso a la API, muchas veces a través de un proveedor"],
          ["Con qué se conecta", "La información del perfil del negocio", "Sistemas como Salesforce o Shopify"],
          ["Costo", "Activación inicial gratuita; uso alto por consumo; planes pagos anunciados", "Según volumen"],
        ],
        fuente: "Milenio — ¿Qué es Meta Business Agent?, 16 de junio de 2026.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para la mayoría de las PyMEs que leen esto, la versión que importa es la primera: la que se configura desde la app de WhatsApp Business. Fijate en tu app si ya te aparece la opción. Si no, la habilitación todavía no llegó a tu cuenta.",
      },
      {
        tipo: "subtitulo",
        texto: "En qué se diferencia de un bot armado a medida",
      },
      {
        tipo: "parrafo",
        texto:
          "Hasta este año, si una PyME quería un bot con IA en WhatsApp, tenía que contratar a alguien que lo armara con la API oficial, una plataforma intermedia y un modelo de IA. Lo repasamos en [cuánto sale un bot de WhatsApp con IA para tu negocio](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale). Meta Business Agent cambia eso para los casos simples: lo activás vos, desde la app, sin desarrollo.",
      },
      {
        tipo: "tabla",
        titulo: "¿Agente de Meta o bot a medida?",
        columnas: ["Si tu caso es…", "Conviene"],
        filas: [
          ["Responder preguntas frecuentes, horarios, ubicación y catálogo", "Meta Business Agent"],
          ["Tomar turnos o reservas simples", "Meta Business Agent, probándolo primero"],
          ["Consultar stock o precios en tu sistema de gestión", "Bot a medida conectado a tu sistema"],
          ["Cargar pedidos en una planilla o en tu sistema", "Bot a medida o una automatización"],
          ["Atender con varias personas y derivar por área", "Plataforma de atención con IA"],
        ],
        fuente: "Criterio propio a partir de las funciones publicadas.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué revisar antes de activarlo: la lista",
      },
      {
        tipo: "parrafo",
        texto:
          "Un agente de IA responde con la información que tiene. Si tu información está desordenada, va a responder desordenado, pero a toda velocidad y a todos tus clientes a la vez. Por eso el trabajo previo es más importante que la activación. En el [Método INTEGRA](/programa-integra) lo llamamos ordenar el punto de partida.",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Las 20 preguntas de siempre, escritas.** Revisá los chats del último mes y anotá las preguntas que más se repiten: precios, envíos, horarios, formas de pago, garantía. Escribí la respuesta correcta de cada una. Esa lista es lo primero que el agente tiene que saber. Lo contamos en [consultas de huéspedes en alojamientos chicos](/blog/ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia), con el detalle de cómo prepararlas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. Catálogo y precios al día.** Si el catálogo de WhatsApp Business tiene precios de hace tres meses, el agente los va a decir con total seguridad. Con la inflación, este punto pesa el doble: definí quién actualiza y cada cuánto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. Qué no puede responder.** Meta dice que la empresa configura los límites: qué puede y qué no puede hacer el agente. Escribí la lista de lo que queda afuera: descuentos especiales, reclamos, temas de facturación, cualquier promesa de plazo que no puedas cumplir. Para esos casos, el agente tiene que derivar a una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**4. Quién toma la conversación.** Cuando el agente deriva, alguien tiene que responder, y rápido. Definí quién y en qué horario. Un agente que dice «ya te contacta alguien» y después nadie contacta es peor que no tener agente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**5. Cómo te vas a enterar de lo que dijo.** Antes de dejarlo solo, leé todas las conversaciones de la primera semana. Anotá cada respuesta equivocada y corregí la información de origen. Recién cuando la tasa de errores baje, revisá sólo una muestra.",
      },
      {
        tipo: "subtitulo",
        texto: "Una prueba de tres semanas",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** activalo sólo para un tipo de consulta (por ejemplo, horarios y ubicación) o en un horario acotado, como la noche y el fin de semana. Leé todo.",
          "**Semana 2:** sumá precios y catálogo. Seguí leyendo todo y anotá errores.",
          "**Semana 3:** medí: cuántas consultas resolvió sin una persona, cuántas derivó, cuántos errores hubo y si llegaron quejas.",
          "**Al final:** decidí si sigue, si se ajusta o si se apaga. Para diciembre, cuando las consultas se disparan, tenemos una nota sobre [cómo atender el pico de fin de año](/blog/diciembre-pico-de-consultas-whatsapp-con-ia).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Los riesgos que hay que mirar",
      },
      {
        tipo: "lista",
        items: [
          "**Que prometa lo que no podés cumplir.** Un plazo de entrega, un precio, un descuento. Por eso la lista de lo que no puede responder es obligatoria.",
          "**Que el cliente no sepa que habla con una IA.** Decilo en el saludo. Es más honesto y evita enojos cuando el cliente lo descubre solo.",
          "**Datos personales.** Si tus clientes mandan documentos, recetas o datos de salud, pensá dos veces qué querés que procese un agente. La ley argentina de datos personales sigue rigiendo; lo repasamos en [qué rige hoy sobre IA en Argentina](/blog/regulacion-ia-argentina-que-rige-hoy-pyme).",
          "**Que nadie lo revise después del primer mes.** Los precios cambian, los productos cambian. Poné en el calendario una revisión mensual de la información del agente.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué tener listo antes de activarlo",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de prender el agente, conviene tener escritas las respuestas a las veinte preguntas más frecuentes de tus clientes, con horarios, zonas de entrega, formas de pago y políticas de cambio. También hace falta definir en qué casos el agente deriva a una persona y quién atiende esas derivaciones en cada horario. Sin esas dos cosas, el agente va a responder con lo que encuentre o va a derivar todo, y en los dos casos el cliente lo nota enseguida.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y antes de activarlo para todos los clientes, probalo con los mensajes de un día real, copiados a mano, para ver cómo responde. Es la forma más barata de encontrar los huecos de información.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es Meta Business Agent?** Es un agente de inteligencia artificial de Meta que atiende a los clientes de un negocio en WhatsApp Business, Instagram y Messenger. Responde consultas, recomienda productos y puede tomar reservas o ventas, usando la información del perfil de la empresa y los límites que la empresa define. Meta lo lanzó a nivel global el 3 de junio de 2026 y la habilitación por país es gradual.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta Meta Business Agent para una PyME?** Según lo publicado, la activación inicial es gratuita para la versión que se configura desde la app de WhatsApp Business. El uso de alto volumen se cobra por consumo, y Meta anunció planes de suscripción pagos para los próximos meses. Antes de activarlo, revisá en tu app las condiciones vigentes para tu cuenta, porque pueden cambiar según el país.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Meta Business Agent está disponible en Argentina?** Meta lo presentó para América Latina y la habilitación avanza de a poco por país y por aplicación. La forma más simple de saberlo es entrar a la configuración de tu app de WhatsApp Business y ver si aparece la opción del agente. Si todavía no está, aprovechá el tiempo para escribir las preguntas frecuentes, ordenar el catálogo y definir quién atiende las derivaciones.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene Meta Business Agent o un bot de WhatsApp hecho a medida?** Para responder preguntas frecuentes, horarios, ubicación y catálogo, el agente de Meta alcanza y no requiere desarrollo. Si necesitás consultar stock o precios en tu sistema de gestión, cargar pedidos o derivar por áreas con varias personas, un bot a medida o una plataforma de atención siguen siendo la mejor opción, porque se conectan con tus propios sistemas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hay que preparar antes de activar un agente de IA en WhatsApp?** Cinco cosas: las preguntas frecuentes con sus respuestas correctas, el catálogo con precios al día, la lista de temas que el agente no puede responder, la persona que toma la conversación cuando el agente deriva y un plan para leer las conversaciones de la primera semana. Sin eso, el agente repite el desorden a toda velocidad.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay que avisarle al cliente que lo atiende una IA?** Es lo recomendable. Decirlo en el saludo evita que el cliente se sienta engañado cuando lo descubre y baja los enojos ante una respuesta equivocada. Además, conviene ofrecer siempre la opción de hablar con una persona. La confianza de un cliente de WhatsApp se construye en años y se pierde con una respuesta mal dada.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Milenio — ¿Qué es Meta Business Agent? El nuevo empleado con IA para tu WhatsApp (16 de junio de 2026)", url: "https://www.milenio.com/tecnologia/que-es-meta-business-agent-whatsapp-ia-atiende-clientes-24-horas" },
          { label: "Coderhouse — Agente de IA de Meta en WhatsApp Business: guía LATAM", url: "https://www.coderhouse.com/coderlibrary/meta-agente-ia-whatsapp-business-latam" },
        ],
      },
    ],
  },

  /* =================================================================
     N6 — DOTS, DUET Y GROK BOT COMPARADOS
     ================================================================= */
  {
    slug: "dots-claude-duet-grok-bot-comparados-pymes",
    titulo: "Dots, Claude Duet y Grok Bot comparados: qué asistente que trabaja solo le sirve a una PyME (diciembre de 2026)",
    tituloSeo: "Dots, Claude Duet y Grok Bot comparados (2026)",
    categoria: "Herramientas",
    fecha: "2026-12-05",
    fechaLabel: "5 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "OpenAI, Anthropic y xAI lanzaron en pocas semanas asistentes que trabajan solos: revisan tus cuentas, te avisan y preparan tareas sin que se las pidas. Comparamos dots, Claude Duet y Grok Bot en lo que importa a una PyME argentina: disponibilidad, precio, controles, trabajo en equipo y para qué tarea sirve cada uno.",
    paraQuien: PARA + " Sirve si ya usás alguna de estas herramientas y querés saber si te conviene sumar o cambiar.",
    claves: [
      "**Dots (ChatGPT):** el más a mano en Argentina. Desde el 2 de diciembre de 2026 está en Plus, Pro y Business, sin costo extra.",
      "**Claude Duet (Anthropic):** en lista de espera, sólo para Pro y Max en Estados Unidos. Pensado para profesionales y dueños de pequeñas empresas.",
      "**Grok Bot (xAI):** el más orientado a equipos, con bots compartidos en Slack, Teams y videollamadas. Arranca en planes de unos 30 dólares por mes.",
      "**Cómo elegir:** quedate con el que ya pagás y una tarea concreta; los tres piden aprobación antes de enviar o pagar, y eso no se apaga.",
    ],
    img: "/images/blog/dots-claude-duet-grok-bot-comparados-pymes.jpg",
    imgLabel: "/images/blog/dots-claude-duet-grok-bot-comparados-pymes.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Entre octubre y diciembre de 2026 las tres empresas más activas en IA lanzaron lo mismo con nombres distintos: un asistente que **trabaja cuando no lo estás mirando**. Anthropic presentó Claude Duet el 21 de octubre. xAI sacó Grok Bot 1.0 el 11 de noviembre. Y OpenAI amplió sus dots a ChatGPT Plus en todo el mundo el 2 de diciembre. Ya explicamos la idea general en [asistentes que trabajan solos](/blog/asistentes-que-trabajan-solos-dots-claude-duet-pymes); acá los ponemos lado a lado.",
      },
      {
        tipo: "parrafo",
        texto:
          "Una advertencia antes de la tabla: para una PyME, **el mejor asistente es el que ya tenés y usás bien**. Pagar tres herramientas que hacen lo mismo es la forma más común de gastar en IA sin resultados. Esta comparación sirve para decidir si sumar uno, no para coleccionarlos.",
      },
      {
        tipo: "tabla",
        titulo: "Los tres, lado a lado (diciembre de 2026)",
        columnas: ["", "Dots (OpenAI)", "Claude Duet (Anthropic)", "Grok Bot (xAI)"],
        filas: [
          ["Lanzamiento", "Ampliado a Plus el 2/12/2026", "21/10/2026, vista previa", "Versión 1.0 el 11/11/2026"],
          ["¿Disponible en Argentina?", "Sí, en Plus, Pro y Business", "No: sólo Estados Unidos, con lista de espera", "Sí, en los planes que lo incluyen"],
          ["Plan mínimo", "ChatGPT Plus", "Claude Pro o Max", "Premium, unos 30 dólares por mes"],
          ["Costo extra", "No; las tareas pesadas consumen uso del plan", "No; consume los límites del plan", "Bolsa de uso semanal compartida"],
          ["Para equipos", "En Business; se habla desde Slack", "No por ahora", "Bots compartidos en Slack, Teams y reuniones"],
          ["Pide aprobación antes de…", "Enviar correos y comprar", "Enviar mensajes, pagar, firmar o borrar", "Tareas no pedidas y compras"],
        ],
        fuente: "OpenAI (2/12/2026), MacRumors sobre Claude Duet (21/10/2026), kju.ai y Tech Jacks Solutions sobre Grok Bot (noviembre de 2026).",
      },
      {
        tipo: "subtitulo",
        texto: "Dots de ChatGPT: el que ya tenés a mano",
      },
      {
        tipo: "parrafo",
        texto:
          "Desde el 2 de diciembre de 2026, [según OpenAI](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/), dots está en ChatGPT Plus en todo el mundo, y también en Pro, Business Standard y Business Premium. En Enterprise viene activado y se puede probar sin costo hasta el 13 de enero de 2027. Corre en una computadora en la nube, se conecta con correo, calendario y Drive, y se le puede hablar desde ChatGPT o desde Slack.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Para quién:** para cualquier PyME que ya pague ChatGPT Plus o Business. Es la opción con menos fricción: no hay que contratar nada nuevo. **A favor:** disponible en Argentina, sin costo extra, integrado con lo que el equipo ya usa. **A mirar:** las tareas que el dot arranca en ChatGPT Work o Codex consumen el uso del plan. Armamos una guía paso a paso en [cómo armar el primer dot para tu empresa](/blog/dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa).",
      },
      {
        tipo: "subtitulo",
        texto: "Claude Duet: el más prudente, pero lejos",
      },
      {
        tipo: "parrafo",
        texto:
          "Anthropic presentó Claude Duet el 21 de octubre de 2026 como vista previa de investigación, [según MacRumors](https://www.macrumors.com/2026/10/21/anthropic-claude-duet/). Manda un resumen breve cada mañana, revisa las aplicaciones conectadas cada pocas horas y avisa cuando algo necesita atención. Tiene su propia computadora y navegador. Pide aprobación antes de enviar un mensaje, hacer un pago, firmar un documento o borrar un archivo, y no ve contraseñas cuando accede a las cuentas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Para quién:** Anthropic lo apunta a profesionales y dueños de pequeñas empresas. **A favor:** es el que tiene la lista de aprobaciones más explícita. **En contra, hoy:** está sólo para usuarios de Claude Pro y Max en Estados Unidos, con lista de espera, y no tiene funciones de equipo. Para una PyME argentina, todavía es para seguir de cerca, no para planificar.",
      },
      {
        tipo: "subtitulo",
        texto: "Grok Bot: el más pensado para equipos",
      },
      {
        tipo: "parrafo",
        texto:
          "La versión 1.0 de Grok Bot salió el 11 de noviembre de 2026. Su diferencia está en el trabajo compartido: bots que se comparten con el equipo, se usan desde Slack y Microsoft Teams y se pueden invitar a videollamadas. Pregunta antes de hacer tareas que nadie le pidió, pide permiso para comprar y lo que el equipo le enseña pasa por la aprobación de un responsable. Lo analizamos en [Grok Bot: qué es y si le sirve a una PyME](/blog/grok-bot-xai-que-es-cuanto-cuesta-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**Para quién:** equipos que ya trabajan en Slack o Teams. **A favor:** el más avanzado en trabajo compartido. **A mirar:** no está en los planes gratuitos, el uso sale de una bolsa semanal y muchas PyMEs argentinas se coordinan por WhatsApp, donde no trabaja.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo elegir: cuatro situaciones típicas",
      },
      {
        tipo: "lista",
        items: [
          "**Ya pagás ChatGPT Plus o Business.** Empezá con dots. No sumes otra herramienta hasta probar una tarea durante dos semanas.",
          "**Tu empresa trabaja con Claude.** Mientras Duet no llegue a Argentina, seguí con los proyectos y las instrucciones guardadas de Claude, que ya rinden mucho. Lo contamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
          "**Tu equipo vive en Slack o Teams y no tiene ningún plan pago.** Grok Bot es candidato. Probalo con un solo puesto antes del plan de equipo.",
          "**Tu equipo se coordina por WhatsApp y nadie usa IA todavía.** Ninguno de los tres es el primer paso. Empezá por [los primeros 30 días de IA en una PyME](/blog/primeros-30-dias-de-ia-en-una-pyme-semana-por-semana).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que los tres tienen en común (y por qué importa)",
      },
      {
        tipo: "parrafo",
        texto:
          "Los tres **piden aprobación antes de las acciones que salen de la empresa**: enviar, pagar, firmar. No es casualidad: las tres empresas saben que el riesgo de un asistente que trabaja solo es que haga algo que nadie autorizó. Nuestra recomendación es no apagar nunca esa aprobación, aunque el asistente «ya ande bien». Leer un borrador antes de enviarlo lleva segundos; corregir un correo mal enviado a un cliente lleva días.",
      },
      {
        tipo: "parrafo",
        texto:
          "Los tres también tienen el mismo punto débil: **dependen de que les des acceso a tus cuentas**. Conectá sólo lo que la tarea necesita, usá la cuenta de quien hace la tarea y escribí en la [política de uso de IA de la empresa](/blog/politica-de-uso-de-ia-en-una-pagina) qué cuentas se pueden conectar y cuáles no.",
      },
      {
        tipo: "subtitulo",
        texto: "La prueba que sirve para cualquiera de los tres",
      },
      {
        tipo: "lista",
        items: [
          "**Una tarea:** que se repita cada semana, que se revise en dos minutos y en la que un error no llegue a un cliente.",
          "**Una persona responsable:** la que hoy hace la tarea.",
          "**Dos semanas:** con una planilla de minutos ahorrados, cosas que se le escaparon y datos inventados.",
          "**Una decisión:** seguir, ajustar o soltar. Si sigue, se documenta la instrucción en la [biblioteca de IA del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Es la misma lógica que seguimos en el [Programa INTEGRA](/programa-integra): no importa tanto la herramienta como el orden con el que se prueba y se decide. Las herramientas van a seguir cambiando cada mes; un equipo que sabe probar y decidir aprovecha cualquiera.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué conviene hacer mientras tanto",
      },
      {
        tipo: "parrafo",
        texto:
          "Aunque todavía no decidas cuál usar, hay trabajo que sirve para cualquiera de los tres: escribir las tareas que querrías delegar, con sus pasos y sus límites; ordenar las carpetas, etiquetas o canales que el asistente va a mirar; y definir quién revisa lo que propone. Cuando llegue el momento de elegir, ese trabajo hecho vale más que cualquier diferencia entre productos, y te permite probar los tres con la misma tarea y comparar de verdad.",
      },
      {
        tipo: "parrafo",
        texto:
          "Elegir con una prueba real también evita la trampa de comparar por funciones: el que tiene más funciones no siempre es el que mejor hace tu tarea, ni el que tu equipo va a usar todos los días.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es la diferencia entre dots, Claude Duet y Grok Bot?** Los tres son asistentes que trabajan en segundo plano y piden aprobación antes de acciones importantes. Dots, de OpenAI, está en ChatGPT Plus, Pro y Business. Claude Duet, de Anthropic, está en vista previa sólo en Estados Unidos. Grok Bot, de xAI, se destaca por los bots compartidos en Slack, Teams y videollamadas. La elección depende de qué ya pagás y dónde trabaja tu equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál de los tres puedo usar en Argentina?** Dots está disponible en Argentina para quien tiene ChatGPT Plus, Pro o Business desde el 2 de diciembre de 2026. Grok Bot está en los planes de xAI que lo incluyen, desde unos 30 dólares por mes. Claude Duet, en cambio, por ahora sólo se ofrece a usuarios de Claude Pro y Max en Estados Unidos, a través de una lista de espera.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene pagar más de un asistente de IA en una PyME?** Casi nunca. Tener dos o tres herramientas que hacen lo mismo divide la atención del equipo y duplica el gasto. Lo recomendable es elegir una, probarla con una tarea concreta durante dos semanas y decidir con números. Si la herramienta que ya pagás resuelve la tarea, sumar otra sólo agrega costo y confusión.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tarea conviene darle a un asistente que trabaja solo?** Una que se repita cada semana, que se pueda revisar en dos minutos y en la que un error no llegue a un cliente. Ejemplos: el resumen de la mañana con correos pendientes y reuniones del día, el seguimiento de presupuestos sin respuesta o la preparación de una reunión con lo que quedó pendiente de la anterior.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Son seguros los asistentes que acceden a mis cuentas?** Los tres tienen controles: piden aprobación antes de enviar, pagar o hacer tareas que nadie pidió. La seguridad depende también de cómo los configures. Conectá sólo las cuentas que la tarea necesita, usá la cuenta de quien hace la tarea y no la de toda la empresa, y no apagues nunca la aprobación de envíos, aunque el asistente parezca confiable.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "OpenAI — Bringing dots to more people in ChatGPT (2 de diciembre de 2026)", url: "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/" },
          { label: "MacRumors — Anthropic launches Claude Duet, a proactive AI agent (21 de octubre de 2026)", url: "https://www.macrumors.com/2026/10/21/anthropic-claude-duet/" },
          { label: "kju.ai — xAI says Grok Bot 1.0 is out of beta", url: "https://kju.ai/story/xai-says-grok-bot-1-0-is-out-of-beta" },
          { label: "Tech Jacks Solutions — Introducing Grok Bot 1.0", url: "https://techjacksolutions.com/ai-tools/grok/introducing-grok-bot-1-0/" },
        ],
      },
    ],
  },
];
