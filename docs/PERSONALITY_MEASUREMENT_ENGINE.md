# Modern Personality Measurement Engine

**Project:** BaZi Intelligence  
**Document ID:** BZI-PSY-ENGINE-001  
**Version:** 1.0  
**Date:** 27 December 2026  
**Implementation status:** Implemented in `main`; pending additional local/browser and independent psychometric review.

## 1. Direct answer: what engine is used?

The modern personality layer uses the **50-item IPIP representation of Goldberg's (1992) lexical markers for the Big-Five factor structure**, commonly abbreviated in this project as **IPIP-BFM-50**.

The questionnaire items and scoring are public-domain material from the International Personality Item Pool (IPIP). The Bahasa Indonesia item wording in this repository follows the version attributed to **Hanif Akhtar** on the official IPIP translation page.

There is **no separate third-party psychometric npm package** in the current implementation. We wrote a small, deterministic scoring engine in `lib/personality.js`. This is deliberate: the IPIP-BFM-50 scoring operation is transparent reverse-keying and summation, so a small tested implementation is easier to audit than an opaque dependency.

| Layer | Current implementation |
|---|---|
| Personality construct model | Big Five / Five-Factor lexical markers |
| Instrument | 50-item IPIP representation of Goldberg (1992) markers |
| Indonesian item set | Hanif Akhtar translation as listed on IPIP |
| Item source/config | `public/items.json` |
| Scoring implementation | `lib/personality.js` |
| API input validation | `lib/validation.js` |
| Scoring tests | `tests/personality.test.js`, `tests/http-handlers.test.js` |
| Instrument version | `IPIP-BFM-50-ID-v1` |
| Scoring version | `IPIP-BFM-50-SUM-1` |
| Internal engine version | `BZI-IPIP-BFM50-SUM-1` |

Official sources:
- Item wording, scoring directions, Indonesian translation method and source-reported reliabilities: https://ipip.ori.org/IndonesianBFM.htm
- IPIP public-domain statement: https://ipip.ori.org/
- IPIP guidance on naming/citing a specific scale: https://www.ipip.ori.org/newCitation.htm
- Goldberg (1992), “The development of markers for the Big-Five factor structure,” *Psychological Assessment*, 4, 26–42.

## 2. What exactly is measured?

Five ten-item dimensions are returned:

1. **Extraversion** — social energy, talking and comfort around people.
2. **Agreeableness** — concern for others, sympathy and interpersonal consideration.
3. **Conscientiousness** — preparation, order and follow-through.
4. **Emotional Stability** — calmness and lower tendency to report distress; it is scored in the stability direction, not the reverse Neuroticism direction.
5. **Intellect / Imagination** — ideas, vocabulary, reflection and imagination. This is the fifth lexical marker label used by this instrument and should not be silently renamed as if it were a different instrument's Openness scale.

Every dimension has ten items. The positive/negative scoring direction is kept per item in `public/items.json`.

## 3. Scoring algorithm

For a positively keyed item:

`scored = response`

For a reverse-keyed item on the 1–5 response scale:

`scored = 6 - response`

Each trait score is the sum of its ten keyed responses:

- Raw score range: **10–50**.
- Mean score range: **1.00–5.00**.
- All 50 questions are required in this beta.
- The backend accepts integer JSON numbers 1–5 only; strings, booleans, missing items, and unexpected item IDs are rejected.
- Each dimension must contain exactly ten items.

No age/gender/occupation correction or norm lookup is applied. The result is an unstandardized self-report score, not a percentile, z-score, clinical category, or diagnosis.

The response labels currently used by the application are “Sangat tidak sesuai”, “Tidak sesuai”, “Netral”, “Sesuai”, and “Sangat sesuai”. These are the beta application's response anchors. Their measurement equivalence to other response-anchor wordings has not yet been established.

## 4. Source-reported translation evidence

The official IPIP page for Hanif Akhtar's Bahasa translation describes independent forward translations by two translators with psychology education, synthesis, back-translation, expert review, a small comprehension check (n=5), and a larger reliability sample (n=502).

That page reports the following Cronbach alpha values:

| Dimension | Alpha reported on the source page |
|---|---:|
| Extraversion | 0.839 |
| Agreeableness | 0.762 |
| Conscientiousness | 0.811 |
| Emotional Stability | 0.862 |
| Intellect | 0.768 |

These are **source-reported historical values**, not results reproduced by this application and not a substitute for a fresh validation study in the intended participant population. They must not be advertised as this app's own reliability coefficients.

## 5. Implementation status in the application roadmap

This layer is already implemented and has been included under **APP-03 — Big Five questionnaire** in `docs/APP_ROADMAP.md`.

Current production code paths are:

- Frontend items: `public/items.json`.
- Trait metadata and deterministic scorer: `lib/personality.js`.
- Strict participant input and consent checks: `lib/validation.js`.
- Endpoint integration and encrypted beta storage: `lib/http-handlers.js`.

It has automated coverage for:
- Five trait keys and ten items per trait.
- Reverse-keyed item scoring.
- Expected score output for all-minimum and all-midpoint synthetic responses.
- Missing/out-of-range values and endpoint validation.
- Psychology-only consent (no birth data) and optional chart consent as separate flows.

## 6. What remains before this can be treated as a research instrument in a study?

The current implementation is fit for technical and usability testing only. It does not establish new norms or validate predictive relationships with BaZi or Zi Wei Dou Shu.

Before formal research:
1. Obtain independent review by a psychometrician/qualified psychology researcher.
2. Review the item wording and the response anchors in the context of the target adult population.
3. Establish a pre-registered analysis plan for missingness, scoring, exclusions and measurement quality.
4. Collect a new, ethically approved sample that is appropriate for the intended research question.
5. Re-estimate internal consistency and evaluate factor structure/measurement invariance as appropriate.
6. Keep Big Five scores and metaphysical chart features as separate variables; do not train or tune a mapping on the same small beta sample and then call it validation.
7. Publish limitations and avoid individual diagnostic, hiring, educational, financial, or relationship decisions based on the output.

## 7. Explicit non-goals

- No clinical diagnosis or mental-health screening.
- No personality inference from birth data.
- No automatic mapping from Day Master, Ten Gods, Five Elements or Zi Wei palaces to Big Five scores.
- No AI model scoring the questionnaire.
- No percentile/rank without an appropriate normative reference.
- No claim that Big Five validates BaZi or that BaZi predicts Big Five.

**Decision:** Keep the internal deterministic IPIP-BFM-50 scorer as the MVP measurement layer. Do not add a generic “personality AI engine” or another paid service. Improve it by source traceability, strict scoring tests, and independent psychometric review.
