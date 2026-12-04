import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cli = path.join(root, 'node_modules', '@playwright', 'test', 'cli.js');
function usage() {
  console.error('Usage: npm run test:asm10 -- [all|functions|student-id] [--grep pattern] [--list]');
  process.exit(2);
}

let parsed;
try {
  parsed = parseArgs({
    allowPositionals: true,
    options: { list: { type: 'boolean' }, grep: { type: 'string' } },
  });
} catch {
  usage();
}
const [scope = 'all'] = parsed.positionals;
const { list, grep } = parsed.values;
const directory = /^\d{8}$/.test(scope)
  ? fs.readdirSync(path.join(root, 'test-scripts')).find(name => name.startsWith(scope + '_') && name.endsWith('_TestScripts'))
  : undefined;
const validScope = scope === 'all' || scope === 'functions' || directory;
if (!validScope || parsed.positionals.length > 1 || grep === '') usage();
if (!fs.existsSync(cli)) {
  console.error('Playwright is missing. Run npm ci and npx playwright install chromium.');
  process.exit(2);
}
const selected = scope === 'functions' ? ['_F(?:0[1-9]|1[0-5])\\.spec\\.ts$'] : directory ? [directory] : [];
const stamp = new Date().toISOString().replace(/[-:.]/g, '');
const runId = `${stamp}-${process.pid}`;
const dir = path.join(root, 'test-results', 'asm10', runId);
const args = [cli, 'test', '--config=playwright.asm10.config.ts', '--project=chromium', '--workers=1', '--retries=0', ...selected];
if (grep) args.push('--grep', grep);
const env = { ...process.env, GROUP08_RUN_ID: runId };

function git(...args) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

if (list) {
  const child = spawn(process.execPath, [...args, '--list', '--reporter=list'], { cwd: root, env, stdio: 'inherit' });
  child.on('error', error => { console.error(error.message); process.exitCode = 2; });
  child.on('exit', code => { process.exitCode = code ?? 2; });
} else {
  fs.mkdirSync(dir, { recursive: true });
  const log = fs.createWriteStream(path.join(dir, 'run.log'));
  const metaPath = path.join(dir, 'run.json');
  const metadata = {
    runId, scope, grep: grep ?? null, commit: git('rev-parse', 'HEAD'),
    workingTreeHasChanges: Boolean(git('status', '--porcelain', '--untracked-files=no')),
    startedAt: new Date().toISOString(), node: process.version,
    os: `${os.platform()} ${os.release()} ${os.arch()}`,
    browser: 'chromium', workers: 1, retries: 0, target: 'https://didongviet.vn/',
  };
  fs.writeFileSync(metaPath, JSON.stringify(metadata, null, 2) + '\n');
  console.log(`ASM10 ${scope} run: ${dir}`);
  const child = spawn(process.execPath, args, { cwd: root, env, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', chunk => { log.write(chunk); process.stdout.write(chunk); });
  child.stderr.on('data', chunk => { log.write(chunk); process.stderr.write(chunk); });
  child.on('error', error => { log.write(error.message + '\n'); });
  child.on('close', (code, signal) => {
    log.end();
    Object.assign(metadata, { endedAt: new Date().toISOString(), exitCode: code, signal });
    fs.writeFileSync(metaPath, JSON.stringify(metadata, null, 2) + '\n');
    const report = path.join(dir, 'group08-results.json');
    if (!fs.existsSync(report)) {
      console.error('Playwright did not finish writing its report. See run.log.');
      process.exitCode = code || 2;
      return;
    }
    const summary = spawn(process.execPath, [path.join(root, 'scripts', 'summarize-asm10.mjs'), dir], {
      cwd: root, stdio: 'inherit',
    });
    summary.on('error', error => { console.error(error.message); process.exitCode = 2; });
    summary.on('exit', summaryCode => { process.exitCode = summaryCode || code || (signal ? 2 : 0); });
  });
}
