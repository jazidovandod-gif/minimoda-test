# Clase 7 · Accesibilidad y testing visual: tabla de hallazgos

Página: https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/ (v1) y `index-v2.html` (v2). Probada el 30/11/2026 desde la caja Linux con Chrome 156 headless, Lighthouse 13.6.0 y Puppeteer. La evidencia está en `evidencias/`.

**Lighthouse, solo Accesibilidad:** 71/100 en la v1 y 71/100 en la v2.

| # | Hallazgo | Criterio WCAG 2.2 (nivel) | Cómo lo encontré | ¿Lo detectó Lighthouse? |
|---|----------|---------------------------|------------------|-------------------------|
| 1 | El botón del carrito (ícono SVG) no tiene nombre accesible | 4.1.2 Nombre, función, valor (A) | Lighthouse `button-name`; el árbol de accesibilidad dice `button ""` | Sí |
| 2 | La foto principal no tiene `alt` | 1.1.1 Contenido no textual (A) | Lighthouse `image-alt`; el árbol dice `image ""` | Sí |
| 3 | La miniatura tiene `alt="IMG_2041.jpg"` (es el nombre del archivo, no describe nada) | 1.1.1 (A) | Árbol de accesibilidad / DOM | **No** (Lighthouse lo da por bueno porque el alt existe) |
| 4 | «Agregar al carrito» tiene `aria-label="btn-primary"`, así que el lector anuncia «btn-primary» | 2.5.3 Etiqueta en el nombre (A) y 4.1.2 | Lighthouse `label-content-name-mismatch`; el árbol dice `button "btn-primary"` | Sí |
| 5 | El precio de oferta en #999 sobre blanco tiene contraste 2,84:1 (lo mínimo es 3:1 para texto grande) | 1.4.3 Contraste mínimo (AA) | Lighthouse `color-contrast` (captura `01-precios-contraste.png`) | Sí |
| 6 | `<html>` sin `lang` | 3.1.1 Idioma de la página (A) | Lighthouse `html-has-lang` y DOM | Sí |
| 7 | Botones de talle de 18×18 px y sin separación | 2.5.8 Tamaño del objetivo, mínimo (AA) | Lighthouse `target-size`; medido 18×18 | Sí |
| 8 | Sin foco visible: `*:focus{outline:none}` y nada que lo reemplace | 2.4.7 Foco visible (AA) | CSS y recorrido con Tab (outline `none` en los 19 elementos) | **No** (es auditoría manual) |
| 9 | Con las cookies sin aceptar, el foco en el email y en «Suscribirme» queda **tapado** por el banner de cookies (120 px fijo abajo) | 2.4.11 Foco no oscurecido, mínimo (AA) | Tab 16-17: el rectángulo del foco se superpone con el banner (`02-foco-email-cookies.png`) | **No** |
| 10 | La «Guía de talles» no se cierra con Esc y el foco no entra al modal: con Tab se recorre la página de atrás antes de llegar a «×» | 2.1.2 Sin trampas (A) / 2.4.3 Orden del foco (A) | Enter abre; Esc → sigue abierta; el «×» aparece recién en el 6.º Tab, después de «Aceptar» las cookies | **No** |
| 11 | «Comprar ahora» es un `<div onclick>`: no recibe foco ni se activa con teclado | 2.1.1 Teclado (A) y 4.1.2 | No aparece en el orden de tabulación; no tiene `role` ni `tabindex` | **No** |
| 12 | El campo de email no tiene etiqueta, solo placeholder | 1.3.1 Info y relaciones (A) / 3.3.2 Etiquetas (A) | DOM: no hay `<label>`; el nombre accesible sale del placeholder «Tu email» | **No** |
| 13 | En 375 px la tabla de talles (min-width 620 px) obliga a desplazarse de costado (scrollWidth 636 > 375) | 1.4.10 Reflow (AA) | Puppeteer a 375 px (`04-v1-375-tabla.png`) | **No** |
| 14 | **Visual (v2):** en ≤ 599 px desapareció «Agregar al carrito» (`display:none`). No se pidió: lo único pedido era el banner | Regresión visual / funcional | Diff v1↔v2: `@media (max-width:599px){.acciones .btn-primario{display:none}}`. Capturas `04-v1-375-acciones.png` y `04-v2-375-acciones.png` | **No** |

Lo que **no** probé: no usé un lector de pantalla real (Narrador ni VoiceOver). Lo que «diría» el lector sale del árbol de accesibilidad de Chrome. Hay que [A VERIFICAR] con Narrador en su PC. El zoom al 200 % se emuló con page scale y no se vio desplazamiento horizontal extra a 1280 px.

**Lo que aprendí [PROPUESTA, para que Jazid lo escriba con sus palabras]:** Lighthouse encontró 6 tipos de error (1, 2, 4, 5, 6, 7). El foco tapado, la trampa del modal, el div como botón, el alt inútil, el reflow y la regresión de la v2 solo aparecieron probando a mano. La herramienta encuentra una parte; la persona confirma todo.
