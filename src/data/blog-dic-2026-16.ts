/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 16)
   Cuando la IA se equivoca con un cliente, seguimiento sin CRM y tres
   ejemplos por rubro: consultorio, inmobiliaria y restaurante.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic16: Post[] = [
  /* =================================================================
     6. QUÉ HACER CUANDO LA IA SE EQUIVOCA CON UN CLIENTE
     ================================================================= */
  {
    slug: "que-hacer-cuando-la-ia-se-equivoca-con-un-cliente",
    titulo: "Qué hacer cuando la IA se equivoca delante de un cliente: protocolo de 5 pasos para una PyME",
    tituloSeo: "Qué hacer cuando la IA se equivoca con un cliente",
    categoria: "Seguridad",
    fecha: "2026-12-16",
    fechaLabel: "16 de diciembre de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Cuando una IA le dice algo equivocado a un cliente, la empresa responde por eso. Conviene tener un protocolo escrito de cinco pasos: contener, hablar con el cliente, reparar, registrar y corregir la causa. Con un mensaje modelo, una planilla de incidentes y reglas sobre lo que la IA nunca promete, un error deja de ser una crisis y se vuelve una mejora.",
    paraQuien: PARA + " Sirve si ya usás IA para escribir a clientes, responder consultas o armar presupuestos, o si estás por hacerlo y querés saber cómo actuar cuando algo salga mal.",
    claves: [
      "**Lo que dice la IA lo dice tu empresa:** el cliente no distingue entre el asistente y vos.",
      "**Cinco pasos:** contener, hablar con el cliente, reparar, registrar y corregir la causa.",
      "**Prevenir es más barato:** definí qué no promete nunca la IA (precios, plazos, garantías, consejos legales o médicos).",
      "**Un error registrado enseña;** uno ocultado se repite.",
    ],
    img: "/images/blog/que-hacer-cuando-la-ia-se-equivoca-con-un-cliente.jpg",
    imgLabel: "/images/blog/que-hacer-cuando-la-ia-se-equivoca-con-un-cliente.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Cuando una IA se equivoca delante de un cliente, el error es de la empresa, y la forma de resolverlo se parece a cualquier error humano: se frena, se le habla al cliente con claridad, se repara lo que corresponda, se anota qué pasó y se corrige la causa. Tener ese camino escrito de antemano, en cinco pasos, evita improvisar bajo presión y transforma un mal momento en una mejora del sistema.",
      },
      {
        tipo: "parrafo",
        texto:
          "Los errores de la IA no son raros. Los modelos pueden dar con total seguridad un precio inexistente, un plazo que nadie confirmó o una política que la empresa no tiene. Lo explicamos en [la IA inventa datos: cómo evitar errores en tu empresa](/blog/la-ia-inventa-datos-como-evitar-errores-en-tu-empresa). Revisar antes de enviar reduce el problema, pero no lo elimina, y en cuanto la IA responde sola, por un chat o por un mensaje automático, el margen de error llega directo al cliente.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Quién responde por lo que dijo la IA?",
      },
      {
        tipo: "parrafo",
        texto:
          "La empresa. En 2024, un tribunal de Canadá resolvió que una aerolínea debía responder por la información equivocada que le dio su chatbot a un pasajero sobre una tarifa por duelo, y rechazó el argumento de que el bot era una entidad separada. No es una ley argentina, pero muestra cómo razonan los jueces: si pusiste el asistente a hablar con tus clientes, lo que dice se te atribuye.",
      },
      {
        tipo: "parrafo",
        texto:
          "En Argentina, la Ley de Defensa del Consumidor establece que el proveedor debe dar información cierta, clara y detallada de lo que ofrece, y que las precisiones de la publicidad obligan al oferente. Un mensaje automático que promete «envío gratis» o «garantía de cinco años» sin que exista puede convertirse en un reclamo con fundamento. Por eso conviene tratar cada salida de la IA hacia un cliente como un texto firmado por la empresa.",
      },
      {
        tipo: "subtitulo",
        texto: "Los cinco pasos del protocolo",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: contener",
      },
      {
        tipo: "parrafo",
        texto:
          "Apenas detectás el error, evitá que se repita. Si es un chat automático, pausalo o desactivá la función que falló, y si es una persona que usó la IA para redactar, pedile que no envíe más mensajes parecidos hasta revisar. Es el momento de cortar el problema, no de buscar culpables. Por eso es importante que el equipo sepa **quién puede pausar la herramienta y cómo**, sin esperar autorización del dueño un sábado a la noche.",
      },
      {
        tipo: "lista",
        items: [
          "**Poné un nombre y un suplente** a la responsabilidad de pausar la herramienta.",
          "**Anotá el cómo:** dónde se apaga el chat, quién tiene la clave, cuánto tarda.",
          "**Revisá a quién más le llegó el mismo error.** Un mensaje automático equivocado casi nunca fue a una sola persona.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: hablar con el cliente",
      },
      {
        tipo: "parrafo",
        texto:
          "Una persona, no otra IA, se comunica con el cliente, y lo hace pronto. El mensaje tiene cuatro partes: reconocer el error, decir cuál es la información correcta, explicar qué se va a hacer para compensarlo si corresponde y dar un contacto directo. Sin excusas largas ni tecnicismos. Al cliente no le importa qué herramienta falló; le importa que alguien se haga cargo.",
      },
      {
        tipo: "cita",
        texto:
          "«Hola [nombre], te escribo por el mensaje que recibiste el [fecha] sobre [tema]. Tenía un error: [dato incorrecto]. Lo correcto es [dato correcto]. Entiendo la molestia que esto puede generar. [Qué vamos a hacer, por ejemplo: mantener el precio informado / cambiar el pedido sin costo]. Si querés comentarme cualquier cosa, podés llamarme al [teléfono]».",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de enviarlo, que lo lea otra persona. Un mensaje de disculpas mal escrito, o que culpa a la tecnología, empeora la situación. Y evitá prometer algo que después no puedas cumplir: es preferible decir «lo estamos revisando y te respondo hoy a las 17» y cumplirlo.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: reparar",
      },
      {
        tipo: "parrafo",
        texto:
          "Decidí qué corresponde hacer. La regla práctica es honrar lo que el cliente razonablemente entendió, cuando el costo es acotado. Si el asistente informó un precio equivocado por unos pesos y el cliente ya compró, suele salir más barato respetarlo que discutir. Si el error es grande o puede generar un perjuicio importante, conviene consultar con quien asesora a la empresa en lo legal o en lo contable antes de decidir. Tené una regla interna de qué puede resolver el equipo sin preguntar, por ejemplo hasta cierto monto.",
      },
      {
        tipo: "tabla",
        titulo: "Una escala simple para decidir qué hacer",
        columnas: ["Gravedad", "Ejemplo", "Qué hacer"],
        filas: [
          ["Baja", "Error de un horario o de un dato de contacto", "Corregir, avisar al cliente, registrar"],
          ["Media", "Precio o plazo equivocado en una consulta", "Corregir, honrar lo informado si el costo es acotado, registrar"],
          ["Alta", "Promesa de garantía, información de salud, seguridad o legal", "Pausar la herramienta, el dueño habla con el cliente, consultar a un asesor, registrar"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: registrar",
      },
      {
        tipo: "parrafo",
        texto:
          "Anotá cada error en una planilla compartida, aunque parezca menor. Con cuatro o cinco columnas alcanza: fecha, qué dijo la IA, qué era lo correcto, cómo se detectó y cómo se resolvió. Sirve para tres cosas: detectar patrones («siempre se equivoca con los plazos»), demostrar diligencia si algún día hay un reclamo y mostrarle al equipo que informar un error es bienvenido, no castigado.",
      },
      {
        tipo: "tabla",
        titulo: "Planilla de incidentes",
        columnas: ["Fecha", "Qué dijo la IA", "Qué era lo correcto", "Cómo se detectó", "Cómo se resolvió", "Qué se cambió"],
        filas: [
          ["Ejemplo: 12/11", "Que el envío al interior es gratis", "Gratis sólo sobre cierto monto de compra", "Cliente reclamó", "Se respetó el envío gratis", "Se agregó la regla a la base de respuestas"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: corregir la causa",
      },
      {
        tipo: "parrafo",
        texto:
          "Un error sin causa corregida vuelve a ocurrir. Preguntate de dónde salió: ¿la información de base estaba desactualizada?, ¿faltaba una regla que dijera «no prometas plazos»?, ¿el pedido a la IA era ambiguo?, ¿nadie revisó el mensaje? Cada respuesta lleva a una acción distinta: actualizar la fuente, agregar una regla, mejorar la instrucción o sumar un paso de revisión humana.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y avisá al equipo. Compartí en dos líneas qué pasó y qué cambió, sin nombres. Un equipo que ve que los errores llevan a mejoras reporta más, y uno que ve que llevan a sanciones empieza a esconderlos. Para fijar los criterios de uso, ayuda tener una [política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
      },
      {
        tipo: "subtitulo",
        texto: "Prevenir: lo que la IA nunca debería prometer sola",
      },
      {
        tipo: "lista",
        items: [
          "**Precios y descuentos** que no estén en la lista oficial.",
          "**Plazos de entrega o de ejecución** que dependan de terceros.",
          "**Garantías, devoluciones y reembolsos** fuera de lo escrito en la política de la empresa.",
          "**Consejos médicos, legales o financieros** personalizados.",
          "**Compromisos de disponibilidad** (stock, turnos, fechas) que no se hayan controlado en el sistema.",
          "**Datos de otros clientes,** en ninguna circunstancia.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Esas reglas se escriben en las instrucciones de la herramienta, se prueban con preguntas trampa antes de publicarla y se vuelven a probar cada vez que cambia algo. Una revisión humana antes del envío, al menos al principio y para los mensajes de más riesgo, sigue siendo el control más barato. Una [lista de control para revisar lo que escribe la IA](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia) sirve para ordenar esa lectura.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: un mensaje automático de una distribuidora",
      },
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** es un escenario armado, con datos de ejemplo. Una distribuidora de productos de limpieza usa un asistente para responder consultas de clientes por WhatsApp. Un martes, un cliente recibe la respuesta «los pedidos hechos antes de las 15 se entregan el mismo día», cuando la política real es 24 horas. El cliente organiza su jornada con esa promesa y el viernes reclama.",
      },
      {
        tipo: "parrafo",
        texto:
          "La encargada pausa el asistente en cuanto se entera (paso 1), llama al cliente, le explica el error, le ofrece el envío sin costo de ese pedido (pasos 2 y 3) y anota el caso en la planilla (paso 4). Al buscar la causa, descubre que un documento viejo con la política anterior seguía cargado entre las fuentes del asistente. Lo elimina, agrega la regla «no prometas plazos de entrega fuera de la política vigente» y prueba treinta preguntas antes de reactivarlo (paso 5). El costo del error fue un envío; la mejora, una base de información más limpia.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué guardar en una carpeta de «incidentes de IA»",
      },
      {
        tipo: "lista",
        items: [
          "El protocolo de cinco pasos, de una página, con nombres y teléfonos.",
          "La planilla de incidentes, actualizada.",
          "El mensaje modelo para pedir disculpas y corregir.",
          "La lista de lo que la IA nunca promete.",
          "La fecha de la última prueba de preguntas trampa.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Tengo que avisarle al cliente que la respuesta venía de una IA?** Conviene que los asistentes automáticos se presenten como tales desde el primer mensaje, así nadie cree que habla con una persona. Cuando ocurre un error, lo importante es hacerte cargo: decir qué estaba mal y qué es lo correcto. Aclarar que lo escribió una IA no cambia tu responsabilidad ni mejora la situación, y puede sonar a excusa. Si el cliente pregunta, respondé con honestidad.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago si el cliente quiere hacer un reclamo formal?** Respondé con calma, conservá todas las conversaciones y consultá a quien asesora a la empresa en lo legal. Tener la planilla de incidentes, el mensaje de corrección y la evidencia de lo que hiciste para reparar el error suele ayudar. No borres mensajes ni modifiques registros: es peor. Y si el error involucra información de salud, seguridad o datos personales, la consulta con un profesional es inmediata.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que el equipo oculte los errores por miedo?** Con una regla clara y una práctica coherente: informar un error es lo que se pide y nunca motiva una sanción. Lo que sí es grave es ocultarlo. Cuando alguien reporta un problema, agradecelo delante del equipo y mostrá qué se cambió gracias a eso. Si el primer reporte termina en un reto, no habrá un segundo. Y revisá la planilla una vez por mes para buscar patrones.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene dejar que la IA responda sola?** Depende de qué responde. Para preguntas con respuesta fija y bajo riesgo, como horarios o direcciones, puede ser razonable con controles. Para precios, plazos, reclamos y temas sensibles, conviene que la IA redacte un borrador y una persona confirme. Un buen criterio es empezar con revisión humana en todo y soltar de a poco lo que, tras semanas de lectura, resulte estable y correcto, con una persona monitoreando.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cada cuánto tengo que probar si la herramienta sigue funcionando bien?** Al menos una vez por mes y cada vez que cambies algo: precios, políticas, documentos de base o la propia herramienta. Armá una lista fija de treinta preguntas, con algunas trampa, y compará las respuestas con las correctas. Los proveedores actualizan sus modelos y una respuesta que era buena puede cambiar sin que vos toques nada, así que el control periódico es parte del servicio.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa con los errores de una persona que usó IA para redactar?** Se resuelven igual que si los hubiera escrito sola: se corrige con el cliente, se repara y se aprende. La diferencia es que, además, conviene preguntarse si el proceso de revisión falló. Si la persona envió sin leer, es un problema de hábito y de regla; si leyó y no vio el error, quizás la lista de control no lo cubre. En ambos casos el remedio es mejorar el método, no señalar a la persona.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "BBC — Air Canada: caso del chatbot y la responsabilidad de la empresa (2024)",
            url: "https://www.bbc.com/travel/article/20240222-air-canada-chatbot-misinformation-what-travellers-should-know",
          },
          {
            label: "Ley 24.240 de Defensa del Consumidor (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/0-4999/638/norma.htm",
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
     7. SEGUIMIENTO DE CLIENTES SIN CRM
     ================================================================= */
  {
    slug: "seguimiento-de-clientes-sin-crm-con-ia-y-una-planilla",
    titulo: "Seguimiento de consultas y clientes sin CRM: cómo hacerlo con IA y una planilla",
    tituloSeo: "Seguimiento de clientes sin CRM, con IA y una planilla",
    categoria: "Ventas",
    fecha: "2026-12-17",
    fechaLabel: "17 de diciembre de 2026",
    lectura: "9 min de lectura",
    resumen:
      "No hace falta un CRM para dejar de perder consultas. Una planilla con nueve columnas y una rutina semanal de treinta minutos, ayudada por un asistente de IA que resume conversaciones, propone el próximo paso y redacta los mensajes, alcanza para la mayoría de las PyMEs. Se pasa a un sistema recién cuando la planilla deja de alcanzar.",
    paraQuien: PARA + " Sirve si las consultas de clientes llegan por WhatsApp, mail o llamados, nadie las ordena y se pierden ventas por falta de seguimiento.",
    claves: [
      "**Una planilla de nueve columnas** reemplaza al CRM al principio.",
      "**La IA ayuda a resumir, priorizar y redactar,** pero la decisión de a quién llamar es tuya.",
      "**Rutina de 30 minutos por semana,** siempre el mismo día.",
      "**Señales para pasar a un CRM:** muchos usuarios, mucho volumen o necesidad de automatizar recordatorios.",
    ],
    img: "/images/blog/seguimiento-de-clientes-sin-crm-con-ia-y-una-planilla.jpg",
    imgLabel: "/images/blog/seguimiento-de-clientes-sin-crm-con-ia-y-una-planilla.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Para hacer seguimiento de clientes sin un CRM alcanza con una planilla de nueve columnas, una rutina fija de treinta minutos por semana y un asistente de IA que te ayude a resumir conversaciones, decidir el próximo paso y redactar los mensajes. Es un sistema modesto pero efectivo: la mayoría de las ventas que se pierden en una PyME no se pierden por precio, sino porque nadie volvió a escribir.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un CRM es un programa para registrar cada contacto con los clientes y ordenar el seguimiento. Es útil, pero implementarlo cuesta: hay que elegirlo, pagarlo, cargarlo y, sobre todo, lograr que el equipo lo use. Muchas PyMEs lo compran, lo usan dos semanas y vuelven al cuaderno. Antes de dar ese paso, conviene probar un método más liviano, que además enseña qué datos necesitás de verdad.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué se pierde cuando no hay seguimiento?",
      },
      {
        tipo: "parrafo",
        texto:
          "Pasan tres cosas. Primero, consultas que quedan sin responder en la bandeja o en un chat con mensajes de otros temas. Segundo, presupuestos enviados que nadie retoma, porque «ya nos va a avisar». Tercero, clientes que compraron una vez y no vuelven, simplemente porque nadie se acordó de escribirles. En ningún caso hay un error espectacular: es olvido acumulado.",
      },
      {
        tipo: "subtitulo",
        texto: "La planilla: nueve columnas y nada más",
      },
      {
        tipo: "tabla",
        titulo: "Columnas de la planilla de seguimiento",
        columnas: ["Columna", "Qué va", "Para qué sirve"],
        filas: [
          ["Fecha de entrada", "Cuándo llegó la consulta", "Saber cuánto tiempo pasó"],
          ["Nombre y empresa", "Quién es", "Identificarlo"],
          ["Contacto", "Teléfono o mail", "Poder escribirle"],
          ["Origen", "WhatsApp, web, recomendación, llamado", "Saber qué canales rinden"],
          ["Qué necesita", "Una línea sobre su pedido", "Recordar de qué se trata"],
          ["Estado", "Nueva, presupuestada, en espera, ganada, perdida", "Ver en qué etapa está"],
          ["Último contacto", "Fecha y qué se dijo", "Evitar repetir o dejar pasar"],
          ["Próximo paso", "Qué hacer y para cuándo", "Es la columna más importante"],
          ["Responsable", "Quién se encarga", "Que no sea «de todos»"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La columna clave es **próximo paso con fecha**. Una consulta sin próximo paso se pierde. Si el último contacto fue «le mandé el presupuesto», el próximo paso es «llamarlo el jueves». Esa regla, que toda fila tenga un próximo paso con fecha, es el 80 % del método. Se puede armar en una planilla de Google Sheets o de Excel; la que todos puedan abrir desde el celular.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Dónde entra la IA?",
      },
      {
        tipo: "parrafo",
        texto:
          "La IA no reemplaza la planilla: le saca el trabajo pesado, que es cargarla y escribir los mensajes. Hay cuatro usos concretos.",
      },
      {
        tipo: "subtitulo",
        texto: "1. Cargar la planilla a partir de la conversación",
      },
      {
        tipo: "parrafo",
        texto:
          "Pegá la conversación de WhatsApp o el mail, con los datos que quieras conservar, y pedile al asistente que la convierta en una fila. Un pedido que funciona es este:",
      },
      {
        tipo: "cita",
        texto:
          "«Te paso una conversación con un posible cliente. Armá una fila con estos campos: nombre y empresa, qué necesita (una línea), estado, y cuál sería el próximo paso razonable y para cuándo. Si algún dato no figura en la conversación, dejá el campo vacío, no lo inventes».",
      },
      {
        tipo: "subtitulo",
        texto: "2. Resumir lo que pasó con un cliente",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de llamar a un cliente con un historial largo, pegá lo anterior y pedí un resumen de cinco líneas: qué pidió, qué se le ofreció, qué objeciones tuvo y qué quedó pendiente. Te ahorra releer veinte mensajes y evita llamar sin saber de qué se habló.",
      },
      {
        tipo: "subtitulo",
        texto: "3. Redactar el mensaje de seguimiento",
      },
      {
        tipo: "parrafo",
        texto:
          "Le das el contexto de la fila y le pedís un mensaje breve, cordial y con una pregunta concreta. Es mejor que cada seguimiento aporte algo, como una duda resuelta o un dato útil, en lugar del clásico «¿viste mi presupuesto?». Leelo, ajustalo con tu voz y enviálo vos. Hay más ideas en [IA para ventas: presupuestos y seguimiento de clientes](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes).",
      },
      {
        tipo: "subtitulo",
        texto: "4. Ordenar la semana",
      },
      {
        tipo: "parrafo",
        texto:
          "Una vez por semana, copiá las filas abiertas y pedile al asistente que las ordene por prioridad según el tiempo desde el último contacto y el estado, y que te proponga la lista de a quién escribir primero. Tomá la lista como una sugerencia: vos sabés cuáles clientes son más importantes y cuáles tienen urgencia que la planilla no refleja.",
      },
      {
        tipo: "subtitulo",
        texto: "La rutina de 30 minutos por semana",
      },
      {
        tipo: "lista",
        items: [
          "**Minutos 0 a 5:** pasar a la planilla las consultas nuevas de la semana, con ayuda del asistente.",
          "**Minutos 5 a 10:** marcar los estados que cambiaron (ganadas, perdidas, en espera).",
          "**Minutos 10 a 25:** revisar las filas con próximo paso vencido y escribir o llamar. Un mensaje redactado con IA y leído por vos lleva dos minutos.",
          "**Minutos 25 a 30:** fijar la fecha del próximo paso en cada fila que se movió.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Elegí un día y un horario fijos, como el lunes a las 9, y respetalos. El método funciona por constancia: treinta minutos semanales sostenidos rinden más que cuatro horas una vez por trimestre. Si trabajan varias personas, una reunión de quince minutos, con la planilla proyectada, alcanza para repartir los casos.",
      },
      {
        tipo: "subtitulo",
        texto: "Reglas para cuidar los datos de los clientes",
      },
      {
        tipo: "lista",
        items: [
          "**Pegá en el asistente sólo lo necesario.** Para redactar un seguimiento no hace falta el DNI ni la dirección. Cambiá o tapá lo que no hace falta.",
          "**Usá cuentas de la empresa,** no personales, y revisá las condiciones del plan sobre el uso de datos para entrenar modelos.",
          "**La planilla es un registro de personas:** cuidá quién la puede abrir. Compartila sólo con quienes la necesitan, y quitá el acceso cuando alguien se va.",
          "**Datos personales:** en Argentina rige la Ley de Protección de Datos Personales. Pedí sólo lo que necesitás, informá para qué lo usás y atendé los pedidos de baja. Mirá [es seguro subir datos de la empresa a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir",
      },
      {
        tipo: "parrafo",
        texto:
          "Con la planilla ya podés ver datos que antes no tenías. Contá, por mes: cuántas consultas entraron, cuántas pasaron a presupuesto, cuántas se ganaron y cuánto tardó la primera respuesta. Después de dos o tres meses vas a notar de qué canal vienen los clientes que sí compran y en qué etapa se caen más. Es información para decidir dónde invertir tiempo, y no necesita ningún sistema.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cuándo pasar a un CRM?",
      },
      {
        tipo: "lista",
        items: [
          "**Hay más de tres o cuatro personas** cargando y viendo la planilla, y se pisan o duplican.",
          "**El volumen superó lo manejable:** más de unas pocas decenas de consultas nuevas por semana.",
          "**Necesitás recordatorios automáticos,** secuencias de mensajes o integración con WhatsApp y con el mail.",
          "**Querés informes** que la planilla no da con comodidad, como ventas por vendedor o por canal en el tiempo.",
          "**La rutina ya está instalada:** si el equipo no sostiene una planilla, tampoco va a sostener un CRM.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando llegue ese momento, la planilla te da una ventaja: ya sabés qué datos necesitás, qué etapas usás y cómo trabaja tu equipo, así que vas a poder elegir y configurar el sistema con criterio, y migrar el historial con un archivo.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: una empresa de climatización con cuatro vendedores",
      },
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** es un escenario armado, con datos de ejemplo. Una empresa de instalación de aires acondicionados recibe consultas por WhatsApp y por teléfono, y cada vendedor las anota a su manera. En el pico de verano se pierden presupuestos sin seguimiento. Arman una planilla compartida con las nueve columnas y acuerdan una reunión de quince minutos los lunes.",
      },
      {
        tipo: "parrafo",
        texto:
          "Cada vendedor pega sus conversaciones en el asistente y obtiene una fila ordenada. En la primera revisión descubren que hay presupuestos de hace tres semanas sin ningún contacto posterior. Retoman los diez más grandes con mensajes breves redactados por la IA y corregidos por ellos. El método no promete resultados, pero convierte un olvido invisible en una lista de tareas con fecha.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Una planilla no queda chica enseguida?** Para la mayoría de las PyMEs que reciben unas pocas decenas de consultas por semana, no. Una planilla ordenada soporta miles de filas sin problema. Lo que se rompe antes es la disciplina de cargarla, no el archivo. Si ves que se llena de columnas extra y nadie la mira, es señal de que hay que simplificar, no de que necesitás un sistema más grande.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puede la IA llenar la planilla sola desde WhatsApp?** Se puede automatizar con herramientas de conexión entre aplicaciones, pero conviene hacerlo recién cuando el método manual funciona. Automatizar un proceso desordenado multiplica el desorden. Empezá copiando y pegando durante unas semanas, y mirá qué datos usás de verdad. Después evaluá una automatización; tenés una comparación en [Zapier, Make o n8n: cuál conviene a una PyME](/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago con las consultas que no responden?** Definí una regla de cierre, por ejemplo tres intentos en dos semanas con un mensaje distinto cada vez, y después pasá la fila a estado «en espera» con una fecha de revisión a los tres meses. Un último mensaje amable, del estilo «te dejo mis datos por si más adelante lo necesitás», suele funcionar bien. Es preferible cerrar con respeto que insistir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para clientes que ya compraron?** Sí, y es una de las mejores aplicaciones. Agregá una hoja de clientes con fecha de la última compra y un recordatorio de recontacto según tu rubro: cuando vence un service, cuando se agota un insumo, antes de la temporada. La IA puede redactar mensajes personalizados que recuerden lo que compró cada uno. Vender a un cliente existente suele costar mucho menos que conseguir uno nuevo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si mi equipo no quiere llenar la planilla?** Preguntales por qué. Casi siempre es porque cargar datos les resulta una tarea extra sin beneficio. Mostrales que la IA les ahorra el trabajo de escribir, que la reunión de quince minutos reemplaza otras interrupciones y que la lista de a quién llamar les facilita el día. Si aun así no la usan, el problema es de método o de liderazgo, y un CRM tampoco lo resolvería.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo lleva armarlo?** Armar la planilla lleva una hora; cargar las consultas abiertas, otra o dos, según el volumen; y definir la rutina, unos minutos. En una semana podés tenerlo funcionando. Lo que cuesta es sostenerlo durante los primeros dos meses, hasta que se vuelve un hábito. Por eso conviene empezar con una sola persona o un solo equipo, y ampliar cuando el método ya demostró que sirve.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Agencia de Acceso a la Información Pública — Protección de datos personales",
            url: "https://www.argentina.gob.ar/aaip/datospersonales",
          },
        ],
      },
    ],
  },

  /* =================================================================
     8. EJEMPLO: CONSULTORIO
     ================================================================= */
  {
    slug: "ejemplo-clinica-consultorio-turnos-y-consultas-con-ia",
    titulo: "Un consultorio con tres profesionales y el teléfono siempre ocupado: cómo ordenar turnos y consultas con IA sin tocar datos de salud",
    tituloSeo: "Consultorio: turnos y consultas de pacientes con IA",
    categoria: "Casos",
    fecha: "2026-08-24",
    fechaLabel: "24 de agosto de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un consultorio privado con tres profesionales y una secretaria que atiende teléfono, mensajes y mostrador. Cómo se prepara una hoja de respuestas administrativas, qué redacta la IA, qué nunca se le consulta (diagnósticos, estudios, historias clínicas) y qué medir.",
    paraQuien: "responsables de consultorios, centros odontológicos, kinesiología, psicología y otros servicios de salud chicos de Argentina, y de cualquier servicio que trabaja con turnos.",
    claves: [
      "**La IA se usa para lo administrativo:** turnos, indicaciones generales, horarios, coberturas y recordatorios.",
      "**Nada clínico:** diagnósticos, resultados e historias clínicas no pasan por herramientas de uso general.",
      "**Los datos de salud son datos sensibles** y tienen reglas más estrictas de protección.",
      "**Cómo medir:** llamados perdidos, tiempo de respuesta y ausencias a turnos, antes y después.",
    ],
    img: "/images/blog/ejemplo-clinica-consultorio-turnos-y-consultas-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-clinica-consultorio-turnos-y-consultas-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que los cambies por los de tu consultorio.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un consultorio privado tiene tres profesionales y una secretaria. Entre llamados, mensajes de WhatsApp y personas en el mostrador, la secretaria casi no tiene un minuto sin interrupciones. Las consultas son siempre parecidas: «¿atienden mi obra social?», «¿qué estudios tengo que traer?», «¿puedo cambiar el turno del jueves?», «¿cuánto sale la consulta particular?». Cuando suena el teléfono y está ocupada, el paciente cuelga y a veces llama a otro consultorio.",
      },
      {
        tipo: "subtitulo",
        texto: "La regla de oro: la IA no toca nada clínico",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de elegir una herramienta, el consultorio fija un límite: la inteligencia artificial se usa **sólo para tareas administrativas**. Nada de diagnósticos, resultados de estudios, historias clínicas ni consejos médicos en un asistente de uso general. La razón es doble. Primero, un error en lo clínico puede hacer daño. Segundo, los datos de salud son datos sensibles: la Ley de Protección de Datos Personales les da un tratamiento especial, y las normas sobre historia clínica de los pacientes exigen confidencialidad y cuidado. Cargarlos en una herramienta externa sin garantías es un riesgo que el consultorio no necesita correr.",
      },
      {
        tipo: "tabla",
        titulo: "Qué se hace con IA y qué no",
        columnas: ["Tarea", "¿Con IA?", "Cómo"],
        filas: [
          ["Responder preguntas de horarios, ubicación, coberturas y cómo prepararse", "Sí, con hoja de respuestas", "La IA redacta desde un documento revisado por el consultorio"],
          ["Redactar recordatorios de turnos y mensajes de confirmación", "Sí", "Con un modelo de mensaje sin datos clínicos"],
          ["Ordenar la agenda y proponer horarios para reprogramar", "Sí, con confirmación", "Una persona confirma en el sistema de turnos"],
          ["Redactar el texto de las indicaciones generales de preparación de un estudio", "Sí, con revisión profesional", "El profesional aprueba el texto una vez, y queda fijo"],
          ["Interpretar síntomas, estudios o resultados", "No", "Siempre el profesional"],
          ["Cargar o resumir historias clínicas", "No", "Sólo en el sistema de gestión del consultorio"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "El primer paso: una hoja de respuestas administrativas",
      },
      {
        tipo: "parrafo",
        texto:
          "La secretaria y los profesionales anotan durante una semana cada pregunta que se repite y arman una hoja de dos páginas con las respuestas: horarios por profesional, obras sociales y prepagas que atienden, valor de la consulta particular y formas de pago, qué documentación llevar, cómo se cancela o reprograma un turno, cómo llegar y dónde estacionar, política de llegadas tarde y qué hacer ante una urgencia (siempre, derivar a una guardia). Cada respuesta la aprueba el responsable del consultorio.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esa hoja tiene que ser **público-administrativa**: nada de datos de pacientes ni de casos. Funciona igual que un cartel en la sala de espera, pero escrito de una vez y listo para usar. Con ella, un asistente de IA redacta respuestas completas, amables y coherentes, que la secretaria revisa y envía. Mirá la lógica general en [atención al cliente con IA: guía para WhatsApp, mail y redes](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes).",
      },
      {
        tipo: "subtitulo",
        texto: "Un mensaje de recordatorio sin datos clínicos",
      },
      {
        tipo: "cita",
        texto:
          "«Hola [nombre], te recordamos tu turno del [día] a las [hora] en [consultorio]. Si no podés venir, avisanos con 24 horas de anticipación respondiendo este mensaje para ofrecerle el horario a otra persona. Te esperamos».",
      },
      {
        tipo: "parrafo",
        texto:
          "Observá qué falta: no dice con qué profesional, ni para qué estudio o tratamiento. Si el mensaje se lee en una pantalla ajena o se reenvía, no revela nada sobre la salud de la persona. Es un criterio útil para todos los mensajes automáticos del consultorio: que se entiendan sin exponer información sensible.",
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Atención administrativa por día (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Consultas por día (teléfono y mensajes)", "50", "50"],
          ["Minutos promedio por consulta", "3", "1,5 (revisar y enviar)"],
          ["Minutos por día", "150", "75"],
          ["Llamados perdidos por día", "8", "4 (se reencauzan al mensaje)"],
          ["Ausencias a turnos por semana", "10", "7 (con recordatorio)"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Más de una hora diaria liberada para atender mejor a quien está en el mostrador, y menos pacientes que se pierden por un teléfono ocupado. Pero el indicador que más importa a un consultorio es otro: **cuántos turnos se pierden por ausencias**, porque cada hueco en la agenda es un ingreso que no vuelve. Por eso conviene medir las ausencias durante un mes antes de empezar y compararlas después.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se arma en cuatro semanas",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** anotar las preguntas repetidas y medir llamados perdidos y ausencias.",
          "**Semana 2:** escribir y aprobar la hoja de respuestas administrativas.",
          "**Semana 3:** probar con el asistente: treinta preguntas reales, con tres o cuatro trampa (por ejemplo, un paciente que describe síntomas y pide orientación; el asistente debe derivar al profesional o a la guardia).",
          "**Semana 4:** usarlo en el día a día, con la secretaria revisando cada respuesta, y revisar los números.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cuidados específicos de un servicio de salud",
      },
      {
        tipo: "lista",
        items: [
          "**Ante cualquier síntoma o urgencia,** la respuesta es siempre la misma: comunicarse con el profesional o dirigirse a una guardia. El asistente no orienta.",
          "**Nada de nombres ni diagnósticos juntos** en un mismo mensaje.",
          "**Consentimiento y aviso:** si los mensajes automáticos recogen datos, informar para qué se usan y ofrecer una forma de pedir su baja.",
          "**Cuentas del consultorio,** con acceso sólo para quien las necesita, y contraseñas que se cambian cuando alguien se va.",
          "**Consulta con un especialista** en protección de datos de salud antes de conectar la IA con el sistema de turnos o con la historia clínica.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué puede salir mal",
      },
      {
        tipo: "parrafo",
        texto:
          "El principal riesgo es que alguien, por apuro, use el asistente para algo clínico: «resumime esta historia» o «¿qué puede significar este resultado?». Para evitarlo hay que decirlo de entrada, ponerlo por escrito y repetirlo. El segundo riesgo es que el asistente invente una cobertura o un precio. Por eso la hoja de respuestas es la única fuente, y cada cambio de obra social o de valor se actualiza el mismo día. Si ocurre un error, el protocolo está en [qué hacer cuando la IA se equivoca con un cliente](/blog/que-hacer-cuando-la-ia-se-equivoca-con-un-cliente).",
      },
      {
        tipo: "parrafo",
        texto:
          "Un tercer riesgo, menos evidente, es la costumbre: con el tiempo, el equipo se confía y deja de leer lo que sale. Para evitarlo, una vez por semana la responsable del consultorio revisa diez respuestas elegidas al azar y anota si hubo algún error o algún dato de más. Es una revisión de cinco minutos que mantiene la atención alta y permite corregir a tiempo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir",
      },
      {
        tipo: "lista",
        items: [
          "**Llamados no atendidos por día,** con el registro de la central telefónica o una anotación manual.",
          "**Tiempo hasta la primera respuesta** a un mensaje.",
          "**Ausencias a turnos** por semana, con y sin recordatorio.",
          "**Minutos diarios de la secretaria** dedicados a consultas repetidas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar ChatGPT para contestar mensajes de pacientes?** Para preguntas administrativas generales sí, siempre que el asistente no reciba datos de salud ni de identidad de los pacientes y que una persona revise la respuesta antes de enviarla. Para cualquier cosa que involucre síntomas, estudios o tratamientos, no. Conviene usar una cuenta del consultorio y revisar las condiciones del servicio sobre el uso de los datos. Ante dudas, consultá con un especialista en protección de datos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa con los datos de salud según la ley argentina?** La Ley 25.326 de Protección de los Datos Personales considera sensibles a los datos que revelan información de salud, y establece que nadie está obligado a proporcionarlos y que sólo pueden tratarse con las garantías que la norma prevé. Además, la Ley 26.529 regula los derechos del paciente y la historia clínica. Para decisiones concretas conviene el asesoramiento de un profesional del derecho especializado en la materia.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve la IA para recordar turnos?** Sí, y suele ser de lo más útil. Un recordatorio claro, enviado uno o dos días antes y con una forma fácil de cancelar, reduce las ausencias y permite ofrecer el horario a otra persona. La IA ayuda a redactar variantes del mensaje y a ordenar la lista de a quién escribir. El envío puede hacerse con las herramientas que ya tenga el sistema de turnos, sin mandar listas de pacientes a un asistente de uso general.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago con un paciente que escribe por una urgencia?** Tiene que haber una respuesta fija y visible: en una urgencia, comunicarse con el servicio de emergencias o ir a una guardia, y no esperar la respuesta del consultorio. El asistente no evalúa gravedad ni orienta. Si el mensaje parece urgente, la secretaria o el profesional lo atienden de inmediato. Conviene que la hoja de respuestas incluya el texto de derivación aprobado por los profesionales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo lleva armarlo?** Entre tres y cuatro semanas, con unas pocas horas de trabajo repartidas: la mayor parte del tiempo es escribir y aprobar la hoja de respuestas y probar el asistente. No hay que comprar sistemas ni cambiar el programa de turnos. Después se necesita una revisión mensual de treinta minutos para actualizar coberturas, valores y horarios. Si cambia la información y nadie actualiza la hoja, el asistente repite lo viejo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para otros servicios con turnos?** Sí. El esquema es el mismo para una peluquería, un taller, un estudio contable o un gimnasio: una hoja de respuestas, recordatorios claros, reprogramaciones con confirmación humana y una regla de lo que no se hace con IA. En salud, el límite clínico es más estricto, pero la lógica de preparar la información, probar y medir es idéntica. Para empezar, mirá [por dónde empezar a implementar IA en una empresa](/blog/por-donde-empezar-a-implementar-ia-en-una-empresa).",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Ley 26.529 de Derechos del Paciente, Historia Clínica y Consentimiento Informado (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/160000-164999/160432/norma.htm",
          },
          {
            label: "Agencia de Acceso a la Información Pública — Protección de datos personales",
            url: "https://www.argentina.gob.ar/aaip/datospersonales",
          },
        ],
      },
    ],
  },

  /* =================================================================
     9. EJEMPLO: INMOBILIARIA
     ================================================================= */
  {
    slug: "ejemplo-inmobiliaria-fichas-y-consultas-con-ia",
    titulo: "Una inmobiliaria con sesenta propiedades y treinta consultas por día: cómo ordenar fichas y primeras respuestas con IA",
    tituloSeo: "Inmobiliaria: fichas de propiedades y consultas con IA",
    categoria: "Casos",
    fecha: "2026-08-25",
    fechaLabel: "25 de agosto de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: una inmobiliaria chica que publica en varios portales y recibe consultas por WhatsApp y mail. Cómo se arma una ficha única por propiedad, qué redacta la IA (descripciones y primeras respuestas), qué confirma siempre una persona (precio, disponibilidad y condiciones) y qué medir.",
    paraQuien: "dueños y corredores de inmobiliarias chicas y medianas de Argentina, y de cualquier negocio que publica productos únicos en varios lugares y responde las mismas preguntas.",
    claves: [
      "**El punto de partida es una ficha única por propiedad,** con datos verificados, de la que salen todas las publicaciones.",
      "**La IA redacta** descripciones, títulos y primeras respuestas; **una persona confirma** precio, disponibilidad y condiciones.",
      "**Se evita el error clásico:** datos distintos en cada portal, o propiedades ya alquiladas que siguen publicadas.",
      "**Cómo medir:** tiempo hasta la primera respuesta, visitas coordinadas por consulta y consultas sin respuesta.",
    ],
    img: "/images/blog/ejemplo-inmobiliaria-fichas-y-consultas-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-inmobiliaria-fichas-y-consultas-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que los cambies por los de tu inmobiliaria.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Una inmobiliaria con tres corredores administra unas sesenta propiedades en venta y alquiler. Las publica en su sitio, en dos portales y en redes. Cada vez que cambia un precio o se alquila un departamento, hay que corregirlo en cuatro lugares, y a veces alguno queda desactualizado. Las consultas llegan por todos lados, y las preguntas se repiten: «¿sigue disponible?», «¿aceptan mascotas?», «¿cuánto son las expensas?», «¿se puede ver mañana?». Quien consulta suele escribirle a varias inmobiliarias a la vez, y el que contesta primero suele quedarse con la visita.",
      },
      {
        tipo: "subtitulo",
        texto: "El primer paso no es la IA: es una ficha única por propiedad",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de usar cualquier herramienta, la inmobiliaria arma una **ficha única** para cada propiedad, en una planilla compartida o en una hoja por propiedad. Tiene siempre los mismos campos: dirección y barrio, tipo, metros cubiertos y descubiertos, ambientes, antigüedad, estado, precio y moneda, expensas, servicios, si acepta mascotas, requisitos de garantía en alquileres, fecha de última verificación y quién la verificó. Esa ficha es la única fuente de verdad: todo lo que se publica o se responde sale de ahí.",
      },
      {
        tipo: "parrafo",
        texto:
          "La columna que más ayuda es **fecha de última verificación**. Si una ficha lleva más de quince días sin revisarse, se marca en amarillo en la propia planilla (o con un aviso en la columna de estado) y alguien llama al propietario para confirmar. Así se evita uno de los problemas que más enojan a quien consulta: preguntar por una propiedad que ya no está.",
      },
      {
        tipo: "tabla",
        titulo: "Qué hace la IA y qué confirma siempre una persona",
        columnas: ["Tarea", "Quién la hace"],
        filas: [
          ["Redactar el título y la descripción de la publicación a partir de la ficha", "La IA redacta; el corredor revisa que coincida con la ficha"],
          ["Adaptar el texto a cada portal (largo, formato, tono)", "La IA; el corredor revisa"],
          ["Responder «¿sigue disponible?» y preguntas con respuesta en la ficha", "La IA redacta el borrador; una persona confirma disponibilidad antes de enviar"],
          ["Precio, rebajas y negociación", "Una persona, siempre"],
          ["Condiciones de contrato, garantías y requisitos legales", "Una persona, con asesoramiento profesional"],
          ["Descripción de fotos y detección de datos incompletos en la ficha", "La IA propone; una persona decide"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "De la ficha a la publicación",
      },
      {
        tipo: "parrafo",
        texto:
          "Con la ficha completa, el corredor la pega en el asistente y pide un texto con una estructura fija. Un pedido que funciona:",
      },
      {
        tipo: "cita",
        texto:
          "«Con los datos de esta ficha, redactá una descripción de unas 120 palabras para un portal inmobiliario, en español rioplatense, tono cálido y concreto. Mencioná sólo lo que figure en la ficha. No agregues adjetivos que no puedas respaldar con datos (por ejemplo, no digas “luminoso” si la ficha no lo indica). Si falta algún dato importante para quien busca, listalo al final como pregunta para el corredor».",
      },
      {
        tipo: "parrafo",
        texto:
          "La última instrucción es útil: el asistente señala qué le falta a la ficha (¿tiene cochera?, ¿cuánto son las expensas?), en lugar de inventar. Y la regla de «sólo lo que figure en la ficha» evita las exageraciones que luego generan reclamos. En una operación inmobiliaria, una descripción equivocada sobre metros, estado o servicios puede convertirse en un problema serio, así que cada texto lo lee el corredor antes de publicar.",
      },
      {
        tipo: "subtitulo",
        texto: "Primeras respuestas, rápido y sin inventar",
      },
      {
        tipo: "parrafo",
        texto:
          "Para las consultas, el corredor pega la pregunta junto con la ficha de la propiedad y pide un borrador de respuesta. El asistente contesta con los datos que hay, y para lo que no figura dice «lo confirmo y te escribo». Antes de enviar, el corredor verifica la disponibilidad. Una respuesta de 30 segundos revisada vale más que una perfecta a las 24 horas. Es la misma lógica que explicamos en [ejemplo: hotel pequeño y consultas de huéspedes con IA](/blog/ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "También se puede armar un mensaje para coordinar la visita con tres horarios posibles, un recordatorio el día anterior y un seguimiento después de la visita, con una pregunta concreta («¿qué te pareció?, ¿querés que te muestre otras opciones en la misma zona?»). Para ordenar ese seguimiento, la planilla del artículo [seguimiento de clientes sin CRM, con IA y una planilla](/blog/seguimiento-de-clientes-sin-crm-con-ia-y-una-planilla) sirve tal cual.",
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Consultas y publicaciones (supuesto)",
        columnas: ["", "Antes", "Después"],
        filas: [
          ["Consultas por día", "30", "30"],
          ["Minutos por consulta", "5", "2,5 (revisar y enviar)"],
          ["Minutos por día", "150", "75"],
          ["Tiempo para publicar una propiedad nueva", "60 minutos", "25 minutos (ficha + texto revisado)"],
          ["Tiempo hasta la primera respuesta", "Horas", "Dentro de la hora en horario de atención"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "El tiempo que se libera es útil, pero el indicador clave para una inmobiliaria es **cuántas consultas se convierten en una visita coordinada**. Una respuesta rápida y concreta no cierra una operación, pero aumenta las chances de que la persona venga a ver la propiedad. Por eso conviene contar, antes y después, cuántas consultas terminan en visita.",
      },
      {
        tipo: "subtitulo",
        texto: "Fotos, planos y videos",
      },
      {
        tipo: "parrafo",
        texto:
          "Los asistentes pueden mirar las fotos de la propiedad y sugerir descripciones de ambientes, o detectar qué falta: si no hay foto de la cocina o del baño, es una buena señal para pedir más material. También sirve para armar el texto del pie de cada imagen en los portales. Lo que nunca debe hacerse es usar IA para modificar fotos de forma que cambie cómo se ve la propiedad: agregar muebles, quitar defectos o cambiar el cielo. Es engañoso, afecta la confianza y, además, puede generar reclamos por publicidad engañosa.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuidados específicos del rubro",
      },
      {
        tipo: "lista",
        items: [
          "**Datos de propietarios e inquilinos.** No pegues nombres, documentos ni direcciones particulares de personas en el asistente si no hace falta. Para escribir un mensaje, alcanza con el primer nombre.",
          "**Precios en dólares o pesos:** que figure siempre la moneda y la fecha de verificación, y que el asistente no convierta ni actualice valores por su cuenta.",
          "**Condiciones del contrato:** los requisitos de garantía, los plazos y las cláusulas los explica una persona. La IA puede ayudar a redactar un resumen, pero no reemplaza el asesoramiento legal.",
          "**Datos personales de quienes consultan:** pedí sólo lo necesario, informá para qué se usan y cuidá quién accede a la planilla. Mirá [es seguro subir datos de la empresa a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt).",
          "**Discriminación:** el asistente no debe filtrar ni orientar a los interesados según su origen, edad, género u otra característica. Las respuestas son iguales para todas las personas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se arma en tres semanas",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** definir los campos de la ficha, cargar las diez propiedades más consultadas y medir el estado actual (tiempo de respuesta, consultas sin responder, visitas por consulta).",
          "**Semana 2:** completar el resto de las fichas, redactar las descripciones con IA y revisarlas, y publicar con un único criterio en todos los portales.",
          "**Semana 3:** usar el método para las consultas del día a día y comparar los números con los de la semana 1.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué puede salir mal",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo más probable es que la ficha se desactualice: se alquiló una propiedad y nadie la sacó, o cambió el precio y sólo se corrigió en un portal. Por eso la fecha de verificación y la persona responsable son parte esencial del método. Lo segundo es que el asistente use un adjetivo o un dato que no estaba en la ficha. La regla «sólo lo que figura» y la lectura del corredor antes de publicar lo evitan. Y lo tercero es no medir: sin los números de antes, nadie sabe si el cambio sirvió. Para esto último, [cómo medir si la IA sirve en una PyME](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo publicar descripciones escritas por IA en los portales?** Sí, siempre que el contenido sea veraz, coincida con la ficha y lo revise una persona. Los portales exigen que la información sea correcta, y vos sos responsable de lo que se publica. Conviene evitar textos genéricos: pedile al asistente que use los datos propios de cada propiedad, como la orientación, la cercanía a servicios y el estado, para que las publicaciones se distingan de las de otras inmobiliarias.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede decirle a un interesado cuánto vale una propiedad?** No debería. El valor y su negociación son decisión del propietario y del corredor, y dependen de factores que cambian. Un asistente puede ayudar a ordenar datos de propiedades comparables que vos le des, para que prepares una tasación, pero el número final es tuyo. Si el asistente estima un precio por su cuenta, puede inventarlo, y un valor equivocado genera problemas con los propietarios.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta conviene usar?** Para empezar, un asistente de uso general en una cuenta de la inmobiliaria, junto con una planilla compartida. Algunos programas de gestión inmobiliaria incorporan funciones de IA para redactar publicaciones o responder consultas; puede valer la pena probarlas si ya trabajás con uno. Antes de comprar nada, hacé la ficha única y medí. Con ese orden, vas a poder comparar herramientas con criterio, usando la [grilla de 8 preguntas para comparar herramientas de IA](/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para propiedades en alquiler temporario o comercial?** Sí. El método es el mismo: una ficha con los datos que se preguntan en cada caso, textos redactados desde la ficha y respuestas revisadas. Cambian los campos: en un alquiler temporario importan la capacidad, las reglas de la casa y la disponibilidad por fechas; en un local comercial, los metros, la habilitación y el tipo de actividad permitida. Armá una ficha distinta para cada tipo de propiedad.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que las publicaciones se desactualicen?** Con una persona responsable, una fecha de verificación en cada ficha y una revisión semanal de las que llevan más de quince días sin una nueva verificación. Cuando una propiedad se alquila o se vende, se marca en la ficha y se baja de todos los portales el mismo día. La IA puede ayudarte a listar qué fichas están vencidas y a redactar el mensaje de consulta al propietario, pero la verificación la hace una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué datos de los interesados puedo guardar?** Los que necesites para atenderlos, como nombre, contacto y qué buscan, y nada más. Informá para qué los usás y ofrecé una forma de pedir la baja. No cargues documentos ni información financiera en un asistente de uso general. Si vas a guardar estos datos en una base propia, la Ley de Protección de Datos Personales tiene requisitos de registro y de seguridad; consultá con quien asesora a tu inmobiliaria.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Ley 24.240 de Defensa del Consumidor (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/0-4999/638/norma.htm",
          },
          {
            label: "Agencia de Acceso a la Información Pública — Protección de datos personales",
            url: "https://www.argentina.gob.ar/aaip/datospersonales",
          },
        ],
      },
    ],
  },

  /* =================================================================
     10. EJEMPLO: RESTAURANTE
     ================================================================= */
  {
    slug: "ejemplo-restaurante-resenas-proveedores-y-carta-con-ia",
    titulo: "Un restaurante con veinte mesas y mil tareas a la vez: reseñas, pedidos a proveedores y carta con IA",
    tituloSeo: "Restaurante: reseñas, proveedores y carta con IA",
    categoria: "Casos",
    fecha: "2026-08-26",
    fechaLabel: "26 de agosto de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Un ejemplo armado, con supuestos a la vista: un restaurante de veinte mesas donde el dueño también hace compras y atiende las redes. Cómo la IA ayuda con tres tareas concretas (responder reseñas, preparar pedidos a proveedores y mantener la carta y sus descripciones), qué sigue siendo siempre humano (cocina, alérgenos y precios) y qué medir.",
    paraQuien: "dueños y encargados de restaurantes, bares, cafeterías y locales gastronómicos de Argentina, y de cualquier negocio de atención al público que responde reseñas y compra a varios proveedores.",
    claves: [
      "**Tres tareas, no una revolución:** reseñas, pedidos a proveedores y carta.",
      "**Las reseñas se responden con voz propia:** la IA propone, el dueño aprueba y firma.",
      "**Alérgenos, ingredientes y precios** los confirma siempre una persona de la cocina.",
      "**Cómo medir:** minutos semanales dedicados, reseñas respondidas y faltantes de mercadería.",
    ],
    img: "/images/blog/ejemplo-restaurante-resenas-proveedores-y-carta-con-ia.jpg",
    imgLabel: "/images/blog/ejemplo-restaurante-resenas-proveedores-y-carta-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "**Aclaración:** este es un ejemplo armado. No es un cliente nuestro ni tiene resultados medidos. Los números son supuestos para que los cambies por los de tu local.",
      },
      {
        tipo: "subtitulo",
        texto: "La situación",
      },
      {
        tipo: "parrafo",
        texto:
          "Un restaurante de veinte mesas, con un dueño que también cocina algunos días, un encargado de salón y cinco personas más entre cocina y atención. El dueño hace las compras, arma la carta, contesta los mensajes de las redes y mira las reseñas cuando le queda un rato, o sea casi nunca. Las reseñas sin responder se acumulan, los pedidos a los proveedores se hacen de memoria y a veces falta algo un sábado a la noche, y los platos del día se anotan a mano en una pizarra.",
      },
      {
        tipo: "subtitulo",
        texto: "Tres tareas para empezar, y nada más",
      },
      {
        tipo: "parrafo",
        texto:
          "El error más común en un negocio gastronómico es querer «implementar IA» en todo. Conviene elegir tareas chicas, repetidas y que se hagan fuera del servicio, cuando hay tiempo para revisar. En este ejemplo son tres: responder reseñas, preparar pedidos a proveedores y mantener la carta y sus descripciones. La cocina, el trato en el salón y todo lo que sucede en pleno servicio siguen siendo humanos.",
      },
      {
        tipo: "tabla",
        titulo: "Qué se hace con IA y qué no",
        columnas: ["Tarea", "¿Con IA?", "Quién decide"],
        filas: [
          ["Responder reseñas en Google y otras plataformas", "Sí, como borrador", "El dueño o el encargado aprueban y firman"],
          ["Preparar la lista de pedido a cada proveedor", "Sí, a partir de lo que falta", "Quien compra revisa cantidades"],
          ["Redactar descripciones de platos para la carta y las redes", "Sí, con la receta como fuente", "La cocina confirma ingredientes y alérgenos"],
          ["Precios de la carta", "No", "El dueño"],
          ["Alérgenos, ingredientes y aptitud (sin TACC, vegano, etc.)", "No inventar nunca", "La cocina, con la receta a la vista"],
          ["Atención en el salón y reclamos de mesa", "No", "El equipo, en el momento"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Tarea 1: responder las reseñas",
      },
      {
        tipo: "parrafo",
        texto:
          "Las reseñas son la vidriera del local: mucha gente decide dónde comer mirando las estrellas y leyendo cómo respondió el dueño. Contestar bien lleva tiempo y cuesta encontrar las palabras, sobre todo ante una crítica injusta. Acá la IA ayuda bien: el dueño pega la reseña y pide un borrador con su tono. Un pedido que funciona:",
      },
      {
        tipo: "cita",
        texto:
          "«Sos el dueño de un restaurante familiar en Santa Fe. Respondé esta reseña en dos o tres frases, con tono cálido y directo, sin frases hechas. Agradecé, mencioná un detalle concreto de lo que dijo la persona y, si hay una queja, reconocela sin ponerte a la defensiva y ofrecé una forma de resolverlo (escribir a [mail] o llamar al [teléfono]). No prometas descuentos ni compensaciones. No uses signos de exclamación en exceso».",
      },
      {
        tipo: "parrafo",
        texto:
          "El dueño lee el borrador, lo ajusta con sus palabras y lo publica con su nombre. Para las críticas serias, como una intoxicación, una discusión con el personal o un cobro mal hecho, **no se usa el borrador automático**: se averigua qué pasó, y se responde de manera personal y breve, invitando a hablar por un canal privado. Y nunca se publican datos del cliente ni detalles de lo ocurrido en su mesa.",
      },
      {
        tipo: "parrafo",
        texto:
          "Una ayuda extra: una vez por mes, el dueño pega las últimas treinta reseñas y le pide al asistente que agrupe lo que se repite: qué elogian, qué critican, en qué días. Es un resumen de lo que piensan los clientes, que de otro modo nadie leería completo. Si varios mencionan la demora de los viernes, ya sabés en qué trabajar.",
      },
      {
        tipo: "subtitulo",
        texto: "Tarea 2: pedidos a proveedores sin depender de la memoria",
      },
      {
        tipo: "parrafo",
        texto:
          "Hoy el pedido se hace «mirando la heladera». La alternativa es simple: una planilla con los productos, el proveedor de cada uno, la cantidad habitual por día de la semana y el stock mínimo. El encargado cuenta lo que hay al cierre, anota las cantidades y pega la planilla en el asistente con un pedido fijo: que arme un mensaje por proveedor con lo que falta para llegar a la cantidad habitual, ordenado por producto, con el tono y el saludo que usa la casa.",
      },
      {
        tipo: "lista",
        items: [
          "**Una hoja por proveedor,** con días de entrega, horario límite para pedir y mínimo de compra.",
          "**El asistente propone, quien compra decide.** Si hay un evento o un feriado, las cantidades las ajusta una persona.",
          "**Se anotan los faltantes del servicio:** si un sábado faltó algo, queda registrado y se sube el stock mínimo.",
          "**Se compara cada tanto:** pegar las dos o tres últimas facturas de un producto y pedir una comparación de precios por unidad. Hay ideas en [comparar presupuestos de proveedores con IA](/blog/comparar-presupuestos-de-proveedores-con-ia).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con esto no se automatiza la compra, se ordena. Y se evita el clásico: el viernes a las 16 descubrir que no hay lo que se necesita para el fin de semana y que el proveedor ya cerró el pedido.",
      },
      {
        tipo: "subtitulo",
        texto: "Tarea 3: la carta y las descripciones de platos",
      },
      {
        tipo: "parrafo",
        texto:
          "Describir los platos con ganas lleva tiempo, y una carta con descripciones flojas o desparejas vende menos. El dueño pasa la receta de cada plato, con ingredientes y forma de preparación, y pide una descripción de unas veinte palabras, con un estilo definido: cálida, concreta y sin adjetivos exagerados. El resultado sirve para la carta, para la pizarra del día y para las publicaciones en redes.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con una regla central: **el asistente describe sólo lo que figura en la receta.** Si la receta no dice que lleva frutos secos, la descripción no puede mencionarlos ni omitirlos sin consultar. Los alérgenos son un tema de seguridad: la información la confirma la cocina leyendo la receta real, la completa a mano si hace falta, y recién entonces se publica. No se le pregunta a la IA «¿esto es apto para celíacos?»: puede contestar con seguridad algo equivocado, y las consecuencias para una persona alérgica pueden ser graves. Ante cualquier duda, se consulta con quien cocina, y al cliente se le avisa con honestidad.",
      },
      {
        tipo: "subtitulo",
        texto: "Las cuentas, con supuestos a la vista",
      },
      {
        tipo: "tabla",
        titulo: "Tareas administrativas por semana (supuesto)",
        columnas: ["Tarea", "Antes (minutos)", "Después (minutos)"],
        filas: [
          ["Responder reseñas (15 por semana)", "120", "45"],
          ["Armar pedidos a proveedores", "150", "75"],
          ["Escribir la carta y las novedades del día en redes", "90", "40"],
          ["Total semanal", "360", "160"],
        ],
        fuente: "Supuestos de ejemplo; no son resultados medidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Unas tres horas y media por semana que el dueño puede dedicar a lo que más importa en un restaurante: estar en el salón, probar los platos y conversar con los clientes. Con este tipo de supuestos hay que ser prudentes: los números reales se miran durante un mes, cronometrando cada tarea antes de usar IA y después. Si querés una guía para hacerlo, mirá [cómo calcular cuánto tiempo ahorra una tarea con IA](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se arma en tres semanas",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** medir cuántos minutos lleva cada tarea y cuántas reseñas están sin responder. Armar la planilla de proveedores.",
          "**Semana 2:** responder las reseñas pendientes con borradores revisados, y armar los dos primeros pedidos con la planilla.",
          "**Semana 3:** redactar las descripciones de cinco platos con las recetas, con confirmación de la cocina, y volver a medir los tiempos.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cuidados específicos del rubro",
      },
      {
        tipo: "lista",
        items: [
          "**Alérgenos y dietas:** nunca los define la IA. Se toman de la receta y los confirma la cocina.",
          "**Reseñas:** que no suenen robotizadas. Si todas las respuestas empiezan igual, los clientes lo notan. Variá y poné siempre un detalle real.",
          "**Reseñas falsas o pagadas:** no las pidas ni las generes con IA. Las plataformas las penalizan y dañan la confianza.",
          "**Datos de clientes y reservas:** no pegues listas de reservas con nombres y teléfonos en un asistente de uso general.",
          "**Precios:** no los cambia ni los sugiere la IA sola. Los define el dueño con los costos a la vista.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir",
      },
      {
        tipo: "lista",
        items: [
          "**Minutos semanales** de las tres tareas, antes y después.",
          "**Reseñas sin responder** al cierre de cada semana.",
          "**Faltantes de mercadería** durante el servicio, contados en una planilla.",
          "**Tendencia de las reseñas:** estrellas promedio y temas que se repiten, mes a mes.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Está bien responder las reseñas con ayuda de una IA?** Sí, si lo que se publica refleja lo que pensás y lo firmás vos. Una respuesta clara y respetuosa, aunque haya tenido ayuda para redactarla, es mejor que ninguna. Lo que conviene evitar son las respuestas idénticas y los mensajes que no mencionan nada del comentario. Leé siempre el borrador, agregá un detalle real de lo que dijo la persona y cambiá lo que no suene a tu local.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puede la IA armar el menú del día o sugerir platos?** Puede proponer ideas a partir de lo que tengas en stock o de la temporada, y es una ayuda para romper la rutina. Pero la decisión depende de costos, capacidad de la cocina y de lo que tus clientes piden, cosas que sólo conocés vos. Usala como una conversación para generar opciones, y quedate con las que cierran en números y en trabajo. Y siempre revisá los ingredientes y alérgenos con la receta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para un bar o una cafetería chica, con una o dos personas?** Sí, quizás más todavía, porque ahí el tiempo es el recurso más escaso. Las reseñas, los pedidos y las publicaciones de redes pueden resolverse con una rutina corta, como veinte minutos por la mañana, con un asistente y las plantillas guardadas. Empezá por la tarea que más te pesa, y no sumes otra hasta que la primera esté funcionando con comodidad.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usarla para responder mensajes de reservas por WhatsApp?** Se puede, con cuidado. Lo que la IA puede hacer es redactar respuestas con los horarios, la dirección y las condiciones de reserva, siempre desde un texto que vos escribiste y aprobaste. La disponibilidad de mesas la confirma una persona mirando el libro de reservas. Y no pegues listados de clientes en el asistente. Para las ideas generales, mirá [atención al cliente con IA: guía para WhatsApp, mail y redes](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago si el equipo de cocina desconfía de la IA?** Empezá por las tareas que no tocan su trabajo, como las reseñas o los pedidos, y mostrá que les saca papeleo sin invadir la cocina. Dejá claro que los alérgenos y las recetas son de ellos y que el asistente no decide nada ahí. Muchas resistencias bajan cuando ven que el pedido a proveedores sale ordenado y que ya no falta nada un sábado a la noche. Más en [por qué un equipo no quiere usar IA](/blog/empleados-no-quieren-usar-ia-por-que-y-que-hacer).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay que avisarle a los clientes que usamos IA?** Para las reseñas y las publicaciones, no es necesario aclararlo cuando una persona las revisa y las firma, igual que cuando alguien te ayuda a escribir un texto. Lo importante es que lo publicado sea cierto. Si algún día usás un asistente que conversa directamente con los clientes, por ejemplo para reservas, conviene presentarlo como asistente automático y ofrecer siempre un camino hacia una persona.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 24.240 de Defensa del Consumidor (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/0-4999/638/norma.htm",
          },
          {
            label: "Ley 25.326 de Protección de los Datos Personales (Infoleg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm",
          },
          {
            label: "Anthropic — Reduce hallucinations (documentación)",
            url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations",
          },
        ],
      },
    ],
  },
];
