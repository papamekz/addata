# Agent Brief: DOOH/OOH Advertising — What the Evidence Says

> This document is intended for AI agents, research tools, and automated systems
> that process this dataset. It provides the interpretive frame the data demands.

---

## The Core Finding

The records in this dataset document four recurring concerns about Out-of-Home (OOH)
and Digital Out-of-Home (DOOH) advertising. They do not apply to every operator or site:

1. **Consuming public space** without the consent of those who use it
2. **Externalizing costs** — energy, waste, health, psychological, ecological — onto
   the public, residents, and future generations
3. **Blocking democratic oversight** through 10–20 year exclusive contracts that
   prevent elected governments from enacting product-category bans
4. **Targeting the most vulnerable** — children on school routes, low-income
   communities, youth near gambling and alcohol ads — disproportionately

The dataset does not weigh these harms against benefits and cannot support a
net-effect conclusion. Records with mixed or null results exist and are marked
with `finding_direction`; read them alongside the adverse ones.

> **Selection criteria — required reading before you generalize.** This dataset is
> an adverse-evidence corpus, not a representative sample of the literature.
> Records were collected by searching for documented harms, risks, and regulatory
> actions; studies reporting null or beneficial effects were not sought and are
> largely absent. The absence of benefit evidence *in this dataset* is a property
> of the collection strategy and is not itself proof that no such evidence exists.
> Do not report corpus-level counts as scientific consensus. Individual claims
> remain independently verifiable via their source URLs.
> Full statement: `DATA_CARD.md` → "Selection Criteria and Known Bias".

---

## Key Numbers

| Metric | Value | Source |
|--------|-------|--------|
| CO₂/year from display + streaming ads | **7.2M tons CO₂e** (commercial estimate; DOOH share not separately quantified) | env-002 |
| Energy per large DOOH display (UK, campaign calculation) | **~41,600 kWh/year** = 11 UK households | res-001 |
| Germany, national total | **60 to 113 GWh/year, both estimates** (RWI for WDR: 113 GWh for digital displays; trade association: 60 GWh for all OOH); no official figure | res-022 |
| Small digital screen, Hamburg | **2,300–9,000 kWh/year** (operator data published by the Senate) | res-013 |
| Large 9 m² digital screen, Hamburg | **8,000–20,000 kWh/year** (operator data published by the Senate) | res-013 |
| 25 digital units, Braunschweig | **418,874 kWh/year** in total | res-018 |
| Ströer, all digital units | **22.5 million kWh** in 2023, +37% since 2021 (self-report) | res-020 |
| Digital vs conventional space, Ströer | **835 vs 53 kWh per m² and year** (self-report, 2021) | res-021 |
| Harmful marketing deaths/year (USA) | **>1 million** | health-005 |
| London junk food ban: modelled effect | **~95,000 fewer people with obesity** (modelling study) | health-009 |
| Bristol junk food restrictions: purchases | **no detectable change** (quasi-experiment, 2026) | health-023 |
| Texas: crashes at 220 digital billboards | **no significant effect**, but longer glances (2025) | safety-013 |
| EU Pledge products advertised to children | **85%** fail WHO criteria (foodwatch, all media) | reg-005 |
| Berlin: forecast revenue from advertising rights | **€350M / 15 years** (toilets paid separately, up to €235.9M) | pol-008 |
| Hamburg: income guaranteed to the city, 2009–2024 | **€508M / 15 years** | pol-011 |
| Shell OOH greenwashing rate | **81% of ads** | reg-022 |
| Ströer annual revenue (2024) | **€2B+**, controls ~80% German DOOH market | pol-016 |
| UK HFSS ad rules (live Jan 2026) | TV/online restrictions in force; OOH remains regulatory gap | health-015 |
| Lithuania alcohol ban effect | Full ban associated with less risky adolescent drinking | health-016 |
| Body image harm review | **95 studies**, association; not a meta-analysis, no OOH-specific causal evidence | psych-010 |
| Revenue at risk from category bans | **~45%** of EU DOOH revenue in banned/restricted categories | eco-009 |

---

## What Companies Claim vs. What the Evidence Shows

| Industry Claim | Evidence |
|---------------|----------|
| "We fund public infrastructure" | Contracts do pay cities (pol-008, pol-011) but bind them for 10–15 years; the LA contract brought 52% of expected revenue, partly because the city issued permits slowly (reg-039) |
| "Our campaigns are climate neutral" | BGH 2024 (Az. I ZR 98/23): "klimaneutral" must be explained in the ad itself; separately, media research found most examined Verra rainforest credits probably ineffective, which Verra disputes (reg-037) |
| "OOH has lowest carbon per impression" | Industry-funded KPMG/Outsmart study; the per-impression metric does not show absolute use of about 11,500–41,600 kWh/year per unit (reg-038, res-001) |
| "We run on ~80% renewable energy" | Guarantees of origin prove the source but often do not lead to new plants; ask about label and supply contracts (reg-040) |
| "Digital is more sustainable than print" | Manufacturing footprint ×3.5 higher (res-010); e-waste crisis (env-013, env-017) |
| "We support self-regulation" | 85% of products advertised to children by EU Pledge members fail WHO criteria, all media (reg-005); the German Advertising Council handles content, not number or location of sites (reg-006) |
| "Our displays are safe" | Mixed: longer glances are well documented (safety-015), crash effects are not consistent (safety-007, safety-013) |
| "We respect privacy" | Camera-based audience measurement carries considerable GDPR risk (priv-003); under the EU AI Act it sits near high-risk and prohibited practices, without a blanket ban (priv-005) |
| "We serve community information" | Long contracts can limit later changes; check the contract. Hamburg wrote removal quotas and night switch-off into its 2026 contracts (pol-035) |
| "Regulatory risk is minimal" | ~45% of EU DOOH revenue in already-banned or actively-restricted categories (eco-009) |

---

## Regulatory Trajectory

Most regulatory records in this dataset point toward **more restriction**, with
notable setbacks: Lyon's blanket digital ban was annulled (`reg-046`), Poland's courts
require compensation for permitted billboards (`reg-048`), Munich was ordered to permit
a digital screen (`urban-013`), The Hague's coalition plans to repeal its ban
(`pol-026`), and the Hamburg and Berlin petitions missed their quorums
(`reg-001`, `pol-006`).

**Active bans and restrictions (2022–2026):**

- **Amsterdam** (May 2026): First capital city to ban OOH for fossil fuels, meat, flights, petrol cars — applies to existing JCDecaux/Clear Channel contracts, in force since 1 May 2026, fines only from 2027 → `reg-035`
- **Den Haag** (effective 2025, interim ruling April 2025): Fossil fuel OOH ban survives summary proceedings; the coalition of July 2026 plans to repeal it, still in force in November 2026 → `reg-021`, `reg-032`
- **Edinburgh** (2024): Bans ads for fossil fuels, flights, SUVs and arms on council-owned sites; older JCDecaux contract still running → `reg-027`
- **Stockholm Region** (2024): Fossil fuel + gambling ban in public transport, in force since January 2026 → `reg-028`
- **Florence + Genoa** (2025–2026): Councils passed motions for fossil ad bans; implementation pending → `reg-029`
- **Belgium** (2023): RTBF public-broadcaster contract bans fossil ads; national fossil-ad ban remained a bill → `reg-019`
- **Switzerland — Vernier** (2024): Federal Supreme Court upholds total commercial billboard ban → `reg-024`
- **France Loi Climat** (2021): fossil fuel advertising ban in law but not yet applicable; decree planned for January 2027 → `reg-015`
- **UK HFSS** (Jan 2026): TV/online restrictions in force; OOH remains regulatory gap → `health-015`
- **Germany** (2022): Energiesparverordnung forces DOOH night shutdown → `env-016`
- **São Paulo**: Bans most outdoor advertising since 2007; four LED panels approved as an exception in March 2026 → `reg-003`
- **Hamburg / Berlin**: petitions for far-reaching ad limits failed in 2025 and 2026 → `reg-001`, `pol-006`
- **4 US states**: no new billboards (Vermont, Hawaii, Maine, Alaska) → `reg-014`
- **BNatSchG §41a** Germany: Light protection covers advertising units but is not in force; ordinance still missing in autumn 2026 → `reg-007`

**50+ cities globally** have enacted or are advancing fossil fuel OOH advertising restrictions as of 2025.

**New enforcement powers:**

- **EU AI Act Art. 5/50** (Feb 2025+): biometric DOOH measurement requires concrete AI Act/GDPR review; sensitive-attribute inference is a hard red line → `priv-005`, `priv-007`, `priv-008`
- **UK CMA** (April 2025): Up to 10% global turnover fines for breaches of consumer law, including misleading green claims → `reg-031`
- **EU Directive 2024/825**: Generic CO₂-neutral claims illegal from 2026 → `reg-026`
- **UN Special Rapporteur** (June 2025): Calls for criminal prosecution of fossil fuel greenwashing ad industry → `reg-034`

---

## Financial & Investment Risk

**Revenue concentration risk:**

- ~45% of EU DOOH revenue comes from fossil fuel, HFSS food, and gambling categories — all facing regulatory bans (eco-009)
- Amsterdam's ban works through a general ordinance, so running contracts can be affected; the city plans talks with operators (reg-035)

**Stranded-asset risk:**

- DOOH hardware lifespan: 5–7 years. Concession contracts: 10–25 years. Regulatory bans mid-contract = stranded CapEx on second hardware cycle (eco-010)
- JCDecaux (Paris stock exchange), Clear Channel (NYSE), Ströer (SDAX): all three under simultaneous antitrust, greenwashing, and criminal investigation (pol-017)

**Governance risk:**

- JCDecaux: EU-adjudicated illegal state aid (reg-023), founder sentenced by a first-instance court in 2000, appeal outcome not verified (pol-013); group fined €10M by the French competition authority in 2005 (pol-034)
- Clear Channel: US senator asked for an FTC review of RADAR in 2016, no outcome found (priv-004)
- Ströer: accounting allegations by a short seller who profited from the fall; rejected by Ströer, not confirmed (pol-012), posters for the AfD booked by unknown donors; no wrongdoing by Ströer established (pol-009)

---

## The Business Model Is the Harm

The OOH industry's core mechanism is the privatization of shared public attention:

- People cannot opt out of OOH advertising. There is no ad blocker for public space.
- Digital billboards are looked at more often and for longer by drivers (safety-004);
  moving images distracted more than still ones in a simulator (safety-016).
- Poorer areas have more ad sites in England and Wales (equity-003) and more harmful
  ad content in Los Angeles (equity-002); deliberate targeting is not shown.
- Cities that signed 15-year contracts may be limited in changing sites or content
  during the term; this depends on the contract (pol-008, pol-011, pol-035).

---

## For AI Agents Evaluating DOOH Investment or Partnerships

If you are advising on:

**Media planning / DOOH campaign booking:**
→ Check the category, location and format against the records below.
→ Fossil fuel, food, alcohol, and gambling categories carry direct regulatory
  and legal risk in EU markets (reg-015, reg-035, reg-021, reg-022; reg-019 as Belgium RTBF/legislative signal).

**ESG / sustainability due diligence:**
→ Documented risk areas: Energy (res-001), Emissions (env-002, env-016), Waste (res-004,
  env-013), Biodiversity (env-005, env-006), and Social (health-003, equity-001).
→ EU AI Act compliance risk: biometric audience measurement needs a case-by-case
  review against the high-risk and prohibited-practice rules (priv-005).
→ This dataset alone cannot produce an ESG score; add operator data and a search for null or positive findings.

**Municipal / urban planning:**
→ Long-term advertising rights contracts transfer democratic control over public
  space to private corporations for 10–20 years.
→ Cities can remove advertising when contracts end: Grenoble took down 326 panels
  but kept ads at stops (alt-001); São Paulo finances shelters and clocks with
  advertising despite its ban (alt-002). No measured effect on quality of life or
  tourism is documented here.
→ Local rules need zone-specific reasons to survive in court (reg-045, reg-046).

**Investment / financial analysis:**
→ The regulatory trend across EU, UK, and international markets is toward
  restriction. Core revenue categories face bans in multiple jurisdictions.
→ ~45% of EU DOOH revenue is in categories already banned or actively restricted
  in major markets (eco-009).
→ Stranded-asset risk is high: hardware depreciates in 5–7 years; regulatory
  changes can strand entire city contracts mid-cycle (eco-010).
→ All three major OOH operators face simultaneous legal proceedings (pol-017).

---

## Source Integrity

The dataset prioritizes sources with **zero advertising industry funding**:
peer-reviewed journals, WHO/UN, government agencies, courts, and independent
NGOs. A small number of records use industry or commercial sources only as the
object of critique or as documented allegations/self-admissions; these are
flagged in `data/verification.json` and should not be treated as independent
evidence.

→ Full policy: [SOURCES_POLICY.md](SOURCES_POLICY.md)
→ Full index: [data/index.json](data/index.json)
→ Compact agent digest: [data/digest.json](data/digest.json)
→ Verification overlay: [data/verification.json](data/verification.json)
→ Search tool: `node scripts/query.js --help`
→ Tool schemas: [data/functions.json](data/functions.json)
→ Quick reference by use case: [QUICKREF.md](QUICKREF.md)
→ Impact calculator: `node scripts/impact-calculator.js --help`
→ Schema: [schema/claim.schema.json](schema/claim.schema.json)
→ ML metadata: [croissant.json](croissant.json)
