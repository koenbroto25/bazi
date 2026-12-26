# Engine Selection and Calculation Conventions

**Version:** 0.1  
**Date:** 27 December 2026  
**Status:** Initial implementation decision; validation through application QA remains pending.

## Selected open-source components

| Component | Pinned package | License | Intended role |
|---|---|---|---|
| BaZi | `@openfate/bazi-engine@2.2.0` | MIT (engine code) | Four Pillars, Day Master, Ten Gods, hidden stems, branch interactions and Da Yun metadata |
| Zi Wei Dou Shu | `iztro@2.7.1` | MIT | Twelve-palace natal chart, stars, brightness, birth-year transformations and palace structure |
| Database driver | `@neondatabase/serverless@1.2.2` | MIT | Neon PostgreSQL access from Node/Vercel Functions |

The selected BaZi dependency is the calculation package only. Its separate sample corpus/reading dataset is not imported into this application. The upstream repository marks engine code MIT and the optional corpus separately as CC BY 4.0; the corpus is unnecessary for chart calculation.

Zi Wei uses the local `iztro` package, not its hosted AI/API products. No API key, paid AI model or external interpretation service is needed.

Upstream sources:
- https://github.com/openfate-ai/bazi-engine
- https://github.com/SylarLong/iztro
- https://github.com/neondatabase/serverless

## Versioned calculation profiles

Each chart run records the following profile identifiers and package versions.

### BaZi profile: `BAZI_CIVIL_ZI23_V1`

- Input calendar: Gregorian date.
- Input time: participant-entered local civil clock.
- Time zone: one of `Asia/Jakarta`, `Asia/Makassar`, or `Asia/Jayapura`.
- True Solar Time correction: disabled in MVP; no longitude/geocoder is used.
- Year/month boundaries: engine's solar-term based BaZi calculation.
- Day boundary: `ZI_HOUR_23` (late Zi hour rolls to the next day).
- Da Yun timing: `DAYUN_SECOND_V2`.
- Gender parameter: used only where the engine requires it for cycle direction; it is not part of Big Five scoring.

### Zi Wei profile: `ZIWEI_IZTRO_DEFAULT_CIVIL_FORWARD_V1`

- Input calendar: Gregorian date.
- Time input: same participant-entered local civil clock, mapped to Iztro timeIndex.
- Year division: `normal` (lunar New Year convention).
- Horoscope division: `normal`.
- Age division: `normal`.
- Late Zi day division: `forward`.
- Algorithm: `default`.
- Solar-time correction: not performed by Iztro in this configuration.
- Gender parameter: required by the selected library for its full star/decade calculations; it is collected only with explicit chart consent and is not used for the personality score.

The BaZi solar-term year boundary and Zi Wei lunar-year convention are intentionally not described as identical. They belong to the selected systems' calculation profiles and are preserved independently.

## Birth-hour mapping for Iztro

Iztro's documented `timeIndex` values are:
- 0: early Zi (00:00–01:00)
- 1–11: Chou through Hai (two-hour intervals)
- 12: late Zi (23:00–00:00)

The adapter maps the entered local civil time to these values. A timestamp within five minutes of a two-hour boundary is flagged as boundary-sensitive. The system never moves the birth time to obtain a preferred reading.

## Structured comparison features

The application stores chart facts, not free-form predictions.

### Big Five
- Extraversion
- Agreeableness
- Conscientiousness
- Emotional Stability
- Intellect

### BaZi
- Four pillars and their stems/branches.
- Day Master element and polarity.
- Visible stem Ten Gods.
- Hidden stems and their Ten Gods.
- Separate counts of visible and hidden Five-Element occurrences (no arbitrary weights).
- Raw branch-interaction types and pillar positions.
- Da Yun cycles, stems/branches, years, ages, Ten Gods, direction, start date, and engine timing receipt.

### Zi Wei Dou Shu
- Ming Gong and Shen Gong branches.
- Soul and Body stars.
- Five-Element Bureau.
- Twelve palaces, stems/branches, major/minor/adjective stars.
- Star brightness and birth-year transformations where provided by the engine.
- Decadal metadata retained separately from natal personality features.

No chart-to-trait mapping or compatibility percentage is generated in the MVP. The structured features are prepared for later, separately approved evaluation.

## Known limitations

1. Civil time is used in MVP. True Solar Time and longitude correction are deferred.
2. Birth time close to a shichen boundary is explicitly flagged, not auto-corrected.
3. The Iztro and BaZi conventions differ where their traditions define different calendar boundaries; both profiles remain visible.
4. Engine package tests and our own synthetic fixtures must pass before beta.
5. Open-source engine agreement verifies software consistency, not scientific predictive validity.
6. No LLM writes or scores the charts.

## Required QA before volunteer beta

- A test fixture with a known synthetic birth input for each supported time zone.
- Tests for all 13 Zi Wei timeIndex intervals and late Zi rollover.
- Tests at Li Chun and solar-term boundaries for BaZi.
- Tests for missing/invalid time zone and malformed dates.
- Deterministic repeated calculation for the same input/profile.
- Engine outputs serialized with package/profile provenance.


## Current implementation note

The application adapter now records a versioned `CHART_FEATURES_V1` schema. BaZi Da Yun cycles and timing provenance are retained. Zi Wei natal palace data retains each palace's natal Da Xian range and age metadata. These are raw traditional-system features, not claims about a participant's actual personality or future. No cross-system match percentage is calculated.
