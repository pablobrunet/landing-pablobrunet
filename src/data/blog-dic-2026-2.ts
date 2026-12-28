/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 2 de 5)
   2 novedades + 4 artículos sectoriales
   ===================================================================== */
import type { Post } from "./blog";

export const blogDic2: Post[] = [

  /* =================================================================
     N8 — CHATGPT: RESPUESTAS CON TABLAS Y CALCULADORAS
     ================================================================= */
  {
    slug: "chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar",
    titulo: "ChatGPT ahora responde con tablas, comparaciones y calculadoras: cómo aprovecharlo para cotizar y decidir",
    tituloSeo: "ChatGPT con tablas y calculadoras: úsalo para cotizar",
    categoria: "Novedades",
    fecha: "2026-10-08",
    fechaLabel: "8 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Con GPT-6, ChatGPT combina texto con elementos interactivos —comparaciones, diagramas, calculadoras— y empieza a responder mientras sigue pensando. Qué dijo OpenAI, a quién le llega y tres tareas de una PyME donde se nota: comparar proveedores, armar una cotización y entender un número.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien compara proveedores, arma cotizaciones o tiene que explicar números a la dirección.",
    claves: [
      "**Qué cambió:** con GPT-6, ChatGPT puede responder con tablas comparativas, diagramas y calculadoras que se pueden mover, no sólo con texto.",
      "**Tres tareas donde se nota:** comparar dos o tres proveedores, armar una cotización con variables y entender un número raro.",
      "**Lo que no cambia:** los datos se verifican en la fuente y las decisiones las toma una persona.",
      "**Cómo aprovecharlo:** pedirle explícitamente la tabla o la calculadora, con tus datos reales adjuntos.",
    ],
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
        texto: "Cómo pedirle una tabla o una calculadora, paso a paso",
      },
      {
        tipo: "parrafo",
        texto:
          "La función existe, pero muchas personas siguen recibiendo párrafos porque piden como antes. Tres cambios en la forma de pedir hacen la diferencia:",
      },
      {
        tipo: "lista",
        items: [
          "**Decí el formato que querés.** «Armame una tabla comparativa» o «haceme una calculadora donde pueda cambiar la cantidad y el margen». Si no lo pedís, puede responder con texto.",
          "**Adjuntá tus datos reales.** Las tres cotizaciones de proveedores, tu lista de precios o la planilla de ventas. Una tabla con datos inventados no sirve para decidir.",
          "**Pedí que marque lo que no está claro.** «Si una cotización no dice el plazo o la forma de pago, dejalo en blanco y marcalo». Así no completa con supuestos.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "Con las tres cotizaciones adjuntas, armá una tabla comparativa con precio unitario, precio total, plazo de entrega, forma de pago, garantía y condiciones especiales. Si algún dato no figura en una cotización, dejá la celda vacía y marcala. Debajo, decime qué preguntarle a cada proveedor antes de decidir.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo con números: la calculadora de precio por volumen",
      },
      {
        tipo: "parrafo",
        texto:
          "Una distribuidora quiere responder rápido a los clientes que preguntan «¿y si llevo 200 en vez de 100?». En lugar de hacer la cuenta cada vez, le pide a ChatGPT una calculadora con tres variables: cantidad, costo unitario y margen, con un descuento escalonado por volumen que define la empresa. El vendedor la usa durante la conversación, mueve la cantidad y ve el precio final. **Las reglas de descuento las pone la empresa**, no la IA. Y antes de usarla con clientes, se prueban cinco casos a mano para confirmar que la cuenta da.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si las cotizaciones son el problema principal de tu empresa, el proceso completo está en [cotizaciones en talleres metalúrgicos](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia) y una guía de [IA para ventas](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes).",
      },
      {
        tipo: "subtitulo",
        texto: "Errores comunes al usar estas respuestas",
      },
      {
        tipo: "lista",
        items: [
          "**Confiar en la tabla porque se ve prolija.** Una tabla bien armada puede tener un número mal leído. Verificá los datos clave contra los documentos originales.",
          "**Usar la calculadora sin probarla.** Antes de mostrarla a un cliente, hacé tres o cuatro cuentas a mano y compará.",
          "**No guardar lo que funciona.** Si una tabla comparativa de proveedores te sirvió, guardá la instrucción en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona) para que la use cualquiera.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Estas funciones son un buen ejemplo de algo que repetimos en el [Método INTEGRA](/programa-integra): una novedad sirve cuando se conecta con una tarea concreta de la empresa, se prueba con datos reales y se mide. Si no, es una curiosidad más.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuándo conviene pasar la calculadora a una planilla",
      },
      {
        tipo: "parrafo",
        texto:
          "Una calculadora dentro de la respuesta sirve para explorar: cambiar una cantidad, ver cómo se mueve el precio, comparar escenarios en una reunión. Pero si la misma cuenta se va a hacer todas las semanas, conviene llevarla a una planilla de la empresa, por tres motivos: queda guardada y cualquiera la puede usar, se puede revisar fórmula por fórmula y no depende de que la herramienta genere la misma calculadora cada vez. Una forma práctica es pedirle a la IA las fórmulas de la calculadora y armarlas en Excel o Google Sheets.",
      },
      {
        tipo: "cita",
        texto:
          "Pasame las fórmulas de esta calculadora de precio por volumen para armarla en una planilla de Google Sheets. Indicá qué va en cada celda, qué datos tengo que cargar yo y qué se calcula solo. Explicá cada fórmula en una línea.",
      },
      {
        tipo: "subtitulo",
        texto: "Tres usos para probar esta semana",
      },
      {
        tipo: "lista",
        items: [
          "**Comparar proveedores:** pegá tres presupuestos y pedí una tabla con precio, plazo, condiciones de pago y garantía, marcando lo que falta en cada uno.",
          "**Precio por volumen:** pedí una calculadora con tus escalas de bonificación para mostrarle al cliente cuánto ahorra si compra más.",
          "**Margen por producto:** pegá costos y precios de venta y pedí una tabla ordenada de mayor a menor margen, con los productos que quedan por debajo del mínimo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "En los tres casos, revisá los números contra tus datos antes de usarlos o mandarlos: una tabla prolija no garantiza que las cuentas estén bien. La [lista de control de siete revisiones](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia) ayuda a no saltearse nada.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y guardá las instrucciones que te dieron buenas tablas o calculadoras en la biblioteca del equipo, con un ejemplo del resultado. La próxima vez que alguien necesite comparar proveedores o mostrar precios por volumen, no tiene que empezar de cero: copia la instrucción, pega sus datos y revisa. Así, una novedad del producto se convierte en una forma de trabajar del equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con dos o tres instrucciones probadas, el equipo comercial gana una herramienta más para cotizar rápido y mostrar las opciones con claridad.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta pagar?** Las funciones nuevas de ChatGPT suelen llegar primero o con más uso a los planes pagos, y la disponibilidad puede cambiar según el plan. Probá en tu cuenta pidiendo explícitamente una tabla o una calculadora. Si trabajás con datos de la empresa, como cotizaciones de proveedores o listas de precios, conviene igualmente un plan de trabajo como ChatGPT Business, que no usa los datos para entrenar por defecto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué modelo conviene para cada tarea?** Para comparar proveedores o armar una tabla con datos que ya tenés, alcanza con el modelo que ChatGPT elige por defecto. Para análisis más complejos, como entender por qué cayeron las ventas cruzando varias planillas, conviene un modelo con más razonamiento. Lo repasamos en detalle en nuestra guía sobre qué modelo de IA usar para cada tarea de la empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar ChatGPT para comparar cotizaciones de proveedores?** Sí, es una de las tareas donde más tiempo se ahorra. Adjuntá las cotizaciones tal como llegaron y pedile una tabla con precio, plazo, forma de pago, garantía y condiciones, dejando vacío lo que no figure. Después verificá los números clave contra los documentos originales. La decisión de a quién comprar sigue siendo tuya, con la tabla como apoyo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Las calculadoras de ChatGPT son confiables para cotizar?** Pueden serlo si las reglas de cálculo las define la empresa y la calculadora se prueba antes de usarla. Pedile que la arme con tus variables —costo, margen, descuentos por volumen— y hacé tres o cuatro cuentas a mano para confirmar que da lo mismo. Si un resultado no coincide, corregí la regla antes de mostrársela a un cliente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Para qué sirve que ChatGPT responda con tablas en una empresa?** Para decidir más rápido con la información a la vista: comparar proveedores, ver la evolución de las ventas, ordenar opciones con sus pros y contras. Una tabla obliga a poner todos los datos en el mismo formato y deja ver qué falta. El ahorro está en no tener que pasar a mano los datos de varios documentos a una planilla.",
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
     E1 — SECTOR: TALLER METALÚRGICO
     ================================================================= */
  {
    slug: "ejemplo-taller-metalurgico-cotizaciones-con-ia",
    titulo: "Talleres metalúrgicos: cómo cotizar más rápido con IA sin equivocarse en el precio",
    tituloSeo: "Talleres metalúrgicos: cotizar más rápido con IA",
    categoria: "Ventas",
    fecha: "2026-10-14",
    fechaLabel: "14 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen: "En los talleres que trabajan a medida, los pedidos llegan por mail y WhatsApp, con medidas escritas a mano o en fotos, y la cotización depende de una sola persona. Cómo organizar la tarea con IA, qué revisar y qué medir.",
    paraQuien: "dueños y responsables comerciales de talleres metalúrgicos, carpinterías, imprentas y cualquier PyME que cotiza trabajos a medida en Argentina.",
    claves: [
      "**La tarea:** leer el pedido (mail, WhatsApp, foto), listar material, medidas y cantidad, preguntar lo que falta y armar el borrador de la cotización.",
      "**Lo que revisa siempre una persona:** medidas leídas de fotos, precios de la lista vigente y plazos prometidos.",
      "**Lo que se gana:** responder antes al cliente y que la cotización no dependa sólo de la memoria de una persona.",
      "**Cómo probarlo:** con las cotizaciones de un mes, midiendo minutos por cotización, tiempo de respuesta y errores."
    ],
    img: "/images/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia.jpg",
    cuerpo: [
      {
        tipo: "subtitulo",
        texto: "La situación"
      },
      {
        tipo: "parrafo",
        texto: "En los talleres metalúrgicos que fabrican estructuras, portones y piezas a pedido, las consultas llegan por mail y WhatsApp: a veces con un plano, a veces con una foto y medidas escritas a lápiz. Suele cotizar el dueño o el encargado más antiguo, que tiene que interpretar el pedido, buscar el precio del material, estimar las horas y responder. En los días movidos, la respuesta se demora y el cliente a veces elige a otro."
      },
      {
        tipo: "subtitulo",
        texto: "La tarea, bien definida"
      },
      {
        tipo: "parrafo",
        texto: "No se trata de «que la IA cotice». Se trata de que **prepare el borrador** para que el dueño sólo revise. Eso son tres pasos: ordenar el pedido, calcular con la lista del taller y redactar la respuesta."
      },
      {
        tipo: "tabla",
        titulo: "Cómo quedaría el trabajo dividido",
        columnas: [
          "Paso",
          "Quién lo hace",
          "Con qué"
        ],
        filas: [
          [
            "Leer el pedido y listar material, medidas y cantidad",
            "La IA, con revisión",
            "Mensaje o foto del cliente"
          ],
          [
            "Preguntar lo que falta",
            "La IA redacta, el dueño envía",
            "Una lista fija de preguntas del taller"
          ],
          [
            "Calcular precio",
            "Una planilla del taller",
            "Lista de precios y horas estándar"
          ],
          [
            "Redactar la respuesta",
            "La IA, con la plantilla del taller",
            "Un modelo de cotización"
          ],
          [
            "Revisar y enviar",
            "El dueño",
            "—"
          ]
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Dónde está la ganancia"
      },
      {
        tipo: "parrafo",
        texto: "Se ahorran horas de quien cotiza, pero lo que más pesa en el negocio es responder antes. En un rubro donde el cliente pide varios precios, el primero que contesta con claridad suele quedarse con la conversación."
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal"
      },
      {
        tipo: "lista",
        items: [
          "**Medidas mal leídas de una foto.** Una letra poco clara puede convertir 1,20 en 1,70. Regla: toda medida que vino de una foto se confirma con el cliente por escrito.",
          "**Un precio viejo en la lista.** Si el acero subió y la planilla no, el borrador sale mal aunque la IA haga todo bien. Alguien tiene que ser responsable de actualizarla.",
          "**Prometer plazos.** La IA no sabe cuánto trabajo hay en el taller. El plazo lo define una persona."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría"
      },
      {
        tipo: "parrafo",
        texto: "Con las cotizaciones de siempre, durante dos semanas: se cotiza como se hace hoy y se compara con el borrador. De cada una se anota cuánto tardó, si el borrador tenía errores y cuáles. Si aparecen errores de precio repetidos, se ajusta la planilla antes de seguir. Para decidir cuándo parar, tenemos [esta guía](/blog/cuando-abandonar-una-prueba-de-ia)."
      },
      {
        tipo: "subtitulo",
        texto: "Qué preparar antes de la primera prueba"
      },
      {
        tipo: "parrafo",
        texto: "En un taller, la IA rinde en proporción a lo ordenado que esté lo que le das. Antes de probar, conviene tener tres cosas:"
      },
      {
        tipo: "lista",
        items: [
          "**La lista de precios de materiales y mano de obra, actualizada y en una sola versión.** Con inflación, esto es lo que más se desactualiza. Definí quién la actualiza y cada cuánto.",
          "**Cinco cotizaciones anteriores que salieron bien,** de trabajos distintos, como modelo de formato y de cómo se calcula.",
          "**La lista de preguntas que siempre hay que hacerle al cliente:** espesor, terminación, si incluye colocación, plazo que necesita. Es lo que la IA va a usar para detectar qué falta."
        ]
      },
      {
        tipo: "parrafo",
        texto: "Con eso, se arma un proyecto en ChatGPT o Claude con la lista, los modelos y las instrucciones. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos). Si la lista de precios vive en tres planillas distintas, primero hay que [ordenar la casa](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia)."
      },
      {
        tipo: "subtitulo",
        texto: "La instrucción, completa"
      },
      {
        tipo: "cita",
        texto: "Sos asistente comercial de un taller metalúrgico. Con el pedido adjunto (texto o foto), listá material, medidas, cantidades y terminación. Compará con la lista de preguntas obligatorias y decime qué falta. Si no falta nada, armá el borrador de la cotización con el formato de los modelos y los precios de la lista vigente. No inventes medidas ni precios: lo que no esté claro, marcalo entre corchetes."
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambia para el cliente"
      },
      {
        tipo: "parrafo",
        texto: "Lo que el cliente percibe no es la IA: es que **le responden en el día** y que la cotización llega completa, sin idas y vueltas por un dato que faltaba. En rubros donde varios talleres cotizan el mismo trabajo, responder primero y bien suele pesar tanto como el precio. Por eso, además del tiempo por cotización, conviene medir **cuántas cotizaciones se aceptan**. Si sube la velocidad y la tasa de aceptación no cae, la prueba funcionó."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo seguir después de la primera prueba"
      },
      {
        tipo: "parrafo",
        texto: "Si las cotizaciones funcionan, el paso siguiente natural es el seguimiento: cada lunes, la lista de cotizaciones enviadas sin respuesta y un mensaje para cada cliente. Lo desarrollamos en la [guía de IA para ventas](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes). Y si el taller trabaja con planos técnicos o produce en serie, hay más ideas en [IA en una fábrica PyME](/blog/ia-en-la-industria-pyme-claude-for-manufacturing). Es el recorrido del [Método INTEGRA](/programa-integra): una tarea probada y decidida antes de pasar a la siguiente."
      },
      {
        tipo: "subtitulo",
        texto: "La información de base"
      },
      {
        tipo: "parrafo",
        texto: "Carpinterías, herrerías, matricerías e imprentas comparten el mismo problema: cada trabajo es distinto. Lo que hay que escribir antes de usar IA es la información con la que se calcula:"
      },
      {
        tipo: "lista",
        items: [
          "**La planilla de costos** de materiales, con fecha de actualización visible.",
          "**La tabla de tiempos** por tipo de operación o de trabajo, que suele ser lo más difícil de escribir porque está en la cabeza de una persona.",
          "**Las reglas de cotización:** margen, redondeos, mínimos por trabajo, recargos por urgencia y plazo de validez.",
          "**Cotizaciones reales ya enviadas,** como referencia del formato."
        ]
      },
      {
        tipo: "parrafo",
        texto: "Escribir la tabla de tiempos es la parte más importante y la que más valor deja, incluso si la prueba con IA no funcionara. Es el conocimiento que permite que otra persona del taller pueda cotizar, y que hoy suele depender del dueño o del encargado más antiguo."
      },
      {
        tipo: "subtitulo",
        texto: "Qué decirle al cliente"
      },
      {
        tipo: "parrafo",
        texto: "No hace falta contarle al cliente que el presupuesto se preparó con IA: lo que le importa es que llegue rápido, claro y con un precio que el taller sostiene. Lo que sí conviene es que el presupuesto tenga siempre el mismo formato, con el detalle de cada ítem, la validez y las condiciones, y que lo firme o envíe una persona del taller que pueda responder preguntas. Si el cliente pregunta cómo se hizo, la respuesta honesta es simple: con una herramienta que arma el borrador y una persona que revisa cada precio."
      },
      {
        tipo: "subtitulo",
        texto: "Qué conviene registrar de cada cotización"
      },
      {
        tipo: "parrafo",
        texto: "En los talleres, la información sobre lo que se cotizó suele quedar repartida entre el correo, el teléfono y un cuaderno. Una planilla simple con fecha del pedido, cliente, tipo de trabajo, monto, fecha de envío y resultado permite saber qué trabajos se aceptan, cuáles no y cuánto se demora en responder. Cuando el cliente rechaza, vale la pena anotar el motivo: precio, plazo o falta de respuesta. Y cuando el trabajo se hace, comparar las horas estimadas con las reales corrige la tabla de tiempos para la próxima. La IA puede ayudar a ordenar esos registros y a señalar dónde se repiten los desvíos, pero sólo si alguien del taller los carga con constancia. Revisarlos una vez por mes alcanza para detectar qué conviene ajustar primero."
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes"
      },
      {
        tipo: "parrafo",
        texto: "**¿Hace falta tener un sistema de gestión?** No para empezar. Con una lista de precios actualizada en una planilla, cotizaciones anteriores como modelo y la lista de preguntas obligatorias alcanza para probar. Un sistema de gestión ayuda cuando el volumen crece o cuando se quiere que la cotización pase directo a una orden de trabajo, pero muchas mejoras se consiguen antes, con lo que el taller ya tiene."
      },
      {
        tipo: "parrafo",
        texto: "**¿Y si el pedido viene con un plano técnico?** La IA puede leer planos y croquis, sobre todo si son claros, y extraer medidas y cantidades. Pero en planos técnicos el riesgo de error es mayor, así que cada medida se verifica contra el plano original antes de cotizar. Una buena práctica es pedirle que liste lo que leyó del plano para que una persona lo confirme antes de calcular."
      },
      {
        tipo: "parrafo",
        texto: "**¿La IA puede calcular el precio de un trabajo metalúrgico?** Puede hacer las cuentas si le das la lista de precios vigente y la forma de calcular del taller: material por kilo o por metro, horas de mano de obra, terminación. Pero el precio final lo revisa siempre una persona, porque la IA puede tomar un precio viejo o leer mal una medida. Probá varias cotizaciones a mano antes de confiar en el cálculo."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cuánto tiempo se ahorra en cotizaciones con IA?** Depende del volumen de pedidos, de lo ordenada que esté la lista de precios y de cuánto haya que revisar. Para saberlo, conviene medir durante un mes los minutos por cotización y el tiempo hasta responder, antes y después, contando también la revisión. Con esos datos se decide si seguir."
      },
      {
        tipo: "parrafo",
        texto: "**¿Qué errores son más comunes al cotizar con IA?** Tres: medidas mal leídas de una foto o un croquis, precios tomados de una lista vieja y plazos prometidos sin consultar al taller. Los tres se evitan con reglas en la instrucción —no inventar medidas ni precios, no prometer plazos— y con una revisión humana de cada cotización antes de enviarla, al menos durante las primeras semanas."
      },
      {
        tipo: "parrafo",
        texto: "Si querés ver cómo sería esto en tu taller, en el [Programa INTEGRA](/programa-integra) lo hacemos con tus pedidos reales. El primer paso es una Consultoría Estratégica Gratuita."
      }
    ]
  },

  /* =================================================================
     E2 — SECTOR: DISTRIBUIDORA
     ================================================================= */
  {
    slug: "ejemplo-distribuidora-pedidos-por-whatsapp-con-ia",
    titulo: "Distribuidoras y mayoristas: cómo pasar los pedidos de WhatsApp a una planilla sin errores",
    tituloSeo: "Distribuidoras: pedidos por WhatsApp ordenados con IA",
    categoria: "Método",
    fecha: "2026-10-18",
    fechaLabel: "18 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen: "En las distribuidoras, los pedidos llegan por WhatsApp escritos de mil maneras y alguien los vuelve a cargar a mano. Cómo ordenarlos con IA, qué errores vigilar, porque una unidad de más cuesta plata, y qué medir.",
    paraQuien: "dueños y responsables de administración o logística de distribuidoras, mayoristas y proveedores que reciben pedidos por WhatsApp en Argentina.",
    claves: [
      "**La tarea:** convertir pedidos escritos de mil maneras («lo de siempre», «2 cajas aceite 900») en filas ordenadas de una planilla.",
      "**Los errores a vigilar:** productos con nombres parecidos, unidades confundidas (caja o unidad) y pedidos que cambian después.",
      "**La regla de oro:** si un dato no está claro, la IA lo marca para preguntar; no lo completa.",
      "**Cómo probarlo:** dos semanas con revisión de cada pedido, contando correctos, corregidos y motivo de cada error."
    ],
    img: "/images/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia.jpg",
    cuerpo: [
      {
        tipo: "subtitulo",
        texto: "La situación"
      },
      {
        tipo: "parrafo",
        texto: "En las distribuidoras y mayoristas, buena parte de los pedidos llega por WhatsApp, a cualquier hora y en formato libre: «2 cajas de aceite, 1 de fideos, lo de siempre». Después alguien de administración los interpreta y los pasa al sistema. Ahí se pierde tiempo, aparecen errores y a veces se reparte un producto que no era."
      },
      {
        tipo: "subtitulo",
        texto: "Qué se le pediría a la IA"
      },
      {
        tipo: "parrafo",
        texto: "Una sola cosa: **convertir cada mensaje en un renglón por producto** —código, descripción, cantidad, unidad— usando el catálogo de la empresa. Todo lo que no entienda lo marca como dudoso, en lugar de adivinar. Una persona confirma antes de cargar."
      },
      {
        tipo: "tabla",
        titulo: "Cómo tiene que tratar la IA cada tipo de mensaje",
        columnas: [
          "Tipo de mensaje",
          "Qué hace la IA"
        ],
        filas: [
          [
            "Producto y cantidad claros",
            "Arma el renglón con código, descripción, cantidad y unidad"
          ],
          [
            "Referencia al pedido habitual («lo de siempre»)",
            "Lo marca como dudoso: hay que confirmar el último pedido"
          ],
          [
            "Producto con varias variedades",
            "Lo marca como dudoso: hay que preguntar cuál"
          ]
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Dónde está la ganancia"
      },
      {
        tipo: "parrafo",
        texto: "Se libera tiempo de carga, pero el beneficio que más se nota en una distribuidora es otro: bajar los errores de pedido. Un error significa un reparto de más, una devolución o un cliente molesto. Por eso el indicador principal es la cantidad de pedidos con error por semana, medida antes de empezar."
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal"
      },
      {
        tipo: "lista",
        items: [
          "**Productos con nombres parecidos.** «Aceite 900» puede ser girasol o mezcla. Si el catálogo no tiene códigos claros, la IA va a elegir mal.",
          "**Unidad confundida.** Caja y unidad no son lo mismo; el catálogo tiene que decir cuántas unidades trae cada caja.",
          "**Pedidos que cambian.** «Mejor sacá lo de las gaseosas» a las 22:00. Hay que definir cuál mensaje vale.",
          "**Datos de clientes en una cuenta gratuita.** Los nombres y las direcciones no deberían estar ahí."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría"
      },
      {
        tipo: "parrafo",
        texto: "Una semana de pedidos viejos, ya cargados a mano. Se le pasan a la IA y se comparan los renglones armados con los reales: cuántos coinciden, en cuántos dudó y en cuántos se equivocó. Si el porcentaje de dudas es muy alto, se arregla el catálogo antes de tocar nada más. Es el mismo criterio que explicamos en [cómo medir si la IA sirve](/blog/como-medir-si-ia-sirve-pyme)."
      },
      {
        tipo: "subtitulo",
        texto: "La pieza que hace que funcione: la lista de equivalencias"
      },
      {
        tipo: "parrafo",
        texto: "Los clientes no piden con el código del producto: piden como hablan. «Aceite de girasol de 900», «el de siempre», «fideos guiseros». Para que la IA traduzca bien, necesita una **lista de equivalencias**: cada producto con su código, su nombre oficial y las formas en que los clientes lo piden. Se arma una vez, con ayuda de la IA, a partir de los pedidos del último mes."
      },
      {
        tipo: "tabla",
        titulo: "Qué guarda la lista de equivalencias",
        columnas: [
          "Campo",
          "Para qué sirve"
        ],
        filas: [
          [
            "Código y nombre oficial",
            "Que el renglón coincida con el sistema"
          ],
          [
            "Cómo lo piden los clientes",
            "Traducir el lenguaje de cada día a un producto"
          ],
          [
            "Unidad por defecto",
            "Distinguir unidad, caja o bulto"
          ],
          [
            "Variedades parecidas",
            "Saber cuándo hay que preguntar"
          ]
        ]
      },
      {
        tipo: "parrafo",
        texto: "La columna de unidad por defecto evita el error más caro: que «2 aceites» se cargue como dos unidades cuando el cliente quería dos cajas. Para cada cliente habitual, también conviene guardar «lo de siempre» como un pedido tipo que se confirma con él."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se arma en la práctica"
      },
      {
        tipo: "lista",
        items: [
          "**Nivel más simple:** quien recibe el pedido lo pega en ChatGPT o Claude, dentro de un proyecto con la lista de equivalencias, y recibe las filas listas para copiar a la planilla. Sin desarrollo.",
          "**Nivel intermedio:** una automatización con Zapier, Make o n8n toma los mensajes, le pide a la IA que los convierta y agrega las filas a la planilla para revisión. Lo explicamos en la [guía para automatizar tareas con IA](/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso).",
          "**Nivel avanzado:** un bot en WhatsApp que confirma el pedido con el cliente antes de cargarlo. Sólo después de que los dos niveles anteriores funcionen."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir para decidir"
      },
      {
        tipo: "parrafo",
        texto: "Durante la prueba, cada día se anota: pedidos procesados, cuántos salieron bien, cuántos hubo que corregir y por qué. El motivo es lo más útil: si el error más común es un producto con nombre informal, se agrega a la lista de equivalencias; si es una unidad confundida, se ajusta la unidad por defecto. Al cabo de dos semanas, los errores deberían bajar claramente. Y lo que se mide al final es lo que le importa a la empresa: **horas por día liberadas en administración y pedidos con error que llegan al cliente**. Ver [cómo calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia)."
      },
      {
        tipo: "parrafo",
        texto: "Es el tipo de trabajo que ordena el [Método INTEGRA](/programa-integra): una tarea concreta, con datos ordenados, probada con red y decidida con números. Si el equipo recibe muchas consultas además de pedidos, conviene mirar también la [guía de atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes)."
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambia según el rubro"
      },
      {
        tipo: "parrafo",
        texto: "La misma lógica sirve para alimentos, insumos de limpieza, repuestos, bebidas o materiales de construcción: en todos hay pedidos escritos de forma libre. Lo que hay que ajustar en cada empresa son tres cosas:"
      },
      {
        tipo: "lista",
        items: [
          "**La lista de productos y equivalencias,** con los nombres que usan tus clientes, no los de tu sistema. «La de dos litros», «el pack grande» o «el de siempre» tienen que estar anotados con el código correcto.",
          "**El formato de salida,** que tiene que coincidir con cómo se carga hoy un pedido en tu sistema o planilla.",
          "**Las reglas de derivación:** qué pedidos van siempre a una persona, como los de clientes nuevos, los que superan cierto monto o los que piden condiciones especiales."
        ]
      },
      {
        tipo: "parrafo",
        texto: "Con esas tres cosas definidas, la prueba de dos semanas se hace de la misma manera. Lo que no cambia es la regla de fondo: la IA prepara el pedido y una persona lo confirma antes de cargarlo."
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con los pedidos que llegan por audio"
      },
      {
        tipo: "parrafo",
        texto: "En muchas distribuidoras, una parte de los pedidos llega por audio de WhatsApp. La mayoría de las herramientas de IA pueden transcribir audios, así que el mismo proceso sirve: se transcribe, se arma el pedido con la lista de equivalencias y una persona lo revisa. Conviene prestar más atención a las cantidades en los audios, porque «dos cajas de doce» y «doce cajas» se confunden fácil. Si la prueba muestra muchos errores en audios, una opción es responder al cliente con el pedido escrito para que lo confirme antes de cargarlo, lo que además deja un registro de lo acordado."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo quedan los cambios y las faltas"
      },
      {
        tipo: "parrafo",
        texto: "En las distribuidoras, el pedido rara vez termina con el primer mensaje: el comercio agrega un producto más tarde, saca otro o pregunta si hay stock. Conviene fijar un horario de corte y una regla clara sobre qué mensaje vale, y que la planilla muestre cuándo un renglón fue modificado. Lo mismo con las faltas: si no hay un producto, lo decide una persona, que ofrece un reemplazo o lo saca y avisa al cliente. La IA puede marcar el cambio y redactar el aviso, pero no sustituir un artículo por otro. Registrar esas faltas muestra además qué productos conviene reponer antes, información que hoy suele perderse en la conversación."
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes"
      },
      {
        tipo: "parrafo",
        texto: "**¿El cliente tiene que cambiar cómo pide?** No, y esa es la ventaja de usar IA. Los clientes siguen pidiendo como siempre, con sus palabras, y la IA traduce usando la lista de equivalencias. Lo único que cambia para el cliente es que, si un dato no está claro, recibe una pregunta concreta en lugar de un pedido mal armado. Con el tiempo, los pedidos llegan mejor porque las preguntas enseñan qué hace falta."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cuánto cuesta atender por WhatsApp con un bot?** Depende de la solución: el Meta Business Agent tiene una activación inicial gratuita, las plataformas de atención con IA cobran abonos mensuales y los bots a medida requieren desarrollo. Para el caso de pedidos, conviene empezar sin bot, con la IA ayudando a cargar lo que llega, y medir. El bot tiene sentido cuando la carga con revisión ya funciona bien."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cómo se evita que la IA cargue mal un pedido?** Con tres cosas: una lista de equivalencias entre cómo piden los clientes y los productos reales, una unidad por defecto para cada producto y una instrucción que diga que lo que no esté claro se marca para preguntar, no se completa. Durante las primeras semanas, una persona revisa cada pedido antes de armarlo y anota el motivo de cada error."
      },
      {
        tipo: "parrafo",
        texto: "**¿Qué herramienta hace falta para pasar pedidos de WhatsApp a una planilla?** Para empezar alcanza con ChatGPT, Claude o Gemini y una planilla de Google o Excel: se pega el pedido y se reciben las filas. Para que pase solo, hace falta una automatización con Zapier, Make o n8n conectada a WhatsApp Business. La herramienta importa menos que la lista de equivalencias y la revisión durante la prueba."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cuántas horas se pueden ahorrar en una distribuidora?** Depende de cuántos pedidos llegan, de cuán desordenados vienen y de cuánto hay que revisar. Para saberlo, conviene medir durante una semana los minutos por pedido actuales, probar dos semanas con IA y comparar, sumando el tiempo de revisión y el de corregir errores. El ahorro crece a medida que mejora la lista de equivalencias."
      },
      {
        tipo: "parrafo",
        texto: "Para ver qué parte de tus pedidos se puede ordenar así, trabajamos con tus mensajes reales en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita."
      }
    ]
  },

  /* =================================================================
     E3 — SECTOR: ESTUDIO CONTABLE
     ================================================================= */
  {
    slug: "ejemplo-estudio-contable-documentacion-de-clientes-con-ia",
    titulo: "Estudios contables: cómo seguir la documentación de los clientes sin perseguirlos uno por uno",
    tituloSeo: "Estudios contables: seguimiento de documentación con IA",
    categoria: "Método",
    fecha: "2026-10-22",
    fechaLabel: "22 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen: "En los estudios contables, el cierre se traba por comprobantes que llegan tarde, incompletos o por varios canales. Cómo ordenarlo con una lista por tipo de cliente, mensajes redactados por IA y una persona que revisa, y qué datos requieren cuidado.",
    paraQuien: "socios y equipos administrativos de estudios contables argentinos, y de cualquier empresa que tiene que pedirle documentación a muchos clientes cada mes.",
    claves: [
      "**La tarea:** saber qué falta de cada cliente y pedirlo bien, sin perseguir uno por uno la última semana del mes.",
      "**Cómo:** una lista de documentación por tipo de cliente, la IA compara lo recibido y redacta el recordatorio, y una persona revisa y envía.",
      "**El cuidado especial:** plan de empresa, sin CUIT ni claves fiscales en la herramienta, y la responsabilidad profesional no se delega.",
      "**Qué medir:** clientes con la carpeta completa en la fecha de corte y horas de seguimiento por mes."
    ],
    img: "/images/blog/ejemplo-estudio-contable-documentacion-de-clientes-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-estudio-contable-documentacion-de-clientes-con-ia.jpg",
    cuerpo: [
      {
        tipo: "subtitulo",
        texto: "La situación"
      },
      {
        tipo: "parrafo",
        texto: "En los estudios contables conviven monotributistas, autónomos y sociedades, y cada mes hay que reunir comprobantes, extractos y novedades que llegan tarde, incompletos o por canales distintos. Cerca de los vencimientos, el equipo dedica buena parte del día a perseguir documentación, y el cierre se atrasa por lo que falta."
      },
      {
        tipo: "subtitulo",
        texto: "La tarea: saber qué falta y pedirlo bien"
      },
      {
        tipo: "parrafo",
        texto: "Lo que más tiempo consume no es la contabilidad: es **saber, cliente por cliente, qué recibió y qué falta**, y escribir un recordatorio que no suene igual para todos. La IA puede ayudar con las dos cosas, siempre con una lista definida por el estudio."
      },
      {
        tipo: "tabla",
        titulo: "Cómo se organizaría",
        columnas: [
          "Paso",
          "Quién",
          "Detalle"
        ],
        filas: [
          [
            "Definir qué se necesita por tipo de cliente",
            "El estudio, una sola vez",
            "Una lista distinta para monotributo, autónomo y sociedad"
          ],
          [
            "Comparar lo recibido con la lista",
            "La persona del estudio, con ayuda de IA",
            "Se marca qué falta"
          ],
          [
            "Redactar el recordatorio",
            "La IA, con tono del estudio",
            "Específico: qué falta y para cuándo"
          ],
          [
            "Revisar y enviar",
            "Una persona",
            "Nunca sale sin revisión"
          ]
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Dónde está la ganancia"
      },
      {
        tipo: "parrafo",
        texto: "El tiempo de seguimiento que se libera importa sobre todo por **cuándo** se libera: en la semana de cierre, la más cargada. El indicador clave es cuántos clientes tienen la carpeta completa en la fecha de corte; si sube, el cierre se adelanta para todos."
      },
      {
        tipo: "subtitulo",
        texto: "El cuidado especial: los datos"
      },
      {
        tipo: "parrafo",
        texto: "Un estudio maneja datos fiscales y bancarios de terceros. Eso cambia las reglas:"
      },
      {
        tipo: "lista",
        items: [
          "**Plan de empresa, nunca una cuenta personal ni gratuita.**",
          "**Sin CUIT ni claves.** Para redactar un recordatorio no hace falta ningún dato sensible: alcanza con «falta el extracto de marzo».",
          "**Consentimiento y política escritos.** El estudio debería poder explicarle al cliente qué hace con su información.",
          "**La responsabilidad profesional no se delega.** La IA ordena y redacta; el criterio contable lo pone el profesional."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Cómo armar la lista por tipo de cliente"
      },
      {
        tipo: "parrafo",
        texto: "El paso que más rinde no tiene que ver con la IA: es escribir, para cada tipo de cliente, qué documentación hace falta cada mes. Un monotributista de servicios no necesita lo mismo que una sociedad con empleados. Con la ayuda de la IA, esa lista se arma en una tarde a partir de lo que el estudio ya pide de memoria."
      },
      {
        tipo: "tabla",
        titulo: "Lista de documentación por tipo de cliente",
        columnas: [
          "Tipo de cliente",
          "Qué se suele pedir cada mes"
        ],
        filas: [
          [
            "Monotributista de servicios",
            "Facturas emitidas, gastos a considerar, novedades del mes"
          ],
          [
            "Comercio con empleados",
            "Ventas, compras, novedades de personal, extractos bancarios"
          ],
          [
            "Sociedad",
            "Ventas, compras, extractos, novedades de personal, movimientos de socios"
          ]
        ]
      },
      {
        tipo: "subtitulo",
        texto: "El mensaje que funciona"
      },
      {
        tipo: "parrafo",
        texto: "Un recordatorio genérico («te falta documentación») se ignora. Uno concreto se responde. La IA ayuda a redactar, para cada cliente, un mensaje que diga **exactamente qué falta, para qué fecha y cómo enviarlo**."
      },
      {
        tipo: "cita",
        texto: "Con la lista de documentación de este cliente y lo recibido hasta hoy, redactá un mensaje de WhatsApp de no más de 5 líneas que diga qué falta, para qué fecha lo necesitamos y cómo enviarlo. Tono cordial y profesional. No incluyas montos, CUIT ni datos fiscales."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probarlo sin riesgo"
      },
      {
        tipo: "lista",
        items: [
          "**Empezá con un grupo chico de clientes,** no con toda la cartera. Los que más se atrasan suelen ser los mejores para la prueba.",
          "**Durante un mes, la IA prepara la lista de faltantes y los mensajes; una persona revisa y envía.**",
          "**Medí:** clientes con la carpeta completa en la fecha de corte, comparado con el mes anterior, y horas de seguimiento.",
          "**Decidí:** si mejora, se suma el resto de los clientes; si no, se revisa si el problema es el mensaje o la lista."
        ]
      },
      {
        tipo: "parrafo",
        texto: "El mismo esquema sirve fuera de los estudios contables: cualquier empresa que tiene que pedir documentación a proveedores, clientes o empleados. Lo ampliamos en la [guía de IA para administración](/blog/ia-para-administracion-pyme-cobranzas-conciliaciones-reportes). Y si querés una visión general del método, está en el [Programa INTEGRA](/programa-integra)."
      },
      {
        tipo: "subtitulo",
        texto: "Los datos: una regla escrita para todo el estudio"
      },
      {
        tipo: "parrafo",
        texto: "En un estudio contable, los datos de los clientes son el centro del trabajo y su protección es una obligación profesional. Antes de la prueba, escribí en una página qué se puede subir a la herramienta y qué no, y que todo el equipo la conozca. Tenemos un modelo en [la política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina) y el marco legal en [qué rige hoy sobre IA en Argentina](/blog/regulacion-ia-argentina-que-rige-hoy-pyme)."
      },
      {
        tipo: "subtitulo",
        texto: "La lista, el activo que queda"
      },
      {
        tipo: "parrafo",
        texto: "En estudios chicos o grandes, lo que más conviene trabajar es la lista de documentación por tipo de cliente: monotributistas, responsables inscriptos, sociedades, empleadores. Escrita una vez, sirve para todo el año. Si hoy está en la cabeza de cada colaborador, escribirla es el primer resultado del trabajo, incluso antes de usar IA."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo hablarlo con los clientes"
      },
      {
        tipo: "parrafo",
        texto: "Muchos clientes de un estudio se quejan de que les piden lo mismo varias veces o de que los mensajes son confusos. Un recordatorio claro, con la lista exacta de lo que falta y la fecha límite, suele mejorar la relación. Conviene avisar a los clientes del cambio: que van a recibir un mensaje por mes con lo que falta, siempre con el mismo formato, y por qué canal pueden responder. Lo que no conviene es que el mensaje suene automático o frío: la IA ayuda a preparar el borrador, pero una persona del estudio lo revisa y lo envía con su nombre."
      },
      {
        tipo: "cita",
        texto: "Con esta lista de documentación pendiente del cliente, escribí un mensaje corto y cordial para pedirle lo que falta. Ordená los documentos en una lista, indicá la fecha límite y el canal para enviarlos. No incluyas montos, CUIT ni datos personales en el mensaje."
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir durante la prueba"
      },
      {
        tipo: "lista",
        items: [
          "**Tiempo por cliente** para armar el pedido mensual de documentación.",
          "**Cantidad de clientes que envían todo a tiempo,** antes y después.",
          "**Cantidad de mensajes de ida y vuelta** hasta completar la documentación."
        ]
      },
      {
        tipo: "parrafo",
        texto: "Con dos meses de estos números, el estudio puede decidir si extender el método a todos los clientes o ajustar la lista y los mensajes antes de seguir. Y si la prueba funciona, el mismo enfoque sirve para otras tareas repetidas del estudio, como el aviso de vencimientos o el resumen mensual para cada cliente."
      },
      {
        tipo: "parrafo",
        texto: "Lo importante es empezar por una tarea, medirla y recién después sumar la siguiente."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo ordenar lo que llega"
      },
      {
        tipo: "parrafo",
        texto: "En muchos estudios, la documentación entra por correo, por WhatsApp, en papel y por carpetas compartidas, y parte del atraso es simplemente no saber que algo ya llegó. Antes de redactar recordatorios conviene definir un lugar único donde queda registrado cada envío, una forma común de nombrar los archivos con cliente, período y tipo de comprobante, y quién actualiza el estado. Con eso, la lista de faltantes sale de datos y no de la memoria, y se evita el error más molesto para un cliente: que le pidan algo que ya mandó. También facilita que otra persona del estudio pueda continuar el seguimiento cuando quien lo lleva está de licencia o sobrecargado."
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes"
      },
      {
        tipo: "parrafo",
        texto: "**¿Reemplaza a una persona administrativa?** No. La IA prepara la lista de faltantes y redacta los mensajes, pero alguien tiene que revisarlos, enviarlos, recibir la documentación y resolver los casos que no encajan. Lo que cambia es dónde se pone el tiempo de esa persona: menos horas persiguiendo clientes con mensajes repetidos y más tiempo en el trabajo que requiere criterio profesional."
      },
      {
        tipo: "parrafo",
        texto: "**¿Qué pasa si un cliente no contesta?** Se aplica la misma regla que hoy, pero con mejor información: la lista muestra quién no respondió y desde cuándo, y la IA puede redactar un segundo mensaje más firme o una propuesta de llamada. A partir del segundo recordatorio sin respuesta, conviene que el contacto sea personal, por teléfono, porque suele haber un motivo que un mensaje no resuelve."
      },
      {
        tipo: "parrafo",
        texto: "**¿Es seguro usar IA en un estudio contable?** Puede serlo con reglas claras: usar un plan de empresa y nunca cuentas personales o gratuitas, no subir CUIT, claves fiscales ni datos que no hagan falta para la tarea, tener una política escrita y conocida por todos y mantener la responsabilidad profesional en las personas. Para redactar recordatorios de documentación no hace falta subir datos fiscales."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cómo se usa la IA para pedir documentación a clientes?** Se arma una lista de qué documentación hace falta por tipo de cliente, se compara cada mes con lo recibido y la IA redacta un mensaje para cada cliente diciendo exactamente qué falta, para cuándo y cómo enviarlo. Una persona revisa y envía. Los mensajes concretos se responden mucho más que los recordatorios genéricos."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cuántos clientes conviene incluir en la primera prueba?** Alrededor de diez, elegidos entre los que más se atrasan. Con pocos clientes se puede revisar cada mensaje con cuidado, ajustar la lista y medir si la carpeta llega completa antes que el mes anterior. Si la prueba funciona, se suma el resto. Empezar con todos los clientes a la vez hace difícil detectar qué parte funciona y cuál no."
      },
      {
        tipo: "parrafo",
        texto: "Si tu estudio quiere ver cómo se vería esto con sus propios clientes y reglas, lo trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita."
      }
    ]
  },

  /* =================================================================
     E4 — SECTOR: TIENDA ONLINE
     ================================================================= */
  {
    slug: "ejemplo-tienda-online-fichas-de-producto-con-ia",
    titulo: "Tiendas online: cómo escribir fichas de producto completas con IA sin inventar datos",
    tituloSeo: "Tiendas online: fichas de producto con IA",
    categoria: "Ventas",
    fecha: "2026-10-25",
    fechaLabel: "25 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen: "En muchas tiendas online, las descripciones las escribieron distintas personas en distintos momentos y les faltan datos. Cómo armar fichas parejas con IA a partir de información real, la regla para que no invente materiales ni talles y qué medir.",
    paraQuien: "dueños y responsables de tiendas online, vendedores de Mercado Libre y comercios que publican catálogos en Argentina.",
    claves: [
      "**La tarea:** escribir fichas de producto parejas (título, descripción, datos y preguntas frecuentes) a partir de datos reales.",
      "**La regla que evita el problema más grave:** la IA no inventa materiales, medidas ni talles; si falta un dato, lo marca.",
      "**Cómo probarlo:** con una primera tanda chica, revisada por una persona que no escribió las fichas originales, anotando cada error.",
      "**Por qué importa más que nunca:** buscadores y asistentes de IA eligen los productos cuya información pueden leer completa."
    ],
    img: "/images/blog/ejemplo-tienda-online-fichas-de-producto-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-tienda-online-fichas-de-producto-con-ia.jpg",
    cuerpo: [
      {
        tipo: "subtitulo",
        texto: "La situación"
      },
      {
        tipo: "parrafo",
        texto: "En las tiendas online de PyMEs, el catálogo suele crecer de a poco y cada ficha la escribe quien está disponible: unas largas, otras de una línea, algunas sin materiales ni medidas. Los clientes preguntan por WhatsApp lo que la ficha debería decir, y el equipo repite las mismas respuestas."
      },
      {
        tipo: "subtitulo",
        texto: "La tarea"
      },
      {
        tipo: "parrafo",
        texto: "Escribir una ficha **consistente** para cada producto, a partir de datos reales: la ficha técnica del proveedor, las fotos y las medidas que ya tiene la tienda. La IA arma el borrador; una persona lo confirma."
      },
      {
        tipo: "tabla",
        titulo: "La estructura de cada ficha",
        columnas: [
          "Parte",
          "De dónde sale"
        ],
        filas: [
          [
            "Título corto",
            "Nombre del producto y característica principal"
          ],
          [
            "Descripción (3 a 5 líneas)",
            "Ficha del proveedor, reescrita con el tono de la tienda"
          ],
          [
            "Datos: material, medidas, cuidados",
            "Sólo los que figuran en la ficha del proveedor"
          ],
          [
            "Preguntas frecuentes",
            "Las consultas que ya llegaron por WhatsApp"
          ]
        ]
      },
      {
        tipo: "subtitulo",
        texto: "La regla que evita el problema más grave"
      },
      {
        tipo: "cita",
        texto: "La IA no completa lo que falta. Si el dato no está en la ficha, la ficha dice «consultanos»."
      },
      {
        tipo: "parrafo",
        texto: "Una descripción linda con un material inventado es peor que una descripción corta: genera devoluciones y reclamos. En la instrucción se escribe, con todas las letras, que no puede agregar materiales, medidas, talles ni cuidados que no estén en los datos."
      },
      {
        tipo: "subtitulo",
        texto: "Dónde está la ganancia"
      },
      {
        tipo: "parrafo",
        texto: "Se ahorra tiempo en el armado inicial, pero lo que realmente pesa en una tienda online es lo que pasa después: si las fichas dicen lo que el cliente quiere saber, bajan las consultas repetidas y las devoluciones por «no era lo que esperaba». Por eso conviene contar, antes de empezar, cuántas consultas de ese tipo llegan por semana."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría"
      },
      {
        tipo: "lista",
        items: [
          "**Una primera tanda chica** de distintas categorías, no sólo los productos más fáciles.",
          "**Una persona que no escribió las fichas originales** revisa cada dato contra el proveedor.",
          "**Se anota cada error:** material equivocado, medida inventada, tono distinto.",
          "**Si aparece más de un error cada diez fichas,** se corrige la instrucción antes de seguir con el resto."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "La planilla de datos: el paso que se saltea"
      },
      {
        tipo: "parrafo",
        texto: "La IA escribe bien, pero sólo puede escribir lo que le das. Antes de pedir una sola ficha, armá una planilla con una fila por producto y columnas para cada dato que un comprador necesita: material, medidas, talles, colores, cuidados, para qué sirve, qué incluye. Las celdas vacías son la lista de lo que hay que averiguar, no algo que la IA tenga que completar."
      },
      {
        tipo: "cita",
        texto: "Con los datos de esta fila de la planilla, escribí la ficha del producto: un título de hasta 60 caracteres con el nombre y el dato más buscado, una descripción de 3 a 5 líneas, una lista de datos (material, medidas, cuidados) y dos preguntas frecuentes. Usá sólo los datos de la fila. Si falta un dato importante para decidir la compra, decímelo al final y no lo inventes."
      },
      {
        tipo: "subtitulo",
        texto: "Por qué las fichas importan más en 2026"
      },
      {
        tipo: "parrafo",
        texto: "Cada vez más compradores le preguntan a un asistente de IA antes de comprar, y los buscadores de las plataformas también usan IA. Lo vimos en [CyberMonday 2026: tus clientes le preguntan a la IA](/blog/cybermonday-2026-compradores-usan-ia) y en [Mercado Libre busca con IA](/blog/mercado-libre-busqueda-con-ia-publicaciones). Un asistente elige el producto cuya ficha puede leer y confiar: medidas claras, materiales concretos, condiciones escritas. Una ficha que dice «consultar» queda afuera. Con los agentes que ya pueden comprar, como [ChatGPT Wallet](/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda), esto pesa todavía más."
      },
      {
        tipo: "subtitulo",
        texto: "Errores comunes"
      },
      {
        tipo: "lista",
        items: [
          "**Pedirle que «mejore» una ficha sin datos.** La IA va a agregar adjetivos y, a veces, datos que no existen.",
          "**Copiar la descripción del fabricante sin revisar.** Puede tener datos de otro mercado o de otra versión del producto.",
          "**Fichas distintas para el mismo producto en cada canal.** Conviene una ficha base y adaptarla por canal (web, Mercado Libre, Instagram).",
          "**No actualizar.** Cuando cambia un dato, se cambia en la planilla y se regenera la ficha."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Cómo seguir después"
      },
      {
        tipo: "parrafo",
        texto: "Si las diez primeras fichas salen bien, se pasa al resto del catálogo en tandas de veinte o treinta, siempre con revisión. Después, las preguntas frecuentes de cada ficha se pueden usar para las [respuestas de WhatsApp](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes), y la planilla de datos se convierte en la fuente única del catálogo. Es la lógica del [Método INTEGRA](/programa-integra): ordenar los datos una vez y aprovecharlos en varias tareas."
      },
      {
        tipo: "subtitulo",
        texto: "Por dónde empezar según el tamaño del catálogo"
      },
      {
        tipo: "parrafo",
        texto: "El método es el mismo para un catálogo chico o grande; lo que cambia es el orden. Con pocos productos, se pueden revisar todas las fichas en una sola etapa; con muchos, conviene empezar por los que más se visitan y más venden, y avanzar de a tandas. Lo que no cambia es la planilla de datos: sin medidas, materiales, compatibilidad y contenido de la caja en columnas, la IA rellena con frases genéricas o, peor, con datos inventados."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo medir si las fichas nuevas venden más"
      },
      {
        tipo: "parrafo",
        texto: "Antes de cambiar una ficha, anotá sus visitas, sus consultas y sus ventas del último mes. Después de publicar la versión nueva, medí lo mismo durante un mes y comparalo con productos parecidos que todavía no cambiaste. Tres señales indican que la ficha mejoró: menos consultas repetidas sobre ese producto, más ventas sobre visitas y menos devoluciones por «no era lo que esperaba». Si después de un mes no cambió nada, revisá si la ficha nueva responde de verdad las preguntas que hacían los compradores."
      },
      {
        tipo: "lista",
        items: [
          "**Menos consultas repetidas:** la ficha ya responde lo que antes se preguntaba.",
          "**Más ventas sobre visitas:** el comprador encuentra lo que necesita para decidir.",
          "**Menos devoluciones:** el comprador sabe exactamente qué recibe."
        ]
      },
      {
        tipo: "parrafo",
        texto: "Este trabajo también prepara la tienda para los asistentes que buscan y compran por las personas: lo explicamos en [qué preparar en tu tienda para ChatGPT Wallet](/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda)."
      },
      {
        tipo: "parrafo",
        texto: "Un consejo para el día a día: cada vez que un comprador haga una pregunta que la ficha no responde, anotala en la misma planilla de datos, en una columna de «preguntas recibidas». Una vez por mes, revisá esa columna y sumá las respuestas a las fichas. Así las fichas mejoran solas con el tiempo, a partir de lo que de verdad preguntan los compradores, y la planilla se convierte en la fuente de información de la tienda para cualquier canal."
      },
      {
        tipo: "parrafo",
        texto: "Es un trabajo de constancia, no de una sola vez."
      },
      {
        tipo: "parrafo",
        texto: "Y cada mejora queda para siempre en la tienda."
      },
      {
        tipo: "subtitulo",
        texto: "Quién mantiene las fichas"
      },
      {
        tipo: "parrafo",
        texto: "En las tiendas chicas, las fichas se escriben al cargar el producto y después nadie vuelve sobre ellas. Conviene que una persona sea responsable del catálogo y que haya momentos fijos de revisión: cuando cambia un proveedor, cuando entra una variante nueva, cuando se repiten preguntas o devoluciones sobre un mismo artículo. También ayuda definir qué datos son obligatorios para publicar, de modo que ningún producto salga sin medidas, materiales o condiciones de cambio. Esa regla evita volver a acumular fichas incompletas y hace que la IA trabaje siempre sobre información suficiente. Sin ese responsable, el catálogo vuelve a desordenarse en pocos meses, por buena que haya sido la primera redacción."
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes"
      },
      {
        tipo: "parrafo",
        texto: "**¿Y las fotos?** Las fotos siguen siendo del producto real. La IA puede ayudar a escribir textos alternativos para las imágenes o a sugerir qué fotos faltan, pero no conviene reemplazar fotos reales por imágenes generadas, porque el comprador espera ver lo que va a recibir. Si se usan herramientas de IA para editar fondos o luz, revisá que el producto no cambie de aspecto."
      },
      {
        tipo: "parrafo",
        texto: "**¿Sirve para posicionar la tienda en buscadores?** Sí. Fichas completas, con títulos claros, medidas, materiales y preguntas frecuentes, ayudan tanto a Google como a los buscadores de las plataformas y a los asistentes de IA que recomiendan productos. Lo que más pesa es que la información sea completa, verdadera y consistente entre canales. Las fichas escritas con relleno o con datos inventados terminan generando devoluciones y reclamos."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cómo evito que la IA invente datos en las fichas?** Dándole sólo los datos reales del producto, en una planilla, y escribiendo en la instrucción que use sólo esos datos y que avise lo que falta en lugar de completarlo. Después, una persona revisa cada ficha comparando con la planilla. Durante la prueba, anotá cada error encontrado: si aparece más de uno cada diez fichas, se ajusta la instrucción antes de seguir."
      },
      {
        tipo: "parrafo",
        texto: "**¿Cuánto tiempo lleva escribir fichas de producto con IA?** Con la planilla de datos lista, cada ficha lleva pocos minutos entre generarla y revisarla, mucho menos que escribirla desde cero. El trabajo más largo suele ser juntar los datos que faltan, no redactar. Conviene medir con la primera tanda de productos para tener un número propio antes de planificar el resto."
      },
      {
        tipo: "parrafo",
        texto: "**¿Conviene usar la misma ficha en la web y en Mercado Libre?** Conviene una ficha base con todos los datos y después adaptarla a cada canal: Mercado Libre tiene sus propios campos y límites de título, Instagram necesita textos más cortos y la web admite descripciones más largas. La IA es útil justamente para esa adaptación. Lo importante es que los datos sean los mismos en todos lados."
      },
      {
        tipo: "parrafo",
        texto: "Si querés ver cómo sería con tu catálogo real, lo trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita."
      }
    ]
  },
];
