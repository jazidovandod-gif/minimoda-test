# Clase 5 · 3 casos para la suite «Clase 5 · Exploratorio MiniModa» (los carga Jazid en SU Qase)

Hay que cargarlos en Qase (proyecto MiniModa), crear el run «Exploratorio MiniModa» y adjuntar las capturas. Los resultados son los que observé el 30/11/2026.

### C5-01 · No se debería confirmar una compra con el carrito vacío
- Fuente: criterios HIST-18, manual §3, CHANGELOG 0.9.1
- Precondición: sesión nueva, carrito en 0
- Pasos: 1) Ir a /checkout. 2) Completar nombre, dirección, email (qa.practica@ejemplo.test), país Argentina, tarjeta de prueba, 12/28, CVV 123. 3) Confirmar compra.
- Esperado: no se confirma y aparece un mensaje de carrito vacío.
- Resultado: **Failed**. «Compra confirmada. Orden MM-808547» y llega el email a la Bandeja (`15c`, `15d`).

### C5-02 · Envío gratis en Argentina por encima del umbral anunciado ($80.000)
- Fuente: CHANGELOG 0.9.0, chat de Lucas, banner del sitio
- Pasos: 1) Agregar 4 × Campera Rompeviento ($98.000). 2) Ir a /checkout con país Argentina.
- Esperado: envío $0.
- Resultado: **Failed**. Envío $3.500 y estimado $101.500 (`19b`).

### C5-03 · Registro: contraseña de 6 caracteres rechazada (mínimo 8)
- Fuente: manual §4 (8) vs. criterios HIST-12 (6)
- Pasos: completar el registro con una contraseña de 6 caracteres, edad 20, país Bolivia y términos aceptados.
- Esperado (según el manual vigente): error de mínimo 8.
- Resultado: **Passed**. «La contraseña debe tener al menos 8 caracteres.» (`23-registro-pass6-edad20.png`)
