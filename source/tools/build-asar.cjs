'use strict';
/*
 * Rebuild the DSH app.asar without changing its original data ordering.
 * @electron/asar's extractAll/pack round-trip reorders files because it reads
 * the extraction directory in filesystem order.  The installed Electron bundle
 * did not survive that reordering (0x80000003 at boot), so this builder keeps
 * the original header order, original unpacked entries, and exact original
 * bytes for every file except the explicit overrides.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sourceRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(__dirname, '..', '..');
const argv = process.argv.slice(2);
if (argv.includes('--help') || argv.includes('-h') || argv.length === 0) {
  console.log([
    'Usage: node source/tools/build-asar.cjs <original-app.asar> [output.asar] [options]',
    '',
    'Rebuilds a DSH NEXT app.asar while keeping original entry order and bytes.',
    'The source archive must be from the tested DSH NEXT 2.0.29-next layout.',
    '',
    'Options:',
    '  --override=<dir>  Directory containing lib/main.js, lib/client.js,',
    '                    lib/update-uac.cjs, package.json, desktop-runtime.json.',
    '                    Default: the repository source/ directory.',
    '  --pristine        Repack the original entries without applying overrides.',
    '  -h, --help        Show this help.',
    '',
    'Requires: npm install (for @electron/asar 3.4.1).',
    'Default output: dist/app.asar.faithful',
  ].join('\n'));
  process.exit(0);
}
const positional = argv.filter(arg => !arg.startsWith('--'));
const srcArchive = positional[0];
if (!srcArchive) throw new Error('Missing source app.asar path. Run with --help for usage.');
const dstArchive = path.resolve(positional[1] || path.join(repoRoot, 'dist', 'app.asar.faithful'));
const pristine = argv.includes('--pristine');
const overrideArg = argv.find(x => x.startsWith('--override='));
const overrideDir = overrideArg ? path.resolve(overrideArg.slice('--override='.length)) : sourceRoot;
const asar = require('@electron/asar');
const { Pickle } = require('@electron/asar/lib/pickle');
if (!fs.existsSync(srcArchive)) throw new Error('Source archive not found: ' + srcArchive);
fs.mkdirSync(path.dirname(dstArchive), { recursive: true });
const BLOCK = 4 * 1024 * 1024;
function integrity(data) {
  const hash = crypto.createHash('sha256').update(data).digest('hex');
  const blocks = [];
  for (let p = 0; p < data.length; p += BLOCK) blocks.push(crypto.createHash('sha256').update(data.subarray(p, p + BLOCK)).digest('hex'));
  return { algorithm: 'SHA256', hash, blockSize: BLOCK, blocks };
}
const originalFile = fs.readFileSync(srcArchive);
const raw = asar.getRawHeader(srcArchive);
const header = raw.header;
const dataStart = 8 + raw.headerSize;
if (originalFile.length !== dataStart + 369327664) {
  throw new Error('Unexpected original archive layout: this builder is tied to the tested DSH NEXT 2.0.29-next base. Supply the original archive layout it was authored for.');
}
const packed = [];
function walk(node, rel) {
  if (node.files) {
    for (const [name, child] of Object.entries(node.files)) walk(child, rel ? rel + '/' + name : name);
  } else if (node.offset !== undefined) {
    if (node.unpacked) throw new Error('Packed file unexpectedly marked unpacked: ' + rel);
    packed.push({ rel, node, originalOffset: Number(node.offset) });
  } else if (!node.unpacked) throw new Error('File without offset or unpacked flag: ' + rel);
}
walk({ files: header.files }, '');
packed.sort((a, b) => a.originalOffset - b.originalOffset);
let cursor = 0;
for (const item of packed) {
  if (item.originalOffset !== cursor) throw new Error('Non-contiguous source offset at ' + item.rel);
  cursor += item.node.size;
}
if (cursor !== originalFile.length - dataStart) throw new Error('Packed size mismatch');
const overrides = new Map();
if (!pristine) {
  for (const rel of ['lib/main.js', 'lib/client.js', 'package.json', 'desktop-runtime.json']) overrides.set(rel, fs.readFileSync(path.join(overrideDir, rel)));
  const newPath = path.join(overrideDir, 'lib/update-uac.cjs');
  const newFile = fs.readFileSync(newPath);
  const newEntry = { size: newFile.length, offset: '0', integrity: integrity(newFile) };
  if (header.files.lib.files['update-uac.cjs']) throw new Error('update-uac.cjs already present in source archive');
  header.files.lib.files['update-uac.cjs'] = newEntry;
  // The new file rides at the end of the data section; header order does not
  // affect lookup, and keeping existing header keys in place is least invasive.
  const newItem = { rel: 'lib/update-uac.cjs', node: newEntry, originalOffset: null, newData: newFile };
  for (const item of packed) {
    item.newData = overrides.get(item.rel) || null;
    if (item.newData) item.node.size = item.newData.length, item.node.integrity = integrity(item.newData);
  }
  packed.push(newItem);
}
cursor = 0;
for (const item of packed) {
  item.node.offset = String(cursor);
  cursor += item.node.size;
}
const headerPickle = Pickle.createEmpty();
headerPickle.writeString(JSON.stringify(header));
const headerBuf = headerPickle.toBuffer();
const sizePickle = Pickle.createEmpty();
sizePickle.writeUInt32(headerBuf.length);
const sizeBuf = sizePickle.toBuffer();
const tmp = dstArchive + '.partial';
const fd = fs.openSync(tmp, 'w');
try {
  fs.writeSync(fd, sizeBuf);
  fs.writeSync(fd, headerBuf);
  for (const item of packed) {
    // Node's fs.writeSync can in principle write fewer bytes for very large
    // slices on some platforms; loop defensively.
    let buf = item.newData;
    if (!buf) {
      const start = dataStart + item.originalOffset;
      buf = originalFile.subarray(start, start + item.node.size);
    }
    for (let p = 0; p < buf.length;) {
      const n = fs.writeSync(fd, buf, p, buf.length - p);
      if (!n) throw new Error('Short write');
      p += n;
    }
  }
  fs.fsyncSync(fd);
} finally { fs.closeSync(fd); }
if (fs.existsSync(dstArchive)) fs.unlinkSync(dstArchive);
fs.renameSync(tmp, dstArchive);
console.log(JSON.stringify({ srcArchive, dstArchive, pristine, headerSize: raw.headerSize, newHeaderSize: headerBuf.length, packed: packed.length, dataEnd: cursor, archiveSize: fs.statSync(dstArchive).size, overrides: [...overrides.keys(), ...(pristine ? [] : ['lib/update-uac.cjs'])] }));
