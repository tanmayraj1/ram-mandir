#!/usr/bin/env node
// Lists every [placeholder] string in /content. With no flag, exits 1 when a production build would ship
// placeholders that are not listed in content/allowed-placeholders.json (approved by the temple).
// Usage: node scripts/check-placeholders.mjs [--list]
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.join(process.cwd(), 'content');
const files = (await readdir(root)).filter((f) => f.endsWith('.ts'));
const found = [];
const re = /(['"`])(\[[^\]'"`]*\][^'"`]*)\1/g;
for (const f of files) {
  if (f === 'placeholder.ts') continue;
  const lines = (await readFile(path.join(root, f), 'utf8')).split('\n');
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
    for (const m of line.matchAll(re)) found.push({ file: `content/${f}`, line: i + 1, value: m[2] });
  });
}

let allowed = [];
try {
  allowed = JSON.parse(await readFile(path.join(root, 'allowed-placeholders.json'), 'utf8'));
} catch {}

const list = process.argv.includes('--list');
// Strict on Vercel production deploys, or when CHECK_PLACEHOLDERS=strict.
const STRICT = process.env.VERCEL_ENV === 'production' || process.env.CHECK_PLACEHOLDERS === 'strict';
if (list || !STRICT) {
  const byValue = new Map();
  for (const p of found) byValue.set(p.value, [...(byValue.get(p.value) ?? []), `${p.file}:${p.line}`]);
  console.log(`${found.length} placeholders (${byValue.size} distinct) in /content`);
  if (list) for (const [v, where] of byValue) console.log(`  ${v}  <- ${where.join(', ')}`);
}

// Strict mode fails on unapproved placeholders.
if (STRICT) {
  const blocking = found.filter((p) => !allowed.includes(p.value));
  if (blocking.length) {
    console.error(`Build blocked: ${blocking.length} placeholders are not approved in content/allowed-placeholders.json`);
    for (const p of blocking) console.error(`  ${p.file}:${p.line}  ${p.value}`);
    process.exit(1);
  }
}
