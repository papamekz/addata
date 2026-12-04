#!/usr/bin/env node
/**
 * import-candidates.js — turn researched candidate claims (JSON) into claim files.
 *
 *   node scripts/import-candidates.js .work/candidates-*.json [--skip=file#0,file#3] [--dry-run]
 *
 * Candidate shape: see AGENT_CLAIM_WORKFLOW.md (category, title_de/en, impact_score,
 * impact_type, tags, source{...}, corroborating_sources[], study_design,
 * zusammenfassung/kernbefund/relevanz _de/_en, evidence_quote).
 * Assigns the next free id per category, writes data/<category>/<id>.md and
 * updates index.json, titles_en.json, translations_en.json, verification.json.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const P = rel => path.join(ROOT, rel);
const rj = rel => JSON.parse(fs.readFileSync(P(rel), 'utf8'));
const wj = (rel, o) => fs.writeFileSync(P(rel), JSON.stringify(o, null, 2) + '\n');

const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const skipArg = args.find(a => a.startsWith('--skip='));
const skip = new Set(skipArg ? skipArg.slice(7).split(',') : []);
const files = args.filter(a => !a.startsWith('--'));

const PREFIX = { alternatives: 'alt', culture: 'culture', economy: 'eco', environment: 'env', equity: 'equity', health: 'health', politics: 'pol', privacy: 'priv', psychology: 'psych', regulation: 'reg', resources: 'res', safety: 'safety', urban: 'urban' };
const schema = rj('schema/claim.schema.json');
const impactEnum = new Set(schema.properties.impact_type.items.enum);
const sourceEnum = new Set(schema.properties.source.properties.type.enum);
const index = rj('data/index.json');
const titles = rj('data/titles_en.json');
const tr = rj('data/translations_en.json');
const ver = rj('data/verification.json');
const today = new Date().toISOString().slice(0, 10);

const existingUrls = new Set();
for (const c of index.claims) {
  const raw = fs.readFileSync(P(c.file), 'utf8');
  for (const m of raw.matchAll(/url:\s*"([^"]+)"/g)) existingUrls.add(m[1].replace(/\/$/, ''));
}

function nextId(cat) {
  const pre = PREFIX[cat];
  const nums = index.claims.map(c => c.id).filter(id => id.startsWith(pre + '-')).map(id => Number(id.split('-')[1]));
  return `${pre}-${String(Math.max(0, ...nums) + 1).padStart(3, '0')}`;
}
const q = s => JSON.stringify(String(s ?? ''));
function srcYaml(s, ind) {
  const L = [`${ind}title: ${q(s.title)}`];
  if (s.authors && s.authors.length) { L.push(`${ind}authors:`); s.authors.forEach(a => L.push(`${ind}  - ${q(a)}`)); }
  L.push(`${ind}institution: ${q(s.institution)}`);
  if (s.year) L.push(`${ind}year: ${Number(s.year)}`);
  L.push(`${ind}url: ${q(s.url)}`);
  if (s.doi) L.push(`${ind}doi: ${q(s.doi)}`);
  L.push(`${ind}type: ${sourceEnum.has(s.type) ? s.type : 'grey-literature'}`, `${ind}open_access: ${!!s.open_access}`, `${ind}independent: ${s.independent !== false}`);
  return L;
}

const created = [], problems = [];
for (const f of files) {
  const base = path.basename(f, '.json');
  JSON.parse(fs.readFileSync(f, 'utf8')).forEach((c, i) => {
    const key = `${base}#${i}`;
    if (skip.has(key)) return;
    if (!PREFIX[c.category]) return problems.push(`${key}: bad category ${c.category}`);
    if (!c.source || !c.source.url) return problems.push(`${key}: missing source url`);
    if (existingUrls.has(c.source.url.replace(/\/$/, ''))) return problems.push(`${key}: primary URL already used in dataset — duplicate? (${c.title_de})`);
    const id = nextId(c.category);
    const rel = `data/${c.category}/${id}.md`;
    const L = ['---', `id: ${id}`, `title: ${q(c.title_de)}`, `category: ${c.category}`];
    if (c.subcategory) L.push(`subcategory: ${c.subcategory}`);
    L.push(`impact_score: ${Number(c.impact_score)}`, 'impact_type:', ...(c.impact_type || []).filter(t => impactEnum.has(t)).map(t => `  - ${t}`));
    L.push('source:', ...srcYaml(c.source, '  '));
    const cor = (c.corroborating_sources || []).filter(s => s && s.url);
    if (cor.length) {
      L.push('corroborating_sources:');
      cor.forEach(s => { const y = srcYaml(s, '    '); y[0] = '  - ' + y[0].trimStart(); L.push(...y); });
    }
    L.push('verified: true', 'tags:', ...(c.tags || []).map(t => `  - ${t}`), 'languages:', '  - de', '---', '',
      '## Zusammenfassung', '', String(c.zusammenfassung_de).trim(), '',
      '## Kernbefund', '', String(c.kernbefund_de).trim(), '',
      '## Relevanz für Außenwerbung', '', String(c.relevanz_de).trim(), '');
    if (!dry) fs.writeFileSync(P(rel), L.join('\n'));
    index.claims.push({ id, title: c.title_de, category: c.category, impact_score: Number(c.impact_score), year: Number(c.source.year || c.year), source_type: c.source.type, institution: c.source.institution, open_access: !!c.source.open_access, file: rel });
    existingUrls.add(c.source.url.replace(/\/$/, ''));
    titles[id] = c.title_en;
    tr[id] = { zusammenfassung: c.zusammenfassung_en, kernbefund: c.kernbefund_en, relevanz: c.relevanz_en };
    ver.claims[id] = { status: 'verified', checked: today, source_checked: c.source.url, note: `Added ${today} via research agent. Design: ${c.study_design || 'n/a'}. Evidence: "${c.evidence_quote || ''}"` };
    created.push(`${id}  [${key}]  ${c.title_de}`);
  });
}
if (!dry) { wj('data/index.json', index); wj('data/titles_en.json', titles); wj('data/translations_en.json', tr); wj('data/verification.json', ver); }
console.log(`${dry ? '[dry-run] ' : ''}created ${created.length}`);
created.forEach(x => console.log('  ' + x));
if (problems.length) { console.log('skipped:'); problems.forEach(p => console.log('  ' + p)); }
