# Clase 7 · 3 issues para abrir en TU repo (los abre Jazid)

Etiquetas: crearlas si no existen (`accesibilidad`, `visual`). Adjuntar las capturas de `evidencias/`.

---
### Issue 1 · [accesibilidad] El foco se pierde: no hay indicador visible y el banner de cookies tapa el email
- **Criterio:** WCAG 2.2 · 2.4.7 Foco visible (AA) y 2.4.11 Foco no oscurecido (AA)
- **Entorno:** Chrome 156, ficha v1 (https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/), 1280×900, sin aceptar cookies
- **Pasos:** 1) Abrir la página sin aceptar las cookies. 2) Pulsar Tab 16 veces.
- **Obtenido:** ningún elemento muestra contorno de foco (`*:focus{outline:none}`). En el Tab 16 (email) y el 17 (Suscribirme) el foco queda debajo del banner fijo de cookies, que mide 120 px de alto.
- **Esperado:** un indicador de foco visible en cada control, sin que el banner lo tape.
- **Impacto:** quien navega con teclado no sabe dónde está ni puede ver el campo en el que escribe.
- **¿Lo detectó la herramienta?** No. Lighthouse lo deja como auditoría manual.
- **Evidencia:** `evidencias/02-foco-email-cookies.png`

### Issue 2 · [accesibilidad] Botones sin nombre útil: el carrito no se anuncia y «Agregar al carrito» se anuncia como «btn-primary»
- **Criterio:** 4.1.2 Nombre, función, valor (A) y 2.5.3 Etiqueta en el nombre (A)
- **Entorno:** el mismo que el issue 1. Árbol de accesibilidad de Chrome (F12 › Elements › Accessibility)
- **Pasos:** inspeccionar el botón del ícono del carrito y el botón «Agregar al carrito».
- **Obtenido:** el carrito es `button ""` (sin nombre). «Agregar al carrito» tiene `aria-label="btn-primary"`, así que el lector dice «btn-primary».
- **Esperado:** `aria-label="Carrito"` en el ícono, y quitar el aria-label para que el nombre sea el texto visible.
- **Impacto:** un usuario de lector de pantalla no puede encontrar el carrito ni sabe qué hace el botón principal. Si usa control por voz, «decir lo que ve» no funciona.
- **¿Lo detectó la herramienta?** Sí: `button-name` y `label-content-name-mismatch`.
- **Evidencia:** `evidencias/03-icono-carrito.png`, `evidencias/03-agregar.png`, `evidencias/lighthouse-v1.html`

### Issue 3 · [visual] En la v2, en celular (≤ 599 px), desaparece «Agregar al carrito» (cambio no pedido)
- **Criterio:** regresión visual y funcional respecto de la v1 (relacionado: WCAG 1.4.10 Reflow)
- **Entorno:** Chrome 156, viewport de 375×812, v1 y v2
- **Pasos:** 1) Abrir la v1 en 375 px: se ve «Agregar al carrito». 2) Abrir la v2 en 375 px.
- **Obtenido:** en la v2 el botón no está. La v2 agrega `@media (max-width:599px){.acciones .btn-primario{display:none}}`. El único cambio pedido (MM-217) era el banner «Envío gratis», que sí aparece.
- **Esperado:** que la v2 solo agregue el banner y conserve «Agregar al carrito» en todos los tamaños.
- **Impacto:** en celular no se puede agregar el producto al carrito, y se cae la conversión.
- **¿Lo detectó la herramienta?** No. Lighthouse da 71 en las dos versiones.
- **Evidencia:** `evidencias/04-v1-375-acciones.png` y `evidencias/04-v2-375-acciones.png`
