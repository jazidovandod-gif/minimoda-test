# AGENTS.md — prácticas TestingAI (Clase 4)

Estas reglas aplican a este repositorio, en especial a la práctica de checkout de MiniModa (`clase-04/`).

## Alcance

- Trabajá solo en este repo y contra la demo pública https://minimoda-navy.vercel.app
- Usá únicamente datos sintéticos. No uses datos reales ni secretos.
- No inventes copy, locators ni resultados de ejecución. Si no se vio en la UI, dejalo en A VERIFICAR.
- No instales paquetes desconocidos. El runner de esta práctica está en `clase-04/`.

## Tests

- No saltees tests (`test.skip`, `test.fixme`) para conseguir verde.
- Después de editar un test, corré Playwright: `cd clase-04 && npx playwright test tests/pago.spec.ts`
- El agente no debe asumir que una suite pasó si no hay log de ejecución.

## Idioma

- Respuestas y documentación de esta práctica en español.
