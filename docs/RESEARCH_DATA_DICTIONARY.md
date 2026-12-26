# Research Data Dictionary — BZI-RP-001

**Document ID:** BZI-DD-001  
**Version:** 0.1 — operational draft  
**Date:** 27 December 2026  
**Governing protocol:** [BZI-RP-001](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)  
**Status:** Proposed data contract. Requires PI, psychometric, statistical, and privacy review. Not a production schema or authorization to collect research data.

## 1. Purpose and data principles

This dictionary defines what the platform would need to collect and derive to support the protocol. It distinguishes:

- **Current:** presently accepted/stored by the application.
- **Required:** needed by the protocol but not yet implemented.
- **Derived:** computed from approved source fields.
- **Restricted:** sensitive or high re-identification risk; backend access only.
- **Pending decision:** definition or collection method must be approved before implementation.

Do not collect a field merely because it is available. Every field requires a protocol purpose, data minimization rationale, consent scope, access classification, retention rule, and missingness policy.

## 2. Participant and submission identifiers

| Field | Type / allowed form | Purpose | Current state | Sensitivity / rule |
|---|---|---|---|---|
| participant_id | Random UUID | Link records without using identity as analysis key | Current | Pseudonymous identifier; never encode birth date or contact information |
| submission_id | Random UUID if multiple waves/submissions are allowed | Distinguish repeat submissions or test-retest waves | Not present as separate entity | Define before test-retest or longitudinal expansion |
| created_at | UTC timestamp | Operational provenance | Current | Do not use as a predictor unless protocol explicitly specifies it |
| expires_at | UTC timestamp | Enforce beta retention | Current, 30-day beta policy | Research retention must be separately approved |
| dataset_id / dataset_version | Immutable string/version | Identify an approved analysis extract | Required | Not implemented |
| dataset_hash | Cryptographic hash of canonical export | Verify dataset immutability and reproducibility | Required | Store in controlled run manifest; hash is not anonymization |

## 3. Consent and eligibility

| Field | Type / allowed form | Purpose | Current state | Required behavior |
|---|---|---|---|---|
| adult_confirmed | Boolean | Participant self-attestation | Current | A checkbox is not a substitute for institution-approved eligibility procedure |
| personality_consent | Boolean | Permit questionnaire scoring and stated beta use | Current | Must be purpose-specific and revocable under the approved process |
| birth_chart_consent | Boolean | Permit birth-data processing by chart engines | Current | Separate from personality consent |
| research_consent | Boolean + timestamp/version | Permit the separately described research processing | Not implemented | Must not be inferred from beta consent |
| consent_version | Versioned identifier | Prove which text was shown | Current | Immutable record of version and timestamp required |
| consent_timestamp | UTC timestamp | Audit consent decision | Partially represented by submission creation time; not a distinct field | Implement separately if required by the approved consent process |
| withdrawal_status | State + timestamp + reason category | Record request to withdraw | Not implemented as research workflow | Define effects on source data, derived features, analysis datasets, and backups |
| eligibility_status | Eligible / ineligible / pending | Record approved eligibility logic | Partial; adult confirmation and chart-age validation | Use adult-only inclusion from protocol; no participant under 18 in initial study |

The application currently uses a required adult-confirmation checkbox. When chart consent is given, the backend also validates age from the birth date. For a Big-Five-only submission, the backend currently receives the adult checkbox but not a verified birth date. That is an implementation limitation, not proof of verified age.

## 4. Instrument and item-response fields

### 4.1 Instrument provenance

| Field | Type / allowed form | Purpose | Current state |
|---|---|---|---|
| instrument_id | Stable identifier, e.g. IPIP-BFM-50-ID | Name the specific measure | Current version string is IPIP-BFM-50-ID-v1 |
| instrument_version | Immutable version | Reproduce item wording and scoring | Current |
| item_source_url | URL + access date | Record exact source | Current source constant in scorer |
| translation_attribution | Citation/text | Credit Indonesian translation | Current |
| response_scale_version | Versioned five-anchor set | Record exact wording shown | Current in scorer/UI; measurement equivalence remains unverified |
| scoring_key_version | Versioned key | Reproduce item direction | Current; item reverse flags in items.json |
| scorer_version | Code version identifier | Reproduce scoring | Current: BZI-IPIP-BFM50-SUM-1 |

### 4.2 Item responses

| Field | Type / allowed form | Purpose | Current state | Rule |
|---|---|---|---|---|
| item_id | Integer 1–50 | Identify instrument item | Current | Must be unique within submission |
| response_value | Integer 1–5 | Raw self-report response | Current | No coercion from strings/booleans; no silent imputation |
| answered_at | Timestamp, optional | Item-level timing and data-quality research | Not stored | Add only if justified and consented |
| item_missing_reason | Controlled code | Distinguish skipped, technical omission, or not shown | Not stored in current flow; all 50 required | If missing items are later allowed, preregister handling first |

Current beta validation requires exactly 50 integer answers, each from 1 to 5. The primary study protocol describes the same instrument but leaves a minimum-item/missing-score rule to be specified. Do not relax the current requirement or introduce imputation without an approved rule.

## 5. Big Five outcome fields

| Field | Type / allowed form | Purpose | Current state | Notes |
|---|---|---|---|---|
| trait_key | One of extraversion, agreeableness, conscientiousness, emotionalStability, intellect | Identify outcome | Current |
| raw_score | Integer 10–50 | Continuous outcome | Current | No percentile/norm applied |
| mean_score | Numeric 1.00–5.00 | Mean of ten keyed items | Current | Derived as raw sum / 10 |
| answered_items | Integer 10 | Data completeness | Current |
| score_min / score_max | 10 / 50 | Range metadata | Current |
| reverse_key_count | Integer by trait | Scoring audit | Derivable from item source | Store with versioned instrument manifest, not necessarily each participant row |
| reliability_omega | Numeric estimate + CI | RQ6 psychometric evidence | Not implemented | Computed at sample/group level, not individual participant |
| reliability_alpha | Numeric estimate + CI | RQ6 historical/comparative metric | Not implemented | Report with limitations, not as sole reliability criterion |
| factor_loading / latent structure | Model output | RQ6 structural evidence | Not implemented | Sample-level analysis with model specification and fit diagnostics |

The five continuous outcome dimensions remain separate. Do not create a single total personality score. "Intellect/Imagination" follows the selected IPIP-BFM-50 lexical-marker label and must not be silently renamed as a different scale.

## 6. Demographic and context variables

The protocol identifies these candidate covariates. Final definitions, response choices, collection purpose, and coding must be approved before they enter M1 or M5.

| Variable | Proposed definition / coding | Protocol purpose | Current application state | Decision |
|---|---|---|---|---|
| age_at_assessment | Completed years at assessment date, derived from a permitted date/year field | M1; subgroup/sensitivity | Not collected for Big-Five-only path | Decide whether exact birth date or year/age category is sufficient |
| gender_self_report | Participant-selected self-description with "prefer not to answer" and other appropriate choices | M1 / measurement invariance feasibility | Not collected | Psychometric/statistical and ethics review of categories and group sizes |
| education_level | Predeclared broad categories | M1 | Not collected | Avoid collecting institution/name |
| current_region | Broad Indonesian province/island or approved macro-region | M1/context | Not collected | Do not request home address |
| birth_city_or_regency | Birth city/regency at minimum granularity needed for chart/timezone/context | Birth context and RQ5 | Not collected | Need purpose and data minimization review |
| birth_country | Country code/name | Chart context | Not collected | Define when relevant |
| birth_timezone | IANA timezone identifier | Chart computation | Current: Asia/Jakarta, Asia/Makassar, Asia/Jayapura only | Historical timezone correctness is not yet established |
| birth_year_month | Derived year and month/calendar indicators | M1/M5 | Date exists only with chart consent | Derive in protected backend; do not expose full birth date in analysis export |
| bazi_exposure | Predefined ordinal/frequency categories | Control for prior familiarity/priming | Not collected | Define reference period and examples |
| ziwei_exposure | Predefined ordinal/frequency categories | Control for prior familiarity/priming | Not collected | Define independently of BaZi exposure |
| astrology_exposure | Predefined ordinal/frequency categories | Broader familiarity covariate | Not collected | Define scope; do not assume equivalent systems |
| prior_personality_test_exposure | Predefined ordinal/frequency categories | Response context | Not collected | Define before implementation |

A minimal-data decision must be documented for each covariate. Avoid name, phone, full street address, national ID, parents' names, health data, and unrelated sensitive attributes.

## 7. Birth data and uncertainty fields

| Field | Type / allowed form | Purpose | Current state | Required refinement |
|---|---|---|---|---|
| birth_date | YYYY-MM-DD | Chart calculation | Current, chart consent only | Restricted; avoid placing raw date in research export |
| birth_time | HH:MM local civil time | Chart calculation | Current, chart consent only | Restricted; exactness and possible range required |
| birth_timezone | Approved IANA zone | Interpret civil time | Current with three allowed values | Validate historical rules against the birth date |
| birth_place | City/regency and country; coordinates only if necessary | Timezone/location and context | Missing | Protocol requirement not satisfied |
| birth_time_source | A–E categories in protocol | Source reliability | Current labels are exact_record, family_memory, approximate | Existing values do not map one-to-one to A–E; replace only after approval |
| birth_time_earliest | HH:MM or timestamp/range boundary | Record known lower bound of uncertain time | Missing | Needed for interval-based ambiguity analysis |
| birth_time_latest | HH:MM or timestamp/range boundary | Record known upper bound of uncertain time | Missing | Needed for interval-based ambiguity analysis |
| time_uncertainty_minutes | Non-negative integer or unknown | Quantify time uncertainty | Missing | Must not be inferred from a confidence label |
| shichen_boundary_distance | Numeric minutes to nearest boundary | Flag boundary sensitivity | Current: computed distance and five-minute boolean | Existing flag is a warning, not a full uncertainty model |
| birth_time_quality_group | A–E/approved category or derived quality group | RQ5 | Partial | Need predeclared primary/sensitivity grouping |
| engine_gender_parameter | Current enum male/female | Engine input where package requires it | Current | Do not treat automatically as participant gender identity or an approved demographic variable |

The engine parameter called gender is not a substitute for a self-reported gender variable. The current two-value engine requirement must be independently reviewed and disclosed; do not collapse this field into the participant demographic field.

## 8. Chart-run provenance and status

| Field | Type / allowed form | Purpose | Current state |
|---|---|---|---|
| chart_feature_schema_version | Version string | Reproduce feature extraction | Current: CHART_FEATURES_V1 |
| bazi_engine_version | Exact package/version and commit where available | Reproduce BaZi | Current: @openfate/bazi-engine@2.2.0 |
| ziwei_engine_version | Exact package/version and commit where available | Reproduce Zi Wei | Current: iztro@2.7.1 |
| bazi_convention_profile | Versioned profile | Record BaZi rules | Current: BAZI_CIVIL_ZI23_V1 |
| ziwei_convention_profile | Versioned profile | Record Zi Wei rules | Current: ZIWEI_IZTRO_DEFAULT_CIVIL_FORWARD_V1 |
| bazi_status | calculated / failed / not_requested | Independent engine status | Current |
| ziwei_status | calculated / failed / not_requested | Independent engine status | Current |
| chart_status | calculated / failed / not_requested | Aggregate convenience status | Current; calculated only when both engines calculate |
| calculation_timestamp | UTC timestamp | Processing lineage | Not explicitly included in chart subobject |
| warning_codes | Controlled codes | Record ambiguity, unsupported input, or engine warning | Partial: time-boundary metadata only |

## 9. Research dataset fields and analysis metadata

These fields belong to a later, controlled research pipeline; they are not part of the current public participant response.

| Field | Purpose | State / control |
|---|---|---|
| research_case_id | Random coded case identifier | Required; separate from operational participant key where feasible |
| eligibility_decision | Include/exclude/pending plus predeclared reason code | Required; role-restricted |
| quality_flags | Predefined completeness, duplicate, time ambiguity, engine status flags | Required |
| feature_registry_version | Freeze the list and definitions of candidate predictors | Required |
| analysis_dataset_version | Immutable version of the input table | Required |
| dataset_hash | Verify exact locked extract | Required |
| split_assignment | Train/validation/holdout or resampling fold | Required; never manually alter to improve results |
| analysis_plan_version | Exact approved statistical plan | Required |
| analysis_code_commit | Git commit of analysis software | Required |
| environment_lock | Runtime and dependency manifest/hash | Required |
| analysis_run_id | Unique reproducible execution | Required |
| deviation_record_id | Link to any approved deviation | Required |

## 10. Missingness and unknown-value conventions

Do not overload numeric zero to mean missing. Proposed controlled values:

- observed: valid value recorded.
- not_collected: not requested in the applicable version.
- not_disclosed: participant chose not to answer.
- unknown: participant does not know.
- uncertain_range: value is only known within an interval.
- not_applicable: field is not relevant to the participant or analysis.
- engine_unavailable: engine could not produce the feature.
- not_derived: a derivation has not been run.

Use separate machine-readable missingness state and value fields where the database type requires it. For the chart birth-time input, never replace unknown with noon, a midpoint, or a guessed time.

## 11. Current gap summary

The current application can accept 50 item answers, calculate five Big Five raw scores, accept a birth date/time/timezone/engine-gender/time-confidence bundle with chart consent, calculate both chart engines, and store a versioned encrypted payload.

It does **not** yet capture the full protocol demographics/context fields, birthplace, category A–E source, uncertainty interval, distinct research consent, or a versioned research dataset. It has no researcher-facing coded export. These are requirements for later approved work, not permission to collect them immediately.

## 12. References

- [BZI-RP-001, Sections 9–10 and 17](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)
- [Personality measurement engine](PERSONALITY_MEASUREMENT_ENGINE.md)
- [Database data model](DATABASE_DATA_MODEL.md)
- [IPIP Indonesian translation and scoring key](https://ipip.ori.org/IndonesianBFM.htm)
