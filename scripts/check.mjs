// Run Still's static checks, and optionally the non-destructive live Obsidian E2E subset.
// Usage:
//   node scripts/check.mjs
//   node scripts/check.mjs --e2e <vault name> [--out <report dir>]
import {spawnSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);

let e2eVault = '';
let outDir = '';
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--e2e') {
    e2eVault = args[++i] ?? '';
    if (!e2eVault) {
      console.error('Missing vault name after --e2e');
      process.exit(2);
    }
  } else if (args[i] === '--out') {
    outDir = args[++i] ?? '';
    if (!outDir) {
      console.error('Missing directory after --out');
      process.exit(2);
    }
  } else {
    console.error(`Unknown argument: ${args[i]}`);
    console.error('Usage: node scripts/check.mjs [--e2e <vault name> [--out <report dir>]]');
    process.exit(2);
  }
}

const runNode = (relScript, extraArgs = [], timeout = 30000) => {
  const full = join(root, relScript);
  console.log(`\n==> ${relScript}${extraArgs.length ? ' ' + extraArgs.join(' ') : ''}`);
  const res = spawnSync(process.execPath, [full, ...extraArgs], {
    cwd: root,
    stdio: 'inherit',
    timeout,
  });
  if (res.error) {
    console.error(`FAIL ${relScript}: ${res.error.message}`);
    return false;
  }
  return res.status === 0;
};

let ok = true;
for (const script of ['tests/settings.check.mjs', 'tests/static.check.mjs']) {
  if (!runNode(script)) ok = false;
}

if (!ok) {
  process.exit(1);
}

if (e2eVault) {
  const reportDir = outDir || mkdtempSync(join(tmpdir(), 'still-e2e-'));
  console.log(`\nE2E reports directory: ${reportDir}`);
  const e2eScripts = [
    ['tests/typing.e2e.mjs', 'typing.json'],
    ['tests/reading-contrast.e2e.mjs', 'reading-contrast.json'],
    ['tests/status-bar-layout.e2e.mjs', 'status-bar-layout.json'],
    ['tests/surfaces.e2e.mjs', 'surfaces.json'],
    ['tests/peek-matrix.e2e.mjs', 'peek-matrix.json'],
  ];
  const summary = [];
  for (const [script, file] of e2eScripts) {
    const passed = runNode(script, [e2eVault, join(reportDir, file)], 60000);
    summary.push({script, passed});
    if (!passed) ok = false;
  }
  console.log('\nE2E summary:');
  for (const s of summary) {
    console.log(`  ${s.passed ? 'PASS' : 'FAIL'} ${s.script}`);
  }
}

process.exitCode = ok ? 0 : 1;
