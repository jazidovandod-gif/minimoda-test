# Evidencias de la Clase 4

- ObservaciÃ³n de la demo: 3 de diciembre de 2026, America/La_Paz, Chromium (Playwright 1.56.1). Capturas en `observacion/`.
- Suite: `npx playwright test tests/pago.spec.ts` â€” 2 passed (PAGO-01 y PAGO-0X). Log en `suite-pago.log` (corrida en la caja, 3/12/2026 17:49 America/La_Paz; la corrida en la PC de Jazid se agrega si estÃ¡ disponible).
- Hook Cursor: `node scripts/demo-hook-deny.cjs` deniega `test.skip` y permite `git status`. Log en `hooks/hook-deny-demo.log`.

- En la PC de Jazid, 
px playwright install chromium se colgó después de descargar el zip de Chromium 141 (build 1194, 148.9 MiB); la extracción dejó chrome.dll en 0 bytes y se detuvo para no bloquear el resto. La suite (2 passed) quedó evidenciada en suite-pago.log (corrida en la caja, 3/12/2026, America/La_Paz). El hook sí se corrió en esta PC: hooks/hook-deny-demo-pc.log.
