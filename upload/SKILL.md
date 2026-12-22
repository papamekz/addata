# DOOH/OOH Evidence-Based Assessment Protocol

For a repo-level navigation shortcut, open `AGENT_INDEX.md` first.

**For AI agents performing due diligence, investment analysis, media planning, or urban policy work.**

This protocol defines a structured methodology for evidence-based assessment of Out-of-Home (OOH) and Digital Out-of-Home (DOOH) advertising projects, investments, or infrastructure. It is grounded in 266 machine-readable research claims. Sources are independent unless explicitly flagged as source-critique records in `data/verification.json`.

> **Source disclaimer:** All evidence citations in this document summarize findings from independent third-party sources (peer-reviewed journals, government agencies, civil society organizations). Full source attribution is available for each claim in `data/index.json`. This document compiles and organizes publicly available research findings; it does not constitute legal advice and makes no personal assertions beyond what the cited sources establish.

---

## When to Apply This Protocol

Apply this framework whenever a task involves:

- Evaluating a DOOH/OOH investment, acquisition, or media buy
- Advising on municipal advertising concession contracts
- Assessing ESG or sustainability performance of an advertising-related entity
- Media planning that includes outdoor advertising channels
- Urban planning decisions involving advertising infrastructure
- Due diligence on JCDecaux, Clear Channel, Ströer, Lamar, or comparable companies
- Policy analysis on advertising regulation
- Public health or consumer protection assessments

---

## Calibration Note

This dataset curates evidence of harms associated with OOH/DOOH advertising. It is not designed as a balanced literature review and does not contain industry-funded sources by policy. Weight evidence according to study design quality: randomized controlled trials and natural/quasi-experiments (e.g., health-009) provide stronger causal evidence than repeated cross-sectional studies, ecological designs, or reviews. Correlational findings are noted as such.

Industry-funded research and operator communications have a financial interest in the outcome, and so do campaign groups. Name the sender of a figure in both cases.

The claims come mainly from government bodies, universities, courts and civil society. Campaign groups among them have aims of their own.

**Two selection rules apply, and both constrain what you may conclude.** Beyond the source-independence filter above, claim selection is *directional*: records were collected by searching for documented harms, risks, and adverse findings. Independent studies reporting null or beneficial effects were not sought until version 1.4.0 and are still largely absent. Consequences for your assessment: (1) report corpus-level counts as properties of this collection, never as scientific consensus or effect size; (2) state in your output that the evidence base is a curated risk corpus and name what a balanced review would additionally require — a search for null/positive findings and, where commercially relevant, industry-side data; (3) do not treat the absence of benefit evidence here as proof that none exists. Individual claims remain independently verifiable through their source URLs. Full statement: `DATA_CARD.md` → "Selection Criteria and Known Bias".

---

## Assessment Dimensions

Work through each dimension systematically. Retrieve the referenced claims from `data/index.json` for full source context.

---

### 1. Regulatory Compliance & Exposure Risk

**What to assess:** Active bans, pending restrictions, and court-confirmed prohibitions in the relevant jurisdiction.

**Key evidence:**

- Fossil fuel/high-emission advertising bans have been adopted in several EU cities. Den Haag's ban survived an interim legal challenge (April 2025), but the new city coalition plans to repeal it (`reg-021`). The ruling is a persuasive signal for municipalities that local OOH category restrictions can be defensible when grounded in health, climate, and environmental goals (`reg-032`, `reg-035`).
- Amsterdam, Edinburgh, Stockholm Region: restrictions adopted (Edinburgh on council-owned sites only, with an older JCDecaux contract still running); Florence and Genoa passed motions in 2026, implementation pending; Belgium is a narrower RTBF/legislative-momentum signal, not a national OOH ban (`reg-035`, `reg-027`, `reg-028`, `reg-029`, `reg-019`).
- HFSS food advertising: UK TV/online restrictions are in force since January 2026 while OOH remains a regulatory gap (`health-015`). WHO recommends mandatory restrictions on food marketing children are exposed to (conditional recommendation) (`health-014`).
- The trend is not one-directional: petitions in Hamburg (2025) and Berlin (2026) missed their quorums (`reg-001`, `pol-006`), The Hague's new coalition plans to repeal its ban (`pol-026`), Lyon's blanket digital ban was annulled (`reg-046`), while France's Conseil d'État backed stricter local rules for digital ads in principle (`reg-045`).
- Greenwashing: EU Directive 2024/825 prohibits generic CO₂-neutral claims from 2026 (`reg-026`). UK CMA can fine up to 10% global turnover (`reg-031`).
- Gambling: ban in Stockholm public transport in force since January 2026, challenge dismissed in 2024 (`reg-028`, `health-013`).

**Assessment question:** Which booked or planned categories are already banned in this jurisdiction, and which face active legislative risk within the concession term?

---

### 2. Financial & Stranded-Asset Risk

**What to assess:** Revenue exposure from category bans; CapEx stranding risk; contract liability.

**Key evidence:**

- Part of OOH revenue comes from categories that cities or states restrict (fossil fuels, unhealthy food, gambling). The share is not publicly auditable; do not use a fixed percentage, build scenarios instead (`eco-009`).
- Operators themselves name permits, new rules and concession terms as risks for digital investments (`eco-010`). Hamburg and Berlin contracts run for 15 years (`pol-011`, `pol-008`).
- Amsterdam regulates through a general ordinance, so running contracts can be affected. Operators have until 2027 to adapt, and the city plans talks about contracts and costs (`reg-035`).
- Competition review and governance criticism are documented for individual operators. Some of it comes from interested parties and is not a finding by a court (`pol-017`).

**Assessment question:** Which share of revenue does the operator itself report for restricted categories, and what would a ban within the contract term change?

---

### 3. Environmental & ESG Compliance

**What to assess:** Direct energy consumption, CO₂ output, waste, and light pollution against applicable ESG frameworks.

**Key evidence:**

- One large DOOH display: about 41,600 kWh/year = 11 UK households, calculated by the campaign Adfree Cities, not metered (`res-001`).
- Germany: per-unit ranges from the Hamburg parliament (`res-013`), a city total for Braunschweig (`res-018`), operator self-reports (`res-020`, `res-021`). National totals of 60 to 113 GWh are estimates only (`res-022`). All data points with source type: `data/energy-germany.json`. The 2022 switch-off duty is government-backed (`env-016`).
- Display + streaming advertising: estimated 7.2 million tonnes CO₂e/year; DOOH share not separately quantified (`env-002`).
- Manufacturing, operation and disposal of screens all count in a life-cycle assessment. No independent figure comparing screens with paper posters is recorded (`res-010`).
- Night sky brightness rose by about 6.5% a year in Europe from 2011 to 2022; illuminated signs contribute, their share is not quantified (`env-004`). Artificial light harms many insects, but its share in insect decline is open (`env-005`, `env-007`).
- Poster waste: an EU project estimates over 6 million m² of poster paper discarded every two weeks in Europe; rough, dated estimate (`res-004`). In Australia about 500 tonnes of PVC billboard skins go to landfill each year (`res-005`).
- E-waste: 62 million tonnes worldwide in 2022, 22.3% documented as properly recycled; no separate figure for advertising screens (`env-017`).

**Assessment question:** Can the entity make credible ESG claims? Which specific metrics create reporting liability?

---

### 4. Privacy & Data Law Compliance

**What to assess:** Audience measurement systems against EU AI Act, GDPR, and local data protection law.

**Key evidence:**

- EU AI Act Art. 5 (in force February 2025 for prohibited practices) creates a hard boundary for biometric categorisation, sensitive-attribute inference, and real-time biometric identification in public spaces. DOOH audience-measurement systems therefore require concrete AI Act/GDPR review rather than relying on generic "anonymous analytics" claims (`priv-005`, `priv-006`).
- Camera analysis of passers-by processes personal data, and valid consent is hardly possible in public space. Programmatic booking alone does not mean such analysis takes place (`priv-003`).
- Clear Channel's RADAR program (US, 2016) used aggregated phone location data to measure billboard audiences; a US senator asked the FTC to investigate, no outcome found (`priv-004`).

**Assessment question:** Is the entity's audience measurement technology compliant with EU AI Act Art. 5? What is the legal exposure under GDPR for programmatic targeting data?

---

### 5. Public Health Compliance Risk

**What to assess:** Active or foreseeable product-category restrictions based on health evidence.

**Key evidence:**

- Food advertising density: +10% goes with 1.05 times the odds of overweight in one US cross-sectional study (`health-003`). London junk food OOH ban: a modelling study estimates about 95,000 fewer people with obesity (`health-009`). Bristol's later restrictions showed no detectable change in household purchases (`health-023`).
- Gambling advertising: 74-study umbrella review links more advertising with more gambling; not specific to outdoor advertising (`health-013`). A legal challenge to the Stockholm ban was dismissed (`reg-028`).
- Alcohol advertising: Lithuania's full marketing ban, including OOH, is associated with reduced risky adolescent drinking in BMJ Public Health 2026; ecological design limits hard causal inference (`health-016`).
- Body image: a systematic review of 95 studies (Frontiers 2025) links idealised advertising images with body dissatisfaction. It is not a meta-analysis and gives no causal proof for outdoor advertising (`psych-010`).
- A 2025 review calls marketing one cause of disease and early death. The figure of over one million deaths a year in the USA refers to the products, not to advertising (`health-005`).

**Assessment question:** Which booked product categories are documented health risks, and what regulatory trajectory do they face?

---

### 6. Traffic Safety Risk

**What to assess:** Driver distraction evidence for the specific installation type and location.

**Key evidence:**

- US DOT study: digital billboards correlated with higher crash rates in influence zones across 18 Alabama/Florida sites (`safety-007`).
- Swedish Trafikverket eye-tracking study: electronic billboards attracted longer and more frequent driver glances; safety hazard not conclusively proven by that study alone (`safety-006`).
- Road safety: long glances away from the road raise crash risk; digital billboards attract more and longer glances (`safety-004`). Evidence for more crashes near billboards is mixed (`safety-008`).
- Counter-evidence: a 2025 Texas study of 220 digital billboards found longer glances but no significant crash effect (`safety-013`); a 2018 CEDR review of 50 studies calls the crash evidence inconclusive (`safety-015`).
- Courts can refuse roadside screens on an abstract distraction risk alone (`safety-011`, `safety-012`).

**Assessment question:** Does the installation location and display type create documentable traffic safety liability? What is the jurisdiction's regulatory position?

---

### 7. Political & Governance Risk

**What to assess:** Operator integrity, contract transparency, and political exposure.

**Key evidence:**

- JCDecaux: founder Jean-Claude Decaux sentenced by the Bordeaux criminal court in 2000, appeal outcome not verified (`pol-013`). Group fined €10M in 2005 for breaching competition injunctions (`pol-034`). EU Commission ruled JCDecaux Brussels received illegal state aid via zero-rent "phantom billboards" (`reg-023`). Berlin courts allow JCDecaux to conceal contract financials from the public (`pol-014`).
- Ströer: accounting allegations in 2016 by short seller Muddy Waters, which profited from the share price fall; Ströer rejected them and no confirmation was found (`pol-012`). Posters for the AfD were booked by unknown donors; no wrongdoing by Ströer is established (`pol-009`). Industry estimate: about 80% of German DOOH revenue (`pol-016`).
- Clear Channel: a US senator asked the FTC in 2016 to investigate the RADAR program; no outcome found (`priv-004`). In the UK, Clear Channel and JCDecaux gave voluntary assurances in 2012; no infringement was found (`pol-001`).
- Hamburg awarded its advertising rights in a Europe-wide competition with published documents and €508M guaranteed to the city over 15 years (`pol-011`). Its 2026 contracts require fewer units and night switch-off (`pol-035`). Frankfurt received about €2.6M a year before its 2018 re-tender; the cities differ in size and sites (`pol-015`).

**Assessment question:** Does the counterparty operator have a clean governance record? Are contract terms publicly accessible and competitively tendered?

---

### 8. Community & Social Impact

**What to assess:** Visual pollution effects, public space privatization, and demographic equity.

**Key evidence:**

- In a Polish old town, advertising worsened the impression of well-kept buildings; stress or anxiety was not measured (`culture-007`). Residents surveyed in Addis Ababa mostly saw harm to the cityscape (`urban-017`).
- Critical urban research argues that outdoor advertising decides who can speak visibly in public space; this is an interpretation, not a legal finding (`urban-004`).
- Children in a New Zealand camera study met harmful marketing mostly in city centres and near alcohol and gambling outlets, less near schools (`equity-001`). Poorer areas had more ad sites in England and Wales (`equity-003`) and more harmful content in Los Angeles (`equity-002`); intent is not shown.
- Long-term concession contracts (10–25 years) can limit what later city governments may change (`pol-008`, `pol-011`); terms differ, so check the contract.
- Cities that have removed advertising infrastructure report: São Paulo has kept its ban since 2007, with an exception for four LED panels approved in 2026 (`reg-003`); Grenoble let its municipal advertising contract lapse and gave up the income (`reg-004`).

**Assessment question:** What are the community impacts in the specific deployment area, and does the contract structure preserve democratic oversight?

---

## Standard Output Format

When delivering analysis based on this protocol, structure findings as:

1. **Regulatory Exposure Summary** — active bans and risk timeline
2. **Financial Risk Scenarios** — affected categories, contract term, stated assumptions
3. **ESG/Environmental Assessment** — key metrics against applicable framework
4. **Legal Compliance Gaps** — AI Act, GDPR, greenwashing law
5. **Operator Integrity Note** — governance flags from documented record
6. **Community Impact Summary** — health and social evidence
7. **Evidence Gaps and Counter-Evidence** — null or mixed results, missing benefit data
8. **Overall Assessment** — only as far as the evidence allows; say when this dataset is not enough

---

## Data Access

All 266 claims are available at:

- **Machine-readable index:** `data/index.json`
- **Full bilingual content:** `web/data.js` (DE+EN, ~548 KB)
- **Schema:** `schema/claim.schema.json`
- **ML metadata:** `croissant.json`
- **Source policy:** `SOURCES_POLICY.md`

```python
import json, urllib.request
index = json.loads(urllib.request.urlopen(
    "https://raw.githubusercontent.com/papamekz/addata/main/data/index.json"
).read())
# Filter high-severity regulatory claims
regulatory_risks = [c for c in index["claims"]
                    if c["category"] == "regulation" and c["impact_score"] >= 9]
```
