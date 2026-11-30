# Issues propuestos · Clase 6

Estos textos están listos para abrirlos **en este fork** (`jazidovandod-gif/minimoda-test`), no en el repo de la docente ni por Telegram. Hay que crear antes las etiquetas `api` y `performance` si el repo todavía no las tiene.

Cuando existan los números (`#N`), conviene anotarlos en `informe-api-y-carga.md` y en la descripción del PR.

---

## API-01 · etiqueta `api`

**Título:** GET /productos/{id} devuelve 200 con `producto: null` cuando el producto no existe

**Pasos para reproducir**

```bash
curl -i http://localhost:4000/productos/999
```

API: MiniModa API 1.0.0, modo `con-defectos`, levantada en local.

**Resultado esperado (contrato):** 404 con el esquema Error (`codigo`, `mensaje`, `detalles`).
Cita: `paths./productos/{id}.get.responses.404` («No existe un producto con ese id»).

**Resultado obtenido:** 200 OK con `{"producto":null}`.

**Impacto:** quien consume la API no puede distinguir un producto existente de uno que no está: trata un 200 como éxito y puede mostrar o guardar un producto vacío. Un cliente que solo mira el código de estado no entra por el camino de «no encontrado».

**Entorno:** MiniModa API 1.0.0, modo con-defectos, http://localhost:4000.
**Severidad propuesta:** alta. El contrato es explícito (404) y el código 200 cambia el flujo de cualquier cliente.

---

## API-02 · etiqueta `api`

**Título:** POST /pedidos responde 500 y un Error incompleto si el email no es válido

**Pasos para reproducir**

```bash
# 1. Crear un carrito y agregarle un producto
curl -s -X POST http://localhost:4000/carritos
# Usar el id devuelto (ejemplo: c-1)
curl -s -X POST http://localhost:4000/carritos/c-1/items \
  -H 'Content-Type: application/json' \
  -d '{"productoId":3,"cantidad":1}'

# 2. Confirmar el pedido con un email que no cumple el formato
curl -i -X POST http://localhost:4000/pedidos \
  -H 'Content-Type: application/json' \
  -d '{"carritoId":"c-1","email":"no-es-email","tarjeta":"4111111111111111"}'
```

**Resultado esperado (contrato):** 400 con el esquema Error (`codigo` string, `mensaje` string, `detalles` array).
Citas: `paths./pedidos.post.responses.400` («Cuerpo inválido (email, tarjeta, país o carrito vacío)»), `components.schemas.NuevoPedido.properties.email.format` (`email`) y `components.schemas.Error` (required: `codigo`, `mensaje`, `detalles`).

**Resultado obtenido:** 500 Internal Server Error con `{"mensaje":"Error interno."}`. Faltan `codigo` y `detalles`.

**Impacto:** una validación de entrada termina en error interno. El cliente no sabe qué campo corregir y un monitor de errores puede disparar alertas de 500 ante un dato inválido. Además, el cuerpo no cumple el esquema Error, así que un cliente que espera esos tres campos falla al parsearlo.

**Entorno:** MiniModa API 1.0.0, modo con-defectos, http://localhost:4000.
**Severidad propuesta:** alta. Un 500 por un email mal formado es una falla de validación no controlada, no un caso de borde menor.

---

## PERF-01 · etiqueta `performance`

**Título:** GET /productos/buscar?q=remera supera el p95 de 300 ms con 20 usuarios virtuales

**Perfil de carga** (corridas solo contra `http://localhost:4000`)

| Campo | Valor |
|---|---|
| Endpoint | `GET /productos/buscar?q=remera` |
| Rampa | 0 a N VU en 10 s |
| Sostenido | 30 s |
| Bajada | 5 s |
| Pausa | 1 s entre iteraciones |
| Umbrales | `http_req_duration` p(95) < 300 ms y `http_req_failed` rate < 1 % |

**Números** (k6 v1.4.2, MiniModa API 1.0.0 modo con-defectos, misma máquina; archivos en `clase-06/k6/resultados/`):

| corrida | p90 | p95 | tasa de error | req/s | umbrales |
|---|---|---|---|---|---|
| 1 VU | 46.23 ms | 49.14 ms | 0.00 % | 0.961 | ambos ✓ |
| 5 VU (línea base) | 48.37 ms | 49.78 ms | 0.00 % | 4.042 | ambos ✓ |
| 20 VU | 397.17 ms | 404.32 ms | 0.00 % | 12.698 | p95 ✗, errores ✓ |

La corrida de 20 VU terminó con código 99 (`thresholds on metrics 'http_req_duration' have been crossed`). Los checks (200 y `productos` es una lista) pasaron al 100 % en las tres corridas. Reporte HTML: `clase-06/k6/resultados/reporte-20-vu.html`.

**Impacto:** bajo 20 usuarios virtuales el endpoint deja de cumplir el objetivo de latencia acordado, aunque no haya errores funcionales.

**Entorno:** k6 y la API en la misma computadora, http://localhost:4000. Sirve para comparar corridas, no para predecir producción.
**Severidad propuesta:** media. El servicio responde bien (0 % de errores), pero no cumple el umbral de p95 que fijó la práctica.

---

## Hallazgos adicionales (opcionales)

No forman parte de los 2 issues `api` pedidos por la guía. Quedan acá por si se quieren abrir después.

### Extra A · POST /carritos/{id}/items acepta cantidad 0

```bash
curl -i -X POST http://localhost:4000/carritos/c-1/items \
  -H 'Content-Type: application/json' \
  -d '{"productoId":3,"cantidad":0}'
```

Esperado: 400 (`NuevoItem.cantidad.minimum = 1`, `paths./carritos/{carritoId}/items.post.responses.400`).
Obtenido: 201 con el item en el carrito (`cantidad: 0`).
Severidad propuesta: alta (se guarda un item que el esquema no admite).

### Extra B · GET /productos?max=5600 no es inclusivo

```bash
curl -s 'http://localhost:4000/productos?max=5600'
```

Esperado: productos con precio ≤ 5600 (el 3 cuesta 5600). Cita: descripción de `max` en `paths./productos.get.parameters` («inclusive»).
Obtenido: `total: 0`. El producto 3 aparece con `max=5601`.
Severidad propuesta: media (el filtro de precio excluye el borde que el contrato incluye).

### Extra C · `precioUnitario` llega como string

En `GET /carritos/{id}` e items, `precioUnitario` es `"5600"` (string) y no un number. Cita: `components.schemas.ItemCarrito.properties.precioUnitario` (type `number`).
Severidad propuesta: media (rompe clientes que suman o comparan el campo como número).

### Extra D · `GET /pedidos` ignora o no aplica el `limite` default 10

Sin `limite` y con `?limite=10` la respuesta trajo `"limite": 1`. El contrato declara default 10. Pendiente de confirmación (está también en «Preguntas para el equipo» del informe).
