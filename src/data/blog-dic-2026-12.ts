/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 12)
   Publicaciones y compras.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic12: Post[] = [
  /* =================================================================
     UN MES DE PUBLICACIONES
     ================================================================= */
  {
    slug: "un-mes-de-publicaciones-con-ia-sin-sonar-a-robot",
    titulo: "Un mes de publicaciones en una mañana con IA, sin que suene a robot (guía para PyMEs, 2026)",
    tituloSeo: "Publicaciones con IA sin sonar a robot",
    categoria: "Ventas",
    fecha: "2026-12-06",
    fechaLabel: "6 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA puede ayudarte a preparar un mes de publicaciones en una mañana si le das material propio: preguntas reales de clientes, fotos tuyas, trabajos hechos y tu manera de hablar. Si sólo le pedís «ideas para redes», vas a recibir lo mismo que reciben tus competidores. El método es juntar material, planificar, redactar y revisar.",
    paraQuien: PARA + " Sirve para quien tiene las redes abandonadas porque no encuentra tiempo ni sabe qué publicar.",
    claves: [
      "**La materia prima es tuya:** consultas de clientes, trabajos terminados, errores comunes que ves en tu rubro.",
      "**Antes de pedir textos:** escribir en media página cómo habla tu empresa y qué no diría nunca.",
      "**La mañana se reparte:** juntar material, elegir temas, redactar y revisar.",
      "**Lo que se mide:** consultas y ventas que llegan, no sólo los me gusta.",
    ],
    img: "/images/blog/un-mes-de-publicaciones-con-ia-sin-sonar-a-robot.jpg",
    imgLabel: "/images/blog/un-mes-de-publicaciones-con-ia-sin-sonar-a-robot.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Podés dejar preparado un mes de publicaciones en una mañana si la IA trabaja con tu material y no con ideas genéricas. Juntás preguntas de clientes, fotos y trabajos recientes, definís el tono, armás un calendario de doce publicaciones y revisás cada texto antes de programarlo. La IA redacta; lo que hace que se note que sos vos lo ponés vos.",
      },
      {
        tipo: "parrafo",
        texto:
          "En muchas PyMEs las redes siguen un ciclo conocido: un arranque con ganas, dos semanas de publicaciones, un mes de silencio y una foto de Feliz Día. No es falta de interés. Es que cada publicación obliga a pensar desde cero, y eso compite con atender, vender y producir.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Por qué los textos de IA suenan todos iguales?",
      },
      {
        tipo: "parrafo",
        texto:
          "Porque se les pide algo general. Si escribís «dame una publicación para una ferretería», el resultado es el promedio de lo que se escribió sobre ferreterías: signos de exclamación, tres emojis y la promesa de calidad y compromiso. No hay nada que sólo tu negocio podría decir.",
      },
      {
        tipo: "parrafo",
        texto:
          "Google lo plantea para su buscador y sirve como criterio para cualquier canal: lo que importa no es si el texto se escribió con IA, sino [si es útil y aporta algo propio](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content). Publicar en cantidad textos vacíos no ayuda a que te elijan.",
      },
      {
        tipo: "subtitulo",
        texto: "Primera hora: juntar el material",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de abrir cualquier herramienta, juntá lo que sólo tu empresa tiene. Pedí ayuda a quienes atienden: ellos saben qué se pregunta todos los días.",
      },
      {
        tipo: "lista",
        items: [
          "**Diez preguntas reales** que te hacen los clientes, tal como las dicen.",
          "**Cinco trabajos o entregas recientes,** con foto propia y permiso para mostrarlos.",
          "**Tres errores** que los clientes cometen al comprar o usar tu producto.",
          "**Una cosa que hacés distinto** y que se puede mostrar, no sólo decir.",
          "**Fechas que afectan a tu rubro** en el mes: temporada, cierres, feriados, entregas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo enseñarle a la IA a hablar como tu empresa?",
      },
      {
        tipo: "parrafo",
        texto:
          "Escribí media página y guardala para usarla siempre. Con tres o cuatro ejemplos de mensajes que ya mandaste y que te gustan, el resultado cambia mucho más que con cualquier adjetivo.",
      },
      {
        tipo: "lista",
        items: [
          "**A quién le hablás:** «contratistas que compran para obra y no tienen tiempo».",
          "**Cómo tratás:** de vos o de usted, formal o cercano.",
          "**Palabras que sí usás** y que tu cliente reconoce.",
          "**Palabras que no:** «soluciones integrales», «líderes», «imperdible».",
          "**Qué no se promete nunca:** plazos o precios que no estén confirmados.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu herramienta lo permite, guardá esas indicaciones en un proyecto o una instrucción fija, para no repetirlas. En [la plantilla de siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia) está la estructura.",
      },
      {
        tipo: "subtitulo",
        texto: "Segunda hora: el calendario de doce publicaciones",
      },
      {
        tipo: "parrafo",
        texto:
          "Tres por semana es un ritmo que una PyME puede sostener. Pedile a la IA que arme un calendario usando sólo tu material, repartido en cuatro tipos.",
      },
      {
        tipo: "tabla",
        titulo: "Un mes repartido en cuatro tipos de publicación",
        columnas: ["Tipo", "Cantidad", "Ejemplo", "Para qué sirve"],
        filas: [
          ["Respuesta a una pregunta", "4", "«¿Qué medida necesito para un portón corredizo?»", "Que te encuentren y confíen"],
          ["Trabajo mostrado", "4", "Antes y después de una entrega, con foto propia", "Probar que lo hacés"],
          ["Error para evitar", "2", "«Por qué se oxida a los seis meses»", "Ahorrarle plata al cliente"],
          ["Oferta o aviso concreto", "2", "Horarios de fin de año y fecha límite de pedidos", "Mover una compra"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Tercera hora: redactar",
      },
      {
        tipo: "parrafo",
        texto:
          "Pedí las publicaciones de a tres, no las doce juntas, para poder corregir el rumbo. Un pedido que funciona: «Con la pregunta y la respuesta que te paso, escribí una publicación de menos de ochenta palabras. Empezá por la pregunta. Sin emojis ni signos de exclamación. No agregues datos que no te di».",
      },
      {
        tipo: "parrafo",
        texto:
          "Para las imágenes, la foto propia suele rendir más que una generada: muestra tu local, tu gente y tu producto de verdad. Si usás imágenes con IA, revisá antes [qué conviene mirar al publicar](/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva), y no muestres como real algo que no lo es.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuarta hora: revisar y programar",
      },
      {
        tipo: "lista",
        items: [
          "**Leé en voz alta.** Si no lo dirías frente a un cliente, cambialo.",
          "**Verificá precios, medidas, fechas y condiciones.**",
          "**Quitá lo que podría decir cualquiera.** Si al borrar el nombre de tu empresa sirve para otra, falta algo tuyo.",
          "**Pedí permiso** antes de mostrar a un cliente, su obra o su marca.",
          "**Programá** las publicaciones y dejá anotado quién responde los comentarios y mensajes.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Ese último punto es el que más se olvida. Publicar y contestar tres días tarde es peor que no publicar. Definí un responsable y un horario, y preparate para las consultas con la [guía de atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo saber si las publicaciones sirven?",
      },
      {
        tipo: "parrafo",
        texto:
          "Los me gusta dicen poco. Anotá cuántas consultas llegan por semana, de dónde vienen y cuántas terminan en venta. Preguntarle a cada cliente nuevo «¿cómo nos conociste?» y registrarlo cuesta diez segundos. A los dos meses vas a ver qué tipo de publicación trae gente y vas a poder repetirlo. Si te interesa además aparecer cuando buscan tu producto, mirá [cómo escribir publicaciones que se encuentren en Mercado Libre](/blog/mercado-libre-busqueda-con-ia-publicaciones).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué hacer el mes siguiente?",
      },
      {
        tipo: "parrafo",
        texto:
          "El segundo mes cuesta bastante menos, porque ya tenés el tono escrito y un modelo de calendario. Antes de planificar, mirá qué publicación generó más consultas y hacé dos variantes de esa. Sumá las preguntas nuevas que hayan aparecido en los mensajes y sacá el tipo que no movió nada. Así el calendario se va pareciendo cada vez más a lo que tus clientes quieren saber, y menos a lo que se supone que hay que publicar. Conviene dejar un cuaderno o una nota compartida donde cualquiera del equipo anote una pregunta o saque una foto cuando algo vale la pena: ese es el material del mes que viene.",
      },
      {
        tipo: "subtitulo",
        texto: "Antes y después: el mismo tema, dos textos"
      },
      {
        tipo: "parrafo",
        texto: "Supongamos un corralón que quiere hablar de cemento en época de lluvias. Estos dos textos son ejemplos inventados para ver la diferencia."
      },
      {
        tipo: "tabla",
        titulo: "Un texto genérico y uno con material propio",
        columnas: [
          "Versión",
          "Texto",
          "Qué le falta o qué tiene"
        ],
        filas: [
          [
            "Genérico",
            "«¡Llegó la temporada de lluvias! Confiá en nosotros para proteger tus materiales. ¡Calidad garantizada!»",
            "No dice nada útil y sirve para cualquier negocio"
          ],
          [
            "Con material propio",
            "«¿Te sobraron bolsas de cemento y se viene agua? Guardalas sobre un pallet, separadas de la pared y tapadas. Si ya están duras en las puntas, consultanos antes de usarlas en una losa»",
            "Responde una pregunta real y da un motivo para escribir"
          ]
        ]
      },
      {
        tipo: "parrafo",
        texto: "El segundo texto sale de una conversación de mostrador, no de una lista de ideas. La IA puede ayudar a acortarlo y a darle forma, pero el contenido lo tenía la persona que atiende. Por eso la primera hora del método es la que más pesa: si se saltea, las otras tres producen relleno."
      },
      {
        tipo: "subtitulo",
        texto: "Los errores que hacen que se abandone"
      },
      {
        tipo: "lista",
        items: [
          "**Querer estar en todas las redes.** Elegí la que usan tus clientes y sostenela.",
          "**Publicar sin revisar** para ahorrar diez minutos: un precio viejo cuesta más que ese tiempo.",
          "**Copiar el calendario de otro rubro,** lleno de efemérides que no le importan a quien te compra.",
          "**No guardar lo que funcionó,** y volver a empezar de cero cada mes."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Se nota cuando una publicación la escribió la IA?** Se nota cuando es genérica: frases que valen para cualquier negocio, entusiasmo exagerado y nada concreto. Cuando parte de preguntas reales, fotos propias y tu forma de hablar, y alguien la revisa y recorta, el lector ve información útil. Lo que importa es que diga algo que sólo tu empresa podría decir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas veces por semana conviene publicar?** La cantidad que puedas sostener durante varios meses y responder bien. Tres publicaciones semanales es un punto de partida razonable para una PyME sin área de marketing. Es preferible dos buenas, con respuesta rápida a las consultas, que una por día durante dos semanas y después silencio. El ritmo se puede aumentar cuando el proceso ya sale sin esfuerzo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué publico si mi rubro es aburrido?** Ningún rubro es aburrido para quien tiene que comprar y no sabe qué elegir. Respondé las preguntas que te hacen, mostrá cómo se hace un trabajo, explicá errores que cuestan plata y avisá fechas que importan. Un cliente que aprende algo útil de vos tiene un motivo para preguntarte antes que a otro.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar imágenes generadas con IA?** Podés usarlas para ilustrar una idea, revisando las condiciones de la herramienta y las reglas de cada red, que pueden pedir que se aclare. No conviene usarlas para mostrar productos, locales, personas o trabajos que no existen: el cliente lo descubre al comprar. Para vender, la foto propia, aunque sea simple, genera más confianza.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién tiene que hacer esto en una empresa chica?** Una persona que conozca a los clientes, no necesariamente quien más sabe de redes. Puede dedicar una mañana al mes a preparar y unos minutos por día a responder. Conviene que otra revise precios y fechas, y que quienes atienden anoten durante el mes las preguntas que escuchan. Conviene que haya además un reemplazo para las vacaciones.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve la IA para responder comentarios?** Sirve para preparar borradores de respuestas frecuentes y para ordenar los mensajes que llegan. Los reclamos, las quejas públicas y las consultas con precio o plazo conviene que los responda una persona, con el contexto del cliente. Una respuesta automática fuera de lugar se ve y se comparte con facilidad.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Google — Orientación sobre contenido generado con IA en la Búsqueda",
            url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content",
          },
        ],
      },
    ],
  },

  /* =================================================================
     COMPARAR PRESUPUESTOS DE PROVEEDORES
     ================================================================= */
  {
    slug: "comparar-presupuestos-de-proveedores-con-ia",
    titulo: "Cómo comparar presupuestos de proveedores con IA y decidir mejor la compra (2026)",
    tituloSeo: "Comparar presupuestos de proveedores con IA",
    categoria: "Método",
    fecha: "2026-08-31",
    fechaLabel: "31 de agosto de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA puede tomar presupuestos escritos de formas distintas y ponerlos en un mismo cuadro: precio por unidad, plazo, forma de pago, flete, impuestos y validez. Eso permite comparar de verdad. La decisión sigue siendo tuya, porque la calidad del proveedor, el cumplimiento anterior y la urgencia no figuran en el papel.",
    paraQuien: PARA + " Sirve para quien compra insumos, mercadería o servicios y recibe cotizaciones por correo, PDF y WhatsApp.",
    claves: [
      "**Primero, la misma vara:** igual unidad, moneda, impuestos incluidos o no, y flete.",
      "**Lo que la IA hace bien:** ordenar, convertir unidades y señalar lo que un proveedor no aclaró.",
      "**Lo que no sabe:** quién cumple, quién responde cuando algo falla y cuánto urge.",
      "**El control:** verificar precios y totales contra cada presupuesto original.",
    ],
    img: "/images/blog/comparar-presupuestos-de-proveedores-con-ia.jpg",
    imgLabel: "/images/blog/comparar-presupuestos-de-proveedores-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Para comparar presupuestos con IA, le pasás las cotizaciones de cada proveedor y le pedís un cuadro con las mismas columnas para todos, marcando lo que falta en cada una. En minutos ves diferencias que a simple vista se escapan. Después verificás los números contra los originales y decidís con lo que sabés de cada proveedor.",
      },
      {
        tipo: "parrafo",
        texto:
          "El problema no es conseguir presupuestos, es que llegan en idiomas distintos. Uno cotiza por caja y otro por unidad; uno incluye IVA y otro no; uno promete entrega «a convenir» y otro cobra el flete aparte. El que parece más barato en el primer vistazo muchas veces no lo es cuando se suma todo.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué columnas tiene que tener la comparación?",
      },
      {
        tipo: "tabla",
        titulo: "Cuadro base para comparar cotizaciones",
        columnas: ["Dato", "Por qué importa"],
        filas: [
          ["Precio por unidad de medida", "Permite comparar cajas, bultos y kilos"],
          ["Impuestos incluidos o aparte", "Es la diferencia que más confunde"],
          ["Moneda y tipo de cambio", "Un precio en dólares puede variar al pagar"],
          ["Flete y descarga", "Puede dar vuelta el orden de las ofertas"],
          ["Cantidad mínima", "Un buen precio que obliga a inmovilizar plata no siempre conviene"],
          ["Plazo de entrega", "Define si llega a tiempo"],
          ["Forma y plazo de pago", "Pagar a 30 días no vale lo mismo que adelantado"],
          ["Validez de la oferta", "Un precio vencido no sirve para decidir"],
          ["Garantía y cambios", "Lo que pasa si llega mal"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo se le pide a la IA?",
      },
      {
        tipo: "parrafo",
        texto:
          "Adjuntá los presupuestos o pegá los mensajes y escribí algo como esto:",
      },
      {
        tipo: "cita",
        texto:
          "«Armá un cuadro comparativo de estos tres presupuestos con estas columnas. Llevá todos los precios a precio por unidad y aclará la cuenta que hiciste. Si un proveedor no informa un dato, escribí NO LO DICE. No completes nada ni estimes».",
      },
      {
        tipo: "parrafo",
        texto:
          "La columna de lo que no dice cada uno es la más valiosa. Te da la lista exacta de preguntas para hacer antes de confirmar, y evita descubrir con el camión en la puerta que la descarga corría por tu cuenta.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo con números",
      },
      {
        tipo: "parrafo",
        texto:
          "Supongamos que necesitás 600 unidades de un insumo. Los valores son inventados para mostrar el mecanismo.",
      },
      {
        tipo: "tabla",
        titulo: "Ejemplo ilustrativo, en pesos y con impuestos incluidos",
        columnas: ["Oferta", "Cómo cotiza", "Mercadería", "Flete", "Total"],
        filas: [
          ["A", "$1.000 por unidad", "$600.000", "$45.000", "$645.000"],
          ["B", "$12.600 por caja de 12", "$630.000", "Incluido", "$630.000"],
          ["C", "$950 por unidad, mínimo 1.000", "$950.000", "Incluido", "$950.000"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "C tiene el precio por unidad más bajo y es la compra más cara, porque obliga a llevar 400 unidades que hoy no necesitás. B parece cara por caja y termina siendo la más conveniente. Faltaría todavía mirar el plazo de pago y la fecha de entrega, que pueden volver a cambiar el orden.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué no puede decidir la IA por vos?",
      },
      {
        tipo: "lista",
        items: [
          "**El cumplimiento:** quién entregó tarde las últimas tres veces.",
          "**La respuesta ante un problema:** quién cambia la mercadería sin discutir.",
          "**La calidad real,** que sólo se conoce usando el producto.",
          "**La relación:** el proveedor que te sostuvo el precio o te esperó un pago.",
          "**El riesgo de depender de uno solo.**",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Una forma simple de sumar eso al cuadro es agregar una columna propia con una nota por proveedor, basada en los hechos: entregas a tiempo, devoluciones, reclamos resueltos. Si esa información no está anotada en ningún lado, empezá hoy. En un año vas a comprar con datos y no con la memoria de quien atiende el teléfono.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo controlar que el cuadro esté bien?",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de decidir, verificá contra cada original el precio, la unidad, la moneda y el total. Rehacé a mano una conversión de unidades. Revisá que ninguna condición importante haya quedado escondida en la letra chica o en un segundo mensaje, como un recargo por pago diferido. Los asistentes pueden leer mal una tabla o completar un dato ausente, como explicamos en [por qué la IA inventa datos](/blog/la-ia-inventa-datos-como-evitar-errores-en-tu-empresa).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo convertirlo en una forma de trabajo?",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos cambios multiplican el resultado. El primero es pedir mejor: enviar a todos los proveedores la misma solicitud, con cantidad, especificación, lugar de entrega, fecha y condiciones a informar. La IA puede redactar ese modelo. El segundo es guardar cada comparación en una planilla, para ver cómo evolucionan los precios y cuántas veces cada proveedor cumplió.",
      },
      {
        tipo: "parrafo",
        texto:
          "También conviene decidir de antemano quién aprueba según el monto. Y si el presupuesto lo emitís vos, el camino inverso está en [cómo usar tablas y calculadoras para cotizar](/blog/chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cuánto cambia el resultado?",
      },
      {
        tipo: "parrafo",
        texto:
          "Medilo con tus compras: cuánto tardás hoy en armar una comparación, cuántas veces compraste sin comparar por falta de tiempo y cuántas sorpresas aparecieron después de confirmar, como un flete no previsto o una entrega que no llegaba. Si comparar pasa de una tarde a media hora, vas a comparar más seguido, y ahí suele estar la mayor ganancia.",
      },
      {
        tipo: "subtitulo",
        texto: "El pedido de cotización que facilita todo"
      },
      {
        tipo: "parrafo",
        texto: "La mitad del problema de comparar nace en el pedido. Si a un proveedor le escribís «pasame precio de las cajas», cada uno va a responder con lo que le parezca. Un pedido completo, igual para todos, hace que las respuestas lleguen parecidas. Este modelo se puede adaptar:"
      },
      {
        tipo: "lista",
        items: [
          "**Qué:** producto o servicio, con especificación, medida y marca si importa.",
          "**Cuánto:** cantidad de esta compra y estimación del año, si querés negociar.",
          "**Dónde y cuándo:** lugar de entrega, horario de recepción y fecha límite.",
          "**Cómo cotizar:** precio por unidad, impuestos discriminados, moneda y flete.",
          "**Condiciones:** forma de pago, validez de la oferta, garantía y cambios.",
          "**Plazo para responder:** una fecha concreta."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Qué preguntar antes de confirmar"
      },
      {
        tipo: "parrafo",
        texto: "Con el cuadro armado, pedile a la IA que redacte para cada proveedor un mensaje corto con las preguntas que quedaron abiertas. Cada uno recibe sólo lo suyo. Evitá reenviarle a un proveedor el cuadro con los precios de los demás: es información de terceros y daña la confianza."
      },
      {
        tipo: "parrafo",
        texto: "Cuando lleguen las respuestas, actualizá el cuadro y dejá anotado por qué elegiste. Una línea alcanza: «Se eligió B por costo total y entrega en la semana; A quedó como alternativa». Sirve para la próxima compra, para explicar la decisión a un socio y para revisar más adelante si el criterio fue bueno."
      },
      {
        tipo: "subtitulo",
        texto: "Cuando el más barato no conviene"
      },
      {
        tipo: "parrafo",
        texto: "Hay situaciones en las que conviene pagar más: el insumo que si falta frena la producción, el repuesto de un equipo crítico o el proveedor que entrega en el día cuando hay una urgencia. Definí de antemano cuáles son esas compras. En ellas, el criterio principal no es el precio sino la seguridad de que llegue, y conviene tener dos proveedores probados aunque uno cueste algo más. En el resto, el costo total del cuadro puede mandar sin demasiadas vueltas."
      },
      {
        tipo: "subtitulo",
        texto:
          "Revisar los precios en el tiempo",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando tengas varias comparaciones guardadas, vas a poder preguntar cosas que hoy cuestan una tarde: cuánto subió cada insumo en el año, qué proveedor ajusta más seguido o en qué compras la diferencia entre ofertas es tan chica que no vale la pena volver a cotizar. Con eso se puede decidir qué conviene acordar por varios meses y qué comprar cada vez.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede leer presupuestos en PDF y mensajes de WhatsApp?** Sí. Podés adjuntar los PDF o las fotos y pegar el texto de los mensajes en la misma conversación, pidiendo un solo cuadro para todos. Conviene indicar de qué proveedor es cada archivo y revisar que no se mezclen datos, sobre todo cuando los formatos son muy distintos. Antes de decidir, abrí cada original y comprobá los totales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro subir los precios de mis proveedores?** Son datos comerciales, así que conviene usar una cuenta de la empresa, revisar cómo trata la información el plan que tengas y quitar lo que no haga falta, como cuentas bancarias o datos de contacto personales. Si algún proveedor te pidió confidencialidad por contrato, revisá esas condiciones antes de subir sus precios.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puede la IA decirme qué proveedor elegir?** Puede ordenar las ofertas según el criterio que le des, como menor costo total o entrega más rápida. No conoce el historial de cumplimiento, la calidad real ni la relación con cada uno, salvo que se lo cuentes. Usá su cuadro para ver las diferencias y tomá la decisión con quien conoce a los proveedores.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si un presupuesto está en dólares y otro en pesos?** Pedile que muestre las dos columnas y que use el tipo de cambio que vos le indiques, aclarando cuál es. No dejes que lo estime. Revisá además qué cotización fija cada proveedor y en qué momento, porque la diferencia entre la fecha del presupuesto y la del pago puede cambiar el resultado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve también para servicios?** Sí, aunque comparar servicios exige más cuidado porque el alcance cambia entre propuestas. Pedile que arme una lista de qué incluye y qué excluye cada una, cuántas horas o visitas contempla y qué se cobra aparte. Dos precios parecidos pueden esconder trabajos muy distintos, y esa lista lo muestra. Pedí por escrito lo que no esté claro.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántos proveedores conviene comparar?** Para compras habituales, dos o tres suelen alcanzar. Pedir diez presupuestos consume tiempo tuyo y de ellos, y rara vez cambia la decisión. En compras grandes o poco frecuentes tiene sentido ampliar. Lo importante es que todos reciban el mismo pedido, para que las respuestas se puedan comparar sin adivinar.",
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
