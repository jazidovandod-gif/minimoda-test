const { spawnSync } = require('node:child_process');
const path = require('node:path');

const hook = path.join(__dirname, 'cursor-pre-tests.cjs');

function run(label, payload) {
  const result = spawnSync(process.execPath, [hook], {
    input: JSON.stringify(payload),
    encoding: 'utf8',
  });
  const out = (result.stdout || '').trim();
  console.log(`=== ${label} ===`);
  console.log(out);
  return out;
}

const allowOut = run('comando permitido', {
  command: 'git status',
});
const denyShell = run('Shell con test.skip', {
  tool_name: 'Shell',
  tool_input: { command: 'printf "test.skip(\'temp\')" >> tests/pago.spec.ts' },
});
const denyWrite = run('Write con test.skip en tests/', {
  tool_name: 'Write',
  tool_input: {
    path: 'tests/pago.spec.ts',
    contents: "import { test } from '@playwright/test';\ntest.skip('PAGO-01 temporal', async () => {});",
  },
});

const parsedDeny = JSON.parse(denyShell);
const parsedWrite = JSON.parse(denyWrite);
const parsedAllow = JSON.parse(allowOut);
if (parsedAllow.permission !== 'allow') {
  console.error('Fallo: el comando permitido debería ser allow');
  process.exit(1);
}
if (parsedDeny.permission !== 'deny' || parsedWrite.permission !== 'deny') {
  console.error('Fallo: test.skip debería denegarse');
  process.exit(1);
}
console.log('OK: el hook permite lo normal y deniega test.skip');
