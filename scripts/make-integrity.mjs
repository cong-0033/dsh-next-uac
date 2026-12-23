#!/usr/bin/env node
// Generate SHA256SUMS.txt using a stable, portable format: <lowercase sha256><two spaces><relative path>.
// Excludes generated/VCS directories and this manifest itself.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(process.argv[2] || path.join(here, '..'));
const skipDirs = new Set(['.git', 'node_modules', 'dist']);
const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!skipDirs.has(e.name)) walk(path.join(dir, e.name));
    } else if (e.isFile() && path.resolve(dir, e.name) !== path.resolve(root, 'SHA256SUMS.txt')) {
      files.push(path.relative(root, path.join(dir, e.name)).replaceAll('\\', '/'));
    }
  }
}
walk(root);
files.sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
const lines = files.map(rel => `${crypto.createHash('sha256').update(fs.readFileSync(path.join(root, rel))).digest('hex')}  ${rel}`);
fs.writeFileSync(path.join(root, 'SHA256SUMS.txt'), lines.join('\n') + '\n', 'utf8');
console.log(`wrote SHA256SUMS.txt: ${files.length} files`);
