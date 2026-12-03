#!/usr/bin/env node
/**
 * MCP propio "casos-de-prueba" (stdio, JSON-RPC con encabezado Content-Length).
 * Herramientas:
 *   - listar_flujos
 *   - generar_casos
 *
 * Uso MCP: node server.mjs
 * Uso directo (sin cliente MCP): node server.mjs --generar --flujo=todos
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_CASOS = process.env.CASOS_DIR
  || path.resolve(__dirname, '..', 'casos');

const FLUJOS = {
  tienda: {
    titulo: 'Tienda',
    casos: [
      {
        id: 'MCP-TDA-01',
        titulo: 'La tienda lista prendas y permite agregar al carrito',
        precondiciones: 'Sesión nueva en https://minimoda-navy.vercel.app/tienda',
        pasos: [
          'Abrir /tienda',
          'Comprobar que hay al menos una prenda visible',
          'Pulsar «Agregar al carrito» en la primera prenda',
        ],
        esperado: 'Aparece el aviso «Listo, lo sumamos al carrito.» y el contador del carrito deja de ser 0.',
      },
      {
        id: 'MCP-TDA-02',
        titulo: 'Los filtros de categoría están visibles',
        precondiciones: 'Estar en /tienda',
        pasos: [
          'Abrir /tienda',
          'Revisar las categorías Todo, Bebé, Niña, Niño y Pre-teen',
        ],
        esperado: 'Las cinco categorías se muestran como opciones de filtro.',
      },
    ],
  },
  carrito: {
    titulo: 'Carrito',
    casos: [
      {
        id: 'MCP-CAR-01',
        titulo: 'El carrito muestra la prenda recién agregada',
        precondiciones: 'Agregar una prenda desde /tienda (sin recargar la pestaña)',
        pasos: [
          'Agregar una prenda al carrito',
          'Ir a /carrito sin recargar de cero la sesión',
          'Leer el listado y el total',
        ],
        esperado: 'Se ve la prenda, la cantidad 1 y un total mayor a $ 0. Botón o enlace «Finalizar compra».',
        nota: 'En la demo, recargar /carrito puede vaciar el carrito. El caso se recorre sin recarga completa.',
      },
      {
        id: 'MCP-CAR-02',
        titulo: 'Carrito vacío (sesión nueva o recarga)',
        precondiciones: 'Sesión nueva o recarga directa de /carrito',
        pasos: [
          'Abrir /carrito en una sesión sin ítems persistidos',
        ],
        esperado: 'Se muestra «Tu carrito está vacío.» y el total $ 0.',
      },
    ],
  },
  checkout: {
    titulo: 'Checkout',
    casos: [
      {
        id: 'MCP-CHK-01',
        titulo: 'Compra con datos sintéticos válidos',
        precondiciones: 'Formulario de /checkout visible. Datos sintéticos solamente.',
        pasos: [
          'Completar Nombre, Dirección, Email, País de envío, tarjeta, vencimiento y CVV de 3 dígitos',
          'Pulsar «Confirmar compra»',
        ],
        esperado: 'Mensaje que contiene «Compra confirmada» y un número de orden MM-…',
      },
      {
        id: 'MCP-CHK-02',
        titulo: 'CVV de 2 dígitos no confirma la compra',
        precondiciones: 'Formulario de /checkout visible',
        pasos: [
          'Completar el formulario con CVV = 12',
          'Pulsar «Confirmar compra»',
        ],
        esperado: 'No se confirma la compra. Se muestra «El CVV debe tener 3 o 4 dígitos.»',
      },
    ],
  },
  registro: {
    titulo: 'Registro',
    casos: [
      {
        id: 'MCP-REG-01',
        titulo: 'Alta con contraseña de 8 caracteres y edad 20',
        precondiciones: 'Abrir /registro. Datos sintéticos.',
        pasos: [
          'Completar nombre, email, contraseña de 8 caracteres, confirmación, edad 20, país y aceptar términos',
          'Pulsar «Crear cuenta»',
        ],
        esperado: 'Mensaje de registro exitoso (el copy exacto se confirma en la UI al ejecutar el caso).',
      },
    ],
  },
};

function listarFlujos() {
  return Object.entries(FLUJOS).map(([id, f]) => ({
    id,
    titulo: f.titulo,
    cantidad: f.casos.length,
  }));
}

function renderCaso(caso, flujo) {
  const pasos = caso.pasos.map((p, i) => `${i + 1}. ${p}`).join('\n');
  const nota = caso.nota ? `\n\nNota: ${caso.nota}` : '';
  return `# ${caso.id} — ${caso.titulo}

Flujo: ${flujo}
Precondiciones: ${caso.precondiciones}

## Pasos
${pasos}

## Esperado
${caso.esperado}${nota}
`;
}

function generarCasos({ flujo = 'todos', casosDir = DEFAULT_CASOS }) {
  const keys = flujo === 'todos' ? Object.keys(FLUJOS) : [flujo];
  if (keys.some((k) => !FLUJOS[k])) {
    throw new Error(`Flujo desconocido: ${flujo}. Válidos: ${Object.keys(FLUJOS).join(', ')} o todos`);
  }
  fs.mkdirSync(casosDir, { recursive: true });
  const escritos = [];
  const indice = [];
  for (const key of keys) {
    const grupo = FLUJOS[key];
    for (const caso of grupo.casos) {
      const file = path.join(casosDir, `${caso.id}.md`);
      fs.writeFileSync(file, renderCaso(caso, grupo.titulo), 'utf8');
      escritos.push({ id: caso.id, archivo: file });
      indice.push(`- [${caso.id}](${caso.id}.md) — ${caso.titulo} (${grupo.titulo})`);
    }
  }
  const indexPath = path.join(casosDir, 'README.md');
  const stamp = new Date().toLocaleString('es-BO', { timeZone: 'America/La_Paz' });
  fs.writeFileSync(indexPath, `# Casos generados por el MCP casos-de-prueba

Generados el ${stamp} (America/La_Paz) con la herramienta \`generar_casos\`.
Datos sintéticos. Destino: demo https://minimoda-navy.vercel.app

${indice.join('\n')}
`, 'utf8');
  return { casosDir, cantidad: escritos.length, archivos: escritos, indice: indexPath };
}

// --- MCP stdio ---
function send(msg) {
  const body = Buffer.from(JSON.stringify(msg), 'utf8');
  process.stdout.write(`Content-Length: ${body.length}\r\n\r\n`);
  process.stdout.write(body);
}

const tools = [
  {
    name: 'listar_flujos',
    description: 'Lista los flujos de MiniModa para los que este MCP puede generar casos de prueba.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'generar_casos',
    description: 'Genera archivos Markdown de casos de prueba de MiniModa en la carpeta casos/.',
    inputSchema: {
      type: 'object',
      properties: {
        flujo: {
          type: 'string',
          description: 'tienda, carrito, checkout, registro, o todos',
          enum: ['tienda', 'carrito', 'checkout', 'registro', 'todos'],
        },
      },
      additionalProperties: false,
    },
  },
];

async function handle(msg) {
  if (msg.method === 'initialize') {
    return {
      protocolVersion: '2024-11-05',
      capabilities: { tools: {} },
      serverInfo: { name: 'casos-de-prueba', version: '1.0.0' },
    };
  }
  if (msg.method === 'notifications/initialized' || msg.method === 'initialized') {
    return undefined;
  }
  if (msg.method === 'tools/list') {
    return { tools };
  }
  if (msg.method === 'tools/call') {
    const name = msg.params?.name;
    const args = msg.params?.arguments || {};
    if (name === 'listar_flujos') {
      const data = listarFlujos();
      return { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] };
    }
    if (name === 'generar_casos') {
      try {
        const result = generarCasos({ flujo: args.flujo || 'todos' });
        return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
      } catch (error) {
        return { isError: true, content: [{ type: 'text', text: String(error.message) }] };
      }
    }
    return { isError: true, content: [{ type: 'text', text: `Herramienta desconocida: ${name}` }] };
  }
  if (msg.method === 'ping') return {};
  throw new Error(`Método no soportado: ${msg.method}`);
}

async function serveStdio() {
  let buffer = Buffer.alloc(0);
  process.stdin.on('data', async (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    while (true) {
      const headerEnd = buffer.indexOf('\r\n\r\n');
      if (headerEnd === -1) break;
      const header = buffer.slice(0, headerEnd).toString('utf8');
      const match = header.match(/Content-Length:\s*(\d+)/i);
      if (!match) {
        buffer = buffer.slice(headerEnd + 4);
        continue;
      }
      const len = Number(match[1]);
      const start = headerEnd + 4;
      if (buffer.length < start + len) break;
      const json = buffer.slice(start, start + len).toString('utf8');
      buffer = buffer.slice(start + len);
      let msg;
      try { msg = JSON.parse(json); } catch { continue; }
      try {
        const result = await handle(msg);
        if (result !== undefined && msg.id !== undefined) {
          send({ jsonrpc: '2.0', id: msg.id, result });
        }
      } catch (error) {
        if (msg.id !== undefined) {
          send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: String(error.message) } });
        }
      }
    }
  });
}

const args = process.argv.slice(2);
if (args.includes('--generar') || args.includes('--listar')) {
  if (args.includes('--listar')) {
    console.log(JSON.stringify(listarFlujos(), null, 2));
  }
  if (args.includes('--generar')) {
    const flujoArg = args.find((a) => a.startsWith('--flujo='));
    const flujo = flujoArg ? flujoArg.split('=')[1] : 'todos';
    const result = generarCasos({ flujo });
    console.log(JSON.stringify(result, null, 2));
  }
} else {
  serveStdio();
}
