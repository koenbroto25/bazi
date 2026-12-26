# Application Roadmap — BaZi Intelligence Research Platform

**Document ID:** BZI-APP-ROADMAP-001  
**Version:** 0.1 — Product roadmap draft  
**Date:** 27 December 2026  
**Repository:** https://github.com/koenbroto25/bazi  
**Target branch:** main  
**Canonical path:** docs/APP_ROADMAP.md  
**Relationship to research documents:** This roadmap operationalizes docs/RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md (BZI-RP-001) into application workstreams. It does not amend, approve, preregister, or activate the protocol. Research collection remains blocked until the required adult research leadership, expert review, ethics determination/approval, privacy governance, and separate authorization are in place.

---

## 1. Product direction

Build BaZi Intelligence as a research-enabling platform that can collect, calculate, validate, compare, and report three independent output domains:

1. **Big Five / IPIP-BFM-50:** self-report personality outcomes measured independently from birth-chart calculations.
2. **BaZi:** deterministic, versioned chart calculations and a frozen set of operational research features.
3. **Zi Wei Dou Shu:** deterministic, versioned chart calculations and a frozen set of operational research features.

The product must be capable of supporting the questions and analysis specified in docs/RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md, especially RQ1–RQ6 and models M0–M5. Its purpose is not to assert that the systems are valid, but to make their hypotheses testable and their results reproducible, including null or negative findings.

**Current engineering priority: research-protocol traceability and platform completeness. Research activation remains deferred.**

The software may be built and tested with synthetic data while research governance is prepared. No real research participant recruitment, research data collection, confirmatory analysis, or public research claim is authorized by this roadmap. The protocol remains a draft until qualified reviewers and the appropriate ethics body/institution complete their review.

### 1.1 Product proposition

- A transparent Bahasa Indonesia participant experience with the exact, versioned IPIP-BFM-50 item set and documented scoring provenance.
- Separate, consent-scoped birth data processing for BaZi and Zi Wei Dou Shu.
- Reproducible chart calculation, independent engine status, convention profiles, time-quality metadata, and structured features.
- A versioned feature registry that distinguishes currently implemented engine output from candidate research variables that still need source review and operational definitions.
- A research dataset pipeline using coded participant IDs, controlled access, data-quality flags, dataset versioning, and provenance.
- A Statistical Analysis Engine that implements the pre-specified comparisons M0–M5, psychometric evaluation, inference, sensitivity analysis, internal validation, and holdout/external replication as approved.
- A Research Intelligence Dashboard that reports RQ1–RQ6, effect estimates, uncertainty, model comparisons, and limitations without overstating evidence.
- Participant results and research analysis kept as separate product surfaces and permissions.
- Secure, governed export only after the protocol, ethics, privacy, and institutional authorization gates are satisfied.

### 1.2 What the application is not

The application is not:
- a clinical psychological assessment, diagnosis, or mental-health screening tool;
- a hiring, school-admission, relationship-compatibility, credit-scoring, or eligibility tool;
- a medical, financial, or business fortune-telling service;
- proof that BaZi or Zi Wei predicts personality;
- an LLM-based scorer or a model that invents chart facts;
- a causal study: the proposed cross-sectional design estimates associations and out-of-sample prediction, not causation;
- a substitute for a research ethics committee, PI, psychometrician, statistician, traditional-systems reviewer, privacy lead, or legal adviser;
- a formal research study merely because the software is available or someone submits a test.

## 2. Product delivery and research governance tracks

The software and the human research operation are related but must remain distinct. Engineering should be aligned to the protocol from the beginning; collection and analysis of real research data must remain gated.

### Track A — Research-platform engineering (current)

1. Protocol-to-product traceability for every RQ, hypothesis, variable, model, and output.
2. Instrument provenance, item-key audit, and psychometric quality pipeline.
3. Demographic, context, birth-time source, and birth-time uncertainty data capture designed around the protocol.
4. Chart engine audit, convention locking, feature dictionaries, and golden/conformance fixtures.
5. Versioned research data model and secure coded-dataset builder.
6. Statistical Analysis Engine for M0–M5 and RQ1–RQ6.
7. Validation, sensitivity, reproducibility, and reporting pipeline.
8. Research dashboard and protocol-aligned report generation.
9. Application, database, privacy, security, accessibility, and operational QA.
10. Hosting architecture that separates static frontend from protected backend services.

### Track B — Scientific and ethics readiness (parallel preparation; not research activation)

1. Literature review and evidence-gap assessment.
2. Independent psychometric review of the selected IPIP-BFM-50 version, translation, response anchors, and scoring.
3. Independent review of BaZi and Zi Wei sources, schools, rules, feature definitions, and calculation conventions.
4. Statistical consultation to lock estimands, candidate predictor parameters, SESOI, power/sample-size analysis, missing-data rules, and validation design.
5. Appointment of an eligible adult Principal Investigator and qualified collaborators.
6. Final research protocol, preregistration package, participant information, consent, data-management plan, and privacy impact assessment where required.
7. Institutional/committee ethics review or determination, followed by documented approval before recruitment.
8. Separate written authorization for pilot and confirmatory research phases.

### Track C — Controlled study operation (future; disabled until authorized)

1. Approved usability/pilot workflow with its own purpose and consent.
2. Approved confirmatory recruitment and one-time data collection.
3. Dataset lock, blinded/role-separated analysis, and preregistered execution.
4. External validation or independent replication.
5. Aggregate reporting, publication, and controlled release of reproducibility materials.

**Hard boundary:** product testing, usability volunteers, and formal research participants are not interchangeable populations. Data from one phase must not silently be re-labelled or pooled into another.

## 3. Intended participant experience

### 3.1 Participant journey

1. **Landing page:** introduces the free personality assessment, its five dimensions, the project, and the dual purpose of the platform.
2. **Information and consent:** explains that the project compares modern psychology with BaZi and Zi Wei Dou Shu; describes which birth data is requested, why it is needed, and how it is protected.
3. **Consent choices:** allows the participant to distinguish participation in the personality assessment from permission to process birth information for the traditional-chart comparison, where the product design permits.
4. **Personality questionnaire:** presents the selected, authorized Bahasa Indonesia IPIP-BFM-50 item set with clear progress, instructions, and accessibility support.
5. **Birth details:** requests only required fields for the chart convention selected: date, time if known, birth city/location, and confidence/source of birth time.
6. **Review and submit:** provides a clear summary and correction opportunity before submission.
7. **Personality result:** gives the participant a readable Big Five profile, with careful interpretation and a statement that it is a self-report measure, not a diagnosis.
8. **Completion page:** explains that birth-chart calculations are processed separately for the stated comparison purpose; it does not show an unvalidated prediction.
9. **Privacy controls:** provides a participant-facing route to request access, correction, withdrawal, or deletion according to the approved data policy.

### 3.2 Transparency requirements

Before any birth information is submitted, the interface must state:
- the project compares a modern personality instrument with two traditional Chinese systems;
- date, time, and birthplace are used to calculate BaZi and Zi Wei charts in the backend;
- the systems' predictive validity has not been established;
- the participant receives a personality assessment result, not a medical or clinical diagnosis;
- beta testing is product testing and does not automatically constitute formal research;
- whether the specific data will be retained for testing, and for how long.

Do not describe the service as "only a Big Five test" while hiding the birth-chart processing. Do not display personalized chart interpretations before the questionnaire is completed; the initial release does not need to display such interpretations at all.

## 4. Product scope by release

### 4.1 MVP — first complete usable version

The MVP must include:
- Indonesian landing and information pages;
- accessible consent and privacy notice;
- adult-only pilot eligibility (18+);
- IPIP-BFM-50 questionnaire using the approved item source and exact scoring key;
- progress tracking and safe resume behavior;
- validated response scoring with reverse-coded items handled correctly;
- Big Five result page with dimension explanations and non-diagnostic language;
- birth-data form and explicit birth-time confidence;
- timezone and location normalization;
- BaZi chart adapter and Zi Wei chart adapter, each with versioned convention profiles;
- chart computation and storage separated from questionnaire scoring;
- participant data export/deletion workflow or a clearly documented manual process for MVP;
- minimal admin interface for monitoring technical operations and data quality;
- audit logs, error handling, automated tests, and accessible responsive design.

### 4.2 Release 1 — Beta-ready product

Additional requirements:
- improved mobile experience;
- anonymized/pseudonymous participant identifiers;
- duplicate-submission controls without unnecessary identity collection;
- admin role separation;
- chart-calculation trace records with engine version and convention version;
- data-quality dashboard (missing birth time, ambiguous time boundary, failed chart computation, incomplete questionnaires);
- support and issue-reporting workflow;
- rate limiting, abuse protection, backup, restore, and incident procedure;
- consent-version history and retention policy implementation.

### 4.3 Deferred features

Do not build these before the first accepted beta:
- AI-generated fortune-telling narratives;
- AI personality diagnosis or clinical interpretation;
- relationship compatibility scoring;
- predictions about wealth, marriage, health, or future events;
- public leaderboards or individual chart search;
- multi-agent/council architecture;
- Zi Wei/BaZi blended scoring presented as one truth;
- advanced research analytics that imply statistical findings before formal analysis;
- mobile native applications.

## 5. Open-source technology strategy

Use open-source components where practical, but do not choose a dependency based on its README claim alone. The application must have a software bill of materials and dependency/license register before release.

### 5.1 Proposed application stack

| Layer | Initial proposal | Purpose / condition |
|---|---|---|
| Web frontend | Next.js + React + TypeScript | Responsive participant application and admin views; pin exact versions |
| UI components | Mantine or another accessible React component library | Choose after a short UX prototype and accessibility check; do not install multiple design systems |
| Backend/API | TypeScript API layer (Next.js server handlers or a separately justified Fastify service) | Consent, sessions, questionnaire, chart jobs, privacy requests |
| Database | PostgreSQL | Structured application and research-separated records |
| Data access | Drizzle ORM or another selected typed SQL layer | Choose one; use migrations and generated types |
| Validation | Zod or equivalent schema validation | Validate user input and API contracts |
| Personality scoring | Deterministic TypeScript or Python module with unit tests | Apply the exact IPIP scoring key; no LLM |
| Statistical analysis later | Python, pandas, SciPy, statsmodels, scikit-learn | Formal research analysis only, not needed to release the participant MVP |
| BaZi engine | Selected after R1 engine audit | Must expose raw structured chart features and documented conventions |
| Zi Wei engine | Selected after R1 engine audit | Must expose 12-palace/star/transformations data and documented conventions |
| Test tooling | Vitest/Jest, Playwright, accessibility checks | Unit, integration, end-to-end, and accessibility |
| Operations | Containerized reproducible environment | Local development and later hosting without vendor lock-in |

This is a proposed stack, not a claim that packages have already been installed or engines selected. Exact licenses, versions, APIs, security posture, and maintenance status must be verified before dependency lock.

### 5.2 Candidate chart engines already identified

The reference document contains the candidate list. First audit cohort:
- OpenFate BaZi Engine;
- Qilai Metaphysics Engine;
- BaZi Atlas Engine.

Independent/supporting comparison candidates:
- David88666 BaZi Engine;
- Tianji;
- Filtain Open Bazi;
- lunar-python for calendar/Ganzhi checks;
- OpenFate MCP as an integration reference, not automatically a production dependency.

For Zi Wei, candidates and source references are listed in the research reference. The exact Zi Wei engine must be audited before adoption.

### 5.3 Dependency acceptance criteria

For every direct dependency and engine:
- exact package/repository and pinned release/commit;
- license text and commercial-use compatibility;
- transitive dependency licenses;
- security and maintenance review;
- input/output schema inspection;
- test suite and coverage review;
- documented known limitations;
- provenance of embedded data/corpora;
- adapter-level golden fixtures;
- no unreviewed network transmission of participant data.

If a candidate fails license or reliability review, do not use it. Write an adapter so the engine can be replaced without rewriting the product.

## 6. Application architecture

### 6.1 Logical components

1. **Participant web app:** landing, consent, questionnaire, birth details, result, privacy requests.
2. **Questionnaire service:** stores item responses and instrument/version metadata.
3. **Scoring service:** calculates Big Five dimensions from the frozen scoring key.
4. **Birth-data service:** validates and normalizes date, time, location, zone, and time confidence.
5. **BaZi adapter:** invokes the chosen deterministic engine and records the full chart metadata.
6. **Zi Wei adapter:** invokes the chosen deterministic engine and records the full chart metadata.
7. **Feature extraction layer:** exports structured, versioned features from each chart; does not interpret or predict.
8. **Consent and privacy service:** records consent versions, scope, timestamp, withdrawals, access, correction, and deletion requests.
9. **Research feature registry:** versioned definitions, domains, allowed values, derivation rules, missingness, source citations, and approval state for every candidate feature.
10. **Research dataset builder:** joins independently produced outcomes and predictors only through a random coded participant key; produces versioned, validated analysis tables.
11. **Statistical Analysis Engine:** runs the locked analysis plan, including psychometric evaluation, M0–M5, inference, multiplicity correction, validation, and sensitivity checks.
12. **Research reporting:** produces RQ1–RQ6 outputs, model-comparison tables, uncertainty intervals, analysis provenance, and deviations.
13. **Admin operations:** health, exceptions, completeness, duplicate flags, consent state, and error queues; aggregate-first.
14. **Audit/logging:** security events and processing provenance with sensitive values redacted.
15. **Governed research export:** controlled export of coded data only after formal authorization; disabled by default.

### 6.2 Separation of data domains

Use distinct logical tables/schemas and permissions for:
- account/contact data, if collected;
- consent and policy versions;
- questionnaire response data;
- birth data;
- Big Five result data;
- BaZi chart facts/features;
- Zi Wei chart facts/features;
- operational audit events;
- future approved research dataset.

Use a random participant key. Keep the identity-to-participant-key mapping in a separate restricted store. Do not use email, phone number, name, or birth date as an analysis key.

### 6.3 Processing sequence

Participant information and consent  
→ instrument responses captured independently  
→ Big Five scoring and instrument provenance  
→ birth/context input and quality metadata  
→ BaZi calculation and feature extraction (versioned)  
→ Zi Wei calculation and feature extraction (versioned)  
→ separated storage and validation of each domain  
→ coded research dataset assembly (only after an approved research gate)  
→ locked statistical analysis M0–M5  
→ RQ1–RQ6 results, uncertainty, sensitivity, and reproducibility report.

The chart engines must not receive questionnaire answers. The scoring engine must not receive chart outputs. During a confirmatory collection phase, chart interpretations must not be shown before the Big Five questionnaire is complete; the protocol's primary analysis must use structured features, not post-hoc narratives. Participant-facing explanatory content must never change the stored item scores or chart features.

### 6.4 No LLM in the scoring path

No LLM is used to:
- calculate personality scores;
- calculate pillars, palaces, stars, or transformations;
- choose the birth-time variant that best fits a person;
- decide whether a chart matches a trait;
- alter missing questionnaire responses;
- generate research labels or outcome values.

An LLM may be considered later for plain-language explanations, but only after approved templates and quality testing. It must not change score values or chart features.

## 7. Core data model

Minimum conceptual entities:

| Entity | Key fields | Notes |
|---|---|---|
| Participant | random ID, created_at, status | Pseudonymous; no unnecessary identity attributes |
| ConsentRecord | participant_id, consent_version, scopes, timestamp, withdrawn_at | Immutable history; versioned notice |
| InstrumentVersion | instrument_id, version, language, source, scoring_key_version | Exact item/source provenance |
| QuestionnaireResponse | participant_id, instrument_version, item_id, answer, answered_at | Restrict access |
| PersonalityScore | participant_id, instrument_version, trait, raw_score, normalized_score, scoring_version | Non-diagnostic |
| BirthRecord | participant_id, date, time, location, timezone, confidence_code | Highly restricted |
| ChartRun | participant_id, system, engine_version, commit, convention_profile, status | Reproducibility |
| BaZiFeature | chart_run_id, feature_key, value, provenance | Structured output only |
| ZiWeiFeature | chart_run_id, feature_key, value, provenance | Structured output only |
| PrivacyRequest | participant_id, request_type, status, processed_at | Access/correction/deletion |
| AuditEvent | actor, action, timestamp, target, outcome | No sensitive values in payload |

All field-level decisions must be reconciled with the final privacy impact assessment and applicable law before production.

## 8. Roadmap phases and exit criteria

### APP-00 — Product charter and acceptance baseline

**Work**
- Confirm product proposition and MVP scope.
- Define supported participants (18+ for beta).
- Define user journeys and screen inventory.
- Freeze the distinction between Big Five participant output and hidden/backend chart computation.
- Define terms, disclaimers, privacy controls, and error states.
- Create a prioritized backlog and product acceptance checklist.

**Deliverables**
- Product Requirements Document (PRD).
- User-flow diagrams.
- UI wireframes.
- Acceptance criteria.
- Initial risk register.

**Exit gate**
- Each MVP screen and user action is specified.
- No hidden or ambiguous use of birth data.
- MVP scope accepted before coding.

### APP-01 — Open-source and engine due diligence

**Work**
- Audit the Big Five item source, exact Indonesian translation, and scoring key.
- Review the IPIP-BFM-50 source and adaptation documentation.
- Audit the BaZi candidate cohort.
- Identify and audit a Zi Wei Dou Shu engine.
- Compare calendar, time-zone, solar-time, and boundary behavior.
- Review software and content/data licenses.
- Create golden fixtures for both systems.

**Deliverables**
- Dependency/license register.
- Engine evaluation matrix.
- Version and commit pinning record.
- Chart convention profiles.
- Golden fixture suite.
- Engine selection decision record (ADR).

**Exit gate**
- No engine selected on stars or marketing claims alone.
- Calculation results are reproducible on documented fixtures.
- Licenses are compatible with the intended free/public application.
- Unsupported features are explicitly excluded.

### APP-02 — UX, design system, and application foundation

**Work**
- Create responsive design for desktop and mobile.
- Build landing, information, consent, questionnaire, birth-data, review, result, privacy, and error pages.
- Add accessible form controls, keyboard flow, focus states, and screen-reader labels.
- Set up TypeScript, linting, formatting, automated test runner, database migrations, environment configuration, and CI.
- Add staging/local environment and seeded synthetic fixtures.

**Deliverables**
- UI component system.
- Screen prototypes and responsive pages.
- Working application shell.
- CI baseline.
- Synthetic development dataset.

**Exit gate**
- Main pages render correctly on mobile and desktop.
- Accessibility review finds no blocking issues.
- CI checks pass on main.
- No real participant data is used in development.

### APP-03 — Personality questionnaire and result

**Work**
- Integrate the approved IPIP-BFM-50 Indonesian item version.
- Store exact instrument version and source.
- Implement response validation and missing-item handling.
- Implement reverse coding and five-dimension scoring.
- Test scoring against independently calculated reference cases.
- Build understandable result visualizations and neutral explanations.
- Support safe resume and duplicate-submit handling.

**Deliverables**
- Fully working questionnaire.
- Deterministic scoring module.
- Unit and integration tests.
- Big Five result page.
- Instrument provenance record.

**Exit gate**
- Every item and scoring key matches the approved source.
- All reverse-coded items are tested.
- Reference scoring cases match expected values exactly.
- Missing responses are handled according to a documented rule.
- No LLM participates in scoring.

### APP-04 — Birth data and chart computation

**Work**
- Implement date, time, city/location, and timezone input.
- Record source/confidence of birth time.
- Normalize time using a documented timezone database and version.
- Implement ambiguous-boundary handling; do not guess missing time.
- Integrate the selected BaZi engine through an adapter.
- Integrate the selected Zi Wei engine through an adapter.
- Record engine version, convention profile, warnings, and chart provenance.
- Store chart outputs and features separately from psychometric data.

**Deliverables**
- Birth-data form.
- BaZi adapter and test suite.
- Zi Wei adapter and test suite.
- Chart-run provenance.
- Boundary and ambiguity handling.
- Error recovery for engine failures.

**Exit gate**
- Golden fixtures pass for both systems.
- Chart results are deterministic and versioned.
- Unknown birth time remains unknown.
- Ambiguous cases are flagged instead of silently resolved.
- Questionnaire scores cannot influence chart calculation.

### APP-05 — Consent, privacy, security, and admin operations

**Work**
- Implement versioned consent records and consent scopes.
- Separate consent for questionnaire participation and birth-data processing where appropriate.
- Provide privacy contact and request workflow.
- Add role-based admin access and audit logging.
- Encrypt data in transit and at rest.
- Redact sensitive values from application logs.
- Add deletion/withdrawal workflow and derived-data handling.
- Build admin operations dashboard for service health and data quality.
- Prepare privacy impact assessment and retention schedule.

**Deliverables**
- Consent and privacy interfaces.
- Access control matrix.
- Audit log.
- Privacy request workflow.
- Security checklist and threat model.
- Admin operations dashboard.

**Exit gate**
- Unauthorized users cannot access participant records.
- Consent is required before relevant processing.
- Withdrawn/expired records follow the approved handling process.
- Sensitive birth and psychology data are not exposed in logs.
- Security tests pass.

### APP-06 — Integrated QA and internal alpha

**Work**
- Test end-to-end participant journey.
- Test browsers and mobile layouts.
- Test network interruption, form resume, retries, and duplicate submission.
- Test timezone and birth-time boundaries.
- Test database migration, backup, and restore.
- Test deletion and privacy workflows.
- Run accessibility, performance, and security checks.
- Use synthetic data and test accounts only.

**Deliverables**
- QA report.
- Defect register.
- Test evidence.
- Performance baseline.
- Backup/restore evidence.
- Internal alpha build.

**Exit gate**
- No open P0/P1 defects.
- No critical security/accessibility defect.
- All core user flows pass.
- Chart calculation and Big Five scoring pass their reference suites.
- Backup and restore have been demonstrated.

### APP-07 — Volunteer beta and application usability test

**Purpose:** test whether the application is understandable, reliable, accessible, and usable. This phase is not a test of whether BaZi or Zi Wei is scientifically valid.

**Suggested initial cohort:** approximately 20–40 adult volunteers (18+), with variation in device and digital-literacy experience. This is a usability cohort, not a probability sample and not the formal research sample.

**Recruitment method**
- Share an open invitation through several unrelated channels and communities.
- Avoid recruiting only people who already believe in BaZi or Zi Wei.
- Volunteers self-select; record recruitment channel in broad categories.
- Do not call this a random or representative sample.
- Do not infer population prevalence or scientific validity from beta volunteers.
- If a true probability sample is later required, design it separately using an appropriate sampling frame and random selection procedure.

**Beta tasks**
- Read the project purpose and consent information.
- Complete the questionnaire.
- Enter birth details or use a test profile, depending on the approved beta data plan.
- Review the Big Five result.
- Request correction/deletion where applicable.
- Report confusion, errors, accessibility barriers, and completion difficulties.

**What to measure**
- task completion rate;
- questionnaire completion time;
- abandonment point;
- chart calculation success/failure;
- birth-time uncertainty handling;
- misunderstanding of consent and project purpose;
- mobile/desktop usability;
- accessibility issues;
- support requests and defects.

**Data rule**
Beta usability data must be stored separately from any future confirmatory research dataset. Do not use beta personality/chart matches to claim validity. Prefer synthetic birth data for technical tests. If real volunteers' data is processed, obtain clear beta-specific consent, collect only what is needed, set a short retention period, and delete it after testing unless a separately approved basis authorizes retention. Do not silently roll beta users into the later research cohort.

**Deliverables**
- Beta feedback summary.
- Prioritized defect list.
- Usability findings.
- Application changes.
- Release-candidate acceptance record.

**Exit gate**
- No unresolved blocker in the main participant journey.
- Participants understand what data is processed and why.
- Testers can complete the assessment without assistance in ordinary cases.
- Chart processing failures and unclear birth times are handled safely.
- Privacy and deletion requests are processed correctly.
- Product owner accepts the release candidate.

### APP-08 — Product acceptance and release readiness

**Work**
- Resolve beta-critical defects.
- Freeze questionnaire version and scoring key.
- Freeze selected chart engine versions and convention profiles.
- Verify documentation, licenses, operations runbook, and support process.
- Complete security, accessibility, and backup/restore checks.
- Produce a tagged release candidate and acceptance report.
- Decide hosting and deployment only after readiness approval.

**Deliverables**
- Product acceptance report.
- Release notes.
- SBOM/dependency license register.
- Operations runbook.
- Versioned application release candidate.

**Exit gate**
- Product is ready for controlled release.
- No research claim is made from beta feedback.
- No formal research recruitment is activated by default.

### APP-09 — Handover to formal research preparation (later, separately authorized)

This phase is a handover gate, not an automatic continuation.

**Work**
- Revisit the stored Research Protocol.
- Confirm PI, psychologist/psychometrician, statistician, privacy lead, and ethics-review pathway.
- Confirm final instrument, chart features, hypotheses, sampling design, power, and preregistration.
- Confirm data retention, withdrawal, and research export.
- Obtain the necessary approval/determination before formal recruitment.
- Create a separately versioned research release and dataset pipeline.

**Exit gate**
- A documented authorization decision has been made.
- Formal study materials and consent have been approved.
- The research dataset is created only through the authorized study flow.

## 9. Beta sampling: clarify "random distribution" versus random sampling

The application may be shared widely and openly. However, sending the application link through many channels does not make the resulting participants a random sample.

For the beta:
- use volunteer/convenience recruitment;
- share the invitation across different channels;
- aim for diversity of experience and devices;
- describe the group as volunteer usability testers;
- do not claim representativeness.

For formal research later, choose the sampling method based on the research question:
- probability sampling requires a defined sampling frame and genuine random selection;
- stratified sampling can ensure representation across predefined strata;
- volunteer/open-link recruitment is non-probability sampling and has selection bias.

The method must be named accurately in public material and publications.

## 10. Testing strategy

### 10.1 Unit tests

- questionnaire scoring and reverse coding;
- missing-answer rules;
- date/time input validation;
- timezone conversion;
- birth-time confidence mapping;
- BaZi feature extraction;
- Zi Wei feature extraction;
- consent state transitions;
- data-retention and deletion helpers.

### 10.2 Integration tests

- participant submission to scoring;
- birth-data normalization to chart-run;
- chart adapter to structured feature storage;
- access control to participant records;
- consent scope to processing authorization;
- withdrawal/deletion across related data.

### 10.3 End-to-end tests

- first visit to completed personality result;
- incomplete questionnaire and resume;
- unknown birth time;
- birth time on a shichen boundary;
- invalid city/timezone;
- chart engine timeout/failure;
- duplicate submit and retry;
- privacy request;
- admin access denied for unauthorized roles.

### 10.4 Quality gates

- deterministic scoring reference tests pass;
- golden chart fixtures pass;
- no critical/high security findings remain;
- accessibility blockers resolved;
- core E2E flows pass on desktop and mobile;
- backups can be restored;
- consent and privacy flows are understandable;
- no sensitive values are present in client-side errors or server logs.

## 11. Product metrics and beta acceptance dashboard

The beta dashboard measures product quality, not research validity.

| Metric | Why it matters |
|---|---|
| Landing-to-start conversion | Whether the purpose and entry flow are understandable |
| Consent completion | Whether information and choices are understandable; not a target to maximize by pressure |
| Questionnaire completion rate | Whether the form works and is manageable |
| Median completion time | Detects unnecessary friction |
| Drop-off by page | Identifies confusing or broken flow |
| Scoring error rate | Must be zero for reference test cases |
| BaZi chart error rate | Operational reliability against supported fixtures |
| Zi Wei chart error rate | Operational reliability against supported fixtures |
| Ambiguous birth-time rate | Indicates how often the chart cannot be uniquely determined |
| Mobile task completion | Responsive usability |
| Accessibility defects | Inclusive access |
| Privacy request completion | Operational trust and compliance |
| Critical security defects | Release safety |

Do not optimize consent rates by dark patterns. A clear "decline" choice must be as accessible as an "agree" choice.

## 12. Proposed navigation and screen inventory

### Public
- Home / About the project.
- How the test works.
- What Big Five measures.
- Why birth data is requested.
- Privacy and data use.
- Frequently asked questions.
- Contact / report a problem.

### Participant
- Consent and preferences.
- Questionnaire.
- Birth information.
- Review submission.
- Big Five result.
- Completion and next steps.
- Privacy request.

### Admin
- Operational overview.
- Submission and completion counts.
- Instrument version overview.
- Chart engine status.
- Chart calculation exceptions.
- Ambiguous/missing birth time queue.
- Consent version audit.
- Privacy request queue.
- Access/audit events.

Admin views must not expose individual personality results or birth details unless a role and purpose explicitly require it. Aggregate views should be the default.

## 13. Delivery management and repository rules

- Use one repository: koenbroto25/bazi.
- Use only branch main; do not create feature branches.
- Keep one source of truth for application code and documentation.
- Work in small, auditable commits directly on main.
- Do not deploy production or connect live participant data until explicitly approved.
- Do not run migrations against a live database without a reviewed migration and explicit authorization.
- Do not commit credentials, API keys, personal data, real participant responses, or raw birth details.
- CI must run tests, lint, typecheck, build, migration validation, dependency/license checks, and security checks.
- Every release candidate must have commit SHA, test report, dependency manifest, and rollback/recovery notes.

## 14. Initial backlog — first implementation sequence

The first engineering sequence should be:

1. **APP-00:** finalize PRD, screen inventory, and acceptance criteria.
2. **APP-01:** audit IPIP Indonesian source/scoring and BaZi/Zi Wei engine candidates; publish decision records.
3. **APP-02:** create responsive UI shell, database, CI, and synthetic test environment.
4. **APP-03:** finish Big Five questionnaire, scoring, and result page.
5. **APP-04:** add birth data, chart adapters, and reproducible chart facts.
6. **APP-05:** complete consent, privacy, security, and admin operations.
7. **APP-06:** pass automated QA and internal alpha.
8. **APP-07:** test with 20–40 adult volunteers for usability and defects only.
9. **APP-08:** fix defects and accept the application release candidate.
10. **APP-09:** only then return to the separate research protocol and obtain authorization for formal research.

## 15. Explicit non-goals for the current phase

- Do not revise or discard the existing research protocol.
- Do not begin formal research recruitment.
- Do not treat volunteer beta feedback as evidence for or against BaZi/Zi Wei.
- Do not create a random-sample claim from open-link volunteer recruitment.
- Do not build personal fortune predictions into the first release.
- Do not use AI consensus as the scoring method.
- Do not replace the initially pinned BaZi/Zi Wei engines without a documented source, convention, license, and test audit.
- Do not use real participant data in development or automated tests.
- Do not deploy or connect a production environment until approved.

---

## Current status

**Completed on `main`:**
- Initial responsive participant frontend and privacy page.
- Node.js API handlers and deterministic IPIP-BFM-50 scoring using the internal versioned `BZI-IPIP-BFM50-SUM-1` engine; no external psychometric package.
- BaZi and Zi Wei calculation adapters with pinned engine versions and explicit convention profiles.
- Structured chart features, including BaZi Da Yun and Zi Wei palace/star/transformations metadata.
- AES-256-GCM encrypted beta payload storage, one-time deletion tokens, consent separation, and 30-day expiry timestamps.
- Dedicated Neon PostgreSQL 17 project and `main` branch; beta schema and indexes applied and verified.
- Committed `package-lock.json`; GitHub Actions installs via `npm ci` for reproducible dependency resolution.
- GitHub Actions CI run #60: 20 tests passed, 0 failed, 0 skipped; local server, scoring integrity, engine calculation, API consent/deletion, public assets, syntax and `.env` guard all passed.
- Added `npm run db:verify` to check the dedicated Neon database/schema locally without reading participant data.

**Still open before inviting adult beta volunteers:**
- Run the application locally with the dedicated Neon connection configured in a private `.env`; do not put credentials in Git.
- Run `npm run db:verify` against the dedicated Neon `main` branch using private local secrets.
- Complete manual browser checks on desktop and mobile.
- Complete accessibility, security, privacy, and operational review.
- Check retention/cleanup scheduling and protected environment variables before any deployment.
- Select and review a protected backend provider; GitHub Pages alone cannot host the current Node API or protect database/encryption secrets.
- Fix any defects found and obtain product-owner acceptance.

**Next active task:** complete R0 protocol traceability and resolve the data/feature/convention decisions that block R1–R4. Continue synthetic-only implementation and QA. Do not begin formal research recruitment or use real participant data.

**Current project phase:** research-protocol-aligned platform specification and engineering preparation. Formal research remains inactive pending PI, expert, ethics, and privacy gates.


## 16. Implementation status snapshot before research-platform alignment (27 December 2026)

The following items have been implemented on branch `main`. Status means code/schema has been committed; it does not mean production or volunteer-beta acceptance has been granted.

| Workstream | Current status | Evidence |
|---|---|---|
| APP-00 — Product direction and user flow | Initial scope and participant journey implemented; full product-owner acceptance remains open | `README.md`, `public/index.html`, `public/privacy.html` |
| APP-01 — Open-source engine selection | Initial candidates selected and pinned; upstream audit/fixtures remain ongoing | `docs/ENGINE_SELECTION_AND_CONVENTIONS.md`, `package.json` |
| APP-02 — Frontend/API foundation | Vanilla responsive frontend, Node API handlers, CI; static GitHub Pages compatibility and backend hosting are not yet configured | `public/`, `api/`, `lib/`, `.github/workflows/ci.yml` |
| APP-03 — Big Five questionnaire | IPIP-BFM-50 (Goldberg 1992 markers), Hanif Akhtar Indonesian translation; internal versioned deterministic scorer implemented and item-key integrity tests added; no percentiles/norms | `public/items.json`, `lib/personality.js`, `docs/PERSONALITY_MEASUREMENT_ENGINE.md` |
| APP-04 — Birth chart backend | BaZi and Zi Wei adapters return structured chart features, conventions, versions and cycle metadata | `lib/engines.js`, `docs/ENGINE_SELECTION_AND_CONVENTIONS.md` |
| APP-05 — Consent/security/database | Separate consent, AES-256-GCM payload encryption, deletion token, 30-day expiry, dedicated Neon schema | `lib/security.js`, `lib/db.js`, `db/migrations/0001_initial.sql` |
| APP-06 — Automated QA | GitHub Actions run #60 passed 20/20 tests, 0 failures, 0 skipped; reproducible `npm ci`, Neon-check syntax, `.env` guard, scoring integrity, server smoke and chart-engine tests all pass | `tests/`, `package-lock.json`, GitHub Actions |
| APP-07 — Adult volunteer beta | Not started | Requires QA and product-owner readiness approval |
| APP-08 — Release candidate | Not started; GitHub Pages is the preferred static frontend host, but the backend hosting decision is open | No deployment or Pages publishing workflow has been configured |
| APP-09 — Formal research | Deferred; separate protocol remains preserved and inactive | `docs/RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md` |

### Dedicated Neon beta database

- Project: `bazi-intelligence-beta`
- Project ID: `dark-dew-08749689`
- Region: `aws-ap-southeast-1`
- PostgreSQL: 17
- Database: `neondb`
- Only/default branch: `main`
- Migration: `0001_initial.sql` applied and table/index presence verified.

The connection string and encryption keys are not stored in the repository. They must be configured as local environment variables for persistent local testing and in protected hosting environment settings only after deployment is approved.

### Current release restrictions

- Do not deploy or publish the application yet; the GitHub Pages/static versus protected-backend architecture remains unresolved.
- Do not invite real volunteers yet.
- Do not treat beta submissions as formal research observations.
- Use synthetic test profiles for development and automated CI.
- CI uses the committed npm lockfile and `npm ci`; dependency changes must update `package-lock.json` in the same commit.
- A passing CI suite does not replace browser usability, accessibility, security review, privacy review, or product acceptance.


## 17. Cost guardrail

The GitHub Pages preference applies only to static frontend hosting. The complete research platform still needs protected compute for Node API handlers, chart engines, encryption, Neon access, deletion, and retention. A zero-cost end-to-end architecture has **not** been demonstrated or selected. See [COST_MODEL.md](COST_MODEL.md); its previous Vercel estimates are historical planning material, not the current hosting decision. No paid service, upgrade, or deployment is permitted without explicit approval.

---

## Participant UX iteration — 27 December 2026

**Status:** Implemented in the participant frontend on the canonical `main` branch. This work refines the first usable beta experience; it does not itself constitute product-owner release acceptance.

### Implemented in the interface

- Reframed the landing page with an editorial visual system, a formal and non-judgmental tone, concise orientation, five-dimension overview, and visible beta/eligibility information.
- Separated mandatory adult and Big Five consents from optional BaZi/Zi Wei chart consent.
- Replaced ten-question pages with five-item sections across ten sections, improving phone readability and reducing the number of controls visible at once.
- Added a live answered count, accessible progressbar, section counter, explicit answer-scale guide, and missing-answer focus/error guidance.
- Added a complete review step listing selected responses by section with direct edit actions before the participant submits.
- Added clearer optional birth-data guidance, client-side adult-date validation, processing feedback, result hierarchy, deletion-token copy feedback, and deletion-request status.
- Kept the start action disabled until the complete instrument has loaded and passed structural checks.
- Synchronized root compatibility HTML/CSS/JS with the deployed `public/` assets.
- Added `docs/PARTICIPANT_UX_SPEC.md` and automated participant-flow checks.

### Verification

- GitHub Actions run [**#65**](https://github.com/koenbroto25/bazi/actions/runs/52008031686) completed successfully on commit `f6ce20a9d82acc28233c555cabd344106bd1e47c`.
- Automated Node test suite: **24 passed, 0 failed, 0 skipped**.
- Dependency installation, engine fixtures, Neon verification-script syntax, required-file checks, and committed-`.env` guard all passed.

### Remaining acceptance gates

- Manual browser testing at desktop, tablet, and narrow mobile widths.
- Keyboard-only and screen-reader walkthrough, including consent, radio groups, progress announcements, review details, and deletion controls.
- Verify the page against the real assessment API in local mode using synthetic data only.
- Run `npm run db:verify` locally with the private Neon connection string; CI syntax validation is not a substitute for this live database check.
- Complete privacy/security review, confirm hosting eligibility and environment configuration, and obtain explicit product-owner approval.

**Deployment remains deferred.** No GitHub Pages publication, protected-backend deployment, or real-participant recruitment is authorized by this UX implementation.

---

## 18. Database payload completeness and independent chart-engine status — 27 December 2026

- The encrypted beta payload now has contract version BZI-BETA-SUBMISSION-V1.
- It includes all 50 IPIP item responses, the complete Big Five scorer output and scorer provenance, plus both structured chart outputs, chart feature schema version, engine versions, convention profiles, and time-quality metadata when chart consent is granted.
- BaZi and Zi Wei execution status is captured independently. A failure in one engine no longer discards the other engine's successful feature output. The aggregate database chart_status remains calculated only when both chart engines succeed; otherwise a requested chart run is failed, with exact per-engine status preserved in the encrypted payload.
- AES-256-GCM round-trip tests verify all three calculation outputs and their provenance survive encryption/decryption.
- GitHub Actions [run **#68**](https://github.com/koenbroto25/bazi/actions/runs/52010840127) passed **29 tests, 0 failures, 0 skipped**, including independent chart-engine failure handling and encrypted payload round-trip checks.
- Read-only Neon inspection on 27 December 2026 confirmed public.beta_submissions and its key indexes/constraints. The table contained **0 records** at inspection time, as no beta participants have submitted data.
- The current single-table encrypted design is sufficient for MVP retention, not yet a normalized research data warehouse. Admin retrieval/decryption, controlled research export, analytics views, and role/audit controls remain unimplemented and are intentionally not exposed as public endpoints.

See docs/DATABASE_DATA_MODEL.md for the detailed data dictionary and release boundary.


---

## 19. Hosting architecture decision — GitHub Pages preference — 27 December 2026

The current hosting preference is GitHub Pages. This supersedes the earlier Vercel-specific runtime/region preparation as the active hosting direction. The Vercel configuration and cost notes remain in repository history, but they are not a deployment instruction.

### Static frontend feasibility

- The participant frontend consists of HTML, CSS, JavaScript, JSON instrument data, and static assets that may be published as a GitHub Pages site after its asset URLs and repository subpath handling are reviewed.
- GitHub Pages cannot execute the Node API handlers in the repository.
- The current frontend calls /api/assessment and /api/delete; the chart engines, AES-256-GCM payload encryption, Neon access, deletion-token verification, and cleanup endpoint are backend operations.
- A Pages-only demo must use synthetic data and must not claim to store submissions or perform real chart processing through the current Node API.
- Do not move DATABASE_URL, DATA_ENCRYPTION_KEY_HEX, DELETE_TOKEN_HMAC_SECRET, or other secrets to browser JavaScript.

### Full application boundary

The full research platform requires a separately selected and reviewed backend/compute service. That service must be able to execute the Node application, protect secrets, reach the dedicated Neon project, run both chart engines, and support deletion/retention operations. Backend provider, hosting cost, service eligibility, and operations are unresolved.

### Current release restriction

No Pages publishing workflow, custom domain, backend provider, project setting, or deployment has been configured by this roadmap update. No deployment or participant recruitment is authorized.

## 20. Research-protocol alignment and revised delivery plan — 27 December 2026

**Decision:** BZI-RP-001 is now the governing research question source for engineering traceability. This is a product/engineering alignment decision only. It is not scientific approval, ethics approval, preregistration, or permission to recruit.

### 20.1 Required application outputs

The completed platform must support the following outputs:

| Output family | Required deliverable | Must not be confused with |
|---|---|---|
| Big Five instrument | Item-level response provenance, five continuous trait scores, score direction, version, psychometric diagnostics | Diagnosis, normed percentile, or participant rank |
| BaZi | Raw chart facts plus approved derived research features, convention provenance, chart-quality flags | A verified personality profile or future prediction |
| Zi Wei Dou Shu | Raw chart facts plus approved derived research features, convention provenance, chart-quality flags | A verified personality profile or future prediction |
| Cross-system research | Coded feature/outcome analysis, M0–M5 comparison, effect estimates, uncertainty, validation, sensitivity | A subjective "match score" or AI consensus |
| Research governance | Consent/version state, approvals, dataset lineage/hash, role access, audit/deviation log | Ordinary product analytics or beta submissions |

### 20.2 Workstream R0–R8

These research-platform workstreams supersede the older assumption that research-facing software can wait until after product completion. They do **not** supersede the human governance gates in BZI-RP-001.

| Workstream | Engineering/research preparation | Required deliverables | Exit criteria |
|---|---|---|---|
| R0 — Protocol traceability | Map every RQ, H0/H1, variable, feature, method, and report to the app, tests, and documents | RESEARCH_TRACEABILITY_MATRIX.md; traceability IDs; decision log | No research question lacks a defined data source, method, output, and unresolved-decision label |
| R1 — Instrument and participant data | Lock item version; capture approved demographic/context variables and source/uncertainty of birth time; maintain separate consent scopes | RESEARCH_DATA_DICTIONARY.md; instrument QA; consent field map | Every protocol variable has a definition, permitted values, missingness rule, collection purpose, and data owner |
| R2 — Chart feature engineering | Audit selected engine outputs; create BaZi and Zi Wei feature dictionaries; define feature operations and convention provenance | CHART_FEATURE_DICTIONARY.md; convention QA plan; golden fixtures | Every candidate feature is classified as implemented, derived, unsupported, or awaiting expert approval; no unapproved feature enters confirmatory analysis |
| R3 — Data model and dataset builder | Design coded participant linkage, separated domains, validation, dataset versioning, and immutable lineage | Research data schema, data dictionary, dataset build specification, hash manifest | Synthetic end-to-end dataset can be rebuilt deterministically and checked without exposing identity or secrets |
| R4 — Statistical Analysis Engine | Implement the approved statistical analysis plan, M0–M5, five continuous outcomes, psychometric diagnostics, multiplicity control, and uncertainty reporting | STATISTICAL_ANALYSIS_PLAN.md; versioned analysis code and synthetic test cases | Each RQ has reproducible synthetic reference tests; statistical choices are locked by qualified review before confirmatory use |
| R5 — Validation and sensitivity | Implement resampling/nested validation, holdout or external replication path, birth-time/convention sensitivity, and leakage controls | Validation report schema, sensitivity report schema, reproducibility manifest | No holdout leakage; all preprocessing/tuning stays inside training folds; sensitivity variants are predeclared |
| R6 — Research Intelligence Dashboard | Build aggregated RQ1–RQ6 views, M0–M5 tables, feature stability, uncertainty, and null/inconclusive result displays | Dashboard specification, RQ report templates, export-controlled aggregate views | The dashboard distinguishes confirmatory, exploratory, null, inconclusive, and untested outputs |
| R7 — Governance, pilot, and readiness | Implement approval state machine, role/access model, audit, withdrawal/deletion lineage, and pilot readiness controls | RESEARCH_DATA_GOVERNANCE.md; DPIA/data-management inputs; pilot checklist | Adult PI and expert reviewers appointed; applicable ethics determination/approval and data governance accepted before any study recruitment |
| R8 — Confirmatory analysis and replication support | Dataset lock, analysis run record, preregistered execution, deviation report, external validation/replication support | Locked dataset manifest, analysis release, report pack, replication package | Only authorized dataset and frozen analysis plan can enter confirmatory workflow; outputs can be independently reproduced |

### 20.3 Relationship between R0–R8 and existing APP-00–APP-09

- APP-00–APP-08 remain the product engineering and release-readiness lifecycle.
- APP-09 remains the separate handover to formal research preparation and authorization.
- R0–R8 define the research requirements the application must be capable of supporting.
- Engineering implementation of R0–R8 can use synthetic fixtures before ethics approval.
- R7/R8 must remain disabled for real participant data until the PI, experts, ethics body/institution, and data-governance owner authorize the relevant phase.
- A completed app module does not mean the corresponding scientific question has been answered.

### 20.4 RQ-to-module acceptance summary

| Protocol question | Minimum software capability |
|---|---|
| RQ1 — BaZi incremental value | M1 vs M2 for each of five Big Five outcomes, with out-of-sample performance and uncertainty |
| RQ2 — Zi Wei incremental value | M1 vs M3 for each outcome, with out-of-sample performance and uncertainty |
| RQ3 — Combined value | M2/M3 vs M4; assess incremental value of the combination without selecting the best model on holdout |
| RQ4 — Stable features | Predeclared feature definitions, coefficient/importance stability, bootstrap/resampling uncertainty, multiplicity control |
| RQ5 — Birth-time and convention sensitivity | Predeclared confidence groups, boundary flags, alternative conventions, and sensitivity comparisons |
| RQ6 — Instrument quality | Item/key audit, trait reliability (omega and/or alpha), factor-structure checks, and measurement-invariance feasibility |

### 20.5 Hosting architecture decision — GitHub Pages preference

The current hosting preference is GitHub Pages. The repository currently contains static HTML/CSS/JavaScript plus Node API handlers that calculate charts, encrypt submissions, access Neon, process deletion requests, and perform scheduled cleanup.

GitHub Pages can serve static assets but cannot execute the existing Node API handlers or protect server-only database/encryption secrets. Therefore:

- GitHub Pages may be used for a static, synthetic-data demonstration after the frontend is made compatible with a repository subpath.
- GitHub Pages alone cannot operate the full research application, persist protected submissions to Neon, execute BaZi/Zi Wei server-side, or run protected deletion/retention endpoints.
- Never move DATABASE_URL, encryption keys, deletion HMAC secrets, or other privileged credentials to browser JavaScript.
- The full research platform requires a separately approved backend/compute and controlled database architecture. The backend provider is not selected by this roadmap.
- No GitHub Pages publishing action, domain configuration, backend migration, or deployment is authorized by this documentation update.

### 20.6 Current verified state at this revision

- Canonical repository: koenbroto25/bazi, branch main only.
- Current base commit before this documentation update: f03a4ec1b50fcdad46b63c801de84eba55a8c47e.
- Latest verified GitHub Actions run before this update: run #72, success, 31 tests passed, 0 failed, 0 skipped.
- Dedicated Neon project schema and indexes were previously inspected read-only; the current table row count was 0 at the latest inspection.
- Chart outputs are calculated and encrypted in the backend, but only Big Five scores are currently shown in the participant result view.
- No RQ1–RQ6 statistical analysis module, coded research dataset builder, formal research report, or research feature-freeze workflow is implemented.
- Local npm run db:verify, full local end-to-end test against Neon, manual browser/device QA, and independent scientific/ethics review remain open.
- No production deployment or formal participant recruitment has been performed or authorized.

### 20.7 Research integrity rules

1. Keep Big Five scoring, BaZi calculation, and Zi Wei calculation independent.
2. Freeze candidate features and conventions before opening outcome data for confirmatory analysis.
3. Do not use participant-facing chart narratives as primary variables or outcomes.
4. Do not use LLM outputs to score, select, transform, or label the primary analysis features.
5. Do not select birth-time variants, schools, feature weights, exclusions, or models because they improve observed Big Five fit.
6. Keep exploratory analyses labelled exploratory and validate new hypotheses on independent data.
7. Report positive, null, negative, and inconclusive findings.
8. Keep the holdout set untouched until the model and preprocessing are frozen.
9. Do not claim causal effects from the cross-sectional design.
10. Do not infer individual suitability, diagnosis, future outcomes, or personal destiny from research models.

### 20.8 Companion research documents

The following documents form the supporting specification set for BZI-RP-001:

- [Research traceability matrix](RESEARCH_TRACEABILITY_MATRIX.md)
- [Research data dictionary](RESEARCH_DATA_DICTIONARY.md)
- [Chart feature dictionary](CHART_FEATURE_DICTIONARY.md)
- [Statistical analysis plan](STATISTICAL_ANALYSIS_PLAN.md)
- [Chart convention and conformance QA plan](CHART_CONVENTION_QA_PLAN.md)
- [Research data governance plan](RESEARCH_DATA_GOVERNANCE.md)
- [Literature and evidence review](RESEARCH_LITERATURE_REVIEW.md)

These are engineering/research-planning documents. They must be reviewed and frozen by qualified personnel before preregistration or formal study use. In case of conflict, the approved version of BZI-RP-001 and any later approved amendment govern the study.
