/* BLOG — artículo diario del 30 de diciembre de 2026
   rubro: transporte y logística · área: operación y administración · formato: guía por rubro */
import type { Post } from "./blog";

/* Frase del recuadro de INTEGRA a mitad del artículo. */
export const puente =
  "Ordenar los remitos es un buen comienzo; el salto está en que pedido, entrega y cobro funcionen como un solo proceso.";

const articulos: Post[] = [
  {
    slug: "ia-en-pymes-de-transporte-y-logistica-remitos-y-entregas",
    titulo: "IA en PyMEs de transporte y logística: pedidos, remitos firmados y reclamos sin perseguir a nadie",
    tituloSeo: "IA en transporte y logística PyME",
    categoria: "Método",
    fecha: "2026-12-30",
    fechaLabel: "30 de diciembre de 2026",
    lectura: "9 min de lectura",
    resumen:
      "En las PyMEs de transporte y logística, los pedidos de viajes, los cambios de horario y los remitos firmados suelen quedar repartidos entre chats, correos y la cabina. La IA puede ordenar cada pedido, leer los comprobantes de entrega y armar la lista de lo que falta para facturar, con una persona que confirma antes de prometer, cobrar o responder un reclamo.",
    paraQuien: "dueños, gerentes y responsables de tráfico o administración de PyMEs argentinas de 5 a 50 personas que reparten o transportan mercadería. Sirve si la facturación espera porque los remitos llegan tarde o incompletos.",
    claves: [
      "**Un número por viaje,** desde el pedido hasta la factura.",
      "**Pedido completo antes de asignar:** origen, destino, carga, fecha y contacto.",
      "**Comprobante revisado el mismo día:** firma, aclaración, fecha y observaciones.",
      "**Decisión humana** en precios, promesas de horario y reclamos.",
    ],
    img: "/images/blog/ia-en-pymes-de-transporte-y-logistica-remitos-y-entregas.jpg",
    imgLabel: "/images/blog/ia-en-pymes-de-transporte-y-logistica-remitos-y-entregas.jpg",
    cuerpo: [
      { tipo: "parrafo", texto: "En una PyME de transporte o logística, la IA rinde primero en el papeleo que rodea a cada viaje: convertir el pedido que entra por mensaje o correo en una ficha completa, leer la foto del remito firmado y avisar qué entregas todavía no se pueden facturar. No maneja el camión ni decide el recorrido por su cuenta. Su trabajo es que tráfico, depósito y administración miren la misma información." },
      { tipo: "subtitulo", texto: "¿Dónde se pierde el tiempo en el reparto?" },
      { tipo: "parrafo", texto: "El pedido llega por el canal que le resulta cómodo al cliente: un audio, un correo con una planilla adjunta, una llamada. Quien coordina el tráfico lo anota donde puede. Durante el día aparecen cambios de horario, una dirección mal pasada o un portón cerrado, y cada novedad se resuelve por teléfono sin quedar registrada." },
      { tipo: "parrafo", texto: "El problema se ve al final. El remito firmado vuelve en la cabina, a veces varios días después, arrugado o sin aclaración. Administración no factura hasta tenerlo, y cuando el cliente reclama un faltante hay que reconstruir el viaje preguntando a tres personas. Ninguna de esas demoras es grave por separado; sumadas, atrasan el cobro y desgastan la relación con quien compra." },
      { tipo: "subtitulo", texto: "¿Qué tiene que tener un pedido antes de asignarlo?" },
      { tipo: "parrafo", texto: "Antes de pensar en herramientas conviene acordar qué datos necesita un viaje para salir bien. Esa lista es la que la IA va a completar y, sobre todo, la que va a usar para preguntar lo que falta." },
      { tipo: "tabla", titulo: "Ficha mínima de un viaje", columnas: ["Dato", "Si falta"], filas: [["Cliente y contacto que recibe", "No hay a quién llamar en la puerta"], ["Dirección de retiro y de entrega", "Se pierde el viaje o se demora"], ["Carga: bultos, peso y cuidados", "Sale un vehículo que no sirve"], ["Fecha y franja horaria", "Se promete algo que no se puede cumplir"], ["Condiciones acordadas", "Se discute el precio después"], ["Documentos que van y vuelven", "Administración se entera tarde"]] },
      { tipo: "parrafo", texto: "Cada ficha lleva un número propio. Ese número acompaña al viaje en el mensaje al chofer, en el comprobante y en la factura. Sin esa referencia, la herramienta puede leer muy bien cada documento y aun así no saber a qué entrega corresponde." },
      { tipo: "subtitulo", texto: "¿Cómo se convierte un mensaje en una ficha?" },
      { tipo: "parrafo", texto: "Los asistentes actuales pueden leer un texto pegado, una planilla o la transcripción de un audio y devolver los datos en columnas fijas. La instrucción tiene que ser estricta, porque el riesgo principal es que complete por su cuenta lo que el cliente no dijo." },
      { tipo: "cita", texto: "«Armá la ficha de viaje con este pedido. Usá sólo lo que está escrito. Si falta dirección, carga, fecha o contacto, dejá el campo vacío y redactá una sola pregunta para el cliente que junte todo lo que falta. No calcules precios ni confirmes horarios»." },
      { tipo: "parrafo", texto: "Quien coordina revisa la ficha, corrige y recién ahí asigna vehículo y chofer. La asignación sigue dependiendo de cosas que casi nunca están escritas: qué unidad está en el taller, qué chofer conoce la zona, qué cliente hace esperar. Para los audios que entran por teléfono, sirve el circuito de [audios a pedidos y tareas](/blog/audios-de-whatsapp-a-pedidos-y-tareas-con-ia)." },
      { tipo: "subtitulo", texto: "¿Puede la IA armar la hoja de ruta?" },
      { tipo: "parrafo", texto: "Puede ordenar las entregas del día por zona y franja horaria, detectar dos viajes que coinciden en el mismo barrio o marcar una combinación de horarios imposible. Eso ahorra un primer armado. No conviene tomarlo como recorrido definitivo: un asistente de texto no conoce el tránsito del momento, las restricciones para camiones ni los tiempos reales de descarga de cada cliente." },
      { tipo: "parrafo", texto: "Si el volumen de entregas justifica optimizar recorridos, existen programas específicos de ruteo que calculan distancias sobre mapas. La forma sensata de elegir es probarlos con una semana real de pedidos propios y comparar contra lo que armó tráfico. Mientras tanto, un borrador ordenado que una persona con experiencia ajusta en minutos ya es una mejora." },
      { tipo: "subtitulo", texto: "¿Cómo se controla el remito firmado?" },
      { tipo: "parrafo", texto: "Acá suele estar la ganancia más visible. El chofer saca una foto del comprobante en el momento de la entrega y la manda con el número de viaje. La IA lee la imagen y devuelve si hay firma, aclaración, fecha, cantidad recibida y observaciones escritas a mano. Lo que esté completo pasa a administración; lo dudoso queda en una lista para resolver mientras el vehículo todavía está cerca." },
      { tipo: "tabla", titulo: "Estados de un comprobante de entrega", columnas: ["Estado", "Qué significa", "Quién sigue"], filas: [["Sin foto", "Se entregó o no, pero no hay respaldo", "Tráfico"], ["Ilegible", "La imagen no permite leer los datos", "Chofer"], ["Con observaciones", "Hay faltante, daño o rechazo anotado", "Atención al cliente"], ["Completo", "Coincide con el pedido y está firmado", "Administración"], ["Facturado", "Ya salió la factura", "Cobranzas"]] },
      { tipo: "parrafo", texto: "La lectura de imágenes falla, sobre todo con fotos borrosas, torcidas o muy chicas y con letra manuscrita apurada. La propia [documentación de Claude sobre imágenes](https://platform.claude.com/docs/en/build-with-claude/vision) advierte que puede equivocarse o inventar ante imágenes de baja calidad, y pide revisión en tareas sensibles. Por eso las cantidades, las observaciones y cualquier diferencia las confirma una persona, y el papel original se conserva como lo indique el asesor contable o legal de la empresa." },
      { tipo: "parrafo", texto: "Pedirle al chofer una foto de frente, con buena luz y el papel completo resuelve buena parte de los errores. Conviene que la revisión automática responda en el momento, para que repetir la foto lleve segundos y no una vuelta al domicilio. El mismo criterio vale para [pasar remitos y facturas a una planilla](/blog/pasar-facturas-remitos-y-pedidos-a-planilla-con-ia)." },
      { tipo: "subtitulo", texto: "¿Cómo se avisa al cliente sin estar llamando?" },
      { tipo: "parrafo", texto: "Con los estados cargados, la IA puede redactar los avisos habituales: pedido recibido, unidad asignada, demora, entrega realizada. Los mensajes rutinarios salen de datos confirmados. Una demora, en cambio, merece que alguien mire antes de prometer una nueva hora." },
      { tipo: "parrafo", texto: "Si la respuesta automática va por WhatsApp, la [política de la plataforma para empresas](https://whatsappbusiness.com/es-la/policy/) permite automatizar dentro de la ventana de 24 horas y exige ofrecer un paso claro y directo a una persona. Además de cumplir, es lo que espera un cliente con un camión parado en la puerta. La [guía de atención al cliente con IA](/blog/atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes) ayuda a decidir qué contestar solo y qué derivar." },
      { tipo: "subtitulo", texto: "¿Qué pasa con los reclamos?" },
      { tipo: "parrafo", texto: "Ante un faltante o un daño, la herramienta puede juntar en un solo lugar la ficha del viaje, el comprobante, las observaciones y los mensajes de ese número, y preparar un resumen ordenado por hora. Quien atiende deja de buscar y empieza por los hechos. La respuesta, el reconocimiento de responsabilidad y cualquier compensación los decide una persona con autoridad, porque pueden tener efectos sobre el seguro y el contrato." },
      { tipo: "parrafo", texto: "Con los reclamos registrados siempre igual, a los pocos meses aparecen patrones: un cliente cuya descarga se demora, una zona con más rechazos, un tipo de carga que llega dañada. Ese listado sirve para renegociar condiciones o cambiar la forma de preparar los bultos, que es donde el ahorro se sostiene." },
      { tipo: "subtitulo", texto: "¿Qué datos hay que cuidar?" },
      { tipo: "parrafo", texto: "Los comprobantes y los chats traen nombres, documentos, firmas, teléfonos y domicilios. En Argentina, la [Ley 25.326 de protección de datos personales](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) pide que los datos sean adecuados y no excesivos para su finalidad, y que quien los trata adopte medidas para protegerlos. Usá cuentas de la empresa, pedí sólo lo necesario para probar la entrega y definí quién puede ver las fotos y por cuánto tiempo se guardan." },
      { tipo: "parrafo", texto: "La ubicación de los choferes merece una conversación aparte. Si la empresa usa seguimiento satelital, tiene que estar explicado para qué se usa, en qué horario y quién accede. Sumar IA sobre esos datos sin haberlo hablado genera desconfianza y complica todo lo demás." },
      { tipo: "subtitulo", texto: "¿Qué indicadores conviene mirar?" },
      { tipo: "tabla", titulo: "Señales de que el circuito mejora", columnas: ["Indicador", "Cómo se mide"], filas: [["Demora de facturación", "Días entre la entrega y la factura"], ["Comprobantes pendientes", "Cantidad al cierre de cada día"], ["Pedidos incompletos", "Cuántos hubo que volver a preguntar"], ["Reclamos", "Cantidad por mes y tiempo hasta responder"], ["Viajes repetidos", "Entregas que hubo que volver a hacer"]] },
      { tipo: "parrafo", texto: "Anotá esos números durante dos semanas antes de cambiar nada. Sin ese punto de partida, al mes sólo vas a tener impresiones. La demora entre entrega y factura suele ser la más fácil de medir y la que más le interesa a la dirección, porque se traduce directamente en plata que tarda en entrar." },
      { tipo: "subtitulo", texto: "¿Cómo arrancar en cuatro semanas?" },
      { tipo: "lista", items: ["**Semana 1:** elegir un cliente o un recorrido frecuente, acordar la ficha y medir el punto de partida.", "**Semana 2:** armar fichas a partir de los pedidos reales y revisarlas todas.", "**Semana 3:** sumar las fotos de comprobantes con un solo chofer o dos.", "**Semana 4:** comparar números, corregir la instrucción y decidir si se amplía."] },
      { tipo: "parrafo", texto: "Alcanza para empezar con una planilla compartida, un asistente de IA y el teléfono que el chofer ya usa. Conectar sistemas y automatizar envíos viene después, cuando los campos dejaron de cambiar. Nombrá un responsable del circuito: alguien que mire la lista de pendientes todos los días y pueda pedir lo que falta. Sin esa persona, la planilla se llena una semana y después nadie confía en ella." },
      { tipo: "subtitulo", texto: "Preguntas frecuentes" },
      { tipo: "parrafo", texto: "**¿Hace falta un sistema de gestión de transporte para usar IA?** No para empezar. Una planilla con un número por viaje y estados claros permite ordenar pedidos y comprobantes con un asistente de uso general. Si ya tenés un sistema, preguntale al proveedor qué permite importar y exportar, para no cargar dos veces. Un programa nuevo conviene evaluarlo cuando el circuito está definido y el volumen supera lo que una persona puede revisar." },
      { tipo: "parrafo", texto: "**¿La foto del remito reemplaza al papel firmado?** No lo des por hecho. La foto sirve para controlar el mismo día que la entrega está respaldada y para adelantar la facturación interna, pero el valor del original y el plazo de conservación dependen de lo que acordaste con cada cliente y de las normas que te apliquen. Consultalo con tu contador o tu abogado antes de cambiar el circuito de papeles." },
      { tipo: "parrafo", texto: "**¿Qué pasa si el chofer no quiere cargar fotos?** Preguntale qué le complica. Suele ser la señal, el apuro en la descarga o la sensación de que lo están controlando. Acortá el pedido a una foto y el número de viaje, permití que la envíe cuando recupere conexión y mostrale que así dejan de llamarlo para preguntar por papeles. Si le suma trabajo sin devolverle nada, la va a abandonar." },
      { tipo: "parrafo", texto: "**¿La IA puede cotizar un viaje?** Puede preparar un borrador si la empresa tiene una tabla de tarifas vigente y reglas escritas sobre recargos, esperas y ayudantes. El importe lo confirma quien conoce los costos y al cliente, porque un dato mal interpretado se convierte en un precio que después hay que sostener. Sin tabla actualizada, pedile que liste los datos que faltan para cotizar, no el precio." },
      { tipo: "parrafo", texto: "**¿Sirve para una empresa con tres o cuatro vehículos?** Sirve cuando el dueño coordina los viajes desde la cabeza y el teléfono, porque el circuito escrito le permite delegar sin perder el control. No hace falta automatizar nada al principio: la ficha, la foto del comprobante y la lista diaria de pendientes ya muestran qué está entregado, qué falta facturar y quién tiene que responder." },
      { tipo: "fuentes", items: [
          { label: "Claude: documentación sobre lectura de imágenes y sus limitaciones", url: "https://platform.claude.com/docs/en/build-with-claude/vision" },
          { label: "WhatsApp Business: política de mensajes", url: "https://whatsappbusiness.com/es-la/policy/" },
          { label: "InfoLEG: Ley 25.326 de protección de los datos personales", url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm" },
        ] },
    ],
  },
];

export default articulos;
