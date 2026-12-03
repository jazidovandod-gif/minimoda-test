# CAPACIDADES.md — agente con MCP (Clase 2)

Práctica de TestingAI: conectar un agente a herramientas MCP y usarlo sobre la demo de MiniModa (https://minimoda-navy.vercel.app). Datos sintéticos.

## 1. Playwright MCP (oficial)

- Fuente: https://github.com/microsoft/playwright-mcp
- Para qué: que el agente abra el navegador, recorra tienda y carrito, y tome capturas.
- Cómo se conecta (Cursor): ver `.cursor/mcp.json.ejemplo` o el bloque de más abajo.
- Permisos: control de un navegador (navegar, clic, escribir, capturas). Conviene limitarlo a la demo de MiniModa.
- Estado en esta entrega: las capturas `evidencia/01-tienda.png` y `evidencia/02-carrito.png` se tomaron el 3 de diciembre de 2026 (America/La_Paz) contra la demo pública, con Chromium. Muestran `/tienda` (listado de prendas y «Agregar al carrito») y `/carrito` con «Body Manga Larga Estrellitas», cantidad 1 y total $ 8.500, sin recargar la pestaña (una recarga puede vaciar el carrito en esta demo).

## 2. MCP propio `casos-de-prueba` (Node, en este repo)

- Código: `mcp-casos-de-prueba/server.mjs` (stdio, JSON-RPC con `Content-Length`).
- Herramientas:
  - `listar_flujos` — tienda, carrito, checkout, registro.
  - `generar_casos` — escribe archivos Markdown en `casos/` (IDs `MCP-TDA-*`, `MCP-CAR-*`, `MCP-CHK-*`, `MCP-REG-*`).
- Sin dependencias de npm. Se puede usar con un cliente MCP o en modo directo:

```bash
node mcp-casos-de-prueba/server.mjs --listar
node mcp-casos-de-prueba/server.mjs --generar --flujo=todos
```

- Los casos de esta carpeta se generaron con esa herramienta el 3/12/2026 (America/La_Paz). Evidencia del intercambio MCP en `evidencia/03-mcp.png` y `evidencia/mcp-sesion.log`.

## Cómo conectar en Cursor (ejemplo)

```json
{
  "mcpServers": {
    "casos-de-prueba": {
      "command": "node",
      "args": ["clase-2-mcp/mcp-casos-de-prueba/server.mjs"],
      "env": { "CASOS_DIR": "clase-2-mcp/casos" }
    },
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

Después de agregar un MCP hay que cerrar y volver a abrir la CLI/herramienta para que lo tome.

## Límites

- No se usan datos reales ni secretos.
- Este MCP no ejecuta los casos: solo los genera. La ejecución queda para la persona o para un runner (por ejemplo, la Clase 4).
- No se publica nada en Telegram desde acá; el link al grupo lo pega Jazid cuando lo autorice.
