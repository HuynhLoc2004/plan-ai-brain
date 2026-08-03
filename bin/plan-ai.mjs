#!/usr/bin/env node
import process from 'node:process';
import { run } from '../lib/cli.mjs';

run(process.argv.slice(2)).catch((error) => {
  console.error(`plan-ai: ${error.message}`);
  process.exitCode = 1;
});
