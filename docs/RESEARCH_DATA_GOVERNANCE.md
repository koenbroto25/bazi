# Research Data Governance and Ethics Readiness Plan

**Document ID:** BZI-GOV-001  
**Version:** 0.1 — governance planning draft  
**Date:** 27 December 2026  
**Governing protocol:** [BZI-RP-001](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)  
**Status:** Not an ethics approval, legal opinion, DPIA approval, or authorization to recruit. Requires review by an eligible adult PI, institution/ethics body, privacy/legal adviser, and security lead.

## 1. Purpose

This document defines the minimum governance controls required before the application can handle formal research data. The current beta storage implementation is not a formal research data warehouse and must not be treated as one.

The protocol involves combining self-reported psychological item responses with birth date/time/place-derived chart features. Even without names or email addresses, precise birth information and uncommon chart configurations may increase re-identification risk. Pseudonymous data is not automatically anonymous data.

## 2. Non-negotiable study gates

No formal study recruitment or research-data collection may begin until all relevant gates have written evidence:

1. An eligible adult Principal Investigator and responsible institution/organization are appointed.
2. Psychometrician/instrument reviewer, BaZi reviewer, Zi Wei reviewer, statistician, and privacy/security responsibilities are assigned.
3. The protocol, instrument version, feature dictionaries, conventions, statistical analysis plan, and sample-size/power analysis are reviewed and locked.
4. Participant information and consent forms are finalized and reviewed.
5. The required institutional/committee ethics review, approval, or determination is obtained.
6. A privacy impact assessment / DPIA decision and data-management plan are documented where required.
7. Retention, withdrawal/deletion, access, backup, incident response, and publication/export procedures are approved.
8. A separate written release decision authorizes the relevant pilot or confirmatory phase.

A product beta is not automatically research. Usability participants must not be silently converted into formal research participants or have their data pooled into a confirmatory dataset without a valid approved basis and consent.

## 3. Participant eligibility and responsibility

- The initial research protocol is for adults aged 18 years or older.
- No one under 18 may be recruited into the initial study.
- Research activities require the oversight of an eligible adult PI and the responsible institution/ethics body.
- If the software developer or project initiator is a student or minor, that person must not independently assume PI, institutional ethics authority, or unsupervised responsibility for research participant data. The adult PI/institution must own those duties.
- Participation must be voluntary. A refusal or withdrawal must not create a penalty.
- The platform must not pressure participants to consent to birth-chart processing; the scope and consequences of each consent choice must be clear.

## 4. Data-domain separation

The approved architecture should separate these logical domains:

| Domain | Contents | Access principle |
|---|---|---|
| Consent/eligibility | Consent version, scope, timestamp, withdrawal and eligibility state | Governance/authorized operations |
| Identity/contact linkage, if needed | Minimal contact details and mapping to coded ID | Separate restricted store; not needed by default |
| Birth-source vault | Exact birth date/time, source/range, timezone, birthplace if approved | Chart-processing service and specifically authorized steward |
| Psychometric response store | Item-level answers and instrument version | Psychometric role under approved purpose |
| Chart feature store | Raw/normalized chart facts and feature versions | Chart team under blinded workflow |
| Coded analysis dataset | Outcomes, predictors, approved covariates, quality flags, random code | Statistician/authorized analyst |
| Analysis artifacts | Dataset hash, analysis code commit, model results, deviations | Statistician/auditor |
| Operational audit | Actor, action, timestamp, object, purpose, outcome; no secrets/raw personal values | Security/privacy audit roles |

The current MVP stores all submission outputs in one encrypted payload in a single beta table. That is adequate for the current small beta retention design, but it does not implement these separate domains, role-scoped access, blinded analysis, dataset export, or researcher audit controls.

No migration or production schema change is authorized by this document. The formal research data model must be designed and reviewed before any schema is changed.

## 5. Role and access model

Proposed role separation:

| Role | Permitted responsibility | Must not have by default |
|---|---|---|
| Principal Investigator | Overall protocol, ethics, study oversight, approval decisions | Unlogged bulk access to raw birth/response data |
| Participant operations | Eligibility flow, consent support, withdrawals, support | Chart interpretation access or statistical outcome access |
| Psychometrics reviewer | Instrument, scoring key, reliability/factor analysis | Raw birth details unless strictly justified |
| Chart calculation team | Engine, convention, feature calculation without outcome access | Big Five outcome access during feature construction |
| Statistician / analyst | Coded dataset and approved analysis plan | Identity linkage or unnecessary exact birth details |
| Privacy/security lead | Access review, retention, incidents, DPIA and data handling oversight | Unnecessary outcome interpretation |
| Independent auditor | Review access records, versions, deviations, reproducibility | Unrestricted ability to change source data |
| Software engineer | Synthetic development, infrastructure, fixes under change control | Routine access to real participant records |

Least privilege, separation of duties, individual accounts, MFA where supported, and periodic access reviews should be required. All privileged reads, exports, deletions, and access changes must be auditable.

## 6. Consent and purpose limitation

Separate at least:

- consent to complete the personality instrument;
- consent to process birth information for chart computation;
- consent to formal research use and linkage of the relevant data domains;
- any optional future contact/test-retest permission, if needed.

The existing beta consent version does not substitute for formal research consent. Research consent must state the study purpose, data categories, linkage, roles, risks, retention, withdrawal/deletion limits, publication, controlled sharing, and contact/complaints route in language reviewed by the institution.

Do not show chart interpretations before the Big Five questionnaire is completed in the confirmatory collection path; this reduces the risk of priming the self-report outcome. The protocol's primary analysis uses structured chart features, not free-text narratives.

## 7. Pseudonymization, encryption, and secrets

Minimum technical controls:

- random participant/case keys not derived from names, birth dates, or contact data;
- encryption in transit and at rest;
- field/domain separation where required by the data model;
- keys and database credentials stored only in protected backend environment settings or secure secret management;
- key rotation, access logging, recovery and incident procedures;
- no raw responses, birth date/time/place, deletion token, or secrets in application logs;
- no participant data or secrets sent to external LLM services;
- no sensitive database credential or encryption secret in the GitHub repository, Pages bundle, or browser JavaScript.

The current application uses AES-256-GCM application-level encryption, a deletion-token digest, and a 30-day beta expiry timestamp. These controls are useful foundations but do not replace role-based access, key-management procedures, auditability, separate research data domains, and a reviewed retention policy.

## 8. Withdrawal, deletion, retention, and derived data

Before research collection, approve a retention and withdrawal schedule that covers:

- raw item answers;
- exact birth information;
- calculated chart outputs;
- derived research features;
- coded analysis datasets;
- backups and disaster-recovery copies;
- analysis artifacts and aggregate reports;
- consent and audit records that may need to be retained for governance.

The deletion workflow must define which linked records are removed, which derived rows are rebuilt or excluded, how dataset locks are handled, and how backup expiration works. A deletion token alone does not define the full research withdrawal process.

The current 30-day beta retention policy and token deletion endpoint apply to the MVP beta design only. Do not carry the same retention period into a formal study without institutional/privacy review and consent disclosure.

## 9. Research dataset release controls

A research extract may only be created when an approved study phase is active.

Before export:

1. confirm PI and institutional authorization;
2. verify the participant consent scope;
3. apply pre-specified eligibility and quality rules;
4. remove direct identifiers and unnecessary exact birth data;
5. generate random research-case IDs;
6. preserve only approved chart features/covariates required for analysis;
7. run disclosure/re-identification risk review;
8. create a dataset version, cryptographic hash, and data dictionary;
9. record who approved and who received the export;
10. keep the analysis code, model version, and dataset manifest linked.

Do not publish row-level birth data, individual personality results, raw chart outputs, or small-cell tables without a separate disclosure review. Aggregate results can still reveal individuals when cells are sparse or combinations are unique.

## 10. Hosting and system boundary

GitHub Pages is static hosting. It can publish HTML/CSS/JavaScript but cannot execute the repository's Node API handlers, protect Neon credentials, encrypt submissions with server-held keys, or run deletion/retention jobs.

A Pages-only public demo may use synthetic data and must clearly state that it does not collect or store participant data. A full research platform requires a separately selected and reviewed backend, secret store, and database arrangement. Never place database or encryption credentials in browser code to work around this limitation.

No hosting/provider migration or deployment is authorized by this document.

## 11. Indonesian privacy and institutional review

The governing protocol identifies Indonesia's Personal Data Protection Law (UU No. 27 Tahun 2022) as a relevant legal framework, including consent, rights, processing security, and high-risk processing considerations. The proposed linkage of psychological scores and birth information requires a formal privacy/legal assessment rather than an informal engineering assumption.

This document is not legal advice and does not establish compliance. The institution and qualified privacy/legal adviser must verify the applicable legal basis, controller/processor roles, cross-border processing, retention, data-subject rights, breach procedures, and whether a DPIA is required for the final design.

## 12. Incident management

The operations plan must define:

- how suspected unauthorized access or disclosure is detected;
- who is notified and within what institutional/legal timeline;
- how access is contained and credentials/keys are rotated;
- how affected data and backups are scoped;
- how the PI, institution, privacy lead, and affected participants are informed where required;
- how evidence and corrective actions are recorded.

Do not place sensitive details in public GitHub issues or CI logs.

## 13. Governance acceptance checklist

- [ ] Adult PI and institution/organization appointed.
- [ ] Qualified psychometric, traditional-systems, statistical, and privacy/security reviewers assigned.
- [ ] Protocol and all amendments reviewed.
- [ ] Instrument and chart-feature versions approved.
- [ ] Ethics approval/determination documented.
- [ ] Research consent approved.
- [ ] DPIA/privacy assessment completed or documented as not required by the responsible reviewer.
- [ ] Data model and access-control matrix approved.
- [ ] Retention, withdrawal/deletion, and backup policy approved.
- [ ] Incident response and access audit tested.
- [ ] Coded dataset builder and disclosure review tested with synthetic data.
- [ ] Separate written authorization for pilot/confirmatory collection.

## 14. References

- [BZI-RP-001, Sections 16–18](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)
- [Database data model](DATABASE_DATA_MODEL.md)
- [Research data dictionary](RESEARCH_DATA_DICTIONARY.md)
- Indonesia Law No. 27 of 2022 is referenced in the protocol; obtain current official text and institutional legal review before implementation.
