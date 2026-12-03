# Clase 4 — checkout repetible con Playwright

Práctica de TestingAI (AcademiaQA): automatizar el checkout de la demo pública de MiniModa.

## Cómo correr los tests

```bash
cd clase-04
npm ci
npx playwright install chromium
npx playwright test tests/pago.spec.ts
```

Los tests le pegan a https://minimoda-navy.vercel.app (no hace falta el código de la tienda).

## Qué incluye

- `tests/pago.spec.ts` — PAGO-01 (compra válida) y PAGO-0X (CVV 12)
- `casos/pago.md` — casos con copy confirmado en la UI
- `AGENTS.md` (raíz del repo y de esta carpeta) + `tests/AGENTS.md`
- Skill Cursor `caso-a-playwright` en `.cursor/skills/`
- Hooks Cursor que deniegan `test.skip` (`.cursor/hooks.json` + `scripts/cursor-pre-tests.cjs`)
- `docs/evaluacion-playwright-mcp.md` — evaluación sin instalar el MCP

Para ver el hook denegar `test.skip` sin abrir la CLI:

```bash
cd clase-04
node scripts/demo-hook-deny.cjs
```

## Nota sobre el repo

El PDF de la práctica dice trabajar en el repo de prácticas del alumno y no hacer un fork de `minimoda-test` (ese repo es el ejemplo de referencia). En este curso las demás clases ya se entregaron en el fork `jazidovandod-gif/minimoda-test`, así que esta práctica quedó en la carpeta `clase-04/` de ese mismo fork, en la rama `practica/clase4-checkout`, con un `package.json` propio.
