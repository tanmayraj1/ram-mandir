#!/usr/bin/env node
// Gzipped size of the JS a modern browser downloads on first load of each route (nomodule polyfills
// excluded). Run against `pnpm start`: node scripts/measure-js.mjs [baseUrl] [route ...]
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';

const BUDGET_KB = 180;
const [base = 'http://localhost:3200', ...routes] = process.argv.slice(2);
let failed = false;
for (const route of routes.length ? routes : ['/']) {
  const html = await (await fetch(base + route)).text();
  const tags = html.match(/<script[^>]+src="[^"]+\.js"[^>]*>/g) ?? [];
  const srcs = [...new Set(tags.filter((t) => !/noModule/i.test(t)).map((t) => t.match(/src="([^"]+)"/)[1]))];
  let total = 0;
  for (const src of srcs) {
    const file = path.join('.next', src.replace(/^\/_next\//, ''));
    total += gzipSync(await readFile(file)).length;
  }
  const kb = total / 1024;
  const ok = kb <= BUDGET_KB;
  failed ||= !ok;
  console.log(`${ok ? 'ok  ' : 'OVER'} ${route.padEnd(24)} ${kb.toFixed(1)} KB gz initial JS (${srcs.length} files, budget ${BUDGET_KB})`);
}
if (failed) process.exitCode = 1;
