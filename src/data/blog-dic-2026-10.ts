/* =====================================================================
   BLOG — TANDA DICIEMBRE 2026 (parte 10)
   Planillas y documentos.
   ===================================================================== */
import type { Post } from "./blog";

const PARA = "dueños, gerentes y responsables de área de PyMEs argentinas de 5 a 50 personas.";

export const blogDic10: Post[] = [
  /* =================================================================
     IA CON EXCEL Y GOOGLE SHEETS
     ================================================================= */
  {
    slug: "ia-con-excel-y-google-sheets-sin-saber-formulas",
    titulo: "IA con Excel y Google Sheets: cómo ordenar, limpiar y consultar tus planillas sin saber fórmulas (2026)",
    tituloSeo: "IA con Excel y Google Sheets para PyMEs (2026)",
    categoria: "Herramientas",
    fecha: "2026-12-10",
    fechaLabel: "10 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "Sí, la IA puede ayudarte con tus planillas aunque no sepas fórmulas: le explicás en palabras comunes qué querés y te arma la cuenta, ordena los datos o te resume lo que pasó en el mes. Lo que no hace es adivinar qué significa cada columna ni garantizar que el total esté bien. Eso lo seguís controlando vos.",
    paraQuien: PARA + " Sirve para quien lleva ventas, compras, stock o cobranzas en planillas y pierde horas armándolas.",
    claves: [
      "**Qué resuelve bien:** escribir fórmulas, limpiar datos desprolijos, juntar listas y resumir por cliente, producto o mes.",
      "**Qué necesita de vos:** una planilla con una fila por dato, títulos claros y una explicación de qué es cada columna.",
      "**El control que no se negocia:** comparar el total que da la IA contra un total que ya conocés.",
      "**Dónde empezar:** con un informe que hoy armás a mano todas las semanas.",
    ],
    img: "/images/blog/ia-con-excel-y-google-sheets-sin-saber-formulas.jpg",
    imgLabel: "/images/blog/ia-con-excel-y-google-sheets-sin-saber-formulas.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Podés usar inteligencia artificial en Excel o en Google Sheets sin saber una sola fórmula: describís en palabras comunes lo que necesitás y la herramienta propone la fórmula, ordena los datos o arma el resumen. La condición es que la planilla se entienda y que alguien controle el resultado antes de usarlo para decidir.",
      },
      {
        tipo: "parrafo",
        texto:
          "En una PyME, buena parte de la información vive en planillas: ventas, precios, stock, cuentas a cobrar, sueldos. Y suele haber una persona que sabe armarlas y el resto que le pide cosas. Ahí hay dos pérdidas de tiempo: la de quien arma y la de quien espera. La IA ayuda en las dos, siempre que se use con un orden.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué puede hacer la IA con una planilla?",
      },
      {
        tipo: "tabla",
        titulo: "Tareas de planilla y cómo pedirlas",
        columnas: ["Lo que necesitás", "Cómo pedirlo en palabras comunes", "Qué controlar"],
        filas: [
          ["Una fórmula", "«Quiero sumar las ventas de cada vendedor sólo del mes pasado»", "Probarla con un vendedor y sumar a mano"],
          ["Limpiar datos", "«Hay clientes repetidos escritos distinto, mostrame cuáles son»", "Que no una dos clientes que son distintos"],
          ["Juntar dos listas", "«Cruzá esta lista de precios con mi stock usando el código»", "Cuántos códigos quedaron sin pareja"],
          ["Resumir", "«Mostrame ventas por rubro y por mes, de mayor a menor»", "Que el total coincida con el de la planilla"],
          ["Encontrar rarezas", "«Marcá los precios que se alejan mucho del resto»", "Revisar cada caso antes de corregir"],
          ["Explicar una fórmula heredada", "«Decime qué hace esta fórmula, paso por paso»", "Que la explicación coincida con lo que ves"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La última fila vale más de lo que parece. Muchas empresas dependen de una planilla armada hace años por alguien que ya no está, y nadie se anima a tocarla. Pedirle a la IA que explique cada fórmula en lenguaje común permite recuperar esa planilla y dejar escrito cómo funciona.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué herramientas sirven para esto?",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay dos caminos. El primero es usar la IA dentro de la planilla. En Google Sheets, [Gemini puede crear tablas, fórmulas, análisis y gráficos](https://support.google.com/docs/answer/14356410?hl=es-419) según el plan que tenga tu empresa. En Excel, el equivalente es Copilot, que según la [ayuda de Microsoft](https://support.microsoft.com/es-es/Excel/copilot/frequently-asked-questions-about-copilot-in-excel) trabaja con archivos guardados en OneDrive o SharePoint con el guardado automático activado, y requiere una licencia que lo incluya.",
      },
      {
        tipo: "parrafo",
        texto:
          "El segundo camino es subir el archivo a un asistente de uso general. ChatGPT, por ejemplo, [acepta planillas de Excel y archivos CSV para analizarlos](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt). Es práctico para preguntas puntuales, pero conviene saber que estás sacando el archivo de tu empresa: antes de hacerlo, leé [si es seguro subir datos de tu empresa](/blog/es-seguro-subir-datos-empresa-chatgpt) y quitá los datos personales que no hagan falta.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si ya pagás Google Workspace o Microsoft 365, revisá primero qué incluye tu plan. Es común pagar una herramienta nueva para algo que ya estaba disponible. Lo detallamos en [qué incluye cada plan de Google Workspace con Gemini](/blog/google-workspace-con-gemini-planes-y-precios-para-pymes) y en [Copilot sin Microsoft 365](/blog/copilot-sin-microsoft-365-conviene-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo tiene que estar la planilla para que la IA la entienda?",
      },
      {
        tipo: "parrafo",
        texto:
          "La IA trabaja mucho mejor con una planilla ordenada. No hace falta rehacer todo: alcanza con que la hoja que vas a consultar cumpla estas condiciones.",
      },
      {
        tipo: "lista",
        items: [
          "**Una fila por cada cosa:** una venta, un producto, una factura. Nada de dos ventas en el mismo renglón.",
          "**Una sola fila de títulos,** con nombres que se entiendan: «Fecha de entrega» y no «F.E.2».",
          "**Un solo tipo de dato por columna:** si es un precio, sólo números, sin «aprox.» ni «consultar».",
          "**Sin celdas combinadas** ni subtotales metidos en el medio de los datos.",
          "**Códigos iguales en todas las hojas:** el mismo producto con el mismo código en precios, stock y ventas.",
          "**La moneda y la unidad aclaradas:** pesos o dólares, con o sin IVA, por unidad o por caja.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Si tus planillas están lejos de esto, el primer trabajo es ordenarlas, y la IA también puede ayudar ahí. En [siete arreglos en planillas y carpetas](/blog/ordenar-planillas-y-carpetas-antes-de-usar-ia) explicamos por dónde empezar.",
      },
      {
        tipo: "subtitulo",
        texto: "Paso a paso: convertir un informe semanal en una consulta de diez minutos",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Elegí un informe que ya hacés.** Por ejemplo, el resumen de ventas de los lunes. Como ya lo conocés, vas a poder detectar si algo sale mal.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. Anotá cuánto te lleva hoy** y qué errores suelen aparecer. Sin ese dato no vas a saber si mejoraste.",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. Hacé una copia de la planilla.** Las pruebas nunca se hacen sobre el archivo original.",
      },
      {
        tipo: "parrafo",
        texto:
          "**4. Explicá las columnas.** Antes de pedir nada, contale qué es cada una: «La columna D es el importe sin IVA en pesos; la columna G es el vendedor; las devoluciones figuran en negativo».",
      },
      {
        tipo: "parrafo",
        texto:
          "**5. Pedí una cosa por vez** y mirá el resultado antes de pedir la siguiente.",
      },
      {
        tipo: "parrafo",
        texto:
          "**6. Compará contra lo conocido.** Tomá la semana pasada, que ya calculaste a mano, y verificá que los números coincidan peso por peso.",
      },
      {
        tipo: "parrafo",
        texto:
          "**7. Guardá la instrucción que funcionó** en un lugar compartido, para que la semana siguiente la pueda usar otra persona. Podés usar la [plantilla de instrucciones en siete partes](/blog/plantilla-de-instrucciones-para-tareas-repetidas-con-ia).",
      },
      {
        tipo: "cita",
        texto: "Una fórmula que da un número no es lo mismo que una fórmula que da el número correcto.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo me doy cuenta de que la cuenta está mal?",
      },
      {
        tipo: "parrafo",
        texto:
          "Los errores más habituales no son de aritmética sino de interpretación. La IA suma lo que le pediste, pero quizás no lo que querías decir. Estos cuatro controles llevan pocos minutos y atrapan la mayoría de los problemas.",
      },
      {
        tipo: "lista",
        items: [
          "**El total general:** la suma del resumen tiene que ser igual a la suma de la columna original.",
          "**La cantidad de filas:** si había 840 ventas, el resumen tiene que haber contado 840, no 812.",
          "**Un caso conocido:** elegí un cliente o un producto y verificalo a mano.",
          "**Las filas raras:** devoluciones, anulaciones, ventas en dólares y celdas vacías. Preguntá qué hizo con cada una.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Pedile además que te muestre la fórmula o los pasos que usó. Si no podés rastrear de dónde sale un número, no lo uses para decidir un precio ni para reclamarle una deuda a un cliente.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cuándo no alcanza con una planilla y la IA?",
      },
      {
        tipo: "parrafo",
        texto:
          "Hay señales de que el problema ya no es de fórmulas: varias personas editan el mismo archivo y se pisan, existen tres versiones de la lista de precios, o la misma venta se carga en dos lugares. En esos casos la IA puede disimular el desorden un tiempo, pero no lo arregla. Conviene primero definir un solo lugar para cada dato y recién después pensar en [automatizar tareas](/blog/automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso).",
      },
      {
        tipo: "parrafo",
        texto:
          "Para saber si el cambio valió la pena, compará el tiempo y los errores de antes con los de ahora, contando también el tiempo de revisar. Lo explicamos en [cómo calcular cuánto tiempo ahorra una tarea con IA](/blog/como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia).",
      },
      {
        tipo: "subtitulo",
        texto: "Tres pedidos para probar esta semana",
      },
      {
        tipo: "parrafo",
        texto:
          "Si querés arrancar hoy, copiá uno de estos pedidos y adaptalo a tu planilla. En todos, primero explicá qué contiene cada columna y trabajá sobre una copia.",
      },
      {
        tipo: "lista",
        items: [
          "**Para ventas:** «Armá un resumen por cliente con el total comprado en los últimos tres meses y la fecha de la última compra. Ordenalo de mayor a menor y marcá los que hace más de sesenta días que no compran».",
          "**Para precios:** «Compará la columna de costo con la de precio de venta y mostrame los productos con un margen menor al que te indico. No cambies ningún precio».",
          "**Para cobranzas:** «Listá las facturas vencidas, agrupadas por cliente, con los días de atraso y el total. Si falta la fecha de vencimiento, ponelas en un grupo aparte».",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Los tres tienen algo en común: dicen qué resultado querés, en qué orden y qué no tiene que tocar. Cuanto más concreto es el pedido, menos tiempo vas a gastar corrigiendo. Y si la respuesta no es lo que esperabas, no empieces de cero: aclarale qué entendió mal y pedí que lo rehaga.",
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo usar IA en Excel sin saber fórmulas?** Sí. Podés describir en palabras comunes lo que necesitás y la herramienta propone la fórmula o arma el resumen. Lo que sí necesitás es saber qué significa cada columna y tener forma de comprobar el resultado, por ejemplo comparando contra un total que ya conocés o revisando a mano un cliente o un producto.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Qué es mejor para planillas, Copilot, Gemini o ChatGPT?** Depende de dónde estén tus archivos. Si trabajás en Google Sheets, empezá por Gemini; si trabajás en Excel dentro de Microsoft 365, por Copilot. Un asistente de uso general sirve para consultas puntuales sobre un archivo que subís. Antes de pagar algo nuevo, revisá qué incluye el plan que ya tenés.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA se puede equivocar al sumar o calcular?** Sí. Puede malinterpretar una columna, dejar filas afuera o mezclar monedas y entregar un número que parece correcto. Por eso conviene comparar siempre el total general, la cantidad de filas procesadas y algún caso conocido, y pedirle que muestre la fórmula o los pasos que usó para llegar al resultado.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Es seguro subir una planilla con datos de clientes?** Depende de la herramienta, del plan y de lo que contenga el archivo. Antes de subirlo, quitá nombres, documentos, teléfonos y todo lo que no haga falta para la consulta, usá cuentas de la empresa y revisá cómo trata los datos ese plan. En Argentina los datos personales están protegidos por la ley 25.326.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve la IA para ordenar una planilla muy desprolija?** Ayuda bastante: puede detectar nombres repetidos escritos de distinta forma, separar datos mezclados en una celda y señalar valores raros. Pero no sabe cuál de dos precios es el bueno ni si dos clientes parecidos son el mismo. Esas decisiones las toma alguien que conoce el negocio, revisando los cambios propuestos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuánto tiempo se ahorra usando IA en planillas?** No hay un número que valga para todas las empresas. Depende de cuántas veces se repite la tarea, qué tan ordenados están los datos y cuánto lleva revisar. La forma de saberlo es medir tu propio informe antes de cambiar nada y volver a medirlo después de tres o cuatro semanas de uso.",
      },
      {
        tipo: "fuentes",
        items: [
          {
            label: "Google — Colabora con Gemini en Hojas de cálculo",
            url: "https://support.google.com/docs/answer/14356410?hl=es-419",
          },
          {
            label: "Microsoft — Preguntas frecuentes sobre Copilot en Excel",
            url: "https://support.microsoft.com/es-es/Excel/copilot/frequently-asked-questions-about-copilot-in-excel",
          },
          {
            label: "OpenAI — Data analysis with ChatGPT",
            url: "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt",
          },
        ],
      },
    ],
  },

  /* =================================================================
     FACTURAS, REMITOS Y PEDIDOS EN FOTO O PDF
     ================================================================= */
  {
    slug: "pasar-facturas-remitos-y-pedidos-a-planilla-con-ia",
    titulo: "Facturas, remitos y pedidos en foto o PDF: cómo pasarlos a una planilla con IA sin tipear (2026)",
    tituloSeo: "Pasar facturas y remitos a planilla con IA",
    categoria: "Método",
    fecha: "2026-12-09",
    fechaLabel: "9 de diciembre de 2026",
    lectura: "8 min de lectura",
    resumen:
      "La IA puede leer una foto o un PDF de una factura, un remito o una nota de pedido y volcar los datos en columnas. Ahorra tipeo, pero no es infalible: confunde números en fotos borrosas, letra manuscrita y diseños raros. Funciona cuando definís qué campos querés, controlás los totales y una persona revisa las excepciones.",
    paraQuien: PARA + " Sirve para administración, depósito, compras y cualquiera que hoy copie datos de un papel a la computadora.",
    claves: [
      "**Qué se puede extraer:** fecha, proveedor o cliente, número de comprobante, productos, cantidades, precios y totales.",
      "**La clave:** pedir siempre las mismas columnas, en el mismo orden, y que deje vacío lo que no se lee.",
      "**El control:** que cantidad por precio dé el subtotal y que la suma de subtotales dé el total.",
      "**Antes de confiar:** probar con 30 documentos reales, incluidos los peores.",
    ],
    img: "/images/blog/pasar-facturas-remitos-y-pedidos-a-planilla-con-ia.jpg",
    imgLabel: "/images/blog/pasar-facturas-remitos-y-pedidos-a-planilla-con-ia.jpg",
    cuerpo: [
      {
        tipo: "parrafo",
        texto:
          "Para pasar facturas, remitos o pedidos a una planilla sin tipear, le das a la IA la foto o el PDF, le indicás qué datos querés y en qué columnas, y revisás el resultado antes de cargarlo. Los asistentes actuales leen imágenes y documentos. El trabajo de fondo está en decidir qué extraer y cómo controlar que esté bien.",
      },
      {
        tipo: "parrafo",
        texto:
          "Es una de las tareas más repetidas en cualquier PyME y de las que menos se miran: alguien copia a mano el remito del proveedor, el pedido que mandó un cliente en PDF o el comprobante de un gasto. Lleva horas, aburre y produce errores que se descubren tarde, cuando el stock no cierra o se factura mal.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué documentos se pueden leer con IA?",
      },
      {
        tipo: "tabla",
        titulo: "Qué esperar según el tipo de documento",
        columnas: ["Documento", "Qué tan bien suele leerse", "Dónde mirar con cuidado"],
        filas: [
          ["PDF generado por un sistema", "Muy bien, porque el texto viene incluido", "Tablas que siguen en la página siguiente"],
          ["Escaneo prolijo", "Bien", "Sellos o firmas encima de números"],
          ["Foto con el celular", "Depende de la luz y el encuadre", "Sombras, dobleces y reflejos"],
          ["Formulario completado a mano", "Variable", "Números parecidos: 1 y 7, 3 y 8, 0 y 6"],
          ["Ticket térmico gastado", "Con dificultad", "Casi todo: conviene revisar campo por campo"],
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "La conclusión práctica es que la calidad de la entrada decide buena parte del resultado. Pedirle al depósito que saque la foto de frente, con luz y sin cortar los bordes, mejora más que cambiar de herramienta.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo pedirle a la IA que extraiga los datos?",
      },
      {
        tipo: "parrafo",
        texto:
          "El pedido tiene que ser siempre igual. Si cada persona pide distinto, cada vez saldrán columnas distintas y después habrá que acomodarlas a mano. Este es un ejemplo para remitos de proveedores:",
      },
      {
        tipo: "cita",
        texto:
          "«De este remito, armá una tabla con estas columnas: fecha, proveedor, número de remito, código, descripción, cantidad y unidad. Una fila por producto. Copiá los datos tal como figuran. Si algo no se lee con claridad, dejá la celda vacía y avisame cuál es. No completes nada por deducción».",
      },
      {
        tipo: "parrafo",
        texto:
          "Las dos últimas frases son las importantes. Un asistente tiende a completar los huecos con lo más probable, y en un remito lo más probable no es lo mismo que lo que dice el papel. Pedirle que deje vacío lo dudoso convierte un error escondido en una pregunta a la vista. Sobre este punto, leé [por qué la IA inventa datos y cómo evitarlo](/blog/la-ia-inventa-datos-como-evitar-errores-en-tu-empresa).",
      },
      {
        tipo: "subtitulo",
        texto: "Paso a paso para ponerlo en marcha",
      },
      {
        tipo: "parrafo",
        texto:
          "**1. Elegí un solo tipo de documento.** Los remitos de tu proveedor principal, por ejemplo. Mezclar facturas, pedidos y tickets desde el primer día complica el control.",
      },
      {
        tipo: "parrafo",
        texto:
          "**2. Definí las columnas** mirando para qué vas a usar los datos. Si sólo necesitás controlar mercadería recibida, no pidas veinte campos.",
      },
      {
        tipo: "parrafo",
        texto:
          "**3. Juntá 30 documentos reales** de los últimos meses, incluidos los feos: el arrugado, el que tiene tachaduras, el que llegó torcido por WhatsApp.",
      },
      {
        tipo: "parrafo",
        texto:
          "**4. Extraé y compará campo por campo** contra lo que ya está cargado. Anotá cada diferencia y de qué tipo es.",
      },
      {
        tipo: "parrafo",
        texto:
          "**5. Decidí qué se revisa siempre.** Si los códigos salen bien pero las cantidades manuscritas fallan, la revisión se concentra en las cantidades.",
      },
      {
        tipo: "parrafo",
        texto:
          "**6. Recién entonces sumá volumen** u otro tipo de documento.",
      },
      {
        tipo: "subtitulo",
        texto: "¿Cómo controlar los errores sin revisar todo dos veces?",
      },
      {
        tipo: "parrafo",
        texto:
          "Si para confiar hay que releer cada documento entero, no se ahorra nada. La idea es dejar que la planilla haga los controles y mirar sólo lo que no cierra.",
      },
      {
        tipo: "lista",
        items: [
          "**Cuentas internas:** cantidad por precio unitario tiene que dar el subtotal, y la suma de subtotales más impuestos, el total.",
          "**Códigos conocidos:** cada código leído tiene que existir en tu lista de productos.",
          "**Comprobantes repetidos:** el mismo número del mismo proveedor no puede cargarse dos veces.",
          "**Fechas razonables:** un remito con fecha futura o de hace tres años está mal leído o mal emitido.",
          "**Celdas vacías:** son las que la IA no pudo leer y alguien tiene que completar mirando el papel.",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "Con estos controles, la persona deja de tipear y pasa a resolver excepciones. Si no sabés cómo armar las fórmulas, podés pedírselas a la IA: lo explicamos en [IA con Excel y Google Sheets](/blog/ia-con-excel-y-google-sheets-sin-saber-formulas).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Alcanza con un asistente o hace falta un sistema?",
      },
      {
        tipo: "parrafo",
        texto:
          "Depende del volumen. Con unas pocas decenas de documentos por semana, un asistente de uso general y una planilla alcanzan. Cuando son cientos, o los datos tienen que entrar directo al sistema de gestión, conviene evaluar una herramienta de lectura de documentos o una automatización. Antes de eso, preguntale a quien te provee el sistema si ya permite importar archivos o leer comprobantes: a veces la función existe y no se usa. Si vas a conectar pasos entre sí, mirá la comparación entre [Zapier, Make y n8n](/blog/zapier-make-o-n8n-cual-conviene-a-una-pyme).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cuidados hay que tener con la información?",
      },
      {
        tipo: "parrafo",
        texto:
          "Una factura o un remito muestran precios, condiciones comerciales y, a veces, datos de personas. Usá cuentas de la empresa y no la cuenta personal de quien carga, revisá cómo trata los archivos el plan que contrates y no subas documentos con datos sensibles de empleados sin necesidad. Conviene dejarlo escrito en la [política de uso de IA de una página](/blog/politica-de-uso-de-ia-en-una-pagina).",
      },
      {
        tipo: "subtitulo",
        texto: "¿Qué cambia en el negocio cuando funciona?",
      },
      {
        tipo: "parrafo",
        texto:
          "El beneficio no es sólo tipear menos. Cuando la mercadería recibida se carga el mismo día, el stock refleja lo que hay, las diferencias con el proveedor se reclaman a tiempo y quien vende no promete lo que no está. Para comprobarlo, medí tres cosas antes y después: cuántos minutos lleva cada documento incluyendo la revisión, cuántos errores se detectan por semana y cuántos días pasan entre que llega el papel y queda cargado.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si esos tres números no mejoran después de un mes, revisá dónde está la traba. Suele estar en las fotos, en un pedido de extracción distinto cada vez o en una revisión que nadie definió. Y si aun corrigiendo eso no mejora, es válido volver al método anterior: lo importante es decidirlo con datos.",
      },
      {
        tipo: "subtitulo",
        texto: "Un ejemplo: el remito que llega al depósito"
      },
      {
        tipo: "parrafo",
        texto: "Imaginá una distribuidora que recibe mercadería todas las mañanas. Hoy el encargado firma el remito, lo deja en una bandeja y administración lo carga cuando puede, a veces varios días después. Mientras tanto, ventas consulta un stock que no incluye lo que ya está en el estante."
      },
      {
        tipo: "parrafo",
        texto: "Con el método nuevo, el encargado saca una foto apenas controla los bultos y la deja en una carpeta compartida. Quien administra procesa las fotos del día con el mismo pedido de siempre, mira las celdas vacías y los códigos que no existen, y carga. Si la cantidad del remito no coincide con la que se contó, el encargado lo anota en la misma foto y el reclamo sale ese día, con el camión todavía fresco en la memoria."
      },
      {
        tipo: "parrafo",
        texto: "El cambio importante no es la herramienta. Es que quedó definido quién saca la foto, dónde la deja, quién revisa y hasta qué hora. Sin esas cuatro respuestas, las fotos se acumulan en un teléfono igual que antes se acumulaban los papeles en la bandeja."
      },
      {
        tipo: "lista",
        items: [
          "**Nombre de archivo o carpeta por proveedor,** para encontrar el original cuando haya un reclamo.",
          "**El papel se guarda igual,** según lo que indique tu contador para cada tipo de comprobante.",
          "**Una sola carpeta de entrada,** no una por persona."
        ]
      },
      {
        tipo: "subtitulo",
        texto: "Preguntas frecuentes",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿La IA puede leer una foto de una factura?** Sí, los asistentes actuales leen imágenes y documentos PDF y pueden ordenar los datos en columnas. El resultado depende de la calidad de la foto: con buena luz, de frente y sin dobleces suele salir bien; con sombras, tachaduras o letra manuscrita aumentan los errores y hace falta revisar con más atención.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Cuántos errores comete al pasar datos?** No hay un porcentaje que sirva para todos, porque cambia según el documento, la foto y la herramienta. Por eso conviene medirlo con los propios papeles: extraer unos treinta comprobantes reales, comparar campo por campo y anotar las diferencias. Con ese dato se decide qué revisar siempre y qué revisar sólo cuando no cierra.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Sirve para letra manuscrita?** A veces. La letra de imprenta clara en un formulario se lee bastante bien; la cursiva apurada y los números superpuestos fallan seguido. Si tus pedidos se anotan a mano, un cambio simple ayuda mucho: un formulario con casilleros, un renglón por producto y el código preimpreso, para que haya menos que interpretar.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Puedo cargar los datos directo en mi sistema de gestión?** Depende del sistema. Muchos permiten importar una planilla con un formato determinado, así que el primer paso es pedirle a tu proveedor ese modelo y hacer que la IA entregue las columnas en ese orden. La carga automática sin revisión conviene sólo cuando los controles llevan un tiempo funcionando bien.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Quién tiene que revisar lo que extrae la IA?** La persona que ya conoce esos documentos, porque detecta enseguida un proveedor mal escrito o una cantidad imposible. Su tarea cambia: en lugar de copiar, resuelve las celdas vacías y los totales que no cierran. Conviene que quede escrito quién revisa, cuándo lo hace y qué pasa si falta. También conviene tener un reemplazo para las vacaciones.",
      },
      {
        tipo: "parrafo",
        texto:
          "**¿Hace falta programar?** No para empezar. Con un asistente, un pedido de extracción siempre igual y una planilla con fórmulas de control se puede probar en una tarde. Programar o contratar una automatización recién tiene sentido cuando el volumen es alto, el proceso ya está claro y los datos tienen que viajar solos entre dos sistemas.",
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
];
