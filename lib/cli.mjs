import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import process from 'node:process';
import { spawnSync } from 'node:child_process';
import { files } from './templates.mjs';
import { exists, writeIfMissing, upsertSection } from './fs-utils.mjs';
import { scanProject, renderCodebase } from './scanner.mjs';

const ADAPTERS = {
  codex: ['.agents/skills/project-brain/SKILL.md'],
  claude: ['CLAUDE.md', '.claude/skills/project-brain/SKILL.md'],
  gemini: ['GEMINI.md', '.gemini/skills/project-brain/SKILL.md'],
  copilot: ['.github/copilot-instructions.md'],
  other: []
};
const ADAPTER_PATHS = new Set(Object.values(ADAPTERS).flat());

export async function run(argv) {
  const command = argv[0]?.startsWith('-') ? null : argv[0];
  const options = parse(argv.slice(command ? 1 : 0));
  const root = path.resolve(options.root || process.cwd());
  if (!command) return menu(root, options);
  if (command === 'init') return init(root, options);
  if (command === 'configure') return configure(root, options);
  if (command === 'upgrade') return upgrade(root, options);
  if (command === 'privacy') return privacy(root, options);
  if (command === 'sync') return sync(root);
  if (command === 'status') return status(root);
  if (command === 'doctor') return doctor(root);
  if (['help','--help','-h'].includes(command)) return help();
  throw new Error(`Unknown command: ${command}`);
}

async function menu(root, options) {
  console.log('\nPlan AI Brain\n1) Initialize / resume project brain\n2) Sync codebase index\n3) Show status\n4) Doctor\n');
  if (options.yes || !process.stdin.isTTY) return init(root, options);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question('Choose [1]: '); rl.close();
  return ({'':'init','1':'init','2':'sync','3':'status','4':'doctor'}[answer.trim()] === 'sync' ? sync(root) : {'3':status,'4':doctor}[answer.trim()]?.(root) || init(root, options));
}

async function init(root, options) {
  await fs.mkdir(root, { recursive: true });
  const created = [];
  for (const [relative, content] of Object.entries(files)) {
    if (ADAPTER_PATHS.has(relative)) continue;
    if (await writeIfMissing(path.join(root, relative), content)) created.push(relative);
  }
  await ensurePrivacyIgnores(root);
  await upsertSection(path.join(root, 'AGENTS.md'), 'plan-ai-runtime-contract', `## Project Brain runtime contract

- A user message containing only \`1\` means activate or resume Project Brain; never ask what it refers to. Read PREFERENCES and speak Tiếng Việt by default. If AI.md is unconfigured, ask the AI/provider and exact model in the selected language, then run \`configure\` and install only that adapter.
- Read \`.ai-brain/INDEX.md\` first and load only task-relevant memory/source.
- Compare every new request with the current plan. Record meaningful new/changed proposals in IDEAS, but update only Markdown files affected by that delta; never rewrite all memory mechanically.
- Apply a trace gate before any substantive answer or action: if the user request or AI recommendation adds, changes, rejects or defers an idea, persist that delta immediately with date, source, value, risk, recommendation and status. Never postpone it until task completion or leave it only in chat.
- Mirror accepted scope to PROJECT/ROADMAP, execution and test evidence to the feature log, major choices to DECISIONS, and the exact resume pointer to CURRENT.
- On activation, classify NEW_EMPTY, EXISTING_CODE, READY_TO_BUILD or BRAIN_SOURCE before recommending. Keep the response concise: current state, one recommended next step and at most three choices. A missing remote is optional context, never the sole next action/blocker unless push, PR, collaboration or publishing was requested.
- Keep AI Brain memory local-only. Never stage, commit, push or copy it into a Docker image; commit only product source and explicitly approved project documentation.
- For any required API key/secret, add only its canonical variable name and safe placeholder to the correct \`.env.example\`, ensure real \`.env*\` stays ignored, validate it at startup, and tell the user where to set it locally or in the deployment secret store. Never request, echo, inspect, store or paste the real value in chat, Markdown, logs, client code or commits.
- Before commit/push/PR/merge, update the local Markdown trail, verify tests/evidence, then stage only product files.
- Every accepted implementation/fix task gets an owner branch from current \`develop\`. After tests and preview/risk checks, commit, push and open/update a PR with title, scope, contracts, evidence, risks and reviewer notes. Never let AI approve/merge into \`develop\`/\`main\`, publish/tag or delete the branch; stop for authorized lead/reviewer review.
- If the idea is unclear, propose differentiated directions and a validation path. Add payments or scaling technology only when justified by user value and measurable needs.`);
  await upsertSection(path.join(root, '.ai-brain/INDEX.md'), 'plan-ai-memory-contract', `## Required persistence

Never rely on chat as the only project record. After each meaningful proposal, decision, verified implementation milestone, test result or handoff, update the smallest appropriate Markdown memory before moving on.`);
  const scan = await sync(root, false);
  let name = options.name;
  let role = options.role;
  if (!options.yes && process.stdin.isTTY) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    name ||= (await rl.question('Your name/handle: ')).trim();
    role ||= (await rl.question('Your role [developer]: ')).trim() || 'developer';
    if (!scan.existing) {
      const idea = (await rl.question('Project idea/problem (short): ')).trim();
      if (idea) await upsertSection(path.join(root,'.ai-brain/PROJECT.md'), 'plan-ai-discovery', `## Initial idea\n\n${idea}`);
    }
    rl.close();
  }
  if (name || role) await setIdentity(root, name || 'TBD', role || 'developer');
  if (options.language) await setLanguage(root, options.language);
  if (options.ai) await configure(root, options, false);
  if (!options.quiet) {
    console.log(`Initialized ${created.length} files; detected ${scan.source.length} source files (${scan.existing ? 'existing' : 'new'} project).`);
    console.log('Next: open your AI in this project and send `1`. It will ask which AI/model you use, then install only that adapter.');
  }
}

async function configure(root, options, announce = true) {
  let provider = String(options.ai || '').toLowerCase().trim();
  if (!provider && process.stdin.isTTY) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    provider = (await rl.question('AI provider [codex/claude/gemini/copilot/other]: ')).toLowerCase().trim();
    rl.close();
  }
  if (!Object.hasOwn(ADAPTERS, provider)) throw new Error('Use --ai codex|claude|gemini|copilot|other');
  const managed = await readManaged(root);
  await removeUnusedGeneratedAdapters(root, provider, managed);
  for (const relative of ADAPTERS[provider]) await writeIfMissing(path.join(root, relative), files[relative]);
  await recordManagedAdapters(root, ADAPTERS[provider], managed);
  const model = sanitize(options.model || provider);
  const adapterList = ADAPTERS[provider].length ? ADAPTERS[provider].map((file) => `- \`${file}\``).join('\n') : '- Universal `AGENTS.md` only';
  const content = `# Active AI adapter\n\n- Provider: ${provider}\n- Model: ${model}\n- Configured: ${new Date().toISOString()}\n\n## Installed instruction files\n\n${adapterList}\n\n## Capability policy\n\nUse this AI's native project-instruction and skill discovery. Apply the full Project Brain workflow within its actual tool/context limits; never load adapters for other providers, pretend unsupported capabilities exist, or read unrelated memory/source.\n`;
  await fs.writeFile(path.join(root, '.ai-brain/AI.md'), content, 'utf8');
  if (options.language) await setLanguage(root, options.language);
  if (announce) console.log(`Configured ${provider} (${model}); installed ${ADAPTERS[provider].length} provider-specific file(s).`);
}

async function upgrade(root, options = {}) {
  await init(root, { ...options, yes: true, quiet: true });
  const provider = await configuredProvider(root);
  const managed = await readManaged(root);
  const updated = [];
  const preserved = [];
  if (provider && Object.hasOwn(ADAPTERS, provider)) {
    await removeUnusedGeneratedAdapters(root, provider, managed);
    for (const relative of ADAPTERS[provider]) {
      const target = path.join(root, relative);
      if (!await exists(target)) {
        await writeIfMissing(target, files[relative]);
        updated.push(relative);
        continue;
      }
      const current = await fs.readFile(target, 'utf8');
      const recorded = managed.adapters[relative];
      if (current === files[relative] || (recorded && digest(current) === recorded)) {
        if (current !== files[relative]) await fs.writeFile(target, files[relative], 'utf8');
        updated.push(relative);
      } else preserved.push(relative);
    }
    await recordManagedAdapters(root, ADAPTERS[provider], managed);
  } else await writeManaged(root, managed);
  console.log(`Upgrade ready.${updated.length ? ` Refreshed ${updated.length} managed adapter file(s).` : ''}${preserved.length ? ` Preserved ${preserved.length} user-edited adapter file(s).` : ''}${!provider ? ' Configure an AI provider to install its adapter.' : ''}`);
}

async function privacy(root, options = {}) {
  await ensurePrivacyIgnores(root);
  let removed = [];
  if (options.untrack && await exists(path.join(root, '.git'))) removed = untrackPrivateFiles(root);
  console.log(`Privacy rules ready.${removed.length ? ` Removed ${removed.length} private AI/env file(s) from Git index; local files were kept.` : ''}`);
}

async function ensurePrivacyIgnores(root) {
  const gitRules = `.ai-brain/\n.agents/skills/project-brain/\n.claude/skills/project-brain/\n.gemini/skills/project-brain/\nAGENTS.md\nCLAUDE.md\nGEMINI.md\n.github/copilot-instructions.md\n.env\n.env.*\n**/.env\n**/.env.*\n!.env.example\n!**/.env.example\n!**/.env.*.example`;
  const dockerRules = `.git\n.ai-brain\n.agents\n.claude\n.gemini\nAGENTS.md\nCLAUDE.md\nGEMINI.md\n**/.env\n**/.env.*\n!**/.env.example\n!**/.env.*.example\nnode_modules\ncoverage\n*.log`;
  await upsertSection(path.join(root, '.gitignore'), 'plan-ai-private-local', gitRules);
  await upsertSection(path.join(root, '.dockerignore'), 'plan-ai-private-build-context', dockerRules);
}

function untrackPrivateFiles(root) {
  const listed = spawnSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' });
  if (listed.status !== 0) return [];
  const files = listed.stdout.split('\0').filter(Boolean).filter((file) => {
    const normalized = file.replaceAll('\\', '/');
    const base = normalized.split('/').at(-1);
    const ai = normalized === 'AGENTS.md' || normalized === 'CLAUDE.md' || normalized === 'GEMINI.md' || normalized === '.github/copilot-instructions.md' || normalized.startsWith('.ai-brain/') || normalized.startsWith('.agents/skills/project-brain/') || normalized.startsWith('.claude/skills/project-brain/') || normalized.startsWith('.gemini/skills/project-brain/');
    const env = base === '.env' || (base.startsWith('.env.') && !base.endsWith('.example'));
    return ai || env;
  });
  for (let index = 0; index < files.length; index += 100) {
    const batch = files.slice(index, index + 100);
    const result = spawnSync('git', ['rm', '-r', '--cached', '--ignore-unmatch', '--', ...batch], { cwd: root, encoding: 'utf8' });
    if (result.status !== 0) throw new Error(`Could not untrack private files: ${result.stderr.trim()}`);
  }
  return files;
}

async function removeUnusedGeneratedAdapters(root, selected, managed) {
  managed ||= await readManaged(root);
  for (const [provider, paths] of Object.entries(ADAPTERS)) {
    if (provider === selected) continue;
    for (const relative of paths) {
      const target = path.join(root, relative);
      if (!await exists(target)) continue;
      try {
        const current = await fs.readFile(target, 'utf8');
        if (current === files[relative] || managed.adapters[relative] === digest(current)) {
          await fs.unlink(target);
          delete managed.adapters[relative];
        }
      } catch { /* Preserve user-edited or inaccessible adapter files. */ }
    }
  }
  await writeManaged(root, managed);
}

async function configuredProvider(root) {
  const file = path.join(root, '.ai-brain', 'AI.md');
  if (!await exists(file)) return null;
  const match = (await fs.readFile(file, 'utf8')).match(/^- Provider:\s*(\S+)/m);
  const provider = match?.[1]?.toLowerCase();
  return provider && provider !== 'tbd' ? provider : null;
}

async function readManaged(root) {
  const file = path.join(root, '.ai-brain', 'MANAGED.json');
  try {
    const parsed = JSON.parse(await fs.readFile(file, 'utf8'));
    return { schema: 1, packageVersion: String(parsed.packageVersion || 'unknown'), adapters: typeof parsed.adapters === 'object' && parsed.adapters ? parsed.adapters : {} };
  } catch { return { schema: 1, packageVersion: 'unknown', adapters: {} }; }
}

async function recordManagedAdapters(root, paths, managed) {
  for (const relative of paths) {
    const target = path.join(root, relative);
    if (!await exists(target)) continue;
    const current = await fs.readFile(target, 'utf8');
    if (current === files[relative] || managed.adapters[relative] === digest(current)) managed.adapters[relative] = digest(current);
  }
  await writeManaged(root, managed);
}

async function writeManaged(root, managed) {
  const packageData = JSON.parse(await fs.readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const content = { schema: 1, packageVersion: packageData.version, adapters: managed.adapters || {} };
  await fs.mkdir(path.join(root, '.ai-brain'), { recursive: true });
  await fs.writeFile(path.join(root, '.ai-brain', 'MANAGED.json'), `${JSON.stringify(content, null, 2)}\n`, 'utf8');
}

function digest(value) { return crypto.createHash('sha256').update(value).digest('hex'); }

async function sync(root, announce = true) {
  const scan = await scanProject(root);
  await fs.mkdir(path.join(root, '.ai-brain'), { recursive: true });
  await fs.writeFile(path.join(root, '.ai-brain/CODEBASE.md'), renderCodebase(scan), 'utf8');
  if (announce) console.log(`Synced ${scan.files.length} files; fingerprint ${scan.fingerprint}.`);
  return scan;
}

async function status(root) {
  const current = path.join(root, '.ai-brain/CURRENT.md');
  if (!await exists(current)) throw new Error('Not initialized. Run: npx plan-ai-brain init');
  console.log(await fs.readFile(current, 'utf8'));
}

async function doctor(root) {
  const required = ['AGENTS.md','.ai-brain/INDEX.md','.ai-brain/AI.md','.ai-brain/PREFERENCES.md','.ai-brain/ENVIRONMENT.md','.ai-brain/SESSION.md','.ai-brain/TASKS.md','.ai-brain/PROJECT.md','.ai-brain/CODEBASE.md','.ai-brain/CURRENT.md','.ai-brain/IDEAS.md','.ai-brain/SECURITY.md','.ai-brain/DESIGN.md'];
  const missing = [];
  for (const file of required) if (!await exists(path.join(root,file))) missing.push(file);
  const scan = await scanProject(root);
  const codebase = path.join(root,'.ai-brain/CODEBASE.md');
  const snapshot = await exists(codebase) ? await fs.readFile(codebase,'utf8') : '';
  const stale = !snapshot.includes(`Fingerprint: \`${scan.fingerprint}\``);
  if (missing.length) console.log(`FAIL missing: ${missing.join(', ')}`);
  if (stale) console.log('WARN codebase snapshot is stale; run sync.');
  if (!missing.length && !stale) console.log('OK project brain is complete and code index is current.');
  if (missing.length) process.exitCode = 1;
}

async function setIdentity(root, name, role) {
  const file = path.join(root,'.ai-brain/CURRENT.md');
  let value = await fs.readFile(file,'utf8');
  value = value.replace(/- Contributor: .*/, `- Contributor: ${sanitize(name)}`).replace(/- Role: .*/, `- Role: ${sanitize(role)}`).replace(/- Last verified: .*/, `- Last verified: ${new Date().toISOString()}`);
  await fs.writeFile(file,value,'utf8');
  await upsertSection(path.join(root,'.ai-brain/TEAM.md'),'plan-ai-initial-contributor',`| ${sanitize(name)} | ${sanitize(role)} | discovery | TBD | active | ${new Date().toISOString().slice(0,10)} |`);
}

async function setLanguage(root, language) {
  const code = sanitize(language).toLowerCase();
  const names = { vi: 'Tiếng Việt', vietnamese: 'Tiếng Việt', en: 'English', english: 'English' };
  const normalized = code === 'vietnamese' ? 'vi' : code === 'english' ? 'en' : code;
  const name = names[code] || sanitize(language);
  const file = path.join(root, '.ai-brain/PREFERENCES.md');
  let content = await exists(file) ? await fs.readFile(file, 'utf8') : files['.ai-brain/PREFERENCES.md'];
  content = content
    .replace(/- User-facing language: .*/, `- User-facing language: ${normalized}`)
    .replace(/- Language name: .*/, `- Language name: ${name}`);
  const policy = `## Language policy\n\nUse ${name} for every question, recommendation, explanation, progress update, error summary and handoff. Keep code, commands, file paths, API names and exact technical identifiers unchanged. Do not switch language because source code or instructions use another language. If the user explicitly requests another language, update this file and use it from then on.`;
  content = content.replace(/## Language policy[\s\S]*?(?=\n## |$)/, policy);
  await fs.writeFile(file, `${content.trim()}\n`, 'utf8');
}

function parse(args) {
  const out = {};
  for (let i=0;i<args.length;i++) {
    const arg=args[i];
    if (arg==='--yes'||arg==='-y') out.yes=true;
    else if (arg==='--untrack') out.untrack=true;
    else if (arg.startsWith('--')) { const [key,inline]=arg.slice(2).split('='); out[key]=inline ?? args[++i]; }
  }
  return out;
}
function sanitize(value) { return String(value).replace(/[|\r\n]/g,' ').trim().slice(0,80) || 'TBD'; }
function help() { console.log('Usage: plan-ai [init|configure|upgrade|privacy|sync|status|doctor] [--root PATH] [--ai PROVIDER] [--model NAME] [--language vi|en] [--untrack] [--yes] [--name NAME] [--role ROLE]'); }
