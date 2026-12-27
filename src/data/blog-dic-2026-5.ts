/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 5 de 5) — HERRAMIENTAS
   Precios y funciones: leídos en las páginas oficiales el 3/12/2026.
   Cada dato va con su fuente. Lo que no está confirmado no se publica.
   ===================================================================== */
import type { Post } from "./blog";

export const blogDic5: Post[] = [
  /* =================================================================
     H1 — NOTAS DE REUNIONES: OTTER, FATHOM, GOOGLE MEET
     ================================================================= */
  {
    slug: "notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa",
    titulo: "Notas de reuniones con IA: Otter, Fathom y Google Meet, comparados para una PyME (con precios de diciembre de 2026)",
    tituloSeo: "Notas de reuniones con IA: Otter, Fathom y Google Meet",
    categoria: "Herramientas",
    fecha: "2026-11-17",
    fechaLabel: "17 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Tres formas de que las reuniones terminen en un resumen sin que nadie escriba: Otter, Fathom y la función «Tomar notas por mí» de Google Meet. Qué cobra cada una, qué dice sobre el español y una regla para elegir según cómo reúne tu equipo.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a equipos que tienen varias reuniones por semana, internas o con clientes, y nadie escribe el acta.",
    claves: [
      "**Tres opciones:** Otter y Fathom, con planes gratuitos y pagos, y la función «Tomar notas por mí» de Google Meet, que depende de la edición de Workspace.",
      "**Qué comparar:** plan gratuito, precio del primer plan pago, plan para equipos, español y dónde queda lo grabado.",
      "**Cómo elegir:** si ya usan Google Workspace, mirar primero Meet; si las reuniones son pocas, el gratuito de Otter puede alcanzar.",
      "**Antes de grabar:** avisar a los participantes y definir dónde queda guardado, sobre todo si hay datos de clientes.",
    ],
    img: "/images/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa.jpg",
    imgLabel: "/images/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una reunión sin acta es una reunión que se olvida. Y escribirla le toca siempre a la misma persona. Estas herramientas graban, transcriben y resumen. Los datos son de las páginas oficiales de cada una al 3 de diciembre de 2026, y los precios están en dólares, por usuario y por mes.",
      },
      {
        tipo: "tabla",
        titulo: "Las tres, lado a lado",
        columnas: ["", "Otter", "Fathom", "Google Meet (Gemini)"],
        filas: [
          ["Plan gratuito", "Sí: 300 min por mes, máximo 30 min por conversación", "Sí: grabaciones y transcripciones ilimitadas", "No: requiere una edición de Workspace o un plan de Google AI"],
          ["Primer plan pago", "Pro: 16,99 mensual o 8,33 anual", "Premium: 20 mensual o 16 anual", "Incluido en las ediciones de Workspace que lo permiten"],
          ["Para equipos", "Business: 30 mensual o 19,99 anual", "Team: 19 mensual o 15 anual (mínimo 2 usuarios)", "Según la edición de Workspace"],
          ["Español", "Sí, entre 17 idiomas", "Habla de soporte multi-idioma sin listar cuáles: probalo en español", "Sí; un solo idioma por reunión"],
          ["Dónde queda lo grabado", "En la cuenta de Otter", "En la cuenta de Fathom", "Notas en Drive y envío por mail"],
        ],
        fuente: "otter.ai/pricing, fathom.ai/pricing, support.google.com/meet (artículo «Tomar notas por mí»). Consultadas el 3/12/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué dice cada una, con detalle",
      },
      {
        tipo: "parrafo",
        texto:
          "**Otter.** El plan gratuito incluye 300 minutos por mes, tres importaciones de archivos en toda la vida de la cuenta y un historial de 25 conversaciones. El Pro sube a 1.200 minutos por mes y reuniones de hasta 90 minutos, con historial ilimitado. Business agrega transcripción ilimitada en reuniones y hasta 4 horas por reunión. Lista el español entre sus 17 idiomas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Fathom.** Su plan gratuito se presenta como «gratis para siempre», con grabaciones y transcripciones ilimitadas y resúmenes con IA. Algunas funciones de IA figuran con «uso limitado». La página habla de «soporte multi-idioma» pero no lista cuáles, así que **probalo en español con una reunión real antes de pagar**.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Google Meet.** La función «Tomar notas por mí» necesita una edición de Workspace o un plan de Google AI elegibles; el organizador de la reunión tiene que tener esa edición. Fijate en la consola de administración si tu edición la incluye. Admite español, con un solo idioma por reunión, y recomienda reuniones de entre 15 minutos y 8 horas.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo elegir, sin tabla",
      },
      {
        tipo: "lista",
        items: [
          "**Si ya trabajan con Google Workspace,** mirá primero si Meet tiene la función en tu edición. Es lo que menos suma a lo que ya pagás.",
          "**Si las reuniones son cortas y pocas,** el plan gratuito de Otter (300 minutos por mes) puede alcanzar. Con diez reuniones de media hora, ya son 300.",
          "**Si necesitás probar sin pagar y el español no es decisivo,** Fathom tiene el plan gratuito más amplio. Probalo con una reunión real antes de decidir.",
          "**Si hay datos de clientes o de personas en las reuniones,** definí antes quién avisa que se graba y dónde queda guardado. Tenés más en [reuniones que terminan en tareas](/blog/reuniones-con-ia-actas-y-tareas).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probarlas con tus reuniones reales",
      },
      {
        tipo: "parrafo",
        texto:
          "La comparación de precios ayuda a filtrar, pero la decisión se toma con tus reuniones. Una prueba de dos semanas alcanza:",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí tres reuniones típicas:** una interna semanal, una con un cliente y una con un proveedor. Son las que más se repiten en una PyME.",
          "**Usá la misma reunión con dos herramientas** cuando sea posible, para comparar el resumen sobre el mismo contenido.",
          "**Puntuá cada resumen del 1 al 5** en tres cosas: si capturó las decisiones, si las tareas tienen responsable y si entendió bien el español con nuestras palabras y acentos.",
          "**Contá cuánto tiempo hubo que corregir** cada resumen antes de mandarlo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para comparar con el mismo criterio, usá la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Del resumen a las tareas: lo que de verdad ahorra",
      },
      {
        tipo: "parrafo",
        texto:
          "Tener la transcripción no alcanza. El valor está en que **cada reunión termine con una lista de tareas, con responsable y fecha**, y que esa lista llegue a todos. Una instrucción que funciona bien con cualquiera de las tres herramientas:",
      },
      {
        tipo: "cita",
        texto:
          "Con la transcripción de esta reunión, armá: 1) las decisiones tomadas, 2) las tareas, cada una con responsable y fecha si se dijo, y 3) los temas que quedaron abiertos. Si una tarea no tiene responsable o fecha, marcalo. No agregues nada que no se haya dicho.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo desarrollamos en [reuniones que terminan en tareas](/blog/reuniones-con-ia-actas-y-tareas). Y si la reunión semanal del equipo es la de seguimiento de la IA, ver [sesenta minutos por semana](/blog/reunion-semanal-de-adopcion-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Los cuidados que no dependen de la herramienta",
      },
      {
        tipo: "lista",
        items: [
          "**Avisar siempre que se graba,** al principio de la reunión, y respetar a quien prefiere que no.",
          "**Definir dónde queda la grabación y quién la puede ver.** Una reunión con un cliente puede tener precios, condiciones o datos personales.",
          "**Borrar lo que no hace falta guardar.** Muchas empresas guardan el resumen y borran la grabación después de un tiempo.",
          "**Escribirlo en la [política de uso de IA](/blog/politica-de-uso-de-ia-en-una-pagina)** para que todo el equipo siga la misma regla.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si estás evaluando qué incluye tu plan de Google, lo repasamos en [Google Workspace con Gemini: planes y precios](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes). Y para el panorama de lo gratuito, [qué se puede hacer gratis con IA y cuándo conviene pagar](/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo avisar que la reunión se graba",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de grabar o transcribir una reunión, todas las personas que participan tienen que saberlo. Con el equipo interno, alcanza con acordarlo una vez y dejarlo escrito en la política de uso de IA. Con clientes y proveedores, conviene avisar al comienzo de cada reunión y ofrecer no grabar si alguien lo prefiere. Una frase simple funciona: «Usamos una herramienta que toma notas de la reunión para no perder lo que acordamos; si preferís que no la usemos, la apagamos». La mayoría acepta, y quienes no, lo agradecen.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con las notas después",
      },
      {
        tipo: "parrafo",
        texto:
          "Una transcripción guardada que nadie lee no ahorra nada. El valor está en lo que pasa después de la reunión:",
      },
      {
        tipo: "lista",
        items: [
          "**Enviar el resumen y las tareas** a todos los participantes el mismo día, con responsable y fecha para cada tarea.",
          "**Cargar las tareas** en la herramienta o planilla donde el equipo sigue su trabajo.",
          "**Revisar la lista anterior** al empezar la siguiente reunión: qué se cumplió y qué no.",
          "**Guardar las notas en una carpeta compartida,** con fecha y tema en el nombre, para poder buscarlas después.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de enviar el resumen, conviene que una persona lo lea: las herramientas a veces confunden quién dijo qué, o anotan como acuerdo algo que sólo se mencionó. Para profundizar en este paso, mirá [reuniones con IA: actas y tareas](/blog/reuniones-con-ia-actas-y-tareas).",
      },
      {
        tipo: "subtitulo",
        texto: "Cuándo no conviene usarlas",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay reuniones donde una herramienta que graba no es buena idea: conversaciones sobre el desempeño de una persona, temas de salud, negociaciones delicadas o cualquier reunión donde alguien pueda sentirse incómodo hablando con franqueza. En esos casos, conviene tomar notas a mano y, si se usa IA, que sea después, para ordenar esas notas sin datos sensibles.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay que avisar que se graba?** Sí. Es una cuestión de respeto y de confianza, y en muchos casos también de cumplir con la protección de datos personales. Conviene decirlo al empezar la reunión, explicar para qué se usa la grabación y respetar a quien prefiera que no se grabe. Con clientes, más todavía: una grabación sin aviso puede dañar una relación comercial que llevó años construir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y la calidad del resumen?** Depende del audio, de cuánta gente habla a la vez y del idioma. En español, con buen micrófono y turnos claros, los resúmenes suelen ser útiles, pero conviene revisarlos antes de enviarlos: pueden confundir nombres, cifras o quién dijo qué. Probá con tres reuniones reales y contá cuánto tiempo hubo que corregir cada resumen.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo comparo con otras?** Con las mismas reuniones y los mismos criterios: si el resumen capturó las decisiones, si las tareas tienen responsable, cómo maneja el español, cuánto hubo que corregir, cuánto cuesta para el equipo completo y dónde quedan guardados los datos. La grilla de ocho preguntas que publicamos sirve para cualquier herramienta, incluidas las que no aparecen en esta comparación.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta de notas de reuniones conviene a una PyME?** Si la empresa ya usa Google Workspace, conviene revisar primero si su edición incluye «Tomar notas por mí» en Meet, porque no suma costo. Si las reuniones son pocas y cortas, el plan gratuito de Otter puede alcanzar. Si se quiere probar sin pagar con más volumen, Fathom tiene un plan gratuito amplio. La decisión final conviene tomarla probando con reuniones reales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Las notas de reuniones con IA funcionan en español?** Otter lista el español entre sus idiomas y Google Meet admite español con un solo idioma por reunión. Fathom habla de soporte de varios idiomas sin detallar cuáles, así que conviene probarlo. En todos los casos, el resultado depende mucho de la calidad del audio y de que no hablen varias personas a la vez. Probá con una reunión real antes de pagar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Elegir una herramienta de actas es fácil; lograr que las tareas se hagan es lo difícil. Lo trabajamos en el [Programa INTEGRA](/programa-integra), y el primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Otter.ai — Precios", url: "https://otter.ai/pricing" },
          { label: "Fathom — Precios", url: "https://fathom.ai/pricing" },
          { label: "Google Meet — Tomar notas por mí", url: "https://support.google.com/meet/answer/14754931?hl=en" },
          { label: "Google Workspace — Precios", url: "https://workspace.google.com/pricing" },
        ],
      },
    ],
  },

  /* =================================================================
     H2 — ZAPIER, MAKE O n8n
     ================================================================= */
  {
    slug: "zapier-make-o-n8n-cual-conviene-a-una-pyme",
    titulo: "Zapier, Make o n8n: qué conviene a una PyME para automatizar, y cómo cobra cada una",
    tituloSeo: "Zapier, Make o n8n: cuál conviene a una PyME",
    categoria: "Herramientas",
    fecha: "2026-11-16",
    fechaLabel: "16 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Las tres conectan programas entre sí para que una tarea se haga sola, pero cobran de maneras distintas: por tarea, por crédito o por ejecución. Qué cuenta cada una como unidad de cobro, cuánto cuestan los primeros planes y cómo decidir según quién va a armar y mantener las automatizaciones.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien va a armar o encargar las primeras automatizaciones de la empresa.",
    claves: [
      "**La diferencia que más pesa:** cómo cuenta cada una lo que cobra (tareas, créditos o ejecuciones), no el precio de lista.",
      "**Cómo elegir:** si quien arma no programa, la más simple; si hay mucho volumen con pasos largos, la que cobra por ejecución; si todo pasa dentro de Google, mirar primero lo que trae Workspace.",
      "**Lo que no se ve en la tabla:** quién mantiene los flujos, qué datos pasan por ahí y el idioma de la herramienta.",
      "**Antes de elegir plataforma:** elegir la tarea y diseñar la automatización en papel.",
    ],
    img: "/images/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme.jpg",
    imgLabel: "/images/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Zapier, Make y n8n hacen lo mismo en esencia: «cuando pasa esto en un programa, hacé aquello en otro». Lo que cambia es **cómo cobran, quién las puede armar y qué pasa cuando crece el volumen**. Los datos son de sus páginas oficiales al 3 de diciembre de 2026.",
      },
      {
        tipo: "subtitulo",
        texto: "La diferencia que más pesa: cómo cuentan",
      },
      {
        tipo: "tabla",
        titulo: "La unidad de cobro",
        columnas: ["", "Zapier", "Make", "n8n"],
        filas: [
          ["Qué cuenta", "Tareas: cada paso de acción exitoso", "Créditos (desde el 27 de agosto); la mayoría de las acciones, 1 crédito", "Ejecuciones: un recorrido completo del flujo, sin importar los pasos"],
          ["Qué no cuenta", "Disparadores y herramientas internas (filtros, rutas, formato)", "Router y módulos de manejo de errores", "—"],
          ["Plan gratuito", "100 tareas por mes", "1.000 créditos por mes", "No: prueba de 14 días sin tarjeta en los planes Starter y Pro"],
          ["Primer plan pago", "Pro, 750 tareas: 19,99 USD (anual) o 29,99 USD (mensual)", "Planes Core, Pro y Teams; precios en su página", "Starter: 20 EUR por mes con pago anual, 2.500 ejecuciones"],
          ["Usuarios", "Uno en Free; el plan Team incluye 25", "Según el plan", "Ilimitados en todos los planes"],
        ],
        fuente: "zapier.com/pricing, make.com/en/pricing, n8n.io/pricing. Consultadas el 3/12/2026. n8n cotiza en euros.",
      },
      {
        tipo: "parrafo",
        texto:
          "Es la más simple de las tres para quien no programa: se arma paso a paso. Pro cuesta 19,99 USD por mes con pago anual para 750 tareas, 49 USD para 2.000 y 129 USD para 10.000; con pago mensual son 29,99, 73,50 y 193,50 USD. El pago anual es un 33% más barato. El plan Team empieza en 69 USD por mes (anual) con 2.000 tareas, e incluye 25 usuarios y un espacio compartido. Las llamadas por MCP (conexión con asistentes de IA) son gratis hasta el 5 de enero de 2027.",
      },
      {
        tipo: "subtitulo",
        texto: "Make",
      },
      {
        tipo: "parrafo",
        texto:
          "Trabaja con créditos y tiene un plan gratuito de 1.000 por mes, con un almacén de datos de 1 MB. Los nombres de los planes de pago (Core, Pro, Teams, Enterprise) figuran en su página de precios. Hay un descuento del 50% en el plan Business para empresas de menos de 20 empleados («Start-up Plan»).",
      },
      {
        tipo: "subtitulo",
        texto: "n8n",
      },
      {
        tipo: "parrafo",
        texto:
          "Cobra por ejecución completa, sin importar cuántos pasos tenga, y no limita usuarios. En la nube con pago anual: Starter, 20 EUR por mes (2.500 ejecuciones) y Pro, 50 EUR (10.000). Hay también una versión que se instala en un servidor propio; antes de usarla en una empresa, revisá sus condiciones de licencia. La página destaca un editor visual con nodos de código, lo que suele convenir más a quien tiene perfil técnico.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo elegir",
      },
      {
        tipo: "lista",
        items: [
          "**Si quien arma las automatizaciones no programa** y son pocas, empezá por Zapier. Es lo más rápido para salir andando.",
          "**Si hay mucho volumen con pasos largos,** mirá cómo cuenta cada una: un flujo de diez pasos son diez tareas en Zapier, pero una sola ejecución en n8n.",
          "**Si tenés a alguien técnico** (o un proveedor que mantenga el sistema), n8n da más control y un costo más predecible.",
          "**Si todo pasa dentro de Google,** quizás no necesites ninguna: [Workspace Studio](/blog/google-workspace-studio-automatizar-sin-programar) puede alcanzar.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no se ve en la tabla de precios",
      },
      {
        tipo: "lista",
        items: [
          "**Quién mantiene los flujos.** Si el que los armó se va, ¿alguien sabe qué hacen? Una [lista compartida](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona) evita el problema.",
          "**Qué datos pasan por ahí.** Cada automatización mueve información de clientes de un programa a otro.",
          "**El idioma.** Probá la herramienta con una automatización real antes de pagar, para ver cómo se lleva con tus textos en español.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo para hacer la cuenta",
      },
      {
        tipo: "parrafo",
        texto:
          "Supongamos una automatización típica de PyME: cada vez que llega un pedido por correo, la IA extrae los datos, se agrega una fila en la planilla de pedidos y se avisa por mensaje a logística. Son cuatro pasos. Con 300 pedidos por mes, la forma de contar de cada plataforma cambia mucho el número: en una que cobra por cada paso, son unas 1.200 unidades por mes; en una que cobra por ejecución completa, son 300. **Hacé esta cuenta con tu propia automatización antes de mirar precios**: cuántas veces por mes se dispara y cuántos pasos tiene.",
      },
      {
        tipo: "subtitulo",
        texto: "Antes de elegir: diseñar la automatización en papel",
      },
      {
        tipo: "parrafo",
        texto:
          "La mayor parte de los problemas con estas plataformas no son de la plataforma: son de automatizaciones mal pensadas. Antes de abrir cualquiera de las tres, escribí en cuatro líneas qué dispara la automatización, qué hace la IA, a dónde va el resultado y quién revisa. Lo explicamos paso a paso en la [guía para automatizar tareas con IA en una PyME](/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso).",
      },
      {
        tipo: "subtitulo",
        texto: "Quién la va a mantener: la pregunta que decide",
      },
      {
        tipo: "lista",
        items: [
          "**Si la arma y la mantiene alguien de administración o ventas,** sin formación técnica, conviene la plataforma más simple de usar, aunque cueste algo más con volumen.",
          "**Si la arma alguien con perfil técnico,** dentro o fuera de la empresa, las opciones más flexibles rinden más.",
          "**Si la arma un proveedor externo,** pedí que todo quede en cuentas de la empresa y documentado. Usá las [diez preguntas para hacerle a quien implemente IA](/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "En cualquier caso, cada automatización necesita una ficha con qué hace, de qué depende y qué hacer si falla, guardada en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona). Una automatización que nadie entiende es un riesgo, no un ahorro.",
      },
      {
        tipo: "subtitulo",
        texto: "Primeras automatizaciones que recomendamos probar",
      },
      {
        tipo: "lista",
        items: [
          "**Pedidos que llegan por correo o WhatsApp a una planilla.** Ver [pedidos por WhatsApp en distribuidoras](/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia).",
          "**Facturas de proveedores a una planilla de compras,** con control de totales.",
          "**Recordatorios de cobranza semanales,** preparados para que una persona los revise y envíe.",
          "**Aviso de consulta nueva** desde el formulario de la web al responsable comercial.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu empresa trabaja con Google, mirá también [Workspace Studio](/blog/google-workspace-studio-automatizar-sin-programar), que puede resolver las primeras sin sumar otra herramienta. En el [Programa INTEGRA](/programa-integra) las automatizaciones son la garantía mínima del trabajo, pero el objetivo es que el equipo aprenda a encontrar y probar las siguientes.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo saber si una automatización está funcionando",
      },
      {
        tipo: "parrafo",
        texto:
          "Una automatización que falla en silencio es peor que no tenerla, porque el equipo cree que algo se está haciendo y no es así. Por eso, cualquiera sea la herramienta, conviene tres cuidados: que avise por correo o por un mensaje cuando una ejecución falla, que alguien revise una vez por semana el historial de ejecuciones y que haya una planilla o registro donde quede anotado lo que hizo cada vez. Las tres herramientas permiten configurar alertas de error; activarlas lleva minutos y evita sorpresas.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué pasa si quien la armó se va",
      },
      {
        tipo: "parrafo",
        texto:
          "Es la pregunta que más conviene hacerse antes de elegir. Si la automatización la armó una sola persona y nadie más entiende cómo funciona, la empresa depende de esa persona. Para evitarlo, cada automatización tiene que tener una ficha corta: qué hace, qué la dispara, qué cuentas usa, quién es responsable y qué hacer si falla. Y las cuentas de la herramienta tienen que estar a nombre de la empresa, no de la persona o del proveedor que la armó.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es la más barata?** Depende de cómo sea tu automatización. Para pocos pasos y poco volumen, cualquiera de las tres puede salir gratis o muy barata. Con muchos pasos y mucho volumen, la que cobra por ejecución completa suele salir más barata que la que cobra por cada paso. Hacé la cuenta con tu caso: cuántas veces por mes se dispara y cuántos pasos tiene.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta automatizar ya?** No necesariamente. Antes de automatizar conviene tener la tarea ordenada, probada a mano con IA y medida. Automatizar una tarea desordenada multiplica los errores. Si todavía no hay ninguna tarea probada, el primer paso es usar la IA con revisión humana durante unas semanas; la automatización viene cuando se sabe que la tarea funciona y vale la pena.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es Zapier, Make o n8n?** Son plataformas para conectar programas entre sí y que una tarea se haga sola: cuando pasa algo en un programa, como un correo nuevo o una fila en una planilla, se ejecuta una acción en otro. Permiten agregar pasos con IA en el medio, por ejemplo para leer un pedido escrito libremente. Se arman con bloques, sin programar, aunque cada una tiene su dificultad.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito saber programar para usar estas plataformas?** Para automatizaciones simples, no: se arman con bloques y menús. Requieren paciencia la primera vez y una cabeza ordenada para pensar los pasos. Para automatizaciones con muchos pasos, condiciones o conexiones con sistemas propios, ayuda tener a alguien con perfil técnico. Una de las tres, n8n, se puede instalar en un servidor propio, lo que sí requiere conocimientos técnicos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro pasar datos de clientes por una plataforma de automatización?** Puede serlo si se usan cuentas de la empresa, se revisa qué datos pasan por cada paso y se limitan los accesos a lo que la automatización necesita. Conviene leer las condiciones de datos de cada plataforma y del servicio de IA que se use en el medio, y dejar escrito en la política de la empresa qué datos se pueden automatizar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Elegimos la herramienta de automatización después de definir la tarea, no antes. En el [Programa INTEGRA](/programa-integra) lo trabajamos así; el primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Zapier — Precios", url: "https://zapier.com/pricing" },
          { label: "Make — Precios", url: "https://www.make.com/en/pricing" },
          { label: "n8n — Precios", url: "https://n8n.io/pricing" },
        ],
      },
    ],
  },

  /* =================================================================
     H3 — CLAUDE Y CHATGPT CON DOCUMENTOS DE LA EMPRESA
     ================================================================= */
  {
    slug: "claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos",
    titulo: "Claude y ChatGPT con los documentos de tu empresa: qué incluye cada plan para trabajar con proyectos",
    tituloSeo: "Claude y ChatGPT con documentos de tu empresa: planes",
    categoria: "Herramientas",
    fecha: "2026-11-13",
    fechaLabel: "13 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Para que un asistente conteste con lo que dicen tus manuales, tu lista de precios y tus políticas hay que cargarle los documentos. Qué ofrecen los planes de Claude y de ChatGPT al 3 de diciembre y cómo probarlo con tus propios documentos antes de pagar.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si querés que la IA responda con tus manuales, tu lista de precios y tus condiciones, no con información genérica.",
    claves: [
      "**Qué son los proyectos:** espacios de Claude y ChatGPT donde se cargan documentos e instrucciones fijas para un tema.",
      "**Qué mirar antes de elegir:** cuántos archivos y de qué tamaño acepta cada plan, si cita de dónde saca la respuesta y cómo responde en español.",
      "**Cómo probarlo antes de pagar:** diez preguntas con respuesta conocida; si acierta nueve o diez y dice «no figura» en el resto, sirve.",
      "**Los datos de la empresa:** en planes de trabajo, con reglas escritas sobre qué documentos se cargan.",
    ],
    img: "/images/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos.jpg",
    imgLabel: "/images/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una de las mejores cosas que se pueden hacer con IA en una PyME es que responda con **tu** información: la lista de precios, el manual de procedimientos, las condiciones de venta. Tanto Claude como ChatGPT ofrecen «proyectos» para eso: un espacio donde se cargan documentos e instrucciones, y las conversaciones dentro lo usan. Acá lo que dicen sus páginas de planes.",
      },
      {
        tipo: "tabla",
        titulo: "Qué incluye cada plan",
        columnas: ["", "Claude", "ChatGPT"],
        filas: [
          ["Plan gratuito", "Gratis; hasta 5 proyectos; búsqueda en la web", "Proyectos: sí; subida de archivos «limitada»"],
          ["Plan individual pago", "Pro: 17 USD por mes con pago anual (200 USD por adelantado) o 20 USD mensual", "Plus incluye proyectos y «más subidas»; el precio está en su página de planes"],
          ["Plan para equipos", "Team: 20 USD por usuario y mes (anual) o 25 USD (mensual); de 2 a 150 usuarios", "Business: equipo, conocimiento de la empresa y plugins; el precio está en su página de planes"],
          ["Planes mayores", "Max: 100 USD por mes; Ultra: 200 USD", "Pro: «subidas ilimitadas» según su página"],
          ["Hojas de cálculo", "Claude Sheets, en beta, para Pro, Team y Enterprise", "Extensiones para Excel, Word, PowerPoint y Google Sheets en Plus y Pro"],
        ],
        fuente: "claude.com/pricing y chatgpt.com/pricing, consultadas el 3/12/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué mirar antes de elegir",
      },
      {
        tipo: "lista",
        items: [
          "**Cuántos archivos y de qué tamaño acepta un proyecto en cada plan.** Probalo con tus documentos reales en el plan que pensás contratar.",
          "**Las citas:** pedile que indique de qué documento salió cada dato y fijate si lo hace.",
          "**El español:** cargá documentos en español y comprobá cómo responde.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probarlo antes de pagar",
      },
      {
        tipo: "parrafo",
        texto:
          "Con los planes gratuitos se puede probar con documentos que no sean sensibles, como un manual de procedimientos sin datos de personas o una lista de preguntas frecuentes. La prueba es simple: cargá el documento y hacé **diez preguntas cuya respuesta ya sepas**. Anotá cuántas contesta bien, cuántas no encuentra y si alguna la inventa.",
      },
      {
        tipo: "tabla",
        titulo: "La prueba de las diez preguntas",
        columnas: ["Resultado", "Qué significa"],
        filas: [
          ["9 o 10 correctas, el resto «no figura»", "Está listo para una prueba con el equipo"],
          ["Alguna respuesta inventada", "Cuidado: revisá cómo están escritos los documentos antes de usar"],
          ["Muchas que no encuentra", "Los documentos están desordenados: ordenalos primero (ver la nota sobre planillas y carpetas)"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Y los datos de la empresa",
      },
      {
        tipo: "parrafo",
        texto:
          "Para documentos con precios, contratos o datos de clientes, corresponde un plan de empresa (Team o Business) y no una cuenta personal. Con el administrador se define quién ve qué. Ya lo tratamos en [¿es seguro subir datos de la empresa a ChatGPT?](/blog/es-seguro-subir-datos-empresa-chatgpt) y en [qué se puede y qué no](/blog/chatgpt-para-empresas-que-se-puede-y-que-no).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué documentos cargar primero",
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta subir todo. Los proyectos rinden más con pocos documentos buenos y actualizados que con cientos desordenados. Para una PyME, recomendamos empezar con uno de estos, según el área:",
      },
      {
        tipo: "tabla",
        titulo: "Un proyecto por área para empezar",
        columnas: ["Proyecto", "Qué documentos cargar", "Para qué tarea"],
        filas: [
          ["Ventas", "Lista de precios vigente, condiciones de venta, dos o tres presupuestos modelo", "Borradores de presupuestos"],
          ["Atención al cliente", "Preguntas frecuentes, políticas de envío, cambios y garantía", "Respuestas a clientes"],
          ["Administración", "Procedimientos de cobranza, modelo de informe mensual", "Recordatorios e informes"],
          ["Inducción", "Manual del puesto, organigrama, procedimientos clave", "Responder dudas de quien entra"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de cargar, asegurate de que cada documento esté en su versión vigente y sin duplicados. Si hay tres listas de precios, la IA va a usar cualquiera. Lo explicamos en [ordenar planillas y carpetas antes de usar IA](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Las instrucciones fijas del proyecto",
      },
      {
        tipo: "parrafo",
        texto:
          "Además de los documentos, cada proyecto tiene instrucciones que se aplican a todas las conversaciones. Es donde va lo que antes había que repetir en cada pedido:",
      },
      {
        tipo: "cita",
        texto:
          "Respondé sólo con la información de los documentos de este proyecto. Para cada dato, indicá de qué documento sale. Si algo no figura, decí «No figura en los documentos» y no lo completes. Usá español rioplatense y un tono cordial y directo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para escribir instrucciones más completas, usá la [plantilla en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo mantener un proyecto al día",
      },
      {
        tipo: "lista",
        items: [
          "**Una persona a cargo de cada proyecto,** que reemplaza los documentos cuando cambian.",
          "**Una fecha en el nombre del documento** para saber cuál es la versión cargada.",
          "**Una revisión mensual,** con las mismas diez preguntas de la prueba inicial, para confirmar que sigue respondiendo bien.",
          "**Registro en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona):** qué proyecto existe, para qué sirve y quién lo cuida.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Gemini tiene un enfoque parecido con sus skills y con el acceso a Drive; lo explicamos en [Google cambia los Gems por skills](/blog/skills-de-gemini-reemplazan-gems-equipo) y en [Workspace con Gemini](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes). Si querés ver los proyectos aplicados a un sector, mirá [cotizaciones en talleres metalúrgicos](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia) o [hojas técnicas en comercios del agro](/blog/ejemplo-agropecuaria-asesoramiento-de-insumos-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Tres proyectos para armar esta semana",
      },
      {
        tipo: "parrafo",
        texto:
          "Para que la idea baje a tierra, estos son tres proyectos que funcionan bien en casi cualquier PyME y que se pueden armar en una tarde cada uno:",
      },
      {
        tipo: "lista",
        items: [
          "**Atención al cliente:** con las preguntas frecuentes, la política de envíos, cambios y garantías y la lista de precios vigente. Sirve para preparar respuestas a consultas por WhatsApp o correo, que una persona revisa antes de enviar.",
          "**Presupuestos:** con la lista de precios, las condiciones comerciales y tres presupuestos reales como ejemplo. Sirve para armar borradores de cotización en minutos.",
          "**Procedimientos internos:** con los instructivos de las tareas de administración, compras o depósito. Sirve para que una persona nueva consulte cómo se hace algo sin interrumpir a un compañero.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "En los tres casos, la pieza que más rinde son las instrucciones fijas del proyecto: el tono, lo que nunca debe hacer, cuándo derivar a una persona y qué hacer si un dato no está en los documentos.",
      },
      {
        tipo: "subtitulo",
        texto: "Los errores más comunes",
      },
      {
        tipo: "lista",
        items: [
          "**Cargar demasiado:** subir todas las carpetas de la empresa hace que las respuestas mezclen información vieja y nueva. Mejor pocos documentos, vigentes y ordenados.",
          "**No poner fecha a los documentos:** cuando cambia la lista de precios, nadie sabe si el proyecto tiene la versión correcta.",
          "**Confiar sin revisar:** aunque la respuesta cite un documento, conviene comprobar el dato antes de mandarlo a un cliente.",
          "**Proyectos personales para tareas del equipo:** si cada persona arma el suyo, cada una responde distinto. Un proyecto compartido unifica criterios.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambia frente a pegar documentos en cada chat",
      },
      {
        tipo: "parrafo",
        texto:
          "La diferencia parece chica, pero en el día a día es grande. Sin proyecto, cada persona pega el documento que tiene a mano, muchas veces una versión vieja, y escribe las instrucciones de memoria. Con un proyecto, los documentos y las instrucciones están siempre ahí, iguales para todos, y se actualizan en un solo lugar. Es la diferencia entre que la IA ayude a una persona y que ayude al equipo con un criterio común.",
      },
      {
        tipo: "parrafo",
        texto:
          "Por eso conviene designar a una persona responsable de cada proyecto compartido: es quien actualiza los documentos cuando cambian, revisa las instrucciones fijas cada tanto y recibe los comentarios del equipo cuando una respuesta no fue buena. Con media hora por semana alcanza para mantenerlo al día.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es mejor?** Depende de la tarea, de los documentos y de lo que el equipo ya usa. Lo más confiable es probar las dos con tus propios documentos y las mismas diez preguntas de respuesta conocida, y quedarse con la que acierta más y cita mejor de dónde saca cada dato. Si la empresa ya paga una de las dos, empezá por esa antes de sumar otra suscripción.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si no uso ninguno de los dos?** Gemini ofrece algo parecido dentro de Google Workspace, con acceso a los documentos de Drive y skills con instrucciones guardadas. Microsoft Copilot hace lo mismo dentro de Microsoft 365. La lógica es igual en todos: pocos documentos buenos y actualizados, instrucciones fijas que piden citar la fuente y una prueba con preguntas de respuesta conocida antes de usarlo en serio.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un proyecto en ChatGPT o Claude?** Es un espacio de trabajo donde se cargan documentos —manuales, listas de precios, políticas— e instrucciones que se aplican a todas las conversaciones de ese espacio. Así la IA responde con la información de la empresa y en el formato que se definió, sin tener que pegar los documentos ni repetir las instrucciones cada vez. Sirve para tareas que se repiten.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo sé si la IA responde bien con mis documentos?** Armá diez preguntas cuya respuesta conocés y que estén en los documentos, más dos o tres que no estén. Hacelas en el proyecto. Si acierta nueve o diez y en las que no figuran dice que no figura, funciona bien. Si inventa respuestas, revisá los documentos y las instrucciones antes de usarlo con el equipo o con clientes.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro cargar documentos de la empresa en ChatGPT o Claude?** En los planes de trabajo, como ChatGPT Business o los planes de equipo de Claude, los datos no se usan para entrenar por defecto y hay administración de cuentas. Aun así, conviene cargar sólo lo que la tarea necesita, evitar datos personales o sensibles y tener escrito en la política de la empresa qué documentos se pueden subir y en qué herramienta.",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) definimos qué documentos cargar, cómo ordenarlos y cómo verificar lo que responde. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Claude — Precios", url: "https://claude.com/pricing" },
          { label: "ChatGPT — Precios", url: "https://chatgpt.com/pricing" },
          { label: "ChatGPT Business", url: "https://chatgpt.com/business/" },
        ],
      },
    ],
  },

  /* =================================================================
     H4 — IMÁGENES CON IA
     ================================================================= */
  {
    slug: "imagenes-con-ia-para-pymes-firefly-chatgpt-canva",
    titulo: "Imágenes con IA para una PyME: Adobe Firefly y ChatGPT, qué cobran y qué conviene revisar antes de publicar",
    tituloSeo: "Imágenes con IA para PyMEs: Firefly y ChatGPT",
    categoria: "Herramientas",
    fecha: "2026-11-12",
    fechaLabel: "12 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Para publicaciones, anuncios y fichas de producto, generar imágenes con IA es cada vez más común. Qué ofrecen y cobran Adobe Firefly y ChatGPT, y los cuidados para que una imagen no te traiga problemas.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien arma publicaciones, anuncios, afiches o fichas de producto.",
    claves: [
      "**Dos opciones comparadas:** Adobe Firefly, con su política sobre uso comercial, y la generación de imágenes de ChatGPT.",
      "**Cinco cuidados antes de publicar:** revisar el texto dentro de la imagen, cuidado con las personas, mantener el estilo de la marca y guardar lo que usaste, además de los términos de uso comercial.",
      "**Cuándo no conviene:** para mostrar el producto real que el cliente va a recibir.",
      "**Cuánto gastar:** empezar con lo que ya incluye tu plan y pagar más sólo si la tarea se repite.",
    ],
    img: "/images/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva.jpg",
    imgLabel: "/images/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una foto de fondo para un afiche, una ilustración para una publicación, una variante de un producto: son tareas donde una imagen generada puede ahorrar horas. Pero también hay riesgos: derechos, engaños al cliente, estilo que no es el de tu marca. Acá, dos de las herramientas más usadas.",
      },
      {
        tipo: "tabla",
        titulo: "Dos herramientas, según sus páginas",
        columnas: ["", "Adobe Firefly", "ChatGPT (imágenes)"],
        filas: [
          ["Plan gratuito", "Generaciones diarias limitadas de imágenes y video", "Creación de imágenes «limitada»"],
          ["Primer plan pago", "Standard: 9,99 USD por mes; 2.000 créditos (hasta 400 imágenes o 20 videos de 5 segundos)", "Go: «más creación de imágenes»; el precio está en su página de planes"],
          ["Plan intermedio", "Pro: 19,99 USD (4.000 créditos); promoción de 50% por 6 meses hasta el 6 de diciembre", "Plus: imágenes «más complejas y precisas»"],
          ["Plan alto", "Pro Plus: 49,99 USD (10.000 créditos); promoción de 60% por 6 meses", "Pro: creación «ilimitada y más rápida»"],
          ["Para equipos", "Pro para equipos: 19,99 USD por licencia; Premium: 199,99", "Business; el precio está en su página de planes"],
        ],
        fuente: "adobe.com/products/firefly/plans.html y chatgpt.com/pricing. Consultadas el 3/12/2026.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que dice Firefly sobre el uso comercial",
      },
      {
        tipo: "parrafo",
        texto:
          "Según Adobe, los resultados de sus modelos de Firefly son seguros para uso comercial y se entrenaron con contenido con licencia y de dominio público. Para los modelos de terceros disponibles dentro de la herramienta, es el usuario quien debe decidir si el contenido sirve para su proyecto. Antes de usarlo en una campaña, leé los términos completos.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué comprobar antes de usarlas",
      },
      {
        tipo: "lista",
        items: [
          "**Términos de uso comercial de las imágenes de ChatGPT.** Leé los términos de OpenAI antes de usarlas en una campaña.",
          "**El español en los pedidos.** Probá con un pedido real en español y revisá el resultado.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cinco cuidados antes de publicar",
      },
      {
        tipo: "lista",
        items: [
          "**No uses una imagen generada como si fuera una foto real de tu producto, tu local o tu equipo.** Es engañar al cliente.",
          "**Revisá el texto dentro de la imagen.** Las letras y los precios generados suelen salir mal.",
          "**Cuidado con las personas.** Un rostro inventado puede parecerse a alguien real.",
          "**Mantené el estilo de tu marca.** Si cada imagen tiene un estilo distinto, el feed se ve inconsistente. Armá una guía con colores y ejemplos.",
          "**Guardá lo que usaste:** qué herramienta, qué plan y qué pedido. Si un día hay un reclamo, tenés cómo explicarlo.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cuándo no conviene",
      },
      {
        tipo: "parrafo",
        texto:
          "Para el logo, la identidad de la marca y las fotos del producto real, conviene seguir con un diseñador y con fotos propias. La imagen generada sirve para fondos, ilustraciones y variantes; no para lo que representa a tu empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "Para qué sí y para qué no, en una PyME",
      },
      {
        tipo: "tabla",
        titulo: "Imágenes con IA: buenos y malos usos",
        columnas: ["Conviene para…", "No conviene para…"],
        filas: [
          ["Fondos y ambientaciones para publicaciones", "Fotos del producto que el cliente va a recibir"],
          ["Ilustraciones para artículos o presentaciones", "Imágenes de personas reales o que parezcan testimonios"],
          ["Bocetos para mostrar una idea a un cliente", "Logos y marcas registrables"],
          ["Variantes de un diseño para elegir", "Documentos o capturas que parezcan reales"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La regla de fondo es simple: **una imagen generada no puede hacerle creer al cliente algo que no es**. Si muestra un producto, tiene que ser el producto. Si muestra una persona, no puede parecer un cliente real.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo pedir una imagen que sirva",
      },
      {
        tipo: "parrafo",
        texto:
          "Los pedidos vagos dan imágenes genéricas, de esas que se reconocen como «hechas con IA» a la distancia. Un pedido útil tiene cinco partes:",
      },
      {
        tipo: "lista",
        items: [
          "**Qué se ve:** el objeto o la escena, concreta.",
          "**Para qué es:** publicación cuadrada para Instagram, portada horizontal, afiche vertical.",
          "**Estilo:** foto natural, ilustración plana, con los colores de tu marca.",
          "**Qué evitar:** texto dentro de la imagen, personas, logos de terceros.",
          "**Espacio libre:** dónde va a ir el texto que agregás después en tu editor.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Foto natural, luz de día, de una mesa de trabajo de madera con planos, una regla y una taza de café, vista desde arriba. Formato cuadrado para Instagram. Colores sobrios, azules y madera. Sin personas, sin texto, sin logos. Dejá libre el tercio inferior para agregar un título.",
      },
      {
        tipo: "subtitulo",
        texto: "Un flujo de trabajo para publicar sin problemas",
      },
      {
        tipo: "lista",
        items: [
          "**Generá varias opciones** y elegí con alguien más del equipo.",
          "**Agregá el texto en tu editor** (Canva u otro), no dentro de la imagen generada: así no aparecen errores de ortografía.",
          "**Revisá los cinco cuidados** antes de publicar.",
          "**Guardá la imagen con su pedido** en una carpeta, por si hay que justificar de dónde salió o rehacerla.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para las fichas de producto, el trabajo que más rinde con IA es el texto, no la imagen: lo contamos en [fichas de producto en tiendas online](/blog/ejemplo-tienda-online-fichas-de-producto-con-ia). Para un comercio que publica seguido, mirá la [guía de IA para comercios y locales](/blog/ia-para-comercios-y-locales-sin-area-de-sistemas). Y si estás armando la política de la empresa, sumá una línea sobre imágenes en [la política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo armar una guía visual para que las imágenes se parezcan entre sí",
      },
      {
        tipo: "parrafo",
        texto:
          "Uno de los problemas más comunes al usar IA para imágenes es que cada una sale con un estilo distinto, y las redes o el catálogo de la empresa terminan pareciendo de varias marcas. La solución es una guía visual corta, de una página, que se pega al principio de cada pedido:",
      },
      {
        tipo: "lista",
        items: [
          "**Colores de la marca,** con sus códigos, y cuáles no usar.",
          "**Estilo de las imágenes:** fotográfico o ilustrado, con luz natural o de estudio, con personas o sin personas.",
          "**Qué evitar:** textos dentro de la imagen, logos de otras marcas, personas reconocibles.",
          "**Formatos habituales:** cuadrado para publicaciones, vertical para historias, horizontal para la web.",
          "**Tres imágenes de referencia** que la empresa ya usó y le gustan.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con esa guía, distintas personas del equipo pueden pedir imágenes y obtener resultados parecidos. Y si la herramienta permite guardar estilos o plantillas, conviene cargar la guía ahí, para no tener que pegarla cada vez.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto tiempo ahorra, en la práctica",
      },
      {
        tipo: "parrafo",
        texto:
          "Para una PyME que publica varias veces por semana, el ahorro suele estar menos en crear la imagen y más en las variantes: adaptar una misma pieza a distintos formatos, cambiar el fondo de una foto de producto o probar dos o tres versiones antes de elegir. Esas tareas, que antes llevaban una tarde con un programa de diseño, se resuelven en minutos. Lo que no conviene es reemplazar las fotos reales de los productos: el cliente quiere ver lo que va a recibir, y una imagen generada que no coincide con el producto trae reclamos y devoluciones.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué decirle al equipo",
      },
      {
        tipo: "parrafo",
        texto:
          "Conviene que el equipo tenga claras tres reglas: no subir fotos de clientes ni de personas del equipo sin permiso, no pedir imágenes que imiten la marca o el estilo de otra empresa y revisar cada imagen antes de publicarla, con la misma lista de cuidados que usamos para los textos. Si estas tres reglas están en la política de uso de IA de la empresa, mejor: así no dependen de que cada persona se acuerde.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo vender un producto con una imagen generada?** Para mostrar el producto que el cliente va a recibir, no conviene: tiene que ver lo que compra, y una imagen generada puede mostrar detalles que el producto no tiene, lo que genera reclamos. Para ambientar una publicación o un fondo, sí, revisando los términos de uso comercial de la herramienta. Si la imagen muestra el producto, que sea una foto real.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto debería gastar?** Para empezar, lo que ya incluye el plan que pagás: muchas herramientas de IA generales traen generación de imágenes. Si la tarea se vuelve frecuente, por ejemplo publicaciones semanales, puede convenir un plan específico. Calculá cuántas imágenes usás por mes y compará con el costo de un banco de imágenes o de una sesión de fotos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta de imágenes con IA conviene a una PyME?** Depende del uso. Adobe Firefly se presenta como pensada para uso comercial y se integra con las herramientas de Adobe. ChatGPT genera imágenes dentro de la misma herramienta que muchas PyMEs ya usan para texto. Probá las dos con el mismo pedido y tres usos reales de tu empresa, y revisá los términos de uso comercial antes de publicar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Las imágenes generadas con IA tienen derechos de autor?** Es un tema que todavía se discute en varios países y conviene no asumir nada. Lo práctico para una PyME es revisar los términos de uso comercial de la herramienta, evitar pedir imágenes en el estilo de un artista o con marcas de terceros, y no usar imágenes generadas para logos o elementos que quieras registrar. Ante una duda importante, consultá a un abogado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Se nota que una imagen está hecha con IA?** Muchas veces sí: manos raras, textos con errores, brillos exagerados o un estilo genérico. Para que no se note, pedí estilos naturales, sin texto dentro de la imagen, con los colores de tu marca, y revisá los detalles antes de publicar. Para fotos de productos, personas o lugares reales, siempre conviene una foto real.",
      },
      {
        tipo: "parrafo",
        texto:
          "Poner reglas de uso por escrito, también para las imágenes, es parte del trabajo del [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Adobe — Planes de Firefly", url: "https://www.adobe.com/products/firefly/plans.html" },
          { label: "ChatGPT — Precios", url: "https://chatgpt.com/pricing" },
        ],
      },
    ],
  },

  /* =================================================================
     H5 — GOOGLE WORKSPACE CON GEMINI
     ================================================================= */
  {
    slug: "google-workspace-con-gemini-planes-y-precios-para-pymes",
    titulo: "Google Workspace con Gemini: qué incluye cada plan y cuánto cuesta, para una PyME que usa Gmail y Drive",
    tituloSeo: "Google Workspace con Gemini: planes y precios",
    categoria: "Herramientas",
    fecha: "2026-11-11",
    fechaLabel: "11 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Si tu equipo ya trabaja con Gmail, Drive y Sheets, la IA de Google puede venir en lo que ya pagás. Qué trae cada plan de Workspace según su página de precios, el descuento que empieza el 17 de diciembre y qué revisar antes de contratar, como el precio en pesos.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si tu equipo ya trabaja con Gmail, Drive y Sheets, o si estás eligiendo entre Google y Microsoft.",
    claves: [
      "**La clave:** la IA de Google viene en lo que ya pagás según el plan de Workspace; no todos los planes traen lo mismo.",
      "**Qué revisar antes de contratar:** el precio en pesos, qué ediciones tienen «Tomar notas por mí» en Meet y si tu edición trae Workspace Studio.",
      "**Cómo decidir:** si sólo necesitás correo y almacenamiento, el plan básico; si querés Gemini en Docs, Sheets y Meet, el que lo incluya.",
      "**Una fecha:** el descuento que empieza el 17 de diciembre de 2026.",
    ],
    img: "/images/blog/google-workspace-con-gemini-planes-y-precios-para-pymes.jpg",
    imgLabel: "/images/blog/google-workspace-con-gemini-planes-y-precios-para-pymes.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Antes de contratar una herramienta nueva de IA, conviene mirar qué viene ya con lo que usás. Muchas PyMEs trabajan con Google para el correo, los archivos y las planillas, y Google fue sumando Gemini a esos programas. La clave: **depende del plan**.",
      },
      {
        tipo: "tabla",
        titulo: "Los planes, según la página de Google Workspace",
        columnas: ["", "Starter", "Standard", "Plus"],
        filas: [
          ["Precio por usuario y mes (lista, en USD)", "7", "14", "22"],
          ["Almacenamiento", "30 GB por persona", "2 TB compartidos", "5 TB"],
          ["Gemini", "Asistente en Gmail y chat con Gemini", "Gemini en Gmail, Docs, Meet y más; Gemini Notebook con acceso ampliado", "Todo lo de Standard y más"],
          ["Gemini en Docs, Sheets, Slides, Meet, Chat y Drive", "No incluido, según la tabla comparativa", "Incluido", "Incluido"],
          ["Límite de usuarios", "300", "300", "300"],
        ],
        fuente: "workspace.google.com/pricing, consultada el 3/12/2026. Con compromiso anual hay un 16% de descuento: confirmá en el alta si el precio que ves es mensual o anual.",
      },
      {
        tipo: "subtitulo",
        texto: "El descuento que empieza el 17 de diciembre",
      },
      {
        tipo: "parrafo",
        texto:
          "La página muestra precios introductorios para clientes nuevos: **30% en Starter (4,90 USD) y 20% en Standard (11,20 USD)**, para los primeros 20 usuarios y por 12 meses, con vigencia del 17 de diciembre de 2026 al 17 de diciembre de 2027. Al 3 de diciembre todavía no estaba activo. No aparece promoción visible para Plus.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué revisar antes de contratar",
      },
      {
        tipo: "lista",
        items: [
          "**El precio en pesos.** La página muestra dólares: preguntale a tu proveedor o mirá el alta para saber cuánto es en pesos.",
          "**Qué ediciones tienen la función «Tomar notas por mí» de Meet.** Google habla de «una edición elegible»: confirmalo en tu consola de administración.",
          "**Si tu edición trae Workspace Studio,** la herramienta de automatizaciones. Hay un complemento llamado «AI Expanded Access» con más automatizaciones. Lo contamos en [esta nota](/blog/google-workspace-studio-automatizar-sin-programar).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo decidir entre los planes",
      },
      {
        tipo: "lista",
        items: [
          "**Si el equipo sólo necesita correo y almacenamiento básico,** Starter alcanza. Pero Gemini queda limitado.",
          "**Si querés que Gemini trabaje en Docs, Sheets y Meet,** el piso es Standard.",
          "**Si no sabés cuánta IA vas a usar,** probá con una o dos personas antes de pasar a todo el equipo, y [medí](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué tareas resuelve Gemini dentro de Workspace",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de mirar planes, conviene saber para qué lo vas a usar. Estas son las tareas donde más vemos rendir la IA de Google en PyMEs que ya trabajan con Gmail y Drive:",
      },
      {
        tipo: "lista",
        items: [
          "**Gmail:** resumir hilos largos, redactar respuestas con el tono de la empresa y encontrar correos por lo que dicen, no sólo por palabras exactas.",
          "**Sheets:** analizar planillas de ventas o cobranzas y armar resúmenes. Los números se verifican en la planilla.",
          "**Docs:** borradores de propuestas, procedimientos y comunicados a partir de notas.",
          "**Meet:** resúmenes de reuniones con tareas, en las ediciones que lo incluyen. Lo comparamos con otras opciones en [notas de reuniones con IA](/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa).",
          "**Drive:** preguntar sobre documentos de la empresa sin abrirlos uno por uno.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probar antes de cambiar de plan",
      },
      {
        tipo: "parrafo",
        texto:
          "Si estás pensando en subir de plan por la IA, hacé una prueba de dos semanas con dos o tres personas en lugar de cambiar a toda la empresa:",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí dos tareas concretas** del mapa de tareas, por ejemplo resumen de reuniones y borradores de respuestas a clientes.",
          "**Medí el tiempo antes y después** con la guía de [cómo calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
          "**Decidí con números:** si las dos personas ahorran varias horas por mes, el cambio de plan se justifica para quienes hacen esas tareas, no necesariamente para todos.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Google o Microsoft: cómo pensarlo",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu empresa ya trabaja con Google, lo razonable es aprovechar Gemini antes de sumar otra herramienta. Si trabaja con Microsoft 365, el equivalente es Copilot; repasamos los cambios recientes en [Copilot sin Microsoft 365](/blog/copilot-sin-microsoft-365-conviene-pyme). Cambiar de una plataforma a otra sólo por la IA rara vez conviene: el costo de migrar correos, archivos y costumbres suele ser mayor que la diferencia entre asistentes.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y antes de cualquier cambio, mirá qué más trae tu edición: [Workspace Studio](/blog/google-workspace-studio-automatizar-sin-programar) permite automatizar tareas sin programar, y las [skills de Gemini](/blog/skills-de-gemini-reemplazan-gems-equipo) guardan instrucciones para todo el equipo. Para comparar con ChatGPT y Claude, tenemos [cuál conviene para tu empresa](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué configurar el primer día",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la empresa decide contratar o pasar de plan, hay una serie de ajustes que conviene hacer desde la consola de administración antes de que el equipo empiece a usar Gemini con datos de la empresa:",
      },
      {
        tipo: "lista",
        items: [
          "**Quién tiene acceso a Gemini:** se puede activar para toda la empresa o sólo para algunas personas o áreas. Para empezar, conviene activarlo para quienes van a hacer la primera prueba.",
          "**Permisos de las carpetas compartidas:** Gemini puede leer lo que la persona puede ver. Si hay carpetas con datos sensibles compartidas con demasiada gente, es el momento de corregirlo.",
          "**Cuentas personales:** pedile al equipo que no use su cuenta personal de Gmail para tareas de la empresa, porque esas cuentas no tienen las mismas condiciones sobre los datos.",
          "**Un responsable:** una persona que conozca la consola, revise los ajustes y sea el contacto si algo no funciona.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Estos ajustes llevan una o dos horas y evitan la mayoría de los problemas de privacidad que aparecen después. No requieren conocimientos técnicos avanzados: la consola de Google tiene guías paso a paso, y el proveedor que gestiona el dominio de la empresa también puede ayudar.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo medir si el plan se paga solo",
      },
      {
        tipo: "parrafo",
        texto:
          "Una forma simple de saber si el plan con Gemini vale lo que cuesta es elegir dos o tres tareas concretas antes de contratar y medir el tiempo que llevan, por ejemplo: resumir hilos largos de correo, preparar el acta de la reunión semanal y armar el primer borrador de un informe mensual. Después de un mes con Gemini, se vuelve a medir. Si la suma del tiempo ahorrado por persona, multiplicada por el costo de esa hora, supera lo que cuesta el plan, se paga solo. Si no, conviene revisar si el problema es la herramienta o que el equipo todavía no la incorporó en su trabajo diario. Lo explicamos paso a paso en [cómo calcular cuánto tiempo ahorra una tarea con IA](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué pasa con las suscripciones sueltas",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas PyMEs llegan a esta decisión con varias suscripciones individuales ya pagas: una persona con ChatGPT, otra con Claude, otra con una herramienta de notas de reuniones. Antes de sumar Gemini, conviene hacer la lista completa de lo que se paga, quién lo usa y para qué. A veces el plan de Workspace reemplaza dos o tres de esas suscripciones; otras veces no, porque una herramienta resuelve algo que Gemini no hace igual de bien. La regla que proponemos es simple: cada suscripción tiene que tener una tarea concreta y una persona que la use todas las semanas. Lo que no cumple esas dos condiciones se da de baja.",
      },
      {
        tipo: "cita",
        texto:
          "Antes de contratar una herramienta nueva, mirá qué ya pagás y qué uso real tiene.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si trabajo con Microsoft?** El equivalente de Gemini en Microsoft 365 es Copilot, que trabaja dentro de Outlook, Word, Excel y Teams según el plan. La lógica para decidir es la misma: aprovechar primero lo que viene con lo que ya pagás, probar con dos o tres tareas concretas y medir. Cambiar de plataforma sólo por la IA rara vez se justifica, por el costo de migrar todo lo demás.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Gemini lee todo lo que hay en mi Drive?** Gemini puede usar los archivos a los que el usuario tiene acceso cuando se le pide algo, respetando los permisos que ya existen en Drive. Por eso conviene revisar los permisos compartidos: si alguien tiene acceso a una carpeta que no debería, Gemini también podrá usarla en sus respuestas. Ordenar los permisos antes de activar la IA es una buena práctica.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene cambiar de plan por la IA?** Conviene probar antes. Elegí dos o tres personas y dos tareas concretas, medí el tiempo antes y después durante dos semanas y decidí con números. Muchas veces el cambio se justifica sólo para quienes hacen ciertas tareas, no para toda la empresa. Revisá también el precio en pesos y si hay descuentos vigentes en la fecha en que contratás.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué incluye Gemini en Google Workspace para empresas?** Según el plan, Gemini trabaja dentro de Gmail, Docs, Sheets, Slides, Meet, Chat y Drive: resume, redacta, analiza planillas, toma notas de reuniones y responde preguntas sobre documentos. No todos los planes incluyen lo mismo, así que conviene revisar la página de precios de Google y la consola de administración para ver qué tiene tu edición.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta Google Workspace con Gemini?** El precio depende del plan y se publica en dólares por usuario y por mes, con un precio en pesos que conviene confirmar al contratar. Google anunció un descuento que empieza el 17 de diciembre de 2026. Antes de elegir, definí qué tareas querés resolver con IA, porque el plan más caro sólo se justifica si el equipo va a usar lo que agrega.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si necesitás elegir plan sin pagar de más, en el [Programa INTEGRA](/programa-integra) empezamos por la tarea y después elegimos la herramienta. El primer paso es una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Google Workspace — Precios", url: "https://workspace.google.com/pricing" },
          { label: "Google Meet — Tomar notas por mí", url: "https://support.google.com/meet/answer/14754931?hl=en" },
        ],
      },
    ],
  },

  /* =================================================================
     H6 — QUÉ SE PUEDE HACER GRATIS
     ================================================================= */
  {
    slug: "que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar",
    titulo: "Qué se puede hacer gratis con IA en una PyME y cuándo conviene empezar a pagar",
    tituloSeo: "IA gratis para PyMEs: qué incluye y cuándo pagar",
    categoria: "Herramientas",
    fecha: "2026-11-10",
    fechaLabel: "10 de noviembre de 2026",
    actualizado: "2026-12-03",
    actualizadoLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Casi todas las herramientas tienen un plan gratuito, pero cada uno tiene un límite distinto. Qué incluyen hoy los de Otter, Fathom, Claude, ChatGPT, Zapier, Make y Firefly según sus páginas, para qué tareas alcanzan y las cuatro señales de que llegó el momento de pagar.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve si estás empezando y no querés pagar suscripciones antes de saber si sirven.",
    claves: [
      "**Gratis alcanza** para probar tareas sin datos sensibles: textos de marketing, preguntas frecuentes, procedimientos.",
      "**Cuatro señales para pagar:** te topaste con el límite dos veces en un mes, más de una persona usa lo mismo, los datos ya son de la empresa o la tarea ya probó que ahorra tiempo.",
      "**Lo que el plan gratuito no da:** garantías sobre tus datos, continuidad y soporte.",
      "**Una regla:** no sumar una suscripción sin dar de baja o justificar otra.",
    ],
    img: "/images/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar.jpg",
    imgLabel: "/images/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Empezar gratis es una buena idea, con una condición: **que lo que subas no sea sensible**. Para probar una tarea con textos de marketing, preguntas frecuentes o procedimientos sin datos de personas, los planes gratuitos alcanzan. Esto es lo que ofrece cada uno según sus páginas oficiales al 3 de diciembre de 2026.",
      },
      {
        tipo: "tabla",
        titulo: "Los planes gratuitos, uno por uno",
        columnas: ["Herramienta", "Qué incluye gratis", "Para qué alcanza"],
        filas: [
          ["Otter", "300 minutos de transcripción por mes; 30 minutos máximo por conversación", "Unas diez reuniones cortas por mes"],
          ["Fathom", "Grabaciones y transcripciones ilimitadas, con resúmenes de IA", "Probar actas de reuniones; conviene probarlo antes en español"],
          ["Claude", "Uso limitado cada 5 horas y cada semana; hasta 5 proyectos; búsqueda en la web", "Probar instrucciones y documentos sin datos sensibles"],
          ["ChatGPT", "Mensajes y subidas limitados; proyectos; búsqueda; creación de imágenes limitada", "Probar una tarea de redacción o de consulta"],
          ["Zapier", "100 tareas por mes; flujos de dos pasos; revisa novedades cada 15 minutos", "Un flujo sencillo con poco volumen"],
          ["Make", "1.000 créditos por mes", "Unos pocos flujos con volumen bajo"],
          ["Adobe Firefly", "Generaciones diarias limitadas de imágenes y video", "Algunas imágenes por semana"],
        ],
        fuente: "páginas oficiales de precios de cada herramienta, consultadas el 3/12/2026. n8n no tiene plan gratuito en la nube: ofrece una prueba de 14 días.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuatro señales de que llegó el momento de pagar",
      },
      {
        tipo: "lista",
        items: [
          "**Te topaste con el límite dos veces en el mismo mes.** Una vez puede ser un día raro; dos, es un patrón.",
          "**Más de una persona usa lo mismo.** Un plan gratuito personal no sirve para compartir instrucciones ni permisos.",
          "**Los documentos o los datos ya son de la empresa.** Ahí corresponde un plan de empresa, con otras condiciones de privacidad.",
          "**La tarea ya probó que ahorra tiempo.** Si la [cuenta del ahorro](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia) da bien, pagar es una consecuencia.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que el plan gratuito no te da",
      },
      {
        tipo: "lista",
        items: [
          "**Garantías sobre tus datos.** Los planes individuales y gratuitos tienen condiciones distintas a los de empresa. Revisalas.",
          "**Continuidad.** Un plan gratuito puede cambiar sus límites sin aviso.",
          "**Soporte.** Si algo falla, no hay a quién llamar.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Una regla para no acumular suscripciones",
      },
      {
        tipo: "parrafo",
        texto:
          "Pagá por una sola herramienta a la vez, y sólo cuando la tarea ya demostró su valor. Después, una vez por trimestre, hacé la [auditoría de suscripciones](/blog/auditar-suscripciones-de-ia-pyme): dar de baja lo que no se usó cuesta menos que seguir pagándolo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué tareas se pueden probar gratis, por área",
      },
      {
        tipo: "tabla",
        titulo: "Para probar sin pagar (y sin datos sensibles)",
        columnas: ["Área", "Tarea para probar gratis", "Cuándo pasar a pago"],
        filas: [
          ["Ventas", "Descripciones de productos con datos públicos", "Cuando se usan presupuestos con datos de clientes"],
          ["Atención al cliente", "Respuestas tipo para preguntas frecuentes", "Cuando se pegan mensajes reales de clientes"],
          ["Administración", "Plantillas de comunicados y procedimientos", "Cuando se analizan planillas de la empresa"],
          ["Marketing", "Ideas y textos para publicaciones", "Cuando se publica todas las semanas y se llega al límite"],
          ["Reuniones", "Resúmenes de reuniones internas sin datos sensibles", "Cuando se graban reuniones con clientes"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probar bien en un plan gratuito",
      },
      {
        tipo: "lista",
        items: [
          "**Una tarea por herramienta,** con un objetivo claro: «ver si nos sirve para las respuestas tipo».",
          "**Datos inventados o públicos** en lugar de datos de clientes.",
          "**Dos semanas y una decisión.** Si la tarea funciona y se va a hacer con datos reales, pasá al plan de trabajo.",
          "**Anotá lo que aprendiste** en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona), aunque la prueba no siga.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto cuesta pasar a pago, en grandes números",
      },
      {
        tipo: "parrafo",
        texto:
          "Para una PyME, el primer gasto suele ser un plan de trabajo de una herramienta general (ChatGPT, Claude o Gemini) para las personas que más la usan, de unos 20 a 30 dólares por persona por mes según el plan. A eso se suma, si hace falta, una herramienta específica, como notas de reuniones o automatizaciones. **El costo más grande no es la licencia, es el tiempo del equipo**: lo explicamos en [cuánto cuesta implementar IA en una PyME](/blog/cuanto-cuesta-implementar-ia-pyme-2026).",
      },
      {
        tipo: "subtitulo",
        texto: "El error más caro: pagar y no usar",
      },
      {
        tipo: "parrafo",
        texto:
          "Es más común de lo que parece: suscripciones que alguien contrató para probar y siguen debitándose meses después. Una revisión trimestral evita gastos que nadie usa; tenemos la guía en [por qué tu PyME paga suscripciones de IA que no usa](/blog/auditar-suscripciones-de-ia-pyme). Y para comparar antes de pagar, usá la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ordenar qué herramientas pagar según las tareas de tu empresa, es parte del trabajo del [Programa INTEGRA](/programa-integra): primero se elige la tarea, después la herramienta y recién después el plan.",
      },
      {
        tipo: "subtitulo",
        texto: "Una cuenta rápida para decidir",
      },
      {
        tipo: "parrafo",
        texto:
          "Si una persona ahorra dos horas por semana con una tarea, son unas ocho horas por mes. Multiplicá esas horas por lo que cuesta la hora de esa persona y compará con el precio del plan en pesos. En casi todas las PyMEs que acompañamos, cuando la tarea ya probó que funciona, la cuenta da a favor del plan pago con holgura. Lo que no conviene es pagar antes de tener esa cuenta hecha.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué cuidar con los datos en un plan gratuito",
      },
      {
        tipo: "parrafo",
        texto:
          "El punto más delicado de los planes gratuitos no es lo que hacen, sino qué pasa con lo que se escribe en ellos. En muchos casos, las condiciones de uso de los planes gratuitos y personales permiten que las conversaciones se usen para mejorar los modelos, salvo que la persona lo desactive en la configuración. En los planes de empresa, en cambio, lo habitual es que los datos no se usen para entrenar. Por eso proponemos una regla simple mientras se prueba gratis:",
      },
      {
        tipo: "lista",
        items: [
          "**Sí:** textos públicos, ejemplos inventados, borradores sin nombres ni montos, preguntas generales.",
          "**No:** datos de clientes, nombres y teléfonos, montos de facturas, contratos, información de empleados.",
          "**Siempre:** revisar la configuración de privacidad de la cuenta y desactivar el uso para entrenamiento si la opción existe.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando una tarea necesita datos reales de la empresa para funcionar, esa es una de las señales más claras de que llegó el momento de pagar un plan de empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo pasar de gratis a pago sin desorden",
      },
      {
        tipo: "parrafo",
        texto:
          "El paso de gratis a pago suele hacerse de a una persona: alguien se cansa de los límites y paga una suscripción con su tarjeta. A los pocos meses, la empresa tiene varias suscripciones distintas, sin control. Para evitarlo, conviene decidir el paso como empresa: elegir una herramienta para el equipo que va a usarla, contratar un plan de empresa a nombre de la empresa, cargar ahí las instrucciones que ya funcionaron en la prueba gratuita y dar de baja las suscripciones individuales que queden sin uso. Así la empresa controla los datos, sabe cuánto gasta y puede sumar o quitar personas cuando cambia el equipo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer si el presupuesto es muy ajustado",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la empresa todavía no puede pagar un plan para todo el equipo, hay un camino intermedio: pagar un solo plan para la persona que sostiene el método, que prueba las tareas con datos reales, y que el resto del equipo siga con planes gratuitos sólo para tareas sin datos sensibles. Cuando la primera tarea demuestra el ahorro con números, ese mismo número justifica sumar más personas al plan pago.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas herramientas gratuitas conviene probar a la vez?** Dos o tres como máximo, cada una con una tarea concreta. Probar muchas herramientas a la vez dispersa la atención y no deja sacar conclusiones. Es mejor probar bien una tarea en una herramienta durante dos semanas, decidir y pasar a la siguiente. Las herramientas gratuitas cambian sus límites seguido, así que conviene revisar las condiciones antes de empezar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo las comparo?** Con la misma tarea y los mismos casos en cada una, y con las mismas preguntas: si resuelve la tarea, si funciona bien en español, cuánto cuesta el plan que necesitarías, qué pasa con tus datos, si se conecta con lo que ya usás y si al equipo le resulta fácil. La grilla de ocho preguntas que publicamos sirve para esto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta en total empezar?** Se puede empezar sin gastar, con planes gratuitos y datos no sensibles. Cuando una tarea demuestra que ahorra tiempo y se usa con datos de la empresa, el primer gasto suele ser un plan de trabajo de unos 20 a 30 dólares por persona por mes para quienes la usan. El costo más importante es el tiempo del equipo para probar, medir y ordenar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro usar IA gratis con datos de la empresa?** No es lo recomendable. En muchos planes gratuitos o personales, las conversaciones pueden usarse para mejorar los modelos y no hay administración de cuentas. Para probar, usá datos inventados o públicos. Cuando la tarea requiera datos de clientes, precios o documentos internos, conviene pasar a un plan de trabajo con condiciones claras sobre el uso de los datos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta de IA gratis conviene para una PyME?** Para empezar, cualquiera de las tres grandes —ChatGPT, Claude o Gemini— en su versión gratuita sirve para probar textos, respuestas tipo y procedimientos sin datos sensibles. Si ya usás Google Workspace o Microsoft 365, mirá primero qué IA trae tu plan. Más que la herramienta, importa elegir una tarea concreta y medir si ahorra tiempo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Una prueba con un plan gratuito, con una tarea elegida con criterio, es el mejor primer paso. En el [Programa INTEGRA](/programa-integra) te acompañamos en eso, y se empieza con una Consultoría Estratégica Gratuita.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Otter.ai — Precios", url: "https://otter.ai/pricing" },
          { label: "Fathom — Precios", url: "https://fathom.ai/pricing" },
          { label: "Claude — Precios", url: "https://claude.com/pricing" },
          { label: "ChatGPT — Precios", url: "https://chatgpt.com/pricing" },
          { label: "Zapier — Precios", url: "https://zapier.com/pricing" },
          { label: "Make — Precios", url: "https://www.make.com/en/pricing" },
          { label: "Adobe — Planes de Firefly", url: "https://www.adobe.com/products/firefly/plans.html" },
        ],
      },
    ],
  },
];
