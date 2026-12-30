/* =====================================================================
   BLOG — frase del recuadro de INTEGRA a mitad de cada artículo
   ---------------------------------------------------------------------
   Una por artículo (la clave es el slug). Retoma lo que se leyó HASTA el
   recuadro y lo enlaza con la necesidad que resuelve el programa. Al
   publicar un artículo nuevo hay que sumar su frase: si falta,
   scripts/chequear-blog.mjs frena la publicación.
   ===================================================================== */
/* Los artículos de la rutina diaria (blog-dia-*.ts) traen su frase en el
   mismo archivo, como `export const puente`; acá no se escriben. */
const diarios = Object.values(
  import.meta.glob<{ puente: string; default: { slug: string }[] }>("./blog-dia-*.ts", { eager: true }),
);

const fijos: Record<string, string> = {
  "ia-en-pymes-de-la-construccion-partes-de-obra-y-compras":
    "Ordenar los avisos de obra es un primer paso; lo que cambia los resultados es que obra, compras y dirección trabajen sobre el mismo proceso.",
  "ia-en-pymes-de-servicio-tecnico-ordenes-de-trabajo":
    "La orden completa se logra cuando quien está en la calle y quien factura acuerdan cómo trabajar, y eso se practica juntos.",
  "permisos-de-la-ia-en-tu-empresa-que-revocar-cuando-alguien-se-va":
    "Saber quién tiene acceso a qué es parte de usar la IA con orden, y ese orden se construye con todo el equipo.",
  "tablero-del-dueno-resumen-semanal-con-ia":
    "Un tablero muestra dónde mirar; mejorar esos números pide cambiar la forma en que se trabaja detrás de cada uno.",
  "reclamos-garantias-y-postventa-con-ia":
    "Responder bien un reclamo alivia el día; corregir el proceso que lo originó evita que vuelva.",
  "bandeja-de-correo-de-la-empresa-con-ia":
    "Las reglas de la casilla son un proceso más; hay otros en la empresa que merecen la misma revisión.",
  "metodo-integra-las-siete-fases":
    "Estas fases se recorren mejor con compañía: en el programa las trabajamos con vos y tu gente sobre tareas reales.",
  "balance-2026-ia-para-pymes-cinco-decisiones-2027":
    "Tomar estas decisiones es el comienzo; sostenerlas durante el año pide un plan, responsables y seguimiento.",
  "chatgpt-for-marketing-que-hace-para-una-pyme":
    "Preparar bien la información de marketing muestra algo más amplio: la IA rinde cuando la empresa tiene sus criterios escritos.",
  "agente-de-gemini-en-google-workspace-business-como-activarlo":
    "Activar el agente lleva minutos; que el equipo sepa en qué tareas usarlo y con qué cuidados requiere acompañamiento.",
  "seguimiento-de-clientes-sin-crm-con-ia-y-una-planilla":
    "La planilla ordena las consultas; lo difícil es que todo el equipo la siga usando cuando aprieta el día.",
  "que-hacer-cuando-la-ia-se-equivoca-con-un-cliente":
    "Un protocolo sirve cuando tu equipo ya sabe dónde usar la IA, con qué cuidados y quién revisa.",
  "taller-interno-de-ia-de-90-minutos-para-el-equipo":
    "Un taller de 90 minutos abre la puerta; el desafío es que lo practicado se vuelva forma de trabajo.",
  "documentar-procesos-de-la-empresa-con-ia":
    "Documentar es el primer paso; el segundo es rediseñar esos procesos para que den mejores resultados.",
  "chatbot-en-la-web-de-tu-empresa-cuando-conviene-y-cuanto-cuesta":
    "Antes de elegir un chat conviene saber qué procesos de atención vale la pena mejorar.",
  "esta-tu-pyme-lista-para-usar-ia-lista-de-12-puntos":
    "Si al revisar la lista aparecen varios puntos flojos, no hace falta resolverlos sin ayuda.",
  "como-aparecer-en-chatgpt-gemini-y-google-con-ia-pyme":
    "Que la IA te recomiende trae consultas; adentro, la empresa tiene que poder responderlas bien y a tiempo.",
  "ia-con-excel-y-google-sheets-sin-saber-formulas":
    "Si una planilla ya te puede ahorrar horas, imaginá revisar así los procesos que más pesan en tu empresa.",
  "pasar-facturas-remitos-y-pedidos-a-planilla-con-ia":
    "Dejar de tipear es un buen comienzo; el salto está en mejorar el proceso completo que rodea a esos papeles.",
  "la-ia-inventa-datos-como-evitar-errores-en-tu-empresa":
    "Evitar errores depende de que cada persona sepa pedir, revisar y decidir cuándo no confiar.",
  "audios-de-whatsapp-a-pedidos-y-tareas-con-ia":
    "Ordenar los audios resuelve una parte; que ningún pedido se pierda requiere un proceso que todos sigan.",
  "un-mes-de-publicaciones-con-ia-sin-sonar-a-robot":
    "Lo mismo que hiciste con las publicaciones se puede hacer con otras tareas que hoy te llevan días.",
  "dots-claude-duet-grok-bot-comparados-pymes":
    "Elegir asistente es más fácil cuando ya sabés qué tarea de tu empresa querés mejorar.",
  "dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa":
    "Armar el primer asistente es una prueba; lo que cambia la empresa es elegir bien dónde ponerlo a trabajar.",
  "conectores-ia-mcp-explicado-para-pymes":
    "Conectar la IA a tus sistemas exige decidir antes qué procesos, qué accesos y quién responde.",
  "google-workspace-studio-automatizar-sin-programar":
    "Una automatización suelta ayuda; un proceso repensado con el equipo cambia los resultados.",
  "novedades-ia-pymes-octubre-noviembre-2026":
    "Las novedades no paran; lo que hace falta es criterio para saber cuáles le sirven a tu negocio.",
  "copilot-sin-microsoft-365-conviene-pyme":
    "La licencia es la parte fácil: la pregunta es en qué procesos la va a usar tu equipo.",
  "que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026":
    "Antes que el modelo, conviene tener claras las tareas donde la IA puede mover un número del negocio.",
  "ia-que-usa-la-computadora-que-tareas-delegar":
    "Delegar clics tiene sentido cuando el proceso está claro y alguien sabe cómo controlarlo.",
  "estafas-voz-clonada-empresas-protocolo-transferencias":
    "Protegerse también es aprender: un equipo que entiende la IA reconoce mejor lo que puede fallar o engañar.",
  "perfil-de-tu-negocio-en-chatgpt-business-hub":
    "Tener presencia en ChatGPT es la vidriera; la mejora grande suele estar en cómo trabaja la empresa por dentro.",
  "gemini-4-neon-que-cambia-para-una-pyme":
    "Un modelo mejor rinde más cuando tu equipo sabe en qué parte de su trabajo aplicarlo.",
  "chatgpt-plugins-ventas-contabilidad-pyme":
    "Un complemento no arregla un proceso desordenado: primero hay que mirar cómo se vende y cómo se registra.",
  "skills-de-gemini-reemplazan-gems-equipo":
    "Compartir instrucciones es un paso hacia un criterio común; falta decidir para qué procesos.",
  "chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda":
    "Si cambia la forma de comprar, también conviene revisar cómo tu empresa toma y cumple los pedidos.",
  "reuniones-con-ia-actas-y-tareas":
    "Que lo decidido se haga es un hábito, y los hábitos se instalan con práctica y seguimiento.",
  "ia-en-la-industria-pyme-claude-for-manufacturing":
    "En una fábrica hay muchos lugares donde probar; lo importante es elegir el que más impacta.",
  "grok-bot-xai-que-es-cuanto-cuesta-pyme":
    "Antes de sumar otra suscripción, conviene saber qué problema de la empresa querés resolver.",
  "calendario-ia-pymes-diciembre-2026-enero-2027":
    "Las fechas ordenan la agenda; un plan de trabajo ordena en qué va a mejorar tu empresa.",
  "notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa":
    "Tomar notas solas es cómodo; el valor aparece cuando cambia lo que el equipo hace después.",
  "zapier-make-o-n8n-cual-conviene-a-una-pyme":
    "Antes de elegir la herramienta, hay que saber qué proceso merece automatizarse y cuál rediseñarse.",
  "asistentes-que-trabajan-solos-dots-claude-duet-pymes":
    "Un asistente que trabaja solo necesita un proceso claro y personas que sepan supervisarlo.",
  "anuncios-en-chatgpt-que-se-sabe-y-que-no-argentina":
    "Lo que pasa afuera se sigue de cerca; lo que pasa adentro de tu empresa se puede mejorar desde ahora.",
  "claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos":
    "Cargar documentos sirve cuando el equipo sabe qué preguntarles y para qué tarea.",
  "imagenes-con-ia-para-pymes-firefly-chatgpt-canva":
    "Las imágenes son un buen primer uso; hay tareas menos visibles donde la IA puede rendir mucho más.",
  "google-workspace-con-gemini-planes-y-precios-para-pymes":
    "Pagar el plan no garantiza que se use: hace falta que cada persona sepa dónde aplicarlo.",
  "que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar":
    "Más que el plan que se paga, lo que define el retorno es en qué se usa.",
  "mercado-libre-busqueda-con-ia-publicaciones":
    "Mejorar las publicaciones trae visitas; los procesos de atrás deciden si la venta se cumple bien.",
  "datos-ia-pymes-argentinas-usan-pero-no-miden":
    "Si tu empresa usa IA y no sabe cuánto le sirve, falta un método para elegir, probar y medir.",
  "skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas":
    "Instrucciones escritas y compartidas evitan que el conocimiento quede en una sola persona.",
  "ejemplo-agropecuaria-asesoramiento-de-insumos-con-ia":
    "Encontrar una ficha rápido es una mejora concreta; en tu empresa puede haber varias así sin detectar.",
  "hoja-de-ruta-ia-2027-pyme":
    "Para que el plan llegue a marzo ayuda tener método, fechas y alguien que acompañe.",
  "cybermonday-2026-compradores-usan-ia":
    "Tus clientes ya usan IA para decidir; tu equipo puede usarla para responder y vender mejor.",
  "diez-preguntas-antes-de-contratar-a-quien-implemente-ia":
    "Podés hacernos estas mismas preguntas: el programa está pensado para responderlas.",
  "ia-en-la-empresa-familiar-segunda-generacion":
    "En una empresa familiar el cambio avanza cuando cada generación aporta y ve resultados propios.",
  "ejemplo-estudio-de-arquitectura-propuestas-con-ia":
    "Salir de la página en blanco es una tarea; el método sirve para encontrar las siguientes.",
  "meta-business-agent-whatsapp-que-es-que-revisar":
    "Un agente en WhatsApp responde con lo que tu empresa tenga ordenado: primero va el proceso.",
  "consultor-de-ia-para-pymes-argentina-que-hace-como-elegirlo":
    "Así trabajamos nosotros: con tus procesos, tu equipo y avances que se pueden ver.",
  "ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia":
    "Responder rápido sin perder el trato personal se logra diseñando bien qué hace la IA y qué hace tu gente.",
  "grilla-de-8-preguntas-para-comparar-herramientas-de-ia":
    "Comparar herramientas es más fácil cuando ya está claro qué necesita mejorar la empresa.",
  "vacaciones-sin-que-se-frene-la-empresa-ia":
    "Que la empresa no dependa de una persona es un cambio de fondo, y conviene trabajarlo todo el año.",
  "ia-para-comercios-y-locales-sin-area-de-sistemas":
    "No hace falta un área de sistemas para mejorar; hace falta saber por dónde empezar.",
  "ejemplo-tienda-online-fichas-de-producto-con-ia":
    "Las fichas son un buen ejemplo: datos ordenados, una regla clara y revisión. Eso se puede llevar a otros procesos.",
  "biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona":
    "La biblioteca se llena cuando el equipo usa la IA en su trabajo de todos los días.",
  "cuanto-tarda-implementar-ia-en-una-pyme-plazos-por-etapa":
    "Con un recorrido acompañado, en 60 días podés tener a tu equipo trabajando distinto.",
  "ejemplo-estudio-contable-documentacion-de-clientes-con-ia":
    "Seguir la documentación sin perseguir clientes es rediseñar un proceso, no sólo sumar una herramienta.",
  "ordenar-planillas-y-carpetas-antes-de-usar-ia":
    "Ordenar rinde más cuando sabés para qué proceso lo estás haciendo.",
  "ia-para-recursos-humanos-pyme-busquedas-induccion-manuales":
    "Sacar el conocimiento de la cabeza de una persona es parte de un cambio más grande en cómo trabaja la empresa.",
  "diciembre-pico-de-consultas-whatsapp-con-ia":
    "El pico de diciembre muestra dónde se traba la atención: es un buen punto para empezar a mejorarla en serio.",
  "ejemplo-distribuidora-pedidos-por-whatsapp-con-ia":
    "Pasar pedidos sin errores es posible cuando el proceso se diseña junto a quienes lo hacen.",
  "capacitacion-en-ia-por-puesto-que-tiene-que-saber-cada-rol":
    "Cada rol aprende mejor sobre sus propias tareas, empezando por quien dirige.",
  "ia-para-administracion-pyme-cobranzas-conciliaciones-reportes":
    "En administración se gana tiempo y se reducen errores cuando la IA entra en un proceso bien pensado.",
  "primeros-30-dias-de-ia-en-una-pyme-semana-por-semana":
    "Si querés recorrer estos pasos acompañado, con tu equipo y tus procesos, para eso existe el programa.",
  "ejemplo-taller-metalurgico-cotizaciones-con-ia":
    "Cotizar en menos tiempo puede ser la primera mejora; la idea es que después vengan más.",
  "errores-comunes-al-implementar-ia-en-una-pyme":
    "Si reconociste alguno de estos errores, un método y un acompañamiento ayudan a corregirlo.",
  "como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia":
    "Medir una tarea es el comienzo; con un método se elige cuáles vale la pena mejorar.",
  "ia-para-ventas-pyme-presupuestos-seguimiento-clientes":
    "Presupuestos y seguimiento mejoran cuando todo el equipo comercial trabaja con el mismo criterio.",
  "25-instrucciones-para-chatgpt-listas-para-usar-en-una-pyme":
    "Las instrucciones sueltas ayudan; el cambio llega cuando cada área sabe dónde y cómo aplicarlas.",
  "atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes":
    "Elegir el nivel correcto depende de cómo atiende hoy tu empresa y de qué querés mejorar.",
  "chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar":
    "Una buena tabla ayuda a decidir; un buen proceso de cotización ayuda a vender.",
  "lista-de-control-para-revisar-lo-que-escribe-la-ia":
    "Revisar bien es parte de saber usar la IA, y eso se aprende practicando sobre el trabajo real.",
  "automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso":
    "Antes de automatizar, conviene preguntarse si esa tarea no habría que hacerla de otra manera.",
  "plantilla-de-instrucciones-para-tareas-repetidas-con-ia":
    "Una buena plantilla mejora una respuesta; un equipo que sabe usarla mejora la empresa.",
  "como-usar-chatgpt-en-una-pyme-argentina-guia-por-area":
    "Para que cada área la aplique de verdad hace falta un recorrido común, no intentos por separado.",
  "mapa-de-tareas-para-elegir-que-automatizar-primero":
    "Con el mapa armado, el paso siguiente es rediseñar lo elegido hasta que funcione en el día a día.",
  "glosario-de-ia-para-duenos-de-pyme-30-palabras":
    "Conocer las palabras ayuda a conversar; saber dónde aplicar la IA ayuda a decidir.",
  "regulacion-ia-argentina-que-rige-hoy-pyme":
    "Cumplir y cuidar los datos es más simple cuando la empresa tiene un criterio común de uso.",
  "politica-de-uso-de-ia-en-una-pagina":
    "La página marca los límites; después hay que enseñar a usar la IA dentro de ellos.",
  "novedades-ia-pymes-agosto-septiembre-2026":
    "Entre tantos lanzamientos, lo que rinde es saber qué le sirve a tu empresa y aplicarlo.",
  "kit-4-0-ia-como-acceder-hasta-15-millones-pyme":
    "Con o sin financiamiento, conviene saber en qué procesos invertir antes de gastar.",
  "chatgpt-gemini-claude-cual-conviene-empresa-septiembre":
    "La herramienta se elige en una tarde; que el equipo la aproveche lleva método.",
  "bot-whatsapp-ia-negocio-septiembre-cuanto-sale":
    "Antes de hacer la cuenta del bot, conviene revisar el proceso de atención que va a automatizar.",
  "cuanto-cuesta-implementar-ia-pyme-2026":
    "El tiempo del equipo es la inversión más grande: conviene que tenga un recorrido claro.",
  "empleados-no-quieren-usar-ia-por-que-y-que-hacer":
    "La resistencia baja cuando la gente participa del cambio y ve que le resuelve problemas propios.",
  "es-seguro-subir-datos-empresa-chatgpt":
    "Cuidar los datos es una regla que todo el equipo tiene que entender y practicar.",
  "comprar-desde-chatgpt-argentina-comercio":
    "Prepararte para lo que viene empieza por ordenar cómo vende y entrega hoy tu comercio.",
  "ia-reemplazar-empleados-datos-2026":
    "Si lo que cambian son las tareas, conviene que tu equipo aprenda ahora a trabajar con IA.",
  "google-ads-ai-max-que-revisar-campanas":
    "La publicidad trae consultas; para que rindan, la respuesta y el seguimiento tienen que acompañar.",
  "como-medir-si-ia-sirve-pyme":
    "Partir de una medición permite mostrar qué mejoró, no sólo que se trabaja distinto.",
  "que-es-agente-ia-diferencia-chatbot":
    "Más que el nombre de la tecnología, importa qué proceso de tu empresa puede mejorar.",
  "por-donde-empezar-a-implementar-ia-en-una-empresa":
    "Si todavía no está claro por dónde arrancar, ese es justamente el primer trabajo que hacemos juntos.",
  "como-implementar-inteligencia-artificial-en-una-pyme":
    "Este recorrido es el que hacemos con cada empresa: en 60 días, sobre sus propios procesos.",
  "chatgpt-para-empresas-que-se-puede-y-que-no":
    "Conocer esos límites es parte de aprender a aplicar la IA donde de verdad mejora el negocio.",
  "15-ejemplos-reales-de-ia-aplicada-a-pymes":
    "Los ejemplos inspiran; el programa te ayuda a encontrar los tuyos y hacerlos funcionar.",
  "auditar-suscripciones-de-ia-pyme":
    "Las suscripciones sin uso suelen mostrar que se compró la herramienta antes de definir para qué.",
  "capacitacion-de-ia-no-alcanza":
    "Para que algo cambie el lunes, la práctica tiene que hacerse sobre los procesos reales y con seguimiento.",
  "limite-de-iniciativas-de-ia-en-curso":
    "Terminar lo que se empieza es más fácil con un orden de prioridades y fechas compartidas.",
  "de-la-idea-al-proyecto-de-ia":
    "Convertir una idea en algo que se pueda probar es parte del trabajo que hacemos con tu equipo.",
  "adopcion-ia-empresas-latinoamerica-datos":
    "Usar IA no alcanza para sacarle provecho: la diferencia está en cómo se la incorpora a la empresa.",
  "cuando-abandonar-una-prueba-de-ia":
    "Saber cuándo seguir y cuándo cortar evita que las pruebas sueltas consuman tiempo sin dar resultados.",
  "liderazgo-en-la-era-de-la-ia":
    "El cambio empieza por la dirección, y por eso el dueño participa junto con su equipo.",
  "descartar-una-iniciativa-de-ia-con-evidencia":
    "Cerrar a tiempo también es avanzar, si queda claro qué probar después.",
  "como-cambian-los-roles-con-ia":
    "Si los puestos se reescriben, conviene que tu equipo participe de esa reescritura.",
  "reunion-semanal-de-adopcion-de-ia":
    "Sostener el ritmo semanal cuesta menos cuando alguien acompaña las primeras semanas.",
  "criterio-comun-de-ia-en-la-empresa":
    "Pasar de usos sueltos a un criterio común es justamente lo que instalamos.",
  "el-dueno-quiere-hacer-algo-con-ia":
    "Las ganas ya están; lo que falta es convertirlas en un plan que el equipo pueda cumplir.",
  "adopcion-de-ia-sin-depender-de-una-persona":
    "Un sistema que no depende de una sola persona se construye con todo el equipo.",
  "comparar-presupuestos-de-proveedores-con-ia":
    "Comparar mejor es una decisión puntual; en compras suele haber un proceso entero para mejorar.",
  "stock-y-compras-que-puede-anticipar-la-ia":
    "Anticipar compras depende de datos ordenados y de un equipo que sepa leer lo que la IA propone.",
  "revisar-contratos-y-pliegos-con-ia-plazos-y-multas":
    "Encontrar plazos a tiempo evita problemas; hacerlo parte del proceso evita que dependa de la memoria.",
  "ia-en-el-celular-para-vendedores-tecnicos-y-encargados":
    "La IA rinde en la calle cuando cada persona sabe para qué usarla y con qué reglas.",
  "vender-a-otro-pais-con-ia-correos-y-catalogos-en-otro-idioma":
    "Abrir un mercado nuevo pide una empresa que responda rápido y sin errores también puertas adentro.",
  "ejemplo-restaurante-resenas-proveedores-y-carta-con-ia":
    "Empezar con tres tareas y nada más es la misma lógica que seguimos: elegir, hacer funcionar y recién sumar.",
  "ejemplo-inmobiliaria-fichas-y-consultas-con-ia":
    "La ficha única muestra algo general: antes de sumar IA hay que ordenar cómo circula la información.",
  "ejemplo-clinica-consultorio-turnos-y-consultas-con-ia":
    "Con reglas claras sobre lo que la IA no toca, el equipo puede ganar tiempo sin asumir riesgos de más.",
};

export const puentes: Record<string, string> = {
  ...fijos,
  ...Object.fromEntries(diarios.map((d) => [d.default[0].slug, d.puente])),
};
