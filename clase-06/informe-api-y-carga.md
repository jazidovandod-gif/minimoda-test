# Clase 6 · Informe de pruebas de API y de carga

**API:** MiniModa API 1.0.0 · modo con-defectos · http://localhost:4000
**Herramientas:** Bruno CLI 4.4.0 · k6 v1.4.2 · IA usada: Cursor
**Fecha de las corridas:** 30 de noviembre de 2026, zona America/La_Paz (UTC-4)
**Entorno:** la API, Bruno y k6 corrieron en la misma máquina, siempre contra `http://localhost:4000`. No se usó la instancia en línea.

## 1. Casos

Los 6 casos (más la búsqueda del paso 3) están en `coleccion/`. Las solicitudes de «Preparación» crean los carritos e items que necesitan la secuencia, la idempotencia y el caso negativo de cantidad.

| id | tipo | solicitud | esperado (contrato) | cita del contrato | obtenido | ¿pasa? |
|---|---|---|---|---|---|---|
| CASO-01 | negativo | `GET /productos/999` | 404 con esquema Error (`codigo`, `mensaje`, `detalles`) | `paths./productos/{id}.get.responses.404` | 200 con `{"producto":null}` | No |
| CASO-02 | negativo | `POST /carritos/{id}/items` con `{"productoId":3,"cantidad":0}` | 400 con esquema Error (cantidad mínima 1) | `paths./carritos/{carritoId}/items.post.responses.400` y `components.schemas.NuevoItem.properties.cantidad.minimum` | 201 Created; el item queda con `cantidad: 0` y `precioUnitario` en string `"5600"` | No |
| CASO-03 | valor límite | `GET /productos?max=5600` | 200 e incluye los productos con precio ≤ 5600 (el producto 3 cuesta 5600) | `paths./productos.get.parameters` (`max`: «Precio máximo, inclusive») | 200, `total: 0`, `productos: []`. El producto 3 aparece recién con `max=5601` | No |
| CASO-04 | secuencia | `POST /carritos` → `POST /carritos/{id}/items` `{"productoId":3,"cantidad":1}` → `GET /carritos/{id}` | 201, 201 y 200; el carrito tiene el item; `precioUnitario` es number | `paths./carritos/{carritoId}.get.responses.200` y `components.schemas.ItemCarrito.properties.precioUnitario` (type `number`) | 200 y el item está (productoId 3, cantidad 1), pero `precioUnitario` llega como string `"5600"` | No (parcial: la secuencia funciona; falla el tipo) |
| CASO-05 | idempotencia | `POST /pedidos` dos veces con el mismo cuerpo y `Idempotency-Key: clase6-001` (después de armar el carrito con el producto 3) | La segunda devuelve el mismo pedido, con `Idempotent-Replayed: true`, y no crea otro | `paths./pedidos.post.description` y `paths./pedidos.post.responses.201` | Primera: 201, pedido `p-1`. Segunda: 201, mismo `id`, encabezado `Idempotent-Replayed: true`. `GET /pedidos` queda con `total: 1` | Sí |
| CASO-06 | formato de error | `POST /pedidos` con `email: "no-es-email"` y tarjeta de prueba `4111111111111111`, sobre un carrito con un item válido | 400 con esquema Error (`codigo` string, `mensaje` string, `detalles` array) | `paths./pedidos.post.responses.400`, `components.schemas.NuevoPedido.properties.email.format` y `components.schemas.Error` | 500 Internal Server Error con `{"mensaje":"Error interno."}` (faltan `codigo` y `detalles`) | No |
| búsqueda | (paso 3, endpoint de carga) | `GET /productos/buscar?q=remera` | 200 y `productos` es una lista | `paths./productos/buscar.get.responses.200` (schema `ResultadoBusqueda`) | 200, `productos` es un array (en esta corrida, total 2) | Sí |

## 2. Resultados de la colección

Comando: `cd clase-06/coleccion && bru run --env local > ../resultados/coleccion.txt`  
Resultado: 11 de 19 tests pasaron (7 de 12 solicitudes pasaron a nivel de request). Salida: `resultados/coleccion.txt`.

Que fallen aserciones es esperable: la API está en modo `con-defectos` y las diferencias con el contrato son el hallazgo de esta práctica. El caso de idempotencia y la búsqueda sí pasaron completos.

## 3. Issues

Los textos listos para abrir en este fork (no en el repo de la docente) están en [`issues-propuestos.md`](issues-propuestos.md). No los abrí yo: Jazid los carga a mano y después puede completar los números `#N` acá y en el PR.

Propuestos, con etiqueta `api`:

- **API-01** · `GET /productos/{id}` devuelve 200 con `producto: null` cuando el producto no existe
- **API-02** · `POST /pedidos` responde 500 y un Error incompleto si el email no es válido

Propuesto, con etiqueta `performance` (falló el umbral de p95 en la corrida de 20 VU):

- **PERF-01** · `GET /productos/buscar?q=remera` supera el p95 de 300 ms con 20 usuarios virtuales

Hallazgos extra (también contra el contrato, por si conviene abrir más issues) en la misma hoja.

## 4. Preguntas para el equipo

- El contrato describe el reintento idempotente (mismo pedido + encabezado `Idempotent-Replayed: true`), pero no fija el código de estado de esa segunda respuesta. En localhost llegó 201, igual que el alta. ¿Debería ser 201 o 200?
- `GET /pedidos` sin `limite` (y también con `?limite=10`) respondió `"limite": 1`. El contrato dice que el default de `limite` es 10 (`paths./pedidos.get.parameters`). ¿El default real es 1, o el parámetro se está ignorando? No lo tomé como uno de los dos issues principales; queda acá por si el equipo lo confirma.
- Si el contrato no define qué pasa cuando `precioUnitario` se serializa como string, igual el esquema de `ItemCarrito` lo declara `number`. Lo reporto como defecto en el CASO-04, no como pregunta.

## 5. Carga y conclusión

**Perfil:**

| Campo | Valor |
|---|---|
| Endpoint | `GET /productos/buscar` (parámetro `q=remera`) |
| Rampa | de 0 a N usuarios en 10 s |
| Sostenido | 30 s |
| Bajada | 5 s |
| Pausa entre acciones | 1 s |
| Usuarios | 1, 5 y 20 VU |
| Objetivo | `p(95) < 300 ms` y menos de 1 % de errores |
| Entorno | k6 v1.4.2 y la API en la misma máquina, `http://localhost:4000` |

Los números salen de `k6/resultados/resumen-1-vu.txt`, `resumen-5-vu.txt` y `resumen-20-vu.txt`. El reporte HTML de la corrida de 20 VU está en `k6/resultados/reporte-20-vu.html`.

| corrida | p90 | p95 | tasa de error | solicitudes por segundo | umbrales |
|---|---|---|---|---|---|
| 1 VU | 46.23 ms | 49.14 ms | 0.00 % (0/44) | 0.961 req/s | p95 ✓ · errores ✓ |
| 5 VU (línea base) | 48.37 ms | 49.78 ms | 0.00 % (0/185) | 4.042 req/s | p95 ✓ · errores ✓ |
| 20 VU | 397.17 ms | 404.32 ms | 0.00 % (0/579) | 12.698 req/s | p95 ✗ · errores ✓ |

Los dos `check` del script (estado 200 y `productos` es una lista) pasaron al 100 % en las tres corridas. k6 terminó la corrida de 20 VU con código 99 porque se cruzó el umbral de duración.

**Conclusión:** Con 1 VU el p95 fue 49.14 ms y con 5 VU (línea base) fue 49.78 ms, los dos por debajo del umbral de 300 ms y sin errores. Con 20 VU el p95 subió a 404.32 ms (p90 397.17 ms), por encima de los 300 ms, aunque la tasa de error se mantuvo en 0.00 % y los checks siguieron al 100 %. Entre 5 y 20 VU el p95 se multiplicó por unas 8 veces, mientras que las solicitudes por segundo solo pasaron de 4.04 a 12.70 (no escalaron en la misma proporción que los usuarios). Una hipótesis es que la API, al compartir CPU y red con k6 en la misma máquina, se satura cerca de los 20 VU; otra es que el propio proceso de Node entra en espera o en una cola interna. Para confirmar o descartar cada una haría falta repetir la corrida de 20 VU con k6 en otra máquina (o midiendo CPU de la API) y comparar el p95.

**Límites:** k6 y la API corrieron en la misma computadora, así que estos números sirven para comparar las tres corridas entre sí, no para predecir producción ni un entorno dedicado. Tampoco se midió otro endpoint, ni un perfil más largo, ni la API en modo `estable`.
