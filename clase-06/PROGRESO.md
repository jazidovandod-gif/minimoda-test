# Clase 6 · PROGRESO (checklist de entrega de la guía, versión del 4/12/2026)

Marcado solo con evidencia que está en esta rama. Lo que queda sin marcar lo tiene que hacer Jazid.

**¿Qué necesitás?**
- [x] **A.1** Node 20+ y la MiniModa API en local → informe, encabezado (API 1.0.0, modo con-defectos)
- [x] **A.2** Bruno + CLI → `coleccion/bruno.json`, Bruno CLI 4.4.0 en `resultados/coleccion.txt`
- [x] **A.3** k6 + repo propio → k6 v1.4.2 en `k6/resultados/resumen-*.txt`; rama `clase-06-api` en este fork
- [x] **A.4** Sin la instancia en línea → `coleccion/environments/local.bru` = `http://localhost:4000`

**Paso 1**
- [x] **1.1** Rama `clase-06-api` y carpetas `clase-06/resultados` y `clase-06/k6/resultados`
- [x] **1.2** API clonada y Node 20+
- [x] **1.3** API en modo con-defectos en otra terminal
- [x] **1.4** Swagger local abierto → contrato guardado en `coleccion/openapi-contrato.json`
- [x] **1.5** `GET /health` 200 con modo con-defectos

**Paso 2**
- [x] **2.1** Contrato pasado a la IA (prompt 1)
- [x] **2.2** 6 casos: 2 negativos (CASO-01, 02), límite (03), secuencia (04), idempotencia (05), formato de error (06)
- [x] **2.3** Revisados contra `responses`; lo dudoso fue a «Preguntas» (sección 4 del informe)
- [x] **2.4** Casos con solicitud, esperado y cita del contrato → informe, sección 1

**Paso 3** (eligió Bruno)
- [x] **3.B1** OpenAPI importado; colección en `clase-06/coleccion`
- [x] **3.B2** Entorno `local` con `baseUrl = http://localhost:4000`
- [x] **3.B3** Casos con aserciones en Tests
- [x] **3.P1** no aplica: eligió Bruno
- [x] **3.P2** no aplica: eligió Bruno
- [x] **3.P3** no aplica: eligió Bruno
- [x] **3.4** Aserciones pedidas a la IA (prompt 2)
- [x] **3.5** Esperados tomados del contrato, no de la respuesta
- [x] **3.6** `12-busqueda-remera.bru` con 2 aserciones (200 y lista)

**Paso 4**
- [x] **4.1** `resultados/coleccion.txt` (Bruno CLI contra localhost)
- [x] **4.2** Columna «obtenido» completa en el informe

**Paso 5**
- [x] **5.1** 2 diferencias elegidas (API-01, API-02)
- [x] **5.2** Textos armados con curl, respuesta y cita (prompt 3) → `issues-propuestos.md`
- [ ] **5.3** **Abrir los 2 issues en este fork** con la etiqueta `api` → FALTA (Jazid). Antes hay que activar Issues en *Settings › General › Features*.

**Paso 6**
- [x] **6.1** Perfil de carga en la sección 5 del informe
- [x] **6.2** La búsqueda responde 200 en localhost (colección)

**Paso 7**
- [x] **7.1** Script pedido a la IA (prompt 4)
- [x] **7.2** Lista de revisión: solo módulos k6, `BASE_URL` por env con localhost por defecto, `-e VUS`, rampa 10 s / 30 s / 5 s, `sleep(1)`, 2 `check`, umbrales `rate<0.01` y `p(95)<300` → `k6/carga.js`
- [x] **7.3** `clase-06/k6/carga.js`

**Paso 8**
- [x] **8.1** `k6/resultados/resumen-1-vu.txt` (p95 49.14 ms)
- [x] **8.2** `resumen-5-vu.txt` (p95 49.78 ms, línea base)
- [x] **8.3** `resumen-20-vu.txt` (p95 404.32 ms)
- [x] **8.4** `reporte-20-vu.html`

**Paso 9**
- [x] **9.1** Resúmenes pasados a la IA (prompt 5) y números revisados contra los archivos
- [x] **9.2** Conclusión con números y límites → informe, sección 5
- [ ] **9.3** **Issue `performance`** (falló p95 en 20 VU) → FALTA (Jazid). Texto PERF-01 en `issues-propuestos.md`.
- [ ] **9.4** PR abierto sin mergear → hecho (PR #1), pero **falta enlazar los issues** en la descripción cuando existan.

**Entrega final**
- [x] **F.1** `informe-api-y-carga.md` con las secciones 1 a 5
- [x] **F.2** colección, `coleccion.txt`, `carga.js` y `k6/resultados/`
- [ ] **F.3** 2 issues `api` + 1 `performance`, y PR abierto sin mergear → falta abrir los issues
- [ ] **F.4** (opcional) suite «API MiniModa» en Qase → CSV listo: `qase-api-minimoda.csv` (3 casos); falta importarlo en su Qase
