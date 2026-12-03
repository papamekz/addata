#!/usr/bin/env node
/**
 * release.js — runs build and audit steps in the correct order.
 *
 *   node scripts/release.js            build + offline audits
 *   node scripts/release.js --urls     additionally run the network URL audit
 *   node scripts/release.js --check    audits only, no rebuild
 *
 * Stops at the first failing step.
 */

const { execFileSync } = require('child_process');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const args = new Set(process.argv.slice(2));

const build = [
  'sync-index.js',
  'build-data.js',
  'export-rag-jsonl.js',
  'export-csv.js',
  'build-agent-artifacts.js',
  'build-checksums.js',
];
const audits = ['audit-data.js'];
if (args.has('--urls')) audits.push('audit-urls.js');

const steps = args.has('--check') ? audits : [...build, ...audits];

for (const script of steps) {
  console.log(`\n▶ ${script}`);
  try {
    execFileSync(process.execPath, [path.join(__dirname, script)], { cwd: ROOT, stdio: 'inherit' });
  } catch (err) {
    console.error(`\n✗ ${script} failed (exit ${err.status})`);
    process.exit(err.status || 1);
  }
}
console.log(`\n✓ ${steps.length} steps completed`);
