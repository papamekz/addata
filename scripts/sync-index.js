#!/usr/bin/env node
/**
 * sync-index.js — sync data/index.json fields from claim frontmatter
 * (title, impact_score, source year/type/institution/open_access).
 * Frontmatter is the source of truth. Run before build-data.js.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const INDEX = path.join(ROOT, 'data/index.json');
const index = JSON.parse(fs.readFileSync(INDEX, 'utf8'));
const get = (txt, re) => { const m = txt.match(re); return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : null; };
let changed = 0;
for (const c of index.claims) {
  const raw = fs.readFileSync(path.join(ROOT, c.file), 'utf8');
  const fm = (raw.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
  const src = (fm.match(/^source:\r?\n((?:[ \t]+.*\r?\n?)*)/m) || [])[1] || '';
  const next = {
    title: get(fm, /^title:\s*(.+)$/m),
    impact_score: Number(get(fm, /^impact_score:\s*(\d+)/m)) || null,
    year: Number(get(src, /^\s+year:\s*(\d{4})/m)) || null,
    source_type: get(src, /^\s+type:\s*(\S+)/m),
    institution: get(src, /^\s+institution:\s*(.+)$/m),
  };
  const oa = get(src, /^\s+open_access:\s*(true|false)/m);
  if (oa) next.open_access = oa === 'true';
  for (const [k, v] of Object.entries(next)) {
    if (v !== null && v !== undefined && c[k] !== v) { c[k] = v; changed++; }
  }
}
fs.writeFileSync(INDEX, JSON.stringify(index, null, 2) + '\n');
console.log(`✓ data/index.json synced from frontmatter (${changed} field updates)`);
