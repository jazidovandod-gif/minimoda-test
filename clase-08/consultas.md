# Clase 8 · SQL para QA: las 10 preguntas + el reto NoSQL

Base: «Base de práctica de MiniModa v1». La saqué de la página del kit (`practicas/clase-08/kit/index.html`, constante `DATASET`) y la ejecuté con SQLite 3 en la caja el 30/11/2026. Los datos están en [base-minimoda-v1.sql](base-minimoda-v1.sql). Tiene 40 clientes, 12 productos, 3 cupones, 183 pedidos y 291 items.

> La práctica pide pedirle cada consulta a **tu** agente, revisarla y ejecutarla en la página. Abajo están las consultas que escribí y revisé, con el resultado real. [PROPUESTA] Jazid puede repetirlas en la página con su agente para hacer el ejercicio él mismo y comparar.

| # | Pregunta | Consulta | Resultado |
|---|----------|----------|-----------|
| 1 | ¿Cuántos pedidos hay en total? | `SELECT COUNT(*) FROM pedidos;` | **183** |
| 2 | ¿Cuántos pedidos hay en cada estado? | `SELECT estado, COUNT(*) FROM pedidos GROUP BY estado;` | pagado 163 · cancelado 12 · pendiente 8 |
| 3 | ¿Cuántos clientes hay en cada ciudad? | `SELECT ciudad, COUNT(*) FROM clientes GROUP BY ciudad ORDER BY 2 DESC;` | La Plata 6, Mar del Plata 6, CABA 5, Montevideo 5, Neuquén 5, Rosario 5, Mendoza 3, Salta 2, Tucumán 2, Córdoba 1 |
| 4 | ¿Cuáles son los 5 productos más caros? | `SELECT nombre, precio FROM productos ORDER BY precio DESC LIMIT 5;` | Campera Puffer Rosa 74.000 · Zapatillas Urbanas Blancas 62.000 · Vestido Lino Arena 45.000 · Mochila Urbana Negra 41.000 · Jean Mom Celeste 38.000 |
| 5 | ¿Qué productos tienen stock negativo? | `SELECT id, nombre, stock_actual FROM productos WHERE stock_actual < 0;` | **Campera Puffer Rosa (id 7): −3** ⚠️ |
| 6 | ¿Cuántos pedidos usaron cada cupón y cuántos ninguno? | `SELECT COALESCE(cupon,'(sin cupón)'), COUNT(*) FROM pedidos GROUP BY cupon;` | sin cupón 110 · MODA15 44 · CYBER20 19 · BIENVENIDA10 10 |
| 7 | ¿Cuánto se cobró en total en los pedidos pagados? | `SELECT SUM(total) FROM pedidos WHERE estado='pagado';` | **$ 9.607.845** (163 pedidos) |
| 8 | ¿Qué cliente gastó más (solo pagados)? | `SELECT c.nombre, SUM(p.total) g FROM pedidos p JOIN clientes c ON c.id=p.cliente_id WHERE p.estado='pagado' GROUP BY c.id ORDER BY g DESC LIMIT 1;` | Micaela Romero (id 17): $ 629.900 en 7 pedidos |
| 9 | ¿Producto más vendido en unidades (solo pagados)? | `SELECT pr.nombre, SUM(i.cantidad) u FROM items i JOIN pedidos p ON p.id=i.pedido_id JOIN productos pr ON pr.id=i.producto_id WHERE p.estado='pagado' GROUP BY pr.id ORDER BY u DESC LIMIT 1;` | Jean Mom Celeste: 32 unidades |
| 10 | ¿Algún pago_ref en más de un pedido pagado? | `SELECT pago_ref, COUNT(*), GROUP_CONCAT(id) FROM pedidos WHERE estado='pagado' GROUP BY pago_ref HAVING COUNT(*)>1;` | **Sí: PAY-7F3K9Q en los pedidos 1083 y 1084** ⚠️ |

Revisión de las trampas:
- P7, P8 y P9 filtran por `estado='pagado'`. Sin ese filtro se suman los cancelados y los pendientes.
- En la P10, si no se filtra por pagado, aparece además PAY-Q2WM8C (1150 pagado y 1151 cancelado). [PROPUESTA] Es una pregunta para el equipo, no un defecto confirmado.

## Reto extra NoSQL

La colección se arma igual que en la página (función `armarDocs`): cada pedido lleva adentro `cliente` e `items`. Los resultados los obtuve con el SQL equivalente sobre la misma base.

| # | Pregunta | Consulta NoSQL | Resultado (_id) |
|---|----------|----------------|-----------------|
| 1 | Pedidos cancelados de clientes de Montevideo | `db.pedidos.find({ "cliente.ciudad": "Montevideo", estado: "cancelado" })` | 1159, 1183 |
| 2 | Pedidos cancelados que incluyen «Jean Mom Celeste» | `db.pedidos.find({ estado: "cancelado", "items.producto": "Jean Mom Celeste" })` | 1010, 1034, 1183 |
| 3 | Pedidos pagados desde la app con total > $150.000 | `db.pedidos.find({ estado: "pagado", canal: "app", total: { $gt: 150000 } })` | 1058 (183.000), 1156 (169.000). El 1066 (152.000) es **web**, no entra |

[A VERIFICAR] No ejecuté estas consultas NoSQL en la página (`#n-ejecutar`). Conviene que Jazid las pegue ahí y confirme los `_id`.
