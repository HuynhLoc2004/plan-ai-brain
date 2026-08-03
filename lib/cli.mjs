import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline/promises';
import process from 'node:process';
import { files } from './templates.mjs';
import { exists, writeIfMissing, upsertSection } from './fs-utils.mjs';
import { scanProject, renderCodebase } from './scanner.mjs';

export async function run(argv) {
  const command = argv[0]?.startsWith('-') ? null : argv[0];
  const options = parse(argv.slice(command ? 1 : 0));
  const root = path.resolve(options.root || process.cwd());
  if (!command) return menu(root, options);
  if (command === 'init') return init(root, options);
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
  for (const [relative, content] of Object.entries(files)) if (await writeIfMissing(path.join(root, relative), content)) created.push(relative);
  await upsertSection(path.join(root, 'AGENTS.md'), 'plan-ai-runtime-contract', `## Project Brain runtime contract

- A user message containing only \`1\` means activate or resume Project Brain; never ask what it refers to.
- Read \`.ai-brain/INDEX.md\` first and load only task-relevant memory/source.
- Record every meaningful user proposal and AI recommendation in \`.ai-brain/IDEAS.md\`, including rejected/deferred items.
- Mirror accepted scope to PROJECT/ROADMAP, execution and test evidence to the feature log, major choices to DECISIONS, and the exact resume pointer to CURRENT.
- Commit AI Brain memory with source. Work from develop through owner-specific feature/fix branches, merge them into develop, and promote develop to main only through a release gate.
- Before commit/push/PR/merge, update the Markdown trail and verify tests/evidence.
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
  console.log(`Initialized ${created.length} files; detected ${scan.source.length} source files (${scan.existing ? 'existing' : 'new'} project).`);
  console.log('Next: ask your AI to read AGENTS.md, then .ai-brain/INDEX.md. Complete only the missing TBD fields.');
}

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
  const required = ['AGENTS.md','.ai-brain/INDEX.md','.ai-brain/PROJECT.md','.ai-brain/CODEBASE.md','.ai-brain/CURRENT.md','.ai-brain/IDEAS.md','.ai-brain/SECURITY.md'];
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

function parse(args) {
  const out = {};
  for (let i=0;i<args.length;i++) {
    const arg=args[i];
    if (arg==='--yes'||arg==='-y') out.yes=true;
    else if (arg.startsWith('--')) { const [key,inline]=arg.slice(2).split('='); out[key]=inline ?? args[++i]; }
  }
  return out;
}
function sanitize(value) { return String(value).replace(/[|\r\n]/g,' ').trim().slice(0,80) || 'TBD'; }
function help() { console.log('Usage: plan-ai [init|sync|status|doctor] [--root PATH] [--yes] [--name NAME] [--role ROLE]'); }
