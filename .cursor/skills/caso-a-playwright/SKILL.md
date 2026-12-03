---
name: caso-a-playwright
description: Convierte un caso confirmado del checkout de MiniModa en un test de Playwright.
---

# caso-a-playwright

Entrada: ID del caso, precondiciones, pasos, datos sintéticos y el resultado ya observado en la UI.

1. Leé `AGENTS.md` de la raíz, `clase-04/tests/AGENTS.md` (o `tests/AGENTS.md` si el workspace es `clase-04/`) y el caso indicado en `casos/pago.md` o `clase-04/casos/pago.md`.
2. Separá lo confirmado de lo que siga en A VERIFICAR. Si falta el copy exacto, pedilo; no lo inventes.
3. Proponé el test con `getByRole` / `getByLabel`, sin `waitForTimeout` ni `test.skip`.
4. Conservá el ID en el nombre del test e incluí assertions del resultado en la UI (no alcanza con la URL).
5. Mostrá el diff y explicá qué comprueba cada assertion.
6. Indicá el comando para correr la suite (`cd clase-04 && npx playwright test tests/pago.spec.ts`). Correla solo si los permisos lo permiten; si no, informalo.

Salida esperada: `clase-04/tests/pago.spec.ts` (o `tests/pago.spec.ts`), evidencia de ejecución y dudas en A VERIFICAR.

Nunca inventes copy, locators ni resultados de ejecución.
