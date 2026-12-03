const fs = require('node:fs');
const path = require('node:path');

function deny(reason) {
  process.stdout.write(JSON.stringify({
    permission: 'deny',
    user_message: reason,
    agent_message: reason
  }) + '\n');
}

function allow() {
  process.stdout.write(JSON.stringify({ permission: 'allow' }) + '\n');
}

try {
  const event = JSON.parse(fs.readFileSync(0, 'utf8'));
  const tool = event.tool_name || '';
  const input = event.tool_input || {};
  const command = String(event.command || input.command || '');

  if (event.command && !tool) {
    if (/\brm\s+-rf\b|\bgit\s+push\s+.*--force\b|\btest\.skip\b|\btest\.fixme\b/.test(command)) {
      deny('Comando bloqueado por el hook de Cursor (destructivo o intento de saltear un test).');
      process.exit(0);
    }
    allow();
    process.exit(0);
  }

  if (tool === 'Shell' || /shell/i.test(tool)) {
    if (/\btest\.skip\b|\btest\.fixme\b/.test(command)) {
      deny('No saltees tests para conseguir verde.');
      process.exit(0);
    }
    allow();
    process.exit(0);
  }

  if (tool === 'Write' || tool === 'Edit' || tool === 'StrReplace' || tool === 'Delete') {
    const root = process.env.CURSOR_PROJECT_DIR || process.cwd();
    const file = path.resolve(root, input.path || input.file_path || input.filePath || '.');
    const relative = path.relative(root, file).replace(/\\/g, '/');
    const inTests = /(^|\/)tests\//.test(relative) || /(^|\/)tests$/.test(relative);
    const text = String(input.contents ?? input.content ?? input.new_string ?? input.newString ?? '');
    const editsText = Array.isArray(input.edits)
      ? input.edits.map((e) => String(e.new_string || e.newString || '')).join('\n')
      : '';
    const blob = `${text}\n${editsText}`;
    if (inTests && /test\s*\.\s*(skip|fixme)\b/.test(blob)) {
      deny('No saltees tests para conseguir verde.');
      process.exit(0);
    }
  }

  allow();
} catch (error) {
  deny(`Entrada de hook inválida: detené la acción y revisá la configuración. (${error.message})`);
}
