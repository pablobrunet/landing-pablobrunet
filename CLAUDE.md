# Reglas del sitio de Pablo Brunet

## Artículos del blog (obligatorias para cada artículo nuevo o editado)

1. **Nunca ejemplos ni casos armados.** Un artículo es comunicación, no la
   descripción de una empresa. No se escribe «un ejemplo», «por ejemplo», «una
   constructora con cuatro obras», «supongamos», ni nombres, direcciones o
   cifras inventadas; tampoco tablas rotuladas «(ejemplo)» o «(supuesto)».
2. **Situaciones sectoriales genéricas.** Se habla de los problemas y procesos
   de las PyMEs de un sector («en las PyMEs de la construcción, los pedidos de
   materiales suelen llegar mezclados…»). Esto vale también para títulos,
   direcciones (slug), resúmenes y tablas.
3. Cuando Pablo menciona un ejemplo al pedir un artículo, es para explicar la
   línea editorial: **no va en el texto**.
4. **Tema:** IA aplicada a PyMEs (ver el encabezado de `src/data/blog.ts`).
5. **Sólo lo confirmado, con su fuente.** El artículo no cuenta el proceso de
   investigación.
6. **Flujo de trabajo:** primero se proponen los temas, Pablo los valida y
   recién después se desarrollan.
   **Única excepción, la rutina diaria** (skill `articulo-diario`, decidida por
   Pablo el 30/12/2026): elige el tema sin aprobación previa y Pablo lo revisa
   en el pull request, que sólo él mergea.
7. **Formato:** 1.500 palabras o más, «para quién», claves, 5 preguntas
   frecuentes o más (50 palabras o más por respuesta), una fecha por artículo.
8. **Portadas:** fotos relevantes de bancos públicos (Pexels o Unsplash), no
   ilustraciones.
9. **Recuadro INTEGRA:** cada artículo lleva a mitad un recuadro chico hacia
   `/programa-integra`: sólo una frase propia (máximo 60 caracteres) y el
   botón. La frase va en `src/data/blogPuentes.ts` o, en los de la rutina
   diaria, en su archivo. Sin la frase no se publica.

`scripts/chequear-blog.mjs` corre antes de cada compilación y controla parte de
estas reglas.

## Trabajo con git

- **Siempre sobre `main` actualizado.** Antes de empezar cualquier tarea y antes
  de integrar cambios: `git fetch origin main` e incorporar lo que falte.
- Después de mergear un pull request, la rama de trabajo se reinicia desde
  `origin/main` antes de seguir.
