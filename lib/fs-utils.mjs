import fs from 'node:fs/promises';
import path from 'node:path';

export async function exists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}

export async function writeIfMissing(file, content) {
  if (await exists(file)) return false;
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content, 'utf8');
  return true;
}

export async function upsertSection(file, marker, content) {
  let current = await exists(file) ? await fs.readFile(file, 'utf8') : '';
  const start = `<!-- ${marker}:start -->`;
  const end = `<!-- ${marker}:end -->`;
  const block = `${start}\n${content.trim()}\n${end}`;
  const pattern = new RegExp(`${escapeRegExp(start)}[\\s\\S]*?${escapeRegExp(end)}`);
  current = pattern.test(current) ? current.replace(pattern, block) : `${current.trimEnd()}${current ? '\n\n' : ''}${block}\n`;
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, current, 'utf8');
}

export function safeRelative(root, target) {
  const value = path.relative(root, target).replaceAll('\\', '/');
  if (value.startsWith('../') || path.isAbsolute(value)) throw new Error(`Path escapes project: ${target}`);
  return value || '.';
}

function escapeRegExp(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
