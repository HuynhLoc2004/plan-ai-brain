import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { scanProject, renderCodebase } from '../lib/scanner.mjs';

const cli = path.resolve('bin/plan-ai.mjs');

test('keeps the always-loaded Codex skill within its token-oriented word budget', async () => {
  const skill = await fs.readFile(path.resolve('codex/plan-ai-brain/skills/project-brain/SKILL.md'), 'utf8');
  const words = skill.trim().split(/\s+/).length;
  assert.ok(words <= 1800, `Project Brain core is too verbose: ${words} words`);
  assert.match(skill, /Load detailed guidance selectively/);
  assert.match(skill, /load experience-design/);
  assert.match(skill, /load delivery-gates/);
  assert.match(skill, /dynamic-admin\.md/);
  assert.match(skill, /Never let the AI merge into `develop`\/`main`/);
  assert.match(skill, /fixtures or placeholders must never masquerade as real data/);
  assert.match(skill, /learning-promotion\.md/);
  const dynamicAdmin = await fs.readFile(path.resolve('codex/plan-ai-brain/skills/project-brain/references/dynamic-admin.md'), 'utf8');
  assert.match(dynamicAdmin, /Recommend one maintained, typed stack/);
  assert.match(dynamicAdmin, /Admins may compose allowlisted block types/);
  assert.match(dynamicAdmin, /Draft → preview → review → publish\/schedule/);
  assert.match(dynamicAdmin, /owner\/source\/license\/consent\/attribution\/expiry metadata/);
  assert.match(dynamicAdmin, /must not silently call an image generator/);
  const experience = await fs.readFile(path.resolve('codex/plan-ai-brain/skills/project-brain/references/experience-design.md'), 'utf8');
  assert.match(experience, /header → banner → sections/);
  assert.match(experience, /one typed\/keyed message catalog/);
  assert.match(experience, /Apply saved\/system theme before first paint/);
  assert.match(experience, /Image generation is opt-in only/);
  assert.match(experience, /Remove needless “AI-powered”/);
  const delivery = await fs.readFile(path.resolve('codex/plan-ai-brain/skills/project-brain/references/delivery-gates.md'), 'utf8');
  assert.match(delivery, /Never present generated\/demo data as real/);
  assert.match(delivery, /Test A → logout → B/);
  assert.match(delivery, /Contextual policy and legal gate/);
  assert.match(delivery, /official primary sources/);
  assert.match(delivery, /registered\/monthly\/daily\/concurrent users/);
  assert.match(delivery, /Add a cache only for a measured/);
  assert.match(delivery, /Add a queue only when work may be asynchronous/);
  assert.match(delivery, /reject unused imports\/variables\/parameters\/functions/);
  assert.match(delivery, /Database query, security and recovery contract/);
  assert.match(delivery, /Parameters do not protect identifiers/);
  assert.match(delivery, /Replication\/HA is not backup/);
  assert.match(delivery, /restore into an isolated environment/);
  const learning = await fs.readFile(path.resolve('codex/plan-ai-brain/skills/project-brain/references/learning-promotion.md'), 'utf8');
  assert.match(learning, /two materially different, independent contexts/);
  assert.match(learning, /Never publish local memory, raw evidence or project artifacts/);
});

test('initializes and indexes an existing project without indexing secrets', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'plan-ai-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, 'src', 'pages'), { recursive: true });
  await fs.writeFile(path.join(root, 'src', 'pages', 'home.tsx'), "import { api } from '../services/api'; export default function Home() {}");
  await fs.mkdir(path.join(root, 'src', 'services'), { recursive: true });
  await fs.writeFile(path.join(root, 'src', 'services', 'api.ts'), 'export const api = { get() {} };');
  for (let index = 0; index < 120; index++) await fs.writeFile(path.join(root, 'src', `module-${index}.ts`), `export const value${index} = ${index};`);
  await fs.writeFile(path.join(root, '.env'), 'SECRET=never-index');
  await fs.writeFile(path.join(root, 'package.json'), JSON.stringify({ name: 'fixture', scripts: { test: 'node --test' }, dependencies: { react: '1.0.0' } }));

  const init = spawnSync(process.execPath, [cli, 'init', '--root', root, '--yes', '--name', 'Loc', '--role', 'developer'], { encoding: 'utf8' });
  assert.equal(init.status, 0, init.stderr);
  const map = await fs.readFile(path.join(root, '.ai-brain', 'CODEBASE.md'), 'utf8');
  assert.match(map, /existing project/);
  assert.match(map, /src\/pages\/home\.tsx/);
  assert.match(map, /imports=\.\.\/services\/api/);
  assert.match(map, /High-signal module index \(60\/122 source files sampled\)/);
  assert.match(map, /Detected work surface: frontend/);
  assert.match(map, /Frontend task: feature\/page route/);
  assert.match(map, /Backend task: API route\/controller/);
  assert.match(map, /Cross into another lane only at a verified interface/);
  assert.ok(map.length < 30000, `CODEBASE.md unexpectedly large: ${map.length}`);
  assert.doesNotMatch(map, /\.env|never-index/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','CURRENT.md'),'utf8'), /Contributor: Loc/);
  assert.equal(await fileExists(path.join(root,'.agents','skills','project-brain','SKILL.md')), false);
  assert.equal(await fileExists(path.join(root,'CLAUDE.md')), false);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','AI.md'),'utf8'), /Provider: TBD/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','PREFERENCES.md'),'utf8'), /Language name: Tiếng Việt/);
  const initialPreferences = await fs.readFile(path.join(root,'.ai-brain','PREFERENCES.md'),'utf8');
  assert.match(initialPreferences, /at most 20 active one-line bullets/);
  assert.match(initialPreferences, /same signal across at least two meaningful tasks/);
  assert.match(initialPreferences, /Learning is delta-only and user-controlled/);
  assert.match(initialPreferences, /Cross-project learning is opt-in promotion/);
  await fs.appendFile(path.join(root,'.ai-brain','PREFERENCES.md'), '\n- Confirmed: keep this learned preference\n');
  assert.match(await fs.readFile(path.join(root,'AGENTS.md'),'utf8'), /Mặc định giao tiếp[\s\S]*Tiếng Việt/);
  const environment = await fs.readFile(path.join(root,'.ai-brain','ENVIRONMENT.md'),'utf8');
  assert.match(environment, /Docker\/devcontainer when reproducibility/);
  assert.match(environment, /install → start → smoke test/);
  assert.match(environment, /license, release health, vulnerabilities/);
  assert.match(environment, /Frontend-prefixed variables/);
  assert.match(environment, /BuildKit secret mounts/);
  const session = await fs.readFile(path.join(root,'.ai-brain','SESSION.md'),'utf8');
  assert.match(session, /fetch first/);
  assert.match(session, /fast-forward-only pull/);
  assert.match(session, /not before initial idea discovery/);
  const tasks = await fs.readFile(path.join(root,'.ai-brain','TASKS.md'),'utf8');
  assert.match(tasks, /Task nhỏ: tối đa 5 source files/);
  assert.match(tasks, /Không đọc toàn bộ thư mục/);
  const featureTemplate = await fs.readFile(path.join(root,'.ai-brain','features','_TEMPLATE.md'),'utf8');
  assert.match(featureTemplate, /```mermaid/);
  assert.match(featureTemplate, /Time complexity/);
  assert.match(featureTemplate, /Không chọn thuật toán kém/);
  assert.match(featureTemplate, /ISO 8601 \+ timezone/);
  const design = await fs.readFile(path.join(root,'.ai-brain','DESIGN.md'),'utf8');
  assert.match(design, /Do not default to the same centered hero/);
  assert.match(design, /Do not install all of them/);
  assert.match(design, /missing images/);
  assert.match(design, /reduced-motion\/static fallback/i);
  assert.match(design, /zero app-caused console errors/);
  assert.match(design, /visual-regression smoke coverage/);
  const security = await fs.readFile(path.join(root,'.ai-brain','SECURITY.md'),'utf8');
  assert.match(security, /Browser exposure gate/);
  assert.match(security, /source maps, Network data and browser storage as public/);
  assert.match(security, /stored XSS/);
  assert.match(security, /Never claim legal compliance from a generic template/);
  assert.match(security, /least-privilege identities, tenant\/RLS boundaries/);
  const architecture = await fs.readFile(path.join(root,'.ai-brain','ARCHITECTURE.md'),'utf8');
  assert.match(architecture, /allowlisted page blocks/);
  assert.match(architecture, /version history\/rollback/);
  assert.match(architecture, /never arbitrary HTML\/JavaScript\/queries/);
  assert.match(architecture, /Bind values; map identifiers\/sort\/operators/);
  const project = await fs.readFile(path.join(root,'.ai-brain','PROJECT.md'),'utf8');
  assert.match(project, /admin ownership matrix/);
  assert.match(project, /Media is human\/brand-authored by default/);
  assert.match(project, /Capacity\/SLO envelope/);
  const quality = await fs.readFile(path.join(root,'.ai-brain','QUALITY.md'),'utf8');
  assert.match(quality, /Browser exposure evidence/);
  assert.match(quality, /Visual integrity evidence/);
  assert.match(quality, /Identity isolation evidence/);
  assert.match(quality, /Localization evidence/);
  assert.match(quality, /Backend performance evidence/);
  assert.match(quality, /Code hygiene evidence/);
  assert.match(quality, /Database evidence/);
  assert.match(quality, /Recovery evidence/);
  assert.match(quality, /Adaptive completion matrix/);
  assert.match(quality, /sanitized Postman collection/);
  assert.match(quality, /Environment matrix/);
  assert.match(quality, /minimal reversible smoke only/);
  const deployment = await fs.readFile(path.join(root,'.ai-brain','DEPLOYMENT.md'),'utf8');
  assert.match(deployment, /production dependencies\/artifacts only/);
  assert.match(deployment, /fewest managed services/);
  assert.match(deployment, /speculative savings/);
  assert.match(deployment, /local \+ preview \+ production smoke/);
  assert.match(deployment, /Never publish local admin\/database ports/);
  assert.match(deployment, /Database recovery matrix/);
  const gitignore = await fs.readFile(path.join(root,'.gitignore'),'utf8');
  assert.match(gitignore, /\.ai-brain\//);
  assert.match(gitignore, /!\*\*\/\.env\.example/);
  const dockerignore = await fs.readFile(path.join(root,'.dockerignore'),'utf8');
  assert.match(dockerignore, /\.ai-brain/);
  assert.match(dockerignore, /\*\*\/\.env\.\*/);
  assert.match(await fs.readFile(path.join(root,'AGENTS.md'),'utf8'), /message is exactly `1`/);
  assert.match(await fs.readFile(path.join(root,'AGENTS.md'),'utf8'), /trace gate before any substantive answer or action/);
  assert.match(await fs.readFile(path.join(root,'AGENTS.md'),'utf8'), /Never let AI approve\/merge into `develop`\/`main`/);
  assert.match(await fs.readFile(path.join(root,'AGENTS.md'),'utf8'), /NEW_EMPTY, EXISTING_CODE, READY_TO_BUILD or BRAIN_SOURCE/);
  assert.match(await fs.readFile(path.join(root,'AGENTS.md'),'utf8'), /missing remote is optional context/i);
  assert.match(await fs.readFile(path.join(root,'AGENTS.md'),'utf8'), /Never request, echo, inspect, store or paste the real value/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','INDEX.md'),'utf8'), /Never wait until task completion/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','INDEX.md'),'utf8'), /at most three choices/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','IDEAS.md'),'utf8'), /acquisition\/retention loop/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','GIT.md'),'utf8'), /release PR.*develop/s);
  const gitPolicy = await fs.readFile(path.join(root,'.ai-brain','GIT.md'),'utf8');
  assert.match(gitPolicy, /do not self-approve or merge/);
  assert.match(gitPolicy, /preview evidence or exact blocker/);
  const workflow = await fs.readFile(path.resolve('codex/plan-ai-brain/skills/project-brain/references/workflow.md'), 'utf8');
  assert.match(workflow, /Every accepted implementation, fix or refactor gets one owner and a new/);
  assert.match(workflow, /one versioned contract/);
  assert.match(workflow, /Bug and improvement loop/);
  assert.match(workflow, /Preview and hidden-risk gate/);
  assert.match(workflow, /Only an authorized lead\/reviewer/);

  const doctor = spawnSync(process.execPath, [cli, 'doctor', '--root', root], { encoding: 'utf8' });
  assert.equal(doctor.status, 0, doctor.stderr);
  assert.match(doctor.stdout, /OK project brain/);

  await fs.appendFile(path.join(root, 'src', 'pages', 'home.tsx'), '\nexport const changed = true;');
  const stale = spawnSync(process.execPath, [cli, 'doctor', '--root', root], { encoding: 'utf8' });
  assert.match(stale.stdout, /snapshot is stale/);

  const configured = spawnSync(process.execPath, [cli, 'configure', '--root', root, '--ai', 'codex', '--model', 'gpt-test', '--language', 'en'], { encoding: 'utf8' });
  assert.equal(configured.status, 0, configured.stderr);
  assert.match(await fs.readFile(path.join(root,'.agents','skills','project-brain','SKILL.md'),'utf8'), /Open only indexed memory/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','AI.md'),'utf8'), /Provider: codex[\s\S]*Model: gpt-test/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','PREFERENCES.md'),'utf8'), /Language name: English/);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','PREFERENCES.md'),'utf8'), /Confirmed: keep this learned preference/);
  assert.equal(await fileExists(path.join(root,'CLAUDE.md')), false);

  const managedFile = path.join(root,'.ai-brain','MANAGED.json');
  const codexSkill = path.join(root,'.agents','skills','project-brain','SKILL.md');
  const managed = JSON.parse(await fs.readFile(managedFile, 'utf8'));
  assert.match(managed.packageVersion, /^\d+\.\d+\.\d+/);
  const legacyManaged = '# old package-managed adapter\n';
  await fs.writeFile(codexSkill, legacyManaged);
  managed.adapters['.agents/skills/project-brain/SKILL.md'] = crypto.createHash('sha256').update(legacyManaged).digest('hex');
  await fs.writeFile(managedFile, `${JSON.stringify(managed, null, 2)}\n`);
  const upgraded = spawnSync(process.execPath, [cli, 'upgrade', '--root', root], { encoding: 'utf8' });
  assert.equal(upgraded.status, 0, upgraded.stderr);
  assert.match(upgraded.stdout, /Refreshed 1 managed adapter/);
  assert.doesNotMatch(await fs.readFile(codexSkill, 'utf8'), /old package-managed adapter/);

  await fs.appendFile(codexSkill, '\n# user customization\n');
  const preserved = spawnSync(process.execPath, [cli, 'upgrade', '--root', root], { encoding: 'utf8' });
  assert.equal(preserved.status, 0, preserved.stderr);
  assert.match(preserved.stdout, /Preserved 1 user-edited adapter/);
  assert.match(await fs.readFile(codexSkill, 'utf8'), /user customization/);

  const switched = spawnSync(process.execPath, [cli, 'configure', '--root', root, '--ai', 'claude', '--model', 'claude-test'], { encoding: 'utf8' });
  assert.equal(switched.status, 0, switched.stderr);
  assert.equal(await fileExists(path.join(root,'.agents','skills','project-brain','SKILL.md')), true);
  assert.match(await fs.readFile(path.join(root,'.agents','skills','project-brain','SKILL.md'),'utf8'), /user customization/);
  assert.equal(await fileExists(path.join(root,'CLAUDE.md')), true);
  assert.equal(await fileExists(path.join(root,'.claude','skills','project-brain','SKILL.md')), true);
  assert.doesNotMatch(await fs.readFile(path.join(root,'.claude','skills','project-brain','SKILL.md'),'utf8'), /\.agents\/skills/);
  assert.equal(await fileExists(path.join(root,'GEMINI.md')), false);
});

test('postinstall bootstraps the install target so message 1 has meaning', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'plan-ai-postinstall-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const result = spawnSync(process.execPath, [path.resolve('bin/postinstall.mjs')], {
    encoding: 'utf8',
    env: { ...process.env, INIT_CWD: root }
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(await fs.readFile(path.join(root, 'AGENTS.md'), 'utf8'), /activate or resume Project Brain/);
  assert.match(result.stdout, /Start a new AI task and send `1`/);
  assert.equal(await fileExists(path.join(root, 'CLAUDE.md')), false);
  assert.equal(await fileExists(path.join(root, '.agents', 'skills', 'project-brain', 'SKILL.md')), false);
  assert.equal(await fileExists(path.join(root, '.ai-brain', 'MANAGED.json')), true);
});

test('privacy untracks private AI and env files without deleting local copies', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'plan-ai-privacy-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, '.ai-brain'), { recursive: true });
  await fs.writeFile(path.join(root, '.ai-brain', 'PROJECT.md'), '# private plan');
  await fs.writeFile(path.join(root, 'AGENTS.md'), '# private instructions');
  await fs.writeFile(path.join(root, '.env'), 'SECRET=private');
  await fs.writeFile(path.join(root, '.env.example'), 'SECRET=');
  await fs.writeFile(path.join(root, 'app.js'), 'export default true;');
  assert.equal(spawnSync('git', ['init'], { cwd: root, encoding: 'utf8' }).status, 0);
  assert.equal(spawnSync('git', ['add', '-f', '.'], { cwd: root, encoding: 'utf8' }).status, 0);

  const result = spawnSync(process.execPath, [cli, 'privacy', '--root', root, '--untrack'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /local files were kept/);
  const tracked = spawnSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).stdout;
  assert.doesNotMatch(tracked, /\.ai-brain|AGENTS\.md|^\.env$/m);
  assert.match(tracked, /^\.env\.example$/m);
  assert.match(tracked, /^app\.js$/m);
  assert.equal(await fileExists(path.join(root, '.ai-brain', 'PROJECT.md')), true);
  assert.equal(await fileExists(path.join(root, 'AGENTS.md')), true);
  assert.equal(await fileExists(path.join(root, '.env')), true);
});

async function fileExists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}

test('initializes a new project in noninteractive mode', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'plan-ai-new-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const result = spawnSync(process.execPath, [cli, 'init', '--root', root, '--yes'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(await fs.readFile(path.join(root,'.ai-brain','CODEBASE.md'),'utf8'), /new project/);
  const current = await fs.readFile(path.join(root,'.ai-brain','CURRENT.md'),'utf8');
  assert.match(current, /Active feature: discovery/);
  assert.match(current, /Branch: TBD/);
  const agents = await fs.readFile(path.join(root,'AGENTS.md'),'utf8');
  assert.match(agents, /new empty project[\s\S]*do not create a feature branch yet/i);
});

test('detects backend and full-stack reading surfaces from local metadata', async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'plan-ai-surfaces-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, 'src', 'server'), { recursive: true });
  await fs.writeFile(path.join(root, 'src', 'server', 'main.ts'), "import express from 'express'; import { z } from 'zod'; const app = express(); app.post('/users', authorize, validate(z.object({})), createUser); export { app };");
  await fs.writeFile(path.join(root, 'package.json'), JSON.stringify({ dependencies: { express: '1.0.0' } }));
  let scan = await scanProject(root);
  assert.equal(scan.surfaces.role, 'backend');
  const backendMap = renderCodebase(scan);
  assert.match(backendMap, /authorization \+ input schema/);
  assert.match(backendMap, /signals=server,auth,validation/);
  assert.match(backendMap, /http=POST/);

  await fs.mkdir(path.join(root, 'src', 'pages'), { recursive: true });
  await fs.writeFile(path.join(root, 'src', 'pages', 'home.tsx'), "import React from 'react'; export default function Home() {}");
  await fs.writeFile(path.join(root, 'package.json'), JSON.stringify({ dependencies: { express: '1.0.0', react: '1.0.0' } }));
  scan = await scanProject(root);
  assert.equal(scan.surfaces.role, 'full-stack');
  assert.match(renderCodebase(scan), /Full-stack task: user journey/);
});
