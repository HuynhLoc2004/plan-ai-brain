#!/usr/bin/env node
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { run } from '../lib/cli.mjs';

const target = process.env.INIT_CWD ? path.resolve(process.env.INIT_CWD) : null;
const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

if (!target || target === packageRoot || process.env.PLAN_AI_NO_AUTO_INIT === '1') {
  console.log('Plan AI Brain: run `npx plan-ai-brain` in your project to initialize.');
} else {
  try {
    await run(['upgrade', '--root', target, '--yes']);
    console.log('Plan AI Brain is ready. Start a new AI task and send `1`.');
  } catch (error) {
    console.warn(`Plan AI Brain auto-init skipped: ${error.message}`);
    console.warn('Run `npx plan-ai-brain init` manually in the project.');
  }
}
