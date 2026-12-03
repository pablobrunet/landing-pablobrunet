/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 4 de 5)
   5 de metodología + 1 de herramientas (cómo comparar)
   ===================================================================== */
import type { Post } from "./blog";

export const blogDic4: Post[] = [
  /* =================================================================
     M4 — CÓMO CALCULAR EL TIEMPO AHORRADO
     ================================================================= */
  {
    slug: "como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia",
    titulo: "Cómo calcular cuánto tiempo ahorra una tarea con IA (sin hacerte trampa con los números)",
    tituloSeo: "Cómo calcular el tiempo que ahorra la IA en una tarea",
    categoria: "Método",
    fecha: "2026-11-02",
    fechaLabel: "2 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "«Nos ahorra horas» no es un dato. Una cuenta de cuatro pasos para medir el tiempo ahorrado de verdad: qué contar antes, qué sumar después (la revisión, el mantenimiento) y cómo convertirlo en algo que el dueño pueda decidir.",
    img: "/images/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia.jpg",
    imgLabel: "/images/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Es común escuchar «esto nos ahorra un montón de tiempo» y, al preguntar cuánto, no tener cifra. El problema no es que sea mentira: es que cuando no se mide, no se puede decidir si seguir, ajustar o abandonar. Esta cuenta es simple y entra en una planilla de seis filas.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 1: medir cómo se hace hoy",
      },
      {
        tipo: "parrafo",
        texto:
          "Antes de usar IA, cronometrá la tarea cinco veces, en días distintos. No estimes de memoria: casi siempre se subestima. Anotá los **minutos por vez** y las **veces por semana**.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 2: medir cómo se hace con IA, incluyendo todo",
      },
      {
        tipo: "parrafo",
        texto:
          "Acá es donde se suele hacer trampa sin querer: se mide sólo lo que tarda la IA y se olvida lo demás. La cuenta honesta suma:",
      },
      {
        tipo: "lista",
        items: [
          "**Preparar el pedido o pasar los datos** a la herramienta.",
          "**Revisar y corregir** lo que devuelve. Esta suele ser la parte más grande.",
          "**Mantener las instrucciones** actualizadas, si cambian precios o reglas.",
          "**Los errores que se escaparon** y hubo que arreglar después.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Paso 3: hacer la cuenta",
      },
      {
        tipo: "tabla",
        titulo: "Ejemplo con una tarea de consultas de precio (números de ejemplo)",
        columnas: ["", "Antes", "Con IA"],
        filas: [
          ["Veces por semana", "40", "40"],
          ["Minutos por vez (todo incluido)", "12", "5"],
          ["Minutos por semana", "480", "200"],
          ["Mantenimiento de instrucciones", "—", "30 por semana"],
          ["Total por semana", "480 min (8 h)", "230 min (3,8 h)"],
          ["Ahorro por semana", "", "250 min (4,2 h)"],
        ],
        fuente: "Números de ejemplo para ilustrar la cuenta; no son de un cliente.",
      },
      {
        tipo: "parrafo",
        texto:
          "Observá la fila del mantenimiento: sin ella, el ahorro parecería de 280 minutos y no de 250. Un 10% de diferencia que alguien termina pagando en otro lado.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso 4: traducirlo a una decisión",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuatro horas por semana son más de 16 por mes. La pregunta ya no es «¿ahorra?» sino «¿qué hace esa persona con esas horas?». Si no hay respuesta, el ahorro se evapora. Algunas respuestas buenas:",
      },
      {
        tipo: "lista",
        items: [
          "**Contestar más rápido** a los clientes, y medir el tiempo de respuesta.",
          "**Ocuparse de tareas que hoy no se hacen**, como el seguimiento de presupuestos.",
          "**Bajar errores:** menos tiempo rehaciendo.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué más medir además del tiempo",
      },
      {
        tipo: "tabla",
        titulo: "Un indicador por tipo de resultado",
        columnas: ["Resultado", "Indicador"],
        filas: [
          ["Velocidad", "Tiempo hasta la primera respuesta al cliente"],
          ["Calidad", "Cantidad de errores por semana"],
          ["Ventas", "Presupuestos enviados y aceptados"],
          ["Costo", "Horas, más el gasto de la herramienta"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y el costo de la herramienta?** Se resta aparte. Si querés ver los rangos, mirá [cuánto cuesta implementar IA en una PyME](/blog/cuanto-cuesta-implementar-ia-pyme-2026) y cómo [auditar las suscripciones](/blog/auditar-suscripciones-de-ia-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si el ahorro es chico?** Entonces quizás no era la tarea correcta; está bien, es una buena razón para [cortar una prueba](/blog/cuando-abandonar-una-prueba-de-ia). Más sobre el criterio, en [cómo medir si la IA sirve](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) medimos cada tarea antes y después, con la planilla de tu empresa. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     M5 — PRIMEROS 30 DÍAS
     ================================================================= */
  {
    slug: "primeros-30-dias-de-ia-en-una-pyme-semana-por-semana",
    titulo: "Los primeros 30 días de IA en una PyME, semana por semana: qué hacer y qué no hacer todavía",
    tituloSeo: "Primeros 30 días de IA en una PyME, semana por semana",
    categoria: "Método",
    fecha: "2026-11-06",
    fechaLabel: "6 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un plan concreto para el primer mes: semana 1, elegir una tarea y medirla; semana 2, escribir la instrucción y probar con datos viejos; semana 3, usar con revisión; semana 4, decidir si seguir, ajustar o parar. Con lo que conviene dejar para después.",
    img: "/images/blog/primeros-30-dias-de-ia-en-una-pyme-semana-por-semana.jpg",
    imgLabel: "/images/blog/primeros-30-dias-de-ia-en-una-pyme-semana-por-semana.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una de las razones por las que la IA «no pasa nada» en muchas empresas es que nunca tuvo un calendario. Se prueba cuando hay tiempo, es decir, nunca. Un mes con cuatro semanas, una tarea y un responsable le da forma al arranque.",
      },
      {
        tipo: "subtitulo",
        texto: "Antes de empezar",
      },
      {
        tipo: "lista",
        items: [
          "**Un responsable con nombre.** Alguien que tenga una hora diaria; no el dueño, salvo que sea una empresa muy chica.",
          "**Una sola tarea.** Una sola, por el [límite de iniciativas](/blog/limite-de-iniciativas-de-ia-en-curso).",
          "**Un plan de empresa**, no cuentas personales, para no mezclar datos.",
        ],
      },
      {
        tipo: "tabla",
        titulo: "El mes, de un vistazo",
        columnas: ["Semana", "Objetivo", "Resultado esperado"],
        filas: [
          ["1", "Elegir y medir", "Una tarea elegida y su tiempo y errores de hoy"],
          ["2", "Escribir y probar", "La instrucción probada con diez casos viejos"],
          ["3", "Usar con revisión", "La tarea corriendo de verdad, con una persona revisando"],
          ["4", "Decidir", "Seguir, ajustar o abandonar; y elegir la segunda tarea"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Semana 1: elegir y medir",
      },
      {
        tipo: "lista",
        items: [
          "Armar el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero) con tres a seis personas, en una hora.",
          "Elegir la tarea con más puntos.",
          "Cronometrarla cinco veces y contar errores. **Es el número que después vas a comparar.**",
          "Anotar quién la hace hoy, y avisarle: no es una evaluación, es una ayuda.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Semana 2: escribir y probar con casos viejos",
      },
      {
        tipo: "lista",
        items: [
          "Escribir la instrucción con la [plantilla de siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
          "Probarla con diez casos que ya se resolvieron a mano: comparar lo que hace la IA con lo que se hizo.",
          "Anotar cada error y corregir la instrucción. Repetir hasta que fallen pocas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Semana 3: usar de verdad, con revisión",
      },
      {
        tipo: "lista",
        items: [
          "La persona que hace la tarea la hace ahora con la IA, y revisa cada salida con la [lista de control](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia).",
          "Cada día, cinco minutos para anotar qué funcionó y qué no.",
          "Una reunión corta a mitad de semana, con el formato de la [reunión semanal de adopción](/blog/reunion-semanal-de-adopcion-de-ia).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Semana 4: decidir",
      },
      {
        tipo: "lista",
        items: [
          "Medir lo mismo que en la semana 1 y [hacer la cuenta](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
          "Decidir en una reunión: seguir, ajustar o [abandonar](/blog/cuando-abandonar-una-prueba-de-ia).",
          "Guardar la instrucción que funciona en un lugar compartido.",
          "Elegir la segunda tarea del mapa.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que conviene dejar para después",
      },
      {
        tipo: "lista",
        items: [
          "**Comprar varias herramientas a la vez.**",
          "**Capacitar a toda la empresa.** Primero que una persona lo haga bien con una tarea real.",
          "**Automatizar sin revisión.** Recién cuando tengas dos meses de datos buenos.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si en la semana 4 no funcionó?** Se aprende algo y se elige otra tarea. Es un resultado válido, y se descubre en un mes y no en un año.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta un especialista?** No para la primera tarea. Para una guía más amplia, está [cómo implementar IA en una PyME](/blog/como-implementar-inteligencia-artificial-en-una-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "Este calendario es la base del [Programa INTEGRA](/programa-integra), con acompañamiento semana a semana. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     M6 — ORDENAR PLANILLAS Y CARPETAS
     ================================================================= */
  {
    slug: "ordenar-planillas-y-carpetas-antes-de-usar-ia",
    titulo: "Antes de usar IA, ordená la casa: siete arreglos en planillas y carpetas que mejoran todo lo que viene después",
    tituloSeo: "Ordenar planillas y carpetas antes de usar IA",
    categoria: "Método",
    fecha: "2026-11-11",
    fechaLabel: "11 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "La IA trabaja con lo que le des. Si la lista de precios tiene tres versiones y las planillas tienen celdas combinadas, los resultados salen mal sin que sea culpa de la herramienta. Siete arreglos de una tarde que preparan los datos de tu empresa.",
    img: "/images/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia.jpg",
    imgLabel: "/images/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Una pregunta frecuente: «probé la IA con mis datos y se equivocó mucho». Casi siempre el problema no estaba en la IA, sino en que los datos estaban desordenados: tres listas de precios, nombres de archivos como «final_final2», planillas con celdas combinadas. Ordenar esto es poco vistoso, pero es lo que más mejora los resultados.",
      },
      {
        tipo: "subtitulo",
        texto: "Siete arreglos, de una tarde",
      },
      {
        tipo: "tabla",
        titulo: "Antes y después",
        columnas: ["Arreglo", "Antes", "Después"],
        filas: [
          ["1. Una sola versión vigente", "Lista_precios, Lista_precios_nueva, Lista_final", "Una lista vigente; las viejas, en una carpeta «archivo»"],
          ["2. Nombres con fecha y tema", "Presupuesto cliente nuevo.docx", "2026-11_presupuesto-modelo.docx"],
          ["3. Una fila de encabezado", "Títulos en tres filas, celdas combinadas", "Una fila con nombres de columna claros"],
          ["4. Un código por producto o cliente", "«Aceite 900» o «aceite girasol»", "Código único, igual en todas las planillas"],
          ["5. Una carpeta por tema", "Todo en «Escritorio»", "Ventas, Compras, Clientes, Procedimientos"],
          ["6. Quitar duplicados", "El mismo cliente escrito de cuatro maneras", "Un solo nombre, y una columna de apodos si hace falta"],
          ["7. Una hoja «léeme»", "Nadie sabe qué significa cada columna", "Una hoja con qué es cada dato y quién lo actualiza"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Por qué importa para la IA",
      },
      {
        tipo: "lista",
        items: [
          "**Con dos versiones de una lista, usa cualquiera.** Y no avisa cuál usó.",
          "**Los códigos únicos evitan confundir productos parecidos.**",
          "**Las celdas combinadas** hacen que una columna se lea mal.",
          "**Una hoja «léeme»** le da el contexto que una persona tiene en la cabeza.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Por dónde empezar",
      },
      {
        tipo: "parrafo",
        texto:
          "No ordenes todo. Ordená **lo que usa la tarea que elegiste** en el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero). Si es la cotización, la lista de precios y los modelos de presupuesto; si son las consultas de clientes, las preguntas frecuentes. Una hora por cada punto, con una persona responsable.",
      },
      {
        tipo: "subtitulo",
        texto: "Una regla para que no se vuelva a desordenar",
      },
      {
        tipo: "parrafo",
        texto:
          "Que cada lista tenga **una persona responsable** de actualizarla, con nombre y una fecha de revisión. Es la misma regla que sirve para cualquier [criterio común de IA](/blog/criterio-comun-de-ia-en-la-empresa): lo que no tiene dueño se desactualiza.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo pedirle a la IA que ordene mis archivos?** Para detectar duplicados o proponer nombres, ayuda. Pero la decisión de cuál es la versión vigente es tuya, y los archivos con datos de clientes no van a una cuenta gratuita.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tarda?** Una tarde por tarea, en una empresa chica. Es menos de lo que se pierde corrigiendo resultados por datos mal armados.",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) preparamos los datos de la primera tarea junto con tu equipo. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     M7 — BIBLIOTECA DE IA DEL EQUIPO
     ================================================================= */
  {
    slug: "biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona",
    titulo: "La biblioteca de IA del equipo: dónde guardar lo que funciona para que no lo sepa una sola persona",
    tituloSeo: "Biblioteca de IA del equipo: guardar lo que funciona",
    categoria: "Método",
    fecha: "2026-11-15",
    fechaLabel: "15 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Cuando alguien del equipo descubre cómo hacer algo bien con IA, el hallazgo suele quedar en su cabeza. Una carpeta compartida con una ficha por tarea resuelve eso: qué se guarda, cómo se organiza y quién la cuida para que la IA no sea de una sola persona.",
    img: "/images/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona.jpg",
    imgLabel: "/images/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En muchas empresas hay una persona que «sabe de IA»: la que tiene los pedidos que funcionan, los trucos y los errores ya aprendidos. Cuando esa persona se va de vacaciones o renuncia, la empresa vuelve a cero. Y mientras está, nadie más aprende. Un lugar compartido, simple y ordenado, evita las dos cosas.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué se guarda",
      },
      {
        tipo: "lista",
        items: [
          "**Instrucciones que funcionan,** con la fecha de la última mejora (ver la [plantilla](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia)).",
          "**Ejemplos buenos:** respuestas, informes y presupuestos aprobados, sin datos de clientes.",
          "**Errores y cómo se corrigieron.** Es lo que más enseña.",
          "**Reglas de datos:** qué se puede subir y qué no.",
          "**Medidas:** cuánto tardaba la tarea antes y cuánto tarda ahora.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Una ficha por tarea",
      },
      {
        tipo: "tabla",
        titulo: "La ficha, con sus campos",
        columnas: ["Campo", "Ejemplo"],
        filas: [
          ["Tarea", "Responder reclamos por demora"],
          ["Responsable", "Nombre de una persona"],
          ["Herramienta", "La que se usa hoy"],
          ["Instrucción", "Enlace al documento"],
          ["Cómo se revisa", "Enlace a la lista de control"],
          ["Última mejora", "Fecha y qué cambió"],
          ["Resultado medido", "Minutos por vez antes y ahora"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se organiza",
      },
      {
        tipo: "parrafo",
        texto:
          "Una carpeta compartida por área (Ventas, Administración, Atención) con una ficha por tarea dentro. Nada de ponerle nombre a las cosas con jerga: «Responder reclamos por demora» sirve más que «Prompt de CX v3». Y una sola persona que cuida la biblioteca.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se mantiene viva",
      },
      {
        tipo: "lista",
        items: [
          "**Una revisión por mes**, de media hora: ¿qué se usó?, ¿qué quedó viejo?",
          "**Una regla:** nada se usa «en producción» si no tiene ficha.",
          "**Un espacio en la [reunión semanal](/blog/reunion-semanal-de-adopcion-de-ia)** para sumar lo nuevo.",
          "**Una persona a cargo**, aunque sea unas pocas horas por mes.",
        ],
      },
      {
        tipo: "cita",
        texto: "Lo que se aprende y no se guarda, se aprende dos veces.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta una herramienta especial?** No. Una carpeta de Drive o de Microsoft, con una planilla índice, alcanza. Lo importante es el hábito, no el programa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que sólo una persona dependa?** Lo vimos en [adopción de IA sin depender de una persona](/blog/adopcion-de-ia-sin-depender-de-una-persona).",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa con la capacitación?** Una biblioteca ordenada vale más que un día de charla: ver por qué [la capacitación no alcanza](/blog/capacitacion-de-ia-no-alcanza).",
      },
      {
        tipo: "parrafo",
        texto:
          "Armar y mantener esta biblioteca es parte del [Programa INTEGRA](/programa-integra), para que lo que se aprende quede en la empresa. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     M8 — DIEZ PREGUNTAS ANTES DE CONTRATAR
     ================================================================= */
  {
    slug: "diez-preguntas-antes-de-contratar-a-quien-implemente-ia",
    titulo: "Diez preguntas para hacerle a quien te ofrezca implementar IA en tu empresa (incluidos nosotros)",
    tituloSeo: "Diez preguntas antes de contratar a quien implemente IA",
    categoria: "Método",
    fecha: "2026-11-27",
    fechaLabel: "27 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Hay muchos que ofrecen «implementar IA». Para distinguir a quien entiende tu negocio de quien vende una herramienta, diez preguntas con lo que conviene escuchar en cada respuesta y las señales de alerta. Sirven para cualquier proveedor, y nosotros también deberíamos poder contestarlas.",
    img: "/images/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia.jpg",
    imgLabel: "/images/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En el último año aparecieron consultores, agencias, cursos y «expertos en IA» en cantidad. Algunos son excelentes y otros revenden una herramienta con un nombre nuevo. Para una PyME, equivocarse cuesta plata y, peor, tiempo y desgaste del equipo. Estas diez preguntas ayudan a distinguir.",
      },
      {
        tipo: "tabla",
        titulo: "Las diez preguntas",
        columnas: ["Pregunta", "Una buena respuesta", "Señal de alerta"],
        filas: [
          ["1. ¿Por dónde empezás?", "Por entender mis tareas y mis números", "Por mostrarme una herramienta"],
          ["2. ¿Qué voy a poder hacer yo solo cuando termines?", "Algo concreto: instrucciones, listas de control, un método", "«Nos necesitás para seguir»"],
          ["3. ¿Cómo vamos a medir si sirvió?", "Un indicador acordado antes: tiempo, errores, respuesta", "«Se va a notar»"],
          ["4. ¿De quién es lo que se construye?", "Mío: instrucciones, automatizaciones y cuentas", "Queda en cuentas del proveedor"],
          ["5. ¿A qué accesos necesitás?", "Los mínimos, con una lista", "«Dame todas las claves»"],
          ["6. ¿Qué pasa con mis datos?", "Un plan de empresa y reglas por escrito", "No saber contestar"],
          ["7. ¿Cuánto cuesta todo, mes a mes?", "Una cifra clara, y qué es fija y qué variable", "Un presupuesto sin detalle"],
          ["8. ¿Qué cosas NO vas a hacer?", "Una lista honesta de límites", "«Todo se puede»"],
          ["9. ¿Qué casos reales podés mostrar?", "Alguno que pueda confirmarse con el cliente", "Casos sin nombre ni números"],
          ["10. ¿Qué pasa si no funciona?", "Un plan para parar sin perder todo", "No haberlo pensado"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las tres que más separan",
      },
      {
        tipo: "parrafo",
        texto:
          "**La 2** es la más reveladora. Un buen proveedor busca que dependas menos de él con el tiempo. Si tu equipo no aprendió nada que pueda repetir, pagaste una herramienta con alguien que la maneja.",
      },
      {
        tipo: "parrafo",
        texto:
          "**La 3** evita el mayor problema de cualquier proyecto: no saber si sirvió. Si no hay número de partida, después nadie puede decir si mejoró. Lo explicamos en [cómo medir si la IA sirve](/blog/como-medir-si-ia-sirve-pyme).",
      },
      {
        tipo: "parrafo",
        texto:
          "**La 9** es la que más cuesta. Los casos verificables son escasos y valen mucho; desconfiá de los resultados muy redondos y sin nombre.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo usar la lista",
      },
      {
        tipo: "lista",
        items: [
          "**Mandá las preguntas por escrito** y pedí las respuestas por escrito. Las respuestas vagas se notan más.",
          "**Compará a dos proveedores** con la misma lista.",
          "**Escuchá cuántas veces dicen «depende»** y si después explican de qué.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Y la pregunta que va antes de todas: **¿lo necesito?** Hay empresas que con la [guía de por dónde empezar](/blog/por-donde-empezar-a-implementar-ia-en-una-empresa) y un responsable interno avanzan muy bien solas.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Estas preguntas valen también para ustedes?** Por supuesto, y por eso las publicamos. Si te hacen falta respuestas sobre el Programa INTEGRA, las vemos en la Consultoría Estratégica Gratuita, que es el primer paso y no te compromete a nada.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si lo hace un empleado?** También sirven: son las mismas preguntas que hay que hacerse antes de empezar. Revisá además [cómo cambian los roles](/blog/como-cambian-los-roles-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Para conocer cómo trabajamos, podés ver el [Programa INTEGRA](/programa-integra) y empezar con una Consultoría Estratégica Gratuita.",
      },
    ],
  },

  /* =================================================================
     H7 — GRILLA DE 8 PREGUNTAS PARA COMPARAR HERRAMIENTAS
     ================================================================= */
  {
    slug: "grilla-de-8-preguntas-para-comparar-herramientas-de-ia",
    titulo: "La grilla de ocho preguntas para comparar herramientas de IA sin perderse entre las ofertas",
    tituloSeo: "Cómo comparar herramientas de IA: una grilla de 8 preguntas",
    categoria: "Herramientas",
    fecha: "2026-11-20",
    fechaLabel: "20 de noviembre de 2026",
    lectura: "7 min de lectura",
    resumen:
      "Cada semana aparece una herramienta nueva con una promesa distinta. Una grilla de ocho preguntas, que se completa en media hora, para comparar dos o tres opciones con el mismo criterio: qué tarea resuelve, en qué idioma, cuánto cuesta realmente, qué pasa con tus datos y cómo te vas si no sirve.",
    img: "/images/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia.jpg",
    imgLabel: "/images/blog/grilla-de-8-preguntas-para-comparar-herramientas-de-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Elegir una herramienta mirando sólo lo que dice su página es como elegir una camioneta por la foto. Todas prometen ahorrar tiempo. Lo que varía es si resuelven tu tarea, a qué precio real y con qué riesgos. Esta grilla pone las mismas preguntas frente a cada opción.",
      },
      {
        tipo: "tabla",
        titulo: "La grilla (copiala en una planilla, una columna por herramienta)",
        columnas: ["Pregunta", "Qué escribir", "Por qué importa"],
        filas: [
          ["1. ¿Qué tarea mía resuelve?", "La tarea del mapa, con nombre", "Si no resuelve una tarea concreta, es curiosidad"],
          ["2. ¿Funciona bien en español?", "Probado con un caso real, no según la página", "Muchas herramientas rinden peor fuera del inglés"],
          ["3. ¿Cuánto cuesta en total?", "Por usuario, por uso o por mensaje; en dólares o pesos; con y sin impuestos", "El precio de la página casi nunca es el final"],
          ["4. ¿Qué pasa con mis datos?", "¿Se entrena con ellos? ¿Dónde se guardan?", "Define qué podés subir"],
          ["5. ¿Se conecta con lo que ya uso?", "Mail, planillas, WhatsApp, sistema de gestión", "Si hay que copiar y pegar, se deja de usar"],
          ["6. ¿Qué límites de uso tiene?", "Mensajes, minutos, archivos por mes", "Los planes baratos suelen quedarse cortos"],
          ["7. ¿Cómo me voy?", "Cómo exporto lo mío y qué queda", "Evita quedar atado"],
          ["8. ¿Quién la va a usar y le resulta fácil?", "Una persona del equipo la prueba una hora", "La mejor herramienta es la que se usa"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo completarla",
      },
      {
        tipo: "lista",
        items: [
          "**Probá cada herramienta con la misma tarea y los mismos diez casos.** Si usás casos distintos, no estás comparando.",
          "**Anotá lo que viste, no lo que dice la página.** Si un dato no se pudo verificar, escribí «no verificado».",
          "**Puntuá de 0 a 2 cada pregunta** y sumá. Pero mirá antes las preguntas 4 y 7: una mala respuesta ahí pesa más que el resto.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Tres trampas habituales",
      },
      {
        tipo: "lista",
        items: [
          "**La prueba gratuita que no representa el plan pago.** Los límites cambian; probá con lo que vas a contratar.",
          "**El precio por usuario con diez usuarios.** Multiplicalo, y fijate si la tarea la hacen dos personas o diez.",
          "**La comparación por funciones y no por tareas.** Más funciones no es mejor si no usás ninguna.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Ejemplos de comparaciones ya hechas con esta grilla",
      },
      {
        tipo: "lista",
        items: [
          "[Notas de reuniones: Otter, Fathom y Google Meet](/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa)",
          "[Automatizadores: Zapier, Make y n8n](/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme)",
          "[Asistentes con tus documentos: Claude y ChatGPT](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos)",
          "[Imágenes: Firefly, ChatGPT y Canva](/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva)",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas herramientas conviene comparar?** Dos o tres. Más, y la decisión se estira.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y las que ya pago?** Pasalas por la misma grilla una vez al año. Hay una guía en [auditar las suscripciones de IA](/blog/auditar-suscripciones-de-ia-pyme), y otra comparación de modelos en [ChatGPT, Gemini y Claude](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre).",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) elegimos las herramientas después de definir la tarea, y con esta misma lógica. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },
];
