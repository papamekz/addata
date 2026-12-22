#!/usr/bin/env node
/**
 * Export data/claims.csv for spreadsheet and data-science users.
 * Reads data/digest.json (English titles and findings); run build-data.js first.
 */

const fs = require('fs');
const path = require('path');

const DIGEST = path.join(__dirname, '..', 'data', 'digest.json');
const OUT = path.join(__dirname, '..', 'data', 'claims.csv');

const COLUMNS = [
  'id', 'title', 'category', 'impact_score', 'year', 'country', 'study_design',
  'finding_direction', 'source_type', 'institution', 'source_url', 'source_count',
  'verification_status', 'tags', 'finding', 'file',
];

function cell(value) {
  const text = Array.isArray(value) ? value.join('; ') : String(value ?? '');
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const { claims } = JSON.parse(fs.readFileSync(DIGEST, 'utf8'));
const rows = [COLUMNS.join(','), ...claims.map(c => COLUMNS.map(k => cell(c[k])).join(','))];
fs.writeFileSync(OUT, rows.join('\n') + '\n', 'utf8');
console.log(`Wrote ${claims.length} rows to data/claims.csv`);
