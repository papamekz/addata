# Data Quality and Limitations

This dataset is a curated risk and harm evidence base for OOH/DOOH advertising
analysis. It is designed for due diligence, ESG review, public-interest research,
urban planning, and policy analysis. It is not a neutral market overview and it
should not be used as the only source for commercial forecasting.

## Current Quality Snapshot

- Empirical claims: 266
- Cultural quote context records: 25
- Retrieval chunks: 291
- Languages: bilingual — every claim has a German source summary and an English
  translation (`data/translations_en.json`, `data/titles_en.json`); quote records are
  English-language source material
- Validation status: `scripts/audit-data.js` reports no structural errors
- Public package status: `upload/scripts/check-public-release.js` passes

## Strengths

- Strong coverage of regulatory, health, environment, safety, privacy, politics,
  and urban-risk dimensions.
- High agent usability through `data/digest.json`, `data/rag-chunks.jsonl`,
  `agent-manifest.json`, `llms.txt`, `QUICKREF.md`, and `SKILL.md`.
- Source-sensitive records are separated with `data/verification.json`,
  `source_count`, `source_type`, and source policy notes.
- Quote records are explicitly marked as interpretive context, not empirical
  evidence.
- The portable `upload/` folder can be audited and rebuilt independently.

## Known Limitations

- **Audit status (December 2026).** The dataset once held 189 entries from before
  1.4.0. Eight were removed because no source supported them, and 15 were merged
  into another record with the same source (see `merged` in `data/verification.json`).
  Of the remaining 166 older entries, 100 were corrected, 54 confirmed and
  11 kept with a warning about the source. 1 is still `unconfirmed` (reg-008).
  Checks mostly used extracts from search results, not full documents. Links were
  not tested automatically.
- `study_design`, `country` and `finding_direction` exist only on records added or
  replaced since 1.4.0. A missing value means "not yet classified".

- **Directional selection (the corpus-level limitation).** Claims were collected by
  searching for harms, risks, and adverse findings. Studies reporting null or
  beneficial effects were not sought until version 1.4.0 and are still largely absent, independent of source
  quality. Corpus-level aggregates — category counts, `impact_score` distributions,
  the negative-to-positive ratio — therefore describe this collection, not the state
  of the literature. The full statement is in `DATA_CARD.md`
  ("Selection Criteria and Known Bias"); the citation rules are in `SOURCES_POLICY.md`.
- Every claim has at least two source URLs, but these are not always independent.
  Some second links are another copy or part of the same work. The note in
  `data/verification.json` says so for the entries checked since 1.5.1.
- Some claims are jurisdiction-specific. Agents should not generalize a local
  court ruling, city policy, or national advertising rule to all markets unless a
  claim explicitly supports that scope.
- Some records document industry or commercial material as the object of critique.
  These are not independent evidence of public benefit and must be read with
  `data/verification.json` and `SOURCES_POLICY.md`.
- Quote context records include literary, philosophical, policy, and public-life
  quotations. They support framing and interpretation only; they do not prove
  factual claims.
- URL availability changes over time. Run `node scripts/audit-urls.js` before a
  formal release or citation-heavy downstream use.
- Numeric embeddings are optional and not committed unless generated from a real
  embedding model. `scripts/generate-embeddings-openai.js` refuses fake vectors.

## Recommended Agent Handling

1. Use `data/digest.json` or `data/rag-chunks.jsonl` for retrieval.
2. Read the full Markdown claim before citing.
3. Prefer claims with multiple source URLs for high-stakes conclusions.
4. Treat `impact_score` as prioritization, not as a statistical effect size.
5. Separate evidence from inference in generated analysis.
6. Use quote records only as cultural or ethical context.
7. Cite original source URLs, not only dataset file paths.

## Improvement Priorities

1. Add second sources to high-impact single-source claims.
2. Replace unstable URLs with official landing pages, DOI pages, court pages, or
   archived/public repository links.
3. Add more non-European jurisdictional comparisons only when sources are strong.
4. Add explicit caveats to claims based on estimates, correlations, or local
   policy contexts.
5. Periodically rebuild `web/data.js`, `data/digest.json`, and
   `data/rag-chunks.jsonl` after edits.

