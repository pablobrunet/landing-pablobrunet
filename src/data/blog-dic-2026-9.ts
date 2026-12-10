/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 9) — GUÍAS PRINCIPALES (3 de 3)
   Mismo formato que la parte 7.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";
const NADIA = "https://nadia.ar/investigacion/encuesta-pymes.html";

export const blogDic9: Post[] = [
  /* =================================================================
     G11 — ERRORES COMUNES AL IMPLEMENTAR IA
     ================================================================= */
  {
    slug: "errores-comunes-al-implementar-ia-en-una-pyme",
    titulo: "Los 12 errores más comunes al implementar IA en una PyME y cómo evitarlos (2026)",
    tituloSeo: "12 errores al implementar IA en una PyME (2026)",
    categoria: "Adopción",
    fecha: "2026-10-13",
    fechaLabel: "13 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Los errores que más vemos cuando una PyME argentina incorpora inteligencia artificial: empezar por la herramienta, probar todo a la vez, no medir, no escribir reglas, depender de una sola persona y otros siete. Para cada uno, cómo se nota, cuánto cuesta y qué hacer en su lugar.",
    paraQuien: PARA + " Sirve tanto para quien está por empezar como para quien ya empezó y siente que no avanza.",
    claves: [
      "**Los tres más caros:** empezar por la herramienta en vez de la tarea, no medir antes y después, y que todo dependa de una sola persona.",
      "**El más común:** muchas pruebas abiertas a la vez y ninguna cerrada con una decisión.",
      "**El más peligroso:** confiar en lo que escribe la IA sin verificar, sobre todo números, precios y fechas.",
      "**El antídoto:** un método simple —ordenar, elegir, probar, decidir— con un responsable y fechas de cierre.",
    ],
    img: "/images/blog/errores-comunes-al-implementar-ia-en-una-pyme.jpg",
    imgLabel: "/images/blog/errores-comunes-al-implementar-ia-en-una-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La mayoría de las PyMEs argentinas que usan IA no avanzan más allá de la prueba. Según la [encuesta nacional de nadIA](" + NADIA + "), el 56% de las que la usan sigue en etapa de prueba, sin procesos para llevarla al trabajo diario; sólo el 4% tiene un presupuesto específico y el 3,3%, una política escrita. No es falta de interés. Es que hay errores que se repiten en casi todas las empresas, y que se pueden evitar si se los conoce antes.",
      },
      {
        tipo: "parrafo",
        texto:
          "Estos son los doce que más vemos en las empresas que acompañamos, ordenados más o menos en el orden en que aparecen.",
      },
      {
        tipo: "subtitulo",
        texto: "1. Empezar por la herramienta y no por la tarea",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** la conversación empieza con «¿ChatGPT o Gemini?» y no con «¿qué tarea nos come más tiempo?». **Qué cuesta:** licencias que nadie usa y un equipo que no sabe para qué las tiene. **Qué hacer:** hacer primero el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero) y elegir la herramienta después, según la tarea.",
      },
      {
        tipo: "subtitulo",
        texto: "2. Probar todo a la vez",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** cinco iniciativas abiertas, ninguna cerrada, y la sensación de que «estamos haciendo un montón con IA» sin poder decir qué cambió. **Qué cuesta:** atención dispersa y cansancio del equipo. **Qué hacer:** un límite de dos o tres pruebas en curso. Lo explicamos en [cinco iniciativas de IA abiertas y ninguna cierra](/blog/limite-de-iniciativas-de-ia-en-curso).",
      },
      {
        tipo: "subtitulo",
        texto: "3. No medir antes de empezar",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** al mes alguien pregunta si sirvió y nadie sabe, porque nadie anotó cuánto llevaba la tarea antes. **Qué cuesta:** decisiones por intuición y discusiones sin datos. **Qué hacer:** antes de cada prueba, medir el tiempo actual de la tarea y la cantidad de errores. Ver [cómo calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "4. Pruebas sin fecha de cierre",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** una prueba que empezó hace cuatro meses y «sigue en curso». **Qué cuesta:** formas de trabajar que se instalan sin que nadie las haya aprobado, o que se abandonan sin que nadie lo diga. **Qué hacer:** cada prueba con una fecha en el calendario y una decisión al final: adoptar, ajustar o descartar. Ver [la pregunta que hay que hacerse antes de empezar cualquier prueba](/blog/cuando-abandonar-una-prueba-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "5. Confiar en la IA sin verificar",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** un presupuesto enviado con un precio viejo, un correo a un cliente con un dato inventado, un informe con una suma mal hecha. **Qué cuesta:** plata y, sobre todo, confianza de los clientes. **Qué hacer:** todo lo que sale de la empresa pasa por una persona, y todo número se verifica en la fuente. La [lista de control de siete puntos](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia) ayuda.",
      },
      {
        tipo: "subtitulo",
        texto: "6. No escribir reglas sobre datos",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** cada persona sube a la herramienta que quiere lo que quiere, incluyendo datos de clientes en cuentas personales gratuitas. **Qué cuesta:** un riesgo legal y de reputación que nadie dimensionó. **Qué hacer:** una [política de uso de IA de una página](/blog/politica-de-uso-de-ia-en-una-pagina), conocida por todos.",
      },
      {
        tipo: "subtitulo",
        texto: "7. Que todo dependa de una sola persona",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** «de la IA se ocupa Juan». Cuando Juan se va de vacaciones, nada funciona. **Qué cuesta:** todo lo construido, el día que esa persona se va. **Qué hacer:** instrucciones escritas en una biblioteca compartida y al menos dos personas que sepan usar cada cosa. Ver [si el experto en IA se va, se cae todo](/blog/adopcion-de-ia-sin-depender-de-una-persona).",
      },
      {
        tipo: "subtitulo",
        texto: "8. Capacitar sin tareas",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** el equipo hizo un curso, quedó entusiasmado y a los dos meses nada cambió. **Qué cuesta:** el curso y la oportunidad. **Qué hacer:** capacitación por puesto, sobre tareas reales. Ver la [guía de capacitación en IA por puesto](/blog/capacitacion-en-ia-por-puesto-que-tiene-que-saber-cada-rol).",
      },
      {
        tipo: "subtitulo",
        texto: "9. La dirección mira de afuera",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** el dueño dice «quiero que hagan algo con IA» y no participa de ninguna decisión. **Qué cuesta:** pruebas que no se cierran porque nadie tiene autoridad para decidir. **Qué hacer:** una hora cada quince días de la dirección para revisar y decidir. Ver [el cuello de botella de la IA está en la oficina de dirección](/blog/liderazgo-en-la-era-de-la-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "10. Automatizar el desorden",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** se automatiza la carga de pedidos, pero la lista de precios tiene tres versiones y los códigos de producto no coinciden. **Qué cuesta:** errores que antes eran ocasionales ahora pasan a toda velocidad. **Qué hacer:** [ordenar planillas y carpetas](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia) antes de automatizar.",
      },
      {
        tipo: "subtitulo",
        texto: "11. Cambiar de herramienta con cada lanzamiento",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** en noviembre salieron GPT-6.2, Claude Fable 5.2, Gemini 4 Neon y Grok Bot 1.0, y el equipo probó un poco de cada uno. **Qué cuesta:** nadie aprende ninguna a fondo y se paga más de una suscripción. **Qué hacer:** elegir una herramienta principal, revisar la decisión una vez por trimestre y [auditar las suscripciones](/blog/auditar-suscripciones-de-ia-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "12. Ignorar los miedos del equipo",
      },
      {
        tipo: "parrafo",
        texto:
          "**Cómo se nota:** el equipo usa la IA a escondidas o directamente no la usa, y nadie pregunta por qué. **Qué cuesta:** resistencia silenciosa que frena todo. **Qué hacer:** hablar del tema de frente: qué va a cambiar en cada puesto y qué no. Ver [tu equipo no quiere usar IA](/blog/empleados-no-quieren-usar-ia-por-que-y-que-hacer) y [tu puesto no va a desaparecer: se va a reescribir](/blog/como-cambian-los-roles-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Los doce, en una tabla",
      },
      {
        tipo: "tabla",
        titulo: "Error, señal y antídoto",
        columnas: ["Error", "Señal", "Qué hacer"],
        filas: [
          ["Empezar por la herramienta", "«¿ChatGPT o Gemini?»", "Mapa de tareas primero"],
          ["Probar todo a la vez", "Cinco pruebas abiertas", "Máximo dos o tres"],
          ["No medir", "«¿Sirvió?» sin respuesta", "Medir antes de empezar"],
          ["Pruebas sin cierre", "«Sigue en curso» hace meses", "Fecha y decisión"],
          ["Confiar sin verificar", "Un precio viejo enviado", "Revisión humana siempre"],
          ["Sin reglas de datos", "Datos en cuentas personales", "Política de una página"],
          ["Una sola persona", "«De eso se ocupa Juan»", "Biblioteca compartida"],
          ["Capacitar sin tareas", "Curso olvidado", "Capacitación por puesto"],
          ["Dirección afuera", "Pruebas sin decisión", "Una hora cada quince días"],
          ["Automatizar el desorden", "Errores más rápidos", "Ordenar antes"],
          ["Cambiar de herramienta", "Un poco de cada una", "Una principal, revisión trimestral"],
          ["Ignorar miedos", "Uso a escondidas", "Hablar de frente"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si reconocés tres o más en tu empresa, no es una mala noticia: es el punto de partida más común. El [Método INTEGRA](/programa-integra) está pensado justamente para corregirlos en orden: ordenar el punto de partida, elegir qué probar primero, probar en el trabajo real y decidir dejando todo andando.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo usar esta lista en tu empresa",
      },
      {
        tipo: "parrafo",
        texto:
          "Leé los doce errores con dos o tres personas que participen en la IA de la empresa y marcá, para cada uno, si les pasó, si les está pasando o si no aplica. Los que están pasando ahora son la prioridad: elegí uno, decidí qué cambiar esta semana y quién se ocupa. Repetí el ejercicio cada tres meses. Casi todas las empresas tienen dos o tres de estos errores al mismo tiempo, y corregirlos rinde más que sumar cualquier herramienta nueva.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si sólo podés corregir uno esta semana, empezá por el tercero: medir antes de empezar. Sin esa medición, todos los demás errores son más difíciles de ver.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si el equipo no se pone de acuerdo sobre cuál de los doce está pasando, es una buena señal de que falta medir: los números suelen cortar esa discusión en una semana, sin necesidad de opiniones ni de culpables.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es el error más común al implementar IA en una empresa?** Empezar por la herramienta en lugar de la tarea. La conversación arranca con qué asistente contratar y no con qué tarea de la empresa conviene mejorar primero. El resultado suele ser una suscripción que pocos usan y un equipo que no sabe para qué la tiene. El orden correcto es listar las tareas, elegir una y recién ahí elegir la herramienta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por qué tantas PyMEs se quedan en la etapa de prueba con la IA?** Porque las pruebas no tienen fecha de cierre ni una medición previa, porque se abren muchas a la vez y porque la dirección no participa de las decisiones. Según la encuesta nacional de nadIA, el 56% de las PyMEs argentinas que usan IA sigue en etapa de prueba. Salir de ahí requiere método, no más herramientas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que la IA cometa errores con mis clientes?** Con una regla simple: nada de lo que escribe la IA sale de la empresa sin que una persona lo lea, y todo número, precio o fecha se verifica en la fuente original. Además, conviene indicarle en las instrucciones que no complete datos que faltan, sino que los marque. Un dato vacío que alguien completa es mucho mejor que uno inventado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si la persona que sabe de IA se va de la empresa?** Si no hay nada escrito, se pierde buena parte de lo construido. Por eso conviene que cada instrucción que funciona quede guardada en una biblioteca compartida, con el nombre de la tarea y un ejemplo de resultado, y que al menos dos personas sepan usar cada cosa. Hay que hacerlo antes de que la persona avise que se va.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas pruebas de IA conviene tener al mismo tiempo?** En una PyME de 5 a 50 personas, dos o tres como máximo. Con más, la atención se dispersa, ninguna se cierra y el equipo se cansa. Es mejor cerrar dos pruebas bien, con medición y una decisión, que tener seis abiertas durante meses. Las ideas nuevas se anotan en una lista y se prueban cuando se libera un lugar.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "nadIA (UTDT y Fundar) — Encuesta nacional sobre adopción de IA en pequeñas y medianas empresas argentinas", url: NADIA },
        ],
      },
    ],
  },

  /* =================================================================
     G12 — 25 INSTRUCCIONES LISTAS
     ================================================================= */
  {
    slug: "25-instrucciones-para-chatgpt-listas-para-usar-en-una-pyme",
    titulo: "25 instrucciones para ChatGPT listas para usar en una PyME, por área (2026)",
    tituloSeo: "25 instrucciones para ChatGPT listas para una PyME",
    categoria: "Herramientas",
    fecha: "2026-10-10",
    fechaLabel: "10 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Veinticinco instrucciones (prompts) para copiar, adaptar y usar en ChatGPT, Claude o Gemini en las tareas de todos los días de una PyME argentina: ventas, atención al cliente, administración, compras, recursos humanos y dirección. Cada una con qué datos darle y qué revisar antes de usar el resultado.",
    paraQuien: PARA + " Funcionan igual en ChatGPT, Claude o Gemini.",
    claves: [
      "**Cómo usarlas:** copiá la instrucción, reemplazá lo que está entre corchetes y adjuntá los datos que pide.",
      "**Todas tienen una regla en común:** no inventar lo que falta, sino marcarlo para que una persona lo complete.",
      "**Las que más rinden:** borrador de presupuestos, seguimiento de presupuestos, respuestas tipo, comparación de proveedores e informe mensual.",
      "**Guardá las que te sirvan** en la biblioteca del equipo, con un ejemplo de resultado, para que no dependan de una persona.",
    ],
    img: "/images/blog/25-instrucciones-para-chatgpt-listas-para-usar-en-una-pyme.jpg",
    imgLabel: "/images/blog/25-instrucciones-para-chatgpt-listas-para-usar-en-una-pyme.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La diferencia entre una respuesta mediocre y una buena casi nunca está en la herramienta: está en cómo se le pide. Estas 25 instrucciones (lo que en inglés se llama «prompts») salen de las tareas que más vemos repetirse en las PyMEs que acompañamos. Están escritas para copiar, reemplazar lo que está entre corchetes y usar. Funcionan en ChatGPT, Claude o Gemini.",
      },
      {
        tipo: "parrafo",
        texto:
          "Tres reglas antes de empezar: **no subas datos sensibles a cuentas personales** (ver [es seguro subir datos de tu empresa a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt)), **revisá todo lo que vaya a un cliente** y **guardá las que te funcionen** en la [biblioteca de IA del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona). Si querés escribir las tuyas, usá la [plantilla en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Ventas (6)",
      },
      {
        tipo: "lista",
        items: [
          "**1. Borrador de presupuesto.** «Con el pedido del cliente, la lista de precios y los dos presupuestos de ejemplo adjuntos, armá el borrador con el mismo formato. Usá sólo precios de la lista. Si falta un dato, dejalo entre corchetes con la pregunta para el cliente.»",
          "**2. Seguimiento de presupuestos.** «De la planilla adjunta, listá los presupuestos enviados hace más de 7 días sin respuesta. Para cada uno, redactá un mensaje de WhatsApp corto y distinto, según el producto y el monto. No ofrezcas descuentos.»",
          "**3. Preparar una visita.** «Con el historial de compras y las notas adjuntas de [cliente], haceme un resumen de una página: qué compra, qué dejó de comprar, qué quedó pendiente la última vez y tres preguntas para hacerle.»",
          "**4. Clientes que bajaron sus compras.** «Con la planilla de ventas por cliente y por mes, listá los clientes que bajaron más de 30% sus compras entre el primer y el segundo semestre. Indicá la fila de donde sale cada dato.»",
          "**5. Responder una objeción de precio.** «Un cliente dice que nuestro precio es más caro que la competencia. Estos son nuestros diferenciales: [lista]. Redactá tres respuestas posibles, cordiales y sin desacreditar a la competencia.»",
          "**6. Descripción de producto.** «Con estos datos del producto [datos], escribí una descripción de 80 a 120 palabras para la web. Usá sólo los datos que te di. Si falta algo importante para un comprador, decímelo al final.»",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Atención al cliente (5)",
      },
      {
        tipo: "lista",
        items: [
          "**7. Agrupar preguntas frecuentes.** «Estos son mensajes de clientes del último mes, sin datos personales. Agrupalos por tema y ordená los temas de más a menos frecuente, con un ejemplo de cada uno.»",
          "**8. Respuestas tipo.** «Para cada una de estas preguntas frecuentes [lista], escribí una respuesta de no más de 4 líneas, en tono cordial y rioplatense, usando sólo esta información: [datos del negocio].»",
          "**9. Reclamo difícil.** «Un cliente escribió este reclamo [mensaje]. Lo que pasó fue: [explicación]. Lo que podemos ofrecer es: [solución]. Redactá una respuesta que reconozca el problema, explique sin excusas y proponga la solución.»",
          "**10. Traducir una consulta técnica a lenguaje simple.** «Explicale a un cliente sin conocimientos técnicos qué significa esto [texto técnico], en no más de 5 líneas y con un ejemplo.»",
          "**11. Mensaje de demora.** «Tenemos un atraso de [días] en las entregas por [motivo]. Redactá un mensaje para los clientes afectados que avise, pida disculpas y diga la nueva fecha. Sin prometer nada que no esté en este texto.»",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Administración (5)",
      },
      {
        tipo: "lista",
        items: [
          "**12. Cobranzas.** «Con la planilla de facturas pendientes, agrupá las vencidas por cliente con días de atraso y monto total. Redactá un recordatorio cordial para atrasos de menos de 10 días y uno firme, con fecha propuesta, para más de 30.»",
          "**13. Datos de facturas.** «De las facturas adjuntas, extraé proveedor, número, fecha, neto, impuestos y total en una tabla. Marcá las filas donde el total no coincida con la suma de neto e impuestos.»",
          "**14. Informe mensual.** «Con las planillas adjuntas de ventas, cobranzas y gastos de este mes y el anterior, escribí un informe de una página: qué pasó, qué cambió, qué llama la atención y tres puntos para decidir.»",
          "**15. Gastos recurrentes.** «Del resumen de tarjeta de los últimos tres meses, listá los gastos que se repiten, agrupados por rubro, y marcá los que subieron más de 20% o los que no tienen un nombre claro.»",
          "**16. Explicar un número a la dirección.** «Este indicador [dato] cambió de [valor] a [valor]. Con estos datos [planilla], proponé tres explicaciones posibles y qué habría que mirar para confirmar cada una.»",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Compras y operaciones (3)",
      },
      {
        tipo: "lista",
        items: [
          "**17. Comparar cotizaciones.** «Armá una tabla comparando estas tres cotizaciones [adjuntas] por precio, plazo de entrega, forma de pago, garantía y condiciones. Marcá lo que no está claro en cada una.»",
          "**18. Pedido a proveedor.** «Redactá un pedido formal a [proveedor] con estos productos y cantidades [lista], fecha de entrega [fecha] y condiciones [condiciones]. Claro y sin ambigüedades.»",
          "**19. Procedimiento escrito.** «Esta es la transcripción de cómo [persona] explica [tarea]. Convertila en un procedimiento paso a paso, con lo que hay que tener antes de empezar, los pasos numerados y los errores comunes.»",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Recursos humanos (3)",
      },
      {
        tipo: "lista",
        items: [
          "**20. Aviso de búsqueda.** «Escribí un aviso para [puesto] en una PyME de [rubro] de [cantidad] personas en [ciudad]. Tareas: [lista]. Requisitos: [lista]. Máximo 200 palabras, sin frases genéricas.»",
          "**21. Preguntas de entrevista.** «Con este aviso [aviso], proponé 10 preguntas de entrevista basadas en situaciones reales del puesto, y qué respuesta mostraría que la persona sabe hacer el trabajo.»",
          "**22. Manual de inducción.** «Con esta transcripción de cómo es una semana en el puesto [texto], armá un manual de inducción: primer día, primera semana, primer mes y preguntas frecuentes.»",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Dirección (3)",
      },
      {
        tipo: "lista",
        items: [
          "**23. Preparar una reunión importante.** «Mañana me reúno con [quién] para [objetivo]. Estos son los datos que tengo [datos]. Ordename los puntos a tratar, las preguntas que me pueden hacer y qué datos llevar.»",
          "**24. Poner a prueba una decisión.** «Estoy pensando en [decisión]. Estos son los números [datos]. ¿Qué estoy pasando por alto? Dame los tres riesgos principales y qué dato necesitaría para descartarlos.»",
          "**25. Resumen de la semana.** «Con estas notas de reuniones y estos pendientes [texto], armá una lista de lo decidido esta semana, quién es responsable de cada cosa y para cuándo.»",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo sacarles más provecho",
      },
      {
        tipo: "parrafo",
        texto:
          "**Guardalas en un proyecto.** En ChatGPT o Claude, creá un proyecto por área con la instrucción, la lista de precios o los documentos que necesita, y un ejemplo de resultado bueno. Así no hay que repetir todo cada vez. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos). En Gemini, las [skills reemplazan a los Gems](/blog/skills-de-gemini-reemplazan-gems-equipo).",
      },
      {
        tipo: "parrafo",
        texto:
          "**Medí las que más usás.** Elegí las tres que más se usan y medí cuánto tiempo ahorran. Con eso sabés dónde está el valor y podés justificar lo que pagás. Ver [cómo medir si la IA le sirve a tu PyME](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**Mejoralas con el uso.** Cada vez que una respuesta sale mal, preguntate qué le faltó a la instrucción y agregalo. Una instrucción buena es una instrucción que se corrigió varias veces. Las instrucciones sueltas son un buen comienzo; ordenarlas como sistema de trabajo del equipo es lo que hacemos en el [Programa INTEGRA](/programa-integra).",
      },
      {
        tipo: "parrafo",
        texto:
          "Una última recomendación: cuando adaptes una instrucción y funcione bien con diez casos reales, guardala con un nombre claro en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona), junto con un ejemplo de resultado bueno.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un prompt o instrucción para ChatGPT?** Es el texto con el que le pedís algo a la herramienta de IA. Una buena instrucción tiene cuatro partes: contexto (quién sos y para qué es), la tarea concreta, el formato en que querés el resultado y qué hacer si falta información. Cuanto más clara la instrucción y mejores los datos que adjuntás, mejor y más consistente es la respuesta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Estas instrucciones funcionan en Claude y Gemini?** Sí. Están escritas en lenguaje común, sin trucos específicos de una herramienta, así que funcionan en ChatGPT, Claude y Gemini. Puede haber diferencias en el estilo de las respuestas o en cómo cada una maneja archivos grandes. Si tu equipo usa más de una herramienta, conviene probar las instrucciones más importantes en las dos y quedarse con la que mejor responde.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por qué todas dicen que no invente lo que falta?** Porque es el error más peligroso de la IA en una empresa: completar con datos plausibles pero falsos, como un precio, una medida o una fecha. Pidiéndole que marque lo que falta, una persona lo completa con el dato real. Un campo vacío se nota y se corrige; un dato inventado puede llegar a un cliente sin que nadie lo detecte.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Dónde conviene guardar las instrucciones que funcionan?** En un lugar compartido por el equipo: un documento, una carpeta de Drive o, mejor, proyectos de ChatGPT o Claude por área, con la instrucción, los archivos que necesita y un ejemplo de buen resultado. Lo importante es que no queden en el historial de una persona, porque cuando esa persona falta o se va, el conocimiento se pierde.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar estas instrucciones con datos de clientes?** Sí, con un plan de trabajo como ChatGPT Business, Claude Team o Gemini en Workspace, que no usan los datos para entrenar por defecto y permiten administrar cuentas. En cuentas personales gratuitas conviene no subir datos de clientes o borrar los datos personales antes. Lo ideal es que la empresa tenga escrito qué datos se pueden subir y dónde.",
      },
    ],
  },

  /* =================================================================
     G13 — CONSULTOR DE IA PARA PYMES
     ================================================================= */
  {
    slug: "consultor-de-ia-para-pymes-argentina-que-hace-como-elegirlo",
    titulo: "Consultor de IA para PyMEs en Argentina: qué hace, cómo cobra y cómo elegirlo (guía 2026)",
    tituloSeo: "Consultor de IA para PyMEs en Argentina (guía 2026)",
    categoria: "Decisiones",
    fecha: "2026-10-30",
    fechaLabel: "30 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Qué hace un consultor de inteligencia artificial para PyMEs, en qué se diferencia de un curso, de una agencia de automatizaciones o de un desarrollador, cómo suelen cobrar, qué resultados pedir y qué señales indican que conviene seguir buscando. Una guía honesta, escrita por consultores.",
    paraQuien: PARA + " Sirve si estás evaluando contratar ayuda externa para incorporar IA, sea con nosotros o con otros.",
    claves: [
      "**Qué hace:** ayuda a decidir qué tareas mejorar con IA, a probarlas con método y a que el equipo pueda seguir solo. No es lo mismo que un curso ni que un desarrollo.",
      "**Cómo cobra:** por hora, por proyecto, por programa cerrado o por abono mensual. Para una PyME, lo más previsible es un programa con plazo y entregables.",
      "**Qué pedir por escrito:** qué queda al final, en cuánto tiempo, cómo se mide y qué pasa después.",
      "**Señales de alerta:** promesas de automatizarlo todo en una semana, ninguna pregunta sobre tu negocio y nada escrito al terminar.",
    ],
    img: "/images/blog/consultor-de-ia-para-pymes-argentina-que-hace-como-elegirlo.jpg",
    imgLabel: "/images/blog/consultor-de-ia-para-pymes-argentina-que-hace-como-elegirlo.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En 2026, en Argentina, cualquiera puede presentarse como consultor de IA. Hay excelentes profesionales, y también gente que hizo un curso hace tres meses. Para el dueño de una PyME es difícil distinguir. Esta guía explica qué hace un consultor de IA, cómo suele cobrar y cómo elegir, con una aclaración por delante: **nosotros somos consultores de IA para PyMEs**, así que leé esto sabiendo de dónde viene. Tratamos de escribir lo que le diríamos a un amigo que está evaluando contratar a otro.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hace un consultor de IA (y qué no)",
      },
      {
        tipo: "parrafo",
        texto:
          "Un consultor de IA para PyMEs ayuda a responder tres preguntas: **qué tareas de la empresa conviene mejorar con IA, cómo probarlas sin desperdiciar tiempo y cómo lograr que el equipo siga solo**. Su trabajo mezcla relevamiento, priorización, acompañamiento en las pruebas, capacitación sobre tareas reales y ayuda para decidir con números.",
      },
      {
        tipo: "tabla",
        titulo: "Consultor, curso, agencia o desarrollador",
        columnas: ["", "Qué te da", "Cuándo conviene"],
        filas: [
          ["Curso de IA", "Conocimiento general de las herramientas", "Para que el equipo llegue con una base"],
          ["Agencia de automatizaciones", "Automatizaciones armadas", "Cuando ya sabés exactamente qué automatizar"],
          ["Desarrollador", "Software a medida", "Cuando la tarea requiere conectarse con tus sistemas"],
          ["Consultor de IA", "Método para decidir qué hacer, probarlo y sostenerlo", "Cuando sabés que querés usar IA pero no por dónde empezar"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "No son excluyentes. Muchas veces un buen recorrido incluye un poco de cada uno. Lo importante es saber qué estás comprando.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo suelen cobrar",
      },
      {
        tipo: "tabla",
        titulo: "Formas de cobro habituales",
        columnas: ["Forma", "Cómo funciona", "A favor", "A mirar"],
        filas: [
          ["Por hora", "Se paga cada hora de trabajo", "Flexible", "Difícil de prever el total"],
          ["Por proyecto", "Precio cerrado por un entregable", "Previsible", "Que el entregable esté bien definido"],
          ["Programa cerrado", "Plazo fijo, encuentros y entregables definidos", "Previsible y con método", "Que se adapte a tu empresa"],
          ["Abono mensual", "Acompañamiento continuo", "Continuidad", "Que haya resultados medibles cada mes"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para una PyME que empieza, lo más previsible suele ser un programa con plazo y entregables claros. Nuestro [Programa INTEGRA](/programa-integra), por ejemplo, dura 60 días, es remoto y tiene entregables definidos. Pero lo importante no es la forma de cobro sino que esté claro qué queda al final. Repasamos los costos completos de implementar IA —licencias, tiempo del equipo, ayuda externa— en [cuánto cuesta implementar IA en una PyME](/blog/cuanto-cuesta-implementar-ia-pyme-2026).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué pedir por escrito antes de contratar",
      },
      {
        tipo: "lista",
        items: [
          "**Qué queda al final.** Un documento, tareas funcionando, instrucciones guardadas, un equipo capacitado. Con nombre.",
          "**En cuánto tiempo.** Con fecha de inicio y de cierre.",
          "**Cómo se mide.** Qué número va a cambiar y cómo se va a medir antes y después.",
          "**Cuánto tiempo del equipo.** Horas por semana de cada persona y de la dirección.",
          "**Qué incluye y qué no.** Licencias, desarrollos, soporte posterior.",
          "**Qué pasa después.** Si el equipo puede seguir solo o queda dependiendo del consultor.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Tenemos una lista más larga en [diez preguntas para hacerle a quien te ofrezca implementar IA (incluidos nosotros)](/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Señales de que conviene seguir buscando",
      },
      {
        tipo: "lista",
        items: [
          "**Promete automatizar todo en una semana.** Se puede armar algo rápido, pero sin probarlo ni medirlo no dura.",
          "**No pregunta casi nada sobre tu negocio.** Si la propuesta podría ser para cualquier empresa, es un producto genérico.",
          "**Habla de herramientas antes que de tareas.** La herramienta es lo último que se decide.",
          "**No hay nada escrito al terminar.** Si todo queda en la cabeza del consultor, quedás dependiendo de él.",
          "**No sabe decir cómo se mide.** Sin medición, no hay forma de saber si sirvió.",
          "**Te asusta.** «Si no hacés esto ya, tu empresa desaparece». Las buenas decisiones no se toman con miedo.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Señales de que vas bien",
      },
      {
        tipo: "lista",
        items: [
          "**Te pregunta por tus tareas, tus números y tu equipo** antes de proponer nada.",
          "**Propone empezar chico,** con una o dos tareas, y medir.",
          "**Incluye a la dirección** en las decisiones, no sólo al equipo.",
          "**Deja todo escrito** y apunta a que el equipo siga solo.",
          "**Te dice cuándo algo no conviene,** aunque eso signifique vender menos.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Hace falta un consultor? Cuándo sí y cuándo no",
      },
      {
        tipo: "parrafo",
        texto:
          "**No hace falta** si en tu empresa hay alguien con tiempo, ganas y criterio para ordenar el tema, y la dirección lo acompaña. Con las guías de este blog —empezando por [cómo implementar IA en una PyME](/blog/como-implementar-inteligencia-artificial-en-una-pyme)— se puede avanzar mucho. **Conviene** cuando ya probaste por tu cuenta y no avanzás, cuando nadie tiene tiempo asignado, o cuando querés acortar el camino y evitar los [errores más comunes](/blog/errores-comunes-al-implementar-ia-en-una-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés charlarlo sin compromiso, ofrecemos una [Consultoría Estratégica Gratuita](/programa-integra): vemos en qué punto está tu empresa y qué conviene hacer primero, nos contrates o no.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se ve un buen primer mes de trabajo con un consultor",
      },
      {
        tipo: "parrafo",
        texto:
          "Si contratás a alguien para acompañar la implementación, el primer mes dice mucho de lo que viene. Estas son las señales de un arranque bien hecho:",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** conversa con la dirección y con quienes hacen las tareas, no sólo con el dueño. Pide ver cómo se trabaja hoy, no sólo qué herramientas se usan.",
          "**Semana 2:** entrega un mapa de tareas con tiempos estimados y una propuesta de por dónde empezar, con argumentos que entendés.",
          "**Semana 3:** la primera prueba arranca con una tarea concreta, una medición antes y un criterio de éxito escrito.",
          "**Semana 4:** hay una reunión con números, aunque sean parciales, y decisiones escritas.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si al terminar el primer mes sólo hay presentaciones, recomendaciones generales o licencias compradas, conviene hablarlo. Un buen acompañamiento se nota en tareas que cambian, no en documentos.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué tiene que quedar cuando el consultor se va",
      },
      {
        tipo: "lista",
        items: [
          "**Las fichas de cada tarea** con la instrucción, los datos que usa, qué se revisa y el error típico.",
          "**Las cuentas y automatizaciones a nombre de la empresa,** con accesos documentados.",
          "**Una persona interna que sostiene el método,** con la reunión semanal funcionando sin el consultor.",
          "**Una lista de próximas tareas** para probar, ordenada por prioridad.",
        ],
      },
      {
        tipo: "cita",
        texto:
          "La mejor señal de un buen consultor es que, al terminar, la empresa ya no lo necesita para la próxima tarea.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para preparar la conversación con cualquier proveedor, usá las [diez preguntas antes de contratar a quien implemente IA](/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia). Y para saber cuánto debería durar cada etapa, mirá [cuánto tarda implementar IA en una PyME](/blog/cuanto-tarda-implementar-ia-en-una-pyme-plazos-por-etapa).",
      },
      {
        tipo: "subtitulo",
        texto: "Consultor, capacitador o proveedor de software: no es lo mismo",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas ofertas se presentan como consultoría de IA, pero son cosas distintas. Un capacitador enseña a usar herramientas; un proveedor de software vende un producto y lo configura; un consultor acompaña a la empresa a elegir tareas, probarlas, medirlas y decidir. Las tres pueden servir, pero conviene saber cuál estás contratando, porque cada una deja algo distinto: conocimiento, una herramienta o una forma de trabajar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de firmar, pedí que la propuesta diga en una línea qué tipo de trabajo es y qué queda al terminar. Si la respuesta es «una herramienta configurada», es un proveedor de software. Si es «el equipo capacitado», es una capacitación. Si es «tareas funcionando, medidas y documentadas, con un método que el equipo sigue solo», es un acompañamiento. Las tres pueden tener sentido, pero conviene no pagar una esperando otra.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hace un consultor de inteligencia artificial para PyMEs?** Ayuda a la empresa a decidir qué tareas conviene mejorar con IA, a probarlas con método y medición, y a que el equipo pueda seguir solo. En la práctica, releva cómo trabaja la empresa, prioriza, acompaña las pruebas sobre tareas reales, capacita por puesto y ayuda a la dirección a decidir con números. No es lo mismo que dar un curso ni que programar un sistema.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cobra un consultor de IA en Argentina?** Depende mucho de la forma de trabajo: por hora, por proyecto cerrado, por programa con plazo fijo o por abono mensual. Más que comparar el precio por hora, conviene comparar qué queda al final, en cuánto tiempo y cuánto tiempo del equipo requiere. Pedí siempre una propuesta escrita con entregables, plazo y forma de medir los resultados.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo elijo un buen consultor de IA para mi empresa?** Fijate en si pregunta por tu negocio antes de proponer, si propone empezar chico y medir, si incluye a la dirección en las decisiones y si deja todo escrito para que el equipo siga solo. Desconfiá de las promesas de automatizarlo todo en una semana, de las propuestas genéricas y de quien no sabe explicar cómo se mide el resultado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué diferencia hay entre un consultor de IA y una agencia de automatizaciones?** La agencia arma automatizaciones que ya sabés que necesitás. El consultor ayuda a decidir qué conviene hacer, en qué orden y cómo medirlo, y trabaja para que el equipo aprenda a hacerlo. Si ya tenés claro qué automatizar, una agencia puede alcanzar. Si todavía no sabés por dónde empezar, primero conviene ordenar con un consultor.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo implementar IA en mi PyME sin un consultor?** Sí, si hay alguien en la empresa con tiempo asignado, criterio para ordenar el tema y apoyo de la dirección. Hay mucho material para avanzar solo. Un consultor conviene cuando ya probaste y no avanzás, cuando nadie tiene tiempo, o cuando querés acortar el camino evitando los errores que más se repiten. La decisión depende de tu situación, no de una regla general.",
      },
    ],
  },

  /* =================================================================
     G14 — IA EN LA EMPRESA FAMILIAR
     ================================================================= */
  {
    slug: "ia-en-la-empresa-familiar-segunda-generacion",
    titulo: "IA en la empresa familiar: cómo sumar a la segunda generación y a quien no quiere (guía 2026)",
    tituloSeo: "IA en la empresa familiar: guía práctica (2026)",
    categoria: "Liderazgo",
    fecha: "2026-11-02",
    fechaLabel: "2 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "En muchas PyMEs argentinas familiares, la IA llega de la mano de la segunda generación y choca con la forma de trabajar de los fundadores y de los empleados de años. Cómo convertir la IA en un proyecto compartido y no en una pelea generacional, con roles claros, pruebas chicas y resultados que convencen.",
    paraQuien: "dueños, socios e hijos o hijas que se suman a PyMEs familiares argentinas, de cualquier tamaño.",
    claves: [
      "**El conflicto típico:** la segunda generación quiere cambiar todo rápido y los fundadores sienten que se pone en duda cómo construyeron la empresa.",
      "**La salida:** empezar por un problema que el fundador reconoce, no por la herramienta que entusiasma a los jóvenes.",
      "**Roles claros:** quien conoce el negocio define qué se mejora y valida resultados; quien conoce la herramienta prueba y documenta.",
      "**Lo que convence:** números concretos de una prueba chica, no presentaciones sobre el futuro.",
    ],
    img: "/images/blog/ia-en-la-empresa-familiar-segunda-generacion.jpg",
    imgLabel: "/images/blog/ia-en-la-empresa-familiar-segunda-generacion.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La escena la vimos muchas veces. El hijo o la hija del fundador vuelve a la empresa familiar después de estudiar o de trabajar afuera, ve diez tareas que se podrían hacer mejor con IA y propone cambiarlas. El fundador escucha, asiente y no pasa nada. O peor: se ofende, porque siente que le están diciendo que lo que construyó durante treinta años está mal. Mientras tanto, los empleados de años miran de costado, esperando a ver quién gana.",
      },
      {
        tipo: "parrafo",
        texto:
          "**La IA no es el problema. El problema es que la IA se vuelve un terreno más de una conversación pendiente** entre generaciones. Esta guía propone cómo convertirla en un proyecto compartido.",
      },
      {
        tipo: "subtitulo",
        texto: "Por qué choca",
      },
      {
        tipo: "lista",
        items: [
          "**Lo que se cuestiona no es la herramienta, es la forma de trabajar.** Y esa forma de trabajar es la que hizo crecer la empresa.",
          "**Los tiempos son distintos.** Los jóvenes quieren ver cambios en semanas; los fundadores desconfían de lo rápido.",
          "**El lenguaje es distinto.** «Agentes», «automatizaciones», «conectores» suenan a moda para quien resolvió todo con criterio y teléfono.",
          "**Los empleados de años sienten que se pone en duda su experiencia,** y a veces su lugar. Lo tratamos en [tu equipo no quiere usar IA](/blog/empleados-no-quieren-usar-ia-por-que-y-que-hacer).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: empezar por un problema que el fundador reconoce",
      },
      {
        tipo: "parrafo",
        texto:
          "No empieces por la herramienta que te entusiasma. Empezá preguntándole al fundador: **¿qué es lo que más te molesta del día a día?** Las respuestas suelen ser concretas: «los presupuestos tardan mucho», «siempre se pierde algún pedido», «no sé cuánto le debemos a cada proveedor hasta fin de mes». Ese problema es el punto de partida, no el de la segunda generación.",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando la IA resuelve algo que el fundador ya quería resolver, deja de ser «la idea de los chicos» y pasa a ser una herramienta para su propio problema. Es el mismo principio de [del «el dueño quiere hacer algo con IA» a un plan ejecutable](/blog/el-dueno-quiere-hacer-algo-con-ia), pero al revés.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: repartir roles según lo que cada uno sabe",
      },
      {
        tipo: "tabla",
        titulo: "Quién hace qué",
        columnas: ["Rol", "Quién", "Qué hace"],
        filas: [
          ["Define qué se mejora", "Fundador o socio con más experiencia", "Elige el problema y el criterio de éxito"],
          ["Valida el resultado", "Quien mejor conoce la tarea (muchas veces, un empleado de años)", "Revisa si lo que sale está bien"],
          ["Prueba y documenta", "Segunda generación o quien maneje mejor la herramienta", "Arma la prueba, mide y escribe"],
          ["Decide", "La dirección, en conjunto", "Adopta, ajusta o descarta con los números"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Este reparto tiene una ventaja enorme: **el conocimiento de los años y el de la herramienta se necesitan mutuamente**. La IA sin el criterio de quien conoce el negocio produce errores convincentes. El criterio sin la herramienta sigue llevando el mismo tiempo de siempre.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: una prueba chica, con números",
      },
      {
        tipo: "parrafo",
        texto:
          "Elegí una sola tarea, medí cuánto lleva hoy, probala con IA durante dos a cuatro semanas y medí otra vez. Lo que convence a un fundador no es una presentación sobre el futuro de la IA: es ver que los presupuestos que tardaban dos días ahora salen en una hora, y que el empleado de veinte años los revisó y dijo que están bien. Lo contamos con números en [«probamos IA, no funcionó y lo cerramos en dos semanas»](/blog/descartar-una-iniciativa-de-ia-con-evidencia): cerrar una prueba que no sirvió también genera confianza.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: escribir lo que antes estaba en la cabeza",
      },
      {
        tipo: "parrafo",
        texto:
          "En muchas empresas familiares, el conocimiento crítico está en la cabeza del fundador: cómo se le cotiza a cada cliente, qué proveedor es confiable, qué hacer cuando pasa tal cosa. La IA ofrece una excusa ideal para escribirlo: grabar al fundador explicando cómo decide y convertirlo en procedimientos. **Es, además, el mejor trabajo de sucesión que se puede hacer**, y el fundador lo vive como reconocimiento, no como reemplazo. Ver [IA para recursos humanos: manuales e inducción](/blog/ia-para-recursos-humanos-pyme-busquedas-induccion-manuales).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: un ritmo que no dependa del entusiasmo",
      },
      {
        tipo: "parrafo",
        texto:
          "El entusiasmo inicial dura pocas semanas. Lo que sostiene el cambio es un ritmo: una [reunión semanal corta](/blog/reunion-semanal-de-adopcion-de-ia) donde se revisa qué se probó, qué resultó y qué se decide, con el fundador presente al menos una vez cada quince días. En esa reunión las decisiones se toman con números, lo que baja mucho la tensión: ya no es la opinión de uno contra la del otro.",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene evitar",
      },
      {
        tipo: "lista",
        items: [
          "**Presentar la IA como «lo que hay que hacer para no quedar afuera».** Genera rechazo.",
          "**Cambiar procesos sin consultar a quien los hace hace años.** Es la forma más rápida de que la prueba fracase.",
          "**Comprar herramientas antes de tener una tarea.** Ver [los errores más comunes al implementar IA](/blog/errores-comunes-al-implementar-ia-en-una-pyme).",
          "**Que la IA sea «el proyecto de los chicos».** Si no es de la empresa, se termina cuando ellos se cansan.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "A veces ayuda que alguien de afuera ordene la conversación. En el [Programa INTEGRA](/programa-integra) trabajamos con la dirección y el equipo juntos, justamente para que la IA sea un proyecto de la empresa y no de una generación.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo de cómo se reparten los roles",
      },
      {
        tipo: "parrafo",
        texto:
          "En una empresa familiar de distribución, el fundador conoce a cada cliente por su nombre y la hija que entró hace tres años maneja las planillas y las herramientas. La forma de trabajar con IA que funcionó fue repartir según lo que cada uno sabe:",
      },
      {
        tipo: "lista",
        items: [
          "**El fundador** define qué problema importa —en su caso, que los presupuestos tardaban días— y valida si el resultado está bien, porque sabe qué precio y qué condición acepta cada cliente.",
          "**La hija** arma la prueba: escribe la instrucción, carga la lista de precios y mide los tiempos.",
          "**El vendedor más antiguo** prueba los borradores con pedidos reales y dice qué le falta.",
          "**Los tres** se juntan quince minutos por semana a mirar los números.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "El fundador no tuvo que aprender a usar la herramienta para que funcionara, pero sí tuvo que participar. Y la hija no tuvo que convencerlo con discursos: le mostró presupuestos que salían en el día con los precios que él mismo habría puesto.",
      },
      {
        tipo: "subtitulo",
        texto: "Las conversaciones que conviene tener antes",
      },
      {
        tipo: "lista",
        items: [
          "**Qué no se toca:** las decisiones que el fundador quiere seguir tomando, dichas en voz alta.",
          "**Qué pasa con el tiempo que se libera,** sobre todo si hay empleados de muchos años.",
          "**Quién decide si algo se adopta o se corta,** para que no se convierta en una discusión familiar.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para estructurar esas conversaciones, sirven las siete preguntas de [«el dueño quiere hacer algo con IA»](/blog/el-dueno-quiere-hacer-algo-con-ia), aunque en este caso el que empuja sea la segunda generación.",
      },
      {
        tipo: "parrafo",
        texto:
          "En empresas familiares, el mayor riesgo no es técnico sino de vínculo: que una prueba que sale mal se lea como un fracaso de la generación nueva. Por eso conviene que las primeras pruebas sean chicas, con criterios escritos y acordados por todos antes de empezar.",
      },
      {
        tipo: "parrafo",
        texto:
          "También ayuda que el fundador vea los resultados con sus propios clientes: un presupuesto que salió más rápido para un cliente que conoce, una respuesta que le gustó a alguien de toda la vida. Los ejemplos con nombre convencen más que cualquier estadística o presentación.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo convenzo a mi padre o a mi madre de usar IA en la empresa familiar?** No intentes convencer con la herramienta. Preguntale qué problema del día a día le molesta más y proponé una prueba chica para resolver ese problema, con números de antes y después. Involucrá en la validación a quien mejor conoce la tarea. Lo que convence a un fundador son resultados concretos sobre algo que ya quería resolver.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué rol tiene la segunda generación en la adopción de IA?** Suele ser quien mejor maneja las herramientas, así que conviene que arme las pruebas, mida y documente. Pero el problema a resolver y el criterio de éxito los define quien conoce el negocio, y los resultados los valida quien conoce la tarea. Repartir así los roles evita que la IA se vuelva una disputa y aprovecha lo que sabe cada uno.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hago si los empleados de años no quieren usar IA?** Sumalos como validadores: nadie sabe mejor que ellos si lo que produce la IA está bien. Explicá de frente qué cambia en su puesto y qué no, y empezá por tareas que ellos mismos consideran pesadas. Cuando sienten que su experiencia es necesaria para que la IA funcione, la resistencia baja. Imponer la herramienta sin consultarlos suele terminar en uso a escondidas o en rechazo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede ayudar con la sucesión en una empresa familiar?** Sí, y es uno de sus usos más valiosos. Grabar al fundador explicando cómo decide —cómo cotiza, cómo elige proveedores, qué hace ante cada problema— y convertir eso en procedimientos escritos deja en la empresa un conocimiento que de otra forma se perdería. Además, el fundador suele vivirlo como un reconocimiento a su experiencia y no como un reemplazo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por dónde empieza una empresa familiar con la IA?** Por un problema concreto que la dirección reconoce, como presupuestos lentos, pedidos que se pierden o información que llega tarde. Se mide cuánto lleva hoy, se prueba con IA durante dos a cuatro semanas con roles claros y se decide con los números. Recién después se pasa a la siguiente tarea. Empezar chico y con resultados genera la confianza que hace falta.",
      },
    ],
  },
];
