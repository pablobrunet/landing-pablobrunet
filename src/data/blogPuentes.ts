/* =====================================================================
   BLOG — frase del recuadro de INTEGRA a mitad de cada artículo
   ---------------------------------------------------------------------
   Una por artículo (la clave es el slug). Es TODO el texto del recuadro,
   junto con el botón: muy corta (máximo 60 caracteres, para que entre en
   dos líneas en el celular) y ligada al tema del artículo. Al publicar un
   artículo nuevo hay que sumar su frase: si falta o es larga,
   scripts/chequear-blog.mjs frena la publicación.
   ===================================================================== */
/* Los artículos de la rutina diaria (blog-dia-*.ts) traen su frase en el
   mismo archivo, como `export const puente`; acá no se escriben. */
const diarios = Object.values(
  import.meta.glob<{ puente: string; default: { slug: string }[] }>("./blog-dia-*.ts", { eager: true }),
);

const fijos: Record<string, string> = {
  "ia-en-pymes-de-la-construccion-partes-de-obra-y-compras":
    "Que obra, compras y dirección miren el mismo proceso.",
  "ia-en-pymes-de-servicio-tecnico-ordenes-de-trabajo":
    "Calle y oficina, trabajando sobre la misma orden.",
  "permisos-de-la-ia-en-tu-empresa-que-revocar-cuando-alguien-se-va":
    "Usar IA con orden empieza por saber quién accede a qué.",
  "tablero-del-dueno-resumen-semanal-con-ia":
    "Ver el número es fácil. Mejorarlo se trabaja en equipo.",
  "reclamos-garantias-y-postventa-con-ia":
    "Que el mismo reclamo no vuelva a entrar.",
  "bandeja-de-correo-de-la-empresa-con-ia":
    "Después del correo, quedan más procesos por ordenar.",
  "metodo-integra-las-siete-fases":
    "Recorremos estas fases con vos y tu equipo.",
  "balance-2026-ia-para-pymes-cinco-decisiones-2027":
    "Que las decisiones de 2027 no queden en el papel.",
  "chatgpt-for-marketing-que-hace-para-una-pyme":
    "La IA rinde más con los criterios de tu empresa escritos.",
  "agente-de-gemini-en-google-workspace-business-como-activarlo":
    "Activarlo es rápido. Que el equipo lo use bien, se trabaja.",
  "seguimiento-de-clientes-sin-crm-con-ia-y-una-planilla":
    "Que el equipo siga la planilla aun en los días difíciles.",
  "que-hacer-cuando-la-ia-se-equivoca-con-un-cliente":
    "Un equipo preparado detecta el error antes que el cliente.",
  "taller-interno-de-ia-de-90-minutos-para-el-equipo":
    "Que lo practicado en el taller se vuelva forma de trabajo.",
  "documentar-procesos-de-la-empresa-con-ia":
    "Ya documentado, el paso siguiente es mejorar el proceso.",
  "chatbot-en-la-web-de-tu-empresa-cuando-conviene-y-cuanto-cuesta":
    "Antes del chat, revisemos cómo atiende tu empresa.",
  "esta-tu-pyme-lista-para-usar-ia-lista-de-12-puntos":
    "Los puntos flojos de la lista se pueden trabajar juntos.",
  "como-aparecer-en-chatgpt-gemini-y-google-con-ia-pyme":
    "Que cada consulta nueva tenga respuesta a tiempo.",
  "ia-con-excel-y-google-sheets-sin-saber-formulas":
    "Más allá de la planilla: los procesos que más pesan.",
  "pasar-facturas-remitos-y-pedidos-a-planilla-con-ia":
    "Dejar de tipear es el comienzo. Falta mejorar el proceso.",
  "la-ia-inventa-datos-como-evitar-errores-en-tu-empresa":
    "Que cada persona sepa cuándo revisar y cuándo no confiar.",
  "audios-de-whatsapp-a-pedidos-y-tareas-con-ia":
    "Un proceso que todos sigan para no perder pedidos.",
  "un-mes-de-publicaciones-con-ia-sin-sonar-a-robot":
    "Lo que sirvió para publicar puede servir en otras tareas.",
  "dots-claude-duet-grok-bot-comparados-pymes":
    "Antes del asistente, elegir la tarea que querés mejorar.",
  "dots-chatgpt-plus-como-armar-el-primero-para-tu-empresa":
    "Del primer asistente a mejoras que se notan.",
  "conectores-ia-mcp-explicado-para-pymes":
    "Antes de conectar, definir accesos y responsables.",
  "google-workspace-studio-automatizar-sin-programar":
    "No sólo automatizar: repensar el proceso con tu equipo.",
  "novedades-ia-pymes-octubre-noviembre-2026":
    "Criterio para elegir qué novedad le sirve a tu negocio.",
  "copilot-sin-microsoft-365-conviene-pyme":
    "Antes de la licencia, saber dónde la va a usar tu equipo.",
  "que-modelo-de-ia-usar-para-cada-tarea-noviembre-2026":
    "Primero la tarea que importa, después el modelo.",
  "ia-que-usa-la-computadora-que-tareas-delegar":
    "Delegar bien pide un proceso claro y alguien que controle.",
  "estafas-voz-clonada-empresas-protocolo-transferencias":
    "Un equipo que entiende la IA es más difícil de engañar.",
  "perfil-de-tu-negocio-en-chatgpt-business-hub":
    "La vidriera ayuda. La mejora grande está puertas adentro.",
  "gemini-4-neon-que-cambia-para-una-pyme":
    "Un modelo mejor rinde si el equipo sabe dónde aplicarlo.",
  "chatgpt-plugins-ventas-contabilidad-pyme":
    "Antes del complemento, ordenar cómo se vende y registra.",
  "skills-de-gemini-reemplazan-gems-equipo":
    "Un criterio común de IA, en los procesos que elijan.",
  "chatgpt-wallet-asistentes-que-compran-que-preparar-tu-tienda":
    "Preparar cómo tu empresa toma y cumple cada pedido.",
  "reuniones-con-ia-actas-y-tareas":
    "Que lo decidido en la reunión se termine haciendo.",
  "ia-en-la-industria-pyme-claude-for-manufacturing":
    "En la fábrica, empezar por donde más impacta.",
  "grok-bot-xai-que-es-cuanto-cuesta-pyme":
    "Antes de otra suscripción, definir qué problema resolver.",
  "calendario-ia-pymes-diciembre-2026-enero-2027":
    "Sumá a la agenda un plan para mejorar tu empresa.",
  "notas-de-reuniones-con-ia-otter-fathom-google-meet-comparativa":
    "Que las notas cambien lo que el equipo hace después.",
  "zapier-make-o-n8n-cual-conviene-a-una-pyme":
    "Antes de la herramienta, elegir qué proceso rediseñar.",
  "asistentes-que-trabajan-solos-dots-claude-duet-pymes":
    "Un asistente autónomo necesita quien sepa supervisarlo.",
  "anuncios-en-chatgpt-que-se-sabe-y-que-no-argentina":
    "Mientras cambia la publicidad, mejorá lo de adentro.",
  "claude-y-chatgpt-con-los-documentos-de-tu-empresa-proyectos":
    "Que el equipo sepa qué preguntarles a sus documentos.",
  "imagenes-con-ia-para-pymes-firefly-chatgpt-canva":
    "Después de las imágenes, hay tareas que rinden más.",
  "google-workspace-con-gemini-planes-y-precios-para-pymes":
    "Pagar el plan es fácil. Que el equipo lo use, se trabaja.",
  "que-se-puede-hacer-gratis-con-ia-y-cuando-conviene-pagar":
    "El retorno depende de en qué se usa, más que del plan.",
  "mercado-libre-busqueda-con-ia-publicaciones":
    "Que cada venta nueva también se cumpla bien.",
  "datos-ia-pymes-argentinas-usan-pero-no-miden":
    "Un método para elegir, probar y medir la IA en tu empresa.",
  "skills-estandar-abierto-instrucciones-que-viajan-entre-herramientas":
    "Que lo que sabe una persona quede en toda la empresa.",
  "ejemplo-agropecuaria-asesoramiento-de-insumos-con-ia":
    "Encontremos las mejoras que todavía no viste.",
  "hoja-de-ruta-ia-2027-pyme":
    "Para llegar a marzo: método, fechas y compañía.",
  "cybermonday-2026-compradores-usan-ia":
    "Que tu equipo responda y venda mejor con IA.",
  "diez-preguntas-antes-de-contratar-a-quien-implemente-ia":
    "Hacenos estas mismas preguntas a nosotros.",
  "ia-en-la-empresa-familiar-segunda-generacion":
    "Un cambio en el que cada generación aporta.",
  "ejemplo-estudio-de-arquitectura-propuestas-con-ia":
    "De la página en blanco a las tareas que siguen.",
  "meta-business-agent-whatsapp-que-es-que-revisar":
    "Antes del agente, ordenar el proceso que va a responder.",
  "consultor-de-ia-para-pymes-argentina-que-hace-como-elegirlo":
    "Trabajamos con tus procesos, tu equipo y avances visibles.",
  "ejemplo-hotel-pequeno-consultas-de-huespedes-con-ia":
    "Responder rápido sin perder el trato personal.",
  "grilla-de-8-preguntas-para-comparar-herramientas-de-ia":
    "Primero qué mejorar. Después, con qué herramienta.",
  "vacaciones-sin-que-se-frene-la-empresa-ia":
    "Que la empresa no dependa de una sola persona.",
  "ia-para-comercios-y-locales-sin-area-de-sistemas":
    "Sin área de sistemas, igual se puede empezar bien.",
  "ejemplo-tienda-online-fichas-de-producto-con-ia":
    "Datos, reglas y revisión, también en otros procesos.",
  "biblioteca-de-ia-del-equipo-donde-guardar-lo-que-funciona":
    "Una biblioteca que crezca con el trabajo de cada día.",
  "cuanto-tarda-implementar-ia-en-una-pyme-plazos-por-etapa":
    "En 60 días, tu equipo puede estar trabajando distinto.",
  "ejemplo-estudio-contable-documentacion-de-clientes-con-ia":
    "Dejar de perseguir papeles pide rediseñar el proceso.",
  "ordenar-planillas-y-carpetas-antes-de-usar-ia":
    "Ordenar rinde más cuando sabés para qué proceso.",
  "ia-para-recursos-humanos-pyme-busquedas-induccion-manuales":
    "Que el conocimiento no viva en una sola cabeza.",
  "diciembre-pico-de-consultas-whatsapp-con-ia":
    "El pico muestra dónde mejorar la atención en serio.",
  "ejemplo-distribuidora-pedidos-por-whatsapp-con-ia":
    "Diseñemos los pedidos junto a quienes los cargan.",
  "capacitacion-en-ia-por-puesto-que-tiene-que-saber-cada-rol":
    "Cada rol aprende sobre sus propias tareas.",
  "ia-para-administracion-pyme-cobranzas-conciliaciones-reportes":
    "Menos tiempo y menos errores en la administración.",
  "primeros-30-dias-de-ia-en-una-pyme-semana-por-semana":
    "Podés recorrer estos primeros pasos acompañado.",
  "ejemplo-taller-metalurgico-cotizaciones-con-ia":
    "Cotizar más rápido puede ser la primera mejora.",
  "errores-comunes-al-implementar-ia-en-una-pyme":
    "Si reconociste algún error, podemos corregirlo juntos.",
  "como-calcular-cuanto-tiempo-ahorra-una-tarea-con-ia":
    "Medir y elegir qué tareas vale la pena mejorar.",
  "ia-para-ventas-pyme-presupuestos-seguimiento-clientes":
    "Todo el equipo comercial, con el mismo criterio.",
  "25-instrucciones-para-chatgpt-listas-para-usar-en-una-pyme":
    "Que cada área sepa dónde aplicar estas instrucciones.",
  "atencion-al-cliente-con-ia-pymes-guia-whatsapp-mail-redes":
    "Elijamos juntos qué mejorar en tu atención.",
  "chatgpt-respuestas-con-tablas-y-calculadoras-para-cotizar":
    "Un buen proceso de cotización ayuda a vender.",
  "lista-de-control-para-revisar-lo-que-escribe-la-ia":
    "Revisar bien se aprende sobre el trabajo real.",
  "automatizar-tareas-con-ia-en-una-pyme-guia-paso-a-paso":
    "Antes de automatizar, repensemos la tarea.",
  "plantilla-de-instrucciones-para-tareas-repetidas-con-ia":
    "Un equipo que usa bien las plantillas mejora la empresa.",
  "como-usar-chatgpt-en-una-pyme-argentina-guia-por-area":
    "Un recorrido común para que cada área la aplique.",
  "mapa-de-tareas-para-elegir-que-automatizar-primero":
    "Del mapa de tareas a mejoras que funcionan cada día.",
  "glosario-de-ia-para-duenos-de-pyme-30-palabras":
    "De entender las palabras a saber dónde aplicar la IA.",
  "regulacion-ia-argentina-que-rige-hoy-pyme":
    "Un criterio común para usar IA y cuidar los datos.",
  "politica-de-uso-de-ia-en-una-pagina":
    "La política marca límites. El equipo necesita práctica.",
  "novedades-ia-pymes-agosto-septiembre-2026":
    "Entre tantos lanzamientos, aplicar lo que te sirve.",
  "kit-4-0-ia-como-acceder-hasta-15-millones-pyme":
    "Antes de invertir, saber en qué procesos conviene.",
  "chatgpt-gemini-claude-cual-conviene-empresa-septiembre":
    "La herramienta se elige rápido. Aprovecharla lleva método.",
  "bot-whatsapp-ia-negocio-septiembre-cuanto-sale":
    "Antes del bot, revisar la atención que va a automatizar.",
  "cuanto-cuesta-implementar-ia-pyme-2026":
    "Que el tiempo de tu equipo tenga un recorrido claro.",
  "empleados-no-quieren-usar-ia-por-que-y-que-hacer":
    "La resistencia baja cuando el equipo participa del cambio.",
  "es-seguro-subir-datos-empresa-chatgpt":
    "Cuidar los datos es algo que todo el equipo practica.",
  "comprar-desde-chatgpt-argentina-comercio":
    "Prepararse empieza por ordenar cómo vende tu comercio.",
  "ia-reemplazar-empleados-datos-2026":
    "Cambian las tareas: que tu equipo aprenda a tiempo.",
  "google-ads-ai-max-que-revisar-campanas":
    "Que las consultas de tus anuncios tengan seguimiento.",
  "como-medir-si-ia-sirve-pyme":
    "Medir desde el inicio para mostrar qué mejoró.",
  "que-es-agente-ia-diferencia-chatbot":
    "Importa menos el nombre y más el proceso que mejora.",
  "por-donde-empezar-a-implementar-ia-en-una-empresa":
    "Saber por dónde arrancar es lo primero que trabajamos.",
  "como-implementar-inteligencia-artificial-en-una-pyme":
    "Hacemos este recorrido sobre tus propios procesos.",
  "chatgpt-para-empresas-que-se-puede-y-que-no":
    "Aplicar la IA donde de verdad mejora tu negocio.",
  "15-ejemplos-reales-de-ia-aplicada-a-pymes":
    "Encontrá en tu empresa las tareas donde aplicar IA.",
  "auditar-suscripciones-de-ia-pyme":
    "Antes de pagar otra herramienta, definir para qué.",
  "capacitacion-de-ia-no-alcanza":
    "Práctica sobre procesos reales, con seguimiento.",
  "limite-de-iniciativas-de-ia-en-curso":
    "Prioridades y fechas para terminar lo que se empieza.",
  "de-la-idea-al-proyecto-de-ia":
    "Convertimos tu idea en algo que se pueda probar.",
  "adopcion-ia-empresas-latinoamerica-datos":
    "La diferencia está en cómo la empresa incorpora la IA.",
  "cuando-abandonar-una-prueba-de-ia":
    "Que las pruebas sueltas no consuman tiempo sin resultados.",
  "liderazgo-en-la-era-de-la-ia":
    "El cambio empieza por la dirección, junto con el equipo.",
  "descartar-una-iniciativa-de-ia-con-evidencia":
    "Cerrar a tiempo y saber qué probar después.",
  "como-cambian-los-roles-con-ia":
    "Que tu equipo participe al redefinir cada puesto.",
  "reunion-semanal-de-adopcion-de-ia":
    "Sostener el ritmo cuesta menos con acompañamiento.",
  "criterio-comun-de-ia-en-la-empresa":
    "De usos sueltos a un criterio común en tu empresa.",
  "el-dueno-quiere-hacer-algo-con-ia":
    "De las ganas a un plan que el equipo pueda cumplir.",
  "adopcion-de-ia-sin-depender-de-una-persona":
    "Un sistema de trabajo que se construye con todo el equipo.",
  "comparar-presupuestos-de-proveedores-con-ia":
    "Después de comparar, mejorar todo el proceso de compras.",
  "stock-y-compras-que-puede-anticipar-la-ia":
    "Datos ordenados y un equipo que sepa leer la propuesta.",
  "revisar-contratos-y-pliegos-con-ia-plazos-y-multas":
    "Que los plazos no dependan de la memoria de nadie.",
  "ia-en-el-celular-para-vendedores-tecnicos-y-encargados":
    "En la calle, cada persona con reglas claras de uso.",
  "vender-a-otro-pais-con-ia-correos-y-catalogos-en-otro-idioma":
    "Para vender afuera, ordenar primero puertas adentro.",
  "ejemplo-restaurante-resenas-proveedores-y-carta-con-ia":
    "Elegir, hacer funcionar y recién después sumar.",
  "ejemplo-inmobiliaria-fichas-y-consultas-con-ia":
    "Antes de sumar IA, ordenar cómo circula la información.",
  "ejemplo-clinica-consultorio-turnos-y-consultas-con-ia":
    "Ganar tiempo con reglas claras sobre lo que la IA no toca.",
};

export const puentes: Record<string, string> = {
  ...fijos,
  ...Object.fromEntries(diarios.map((d) => [d.default[0].slug, d.puente])),
};
