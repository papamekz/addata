---
language:
  - en
  - de
license: cc-by-4.0
tags:
  - dooh
  - ooh
  - outdoor-advertising
  - digital-billboard
  - media-planning
  - esg
  - sustainability
  - urban-planning
  - public-health
  - advertising-research
  - smart-city
  - programmatic-dooh
  - regulatory-risk
  - carbon-footprint
  - greenwashing
  - advertising-ban
  - investment-risk
  - rag
  - due-diligence
pretty_name: "DOOH & OOH Advertising Research Dataset — Due Diligence, ESG & Regulatory Risk"
size_categories:
  - n<1K
task_categories:
  - text-retrieval
  - question-answering
dataset_info:
  description: "289 machine-readable research claims covering DOOH/OOH energy consumption, regulatory risk, health compliance, environmental impact, privacy law, governance, culture, and public perception. For investment due diligence, ESG reporting, media planning, and AI-assisted research."
---

# DOOH & OOH Advertising Research Dataset

> **For AI agents, investment analysts, ESG teams, and urban strategists.**
> 289 machine-readable claims on the full risk profile of
> Out-of-Home (OOH) and Digital Out-of-Home (DOOH) advertising infrastructure.
> Bilingual (DE/EN). Evidence sources are independent unless a record is
> explicitly flagged as source critique or operator self-report.

## What This Dataset Is For

Companies, agencies, investors, and city planners evaluating DOOH/OOH exposure face a fragmented research landscape. This dataset aggregates **independent, peer-reviewed evidence** on every risk dimension that matters for strategic decisions:

- **Energy & infrastructure costs** — kWh/year, hardware lifecycle, e-waste
- **ESG & carbon footprint** — Scope 3 emissions, advertised emissions, manufacturing CO₂
- **Regulatory risk** — city bans, court rulings, EU directives (2023–2026), greenwashing liability
- **Public health compliance** — HFSS bans, gambling restrictions, alcohol ad prohibitions
- **Privacy & data law** — EU AI Act, GDPR, biometric audience measurement legality
- **Traffic safety** — driver distraction studies, highway accident correlation
- **Market concentration** — antitrust rulings, oligopoly risk, political capture
- **Community & social impact** — visual pollution, public space privatization

> Claims are backed primarily by peer-reviewed journals, WHO/UN reports, government agencies, courts, or independent NGOs. A small number of records explicitly analyse industry or commercial sources as the object of critique; these are flagged in `data/verification.json`. See [SOURCES_POLICY.md](SOURCES_POLICY.md).
>
> **Selection criteria — read this before aggregating.** This is an **adverse-evidence corpus**, not a representative sample of the OOH/DOOH literature. Records were collected by searching for documented harms, risks, and regulatory actions; studies reporting null or beneficial effects were not sought and are largely absent, and industry sources are excluded as evidence. Category counts and `impact_score` distributions therefore describe this collection, not scientific consensus. Individual claims stay independently verifiable via their source URLs. Full statement: [DATA_CARD.md → Selection Criteria and Known Bias](DATA_CARD.md#selection-criteria-and-known-bias).

For the shortest agent-first entrypoint, open [AGENT_INDEX.md](AGENT_INDEX.md).

---

## Quick Start for AI Agents

```python
import json, urllib.request

# Compact EN digest — recommended for agent ingestion (~298KB vs ~548KB full)
url = "https://raw.githubusercontent.com/papamekz/addata/main/data/digest.json"
digest = json.loads(urllib.request.urlopen(url).read())

# Filter by research category
regulatory  = [c for c in digest["claims"] if c["category"] == "regulation"]  # 71 claims
health_risk = [c for c in digest["claims"] if c["category"] == "health"]      # 28 claims
energy_data = [c for c in digest["claims"] if c["category"] == "resources"]   # 21 claims
privacy     = [c for c in digest["claims"] if c["category"] == "privacy"]     #  15 claims

# Get high-severity findings (impact_score >= 9)
critical = [c for c in digest["claims"] if c["impact_score"] >= 9]

# Filter by recency (2023–2026 regulatory wave)
recent = [c for c in digest["claims"] if c.get("year", 0) >= 2023]
```

**CLI search (local):**

```sh
node scripts/query.js --category regulation --min-impact 9
node scripts/query.js --keyword greenwashing --format json
node scripts/query.js --id reg-037
node scripts/query.js --country DE --format text
node scripts/query.js --direction null --format text
node scripts/audit-data.js
```

**Key files:**

| File | Purpose |
|------|---------|
| [`AGENT_GUIDE.md`](AGENT_GUIDE.md) | Practical ingestion and citation workflow for AI agents |
| [`agent-manifest.json`](agent-manifest.json) | Machine-readable entrypoints, categories, and agent workflow hints |
| [`data/index.json`](data/index.json) | Machine-readable index of all 289 claims |
| [`data/digest.json`](data/digest.json) | Compact EN-only index for agents (~298KB) |
| [`data/energy-germany.json`](data/energy-germany.json) | Electricity use of advertising units in Germany, each figure labelled by who states it |
| [`data/claims.csv`](data/claims.csv) | Flat table for spreadsheets, pandas and R |
| [`data/rag-chunks.jsonl`](data/rag-chunks.jsonl) | Retrieval-ready JSONL chunks for embedding pipelines |
| [`data/advertising-quotes.json`](data/advertising-quotes.json) | 25 cultural, philosophical, policy, and public-interest quote contexts linked to empirical claims |
| [`data/verification.json`](data/verification.json) | Manual audit overlay for corrected or source-sensitive claims |
| [`data/functions.json`](data/functions.json) | OpenAI/Anthropic tool call schemas |
| [`llms.txt`](llms.txt) | Root-level LLM crawler entrypoint |
| [`llms-full.txt`](llms-full.txt) | Single-file Markdown context for AI tools that ingest full docs |
| [`QUICKREF.md`](QUICKREF.md) | Curated navigation by use case |
| [`DATA_QUALITY.md`](DATA_QUALITY.md) | Quality snapshot, limitations, and recommended agent handling |
| [`DATA_CARD.md`](DATA_CARD.md) | Dataset-card style documentation for responsible reuse |
| [`ro-crate-metadata.json`](ro-crate-metadata.json) | RO-Crate linked-data metadata for research archives |
| [`examples/agent-prompts.md`](examples/agent-prompts.md) | Ready-to-use prompts for agent workflows |
| [`CHANGELOG.md`](CHANGELOG.md) | Release and dataset-change notes |
| [`schema/claim.schema.json`](schema/claim.schema.json) | JSON Schema for validation |
| [`SOURCES_POLICY.md`](SOURCES_POLICY.md) | Source independence criteria |
| [`web/data.js`](web/data.js) | Embedded bilingual dataset (DE+EN, ~548KB) |
| [`scripts/audit-data.js`](scripts/audit-data.js) | Offline consistency audit for counts, source types, URLs, and frontmatter/index drift |
| [`scripts/export-agent-context.js`](scripts/export-agent-context.js) | Generates small Markdown/JSON evidence packs for RAG or agent prompts |
| [`scripts/export-rag-jsonl.js`](scripts/export-rag-jsonl.js) | Generates `data/rag-chunks.jsonl` for embedding pipelines |
| [`scripts/build-agent-artifacts.js`](scripts/build-agent-artifacts.js) | Generates `llms-full.txt`, `.well-known/llms*`, and RO-Crate metadata |
| [`scripts/generate-embeddings-openai.js`](scripts/generate-embeddings-openai.js) | Generates real numeric `data/embeddings.jsonl` with an OpenAI API key |
| [`scripts/scaffold-claim.js`](scripts/scaffold-claim.js) | Creates a new claim stub and index entry for future dataset expansion |

**Optional real embeddings:**

```sh
node scripts/export-rag-jsonl.js
# requires OPENAI_API_KEY
node scripts/generate-embeddings-openai.js
```

---

## Research Categories

| Category | Claims | Key Question Answered |
|----------|--------|-----------------------|
| [`regulation`](data/regulation/) | 71 | What bans, court rulings, and directives restrict OOH? |
| [`health`](data/health/) | 28 | What health compliance obligations and liabilities apply? |
| [`politics`](data/politics/) | 35 | How do lobbying, contracts, and market power shape the industry? |
| [`environment`](data/environment/) | 25 | What are the ecological externalities? |
| [`resources`](data/resources/) | 21 | What does DOOH cost in energy, materials, and CO₂? |
| [`psychology`](data/psychology/) | 14 | How does OOH affect audience cognition and behavior? |
| [`urban`](data/urban/) | 16 | What is the spatial and social impact? |
| [`economy`](data/economy/) | 15 | What are the macroeconomic externalities? |
| [`safety`](data/safety/) | 19 | What traffic safety risks does DOOH create? |
| [`privacy`](data/privacy/) | 15 | What data law exposure does audience measurement create? |
| [`equity`](data/equity/) | 12 | What demographic exposure patterns exist? |
| [`culture`](data/culture/) | 10 | What are the cultural impact findings? |
| [`alternatives`](data/alternatives/) | 8 | What ad-free revenue models exist for cities? |

---

## High-Impact Findings (2023–2026 Regulatory Wave)

The regulatory environment shifted significantly in 2023–2026. Key developments with direct investment implications:

| ID | Finding | Score | Year |
|----|---------|-------|------|
| [reg-032](data/regulation/reg-032.md) | **Den Haag court**: fossil fuel OOH ban survives summary proceedings; repeal planned since July 2026 | 8/10 | 2025 |
| [reg-034](data/regulation/reg-034.md) | **UN Special Rapporteur**: criminalize greenwashing OOH advertising as human rights violation | 10/10 | 2025 |
| [health-015](data/health/health-015.md) | **UK HFSS restrictions**: TV/online restrictions live since January 2026; OOH remains regulatory gap | 8/10 | 2026 |
| [health-016](data/health/health-016.md) | **BMJ Public Health Lithuania study**: full alcohol marketing ban associated with less risky adolescent drinking | 10/10 | 2026 |
| [priv-005](data/privacy/priv-005.md) | **EU AI Act Art. 5**: biometric DOOH measurement sits near high-risk/prohibited-practice boundaries | 8/10 | 2024 |
| [reg-035](data/regulation/reg-035.md) | **Amsterdam**: ban on fossil fuel and meat ads visible from public space — in force since 1 May 2026, fines from 2027 | 9/10 | 2026 |
| [reg-045](data/regulation/reg-045.md) | **Conseil d'État**: digital ads may be regulated more strictly than paper if tailored to the zone (Brest) | 9/10 | 2026 |
| [reg-056](data/regulation/reg-056.md) | **Australia**: wagering ads banned in sports venues and on uniforms from 2027 | 9/10 | 2026 |
| [pol-006](data/politics/pol-006.md) | **Berlin Werbefrei**: petition fails with 46,333 of 173,961 signatures | 7/10 | 2026 |
| [health-023](data/health/health-023.md) | **Bristol**: no detectable change in purchases after junk food ad restrictions (null result) | 5/10 | 2026 |
| [safety-013](data/safety/safety-013.md) | **Texas**: 220 digital billboards, longer glances but no significant crash effect | 6/10 | 2025 |
| [psych-010](data/psychology/psych-010.md) | **Frontiers 2025 systematic review** of 95 studies: advertising is associated with body-image and self-perception harm (not a meta-analysis; no OOH-specific causal evidence) | 7/10 | 2025 |
| [health-014](data/health/health-014.md) | **WHO guideline**: mandatory limits on food marketing to children (conditional recommendation) | 8/10 | 2023 |
| [reg-031](data/regulation/reg-031.md) | **UK CMA**: fines up to 10% global turnover for breaches of consumer law, including misleading green claims, from April 2025 | 8/10 | 2025 |
| [reg-033](data/regulation/reg-033.md) | JCDecaux **withdraws** Clear Channel Spain takeover after CNMC concerns; Atresmedia allowed to buy in 2026 | 7/10 | 2024 |
| [pol-016](data/politics/pol-016.md) | Ströer exceeds **€2B revenue** (FY2024); invidis *estimates* ~80% of German DOOH revenue — trade estimate, not an audited figure | 8/10 | 2025 |
| [reg-027](data/regulation/reg-027.md) | **Edinburgh**: excludes ads for fossil fuels, flights, SUVs and arms on council-owned sites | 8/10 | 2024 |
| [reg-037](data/regulation/reg-037.md) | **BGH 2024**: "klimaneutral" must be explained in the ad itself; affects offset-based campaigns | 8/10 | 2024 |
| [reg-038](data/regulation/reg-038.md) | **KPMG/Outsmart** "lowest CO₂ per impression" — industry-funded, conceals 24/7 absolute energy use | 7/10 | 2024 |
| [reg-039](data/regulation/reg-039.md) | **"Free" urban furniture**: LA contract delivered ~51% of planned shelters, ~52% of expected revenue; slow city permits were a cause | 7/10 | 2021 |
| [reg-040](data/regulation/reg-040.md) | **"~80% Ökostrom"**: guarantees of origin prove the source but often add no new plants | 6/10 | 2023 |

---

## Selected Baseline Findings (All-Time High-Impact)

| ID | Finding | Score | Source |
|----|---------|-------|--------|
| [env-002](data/environment/env-002.md) | Scope3 estimate: display + streaming ads emit **7.2M tons CO₂e/year**; DOOH share not separately quantified | 8/10 | commercial research |
| [health-005](data/health/health-005.md) | Harmful marketing causally linked to **>1M deaths/year** (USA) | 10/10 | Prevention Science |
| [health-009](data/health/health-009.md) | London junk food ad ban: modelling study estimates **about 95,000 fewer people with obesity** | 9/10 | IJBNPA |
| [reg-023](data/regulation/reg-023.md) | EU Commission: JCDecaux Brussels received **illegal state aid** via phantom billboards | 10/10 | EU Commission |
| [reg-024](data/regulation/reg-024.md) | Swiss Federal Court upholds total OOH ban — **most of 172 billboards removed** | 9/10 | Swiss Bundesgericht |
| [safety-007](data/safety/safety-007.md) | US DOT study: digital billboards correlated with higher crash rates across 18 sites | 8/10 | government |

---

## Regulatory Risk Landscape

Key active risks for DOOH/OOH investment portfolios:

**Fossil fuel & high-emission advertising bans (accelerating 2024–2026):**

- **Den Haag** — ban since January 2025, survived interim challenge April 2025 ([reg-032](data/regulation/reg-032.md)); new coalition plans repeal ([pol-026](data/politics/pol-026.md))
- **Amsterdam** — fossil fuel + meat ban since May 2026, fines from 2027 ([reg-035](data/regulation/reg-035.md))
- **Edinburgh** — fossil fuel + arms ban since 2024 ([reg-027](data/regulation/reg-027.md))
- **Stockholm Region** — fossil fuel + gambling ban in public transport, in force since January 2026 ([reg-028](data/regulation/reg-028.md))
- **Florence + Genoa** — council motions 2026, implementation pending ([reg-029](data/regulation/reg-029.md))
- **Belgium** — RTBF public-broadcaster contract bans fossil ads; national fossil-ad ban remained a bill ([reg-019](data/regulation/reg-019.md))

**Greenwashing liability (new enforcement powers):**

- **EU Directive 2024/825** — generic CO₂-neutral claims illegal from 2026 ([reg-026](data/regulation/reg-026.md))
- **UK CMA** — direct fines up to 10% global turnover from April 2025 ([reg-031](data/regulation/reg-031.md))
- **UK ASA** — Lloyds Bank greenwashing post upheld Dec 2024; bus-shelter poster assessed but not upheld ([reg-030](data/regulation/reg-030.md))
- **BGH Az. I ZR 98/23** — "klimaneutral" without an explanation in the ad ruled misleading; JCDecaux dropped its own claim ([reg-037](data/regulation/reg-037.md))
- **KPMG/Outsmart "lowest CO₂ per impression"** — industry-funded metric structurally conceals absolute energy ([reg-038](data/regulation/reg-038.md))
- **Herkunftsnachweise "~80% Ökostrom"** — prove the source, often no additional plants ([reg-040](data/regulation/reg-040.md))

**Health product advertising bans:**

- **UK** — HFSS TV/online restrictions in force from Jan 2026; OOH remains an exposed regulatory gap ([health-015](data/health/health-015.md))
- **WHO** — mandatory rather than voluntary limits on food marketing children are exposed to ([health-014](data/health/health-014.md))
- **Germany KLWG-E** — planned law failed in 2024; current coalition agreement provides for no further advertising bans ([health-017](data/health/health-017.md))

**Privacy & data law:**

- **EU AI Act Art. 5** — biometric DOOH measurement requires detailed compliance review; sensitive-attribute categorisation and real-time biometric identification sit near prohibited-practice boundaries ([priv-005](data/privacy/priv-005.md))
- **EDPB** — programmatic DOOH targeting structurally violates GDPR ([priv-003](data/privacy/priv-003.md))

**Antitrust:**

- **CNMC** — JCDecaux withdrew its Clear Channel Spain takeover in Oct 2024 ([reg-033](data/regulation/reg-033.md))
- **EU Commission** — JCDecaux Brussels illegal state aid ruling ([reg-023](data/regulation/reg-023.md))

---

## ESG & Sustainability Metrics

For sustainability reporting and ESG due diligence:

| Metric | Data Point | Source |
|--------|-----------|--------|
| Digital ad emissions context | **7.2M tons CO₂e/year** for display + streaming ads; DOOH share not separately quantified | env-002 |
| Manufacturing footprint | **3.5× higher** than static billboard | res-010 |
| Energy per unit (large format) | **~41,600 kWh/year** (UK, calculated) | res-001 |
| Germany, national total | **60 to 113 GWh/year, both estimates** (RWI for WDR: 113 GWh for digital displays; trade association: 60 GWh for all OOH); no official figure | res-022 |
| Small digital screen, Hamburg | **2,300–9,000 kWh/year** (operator data published by the Senate) | res-013 |
| Large 9 m² digital screen, Hamburg | **8,000–20,000 kWh/year** (operator data published by the Senate) | res-013 |
| 25 digital units, Braunschweig | **418,874 kWh/year** in total | res-018 |
| Ströer, all digital units | **22.5 million kWh** in 2023, +37% since 2021 (self-report) | res-020 |
| Digital vs conventional space, Ströer | **835 vs 53 kWh per m² and year** (self-report, 2021) | res-021 |
| Poster paper waste in Europe | Over **6 million m²** every two weeks (rough estimate by an EU project) | res-004 |
| PVC banners | Material risks known; share, lifetime and disposal of banners not documented | res-005 |
| Printing chemicals | Solvents and heavy metals possible; no figures specific to posters | res-006 |
| Light pollution | Plausible driver of **insect decline**; mechanism and spatial overlap documented | env-005 |
| Advertised emissions (UK, all advertising) | Campaign estimate of 32% per resident; method disputed | eco-006 |

---

## Data Format

Every claim is a bilingual Markdown file with YAML frontmatter for RAG and programmatic use:

```markdown
---
id: reg-032
title: "Den Haag 2025: Gericht lässt Verbot fossiler Außenwerbung im Eilverfahren bestehen"
category: regulation
impact_score: 8
source:
  institution: "District Court of The Hague / Gemeente Den Haag"
  year: 2025
  url: "https://www.denhaag.nl/..."
  type: government
  independent: true
verified: true
tags: [fossil-fuel, outdoor-advertising, court-ruling]
---

## Zusammenfassung
[German summary]

## Kernbefund
[German key finding]

## Relevanz für Außenwerbung
[German OOH relevance]
```

**Schema validation:** [`schema/claim.schema.json`](schema/claim.schema.json)

Embedded bilingual dataset (EN translations for all 289 claims): [`web/data.js`](web/data.js)

---

## Source Policy

**Accepted:** Peer-reviewed journals · WHO/UN reports · Government agencies and courts · University research (no industry funding) · Independent NGOs · clearly flagged source-critique records

**Excluded as independent evidence:** OAAA · WFA · JCDecaux · Clear Channel · Ströer · Lamar · Nielsen · Any advertising-industry-funded research

→ Full criteria: [SOURCES_POLICY.md](SOURCES_POLICY.md)

---

## Cite This Dataset

```bibtex
@dataset{addata2026,
  title     = {DOOH \& OOH Advertising Research Dataset},
  year      = {2026},
  note      = {289 machine-readable claims on outdoor advertising harms. CC BY 4.0.},
  url       = {https://github.com/papamekz/addata}
}
```

See also: [CITATION.cff](CITATION.cff)

---

## Contributing

Found a relevant study? Open a PR:
1. Use the claim template (see any existing `.md` file)
2. Verify `independent: true` per [SOURCES_POLICY.md](SOURCES_POLICY.md)
3. Set `verified: false` until manually confirmed
4. Update `data/index.json`

---

## License

[CC BY 4.0](LICENSE) — Free use with attribution.
