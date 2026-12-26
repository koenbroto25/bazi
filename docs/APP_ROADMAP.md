# Application Roadmap — BaZi Intelligence Research Platform

**Document ID:** BZI-APP-ROADMAP-001  
**Version:** 0.1 — Product roadmap draft  
**Date:** 27 December 2026  
**Repository:** https://github.com/koenbroto25/bazi  
**Target branch:** main  
**Canonical path:** docs/APP_ROADMAP.md  
**Relationship to research documents:** This roadmap governs product design, application development, and beta testing. The research protocol remains preserved as a separate document and is not activated by this roadmap.

---

## 1. Product direction

Build a free, responsive web application that provides participants with a modern personality assessment and, with transparent consent, calculates BaZi and Zi Wei Dou Shu charts in the backend for a future comparative research study.

The immediate goal is to build a complete, dependable application and test the application experience with a small group of adult volunteers. Formal research, statistical hypothesis testing, and use of beta data as research data come later, after the product has passed acceptance testing and the appropriate scientific and ethics reviews have been completed.

**Current priority: product first, research activation later.**

The application must not present unvalidated BaZi or Zi Wei interpretations as psychological facts. The initial product provides the modern personality assessment result to the participant. The birth-chart computations are a separate, disclosed backend component prepared for later research analysis.

### 1.1 Product proposition

- Free, accessible Big Five personality assessment in Bahasa Indonesia.
- Clear explanation of the five measured dimensions and their limitations.
- Optional/consented birth information collected only for the disclosed BaZi/Zi Wei comparison purpose.
- Deterministic BaZi and Zi Wei chart computation in the backend.
- Privacy-by-design separation between questionnaire responses, birth data, chart features, and account/contact data.
- Operational dashboard to monitor application health and data quality, not to make personal judgments.
- Research-ready export only after governance and ethics requirements are met.

### 1.2 What the application is not

The initial release is not:
- a clinical psychological assessment or diagnosis;
- a hiring, school-admission, relationship-compatibility, or credit-scoring tool;
- a medical, financial, or business fortune-telling service;
- proof that BaZi or Zi Wei predicts personality;
- an AI chatbot that invents chart calculations;
- a formal research study merely because beta users complete the test.

## 2. Two separate tracks

Keep the workstreams separate so product QA does not get confused with scientific evidence.

### Track A — Application delivery (current)

1. Product and user-flow specification.
2. Open-source dependency and engine audit.
3. Application architecture and data model.
4. Questionnaire, scoring, and participant results.
5. Birth-data and chart-calculation backend.
6. Privacy, consent, access controls, and administration.
7. Automated QA, security, and accessibility.
8. Alpha and volunteer beta testing.
9. Product acceptance and release candidate.

### Track B — Formal research (later)

The research protocol already exists in the repository and must remain preserved. It is not being executed now.

Formal research begins only after:
- the application is accepted as a product;
- the instrument and chart engines are locked and documented;
- a responsible adult principal investigator and competent research collaborators are appointed;
- the required institutional ethics review/approval or determination is obtained;
- consent, privacy, data retention, recruitment, and analysis plans are finalized;
- a separate decision authorizes formal recruitment and research data collection.

Do not silently convert application testers into research participants.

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
9. **Admin operations:** health, exceptions, completeness, duplicate flags, and error queues.
10. **Audit/logging:** security events and processing provenance with sensitive values redacted.
11. **Future research export:** gated export of pseudonymized data after formal authorization; disabled by default.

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

Participant input  
→ Consent verification  
→ Questionnaire response capture  
→ Big Five scoring  
→ Birth-data normalization  
→ BaZi calculation and validation  
→ Zi Wei calculation and validation  
→ Separated storage and provenance record  
→ Participant Big Five result

The chart engines must not receive questionnaire answers. The scoring engine must not receive chart outputs. The initial participant report uses only the questionnaire results.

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
- Confirm deployment is personal/non-commercial before using Vercel Hobby; the Hobby terms do not allow commercial use.
- Fix any defects found and obtain product-owner acceptance.

**Next active task:** application hardening and release-candidate QA (APP-06/APP-08), then a small, adults-only usability beta (APP-07). Do not begin formal research recruitment.

**Current project phase:** application implementation and hardening. Formal research remains deferred.


## 16. Current implementation status (27 December 2026)

The following items have been implemented on branch `main`. Status means code/schema has been committed; it does not mean production or volunteer-beta acceptance has been granted.

| Workstream | Current status | Evidence |
|---|---|---|
| APP-00 — Product direction and user flow | Initial scope and participant journey implemented; full product-owner acceptance remains open | `README.md`, `public/index.html`, `public/privacy.html` |
| APP-01 — Open-source engine selection | Initial candidates selected and pinned; upstream audit/fixtures remain ongoing | `docs/ENGINE_SELECTION_AND_CONVENTIONS.md`, `package.json` |
| APP-02 — Frontend/API foundation | Vanilla responsive frontend, Node API handlers, CI, Vercel static output configured | `public/`, `api/`, `lib/`, `.github/workflows/ci.yml` |
| APP-03 — Big Five questionnaire | IPIP-BFM-50 (Goldberg 1992 markers), Hanif Akhtar Indonesian translation; internal versioned deterministic scorer implemented and item-key integrity tests added; no percentiles/norms | `public/items.json`, `lib/personality.js`, `docs/PERSONALITY_MEASUREMENT_ENGINE.md` |
| APP-04 — Birth chart backend | BaZi and Zi Wei adapters return structured chart features, conventions, versions and cycle metadata | `lib/engines.js`, `docs/ENGINE_SELECTION_AND_CONVENTIONS.md` |
| APP-05 — Consent/security/database | Separate consent, AES-256-GCM payload encryption, deletion token, 30-day expiry, dedicated Neon schema | `lib/security.js`, `lib/db.js`, `db/migrations/0001_initial.sql` |
| APP-06 — Automated QA | GitHub Actions run #60 passed 20/20 tests, 0 failures, 0 skipped; reproducible `npm ci`, Neon-check syntax, `.env` guard, scoring integrity, server smoke and chart-engine tests all pass | `tests/`, `package-lock.json`, GitHub Actions |
| APP-07 — Adult volunteer beta | Not started | Requires QA and product-owner readiness approval |
| APP-08 — Release candidate | Not started; no Vercel deployment | Deployment deliberately deferred |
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

- Do not deploy to Vercel yet.
- Do not invite real volunteers yet.
- Do not treat beta submissions as formal research observations.
- Use synthetic test profiles for development and automated CI.
- CI uses the committed npm lockfile and `npm ci`; dependency changes must update `package-lock.json` in the same commit.
- A passing CI suite does not replace browser usability, accessibility, security review, privacy review, or product acceptance.


## 17. Cost guardrail

The app is designed for a zero-paid-cost MVP using open-source packages, Neon Free, and Vercel Hobby. Free tiers are quota-limited and must be rechecked before deployment. See [COST_MODEL.md](COST_MODEL.md). The project must pause or reduce beta traffic if free quotas are exhausted; no automatic upgrade or paid API is allowed.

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

**Deployment remains deferred.** No Vercel deployment or real-participant recruitment is authorized by this UX implementation.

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

## 19. Vercel runtime and data-region alignment — 27 December 2026
### Verification update

- GitHub Actions [run **#71**](https://github.com/koenbroto25/bazi/actions/runs/52011581606) passed **31 tests, 0 failures, 0 skipped** after the privacy-page smoke-test assertion was aligned with the revised copy.
- The Vercel account currently exposes one Hobby team. No project linked to koenbroto25/bazi and no deployment exists yet.
- The repository is prepared for Node.js 22.x and Singapore Functions region, but the Vercel project and environment variables have deliberately not been created because local/browser acceptance and the owner’s final deployment approval remain open.
- The actual Neon main schema and table were verified read-only; current participant-row count remains zero. Running npm run db:verify through the local application runtime with the private DATABASE_URL is still outstanding.


- Node runtime is pinned to Node.js 22.x in package metadata and lockfile, matching the current GitHub Actions Node 22 test environment.
- Vercel Function region is pinned to Singapore (sin1) to align application compute with the dedicated Neon aws-ap-southeast-1 project.
- The daily cleanup schedule remains once per day (0 17 * * * UTC), within Hobby Cron frequency limits; its actual invocation may occur within the scheduled UTC hour.
- Privacy page markup and styles now use the new participant design system and clearly state that automated cleanup is not active before deployment.
- A Vercel project has not yet been created or connected to Git. No deployment was triggered.

