/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 7) — GUÍAS PRINCIPALES (1 de 3)
   Guías largas con la palabra clave en el título, el año y el país.
   Estructura: "En resumen" → contexto con datos argentinos → pasos en el
   orden del Método INTEGRA (ordenar, elegir, probar, decidir) → errores
   comunes → preguntas frecuentes de 50 a 80 palabras → fuentes.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";
const NADIA = "https://nadia.ar/investigacion/encuesta-pymes.html";

export const blogDic7: Post[] = [
  /* =================================================================
     G1 — CÓMO USAR CHATGPT EN UNA PYME ARGENTINA, POR ÁREA
     ================================================================= */
  {
    slug: "como-usar-chatgpt-en-una-pyme-argentina-guia-por-area",
    titulo: "Cómo usar ChatGPT en una PyME argentina: guía por área, paso a paso (2026)",
    tituloSeo: "Cómo usar ChatGPT en una PyME argentina (guía 2026)",
    categoria: "Método",
    fecha: "2026-10-04",
    fechaLabel: "4 de octubre de 2026",
    lectura: "9 min de lectura",
    resumen:
      "Una guía práctica para usar ChatGPT en una PyME argentina área por área: ventas, atención al cliente, administración, compras, recursos humanos y dirección. Qué tareas conviene empezar a hacer con ChatGPT en cada una, con qué instrucciones, qué plan pagar y cómo evitar los errores que más vemos.",
    paraQuien: PARA + " No hace falta saber de tecnología: alcanza con conocer bien el trabajo de cada área.",
    claves: [
      "**Primero el área, después la herramienta:** elegí una tarea que se repite cada semana en un área, no «usar ChatGPT para todo».",
      "**Seis áreas, dos tareas cada una:** presupuestos y seguimiento en ventas, respuestas tipo en atención, conciliaciones y reportes en administración, y así.",
      "**Instrucciones guardadas:** cada tarea que funciona se escribe como instrucción y se guarda en un lugar compartido, para que no dependa de una persona.",
      "**Medir y decidir:** dos semanas por tarea, minutos ahorrados y errores, y una decisión al final. Así trabajamos en el Método INTEGRA.",
    ],
    img: "/images/blog/como-usar-chatgpt-en-una-pyme-argentina-guia-por-area.jpg",
    imgLabel: "/images/blog/como-usar-chatgpt-en-una-pyme-argentina-guia-por-area.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En casi todas las PyMEs argentinas que visitamos alguien ya usa ChatGPT. El problema no es la falta de uso: es que **cada uno lo usa a su manera, para cosas sueltas, y nada cambia en la empresa**. La [encuesta nacional de nadIA](" + NADIA + "), hecha por la Universidad Torcuato Di Tella y Fundar con apoyo del BID y la Fundación Observatorio PyME, lo muestra con números: el 41,6% de las PyMEs relevadas ya usa al menos una herramienta de IA, pero el 56% de las que la usan sigue en etapa de prueba, y sólo el 3,3% tiene una política escrita sobre cómo usarla.",
      },
      {
        tipo: "dato",
        valor: "56%",
        texto: "de las PyMEs argentinas que usan IA sigue en etapa de prueba, sin procesos para llevarla al trabajo de todos los días. Fuente: encuesta nacional de nadIA (UTDT y Fundar), 2026.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esta guía es para salir de esa etapa. No explica qué es ChatGPT —si lo necesitás, empezá por [ChatGPT para empresas: qué se puede hacer y qué no](/blog/chatgpt-para-empresas-que-se-puede-y-que-no)—: va directo a **qué tareas hacer con ChatGPT en cada área de una PyME**, con instrucciones de ejemplo, y a cómo ordenarlo para que el uso deje de ser individual.",
      },
      {
        tipo: "subtitulo",
        texto: "Antes de empezar: tres reglas que valen para todas las áreas",
      },
      {
        tipo: "lista",
        items: [
          "**Una tarea por vez, con nombre.** «Usar ChatGPT en ventas» no es una tarea. «Armar el primer borrador de cada presupuesto a partir del pedido del cliente» sí lo es.",
          "**Nada sale de la empresa sin que una persona lo lea.** ChatGPT redacta; una persona revisa y envía. Cualquier número, precio o fecha se verifica en la fuente.",
          "**Datos sensibles, con criterio.** Antes de pegar datos de clientes, sueldos o contratos, revisá qué plan usan y qué se puede subir. Lo explicamos en [es seguro subir datos de tu empresa a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Ventas: presupuestos y seguimiento",
      },
      {
        tipo: "parrafo",
        texto:
          "**Primer borrador de presupuestos.** Es la tarea donde más tiempo vemos ahorrar. Le das a ChatGPT el pedido del cliente, tu lista de precios y dos o tres presupuestos anteriores como modelo, y le pedís el borrador con el mismo formato. El vendedor revisa precios, plazos y condiciones antes de enviar. Lo contamos con un caso completo en [un taller metalúrgico que pasó de dos días a media hora por cotización](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "**Mensajes de seguimiento.** Muchos presupuestos se pierden porque nadie vuelve a escribir. Con la lista de presupuestos enviados hace más de una semana, ChatGPT puede redactar un mensaje de seguimiento distinto para cada cliente, según lo que se habló. El vendedor elige, ajusta y envía.",
      },
      {
        tipo: "cita",
        texto:
          "Sos asistente comercial de [empresa], que vende [rubro] en [ciudad]. Con el pedido del cliente y la lista de precios adjunta, armá el borrador del presupuesto con el formato de los ejemplos. Si falta un dato (medida, cantidad, plazo), no lo inventes: marcalo entre corchetes con la pregunta que hay que hacerle al cliente.",
      },
      {
        tipo: "subtitulo",
        texto: "Atención al cliente: respuestas tipo y reclamos",
      },
      {
        tipo: "parrafo",
        texto:
          "**Respuestas tipo para WhatsApp y correo.** Juntá las 20 preguntas que más se repiten —precios, envíos, horarios, garantía— y pedile a ChatGPT que te ayude a escribir una respuesta clara para cada una, en el tono de tu empresa. Esa lista se guarda y la usa todo el equipo. Es el primer paso antes de pensar en un bot. Lo desarrollamos en la [guía de atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes).",
      },
      {
        tipo: "parrafo",
        texto:
          "**Respuesta a reclamos difíciles.** Cuando llega un mensaje enojado, ChatGPT ayuda a ordenar la respuesta: reconocer el problema, explicar qué pasó y proponer una solución, sin sonar defensivo. Ojo: la solución la decide una persona; ChatGPT sólo ayuda a decirla bien.",
      },
      {
        tipo: "subtitulo",
        texto: "Administración: planillas, conciliaciones y reportes",
      },
      {
        tipo: "parrafo",
        texto:
          "**Analizar planillas.** Subí el resumen de ventas o de cobranzas del mes y preguntale qué clientes están atrasados, qué cambió respecto del mes anterior o dónde hay algo raro. Sirve para encontrar rápido dónde mirar; los números finales se verifican en la planilla original.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Armar el informe mensual para dirección.** Con los datos del mes, ChatGPT redacta un informe de una página: qué pasó, qué cambió y qué hay que decidir. El administrativo lo revisa y lo completa. Tenemos una guía específica de [IA para administración](/blog/ia-para-administracion-pyme-cobranzas-conciliaciones-reportes).",
      },
      {
        tipo: "subtitulo",
        texto: "Compras: comparar proveedores y pedidos",
      },
      {
        tipo: "parrafo",
        texto:
          "**Comparar cotizaciones de proveedores.** Pegás las tres cotizaciones que recibiste, en el formato que vinieron, y le pedís una tabla comparativa con precio, plazo, forma de pago y condiciones. Lo que antes era una hora de pasar datos a mano, ahora son diez minutos de revisar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Redactar pedidos y reclamos a proveedores.** Pedidos claros, con cantidades y plazos, y reclamos firmes pero cordiales cuando una entrega se atrasa. Ahorra tiempo y baja los malentendidos.",
      },
      {
        tipo: "subtitulo",
        texto: "Recursos humanos: búsquedas e inducción",
      },
      {
        tipo: "parrafo",
        texto:
          "**Avisos de búsqueda.** A partir de lo que necesitás del puesto, ChatGPT redacta el aviso y una lista de preguntas para la entrevista. **Manual de inducción.** Con lo que hoy se explica de palabra a cada persona nueva, arma un documento ordenado. No uses ChatGPT para decidir a quién contratar ni subas currículums con datos personales sin revisar antes el plan. Lo ampliamos en [IA para recursos humanos en una PyME](/blog/ia-para-recursos-humanos-pyme-busquedas-induccion-manuales).",
      },
      {
        tipo: "subtitulo",
        texto: "Dirección: preparar decisiones",
      },
      {
        tipo: "parrafo",
        texto:
          "**Preparar reuniones.** Antes de una reunión con un cliente importante o con el banco, pedile que te ayude a ordenar los puntos, las preguntas que te pueden hacer y los datos que tenés que llevar. **Pensar en voz alta.** Usalo para poner a prueba una decisión: «estos son los números, ¿qué estoy pasando por alto?». No decide por vos, pero te obliga a explicar tu razonamiento.",
      },
      {
        tipo: "tabla",
        titulo: "Resumen: dos tareas por área para empezar",
        columnas: ["Área", "Tarea 1", "Tarea 2"],
        filas: [
          ["Ventas", "Borrador de presupuestos", "Mensajes de seguimiento"],
          ["Atención al cliente", "Respuestas tipo", "Reclamos difíciles"],
          ["Administración", "Análisis de planillas", "Informe mensual"],
          ["Compras", "Comparar cotizaciones", "Pedidos y reclamos"],
          ["Recursos humanos", "Avisos de búsqueda", "Manual de inducción"],
          ["Dirección", "Preparar reuniones", "Revisar decisiones"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo pasar del uso suelto a un sistema: los cuatro pasos",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo anterior es la lista de tareas. Lo que hace que el uso de ChatGPT cambie algo en la empresa es el orden con el que se prueban. Es el recorrido del [Método INTEGRA](/programa-integra), en cuatro pasos:",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Ordenar el punto de partida.** Hacé el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero) de cada área: qué se hace, cuánto tiempo lleva y quién lo hace. Una hora por área alcanza.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. Elegir qué probar primero.** De todas las tareas, elegí dos o tres con tres condiciones: se repiten cada semana, se pueden revisar rápido y un error no llega a un cliente. Esas son las primeras.",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. Probar en el trabajo real.** Cada tarea se prueba durante dos a cuatro semanas, con una persona responsable, una instrucción escrita y una planilla donde se anotan minutos ahorrados y errores. Las instrucciones que funcionan se guardan en la [biblioteca de IA del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona).",
      },
      {
        tipo: "parrafo",
        texto:
          "**4. Decidir y dejar andando.** Al final, cada prueba se cierra con una decisión: se adopta, se ajusta o se descarta. Lo que se adopta queda escrito para que cualquiera del equipo lo pueda hacer. Una [reunión semanal de sesenta minutos](/blog/reunion-semanal-de-adopcion-de-ia) sostiene el ritmo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué plan de ChatGPT pagar",
      },
      {
        tipo: "parrafo",
        texto:
          "Para probar, la versión gratuita alcanza en muchas tareas. Cuando el equipo empieza a usarlo con datos de la empresa, conviene pasar a un plan de trabajo: ChatGPT Business da un espacio compartido, administración de cuentas y, según OpenAI, no usa los datos para entrenar sus modelos por defecto. Lo comparamos con Gemini y Claude en [cuál conviene para tu empresa](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre), y repasamos [qué se puede hacer gratis y cuándo conviene pagar](/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar).",
      },
      {
        tipo: "subtitulo",
        texto: "Los errores que más vemos",
      },
      {
        tipo: "lista",
        items: [
          "**Creer lo que dice sin verificar.** ChatGPT puede decir un dato falso con total seguridad. Todo número, precio, fecha o norma se verifica en la fuente.",
          "**Que cada uno tenga su propia forma de pedir las cosas.** El resultado depende de quién lo usa. Por eso las instrucciones se escriben y se comparten.",
          "**Capacitar sin tareas.** Un curso de ChatGPT sin tareas concretas después se olvida en dos semanas. Lo contamos en [tu equipo usa ChatGPT pero nada cambió](/blog/capacitacion-de-ia-no-alcanza).",
          "**No medir.** Si no sabés cuánto tiempo llevaba la tarea antes, nunca vas a saber si ChatGPT ayudó.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Para qué sirve ChatGPT en una PyME?** Para acelerar tareas de texto, análisis y organización que se repiten: borradores de presupuestos, respuestas a clientes, análisis de planillas, comparación de proveedores, avisos de búsqueda e informes para dirección. No reemplaza el criterio de quien conoce el negocio: prepara el trabajo para que esa persona lo revise y decida más rápido. Lo que más rinde es usarlo en tareas semanales concretas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por qué área conviene empezar a usar ChatGPT?** Por el área donde haya una tarea que se repita cada semana, que lleve tiempo y que se pueda revisar rápido. En muchas PyMEs argentinas es ventas, con el borrador de presupuestos, o atención al cliente, con las respuestas tipo para WhatsApp. Lo importante no es el área sino que la tarea tenga nombre, responsable y una forma de medir si ahorró tiempo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿ChatGPT gratis alcanza para una empresa?** Para probar tareas sin datos sensibles, muchas veces sí. Cuando el equipo empieza a trabajar con información de clientes, contratos o números de la empresa, conviene un plan de trabajo como ChatGPT Business, que da administración de cuentas, espacio compartido y no usa los datos para entrenar por defecto. La decisión depende de qué datos se suben y de cuántas personas lo usan.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo hago para que todo el equipo use ChatGPT de la misma forma?** Escribiendo las instrucciones que funcionan y guardándolas en un lugar compartido, con el nombre de la tarea y un ejemplo de resultado. También ayuda una reunión semanal corta donde se revisa qué se probó, qué funcionó y qué se descarta. Sin instrucciones escritas, cada persona obtiene resultados distintos y el conocimiento se va con quien lo tenía.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo se ahorra usando ChatGPT en una PyME?** Depende de la tarea. En borradores de presupuestos o comparación de cotizaciones vemos ahorros de más de la mitad del tiempo, pero el número real hay que medirlo en tu empresa: anotá cuánto lleva la tarea hoy, probá dos semanas con ChatGPT y compará, contando también el tiempo de revisar. Sin esa medición, cualquier cifra es una promesa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué no hay que hacer con ChatGPT en una empresa?** No enviar a un cliente nada que una persona no haya leído, no usar sus datos sin verificarlos, no subir información sensible sin revisar qué plan usan y no dejar que decida contrataciones, despidos o precios. También conviene evitar que cada persona invente su propia forma de usarlo: sin reglas comunes, el resultado depende de quién lo usa.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "nadIA (UTDT y Fundar, con apoyo del BID y la Fundación Observatorio PyME) — Encuesta nacional sobre adopción de IA en pequeñas y medianas empresas argentinas", url: NADIA },
        ],
      },
    ],
  },

  /* =================================================================
     G2 — AUTOMATIZAR TAREAS CON IA EN UNA PYME
     ================================================================= */
  {
    slug: "automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso",
    titulo: "Automatizar tareas con IA en una PyME: guía paso a paso para empezar sin programar (2026)",
    tituloSeo: "Automatizar tareas con IA en una PyME: guía 2026",
    categoria: "Método",
    fecha: "2026-10-06",
    fechaLabel: "6 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Cómo elegir qué automatizar con IA en una PyME, qué herramientas sirven sin saber programar (desde las funciones de Gmail y Sheets hasta Zapier, Make o n8n) y cómo probar una automatización sin romper nada. Con ejemplos de PyMEs argentinas, una lista para elegir la primera y los errores más comunes.",
    paraQuien: PARA + " Sirve si en tu empresa hay tareas que se copian a mano de un lado a otro todas las semanas.",
    claves: [
      "**Qué automatizar primero:** tareas que se repiten igual, con datos que ya están en algún lado (correo, planilla, formulario) y donde un error se detecta rápido.",
      "**Tres niveles de herramientas:** las funciones de lo que ya usás (Gmail, Sheets, WhatsApp Business), los conectores sin código (Zapier, Make, n8n) y los desarrollos a medida.",
      "**La IA suma una cosa:** entender texto desordenado —un pedido por WhatsApp, un correo, una factura— y convertirlo en datos.",
      "**Probar con red:** dos semanas con revisión humana de cada resultado antes de dejar una automatización sola.",
    ],
    img: "/images/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso.jpg",
    imgLabel: "/images/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En una PyME de 15 personas, es común que alguien pase dos o tres horas por día copiando datos de un lado a otro: del WhatsApp a la planilla de pedidos, del correo al sistema, de la factura del proveedor a la hoja de compras. No es trabajo difícil, pero es trabajo que nadie quiere hacer y donde aparecen errores. **Automatizar es lograr que esos pasos se hagan solos**, y la IA agregó algo que antes no existía: puede leer un mensaje escrito como lo escribe una persona y convertirlo en datos ordenados.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esta guía es para empezar sin saber programar. Explica qué conviene automatizar primero, con qué herramientas, cómo probar sin romper nada y qué errores evitar. Si después querés comparar plataformas en detalle, tenemos [Zapier, Make o n8n: cuál conviene a una PyME](/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Automatizar con IA, en simple",
      },
      {
        tipo: "parrafo",
        texto:
          "Una automatización clásica sigue reglas fijas: «cuando llega un formulario, copiá estos campos a esta planilla». Funciona bien mientras los datos vengan siempre igual. El problema de una PyME es que los datos casi nunca vienen igual: un cliente escribe «mandame 3 cajas de lo de siempre», otro manda una foto de una lista, otro reenvía un correo. **La IA resuelve esa parte**: entiende el mensaje, extrae qué pidió, cuánto y para cuándo, y lo pasa a un formato que la automatización puede usar.",
      },
      {
        tipo: "tabla",
        titulo: "Automatización clásica y automatización con IA",
        columnas: ["", "Clásica", "Con IA"],
        filas: [
          ["Qué datos acepta", "Siempre con el mismo formato", "Texto libre, fotos, correos, audios"],
          ["Ejemplo", "Formulario web → planilla", "Pedido por WhatsApp → planilla de pedidos"],
          ["Dónde falla", "Cuando el formato cambia", "Cuando el mensaje es ambiguo"],
          ["Qué revisar", "Que la regla esté bien", "Que lo que entendió sea correcto"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: listar lo que se copia a mano",
      },
      {
        tipo: "parrafo",
        texto:
          "Durante una semana, pedile a cada persona del equipo que anote cada vez que copia un dato de un lugar a otro: de dónde, a dónde y cuánto tarda. No hace falta una herramienta: una hoja compartida con cuatro columnas alcanza. Al final de la semana vas a tener una lista que sorprende. Es una versión del [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero) enfocada en el trabajo repetitivo.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: elegir la primera con cinco preguntas",
      },
      {
        tipo: "lista",
        items: [
          "**¿Se repite al menos varias veces por semana?** Automatizar algo que pasa una vez por mes rara vez vale el esfuerzo.",
          "**¿Los datos ya están en algún lado digital?** Correo, WhatsApp, planilla, formulario. Si están en papel, primero hay que digitalizarlos.",
          "**¿Un error se detecta rápido?** Un pedido mal cargado se nota al armar el envío; un error en la liquidación de sueldos, no tanto.",
          "**¿Se puede explicar en un párrafo?** Si la tarea tiene veinte excepciones que sólo conoce una persona, primero hay que escribirlas.",
          "**¿Alguien va a revisar durante la prueba?** Sin una persona responsable, la automatización falla en silencio.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La tarea que tenga más respuestas «sí» es la primera candidata. En las PyMEs que acompañamos, las que más aparecen son: pasar pedidos de WhatsApp o correo a una planilla, registrar facturas de proveedores, enviar recordatorios de cobranza y armar el reporte semanal de ventas.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: elegir el nivel de herramienta",
      },
      {
        tipo: "parrafo",
        texto:
          "**Nivel 1: lo que ya usás.** Antes de contratar nada, mirá qué trae lo que ya pagás. Google Workspace tiene Workspace Studio para automatizar tareas de Gmail, Drive y Sheets sin programar ([lo explicamos acá](/blog/google-workspace-studio-automatizar-sin-programar)). WhatsApp Business tiene respuestas rápidas y mensajes automáticos. Muchas veces el primer paso está ahí.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Nivel 2: conectores sin código.** Zapier, Make y n8n conectan aplicaciones entre sí —correo, planillas, CRM, WhatsApp— y permiten agregar un paso de IA en el medio. Se arman con bloques, sin programar, aunque requieren paciencia la primera vez. Para una PyME es el nivel donde está la mayor parte del valor.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Nivel 3: desarrollo a medida.** Cuando la tarea necesita conectarse con el sistema de gestión propio o tiene mucho volumen, hace falta alguien que programe. Es más caro y conviene llegar acá sólo cuando los niveles 1 y 2 ya demostraron que la tarea vale la pena. Antes de contratar, usá las [diez preguntas para hacerle a quien te ofrezca implementar IA](/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: diseñar la automatización en papel",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de tocar cualquier herramienta, escribí la automatización como una receta de cuatro líneas: **qué la dispara** (llega un mensaje con la palabra «pedido»), **qué hace la IA** (extrae cliente, producto, cantidad y fecha), **a dónde va** (una fila nueva en la planilla de pedidos) y **quién revisa** (la persona de logística, cada mañana). Si no podés escribirla así, todavía no está lista para automatizarse.",
      },
      {
        tipo: "cita",
        texto:
          "Del mensaje del cliente, extraé: nombre del cliente, producto, cantidad, unidad y fecha de entrega pedida. Si algún dato no está o es ambiguo, dejá el campo vacío y escribí en «Observaciones» qué hay que preguntar. No completes nada que el cliente no haya dicho.",
      },
      {
        tipo: "parrafo",
        texto:
          "La última línea de esa instrucción es la más importante: **la IA no tiene que completar lo que falta**. Es preferible un campo vacío que alguien completa a un dato inventado que nadie nota. Lo vimos en detalle en [una distribuidora y sus pedidos por WhatsApp](/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 5: probar dos semanas con red",
      },
      {
        tipo: "parrafo",
        texto:
          "Durante las primeras dos semanas, la automatización trabaja pero **una persona revisa cada resultado** antes de que se use. Se anota en una planilla: cuántos casos procesó, cuántos estaban bien, cuántos hubo que corregir y por qué. Con esos datos se ajusta la instrucción. Recién cuando los errores son raros y se detectan solos, se pasa a revisar una muestra.",
      },
      {
        tipo: "tabla",
        titulo: "Registro de prueba (ejemplo con pedidos por WhatsApp)",
        columnas: ["Semana", "Pedidos procesados", "Correctos", "Corregidos", "Motivo más común"],
        filas: [
          ["1", "86", "71", "15", "Producto con nombre informal («lo de siempre»)"],
          ["2", "91", "85", "6", "Fecha de entrega no indicada"],
        ],
        fuente: "Ejemplo ilustrativo. Completalo con tus propios datos.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 6: decidir y documentar",
      },
      {
        tipo: "parrafo",
        texto:
          "Al cierre de la prueba, la decisión es una de tres: queda, se ajusta o se apaga. Si queda, se documenta en una página: qué hace, de qué depende, quién la revisa y qué hacer si falla. Esa página evita el problema más común de las automatizaciones en PyMEs: que sólo una persona sepa cómo funcionan. Lo contamos en [si el experto en IA se va, se cae todo](/blog/adopcion-de-ia-sin-depender-de-una-persona).",
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto cuesta automatizar con IA",
      },
      {
        tipo: "parrafo",
        texto:
          "Para una primera automatización de una PyME, el costo suele estar en tres partes: la plataforma (Zapier, Make y n8n tienen planes gratuitos o de pocos dólares por mes para volúmenes chicos), el uso de la IA (centavos de dólar por cada mensaje procesado en volúmenes típicos de una PyME) y el tiempo de quien la arma y la revisa, que es el costo más grande. Repasamos los números completos en [cuánto cuesta implementar IA en una PyME](/blog/cuanto-cuesta-implementar-ia-pyme-2026).",
      },
      {
        tipo: "subtitulo",
        texto: "Los errores más comunes",
      },
      {
        tipo: "lista",
        items: [
          "**Automatizar un proceso desordenado.** Si hoy nadie sabe bien cómo se cargan los pedidos, automatizarlo multiplica el desorden. Primero [ordená planillas y carpetas](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
          "**Empezar por lo más complejo.** La primera automatización tiene que salir bien para que el equipo confíe. Elegí una chica.",
          "**Dejarla sola desde el día uno.** Sin revisión durante la prueba, los errores aparecen semanas después, cuando ya hicieron daño.",
          "**Que la IA complete lo que falta.** Un dato inventado es peor que un dato vacío.",
          "**No documentar.** Una automatización que nadie entiende es una bomba de tiempo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) el objetivo es que, al terminar los 60 días, la empresa tenga al menos cinco automatizaciones andando. Pero las automatizaciones son la garantía, no el objetivo: lo que buscamos es que el equipo aprenda a encontrar, probar y decidir las siguientes sin depender de nadie.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tareas se pueden automatizar con IA en una PyME?** Las que se repiten seguido y consisten en mover o transformar datos: pasar pedidos de WhatsApp o correo a una planilla, registrar facturas de proveedores, enviar recordatorios de cobranza, clasificar consultas, armar reportes semanales. La IA agrega la capacidad de entender texto escrito como lo escribe una persona, así que también sirve cuando los datos llegan desordenados.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito saber programar para automatizar con IA?** No para empezar. Las funciones de Google Workspace, WhatsApp Business y plataformas como Zapier, Make o n8n permiten armar automatizaciones con bloques, sin escribir código. Requieren paciencia la primera vez y alguien con cabeza ordenada. Cuando la tarea tiene que conectarse con un sistema de gestión propio o maneja mucho volumen, ahí sí puede hacer falta un desarrollo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuál es la primera tarea que conviene automatizar?** Una que se repita varias veces por semana, cuyos datos ya estén en algo digital, que se pueda explicar en un párrafo y donde un error se detecte rápido. En muchas PyMEs argentinas es pasar los pedidos que llegan por WhatsApp a una planilla. Es frecuente, el error se nota al armar el envío y el ahorro de tiempo se ve en días.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta automatizar tareas con IA en una PyME?** Para una primera automatización, la plataforma suele costar entre cero y pocos dólares por mes, y el uso de IA, centavos por mensaje en volúmenes típicos. El costo más grande es el tiempo de quien la diseña, la prueba y la revisa durante las primeras semanas. Si se contrata a alguien, conviene pedir un presupuesto cerrado por una tarea concreta antes de comprometerse a más.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que una automatización con IA cometa errores?** Con tres cosas: una instrucción que diga que no complete datos que faltan, una prueba de dos semanas donde una persona revisa cada resultado y un registro de errores para ajustar la instrucción. Después, una revisión periódica de una muestra. Ninguna automatización es perfecta; lo que importa es que los errores se detecten antes de que lleguen a un cliente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué diferencia hay entre Zapier, Make y n8n?** Los tres conectan aplicaciones y permiten agregar pasos con IA. Zapier es el más simple para empezar y el más caro con volumen. Make es más flexible y suele salir más barato. n8n se puede instalar en un servidor propio y cobra distinto, lo que conviene cuando hay mucho volumen o datos sensibles. La elección depende de quién lo va a mantener.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "nadIA — Encuesta nacional sobre adopción de IA en PyMEs argentinas", url: NADIA },
        ],
      },
    ],
  },

  /* =================================================================
     G3 — ATENCIÓN AL CLIENTE CON IA
     ================================================================= */
  {
    slug: "atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes",
    titulo: "Atención al cliente con IA en PyMEs argentinas: guía para WhatsApp, correo y redes (2026)",
    tituloSeo: "Atención al cliente con IA en PyMEs: guía 2026",
    categoria: "Ventas",
    fecha: "2026-10-09",
    fechaLabel: "9 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Cómo usar la IA para atender clientes por WhatsApp, correo y redes en una PyME argentina, sin perder el trato personal: de las respuestas tipo al bot, en cuatro niveles. Qué conviene en cada etapa, cuánto cuesta, cómo medir si mejora la atención y qué nunca hay que dejarle a una máquina.",
    paraQuien: PARA + " Sirve si tu equipo responde muchas consultas parecidas y siente que la atención depende de quién está ese día.",
    claves: [
      "**Cuatro niveles:** respuestas tipo escritas con IA, asistente que redacta y una persona envía, bot para preguntas frecuentes y agente que resuelve tareas.",
      "**Empezá por el nivel 1:** escribir las 20 respuestas de siempre ya mejora la atención, sin tecnología nueva.",
      "**WhatsApp primero:** es el canal principal de la mayoría de las PyMEs argentinas; ahí está el mayor ahorro y el mayor riesgo.",
      "**Qué medir:** tiempo hasta la primera respuesta, consultas resueltas sin derivar, errores y quejas. Sin esos números no se sabe si mejoró.",
    ],
    img: "/images/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes.jpg",
    imgLabel: "/images/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En una PyME argentina, la atención al cliente casi siempre es WhatsApp. Un número que atienden dos o tres personas, con mensajes que llegan a cualquier hora, preguntas que se repiten y una calidad de respuesta que depende de quién agarró el teléfono. La IA puede ayudar mucho acá, pero **el error más caro es empezar por el bot**. Antes hay tres escalones que se saltean y que son los que hacen que el bot funcione.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esta guía ordena la atención al cliente con IA en cuatro niveles, de menor a mayor complejidad. La mayoría de las PyMEs consigue la mejora más grande en los dos primeros, sin pagar ninguna herramienta nueva.",
      },
      {
        tipo: "subtitulo",
        texto: "Los cuatro niveles de atención al cliente con IA",
      },
      {
        tipo: "tabla",
        titulo: "De las respuestas tipo al agente",
        columnas: ["Nivel", "Qué hace la IA", "Quién envía", "Herramienta típica"],
        filas: [
          ["1. Respuestas tipo", "Ayuda a escribir una vez las respuestas de siempre", "Una persona", "ChatGPT, Claude o Gemini"],
          ["2. Asistente de redacción", "Redacta la respuesta a cada mensaje", "Una persona, después de revisar", "ChatGPT con instrucciones guardadas"],
          ["3. Bot de preguntas frecuentes", "Responde solo lo que ya está escrito", "La IA, con derivación a una persona", "Meta Business Agent o plataforma de atención"],
          ["4. Agente que resuelve", "Consulta sistemas, toma pedidos, agenda turnos", "La IA, con controles", "Desarrollo a medida o plataforma con conexiones"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Nivel 1: las respuestas de siempre, escritas una vez",
      },
      {
        tipo: "parrafo",
        texto:
          "Bajá los chats de WhatsApp del último mes y los correos de consultas. Pedile a ChatGPT (sin datos personales: borrá nombres y teléfonos) que agrupe las preguntas por tema y te diga cuáles se repiten más. En la mayoría de los negocios, **veinte preguntas explican la mayor parte de las consultas**: precios, envíos, horarios, formas de pago, garantía, disponibilidad.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para cada pregunta, escribí con ayuda de la IA una respuesta clara, en el tono de tu empresa, con la información correcta. Después revisala con quien más sabe del tema. Guardala en las respuestas rápidas de WhatsApp Business y en un documento compartido. Con esto ya mejoraste dos cosas: **la velocidad** (nadie escribe desde cero) y **la consistencia** (todos dicen lo mismo). Lo vimos funcionar en [un hotel de doce habitaciones](/blog/ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Nivel 2: un asistente que redacta, una persona que envía",
      },
      {
        tipo: "parrafo",
        texto:
          "Para los mensajes que no encajan en una respuesta tipo —un reclamo, una consulta técnica, un pedido especial—, armá una instrucción guardada en ChatGPT, Claude o Gemini con la información de tu negocio, el tono y las reglas. La persona que atiende pega el mensaje del cliente, recibe un borrador, lo corrige y lo envía.",
      },
      {
        tipo: "cita",
        texto:
          "Sos parte del equipo de atención de [empresa]. Respondé en español rioplatense, con tono cordial y directo, en no más de 5 líneas. Usá sólo la información del documento adjunto. Si el cliente pide algo que no está ahí (descuentos, plazos especiales, reclamos por facturación), no lo resuelvas: escribí que una persona del equipo lo va a contactar hoy.",
      },
      {
        tipo: "parrafo",
        texto:
          "Este nivel es el que más recomendamos para PyMEs que reciben entre 20 y 100 consultas por día. No hay riesgo de que la IA le diga algo equivocado a un cliente, porque siempre pasa por una persona, y el tiempo por respuesta baja mucho.",
      },
      {
        tipo: "subtitulo",
        texto: "Nivel 3: un bot para las preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando las respuestas tipo están escritas y probadas, recién ahí tiene sentido un bot que responda solo. Lo más simple para una PyME hoy es el [Meta Business Agent](/blog/meta-business-agent-whatsapp-que-es-que-revisar), que se configura desde la app de WhatsApp Business. Para más volumen o varias personas atendiendo, hay plataformas de atención con IA. Comparamos costos en [cuánto sale un bot de WhatsApp con IA](/blog/bot-whatsapp-ia-negocio-septiembre-cuanto-sale).",
      },
      {
        tipo: "lista",
        items: [
          "**Que diga que es una IA.** En el saludo, con naturalidad.",
          "**Que derive rápido.** Ante una duda, un enojo o un tema fuera de la lista, pasa a una persona.",
          "**Que alguien atienda la derivación.** Con horario definido y un tiempo máximo de respuesta.",
          "**Que se revise.** La primera semana se leen todas las conversaciones; después, una muestra semanal.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Nivel 4: un agente que resuelve",
      },
      {
        tipo: "parrafo",
        texto:
          "Un agente consulta stock en tu sistema, toma el pedido, agenda el turno o informa el estado de un envío. Es el nivel con más ahorro y más riesgo, porque actúa sobre sistemas reales. Requiere un desarrollo o una plataforma con conexiones, y casi siempre tiene sentido sólo después de haber pasado bien por los niveles anteriores. Si querés entender la diferencia de fondo, leé [qué es un agente de IA y en qué se diferencia de un chatbot](/blog/que-es-agente-ia-diferencia-chatbot).",
      },
      {
        tipo: "subtitulo",
        texto: "Correo y redes sociales",
      },
      {
        tipo: "parrafo",
        texto:
          "**Correo.** Gmail y Outlook ya traen funciones de IA para redactar y resumir. Con las respuestas tipo del nivel 1 cargadas como plantillas y una instrucción guardada para los casos raros, el correo se ordena rápido. **Redes sociales.** Para comentarios y mensajes directos de Instagram y Facebook, las mismas respuestas tipo sirven. Meta Business Agent también trabaja en Instagram y Messenger. Ojo con las respuestas públicas: un error en un comentario lo ve todo el mundo.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo medir si la atención mejoró",
      },
      {
        tipo: "tabla",
        titulo: "Cuatro números para antes y después",
        columnas: ["Indicador", "Cómo medirlo", "Qué buscar"],
        filas: [
          ["Tiempo hasta la primera respuesta", "Muestra de 30 conversaciones por semana", "Que baje"],
          ["Consultas resueltas sin derivar", "Conteo semanal", "Que suba, sin más quejas"],
          ["Errores en respuestas", "Revisión de una muestra", "Que baje o se mantenga en cero"],
          ["Quejas o enojos", "Conteo semanal", "Que no suba"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Medí dos semanas antes de cambiar nada, para tener con qué comparar. Más detalles en [cómo medir si la IA le sirve a tu PyME](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que nunca hay que dejarle a una máquina",
      },
      {
        tipo: "lista",
        items: [
          "**Prometer plazos o precios especiales.** Siempre pasan por una persona.",
          "**Responder un reclamo grave.** La IA puede ayudar a redactar, pero la decisión y el envío son humanos.",
          "**Datos sensibles.** Documentos, datos de salud, información financiera del cliente: con muchísimo cuidado o directamente fuera del alcance del bot.",
          "**Clientes de muchos años.** Un cliente que te compra hace diez años merece que le conteste una persona.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para picos de demanda como diciembre, tenemos una guía específica: [diciembre sin colapsar](/blog/diciembre-pico-de-consultas-whatsapp-con-ia). Y si querés ordenar la atención junto con las otras áreas de la empresa, es parte del trabajo del [Programa INTEGRA](/programa-integra).",
      },
      {
        tipo: "subtitulo",
        texto: "Por qué nivel empezar según el tamaño de la empresa",
      },
      {
        tipo: "parrafo",
        texto:
          "Una PyME de cinco personas casi siempre resuelve la mayor parte del volumen con el nivel 1 y el nivel 2: respuestas escritas y un asistente que redacta. Una de treinta personas con muchas consultas diarias puede justificar el nivel 3 para las preguntas frecuentes, después de algunos meses con el nivel 2 funcionando bien. El nivel 4, con un agente que resuelve, conviene sólo cuando las tareas están muy ordenadas y hay alguien que lo supervisa todos los días.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo usar la IA en la atención al cliente de una PyME?** Empezando por escribir, con ayuda de la IA, las respuestas a las veinte preguntas que más se repiten, y guardándolas para que todo el equipo las use. Después, armar un asistente que redacte respuestas que una persona revisa y envía. Recién cuando eso funciona, conviene pensar en un bot que responda solo las preguntas frecuentes, con derivación rápida a una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene poner un bot de WhatsApp con IA en mi negocio?** Conviene cuando ya tenés escritas y probadas las respuestas a las preguntas frecuentes, alguien que atienda las derivaciones y un volumen de consultas que justifique el esfuerzo. Si todavía no tenés esas respuestas ordenadas, el bot va a repetir el desorden a toda velocidad. En la mayoría de las PyMEs, el asistente que redacta y una persona que envía rinde antes y con menos riesgo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto cuesta la atención al cliente con IA?** Los dos primeros niveles —respuestas tipo y asistente de redacción— se hacen con planes de ChatGPT, Claude o Gemini que muchas PyMEs ya pagan, de unos 20 dólares por persona por mes. Un bot para preguntas frecuentes puede arrancar gratis con Meta Business Agent o costar desde decenas de dólares por mes en plataformas de atención. Los agentes conectados a sistemas requieren desarrollo y presupuesto aparte.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede reemplazar al equipo de atención?** En una PyME, no es lo que conviene buscar. La IA puede responder las preguntas repetidas y preparar borradores, lo que libera tiempo del equipo para los casos difíciles, los reclamos y los clientes importantes. Las empresas que mejor lo usan no reducen la atención humana: la concentran donde más valor tiene, y mejoran la velocidad en todo lo demás.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo sé si la atención al cliente mejoró con IA?** Midiendo cuatro números antes y después: tiempo hasta la primera respuesta, porcentaje de consultas resueltas sin derivar a una persona, errores en las respuestas y cantidad de quejas. Tomá una muestra de 30 conversaciones por semana durante dos semanas antes del cambio y repetí la medición después. Si el tiempo baja y las quejas no suben, mejoró.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hay que avisarle al cliente que le responde una IA?** Sí, es lo recomendable. Decirlo en el saludo evita que el cliente se sienta engañado, baja el enojo ante un error y deja abierta la opción de hablar con una persona. Además, la confianza es uno de los activos más grandes de una PyME frente a las empresas grandes, y perderla por una respuesta automática mal dada sale muy caro.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "Milenio — ¿Qué es Meta Business Agent? (16 de junio de 2026)", url: "https://www.milenio.com/tecnologia/que-es-meta-business-agent-whatsapp-ia-atiende-clientes-24-horas" },
        ],
      },
    ],
  },

  /* =================================================================
     G4 — IA PARA VENTAS
     ================================================================= */
  {
    slug: "ia-para-ventas-pyme-presupuestos-seguimiento-clientes",
    titulo: "IA para ventas en una PyME: presupuestos, seguimiento y clientes, guía paso a paso (2026)",
    tituloSeo: "IA para ventas en una PyME: guía paso a paso (2026)",
    categoria: "Ventas",
    fecha: "2026-10-11",
    fechaLabel: "11 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Cómo usar la IA en el área comercial de una PyME argentina: presupuestos más rápidos, seguimiento que no se olvida, preparación de visitas, análisis de clientes y propuestas. Con instrucciones de ejemplo, cómo medir si se vende más y los límites que conviene poner.",
    paraQuien: PARA + " Sirve a dueños que venden, a responsables comerciales y a equipos de dos a diez vendedores.",
    claves: [
      "**Donde más rinde:** el primer borrador de presupuestos, el seguimiento de los que no tuvieron respuesta y la preparación de reuniones con clientes.",
      "**El dinero está en el seguimiento:** muchos presupuestos no se pierden por precio sino porque nadie volvió a escribir.",
      "**Con datos propios:** la IA rinde mucho más con tu lista de precios, tus presupuestos anteriores y tu historial de clientes que con preguntas genéricas.",
      "**Medir ventas, no sólo tiempo:** presupuestos enviados por semana, días hasta enviarlos y tasa de cierre, antes y después.",
    ],
    img: "/images/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes.jpg",
    imgLabel: "/images/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En una PyME, vender suele depender de pocas personas que hacen todo: atienden la consulta, arman el presupuesto, lo envían, hacen el seguimiento, visitan al cliente y cobran. El tiempo que se va en armar papeles es tiempo que no se pasa vendiendo. **La IA no vende por vos**, pero puede sacarte de encima buena parte del trabajo administrativo de la venta, y eso se nota en más presupuestos enviados, más rápido y con mejor seguimiento.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esta guía recorre las tareas comerciales donde más vemos rendir a la IA en PyMEs argentinas, con instrucciones para copiar y adaptar, y cierra con cómo medir si de verdad se vende más.",
      },
      {
        tipo: "subtitulo",
        texto: "1. Presupuestos: del pedido al borrador en minutos",
      },
      {
        tipo: "parrafo",
        texto:
          "Es la tarea estrella. El pedido llega por WhatsApp o correo, a veces incompleto. Con la IA, el vendedor pega el pedido, adjunta la lista de precios y dos presupuestos anteriores de modelo, y recibe un borrador con el formato de siempre. Revisa, ajusta y envía. En un [taller metalúrgico que acompañamos](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia), las cotizaciones pasaron de dos días a media hora.",
      },
      {
        tipo: "cita",
        texto:
          "Con el pedido del cliente, la lista de precios y los dos presupuestos de ejemplo adjuntos, armá el borrador del presupuesto con el mismo formato. Usá sólo precios de la lista. Si el producto no está en la lista o falta un dato (medida, cantidad, plazo), no lo inventes: dejalo marcado entre corchetes con la pregunta para el cliente.",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos cuidados: **la lista de precios tiene que estar actualizada** (con inflación, esto se desactualiza rápido) y **el vendedor revisa cada número** antes de enviar. Para que la instrucción quede guardada, armá un proyecto en ChatGPT o Claude con la lista de precios y los ejemplos; lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos). Y si las preguntas son de cálculo, ChatGPT ahora [responde con tablas y calculadoras](/blog/chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar).",
      },
      {
        tipo: "subtitulo",
        texto: "2. Seguimiento: donde se pierde la plata",
      },
      {
        tipo: "parrafo",
        texto:
          "Preguntale a cualquier dueño de PyME cuántos presupuestos enviados el mes pasado tuvieron un segundo contacto. La respuesta suele ser incómoda. No es falta de ganas: es falta de tiempo y de sistema. La IA ayuda en dos partes:",
      },
      {
        tipo: "lista",
        items: [
          "**Saber a quién escribir.** Con una planilla simple de presupuestos (cliente, fecha, monto, estado), la IA puede listarte cada lunes los que llevan más de siete días sin respuesta. Un dot de ChatGPT puede hacerlo solo; lo explicamos en [cómo armar el primer dot](/blog/dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa).",
          "**Qué escribir.** Para cada uno, un mensaje de seguimiento distinto según lo que se habló: una pregunta sobre el plazo, una alternativa más económica, una novedad de stock. El vendedor elige y envía.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "3. Preparar reuniones y visitas",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de visitar a un cliente, pedile a la IA un resumen de una página con lo que compró en el último año, los presupuestos pendientes, los reclamos y lo que se habló la última vez. Si tenés las notas de reuniones anteriores, mejor: tenemos una guía para [que las reuniones terminen en tareas](/blog/reuniones-con-ia-actas-y-tareas). Diez minutos de preparación cambian la calidad de la visita.",
      },
      {
        tipo: "subtitulo",
        texto: "4. Analizar la cartera de clientes",
      },
      {
        tipo: "parrafo",
        texto:
          "Con la planilla de ventas de los últimos doce meses, la IA puede responder preguntas que casi ninguna PyME se hace porque llevan horas: qué clientes bajaron sus compras, cuáles dejaron de comprar un producto que antes llevaban, qué clientes compran siempre en la misma época. Cada respuesta es una lista de llamados para hacer. Verificá los números en la planilla antes de actuar.",
      },
      {
        tipo: "cita",
        texto:
          "Con la planilla adjunta de ventas por cliente y por mes, haceme tres listas: clientes que compraron en el primer semestre y no en el segundo, clientes que bajaron más de 30% sus compras y clientes que compran todos los años en diciembre. Para cada uno, indicá la fila de la planilla de donde sale el dato.",
      },
      {
        tipo: "subtitulo",
        texto: "5. Propuestas y presentaciones",
      },
      {
        tipo: "parrafo",
        texto:
          "Para ventas más grandes, que llevan una propuesta escrita, la IA ayuda a salir de la página en blanco: estructura, redacción, preguntas frecuentes del cliente, comparación con alternativas. Lo importante es darle tus propuestas anteriores que funcionaron como modelo. Lo contamos en [un estudio de arquitectura y sus propuestas de honorarios](/blog/ejemplo-estudio-de-arquitectura-propuestas-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "6. Que te encuentren: catálogos y publicaciones",
      },
      {
        tipo: "parrafo",
        texto:
          "Cada vez más clientes le preguntan a un asistente de IA antes de comprar. Fichas de producto completas, publicaciones de Mercado Libre bien escritas y condiciones claras en la web hacen que te encuentren. Lo desarrollamos en [Mercado Libre busca con IA](/blog/mercado-libre-busqueda-con-ia-publicaciones) y en [ChatGPT Wallet: qué preparar en tu tienda](/blog/chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda).",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo implementarlo en el equipo comercial, en cuatro pasos",
      },
      {
        tipo: "lista",
        items: [
          "**Ordenar:** juntá la lista de precios actualizada, diez presupuestos que sirvan de modelo y la planilla de presupuestos enviados. Sin esto, la IA trabaja a ciegas.",
          "**Elegir:** empezá con una tarea, la que más tiempo come. Casi siempre es el borrador de presupuestos.",
          "**Probar:** cuatro semanas con un vendedor, midiendo tiempo por presupuesto y cantidad de presupuestos enviados.",
          "**Decidir y extender:** si funciona, se documenta la instrucción y se suma el resto del equipo. Después, el seguimiento.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo medir si se vende más",
      },
      {
        tipo: "tabla",
        titulo: "Indicadores comerciales para antes y después",
        columnas: ["Indicador", "Qué muestra"],
        filas: [
          ["Días desde el pedido hasta el envío del presupuesto", "Velocidad de respuesta"],
          ["Presupuestos enviados por semana y por vendedor", "Capacidad"],
          ["Presupuestos con al menos un seguimiento", "Disciplina comercial"],
          ["Tasa de cierre (presupuestos aceptados sobre enviados)", "Resultado"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La tasa de cierre es la que más importa y la que más tarda en moverse. Medila durante al menos dos o tres meses antes de sacar conclusiones. Tenemos una guía para [calcular cuánto tiempo ahorra una tarea](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia) sin engañarte con los números.",
      },
      {
        tipo: "subtitulo",
        texto: "Límites que conviene poner",
      },
      {
        tipo: "lista",
        items: [
          "**Ningún precio sale sin revisar.** La IA puede tomar un precio viejo o calcular mal un descuento.",
          "**Datos de clientes, con cuidado.** Usá un plan de trabajo y escribí qué se puede subir. Lo explicamos en [la política de uso de IA en una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
          "**El trato personal no se delega.** La IA prepara; la relación la sostiene el vendedor.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo de una semana del equipo comercial",
      },
      {
        tipo: "parrafo",
        texto:
          "Así se ve una semana de un equipo comercial de tres personas que ya trabaja con IA en sus tareas de todos los días. El lunes, la IA prepara la lista de presupuestos enviados la semana anterior sin respuesta, con un borrador de seguimiento para cada uno, que cada vendedor revisa y envía. Durante la semana, cada pedido de cotización se convierte en un borrador de presupuesto en minutos, a partir de la lista de precios cargada en un proyecto. Antes de cada visita, la IA arma una ficha de una página con el historial del cliente. El viernes, un resumen de la cartera muestra qué clientes compraron menos que el trimestre anterior. Ninguna de estas tareas reemplaza al vendedor: le saca de encima la parte de buscar, copiar y acordarse.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para llegar ahí no hace falta hacer todo a la vez: el orden que proponemos es presupuestos primero, seguimiento después y el resto cuando esas dos tareas ya funcionen sin ayuda.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo puede ayudar la IA a vender más en una PyME?** Liberando tiempo del trabajo administrativo de la venta. Arma el primer borrador de los presupuestos, lista los que no tuvieron respuesta y redacta mensajes de seguimiento, prepara resúmenes antes de las visitas y analiza la cartera para encontrar clientes que bajaron sus compras. Ese tiempo vuelve a la venta. El efecto en la facturación se mide en meses, no en días.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo hacer presupuestos con ChatGPT?** Sí, y es una de las tareas donde más tiempo se ahorra. Dale el pedido del cliente, tu lista de precios actualizada y dos presupuestos anteriores como modelo, y pedile un borrador con el mismo formato. Indicale que no invente precios ni datos que falten. El vendedor revisa cada número antes de enviar. Conviene guardar todo en un proyecto para no repetir las instrucciones.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué datos necesita la IA para ayudar en ventas?** La lista de precios actualizada, presupuestos anteriores que sirvan de modelo, una planilla de presupuestos enviados con fecha y estado, y si es posible, la planilla de ventas por cliente de los últimos doce meses. Con esos cuatro elementos, la IA pasa de dar respuestas genéricas a trabajar sobre tu negocio real. Sin ellos, cualquier herramienta rinde poco.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Necesito un CRM para usar IA en ventas?** No para empezar. Una planilla bien armada con cliente, fecha, monto y estado de cada presupuesto alcanza para que la IA te ayude con el seguimiento y el análisis. Un CRM tiene sentido cuando el equipo comercial crece o cuando la planilla se vuelve difícil de mantener. Muchos CRM ya traen funciones de IA, pero sin datos ordenados tampoco rinden.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo sé si la IA mejoró las ventas?** Midiendo antes y después cuatro números: días desde el pedido hasta el envío del presupuesto, presupuestos enviados por semana, porcentaje de presupuestos con seguimiento y tasa de cierre. Los tres primeros se mueven en semanas. La tasa de cierre tarda más: dale dos o tres meses antes de sacar conclusiones, y compará con el mismo período del año anterior si tu negocio tiene estacionalidad.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "nadIA — Encuesta nacional sobre adopción de IA en PyMEs argentinas", url: NADIA },
        ],
      },
    ],
  },

  /* =================================================================
     G5 — IA PARA ADMINISTRACIÓN
     ================================================================= */
  {
    slug: "ia-para-administracion-pyme-cobranzas-conciliaciones-reportes",
    titulo: "IA para administración en una PyME: cobranzas, conciliaciones y reportes sin errores (guía 2026)",
    tituloSeo: "IA para administración en una PyME: guía 2026",
    categoria: "Método",
    fecha: "2026-10-16",
    fechaLabel: "16 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Cómo usar la IA en la administración de una PyME argentina: seguimiento de cobranzas, conciliación de pagos, carga de facturas de proveedores, reportes mensuales y control de gastos. Qué tareas conviene empezar, cuáles requieren más cuidado y cómo evitar errores en números que importan.",
    paraQuien: PARA + " Sirve a responsables de administración, a quien lleva las cuentas en una empresa chica y a dueños que quieren números más rápido.",
    claves: [
      "**Donde más rinde:** recordatorios de cobranza, conciliación de cobros con facturas, carga de comprobantes y el informe mensual para dirección.",
      "**La regla de oro:** la IA prepara y detecta diferencias; los números finales se verifican contra el sistema o el banco.",
      "**Planillas ordenadas primero:** la IA rinde en proporción al orden de los datos que recibe.",
      "**Más rápido no es el único resultado:** menos errores de carga y diferencias detectadas antes de fin de mes también cuentan.",
    ],
    img: "/images/blog/ia-para-administracion-pyme-cobranzas-conciliaciones-reportes.jpg",
    imgLabel: "/images/blog/ia-para-administracion-pyme-cobranzas-conciliaciones-reportes.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La administración de una PyME es donde más horas se van en tareas que nadie ve: perseguir pagos, cruzar transferencias con facturas, cargar comprobantes, armar el informe de fin de mes. Son tareas con reglas claras y mucho volumen, que es exactamente donde la IA rinde. Pero también son tareas donde **un error cuesta plata**, así que acá la forma de trabajar importa tanto como la herramienta.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esta guía repasa las cinco tareas administrativas donde más vemos rendir a la IA en PyMEs argentinas, con instrucciones de ejemplo y los controles que no pueden faltar.",
      },
      {
        tipo: "subtitulo",
        texto: "La regla de oro de la IA en administración",
      },
      {
        tipo: "cita",
        texto:
          "La IA prepara, ordena y señala diferencias. Los números finales se verifican contra el sistema, el banco o el comprobante original. Siempre.",
      },
      {
        tipo: "parrafo",
        texto:
          "Los modelos de IA pueden equivocarse al sumar, confundir una fila o leer mal un número en un PDF. Por eso, en administración, la IA no reemplaza el control: lo acelera. Le pedimos que **marque de dónde sale cada número** (la fila, la página, el comprobante) para que verificar lleve segundos.",
      },
      {
        tipo: "subtitulo",
        texto: "1. Cobranzas: recordatorios que salen a tiempo",
      },
      {
        tipo: "parrafo",
        texto:
          "Con la planilla de facturas pendientes (cliente, número, fecha de vencimiento, monto), la IA puede armar cada semana la lista de vencidas y por vencer, y redactar un mensaje distinto según el caso: un recordatorio amable para quien se atrasó tres días, uno más firme para quien lleva un mes, una propuesta de plan para quien acumula varias. La persona de administración revisa y envía.",
      },
      {
        tipo: "cita",
        texto:
          "Con la planilla adjunta, listá las facturas vencidas agrupadas por cliente, con días de atraso y monto total. Para cada cliente, redactá un mensaje de WhatsApp: cordial si el atraso es menor a 10 días, firme y con fecha propuesta de pago si es mayor a 30. No incluyas montos que no estén en la planilla.",
      },
      {
        tipo: "parrafo",
        texto:
          "Este es uno de los lugares donde un asistente que trabaja solo, como los dots de ChatGPT, puede preparar la lista cada lunes. Lo contamos en [cómo armar el primer dot para tu empresa](/blog/dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa).",
      },
      {
        tipo: "subtitulo",
        texto: "2. Conciliación: cruzar cobros con facturas",
      },
      {
        tipo: "parrafo",
        texto:
          "Cruzar el extracto del banco o de Mercado Pago con las facturas emitidas es de las tareas más tediosas de una administración. La IA ayuda a hacer el primer cruce: qué cobros coinciden con qué facturas, cuáles no tienen factura asociada y qué facturas siguen sin cobrar. Las coincidencias dudosas (montos parecidos, nombres distintos) quedan marcadas para revisión humana.",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos condiciones para que funcione: que el extracto y la planilla de facturas estén en un formato ordenado (columnas claras, una fila por movimiento) y que la conciliación final se cierre contra el sistema contable. Si las planillas están desordenadas, primero [ordená la casa](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "3. Carga de facturas y comprobantes",
      },
      {
        tipo: "parrafo",
        texto:
          "Las facturas de proveedores llegan por correo, en PDF, con formatos distintos. La IA puede leerlas y extraer proveedor, número, fecha, neto, impuestos y total en una fila de planilla, lista para revisar y cargar. Con una automatización, esto pasa solo cada vez que llega un correo con factura; lo explicamos en la [guía para automatizar tareas con IA](/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso).",
      },
      {
        tipo: "parrafo",
        texto:
          "Control indispensable: comparar el total extraído con la suma de neto e impuestos. Si no coincide, la fila se marca. Es una verificación simple que atrapa la mayoría de los errores de lectura.",
      },
      {
        tipo: "subtitulo",
        texto: "4. El informe mensual para dirección",
      },
      {
        tipo: "parrafo",
        texto:
          "Con las planillas del mes —ventas, cobranzas, gastos, saldos—, la IA redacta un informe de una página: qué pasó, qué cambió respecto del mes anterior y qué hay que decidir. El responsable de administración lo revisa, corrige y completa con lo que sólo él sabe. Lo que antes llevaba una tarde, ahora lleva una hora.",
      },
      {
        tipo: "lista",
        items: [
          "**Qué pasó:** ventas, cobranzas y gastos del mes, con la variación respecto del anterior.",
          "**Qué llama la atención:** un gasto que subió mucho, un cliente que se atrasó, un proveedor que aumentó.",
          "**Qué hay que decidir:** dos o tres puntos concretos para la reunión de dirección.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "5. Control de gastos y suscripciones",
      },
      {
        tipo: "parrafo",
        texto:
          "Con el resumen de la tarjeta de la empresa o los débitos del banco de tres meses, la IA puede listar los gastos recurrentes, agruparlos por rubro y marcar los que subieron o los que nadie reconoce. Suele aparecer más de una suscripción olvidada, muchas veces de herramientas de IA. Lo contamos en [por qué tu PyME paga suscripciones de IA que no usa](/blog/auditar-suscripciones-de-ia-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Por dónde empezar: un orden sugerido",
      },
      {
        tipo: "tabla",
        titulo: "Las cinco tareas, de menor a mayor complejidad",
        columnas: ["Tarea", "Riesgo de error", "Dificultad", "Empezar en"],
        filas: [
          ["Informe mensual", "Bajo (lo revisa una persona)", "Baja", "Semana 1"],
          ["Recordatorios de cobranza", "Bajo (una persona envía)", "Baja", "Semana 1"],
          ["Control de gastos", "Bajo", "Baja", "Semana 2"],
          ["Carga de facturas", "Medio", "Media", "Semana 3"],
          ["Conciliación", "Medio", "Media a alta", "Semana 4 en adelante"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Es el mismo recorrido del [Método INTEGRA](/programa-integra): ordenar los datos, elegir la tarea con menos riesgo, probarla con una persona responsable y decidir con números. Si la administración la lleva un estudio contable externo, también hay mucho para ordenar del lado del intercambio de documentación; lo vimos en [un estudio contable y la documentación que nunca llega completa](/blog/ejemplo-estudio-contable-documentacion-de-clientes-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué datos subir y cuáles no",
      },
      {
        tipo: "parrafo",
        texto:
          "La información administrativa es sensible: datos de clientes, cuentas bancarias, sueldos. Usá un plan de trabajo (ChatGPT Business, Claude Team, Gemini en Workspace) y no cuentas personales gratuitas. Escribí en la política de la empresa qué se puede subir. Para sueldos y datos personales del equipo, la recomendación es más estricta: o se anonimizan, o no se suben. Lo explicamos en [es seguro subir datos de tu empresa a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt).",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo de mes en administración",
      },
      {
        tipo: "parrafo",
        texto:
          "En una empresa de servicios de 25 personas, la administración trabaja así después de unos meses con IA. La primera semana del mes, la IA arma el informe para la dirección a partir de las planillas de ventas, cobranzas y gastos, y la responsable revisa cada número antes de enviarlo. Cada lunes, la IA prepara los recordatorios de cobranza para las facturas vencidas, con el tono adecuado según los días de atraso, y una persona los revisa y los manda. Las facturas de proveedores que llegan por correo se extraen a una planilla de compras, con control de totales. Y una vez por mes, se cruzan los cobros del extracto bancario con las facturas emitidas, marcando las diferencias para revisar a mano.",
      },
      {
        tipo: "parrafo",
        texto:
          "El cambio más grande no fue el tiempo ahorrado, aunque lo hubo, sino que las tareas dejaron de depender de que una sola persona se acordara de hacerlas. Los recordatorios salen siempre el lunes, el informe llega siempre la primera semana y las diferencias se ven antes de que se acumulen. Para el orden en que conviene empezar, mirá la sección «Por dónde empezar» más arriba.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu administración es de una sola persona, el orden es el mismo, pero conviene empezar por la tarea que más le pesa a esa persona, no por la que parece más moderna. Muchas veces son los recordatorios de cobranza, porque requieren constancia y generan incomodidad: con borradores listos cada lunes, la tarea deja de postergarse.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo se usa la IA en la administración de una PyME?** Para preparar el trabajo repetitivo: listar facturas vencidas y redactar recordatorios de cobranza, hacer un primer cruce de cobros con facturas, extraer datos de facturas de proveedores, armar el informe mensual para dirección y revisar gastos recurrentes. La IA prepara y marca diferencias, y una persona verifica los números contra el sistema o el banco antes de usarlos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Se puede confiar en los números que calcula la IA?** No sin verificar. Los modelos de IA pueden equivocarse al sumar, confundir filas o leer mal un PDF. Por eso conviene pedirle que indique de dónde sale cada número y hacer controles simples, como comparar el total de una factura con la suma de neto e impuestos. La IA acelera el control; no lo reemplaza.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede hacer la conciliación bancaria?** Puede hacer el primer cruce: qué cobros coinciden con qué facturas, cuáles no tienen factura y qué facturas siguen sin cobrar, dejando marcados los casos dudosos. La conciliación final se cierra en el sistema contable, por una persona. Para que funcione, el extracto y la planilla de facturas tienen que estar ordenados, con una fila por movimiento y columnas claras.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tarea administrativa conviene automatizar primero?** Una de bajo riesgo, donde una persona revisa antes de que el resultado se use: el informe mensual para dirección o los recordatorios de cobranza. Permiten aprender a trabajar con la IA sin arriesgar números. Después se pasa a la carga de facturas y, por último, a la conciliación, que requiere datos más ordenados y más controles.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro subir información contable a una herramienta de IA?** Depende del plan y de qué información. Con planes de trabajo como ChatGPT Business, Claude Team o Gemini en Workspace, los datos no se usan para entrenar por defecto y hay administración de cuentas. Aun así, conviene escribir qué se puede subir, anonimizar sueldos y datos personales, y no usar cuentas personales gratuitas para información de la empresa.",
      },
      {
        tipo: "fuentes",
        items: [
          { label: "nadIA — Encuesta nacional sobre adopción de IA en PyMEs argentinas", url: NADIA },
        ],
      },
    ],
  },
];
