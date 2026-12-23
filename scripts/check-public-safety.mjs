#!/usr/bin/env node
// Static public-release hygiene check. It never prints a matched value.
// Usage: node scripts/check-public-safety.mjs [repository-root]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(process.argv[2] || path.join(here, '..'));
const self = fileURLToPath(import.meta.url);
const excludedDirs = new Set(['.git', 'node_modules', 'dist', '.release-stage']);
const forbiddenExtensions = new Set(['.pfx', '.p12', '.pem', '.key', '.jks', '.keystore', '.env']);
const forbiddenNames = new Set(['id_rsa', 'id_ed25519', 'pfx-password.txt', '.npmrc', '.netrc']);
const patterns = [
  ['pem-private-key', /-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/],
  ['github-token', /\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ['aws-access-key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['slack-token', /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/],
  ['absolute-user-profile-path', /[A-Za-z]:[\\/]+Users[\\/]+Administrator\b/i],
  ['machine-specific-test-install-path', /DSH-UAC-UI-Test2/i],
  ['machine-specific-test-feed-path', /DSH-UAC-E2E/i],
  ['real-user-account-sid', /S-1-5-21-(?!111111111)[0-9]{6,}-[0-9-]{12,}/],
];
const findings = [];
const counts = { files: 0, bytes: 0, binaryFiles: 0 };
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && excludedDirs.has(entry.name)) continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === '.git') continue;
      walk(file);
      continue;
    }
    if (path.resolve(file) === path.resolve(self)) continue;
    if (entry.isSymbolicLink()) {
      findings.push({ file: path.relative(root, file), rule: 'unexpected-symlink' });
      continue;
    }
    const rel = path.relative(root, file).replaceAll('\\', '/');
    const base = entry.name.toLowerCase();
    const ext = path.extname(base);
    if (forbiddenExtensions.has(ext) || forbiddenNames.has(base)) {
      findings.push({ file: rel, rule: 'secret-bearing-file-type' });
    }
    const buf = fs.readFileSync(file);
    counts.files++;
    counts.bytes += buf.length;
    const isBinary = buf.includes(0);
    if (isBinary) counts.binaryFiles++;
    const text = buf.toString(isBinary ? 'latin1' : 'utf8');
    for (const [rule, regex] of patterns) {
      regex.lastIndex = 0;
      if (regex.test(text)) findings.push({ file: rel, rule });
    }
  }
}
walk(root);
const report = { schema: 'dsh-next-uac-public-safety/v1', root: '.', passed: findings.length === 0, counts, findings };
console.log(JSON.stringify(report, null, 2));
if (findings.length) process.exitCode = 1;
