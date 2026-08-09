import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { exists } from './fs-utils.mjs';

const IGNORE = new Set(['.git', '.ai-brain', 'node_modules', 'dist', 'build', '.next', '.nuxt', 'coverage', 'vendor', 'target', '.venv']);
const SOURCE_EXT = new Set(['.js','.mjs','.cjs','.jsx','.ts','.tsx','.vue','.svelte','.css','.scss','.html','.py','.go','.rs','.java','.kt','.php','.rb','.sql','.graphql']);
const SECRET_NAMES = /(^|\/)(\.env($|\.)|.*\.(pem|key|p12|pfx)|credentials.*|secrets?.*)/i;
const MAX_SIGNAL_FILES = 60;
const MAX_READ_BYTES = 48 * 1024;
const MAX_LIST = 30;

export async function scanProject(root) {
  const records = [];
  await walk(root, root, records);
  records.sort((a, b) => a.file.localeCompare(b.file));
  const files = records.map((item) => item.file);
  const source = files.filter((file) => SOURCE_EXT.has(path.extname(file).toLowerCase()));
  const manifests = files.filter(isManifest);
  const routes = source.filter((file) => /(^|\/)(pages|app|routes|router|controllers)(\/|$)/i.test(file)).slice(0, MAX_LIST);
  const tests = source.filter((file) => /(^|\/)(__tests__|tests?|spec)(\/|\.|$)/i.test(file));
  const counts = {};
  for (const file of source) counts[path.extname(file).slice(1) || 'none'] = (counts[path.extname(file).slice(1) || 'none'] || 0) + 1;
  const packageInfo = await readPackage(root);
  const selected = source.toSorted((a, b) => signalScore(b) - signalScore(a) || a.localeCompare(b)).slice(0, MAX_SIGNAL_FILES);
  const modules = await Promise.all(selected.map((file) => summarizeModule(root, file)));
  const resolvedModules = modules.filter(Boolean);
  const surfaces = detectSurfaces(source, packageInfo, resolvedModules);
  const fingerprintInput = records.map((item) => `${item.file}:${item.size}:${Math.trunc(item.mtimeMs)}`).join('\n');
  const fingerprint = crypto.createHash('sha256').update(fingerprintInput).digest('hex').slice(0, 16);
  return { files, source, manifests, routes, tests, counts, packageInfo, modules: resolvedModules, surfaces, fingerprint, existing: source.length > 0 };
}

async function walk(root, dir, output) {
  let entries;
  try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (IGNORE.has(entry.name)) continue;
    const absolute = path.join(dir, entry.name);
    const relative = path.relative(root, absolute).replaceAll('\\', '/');
    if (SECRET_NAMES.test(relative) || entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) await walk(root, absolute, output);
    else if (entry.isFile()) {
      try {
        const stat = await fs.stat(absolute);
        output.push({ file: relative, size: stat.size, mtimeMs: stat.mtimeMs });
      } catch { /* Ignore files that disappear during a scan. */ }
    }
  }
}

function isManifest(file) {
  return /(^|\/)(package\.json|vite\.config\.|next\.config\.|nuxt\.config\.|pyproject\.toml|requirements\.txt|go\.mod|Cargo\.toml|composer\.json|docker-compose|Dockerfile|prisma\/schema\.prisma)/i.test(file);
}

async function readPackage(root) {
  const file = path.join(root, 'package.json');
  if (!await exists(file)) return null;
  try {
    const data = JSON.parse(await fs.readFile(file, 'utf8'));
    return { name: data.name, scripts: data.scripts || {}, dependencies: Object.keys(data.dependencies || {}), devDependencies: Object.keys(data.devDependencies || {}) };
  } catch { return { invalid: true }; }
}

function signalScore(file) {
  let score = 0;
  if (isManifest(file)) score += 100;
  if (/(^|\/)(index|main|app|server|entry|router|routes)\.[^.]+$/i.test(file)) score += 80;
  if (/(^|\/)(pages|app|routes|controllers|api)(\/|$)/i.test(file)) score += 60;
  if (/(^|\/)(schema|models?|services?|repositories|middleware|auth|config|store)(\/|\.|$)/i.test(file)) score += 45;
  if (/\.(test|spec)\./i.test(file) || /(^|\/)tests?\//i.test(file)) score -= 20;
  score -= file.split('/').length;
  return score;
}

async function summarizeModule(root, file) {
  const absolute = path.join(root, file);
  let handle;
  try {
    handle = await fs.open(absolute, 'r');
    const buffer = Buffer.alloc(MAX_READ_BYTES);
    const { bytesRead } = await handle.read(buffer, 0, MAX_READ_BYTES, 0);
    const text = buffer.subarray(0, bytesRead).toString('utf8').replaceAll('\u0000', '');
    const imports = uniqueMatches(text, /(?:from\s*|import\s*\(|require\s*\()\s*['"]([^'"]+)['"]/g, 8);
    const exports = uniqueMatches(text, /(?:export\s+(?:default\s+)?(?:async\s+)?(?:function|class|const|let|var)\s+|module\.exports\.)([A-Za-z_$][\w$]*)/g, 8);
    const httpMethods = uniqueMatches(text, /\.(get|post|put|patch|delete|options|head)\s*\(/gi, 8).map((method) => method.toUpperCase());
    const signals = [];
    if (/\b(express|fastify|koa|hono|nestjs?)\b/i.test(text)) signals.push('server');
    if (/\b(react|next|vue|nuxt|svelte|angular)\b/i.test(text)) signals.push('UI');
    if (/\b(prisma|sequelize|typeorm|mongoose|drizzle|knex)\b/i.test(text)) signals.push('data');
    if (/\b(auth(?:or(?:ize|ization)?)?|session|jwt|oauth|permission|role)\b/i.test(text)) signals.push('auth');
    if (/\b(zod|joi|yup|valibot|class-validator|validate|schema\.parse)\b/i.test(text)) signals.push('validation');
    if (/\b(query|execute|findMany|findFirst|select|insert|update|delete)\s*\(/i.test(text)) signals.push('query');
    if (/\b(queue|worker|bullmq|kafka|rabbitmq|sqs)\b/i.test(text)) signals.push('async');
    if (/\b(cache|redis|memcached|cdn)\b/i.test(text)) signals.push('cache');
    const details = [];
    if (signals.length) details.push(`signals=${signals.join(',')}`);
    if (httpMethods.length) details.push(`http=${httpMethods.join(',')}`);
    if (imports.length) details.push(`imports=${imports.join(',')}`);
    if (exports.length) details.push(`exports=${exports.join(',')}`);
    if (bytesRead === MAX_READ_BYTES) details.push('sampled-first-48KB');
    return { file, details, signals };
  } catch { return null; }
  finally { await handle?.close(); }
}

function detectSurfaces(source, packageInfo, modules) {
  const dependencies = new Set([...(packageInfo?.dependencies || []), ...(packageInfo?.devDependencies || [])]);
  const signals = new Set(modules.flatMap((module) => module.signals));
  const frontend = signals.has('UI') || [...dependencies].some((name) => /^(react|next|vue|nuxt|svelte|@angular\/core)$/i.test(name)) || source.some((file) => /(^|\/)(components|pages|app|views|ui)(\/|$)/i.test(file));
  const backend = signals.has('server') || signals.has('data') || [...dependencies].some((name) => /^(express|fastify|koa|hono|@nestjs\/core|prisma|mongoose|drizzle-orm)$/i.test(name)) || source.some((file) => /(^|\/)(api|server|controllers|repositories)(\/|$)/i.test(file));
  return { frontend, backend, role: frontend && backend ? 'full-stack' : frontend ? 'frontend' : backend ? 'backend' : 'general' };
}

function uniqueMatches(text, regex, limit) {
  const values = [];
  for (const match of text.matchAll(regex)) {
    const value = match[1];
    if (value && !values.includes(value)) values.push(value);
    if (values.length >= limit) break;
  }
  return values;
}

export function renderCodebase(scan) {
  const lines = [
    '# Codebase snapshot', '',
    `Updated: ${new Date().toISOString()}`,
    `Fingerprint: \`${scan.fingerprint}\``,
    `Mode: ${scan.existing ? 'existing project' : 'new project'}`, '',
    '## Resume protocol', '',
    'Read this snapshot before source. For a task, open only its feature file, the listed route/entry module, direct imports, and relevant tests. Expand outward only when evidence is insufficient.', '',
    '## Inventory', '',
    `- Files indexed: ${scan.files.length}`,
    `- Source files: ${scan.source.length}`,
    `- Tests: ${scan.tests.length}`,
    `- Languages by extension: ${Object.entries(scan.counts).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k}=${v}`).join(', ') || 'unknown'}`,
    `- Detected work surface: ${scan.surfaces.role} (frontend=${scan.surfaces.frontend ? 'yes' : 'no'}, backend=${scan.surfaces.backend ? 'yes' : 'no'})`,
  ];
  if (scan.packageInfo) lines.push(
    `- Package: ${scan.packageInfo.name || 'unnamed'}`,
    `- Scripts: ${limited(Object.keys(scan.packageInfo.scripts || {}), 20)}`,
    `- Runtime dependencies: ${limited(scan.packageInfo.dependencies || [], 40)}`
  );
  lines.push(
    '', '## Role-aware reading lanes', '',
    '- Frontend task: feature/page route → directly used components/hooks → client API contract → related styles/assets → focused UI test.',
    '- Backend task: API route/controller → authorization + input schema → service/use-case → repository/query/schema → focused integration test.',
    '- Full-stack task: user journey → page/component → client contract → server route → service/data boundary → one critical-path test.',
    '- Open only the lane matching the contributor task. Cross into another lane only at a verified interface or failing test; record the reason before expanding.',
    '', '## Manifests', '', ...list(scan.manifests, MAX_LIST),
    '', '## Likely routes and entry areas', '', ...list(scan.routes, MAX_LIST),
    '', `## High-signal module index (${scan.modules.length}/${scan.source.length} source files sampled)`, '',
    ...(scan.modules.length ? scan.modules.map(({ file, details }) => `- \`${file}\`${details.length ? ` — ${details.join('; ')}` : ''}`) : ['- None detected']),
    '', '## Source map', '', ...compactTree(scan.source), '',
    '> Generated bounded summary: at most 60 high-signal files and 48KB per selected file. It stores paths/contracts, not source. Confirm behavior from the smallest relevant files before changing code.', ''
  );
  return lines.join('\n');
}

function limited(values, limit) {
  if (!values.length) return 'none';
  const shown = values.slice(0, limit).join(', ');
  return values.length > limit ? `${shown} (+${values.length - limit} more)` : shown;
}

function list(values, limit) {
  if (!values.length) return ['- None detected'];
  const shown = values.slice(0, limit).map((file) => `- \`${file}\``);
  if (values.length > limit) shown.push(`- … ${values.length - limit} more; search by path only when needed`);
  return shown;
}

function compactTree(files) {
  const groups = new Map();
  for (const file of files) {
    const top = file.split('/')[0];
    if (!groups.has(top)) groups.set(top, []);
    groups.get(top).push(file);
  }
  const entries = [...groups].slice(0, MAX_LIST);
  const lines = entries.map(([key, values]) => `- **${key}/** — ${values.length} files; examples: ${values.slice(0, 5).map((value)=>`\`${value}\``).join(', ')}`);
  if (groups.size > MAX_LIST) lines.push(`- … ${groups.size - MAX_LIST} more top-level groups`);
  return lines;
}
