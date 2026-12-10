# Logos de empresas que confían

Subí acá el logo de cada empresa y después completá `src/data/empresas.ts`.

## Formato recomendado

- **SVG** siempre que puedas (escala sin perder nitidez y pesa menos).
  Si no, **PNG con fondo transparente**.
- Alto útil: **al menos 120 px** (se muestran a unos 70 px de alto como máximo,
  pero en pantallas retina se piden el doble o el triple).
- Sin márgenes blancos alrededor: recortá el logo al borde de la tinta.
- Nombre del archivo en minúsculas y con guiones: `banco-santa-fe.svg`.

## Cómo se muestran

El tamaño de cada logo se calcula solo al compilar (`src/lib/logos.ts`), según
su forma y cuánta superficie está pintada. Si uno muy alargado queda chico,
agregale `anchoMax` en `empresas.ts`.

En la tira los logos van en **escala de grises** y recuperan su color al
pasar el mouse. Es lo habitual en las tiras de "confían en mí": unifica
logos de estilos muy distintos y evita que la franja se vuelva un arcoíris.

Por eso conviene que el logo tenga buen contraste propio: los muy claros
casi desaparecen en gris. Si alguno queda flojo, subí una versión más
oscura o más contrastada.
