# Chart Convention and Conformance QA Plan

**Document ID:** BZI-CCQA-001  
**Version:** 0.1 — engineering verification plan  
**Date:** 27 December 2026  
**Governing protocol:** [BZI-RP-001](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)  
**Status:** Draft. Current implementation profiles are recorded, not yet independently approved as the final research convention.

## 1. Purpose

This plan defines how the BaZi and Zi Wei Dou Shu engines must be checked before the chart features can be frozen for a research dataset. It treats deterministic calculation, convention agreement, and empirical validity as separate questions.

- A deterministic output means the same input/profile reproduces the same output.
- A conformance result means the implementation follows the selected and documented convention/source for the tested cases.
- Neither result proves that the traditional system predicts Big Five scores.

## 2. Current implemented profiles

### 2.1 BaZi

| Setting | Current implementation |
|---|---|
| Package | @openfate/bazi-engine@2.2.0 |
| Profile ID | BAZI_CIVIL_ZI23_V1 |
| Input calendar | Gregorian date |
| Input time | Participant-entered local civil clock |
| Timezone | Asia/Jakarta, Asia/Makassar, or Asia/Jayapura |
| True Solar Time | Disabled |
| Day boundary | ZI_HOUR_23 |
| Da Yun timing | DAYUN_SECOND_V2 |
| Year/month boundary | Engine solar-term calculation |

The implementation passes year, month, day, hour, minute, gender parameter, and timezone ID to the package. The selected code path disables true solar time. Location longitude is not collected.

### 2.2 Zi Wei Dou Shu

| Setting | Current implementation |
|---|---|
| Package | iztro@2.7.1 |
| Profile ID | ZIWEI_IZTRO_DEFAULT_CIVIL_FORWARD_V1 |
| Input date type | Solar/Gregorian |
| Time index | Derived from local civil HH:MM |
| Year division | normal |
| Horoscope division | normal |
| Age division | normal |
| Day division | forward |
| Leap handling | fixLeap true |
| Algorithm | default |
| Solar-time correction | Not applied in this adapter |

The adapter uses the library's default algorithm with these options. This is a versioned software profile, not a claim that all Zi Wei schools use the same rules.

## 3. Input validation and time mapping

Current validation permits three IANA timezones and requires HH:MM. It maps the entered hour to Iztro timeIndex as follows:

- 00:00–00:59 → early Zi index 0.
- 01:00–02:59 → index 1.
- Every subsequent two-hour interval maps to the corresponding index.
- 23:00–23:59 → late Zi index 12.

The code flags times within five minutes of its defined two-hour/shichen boundaries. This is only a boundary warning; it does not represent a complete birth-time uncertainty range.

### Required test cases

- Every hour from 00 through 23, with minute values at interval start, midpoint, and end.
- Exactly at each interval boundary and one minute before/after.
- 00:00, 00:59, 01:00, 02:59, 03:00, 22:59, 23:00, 23:59.
- All 13 Iztro timeIndex intervals, including early and late Zi.
- Five-minute warning behavior at exactly 5 minutes and 6 minutes from a boundary.
- Invalid formats, missing values, impossible minutes, and non-string inputs.
- Repeated calculations for identical date/time/timezone/profile.

## 4. Calendar and timezone conformance

The following must be tested with independently sourced reference cases and reviewed by appropriate specialists:

### BaZi cases

- Dates immediately before, on, and after Li Chun.
- Dates around each relevant solar-term year/month transition.
- Month-pillar transitions.
- Day boundary around 22:59, 23:00, 23:59, and 00:00 under the selected Zi-hour-23 convention.
- Leap days and month/year rollover.
- Historical timezone offsets for representative supported birth years and regions.
- Date/time inputs with each supported timezone.

### Zi Wei cases

- Lunar New Year / year-division boundary behavior under the configured normal option.
- Lunar leap-month handling under the selected fixLeap behavior.
- All timeIndex values, early/late Zi boundaries.
- Age/decadal boundaries under the selected age/horoscope options.
- Every one of the 12 palaces present exactly once with stable indices.
- Fourteen major-star placement and Four Transformations fixtures from an independently reviewed reference.

Do not assume BaZi solar-term year/month boundaries and Zi Wei's configured lunar-year behavior are identical. They are separate conventions and must be recorded separately.


### 4.1 Implemented reference fixture — 2024 Li Chun

The Hong Kong Observatory's 2024 almanac records Spring Commences (立春) on 4 February at 16:27 Hong Kong Time (UTC+08:00), corresponding to 15:27 in `Asia/Jakarta`.

CI #214 tested 4 February 2024 at 15:26 and 15:28 in `Asia/Jakarta`. The engine returned the expected pre-boundary year/month at 15:26 but still returned year `癸卯` at 15:28, rather than the comparator's post-boundary `甲辰`. The minute-level test therefore failed and is not accepted as proof of exact Li Chun conformance.

The current regression fixture was narrowed to clearly separated dates (3 February and 5 February 2024) to check the broad year/month transition without overstating minute precision. This date-level fixture does not close the exact boundary issue. A dedicated investigation must determine the engine's effective time basis, solar-term timestamp/rounding behavior, and timezone handling before any code or expected result is changed to claim minute-level agreement.

References:
- Hong Kong Observatory, 2024 Almanac, solar terms: https://www.hko.gov.hk/en/gts/astron2024/files/HKO_almanac_2024.pdf
- Hong Kong Observatory, 2024 calendar: https://www.hko.gov.hk/en/gts/astron2024/files/2024cal02.pdf
- Independent boundary comparison: https://wenbu.app/en/learn/bazi-solar-term-boundary/

### 4.2 Supported Indonesian timezone equivalence

The engine QA suite adds a same-instant comparison for 18 October 1991 01:30 UTC represented as 08:30 in Asia/Jakarta, 09:30 in Asia/Makassar, and 10:30 in Asia/Jayapura. The assertion compares BaZi year, month, and day pillars plus Day Master. It deliberately excludes the hour pillar because this profile derives it from local civil wall-clock time, so the hour pillar may differ between local representations; in this fixture 09:30 and 10:30 both fall within the same two-hour shichen interval. It also does not compare Zi Wei outputs because the current Zi Wei profile maps local civil wall-clock time to a timeIndex rather than normalizing to UTC.

This is a synthetic equivalence regression for the three currently supported Indonesian zones, not a historical-timezone golden fixture and not proof of Li Chun minute-level correctness.

### 4.3 Zi Wei structural consistency

The automated adapter suite checks all 13 timeIndex values for 12 unique palace indices and names, populated palace branch/stem metadata, the three star-group arrays, and consistency between palace star mutagen values and the extracted birth-transformation list. These are structural invariants only; they do not verify placements against an independent Zi Wei reference.

### 4.4 Zi Wei time-index end-to-end coverage

A CI regression test now sends synthetic inputs for all 13 mapped local time indices through the actual chart adapter and asserts a calculated Zi Wei result with 12 unique palace indices for each input. This verifies adapter integration and structural completeness; it does not replace lunar-calendar, leap-month, age/decadal, or star-placement reference fixtures.

## 5. Place, longitude, solar time, and historical clock issues

The current application collects birthplace city/country as participant-entered context and records an explicit IANA timezone selection. It does not geocode the location or collect longitude. It disables BaZi true solar time and does not apply Zi Wei solar-time correction.

Before either system adds place-based correction:

1. document the rule and lineage for correction;
2. define what location precision is necessary and proportionate;
3. select a trusted timezone/geographic source and record its version;
4. validate historical timezone/DST offsets by date, not just modern offsets;
5. test longitude and equation-of-time calculations against independent references;
6. record raw local civil time and transformed time separately;
7. retain both the primary civil-time profile and predeclared sensitivity profiles;
8. obtain privacy approval for collecting and retaining location information.

Do not silently infer city or longitude from current region or IP address.

## 6. Birth-time uncertainty and ambiguous charts

The research protocol defines source categories A–E and asks for source and uncertainty. The current application uses three labels (exact_record, family_memory, approximate) and only a boolean warning within five minutes of a boundary. They are not equivalent and must not be mapped without a decision.

Required future capability:

- capture source category A–E or an approved replacement definition;
- capture a known time range or uncertainty in minutes where participants can provide it;
- determine whether the range crosses any BaZi/Zi Wei relevant boundary;
- retain multiple plausible chart outputs or mark the affected features ambiguous;
- record which features do not depend on hour and may remain usable;
- preserve missing/unknown as unknown;
- never choose a time variant because it agrees better with Big Five.

## 7. Golden fixtures and independent reference standard

For each profile, create a fixture package containing:

- synthetic or otherwise ethically authorized birth input;
- reference civil date/time/timezone and all input normalization steps;
- independent source/reference calculation and reviewer identity/role;
- expected Four Pillars or Zi Wei placements and feature outputs;
- engine version, convention profile, and fixture version;
- tolerated differences, if any, with documented rationale;
- test assertion and review status.

Fixtures must be selected before viewing any Big Five outcome data. A fixture is not independent merely because it comes from another library that shares the same underlying algorithm or assumptions. Where two tools disagree, resolve the convention/source difference rather than voting for the most favorable output.

## 8. Differential testing and package upgrade policy

- Compare selected engine outputs to independent implementations/reference cases only when the conventions can be aligned.
- Record disagreements at the field level.
- Pin all engine versions.
- Any package upgrade must rerun the full fixture set and produce a version-difference report.
- Do not update a pinned engine silently during confirmatory data collection.
- If a version change alters features, create a new feature/convention version and assess whether protocol amendment or new data collection is needed.

## 9. Required test artifacts

| Artifact | Purpose | Status |
|---|---|---|
| BaZi normal-case fixtures | Base reproducibility | Partial; current engine test fixture exists |
| Zi Wei normal-case fixtures | 12-palace and primary metadata reproducibility | Partial; current engine test fixture exists |
| Iztro timeIndex full coverage | All 13 mappings and complete 12-palace output | Automated end-to-end adapter test added; CI #215 pending |
| Li Chun date-level fixtures | Broad BaZi year/month transition | Date-level regression added; minute-level boundary test failed in CI #214 and remains open |
| Solar-term month fixtures | BaZi month boundaries | Required |
| Zi Wei lunar-year/leap fixtures | Zi Wei calendar conventions | Required |
| Historical timezone fixtures | Civil-time correctness | Required |
| Birth-time range crossing boundary | Ambiguity handling | Not implemented |
| Alternative convention fixtures | RQ5 sensitivity | Not implemented |
| Independent reviewer sign-off | Conformance approval | Not obtained |

## 10. Release/analysis gates

A chart engine may be used in the confirmatory feature matrix only when:

- package and code version are pinned;
- convention profile is reviewed and frozen;
- golden fixtures pass;
- calendar/timezone/boundary behavior is documented;
- time-quality and missingness behavior are defined;
- feature dictionary fields are approved;
- independent review is recorded.

Even then, conformance only validates calculation against the chosen rule set. It does not establish the scientific validity of BaZi or Zi Wei personality claims.
