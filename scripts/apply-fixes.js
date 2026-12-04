#!/usr/bin/env node
/**
 * apply-fixes.js — merge audit results produced by agents into the shared files.
 *
 *   node scripts/apply-fixes.js .work/fixes-*.json
 *
 * Each input file: { "<id>": { action, en: {title_en, zusammenfassung, kernbefund, relevanz} | null,
 *                              verification: {status, checked, source_checked, note} } }
 * Claim .md files are edited directly by the agents; this script updates
 * titles_en.json, translations_en.json and verification.json, and lists
 * claims marked "removal_recommended" for manual review (it never deletes).
 * Run `node scripts/sync-index.js` (or `npm run build`) afterwards.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const P = rel => path.join(ROOT, rel);
const rj = rel => JSON.parse(fs.readFileSync(P(rel), 'utf8'));
const wj = (rel, o) => fs.writeFileSync(P(rel), JSON.stringify(o, null, 2) + '\n');

const files = process.argv.slice(2);
if (!files.length) { console.error('usage: node scripts/apply-fixes.js <fixes.json ...>'); process.exit(1); }

const titles = rj('data/titles_en.json');
const tr = rj('data/translations_en.json');
const ver = rj('data/verification.json');
const known = new Set(rj('data/index.json').claims.map(c => c.id));
const counts = {};
const removal = [];

for (const f of files) {
  const fixes = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const [id, fx] of Object.entries(fixes)) {
    if (!known.has(id)) { console.warn(`  skip unknown id ${id} (${f})`); continue; }
    counts[fx.action] = (counts[fx.action] || 0) + 1;
    if (fx.action === 'removal_recommended') removal.push(`${id}: ${fx.verification ? fx.verification.note : ''}`);
    if (fx.en) {
      if (fx.en.title_en) titles[id] = fx.en.title_en;
      tr[id] = { zusammenfassung: fx.en.zusammenfassung, kernbefund: fx.en.kernbefund, relevanz: fx.en.relevanz };
    }
    if (fx.verification && fx.verification.status) ver.claims[id] = fx.verification;
  }
}
ver.last_updated = new Date().toISOString().slice(0, 10);
wj('data/titles_en.json', titles);
wj('data/translations_en.json', tr);
wj('data/verification.json', ver);

console.log('✓ applied:', JSON.stringify(counts));
if (removal.length) {
  console.log('removal_recommended (review manually):');
  removal.forEach(r => console.log('  ' + r));
}
