# AGENTS.md — tests del checkout

Estas reglas se suman a las de la raíz cuando se trabaja en `tests/`.

- Localizá la UI con `getByRole` y `getByLabel`. Evitá CSS frágil y `page.locator('#id')` salvo que no haya rol o label.
- No uses `waitForTimeout`. Esperá condiciones (`expect`, `toBeVisible`, etc.).
- El nombre de cada test debe incluir el ID del caso (`PAGO-01`, `PAGO-0X`, …).
- Las assertions tienen que comprobar el resultado en la UI (mensaje de confirmación o de error). La URL sola no alcanza.
- La demo pública de MiniModa está permitida como `baseURL`.
- Datos sintéticos solamente. No saltees tests.
