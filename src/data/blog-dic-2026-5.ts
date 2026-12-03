/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 5 de 5) — HERRAMIENTAS
   Precios y funciones: leídos en las páginas oficiales el 3/12/2026.
   Lo que no se pudo leer figura como «no verificado».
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
    fecha: "2026-12-03",
    fechaLabel: "3 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Tres formas de que las reuniones terminen en un resumen sin que nadie escriba: Otter, Fathom y la función «Tomar notas por mí» de Google Meet. Qué cobra cada una según sus páginas, qué dice sobre el español y qué no pudimos verificar, con una regla para elegir según cómo reúne tu equipo.",
    img: "/images/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa.jpg",
    imgLabel: "/images/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una reunión sin acta es una reunión que se olvida. Y escribirla le toca siempre a la misma persona. Estas herramientas graban, transcriben y resumen. Leímos las páginas oficiales de cada una el 3 de diciembre de 2026; los datos son de ese día y los precios están en dólares, por usuario y por mes.",
      },
      {
        tipo: "tabla",
        titulo: "Las tres, lado a lado",
        columnas: ["", "Otter", "Fathom", "Google Meet (Gemini)"],
        filas: [
          ["Plan gratuito", "Sí: 300 min por mes, máximo 30 min por conversación", "Sí: grabaciones y transcripciones ilimitadas", "No: requiere una edición de Workspace o un plan de Google AI"],
          ["Primer plan pago", "Pro: 16,99 mensual o 8,33 anual", "Premium: 20 mensual o 16 anual", "Incluido en las ediciones de Workspace que lo permiten"],
          ["Para equipos", "Business: 30 mensual o 19,99 anual", "Team: 19 mensual o 15 anual (mínimo 2 usuarios)", "Según la edición de Workspace"],
          ["Español", "Sí, entre 17 idiomas", "No confirmado en lo que leímos", "Sí; un solo idioma por reunión"],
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
          "**Otter.** El plan gratuito incluye 300 minutos por mes, tres importaciones de archivos en toda la vida de la cuenta y un historial de 25 conversaciones. El Pro sube a 1.200 minutos por mes y reuniones de hasta 90 minutos, con historial ilimitado. Business agrega transcripción ilimitada en reuniones y hasta 4 horas por reunión. Es la única de las tres donde pudimos confirmar el español en la tabla de idiomas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Fathom.** Su plan gratuito se presenta como «gratis para siempre», con grabaciones y transcripciones ilimitadas y resúmenes con IA. Algunas funciones de IA figuran con «uso limitado», y el texto no permite asignar con certeza cada límite al plan gratuito. La página habla de «soporte multi-idioma» pero no lista cuáles, así que **el español no está confirmado**. El plan Enterprise tiene un precio ambiguo en el texto que leímos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Google Meet.** La función «Tomar notas por mí» necesita una edición de Workspace o un plan de Google AI elegibles; el organizador de la reunión tiene que tener esa edición. El artículo no enumera cuáles. Admite español, con un solo idioma por reunión, y recomienda reuniones de entre 15 minutos y 8 horas. En la tabla de precios de Workspace, Gemini en Meet aparece como no incluido en la edición más barata y como incluido en las otras tres, pero eso es una lectura del orden de las columnas, no un dato confirmado.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no pudimos verificar",
      },
      {
        tipo: "lista",
        items: [
          "**Fireflies:** la página trajo los títulos pero no las cifras. Sabemos que cobra por usuario y que su FAQ menciona el español como soporte en beta para algunos idiomas.",
          "**Copilot en Microsoft Teams:** no leímos ninguna página oficial.",
          "**Cualquier precio en pesos.** Todas cotizan en dólares.",
        ],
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay que avisar que se graba?** Sí, como buena práctica: avisarle a los participantes y, en reuniones con clientes, pedir su conformidad. Cada herramienta tiene sus propios avisos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y la calidad del resumen?** Siempre se revisa. Una acta con una tarea mal asignada es peor que ninguna. Usá la [lista de control](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo comparo con otras?** Con la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia).",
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
    fecha: "2026-12-03",
    fechaLabel: "3 de diciembre de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Las tres conectan programas entre sí para que una tarea se haga sola, pero cobran de maneras distintas: por tarea, por crédito o por ejecución. Qué leímos en sus páginas de precios el 3 de diciembre, qué no pudimos ver y cómo decidir según quién va a armar y mantener las automatizaciones.",
    img: "/images/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme.jpg",
    imgLabel: "/images/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Zapier, Make y n8n hacen lo mismo en esencia: «cuando pasa esto en un programa, hacé aquello en otro». Lo que cambia es **cómo cobran, quién las puede armar y qué pasa cuando crece el volumen**. Leímos las páginas oficiales el 3 de diciembre de 2026.",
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
          ["Primer plan pago", "Pro, 750 tareas: 19,99 USD (anual) o 29,99 USD (mensual)", "No pudimos ver los precios", "Starter: 20 EUR por mes con pago anual, 2.500 ejecuciones"],
          ["Usuarios", "Uno en Free; el plan Team incluye 25", "No verificado", "Ilimitados en todos los planes"],
        ],
        fuente: "zapier.com/pricing, make.com/en/pricing, n8n.io/pricing. Consultadas el 3/12/2026. n8n cotiza en euros.",
      },
      {
        tipo: "subtitulo",
        texto: "Zapier",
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
          "Trabaja con créditos y tiene un plan gratuito de 1.000 por mes, con un almacén de datos de 1 MB. Los nombres de los planes de pago (Core, Pro, Teams, Enterprise) figuran en la FAQ, pero **no pudimos leer sus precios**. Sí dice que hay un descuento del 50% en el plan Business para empresas de menos de 20 empleados («Start-up Plan»).",
      },
      {
        tipo: "subtitulo",
        texto: "n8n",
      },
      {
        tipo: "parrafo",
        texto:
          "Cobra por ejecución completa, sin importar cuántos pasos tenga, y no limita usuarios. En la nube con pago anual: Starter, 20 EUR por mes (2.500 ejecuciones) y Pro, 50 EUR (10.000). Hay también una versión que se instala en un servidor propio; **no leímos sus condiciones de licencia**, así que no podemos decir si sirve para uso interno de una empresa. La página destaca un editor visual con nodos de código, lo que suele convenir más a quien tiene perfil técnico.",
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
          "**El español.** No pudimos confirmarlo en ninguna de las tres páginas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es la más barata?** Depende del uso. Para pocos flujos con pocos pasos, el plan gratuito de Zapier o Make alcanza; con mucho volumen, el cálculo por ejecución de n8n suele ser más estable. Hacé la cuenta con tu tarea, como en [cómo calcular el tiempo ahorrado](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta automatizar ya?** Antes de automatizar, conviene tener la tarea probada a mano. Lo vemos en [los primeros 30 días](/blog/primeros-30-dias-de-ia-en-una-pyme-semana-por-semana).",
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
    fecha: "2026-12-02",
    fechaLabel: "2 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Para que un asistente conteste con lo que dicen tus manuales, tu lista de precios y tus políticas hay que cargarle los documentos. Qué ofrecen los planes de Claude y de ChatGPT según sus páginas del 3 de diciembre, qué precios pudimos confirmar y los límites que no figuran.",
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
        titulo: "Lo que confirmamos de cada plan",
        columnas: ["", "Claude", "ChatGPT"],
        filas: [
          ["Plan gratuito", "Gratis; hasta 5 proyectos; búsqueda en la web", "Proyectos: sí; subida de archivos «limitada»"],
          ["Plan individual pago", "Pro: 17 USD por mes con pago anual (200 USD por adelantado) o 20 USD mensual", "Plus incluye proyectos y «más subidas»; precio no verificado"],
          ["Plan para equipos", "Team: 20 USD por usuario y mes (anual) o 25 USD (mensual); de 2 a 150 usuarios", "Business: equipo, conocimiento de la empresa y plugins; precio no verificado"],
          ["Planes mayores", "Max: 100 USD por mes; Ultra: 200 USD", "Pro: «subidas ilimitadas» según su página"],
          ["Hojas de cálculo", "Claude Sheets, en beta, para Pro, Team y Enterprise", "Extensiones para Excel, Word, PowerPoint y Google Sheets en Plus y Pro"],
        ],
        fuente: "claude.com/pricing y chatgpt.com/pricing, consultadas el 3/12/2026. Los precios de ChatGPT en dólares aparecían vacíos en el texto que pudimos leer.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no pudimos verificar",
      },
      {
        tipo: "lista",
        items: [
          "**Cuántos archivos y de qué tamaño** acepta un proyecto en cada plan. No figura en las páginas de precios.",
          "**Los precios en dólares de ChatGPT** (Plus, Pro, Go, Business).",
          "**El comportamiento de las citas:** si cada respuesta indica de qué documento salió el dato.",
          "**El español:** no figura en ninguna de las páginas leídas.",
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es mejor?** Para una comparación más amplia de las tres grandes, mirá [ChatGPT, Gemini y Claude](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre). Para tu caso concreto, la prueba de las diez preguntas con tus documentos vale más que cualquier ranking.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si no uso ninguno de los dos?** Si trabajás con Google o con Microsoft, puede haber algo ya incluido en lo que pagás: ver [Copilot sin Microsoft 365](/blog/copilot-sin-microsoft-365-conviene-pyme) y [Workspace con Gemini](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes).",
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
    fecha: "2026-12-02",
    fechaLabel: "2 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Para publicaciones, anuncios y fichas de producto, generar imágenes con IA es cada vez más común. Qué ofrecen y cobran Adobe Firefly y ChatGPT según sus páginas, qué no pudimos confirmar de Canva y de Gemini, y los cuidados para que una imagen no te traiga problemas.",
    img: "/images/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva.jpg",
    imgLabel: "/images/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una foto de fondo para un afiche, una ilustración para una publicación, una variante de un producto: son tareas donde una imagen generada puede ahorrar horas. Pero también hay riesgos: derechos, engaños al cliente, estilo que no es el de tu marca. Leímos las páginas oficiales de dos de las herramientas más usadas.",
      },
      {
        tipo: "tabla",
        titulo: "Dos herramientas, según sus páginas",
        columnas: ["", "Adobe Firefly", "ChatGPT (imágenes)"],
        filas: [
          ["Plan gratuito", "Generaciones diarias limitadas de imágenes y video", "Creación de imágenes «limitada»"],
          ["Primer plan pago", "Standard: 9,99 USD por mes; 2.000 créditos (hasta 400 imágenes o 20 videos de 5 segundos)", "Go: «más creación de imágenes»; precio no verificado"],
          ["Plan intermedio", "Pro: 19,99 USD (4.000 créditos); promoción de 50% por 6 meses hasta el 6 de diciembre", "Plus: imágenes «más complejas y precisas»"],
          ["Plan alto", "Pro Plus: 49,99 USD (10.000 créditos); promoción de 60% por 6 meses", "Pro: creación «ilimitada y más rápida»"],
          ["Para equipos", "Pro para equipos: 19,99 USD por licencia; Premium: 199,99", "Business; precio no verificado"],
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
          "Según el resumen que obtuvimos de su página (no una cita literal), los resultados de los modelos de Firefly son «seguros para uso comercial» y se entrenaron con contenido con licencia y de dominio público. Para los modelos de terceros disponibles dentro de la herramienta, es el usuario quien debe decidir si el contenido sirve para su proyecto. Antes de usarlo en una campaña, leé los términos completos.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que no pudimos verificar",
      },
      {
        tipo: "lista",
        items: [
          "**Canva.** Su página de precios devolvió un error y no pudimos leerla: no sabemos qué incluye ni cuánto cuesta.",
          "**Imágenes de Gemini.** No leímos ninguna página oficial.",
          "**Términos de uso comercial de las imágenes de ChatGPT.** No figuran en las páginas de planes.",
          "**El español en los pedidos.** No figura en las páginas que leímos.",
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo vender un producto con una imagen generada?** Si la imagen muestra el producto real, que sea una foto real. Para fichas, mirá [el ejemplo de la tienda online](/blog/ejemplo-tienda-online-fichas-de-producto-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto debería gastar?** Empezá por el plan gratuito, medí cuántas imágenes usás por mes y recién ahí compará. La [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia) ayuda a decidir.",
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
    fecha: "2026-12-01",
    fechaLabel: "1 de diciembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Si tu equipo ya trabaja con Gmail, Drive y Sheets, la IA de Google puede venir en lo que ya pagás. Qué trae cada plan de Workspace según su página de precios, el descuento que empieza el 17 de diciembre y lo que no pudimos confirmar, como el precio en pesos.",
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
        fuente: "workspace.google.com/pricing, consultada el 3/12/2026. La página no deja claro si los precios de lista son mensuales o anuales (ofrece un 16% de descuento con compromiso anual): confirmalo en el alta.",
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
        texto: "Lo que no pudimos confirmar",
      },
      {
        tipo: "lista",
        items: [
          "**El precio en pesos.** La página sólo muestra dólares, aunque Argentina aparece en el selector de países.",
          "**Qué ediciones tienen la función «Tomar notas por mí» de Meet.** El artículo de ayuda habla de «una edición elegible» sin listarlas.",
          "**En qué ediciones viene Workspace Studio,** la herramienta de automatizaciones. Hay un complemento llamado «AI Expanded Access» con más automatizaciones, sin precio visible. Lo contamos en [esta nota](/blog/google-workspace-studio-automatizar-sin-programar).",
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si trabajo con Microsoft?** Tenemos una nota sobre [Copilot sin Microsoft 365](/blog/copilot-sin-microsoft-365-conviene-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Gemini lee todo lo que hay en mi Drive?** Trabaja con lo que el usuario puede ver. Por eso conviene ordenar permisos y carpetas, como en [antes de usar IA, ordená la casa](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene cambiar de plan por la IA?** Sólo si hay una tarea concreta que lo justifique; por eso hay que [definirla antes](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero).",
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
    fecha: "2026-12-01",
    fechaLabel: "1 de diciembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Casi todas las herramientas tienen un plan gratuito, pero cada uno tiene un límite distinto. Qué incluyen hoy los de Otter, Fathom, Claude, ChatGPT, Zapier, Make y Firefly según sus páginas, para qué tareas alcanzan y las cuatro señales de que llegó el momento de pagar.",
    img: "/images/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar.jpg",
    imgLabel: "/images/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Empezar gratis es una buena idea, con una condición: **que lo que subas no sea sensible**. Para probar una tarea con textos de marketing, preguntas frecuentes o procedimientos sin datos de personas, los planes gratuitos alcanzan. Esto es lo que ofrece cada uno según sus páginas, leídas el 3 de diciembre de 2026.",
      },
      {
        tipo: "tabla",
        titulo: "Los planes gratuitos, uno por uno",
        columnas: ["Herramienta", "Qué incluye gratis", "Para qué alcanza"],
        filas: [
          ["Otter", "300 minutos de transcripción por mes; 30 minutos máximo por conversación", "Unas diez reuniones cortas por mes"],
          ["Fathom", "Grabaciones y transcripciones ilimitadas, con resúmenes de IA", "Probar actas de reuniones. El español no está confirmado"],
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
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas herramientas gratuitas conviene probar a la vez?** Una por tarea. Probar cinco a la vez es la mejor manera de no concluir nada.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo las comparo?** Con la [grilla de ocho preguntas](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta en total empezar?** Lo desglosamos en [cuánto cuesta implementar IA en una PyME](/blog/cuanto-cuesta-implementar-ia-pyme-2026).",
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
