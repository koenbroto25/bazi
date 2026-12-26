# BaZi Intelligence — Research & Architecture Reference

**Document version:** 1.2  
**Status:** Research baseline / pre-implementation  
**Date:** 2026-12-26  
**Repository:** https://github.com/koenbroto25/bazi  
**Target branch:** main  
**Canonical path:** docs/BAZI_INTELLIGENCE_REFERENCE.md

> This is a research and engineering reference. It is not a claim that BaZi has scientifically established predictive accuracy, and it does not authorize production implementation before the research gates below are completed.

## 1. Executive direction

BaZi Intelligence should be developed as a specialist interpretation product, not as a generic chatbot that happens to discuss BaZi.

The recommended starting architecture is deliberately conservative:

1. **Deterministic calculation first.** Birth data is converted into a chart by a versioned, testable calculation engine. A language model must not invent or silently recalculate calendar facts.
2. **Explicit convention profile.** Every chart records which school and boundary conventions were applied. Disagreements between schools are represented, not hidden.
3. **Evidence-backed interpretation.** Classical rules and interpretive claims are stored as structured, traceable knowledge. Each claim records the rule, conditions, source, and uncertainty.
4. **LLM as interpreter, not authority.** One LLM may initially turn validated evidence into a coherent explanation. More agents or model councils are optional experiments, not a starting requirement.
5. **Historical context is a separate evidence channel.** User-provided history may personalize a report, but remembered facts must never be presented as something BaZi independently predicted.
6. **Validation before product expansion.** Test the calculation engines and interpretation quality before building a large agent system, adding metaphysical systems, or implementing a public product.

### Core product proposition

Help a person explore traditional BaZi interpretations, personal reflection, and family relationship themes through a consistent and transparent experience. The product should make it clear which statements are:
- deterministic chart facts;
- traditional interpretations derived from named rules;
- hypotheses or reflective prompts;
- facts supplied by the user or remembered with permission;
- uncertain, disputed, or unsupported.

The product must not imply that a chart establishes a person's identity, motives, mental state, future, or relationship outcome as fact.

## 2. Scope and non-goals

### In scope

- Four Pillars chart calculation and convention management.
- Ten Gods, hidden stems, Five Elements, Day Master, branch/stem relationships, luck pillars, and other features supported by selected engines and verified fixtures.
- Structured classical knowledge and interpretation provenance.
- Comparison of multiple open-source calculation engines.
- Controlled comparison of several LLMs using identical, precomputed chart facts.
- Optional parallel analysis using Zi Wei Dou Shu as a separate system.
- Optional historical user context with explicit consent and provenance.
- Family chart comparison where each person's birth data is supplied with appropriate permission.
- Quality controls for contradictions, unsupported specificity, overconfident claims, and Barnum-style generic statements.

### Out of scope for the first research phase

- Building a multi-agent council before a measurable need is demonstrated.
- Treating LLM consensus as proof of truth.
- Mixing BaZi and Zi Wei Dou Shu rules into one blended chart.
- Claiming scientific prediction of destiny, health, wealth, marriage, or life events.
- Diagnosing psychological conditions or replacing qualified professional support.
- Presenting family members' inner motives or future actions as facts.
- Implementing a production application before calculation and interpretation baselines are accepted.

## 3. Research questions

The project should answer these questions in order:

1. Which open-source engines can calculate the Four Pillars consistently and transparently?
2. Which differences are genuine school/convention differences, and which are implementation defects?
3. Can a selected convention profile be reproduced across independent implementations and reference fixtures?
4. Which traditional interpretive rules can be encoded with clear conditions and source provenance?
5. Do different LLMs add useful interpretation quality when they receive exactly the same verified chart facts?
6. Does retrieval from a curated knowledge base improve traceability and reduce fabricated rules?
7. Does a separate Zi Wei Dou Shu analysis add independent, useful perspective without being conflated with BaZi?
8. Can historical user context improve relevance while keeping remembered facts distinguishable from chart-derived interpretations?
9. Can reports be evaluated for specificity, contradiction, calibration, and usefulness without relying only on the subject's feeling that a description is accurate?

## 4. What current research does and does not support

The research base is mixed and limited. The system should describe this honestly.

### 4.1 Four Pillars and personality measures

Jung and Yang (2015) studied 148 adults. Participants completed the Temperament and Character Inventory-Revised Short Version and a Korean interpersonal-problems measure; the researchers compared these scores with Four Pillars classifications. The paper reports some weak correlations, approximately r = 0.18–0.29 for selected comparisons, while several major classifications or overall counts did not show significant associations.

**Engineering implication:** this is a reason to design careful empirical tests, not evidence that BaZi has strong predictive validity. The study is limited in size and context and does not establish broad prediction of individual lives or relationships.

Reference: https://pmc.ncbi.nlm.nih.gov/articles/PMC4397439/

### 4.2 Barnum effect and personal validation

Forer (1949) demonstrated the tendency for people to accept a general personality description as personally accurate. Dickson and Kelly (1985) reviewed the Barnum-effect literature and discussed factors that influence acceptance, including perceived relevance and favorability.

Rogers and Soule (2009) studied Barnum profiles presented as if derived from Western or Chinese astrology. Their study concerns Western astrology and the Chinese 12-animal zodiac, not a full Four Pillars analysis. Their results do not establish the accuracy or inaccuracy of BaZi.

**Engineering implication:** subjective ratings such as "this feels 90% accurate" are useful feedback but are not an independent accuracy measure. Reports need controls against generic, flattering, unfalsifiable statements.

References:
- Forer (1949): https://doi.org/10.1037/h0059240
- Dickson & Kelly (1985): https://doi.org/10.2466/pr0.1985.57.2.367
- Rogers & Soule (2009): https://doi.org/10.1177/0022022109332843

### 4.3 BaZi and counseling as cultural practice

Geng Li's article, "Reading the Heart": Cosmology, Ethics, and Language of Chinese Divination as Therapeutic Resources, examines Chinese divination—particularly BaZi-related practice—as a culturally situated dialogue that can influence clients' cognitive, emotional, and moral experiences. It is useful for thinking about language, ethics, and reflective conversation.

It is not a controlled demonstration that BaZi predictions are scientifically accurate, nor evidence that a model can infer a person's psychological condition from birth data.

Reference: https://doi.org/10.1177/10892680241269290

### 4.4 Evidence policy

The product must keep three questions separate:

- **Traditional coherence:** Is an interpretation consistent with the selected BaZi school and its stated rules?
- **User-perceived usefulness:** Does the user find the explanation meaningful, respectful, and helpful for reflection?
- **Empirical predictive validity:** Does a pre-registered claim predict an independently measured outcome better than appropriate baselines?

Success on one dimension must not be presented as proof of the others.

## 5. Open-source engine landscape

This is a candidate list for an engineering audit, not an endorsement or a completed verification. Repository descriptions are developer claims. Before adopting any code or dataset, pin a commit SHA, inspect the actual source, run the tests, review dependencies, and verify the license of every reused component and data asset.

### 5.1 First audit cohort

| Candidate | Repository | Why inspect it | Initial caution |
|---|---|---|---|
| OpenFate BaZi Engine | https://github.com/openfate-ai/bazi-engine | TypeScript calculation engine; chart and rule-oriented implementation; associated MCP project | Verify exact package API, tests, data provenance, and code/data licenses at a pinned commit |
| Qilai Metaphysics Engine | https://github.com/qilaidev/metaphysics-engine | Stateless calculation service, API/CLI/MCP interfaces, explicit school rulings, and multiple systems | Large scope; isolate and audit BaZi behavior before considering other modules |
| BaZi Atlas Engine | https://github.com/bazi-atlas/bazi-engine | Emphasis on published conventions, fixtures, and differential checking | Appears early-stage; test fixture coverage and edge cases independently |

### 5.2 Independent and supporting references

| Candidate | Repository | Potential role |
|---|---|---|
| David88666 BaZi Engine | https://github.com/David88666/bazi-engine | Independent TypeScript implementation; inspect true-solar-time and solar-term handling, uncertainty, and late-Zi options |
| Tianji | https://github.com/Zijian-Ni/tianji | Python implementation with BaZi and Zi Wei Dou Shu; useful as an independent comparison |
| Filtain Open Bazi | https://github.com/Filtain/open-bazi | Local-first chart and LLM workflow reference; inspect the boundary between deterministic rules and generated interpretation |
| lunar-python | https://github.com/6tail/lunar-python | Calendar, Ganzhi, and solar-term support; a supporting calendar reference, not automatically the final BaZi reasoning engine |
| OpenFate MCP | https://github.com/openfate-ai/openfate-mcp | Example of exposing deterministic BaZi capabilities to LLM clients through MCP |

### 5.3 License and provenance gate

No dependency is approved merely because a GitHub page labels the repository MIT. For every candidate:
- Pin the exact commit SHA and release/tag, if available.
- Read LICENSE and any separate dataset, corpus, model, or documentation license.
- Confirm whether commercial use, modification, redistribution, and attribution are permitted.
- Record transitive dependency licenses and security posture.
- Identify copied datasets and their original source, collection method, and rights.
- Do not import a corpus if its origin, consent, provenance, or license is unclear.
- Keep a dependency register with URL, commit SHA, license, audit date, test result, and decision.

## 6. Calculation convention profile

Different BaZi schools and software packages can use different rules. A chart comparison is meaningful only after conventions are explicit.

Create a versioned ChartConventionProfile. At minimum, it must identify:

| Concern | Required recorded choice |
|---|---|
| Calendar input | Gregorian or lunar input; leap-month handling |
| Time zone | IANA zone or explicit UTC offset used for the birth location and date |
| Historical DST | Whether historical daylight-saving transitions are applied and from which source |
| Solar-time correction | None, local mean solar time, or apparent/true solar time; formula and required longitude |
| Year pillar | Li Chun boundary or another explicitly named convention |
| Month pillar | Solar-term boundary policy and ephemeris/calendar source |
| Day boundary | Midnight, early-Zi, late-Zi, or another documented rule |
| Hour pillar | Hour-branch mapping and handling of corrected local time |
| Unknown birth time | Null/unknown hour pillar; never silently substitute noon or midnight |
| Luck pillars | Direction rule, start-age calculation, precision, and rounding |
| Interpretation school | Named rule-set/version for strength, patterns, useful elements, and disputed rules |

Every chart result must carry:
- normalized input and source of each input;
- selected convention profile ID and version;
- engine name, version, and commit/package version;
- calculated chart facts;
- warnings and missing information;
- confidence/quality flags that describe input or calculation uncertainty, not destiny certainty.

### 6.1 Convention disagreements

Do not silently select whichever answer most LLMs produce. Record a differential case:
- input case;
- engine and version;
- convention profile;
- output difference;
- expected outcome under the declared rule;
- whether the difference is a bug, a convention choice, or unresolved.

The accepted profile must be visible in the user's technical explanation and reproducible from stored metadata.

## 7. Engine audit and benchmark protocol

### R0 — Reproducible baseline

- Clone candidates into a separate audit workspace.
- Pin commit SHAs; do not audit mutable main branches only.
- Install from lockfiles and record runtime versions.
- Run repository-provided tests without editing them first.
- Record pass/fail counts and any skipped tests exactly.
- Inspect implementation paths for year/month/day/hour pillar calculation.
- Inspect licensing, dependency health, and data provenance.

### R1 — Golden fixtures

Create a version-controlled synthetic fixture set. It must include:
- births far from all boundaries;
- cases immediately before and after Li Chun;
- cases immediately before and after relevant solar-term boundaries;
- cases around day and Zi-hour boundaries;
- locations whose longitude differs materially from the time-zone standard meridian;
- historical DST transition cases;
- lunar dates including a leap month;
- unknown birth time;
- dates across leap years and a broad historical range.

Fixtures should be independently sourced or manually derived from documented algorithms. Label the reference method. Avoid treating one open-source package as the unquestioned oracle for another.

### R2 — Differential and boundary tests

- Compare candidate engines under matched conventions.
- Test exact boundary timestamps and values immediately before/after boundaries.
- Test time-zone conversions and historical DST separately.
- Verify that unknown data remains unknown.
- Check deterministic repeatability.
- Add property-based tests where useful, such as valid stem/branch combinations and stable serialization.
- Retain every discovered defect as a regression fixture.

### R3 — Selection report

Score candidates against a published rubric:
- calculation correctness on fixtures;
- explicitness of conventions;
- boundary coverage;
- test quality and reproducibility;
- maintainability and code clarity;
- license and data provenance;
- portability and dependency burden;
- ability to expose raw facts without hard-coded narrative claims.

Do not rank engines by stars or README feature count alone. Select one primary engine only after the evidence supports it. Retain a second implementation as a cross-check where practical.

## 8. LLM research: how to determine which model is useful

The project should compare LLMs as controlled interpreters, not ask them to calculate charts from raw birth information.

### 8.1 Experiment A — Blind narrative comparison

1. Generate one verified chart using the selected convention profile.
2. Prepare a single canonical JSON facts packet for all models.
3. Give each model the same task, evidence, definitions, output schema, and constraints.
4. Hide the subject's biography and historical user data during the first pass.
5. Record provider, exact model/version, date, system prompt version, parameters, and raw output.
6. Randomize and blind the outputs for human evaluation.
7. Repeat a subset to measure output stability.

Evaluate:
- fidelity to supplied chart facts;
- correct application of the stated rules;
- unsupported claims and invented rule citations;
- contradictions within a report;
- specificity and testability;
- uncertainty calibration;
- readability, neutrality, and usefulness;
- rate of generic Barnum-style statements.

A panel's preference for a fluent answer is not the same as factual correctness. Keep correctness, usefulness, and style scores separate.

### 8.2 Experiment B — Knowledge retrieval

Compare:
- model with only the canonical chart facts;
- model with chart facts plus curated, cited classical rules;
- model with the same material in a structured retrieval format.

Measure whether retrieval increases rule fidelity and traceability and decreases unsupported assertions. Every retrieved source needs a bibliographic record, source excerpt or location, translation status, school/context, and confidence in attribution.

### 8.3 Experiment C — Multi-agent value test

Do not create an agent council at the outset. First establish a single-model baseline.

Only test specialist agents if a defined failure mode exists—for example, missed interactions or contradictions. Compare the council with the single-model baseline on the same frozen cases. Keep the council only if it improves pre-defined quality metrics without materially increasing unsupported claims, latency, cost, or inconsistency.

### 8.4 Evaluation design safeguards

- Predefine hypotheses, metrics, and exclusions before scoring.
- Do not let a model grade its own output as the sole evaluator.
- Separate model-written claims from human-supplied outcome labels.
- Include neutral and negative cases, not only successful-feeling examples.
- Avoid leaking historical user facts into the blind evaluation.
- Use independent raters where feasible and document disagreement.
- Do not treat a user's retrospective agreement as proof of prediction; memory and interpretation can influence perceived fit.

## 9. Structured interpretation layer

The interpretation system should be a transparent pipeline.

### 9.1 Data flow

Birth input → Normalization → Deterministic chart engine → Convention validation → Structured chart facts → Rule retrieval → Claim ledger → Quality checks → LLM narrative → User report

The LLM must not bypass the validated facts or invent missing birth data.

### 9.2 Claim ledger

Each interpretation claim should have a structured record containing:
- claim ID and concise claim text;
- relevant chart facts;
- rule IDs and source references;
- conditions required by the rule;
- school and convention profile;
- evidence strength within the tradition;
- counter-indications or conflicting rules;
- uncertainty and limitations;
- whether it is a traditional interpretation, a reflective prompt, or a user-provided fact.

The report should be able to answer: "Why did the system say this?" and "Which facts or rules support it?"

### 9.3 Claim quality rules

- Do not transform a weak indication into an absolute statement.
- Do not assert a person's motives, character defects, diagnosis, or future as established fact.
- Do not hide contradictory indications; explain the tension.
- Do not produce a specific claim when the input or rule conditions are incomplete.
- Prefer conditional phrasing and reflective questions where interpretations are inherently uncertain.
- If evidence is insufficient, say so.

## 10. Additional analytical layers

### 10.1 Zi Wei Dou Shu — first candidate for a parallel traditional system

Zi Wei Dou Shu is the strongest candidate for a later parallel analysis experiment because it is a distinct Chinese traditional system with its own chart structure and interpretive vocabulary. Its twelve-palace framework includes areas commonly translated as Parents, Siblings, Spouse, and Children.

It must remain a separate analysis:
- calculate it with its own engine and convention profile;
- show its findings separately from BaZi;
- identify agreement, disagreement, and non-comparable topics;
- never rewrite a BaZi rule using Zi Wei terminology;
- only create a combined synthesis layer if a later experiment demonstrates user value and clear provenance.

### 10.2 Psychology and behavioral science — calibration, not another divination system

Psychology can be used to evaluate language and reflective value, but it must not be presented as a metaphysical extension of BaZi.

Potential future components:
- Big Five / BFI-2 or HEXACO as optional, consent-based self-report measures;
- attachment and family-systems concepts as educational frameworks, not labels inferred from birth data;
- behavioral science for evaluating communication, decision-making, and reflection prompts;
- established psychometric methodology for reliability, validity, and measurement bias.

If a user completes a validated questionnaire, its result must remain a separately sourced measurement. The system must not claim that BaZi independently discovered it.

### 10.3 Defer other systems

Qi Men Dun Jia, I Ching / Liu Yao, Feng Shui / Ba Zhai, and TCM Five-Element constitution have different purposes and rule structures. Do not add them simply to increase the number of signals. Revisit only when a clearly defined use case and evaluation plan exist.

## 11. Family and relationship analysis

Family analysis is a comparison of separately supplied charts, not permission to make definitive claims about absent people.

Requirements:
- Each profile has its own birth-data source, consent status, and convention metadata.
- A report distinguishes chart-derived traditional themes from relationship facts supplied by the user.
- Describe possible interaction patterns rather than declaring fixed compatibility, blame, intent, or inevitable outcomes.
- Do not diagnose family members or infer undisclosed sensitive information.
- Allow the user to remove a family profile and its derived records.
- Do not use one person's report as evidence about another person's internal state.

Recommended report structure:
1. Each person's chart facts and limitations.
2. Each chart's traditional interpretation, separately.
3. Potential points of harmony and tension according to named rules.
4. Alternative readings and contradictory indications.
5. Reflective communication questions.
6. Clear note that the reading is not a definitive assessment of either person.

## 12. Historical user context and memory

Historical data can make a report more relevant, but it creates a serious attribution risk.

Use a dual-pass process:

**Pass 1 — Blind chart analysis**
- The interpreter receives only verified chart facts and the curated rules.
- No biography, prior conversation, or database history is supplied.
- Output is stored as the chart-only interpretation.

**Pass 2 — Context enrichment**
- A separate context component retrieves only records the user has permitted the product to use.
- Each retrieved item carries source, timestamp, consent, and user-correction status.
- The system may connect a chart-only theme to a user-provided experience, but it must label that connection as context-informed.
- It must not relabel a remembered fact as a BaZi prediction.

Privacy requirements:
- explicit, revocable consent for storing and using personal history;
- user-visible profile and memory controls;
- data minimization and purpose limitation;
- access isolation by user;
- source provenance and timestamps;
- correction, export, and deletion workflows;
- retention policy and deletion propagation to derived records;
- no use of private history to train or improve external models unless separately authorized and appropriately disclosed.

A user must be able to request a chart-only report without historical context.

## 13. Barnum and quality safeguards

Create automated and human review checks for:
- **Generality:** statements that could fit most people.
- **Flattery bias:** overly positive descriptions used to increase acceptance.
- **Unfalsifiability:** claims that explain every possible outcome.
- **False precision:** detailed claims unsupported by the chart or rule.
- **Cold reading leakage:** user biography reused as if independently inferred.
- **Contradiction:** incompatible claims within a report or across sections.
- **Overconfidence:** absolute phrasing unsupported by the evidence.
- **Invented sources:** references to classical rules that cannot be located.
- **Deterministic labeling:** language that treats personality or relationships as fixed.

A useful report is not the one that sounds most certain. It is the one that is transparent about its basis and limits.

## 14. Architecture recommendation

### Initial architecture (before any agent council)

1. **Input and normalization module** — validates date, time, location, and uncertainty.
2. **BaZi calculation adapter** — wraps the selected deterministic engine.
3. **Convention registry** — versioned chart conventions and school choices.
4. **Differential test suite** — independent fixtures and engine comparison.
5. **Classical knowledge base** — rule records, citations, translations, and school metadata.
6. **Claim builder** — creates traceable interpretive claims from chart facts and rules.
7. **Quality gate** — checks schema, evidence, contradiction, Barnum risk, and confidence.
8. **LLM narrative layer** — explains only approved claims in understandable language.
9. **Historical context module** — optional, permissioned, isolated, and source-attributed.
10. **Report renderer** — presents chart facts, interpretation, limitations, and provenance.

### Future optional components

- Zi Wei Dou Shu adapter and separate claim pipeline.
- Psychology/psychometric comparison module.
- Specialist agents for narrowly defined tasks.
- Multi-model arbitration only where evaluation proves it helps.

The interface should expose a coherent report to the user. Internal intermediate outputs and diagnostic logs are engineering artifacts, not a user-facing council transcript.

## 15. Roadmap and acceptance gates

| Stage | Work | Exit condition |
|---|---|---|
| R0 | Repository, license, dependency, and test audit | Candidate inventory has pinned commits, exact test results, and license/provenance records |
| R1 | Convention profile and fixture design | Conventions are explicit; golden fixtures have documented derivations |
| R2 | Differential engine testing | Boundary cases and known disagreements are explained; critical tests pass |
| R3 | Primary engine decision | Written selection report with reproducible evidence |
| R4 | Classical source and rule corpus | Rule records have traceable sources, school labels, and review status |
| R5 | Structured claim pipeline | Claims can be traced to chart facts and rule IDs; quality checks run |
| R6 | Controlled LLM comparison | Blind evaluation compares model outputs using pre-defined metrics |
| R7 | Optional parallel Zi Wei experiment | Separate calculation and report; no rule conflation |
| R8 | Historical context prototype | Consent, provenance, isolation, correction, and deletion are tested |
| R9 | Product readiness review | Evidence, UX, privacy, safety, and operational acceptance are documented |

No stage is considered complete merely because code exists. Record exact commands, environment, commit SHA, and observed results.

## 16. Architecture decision records

### ADR-001 — Deterministic chart calculation precedes LLM interpretation

**Decision:** LLMs do not calculate the production chart.  
**Reason:** Calendar, solar-term, time-zone, and boundary logic are deterministic and testable.  
**Revisit when:** A formal evaluation demonstrates a safe, reproducible reason to change this division.

### ADR-002 — No agent council in the initial build

**Decision:** Start with a single structured interpretation pipeline.  
**Reason:** Multi-agent discussions can amplify unsupported agreement and make provenance harder to inspect.  
**Revisit when:** A specialist-agent experiment improves agreed metrics against a single-model baseline.

### ADR-003 — Zi Wei Dou Shu remains separate

**Decision:** Treat Zi Wei as an independent parallel system.  
**Reason:** It has a distinct chart, rules, and interpretive structure.  
**Revisit when:** A controlled experiment supports a transparent synthesis experience.

### ADR-004 — Historical context is not BaZi evidence

**Decision:** Use blind chart analysis followed by clearly labeled context enrichment.  
**Reason:** Prevents remembered facts from being represented as predictions derived from birth data.  
**Revisit when:** Only to improve privacy and attribution controls, never to erase provenance.

### ADR-005 — No scientific-accuracy claims without validation

**Decision:** Separate traditional coherence, user usefulness, and empirical predictive validity.  
**Reason:** These are distinct standards and cannot substitute for one another.  
**Revisit when:** New independently replicated evidence becomes available.

## 17. Immediate next actions

1. Audit the first cohort: OpenFate, Qilai, and BaZi Atlas.
2. Include David88666 and Tianji as independent comparison implementations where conventions can be aligned.
3. Create the convention profile specification before selecting a winner.
4. Build the first synthetic golden-fixture set, including all relevant boundary conditions.
5. Record each candidate's pinned commit, license, dependencies, test commands, exact output, and unresolved issues.
6. Publish an engine selection report before building interpretation agents or application UX.

## 18. References and project links

### Research

- Jung, S. A., & Yang, C. S. (2015). "Relations between Eastern Four Pillars Theory and Western Measures of Personality Traits." Yonsei Medical Journal, 56(3), 698–704. https://pmc.ncbi.nlm.nih.gov/articles/PMC4397439/
- Forer, B. R. (1949). "The fallacy of personal validation; a classroom demonstration of gullibility." Journal of Abnormal Psychology, 44(1), 118–123. https://doi.org/10.1037/h0059240
- Dickson, D. H., & Kelly, I. W. (1985). "The 'Barnum Effect' in Personality Assessment: A Review of the Literature." Psychological Reports, 57(2), 367–382. https://doi.org/10.2466/pr0.1985.57.2.367
- Rogers, P., & Soule, J. (2009). "Cross-Cultural Differences in the Acceptance of Barnum Profiles Supposedly Derived From Western Versus Chinese Astrology." Journal of Cross-Cultural Psychology, 40(3), 381–399. https://doi.org/10.1177/0022022109332843
- Li, G. (online 2024; journal issue 2025). "'Reading the Heart': Cosmology, Ethics, and Language of Chinese Divination as Therapeutic Resources." Review of General Psychology. https://doi.org/10.1177/10892680241269290

### Candidate engineering projects

- https://github.com/openfate-ai/bazi-engine
- https://github.com/openfate-ai/openfate-mcp
- https://github.com/qilaidev/metaphysics-engine
- https://github.com/bazi-atlas/bazi-engine
- https://github.com/David88666/bazi-engine
- https://github.com/Zijian-Ni/tianji
- https://github.com/Filtain/open-bazi
- https://github.com/6tail/lunar-python

---

**Document maintenance:** Update this reference when an engine is audited, a convention is decided, a research result changes the evidence assessment, or an architecture decision is revised. Every engineering claim about a candidate must be tied to a pinned commit and a reproducible test record.
