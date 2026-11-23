#!/usr/bin/env node
/**
 * build-checksums.js — SHA-256 checksums for the core data files.
 *
 * Output: SHA256SUMS (GNU coreutils format; verify with `sha256sum -c SHA256SUMS`).
 * Run:    node scripts/build-checksums.js
 * Check:  node scripts/build-checksums.js --verify
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'SHA256SUMS');
const FILES = [
  'data/index.json',
  'data/digest.json',
  'data/rag-chunks.jsonl',
  'data/claims.csv',
  'data/verification.json',
  'data/advertising-quotes.json',
  'web/data.js',
];

function sha256(rel) {
  return crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex');
}

if (process.argv.includes('--verify')) {
  let failed = 0;
  for (const line of fs.readFileSync(OUT, 'utf8').split(/\r?\n/).filter(Boolean)) {
    const [hash, rel] = line.split(/\s+\*?/);
    const ok = fs.existsSync(path.join(ROOT, rel)) && sha256(rel) === hash;
    if (!ok) failed++;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${rel}`);
  }
  process.exit(failed ? 1 : 0);
}

const lines = FILES
  .filter(rel => fs.existsSync(path.join(ROOT, rel)))
  .map(rel => `${sha256(rel)}  ${rel}`);
fs.writeFileSync(OUT, lines.join('\n') + '\n');
console.log(`✓ SHA256SUMS (${lines.length} files)`);
