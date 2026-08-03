import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { exists } from './fs-utils.mjs';

const IGNORE = new Set(['.git', '.ai-brain', 'node_modules', 'dist', 'build', '.next', '.nuxt', 'coverage', 'vendor', 'target', '.venv']);
const SOURCE_EXT = new Set(['.js','.mjs','.cjs','.jsx','.ts','.tsx','.vue','.svelte','.css','.scss','.html','.py','.go','.rs','.java','.kt','.php','.rb','.sql','.graphql']);
const SECRET_NAMES = /(^|\/)(\.env($|\.)|.*\.(pem|key|p12|pfx)|credentials.*|secrets?.*)/i;

export async function scanProject(root) {
  const files = [];
  await walk(root, root, files);
  files.sort();
  const source = files.filter((f) => SOURCE_EXT.has(path.extname(f).toLowerCase()));
  const manifests = files.filter((f) => /(^|\/)(package\.json|vite\.config\.|next\.config\.|nuxt\.config\.|pyproject\.toml|requirements\.txt|go\.mod|Cargo\.toml|composer\.json|docker-compose|Dockerfile)/i.test(f));
  const routes = source.filter((f) => /(^|\/)(pages|app|routes|router|controllers)(\/|$)/i.test(f)).slice(0, 80);
  const tests = source.filter((f) => /(^|\/)(__tests__|tests?|spec)(\/|\.|$)/i.test(f));
  const counts = {};
  for (const file of source) counts[path.extname(file).slice(1) || 'none'] = (counts[path.extname(file).slice(1) || 'none'] || 0) + 1;
  const packageInfo = await readPackage(root);
  const fingerprint = crypto.createHash('sha256').update(files.join('\n')).digest('hex').slice(0, 16);
  return { files, source, manifests, routes, tests, counts, packageInfo, fingerprint, existing: source.length > 0 };
}

async function walk(root, dir, output) {
  let entries;
  try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (IGNORE.has(entry.name)) continue;
    const absolute = path.join(dir, entry.name);
    const relative = path.relative(root, absolute).replaceAll('\\', '/');
    if (SECRET_NAMES.test(relative)) continue;
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) await walk(root, absolute, output);
    else if (entry.isFile()) output.push(relative);
  }
}

async function readPackage(root) {
  const file = path.join(root, 'package.json');
  if (!await exists(file)) return null;
  try {
    const data = JSON.parse(await fs.readFile(file, 'utf8'));
    return { name: data.name, scripts: data.scripts || {}, dependencies: Object.keys(data.dependencies || {}), devDependencies: Object.keys(data.devDependencies || {}) };
  } catch { return { invalid: true }; }
}

export function renderCodebase(scan) {
  const lines = [
    '# Codebase snapshot', '',
    `Updated: ${new Date().toISOString()}`,
    `Fingerprint: \`${scan.fingerprint}\``,
    `Mode: ${scan.existing ? 'existing project' : 'new project'}`, '',
    '## Inventory', '',
    `- Files indexed: ${scan.files.length}`,
    `- Source files: ${scan.source.length}`,
    `- Tests: ${scan.tests.length}`,
    `- Languages by extension: ${Object.entries(scan.counts).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k}=${v}`).join(', ') || 'unknown'}`,
  ];
  if (scan.packageInfo) lines.push(`- Package: ${scan.packageInfo.name || 'unnamed'}`, `- Scripts: ${Object.keys(scan.packageInfo.scripts || {}).join(', ') || 'none detected'}`, `- Runtime dependencies: ${(scan.packageInfo.dependencies || []).join(', ') || 'none'}`);
  lines.push('', '## Manifests', '', ...(scan.manifests.length ? scan.manifests.map((f)=>`- \`${f}\``) : ['- None detected']), '', '## Likely routes and entry areas', '', ...(scan.routes.length ? scan.routes.map((f)=>`- \`${f}\``) : ['- None detected']), '', '## Source map', '', ...compactTree(scan.source), '', '> Generated inventory only. Confirm behavior from the smallest relevant source files before changing code.', '');
  return lines.join('\n');
}

function compactTree(files) {
  const groups = new Map();
  for (const file of files) {
    const top = file.split('/')[0];
    if (!groups.has(top)) groups.set(top, []);
    groups.get(top).push(file);
  }
  return [...groups].map(([key, values]) => `- **${key}/** — ${values.length} files; examples: ${values.slice(0, 5).map((v)=>`\`${v}\``).join(', ')}`);
}
