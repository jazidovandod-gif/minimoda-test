# Evaluación de Playwright MCP (sin instalar)

Práctica de la Clase 4 — 3 de diciembre de 2026, America/La_Paz.

## Fuente

- Repositorio oficial: https://github.com/microsoft/playwright-mcp
- No confundir con el **runner** de Playwright (`@playwright/test`), que sí se usa en `clase-04/` para ejecutar `tests/pago.spec.ts`.
- Playwright MCP es un servidor MCP que le da al agente herramientas de navegador (abrir páginas, hacer clic, tomar capturas, etc.).

## Permisos que implicaría

Si se instalara y se conectara a la CLI (Cursor, Claude o Codex), el agente pasaría a tener, en la práctica:

- Control de un navegador (navegar, escribir, pulsar, leer el DOM).
- Acceso a la UI de la demo y, según la configuración, a otras URLs que el agente decida abrir.
- Posibilidad de tomar capturas y, en algunos modos, persistir sesión o estado del navegador.

Esas herramientas quedan fuera del runner de tests: operan en un navegador “vivo” dirigido por el agente, no por `pago.spec.ts`.

## Tres beneficios

1. El agente puede explorar el checkout y anotar copy/locators sin que yo le pegue el HTML a mano.
2. Sirve para contrastar un caso de `casos/pago.md` contra la UI actual antes de escribir o actualizar un test.
3. Puede ayudar a reproducir un fallo puntual (por ejemplo, un mensaje de CVV) y dejar una captura como evidencia.

## Tres riesgos

1. Amplía el alcance del agente: podría salir de la demo de MiniModa e interactuar con otros sitios si no hay una allowlist estricta.
2. Suma otra superficie de permisos (navegador, capturas, posible estado de sesión) además de las tools ya disponibles en la CLI.
3. Un flujo “a mano” por MCP no reemplaza un test repetible: puede pasar una vez en el chat y no quedar anclado en `tests/pago.spec.ts`.

## Decisión

**No instalar Playwright MCP para esta práctica de la Clase 4.**

El objetivo de la clase es un test repetible en el repo (`PAGO-01` y `PAGO-0X`), con reglas, skill y un hook que frena `test.skip`. El runner de Playwright alcanza para eso. La exploración del checkout se hizo observando la demo y dejó evidencia en `clase-04/casos/pago.md` y en `clase-04/evidencias/observacion/`.

No instalar es una conclusión válida de este paso. Si más adelante se necesita exploración interactiva (por ejemplo, la práctica de MCP de la Clase 2), se puede reevaluar con una allowlist limitada a `https://minimoda-navy.vercel.app`.
