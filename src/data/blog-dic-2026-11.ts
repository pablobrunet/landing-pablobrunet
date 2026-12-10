/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 11)
   Errores de la IA y audios de WhatsApp.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic11: Post[] = [
  /* =================================================================
     LA IA INVENTA DATOS
     ================================================================= */
  {
    slug: "la-ia-inventa-datos-como-evitar-errores-en-tu-empresa",
    titulo: "La IA inventa datos: por qué pasa y cómo evitar que te cueste plata (2026)",
    tituloSeo: "La IA inventa datos: cómo evitarlo en tu PyME",
    categoria: "Seguridad",
    fecha: "2026-12-08",
    fechaLabel: "8 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA puede escribir con total seguridad un precio, un plazo o una norma que no existen. Pasa porque genera la respuesta más probable, no porque haya comprobado el dato. No se elimina, pero se reduce mucho: dándole la fuente, permitiéndole decir que no sabe, pidiéndole que muestre de dónde sacó cada cosa y revisando según el riesgo.",
    paraQuien: PARA + " Sirve para cualquiera que mande a un cliente, un proveedor o un empleado algo que ayudó a escribir la IA.",
    claves: [
      "**Dónde falla más:** cifras, fechas, nombres, citas, normas, medidas técnicas y todo dato propio de tu empresa que no le diste.",
      "**Cómo reducirlo:** pegar la fuente, permitir el «no sé», pedir la frase textual que respalda cada dato.",
      "**Cómo repartir la revisión:** más control donde un error cuesta plata, salud o confianza.",
      "**Lo que no sirve:** preguntarle a la misma IA si está segura y quedarse tranquilo.",
    ],
    img: "/images/blog/la-ia-inventa-datos-como-evitar-errores-en-tu-empresa.jpg",
    imgLabel: "/images/blog/la-ia-inventa-datos-como-evitar-errores-en-tu-empresa.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La IA inventa datos porque está construida para producir una respuesta que suene correcta, y no siempre distingue entre lo que sabe y lo que completa por probabilidad. Se la puede ayudar mucho, pero no volverla infalible. Por eso, en una empresa, la pregunta útil es qué control poner en cada tarea para que un error no llegue al cliente.",
      },
      {
        tipo: "parrafo",
        texto:
          "Una [investigación publicada por OpenAI](https://openai.com/index/why-language-models-hallucinate/) explica parte del motivo: la forma en que se entrenan y evalúan los modelos tiende a premiar que arriesguen una respuesta antes que admitir que no saben. Es como un examen de opción múltiple donde dejar en blanco no suma nada: conviene adivinar.",
      },
      {
        tipo: "subtitulo",
        texto: "¿En qué tareas de una PyME aparece más el problema?",
      },
      {
        tipo: "tabla",
        titulo: "Riesgo según lo que le pedís",
        columnas: ["Tarea", "Qué puede inventar", "Control mínimo"],
        filas: [
          ["Armar un presupuesto", "Precios, plazos de entrega, condiciones de pago", "Los precios salen de tu lista, nunca de la IA"],
          ["Responder una consulta técnica", "Medidas, compatibilidades, dosis", "Verificar en la ficha del fabricante"],
          ["Resumir un contrato", "Una cláusula que no está o un plazo cambiado", "Pedir la frase textual y leerla en el original"],
          ["Consultar una norma", "Números de ley, requisitos, vencimientos", "Ir a la fuente oficial y consultar al profesional"],
          ["Analizar ventas", "Totales o tendencias mal calculadas", "Comparar contra un total conocido"],
          ["Escribir sobre tu empresa", "Años de trayectoria, certificaciones, clientes", "Darle los datos y borrar lo que no figure"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Hay un patrón: cuanto más específico es el dato y menos información le diste, más probable es que complete. Una pregunta general sobre cómo redactar un reclamo es de bajo riesgo. Una pregunta sobre el vencimiento exacto de un trámite, de alto.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo reducir los errores al pedir?",
      },
      {
        tipo: "parrafo",
        texto:
          "La [guía de Anthropic para reducir invenciones](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) recomienda técnicas que cualquiera puede aplicar sin saber de tecnología, y aclara que reducen el problema sin eliminarlo. Llevadas al día a día de una PyME, quedan así:",
      },
      {
        tipo: "lista",
        items: [
          "**Dale la fuente.** Pegá la lista de precios, el manual o el correo, y pedile que responda sólo con eso.",
          "**Permitile no saber.** Escribí: «Si el dato no está en lo que te pasé, decí que no está».",
          "**Pedí la cita.** «Al lado de cada afirmación, copiá la frase del documento que la respalda».",
          "**Pedí que separe.** «Marcá aparte lo que sacaste del documento y lo que es una suposición tuya».",
          "**Preguntá de a una cosa.** Un pedido de diez puntos facilita que alguno se complete de memoria.",
          "**No des por sentado lo que querés escuchar.** «¿Este equipo sirve para exteriores?» funciona mejor que «Confirmame que sirve para exteriores».",
        ],
      },
      {
        tipo: "cita",
        texto:
          "«Respondé únicamente con la información del archivo adjunto. Si falta algo, escribí FALTA y decime qué dato necesitás. No estimes precios ni plazos».",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo decidir cuánto revisar?",
      },
      {
        tipo: "parrafo",
        texto:
          "Revisar todo con el mismo cuidado agota y termina en no revisar nada. Conviene separar las tareas en tres niveles según qué pasa si sale mal.",
      },
      {
        tipo: "tabla",
        titulo: "Tres niveles de control",
        columnas: ["Nivel", "Ejemplos", "Qué se hace"],
        filas: [
          ["Bajo: si falla, se corrige y listo", "Ideas, borradores internos, ordenar notas", "Lectura rápida de quien lo pidió"],
          ["Medio: si falla, hay una molestia o una pérdida chica", "Correos a clientes, fichas de producto, publicaciones", "Verificar nombres, números, fechas y promesas"],
          ["Alto: si falla, hay plata, salud o un problema legal", "Presupuestos, indicaciones técnicas, contratos, sueldos", "Dato por dato contra la fuente, y aprueba una persona definida"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para el nivel medio sirve la [lista de siete cosas para revisar antes de enviar](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia). Para el nivel alto, además, hay que dejar escrito quién aprueba y qué fuente es la que manda cuando dos datos no coinciden.",
      },
      {
        tipo: "subtitulo",
        texto: "Señales de que un dato puede ser inventado",
      },
      {
        tipo: "lista",
        items: [
          "Un número muy preciso que no sabés de dónde salió.",
          "Una norma, un informe o un artículo que no aparece cuando lo buscás.",
          "Un enlace que no abre o que lleva a una página que habla de otra cosa.",
          "Una respuesta que cambia cuando repetís la misma pregunta.",
          "Un detalle que confirma justo lo que vos sugeriste en la pregunta.",
          "Datos de tu propia empresa que nunca le diste.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Preguntarle «¿estás seguro?» no es un control. A veces corrige, a veces sostiene el error y a veces cambia una respuesta que estaba bien. El control es contra algo que está fuera de la conversación: la lista de precios, el contrato, la ficha técnica o la página oficial.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué hacer cuando ya se coló un error?",
      },
      {
        tipo: "parrafo",
        texto:
          "Va a pasar alguna vez, y conviene tener pensado el camino. Primero, avisar al afectado y corregir con el dato verificado, sin echarle la culpa a la herramienta: quien envía responde por lo que envía. Segundo, anotar qué se pidió, qué salió y por qué no se detectó. Tercero, cambiar el pedido o el control para que ese error puntual no se repita. Y si el equipo tiene miedo de contar sus errores, el problema es más grande que la IA: lo que no se cuenta se repite.",
      },
      {
        tipo: "parrafo",
        texto:
          "Estas reglas entran en la [política de uso de IA de una página](/blog/politica-de-uso-de-ia-en-una-pagina): qué se puede pedir, qué se verifica siempre y quién aprueba lo que sale de la empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: la consulta por un repuesto",
      },
      {
        tipo: "parrafo",
        texto:
          "Pensá en una casa de repuestos donde un cliente pregunta si una pieza sirve para su equipo. Si el vendedor le pregunta eso a un asistente sin darle nada, puede recibir un sí convincente y equivocado: el cliente compra, instala, no funciona y vuelve a reclamar. Hay devolución, flete y una relación que se enfría.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con el mismo asistente y otro orden, el resultado cambia. El vendedor adjunta el catálogo del fabricante y pide: «Decime si la pieza figura como compatible con este modelo y copiá el renglón donde lo dice. Si no figura, respondé que no figura». Ahora hay tres salidas posibles: figura, y se ve el renglón; no figura, y se consulta al fabricante; o el catálogo adjunto es viejo, y eso también queda a la vista. El tiempo extra es de un par de minutos, bastante menos que gestionar una devolución.",
      },
      {
        tipo: "subtitulo",
        texto: "Una prueba de diez minutos para hacer con tu equipo"
      },
      {
        tipo: "parrafo",
        texto: "Antes de escribir reglas, conviene ver el problema. Elijan tres preguntas sobre la empresa cuya respuesta conozcan bien: el plazo de entrega de un producto, la condición de una garantía y el precio de algo que cambió hace poco. Háganlas a un asistente sin adjuntar nada y anoten qué responde. Después repitan las mismas preguntas adjuntando el documento correcto y pidiendo la frase que respalda cada dato."
      },
      {
        tipo: "parrafo",
        texto: "Comparen las dos tandas. La diferencia suele mostrar con claridad qué cosas no se pueden preguntar al aire y qué documentos conviene tener ordenados y a mano. Esa lista de documentos es, en la práctica, la primera tarea: lista de precios vigente, condiciones de venta, fichas técnicas y política de cambios, cada uno en una sola versión y con una persona que lo mantenga."
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por qué la IA inventa información?** Porque genera la respuesta más probable según los patrones que aprendió, y no siempre separa lo que sabe de lo que completa. Además, la forma en que se evalúan los modelos tiende a favorecer que respondan en lugar de admitir que no saben. Por eso puede dar un dato falso con el mismo tono seguro que uno verdadero.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Las versiones pagas se equivocan menos?** Los modelos más nuevos suelen equivocarse menos en muchas tareas, pero ninguno está libre de errores, ni gratis ni pago. Cambiar de plan no reemplaza el control. Lo que más reduce las fallas en el trabajo diario es darle la información correcta, permitirle decir que no sabe y verificar los datos importantes contra la fuente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve pedirle que me dé las fuentes?** Sirve como pista, no como prueba. Un asistente puede citar un informe que no existe o atribuirle a una página algo que no dice. Si pide fuentes, hay que abrirlas y comprobar que digan eso. Cuando trabajás con tus propios documentos, es más útil pedirle la frase textual y buscarla en el archivo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo dejar que un bot responda solo a mis clientes?** Para preguntas con respuesta fija, como horarios o medios de pago, es razonable si el bot sólo usa información que vos cargaste y deriva a una persona cuando no la tiene. Para precios especiales, reclamos, indicaciones técnicas o cualquier compromiso, conviene que una persona revise antes de enviar. Y revisá cada semana una muestra de lo que respondió.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién es responsable si la IA se equivoca?** Frente al cliente, la empresa que envió la información. La herramienta no negocia, no devuelve la plata ni recupera la confianza. Por eso conviene definir quién aprueba cada tipo de mensaje. Si el error puede tener consecuencias legales, consultalo con tu asesor, porque depende del caso y de lo que se haya prometido.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo capacito al equipo para que no confíe de más?** Con ejemplos propios. Hagan juntos una prueba en la que le pregunten a la IA cosas de la empresa que no le dieron, y miren cómo responde. Ver un precio o un plazo inventado sobre su propio negocio enseña más que cualquier advertencia general. Después acuerden qué se verifica siempre.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "OpenAI — Why language models hallucinate",
            url: "https://openai.com/index/why-language-models-hallucinate/",
          },
          {
            label: "Anthropic — Reduce hallucinations (documentación)",
            url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
          },
        ],
      },
    ],
  },

  /* =================================================================
     AUDIOS DE WHATSAPP A TAREAS
     ================================================================= */
  {
    slug: "audios-de-whatsapp-a-pedidos-y-tareas-con-ia",
    titulo: "Audios de WhatsApp: cómo convertirlos en pedidos y tareas anotadas con ayuda de la IA (2026)",
    tituloSeo: "Audios de WhatsApp a pedidos y tareas con IA",
    categoria: "Método",
    fecha: "2026-12-07",
    fechaLabel: "7 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Los pedidos y los encargos que llegan por audio se pierden porque nadie puede buscarlos ni ver cuáles siguen pendientes. La solución tiene dos pasos: pasar el audio a texto y convertir ese texto en un registro con quién, qué, cuánto y para cuándo. La IA ayuda en ambos, pero la costumbre de anotar la define la empresa.",
    paraQuien: PARA + " Sirve para empresas donde los clientes, vendedores o encargados se comunican sobre todo por audio.",
    claves: [
      "**El problema:** un audio no se puede buscar, ordenar ni marcar como hecho.",
      "**Los dos pasos:** transcribir el audio y volcarlo a un registro con campos fijos.",
      "**Lo que se confirma siempre:** cantidades, medidas, direcciones, fechas y precios.",
      "**La regla de equipo:** ningún pedido existe hasta que está anotado en el registro.",
    ],
    img: "/images/blog/audios-de-whatsapp-a-pedidos-y-tareas-con-ia.jpg",
    imgLabel: "/images/blog/audios-de-whatsapp-a-pedidos-y-tareas-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Para convertir audios de WhatsApp en pedidos o tareas, primero los pasás a texto y después le pedís a la IA que ordene ese texto en campos fijos: quién pide, qué, cuánto, para cuándo y dónde. El resultado va a un registro compartido. Así el pedido deja de depender de que alguien se acuerde de volver a escuchar.",
      },
      {
        tipo: "parrafo",
        texto:
          "El audio es cómodo para quien lo manda y caro para quien lo recibe. Hay que escucharlo entero, a veces dos veces, y no se puede buscar. Cuando un cliente reclama «te lo dije en el audio del martes», empieza la arqueología en el teléfono de un vendedor. Y si ese vendedor está de vacaciones, directamente no hay forma.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo paso un audio de WhatsApp a texto?",
      },
      {
        tipo: "parrafo",
        texto:
          "WhatsApp tiene una función propia de [transcripción de mensajes de voz](https://blog.whatsapp.com/introducing-voice-message-transcripts?lang=es_LA). Según la empresa, el texto se genera en el propio teléfono, de modo que el contenido sigue siendo privado. Se activa desde los ajustes de chats; los idiomas disponibles pueden variar según el teléfono, así que conviene probarlo en el que usa tu equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "La transcripción puede tener errores, sobre todo con ruido de fondo, nombres propios, códigos de producto y apodos que sólo se usan en tu rubro. Sirve para leer rápido, pero ante una cantidad o una medida que suena rara conviene preguntar antes de cargarla.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo convertir el texto en un pedido ordenado?",
      },
      {
        tipo: "parrafo",
        texto:
          "Una vez que tenés el texto, lo pegás en un asistente con un pedido siempre igual. Este es un modelo para adaptar:",
      },
      {
        tipo: "cita",
        texto:
          "«Del siguiente mensaje, armá una ficha con: cliente, producto, cantidad, unidad, fecha de entrega, lugar de entrega y observaciones. Si algún dato no está, escribí FALTA. Al final, redactá una respuesta breve que confirme lo entendido y pregunte lo que falta».",
      },
      {
        tipo: "parrafo",
        texto:
          "La respuesta de confirmación es la parte que más errores evita. El cliente lee un texto de cuatro renglones y corrige antes de que se prepare mal la mercadería. Además, queda por escrito qué se acordó.",
      },
      {
        tipo: "subtitulo",
        texto: "Ejemplo: de audio desordenado a ficha",
      },
      {
        tipo: "parrafo",
        texto:
          "Imaginá un audio de este estilo: «Che, mandame lo de siempre pero el doble, para antes del finde, y si podés sumale unas cajas de las chicas, las dejás en el galpón nuevo». Una persona que conoce al cliente lo entiende a medias; alguien nuevo, nada.",
      },
      {
        tipo: "tabla",
        titulo: "La misma información, ordenada",
        columnas: ["Campo", "Lo que se sabe", "Qué hay que confirmar"],
        filas: [
          ["Producto", "«Lo de siempre» y cajas chicas", "Cuál fue el último pedido y qué modelo de caja"],
          ["Cantidad", "El doble de lo habitual", "Número exacto y cuántas cajas"],
          ["Fecha", "Antes del fin de semana", "Si es jueves o viernes"],
          ["Entrega", "Galpón nuevo", "Dirección y horario de recepción"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La ficha no adivina lo que falta: lo deja a la vista. Si además la empresa tiene un historial de pedidos ordenado, quien responde puede resolver «lo de siempre» mirando la última compra y pedir sólo una confirmación.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Dónde se anota para que no se pierda?",
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta un sistema nuevo para empezar. Una planilla compartida con una fila por pedido alcanza, siempre que tenga estas columnas.",
      },
      {
        tipo: "lista",
        items: [
          "**Fecha y hora** en que llegó.",
          "**Quién pide** y quién lo tomó.",
          "**Qué, cuánto y para cuándo.**",
          "**Estado:** pendiente de confirmar, confirmado, en preparación, entregado.",
          "**Observaciones,** incluido cualquier cambio posterior.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con esa planilla, cualquiera puede ver a primera hora qué hay que entregar hoy y qué está trabado esperando una respuesta. El [ejemplo de la distribuidora y sus pedidos por WhatsApp](/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia) muestra el recorrido completo en un rubro concreto.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Y los audios internos del equipo?",
      },
      {
        tipo: "parrafo",
        texto:
          "El mismo método sirve para los encargos del dueño o de un encargado. Un audio de tres minutos con cinco pedidos mezclados se convierte en cinco tareas, cada una con responsable y fecha. La regla útil es que quien manda el audio revise la lista y la corrija: tarda un minuto y evita que se haga otra cosa. En las reuniones pasa algo parecido, y lo tratamos en [reuniones que terminan en tareas](/blog/reuniones-con-ia-actas-y-tareas).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Se puede automatizar todo el recorrido?",
      },
      {
        tipo: "parrafo",
        texto:
          "Se puede, usando la API de WhatsApp Business y una herramienta de automatización que transcriba, ordene y cargue. Pero conviene llegar ahí después de haber hecho el proceso a mano unas semanas, porque en ese tiempo aparecen los casos raros: el cliente que manda tres audios sueltos, el que cambia el pedido a la noche, el que usa nombres propios para cada producto. Antes de cotizar una automatización, mirá [cuánto sale un bot de WhatsApp con IA](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale) y contá cuántos pedidos por semana tenés.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cuidar con la privacidad?",
      },
      {
        tipo: "parrafo",
        texto:
          "Un audio puede traer datos personales, montos y comentarios que el cliente no querría ver reenviados. Usá un número y cuentas de la empresa, no el teléfono personal de cada uno; copiá a la herramienta sólo la parte necesaria y no subas conversaciones enteras. Así, cuando alguien se va, la información queda en la empresa y no en su bolsillo.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo saber si funcionó?",
      },
      {
        tipo: "parrafo",
        texto:
          "Contá, antes y después, tres cosas: pedidos mal preparados por semana, pedidos que se olvidaron y tiempo que lleva responder una confirmación. Si bajan los dos primeros, el método ya se pagó, aunque cargar la ficha lleve un par de minutos.",
      },
      {
        tipo: "subtitulo",
        texto: "Los casos que complican, y cómo resolverlos"
      },
      {
        tipo: "tabla",
        titulo: "Situaciones frecuentes con pedidos por audio",
        columnas: [
          "Qué pasa",
          "Qué hacer"
        ],
        filas: [
          [
            "El cliente manda varios audios sueltos",
            "Transcribir todos y pedir una sola ficha, avisando que el último dato manda"
          ],
          [
            "Cambia el pedido a la noche",
            "Actualizar la misma fila, anotar la hora del cambio y volver a confirmar"
          ],
          [
            "Usa nombres propios para los productos",
            "Armar una lista de equivalencias por cliente y pasársela a la IA"
          ],
          [
            "Mezcla el pedido con un reclamo",
            "Separar en dos registros, cada uno con su responsable"
          ],
          [
            "Pide un precio dentro del audio",
            "No dejar que lo complete la IA: sale de la lista vigente"
          ]
        ]
      },
      {
        tipo: "parrafo",
        texto: "La lista de equivalencias merece un párrafo aparte. Cada cliente tiene su manera de nombrar las cosas, y hoy ese diccionario vive en la cabeza de quien lo atiende. Anotarlo, aunque sea de a poco, permite que otra persona tome el pedido sin llamar para preguntar, y que la IA proponga el producto correcto en lugar de dejarlo en blanco."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo ponerlo en marcha en dos semanas"
      },
      {
        tipo: "parrafo",
        texto: "**Primera semana:** elegí cinco clientes que mandan muchos audios y una persona que los atienda. Que transcriba, arme la ficha y confirme, sin cambiar nada más. Al final de cada día, que anote cuánto tardó y qué datos faltaron. **Segunda semana:** ajustá las columnas del registro y el pedido a la IA según lo que apareció, sumá a una segunda persona y acordá una revisión de diez minutos cada mañana para mirar los pendientes. Recién después decidí si se extiende al resto de los clientes."
      },
      {
        tipo: "parrafo",
        texto: "Contale al equipo para qué se hace. No es para controlar a nadie: es para que nadie tenga que acordarse de memoria de veinte pedidos, y para que quien reemplace a otro encuentre todo escrito. Si el registro se percibe como un trámite extra, se abandona en la primera semana con mucho trabajo, que es justamente cuando más hace falta."
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿WhatsApp transcribe los audios solo?** WhatsApp tiene una función de transcripción de mensajes de voz que se activa en los ajustes de chats. Según la empresa, el texto se genera en el propio teléfono. Los idiomas disponibles pueden variar según el equipo y la versión, así que conviene probarla en los teléfonos que usa tu gente antes de armar el proceso.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si la transcripción entiende mal una cantidad?** Por eso se confirma. La respuesta al cliente con la ficha resumida permite que corrija antes de preparar el pedido. Cuando el número o la medida son críticos, conviene volver a escuchar ese tramo del audio y, ante la duda, preguntar. Un mensaje corto cuesta mucho menos que un envío equivocado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Les pido a los clientes que no manden audios?** No suele ser buena idea: el audio les resulta cómodo y pedirles que cambien puede molestar. Es mejor dejar que sigan como siempre y que el orden lo ponga la empresa, convirtiendo cada mensaje en una ficha y devolviendo una confirmación escrita. Con el tiempo, algunos empiezan a pedir de forma más clara.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta contratar un sistema?** No para empezar. La transcripción del teléfono, un asistente y una planilla compartida permiten probar el método con pocos clientes durante dos o tres semanas. Un sistema o una automatización tienen sentido cuando el volumen es alto, el proceso ya está definido y cargar a mano se vuelve la parte que más demora.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién tiene que cargar los pedidos?** La persona que los recibe, en el momento, porque es la que conoce al cliente y puede aclarar dudas. Si se deja para el final del día, se acumulan y vuelven los olvidos. Conviene designar además a alguien que revise cada mañana los pedidos pendientes de confirmación y los que vencen en el día.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para tareas internas además de pedidos?** Sí. Un audio con varios encargos se puede convertir en una lista con responsable y fecha para cada uno. Lo importante es que quien lo mandó la revise y que las tareas queden en un lugar compartido. Si quedan sólo en el chat, se pierden igual que antes, aunque ahora estén escritas.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "WhatsApp — Transcripciones de mensajes de voz",
            url: "https://blog.whatsapp.com/introducing-voice-message-transcripts?lang=es_LA",
          },
        ],
      },
    ],
  },
];
