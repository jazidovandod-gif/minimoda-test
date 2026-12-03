# Clase 2 — conexión con MCP

Carpeta de entrega de la práctica: Playwright MCP + un MCP propio en Node que genera casos de MiniModa.

- `CAPACIDADES.md` — qué puede hacer el agente con cada MCP
- `mcp-casos-de-prueba/` — servidor MCP propio
- `casos/` — casos generados por ese MCP
- `evidencia/01-tienda.png`, `02-carrito.png`, `03-mcp.png`

```bash
cd clase-2-mcp
node mcp-casos-de-prueba/server.mjs --generar --flujo=todos
```
