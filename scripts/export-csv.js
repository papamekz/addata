#!/usr/bin/env node
/**
 * export-csv.js — flat CSV export of all claims for spreadsheet / pandas / R users.
 *
 * Source: data/digest.json (English titles + summaries, source URLs, verification status).
 * Output: data/claims.csv (UTF-8 with BOM so Excel detects the encoding, RFC 4180 quoting).
 * Run:    node scripts/export-csv.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const digest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/digest.json'), 'utf8'));
const index = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/index.json'), 'utf8'));
const titleDe = Object.fromEntries(index.claims.map(c => [c.id, c.title]));

const columns = [
  ['id', c => c.id],
  ['category', c => c.category],
  ['impact_score', c => c.impact_score],
  ['year', c => c.year],
  ['source_type', c => c.source_type],
  ['institution', c => c.institution],
  ['title_en', c => c.title],
  ['title_de', c => titleDe[c.id]],
  ['summary_en', c => c.summary],
  ['tags', c => (c.tags || []).join(';')],
  ['source_count', c => c.source_count],
  ['source_urls', c => (c.source_urls || []).join(' ')],
  ['verification_status', c => c.verification_status],
];

function cell(value) {
  if (value === null || value === undefined) return '';
  const s = String(value).replace(/\r?\n/g, ' ');
  return /[",;\n]/.test(s) || s !== s.trim() ? `"${s.replace(/"/g, '""')}"` : s;
}

const lines = [columns.map(([name]) => name).join(',')];
for (const claim of digest.claims) {
  lines.push(columns.map(([, get]) => cell(get(claim))).join(','));
}

const out = path.join(ROOT, 'data/claims.csv');
fs.writeFileSync(out, '﻿' + lines.join('\r\n') + '\r\n', 'utf8');
console.log(`✓ data/claims.csv (${digest.claims.length} rows, ${columns.length} columns)`);
