/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 14)
   IA desde el celular y venta en otros idiomas.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic14: Post[] = [
  /* =================================================================
     IA EN EL CELULAR
     ================================================================= */
  {
    slug: "ia-en-el-celular-para-vendedores-tecnicos-y-encargados",
    titulo: "IA en el celular para vendedores, técnicos y encargados que no están en la oficina (2026)",
    tituloSeo: "IA en el celular para equipos de calle y campo",
    categoria: "Equipos",
    fecha: "2026-08-28",
    fechaLabel: "28 de agosto de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Quien trabaja en la calle, en la obra o en el campo puede usar la IA desde el teléfono para dictar informes, buscar en manuales, preparar un presupuesto preliminar o responder a un cliente. Rinde cuando son tres o cuatro tareas concretas, con la información de la empresa a mano y reglas claras sobre qué hay que confirmar antes de prometer.",
    paraQuien: PARA + " Sirve para quien tiene vendedores, técnicos, instaladores, capataces o repartidores que resuelven lejos del escritorio.",
    claves: [
      "**Usar la voz:** dictar es más rápido que escribir con las manos ocupadas.",
      "**Pocas tareas:** informe de visita, consulta al manual, respuesta al cliente, lista de materiales.",
      "**Cuentas de la empresa,** no el usuario personal de cada uno.",
      "**Límite claro:** precios, plazos y garantías se confirman antes de prometer.",
    ],
    img: "/images/blog/ia-en-el-celular-para-vendedores-tecnicos-y-encargados.jpg",
    imgLabel: "/images/blog/ia-en-el-celular-para-vendedores-tecnicos-y-encargados.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "La gente que no está en la oficina puede usar la IA desde el celular para las tareas que hoy se acumulan para la noche: anotar lo que vio, armar el informe, buscar un dato técnico o redactar un mensaje. Se le habla, se revisa lo que escribió y se envía. El resultado es menos trabajo atrasado y menos datos perdidos.",
      },
      {
        tipo: "parrafo",
        texto:
          "Casi todo lo que se escribe sobre inteligencia artificial piensa en alguien sentado frente a una computadora. Pero en muchas PyMEs el trabajo que genera la plata pasa afuera: la visita al cliente, la instalación, la reparación, el recorrido del lote. Ahí la información nace y muchas veces ahí se queda, en la cabeza de quien fue.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué tareas conviene resolver desde el teléfono?",
      },
      {
        tipo: "tabla",
        titulo: "Tareas según el puesto",
        columnas: ["Puesto", "Qué dicta o consulta", "Qué recibe"],
        filas: [
          ["Vendedor", "Lo que habló con el cliente al salir de la visita", "Un resumen, los pendientes y un mensaje de seguimiento"],
          ["Técnico", "Falla, equipo y lo que probó", "Un informe de servicio ordenado"],
          ["Instalador", "Medidas y condiciones del lugar", "Una lista preliminar de materiales"],
          ["Capataz o encargado", "Avance del día y problemas", "Un parte diario para la oficina"],
          ["Repartidor", "Novedad en una entrega", "Un aviso claro para administración"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "No hace falta empezar con todas. Elegí la que hoy se hace tarde o no se hace. En un equipo técnico suele ser el informe; en ventas, el seguimiento después de la visita.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo se usa sin escribir con el dedo?",
      },
      {
        tipo: "parrafo",
        texto:
          "Con el dictado del teclado o con la función de voz del asistente. La persona cuenta lo que pasó como se lo contaría a un compañero, y la IA lo ordena. Conviene tener guardado un pedido fijo para pegar antes:",
      },
      {
        tipo: "cita",
        texto:
          "«Voy a contarte una visita técnica. Armá un informe con: cliente, equipo, problema, lo que se hizo, repuestos usados, qué quedó pendiente y próxima fecha. Si falta alguno de esos datos, preguntámelo antes de redactar».",
      },
      {
        tipo: "parrafo",
        texto:
          "La última frase evita el informe incompleto: el asistente pide el dato mientras el técnico todavía está frente al equipo y puede mirarlo. También permite sumar fotos para describir una etiqueta, un tablero o una pieza, y que lea el modelo sin transcribirlo a mano.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo tener los manuales y precios a mano?",
      },
      {
        tipo: "parrafo",
        texto:
          "Un asistente general no conoce tus productos. Si le preguntan por un código de error sin darle el manual, puede responder algo verosímil y equivocado. La solución es cargar los manuales, fichas técnicas y procedimientos en un espacio compartido que la herramienta use como fuente, y pedir que cite de qué documento sacó la respuesta. Lo explicamos en [Claude y ChatGPT con los documentos de tu empresa](/blog/claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos).",
      },
      {
        tipo: "parrafo",
        texto:
          "Alguien tiene que cuidar ese material: sacar las versiones viejas y sumar lo nuevo. Un manual desactualizado en el bolsillo de diez personas multiplica el error. Y cada vez que un técnico resuelve una falla rara, que quede anotada: es el conocimiento que hoy se va con él.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué reglas poner antes de repartir el acceso?",
      },
      {
        tipo: "lista",
        items: [
          "**Cuenta de la empresa,** para que la información quede si la persona se va.",
          "**No prometer** precios, plazos, garantías ni compatibilidades sin verificar.",
          "**Nada de datos sensibles** del cliente que no hagan falta para la tarea.",
          "**Lo técnico con riesgo,** como electricidad, presión, altura o agroquímicos, se confirma en la ficha oficial y con quien tiene la responsabilidad profesional.",
          "**Siempre leer antes de enviar.** El dictado confunde números y nombres.",
          "**Seguridad primero:** no se usa manejando ni operando una máquina.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Y si no hay señal?",
      },
      {
        tipo: "parrafo",
        texto:
          "En el campo, en un sótano o en una planta es común. La mayoría de los asistentes necesitan conexión, así que conviene prever el camino: tomar notas o grabar un audio en el momento y procesarlo cuando vuelva la señal, y llevar descargados en el teléfono los manuales que más se consultan.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo lograr que el equipo lo use?",
      },
      {
        tipo: "parrafo",
        texto:
          "La gente de calle adopta lo que le ahorra trabajo, no lo que le agrega un formulario. Mostralo con su propia tarea, en su teléfono, en quince minutos. Arrancá con dos o tres personas que quieran probar, escuchá qué les molesta y ajustá el pedido. Si usar la IA les lleva más que el método anterior, van a dejarla, y con razón.",
      },
      {
        tipo: "parrafo",
        texto:
          "También ayuda que vean para qué sirve lo que cargan: si el informe del lunes termina en un presupuesto enviado el martes, el sentido es evidente. Si aparece resistencia, revisá [por qué un equipo no quiere usar IA](/blog/empleados-no-quieren-usar-ia-por-que-y-que-hacer).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué medir?",
      },
      {
        tipo: "parrafo",
        texto:
          "Cuántas horas pasan entre la visita y el informe o presupuesto, cuántas visitas quedan sin registrar y cuántas veces hay que llamar al técnico para preguntarle qué hizo. Son números fáciles de anotar durante dos semanas antes de empezar, y muestran enseguida si el cambio mejoró el servicio.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: de la visita al presupuesto"
      },
      {
        tipo: "parrafo",
        texto: "Imaginá un instalador que visita tres obras en un día. Hoy anota medidas en un papel, saca fotos y a la noche, o el fin de semana, intenta reconstruir cada visita para pasar presupuesto. Algunas medidas no se entienden y toca volver a llamar al cliente."
      },
      {
        tipo: "parrafo",
        texto: "Con la tarea resuelta en el teléfono, al salir de cada obra dicta lo que vio: ambientes, medidas, estado de las instalaciones y lo que pidió el cliente. La IA ordena y pregunta lo que falta mientras todavía está en la puerta. A la oficina llega una ficha por obra con sus fotos, y quien arma presupuestos puede empezar el mismo día, con la lista de precios vigente."
      },
      {
        tipo: "parrafo",
        texto: "La lista de materiales que proponga el asistente es un borrador. La revisa el instalador, que conoce el oficio, y los precios salen de la lista de la empresa. Así el tiempo se ahorra en escribir y en ir y volver, no en controlar."
      },
      {
        tipo: "subtitulo",
        texto: "Una instrucción por puesto, guardada y compartida"
      },
      {
        tipo: "parrafo",
        texto: "El resultado mejora mucho cuando cada puesto tiene su propio pedido guardado, probado y corregido. El del vendedor pregunta por objeciones y próximos pasos; el del técnico, por repuestos y pruebas realizadas; el del encargado, por avance, faltantes y problemas de seguridad. Guardalos en un lugar que todos puedan abrir desde el teléfono y asigná a alguien que los actualice cuando el equipo avise que falta un dato."
      },
      {
        tipo: "parrafo",
        texto: "Con el tiempo, esos registros muestran cosas que antes no se veían: qué fallas se repiten, qué preguntan más los clientes en la visita, en qué obras se traban los plazos. Para aprovecharlo hace falta que los informes tengan siempre los mismos campos, así se pueden juntar en una planilla y revisar una vez por mes."
      },
      {
        tipo: "subtitulo",
        texto: "Por dónde arrancar la primera semana"
      },
      {
        tipo: "lista",
        items: [
          "**Lunes:** elegí una tarea y dos personas dispuestas a probar.",
          "**Martes:** armá el pedido fijo con ellas, usando una visita real.",
          "**Miércoles a viernes:** que lo usen y anoten qué salió mal o qué faltó.",
          "**Viernes:** ajustá el pedido y decidí si siguen una semana más."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta una aplicación especial?** No para empezar. Las aplicaciones de los asistentes más conocidos funcionan en el teléfono y permiten dictar, adjuntar fotos y consultar documentos, según el plan. Una aplicación a medida tiene sentido más adelante, cuando el proceso está probado y los datos tienen que entrar directo a un sistema de gestión o de órdenes de trabajo.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué plan conviene para un equipo en la calle?** Uno de empresa, que permita administrar usuarios, quitar el acceso cuando alguien se va y conocer cómo se tratan los datos. Antes de pagar, probá la tarea con pocas personas y revisá qué incluyen las herramientas que la empresa ya contrata, porque puede que parte de lo necesario ya esté disponible.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puede un técnico confiar en lo que responde sobre una falla?** Como orientación, sí, sobre todo si responde a partir del manual cargado y cita dónde lo dice. Como verdad final, no. Las maniobras con riesgo para personas o equipos se confirman en la documentación del fabricante y con quien tenga la responsabilidad técnica. Ante una duda, se consulta antes de actuar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo hago si mi gente no se lleva bien con la tecnología?** Empezando por algo que ya hacen: mandar audios. Dictar al asistente es muy parecido. Preparales el pedido fijo para que sólo tengan que pegarlo y hablar, acompañalos las primeras veces y designá a un compañero para consultas. En pocas semanas suele quedar claro quién necesita más ayuda. Escuchá además qué les complica antes de sumar tareas.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué pasa con la información si el empleado usa su propio teléfono?** Conviene que trabaje con una cuenta de la empresa dentro de su teléfono, que se pueda dar de baja. Si usa su usuario personal, las conversaciones, datos de clientes y manuales quedan fuera del control de la empresa. Dejalo escrito en las reglas de uso y revisalo cuando alguien se vaya.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve en el campo o en obras sin buena señal?** Sirve para después más que para el momento. Se puede grabar un audio o anotar en el teléfono y ordenar todo cuando haya conexión. Lo que se necesita consultar en el lugar, como manuales o listas, conviene tenerlo descargado, porque la mayoría de los asistentes dependen de internet. Probalo en el lugar antes de confiar.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Ley 25.326 de Protección de los Datos Personales (InfoLeg)",
            url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm",
          },
        ],
      },
    ],
  },

  /* =================================================================
     VENDER EN OTRO IDIOMA
     ================================================================= */
  {
    slug: "vender-a-otro-pais-con-ia-correos-y-catalogos-en-otro-idioma",
    titulo: "Venderle a otro país: cómo preparar correos, catálogos y cotizaciones en otro idioma con IA (2026)",
    tituloSeo: "Exportar con IA: correos y catálogos traducidos",
    categoria: "Ventas",
    fecha: "2026-08-27",
    fechaLabel: "27 de agosto de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA permite escribir correos, traducir catálogos y preparar cotizaciones en inglés, portugués u otros idiomas con buena calidad y en poco tiempo. Lo que no hace es saber de condiciones de venta internacional, normas del país de destino o costumbres comerciales sin que alguien lo verifique. Las medidas, los precios y lo contractual se revisan siempre.",
    paraQuien: PARA + " Sirve para empresas que reciben consultas del exterior o quieren empezar a ofrecer sus productos afuera.",
    claves: [
      "**Primero el glosario:** cómo se llama cada producto y término técnico en el idioma de destino.",
      "**Traducir no es adaptar:** unidades, monedas, fechas y forma de saludar cambian.",
      "**Revisión humana obligatoria** en precios, condiciones, etiquetas y contratos.",
      "**Empezar chico:** un idioma, un mercado y los diez productos principales.",
    ],
    img: "/images/blog/vender-a-otro-pais-con-ia-correos-y-catalogos-en-otro-idioma.jpg",
    imgLabel: "/images/blog/vender-a-otro-pais-con-ia-correos-y-catalogos-en-otro-idioma.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Con IA podés responder una consulta del exterior el mismo día, en el idioma del comprador, y tener tu catálogo traducido en una tarde. Para que sirva hay que definir los términos del rubro, adaptar unidades y condiciones y hacer revisar lo que compromete a la empresa. El idioma deja de ser la traba principal; el resto del trabajo de exportar sigue estando.",
      },
      {
        tipo: "parrafo",
        texto:
          "Muchas PyMEs dejan pasar consultas porque nadie se siente cómodo escribiendo en inglés o en portugués. El correo queda para cuando haya tiempo, se contesta una semana después con dos líneas y el comprador ya está hablando con otro.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué se puede preparar con IA?",
      },
      {
        tipo: "lista",
        items: [
          "**Respuestas a consultas,** en el idioma del cliente y con el tono adecuado.",
          "**Catálogo y fichas de producto,** traducidos y con unidades convertidas.",
          "**Cotizaciones,** con la misma estructura en todos los idiomas.",
          "**Preguntas para el comprador:** uso, cantidad, destino y plazo.",
          "**Resumen en castellano** de lo que te escriben, para decidir rápido.",
          "**Preparación de una videollamada:** vocabulario, objeciones probables y respuestas.",
        ],
      },
      {
        tipo: "subtitulo",
        texto: "¿Por qué conviene armar un glosario?",
      },
      {
        tipo: "parrafo",
        texto:
          "Porque la traducción general falla justo en las palabras de tu rubro. Una pieza, un corte de carne, una herramienta agrícola o un tipo de tela pueden llamarse distinto según el país. Armá una tabla con los treinta términos que más usás y confirmalos mirando catálogos de empresas de ese mercado o preguntándole a un cliente.",
      },
      {
        tipo: "tabla",
        titulo: "Qué tiene que tener el glosario",
        columnas: ["Columna", "Ejemplo de uso"],
        filas: [
          ["Término en castellano", "Como lo dice tu equipo"],
          ["Término en el otro idioma", "El que usa el comprador de ese país"],
          ["Descripción corta", "Para que no haya dudas de qué es"],
          ["Qué no usar", "Traducciones literales que confunden"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Después pasale el glosario a la IA junto con cada pedido, o guardalo en un proyecto de la herramienta, para que todos los textos usen las mismas palabras.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cambia además del idioma?",
      },
      {
        tipo: "lista",
        items: [
          "**Unidades:** milímetros o pulgadas, kilos o libras.",
          "**Moneda:** aclarar cuál es y hasta cuándo vale el precio.",
          "**Fechas:** escribir el mes con letras evita confundir día y mes.",
          "**Condiciones de entrega:** los términos internacionales definen quién paga flete y seguro y quién asume el riesgo.",
          "**Normas y etiquetado:** cada país puede exigir certificaciones o leyendas.",
          "**Trato:** el nivel de formalidad esperado no es igual en todos lados.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La IA puede explicarte estos temas y ayudarte a preparar preguntas, pero las condiciones de venta, los requisitos de ingreso y la operatoria aduanera conviene confirmarlos con tu despachante, la cámara de tu sector o el organismo de promoción de exportaciones de tu provincia.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo pedir una buena traducción?",
      },
      {
        tipo: "cita",
        texto:
          "«Traducí esta ficha al portugués de Brasil para un comprador mayorista. Usá el glosario adjunto. No cambies medidas ni códigos. No conviertas nada sin avisarme. Señalá las frases que en Brasil sonarían raras y proponé otra forma».",
      },
      {
        tipo: "parrafo",
        texto:
          "Aclará siempre el país, no sólo el idioma. Para controlar el resultado, pedile en una conversación nueva que traduzca el texto de vuelta al castellano: si algo cambió de sentido, aparece. Para lo importante, que lo lea una persona que domine el idioma.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué nunca se manda sin revisar?",
      },
      {
        tipo: "parrafo",
        texto:
          "Precios, cantidades, plazos, condiciones de pago, garantías, especificaciones técnicas, etiquetas con indicaciones de seguridad y cualquier contrato. Un número corrido o una negación perdida en una traducción puede convertirse en un compromiso que no querías asumir. En [por qué la IA inventa datos](/blog/la-ia-inventa-datos-como-evitar-errores-en-tu-empresa) está cómo repartir los controles.",
      },
      {
        tipo: "parrafo",
        texto:
          "Desconfiá además de pedidos que llegan en un inglés impecable y apurado, con compras grandes y formas de pago raras. Verificá quién es el comprador antes de enviar mercadería o datos bancarios, y repasá las [estafas más comunes con suplantación](/blog/estafas-voz-clonada-empresas-protocolo-transferencias).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo empezar?",
      },
      {
        tipo: "parrafo",
        texto:
          "**1.** Elegí un mercado, idealmente uno desde donde ya te hayan consultado. **2.** Armá el glosario. **3.** Traducí las diez fichas principales y hacelas revisar. **4.** Prepará un modelo de respuesta y uno de cotización. **5.** Definí quién contesta y en cuánto tiempo. **6.** A los tres meses, contá consultas recibidas, respondidas y cotizadas, y decidí si ampliar. Para ordenar el catálogo antes, sirve la guía de [fichas de producto en tiendas online](/blog/ejemplo-tienda-online-fichas-de-producto-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: la consulta que llega en portugués"
      },
      {
        tipo: "parrafo",
        texto: "Supongamos que a una fábrica de accesorios le escribe un distribuidor de Brasil: pregunta precio por cantidad, medidas disponibles y plazo. Antes, el correo quedaba una semana esperando a alguien que se animara. Con el método, quien atiende pide a la IA un resumen en castellano, identifica qué datos faltan del lado del comprador y prepara la respuesta."
      },
      {
        tipo: "parrafo",
        texto: "La primera respuesta no tiene que resolver todo. Alcanza con agradecer, confirmar que hay interés, contestar lo que ya se sabe, como las medidas, y preguntar lo que hace falta para cotizar: cantidad, destino y uso. El precio y las condiciones van después, revisados por quien conoce los costos de exportar. Responder el mismo día con información correcta pesa más que mandar una cotización apurada."
      },
      {
        tipo: "subtitulo",
        texto: "Qué ordenar en la empresa antes de ofrecer afuera"
      },
      {
        tipo: "parrafo",
        texto: "La traducción es rápida; lo que suele faltar es la información de origen. Antes de pedir el catálogo en otro idioma, revisá que cada producto tenga:"
      },
      {
        tipo: "lista",
        items: [
          "**Un código y un nombre únicos.**",
          "**Medidas, peso y material** confirmados.",
          "**Unidad de venta y cantidad mínima.**",
          "**Medidas y peso del bulto,** que hacen falta para calcular el flete.",
          "**Fotos propias** y actuales.",
          "**Capacidad de producción:** cuánto podés entregar y en cuánto tiempo sin descuidar el mercado local."
        ]
      },
      {
        tipo: "parrafo",
        texto: "Ese último punto es el que más conviene pensar con calma. Un pedido grande del exterior que no se puede cumplir daña la reputación más que no haber respondido. La IA puede ayudarte a armar el cuadro de producción comprometida y disponible con tus datos, pero el compromiso lo asume la empresa."
      },
      {
        tipo: "subtitulo",
        texto: "Cómo seguir una consulta sin perderla"
      },
      {
        tipo: "parrafo",
        texto: "Anotá cada consulta del exterior en una planilla con país, producto, fecha, estado y próximo paso. Las ventas a otro país suelen tardar más que las locales y se enfrían entre un correo y otro. Con la lista a la vista, una vez por semana revisás a quién le debés respuesta y a quién conviene volver a escribir, y la IA te prepara ese mensaje de seguimiento en su idioma, retomando lo último que se habló."
      },
      {
        tipo: "subtitulo",
        texto:
          "Cómo cotizar sin comprometerte de más",
      },
      {
        tipo: "parrafo",
        texto:
          "Una cotización para otro país tiene que ser más explícita que una local, porque el comprador no conoce tus costumbres. Pedile a la IA que arme un modelo con estos datos: producto y código, cantidad, precio por unidad y total, moneda, qué incluye y qué no, lugar de entrega, plazo contado desde el pago o la confirmación, forma de pago y fecha hasta la que vale la oferta. Los números los completás vos desde tu planilla de costos, y quien conoce la operatoria revisa las condiciones antes de enviar.",
      },
      {
        tipo: "parrafo",
        texto:
          "Evitá frases amables que suenan a promesa, como asegurar una fecha de llegada que depende de la aduana o del transporte. Pedile a la IA que marque en tu texto todo lo que podría leerse como un compromiso, y decidí caso por caso si lo querés asumir.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La traducción de la IA alcanza para vender afuera?** Para correos y consultas iniciales suele ser suficiente si se revisa. Para catálogos, etiquetas, manuales de seguridad y contratos conviene que una persona que domine el idioma y el rubro haga la revisión final. El costo de revisar es mucho menor que el de traducir desde cero o el de un error impreso.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo hacer videollamadas si no hablo el idioma?** Algunas plataformas ofrecen subtítulos traducidos según el plan, y sirven como apoyo. Para una negociación importante conviene contar con alguien que hable el idioma. Antes de la reunión, la IA ayuda a preparar el vocabulario y las respuestas, y después conviene enviar por escrito lo acordado para confirmarlo. Así los dos quedan con la misma versión.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA me puede decir qué necesito para exportar mi producto?** Puede darte un panorama y una lista de preguntas, pero los requisitos cambian según el producto y el país, y puede dar datos viejos o inventados. Confirmalos en las fuentes oficiales, con un despachante de aduana o con la entidad de comercio exterior de tu zona antes de comprometer un envío.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Conviene traducir todo el catálogo de una vez?** Es mejor empezar por los productos con más posibilidades afuera, revisar bien esas fichas y aprender con las primeras consultas qué datos pide el comprador. Con eso se ajusta el formato y recién después se amplía. Traducir cientos de artículos sin revisión multiplica los errores y cuesta corregirlos. Un buen comienzo son diez productos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cómo mantengo las traducciones actualizadas?** Con una sola ficha original en castellano de la que salen las demás. Cuando cambia una medida, un material o un precio, se corrige primero el original y después se actualizan las versiones. Conviene anotar la fecha de cada una, para no mandar a un comprador un catálogo que ya no corresponde.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para países que hablan castellano?** Sí. Cambian palabras del rubro, monedas, formas de pago, normas y trato comercial. Pedirle a la IA que adapte el texto a un país concreto evita confusiones, siempre revisando el resultado. Y conviene preguntar al propio comprador cómo llama a cada producto: suele ser la fuente más confiable. Anotá esas palabras en el glosario.",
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
