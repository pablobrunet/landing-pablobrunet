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
    fecha: "2026-10-12",
    fechaLabel: "12 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "«Nos ahorra horas» no es un dato. Una cuenta de cuatro pasos para medir el tiempo ahorrado de verdad: qué contar antes, qué sumar después (la revisión, el mantenimiento) y cómo convertirlo en algo que el dueño pueda decidir.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve a quien tiene que decidir si una prueba de IA sigue, se ajusta o se abandona.",
    claves: [
      "**Cuatro pasos:** medir cómo se hace hoy, medir cómo se hace con IA incluyendo todo, hacer la cuenta y traducirla a una decisión.",
      "**Lo que más se olvida:** el tiempo de preparar el pedido, revisar y corregir, mantener las instrucciones y arreglar los errores que se escaparon.",
      "**Además del tiempo:** velocidad de respuesta, calidad, ventas y costo de la herramienta.",
      "**El resultado:** un número por semana que permite decidir con datos y no con impresiones.",
    ],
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
        texto: "Un ejemplo completo, con números",
      },
      {
        tipo: "parrafo",
        texto:
          "Para que la cuenta se vea entera, este es un ejemplo armado con supuestos: una PyME que prepara presupuestos para clientes nuevos. Reemplazá los números por los tuyos.",
      },
      {
        tipo: "tabla",
        titulo: "Presupuestos: antes y después (ejemplo)",
        columnas: ["Concepto", "Sin IA", "Con IA"],
        filas: [
          ["Presupuestos por semana", "15", "15"],
          ["Minutos por presupuesto (todo incluido)", "40", "15"],
          ["Revisar y corregir (incluido arriba)", "—", "6 de los 15"],
          ["Mantener la instrucción por semana", "—", "20 minutos"],
          ["Corregir errores que se escaparon por semana", "—", "15 minutos"],
          ["Total por semana", "600 minutos (10 horas)", "260 minutos (4 h 20 min)"],
        ],
        fuente: "Ejemplo ilustrativo con supuestos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Ahorro: unas 5 horas y 40 minutos por semana, unas 24 horas por mes. Si se hubiera medido sólo el tiempo de «escribir», el ahorro parecería mucho mayor. **Contar la revisión, el mantenimiento y los errores es lo que hace el número creíble.**",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo convertir horas en una decisión",
      },
      {
        tipo: "parrafo",
        texto:
          "Un ahorro en horas todavía no es una decisión. Hay que responder qué se hace con ese tiempo. Las opciones más comunes en una PyME son tres:",
      },
      {
        tipo: "lista",
        items: [
          "**Responder más rápido:** el presupuesto sale en el día en vez de a los dos días. Se mide en tiempo de respuesta y, después, en presupuestos aceptados.",
          "**Hacer lo que hoy no se hace:** el seguimiento de presupuestos, la llamada a clientes que dejaron de comprar, el informe que nunca llega. Se mide en tareas nuevas hechas.",
          "**Absorber más volumen sin sumar gente:** la empresa crece sin que el equipo colapse. Se mide en volumen por persona.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si el tiempo ahorrado no va a ningún lado, el ahorro se diluye. Por eso, en el [Método INTEGRA](/programa-integra), cada prueba se cierra con dos preguntas: cuánto ahorró y en qué se va a usar ese tiempo.",
      },
      {
        tipo: "subtitulo",
        texto: "Los errores más comunes al medir",
      },
      {
        tipo: "lista",
        items: [
          "**Medir el primer día.** Al principio todo tarda más porque se está aprendiendo. Medí después de una semana de uso.",
          "**Medir sólo los casos fáciles.** Los casos raros también llegan; incluí todos los de la semana.",
          "**Estimar en vez de medir.** «Calculo que tardo media hora» suele estar lejos. Cronometrá cinco casos reales antes de empezar.",
          "**No contar la calidad.** Si el resultado es más rápido pero hay más errores, el ahorro es falso. Llevá también la cuenta de errores.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para una visión más amplia de qué medir además del tiempo, tenemos [cómo medir si la IA le sirve a tu PyME](/blog/como-medir-si-ia-sirve-pyme). Y si estás eligiendo qué tarea medir primero, empezá por el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero).",
      },
      {
        tipo: "subtitulo",
        texto: "Una planilla simple para hacer la cuenta",
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta un sistema especial: una planilla con estas columnas alcanza para medir cualquier tarea y comparar antes y después.",
      },
      {
        tipo: "lista",
        items: [
          "**Fecha** en que se hizo la tarea.",
          "**Persona** que la hizo.",
          "**Caso:** qué cliente, pedido o documento.",
          "**Minutos sin IA** (en la etapa de medición inicial).",
          "**Minutos con IA,** contando el pedido, la espera, la revisión y las correcciones.",
          "**¿Salió bien sin corregir?** Sí o no.",
          "**Errores encontrados** en la revisión, en pocas palabras.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con veinte filas antes y veinte después, ya se puede sacar un promedio razonable. Conviene que cada persona anote en el momento, no al final de la semana, porque la memoria siempre redondea a favor de lo que queremos que pase.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer si el ahorro no aparece",
      },
      {
        tipo: "parrafo",
        texto:
          "A veces la cuenta da cerca de cero, o incluso negativa: con IA se tarda lo mismo o más. No es un fracaso, es información. Las causas más comunes son tres. La primera, una instrucción que todavía no está bien escrita, y entonces cada resultado necesita muchas correcciones. La segunda, datos desordenados, que obligan a buscar y copiar antes de pedirle algo a la IA. La tercera, una tarea que no era buena candidata, porque cada caso es distinto o porque revisar lleva tanto como hacerla. En los dos primeros casos conviene corregir y volver a medir; en el tercero, conviene cambiar de tarea.",
      },
      {
        tipo: "subtitulo",
        texto: "Por qué el tiempo no es lo único",
      },
      {
        tipo: "parrafo",
        texto:
          "Una tarea puede ahorrar poco tiempo y aun así valer la pena, porque reduce errores, porque deja de depender de una sola persona o porque se hace más rápido para el cliente. Y al revés: una tarea puede ahorrar tiempo y no cambiar nada si ese tiempo no se usa en otra cosa. Por eso, en el Método INTEGRA medimos tiempo, errores y velocidad de respuesta, y antes de empezar acordamos con la dirección en qué se va a usar el tiempo que se libere.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y repetí la medición a los tres meses: con la práctica, la revisión se hace más rápida y el ahorro suele crecer. Si en cambio baja, es una señal de que algo cambió en la tarea o en la herramienta y conviene revisarlo.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y el costo de la herramienta?** Se suma a la cuenta como un costo mensual y se compara con el valor del tiempo ahorrado. Si un plan cuesta unos 25 dólares por persona por mes y ahorra 20 horas mensuales, la cuenta cierra con holgura casi en cualquier sueldo. Lo que conviene revisar es que no se paguen varias herramientas para la misma tarea ni licencias que nadie usa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si el ahorro es chico?** Un ahorro chico puede valer la pena si la tarea es muy frecuente, si mejora la calidad o si libera tiempo en un momento crítico, como fin de mes. Si no se da ninguna de esas condiciones, conviene descartar la prueba sin culpa y pasar a la siguiente tarea del mapa. Descartar con números también es un buen resultado: evita seguir invirtiendo atención.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo se mide el tiempo que ahorra la IA en una tarea?** Midiendo la tarea antes y después, con todo incluido. Antes: cuántas veces se hace por semana y cuántos minutos lleva cada vez. Después: los minutos con IA, sumando preparar el pedido, revisar y corregir, mantener las instrucciones y arreglar los errores que se escaparon. La diferencia por semana es el ahorro real.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Durante cuánto tiempo hay que medir?** Dos semanas suelen alcanzar para tener un número confiable, siempre que se mida después de los primeros días de aprendizaje. Para tareas que se hacen pocas veces por semana, conviene extender a cuatro semanas. Lo importante es medir todos los casos del período, no sólo los fáciles, y anotar también los errores encontrados.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué hacer con el tiempo que se ahorra?** Decidirlo de antemano. Las opciones más comunes son responder más rápido a los clientes, hacer tareas que hoy no se hacen, como el seguimiento de presupuestos, o absorber más volumen sin sumar personas. Si el tiempo ahorrado no se asigna a nada, se diluye y la empresa no ve el beneficio, aunque los números de la prueba hayan sido buenos.",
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
    fecha: "2026-10-15",
    fechaLabel: "15 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Un plan concreto para el primer mes: semana 1, elegir una tarea y medirla; semana 2, escribir la instrucción y probar con datos viejos; semana 3, usar con revisión; semana 4, decidir si seguir, ajustar o parar. Con lo que conviene dejar para después.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Pensado para empresas que todavía no usan IA de forma ordenada y quieren un arranque concreto.",
    claves: [
      "**Semana 1:** elegir una tarea y medir cómo se hace hoy.",
      "**Semana 2:** escribir la instrucción y probarla con casos viejos.",
      "**Semana 3:** usarla de verdad, con revisión de cada resultado.",
      "**Semana 4:** decidir si seguir, ajustar o parar. Y dejar para después varias herramientas a la vez, capacitar a toda la empresa o automatizar sin revisión.",
    ],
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
        texto: "Un ejemplo de los 30 días, aplicado",
      },
      {
        tipo: "parrafo",
        texto:
          "Para que el plan se vea en la práctica, así quedaría en una empresa de servicios de 15 personas que eligió como primera tarea responder consultas de clientes por correo. Es un ejemplo armado.",
      },
      {
        tipo: "tabla",
        titulo: "El primer mes, semana por semana (ejemplo)",
        columnas: ["Semana", "Qué se hizo", "Qué quedó"],
        filas: [
          ["1", "Se eligió la tarea y se midieron 20 respuestas: 12 minutos promedio cada una", "El número de partida"],
          ["2", "Se escribió la instrucción con la plantilla y se probó con 15 consultas del mes anterior", "Una instrucción corregida tres veces"],
          ["3", "Se usó con todas las consultas nuevas; una persona revisó cada respuesta", "Registro de minutos y errores"],
          ["4", "Con 5 minutos promedio y dos errores menores en toda la semana, se decidió seguir", "La instrucción en la biblioteca del equipo"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué necesita cada semana para no frenarse",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** una hora del responsable para elegir con el [mapa de tareas](/blog/mapa-de-tareas-para-elegir-que-automatizar-primero) y cronometrar cinco a diez casos reales.",
          "**Semana 2:** dos horas para escribir la instrucción con la [plantilla de siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia) y probarla con casos viejos, donde un error no le llega a nadie.",
          "**Semana 3:** la tarea se hace con IA en el trabajo real, más unos minutos por día para anotar tiempos y errores. Se revisa todo con la [lista de control](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia).",
          "**Semana 4:** una reunión de media hora con la dirección para mirar los números y decidir.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Después de los 30 días",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la primera tarea funcionó, el segundo mes sigue la misma lógica con una o dos tareas más, y la primera se documenta en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona) para que la pueda hacer otra persona. Al cabo de dos meses, con varias tareas probadas, ya hay un sistema: es el plazo del [Programa INTEGRA](/programa-integra). Lo detallamos en [cuánto tarda implementar IA en una PyME](/blog/cuanto-tarda-implementar-ia-en-una-pyme-plazos-por-etapa).",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la primera tarea no funcionó, el mes tampoco se perdió: se sabe algo que antes no se sabía y se aprendió a probar. Se vuelve al mapa y se elige la siguiente. Lo contamos en [«probamos IA, no funcionó y lo cerramos en dos semanas»](/blog/descartar-una-iniciativa-de-ia-con-evidencia).",
      },
      {
        tipo: "subtitulo",
        texto: "Las señales de que el mes va bien",
      },
      {
        tipo: "lista",
        items: [
          "Hay un responsable que sabe en qué semana está y qué toca.",
          "Existe un número de partida, aunque sea aproximado.",
          "La instrucción está escrita y guardada, no en la cabeza de alguien.",
          "En la semana 4 hay una decisión tomada, con fecha.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Quién tiene que estar en cada semana",
      },
      {
        tipo: "parrafo",
        texto:
          "Uno de los motivos por los que se frena el primer mes es que no está claro quién participa. Este reparto funciona en la mayoría de las PyMEs de 5 a 50 personas:",
      },
      {
        tipo: "lista",
        items: [
          "**Dirección:** media hora en la semana 1, para elegir la tarea y el número a mover, y una hora en la semana 4, para decidir.",
          "**Responsable del método:** alrededor de dos horas por semana, para coordinar, medir y anotar.",
          "**Las personas que hacen la tarea:** el tiempo de la tarea misma, más media hora por semana para anotar y comentar lo que pasó.",
          "**El resto del equipo:** no participa todavía, pero sabe que hay una prueba en marcha y para qué.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Avisar al resto del equipo es más importante de lo que parece: evita rumores sobre reemplazos y genera interés para la siguiente tarea.",
      },
      {
        tipo: "subtitulo",
        texto: "Los tres motivos más comunes por los que el mes se frena",
      },
      {
        tipo: "lista",
        items: [
          "**Se eligió una tarea demasiado grande,** que toca a muchas personas o sistemas. Conviene achicarla a una parte concreta.",
          "**No se midió el punto de partida,** y al final no hay con qué comparar. Si pasó, medí una semana más antes de decidir.",
          "**Nadie tenía tiempo asignado,** y la prueba quedó para «cuando haya un rato». El tiempo tiene que estar en la agenda.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo se conecta con el Método INTEGRA",
      },
      {
        tipo: "parrafo",
        texto:
          "Estos 30 días son una versión corta de los dos primeros tramos del Método INTEGRA: ordenar el punto de partida y elegir qué probar primero. En el programa completo, de 60 días, se suman los otros dos: el equipo lo prueba en su trabajo y la empresa decide y deja todo andando, con al menos cinco automatizaciones funcionando como garantía. Si después de este primer mes querés seguir con acompañamiento, podés pedir una Consultoría Estratégica Gratuita para ver si el programa encaja con tu empresa.",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo más importante del primer mes no es el ahorro que se consigue, sino que la empresa aprende a elegir, medir y decidir. Ese aprendizaje es el que permite que la segunda tarea salga más rápido que la primera, y la tercera más rápido que la segunda.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa si en la semana 4 no funcionó?** Se decide con lo que se aprendió. Si el problema fue la instrucción o los datos, se puede ajustar y probar una o dos semanas más. Si la tarea no era buena candidata, se descarta y se elige la siguiente del mapa. Las dos son buenas decisiones. Lo que no conviene es dejar la prueba abierta sin decidir, porque se vuelve una forma de trabajar que nadie aprobó.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta un especialista?** No para el primer mes. Con un responsable con algunas horas por semana, una herramienta de IA en un plan de trabajo y el método de las cuatro semanas alcanza. Un especialista o un programa acompañado ayuda cuando se quiere avanzar con varias tareas a la vez, cuando nadie tiene tiempo o cuando la empresa ya probó por su cuenta y no consigue cerrar ninguna prueba.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por dónde empieza una PyME con la inteligencia artificial?** Por una sola tarea que se repita seguido, que consuma tiempo y donde un error durante la prueba no llegue a un cliente. Se mide cómo se hace hoy, se escribe una instrucción, se prueba primero con casos viejos y después con trabajo real, y al final del mes se decide con números. Empezar con varias tareas o herramientas a la vez suele frenar todo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo hay que dedicarle a la IA en el primer mes?** El responsable necesita alrededor de una a tres horas por semana: elegir y medir en la primera, escribir y probar la instrucción en la segunda, registrar resultados en la tercera y preparar la decisión en la cuarta. La dirección, media hora en la última semana. Quien hace la tarea la sigue haciendo, ahora con IA y anotando tiempos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué conviene no hacer en el primer mes de IA?** Comprar varias herramientas a la vez, capacitar a toda la empresa antes de tener una tarea probada y automatizar algo sin revisión humana. Las tres cosas generan ruido y gasto sin resultados. El primer mes sirve para demostrar, con una tarea concreta, que en la empresa las cosas se prueban, se miden y se deciden.",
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
    fecha: "2026-10-21",
    fechaLabel: "21 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA trabaja con lo que le des. Si la lista de precios tiene tres versiones y las planillas tienen celdas combinadas, los resultados salen mal sin que sea culpa de la herramienta. Siete arreglos de una tarde que preparan los datos de tu empresa.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve antes de cualquier prueba de IA que use datos de la empresa: precios, clientes, productos o pedidos.",
    claves: [
      "**Siete arreglos de una tarde:** una sola versión vigente, nombres con fecha y tema, una fila de encabezado, un código por producto o cliente, una carpeta por tema, quitar duplicados y una hoja «léeme».",
      "**Por qué importa:** con dos versiones de una lista, la IA usa cualquiera; con celdas combinadas, lee mal las columnas.",
      "**Por dónde empezar:** por los datos de la tarea que vas a probar primero, no por toda la empresa.",
      "**Para que no se vuelva a desordenar:** una regla simple y una persona a cargo de cada planilla clave.",
    ],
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
        texto: "Un antes y después en una planilla real",
      },
      {
        tipo: "parrafo",
        texto:
          "La diferencia se entiende mejor con un ejemplo. Esta es una lista de precios típica de PyME, y la misma después de los arreglos:",
      },
      {
        tipo: "tabla",
        titulo: "Lista de precios: antes y después (ejemplo)",
        columnas: ["Antes", "Después"],
        filas: [
          ["Tres archivos: «precios», «precios nuevo», «precios final OK»", "Un archivo: «2026-12 Lista de precios vigente»"],
          ["Título en la fila 1, logo en la 2, encabezados en la 4", "Encabezados en la fila 1, datos desde la 2"],
          ["Celdas combinadas por rubro", "Una columna «Rubro» con el dato en cada fila"],
          ["El mismo producto escrito de tres formas", "Un código único por producto"],
          ["Precios con y sin IVA mezclados", "Dos columnas separadas, con el nombre claro"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Con la planilla de la derecha, la IA puede armar presupuestos, comparar precios o responder consultas sin confundirse. Con la de la izquierda, cualquier herramienta va a fallar, por buena que sea.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo puede ayudar la IA a ordenar",
      },
      {
        tipo: "parrafo",
        texto:
          "Una buena noticia: la IA también sirve para el ordenamiento, siempre con una persona que revisa. Algunas tareas donde ayuda:",
      },
      {
        tipo: "lista",
        items: [
          "**Detectar duplicados:** «en esta lista de clientes, marcá los que parecen ser la misma empresa escrita de distinta forma».",
          "**Unificar nombres:** «proponé un nombre único para cada producto de esta lista, sin cambiar los códigos».",
          "**Separar columnas mezcladas:** «separá esta columna de dirección en calle, número y localidad».",
          "**Escribir la hoja «léeme»:** «con esta planilla, redactá una explicación de qué es cada columna y quién la actualiza».",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La regla es la misma que para cualquier otra tarea: la IA propone y una persona confirma antes de reemplazar los datos originales. Guardá siempre una copia antes de cambiar nada.",
      },
      {
        tipo: "subtitulo",
        texto: "La planilla mínima para empezar a usar IA",
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta ordenar toda la empresa. Para la mayoría de las primeras pruebas alcanza con tres planillas en orden: la **lista de precios vigente**, la **lista de clientes** con un código único y la **lista de productos o servicios** con sus datos principales. Son la base de los presupuestos, las respuestas a clientes y los análisis de ventas. Lo vemos en casos concretos en [un taller metalúrgico y sus cotizaciones](/blog/ejemplo-taller-metalurgico-cotizaciones-con-ia) y en [una distribuidora y sus pedidos por WhatsApp](/blog/ejemplo-distribuidora-pedidos-por-whatsapp-con-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Método INTEGRA](/programa-integra), este trabajo es parte del primer tramo, «ordenamos el punto de partida». Saltearlo es uno de los [errores más comunes al implementar IA](/blog/errores-comunes-al-implementar-ia-en-una-pyme): automatizar el desorden hace que los errores pasen más rápido.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo ordenar las carpetas compartidas",
      },
      {
        tipo: "parrafo",
        texto:
          "Las planillas son la mitad del problema. La otra mitad son las carpetas: documentos con nombres como «final», «final2» o «ahora sí», versiones viejas mezcladas con las vigentes y archivos que sólo una persona sabe dónde están. Para la IA, y para cualquier persona nueva, eso es un laberinto. Estas cinco reglas alcanzan para la mayoría de las PyMEs:",
      },
      {
        tipo: "lista",
        items: [
          "**Una carpeta por área,** con el mismo esquema en todas: «Clientes», «Proveedores», «Plantillas», «Histórico».",
          "**Nombres con fecha al principio,** en formato año-mes-día, para que se ordenen solos: «2026-12-04 Presupuesto Ferretería Sur».",
          "**Una sola versión vigente** de cada documento. Las anteriores van a «Histórico», no se borran.",
          "**Las plantillas, separadas** de los documentos que se hicieron con ellas.",
          "**Nada importante en el escritorio** o en la carpeta de descargas de una computadora.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta reorganizar todo de una vez. Empezá por la carpeta que vas a usar en la primera tarea con IA: si es la de presupuestos, ordená esa y dejá el resto para después.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué ganás aunque nunca uses IA",
      },
      {
        tipo: "parrafo",
        texto:
          "Ordenar planillas y carpetas tiene beneficios que no dependen de ninguna herramienta. Se pierde menos tiempo buscando, se cometen menos errores por usar una versión vieja, una persona nueva aprende más rápido y, si alguien se va o se toma vacaciones, el trabajo no se frena. Por eso lo proponemos como primer paso: aunque la prueba con IA no funcionara, la empresa queda mejor que antes. Y cuando la prueba sí funciona, buena parte del resultado se explica por este orden previo, que permite que la IA trabaje con datos claros y que una persona pueda revisar lo que hace.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto tiempo lleva, de verdad",
      },
      {
        tipo: "parrafo",
        texto:
          "En las empresas que acompañamos, ordenar la planilla y la carpeta de la primera tarea suele llevar entre una tarde y dos días de trabajo de una persona. Lo que más tiempo consume no es mover archivos, sino decidir: qué columna es la correcta, qué versión es la vigente, qué nombre usar para cada cliente. Conviene que esas decisiones las tome quien conoce la tarea, con el visto bueno de la dirección, y que queden escritas en una hoja de «cómo nombramos las cosas» para que no se discutan de nuevo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Una última recomendación: hacé una copia de la planilla antes de empezar a ordenarla y guardala en «Histórico» con la fecha. Si algo sale mal al unificar columnas o nombres, siempre se puede volver atrás. Y avisá al equipo qué planilla pasa a ser la vigente, para que nadie siga cargando datos en la versión vieja.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo pedirle a la IA que ordene mis archivos?** Puede ayudar mucho: detectar duplicados, proponer nombres únicos para productos o clientes, separar columnas mezcladas y redactar la hoja que explica cada planilla. Pero siempre con una persona que revisa antes de reemplazar los datos originales, y guardando una copia. La IA puede unir dos clientes que en realidad son distintos, y ese error es difícil de deshacer después.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tarda?** Los siete arreglos sobre las planillas de una tarea concreta suelen llevar una tarde. Ordenar todos los datos de la empresa lleva más, pero no hace falta hacerlo de una vez: conviene empezar por las planillas que usa la primera prueba de IA, como la lista de precios o la de clientes, y seguir con las demás a medida que se suman tareas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por qué la IA se equivoca con mis planillas?** Casi siempre por cómo están armadas: varias versiones de la misma lista, celdas combinadas, encabezados que no están en la primera fila, el mismo producto escrito de distintas formas o datos mezclados en una columna. La IA lee lo que encuentra y no sabe cuál es la versión buena. Ordenar los datos mejora los resultados más que cambiar de herramienta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué datos conviene ordenar primero para usar IA?** Los que usa la primera tarea que vas a probar. En la mayoría de las PyMEs son tres: la lista de precios vigente, la lista de clientes con un código único y la lista de productos o servicios con sus datos principales. Con esas tres en orden se pueden probar presupuestos, respuestas a clientes y análisis de ventas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que las planillas se vuelvan a desordenar?** Con una persona a cargo de cada planilla clave, una regla escrita de cómo se nombran los archivos y dónde se guarda la versión vigente, y una hoja «léeme» que explique cada columna. También ayuda revisar una vez por mes que no hayan aparecido copias nuevas. Sin un responsable, el desorden vuelve en pocas semanas.",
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
    fecha: "2026-10-24",
    fechaLabel: "24 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Cuando alguien del equipo descubre cómo hacer algo bien con IA, el hallazgo suele quedar en su cabeza. Una carpeta compartida con una ficha por tarea resuelve eso: qué se guarda, cómo se organiza y quién la cuida para que la IA no sea de una sola persona.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve sobre todo cuando en la empresa hay una persona que «sabe de IA» y el resto depende de ella.",
    claves: [
      "**Qué se guarda:** instrucciones que funcionan, ejemplos buenos, errores y cómo se corrigieron, reglas de datos y medidas.",
      "**Una ficha por tarea:** tarea, responsable, herramienta, instrucción, cómo se revisa, última mejora y resultado medido.",
      "**Cómo se mantiene viva:** una revisión por mes y una persona a cargo.",
      "**Para qué:** que lo que funciona quede en la empresa y no en la cabeza de una sola persona.",
    ],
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
        texto: "Una ficha completa, como ejemplo",
      },
      {
        tipo: "parrafo",
        texto:
          "Así se ve una ficha de la biblioteca para una tarea de ventas. Es un ejemplo armado, pero con la estructura que proponemos.",
      },
      {
        tipo: "tabla",
        titulo: "Ficha: borrador de presupuestos",
        columnas: ["Campo", "Contenido"],
        filas: [
          ["Tarea", "Armar el borrador del presupuesto a partir del pedido del cliente"],
          ["Responsable", "Responsable comercial"],
          ["Herramienta", "Proyecto «Presupuestos» en la herramienta de IA de la empresa"],
          ["Instrucción", "Texto completo, con la lista de precios y dos modelos adjuntos"],
          ["Cómo se revisa", "Precios contra la lista vigente; plazos con producción"],
          ["Última mejora", "Se agregó: no ofrecer descuentos sin aprobación"],
          ["Resultado medido", "De 40 a 15 minutos por presupuesto, en 4 semanas"],
        ],
        fuente: "Ejemplo ilustrativo.",
      },
      {
        tipo: "subtitulo",
        texto: "Dónde armarla: tres opciones según la empresa",
      },
      {
        tipo: "lista",
        items: [
          "**Una carpeta compartida en Drive o OneDrive,** con un documento por tarea. Es lo más simple y funciona con cualquier herramienta de IA.",
          "**Proyectos dentro de ChatGPT o Claude,** uno por área, con la instrucción y los archivos adentro. Tiene la ventaja de que la instrucción ya está lista para usar. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
          "**Skills,** cuando las instrucciones se usan en varias herramientas o las usa mucha gente. Ver [skills: instrucciones que funcionan en varias herramientas](/blog/skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas) y, en Gemini, [las skills que reemplazan a los Gems](/blog/skills-de-gemini-reemplazan-gems-equipo).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas empresas combinan la primera con alguna de las otras dos: la carpeta como índice y registro, y los proyectos o skills como lugar de uso diario.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo empezar esta semana",
      },
      {
        tipo: "lista",
        items: [
          "**Elegí a la persona a cargo.** No tiene que ser la que más sabe de IA: tiene que ser ordenada.",
          "**Pedile a cada persona que use IA que traiga su mejor instrucción** y un ejemplo de resultado.",
          "**Pasalas a fichas** con el formato de arriba. La IA puede ayudar a completar los campos a partir de la instrucción.",
          "**Probá cada ficha con otra persona:** si alguien que no la escribió obtiene un buen resultado, la ficha está lista.",
          "**Agendá la revisión mensual** en el calendario.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La biblioteca es una de las piezas que dejamos andando al final del [Programa INTEGRA](/programa-integra), porque es lo que permite que el equipo siga solo. Sin ella, pasa lo que contamos en [si el experto en IA se va, se cae todo](/blog/adopcion-de-ia-sin-depender-de-una-persona). En enero, cuando la gente se toma vacaciones, se nota más que nunca: ver [enero sin que se frene nada](/blog/vacaciones-sin-que-se-frene-la-empresa-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Señales de que la biblioteca está funcionando",
      },
      {
        tipo: "lista",
        items: [
          "**Alguien nuevo resuelve una tarea con IA en su primera semana** usando sólo las fichas, sin preguntarle a nadie.",
          "**Las fichas cambian:** cada mes hay al menos una mejora anotada en «Última mejora».",
          "**Cuando una persona se va de vacaciones, la tarea sigue** con la misma calidad.",
          "**Las discusiones se resuelven con la ficha:** «¿cómo lo hacemos?» tiene una respuesta escrita.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si ninguna de estas cosas pasa después de dos meses, el problema no suele ser la carpeta sino la costumbre: falta la revisión mensual o nadie está a cargo. Lo trabajamos en [la reunión semanal de adopción de IA](/blog/reunion-semanal-de-adopcion-de-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Quién se ocupa de la biblioteca",
      },
      {
        tipo: "parrafo",
        texto:
          "Una biblioteca sin responsable se desordena en pocas semanas. No hace falta una persona dedicada: alcanza con alguien del equipo que le dedique media hora por semana a tres cosas. Revisar las fichas nuevas para que tengan todas las partes, archivar las que dejaron de usarse y avisar al equipo cuando se suma algo útil. En las empresas que acompañamos, suele ser la misma persona que sostiene el método de IA en la empresa, y conviene que esa tarea figure en su lista de responsabilidades, con tiempo asignado.",
      },
      {
        tipo: "subtitulo",
        texto: "Los errores más comunes al armarla",
      },
      {
        tipo: "lista",
        items: [
          "**Guardar todo:** si cada instrucción probada una vez va a la biblioteca, nadie encuentra lo que sirve. Sólo entra lo que funcionó varias veces y lo usa más de una persona.",
          "**Fichas sin ejemplo:** una instrucción sin un ejemplo de resultado obliga a probarla para saber qué hace.",
          "**Sin fecha ni responsable:** a los seis meses no se sabe si la ficha está vigente ni a quién preguntar.",
          "**Una biblioteca por persona:** si cada uno guarda en su propia carpeta, se pierde la ventaja de compartir.",
          "**Esconderla:** si para llegar hay que atravesar cinco carpetas, no se usa. Tiene que estar a un clic, con un enlace fijo.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué cambia en la empresa cuando funciona",
      },
      {
        tipo: "parrafo",
        texto:
          "Una biblioteca que se usa convierte lo que aprendió una persona en algo que sabe toda la empresa. Cuando entra alguien nuevo, tiene desde el primer día las instrucciones que funcionan para las tareas de su puesto. Cuando alguien se va, lo que sabía hacer con IA no se va con él. Y cuando una herramienta cambia, se sabe exactamente qué tareas hay que volver a probar. Es una de las piezas que más diferencia hace entre una empresa donde algunas personas usan IA por su cuenta y una empresa que trabaja con IA de forma ordenada.",
      },
      {
        tipo: "cita",
        texto:
          "Si una instrucción funciona y sólo la conoce quien la escribió, la empresa todavía no la tiene.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para empezar no hace falta nada sofisticado: una carpeta compartida con un documento por tarea y un índice al principio alcanza. Con el tiempo, si la biblioteca crece y se usa, se puede pasar a una herramienta con buscador. Lo importante es que el primer paso sea chico y que se dé esta semana, con la primera instrucción que ya funciona en el equipo.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta una herramienta especial?** No. Una carpeta compartida con un documento por tarea alcanza para empezar. Si la empresa ya usa proyectos en ChatGPT o Claude, o skills en Gemini, se pueden usar como lugar de uso diario, con la carpeta como índice. Lo importante no es la herramienta sino que haya una ficha por tarea, una persona a cargo y una revisión mensual.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo evito que sólo una persona dependa?** Haciendo que cada instrucción que funciona se pase a una ficha compartida y que otra persona la pruebe. Si alguien que no la escribió obtiene un buen resultado, el conocimiento ya está en la empresa. Conviene que al menos dos personas sepan hacer cada tarea con IA, y que la persona que más sabe tenga como tarea enseñar, no sólo usar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa con la capacitación?** La biblioteca es la mejor herramienta de capacitación: quien entra o quien empieza a usar IA tiene instrucciones probadas, ejemplos buenos y los errores a evitar. Un curso enseña la herramienta en general; la biblioteca enseña cómo se hace cada tarea en esta empresa. Conviene que cada encuentro de capacitación termine con al menos una ficha nueva o mejorada.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es una biblioteca de IA para una empresa?** Es un lugar compartido donde se guardan las instrucciones de IA que funcionan, con ejemplos de buenos resultados, los errores encontrados y cómo se corrigieron, las reglas sobre qué datos se pueden usar y lo que se midió. Se organiza con una ficha por tarea y una persona a cargo, para que el conocimiento no dependa de quien lo descubrió.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién debería estar a cargo de la biblioteca?** Una persona ordenada y con algo de tiempo asignado, no necesariamente la que más sabe de IA. Su tarea es pedir las instrucciones nuevas, pasarlas a fichas, coordinar que otra persona las pruebe y hacer la revisión mensual. En empresas chicas suele ser alguien de administración o el mismo responsable de la adopción de IA.",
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
    fecha: "2026-11-03",
    fechaLabel: "3 de noviembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Hay muchos que ofrecen «implementar IA». Para distinguir a quien entiende tu negocio de quien vende una herramienta, diez preguntas con lo que conviene escuchar en cada respuesta y las señales de alerta. Sirven para cualquier proveedor, y nosotros también deberíamos poder contestarlas.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve para evaluar consultores, agencias, cursos y desarrolladores, también a nosotros.",
    claves: [
      "**Las tres que más separan:** ¿qué voy a poder hacer yo solo cuando termines?, ¿cómo vamos a medir si sirvió? y ¿qué casos reales podés mostrar?",
      "**Las otras siete:** por dónde empezás, de quién es lo que se construye, a qué accesos necesitás, qué pasa con mis datos, cuánto cuesta todo mes a mes, qué no vas a hacer y qué pasa si no funciona.",
      "**Cómo usarlas:** por escrito, comparando a dos proveedores y contando cuántas veces responden «depende».",
      "**Señal de alerta:** respuestas que hablan de herramientas antes que de tu negocio.",
    ],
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
        texto: "Qué conviene escuchar en cada respuesta",
      },
      {
        tipo: "tabla",
        titulo: "Respuestas que tranquilizan y respuestas que preocupan",
        columnas: ["Pregunta", "Tranquiliza", "Preocupa"],
        filas: [
          ["¿Por dónde empezás?", "Por entender tus tareas y elegir una o dos", "Por instalar una herramienta"],
          ["¿Qué voy a poder hacer solo?", "Probar, decidir y mantener lo que se armó", "«Nosotros nos ocupamos de todo, siempre»"],
          ["¿Cómo medimos si sirvió?", "Un número de antes y después por tarea", "«Se va a notar»"],
          ["¿De quién es lo que se construye?", "Tuyo: instrucciones, automatizaciones, cuentas", "Queda en cuentas del proveedor"],
          ["¿Qué pasa con mis datos?", "Planes de trabajo, accesos mínimos, reglas escritas", "No sabe responder"],
          ["¿Cuánto cuesta todo?", "Honorarios, licencias y uso, mes a mes", "Sólo el precio del primer mes"],
          ["¿Qué pasa si no funciona?", "Se descarta con evidencia y se pasa a otra tarea", "Promete que siempre funciona"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo de comparación entre dos propuestas",
      },
      {
        tipo: "parrafo",
        texto:
          "Una distribuidora recibe dos propuestas para «implementar IA en ventas». La primera ofrece instalar un bot de WhatsApp en dos semanas, con un abono mensual que incluye «soporte». La segunda propone un mes para relevar tareas, probar el borrador de presupuestos con un vendedor y medir, y recién después decidir si hace falta un bot. Al pasar las diez preguntas, la primera no sabe decir cómo se va a medir ni de quién es el bot si se corta el abono. La segunda responde todo, aunque tarda más en mostrar algo. **No siempre gana la segunda**, pero las preguntas hacen visible qué se está comprando en cada caso.",
      },
      {
        tipo: "subtitulo",
        texto: "Las preguntas que te van a hacer a vos",
      },
      {
        tipo: "parrafo",
        texto:
          "Un buen proveedor también pregunta. Si quien te ofrece implementar IA no te pregunta nada de esto, es una señal de que la propuesta es genérica:",
      },
      {
        tipo: "lista",
        items: [
          "¿Qué tareas les llevan más tiempo hoy?",
          "¿Quién va a ser responsable de esto dentro de la empresa, y cuánto tiempo tiene?",
          "¿Qué herramientas y planes usan hoy?",
          "¿Qué datos tienen y qué tan ordenados están?",
          "¿Cómo deciden hoy si algo funcionó?",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para entender mejor qué hace cada tipo de proveedor y cómo suele cobrar, tenemos la [guía para elegir un consultor de IA para PyMEs](/blog/consultor-de-ia-para-pymes-argentina-que-hace-como-elegirlo). Y para los costos completos, más allá de los honorarios, [cuánto cuesta implementar IA en una PyME](/blog/cuanto-cuesta-implementar-ia-pyme-2026). Si querés hacernos estas preguntas a nosotros, podés hacerlo en una [Consultoría Estratégica Gratuita](/programa-integra).",
      },
      {
        tipo: "subtitulo",
        texto: "Señales de alerta en una propuesta",
      },
      {
        tipo: "parrafo",
        texto:
          "Además de las respuestas a las diez preguntas, hay señales en la propia propuesta que conviene mirar con atención antes de firmar:",
      },
      {
        tipo: "lista",
        items: [
          "**Promete resultados sin conocer la empresa:** porcentajes de ahorro o de ventas antes de haber visto una sola tarea.",
          "**Empieza por la herramienta:** la propuesta habla de un programa o de un agente antes de hablar de tus problemas.",
          "**No dice quién hace qué:** no queda claro qué tiene que poner tu equipo, cuántas horas y cuándo.",
          "**No hay forma de medir:** no aparece cómo se va a saber si funcionó.",
          "**Todo queda en manos del proveedor:** las instrucciones, las automatizaciones o las cuentas quedan a su nombre y no a nombre de la empresa.",
          "**No hay salida:** no está claro qué pasa si después de la primera etapa decidís no seguir.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Ninguna de estas señales por sí sola descarta una propuesta, pero si aparecen tres o más, conviene pedir aclaraciones por escrito antes de avanzar.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué pedir por escrito",
      },
      {
        tipo: "parrafo",
        texto:
          "Una buena propuesta deja por escrito el alcance, las etapas con sus fechas, qué entrega el proveedor al final de cada una, qué horas y qué información necesita del equipo, cómo se mide el resultado y de quién son las cuentas, las instrucciones y las automatizaciones que se armen. Este último punto es el que más se olvida y el que más problemas trae: si el proveedor se va, la empresa tiene que poder seguir usando y modificando todo lo que se construyó. Pedilo explícitamente, aunque parezca obvio.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo lo planteamos nosotros",
      },
      {
        tipo: "parrafo",
        texto:
          "En el Programa INTEGRA respondemos estas diez preguntas en la Consultoría Estratégica Gratuita, antes de cualquier propuesta. El trabajo dura 60 días, en cuatro tramos con fechas, con un tiempo acotado del equipo y de la dirección, y termina con todo funcionando a nombre de la empresa: instrucciones, automatizaciones y biblioteca. Si te sirve como punto de comparación, usá estas mismas preguntas con nosotros y con cualquier otra propuesta que estés evaluando.",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si después de las preguntas todavía hay dudas, pedí hablar con una o dos empresas que ya hayan trabajado con ese proveedor, de tamaño y rubro parecidos al tuyo. Preguntales qué cambió de verdad en su trabajo y qué quedó funcionando seis meses después.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Estas preguntas valen también para ustedes?** Sí, y deberíamos poder responder las diez por escrito. Empezamos por entender las tareas de la empresa, medimos antes y después, todo lo que se construye queda en cuentas de la empresa y el objetivo es que el equipo pueda seguir solo al terminar. Si alguna respuesta no te convence, es razonable seguir buscando. La lista sirve para cualquier proveedor.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y si lo hace un empleado?** Las preguntas sirven igual, adaptadas. ¿Por dónde va a empezar? ¿Cómo vamos a medir? ¿Qué va a quedar escrito para que no dependa de él? ¿Cuánto tiempo por semana tiene asignado? Que lo haga alguien de adentro tiene la ventaja de que conoce el negocio, pero el riesgo de que todo quede en su cabeza si no se documenta.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo elijo a quién contratar para implementar IA?** Mandá las mismas diez preguntas por escrito a dos o tres proveedores y compará las respuestas. Fijate sobre todo en tres: qué vas a poder hacer solo cuando terminen, cómo se va a medir si sirvió y qué casos reales pueden mostrar. Desconfiá de las respuestas que hablan de herramientas antes que de tu negocio y de las que no tienen un número para medir.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué señales indican que un proveedor de IA no conviene?** Que prometa resultados enormes en poco tiempo, que no pregunte casi nada sobre tu empresa, que todo lo que construye quede en sus cuentas, que no sepa explicar qué pasa con tus datos, que sólo muestre el precio del primer mes y que no tenga respuesta para qué pasa si no funciona. Una sola de estas señales merece una pregunta más; varias, seguir buscando.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene contratar un curso, una agencia o un consultor?** Depende de lo que te falta. Un curso da una base de conocimiento al equipo; una agencia arma automatizaciones que ya sabés que necesitás; un consultor ayuda a decidir qué hacer, en qué orden y cómo medirlo. Si todavía no sabés por dónde empezar, conviene primero ordenar qué tareas mejorar, y recién después contratar a quien las implemente.",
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
    fecha: "2026-10-28",
    fechaLabel: "28 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Cada semana aparece una herramienta nueva con una promesa distinta. Una grilla de ocho preguntas, que se completa en media hora, para comparar dos o tres opciones con el mismo criterio: qué tarea resuelve, en qué idioma, cuánto cuesta realmente, qué pasa con tus datos y cómo te vas si no sirve.",
    paraQuien: "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas. Sirve cada vez que alguien del equipo propone una herramienta nueva o hay que elegir entre dos o tres.",
    claves: [
      "**Las ocho preguntas:** qué tarea resuelve, si funciona bien en español, cuánto cuesta en total, qué pasa con tus datos, si se conecta con lo que ya usás, qué límites tiene, cómo te vas y quién la va a usar.",
      "**Cómo completarla:** la misma tarea y los mismos diez casos en cada herramienta, anotando lo visto y puntuando de 0 a 2.",
      "**Tres trampas:** la prueba gratuita que no representa el plan pago, el precio por usuario multiplicado y comparar funciones en vez de tareas.",
      "**Cuánto lleva:** media hora por herramienta, más la prueba con casos reales.",
    ],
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
          "**Anotá lo que viste, no lo que dice la página.** Si un dato todavía no está confirmado, anotalo como «pendiente» y no lo des por hecho.",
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
        texto: "Un ejemplo completo: tres herramientas para notas de reuniones",
      },
      {
        tipo: "parrafo",
        texto:
          "Para ver la grilla funcionando, así quedaría una comparación entre tres herramientas para resumir reuniones, puntuando de 0 a 2. Es un ejemplo armado con criterios generales; los detalles de cada herramienta los repasamos en [notas de reuniones con IA: Otter, Fathom y Google Meet](/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa).",
      },
      {
        tipo: "tabla",
        titulo: "Grilla completa (ejemplo con puntajes ilustrativos)",
        columnas: ["Pregunta", "Herramienta A", "Herramienta B", "Herramienta C"],
        filas: [
          ["1. ¿Resuelve mi tarea?", "2", "2", "1"],
          ["2. ¿Funciona en español?", "2", "1", "2"],
          ["3. ¿Costo total?", "1", "2", "2"],
          ["4. ¿Qué pasa con mis datos?", "1", "1", "2"],
          ["5. ¿Se conecta con lo que uso?", "1", "1", "2"],
          ["6. ¿Límites de uso?", "1", "2", "1"],
          ["7. ¿Cómo me voy?", "2", "1", "1"],
          ["8. ¿Le resulta fácil al equipo?", "2", "1", "2"],
          ["Total (sobre 16)", "12", "11", "13"],
        ],
        fuente: "Ejemplo ilustrativo: los puntajes dependen de tu tarea y tus casos.",
      },
      {
        tipo: "parrafo",
        texto:
          "La herramienta C gana por poco, y gana sobre todo porque se conecta con lo que la empresa ya usa y cuida mejor los datos. Ese es el tipo de razón que la grilla hace visible y que la publicidad de cada herramienta no muestra.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo decidir cuando hay empate",
      },
      {
        tipo: "lista",
        items: [
          "**Mirá la pregunta 1 primero.** Si una herramienta no resuelve bien tu tarea, no importa lo demás.",
          "**Después, la 4.** Si hay datos de clientes, la forma en que se tratan pesa más que un punto de diferencia en precio.",
          "**Preguntale al equipo.** La pregunta 8 suele decidir si la herramienta se usa o queda olvidada.",
          "**Si sigue el empate, quedate con la que ya pagás.** Sumar una suscripción nueva tiene un costo que no aparece en la grilla: la atención del equipo. Ver [por qué tu PyME paga suscripciones de IA que no usa](/blog/auditar-suscripciones-de-ia-pyme).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cuándo volver a pasar la grilla",
      },
      {
        tipo: "parrafo",
        texto:
          "Las herramientas cambian rápido: en noviembre de 2026 salieron modelos nuevos de OpenAI, Anthropic y Google, y los asistentes que trabajan solos llegaron a más planes. No hace falta rehacer la comparación con cada novedad. Una revisión por trimestre, o cuando una herramienta cambia de precio o de condiciones de datos, alcanza. Para las comparaciones más recientes, mirá [dots, Claude Duet y Grok Bot comparados](/blog/dots-claude-duet-grok-bot-comparados-pymes) y [ChatGPT, Gemini o Claude: cuál conviene](/blog/chatgpt-gemini-claude-cual-conviene-empresa-septiembre). Y recordá el orden del [Método INTEGRA](/programa-integra): primero la tarea, después la herramienta.",
      },
      {
        tipo: "subtitulo",
        texto: "Quién completa la grilla en una PyME",
      },
      {
        tipo: "parrafo",
        texto:
          "La grilla funciona mejor cuando la completan dos personas: quien va a usar la herramienta todos los días y quien decide el gasto. La primera sabe si resuelve la tarea; la segunda mira el costo total, los datos y la salida. Si la completa una sola persona, suele pesar más el entusiasmo que los números. Con dos miradas, la discusión se ordena sola: cada una defiende su puntaje con lo que vio en la prueba.",
      },
      {
        tipo: "parrafo",
        texto:
          "Guardá la grilla completa en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona), aunque la herramienta no se haya elegido. Dentro de seis meses, cuando aparezca otra oferta parecida, vas a tener con qué comparar sin empezar de cero.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer con la grilla una vez completa",
      },
      {
        tipo: "parrafo",
        texto:
          "La grilla no decide sola: ordena la conversación. Una vez completa, conviene mostrarla en una reunión corta con quien va a usar la herramienta y con quien la va a pagar, y decidir en el momento. Si alguna respuesta quedó con «no sabemos», la decisión se posterga hasta averiguarla, con un responsable y una fecha. Y la grilla se guarda junto con la decisión, para poder revisar dentro de seis meses por qué se eligió lo que se eligió.",
      },
      {
        tipo: "subtitulo",
        texto: "Los errores más comunes al completarla",
      },
      {
        tipo: "lista",
        items: [
          "**Completarla con lo que dice la publicidad** en lugar de probar con casos reales.",
          "**Comparar planes distintos,** por ejemplo el gratuito de una herramienta con el de empresa de otra.",
          "**Olvidar el costo en pesos** y el impacto de la cotización del dólar en una suscripción en dólares.",
          "**No preguntar por los datos:** dónde quedan, si se usan para entrenar y cómo se borran.",
          "**Decidir sin quien la va a usar,** que es quien mejor sabe si la herramienta encaja en su trabajo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Evitar estos cinco errores ahorra la mayoría de los arrepentimientos después de contratar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Un último consejo: si dos herramientas quedan muy parejas, elegí la que el equipo ya conoce o la que se integra con lo que la empresa ya usa, como el correo o las planillas. Cambiar de herramienta tiene un costo de aprendizaje que no aparece en la grilla, y una diferencia chica en las respuestas rara vez lo compensa. La mejor herramienta es la que el equipo usa todos los días con buenos resultados, no la que gana en una comparación de una tarde.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántas herramientas conviene comparar?** Dos o tres. Con más, la comparación se vuelve larga y se pierde el foco en la tarea. Lo ideal es incluir la que ya pagás, si existe, y una o dos alternativas que alguien del equipo haya propuesto con una razón concreta. Comparar diez herramientas por las dudas suele terminar en no decidir nada o en elegir por la publicidad.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Y las que ya pago?** Entran en la grilla como una opción más, con una ventaja: ya están conectadas y el equipo las conoce. Muchas veces resulta que la herramienta que ya se paga resuelve la tarea si se la usa bien, y no hace falta sumar otra. Si la grilla muestra que hay una claramente mejor, conviene planificar el cambio y dar de baja la anterior.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo comparar herramientas de inteligencia artificial?** Con las mismas ocho preguntas para todas: qué tarea tuya resuelve, si funciona bien en español, cuánto cuesta en total, qué pasa con tus datos, si se conecta con lo que ya usás, qué límites de uso tiene, cómo te vas si no sirve y si al equipo le resulta fácil. Y probándolas con la misma tarea y los mismos diez casos reales.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve la prueba gratuita para decidir?** Sirve para probar si la herramienta resuelve la tarea, pero muchas veces no representa el plan pago: puede tener menos funciones, otros límites o un modelo distinto. Antes de decidir, confirmá qué incluye exactamente el plan que vas a pagar y, si es posible, probá ese plan durante un mes con casos reales antes de pasar a todo el equipo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pregunta pesa más al elegir una herramienta de IA?** Primero, si resuelve bien tu tarea concreta: si no, el resto no importa. Segundo, qué pasa con tus datos, sobre todo si vas a trabajar con información de clientes. Tercero, si al equipo le resulta fácil, porque una herramienta que nadie usa es un gasto. El precio importa, pero en PyMEs suele ser la diferencia más chica entre opciones.",
      },
      {
        tipo: "parrafo",
        texto:
          "En el [Programa INTEGRA](/programa-integra) elegimos las herramientas después de definir la tarea, y con esta misma lógica. El primer paso es una Consultoría Estratégica Gratuita.",
      },
    ],
  },
];
