/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 2 de 5)
   2 novedades + 4 ejemplos armados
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
          "Si las cotizaciones son el problema principal de tu empresa, tenemos un caso completo en [un taller metalúrgico y sus cotizaciones](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia) y una guía de [IA para ventas](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes).",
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
     E1 — EJEMPLO ARMADO: TALLER METALÚRGICO
     ================================================================= */
  {
    slug: "ejemplo-taller-metalurgico-cotizaciones-con-ia",
    titulo: "Un taller metalúrgico y sus cotizaciones: cómo pasar de dos días a media hora, paso a paso",
    tituloSeo: "Taller metalúrgico: cotizar más rápido con IA",
    categoria: "Casos",
    fecha: "2026-10-14",
    fechaLabel: "14 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un taller de seis personas que recibe pedidos de cotización por mail y WhatsApp, con medidas escritas a mano o en fotos. Cómo se organizaría la tarea con IA, cuánto tiempo podría ahorrar y qué hay que revisar para no equivocarse en un precio.",
    paraQuien: "dueños y responsables comerciales de talleres metalúrgicos, carpinterías, imprentas y cualquier PyME que cotiza trabajos a medida en Argentina.",
    claves: [
      "**La tarea:** leer el pedido (mail, WhatsApp, foto), listar material, medidas y cantidad, preguntar lo que falta y armar el borrador de la cotización.",
      "**Lo que revisa siempre una persona:** medidas leídas de fotos, precios de la lista vigente y plazos prometidos.",
      "**El ahorro posible:** en el ejemplo, de dos días a media hora de respuesta al cliente; con supuestos que conviene reemplazar por los tuyos.",
      "**Cómo probarlo:** con las cotizaciones de un mes, midiendo minutos por cotización, tiempo de respuesta y errores.",
    ],
    img: "/images/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos, puestos para que los reemplaces por los de tu taller.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un taller de seis personas fabrica estructuras, portones y piezas a pedido. Recibe unas doce consultas de cotización por semana, por mail y WhatsApp: a veces un plano, a veces una foto con medidas escritas a lápiz. Quien cotiza es el dueño, que tiene que interpretar el pedido, buscar el precio del material, estimar las horas y escribir una respuesta. En un día movido, el cliente espera dos días y a veces elige a otro.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea, bien definida",
      },
      {
        tipo: "parrafo",
        texto:
          "No se trata de «que la IA cotice». Se trata de que **prepare el borrador** para que el dueño sólo revise. Eso son tres pasos: ordenar el pedido, calcular con la lista del taller y redactar la respuesta.",
      },
      {
        tipo: "tabla",
        titulo: "Cómo quedaría el trabajo dividido",
        columnas: ["Paso", "Quién lo hace", "Con qué"],
        filas: [
          ["Leer el pedido y listar material, medidas y cantidad", "La IA, con revisión", "Mensaje o foto del cliente"],
          ["Preguntar lo que falta", "La IA redacta, el dueño envía", "Una lista fija de preguntas del taller"],
          ["Calcular precio", "Una planilla del taller", "Lista de precios y horas estándar"],
          ["Redactar la respuesta", "La IA, con la plantilla del taller", "Un modelo de cotización"],
          ["Revisar y enviar", "El dueño", "—"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Tiempo por semana, antes y después (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Cotizaciones por semana", "12", "12"],
          ["Minutos por cotización", "35", "15"],
          ["Horas por semana", "7", "3"],
          ["Tiempo de respuesta al cliente", "Hasta 2 días", "Mismo día"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos. Reemplazalos con los tiempos de tu taller.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con esos supuestos, el ahorro sería de unas **4 horas por semana** del dueño. Pero lo que más pesa en el negocio no es la hora ahorrada: es responder el mismo día. En un rubro donde el cliente pide tres precios, el primero que contesta con claridad suele quedarse con la charla.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal",
      },
      {
        tipo: "lista",
        items: [
          "**Medidas mal leídas de una foto.** Una letra poco clara puede convertir 1,20 en 1,70. Regla: toda medida que vino de una foto se confirma con el cliente por escrito.",
          "**Un precio viejo en la lista.** Si el acero subió y la planilla no, el borrador sale mal aunque la IA haga todo bien. Alguien tiene que ser responsable de actualizarla.",
          "**Prometer plazos.** La IA no sabe cuánto trabajo hay en el taller. El plazo lo define una persona.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos semanas, con las cotizaciones de siempre: el dueño cotiza como lo hace hoy y compara con el borrador. Se anotan tres cosas por cotización: cuánto tardó, si el borrador tenía errores y cuáles. Si en diez cotizaciones hay más de dos errores de precio, se ajusta la planilla antes de seguir. Para decidir cuándo parar, tenemos [esta guía](/blog/cuando-abandonar-una-prueba-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué preparar antes de la primera prueba",
      },
      {
        tipo: "parrafo",
        texto:
          "En un taller, la IA rinde en proporción a lo ordenado que esté lo que le das. Antes de probar, conviene tener tres cosas:",
      },
      {
        tipo: "lista",
        items: [
          "**La lista de precios de materiales y mano de obra, actualizada y en una sola versión.** Con inflación, esto es lo que más se desactualiza. Definí quién la actualiza y cada cuánto.",
          "**Cinco cotizaciones anteriores que salieron bien,** de trabajos distintos, como modelo de formato y de cómo se calcula.",
          "**La lista de preguntas que siempre hay que hacerle al cliente:** espesor, terminación, si incluye colocación, plazo que necesita. Es lo que la IA va a usar para detectar qué falta.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con eso, se arma un proyecto en ChatGPT o Claude con la lista, los modelos y las instrucciones. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos). Si la lista de precios vive en tres planillas distintas, primero hay que [ordenar la casa](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "La instrucción, completa",
      },
      {
        tipo: "cita",
        texto:
          "Sos asistente comercial de un taller metalúrgico. Con el pedido adjunto (texto o foto), listá material, medidas, cantidades y terminación. Compará con la lista de preguntas obligatorias y decime qué falta. Si no falta nada, armá el borrador de la cotización con el formato de los modelos y los precios de la lista vigente. No inventes medidas ni precios: lo que no esté claro, marcalo entre corchetes.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambia para el cliente",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo que el cliente percibe no es la IA: es que **le responden en el día** y que la cotización llega completa, sin idas y vueltas por un dato que faltaba. En rubros donde varios talleres cotizan el mismo trabajo, responder primero y bien suele pesar tanto como el precio. Por eso, además del tiempo por cotización, conviene medir **cuántas cotizaciones se aceptan**. Si sube la velocidad y la tasa de aceptación no cae, la prueba funcionó.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo seguir después de la primera prueba",
      },
      {
        tipo: "parrafo",
        texto:
          "Si las cotizaciones funcionan, el paso siguiente natural es el seguimiento: cada lunes, la lista de cotizaciones enviadas sin respuesta y un mensaje para cada cliente. Lo desarrollamos en la [guía de IA para ventas](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes). Y si el taller trabaja con planos técnicos o produce en serie, hay más ideas en [IA en una fábrica PyME](/blog/ia-en-la-industria-pyme-claude-for-manufacturing). Es el recorrido del [Método INTEGRA](/programa-integra): una tarea probada y decidida antes de pasar a la siguiente.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo adaptar el ejemplo a tu taller",
      },
      {
        tipo: "parrafo",
        texto:
          "Los supuestos de este ejemplo corresponden a un taller que hace piezas a pedido, pero el método sirve para cualquier industria que cotiza trabajos distintos cada vez: carpinterías, herrerías, talleres de matricería, imprentas. Lo que hay que ajustar es la información de base que usa la IA:",
      },
      {
        tipo: "lista",
        items: [
          "**La planilla de costos** de materiales, con fecha de actualización visible.",
          "**La tabla de tiempos** por tipo de operación o de trabajo, que suele ser lo que más tiempo lleva escribir porque está en la cabeza de una persona.",
          "**Las reglas de cotización:** margen, redondeos, mínimos por trabajo, recargos por urgencia y plazo de validez.",
          "**Tres o cuatro cotizaciones reales** ya enviadas, como ejemplo del formato.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Escribir la tabla de tiempos es la parte más importante y la que más valor deja, incluso si la prueba con IA no funcionara. Es el conocimiento que permite que otra persona del taller pueda cotizar, y que hoy suele depender del dueño o del encargado más antiguo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué decirle al cliente",
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta contarle al cliente que el presupuesto se preparó con IA: lo que le importa es que llegue rápido, claro y con un precio que el taller sostiene. Lo que sí conviene es que el presupuesto tenga siempre el mismo formato, con el detalle de cada ítem, la validez y las condiciones, y que lo firme o envíe una persona del taller que pueda responder preguntas. Si el cliente pregunta cómo se hizo, la respuesta honesta es simple: con una herramienta que arma el borrador y una persona que revisa cada precio.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta tener un sistema de gestión?** No para empezar. Con una lista de precios actualizada en una planilla, cotizaciones anteriores como modelo y la lista de preguntas obligatorias alcanza para probar. Un sistema de gestión ayuda cuando el volumen crece o cuando se quiere que la cotización pase directo a una orden de trabajo, pero muchas mejoras se consiguen antes, con lo que el taller ya tiene.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si el pedido viene con un plano técnico?** La IA puede leer planos y croquis, sobre todo si son claros, y extraer medidas y cantidades. Pero en planos técnicos el riesgo de error es mayor, así que cada medida se verifica contra el plano original antes de cotizar. Una buena práctica es pedirle que liste lo que leyó del plano para que una persona lo confirme antes de calcular.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede calcular el precio de un trabajo metalúrgico?** Puede hacer las cuentas si le das la lista de precios vigente y la forma de calcular del taller: material por kilo o por metro, horas de mano de obra, terminación. Pero el precio final lo revisa siempre una persona, porque la IA puede tomar un precio viejo o leer mal una medida. Probá varias cotizaciones a mano antes de confiar en el cálculo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo se ahorra en cotizaciones con IA?** En el ejemplo del artículo, con supuestos, el tiempo de respuesta al cliente baja de dos días a media hora. El número real depende de tu volumen, de lo ordenada que esté la lista de precios y de cuánto haya que revisar. Para saberlo, medí durante un mes los minutos por cotización antes y después, contando también el tiempo de revisión.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué errores son más comunes al cotizar con IA?** Tres: medidas mal leídas de una foto o un croquis, precios tomados de una lista vieja y plazos prometidos sin consultar al taller. Los tres se evitan con reglas en la instrucción —no inventar medidas ni precios, no prometer plazos— y con una revisión humana de cada cotización antes de enviarla, al menos durante las primeras semanas.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ver cómo sería esto en tu taller, en el [Programa INTEGRA](/programa-integra) lo hacemos con tus pedidos reales. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E2 — EJEMPLO ARMADO: DISTRIBUIDORA
     ================================================================= */
  {
    slug: "ejemplo-distribuidora-pedidos-por-whatsapp-con-ia",
    titulo: "Una distribuidora y sus pedidos por WhatsApp: cómo pasar de mensajes sueltos a una planilla sin errores",
    tituloSeo: "Distribuidora: pedidos por WhatsApp ordenados con IA",
    categoria: "Casos",
    fecha: "2026-10-18",
    fechaLabel: "18 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: una distribuidora que recibe pedidos de cuarenta comercios por WhatsApp, escritos de mil maneras. Cómo se ordenarían con IA, cuántas horas por día podrían liberarse y qué errores hay que vigilar, porque en un pedido una unidad de más cuesta plata.",
    paraQuien: "dueños y responsables de administración o logística de distribuidoras, mayoristas y proveedores que reciben pedidos por WhatsApp en Argentina.",
    claves: [
      "**La tarea:** convertir pedidos escritos de mil maneras («lo de siempre», «2 cajas aceite 900») en filas ordenadas de una planilla.",
      "**Los errores a vigilar:** productos con nombres parecidos, unidades confundidas (caja o unidad) y pedidos que cambian después.",
      "**La regla de oro:** si un dato no está claro, la IA lo marca para preguntar; no lo completa.",
      "**Cómo probarlo:** dos semanas con revisión de cada pedido, contando correctos, corregidos y motivo de cada error.",
    ],
    img: "/images/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que puedas hacer la misma cuenta con los de tu empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Una distribuidora de productos de almacén atiende a unos cuarenta comercios. Los pedidos llegan por WhatsApp, durante la tarde y la noche: «2 cajas de aceite, 1 de fideos, lo de siempre». Dos personas los pasan al sistema al día siguiente. Se pierde tiempo, hay errores y a veces se reparte un producto que no era.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué se le pediría a la IA",
      },
      {
        tipo: "parrafo",
        texto:
          "Una sola cosa: **convertir cada mensaje en un renglón por producto** —código, descripción, cantidad, unidad— usando el catálogo de la distribuidora. Todo lo que no entienda lo marca como dudoso, en lugar de adivinar. Una persona confirma antes de cargar.",
      },
      {
        tipo: "tabla",
        titulo: "Un mensaje, antes y después",
        columnas: ["Lo que escribe el cliente", "Lo que arma la IA"],
        filas: [
          ["«2 cajas aceite girasol 900»", "Código 1012 · Aceite girasol 900 ml · 2 cajas"],
          ["«lo de siempre»", "Dudoso: pedir confirmación del último pedido"],
          ["«1 fideos»", "Dudoso: hay 4 variedades; preguntar cuál"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Carga de pedidos por día (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Pedidos por día", "60", "60"],
          ["Minutos por pedido", "3", "1,5 (revisar y confirmar)"],
          ["Horas por día", "3", "1,5"],
          ["Pedidos con error por semana", "8", "A medir"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con esos números se liberarían unas **7 horas y media por semana**, pero el beneficio que más se nota en una distribuidora es otro: bajar los errores de pedido. Un error significa un reparto de más, una devolución o un cliente molesto. Por eso el indicador principal no es el tiempo sino la cantidad de pedidos con error por semana, medida antes de empezar.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que puede salir mal",
      },
      {
        tipo: "lista",
        items: [
          "**Productos con nombres parecidos.** «Aceite 900» puede ser girasol o mezcla. Si el catálogo no tiene códigos claros, la IA va a elegir mal.",
          "**Unidad confundida.** Caja y unidad no son lo mismo; el catálogo tiene que decir cuántas unidades trae cada caja.",
          "**Pedidos que cambian.** «Mejor sacá lo de las gaseosas» a las 22:00. Hay que definir cuál mensaje vale.",
          "**Datos de clientes en una cuenta gratuita.** Los nombres y las direcciones no deberían estar ahí.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "parrafo",
        texto:
          "Una semana de pedidos viejos, ya cargados a mano. Se le pasan a la IA y se comparan los renglones armados con los reales: cuántos coinciden, en cuántos dudó y en cuántos se equivocó. Si el porcentaje de dudas es muy alto, se arregla el catálogo antes de tocar nada más. Es el mismo criterio que explicamos en [cómo medir si la IA sirve](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "La pieza que hace que funcione: la lista de equivalencias",
      },
      {
        tipo: "parrafo",
        texto:
          "Los clientes no piden con el código del producto: piden como hablan. «Aceite de girasol de 900», «el de siempre», «fideos guiseros». Para que la IA traduzca bien, necesita una **lista de equivalencias**: cada producto con su código, su nombre oficial y las formas en que los clientes lo piden. Se arma una vez, con ayuda de la IA, a partir de los pedidos del último mes.",
      },
      {
        tipo: "tabla",
        titulo: "Lista de equivalencias (ejemplo)",
        columnas: ["Código", "Producto", "Cómo lo piden", "Unidad por defecto"],
        filas: [
          ["A-900", "Aceite de girasol 900 ml", "aceite 900, girasol chico, aceite común", "Caja de 12"],
          ["F-500", "Fideos tirabuzón 500 g", "tirabuzón, fideos rulos", "Bulto de 20"],
          ["Y-1", "Yerba 1 kg", "yerba grande, la de kilo", "Bulto de 10"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "parrafo",
        texto:
          "La columna de unidad por defecto evita el error más caro: que «2 aceites» se cargue como dos unidades cuando el cliente quería dos cajas. Para cada cliente habitual, también conviene guardar «lo de siempre» como un pedido tipo que se confirma con él.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se arma en la práctica",
      },
      {
        tipo: "lista",
        items: [
          "**Nivel más simple:** quien recibe el pedido lo pega en ChatGPT o Claude, dentro de un proyecto con la lista de equivalencias, y recibe las filas listas para copiar a la planilla. Sin desarrollo.",
          "**Nivel intermedio:** una automatización con Zapier, Make o n8n toma los mensajes, le pide a la IA que los convierta y agrega las filas a la planilla para revisión. Lo explicamos en la [guía para automatizar tareas con IA](/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso).",
          "**Nivel avanzado:** un bot en WhatsApp que confirma el pedido con el cliente antes de cargarlo. Sólo después de que los dos niveles anteriores funcionen.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir para decidir",
      },
      {
        tipo: "parrafo",
        texto:
          "Durante la prueba, cada día se anota: pedidos procesados, cuántos salieron bien, cuántos hubo que corregir y por qué. El motivo es lo más útil: si el error más común es un producto con nombre informal, se agrega a la lista de equivalencias; si es una unidad confundida, se ajusta la unidad por defecto. Al cabo de dos semanas, los errores deberían bajar claramente. Y lo que se mide al final es lo que le importa a la empresa: **horas por día liberadas en administración y pedidos con error que llegan al cliente**. Ver [cómo calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Este caso es el ejemplo típico de lo que hacemos en el [Método INTEGRA](/programa-integra): una tarea concreta, con datos ordenados, probada con red y decidida con números. Si tu equipo recibe muchas consultas además de pedidos, mirá también la [guía de atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo adaptar el ejemplo a tu distribuidora",
      },
      {
        tipo: "parrafo",
        texto:
          "Los supuestos de este ejemplo son de una distribuidora de alimentos, pero la misma lógica sirve para cualquier empresa que recibe pedidos escritos de forma libre: insumos de limpieza, repuestos, bebidas, materiales de construcción. Para adaptarlo, cambiá tres cosas:",
      },
      {
        tipo: "lista",
        items: [
          "**La lista de productos y equivalencias,** con los nombres que usan tus clientes, no los de tu sistema. «La de dos litros», «el pack grande» o «el de siempre» tienen que estar anotados con el código correcto.",
          "**El formato de salida,** que tiene que coincidir con cómo se carga hoy un pedido en tu sistema o planilla.",
          "**Las reglas de derivación:** qué pedidos van siempre a una persona, por ejemplo los de clientes nuevos, los que superan cierto monto o los que piden condiciones especiales.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con esas tres cosas ajustadas, la prueba de dos semanas se hace igual que en el ejemplo. Lo que no cambia es la regla de fondo: la IA prepara el pedido y una persona lo confirma antes de cargarlo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con los pedidos que llegan por audio",
      },
      {
        tipo: "parrafo",
        texto:
          "En muchas distribuidoras, una parte de los pedidos llega por audio de WhatsApp. La mayoría de las herramientas de IA pueden transcribir audios, así que el mismo proceso sirve: se transcribe, se arma el pedido con la lista de equivalencias y una persona lo revisa. Conviene prestar más atención a las cantidades en los audios, porque «dos cajas de doce» y «doce cajas» se confunden fácil. Si la prueba muestra muchos errores en audios, una opción es responder al cliente con el pedido escrito para que lo confirme antes de cargarlo, lo que además deja un registro de lo acordado.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿El cliente tiene que cambiar cómo pide?** No, y esa es la ventaja de usar IA. Los clientes siguen pidiendo como siempre, con sus palabras, y la IA traduce usando la lista de equivalencias. Lo único que cambia para el cliente es que, si un dato no está claro, recibe una pregunta concreta en lugar de un pedido mal armado. Con el tiempo, los pedidos llegan mejor porque las preguntas enseñan qué hace falta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta atender por WhatsApp con un bot?** Depende de la solución: el Meta Business Agent tiene una activación inicial gratuita, las plataformas de atención con IA cobran abonos mensuales y los bots a medida requieren desarrollo. Para el caso de pedidos, conviene empezar sin bot, con la IA ayudando a cargar lo que llega, y medir. El bot tiene sentido cuando la carga con revisión ya funciona bien.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo se evita que la IA cargue mal un pedido?** Con tres cosas: una lista de equivalencias entre cómo piden los clientes y los productos reales, una unidad por defecto para cada producto y una instrucción que diga que lo que no esté claro se marca para preguntar, no se completa. Durante las primeras semanas, una persona revisa cada pedido antes de armarlo y anota el motivo de cada error.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta hace falta para pasar pedidos de WhatsApp a una planilla?** Para empezar alcanza con ChatGPT, Claude o Gemini y una planilla de Google o Excel: se pega el pedido y se reciben las filas. Para que pase solo, hace falta una automatización con Zapier, Make o n8n conectada a WhatsApp Business. La herramienta importa menos que la lista de equivalencias y la revisión durante la prueba.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas horas se pueden ahorrar en una distribuidora?** En el ejemplo, con supuestos, se liberan varias horas por día de administración. El número real depende de cuántos pedidos llegan, de cuán desordenados vienen y de cuánto hay que revisar. Medí durante una semana los minutos por pedido actuales, probá dos semanas con IA y compará, sumando el tiempo de revisión y el de corregir errores.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para ver qué parte de tus pedidos se puede ordenar así, trabajamos con tus mensajes reales en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E3 — EJEMPLO ARMADO: ESTUDIO CONTABLE
     ================================================================= */
  {
    slug: "ejemplo-estudio-contable-documentacion-de-clientes-con-ia",
    titulo: "Un estudio contable y la documentación que nunca llega completa: cómo hacer el seguimiento sin perseguir a cada cliente",
    tituloSeo: "Estudio contable: seguimiento de documentación con IA",
    categoria: "Casos",
    fecha: "2026-10-22",
    fechaLabel: "22 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un estudio con ochenta clientes que pasa la última semana del mes pidiendo comprobantes. Cómo se ordenaría con una lista por cliente, mensajes redactados por IA y una persona que revisa, y qué datos sensibles requieren cuidado.",
    paraQuien: "socios y equipos administrativos de estudios contables argentinos, y de cualquier empresa que tiene que pedirle documentación a muchos clientes cada mes.",
    claves: [
      "**La tarea:** saber qué falta de cada cliente y pedirlo bien, sin perseguir uno por uno la última semana del mes.",
      "**Cómo:** una lista de documentación por tipo de cliente, la IA compara lo recibido y redacta el recordatorio, y una persona revisa y envía.",
      "**El cuidado especial:** plan de empresa, sin CUIT ni claves fiscales en la herramienta, y la responsabilidad profesional no se delega.",
      "**Qué medir:** clientes con la carpeta completa el día 5 y horas de seguimiento por mes.",
    ],
    img: "/images/blog/ejemplo-estudio-contable-documentacion-de-clientes-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-estudio-contable-documentacion-de-clientes-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que puedas reemplazarlos.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un estudio contable atiende a ochenta clientes, entre monotributistas, autónomos y pequeñas sociedades. Cada mes necesita comprobantes, extractos y datos que los clientes mandan tarde, incompletos o por tres canales distintos. La última semana, el equipo la pasa persiguiendo documentación, y el cierre se retrasa por lo que falta.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea: saber qué falta y pedirlo bien",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo que más tiempo consume no es la contabilidad: es **saber, cliente por cliente, qué recibió y qué falta**, y escribir un recordatorio que no suene igual para todos. La IA puede ayudar con las dos cosas, siempre con una lista definida por el estudio.",
      },
      {
        tipo: "tabla",
        titulo: "Cómo se organizaría",
        columnas: ["Paso", "Quién", "Detalle"],
        filas: [
          ["Definir qué se necesita por tipo de cliente", "El estudio, una sola vez", "Una lista distinta para monotributo, autónomo y sociedad"],
          ["Comparar lo recibido con la lista", "La persona del estudio, con ayuda de IA", "Se marca qué falta"],
          ["Redactar el recordatorio", "La IA, con tono del estudio", "Específico: qué falta y para cuándo"],
          ["Revisar y enviar", "Una persona", "Nunca sale sin revisión"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Seguimiento mensual (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Clientes", "80", "80"],
          ["Minutos de seguimiento por cliente", "10", "4"],
          ["Horas al mes", "13", "5"],
          ["Clientes con carpeta completa el día 5", "A medir", "A medir"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Unas 8 horas por mes no parecen mucho, pero lo importante es **cuándo** se liberan: en la semana de cierre, la más cargada. El indicador clave sería cuántos clientes tienen la carpeta completa el día 5; si sube, el cierre se adelanta para todos.",
      },
      {
        tipo: "subtitulo",
        texto: "El cuidado especial: los datos",
      },
      {
        tipo: "parrafo",
        texto:
          "Un estudio maneja datos fiscales y bancarios de terceros. Eso cambia las reglas:",
      },
      {
        tipo: "lista",
        items: [
          "**Plan de empresa, nunca una cuenta personal ni gratuita.**",
          "**Sin CUIT ni claves.** Para redactar un recordatorio no hace falta ningún dato sensible: alcanza con «falta el extracto de marzo».",
          "**Consentimiento y política escritos.** El estudio debería poder explicarle al cliente qué hace con su información.",
          "**La responsabilidad profesional no se delega.** La IA ordena y redacta; el criterio contable lo pone el profesional.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo armar la lista por tipo de cliente",
      },
      {
        tipo: "parrafo",
        texto:
          "El paso que más rinde no tiene que ver con la IA: es escribir, para cada tipo de cliente, qué documentación hace falta cada mes. Un monotributista de servicios no necesita lo mismo que una sociedad con empleados. Con la ayuda de la IA, esa lista se arma en una tarde a partir de lo que el estudio ya pide de memoria.",
      },
      {
        tipo: "tabla",
        titulo: "Lista de documentación por tipo de cliente (ejemplo)",
        columnas: ["Tipo de cliente", "Qué se pide cada mes"],
        filas: [
          ["Monotributista de servicios", "Facturas emitidas, gastos a considerar, novedades del mes"],
          ["Comercio con empleados", "Ventas, compras, novedades de personal, extractos bancarios"],
          ["Sociedad", "Ventas, compras, extractos, novedades de personal, movimientos de socios"],
        ],
        fuente: "Ejemplo ilustrativo. Cada estudio adapta la lista a su forma de trabajar.",
      },
      {
        tipo: "subtitulo",
        texto: "El mensaje que funciona",
      },
      {
        tipo: "parrafo",
        texto:
          "Un recordatorio genérico («te falta documentación») se ignora. Uno concreto se responde. La IA ayuda a redactar, para cada cliente, un mensaje que diga **exactamente qué falta, para qué fecha y cómo enviarlo**.",
      },
      {
        tipo: "cita",
        texto:
          "Con la lista de documentación de este cliente y lo recibido hasta hoy, redactá un mensaje de WhatsApp de no más de 5 líneas que diga qué falta, para qué fecha lo necesitamos y cómo enviarlo. Tono cordial y profesional. No incluyas montos, CUIT ni datos fiscales.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo probarlo sin riesgo",
      },
      {
        tipo: "lista",
        items: [
          "**Empezá con diez clientes,** no con los ochenta. Los que más se atrasan suelen ser los mejores para la prueba.",
          "**Durante un mes, la IA prepara la lista de faltantes y los mensajes; una persona revisa y envía.**",
          "**Medí:** clientes con la carpeta completa al día 5 del mes siguiente, comparado con el mes anterior, y horas de seguimiento.",
          "**Decidí:** si mejora, se suma el resto de los clientes; si no, se revisa si el problema es el mensaje o la lista.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "El mismo esquema sirve fuera de los estudios contables: cualquier empresa que tiene que pedir documentación a proveedores, clientes o empleados. Lo ampliamos en la [guía de IA para administración](/blog/ia-para-administracion-pyme-cobranzas-conciliaciones-reportes). Y si querés una visión general del método, está en el [Programa INTEGRA](/programa-integra).",
      },
      {
        tipo: "subtitulo",
        texto: "Los datos: una regla escrita para todo el estudio",
      },
      {
        tipo: "parrafo",
        texto:
          "En un estudio contable, los datos de los clientes son el centro del trabajo y su protección es una obligación profesional. Antes de la prueba, escribí en una página qué se puede subir a la herramienta y qué no, y que todo el equipo la conozca. Tenemos un modelo en [la política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina) y el marco legal en [qué rige hoy sobre IA en Argentina](/blog/regulacion-ia-argentina-que-rige-hoy-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo adaptar el ejemplo a tu estudio",
      },
      {
        tipo: "parrafo",
        texto:
          "Los supuestos son de un estudio con unos cien clientes, pero el método sirve para estudios más chicos o más grandes. Lo que conviene ajustar es la lista de documentación por tipo de cliente, que es la pieza central: monotributistas, responsables inscriptos, sociedades, empleadores. Cada tipo tiene su lista de lo que hay que pedir cada mes, y esa lista, escrita una vez, sirve para todo el año. Si hoy está en la cabeza de cada colaborador, escribirla es el primer resultado del trabajo, incluso antes de usar IA.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo hablarlo con los clientes",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchos clientes de un estudio se quejan de que les piden lo mismo varias veces o de que los mensajes son confusos. Un recordatorio claro, con la lista exacta de lo que falta y la fecha límite, suele mejorar la relación. Conviene avisar a los clientes del cambio: que van a recibir un mensaje por mes con lo que falta, siempre con el mismo formato, y por qué canal pueden responder. Lo que no conviene es que el mensaje suene automático o frío: la IA ayuda a preparar el borrador, pero una persona del estudio lo revisa y lo envía con su nombre.",
      },
      {
        tipo: "cita",
        texto:
          "Con esta lista de documentación pendiente del cliente, escribí un mensaje corto y cordial para pedirle lo que falta. Ordená los documentos en una lista, indicá la fecha límite y el canal para enviarlos. No incluyas montos, CUIT ni datos personales en el mensaje.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir durante la prueba",
      },
      {
        tipo: "lista",
        items: [
          "**Tiempo por cliente** para armar el pedido mensual de documentación.",
          "**Cantidad de clientes que envían todo a tiempo,** antes y después.",
          "**Cantidad de mensajes de ida y vuelta** hasta completar la documentación.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con dos meses de estos números, el estudio puede decidir si extender el método a todos los clientes o ajustar la lista y los mensajes antes de seguir. Y si la prueba funciona, el mismo enfoque sirve para otras tareas repetidas del estudio, como el aviso de vencimientos o el resumen mensual para cada cliente.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo importante es empezar por una tarea, medirla y recién después sumar la siguiente.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Reemplaza a una persona administrativa?** No. La IA prepara la lista de faltantes y redacta los mensajes, pero alguien tiene que revisarlos, enviarlos, recibir la documentación y resolver los casos que no encajan. Lo que cambia es dónde se pone el tiempo de esa persona: menos horas persiguiendo clientes con mensajes repetidos y más tiempo en el trabajo que requiere criterio profesional.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si un cliente no contesta?** Se aplica la misma regla que hoy, pero con mejor información: la lista muestra quién no respondió y desde cuándo, y la IA puede redactar un segundo mensaje más firme o una propuesta de llamada. A partir del segundo recordatorio sin respuesta, conviene que el contacto sea personal, por teléfono, porque suele haber un motivo que un mensaje no resuelve.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro usar IA en un estudio contable?** Puede serlo con reglas claras: usar un plan de empresa y nunca cuentas personales o gratuitas, no subir CUIT, claves fiscales ni datos que no hagan falta para la tarea, tener una política escrita y conocida por todos y mantener la responsabilidad profesional en las personas. Para redactar recordatorios de documentación no hace falta subir datos fiscales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo se usa la IA para pedir documentación a clientes?** Se arma una lista de qué documentación hace falta por tipo de cliente, se compara cada mes con lo recibido y la IA redacta un mensaje para cada cliente diciendo exactamente qué falta, para cuándo y cómo enviarlo. Una persona revisa y envía. Los mensajes concretos se responden mucho más que los recordatorios genéricos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántos clientes conviene incluir en la primera prueba?** Alrededor de diez, elegidos entre los que más se atrasan. Con pocos clientes se puede revisar cada mensaje con cuidado, ajustar la lista y medir si la carpeta llega completa antes que el mes anterior. Si la prueba funciona, se suma el resto. Empezar con todos los clientes a la vez hace difícil detectar qué parte funciona y cuál no.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu estudio quiere ver cómo se vería esto con sus propios clientes y reglas, lo trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     E4 — EJEMPLO ARMADO: TIENDA ONLINE
     ================================================================= */
  {
    slug: "ejemplo-tienda-online-fichas-de-producto-con-ia",
    titulo: "Una tienda online y sus 120 fichas de producto: cómo escribirlas en una semana sin inventar datos",
    tituloSeo: "Tienda online: fichas de producto con IA",
    categoria: "Casos",
    fecha: "2026-10-25",
    fechaLabel: "25 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: una tienda de indumentaria y objetos para el hogar con ciento veinte productos y descripciones desparejas. Cómo se arman fichas consistentes con IA a partir de datos reales, la regla para que no invente materiales ni talles y qué medir.",
    paraQuien: "dueños y responsables de tiendas online, vendedores de Mercado Libre y comercios que publican catálogos en Argentina.",
    claves: [
      "**La tarea:** escribir fichas de producto parejas (título, descripción, datos y preguntas frecuentes) a partir de datos reales.",
      "**La regla que evita el problema más grave:** la IA no inventa materiales, medidas ni talles; si falta un dato, lo marca.",
      "**Cómo probarlo:** diez productos, revisados por una persona que no escribió las fichas originales, anotando cada error.",
      "**Por qué importa más que nunca:** buscadores y asistentes de IA eligen los productos cuya información pueden leer completa.",
    ],
    img: "/images/blog/ejemplo-tienda-online-fichas-de-producto-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-tienda-online-fichas-de-producto-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que hagas la cuenta con los tuyos.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Una tienda online vende indumentaria y objetos para el hogar. Tiene ciento veinte productos, y las descripciones las escribieron cuatro personas en distintos momentos: unas largas, otras de una línea, algunas sin materiales ni medidas. Los clientes preguntan por WhatsApp lo que la ficha debería decir, y el equipo repite las mismas respuestas.",
      },
      {
        tipo: "subtitulo",
        texto: "La tarea",
      },
      {
        tipo: "parrafo",
        texto:
          "Escribir una ficha **consistente** para cada producto, a partir de datos reales: la ficha técnica del proveedor, las fotos y las medidas que ya tiene la tienda. La IA arma el borrador; una persona lo confirma.",
      },
      {
        tipo: "tabla",
        titulo: "La estructura de cada ficha",
        columnas: ["Parte", "De dónde sale"],
        filas: [
          ["Título corto", "Nombre del producto y característica principal"],
          ["Descripción (3 a 5 líneas)", "Ficha del proveedor, reescrita con el tono de la tienda"],
          ["Datos: material, medidas, cuidados", "Sólo los que figuran en la ficha del proveedor"],
          ["Preguntas frecuentes", "Las consultas que ya llegaron por WhatsApp"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "La regla que evita el problema más grave",
      },
      {
        tipo: "cita",
        texto: "La IA no completa lo que falta. Si el dato no está en la ficha, la ficha dice «consultanos».",
      },
      {
        tipo: "parrafo",
        texto:
          "Una descripción linda con un material inventado es peor que una descripción corta: genera devoluciones y reclamos. En la instrucción se escribe, con todas las letras, que no puede agregar materiales, medidas, talles ni cuidados que no estén en los datos.",
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Redacción de fichas (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Productos", "120", "120"],
          ["Minutos por ficha", "15", "5 (revisar y corregir)"],
          ["Horas en total", "30", "10"],
          ["Consultas por WhatsApp sobre datos básicos", "A medir", "A medir"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Serían unas **20 horas** menos en el armado inicial. Pero lo que realmente pesa en una tienda online es lo que pasa después: si las fichas dicen lo que el cliente quiere saber, bajan las consultas repetidas y, con suerte, las devoluciones por «no era lo que esperaba». Por eso conviene contar, antes de empezar, cuántas consultas de ese tipo llegan por semana.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se probaría",
      },
      {
        tipo: "lista",
        items: [
          "**Diez productos** de distintas categorías, no los más fáciles.",
          "**Una persona que no escribió las fichas originales** revisa cada dato contra el proveedor.",
          "**Se anota cada error:** material equivocado, medida inventada, tono distinto.",
          "**Si hay más de un error cada diez fichas**, se corrige la instrucción antes de seguir con los otros 110.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "La planilla de datos: el paso que se saltea",
      },
      {
        tipo: "parrafo",
        texto:
          "La IA escribe bien, pero sólo puede escribir lo que le das. Antes de pedir una sola ficha, armá una planilla con una fila por producto y columnas para cada dato que un comprador necesita: material, medidas, talles, colores, cuidados, para qué sirve, qué incluye. Las celdas vacías son la lista de lo que hay que averiguar, no algo que la IA tenga que completar.",
      },
      {
        tipo: "cita",
        texto:
          "Con los datos de esta fila de la planilla, escribí la ficha del producto: un título de hasta 60 caracteres con el nombre y el dato más buscado, una descripción de 3 a 5 líneas, una lista de datos (material, medidas, cuidados) y dos preguntas frecuentes. Usá sólo los datos de la fila. Si falta un dato importante para decidir la compra, decímelo al final y no lo inventes.",
      },
      {
        tipo: "subtitulo",
        texto: "Por qué las fichas importan más en 2026",
      },
      {
        tipo: "parrafo",
        texto:
          "Cada vez más compradores le preguntan a un asistente de IA antes de comprar, y los buscadores de las plataformas también usan IA. Lo vimos en [CyberMonday 2026: tus clientes le preguntan a la IA](/blog/cybermonday-2026-compradores-usan-ia) y en [Mercado Libre busca con IA](/blog/mercado-libre-busqueda-con-ia-publicaciones). Un asistente elige el producto cuya ficha puede leer y confiar: medidas claras, materiales concretos, condiciones escritas. Una ficha que dice «consultar» queda afuera. Con los agentes que ya pueden comprar, como [ChatGPT Wallet](/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda), esto pesa todavía más.",
      },
      {
        tipo: "subtitulo",
        texto: "Errores comunes",
      },
      {
        tipo: "lista",
        items: [
          "**Pedirle que «mejore» una ficha sin datos.** La IA va a agregar adjetivos y, a veces, datos que no existen.",
          "**Copiar la descripción del fabricante sin revisar.** Puede tener datos de otro mercado o de otra versión del producto.",
          "**Fichas distintas para el mismo producto en cada canal.** Conviene una ficha base y adaptarla por canal (web, Mercado Libre, Instagram).",
          "**No actualizar.** Cuando cambia un dato, se cambia en la planilla y se regenera la ficha.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo seguir después",
      },
      {
        tipo: "parrafo",
        texto:
          "Si las diez primeras fichas salen bien, se pasa al resto del catálogo en tandas de veinte o treinta, siempre con revisión. Después, las preguntas frecuentes de cada ficha se pueden usar para las [respuestas de WhatsApp](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes), y la planilla de datos se convierte en la fuente única del catálogo. Es la lógica del [Método INTEGRA](/programa-integra): ordenar los datos una vez y aprovecharlos en varias tareas.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo adaptar el ejemplo a tu tienda",
      },
      {
        tipo: "parrafo",
        texto:
          "Los supuestos son de una tienda de 120 productos, pero el método sirve igual para 40 o para 800. Lo que cambia es el orden: con pocos productos, se pueden revisar todas las fichas en dos semanas; con muchos, conviene empezar por los que más se visitan y más venden, y avanzar de a tandas de veinte. Lo que no cambia es la planilla de datos: sin medidas, materiales, compatibilidad y contenido de la caja en columnas, la IA no tiene de dónde sacar la información y va a rellenar con frases genéricas o, peor, con datos inventados.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo medir si las fichas nuevas venden más",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de cambiar una ficha, anotá sus visitas, sus consultas y sus ventas del último mes. Después de publicar la versión nueva, medí lo mismo durante un mes y comparalo con productos parecidos que todavía no cambiaste. Tres señales indican que la ficha mejoró: menos consultas repetidas sobre ese producto, más ventas sobre visitas y menos devoluciones por «no era lo que esperaba». Si después de un mes no cambió nada, revisá si la ficha nueva responde de verdad las preguntas que hacían los compradores.",
      },
      {
        tipo: "lista",
        items: [
          "**Menos consultas repetidas:** la ficha ya responde lo que antes se preguntaba.",
          "**Más ventas sobre visitas:** el comprador encuentra lo que necesita para decidir.",
          "**Menos devoluciones:** el comprador sabe exactamente qué recibe.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Este trabajo también prepara la tienda para los asistentes que buscan y compran por las personas: lo explicamos en [qué preparar en tu tienda para ChatGPT Wallet](/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda).",
      },
      {
        tipo: "parrafo",
        texto:
          "Un consejo para el día a día: cada vez que un comprador haga una pregunta que la ficha no responde, anotala en la misma planilla de datos, en una columna de «preguntas recibidas». Una vez por mes, revisá esa columna y sumá las respuestas a las fichas. Así las fichas mejoran solas con el tiempo, a partir de lo que de verdad preguntan los compradores, y la planilla se convierte en la fuente de información de la tienda para cualquier canal.",
      },
      {
        tipo: "parrafo",
        texto: "Es un trabajo de constancia, no de una sola vez.",
      },
      {
        tipo: "parrafo",
        texto: "Y cada mejora queda para siempre en la tienda.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y las fotos?** Las fotos siguen siendo del producto real. La IA puede ayudar a escribir textos alternativos para las imágenes o a sugerir qué fotos faltan, pero no conviene reemplazar fotos reales por imágenes generadas, porque el comprador espera ver lo que va a recibir. Si se usan herramientas de IA para editar fondos o luz, revisá que el producto no cambie de aspecto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para posicionar la tienda en buscadores?** Sí. Fichas completas, con títulos claros, medidas, materiales y preguntas frecuentes, ayudan tanto a Google como a los buscadores de las plataformas y a los asistentes de IA que recomiendan productos. Lo que más pesa es que la información sea completa, verdadera y consistente entre canales. Las fichas escritas con relleno o con datos inventados terminan generando devoluciones y reclamos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que la IA invente datos en las fichas?** Dándole sólo los datos reales del producto, en una planilla, y escribiendo en la instrucción que use sólo esos datos y que avise lo que falta en lugar de completarlo. Después, una persona revisa cada ficha comparando con la planilla. Durante la prueba, anotá cada error encontrado: si aparece más de uno cada diez fichas, se ajusta la instrucción antes de seguir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo lleva escribir fichas de producto con IA?** Con la planilla de datos lista, cada ficha lleva pocos minutos entre generarla y revisarla, contra mucho más escribiéndola desde cero. En el ejemplo del artículo, con supuestos, ciento veinte fichas se resuelven en una semana. El trabajo más largo suele ser juntar los datos que faltan, no escribir. Medí con los primeros diez productos para tener tu propio número.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene usar la misma ficha en la web y en Mercado Libre?** Conviene una ficha base con todos los datos y después adaptarla a cada canal: Mercado Libre tiene sus propios campos y límites de título, Instagram necesita textos más cortos y la web admite descripciones más largas. La IA es útil justamente para esa adaptación. Lo importante es que los datos sean los mismos en todos lados.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés ver cómo sería con tu catálogo real, lo trabajamos en el [Programa INTEGRA](/programa-integra). El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },
];
