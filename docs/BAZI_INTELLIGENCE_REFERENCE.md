# BaZi Intelligence — Research & Architecture Reference

**Document version:** 1.3  
**Status:** Research baseline / pre-implementation  
**Date:** 2026-12-26  
**Repository:** https://github.com/koenbroto25/bazi  
**Target branch:** main  
**Canonical path:** docs/BAZI_INTELLIGENCE_REFERENCE.md

> This is a research and engineering reference. It is not a claim that BaZi has scientifically established predictive accuracy, and it does not authorize production implementation before the research gates below are completed.

## Application roadmap

The current product-first delivery plan is maintained separately in [APP_ROADMAP.md](APP_ROADMAP.md). It covers the participant experience, open-source dependency and engine audit, application architecture, Big Five questionnaire and scoring, BaZi/Zi Wei backend calculation, privacy/security, QA, adult volunteer beta, product acceptance, and the later handover to formal research. The research protocol remains preserved and is not activated by the application roadmap.

## Research protocol

The empirical study protocol for comparing IPIP-BFM-50 Big Five scores with independently calculated BaZi and Zi Wei Dou Shu chart features is maintained in [RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md). The protocol defines the research questions, hypotheses, construct and feature definitions, instrument selection, consent and privacy safeguards, sampling, preregistration, statistical models, holdout validation, and reporting gates. It is a draft and does not authorize recruitment before independent scientific and ethics review.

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


## Appendix A — Expanded theory map and conceptual foundations

This appendix expands the reference base beyond implementation repositories. It separates the historical/cosmological vocabulary that informs BaZi from manuals that prescribe specific chart-reading methods.

### A.1 Cosmological foundations

These works are relevant to the history of concepts. They should not be treated as direct BaZi calculation specifications unless a specific rule can be traced to a specific passage and later tradition.

| Text / tradition | Chinese title | Research relevance | How to use it |
|---|---|---|---|
| Book of Changes / Zhouyi | 《周易》 | Yin-yang change, trigrams, hexagrams, image-number traditions, and the intellectual background of several Chinese divination methods | Conceptual context; BaZi is not the same as a Yijing hexagram reading |
| "Great Plan" chapter of the Book of Documents | 《尚書·洪範》 | Early textual formulation of the Five Phases and their cosmological correspondences | Historical source for Five-Phase thought, not a ready-made Four Pillars rulebook |
| Huainanzi | 《淮南子》 | Han-period correlative cosmology, qi, yin-yang, and Five-Phase correspondences | Context for the worldview within which later calendrical divination developed |
| Great Meaning of the Five Phases | 《五行大義》 | Major early synthesis of Five-Phase thought, calendrical correspondences, and mantic knowledge; compiled by Xiao Ji (蕭吉, c. 530–614) | Trace the evolution of concepts and correlations; do not assume every later BaZi rule appears here |
| Jing Fang's Yijing tradition | 《京氏易傳》 | Na Jia, stems/branches, Five-Phase correspondences, and a separate Six-Relatives framework in line-based divination | Important for historical comparison; distinguish Jing Fang's Six Relatives from later BaZi 六親 |

The term 五行 is best understood in many cosmological contexts as **Five Phases / Five Processes**, not as five immutable material elements. The phases are dynamic processes with relations such as production and control. English-language reference: Internet Encyclopedia of Philosophy, "Wuxing (Wu-hsing)" — https://iep.utm.edu/wuxing/

### A.2 BaZi / Four Pillars / Zi Ping family

BaZi (八字), Four Pillars (四柱), Four Pillars of Destiny, and Zi Ping (子平) generally refer to the same broad calendrical fate-calculation tradition, although schools, eras, and manuals differ. Zi Ping is not a separate complementary system in the way Zi Wei Dou Shu is; it is a major lineage within Four Pillars practice.

The four pillars encode year, month, day, and hour as Heavenly-Stem/Earthly-Branch pairs. The full interpretive tradition can involve:
- yin-yang and Five-Phase correspondences;
- Ten Heavenly Stems (十天干) and Twelve Earthly Branches (十二地支);
- the sexagenary cycle (六十甲子);
- hidden stems (藏干);
- Day Master (日主 / 日元);
- Ten Gods (十神 / 十星), with school-specific usage and interpretive logic;
- Six Relatives (六親), which should not be assumed to be identical to the Ten Gods;
- stem and branch combinations, clashes, harms, punishments, breaks, and transformations;
- strength, seasonal adjustment, structures (格局), useful/supporting elements (用神 and related terms);
- luck pillars / decade cycles (大運) and annual/monthly timing.

A history distinction matters: the roots of Chinese fate calculation are older than the mature Four-Pillars method. Scholarly accounts describe earlier traditions using fewer birth-time components, followed by the development of the hour pillar and a more complete Four-Pillars method during the Tang–Song transition and Song period. Therefore, do not claim that the fully developed modern BaZi chart existed unchanged in the Han dynasty.

### A.3 Major classical BaZi manuals — reading map

These are core texts for reconstructing the traditional interpretive corpus. Their surviving editions may contain later additions, editorial layers, commentary, and variant readings. The attribution of a text's original author is not always settled.

| Work | Chinese title | Main areas to investigate | Editorial / provenance caution |
|---|---|---|---|
| Yuan Hai Zi Ping | 《淵海子平》 | Zi Ping framework, Day Master, Ten Gods, structures, hidden stems, family correspondences, and traditional formulae | A compiled textual tradition with differing editions and attributions; record the exact edition and compiler/commentator rather than assigning a single confident authorship |
| San Ming Tong Hui | 《三命通會》 | Broad synthesis of fate-calculation, stems/branches, Five Phases, Ten Gods, useful-god discussions, symbolic stars, and luck cycles | Ming work associated with Wan Minying (萬民英); the Siku editorial note discusses the title/author attribution and warns that later printed copies can contain interpolations |
| Di Tian Sui | 《滴天髓》 | Compact and abstract discussion of qi, stems, Five-Phase dynamics, and interpretive principles | Traditional attributions to Jing Tu and Liu Ji are not secure enough to treat as established authorship; manuscripts and commentary layers differ |
| Di Tian Sui Chanwei | 《滴天髓闡微》 | Ren Tieqiao's (任鐵樵) extensive explanatory commentary and worked chart examples | Treat the base text, earlier commentary, Ren Tieqiao's additions, and later editorial work as distinct layers |
| Zi Ping Zhen Quan | 《子平真詮》 | Structures (格局), the role of the month command, and useful-god reasoning | Traditionally associated with Shen Xiaozhan (沈孝瞻); modern editions frequently include Xu Lewu's (徐樂吾) commentary, which must not be mistaken for the original text |
| Qiong Tong Bao Jian | 《窮通寶鑑》 | Seasonal adjustment (調候), ten-stem characteristics by month, and seasonal qi | Closely associated with the earlier title Lan Jiang Wang (《欄江網》); editions and later commentary, including Xu Lewu, add editorial layers |
| Shen Feng Tong Kao | 《神峰通考》 | Additional Ming-era Zi Ping discourse and alternative approaches to pattern/structure interpretation | Keep as a supplementary source until exact edition, authorship, and textual lineage are checked |

### A.4 A practical order for reading the BaZi corpus

1. **Vocabulary and chart structure:** stems, branches, sexagenary cycle, hidden stems, Day Master, Ten Gods, and the relationship between seasonal qi and the month pillar.
2. **Classical comparison:** read selected sections from Yuan Hai Zi Ping and San Ming Tong Hui side by side; note agreements and differences.
3. **Methodological differences:** compare Zi Ping Zhen Quan with Qiong Tong Bao Jian and Di Tian Sui / Di Tian Sui Chanwei. Do not flatten their different interpretive emphases into one universal rule set.
4. **Family correspondences:** study 六親 separately from 十神, and preserve lineage-specific mappings.
5. **Commentary audit:** compare base text, commentary, modern annotations, and translations as separate sources.

A rule should enter the product's knowledge base only when the exact passage, edition, translation, interpretive school, and operating conditions have been recorded. A modern author paraphrasing a classical text is not a substitute for a passage-level citation.

## Appendix B — Zi Wei Dou Shu (紫微斗數): the twelve-palace system

The system discussed earlier as the complementary traditional method is **Zi Wei Dou Shu**, also written Zi Wei Doushu or Purple Star Astrology. Its hallmark is the natal chart arranged into twelve palaces (十二宮), including a **Parents Palace (父母宮)**. The other family-related palaces include Siblings, Spouse, and Children.

### B.1 The twelve palaces

A Qing-period text by Yu Yue (俞樾), *You Yi Lu* (《游藝錄》), in its Zi Wei Dou Shu section, records the twelve-palace sequence and the method of arranging the palaces. The names below preserve common variants found across texts and modern lineages.

| Traditional palace | Common English rendering | Main thematic domain in the tradition | Common naming variants |
|---|---|---|---|
| 命宮 | Life / Self | Self, life orientation, and general chart framework | — |
| 兄弟宮 | Siblings | Siblings and close peer relationships | Sometimes explicitly 兄弟姐妹宮 |
| 夫妻宮 | Spouse / Marriage | Partnership and marriage themes | — |
| 子女宮 | Children | Children and descendants | 子息宮 |
| 財帛宮 | Wealth / Resources | Money, resources, and material management | — |
| 疾厄宮 | Health / Afflictions | Health and vulnerabilities in traditional interpretation | — |
| 遷移宮 | Travel / External World | Movement, public/external environment, and life away from home | — |
| 交友宮 | Friends / Associates | Friends, associates, and networks | 僕役宮 / 奴僕宮 |
| 官祿宮 | Career / Official Position | Career, vocation, and public role | 事業宮 |
| 田宅宮 | Property / Home | Home, property, and domestic environment | — |
| 福德宮 | Well-being / Spiritual Fortune | Inner contentment, enjoyment, and spiritual or psychological well-being in the traditional vocabulary | — |
| 父母宮 | Parents | Parents, elders, and parental relationship themes | — |

**Important:** a palace is a symbolic category in a traditional system, not a verified description of the actual person or family member. The Parents Palace does not provide evidence about a parent's real intentions, health, lifespan, or behavior. The same caution applies to all family palaces.

### B.2 What the system calculates and interprets

At a high level, the Zi Wei Dou Shu chart construction and reading process commonly involves:
- birth year, month, day, and time, with a defined calendrical convention;
- placement of the Life Palace and Body Palace (命宮 / 身宮);
- a Five-Element Bureau (五行局);
- placement of principal stars (主星) and auxiliary / symbolic stars;
- interpretation through the twelve palaces and their relationships;
- palace oppositions and three-harmony relations (對宮 / 三方四正);
- Four Transformations (四化: 化祿、化權、化科、化忌) in lineages that use that framework;
- major and annual cycles (大限、流年), with school-specific calculation rules.

This description is an orientation map, not an implementation specification. Zi Wei lineages differ in star placement, transformation rules, palace reading, and timing conventions. Every supported variant must be named and versioned.

### B.3 Textual history and authorship caution

Do not repeat the popular origin story as settled history.

- *Zi Wei Dou Shu Quan Shu* (《紫微斗數全書》) and *Zi Wei Dou Shu Quan Ji* (《紫微斗數全集》) circulate in different editions and textual arrangements.
- Traditional attribution often connects the system or book to Chen Tuan (陳摶 / Chen Xiyi, 陳希夷), but attribution in a preface or a later printed edition does not establish authorship.
- Some editions include a preface signed by Luo Hongxian (羅洪先) and dated 1550. Chen Chao-Yin's 2021 textual study, published in the Journal of Chinese Literature at National Cheng Kung University, examines the works attributed to Luo and concludes that the six examined Taoist writings—including the *Zi Wei Dou Shu Quan Shu* preface—were not written by Luo Hongxian. The article also discusses discrepancies among the surviving editions and the absence of that preface in an earlier Daoist-Canon witness.
- The NCKU article identifies a three-volume Zi Wei Dou Shu text in the *Xu Daozang* (《續道藏》), dated 1607 in the article's discussion, as an early extant documentary witness. This supports cautious dating of the surviving textual record; it does **not** prove the exact date at which the technique was first invented.
- Scholarship on the system's possible relationships to earlier Chinese, Indian, and Greco-Indian astral traditions exists, but its origin and transmission remain subjects for textual-historical research.

### B.4 Zi Wei Dou Shu research sources

Start with the following sources, in this order:

1. **Primary textual witness:** *You Yi Lu* (《游藝錄》), by Yu Yue (俞樾), section 紫微斗數篇. Its account explicitly lists the twelve palaces and describes palace arrangement. Digital text: https://www.shidianguji.com/zh/book/CADAL01025514/chapter/1l47nq0uupv6u
2. **Classical text:** *Zi Wei Dou Shu Quan Shu* (《紫微斗數全書》), including its chapters on the palaces and stars. Digital text: https://zh.wikisource.org/zh-hant/紫微斗數全書/卷一 and https://zh.wikisource.org/zh-hant/紫微斗數全書/卷二. Treat the transcription as a reading aid, not a critical edition.
3. **Textual-history study:** Chen Chao-Yin (陳昭吟), "道經中署名羅洪先之著作考辨" / "Textual Analysis of Writings under the Name of Luo Hongxian in Taoist Classics," *Journal of Chinese Literature*, National Cheng Kung University, issue 75, December 2021, pp. 33–74. PDF: https://chinese.ncku.edu.tw/var/file/142/1142/img/4253/7502.pdf
4. **Daoist Canon bibliography:** Marc Kalinowski, "La littérature divinatoire dans le Daozang," *Cahiers d'Extrême-Asie* 5 (1989), pp. 85–114. DOI: https://doi.org/10.3406/asie.1989.944
5. **Possible astrological transmission context:** Ho Peng Yoke (何丙郁), "紫微斗數與星占學的淵源" ("Zi Wei Dou Shu and the Origins of Astrology"), in *何丙郁中國科技史論集*, Jining Education Press, 2001, pp. 239–255. This is a historical argument to evaluate, not a final consensus.
6. **Dissertation:** Lin Yibin (林以斌), *紫微斗數的天人關係研究* (Study of the Heaven–Human Relationship in Zi Wei Dou Shu), Fu Jen Catholic University, Department of Religious Studies, master's thesis, 2007; especially the section on origins, pp. 27–44. Catalog resolver: https://tci.ncl.edu.tw/resolver/resolver.php?date=2007&rft.aulast=%E6%9E%97%E4%BB%A5%E6%96%8C&rft.id=RF10008308265&rft.title=%E7%B4%AB%E5%BE%AE%E6%96%97%E6%95%B8%E7%9A%84%E5%A4%A9%E4%BA%BA%E9%97%9C%E4%BF%82%E7%A0%94%E7%A9%B6
7. **Dissertation:** Liao Wei-Juin (廖維駿), *唐宋佛道經典及易學傳承對紫微斗數全書影響之探討* (The Influence of Buddhist Sutras, Daoist Canons, and Yi-ology Succession in the Tang and Song Dynasties on the Zi Wei Dou Shu Quan Shu), Fo Guang University, Institute of Religious Studies, master's thesis, 2020. Catalog: https://dlbs.liberal.ntu.edu.tw/DLMBS/search/search_detail.jsp?seq=595725
8. **Practitioner lineage reference:** Liang Xiangrun (梁湘潤) and Liang Tianlan (梁天蘭), eds., *紫微斗數概論*, Wenyuan Press, 1994; Chen Xuetao (陳雪濤), *紫微講義*, Wuling Press, 2006. Use these to understand named practitioner schools and vocabulary; do not substitute them for source criticism or academic history.

### B.5 How to model Zi Wei as a separate analytical layer

A future implementation must give Zi Wei its own:
- calculation engine and adapter;
- convention profile and version;
- source corpus, citations, and lineage labels;
- test fixtures and boundary cases;
- claim ledger and quality checks;
- output section, clearly labeled "Zi Wei Dou Shu interpretation."

The synthesis screen may compare themes across BaZi and Zi Wei, but it must not merge their calculations or vote across them. A cross-system match is a point of comparison within two traditions, not independent scientific validation.

## Appendix C — Neighboring Chinese systems: what is comparable and what is not

Do not treat every Chinese metaphysical method as another personality theory. These methods answer different kinds of questions.

| System | Chinese name | Main unit of analysis | Relation to BaZi | Recommendation |
|---|---|---|---|---|
| Zi Wei Dou Shu | 紫微斗數 | Natal chart, stars, and twelve palaces | Closest parallel natal system; has explicit Parents, Siblings, Spouse, and Children palaces | First candidate for a separate parallel experiment |
| Seven Luminaries and Four Remainders | 七政四餘 | Astronomical / planetary and stellar configuration | A more explicitly astral chart tradition, structurally different from BaZi calendar horoscopy | Research-only comparator after BaZi and Zi Wei |
| Qi Men Dun Jia | 奇門遁甲 | Time-and-space configuration, doors, palaces, and strategic timing | One of the Three Cosmic Boards; generally more situational/timing oriented than a natal personality chart | Defer; do not feed it into a BaZi personality score |
| Da Liu Ren | 大六壬 | Casting/time-based event analysis | Another Three-Cosmic-Boards method; distinct from birth-chart personality analysis | Defer; use only for a separately defined question |
| Taiyi / Taiyi Shenshu | 太乙 / 太乙神數 | Large-scale cycles and event-oriented divination | Third method in the Three Cosmic Boards | Defer; not a direct family-personality layer |
| Yijing / Liu Yao | 易經 / 六爻 | Hexagram, lines, and a specific question/situation | Situation-focused rather than a fixed birth chart | Keep separate from natal interpretation |
| Plum Blossom Numerology | 梅花易數 | Number/image and situation-based reading | Usually question/event centered | Defer |
| Feng Shui | 風水 / 堪輿 | Built environment, orientation, and spatial qi | Evaluates place/environment, not an individual's BaZi personality | Separate future spatial product, if ever |
| Chinese zodiac | 生肖 | Birth-year animal sign | A 12-category simplification; not equivalent to Four Pillars | Never use as a substitute for BaZi |
| Traditional Chinese medicine Five-Phase frameworks | 中醫五行 | Body, symptoms, and health frameworks | Shares Five-Phase vocabulary but has a different purpose and professional domain | Do not infer health or diagnosis from BaZi |
| Western natal astrology | 西洋占星 | Planetary positions at birth | A comparative natal-chart tradition, not a Chinese BaZi sub-system | Optional cross-cultural research only |
| Indian Jyotish | 印度占星 / Jyotiṣa | Sidereal planetary chart and related periods | A separate astrological tradition with its own astronomy and rules | Optional cross-cultural research only |

The Three Cosmic Boards (三式) usually refers to Taiyi, Qi Men Dun Jia, and Da Liu Ren. Ho Peng Yoke's *Chinese Mathematical Astrology: Reaching Out to the Stars* (RoutledgeCurzon, 2003) is a useful academic-historical introduction to these three methods; it is not a BaZi manual.

### C.1 Rule for adding a neighboring system

A new system is approved only when a product question is defined in advance. For example:
- "Does a separate Zi Wei report add a useful family-domain perspective?"
- "Can users understand why the two systems disagree?"
- "Does it improve report usefulness without raising false certainty or contradiction?"

Do not add a system simply because it supplies more labels, more stars, or more output. More symbolic inputs can make the report longer without making it more reliable.

## Appendix D — Expanded academic and bibliographic references

### D.1 BaZi, Four Pillars, and Chinese fate calculation

- Chao, Wei-pang (趙衛邦). "The Chinese Science of Fate-Calculation" / "中國之推命術." *Folklore Studies*, vol. 5 (1946), pp. 279–315. DOI: https://doi.org/10.2307/3182937. A foundational historical survey of origins, Five-Phase theory, stems/branches, the four pillars, and earlier/later methods.
- Homola, Stéphanie. "Chinese Eight Signs Prediction: Ontology, Knowledge, and Computation." *Social Analysis: The International Journal of Anthropology*, 65(2) (2021), pp. 62–81. DOI: https://doi.org/10.3167/sa.2021.650204. Ethnographic and analytical study of how practitioners construct and interpret BaZi knowledge; especially useful for understanding its classificatory and computational structure.
- Smith, Richard J. "An Overview of Divination in China from the Song through the Qing: Some Issues and Approaches." Draft paper for the workshop "Divinatory Traditions in East Asia: Historical, Comparative and Transnational Perspectives," Rice University, February 17–18, 2012. Working paper, not a peer-reviewed journal article: https://www.academia.edu/29741910/An_Overview_of_Divination_in_China_from_the_Song_through_the_Qing_Some_Issues_and_Approaches
- Smith, Richard J. *Fortune-tellers and Philosophers: Divination in Traditional Chinese Society.* 1991. Use for the broader social and historical setting of Chinese divination; check the exact edition and publisher when preparing formal citations.
- Homola's work should be read alongside Chao's historical survey: the former offers contemporary ethnographic analysis, while the latter offers a much earlier historical overview. Neither establishes predictive validity.

### D.2 BaZi, personality, and family correspondences

- Jung, S. A., & Yang, C. S. (2015). "Relations between Eastern Four Pillars Theory and Western Measures of Personality Traits." *Yonsei Medical Journal*, 56(3), 698–704. https://pmc.ncbi.nlm.nih.gov/articles/PMC4397439/
- Park, Oe-suk (박외숙). *四柱命理學 古典에 나타난 六親의 原理와 關係에 대한 硏究* / "A Study on the Principles of Formation of Six Relatives and Relations among Them in the Mingliological Texts." PhD dissertation, Kyonggi University Graduate School, Department of Oriental Culture, August 2023. RISS catalog: https://riss.kr/search/detail/DetailView.do?control_no=b4338a3915d9039bffe0bdc3ef48d419
- Geng Li. "'Reading the Heart': Cosmology, Ethics, and Language of Chinese Divination as Therapeutic Resources." *Review of General Psychology* (online 2024; journal issue 2025). DOI: https://doi.org/10.1177/10892680241269290

The Park dissertation is especially relevant to the family-analysis knowledge base because its abstract discusses the distinction between the Six Relatives (六親) and Ten Gods / Ten Stars (十神 / 十星), and the historical formation of these correspondences. The research implementation must preserve differences between source traditions rather than hard-code one universal mapping.

### D.3 Zi Wei Dou Shu and Chinese astral/divinatory history

- Kalinowski, Marc. "La littérature divinatoire dans le Daozang." *Cahiers d'Extrême-Asie*, vol. 5 (1989), pp. 85–114. DOI: https://doi.org/10.3406/asie.1989.944
- Chen, Chao-Yin (陳昭吟). "道經中署名羅洪先之著作考辨" / "Textual Analysis of Writings under the Name of Luo Hongxian in Taoist Classics." *Journal of Chinese Literature*, National Cheng Kung University, issue 75, December 2021, pp. 33–74. PDF: https://chinese.ncku.edu.tw/var/file/142/1142/img/4253/7502.pdf
- Ho, Peng Yoke (何丙郁). *Chinese Mathematical Astrology: Reaching Out to the Stars.* Needham Research Institute series. London and New York: RoutledgeCurzon, 2003. DOI: https://doi.org/10.4324/9780203633632
- Ho, Peng Yoke. "紫微斗數與星占學的淵源." In *何丙郁中國科技史論集*, Jining Education Press, 2001, pp. 239–255.
- Lin, Yibin (林以斌). *紫微斗數的天人關係研究.* Master's thesis, Fu Jen Catholic University, Department of Religious Studies, 2007.
- Liao, Wei-Juin (廖維駿). *唐宋佛道經典及易學傳承對紫微斗數全書影響之探討.* Master's thesis, Fo Guang University, Institute of Religious Studies, 2020. Catalog: https://dlbs.liberal.ntu.edu.tw/DLMBS/search/search_detail.jsp?seq=595725
- Yu, Yue (俞樾). *You Yi Lu* (《游藝錄》), section 紫微斗數篇. Digital transcription: https://www.shidianguji.com/zh/book/CADAL01025514/chapter/1l47nq0uupv6u

### D.4 Five-Phase and broader intellectual history

- Internet Encyclopedia of Philosophy. "Wuxing (Wu-hsing)." https://iep.utm.edu/wuxing/
- Ho, Peng Yoke (2003), cited above, for the history of Chinese mathematical astrology and the Three Cosmic Boards.
- Smith, Richard J. (2012), cited above, for the Song–Qing context of divination, calendrical sciences, Qimen, Liuren, Taiyi, and Feng Shui.
- Xiao Ji (蕭吉), *Wuxing Dayi* (《五行大義》), compiled in the late sixth century. Use a critically reviewed edition; the date and author are relevant to the history of Five-Phase synthesis, not proof that later BaZi methods were already complete.

### D.5 Primary and catalogued text gateways

- *San Ming Tong Hui* (《三命通會》), Wikisource transcription: https://zh.wikisource.org/zh/三命通會
- *San Ming Tong Hui*, Siku Quanshu transcription and editorial note: https://www.shidianguji.com/zh/book/SK1610/chapter/1kf5v68j0vpra
- National Central Library (Taiwan), record for the 1578 Ming Wanli edition of *San Ming Tong Hui*, twelve volumes: https://rbook.ncl.edu.tw/NCLSearch/Search/SearchDetail?HasImage=&SourceID=1&item=a8776bf009664f7a8de67d697186e322fDcyODE20.HwkhFZvyoK_b_gt8uDb5Xa7Nh9LYxzj5HEj4uWEtX6g_&page=2
- *Zi Wei Dou Shu Quan Shu* (《紫微斗數全書》), Wikisource, volume 1: https://zh.wikisource.org/zh-hant/紫微斗數全書/卷一
- *Zi Wei Dou Shu Quan Shu* (《紫微斗數全書》), Wikisource, volume 2: https://zh.wikisource.org/zh-hant/紫微斗數全書/卷二
- Yu Yue, *You Yi Lu*, Zi Wei Dou Shu section: https://www.shidianguji.com/zh/book/CADAL01025514/chapter/1l47nq0uupv6u

Online transcriptions are convenient for discovery and text search. Before using them to establish an authoritative rule, compare them with a scanned historical edition, record the edition metadata, and verify any modern punctuation, emendation, or translation.

## Appendix E — Research-corpus data model and acceptance checklist

Every reference added to the internal knowledge base should have a record with:

| Field | Meaning |
|---|---|
| reference_id | Stable identifier |
| title_original | Original-language title |
| title_translated | Working translation |
| author_attributed | Author name as printed/claimed |
| authorship_status | Confirmed, traditional attribution, disputed, anonymous, or unknown |
| date_composed | Estimated composition period, with confidence |
| edition_used | Exact edition, publisher, editor, year, volume, and page |
| source_type | Classical text, commentary, critical edition, academic article, thesis, practitioner manual, software documentation |
| tradition_or_school | BaZi/Zi Ping lineage, Zi Wei lineage, or broader cosmological source |
| original_language | Language of the source |
| translation_status | Original, published translation, project translation, or machine-assisted draft |
| passage_locator | Volume/chapter/page/line or stable URL |
| license_or_rights | Reproduction and reuse status |
| interpretation_claims | Claim IDs supported by this passage |
| contradictions | Other passages or lineages that disagree |
| reviewer_status | Unreviewed, specialist-reviewed, or approved |
| review_notes | Textual variants, uncertainty, and historical caveats |

### E.1 Acceptance checklist for a classical rule

- [ ] The original-language passage is identified.
- [ ] Edition, volume, chapter, and page are recorded.
- [ ] Author attribution is not stated more strongly than the evidence allows.
- [ ] Base text is distinguished from later commentary.
- [ ] The rule's school/lineage is identified.
- [ ] Translation is checked against the original.
- [ ] Conditions and exceptions are structured explicitly.
- [ ] Conflicting classical passages are recorded.
- [ ] The rule is not promoted to a universal rule merely because one modern author repeats it.
- [ ] The final interpretation is labeled as traditional interpretation, not an empirically confirmed fact.

### E.2 Specific family-analysis acceptance checklist

- [ ] BaZi Six Relatives (六親) and Ten Gods (十神) are not collapsed into one data structure without an explicit school mapping.
- [ ] Zi Wei Dou Shu palace assignments remain separate from BaZi family correspondences.
- [ ] Father, mother, siblings, spouse, and children mappings have source-level provenance.
- [ ] Gendered or historical assumptions in a source are retained as historical context, not silently imposed on modern users.
- [ ] Reports do not state a family member's intent, character, health, lifespan, or future as fact.
- [ ] The user can see which system produced each theme and why.

**Appendix maintenance:** this literature map is intentionally broad. It is a bibliography and research plan, not a claim that every work has been fully read, textually collated, or accepted as a technical authority. The next gate is source-by-source review and extraction of traceable rules.
