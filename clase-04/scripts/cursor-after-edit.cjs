const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function findPlaywrightRoot(start) {
  const direct = path.join(start, 'package.json');
  if (fs.existsSync(direct)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(direct, 'utf8'));
      if ((pkg.devDependencies && pkg.devDependencies['@playwright/test']) ||
          (pkg.dependencies && pkg.dependencies['@playwright/test'])) {
        return start;
      }
    } catch { /* ignore */ }
  }
  const nested = path.join(start, 'clase-04');
  if (fs.existsSync(path.join(nested, 'package.json'))) return nested;
  return start;
}

try {
  const event = JSON.parse(fs.readFileSync(0, 'utf8'));
  const start = process.env.CURSOR_PROJECT_DIR || process.cwd();
  const file = path.resolve(start, event.file_path || event.tool_input?.path || event.tool_input?.file_path || '.');
  const relative = path.relative(start, file).replace(/\\/g, '/');
  if (!/(^|\/)tests\/.+\.(ts|js|tsx|jsx)$/.test(relative)) {
    process.stdout.write('{}\n');
    process.exit(0);
  }
  const cwd = findPlaywrightRoot(start);
  const result = spawnSync('npx', ['playwright', 'test', 'tests/pago.spec.ts'], {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (result.error || result.status !== 0) {
    console.error('La suite no terminó en verde. Revisá el reporte y el diff.');
    process.exit(2);
  }
  process.stdout.write('{}\n');
} catch {
  console.error('No se pudo validar afterFileEdit.');
  process.exit(2);
}
