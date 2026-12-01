# Clase 8 · Defectos para cargar en Qase (Defects › Create new defect)

Cada consulta se ejecutó en SQLite sobre la base v1 del kit (30/11/2026). Jazid los carga en **su** Qase: yo no los cargué.
Las prioridades sugeridas son [PROPUESTA].

---
## D1 · La Campera Puffer Rosa tiene stock negativo (−3)
- **Severity:** Major
- **Entorno:** página de práctica de MiniModa, dataset v1.
- **Requisito:** regla 5. No se vende más de lo que hay: `stock_actual` nunca es negativo.
- **Pasos:** abrir la página, pegar la consulta y tocar «Ejecutar».
- **Esperado:** 0 filas.
- **Obtenido:** 1 fila. id 7, MM-CAM-07, `stock_actual = -3`. El stock inicial era 12 y se vendieron 15 unidades en pedidos pagados.
- **Evidencia:**
```sql
SELECT id, sku, nombre, stock_inicial, stock_actual FROM productos WHERE stock_actual < 0;
```
- **Hipótesis:** el checkout no valida el stock antes de confirmar.
- **Prioridad sugerida:** alta.

## D2 · Un mismo pago (PAY-7F3K9Q) cobró dos pedidos
- **Severity:** Critical
- **Requisito:** regla 4. Un `pago_ref` corresponde a un solo pedido.
- **Obtenido:** los pedidos 1083 y 1084 (cliente 14, app 2.4.0, $62.000 cada uno, creados con 3 s de diferencia: 2026-11-12 00:32:18 y 00:32:21 UTC) comparten PAY-7F3K9Q y los dos están pagados.
```sql
SELECT pago_ref, COUNT(*) n, GROUP_CONCAT(id) FROM pedidos WHERE estado='pagado' GROUP BY pago_ref HAVING COUNT(*)>1;
```
- **Hipótesis:** doble envío o doble clic sin idempotencia en la app 2.4.0.
- **Prioridad sugerida:** alta.

## D3 · CYBER20 no aplicó descuento dentro de su vigencia (4 pedidos)
- **Severity:** Major
- **Requisito:** regla 6. CYBER20 vale hasta el 15/11 a las 23:59 de Argentina, que son las 02:59:59 UTC del 16/11.
- **Obtenido:** los pedidos 1130, 1131, 1132 y 1133, creados entre las 00:18 y las 02:37 UTC del 16/11 (todavía 15/11 en Argentina), tienen `descuento = 0`.
```sql
SELECT id, creado_en, subtotal, descuento FROM pedidos
WHERE cupon='CYBER20' AND descuento=0
  AND creado_en BETWEEN '2026-11-13 03:00:00' AND '2026-11-16 02:59:59';
```
- **Hipótesis:** la vigencia se corta en UTC y no en la hora de Argentina.
- **Prioridad sugerida:** media.

## D4 · Descuento calculado sobre subtotal + envío (22 pedidos)
- **Severity:** Normal
- **Requisito:** regla 1. El descuento es un % **del subtotal** y el envío no tiene descuento.
- **Obtenido:** en 22 pedidos con cupón, `descuento = round((subtotal + envio) × %)`. Ejemplo: pedido 1090, BIENVENIDA10, subtotal 6.500 y envío 3.500, con descuento 1.000. Lo esperado era 650.
```sql
SELECT p.id, p.cupon, p.subtotal, p.envio, p.descuento,
       ROUND(p.subtotal*c.porcentaje/100.0) AS esperado
FROM pedidos p JOIN cupones c ON c.codigo=p.cupon
WHERE p.descuento > 0 AND p.descuento <> ROUND(p.subtotal*c.porcentaje/100.0);
```
- **Prioridad sugerida:** media.

## D5 · Hay clientes sin email (2 de 40)
Es el modelo de la propia página, y lo confirmé: los clientes 9 (Martina Acosta) y 27 (Daniela Aguirre) tienen `email` en NULL.
```sql
SELECT id, nombre, email, ciudad FROM clientes WHERE email IS NULL OR email = '';
```

## A preguntar (no cargar como defecto todavía)
- Hay pedidos con CYBER20 **después** de la vigencia (1134 y 1137) con descuento 0. El sistema no aplicó el cupón, pero sí lo guardó en el pedido. ¿Debería rechazarse el código?
- Hay 12 pedidos cancelados con `pago_ref`, y PAY-Q2WM8C aparece en un pedido pagado (1150) y en uno cancelado (1151). ¿Se reintentó el pago?

Verifiqué lo que no es defecto: `total = subtotal − descuento + envio` se cumple en los 183 pedidos, el envío respeta la regla de $60.000 en todos y la suma de los items coincide con el subtotal en todos.
