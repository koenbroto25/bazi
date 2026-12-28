# Application Roadmap — BaZi Intelligence Research Platform

**Document ID:** BZI-APP-ROADMAP-001  
**Version:** 0.2 — Application-first delivery and post-finalization research handover  
**Date:** 27 December 2026  
**Repository:** https://github.com/koenbroto25/bazi  
**Target branch:** main  
**Canonical path:** docs/APP_ROADMAP.md  

> # Governing delivery decision — application first, research later
>
> **This project is currently in APPLICATION DEVELOPMENT. It has not entered the research execution phase.**
>
> The research protocol, research questions, hypotheses, feature-admission rules, statistical thresholds, sample-size requirements, preregistration, and research governance documents are planning references only while the application is being built. They are **not blockers, prerequisites, or acceptance tests for finishing the application**.
>
> The required sequence is:
>
> 1. **Complete the application itself.** Implement all agreed participant-facing and operational functionality, including the intended outputs from the Big Five, BaZi, and Zi Wei engines, with secure and dependable end-to-end behavior.
> 2. **Prove the application runs end to end.** Test the complete working application in its intended runtime, not just isolated unit tests or CI. Resolve critical and high-severity defects and verify its advertised features.
> 3. **Run a controlled usability test with adult volunteers.** Volunteers test the application as a product. This is usability/product testing, not formal research recruitment. Do not collect or repurpose their feedback/submissions as research observations.
> 4. **Collect multiple rounds of practical feedback and make improvements.** Record issues, prioritize them, implement fixes, and repeat the relevant tests.
> 5. **Obtain explicit product-owner acceptance.** The application becomes final only when the owner determines that it is fully functional, has been exercised by adult volunteers, has incorporated the necessary feedback/fixes, and is suitable to serve as material for the proposed research.
> 6. **Only after that acceptance, transition to research preparation.** Then apply the research protocol's scientific parameters, feature definitions, hypotheses, expert reviews, power/SESOI decisions, preregistration, ethics review, privacy governance, and research data pipeline. Formal research recruitment or research-data collection still requires its own appropriate approval and authorization.
>
> **Meaning of “100% running”:** all agreed application functions and user journeys work end to end against their acceptance criteria, with no unresolved release-blocking defects. It is a product acceptance standard, not a claim that software can be proven free of every possible bug.
>
> **Non-blocking rule:** a missing statistical model, unapproved research feature mapping, unresolved SESOI, uncompleted power analysis, incomplete research warehouse, or pending research ethics review must not be used to hold the application-development work hostage. Such items belong to the later research phase. Only requirements necessary for safe, lawful, secure, and reliable operation of the application being tested can block its product release.
>
> **No automatic phase transition:** completing application development or usability testing does not itself authorize research. The owner must explicitly declare the application suitable as research material, followed by the separate scientific and institutional/ethics gates before formal research begins.

**Relationship to research documents:** BZI-RP-001 and its companion documents are preserved as future research references. They do not define current application-development acceptance criteria and must not block application completion. Research parameters, hypotheses, statistical rules, and formal research governance are applied only after the product owner explicitly accepts the finished application as suitable material for research.

---

## 1. Product direction

Build BaZi Intelligence as a complete, dependable application whose three calculation domains are independently implemented and whose results can be exercised through a coherent participant experience:

1. **Big Five / IPIP-BFM-50:** deterministic questionnaire, scoring, and understandable five-dimension results.
2. **BaZi:** deterministic chart calculation, structured chart output, provenance, and the intended participant-facing result experience.
3. **Zi Wei Dou Shu:** deterministic chart calculation, structured chart output, provenance, and the intended participant-facing result experience.

The current delivery objective is to finish the product, run it fully, test it with adult volunteers, use their practical feedback to improve it, and obtain the product owner's explicit final acceptance. The application must be a working product before it is treated as research material.

**Current priority: application completeness, runtime reliability, user experience, usability feedback, and product acceptance.**

The research protocol BZI-RP-001 describes a possible later study. It is not the current application specification, and its scientific/statistical completion criteria must not be introduced as blockers during the application-development phase. Research-related documents may be prepared and maintained as reference material, but their unresolved expert or ethics decisions do not prevent completion of ordinary app functionality.

### 1.1 Product proposition

- Complete Bahasa Indonesia participant journey with clear purpose, consent, privacy, and help information.
- Big Five questionnaire, deterministic scoring, and five-dimension result presentation.
- Separate and reliable BaZi and Zi Wei chart calculation, structured outputs, status reporting, and clear result presentation.
- Transparent explanation of chart conventions, input limitations, and calculation quality.
- Secure backend persistence, deletion controls, retention behavior, error handling, and operational visibility appropriate to the app's actual release scope.
- Responsive desktop/mobile experience, accessible controls, clear validation, and useful recovery from errors.
- A testable application that adult volunteers can use and evaluate before owner acceptance.

### 1.2 What the application is not

The application is not:
- a clinical psychological assessment, diagnosis, or mental-health screening tool;
- a hiring, school-admission, relationship-compatibility, credit-scoring, or eligibility tool;
- a medical, financial, or business fortune-telling service;
- proof that BaZi or Zi Wei predicts personality;
- an LLM-based scorer or a model that invents chart facts;
- a causal research study merely because the application calculates three outputs;
- a substitute for later research approval, qualified reviewers, or the appropriate ethics process.

## 2. Delivery phases and strict sequencing

### Phase A — Application development and finalization (CURRENT)

This is the only active delivery phase until the product owner accepts the app as suitable research material.

1. Complete the product specification, user journeys, and functional requirements.
2. Complete the Big Five, BaZi, and Zi Wei calculation and participant-result experiences.
3. Complete secure backend/API, database persistence, privacy controls, and operational behavior needed by the app.
4. Complete integration, end-to-end, browser, mobile, accessibility, security, and recovery tests.
5. Demonstrate the application running end to end in its intended environment.
6. Conduct controlled usability/product testing with adult volunteers.
7. Collect and triage feedback, implement improvements, and repeat regression tests.
8. Deliver a release/acceptance report and wait for the owner's explicit declaration that the app is final and suitable as research material.

**Exit gate A:** every agreed app feature works end to end; critical/high release blockers are resolved; adult-volunteer usability feedback has been incorporated; regression checks pass; and the product owner explicitly accepts the application.

### Phase B — Research preparation (NOT STARTED; AFTER Phase A)

Only after Exit gate A is accepted may the project transition to applying the research protocol as an operational specification. This phase includes expert review of instrument, chart features and conventions, hypotheses, statistical analysis, sample size/power, SESOI, preregistration, ethics, privacy impact, and research data architecture.

**Exit gate B:** the appropriate scientific decisions are frozen, the study documentation is approved, and the required institutional/ethics determination or approval and data-governance controls are documented.

### Phase C — Formal research execution (FUTURE; SEPARATELY AUTHORIZED)

Only after Exit gate B and a separate written authorization may the project conduct formal research recruitment, collect research observations, lock the research dataset, run confirmatory analyses, and prepare research reports or replication.

### Rules between phases

- Product testers are testing the application, not automatically participating in research.
- Product feedback, application telemetry, and usability observations must not be silently relabelled or pooled as research data.
- No statistical result, predictive-validity claim, or empirical conclusion is required to declare the application product-complete.
- No scientific feature-mapping decision is required to complete the app's core calculation/result experience unless that mapping is itself an explicitly accepted product feature; even then, it must be presented as traditional interpretation, not as validated psychological evidence.
- Basic privacy, security, consent transparency, and lawful operation for the product-test workflow remain product-release requirements. Research-specific governance and approvals remain later-phase requirements.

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
- Participant-only responsive frontend, privacy notice, consent separation, and Big Five questionnaire.
- Versioned deterministic IPIP-BFM-50 scoring and integrity tests.
- BaZi and Zi Wei adapters with pinned engine versions, convention profiles, structured outputs, and time-quality provenance.
- Participant API, encrypted payload design, access/deletion credentials, draft/recovery and participant-rights routes, rate limiting, and metadata-only audit events.
- GitHub Actions with pinned Node.js 22 dependencies, exact-HEAD regression tests, and remote-runner HTTP smoke coverage.
- CI #186: **67 tests passed, 0 failed, 0 skipped** for exact HEAD `63d7106a44058274775504887ea2c8157f08f1e4`; includes real headless Chromium browser checks, full Big Five-only UI submission, draft recovery/deletion, remote HTTP participant/draft journeys, static accessibility/privacy contracts, and JavaScript syntax checks. All records are synthetic and in-memory.
- CI #193: **70 tests passed, 0 failed, 0 skipped** for exact HEAD `1c52f2d41e213d2b9ba8ea29304c8e7efa10c780`; adds a full Chromium browser journey for separately consented BaZi + Zi Wei results/provenance and complete Zi Wei timeIndex/shichen-boundary coverage. Four browser journeys passed; all records are synthetic and in-memory. [Run #193](https://github.com/koenbroto25/bazi/actions/runs/52313873418).
- CI #169: **59 tests passed, 0 failed, 0 skipped** for exact HEAD `4714f532efc5a073ed586c77de1f53f00130a11d`; remote HTTP journey exercised synthetic Big Five submission, encrypted record export, correction/versioning, deletion and post-delete access denial, plus draft create/save/recovery/token rotation/stale-token rejection/deletion and cross-origin/consent rejection. [Run #169](https://github.com/koenbroto25/bazi/actions/runs/52135902381).
- CI #177: **64 tests passed, 0 failed, 0 skipped** for exact HEAD `91a833254d11011bbcb506c5f62c1921758fefd7`. Added static accessibility/privacy contract tests for Indonesian document language, skip links, unique IDs, labelled controls, progress/status semantics, keyboard focus, reduced motion, and draft-token storage. Fixed draft deletion so a failed server request does not falsely clear the recovery token or claim success; the root compatibility JavaScript asset is kept byte-for-byte aligned with the deployed public asset. [Run #177](https://github.com/koenbroto25/bazi/actions/runs/52136377473).
- GitHub Actions updated to `actions/checkout@v5` and `actions/setup-node@v5`; no Node 20 deprecation warning in CI #166.
- Repository and roadmap explicitly prohibit laptop execution and Vercel deployment before finalization plus explicit owner approval.

**Still open before product acceptance / volunteer usability testing:**
- Headless Chromium now covers keyboard entry, responsive widths 320/390/768/1280px, the complete Big Five-only UI flow, and draft recovery/deletion. Remaining browser QA: screen-reader/assistive-technology review, broader cross-browser coverage, manual device review after approved release, and usability feedback.
- Verify persistent Neon behavior only in an approved isolated remote environment; current CI runtime smoke uses in-memory storage and does not prove Neon connectivity or persistence.
- Review migration 0002, secret readiness, backup/PITR configuration, retention scheduling, and isolated restore evidence. Do not apply migrations or mutate Neon Production without separate explicit approval.
- Complete security/privacy/operational review and resolve any P0/P1 defects.
- Conduct adult-volunteer product usability sessions only after the product is safe and the owner authorizes the appropriate hosted test/release path.
- Incorporate feedback, repeat regression tests, and obtain explicit product-owner acceptance.

**Deployment boundary:** no Vercel Preview, staging, Production, project creation/linking, or environment change before the application is final and the owner explicitly approves. No live URL is expected during the current development phase.

**Next active task:** expand remote GitHub Actions browser/accessibility and participant-journey coverage, audit outstanding P0/P1 product defects, and maintain exact-HEAD CI evidence. Research workstreams R0–R8 remain deferred until the owner declares the application suitable as research material.

**Current project phase:** Phase A — application development and finalization. The project has not entered the research phase.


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

The connection string and encryption keys are not stored in the repository. Never configure or use them on the user's laptop. Persistent remote testing may use only a separately approved isolated non-production environment and its protected remote secret manager; Production secrets remain gated by explicit approval.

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

These are **post-application-finalization research workstreams**. They do not supersede or interrupt Phase A. They are not part of the active application acceptance checklist and must not be pulled forward as blockers. Companion specifications can be drafted in advance for reference, but research parameters are formally applied only after the product owner accepts the application as suitable research material.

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

- APP-00–APP-08 define the active application-development and product-finalization lifecycle.
- APP-07 adult-volunteer testing and APP-08 feedback fixes/owner acceptance are mandatory parts of application finalization, not research recruitment.
- APP-09 is the explicit handover after the owner accepts the application as suitable research material.
- R0–R8 begin only after that handover. They do not block APP-00–APP-08 or the product's functional acceptance.
- Research documents prepared earlier are drafts/reference materials until reviewed and frozen in Phase B.
- Any future R7/R8 real-data operation remains disabled until the adult PI, qualified experts, ethics body/institution, and data-governance owner authorize it.
- Completing the application does not prove the scientific hypotheses; answering the research questions is a later research outcome.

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
- At this baseline, chart outputs were calculated and encrypted but only Big Five scores were shown. Section 22 records the implementation that closes this participant-result gap and its verification gates.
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

These are supporting research-planning drafts, not application-development blockers or mandatory product acceptance tests. They may be read and improved as reference material during Phase A, but their scientific parameters must not be imposed on implementation or volunteer product testing before the owner accepts the app as research material. In Phase B, qualified personnel must review and freeze them before preregistration or formal study use. In case of conflict during a study, the approved version of BZI-RP-001 and any later approved amendment govern that study.


---

## 21. Owner sequencing instruction — application finalization is the only current gate — 27 December 2026

This section records the product owner's explicit sequencing instruction and takes precedence over any older roadmap wording that could be read as making research criteria prerequisites for application finalization.

### 21.1 Current status

The project is in application development only. Research questions, hypotheses, feature-admission criteria, statistical parameters, power/SESOI, confirmatory validation, and formal research governance are not active acceptance gates for the application.

### 21.2 Required application-finalization sequence

| Order | Gate | Required evidence |
|---|---|---|
| A1 | Functional completion | All agreed application features and participant journeys implemented, including independent Big Five, BaZi, and Zi Wei results |
| A2 | Full runtime verification | End-to-end operation in the intended environment; API, chart calculations, persistence, deletion, errors, and recovery verified |
| A3 | Internal quality assurance | Automated tests plus manual browser, responsive, accessibility, security, privacy, and operational checks |
| A4 | Adult-volunteer product testing | Realistic product-use sessions with adults; feedback collected for usability and reliability, not treated as research observations |
| A5 | Feedback improvements | Issues triaged, fixes implemented, and affected flows/regression tests repeated |
| A6 | Product-owner acceptance | Owner explicitly declares the application final and suitable as material for the later study |

No later gate may be treated as completed because an earlier gate passed. A passing CI suite alone does not satisfy A2–A6.

### 21.3 Research transition sequence

After A6 only:

1. Activate Phase B research preparation.
2. Review and freeze the instrument, chart feature definitions, source/lineage, and convention profiles with qualified reviewers.
3. Finalize the hypotheses, estimands, SESOI, power/sample-size calculation, covariates, missing-data rules, and M0–M5 analysis design with a statistician/psychometrician.
4. Finalize preregistration, participant materials, consent, privacy impact and data-management controls with the responsible institution.
5. Obtain the required ethics determination/approval and separate authorization before formal research recruitment or data collection.
6. Conduct the authorized study and analysis only within the approved protocol.

### 21.4 Non-blocking requirements

The following are **not** blockers for Phase A product finalization merely because they remain unresolved:

- research feature mapping from BaZi/Zi Wei symbols to Big Five traits;
- confirmatory versus exploratory classification of research variables;
- exact SESOI, statistical power, and confirmatory sample size;
- statistical models M0–M5 and their inferential thresholds;
- nested cross-validation, holdout, external replication, and publication reporting;
- research-only normalized data warehouse and analysis exports;
- appointment of the research team and formal preregistration;
- institutional research ethics approval for a study that has not started.

The following remain blockers where they are necessary for the actual application release and product testing:

- required participant-facing features do not work;
- chart calculation or result presentation is missing from the agreed app scope;
- data persistence, deletion, or retention behavior is unreliable or unsafe;
- consent/privacy disclosures for the actual product testing are unclear;
- critical/high security or accessibility defects remain;
- the application has not been exercised end to end;
- adult-volunteer feedback has not been collected and addressed;
- product-owner acceptance has not been granted.

### 21.5 Decision authority

The product owner alone decides when Phase A is complete and whether the application is suitable as research material. That decision does not itself approve the research protocol or replace expert, institutional, legal, privacy, or ethics requirements for the later study.


---

## 22. Application marathon status and blocker map — 27 December 2026

**Purpose:** turn the application-first decision into an executable parallel delivery plan. This section records implementation facts separately from runtime/owner gates. It does not activate research workstreams.

### 22.1 Latest repository verification

- Repository: `koenbroto25/bazi`; canonical branch: `main` only.
- Baseline before this implementation batch: `6f18f73fed87425f6380922f9af24a2cea6209dc`.
- The baseline run **#87** passed before implementation. After the first implementation batch, run **#88** exposed a syntax regression; it was corrected in `8e2a027`. CI run **#89** for that correction passed **33/33 tests, 0 failures, 0 skipped**. The next follow-on batch described in 22.7 still requires its own CI result.
- The automated workflow is Node.js 22 `npm ci` + `npm test`, script syntax validation, secret-file guard, and required-file checks. A new HTTP integration suite adds real local HTTP requests for synthetic assessment, chart results, deletion, cross-origin rejection and unavailable-production-storage behavior. It still does not run a real browser, live Neon writes, assistive-technology checks, mobile-device QA, or volunteer sessions.
- The repository does not contain a completed backend deployment. GitHub Pages cannot host the API, chart engines, Neon connection, or server-only encryption keys.
- No Neon Production change, hosting change, Pages publication, or deployment is authorized by this work.

### 22.2 Code gaps addressed by this marathon batch

| ID | Finding at baseline | Implementation in this batch | Verification still required |
|---|---|---|---|
| APP-BLK-01 | Chart engines calculated and encrypted BaZi/Zi Wei features, but the assessment response exposed only engine status. | Assessment response now includes participant-facing structured chart results when chart consent is present; raw answer and birth-data objects are not echoed. | CI and full synthetic end-to-end run. |
| APP-BLK-02 | Result UI explicitly said chart detail was not displayed. | Separate BaZi and Zi Wei result sections render available engine outputs, including independent partial success; feature schema, engine versions, convention profiles and time-boundary metadata are visible. No personality mapping, fortune narrative, or predictive claim is added. | Browser layout and assistive-technology QA. |
| APP-BLK-03 | Assessment handler classified every exception as HTTP 400, which could make storage/configuration incidents appear to be participant input errors. | Validation failures are separated from calculation, encryption, and persistence failures; infrastructure failures return service errors with non-sensitive messages. Delete failures are also classified separately. | Fault-injection / hosted-runtime verification. |
| APP-BLK-04 | Hex decoding could accept a malformed key if Buffer silently ignored invalid characters while leaving the decoded byte length apparently valid. | Encryption-key configuration now requires an exact hexadecimal string of the expected length. | CI and protected-environment configuration check. |
| APP-BLK-05 | Compatibility copies of root HTML/CSS/JS must remain byte-for-byte aligned with public assets. | Both copies are updated in the same change and covered by the existing synchronization test. | CI. |
| APP-BLK-06 | Previous server smoke test did not run a complete assessment request through HTTP. | Synthetic HTTP integration tests cover both participant paths, response privacy, deletion, cross-origin rejection, and production readiness when storage is unavailable. | CI for the current follow-on commit; real browser and private Neon remain separate. |

### 22.3 Remaining blocker register

| Priority | Blocker | Why it remains open | Exit evidence / owner |
|---|---|---|---|
| **P0** | Local full-runtime verification on the development laptop | Repository CI cannot prove the exact laptop Node installation, browser, local environment variables, or real API path. | Run Node 22, `npm ci`, `npm test`, start server, complete synthetic Big Five-only and chart-consented journeys, check health, deletion, and recovery. |
| **P0** | Private Neon `main` verification | The real connection string and secrets are intentionally not in GitHub or this session. | On the owner's laptop, set private `.env`, run `npm run db:verify` (read-only), then a controlled synthetic persistence/deletion test only after the operator has checked the target project. |
| **P0** | Full browser acceptance | Current CI uses Node tests and server smoke tests; it does not assert actual interaction in Chromium/Firefox/Safari. | Desktop and mobile-width walkthrough of consent, 50 answers, review/edit, birth data, result rendering, copy token, delete, restart, errors and keyboard navigation. |
| **P1** | Accessibility review with assistive technology | Static assertions do not prove screen-reader announcements, focus order, zoom behavior, or real-device touch usability. | Keyboard-only and screen-reader walkthrough; record findings and regression tests. |
| **P1** | Operational security and privacy hardening | Protected backend is not selected; production HTTPS, server-only secret injection, platform request limits/rate limiting, security headers/CSP, incident handling and secret rotation need a concrete host/runtime review. | Approved host architecture and documented security checklist before any public exposure. |
| **P1** | Retention scheduler activation | Expiry timestamps and a protected cleanup handler exist; automatic cleanup is not operational until a supported scheduler and `CRON_SECRET` are configured. | Verify scheduled invocation, authorization failure, successful cleanup and deletion idempotency in the approved backend. |
| **P1** | Minimal operational/admin capability | There is no authenticated admin workspace for safe operational status/data-quality monitoring. Public decryption or unrestricted record search must not be added as a workaround. | Define least-privilege admin scope and authentication before implementing protected views; no participant payload exposure by default. |
| **P1** | Backend hosting decision | GitHub Pages serves static files only and cannot run the current backend or hold privileged secrets. | Owner selects and approves a compliant protected Node runtime; confirm cost, region, secret management, logs, backups and scheduler. |
| **P1** | Controlled adult product-volunteer sessions | They must happen only after P0 safety/runtime gates; multiple feedback rounds cannot be fabricated by CI. | Adult volunteers (18+) use the controlled build; collect product usability/reliability feedback only, not research observations; fix and re-test findings. |
| **P1** | Product-owner final acceptance | It must follow implementation, runtime proof, adult product testing, and feedback-driven improvements. | Explicit owner decision recorded after evidence pack is complete. |

### 22.4 Parallel marathon execution design

Parallelize independent engineering work, but preserve gate dependencies:

| Lane | Workstream | Can run in parallel with | Depends on / exit |
|---|---|---|---|
| M0 | Contract, security and API hardening | M1, M2 | Stable API error contract, secret validation, request-origin and storage behavior tests. |
| M1 | Participant result UX | M0, M2 | Big Five, BaZi and Zi Wei results render independently; partial engine failure remains understandable; responsive and accessible implementation. |
| M2 | Persistence, deletion and retention | M0, M1 | Local Neon read-only verification first, then synthetic persist/delete/expiry tests; no live production mutations without explicit permission. |
| M3 | Integrated end-to-end and browser QA | — | Starts after M0–M2 are merged to `main`; run full flows with synthetic data, then manual desktop/mobile/accessibility checks. |
| M4 | Hosting and operational readiness | M0–M3 | Requires owner-approved backend selection; Pages-only publishing is not a substitute for the protected API. No deployment before approval. |
| M5 | Adult product-volunteer rounds and fix marathon | M3, M4 readiness | Only after release-safety review and an approved controlled test environment; feedback → triage → implementation → regression, repeated for multiple rounds. |
| M6 | Release evidence and owner acceptance | M5 | Package CI, runtime, database, security, accessibility, issue resolution and feedback evidence; owner decides finality. |
| R0–R8 | Later research preparation/execution | After M6 only | Remain deferred and must not block M0–M6. |

### 22.5 Single-session completion boundary

One engineering session can complete repository implementation, tests, CI fixes, blocker mapping, and the runbook. It cannot honestly complete work that requires the owner's private laptop environment, a private database connection, physical/browser/assistive-technology checks, external adult volunteers, multiple feedback cycles, a hosting-provider decision, or explicit owner acceptance. Those are real release gates, not paperwork. Do not mark them complete without their evidence.

### 22.6 Laptop verification runbook

Use the canonical `main` checkout on the owner's Windows laptop. Do not create another branch and do not put secrets in Git.

```powershell
node --version
npm ci
npm test
npm run dev
```

In a second terminal, verify the local service and static assets:

```powershell
Invoke-RestMethod http://127.0.0.1:3000/api/health
Invoke-WebRequest http://127.0.0.1:3000/
Invoke-WebRequest http://127.0.0.1:3000/privacy.html
```

For persistent verification, place the dedicated Neon `main` connection string and newly generated encryption/HMAC secrets in the private local `.env`, never in chat or Git. First run `npm run db:verify`; then perform only controlled synthetic submission, result display, deletion-token deletion, and expiry-cleanup tests. Confirm the database target before any write. Do not use real volunteer data at this stage.

**Current decision:** continue the application marathon on `main`; all R0–R8 research tasks remain deferred. Do not deploy, publish, invite volunteers, or change Neon Production until the applicable safety gates and explicit approvals are satisfied.


### 22.7 Verification refresh and additional integration coverage

- CI run **#87** passed before this implementation sequence and is historical baseline evidence.
- CI run **#88** failed because the first encryption-key validation edit in commit `793f21c` contained a syntax error. It remains visible in Actions history and is not counted as a pass.
- The syntax regression was corrected in commit `8e2a0272cda57461c1c60d10e1a0d27f5618f3ab`.
- CI run **#89** for that correction passed: **33 tests, 33 passed, 0 failed, 0 skipped**. Dependency install, unit/engine/API/security checks, Neon verification-script syntax, secret-file guard and required-file checks passed.
- The follow-on implementation batch is committed at `e776c8bdf8aa488690585adb019b2432874b36b9`. It adds synthetic HTTP integration tests for both participant pathways, response privacy boundaries, deletion, cross-origin rejection and production readiness with storage unavailable. It also exposes engine versions, feature schema, convention profiles and time-boundary metadata in the participant result.
- CI run **#90** for `e776c8b` completed successfully: **36 tests passed, 0 failed, 0 skipped**. The HTTP server integration, chart calculations, deletion, origin rejection, unavailable-production-storage check, synchronized assets and required CI guards all passed.
- These tests use isolated in-memory storage and do not replace private Neon persistence checks.
- Even after all automated HTTP checks pass, manual browser/device, keyboard, screen-reader, zoom, adult-volunteer feedback and multiple feedback/fix rounds remain separate gates.



### 22.8 Current status after CI run #90

- Current canonical branch: `main` only. Current verified head: `e776c8bdf8aa488690585adb019b2432874b36b9`.
- Latest CI: [run #90 — success](https://github.com/koenbroto25/bazi/actions/runs/52016493591), **36/36 tests passed**, 0 failed, 0 skipped.
- Implemented and CI-verified in repository: Big Five-only API flow; separate consent-gated chart calculation; structured BaZi/Zi Wei results returned to the participant page; partial engine status; chart provenance visibility; deletion token behavior; same-origin rejection; production-unavailable storage readiness; encryption key-format validation; synchronized compatibility assets.
- Not verified yet: private Neon connection and real persistence; local laptop runtime; visual browser/device behavior; assistive technology; production hosting/security operations; retention scheduling; adult product-volunteer feedback rounds; owner acceptance.
- The next active work is the P0 laptop + Neon + browser verification lane. Do not start volunteer product sessions until release-safety checks pass. Do not deploy or change Neon Production without explicit approval.
- Research R0–R8 remain deferred until the owner explicitly accepts the finished application as suitable research material.


### 22.10 Additional MVP-scope blockers confirmed by roadmap cross-check

Cross-checking Sections 3–4 against the current implementation found these items beyond the already listed database, browser and hosting gates:

| Priority | Requirement still open | Current state | Completion evidence |
|---|---|---|---|
| **P1** | Safe questionnaire resume | Answers remain in page memory and are intentionally not written to localStorage/sessionStorage. A reload loses progress. | Choose a privacy-safe draft design (server-side encrypted draft, explicit short TTL, consent and deletion semantics) and test reload/recovery. Do not store clear responses in browser storage as a shortcut. |
| **P1** | Birth-location/time-zone normalization | City/area and country are now captured and encrypted as context. The participant still selects WIB/WITA/WIT manually; no place geocoding or automatic time-zone consistency check exists. | Implement an approved local mapping/source or reviewed lookup flow, with clear handling for historical time-zone boundaries. Current chart convention continues to use the manually selected civil time zone and no true-solar-time correction. |
| **P1** | Participant access/export/correction/withdrawal handling | The participant can delete using a one-time token. There is no access/export/download, correction request or documented support/withdrawal channel. | Add a documented, privacy-safe request route or self-service export/correction flow with identity-minimizing verification and audit trail. |
| **P1** | Minimal admin workspace and audit logs | No authenticated admin interface, least-privilege role model, audit event store or operational data-quality view is implemented. | Select backend and admin authentication/session model; add access controls, audit events and aggregate-first health/data-quality view. Do not expose decrypted participant payloads by default. |
| **P1** | Duplicate submission and support workflow | No reliable duplicate-submission controls or participant support/issue-reporting channel is evidenced in the current product. | Define privacy-minimizing duplicate controls and a support route that does not request full response or birth-data copies. |
| **P1** | Abuse protection and operational recovery | App-level rate limiting, protected admin recovery, scheduled backups and restore/incident runbooks are not verified. | Implement and test rate limits, backup/restore, secret rotation and incident response in the approved runtime. |

The city/area input closes only the missing data-collection field. It must not be described as automatic geospatial normalization. Resume, self-service rights requests, admin/audit, duplicate controls and operations remain explicit application-completion work; they are not research gates.


### 22.11 Latest verified application batch and consent alignment

- Birth-location capture is implemented for chart-consented submissions. It is normalized for whitespace, validated to 2–120 characters, kept in the encrypted payload and excluded from the participant API response. It is not geocoded.
- The participant consent wording now explicitly names date, time, city/area and country, selected timezone, engine-required category and birth-time confidence. The consent contract version is advanced to `BZI-BETA-2026-12-27-v2` so the accepted terms are traceable.
- CI run **#92** failed because older synthetic fixtures had not yet been updated for the new required location field; this was corrected in the subsequent batch.
- CI run **#93** failed because the new location-validation test contained an incorrectly escaped regex assertion; that assertion was corrected in commit `931d209`.
- CI run **#94** for `931d209` passed: **36/36 tests, 0 failed, 0 skipped**. This includes all birth-location, API, HTTP, chart-engine, deletion and CI guard tests through that commit.
- The consent-version/text alignment in this section is the next commit and must receive its own CI result before it is marked verified.



### 22.12 Current verified state — 27 December 2026

This section supersedes the earlier snapshot in 22.8.

- Current application/consent source commit: `2f7639e704ea6902b7561b5f40a0ead84eed932b`.
- CI run **#95** for that commit passed: **36 tests passed, 0 failed, 0 skipped** ([GitHub Actions](https://github.com/koenbroto25/bazi/actions/runs/52017050396)).
- The passed suite covers chart feature extraction, Big Five scoring, consent and adult-gate validation, birth-location normalization, both chart-consent pathways, API response privacy, HTTP assessment/deletion, cross-origin rejection, production-without-storage behavior, encryption-key validation, Neon verification-script syntax, synchronized assets and required-file guards.
- CI history remains transparent: #92 failed while older fixtures did not yet provide the newly required location; #93 failed on a test-only regex escaping issue; #94 and #95 passed after those corrections.
- Current branch policy remains a single `main` branch. No Neon Production mutation, hosting selection, deployment, or public Pages publication was performed.
- The next active gates are still P0 local laptop runtime, P0 private Neon verification, and P0 real browser walkthrough. P1 safe resume, location/time-zone normalization, participant access/export/correction route, admin/audit workspace, duplicate/support workflow, operational rate limits and backup/restore, adult product-volunteer rounds, and owner acceptance remain open as specified above.
- Research R0–R8 remain deferred until explicit product-owner acceptance. No research-specific threshold or protocol item may block the application gates.



---

## 23. Engineering execution refresh and explicit acceptance criteria — 27 December 2026

This section is the current execution addendum. It does not change the application-first sequencing in Sections 1–2 or authorize deployment/database writes.

### 23.1 Repository changes in this batch

| ID | Area | Change on `main` | Automated evidence | Remaining boundary |
|---|---|---|---|---|
| SEC-01 | Static HTTP security | Added restrictive Content-Security-Policy, frame denial, MIME sniffing protection, referrer policy, and permissions policy to static success/error responses. | Server smoke test asserts CSP, X-Frame-Options and X-Content-Type-Options. | Must verify browser compatibility and headers in the eventual approved hosting runtime. |
| SEC-02 | API response security | Added restrictive API CSP and consistent security headers to JSON responses, retaining no-store behavior. | HTTP integration/smoke suite asserts API security headers. | Hosting proxy may add or override headers; verify final deployed response only after deployment is approved. |
| OPS-01 | Windows/Neon runbook | Added `docs/WINDOWS_NEON_VERIFICATION_RUNBOOK.md` and linked it from README. | Documentation and command references reviewed against package scripts. | Owner must execute on the actual Windows laptop; Neon check is read-only. |
| DOC-01 | Acceptance traceability | This section defines measurable exits for remaining P0/P1 work and preserves the distinction between repository-complete and externally verified. | Roadmap review. | External evidence is still required for laptop, Neon, browser/device and owner gates. |

### 23.2 Parallel engineering task map

| Lane | Task IDs | Parallel boundary | Required deliverable |
|---|---|---|---|
| M0 — API/security | M0-01 response headers; M0-02 request/body/origin contract; M0-03 secret/configuration failure tests | Independent from UX and documentation; avoid overlapping edits to shared handler files. | Hardened API behavior, negative tests, documented limits. |
| M1 — Participant UX | M1-01 result rendering; M1-02 review/edit; M1-03 accessible responsive behavior; M1-04 resume architecture decision | Can proceed alongside M0/M2 after API contracts are stable. | Complete participant journey and browser evidence. |
| M2 — Persistence/privacy | M2-01 Neon read-only verification; M2-02 deletion/expiry tests; M2-03 retention scheduler design; M2-04 access/correction/withdrawal route design | Code/docs can proceed independently; any Neon write requires separate owner authorization. | Persistence evidence, privacy request design, retention proof. |
| M3 — Integrated QA | M3-01 browser E2E; M3-02 accessibility; M3-03 mobile/zoom; M3-04 fault/recovery | Begins after M0–M2 code contracts are stable. | Reproducible test evidence and resolved release blockers. |
| M4 — Operations/hosting | M4-01 hosting decision; M4-02 rate-limit architecture; M4-03 backup/restore; M4-04 incident/rotation procedure | Design and local tests can proceed; provider configuration/deployment waits for owner approval. | Approved backend plan and operational evidence. |
| M5/M6 | Volunteer feedback rounds; final regression; owner acceptance | Must wait for M3/M4 safety gates and a controlled approved test environment. | Multiple feedback/fix rounds and explicit owner acceptance. |

### 23.3 Explicit acceptance criteria for remaining P0/P1 items

| ID | Priority | Acceptance criteria (all required) |
|---|---|---|
| GATE-LOCAL | P0 | On owner's Windows laptop: Node 22.x; clean `npm ci`; `npm test` passes; server starts; health/static routes return expected status; synthetic Big Five-only and chart-consented paths complete; deletion works; no secret or raw birth/answer payload leaks. Record commit SHA and test counts. |
| GATE-NEON-READ | P0 | Owner confirms dedicated project, `main` branch and `neondb` in console; private local env only; `npm run db:verify` succeeds and confirms expected table. This is read-only. |
| GATE-NEON-WRITE | P0 | Separate explicit approval naming exact operation and target; only synthetic data; successful persistence, read/verification, deletion and absence afterward; redacted evidence. Until then this gate is NOT AUTHORIZED and must not be attempted. |
| GATE-BROWSER | P0 | Current Chromium desktop and mobile-width walkthrough completes consent, 50 answers, review/edit, Big Five-only result, chart-consented result, deletion, keyboard flow, error states and restart/recovery; no console errors or critical visual defects. |
| GATE-A11Y | P1 | Keyboard-only operation, visible focus, logical focus order, labels/instructions, 200% zoom and at least one screen-reader walkthrough; critical/serious issues fixed and regression-tested. |
| GATE-HEADERS | P1 | CSP and security headers asserted in local tests and rechecked at approved host; no unsafe inline execution required; no mixed-content or unexpected third-party requests. |
| GATE-RESUME | P1 | Approved draft design with explicit consent, encryption in transit/at rest, short documented TTL, deletion semantics and no cleartext browser storage; reload/resume/expiry/withdrawal tests pass. Do not implement browser-local plaintext persistence as a shortcut. |
| GATE-TZ | P1 | Supported city/country inputs resolve to a documented IANA timezone using a reviewed source; historical timezone/DST behavior is tested; ambiguous/unknown places require participant confirmation; manually selected timezone remains visible and correctable. |
| GATE-RIGHTS | P1 | Documented participant access/export/correction/withdrawal channel with identity-minimizing verification, status tracking and audit trail; deletion remains available by token; no public record enumeration. |
| GATE-ADMIN | P1 | Admin authentication and least-privilege authorization; aggregate-first health/data-quality view; audited admin actions; no participant payload decryption or unrestricted search by default; negative authorization tests pass. |
| GATE-DUPLICATE | P1 | Privacy-preserving duplicate policy documented; idempotency/replay behavior tested; no unnecessary identity collection and no false blocking of legitimate shared-device users. |
| GATE-SUPPORT | P1 | Support/issue-reporting route published in the approved product environment; instructions explicitly tell users not to submit birth details, answer sets, deletion tokens or secrets. |
| GATE-RATE | P1 | Rate limits at trusted edge/API boundary with documented proxy/IP trust model; assessment, deletion and cleanup have separate limits; 429 response and retry guidance tested; limits survive the chosen runtime model. |
| GATE-BACKUP | P1 | Backup schedule, encryption, retention and access controls documented; restore drill to isolated non-production target succeeds; RPO/RTO and evidence recorded. |
| GATE-RETENTION | P1 | Approved scheduler invokes cleanup with protected secret; unauthorized call rejected; expired synthetic row removed; non-expired row retained; repeat invocation is safe; no production scheduling until approved. |
| GATE-VOLUNTEER | P1 | Only adults 18+ in an approved controlled test environment after safety gates; separate product-usability consent; feedback stored separately from research observations; at least two feedback/fix/regression rounds documented. |
| GATE-OWNER | P1 | Evidence pack contains CI, laptop, database, browser, accessibility, security, operations and volunteer feedback; all release blockers closed; product owner explicitly records acceptance. |

### 23.4 Current authorization and non-goals

- Canonical branch remains `main`; do not create branches.
- Repository code/documentation changes are allowed within the current task.
- No deployment, GitHub Pages publication, hosting configuration, volunteer invitation, Neon migration, Neon write, cleanup invocation, role/grant change, branch creation, or database project setting change is authorized.
- Neon verification may be run only as a read-only check by the owner on the private laptop after visually confirming the target.
- Do not add an admin interface, draft persistence, geocoding, or rate limiting in a way that implies production-grade security without a selected hosting/trust model. Their acceptance criteria above require the correct architecture and evidence.
- Research R0–R8 remain deferred. No research-only scientific or statistical gate is introduced into Phase A.

### 23.5 Current status after this batch

- Current canonical head for this batch: `a9cc72a765e2e54788f76047654bdf7c8b33183d` on `main`.
- CI run **#102** for this head: **SUCCESS — 36 tests passed, 0 failed, 0 skipped** ([GitHub Actions](https://github.com/koenbroto25/bazi/actions/runs/52028150679)). Dependency installation, all unit/engine/API/HTTP tests, Neon verification-script syntax, committed-secret guard and required-file checks passed.
- Intermediate CI runs #97–#101 were cancelled by the configured main-branch concurrency group as subsequent commits superseded them; they are not counted as failures or passes. The final consolidated run #102 is the acceptance evidence for this batch.
- Repository-level security-header implementation and regression assertions: implemented and CI-verified; browser compatibility and approved-host header verification remain open.
- Windows + Neon verification runbook: committed and linked from README.
- P0 laptop, read-only Neon, and real-browser gates: open; require owner workstation/browser execution.
- Neon write gate: explicitly not authorized. No migration, database write, cleanup invocation, or database configuration change was performed.
- Hosting configuration, deployment, volunteer sessions and product-owner acceptance: remain on hold.
- Research R0–R8 remain deferred.


---

## 24. Production-runtime correction and cloud verification — 27 December 2026

This section supersedes earlier wording in Sections 22–23 that made a Windows laptop run or laptop-based Neon check a P0 production gate.

### 24.1 Correct runtime boundary

- Production architecture is Vercel static hosting + Vercel serverless API functions + Neon PostgreSQL.
- The API entry points are api/assessment.js, api/delete.js, api/health.js and api/cleanup.js.
- server.js is a local development/test harness only. There is no always-on production backend process that must run on the owner's laptop.
- Laptop Node.js execution is optional developer tooling for reproducing defects. It is not a release gate and must not delay cloud verification.
- Production acceptance must be based on the deployed Vercel project, deployed commit SHA, Production environment-variable inventory, live API/asset responses, browser behavior and Neon service state.

### 24.2 Verification evidence completed in this session

| Area | Result | Evidence / boundary |
|---|---|---|
| CI #103 | PASS | GitHub Actions run 52028204471 for commit e000f591b45dd6b82e3543d2d584cc0b60c1724b completed SUCCESS. |
| Neon project | PASS — read-only | Project bazi-intelligence-beta, ID dark-dew-08749689. |
| Neon branch | PASS — read-only | main, ID br-raspy-hall-bsji353u, default=true, state=ready. |
| Neon database | PASS — read-only | neondb, PostgreSQL 17. |
| Neon schema | PASS — read-only | public.beta_submissions exists with 11 expected columns, four indexes and chart_status CHECK constraint. |
| Neon data | NOT READ | No participant rows or payloads were queried. |
| Neon writes | NOT PERFORMED | No migration, INSERT, UPDATE, DELETE, cleanup, role/grant or project setting change. |
| Vercel project identity | BLOCKED — access/scope | Connected Vercel team listing did not expose a BaZi project; project search returned zero BaZi projects. Visible deployments belonged to another project and were not used. |
| Live deployment SHA/health/headers | NOT VERIFIED | Requires correct Vercel team/project scope and production URL. No deploy was triggered. |
| Browser/accessibility | PENDING | Requires approved live Vercel URL and actual browser/screen-reader execution. |
| Laptop execution | OPTIONAL | No longer treated as production prerequisite. |

### 24.3 Documentation and architecture updates

- Added docs/VERCEL_NEON_PRODUCTION_VERIFICATION.md with cloud-first read-only checks.
- Added docs/P1_IMPLEMENTATION_DESIGN.md covering serverless-safe draft resume, IANA timezone normalization, participant rights/support, rate limiting, backup/restore and operational controls.
- Reframed docs/WINDOWS_NEON_VERIFICATION_RUNBOOK.md as an optional local developer smoke test.
- Updated README.md to identify Vercel serverless functions as the production runtime and to remove the laptop-runtime prerequisite.
- These are documentation/architecture changes only. P1 application features are not yet represented as shipped code.

### 24.4 Updated release gates

| Gate | Updated state |
|---|---|
| Local laptop runtime | OPTIONAL developer diagnostic; not a production gate. |
| Neon read-only project/schema verification | COMPLETE for project dark-dew-08749689 / main / neondb. |
| Vercel project identity and deployed SHA | BLOCKED until the correct Vercel team/project is accessible. |
| Production environment-variable inventory | PENDING Vercel project access; values must never be disclosed. |
| Live health, static/API headers and runtime logs | PENDING approved Vercel project URL. |
| Browser, mobile, keyboard, 200% zoom, screen reader | PENDING approved live URL and browser execution. |
| Draft resume, timezone normalization, participant rights/support, rate limiting, backup/restore | DESIGN BASELINE DOCUMENTED; implementation and tests remain P1 work. |
| Neon write/migration tests | NOT AUTHORIZED; no writes were attempted. |
| Volunteer rounds and final owner acceptance | DEFERRED until cloud/browser/privacy/security gates close. |

### 24.5 Required next execution

1. Resolve the exact Vercel team and project connected to repository koenbroto25/bazi. Do not substitute unrelated deployments.
2. Verify deployed Production SHA equals the approved GitHub main SHA.
3. Verify required Production environment-variable names without revealing values.
4. Run read-only GET checks for /, /privacy.html, /items.json and /api/health; inspect final response headers.
5. Complete browser and accessibility checks against the live Vercel URL.
6. Implement P1 features in separate reviewed code batches with isolated tests. Do not apply Neon migrations or run write tests without explicit authorization.
7. Only after safety gates close, run approved synthetic write/delete tests, adult usability feedback rounds, regression and owner acceptance.

No deployment, Neon write, migration, cleanup invocation, participant contact or volunteer session was performed in this batch.


---

## 25. Product finalization first, testing second — 27 December 2026

This section establishes the governing delivery sequence and supersedes any earlier wording that makes synthetic test completion a prerequisite to finishing product functionality.

### 25.1 Governing order

1. **Finalize the product.** Complete all agreed application functionality and user journeys across Big Five, BaZi, Zi Wei, participant UX, privacy controls, admin operations, and runtime/operational features.
2. Close the product implementation gaps recorded as P0/P1. Update code, UX, API contracts, and documentation together. Regression tests may be added alongside code changes to prevent known defects from returning, but the comprehensive test-and-acceptance phase does not start until the product candidate is functionally complete.
3. **Freeze a product candidate.** Record the implemented feature inventory, known limitations, dependencies, environment assumptions, and outstanding external gates. Do not describe unimplemented features as complete.
4. **Test after product finalization.** Run the comprehensive synthetic test suite across unit, integration, end-to-end, security, privacy, accessibility, responsive UX, failure recovery, and serverless behavior.
5. Fix test findings and repeat relevant tests until all product acceptance criteria pass. CI evidence must correspond to the final candidate commit.
6. Complete approved local/device/browser verification and owner review where required.
7. **Deploy to Vercel only as the final stage**, after product acceptance and explicit owner authorization. Production Neon changes remain separately gated by explicit approval.

### 25.2 Product finalization scope

Product implementation must close the following functional areas before the comprehensive test phase:

- Big Five: consent, 50-item questionnaire, review/edit, scoring, result presentation, recovery and deletion.
- BaZi and Zi Wei: birth-data flow, explicit optional consent, calculation adapters, structured results, independent engine status, convention/version provenance, and partial-failure handling.
- Participant experience: complete navigation, clear validation, result and privacy controls, responsive layouts, accessible semantics, and help/support path.
- Privacy and participant rights: data minimization, access/export/correction/withdrawal/deletion workflows, consent-version records, retention behavior and participant-facing explanations.
- Admin/operations: least-privilege role boundaries, operational status, minimal audit trail, issue handling, duplicate controls and safe administrative actions.
- Runtime/security: request validation and limits, same-origin protection, rate limiting, safe error behavior, secrets/configuration handling, backup/restore and incident procedures appropriate to the chosen hosting architecture.
- Data and time handling: supported timezone conventions, explicit limitations, normalization policy, and traceable calculation inputs without collecting unnecessary location detail.

### 25.3 Comprehensive testing phase — starts after product candidate freeze

The post-finalization test phase uses synthetic fixtures and isolated test storage. It covers:

- unit and deterministic calculation tests for Big Five, BaZi and Zi Wei;
- full participant journeys for Big Five-only and chart-consented submissions;
- invalid, boundary, malformed, oversized, duplicate and replayed requests;
- partial engine failure, storage failure, timeout and retry behavior;
- consent enforcement, adult eligibility, data minimization, encryption, access controls, deletion and expiry;
- admin authorization, auditability and abuse controls;
- keyboard, screen-reader, mobile/responsive and browser compatibility checks;
- serverless function contracts, cron authorization and deployment artifact integrity.

Regression tests can be added while implementing a feature, but the comprehensive pass/fail acceptance run occurs against the frozen product candidate. A passing CI run on an earlier commit does not certify a later candidate.

### 25.4 Deployment and production hold

- Vercel deployment, project configuration, production environment-variable changes and domain changes are deferred until the final deployment stage.
- Do not trigger deployment or modify Vercel settings during product implementation or synthetic testing.
- Neon Production must not be used for synthetic writes, deletion, retention cleanup, migrations or destructive verification.
- Synthetic persistence and retention tests use in-memory storage or a disposable test database.
- Local laptop runtime is optional during product implementation; it may be used for the later approved device/browser verification.
- Adult-volunteer product usability rounds and owner acceptance are subsequent release gates; synthetic tests do not replace them.

### 25.5 Current implementation evidence

- The serverless API hardening batch and eight synthetic API/retention tests have been added to the repository. These are regression safeguards created during implementation, not a declaration that the comprehensive test phase has begun or passed.
- The current CI result must be read from the exact candidate commit; queued, pending, cancelled or stale runs are not PASS evidence.
- Product P0/P1 inventory remains the implementation checklist. Each item must be closed with code and a concrete acceptance criterion, not documentation-only status changes.
- No deployment, Neon Production write, volunteer data collection or formal research execution is authorized by this roadmap update.


---

## 26. Product implementation register — 27 December 2026

This register records code-backed progress without changing the governing sequence in Section 25.

### 26.1 Implemented in the current product-finalization work

| Area | Implemented change | Evidence | Boundary |
|---|---|---|---|
| Participant result portability | Added a JSON download for the participant-visible Big Five scores and available structured chart results. | `public/index.html`, `public/assets/app.js`, mirrored root assets; regression assertions in `tests/participant-ux.test.js`. | Explicit field allowlist excludes raw answers, entered birth data, participant ID and deletion token. This is a result summary, not a full-record export. |
| Deletion privacy | Successful deletion now clears rendered scores, chart output, provenance, deletion token and participant record from the current page. | `public/assets/app.js`; regression assertions in `tests/participant-ux.test.js`. | Does not erase browser downloads or screenshots the participant previously saved. |
| Privacy notice accuracy | Privacy notice now matches consent version `BZI-BETA-2026-12-27-v2` and clearly states which participant rights controls are and are not available. | `public/privacy.html`; privacy assertions in `tests/participant-ux.test.js`. | Full access, correction and withdrawal workflows are still not implemented; the page warns against posting sensitive details in public repository issues. |
| Repository asset parity | Root compatibility HTML/JS assets are kept byte-aligned with the deployed `public/` assets. | Existing parity test plus mirrored file updates. | CI evidence must match the final candidate SHA. |

### 26.2 Remaining product implementation — open, not accepted

| Workstream | Current state | Required implementation before product freeze |
|---|---|---|
| Safe resume | Not implemented. Answers currently remain in page memory and are lost after reload/closing the tab. | Explicit separate draft-save consent, encrypted server-side draft storage, opaque high-entropy recovery credential, 24-hour expiry, rotation, atomic recovery/deletion, completion cleanup and isolated migration/API tests. |
| Participant full data rights | Partial. Deletion token workflow exists; result-summary download is available. | Verified access/full export, correction, withdrawal and consent-history workflows with privacy-safe support handling. |
| Timezone/location | Manual selection of Asia/Jakarta, Asia/Makassar or Asia/Jayapura; no location resolver. | Reviewed IANA time-zone resolution, historical offset handling, ambiguous-place confirmation and convention/version provenance, or a deliberate documented MVP limitation approved by the owner. |
| Admin workspace | No production-grade admin interface or identity boundary. | Decide the actual operator identity/authentication model, least-privilege authorization, audit events and safe operational actions before building UI. Do not use hidden routes or static shared passwords. |
| Rate limiting | Not implemented as a trusted distributed control. | Select and implement a trusted Vercel edge/API or database-backed strategy, with abuse limits, 429 behavior and tests. |
| Backup/restore and incident response | Operational evidence remains incomplete. | Document backup guarantees, RPO/RTO, access boundaries, secret rotation and incident workflow; perform restore drill only against an isolated target. |
| Help/support | Privacy notice describes the public-repository contact route but prohibits sending sensitive information there. | Establish a private support/data-rights channel and operational response procedure before wider beta access. |
| Browser/accessibility acceptance | Automated/static coverage exists; real browser, screen-reader and device checks remain pending. | Execute the full keyboard, screen-reader, responsive, zoom and browser matrix against the approved candidate/runtime. |

### 26.3 CI and release boundary

- CI #112: SUCCESS for commit `017f6facf3f46223cb10296e70d74a7cda189b24`; it includes the result-summary export implementation and its initial regression assertions. [Run #112](https://github.com/koenbroto25/bazi/actions/runs/52030389956).
- CI #113: SUCCESS for commit `4eda5083eb75cd8eadc51057bf4db83140277a7c); it includes the privacy notice alignment and its regression assertions. [Run #113](https://github.com/koenbroto25/bazi/actions/runs/52030455835).
- CI #114 is the run associated with the subsequent local-result-clearing commit; its state must be checked before treating that change as CI-verified. [Run #114](https://github.com/koenbroto25/bazi/actions/runs/52030509495).
- None of these individual CI passes means the product is complete or that the comprehensive post-freeze test phase has started.
- No Vercel deployment, Neon Production write/migration, cleanup invocation, participant contact or formal research execution was performed.


---

## 27. Participant and operations P1 implementation batch — 27 December 2026

This section records code-backed progress for the six P1 areas. It does not waive the post-finalization comprehensive test, production migration, operational or owner-approval gates.

### 27.1 Implemented in repository code

| Area | Code-backed implementation | Evidence |
|---|---|---|
| 1. Safe resume | Separate optional draft consent; AES-256-GCM encrypted draft payload; 24-hour rolling expiry; opaque high-entropy recovery code; HMAC-only token storage; recovery rotates the code; autosave updates the payload without rotating the active code on every keystroke; cleanup removes expired drafts. Drafts may include birth data only when chart consent is also active. | `lib/participant-handlers.js`, `lib/db.js`, `db/migrations/0002_participant_operations.sql`, participant UI in `public/assets/app.js`. |
| 2. Participant rights | Separate access credential; full encrypted-record export after proof of control; correction by importing a corrected export, archiving the previous ciphertext version; withdrawal and deletion; successful deletion clears locally rendered results and credentials. | `/api/participant`, `lib/participant-handlers.js`, `lib/db.js`, `public/assets/app.js`. |
| 3. Location/time normalization | NFKC/canonical whitespace normalization for entered location; curated mapping for common Indonesian cities to WIB/WITA/WIT with mismatch rejection; IANA zone validation; historical offset conversion at the birth date; nonexistent and ambiguous wall-clock times rejected. | `lib/validation.js`, `lib/engines.js`, `tests/validation.test.js`. |
| 4. Admin/auth/audit | Role-scoped bearer authentication for owner/privacy/ops using SHA-256 token digests and constant-time comparison; owner/ops aggregate summary; owner/privacy support inbox; metadata-only audit events with actor role; no admin endpoint for global raw participant retrieval. | `/api/admin`, `public/admin.html`, `public/assets/admin.js`, `lib/participant-security.js`, `lib/db.js`. |
| 5. Rate limits/monitoring | Per-route atomic database-backed limits; HMACed request identity; fail-closed behavior if trusted request IP or rate-limit storage is missing; cleanup for expired buckets; redacted operational event logs; readiness checks verify the new schema. | `lib/db.js`, `lib/http-handlers.js`, `lib/participant-handlers.js`, `lib/observability.js`. |
| 6. Private support | Private participant form; encrypted message and optional reply email; 30-day expiry; privacy/owner-only ticket read/status workflow; no tokens or assessment payloads accepted in the support message. | `/support.html`, `/admin.html`, `/api/support`, `/api/admin`, `lib/participant-handlers.js`. |

### 27.2 Explicit design boundaries and limitations

- The Indonesian city map is curated, not a global geocoder. Known Indonesian city names are checked against their mapped time zone. Unknown or international places require the participant to choose and confirm the correct IANA zone. No silent geocoding or guessed coordinates are used.
- BaZi receives the selected IANA zone and historical normalized offset. Zi Wei continues to use the local civil wall-clock input required by the pinned `iztro` adapter; no true-solar-time correction is claimed.
- Admin access is role-scoped shared bearer-token authentication, not per-person SSO. Owner/privacy/ops secrets must be generated separately and stored as SHA-256 digests in the correct secret manager.
- Support tickets do not send email notifications. A designated privacy/owner operator must monitor the admin workspace and arrange private replies.
- Rate limiting requires a trusted `req.ip` supplied by the Vercel adapter. If it is absent, Production requests fail closed; do not trust arbitrary forwarded headers as a workaround.
- Backup policy, Neon PITR entitlement, approved RPO/RTO and a real restore drill cannot be completed from repository code alone. They require owner-controlled Neon/hosting configuration and an isolated restore target.

### 27.3 Migration and production gate

- Migration `db/migrations/0002_participant_operations.sql` is committed and includes access-token hashes, encrypted draft and support tables, encrypted correction versions, rate-limit buckets, role-attributed audit events and update timestamps.
- Migration 0002 has **not** been applied to Neon Production. No Production write, migration, cleanup or restore operation was performed.
- Production must have `PARTICIPANT_TOKEN_HMAC_SECRET`, independent admin role token digests, encryption/deletion/cron secrets and the approved Neon connection string configured before the new APIs can become ready.
- `/api/health` now reports participant-operations schema readiness without exposing database errors or participant data.
- The operations runbook is `docs/OPERATIONS_SECURITY_RUNBOOK.md`; it contains secret rotation, role matrix, backup/restore and incident procedures.

### 27.4 Verification evidence and current state

- CI #142: SUCCESS — 54 tests passed, 0 failed, 0 skipped, for commit `3f75be04d3568ca3fcd87a504183d71984d84034`. [Run #142](https://github.com/koenbroto25/bazi/actions/runs/52037538565).
- CI #143: SUCCESS for commit `474c7c178131a23e10ce12636d9b4d4e9a2ef990`. [Run #143](https://github.com/koenbroto25/bazi/actions/runs/52037576932).
- CI #149: SUCCESS — 60 tests passed, 0 failed, 0 skipped, for exact HEAD commit `e74fa7b45e2d67fe34cc79d99d9735ed36dd0031`. [Run #149](https://github.com/koenbroto25/bazi/actions/runs/52037926459). This includes the Indonesian city mapping and validation-order correction.
- This is implementation regression evidence, not the comprehensive post-freeze acceptance phase.
- Vercel deployment, Neon Production migration, secret configuration, backup/restore drill, live browser verification, support-operator assignment and owner acceptance remain open.


### 27.5 Latest implementation hardening

- Successful participant deletion/withdrawal now also clears the in-memory answer object, birth form values, access/deletion credentials and rendered results.
- Readiness now checks the presence of the participant-operations schema, including submission update timestamps and audit role attribution; it returns a generic not-ready state rather than database errors.
- The exact-head CI #149 evidence above covers the city/time normalization implementation. Subsequent hardening commits require their own exact-head CI result.


### 27.6 Exact-head verification — 27 December 2026

- CI #153: **SUCCESS — 61 tests passed, 0 failed, 0 skipped** for commit `706fe4da96bade1200fa32d371999cb3cb0842d3`. [GitHub Actions #153](https://github.com/koenbroto25/bazi/actions/runs/52038257282).
- The run includes the trusted Vercel Proxy `x-real-ip` identity adapter and fail-closed handling when participant HMAC secrets are not configured.
- This confirms repository regression tests only. It does not verify live Vercel headers, Neon migration 0002, production secrets, provider backup guarantees, restore recovery, human support monitoring or browser accessibility.


---

## 28. Simplified MVP — participant-only, no administrator roles

**Decision recorded 27 December 2026:** The active product objective is a simple participant application that runs reliably and can be evaluated. Do not build administrator roles, role permissions, admin accounts, SSO, an admin dashboard, or an in-app support inbox during this MVP.

- The participant is the only application user category. Participant access/deletion/recovery credentials are record-level security controls, not user roles.
- Historical admin/owner/privacy/ops items in earlier roadmap sections are deferred and superseded for the current MVP.
- The admin API, admin page, role-token verification and administrator secrets are removed from the active product.
- The support-ticket intake/inbox is also deferred because there is no operator workspace to process it. The privacy page must not claim that such a channel exists.
- Participant privacy functions remain: separate consent, safe resume, own-record access/export/correction/withdrawal/deletion, encryption, retention and rate limiting.
- The next milestone is remote-hosted runtime operability and end-to-end participant acceptance: the app must be opened and tested through an online test URL, never by running or testing it on the user's laptop. Complete Big Five, optionally calculate BaZi/Zi Wei, view/export results, recover/delete drafts, and exercise participant data rights using synthetic fixtures.
- Only after the participant product is shown to work well in trial and passes acceptance may the owner decide whether any operational/admin role is actually needed.
- No production migration, Neon write, Vercel deployment or environment-secret change is authorized by this scope simplification.


---

# 29. MANDATORY TEST ENVIRONMENT RULE — ONLINE ONLY, NEVER ON LAPTOP

<aside>
**HARD RULE — DO NOT RUN OR TEST THIS APPLICATION ON THE USER'S LAPTOP.**

**ALL application execution, manual QA, browser testing, end-to-end testing, and trial validation MUST happen on a remote, online environment and be accessed through its URL. A laptop may be used only as a browser/client to open that URL; it must not host, build, serve, run, or execute the application or its test suite.**
</aside>

This rule supersedes every earlier roadmap, runbook, checklist, or assistant suggestion that says to run locally, start the app on a laptop, use localhost, or test on the user's machine.

## 29.1 Required test topology

1. **Remote application runtime:** deploy/run the candidate build on a hosted test environment with a stable HTTPS URL. Use a remote preview/staging environment, not a local development server.
2. **Isolated test data:** connect only to a disposable, non-production database or isolated test branch approved for testing. Use synthetic participant records only.
3. **Remote browser QA:** execute browser automation and end-to-end tests against the hosted URL from remote CI/browser infrastructure. Manual visual review is also through the online URL.
4. **Production isolation:** do not connect tests to Neon Production, do not run migrations against Production, and do not change Production secrets or data. A staging deployment is not permission to deploy to Production.
5. **Laptop boundary:** do not ask the user to install dependencies, run terminal commands, launch a local server, run test commands, or open `localhost`. The user may only visit the supplied online test URL and report observations if manual review is needed.

## 29.2 Online acceptance sequence

- **Gate A — hosted smoke test:** HTTPS URL loads; static assets, API routing, health/readiness and error handling behave correctly.
- **Gate B — participant journey:** complete the full Big Five flow, consent handling, optional birth-data flow, result rendering and result export.
- **Gate C — calculation correctness:** run versioned synthetic fixtures through BaZi and Zi Wei; verify timezone/location provenance, boundary dates, invalid inputs and deterministic outputs.
- **Gate D — privacy lifecycle:** test consent separation, draft save/recovery/token rotation/expiry, participant export/correction/withdrawal/deletion, encryption and retention using synthetic records.
- **Gate E — quality:** remote browser tests for desktop/mobile layouts, accessibility, navigation, validation, network failures, API errors and security/rate-limit behavior.
- **Gate F — trial readiness:** publish a concise evidence report with tested URL/build commit, environment identity, test counts, passed/failed cases, screenshots or redacted artifacts, defects and remaining blockers.

## 29.3 Deployment authorization and gates

- The remote test environment must be isolated from Production and must not consume or mutate Production data.
- Use the least-cost supported hosted test environment. Do not enable a paid resource or change account billing without explicit approval.
- If the existing Vercel quota/pause restriction prevents an online test deployment, do not fall back to the laptop. Identify an alternative remote runner/hosting option and report the blocker for approval.
- Do not deploy to the Production domain, apply migration 0002 to Neon Production, configure Production secrets, or run a Production restore without separate explicit approval.
- A green unit-test CI is not evidence that the online application works. Acceptance requires the hosted URL and remote browser/API evidence described above.

**Acceptance principle:** first make the participant-only application run online and prove it works end to end. Only after the online trial is good may role design be reconsidered. No administrator roles are in scope before that decision.


---

## 30. Online test environment execution status — 27 December 2026

### 30.1 Verified evidence

- CI #158: **SUCCESS** for commit `11d3bcd6a0bcb79436b5ef1803ef38c9cbd58318`. This validates the documentation-only online-testing rule update; it is not hosted application acceptance. [GitHub Actions #158](https://github.com/koenbroto25/bazi/actions/runs/52053693490).
- The latest participant-only regression result remains CI #157: **59 tests passed, 0 failed, 0 skipped**, for commit `aad283c2924aacc84f4761aadc0dbc8866f29bed`. This is repository CI evidence, not live browser evidence. [GitHub Actions #157](https://github.com/koenbroto25/bazi/actions/runs/52052329127).
- Read-only Vercel deployment-context inspection returned the connected Hobby team with **zero Git-linked projects**. No existing Vercel project for `koenbroto25/bazi` was available to identify safely.
- The repository still contains Vercel serverless configuration, but that alone does not establish a live deployment or an isolated preview environment.

### 30.2 Current blocker — hosted runtime not provisioned

**BLOCKED — no verified remote HTTPS test URL.** A hosted application cannot be tested until an authorized remote project/environment is linked or provisioned. The current connected Vercel team has no linked project for this repository. Creating a project, linking a Git repository, changing hosting configuration, or provisioning a database/environment could consume quota or change account resources; none is performed without owner approval.

### 30.3 Next execution sequence after authorization

1. Owner authorizes the specific least-cost hosting provider/project and confirms whether a new isolated preview project may be created or an existing project linked.
2. Provision only a non-production test environment and disposable database; do not use Neon Production. Confirm provider region, access controls, data retention and resource cost before use.
3. Configure test-only secrets in the remote secret manager. Never expose secrets in GitHub files, browser code, chat, or laptop storage.
4. Deploy the main candidate to a preview/staging URL only; record the deployed commit SHA and build identity.
5. Run hosted smoke/API tests and remote browser acceptance for participant consent, Big Five, optional BaZi/Zi Wei, result export, draft lifecycle, participant data rights, rate limiting, mobile layout and accessibility.
6. Publish evidence with URL, commit, environment identity, test counts, artifacts, defects and unresolved blockers. Production remains untouched.

### 30.4 Hard boundaries

- No laptop execution, local build, localhost, local browser automation, or local test commands.
- No Vercel project creation/linking/deployment or paid resource activation until the hosting choice is explicitly authorized.
- No Neon Production connection, migration 0002, data write, secret rotation, cleanup or restore.
- No participant recruitment or real personal data. Use synthetic records only.
- Do not claim the application is complete or accepted until the hosted URL and remote end-to-end evidence exist.


---

## 31. Binding deployment and test-environment correction — 27 December 2026

This section records the product owner's explicit clarification and supersedes all conflicting laptop, local-database, Preview/staging, and pre-final deployment instructions in Sections 1–30, earlier README wording, and historical deployment notes. Older entries remain historical records only and are not executable instructions.

### 31.1 Deployment authorization

- **No Vercel deployment before the application is final.** This includes Preview, staging, Production, replacement projects, and new Vercel project creation. Do not ask the owner for a Preview URL or treat the absence of a hosted URL as an owner-side blocker during development.
- No Vercel project linking, deployment, environment-variable changes, billing/quota changes, or paid resource activation before the owner has reviewed the finalization evidence and explicitly approved deployment.
- Production remains a separate release gate. A successful GitHub CI run does not authorize deployment, Neon Production migration, secret configuration, or Production data operations.

### 31.2 Active verification during development

- The active application-development test environment is **GitHub Actions on the single main branch**. GitHub-hosted runners are remote infrastructure; they are not the user's laptop.
- CI may install pinned dependencies, run unit/engine/security tests, and start the application transiently inside the GitHub-hosted runner for HTTP smoke tests. Any loopback address used internally by that remote runner is not a local-laptop test and must never be requested from the user.
- Runtime smoke tests must use only synthetic/in-memory data (`ALLOW_IN_MEMORY_DEV=true`) and must not connect to Neon Production or any real participant dataset.
- No manual laptop build, local server, localhost access, local browser automation, or user-run terminal command is permitted.
- Add automated coverage for application routes, static assets, security headers, health/readiness, API method rejection, and missing routes to GitHub Actions. Expand deeper browser/accessibility/security scenarios in remote CI where feasible without creating a public deployment.

### 31.3 Runtime and release sequence

1. Finish code and documentation on main; resolve all P0/P1 defects and add regression tests.
2. Require exact-HEAD GitHub Actions success for every implementation change. Record test counts and warnings from actual logs.
3. Complete remote-runner integration checks using synthetic data, with no public URL and no deployment.
4. Prepare final product acceptance evidence and identify any checks that inherently require a deployed runtime, external database, or human usability trial.
5. Present those post-finalization checks as explicit release gates. Wait for the owner's separate approval before any Vercel deployment or Production change.
6. Only after deployment approval, use the approved Production environment for the authorized release verification; do not infer authorization for migrations, cleanup, restore, or participant data writes.

### 31.4 Verified evidence at this correction

- Commit `28f0af33dee725ce2b6151774099d21280011a2e` had GitHub Actions run #160 **SUCCESS**: 59 tests passed, 0 failed, 0 skipped. This is exact-HEAD CI evidence only, not deployment or Production acceptance. [Run #160](https://github.com/koenbroto25/bazi/actions/runs/52053988058).
- CI #166 verified the base runtime smoke path: page/assets, headers, instrument, health/readiness, unsupported methods, and 404 behavior. [Run #166](https://github.com/koenbroto25/bazi/actions/runs/52075662675).
- CI #169 extends the same remote HTTP smoke test with complete synthetic participant and draft lifecycles, including export, correction, deletion, recovery-token rotation, stale-token rejection, consent enforcement, and cross-origin rejection. **59 tests passed, 0 failed, 0 skipped** at exact HEAD `4714f532efc5a073ed586c77de1f53f00130a11d`. [Run #169](https://github.com/koenbroto25/bazi/actions/runs/52135902381).
- CI #186: **67 tests passed, 0 failed, 0 skipped** for exact HEAD `63d7106a44058274775504887ea2c8157f08f1e4`. Chromium passed keyboard entry, 4 viewport widths, the complete Big Five-only participant journey, and opted-in draft recovery/deletion. `node --check` now validates both public and root JavaScript assets. Browser testing exposed and fixed an invalid literal `\\n` in the chart-provenance script; both copies are byte-for-byte aligned. [Run #186](https://github.com/koenbroto25/bazi/actions/runs/52137543120).
- No Vercel deployment, Preview project, Production change, or Neon Production migration was performed or authorized.
