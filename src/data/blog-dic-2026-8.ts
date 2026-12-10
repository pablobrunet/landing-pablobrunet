/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 8) — GUÍAS PRINCIPALES (2 de 3)
   Mismo formato que la parte 7.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";
const NADIA = "https://nadia.ar/investigacion/encuesta-pymes.html";

export const blogDic8: Post[] = [
  /* =================================================================
     G6 — IA PARA RECURSOS HUMANOS
     ================================================================= */
  {
    slug: "ia-para-recursos-humanos-pyme-busquedas-induccion-manuales",
    titulo: "IA para recursos humanos en una PyME: búsquedas, inducción y manuales, guía práctica (2026)",
    tituloSeo: "IA para recursos humanos en una PyME (guía 2026)",
    categoria: "Equipos",
    fecha: "2026-10-20",
    fechaLabel: "20 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Cómo usar la IA en la gestión de personas de una PyME argentina, donde casi nunca hay un área de recursos humanos: avisos de búsqueda, preguntas de entrevista, manuales de inducción, procedimientos escritos y comunicación interna. Lo que conviene hacer con IA y lo que nunca hay que dejarle decidir.",
    paraQuien: PARA + " Pensada para empresas donde los temas de personal los lleva el dueño, un socio o alguien de administración.",
    claves: [
      "**Donde más rinde:** escribir avisos y preguntas de entrevista, armar el manual de inducción y pasar a papel los procedimientos que hoy están en la cabeza de alguien.",
      "**Lo que no se delega:** decidir a quién contratar, evaluar el desempeño o resolver conflictos. La IA ayuda a preparar, no a decidir.",
      "**Datos personales con cuidado:** currículums, sueldos y legajos no se suben a cuentas personales ni sin revisar el plan.",
      "**El beneficio escondido:** cuando lo que sabe una persona queda escrito, la empresa deja de depender de ella.",
    ],
    img: "/images/blog/ia-para-recursos-humanos-pyme-busquedas-induccion-manuales.jpg",
    imgLabel: "/images/blog/ia-para-recursos-humanos-pyme-busquedas-induccion-manuales.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "En la mayoría de las PyMEs argentinas de menos de 50 personas no hay un área de recursos humanos. Las búsquedas las hace el dueño, la inducción consiste en «sentate al lado de Marta una semana» y los procedimientos están en la cabeza de quien hace cada tarea. Funciona, hasta que alguien se va o la empresa crece. **La IA no reemplaza a nadie en la gestión de personas**, pero sí puede hacer en horas un trabajo de escritura que nunca se hace porque no hay tiempo.",
      },
      {
        tipo: "subtitulo",
        texto: "1. Búsquedas: avisos claros y entrevistas mejor preparadas",
      },
      {
        tipo: "parrafo",
        texto:
          "**El aviso.** Contale a la IA qué va a hacer la persona en un día normal, qué tiene que saber sí o sí, qué se puede aprender y qué ofrece la empresa. Pedile un aviso claro, sin frases vacías como «excelente clima laboral», y con lo que un candidato quiere saber: tareas, horario, modalidad y lugar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Las preguntas de entrevista.** A partir del aviso, pedile diez preguntas que muestren si la persona sabe hacer el trabajo, no si sabe responder entrevistas. Por ejemplo, para un puesto administrativo: «Llegaron tres facturas del mismo proveedor y una no coincide con la orden de compra. ¿Qué hacés?». Ese tipo de preguntas mejoran mucho las entrevistas en empresas donde quien entrevista no es especialista.",
      },
      {
        tipo: "cita",
        texto:
          "Necesito contratar a una persona para [puesto] en una PyME de [rubro] de [cantidad] personas en [ciudad]. En un día normal va a hacer: [tareas]. Escribí un aviso claro, de no más de 200 palabras, sin frases genéricas. Después, diez preguntas de entrevista basadas en situaciones reales del puesto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**Lo que no conviene:** subir currículums con datos personales a una cuenta gratuita, o pedirle a la IA que elija entre candidatos. Las herramientas de IA pueden repetir sesgos y no conocen a las personas. La decisión de a quién contratar es de una persona, y así tiene que quedar.",
      },
      {
        tipo: "subtitulo",
        texto: "2. Inducción: el manual que nunca se escribió",
      },
      {
        tipo: "parrafo",
        texto:
          "La forma más rápida de armar un manual de inducción con IA es grabar. Pedile a quien mejor conoce el puesto que explique en voz alta, durante media hora, cómo es una semana de trabajo: qué hace cada día, qué sistemas usa, a quién le pregunta, qué errores son comunes. Pasá la grabación a texto (cualquier herramienta de notas de reunión lo hace; las comparamos en [notas de reuniones con IA](/blog/notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa)) y pedile a la IA que la convierta en un manual ordenado.",
      },
      {
        tipo: "lista",
        items: [
          "**Primer día:** a quién conocer, qué cuentas y accesos pedir, dónde está cada cosa.",
          "**Primera semana:** las tareas básicas, paso a paso, con quién aprender cada una.",
          "**Primer mes:** las tareas completas y los criterios para resolver los casos más comunes.",
          "**Preguntas frecuentes del puesto:** lo que todo el que entra pregunta en las primeras semanas.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Quien conoce el puesto revisa el manual y corrige lo que la IA haya interpretado mal. En dos o tres horas de trabajo total, la empresa tiene algo que nunca tuvo. Y la próxima persona aprende en días lo que antes llevaba semanas.",
      },
      {
        tipo: "subtitulo",
        texto: "3. Procedimientos: sacar el conocimiento de la cabeza de una persona",
      },
      {
        tipo: "parrafo",
        texto:
          "El mismo método sirve para cualquier tarea crítica: cómo se arma un pedido especial, cómo se cierra la caja, cómo se responde un reclamo de garantía. Si sólo una persona sabe hacerlo, la empresa tiene un riesgo. Lo contamos en [si el experto en IA se va, se cae todo](/blog/adopcion-de-ia-sin-depender-de-una-persona), y vale para cualquier conocimiento, no sólo el de IA.",
      },
      {
        tipo: "parrafo",
        texto:
          "Para enero, cuando el equipo se va de vacaciones, este trabajo rinde el doble. Tenemos una guía específica: [enero sin que se frene nada](/blog/vacaciones-sin-que-se-frene-la-empresa-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "4. Comunicación interna",
      },
      {
        tipo: "parrafo",
        texto:
          "Comunicados de cambios de horario, nuevas reglas, novedades de la empresa. La IA ayuda a escribirlos claros y cortos, y a anticipar las preguntas que va a hacer el equipo. También sirve para preparar conversaciones difíciles: ordenar lo que hay que decir, en qué orden y cómo responder a las reacciones más probables. La conversación, obviamente, la tiene una persona.",
      },
      {
        tipo: "subtitulo",
        texto: "5. Capacitación: aprender a usar la propia IA",
      },
      {
        tipo: "parrafo",
        texto:
          "La gestión de personas también incluye que el equipo aprenda a trabajar con IA. No alcanza con un curso: hace falta que cada puesto sepa qué tareas puede hacer con IA y cómo. Lo desarrollamos en la [guía de capacitación en IA por puesto](/blog/capacitacion-en-ia-por-puesto-que-tiene-que-saber-cada-rol). Y si el equipo se resiste, leé [tu equipo no quiere usar IA: por qué pasa y qué hacer](/blog/empleados-no-quieren-usar-ia-por-que-y-que-hacer).",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que nunca hay que dejarle a la IA",
      },
      {
        tipo: "tabla",
        titulo: "Recursos humanos con IA: qué sí y qué no",
        columnas: ["La IA puede ayudar a…", "La IA no tiene que…"],
        filas: [
          ["Escribir el aviso de búsqueda", "Elegir entre candidatos"],
          ["Preparar preguntas de entrevista", "Evaluar entrevistas o personalidades"],
          ["Armar el manual de inducción", "Decidir quién sigue después del período de prueba"],
          ["Ordenar una conversación difícil", "Tener la conversación"],
          ["Redactar un comunicado", "Decidir sanciones o despidos"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Datos personales: las reglas mínimas",
      },
      {
        tipo: "lista",
        items: [
          "**Nada de cuentas personales gratuitas** para información del equipo o de candidatos.",
          "**Currículums y legajos:** si se usan, en un plan de trabajo y con los datos de contacto borrados.",
          "**Sueldos:** anonimizados o fuera de la herramienta.",
          "**Por escrito:** estas reglas van en la [política de uso de IA de la empresa](/blog/politica-de-uso-de-ia-en-una-pagina). La ley argentina de protección de datos personales sigue rigiendo; repasamos el marco en [qué rige hoy sobre IA en Argentina](/blog/regulacion-ia-argentina-que-rige-hoy-pyme).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Una instrucción para el manual de inducción",
      },
      {
        tipo: "parrafo",
        texto:
          "El manual de inducción es la tarea de recursos humanos donde más rinde la IA en una PyME, porque casi nunca existe por escrito. Se puede armar a partir de una conversación grabada con quien hace el puesto:",
      },
      {
        tipo: "cita",
        texto:
          "Con la transcripción de esta conversación con la persona que hace el puesto de administración, armá un manual de inducción para quien entra: qué hace el puesto, las tareas de cada día y de cada semana, con qué programas, a quién se le pregunta cada cosa y los errores más comunes. Usá lenguaje simple. No agregues tareas que no se mencionen. Al final, listá las preguntas que quedaron sin responder.",
      },
      {
        tipo: "parrafo",
        texto:
          "La persona que hace el puesto revisa el borrador, completa lo que falta y lo prueba con alguien nuevo. Con eso, el manual queda listo en una semana en lugar de nunca.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué cuidar en las búsquedas",
      },
      {
        tipo: "lista",
        items: [
          "**La IA ayuda a escribir el aviso y preparar la entrevista,** no a decidir a quién contratar.",
          "**No conviene usarla para filtrar currículums** sin revisión: puede descartar personas por criterios injustos sin que nadie lo note.",
          "**Los currículums tienen datos personales:** se cargan sólo en planes de empresa y se borran cuando termina la búsqueda.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Para el marco legal y las reglas de datos, mirá [qué rige hoy en Argentina](/blog/regulacion-ia-argentina-que-rige-hoy-pyme) y [¿es seguro subir datos de la empresa a ChatGPT?](/blog/es-seguro-subir-datos-empresa-chatgpt).",
      },
      {
        tipo: "parrafo",
        texto:
          "Si la empresa no tiene un área de recursos humanos, estas tareas suelen recaer en el dueño o en administración. Por eso conviene empezar por la que más tiempo lleva hoy: en la mayoría de las PyMEs, la inducción de quien entra, que hoy se hace de memoria y cada vez distinta.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo se puede usar la IA en recursos humanos en una PyME?** Para el trabajo de escritura y preparación: avisos de búsqueda claros, preguntas de entrevista basadas en situaciones reales, manuales de inducción, procedimientos escritos y comunicados internos. En una PyME sin área de recursos humanos, esto suele quedar pendiente por falta de tiempo, y la IA permite hacerlo en horas. Las decisiones sobre personas siguen siendo de una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar ChatGPT para elegir candidatos?** No es recomendable. La IA puede repetir sesgos, no conoce a las personas y no tiene el contexto de tu empresa. Además, subir currículums con datos personales a una cuenta gratuita expone información de terceros. Usala para escribir el aviso y preparar las preguntas de la entrevista, y dejá la evaluación y la decisión en manos de quien va a trabajar con esa persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo armo un manual de inducción con IA?** Grabá a quien mejor conoce el puesto explicando durante media hora cómo es una semana de trabajo, pasá la grabación a texto y pedile a la IA que la ordene en primer día, primera semana, primer mes y preguntas frecuentes. Después, quien conoce el puesto revisa y corrige. Con dos o tres horas de trabajo total tenés un manual que antes no existía.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro subir datos de empleados a una herramienta de IA?** Sólo con cuidado y en un plan de trabajo, nunca en cuentas personales gratuitas. Los currículums y legajos conviene subirlos sin datos de contacto, y los sueldos, anonimizados o directamente fuera de la herramienta. Estas reglas tienen que estar escritas en la política de uso de IA de la empresa, porque la ley de protección de datos personales sigue rigiendo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA sirve para retener conocimiento cuando alguien se va?** Sí, y es uno de sus usos más valiosos en una PyME. Grabar a la persona explicando sus tareas y convertir esa explicación en procedimientos escritos evita que el conocimiento se vaya con ella. Conviene hacerlo antes de que haya una renuncia o unas vacaciones largas, empezando por las tareas que hoy sólo sabe hacer una persona.",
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
     G7 — CAPACITACIÓN EN IA POR PUESTO
     ================================================================= */
  {
    slug: "capacitacion-en-ia-por-puesto-que-tiene-que-saber-cada-rol",
    titulo: "Capacitación en IA por puesto: qué tiene que saber cada rol de una PyME (guía 2026)",
    tituloSeo: "Capacitación en IA por puesto en una PyME (2026)",
    categoria: "Equipos",
    fecha: "2026-10-17",
    fechaLabel: "17 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Una capacitación en IA igual para todos se olvida en dos semanas. Esta guía propone qué tiene que saber cada rol de una PyME —dirección, ventas, atención, administración, operaciones— con las tareas concretas que conviene practicar, cómo organizar el aprendizaje sin frenar el trabajo y cómo saber si sirvió.",
    paraQuien: PARA + " Sirve si ya pagaste un curso de IA y nada cambió, o si estás por contratar uno.",
    claves: [
      "**Por qué falla la capacitación general:** enseña la herramienta pero no en qué tarea del puesto usarla.",
      "**Un mínimo común para todos:** qué se puede subir, cómo pedir bien, cómo verificar y dónde guardar lo que funciona.",
      "**Lo específico por rol:** dos o tres tareas del propio puesto, practicadas sobre trabajo real, no sobre ejercicios.",
      "**Cómo saber si sirvió:** no por la encuesta de satisfacción, sino por tareas que a los 30 días se hacen distinto.",
    ],
    img: "/images/blog/capacitacion-en-ia-por-puesto-que-tiene-que-saber-cada-rol.jpg",
    imgLabel: "/images/blog/capacitacion-en-ia-por-puesto-que-tiene-que-saber-cada-rol.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La escena se repite: la empresa paga un curso de IA, el equipo lo hace con entusiasmo, aprende a escribir buenas instrucciones y a los dos meses todo sigue igual. Lo contamos en [tu equipo usa ChatGPT pero nada cambió](/blog/capacitacion-de-ia-no-alcanza). El problema no es el curso: es que **enseña la herramienta, pero no en qué tarea de cada puesto usarla**. Una administrativa y un vendedor no necesitan aprender lo mismo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Los datos argentinos muestran la misma brecha. Según la [encuesta nacional de nadIA](" + NADIA + "), sólo el 4,5% de las PyMEs que usan IA incorporó perfiles especializados y apenas el 3,3% tiene una política escrita. Es decir: la mayoría aprende sola y por su cuenta. Esta guía propone otra forma de organizar el aprendizaje.",
      },
      {
        tipo: "subtitulo",
        texto: "El mínimo común: lo que todos tienen que saber",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay cuatro cosas que cualquier persona de la empresa que use IA tiene que saber, sin importar el puesto. Se aprenden en una sesión de dos horas:",
      },
      {
        tipo: "lista",
        items: [
          "**Qué se puede subir y qué no.** Las reglas de la empresa sobre datos de clientes, sueldos y documentos. Si no están escritas, primero se escriben: [entran en una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
          "**Cómo pedir bien.** Contexto, tarea, formato y qué hacer si falta información. La [plantilla en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia) sirve para todos.",
          "**Cómo verificar.** Que la IA puede inventar datos con total seguridad, y que todo lo que sale de la empresa se revisa. La [lista de control de siete puntos](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia) ayuda.",
          "**Dónde guardar lo que funciona.** Una instrucción que sirve se guarda en la [biblioteca del equipo](/blog/biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona), no en el historial de una persona.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo específico de cada rol",
      },
      {
        tipo: "parrafo",
        texto:
          "Después del mínimo común, cada rol trabaja sobre dos o tres tareas de su propio puesto. La regla es que se practique **sobre trabajo real de esa semana**, no sobre ejercicios inventados.",
      },
      {
        tipo: "tabla",
        titulo: "Qué aprender según el rol",
        columnas: ["Rol", "Tareas para practicar", "Qué tiene que saber además"],
        filas: [
          ["Dirección", "Preparar reuniones, revisar decisiones con números, leer informes", "Cómo priorizar qué probar y cómo decidir con evidencia"],
          ["Ventas", "Borradores de presupuestos, seguimiento, preparar visitas", "Cómo trabajar con la lista de precios y presupuestos modelo"],
          ["Atención al cliente", "Respuestas tipo, reclamos, consultas técnicas", "Qué nunca prometer y cuándo derivar"],
          ["Administración", "Recordatorios de cobranza, cruce de cobros, informe mensual", "Cómo verificar números y marcar el origen de cada dato"],
          ["Operaciones y compras", "Comparar cotizaciones, pedidos a proveedores, procedimientos", "Cómo escribir procedimientos claros"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Cada fila tiene una guía en el blog: [IA para ventas](/blog/ia-para-ventas-pyme-presupuestos-seguimiento-clientes), [atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes), [IA para administración](/blog/ia-para-administracion-pyme-cobranzas-conciliaciones-reportes) y [cómo usar ChatGPT por área](/blog/como-usar-chatgpt-en-una-pyme-argentina-guia-por-area).",
      },
      {
        tipo: "subtitulo",
        texto: "El rol que más se olvida: dirección",
      },
      {
        tipo: "parrafo",
        texto:
          "En muchas PyMEs, el dueño manda al equipo a capacitarse y no participa. Es el error más caro. Si la dirección no entiende qué puede y qué no puede hacer la IA, no sabe qué pedir, no sabe priorizar y no sostiene el cambio cuando aparecen las primeras dificultades. Lo desarrollamos en [el cuello de botella de la IA está en la oficina de dirección](/blog/liderazgo-en-la-era-de-la-ia). La dirección no necesita ser la que más sabe usar la herramienta, pero sí la que decide qué se prueba y cómo se mide.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo organizarlo sin frenar el trabajo",
      },
      {
        tipo: "parrafo",
        texto:
          "La objeción típica de una PyME es «no tenemos tiempo para capacitarnos». Por eso el aprendizaje tiene que estar pegado al trabajo. El esquema que usamos en el [Programa INTEGRA](/programa-integra) es de unas 1,5 horas por semana por persona:",
      },
      {
        tipo: "lista",
        items: [
          "**Un encuentro semanal en vivo,** de una hora, donde cada uno trae una tarea real y se trabaja sobre ella.",
          "**Media hora de práctica individual** entre encuentros, aplicando lo visto a una tarea de esa semana.",
          "**Una hora cada quince días para dirección,** para revisar qué se probó y decidir qué sigue.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Al final de cada semana, cada persona deja escrita en la biblioteca del equipo al menos una instrucción que le funcionó. Ese registro es el verdadero resultado de la capacitación.",
      },
      {
        tipo: "subtitulo",
        texto: "Cómo saber si la capacitación sirvió",
      },
      {
        tipo: "parrafo",
        texto:
          "La encuesta de satisfacción al final del curso no dice nada. Lo que importa es qué pasa 30 días después. Tres preguntas para hacerse:",
      },
      {
        tipo: "lista",
        items: [
          "**¿Cuántas tareas se hacen distinto?** Contá tareas concretas, con nombre, que hoy se hacen con IA y antes no.",
          "**¿Cuántas instrucciones hay en la biblioteca del equipo?** Si está vacía, el aprendizaje se quedó en las personas.",
          "**¿Cuánto tiempo se ahorra?** En al menos una tarea por área, medido antes y después. Ver [cómo medir si la IA le sirve a tu PyME](/blog/como-medir-si-ia-sirve-pyme).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Qué preguntarle a quien te ofrece una capacitación",
      },
      {
        tipo: "lista",
        items: [
          "¿Trabaja sobre tareas reales de mi empresa o sobre ejercicios genéricos?",
          "¿Es distinta según el puesto?",
          "¿Qué queda escrito al terminar?",
          "¿Cómo se mide si sirvió a los 30 días?",
          "¿Qué pasa después de la última clase?",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si la respuesta a la mayoría es vaga, es un curso, no una capacitación que cambie el trabajo. Tenemos más preguntas en [diez preguntas para hacerle a quien te ofrezca implementar IA](/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Un plan de cuatro semanas para un equipo de 15 personas",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** una hora para todos con el mínimo común: qué se puede subir y qué no, cómo pedir y cómo revisar. Cada persona sale con una tarea propia elegida para probar.",
          "**Semana 2:** una hora por área, con ejercicios sobre las tareas reales de cada rol: respuestas a clientes en atención, presupuestos en ventas, extracción de datos en administración.",
          "**Semana 3:** cada persona usa la IA en su tarea elegida y anota cuántas veces la usó y cuánto tardó.",
          "**Semana 4:** una reunión de una hora donde cada área muestra qué funcionó, y las mejores instrucciones pasan a la biblioteca del equipo.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "El total es de unas cuatro horas por persona en un mes, repartidas para no frenar el trabajo. Lo que hace la diferencia no es la cantidad de horas, sino que cada hora esté atada a una tarea real.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué medir al terminar",
      },
      {
        tipo: "parrafo",
        texto:
          "Dos números alcanzan: cuántas personas usan la IA al menos una vez por semana en una tarea concreta, y cuánto tiempo ahorran en esa tarea. Si a las cuatro semanas la mayoría puede nombrar una tarea que hace distinto, la capacitación funcionó. Si no, el problema suele estar en el tiempo asignado o en la elección de las tareas, no en el contenido. Lo explicamos en [tu equipo usa ChatGPT pero nada cambió](/blog/capacitacion-de-ia-no-alcanza).",
      },
      {
        tipo: "cita",
        texto:
          "Una capacitación sirve si cambia una tarea el lunes siguiente, no si deja a todos entusiasmados el viernes.",
      },
      {
        tipo: "subtitulo",
        texto: "Quién puede dar la capacitación",
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta contratar a alguien de afuera para todo. El mínimo común lo puede dar una persona de la empresa que ya use bien la IA, con una guía simple. La parte por rol funciona mejor cuando la da alguien que hace esa tarea, porque conoce los casos reales. El acompañamiento externo suma cuando nadie en la empresa tiene experiencia, cuando hay que ordenar reglas de datos o cuando se quiere avanzar rápido con varias áreas a la vez.",
      },
      {
        tipo: "parrafo",
        texto:
          "En cualquier caso, pedí que la capacitación termine con algo concreto para cada persona: una instrucción probada para su tarea, guardada en la biblioteca del equipo. Eso es lo que queda cuando el entusiasmo del curso pasa.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué tiene que saber un empleado sobre IA?** Cuatro cosas comunes a todos: qué datos de la empresa se pueden subir y cuáles no, cómo pedirle bien una tarea a la herramienta, cómo verificar lo que responde y dónde guardar las instrucciones que funcionan. Además, cada persona tiene que saber usar la IA en dos o tres tareas concretas de su propio puesto, practicadas sobre trabajo real y no sobre ejercicios.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Por qué los cursos de IA no cambian nada en las empresas?** Porque suelen enseñar la herramienta en general, pero no en qué tarea del puesto usarla ni cómo medir si sirvió. Sin tareas concretas, el aprendizaje se olvida en semanas. Lo que cambia el trabajo es practicar sobre las tareas reales de cada rol, dejar escritas las instrucciones que funcionan y revisar a los 30 días qué se hace distinto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo hay que dedicarle a capacitar al equipo en IA?** Con un esquema pegado al trabajo, alcanza con unas 1,5 horas por semana por persona: una hora de encuentro en vivo sobre tareas reales y media hora de práctica individual. Para dirección, una hora cada quince días para revisar y decidir. Es poco al lado del tiempo que se recupera cuando las tareas empiezan a hacerse mejor.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿El dueño de la PyME tiene que capacitarse en IA?** Sí, aunque no para ser quien mejor usa la herramienta. La dirección tiene que entender qué puede y qué no puede hacer la IA para saber qué pedir, priorizar qué probar y sostener el cambio cuando aparecen dificultades. Cuando el dueño manda al equipo a capacitarse y no participa, el cambio suele frenarse en la primera decisión que hay que tomar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo sé si la capacitación en IA funcionó?** Mirando qué pasa 30 días después, no la encuesta del último día. Contá cuántas tareas concretas se hacen distinto, cuántas instrucciones hay guardadas en la biblioteca del equipo y cuánto tiempo se ahorra en al menos una tarea por área, medido antes y después. Si ninguna de las tres cosas cambió, la capacitación no llegó al trabajo.",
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
     G8 — CUÁNTO TARDA IMPLEMENTAR IA
     ================================================================= */
  {
    slug: "cuanto-tarda-implementar-ia-en-una-pyme-plazos-por-etapa",
    titulo: "Cuánto tarda implementar IA en una PyME: plazos reales por etapa (guía 2026)",
    tituloSeo: "Cuánto tarda implementar IA en una PyME (2026)",
    categoria: "Decisiones",
    fecha: "2026-10-23",
    fechaLabel: "23 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "¿Cuánto tiempo lleva implementar inteligencia artificial en una PyME? Los plazos reales de cada etapa —ordenar, elegir, probar y decidir—, qué los acelera, qué los frena y qué se puede esperar a los 30, 60 y 90 días, con ejemplos de PyMEs argentinas.",
    paraQuien: PARA + " Sirve para planificar el año y para saber si lo que te prometen es realista.",
    claves: [
      "**Primeros resultados:** entre 2 y 4 semanas, en una o dos tareas concretas.",
      "**Un sistema andando:** alrededor de 60 días, con varias tareas probadas, decisiones tomadas y el equipo trabajando distinto.",
      "**Lo que más demora:** datos desordenados, falta de un responsable y querer probar todo a la vez.",
      "**Desconfiá de dos promesas:** «en una semana está todo automatizado» y «esto lleva un año antes de ver algo».",
    ],
    img: "/images/blog/cuanto-tarda-implementar-ia-en-una-pyme-plazos-por-etapa.jpg",
    imgLabel: "/images/blog/cuanto-tarda-implementar-ia-en-una-pyme-plazos-por-etapa.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Es una de las primeras preguntas que nos hacen en cada [Consultoría Estratégica Gratuita](/programa-integra): ¿cuánto tarda esto? La respuesta honesta es que depende de qué se entienda por «implementar». **Ver los primeros resultados en una tarea lleva semanas. Tener un sistema que funcione sin depender de nadie lleva un par de meses.** Lo que no debería llevar es un año de proyecto antes de ver algo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Esta guía recorre los plazos de cada etapa, con lo que suele acelerarlos y lo que suele frenarlos. Si todavía no sabés por dónde arrancar, empezá por [cómo implementar IA en una PyME](/blog/como-implementar-inteligencia-artificial-en-una-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Los plazos, etapa por etapa",
      },
      {
        tipo: "tabla",
        titulo: "Cuánto lleva cada etapa en una PyME de 5 a 50 personas",
        columnas: ["Etapa", "Qué se hace", "Plazo típico", "Qué queda al final"],
        filas: [
          ["1. Ordenar el punto de partida", "Mapa de tareas, datos disponibles, uso actual de IA", "1 a 2 semanas", "Una lista de tareas con tiempo y responsable"],
          ["2. Elegir qué probar primero", "Priorizar por frecuencia, tiempo y riesgo", "1 semana", "Dos o tres tareas elegidas con criterio"],
          ["3. Probar en el trabajo real", "Pruebas con instrucciones, responsable y medición", "2 a 4 semanas por tarea", "Números: tiempo ahorrado, errores"],
          ["4. Decidir y dejar andando", "Adoptar, ajustar o descartar; documentar", "1 a 2 semanas", "Tareas que funcionan sin depender de una persona"],
        ],
        fuente: "Plazos observados en PyMEs acompañadas con el Método INTEGRA.",
      },
      {
        tipo: "parrafo",
        texto:
          "Las etapas 3 y 4 se superponen: mientras una prueba se cierra, otra empieza. Por eso un recorrido completo, con varias tareas probadas y decididas, se ordena bien en unos **60 días**. Es el plazo del [Programa INTEGRA](/programa-integra).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué esperar a los 30, 60 y 90 días",
      },
      {
        tipo: "parrafo",
        texto:
          "**A los 30 días.** El mapa de tareas está hecho, hay dos o tres pruebas en marcha y al menos una ya muestra números. Es común que alguien del equipo diga «esto me cambió la semana» sobre una tarea puntual, como los presupuestos o las respuestas a clientes. Tenemos el detalle en [los primeros 30 días de IA en una PyME, semana por semana](/blog/primeros-30-dias-de-ia-en-una-pyme-semana-por-semana).",
      },
      {
        tipo: "parrafo",
        texto:
          "**A los 60 días.** Varias tareas probadas y decididas, instrucciones guardadas en la biblioteca del equipo, una reunión semanal que sostiene el ritmo y la dirección decidiendo con números. Lo importante: el equipo ya sabe probar y decidir sin ayuda externa.",
      },
      {
        tipo: "parrafo",
        texto:
          "**A los 90 días.** Las tareas adoptadas son parte del trabajo normal. Aparecen ideas nuevas desde el equipo, que entran en la lista y se prueban con el mismo método. Para el año siguiente, se arma la [hoja de ruta de IA](/blog/hoja-de-ruta-ia-2027-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Lo que acelera",
      },
      {
        tipo: "lista",
        items: [
          "**Un responsable con tiempo asignado.** Aunque sean tres horas por semana, pero con nombre y apellido.",
          "**La dirección involucrada.** Cuando el dueño participa de las decisiones, las pruebas se cierran rápido.",
          "**Datos ordenados.** Planillas con columnas claras y carpetas con nombres que se entienden.",
          "**Empezar chico.** Una o dos tareas bien elegidas, no diez.",
          "**Plazos con fecha.** Cada prueba tiene un día de cierre en el calendario.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Lo que frena",
      },
      {
        tipo: "lista",
        items: [
          "**Datos desordenados.** Si la lista de precios está en tres versiones y nadie sabe cuál es la buena, cualquier prueba se demora. A veces hay que [ordenar la casa](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia) antes.",
          "**Muchas iniciativas abiertas a la vez.** Cinco pruebas en paralelo y ninguna cierra. Lo contamos en [cinco iniciativas de IA abiertas y ninguna cierra](/blog/limite-de-iniciativas-de-ia-en-curso).",
          "**Cambiar de herramienta cada mes.** Cada lanzamiento nuevo distrae. La tarea importa más que la herramienta.",
          "**Pruebas sin fecha de cierre.** Una prueba sin fecha se vuelve una forma de trabajar que nadie decidió. Ver [la pregunta que hay que hacerse antes de empezar cualquier prueba](/blog/cuando-abandonar-una-prueba-de-ia).",
          "**Resistencia del equipo no atendida.** Si el equipo siente que la IA viene a reemplazarlo, todo se demora. Ver [tu equipo no quiere usar IA](/blog/empleados-no-quieren-usar-ia-por-que-y-que-hacer).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Plazos según el tipo de tarea",
      },
      {
        tipo: "tabla",
        titulo: "Cuánto tarda en dar resultados cada tipo de tarea",
        columnas: ["Tipo de tarea", "Ejemplo", "Primeros resultados"],
        filas: [
          ["Redacción con revisión humana", "Presupuestos, respuestas tipo, informes", "1 a 2 semanas"],
          ["Análisis de información", "Planillas de ventas, comparación de proveedores", "1 a 2 semanas"],
          ["Automatización simple", "Pedidos de WhatsApp a planilla", "3 a 4 semanas"],
          ["Bot de atención", "Preguntas frecuentes en WhatsApp", "4 a 6 semanas"],
          ["Integración con sistemas propios", "Agente que consulta stock", "2 a 3 meses"],
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Dos promesas que conviene desconfiar",
      },
      {
        tipo: "parrafo",
        texto:
          "**«En una semana tenés todo automatizado».** Se puede armar algo en una semana, pero sin probarlo, sin medir y sin que el equipo lo entienda. Lo que se arma rápido sin método se abandona rápido. **«Esto lleva un año antes de ver resultados».** En una PyME, si en dos meses no hay ninguna tarea que funcione mejor, algo está mal planteado. Un proyecto largo sin resultados intermedios es un riesgo.",
      },
      {
        tipo: "subtitulo",
        texto: "Un cronograma real, semana por semana",
      },
      {
        tipo: "tabla",
        titulo: "Primer ciclo en una PyME de 20 personas",
        columnas: ["Semana", "Qué pasa", "Quién participa"],
        filas: [
          ["1", "Mapa de tareas por área, con tiempos estimados", "Responsables de área, una hora cada uno"],
          ["2", "Medición de las tareas candidatas y reglas de uso en una página", "Quien hace cada tarea"],
          ["3", "Elección de la primera tarea y criterio de éxito escrito", "Dirección y responsables, dos horas"],
          ["4 a 7", "Prueba con casos reales y reunión semanal de seguimiento", "Quienes hacen la tarea, hora y media por semana"],
          ["8", "Decisión con números y ficha de la tarea escrita", "Dirección, referente y responsable"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Después de la semana 8, la segunda tarea suele llevar la mitad del tiempo, porque el mapa, las reglas y el hábito de medir ya están. En el [Programa INTEGRA](/programa-integra) trabajamos con este mismo ritmo de 60 días.",
      },
      {
        tipo: "subtitulo",
        texto: "Qué hacer si ya vas atrasado",
      },
      {
        tipo: "lista",
        items: [
          "**Si la prueba lleva más de seis semanas sin decisión,** fijá una fecha de cierre en las próximas dos y decidí con lo que haya.",
          "**Si nunca se midió la línea de base,** medí ahora la forma manual durante una semana, en paralelo.",
          "**Si la reunión semanal se dejó de hacer,** retomala con quince minutos y un solo tema: qué falta para decidir.",
          "**Si el responsable no tiene tiempo,** cambiá de responsable o de tarea: sin horas asignadas, la prueba no avanza.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Estos atrasos son comunes y casi nunca son por la tecnología. Los desarrollamos en [errores comunes al implementar IA en una PyME](/blog/errores-comunes-al-implementar-ia-en-una-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto tarda la segunda vuelta",
      },
      {
        tipo: "parrafo",
        texto:
          "La primera tarea es la más lenta, porque al mismo tiempo se arma el mapa, se escriben las reglas y el equipo aprende a medir. La segunda tarea suele llevar entre cuatro y cinco semanas, y la tercera, todavía menos. Al cabo de seis meses, una PyME que sostiene la reunión semanal suele tener entre tres y cinco tareas funcionando con IA, documentadas y medidas. Lo que acelera no es una herramienta mejor, sino el hábito: elegir, probar, medir y decidir se vuelve parte del trabajo.",
      },
      {
        tipo: "parrafo",
        texto:
          "Una advertencia sobre los plazos: si alguien te promete resultados en una semana, preguntá qué incluye esa semana. Muchas veces se refiere a tener una herramienta instalada, no a una tarea que cambió y está medida. Instalar es rápido; cambiar cómo trabaja la gente, no tanto, y es ahí donde está el valor.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo lleva implementar IA en una PyME?** Los primeros resultados en una o dos tareas concretas aparecen entre las 2 y las 4 semanas. Un sistema con varias tareas probadas, decisiones tomadas y el equipo trabajando distinto se ordena en unos 60 días. Integraciones con sistemas propios o agentes que actúan sobre datos de la empresa pueden llevar dos o tres meses más. Lo que no debería pasar es un año sin resultados.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué se puede lograr en 30 días con IA en una empresa?** En 30 días es razonable tener el mapa de tareas de la empresa, dos o tres pruebas en marcha y al menos una tarea con números concretos de tiempo ahorrado, por ejemplo en presupuestos o en respuestas a clientes. No es razonable esperar la empresa completa transformada: el primer mes sirve para ordenar, elegir bien y demostrar que el método funciona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es lo que más demora la implementación de IA?** Tres cosas, en este orden: datos desordenados, como listas de precios en varias versiones o planillas sin estructura; la falta de un responsable con tiempo asignado; y querer probar muchas cosas a la vez. También demora cambiar de herramienta con cada lanzamiento nuevo y no cerrar las pruebas con una decisión. Las tres primeras se resuelven antes de empezar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo por semana tiene que dedicarle el equipo?** En un esquema ordenado, unas 1,5 horas por semana por persona que participa, entre un encuentro semanal y práctica sobre tareas reales, más una hora cada quince días para la dirección. El responsable de coordinar necesita algo más, unas tres horas por semana. Si nadie tiene tiempo asignado, los plazos se estiran indefinidamente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuándo se ve el retorno de la inversión en IA?** El ahorro de tiempo en una tarea se mide a las dos o cuatro semanas de empezar la prueba. El efecto en resultados del negocio, como más presupuestos enviados o menos errores en pedidos, se ve en uno a tres meses. El impacto en facturación o márgenes requiere más tiempo y conviene compararlo con el mismo período del año anterior si hay estacionalidad.",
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
     G9 — IA PARA COMERCIOS Y LOCALES
     ================================================================= */
  {
    slug: "ia-para-comercios-y-locales-sin-area-de-sistemas",
    titulo: "IA para comercios y locales: qué hacer con poco tiempo y sin área de sistemas (guía 2026)",
    tituloSeo: "IA para comercios y locales: guía práctica 2026",
    categoria: "Herramientas",
    fecha: "2026-10-26",
    fechaLabel: "26 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Una guía de IA para comercios minoristas, locales a la calle y negocios de barrio de Argentina: atender consultas de WhatsApp, escribir publicaciones y fichas de producto, controlar stock y precios, armar promociones y entender las ventas. Con herramientas gratis o baratas y sin depender de nadie de sistemas.",
    paraQuien: "dueños y encargados de comercios, locales y negocios de 1 a 20 personas en Argentina, sin área de sistemas.",
    claves: [
      "**Empezá por WhatsApp:** respuestas tipo para las preguntas de siempre (horarios, precios, envíos, medios de pago).",
      "**Publicaciones y fichas:** la IA escribe descripciones y publicaciones a partir de tus datos; vos revisás precios y stock.",
      "**Entender las ventas:** subí el resumen de ventas del mes y preguntá qué se vendió más, qué no rota y qué días conviene reforzar.",
      "**Herramientas:** con un plan gratuito o de unos 20 dólares por mes alcanza para empezar; no hace falta contratar desarrollos.",
    ],
    img: "/images/blog/ia-para-comercios-y-locales-sin-area-de-sistemas.jpg",
    imgLabel: "/images/blog/ia-para-comercios-y-locales-sin-area-de-sistemas.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Un comercio no tiene tiempo para proyectos. El dueño atiende el mostrador, responde WhatsApp entre cliente y cliente, hace pedidos a proveedores a la noche y sube publicaciones cuando puede. Cuando se habla de IA para empresas, casi todo parece pensado para otra escala. **Esta guía es para el comercio que tiene una hora por semana para dedicarle**, y quiere que esa hora rinda.",
      },
      {
        tipo: "subtitulo",
        texto: "1. WhatsApp: las veinte respuestas de siempre",
      },
      {
        tipo: "parrafo",
        texto:
          "Mirá los chats de la última semana y anotá las preguntas que más se repiten. En un comercio suelen ser: horarios, si hay tal producto, precio, envíos, medios de pago, cambios. Con la IA, escribí una respuesta clara para cada una y cargala en las respuestas rápidas de WhatsApp Business. **Una tarde de trabajo te ahorra minutos cada día durante todo el año.**",
      },
      {
        tipo: "cita",
        texto:
          "Tengo un comercio de [rubro] en [barrio, ciudad]. Estas son las preguntas que más me hacen por WhatsApp: [lista]. Escribí una respuesta corta y amable para cada una, en el tono de un comercio de barrio, usando sólo esta información: [horarios, medios de pago, zonas de envío, política de cambios].",
      },
      {
        tipo: "parrafo",
        texto:
          "Si más adelante querés que alguien responda solo, mirá el [Meta Business Agent](/blog/meta-business-agent-whatsapp-que-es-que-revisar), que se configura desde la misma app. Pero primero, las respuestas escritas. Y para la temporada alta, tenemos [diciembre sin colapsar](/blog/diciembre-pico-de-consultas-whatsapp-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "2. Publicaciones y fichas de producto",
      },
      {
        tipo: "parrafo",
        texto:
          "Si vendés en Mercado Libre, en Instagram o en una tienda online, la IA te ahorra mucho tiempo escribiendo. Dale los datos reales del producto —medidas, material, compatibilidades, para qué sirve— y pedile una descripción clara. Nunca le pidas que «complete» datos que no le diste: va a inventar. Lo contamos en [una tienda online y sus 120 fichas de producto](/blog/ejemplo-tienda-online-fichas-de-producto-con-ia) y en [cómo escribir publicaciones que se encuentren en Mercado Libre](/blog/mercado-libre-busqueda-con-ia-publicaciones).",
      },
      {
        tipo: "parrafo",
        texto:
          "Para redes, la IA puede proponerte un mes de publicaciones a partir de tus productos, fechas especiales y promociones. Vos elegís, ajustás y sacás las fotos. Para imágenes generadas con IA, cuidado: revisá qué permite cada herramienta antes de publicar. Lo repasamos en [imágenes con IA para una PyME](/blog/imagenes-con-ia-para-pymes-firefly-chatgpt-canva).",
      },
      {
        tipo: "subtitulo",
        texto: "3. Precios y stock",
      },
      {
        tipo: "parrafo",
        texto:
          "Con inflación, actualizar precios es una tarea en sí misma. Si recibís listas de proveedores en PDF o Excel, la IA puede ayudarte a extraer los precios nuevos, calcular tu precio de venta con tu margen y armar una planilla para revisar. Verificá siempre una muestra de productos contra la lista original antes de cargar los precios nuevos.",
      },
      {
        tipo: "cita",
        texto:
          "De la lista de precios adjunta del proveedor, extraé código, descripción y precio de costo. Agregá una columna con el precio de venta aplicando un margen de [X]% y redondeando a la centena. Marcá los productos cuyo costo subió más de 15% respecto de esta otra planilla.",
      },
      {
        tipo: "subtitulo",
        texto: "4. Entender las ventas",
      },
      {
        tipo: "parrafo",
        texto:
          "Si tu sistema de caja o tu tienda online te deja bajar las ventas del mes en una planilla, subila y hacé preguntas: qué productos se vendieron más, cuáles no se movieron en 60 días, qué días y horarios venden más, qué productos se compran juntos. Cada respuesta es una decisión: qué reponer, qué liquidar, cuándo reforzar la atención. Verificá en la planilla los números que te sorprendan.",
      },
      {
        tipo: "subtitulo",
        texto: "5. Promociones y fechas especiales",
      },
      {
        tipo: "parrafo",
        texto:
          "Día de la Madre, Navidad, vuelta a clases, CyberMonday. La IA ayuda a pensar promociones con los productos que no rotan, a escribir los mensajes para clientes y a armar el cronograma de publicaciones. Y cada vez más clientes le preguntan a un asistente antes de comprar: lo vimos en [CyberMonday 2026: tus clientes le preguntan a la IA](/blog/cybermonday-2026-compradores-usan-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Qué herramienta usar",
      },
      {
        tipo: "tabla",
        titulo: "Para un comercio, sin área de sistemas",
        columnas: ["Herramienta", "Costo", "Para qué"],
        filas: [
          ["ChatGPT, Gemini o Claude, versión gratuita", "Gratis", "Probar respuestas tipo, descripciones y publicaciones"],
          ["Un plan pago de cualquiera de los tres", "Unos 20 dólares por mes", "Trabajar con planillas y archivos, guardar instrucciones"],
          ["WhatsApp Business", "Gratis", "Respuestas rápidas, catálogo, mensajes automáticos"],
          ["Meta Business Agent", "Activación inicial gratuita", "Responder preguntas frecuentes solo"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta pagar las tres. Elegí una y aprendé a usarla bien. Si dudás, leé [qué se puede hacer gratis con IA y cuándo conviene pagar](/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar).",
      },
      {
        tipo: "subtitulo",
        texto: "Un plan de cuatro semanas, una hora por semana",
      },
      {
        tipo: "lista",
        items: [
          "**Semana 1:** las veinte respuestas de WhatsApp, escritas y cargadas.",
          "**Semana 2:** las descripciones de tus diez productos más vendidos, revisadas y publicadas.",
          "**Semana 3:** la primera actualización de precios con ayuda de la IA, verificada.",
          "**Semana 4:** el análisis de ventas del mes y una decisión concreta (qué reponer, qué liquidar).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Al final del mes, preguntate qué tarea te ahorró más tiempo y quedate con esa. Es la misma lógica que usamos con empresas más grandes en el [Método INTEGRA](/programa-integra): una tarea por vez, medida y decidida.",
      },
      {
        tipo: "subtitulo",
        texto: "Tres errores frecuentes en comercios",
      },
      {
        tipo: "lista",
        items: [
          "**Publicar textos generados sin revisar.** Un precio equivocado o una promoción mal escrita en redes genera reclamos que cuestan más que el tiempo ahorrado. Cada texto lo revisa quien conoce el producto.",
          "**Usar la cuenta personal del dueño** para todo, incluidas planillas de ventas y datos de clientes. Conviene una cuenta de la empresa, aunque sea un plan básico.",
          "**Querer automatizar WhatsApp el primer mes.** Antes de cualquier bot, las veinte respuestas de siempre tienen que estar escritas y probadas a mano.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: una librería de barrio",
      },
      {
        tipo: "parrafo",
        texto:
          "Una librería con tres empleados recibía unas cuarenta consultas por día por WhatsApp, la mayoría sobre stock, horarios y encargos. En la primera semana escribieron las veinte respuestas más frecuentes con ayuda de la IA y las cargaron como respuestas rápidas. En la segunda, empezaron a usar un proyecto de IA con esas respuestas para preparar borradores de los mensajes más largos. En la tercera, pidieron a la IA un resumen de las ventas del mes por categoría a partir de la planilla de caja. En la cuarta, armaron con IA las publicaciones de la semana a partir de las novedades. Nadie programó nada y todo se hizo con una hora por semana.",
      },
      {
        tipo: "cita",
        texto:
          "Con estas ventas del mes por categoría, decime qué tres categorías crecieron, cuáles cayeron y qué días de la semana se vende más. Mostrá los números de cada conclusión y no saques conclusiones que los datos no muestren.",
      },
      {
        tipo: "subtitulo",
        texto: "Cuánto gastar",
      },
      {
        tipo: "parrafo",
        texto:
          "Para empezar, nada más que lo que ya pagás: muchas herramientas de IA tienen un plan gratuito suficiente para probar textos y respuestas sin datos sensibles. Cuando una tarea demuestra que ahorra tiempo y se usa con datos de clientes o de ventas, conviene un plan de trabajo para una o dos personas. Lo explicamos en [qué se puede hacer gratis con IA y cuándo conviene pagar](/blog/que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar).",
      },
      {
        tipo: "parrafo",
        texto:
          "Lo más importante para un comercio no es la herramienta, sino el hábito: una hora por semana, siempre el mismo día, para escribir respuestas, revisar lo que funcionó y elegir la próxima tarea. Con cuatro semanas de ese hábito, el local trabaja distinto sin haber sumado sistemas ni personal. Y si alguna tarea no rinde, se cambia por otra de la lista.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si el comercio tiene varias sucursales, conviene que las respuestas escritas sean las mismas en todas: así el cliente recibe la misma información sin importar a qué local escriba, y cualquier cambio se hace una sola vez.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo puede usar la IA un comercio chico?** Para cuatro tareas que hoy llevan tiempo: responder las preguntas repetidas de WhatsApp con respuestas tipo, escribir descripciones de productos y publicaciones para redes, actualizar precios a partir de las listas de proveedores y entender qué se vende y qué no a partir de la planilla de ventas. Con una hora por semana y una herramienta gratuita o barata alcanza para empezar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué herramienta de IA conviene para un comercio?** Cualquiera de las tres grandes —ChatGPT, Gemini o Claude— sirve para empezar, en su versión gratuita. Cuando quieras trabajar con planillas y archivos o guardar instrucciones, un plan pago de unos 20 dólares por mes alcanza. Sumá WhatsApp Business, que es gratis. Lo importante es elegir una sola y aprender a usarla bien, no pagar varias.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede atender el WhatsApp de mi negocio?** Puede, con Meta Business Agent o con un bot, pero conviene empezar por otro lado: escribir con ayuda de la IA las respuestas a las preguntas de siempre y cargarlas como respuestas rápidas. Eso ya ahorra mucho tiempo y no tiene riesgo. Cuando esas respuestas estén probadas, recién ahí tiene sentido que un agente responda solo, con derivación a una persona.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar la IA para actualizar precios?** Sí, para el trabajo pesado: extraer precios de las listas de proveedores en PDF o Excel, calcular el precio de venta con tu margen y marcar los productos que más aumentaron. Pero siempre verificá una muestra contra la lista original antes de cargar los precios, porque la IA puede leer mal un número o confundir una fila. Un precio mal cargado sale caro.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo hay que dedicarle a la IA en un comercio?** Con una hora por semana alcanza para empezar, siguiendo un plan simple: primero las respuestas de WhatsApp, después las descripciones de productos, después la actualización de precios y por último el análisis de ventas. Al final del mes, quedate con la tarea que más tiempo te ahorró y seguí desde ahí.",
      },
    ],
  },

  /* =================================================================
     G10 — GLOSARIO DE IA
     ================================================================= */
  {
    slug: "glosario-de-ia-para-duenos-de-pyme-30-palabras",
    titulo: "Glosario de IA para dueños de PyME: 30 palabras explicadas sin tecnicismos (2026)",
    tituloSeo: "Glosario de IA para PyMEs: 30 palabras explicadas",
    categoria: "Herramientas",
    fecha: "2026-10-02",
    fechaLabel: "2 de octubre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Agente, modelo, token, conector, alucinación, automatización: las palabras que aparecen en cada noticia de IA, explicadas en lenguaje de todos los días y con un ejemplo de una PyME. Un glosario para entender lo que te ofrecen, comparar herramientas y hablar de IA con tu equipo sin perderte.",
    paraQuien: PARA + " Para quien quiere entender las noticias y las propuestas de IA sin hacer un curso.",
    claves: [
      "**Las básicas:** modelo, asistente, instrucción y token. Con esas cuatro se entiende casi cualquier noticia.",
      "**Las de moda:** agente, dot, conector, skill. Todas hablan de una IA que hace cosas, no sólo que responde.",
      "**Las de riesgo:** alucinación, datos de entrenamiento, permisos. Son las que conviene entender antes de subir datos de la empresa.",
      "**La regla para cualquier palabra nueva:** preguntá qué tarea de tu empresa resuelve y cuánto cuesta. Si nadie sabe responder, es marketing.",
    ],
    img: "/images/blog/glosario-de-ia-para-duenos-de-pyme-30-palabras.jpg",
    imgLabel: "/images/blog/glosario-de-ia-para-duenos-de-pyme-30-palabras.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Cada semana aparece una palabra nueva en las noticias de IA. Quien vende herramientas las usa con naturalidad, y quien dirige una PyME se queda con la sensación de que le falta un curso para entender. No hace falta. Estas son las 30 palabras que más vas a escuchar, explicadas como se las explicaríamos a un dueño de empresa en una reunión, con un ejemplo concreto para cada una.",
      },
      {
        tipo: "subtitulo",
        texto: "Las básicas",
      },
      {
        tipo: "lista",
        items: [
          "**Inteligencia artificial (IA).** Programas que hacen tareas que antes sólo hacía una persona: escribir, resumir, entender un mensaje, reconocer una imagen. Ejemplo: leer un pedido por WhatsApp y pasarlo a una planilla.",
          "**IA generativa.** La IA que produce contenido nuevo: textos, imágenes, audios. ChatGPT, Gemini y Claude son IA generativa.",
          "**Modelo.** El «cerebro» que hay detrás de una herramienta. GPT-6.2, Claude Fable 5.2 y Gemini 4 Neon son modelos. Una misma herramienta puede usar varios. Ver [qué modelo usar para cada tarea](/blog/que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026).",
          "**Asistente o chatbot.** La aplicación donde escribís y la IA responde. ChatGPT es un asistente que usa modelos de OpenAI.",
          "**Instrucción (o prompt).** Lo que le escribís a la IA para pedirle algo. Una buena instrucción tiene contexto, tarea, formato y qué hacer si falta información. Ver la [plantilla en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
          "**Token.** La unidad con la que la IA mide el texto: más o menos tres cuartos de una palabra. Importa porque muchos servicios cobran por token. Un presupuesto de una página son unos pocos cientos de tokens.",
          "**Contexto o ventana de contexto.** Cuánto texto puede tener en cuenta la IA a la vez. Gemini 4 Neon tiene un millón de tokens: alcanza para leer varios contratos juntos.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las que hablan de una IA que hace cosas",
      },
      {
        tipo: "lista",
        items: [
          "**Agente.** Una IA que no sólo responde: hace una secuencia de pasos para cumplir un objetivo, como buscar, comparar y armar un informe. Ver [qué es un agente y en qué se diferencia de un chatbot](/blog/que-es-agente-ia-diferencia-chatbot).",
          "**Asistente proactivo.** Un agente que trabaja sin que le escribas: revisa tus cuentas y te avisa. Los dots de ChatGPT, Claude Duet y Grok Bot son de este tipo. Ver la [comparación](/blog/dots-claude-duet-grok-bot-comparados-pymes).",
          "**Dot.** El nombre que OpenAI le dio a sus asistentes proactivos dentro de ChatGPT. Desde diciembre de 2026 están en Plus, Pro y Business.",
          "**IA que usa la computadora.** Una IA que maneja el mouse y el teclado de una computadora para hacer tareas en programas o sitios web. Ver [qué tareas delegarle](/blog/ia-que-usa-la-computadora-que-tareas-delegar).",
          "**Conector.** Lo que permite que una IA lea y use otras aplicaciones: tu correo, tu Drive, tu CRM. Ver [conectores de IA explicados](/blog/conectores-ia-mcp-explicado-para-pymes).",
          "**MCP.** Un estándar para construir conectores que funcionan con distintas IA. Es la parte técnica de los conectores; para una PyME alcanza con saber que existe.",
          "**Skill.** Un paquete de instrucciones y archivos que le enseña a la IA a hacer una tarea de una forma determinada, y que se puede reutilizar. Ver [skills: instrucciones que funcionan en varias herramientas](/blog/skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas).",
          "**Proyecto.** Un espacio dentro de ChatGPT o Claude con documentos e instrucciones fijas para un tema. Ver [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las de automatización",
      },
      {
        tipo: "lista",
        items: [
          "**Automatización.** Que una tarea se haga sola cada vez que pasa algo: llega un correo y se guarda el adjunto en una carpeta. Ver la [guía para automatizar tareas con IA](/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso).",
          "**Flujo.** La secuencia de pasos de una automatización: «cuando pasa esto, hacé esto, después esto».",
          "**Zapier, Make, n8n.** Plataformas para armar automatizaciones conectando aplicaciones, sin programar. Ver [cuál conviene a una PyME](/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme).",
          "**API.** La puerta por la que un programa se conecta con otro. Cuando alguien dice «lo conectamos por API», quiere decir que tu sistema y la IA se van a hablar directamente.",
          "**Bot.** Un programa que responde mensajes de forma automática. Puede tener IA o seguir reglas fijas (botones y opciones).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las de riesgo",
      },
      {
        tipo: "lista",
        items: [
          "**Alucinación.** Cuando la IA inventa un dato y lo dice con total seguridad: un precio, una fecha, una ley que no existe. Por eso todo lo que sale de la empresa se revisa. Ver la [lista de control](/blog/lista-de-control-para-revisar-lo-que-escribe-la-ia).",
          "**Datos de entrenamiento.** La información con la que se «enseña» a un modelo. La pregunta clave para una empresa es si lo que subís se usa para entrenar. Ver [es seguro subir datos a ChatGPT](/blog/es-seguro-subir-datos-empresa-chatgpt).",
          "**Permisos.** Qué cuentas y acciones le habilitás a una IA. Regla: sólo lo que la tarea necesita.",
          "**Aprobación.** El paso en el que una persona confirma antes de que la IA envíe, pague o borre algo. Nunca conviene apagarla.",
          "**Voz clonada.** Una IA que imita la voz de una persona real. Se usa en estafas. Ver [cómo proteger a tu empresa](/blog/estafas-voz-clonada-empresas-protocolo-transferencias).",
          "**Política de uso de IA.** El documento que dice qué se puede y qué no se puede hacer con IA en tu empresa. Entra en [una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Las de gestión",
      },
      {
        tipo: "lista",
        items: [
          "**Adopción.** Que la IA pase de uso suelto de algunas personas a forma de trabajo de la empresa. Es el paso que la mayoría de las PyMEs argentinas todavía no dio.",
          "**Prueba (con fecha de cierre).** Usar la IA en una tarea durante un tiempo definido, midiendo, para decidir si se adopta. Ver [cuándo abandonar una prueba](/blog/cuando-abandonar-una-prueba-de-ia).",
          "**Retorno.** Lo que se gana (tiempo, errores evitados, ventas) frente a lo que cuesta. Ver [cómo medir si la IA le sirve a tu PyME](/blog/como-medir-si-ia-sirve-pyme).",
          "**Hoja de ruta de IA.** El plan de qué se va a probar, en qué orden y cuándo. Ver [cómo armar la de 2027](/blog/hoja-de-ruta-ia-2027-pyme).",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "Cómo usar este glosario",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuando alguien te ofrezca una herramienta o un servicio con palabras que no entendés, hacé dos preguntas: **¿qué tarea concreta de mi empresa resuelve?** y **¿cuánto cuesta por mes, todo incluido?**. Si la respuesta vuelve a las palabras técnicas sin bajar a una tarea, desconfiá. Las propuestas serias se pueden explicar en lenguaje de todos los días. Más preguntas en [diez preguntas para hacerle a quien te ofrezca implementar IA](/blog/diez-preguntas-antes-de-contratar-a-quien-implemente-ia).",
      },
      {
        tipo: "parrafo",
        texto:
          "Y si querés que todo el equipo hable el mismo idioma, compartí este glosario. Tener un vocabulario común es uno de los primeros pasos para pasar [de «cada uno usa una IA distinta» a tener un criterio común](/blog/criterio-comun-de-ia-en-la-empresa).",
      },
      {
        tipo: "subtitulo",
        texto: "Las palabras que no hace falta aprender",
      },
      {
        tipo: "parrafo",
        texto:
          "Cada semana aparecen términos nuevos en las noticias de IA, y la mayoría no cambia nada para una PyME. Si escuchás una palabra que no está en este glosario, hacete una sola pregunta: ¿cambia qué tarea puedo resolver, cuánto pago o qué riesgo corro? Si la respuesta es no, no hace falta entenderla en detalle. Si es sí, pedile a quien te la mencionó que te la explique con un ejemplo de tu empresa. Un buen proveedor puede explicar cualquier término técnico en dos frases y con un caso concreto.",
      },
      {
        tipo: "parrafo",
        texto:
          "Guardá este glosario a mano para las reuniones con proveedores. Cuando aparezca una palabra, buscala acá y preguntá qué significa en tu caso concreto: qué tarea cambia, cuánto cuesta y qué riesgo tiene. Esas tres preguntas ordenan cualquier conversación técnica.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué diferencia hay entre un modelo de IA y un asistente?** El modelo es el «cerebro» que procesa el texto, como GPT-6.2, Claude Fable 5.2 o Gemini 4 Neon. El asistente es la aplicación donde escribís y recibís respuestas, como ChatGPT, Claude o Gemini. Un mismo asistente puede usar distintos modelos según la tarea. Para una PyME, lo que se elige en la práctica es el asistente y el plan.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un agente de IA, en palabras simples?** Es una IA que no se limita a responder una pregunta: hace una secuencia de pasos para cumplir un objetivo. Por ejemplo, buscar los presupuestos sin respuesta, revisar qué se habló con cada cliente y preparar un mensaje de seguimiento para cada uno. Los asistentes proactivos, como los dots de ChatGPT, son agentes que trabajan sin que les escribas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es una alucinación de la IA?** Es cuando la IA inventa un dato y lo presenta con total seguridad: un precio que no existe, una fecha equivocada, una norma inventada o una cita falsa. Pasa porque estos sistemas generan la respuesta más probable, no la verifican. Por eso cualquier dato que vaya a un cliente o a una decisión se verifica en la fuente original antes de usarlo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un token y por qué importa?** Es la unidad con la que la IA mide el texto, más o menos tres cuartos de una palabra. Importa por dos razones: muchos servicios cobran por cantidad de tokens procesados, y cada herramienta tiene un límite de tokens que puede considerar a la vez, la llamada ventana de contexto. Para el uso diario de una PyME con un plan mensual, rara vez hace falta contarlos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es un conector de IA?** Es lo que permite que una herramienta de IA lea y use otras aplicaciones de la empresa, como el correo, Google Drive, el calendario o el CRM. Con un conector, la IA puede trabajar con tus datos reales sin que tengas que copiarlos. La decisión importante es qué conectar: sólo lo que la tarea necesita, con la cuenta de quien hace la tarea.",
      },
    ],
  },
];
