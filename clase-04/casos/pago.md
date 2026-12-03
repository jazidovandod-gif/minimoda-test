# Casos de pago — checkout MiniModa

Demo observada: https://minimoda-navy.vercel.app/checkout  
Datos: sintéticos, sin pagos reales.  
Observación: 3 de diciembre de 2026, America/La_Paz, Chromium (Playwright 1.56.1).  
Los textos de resultado se cerraron después de verlos en pantalla (ya no quedan en A VERIFICAR).

## Campos del formulario (observados)

| Campo | Cómo se localiza | Notas |
|-------|------------------|-------|
| Nombre | label «Nombre» | obligatorio |
| Dirección | label «Dirección» | obligatorio |
| Email | label «Email» | obligatorio |
| País de envío | label «País de envío» | select; se usó «Argentina» |
| Número de tarjeta | label «Número de tarjeta» | placeholder «16 dígitos» |
| Vencimiento (MM/AA) | label «Vencimiento (MM/AA)» | placeholder «MM/AA» |
| CVV | label «CVV» | placeholder «3 o 4 dígitos» |
| Confirmar compra | botón «Confirmar compra» | type=submit |

## PAGO-01 — compra válida

- **Precondiciones:** sesión nueva en la demo pública. Entrar a `/tienda`, agregar una prenda al carrito y abrir `/checkout`.
- **Datos sintéticos:**
  - Nombre: Ana Prueba
  - Dirección: Av. Demo 123
  - Email: ana.prueba@example.com
  - País de envío: Argentina
  - Número de tarjeta: 4111111111111111
  - Vencimiento: 12/28
  - CVV: 123
- **Pasos:** completar el formulario y pulsar «Confirmar compra».
- **Esperado (confirmado el 3/12/2026, America/La_Paz):** aparece un mensaje que contiene «Compra confirmada» y un número de orden con formato `MM-` + dígitos. Ejemplo observado: «✅ Compra confirmada. Orden MM-854570. Envío a Argentina: $ 3.500. Te enviamos un email de confirmación (ver Bandeja).» El número de orden cambia en cada compra; el test comprueba el patrón, no un número fijo.

## PAGO-0X — CVV con 2 dígitos (12)

- **Precondiciones:** las mismas que PAGO-01, con el formulario visible en `/checkout`.
- **Datos sintéticos:** iguales a PAGO-01, salvo CVV = `12`.
- **Pasos:** completar el formulario y pulsar «Confirmar compra».
- **Esperado (confirmado el 3/12/2026, America/La_Paz):** no se confirma la compra. Se muestra «El CVV debe tener 3 o 4 dígitos.» También apareció «Revisá los campos marcados.»
