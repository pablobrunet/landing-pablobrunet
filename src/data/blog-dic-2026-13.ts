/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 13)
   Stock, contratos y pliegos.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic13: Post[] = [
  /* =================================================================
     STOCK Y COMPRAS
     ================================================================= */
  {
    slug: "stock-y-compras-que-puede-anticipar-la-ia",
    titulo: "Stock y compras: qué puede anticipar la IA con tus ventas y qué no (2026)",
    tituloSeo: "IA para stock y compras en una PyME",
    categoria: "Decisiones",
    fecha: "2026-08-30",
    fechaLabel: "30 de agosto de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Con un historial de ventas ordenado, la IA puede mostrar qué se mueve más, qué quedó parado, qué se vende por temporada y cuándo conviene reponer. No puede adivinar una suba de precios, un faltante del proveedor ni un cambio brusco de la demanda. Para la mayoría de las PyMEs, el primer salto se logra con datos limpios y una planilla.",
    paraQuien: PARA + " Sirve para comercios, distribuidoras y fábricas que tienen plata inmovilizada en mercadería o se quedan sin lo que más venden.",
    claves: [
      "**Datos mínimos:** ventas por producto y fecha, stock actual y cuánto tarda cada proveedor.",
      "**Primer resultado útil:** separar lo que no puede faltar de lo que está inmovilizando plata.",
      "**El límite:** si hubo faltantes, las ventas pasadas muestran menos demanda de la real.",
      "**La decisión de compra** la toma una persona que sabe lo que se viene.",
    ],
    img: "/images/blog/stock-y-compras-que-puede-anticipar-la-ia.jpg",
    imgLabel: "/images/blog/stock-y-compras-que-puede-anticipar-la-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La IA puede ayudarte a decidir qué comprar y cuándo, a partir de lo que ya vendiste: detecta patrones, calcula cuántos días te dura cada producto y avisa qué está por faltar. No ve el futuro. Si los datos están incompletos o el mercado cambia de golpe, la estimación falla, y por eso la compra la sigue decidiendo una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "El problema de stock tiene dos caras que suelen convivir en la misma empresa: falta lo que más se vende y sobra lo que nadie pide. La primera cuesta ventas y clientes; la segunda, plata quieta en un estante que además se deteriora o queda vieja.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué datos hacen falta?",
      },
      {
        tipo: "lista",
        items: [
          "**Ventas por producto y por fecha,** idealmente de los últimos doce a veinticuatro meses para ver la temporada.",
          "**Stock actual,** contado de verdad y no sólo según el sistema.",
          "**Plazo de entrega de cada proveedor,** el real, no el prometido.",
          "**Cantidad mínima de compra** y presentación: caja, bulto, pallet.",
          "**Fechas en que hubo faltantes** o promociones que distorsionaron las ventas.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si no tenés todo, empezá con lo que hay y anotá lo que falta desde hoy. Lo que sí conviene resolver antes es que cada producto tenga un único código. Si el mismo artículo figura con tres nombres, cualquier análisis lo contará como tres.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué puede decirte la IA con esos datos?",
      },
      {
        tipo: "tabla",
        titulo: "Preguntas que se pueden responder",
        columnas: ["Pregunta", "Qué datos usa", "Para qué sirve"],
        filas: [
          ["¿Qué productos explican la mayor parte de la venta?", "Ventas por producto", "Cuidar que no falten"],
          ["¿Qué no se vende hace seis meses?", "Ventas y stock", "Liquidar o dejar de comprar"],
          ["¿Cuántos días me dura lo que tengo?", "Stock y venta promedio", "Saber qué pedir esta semana"],
          ["¿Qué sube en ciertos meses?", "Dos años de ventas", "Comprar antes de la temporada"],
          ["¿Qué proveedor me obliga a tener más stock?", "Plazos de entrega", "Negociar o buscar otro"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo calcular cuándo pedir?",
      },
      {
        tipo: "parrafo",
        texto:
          "La cuenta de base es simple y no necesita inteligencia artificial: cuánto vendés por día, multiplicado por los días que tarda el proveedor, más un colchón por las dudas. Cuando el stock llega a ese número, hay que pedir.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un ejemplo con números inventados: vendés en promedio 4 unidades por día, el proveedor tarda 10 días y querés un colchón de 5 días. El punto de pedido es 4 × 15 = 60 unidades. Con la IA podés hacer esa cuenta para cientos de productos a la vez, pedirle que arme las fórmulas en tu planilla y que marque los que ya están por debajo. Cómo pedirlo está en [IA con Excel y Google Sheets](/blog/ia-con-excel-y-google-sheets-sin-saber-formulas).",
      },
      {
        tipo: "cita",
        texto:
          "«Con esta planilla de ventas y stock, calculá la venta promedio diaria de los últimos 90 días por producto, los días que me dura el stock y marcá los que se agotan antes de que llegue una reposición. Mostrame las fórmulas».",
      },
      {
        tipo: "subtitulo",
        texto: "¿Dónde se equivoca?",
      },
      {
        tipo: "lista",
        items: [
          "**Faltantes pasados:** si no hubo stock en marzo, figura que en marzo no se vendió. No es que no hubiera demanda.",
          "**Ventas excepcionales:** una compra enorme de un solo cliente infla el promedio.",
          "**Productos nuevos:** sin historial, cualquier estimación es una suposición.",
          "**Cambios de precio:** una suba fuerte o una promoción alteran el ritmo.",
          "**Temporadas con un solo año de datos:** no alcanza para separar la temporada de la casualidad.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Pedile que te señale estos casos en lugar de promediarlos sin avisar. Y contale lo que sabe tu gente: un cliente grande que deja de comprar, una obra que arranca, un producto que el fabricante discontinúa. Nada de eso está en la planilla.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Planilla, sistema de gestión o herramienta de pronóstico?",
      },
      {
        tipo: "parrafo",
        texto:
          "Con pocos cientos de productos y compras semanales, una planilla bien armada resuelve mucho. Antes de contratar algo, revisá si tu sistema de gestión ya tiene punto de pedido o alertas de stock mínimo: es común que existan sin configurar. Una herramienta especializada tiene sentido cuando hay muchos productos, varios depósitos o mercadería que vence, y siempre después de tener datos confiables.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo empezar sin complicarse?",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Elegí veinte productos:** los que más venden o los que más dolores de cabeza dan. **2. Contalos** y corregí el stock del sistema. **3. Calculá** el punto de pedido de cada uno. **4. Revisalos una vez por semana,** el mismo día, y anotá cada faltante. **5. A los dos meses,** compará faltantes y plata inmovilizada contra el punto de partida, y recién ahí sumá más productos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esa revisión semanal es la que sostiene el resultado. Sin ella, la planilla queda vieja en un mes. Si necesitás un formato, está en [sesenta minutos por semana](/blog/reunion-semanal-de-adopcion-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué hacer con lo que ya quedó parado?",
      },
      {
        tipo: "parrafo",
        texto:
          "El análisis suele mostrar mercadería que no se mueve hace meses. Antes de rematarla, separala en grupos: la que se vende en otra época del año, la que se pide poco pero un buen cliente necesita, la que se puede combinar con un producto que sí rota y la que ya no tiene salida. Sólo la última justifica una liquidación. La IA puede armar esa primera clasificación con las fechas de venta, pero quien atiende el mostrador sabe cuál tiene un motivo para estar ahí. Y dejá escrito qué no se vuelve a comprar, para que no aparezca otra vez en el próximo pedido.",
      },
      {
        tipo: "subtitulo",
        texto: "Separar los productos en tres grupos"
      },
      {
        tipo: "parrafo",
        texto: "No todos los productos merecen la misma atención. Antes de calcular puntos de pedido para todo, pedile a la IA que ordene los artículos por lo que aportan a la venta o al margen y que los divida en tres grupos. Es una técnica clásica de gestión de inventario que se puede hacer con una planilla."
      },
      {
        tipo: "tabla",
        titulo: "Cuánto control pide cada grupo",
        columnas: [
          "Grupo",
          "Qué incluye",
          "Cómo se controla"
        ],
        filas: [
          [
            "Los que no pueden faltar",
            "Pocos productos que explican buena parte de la venta",
            "Revisión semanal y colchón más amplio"
          ],
          [
            "Los intermedios",
            "Venta pareja, menor peso",
            "Revisión quincenal con punto de pedido"
          ],
          [
            "La cola larga",
            "Muchos productos que salen poco",
            "Comprar a pedido o en cantidades mínimas"
          ]
        ]
      },
      {
        tipo: "parrafo",
        texto: "Revisá el resultado con quien vende. Puede haber un producto que figura al final de la lista y que, si falta, hace que un cliente importante compre todo en otro lado. Ese sube de grupo aunque los números no lo digan, y conviene dejar anotado el motivo para que no vuelva a bajar en el próximo análisis."
      },
      {
        tipo: "subtitulo",
        texto: "Un control antes de confirmar el pedido"
      },
      {
        tipo: "parrafo",
        texto: "Antes de enviar una orden sugerida, hacé tres preguntas: ¿hay algo que sabemos y la planilla no, como una obra, una promoción o un aumento anunciado? ¿Alcanza la plata y el espacio para recibirlo? ¿Alguna cantidad se aleja mucho de lo que se compró antes? Esa última suele revelar un código cargado dos veces o una venta excepcional que infló el promedio."
      },
      {
        tipo: "subtitulo",
        texto:
          "Quién hace qué",
      },
      {
        tipo: "parrafo",
        texto:
          "El método funciona cuando cada paso tiene un nombre. Una persona del depósito cuenta los productos elegidos, quien administra actualiza ventas y stock, y quien compra revisa el pedido sugerido y lo aprueba. En una empresa chica puede ser la misma persona en dos roles, pero conviene escribirlo igual y definir quién lo hace si falta.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede predecir cuánto voy a vender?** Puede estimarlo a partir del historial, con más acierto en productos que se venden seguido y de forma pareja. En productos nuevos, de venta esporádica o afectados por cambios de precio, la estimación es débil. Conviene tomarla como un punto de partida y ajustarla con lo que el equipo sabe de clientes y temporada.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántos meses de datos necesito?** Con tres a seis meses ordenados ya se puede calcular la venta promedio y detectar lo que no se mueve. Para reconocer temporadas hace falta al menos un año completo, y dos es mucho mejor. Si tenés menos, empezá igual con las decisiones de corto plazo y guardá los datos con cuidado desde ahora.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago si el stock del sistema no coincide con el real?** Corregirlo antes de analizar, al menos en los productos principales. Contá, ajustá y buscá de dónde sale la diferencia: remitos sin cargar, ventas sin registrar, roturas o devoluciones. Un conteo corto y frecuente de unos pocos productos mantiene la información confiable sin frenar el depósito una vez al año. Anotá quién cuenta y qué día.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito comprar un software especial?** No para empezar. Una planilla con ventas, stock y plazos permite calcular el punto de pedido y ver lo inmovilizado. Conviene revisar primero las funciones del sistema de gestión que ya usás. Un software de pronóstico se justifica cuando el volumen, la cantidad de depósitos o los vencimientos hacen inviable el control a mano.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puede la IA hacer los pedidos sola?** Técnicamente se puede automatizar el armado de la orden, pero conviene que una persona la apruebe, porque compromete plata y puede haber información que el sistema no tiene. Una buena forma intermedia es que prepare cada semana un pedido sugerido, con el motivo de cada línea, para revisar y confirmar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué resultado puedo esperar?** Depende de cómo estés hoy. Lo razonable es medir dos cosas antes de empezar, cuántas veces por semana falta un producto importante y cuánta plata hay en mercadería sin movimiento, y volver a medirlas a los tres meses. Si mejoran, el método sirve; si no, hay que revisar los datos o los plazos.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Google — Colabora con Gemini en Hojas de cálculo",
            url: "https://support.google.com/docs/answer/14356410?hl=es-419",
          },
        ],
      },
    ],
  },

  /* =================================================================
     CONTRATOS Y PLIEGOS
     ================================================================= */
  {
    slug: "revisar-contratos-y-pliegos-con-ia-plazos-y-multas",
    titulo: "Contratos y pliegos largos: cómo encontrar plazos, multas y requisitos con IA (2026)",
    tituloSeo: "Revisar contratos y pliegos con IA",
    categoria: "Método",
    fecha: "2026-08-29",
    fechaLabel: "29 de agosto de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA puede recorrer un contrato o un pliego de muchas páginas y devolverte los plazos, las multas, las obligaciones y los requisitos, con la frase donde figura cada uno. Sirve para no pasar nada por alto y para llegar al abogado con las preguntas armadas. No reemplaza su revisión ni la lectura de las cláusulas que comprometen plata.",
    paraQuien: PARA + " Sirve para quien firma contratos con clientes o proveedores, o se presenta a compras y licitaciones.",
    claves: [
      "**Pedí siempre la cita:** cada dato con la cláusula y la página donde aparece.",
      "**Buscá cinco cosas:** plazos, plata, penalidades, cómo se sale y qué documentos exigen.",
      "**Cuidado con los anexos:** si no se los pasaste, la IA no sabe que existen.",
      "**El abogado sigue:** la IA ordena y marca; no asesora.",
    ],
    img: "/images/blog/revisar-contratos-y-pliegos-con-ia-plazos-y-multas.jpg",
    imgLabel: "/images/blog/revisar-contratos-y-pliegos-con-ia-plazos-y-multas.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Para revisar un contrato o un pliego con IA, subís el documento completo con sus anexos y pedís un listado de plazos, pagos, multas, obligaciones y requisitos, citando la cláusula de cada punto. Después abrís el original en cada cita y lo comprobás. Así llegás a la firma, o a tu abogado, sabiendo dónde están los riesgos.",
      },
      {
        tipo: "parrafo",
        texto:
          "En una PyME muchos documentos se firman con una lectura rápida: el contrato de un cliente grande, las condiciones de un proveedor, el alquiler, el pliego de una compra. No es descuido. Son cuarenta páginas y hay que atender el negocio. El costo aparece meses después, cuando se descubre una renovación automática o una multa por día de atraso.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué hay que buscar en un contrato?",
      },
      {
        tipo: "tabla",
        titulo: "Lo que conviene pedir que identifique",
        columnas: ["Tema", "Preguntas concretas"],
        filas: [
          ["Plazos", "¿Cuándo empieza y termina? ¿Se renueva solo? ¿Con cuánta anticipación hay que avisar?"],
          ["Precio y pago", "¿Cómo se actualiza? ¿Cuándo se paga? ¿Qué pasa si hay atraso?"],
          ["Multas y penalidades", "¿Por qué motivos? ¿Cuánto? ¿Tienen tope?"],
          ["Salida", "¿Quién puede cortar el contrato, cómo y a qué costo?"],
          ["Obligaciones", "¿Qué tenemos que entregar, informar o mantener?"],
          ["Responsabilidad", "¿De qué respondemos y hasta qué monto? ¿Piden seguros o garantías?"],
          ["Datos y propiedad", "¿De quién es lo que se produce? ¿Qué es confidencial?"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo pedirlo para que no invente?",
      },
      {
        tipo: "parrafo",
        texto:
          "La [documentación de Anthropic](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) recomienda que, con textos largos, se le pida primero extraer las frases textuales y recién después analizarlas, y permitirle decir que no encuentra algo. En la práctica:",
      },
      {
        tipo: "cita",
        texto:
          "«Primero copiá textualmente cada cláusula que mencione plazos, pagos, multas o rescisión, con su número. Después resumí cada una en lenguaje común desde el punto de vista del proveedor, que somos nosotros. Si un tema no está en el documento, decí que no está».",
      },
      {
        tipo: "parrafo",
        texto:
          "Aclarar de qué lado estás cambia el análisis: una cláusula de rescisión sin aviso es buena para quien la puede usar y un riesgo para quien la sufre.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Y en un pliego de compra o licitación?",
      },
      {
        tipo: "parrafo",
        texto:
          "En un pliego, perder por un papel que faltó es frustrante y evitable. Pedí una lista de control para marcar, y completala antes de empezar a cotizar:",
      },
      {
        tipo: "lista",
        items: [
          "**Fechas límite:** consultas, visitas obligatorias, presentación y apertura.",
          "**Documentos exigidos,** con su antigüedad máxima y si deben estar certificados.",
          "**Requisitos que excluyen:** antecedentes, facturación mínima, inscripciones, certificaciones.",
          "**Garantías:** de oferta y de cumplimiento, montos y formas admitidas.",
          "**Forma de presentación:** formato, firmas, copias, plataforma.",
          "**Criterios de evaluación:** qué pesa, además del precio.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con los requisitos que excluyen a la vista, podés decidir en el primer día si vale la pena presentarse. Eso solo ya ahorra jornadas de trabajo en propuestas que no tenían chance.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo comprobar que no se le escapó nada?",
      },
      {
        tipo: "parrafo",
        texto:
          "**Verificá cada cita** buscándola en el original. **Contá las cláusulas:** si el contrato llega hasta la 28 y el análisis se detiene en la 19, algo quedó afuera, quizás porque el archivo es largo o un tramo es una imagen escaneada de mala calidad. **Pedí una segunda pasada** con una pregunta distinta, por ejemplo: «¿Qué cosas de este texto podrían costarnos plata que no estén en la lista?». **Y leé vos** las cláusulas de precio, penalidades y salida, completas.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cuidado hay que tener con la confidencialidad?",
      },
      {
        tipo: "parrafo",
        texto:
          "Un contrato puede obligarte a no divulgar su contenido, y subirlo a una herramienta puede entrar en conflicto con esa obligación. Revisá la cláusula de confidencialidad antes, usá cuentas de empresa cuyas condiciones sobre datos hayas leído y, si hace falta, reemplazá nombres y montos sensibles. Ver [si es seguro subir datos de tu empresa](/blog/es-seguro-subir-datos-empresa-chatgpt).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué parte sigue siendo del abogado?",
      },
      {
        tipo: "parrafo",
        texto:
          "La IA puede decirte qué dice un texto y señalar cláusulas que suelen traer problemas. No conoce los antecedentes de tu relación con la otra parte, puede equivocarse sobre la ley aplicable y no responde por su opinión. Para lo que compromete plata importante, patrimonio o continuidad del negocio, la revisión profesional no se reemplaza. Lo que cambia es que llegás con un resumen y preguntas precisas, y la consulta rinde más.",
      },
      {
        tipo: "subtitulo",
        texto: "No te quedes en la firma",
      },
      {
        tipo: "parrafo",
        texto:
          "Con el listado de plazos, armá avisos en el calendario: fecha para avisar que no se renueva, vencimiento de garantías, actualización de precios, entregas comprometidas. Poné cada aviso con anticipación y a nombre de una persona. Un contrato bien leído y después olvidado en una carpeta cuesta casi lo mismo que uno mal leído.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: el contrato de un cliente grande"
      },
      {
        tipo: "parrafo",
        texto: "Supongamos que una PyME recibe un contrato para proveer un servicio durante un año. En la lectura rápida se ve el precio y la fecha de inicio. El análisis con citas muestra además tres cosas, en este ejemplo inventado: se renueva solo si nadie avisa 90 días antes, el precio se actualiza una vez al año y hay una multa por cada día de atraso sin un tope definido."
      },
      {
        tipo: "parrafo",
        texto: "Ninguna de las tres obliga a rechazar el contrato. Las tres se pueden negociar antes de firmar: un aviso más corto, una actualización más frecuente y un máximo para la multa. Después de firmar, el margen para pedirlo es mucho menor. Ese es el valor de leer a tiempo."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo presentarle el resultado a quien decide"
      },
      {
        tipo: "parrafo",
        texto: "Un listado de cuarenta puntos tampoco se lee. Pedile que lo ordene en tres columnas: lo que hay que negociar, lo que hay que cumplir y agendar, y lo que es estándar y no preocupa. Revisá esa clasificación, porque es la parte donde más pesa el criterio: una exigencia de seguro puede ser un trámite para una empresa y un costo importante para otra."
      },
      {
        tipo: "lista",
        items: [
          "**Para negociar:** cláusula, cita, qué riesgo trae y qué alternativa proponemos.",
          "**Para cumplir:** obligación, fecha o frecuencia y nombre de la persona responsable.",
          "**Para consultar:** las dudas que van al abogado o al contador, numeradas."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Armá tu propia lista de alertas"
      },
      {
        tipo: "parrafo",
        texto: "Después de revisar varios documentos vas a notar que ciertos problemas se repiten en tu rubro: plazos de pago largos, penalidades por entregas parciales, exigencia de exclusividad. Anotalos en una lista propia y pedile a la IA que la recorra en cada contrato nuevo. Es la experiencia de la empresa puesta por escrito, y le sirve a quien tenga que revisar cuando vos no estés."
      },
      {
        tipo: "parrafo",
        texto: "Guardá además la versión firmada, la fecha y el resumen en un mismo lugar. Cuando surja una discusión meses después, vas a poder responder en minutos qué se acordó y en qué cláusula figura, en lugar de buscar el archivo en los correos de tres personas distintas."
      },
      {
        tipo: "subtitulo",
        texto:
          "Cuándo no alcanza con este método",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay documentos en los que conviene ir directo al profesional: los que comprometen un inmueble o garantías personales de los socios, los de sociedad, los que ceden marcas o desarrollos propios y los que ya vienen de un conflicto. También cuando el texto está en otro idioma o se rige por la ley de otro país. La IA puede ayudar a entenderlos, pero el riesgo de interpretar mal es demasiado alto para decidir sólo con ese resumen.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede reemplazar a un abogado para revisar un contrato?** No. Puede ordenar el contenido, explicar cláusulas en lenguaje común y marcar puntos para mirar, pero puede equivocarse, no conoce tu situación completa y no asume ninguna responsabilidad. Usala para entender y preparar las preguntas, y consultá a un profesional cuando el compromiso sea relevante para la empresa. Cuanto más plata o riesgo, antes conviene hacerlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puede leer un contrato escaneado?** En general sí, si el escaneo es legible. Las fotos torcidas, los sellos sobre el texto y las copias de copias provocan errores o saltos. Conviene pedirle que avise qué partes no pudo interpretar y comparar la cantidad de cláusulas del análisis con la del original para detectar tramos que hayan quedado afuera.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo sé que no inventó una cláusula?** Pidiendo la cita textual con el número de cláusula y buscándola en el documento. Si la frase no aparece tal cual, ese punto no vale. También ayuda indicarle que diga que un tema no está cuando no lo encuentra, en lugar de completarlo con lo que suelen decir contratos parecidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para comparar dos versiones de un contrato?** Sí, es una de las tareas más útiles: pedile que liste lo que cambió entre la versión anterior y la nueva, citando ambos textos, y que indique a quién favorece cada cambio. Para estar seguro, usá además la comparación de documentos de tu procesador de texto, que marca cada diferencia exacta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Me puede ayudar a negociar cambios?** Puede proponer redacciones alternativas, por ejemplo un tope para una multa o un aviso previo para la rescisión, y preparar los argumentos. Antes de enviarlas conviene que las revise tu abogado, porque una frase mal construida puede abrir un problema distinto del que querías resolver. También sirve para ordenar qué puntos son importantes y cuáles se pueden ceder en la conversación.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago si el pliego tiene muchos anexos?** Subí todos y pedí primero un índice de qué contiene cada uno. Los requisitos suelen estar repartidos y a veces se contradicen entre el cuerpo principal y las especificaciones. Pedile que señale esas diferencias y hacé la consulta formal al organismo o cliente dentro del plazo previsto. Guardá la respuesta junto con la propuesta.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Anthropic — Reduce hallucinations (documentación)",
            url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
          },
        ],
      },
    ],
  },
];
