import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const npmCli = process.env.npm_execpath;
assert.ok(npmCli, 'Run release check through npm so npm_execpath is available.');
const shim = (fixture, name) => path.join(fixture, 'node_modules', '.bin', `${name}${process.platform === 'win32' ? '.cmd' : ''}`);
const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'plan-ai-release-'));
const fixture = path.join(temporary, 'fixture');

try {
  run(process.execPath, ['--test'], root);
  runNpm(['run', 'check'], root);

  const packed = runNpm(['pack', '--json', '--pack-destination', temporary, '--cache', path.join(root, '.npm-cache')], root, { npm_config_dry_run: 'false' });
  const metadata = JSON.parse(packed.stdout)[0];
  const included = new Set(metadata.files.map(({ path: file }) => file.replaceAll('\\', '/')));
  for (const required of ['bin/plan-ai.mjs', 'bin/postinstall.mjs', 'lib/cli.mjs', 'lib/templates.mjs', 'codex/plan-ai-brain/skills/project-brain/SKILL.md', 'codex/plan-ai-brain/skills/project-brain/references/dynamic-admin.md', 'README.md', 'LICENSE', 'package.json']) assert.ok(included.has(required), `Tarball thiếu ${required}`);
  for (const file of included) assert.doesNotMatch(file, /(^|\/)(\.ai-brain|node_modules|test|scripts|\.npm-cache|\.env(?:\.|$))/, `Tarball chứa file local/dev: ${file}`);

  await fs.mkdir(fixture);
  await fs.writeFile(path.join(fixture, 'package.json'), '{"name":"plan-ai-clean-install","private":true}\n');
  await fs.mkdir(path.join(fixture, 'src'));
  await fs.writeFile(path.join(fixture, 'src', 'server.js'), "export const health = () => ({ ok: true });\n");
  runNpm(['install', '--save-dev', path.join(temporary, metadata.filename)], fixture, { npm_config_dry_run: 'false' });

  for (const required of ['AGENTS.md', '.ai-brain/INDEX.md', '.ai-brain/CODEBASE.md', '.gitignore', '.dockerignore']) await fs.access(path.join(fixture, required));
  assert.equal(await exists(path.join(fixture, 'CLAUDE.md')), false);
  assert.equal(await exists(path.join(fixture, '.agents/skills/project-brain/SKILL.md')), false);
  assert.match(await fs.readFile(path.join(fixture, '.ai-brain/CODEBASE.md'), 'utf8'), /existing project[\s\S]*src\/server\.js/);

  await fs.access(shim(fixture, 'plan-ai'));
  await fs.access(shim(fixture, 'plan-ai-brain'));
  const installedCli = path.join(fixture, 'node_modules', 'plan-ai-brain', 'bin', 'plan-ai.mjs');
  run(process.execPath, [installedCli, 'sync', '--root', fixture], fixture);
  const doctor = run(process.execPath, [installedCli, 'doctor', '--root', fixture], fixture);
  assert.match(doctor.stdout, /OK project brain/);
  run(process.execPath, [installedCli, 'configure', '--root', fixture, '--ai', 'codex', '--model', 'release-smoke'], fixture);
  await fs.access(path.join(fixture, '.agents/skills/project-brain/SKILL.md'));
  await fs.access(path.join(fixture, '.ai-brain/MANAGED.json'));
  run(process.execPath, [installedCli, 'upgrade', '--root', fixture], fixture);
  assert.equal(await exists(path.join(fixture, 'CLAUDE.md')), false);
  assert.match(await fs.readFile(path.join(fixture, '.gitignore'), 'utf8'), /\.ai-brain\//);
  assert.match(await fs.readFile(path.join(fixture, '.dockerignore'), 'utf8'), /\.ai-brain/);

  console.log(`Release check OK: ${metadata.filename}, ${metadata.files.length} files, clean install + Codex adapter + doctor.`);
} finally {
  await fs.rm(temporary, { recursive: true, force: true });
}

function run(command, args, cwd, extraEnv = {}) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8', env: { ...process.env, PLAN_AI_RELEASE_CHECK: '1', ...extraEnv } });
  if (result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed\n${result.stdout}\n${result.stderr}`);
  return result;
}

function runNpm(args, cwd, extraEnv) {
  return run(process.execPath, [npmCli, ...args], cwd, extraEnv);
}

async function exists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}
