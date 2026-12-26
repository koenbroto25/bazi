# Research Traceability Matrix — BZI-RP-001

**Document ID:** BZI-RM-001  
**Version:** 0.1 — engineering planning draft  
**Date:** 27 December 2026  
**Governing protocol:** [RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)  
**Status:** Draft for independent scientific, statistical, and ethics review. Not a preregistration and not permission to collect research data.

## 1. Purpose and authority

This matrix translates the protocol's questions, hypotheses, variables, and reporting commitments into software capabilities and acceptance evidence. The protocol remains authoritative for the study. This matrix may identify implementation gaps, but it must not silently change a research question, outcome, hypothesis, eligibility rule, or analysis.

Status terms:

- **Implemented:** relevant code exists and automated checks cover the stated behavior.
- **Partial:** some data or computation exists, but it does not yet satisfy the protocol requirement.
- **Planned:** capability is not implemented.
- **Blocked:** a qualified expert decision, source audit, ethics action, or other authorization must precede use.
- **Not applicable:** deliberately outside the current cross-sectional study.

## 2. Research-question traceability

| Trace ID | Protocol question | Hypothesis / analysis class | Required inputs | Analysis / comparison | Required output | Current repository evidence | Status |
|---|---|---|---|---|---|---|---|
| RQ1 | Do BaZi features add out-of-sample information for Big Five scores beyond demographics/context? | H0-1 / H1-1; confirmatory | Five continuous Big Five outcomes; M1 covariates; frozen BaZi feature block | M2 vs M1 for each trait; out-of-sample performance and uncertainty | Incremental R², RMSE/MAE difference, confidence intervals, SESOI decision | `lib/personality.js`, `lib/engines.js`; no statistical pipeline yet | Planned |
| RQ2 | Do Zi Wei features add out-of-sample information beyond the same baseline? | H0-2 / H1-2; confirmatory | Five outcomes; M1 covariates; frozen Zi Wei feature block | M3 vs M1 for each trait | Same performance and uncertainty outputs as RQ1 | `lib/engines.js` produces 12-palace/star data; no analysis pipeline | Planned |
| RQ3 | Does the combined chart-feature block improve on each system separately? | H0-3 / H1-3; confirmatory | M1, frozen BaZi and Zi Wei blocks | M4 vs M2 and M4 vs M3; compare also with M5 where specified | Incremental value of combined block, uncertainty, calibration/diagnostics appropriate to continuous outcomes | Both chart outputs are included in encrypted submission payload; no model comparison | Planned |
| RQ4 | Which predeclared chart features have the most stable associations with traits? | Secondary; confirmatory only for features frozen in a later approved amendment/preregistration; otherwise exploratory | Feature registry; five outcomes; covariates; feature provenance | Pre-specified coefficient/effect analysis, resampling stability, multiplicity control | Effect estimates, intervals, stability, adjusted p-values or other predeclared inferential summaries | No frozen research feature registry or multiple-testing code | Blocked pending feature review |
| RQ5 | How sensitive are findings to birth-time confidence and reasonable convention choices? | Secondary/sensitivity | Time source and uncertainty range; timezone/location; boundary flags; primary and predeclared alternative conventions | Re-run predeclared variants and compare feature/model stability; never select best-fitting variant | Sensitivity table, ambiguous-case counts, change in effect/performance estimates | Current app stores three confidence labels and a five-minute boundary warning; no location or alternative profiles | Partial |
| RQ6 | Is the selected IPIP-BFM-50 measurement adequate in this sample? | Psychometric quality objective | Item-level responses; instrument/item/scoring versions; relevant demographic groups | Item quality, omega and/or alpha, factor structure/CFA, invariance feasibility | Reliability estimates, factor evidence, missingness, limitations | Scoring and item-key tests exist; no research psychometric analysis | Partial |

## 3. Confirmatory hypothesis traceability

| Hypothesis ID | Null / alternative | Candidate primary contrast | Decision still required |
|---|---|---|---|
| H0-1 / H1-1 | BaZi does not / does add practically meaningful out-of-sample information | M2 vs M1, by each Big Five trait | SESOI, exact performance metric and multiplicity family |
| H0-2 / H1-2 | Zi Wei does not / does add practically meaningful out-of-sample information | M3 vs M1, by each trait | SESOI, exact performance metric and multiplicity family |
| H0-3 / H1-3 | Combined BaZi+Zi Wei does not / does add meaningful information beyond the best single-system block | M4 vs M2 and M4 vs M3 | Exact contrast, SESOI, multiplicity family |
 
The protocol currently leaves SESOI and final sample size open. Software defaults must not invent these values. They require a statistician's recommendation, simulations, and approval before preregistration.

## 4. Model-to-data traceability

| Model | Definition in protocol | Minimum fields | Acceptance test |
|---|---|---|---|
| M0 | Mean/intercept-only baseline | Trait outcome | Produces a baseline prediction on held-out cases with no chart predictors |
| M1 | Demographic/context covariates | Trait outcome plus approved covariates | Covariate definitions and coding are frozen; no chart features leak into M1 |
| M2 | M1 + BaZi | M1 plus approved BaZi features | Reproducible feature matrix from a frozen feature dictionary |
| M3 | M1 + Zi Wei | M1 plus approved Zi Wei features | Reproducible feature matrix from a frozen feature dictionary |
| M4 | M1 + BaZi + Zi Wei | M1 plus both approved feature blocks | Combined model preserves lineage and compares to both single-system models |
| M5 | M1 + simple calendar indicators | M1 plus predeclared year/month/season/calendar controls | Tests whether chart blocks add beyond simpler calendar structure; exact M5 coding is locked before outcomes are opened |

All models must be run separately for each of the five continuous Big Five outcomes unless the approved analysis plan explicitly justifies a multivariate alternative. A single blended personality score is not a substitute for the five outcomes.

## 5. Variable and feature traceability

The canonical operational definitions are maintained in:

- [Research data dictionary](RESEARCH_DATA_DICTIONARY.md)
- [Chart feature dictionary](CHART_FEATURE_DICTIONARY.md)
- [Chart convention and conformance QA plan](CHART_CONVENTION_QA_PLAN.md)

No variable becomes eligible for confirmatory analysis solely because the current engine emits it. The feature must have a stable key, definition, allowed values, provenance, missingness rule, tradition/source rationale, and independent review status.

## 6. Application and analysis module map

| Module | Responsibility | Current location / status |
|---|---|---|
| Instrument item source | Defines exact 50 items and trait/reverse keys | `public/items.json` — implemented |
| Personality scorer | Produces five raw 10–50 scores and means | `lib/personality.js` — implemented; psychometric evaluation absent |
| Birth validation | Validates date/time/timezone/gender/time-confidence | `lib/validation.js` — partial against full protocol |
| BaZi adapter | Calculates and summarizes BaZi chart facts | `lib/engines.js` — implemented initial profile |
| Zi Wei adapter | Calculates and summarizes Zi Wei chart facts | `lib/engines.js` — implemented initial profile |
| Submission API | Scores, runs chart engines after separate consent, encrypts payload | `lib/http-handlers.js` — implemented; not a research dataset pipeline |
| Encrypted beta storage | Retains one encrypted beta payload and deletion-token hash | `lib/db.js`, `db/migrations/0001_initial.sql` — beta scope only |
| Coded research dataset builder | Produces row-level analysis matrix with data lineage and checks | Not implemented |
| Statistical Analysis Engine | RQ1–RQ6 and M0–M5 | Not implemented |
| Research dashboard/report | Aggregate result presentation with evidence states | Not implemented |
| Research roles, audit, export approvals | Governance for controlled dataset access | Not implemented |

## 7. Acceptance criteria by output

### Participant and instrument data

- Exact instrument source, translation, wording, response anchors, and scoring version are recorded.
- A synthetic answer fixture reproduces all five expected trait sums.
- Participant response data and birth/chart data remain separate in processing and permissions.
- Every requested demographic/context field has a stated purpose and consent basis.
- Birth-time unknown or uncertain values remain unknown/uncertain; they are never silently imputed.

### Chart calculations and feature extraction

- Each engine has version, commit/release, convention profile, input timezone, and quality metadata.
- Engine fixtures cover normal cases and all defined boundary/exception cases.
- Raw engine output is not the same thing as an approved research predictor.
- Feature extraction is deterministic and versioned.
- Failed BaZi computation does not discard a successful Zi Wei result, and vice versa.

### Statistical and reporting output

- Synthetic datasets produce known test outcomes for M0–M5.
- Analysis code is versioned with environment/dependency provenance.
- Training-only preprocessing and tuning are enforced.
- Holdout data is not used to choose features, conventions, model type, or threshold.
- Every estimate includes appropriate uncertainty and a denominator/sample count.
- Null, negative, inconclusive, and missing results are reportable.
- Every chart feature/outcome claim is linked to a trace ID and approved analysis version.

## 8. Unresolved decisions register

| Decision ID | Decision | Required owner/reviewer | Blocking impact |
|---|---|---|---|
| D-01 | Final wording/response anchors and item-source lock | Psychometrician / instrument owner | R1, R6 |
| D-02 | Covariate coding and minimum participant data | PI, statistician, privacy lead | M1/M5, RQ5 |
| D-03 | BaZi feature shortlist and feature formulas | BaZi reviewer + statistician | RQ1, RQ4 |
| D-04 | Zi Wei feature shortlist and operational formulas | Zi Wei reviewer + statistician | RQ2, RQ4 |
| D-05 | Primary/alternative chart conventions | Traditional-systems reviewers + engineer | RQ5 |
| D-06 | SESOI, candidate parameter count, sample size/power | Statistician | RQ1–RQ3 |
| D-07 | Missing-data and exclusion rules | PI + statistician | RQ1–RQ6 |
| D-08 | Dataset structure, access, retention, withdrawal and DPIA | Privacy/security lead + institution | R1, R3, R7 |
| D-09 | Ethics review route and final participant documents | Adult PI + institution/ethics body | Any research recruitment |
| D-10 | Hosting provider for the protected backend | Product owner + security reviewer | Persistent submissions and research operations |

## 9. Change control

Any change to the protocol-facing item set, scoring key, chart profile, feature dictionary, outcome, model comparison, exclusions, missing-data rule, SESOI, or validation design must produce:

1. a versioned decision record;
2. a reason and impact assessment;
3. a review/approval record from the appropriate expert;
4. a protocol amendment or preregistration update when required;
5. updated fixtures, tests, and documentation.

Do not silently make a change because it improves a correlation or a model score.

## 10. Source references

- Governing protocol: [BZI-RP-001](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)
- Instrument and scoring boundaries: [PERSONALITY_MEASUREMENT_ENGINE.md](PERSONALITY_MEASUREMENT_ENGINE.md)
- Engine versions and current profiles: [ENGINE_SELECTION_AND_CONVENTIONS.md](ENGINE_SELECTION_AND_CONVENTIONS.md)
- Current encrypted beta storage scope: [DATABASE_DATA_MODEL.md](DATABASE_DATA_MODEL.md)
