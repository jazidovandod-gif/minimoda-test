# Clase 5 · Issues para abrir en Simonethg/minimoda-test (los abre Jazid: solo issues, sin fork ni PR)

Antes de abrirlos, revisar que no estén repetidos. En el repo ya hay issues de compañeros sobre el carrito vacío, MINIMODA10 y el envío de $80.000 (#7–#14). Si ya existe, conviene comentar con la evidencia en vez de abrir uno nuevo.

### 1 · Checkout confirma la compra con el carrito vacío
- Fuente: HIST-18, manual §3 y CHANGELOG 0.9.1 («Se bloqueó la confirmación con carrito vacío»)
- Pasos: sesión nueva → /checkout → completar datos sintéticos → Confirmar compra
- Obtenido: «✅ Compra confirmada. Orden MM-808547. Envío a Argentina: $ 3.500», y llega el mail a la Bandeja
- Esperado: que la confirmación quede bloqueada
- Hipótesis: el fix de la 0.9.1 no está en producción
- Evidencia: capturas 15b, 15c y 15d (30/11/2026, Chrome 156)

### 2 · El envío no es gratis por encima de $80.000 aunque el banner lo anuncia
- Pasos: 4 × Campera Rompeviento ($98.000) → /checkout → Argentina
- Obtenido: envío $3.500. También se cobra $3.500 con $73.500
- Esperado: $0 desde $80.000 (banner, CHANGELOG 0.9.0, chat). Además los criterios y el manual siguen diciendo $50.000
- Pregunta: ¿cuál es el umbral vigente?

### 3 · Contradicción: «cuotas sin interés» vs. «10 % de interés» en Créditos
- Fichas, banner, manual §5, HIST-21 y README dicen sin interés. /creditos dice «Financiá tus compras en cuotas con 10 % de interés»
- Hace falta una decisión del equipo: ¿cuál es el texto correcto?

### 4 · No hay campo de cupón en el checkout (MINIMODA10)
- CHANGELOG 0.9.1, manual §3 y chat: «MINIMODA10, 10 % off»
- Obtenido: el checkout no tiene ningún campo de cupón
- Pregunta: ¿se mergeó? [Verificar si ya existe el issue de un compañero]

### 5 · Pregunta: ¿edad mínima 18 o 13?
- HIST-12 dice 18; el formulario dice 13–120. Con 16 años el registro es exitoso (captura 23-registro-pass8-edad16)

### 6 · /ayuda devuelve 404
- README, manual §6 y CHANGELOG 0.8.0 la dan por existente. Lucas dice que está en el backlog
