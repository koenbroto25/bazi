# Statistical Analysis Plan — BZI-RP-001

**Document ID:** BZI-SAP-001  
**Version:** 0.1 — method specification draft  
**Date:** 27 December 2026  
**Governing protocol:** [BZI-RP-001](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)  
**Status:** Planning draft only. Requires statistician and psychometrician review, SESOI/power decisions, protocol amendment as needed, and preregistration before confirmatory analysis.

## 1. Purpose and boundaries

This plan translates the protocol's RQ1–RQ6 and M0–M5 into an implementable statistical workflow. It does not provide results, set an unapproved SESOI, or authorize participant-data collection.

The analysis is cross-sectional. "Prediction" means out-of-sample estimation of a participant's concurrently measured Big Five score from pre-specified predictors. It does not mean prediction of future events, causation, diagnosis, or a person's destiny.

Primary outcomes are five separate continuous scores from IPIP-BFM-50:

1. Extraversion.
2. Agreeableness.
3. Conscientiousness.
4. Emotional Stability.
5. Intellect/Imagination.

Do not combine them into one composite outcome unless a separately justified and approved psychometric model supports it.

## 2. Estimands and research contrasts

### 2.1 Primary incremental-value questions

For each Big Five trait, estimate whether adding each chart feature block improves performance over the demographic/context baseline in data not used to fit/tune the model.

- **RQ1:** incremental value of BaZi block: M2 compared with M1.
- **RQ2:** incremental value of Zi Wei block: M3 compared with M1.
- **RQ3:** incremental value of the combined block: M4 compared with M2 and M3. Also assess whether M4 adds beyond M5 where the calendar-control question is relevant.

The protocol's H0/H1 framing requires an SESOI. Until the SESOI, candidate parameter count, and power design are approved, the platform may report exploratory diagnostics but must not issue a confirmatory accept/reject decision.

### 2.2 Secondary questions

- **RQ4:** feature-level effects and stability, after the feature registry and multiplicity family are frozen.
- **RQ5:** sensitivity to birth-time source/uncertainty, boundary cases, timezone handling, and predeclared alternative calculation conventions.
- **RQ6:** reliability and structural evidence for the instrument in this sample, with subgroup/invariance analysis only when justified by sample size and measurement theory.

## 3. Models M0–M5

All model definitions below are conceptual and require final covariate coding and predictor parameter counts to be locked.

| Model | Predictor block | Role |
|---|---|---|
| M0 | Intercept/mean only | Basic outcome baseline |
| M1 | Approved demographics and birth/context covariates | Main baseline for incremental-value tests |
| M2 | M1 + frozen BaZi feature block | RQ1 |
| M3 | M1 + frozen Zi Wei feature block | RQ2 |
| M4 | M1 + frozen BaZi + frozen Zi Wei blocks | RQ3 |
| M5 | M1 + predeclared simple calendar indicators (e.g. year/month/season as approved) | Check whether chart blocks exceed simpler calendar structure |

The M1 covariates must be chosen before outcome analysis. Candidate variables in the protocol include age, gender, education, broad current region, year/month of birth, and relevant context/exposure variables. The data dictionary identifies which are not yet collected.

M5 is not a generic dumping ground for every calendar variable. The exact indicators, degrees of freedom, and contrast against chart models must be approved in advance.

## 4. Outcomes, scores, and instrument quality

### 4.1 Primary outcomes

Use the five raw trait sums as continuous outcomes (10–50), retaining the instrument and scoring version. Mean score (1–5) may be shown descriptively because it is a linear rescaling of the raw sum; it is not an additional independent outcome.

The current scorer is deterministic and versioned. That does not establish reliability or factor structure in the future study sample.

### 4.2 RQ6 psychometric workflow

Subject to psychometrician review:

- report item response distributions, missingness, floor/ceiling patterns, and item-total diagnostics;
- estimate internal consistency using omega and/or alpha with uncertainty intervals and clear assumptions;
- evaluate the intended five-factor structure using an appropriate estimator for ordinal item responses;
- report factor loadings, factor correlations, model fit, and any justified alternative model;
- evaluate measurement invariance only for groups specified in advance and only when sample sizes/group sizes support it;
- document any response-anchor or item-wording change as a new instrument version requiring separate review.

The historical adaptation study's reported coefficients are context, not a substitute for these sample-specific checks.

## 5. Statistical methods

### 5.1 Descriptive and data-quality analysis

For all participants and each relevant analysis group, report:

- recruitment/eligibility/consent flow;
- number included in each model;
- missingness for every outcome, covariate, and feature;
- demographic/context distributions;
- chart-engine success and failure by system;
- birth-time source/uncertainty and boundary-flag distributions;
- version/profile distribution and any protocol deviations.

Do not conceal failed chart calculations or ambiguous birth times by silently dropping those records.

### 5.2 Association and feature-level analysis

For approved theory-led features, the exact coding and inferential model must be specified before confirmatory analysis. Continuous, binary, ordinal, and nominal features may require different model terms.

For broad feature discovery, label all results exploratory. Use a predeclared regularization/feature-selection strategy, nested cross-validation, and appropriate multiplicity correction. Do not interpret a selected feature as a classical rule merely because it correlates with a trait.

### 5.3 Prediction model families

Use regression or other justified models suited to continuous outcomes. Candidate methods may include ordinary least squares for simple low-dimensional blocks and regularized regression when the feature matrix is high-dimensional. Final model families and tuning ranges must be fixed in the approved plan.

- Keep all preprocessing, imputation, encoding, scaling, feature selection, and tuning inside the training portion/fold.
- Do not fit preprocessing on the full dataset before cross-validation.
- Do not use holdout outcomes to select features, models, hyperparameters, transformations, or chart conventions.
- Use nested cross-validation for tuning and internal performance estimation where appropriate.
- Keep an independent holdout set untouched until a single final evaluation if the final sample-size/validation design supports it.
- Use an independent replication sample for stronger evidence of generalizability.

A fixed 70/30 split is mentioned as an option in the protocol, not a locked decision. A statistician must decide whether a holdout, resampling-based internal validation, or both is appropriate for the final sample size and model complexity. Avoid wasting a small sample in a single split.

### 5.4 Performance measures

For each trait and model, report at least:

- out-of-sample R-squared;
- RMSE;
- MAE as a complementary measure;
- paired differences in performance between relevant models;
- uncertainty intervals for estimates and differences.

Correlation between predicted and observed scores may be descriptive, not the sole performance criterion. Report negative R-squared where it occurs; do not truncate it to zero.

### 5.5 Uncertainty and inference

Candidate methods, to be locked by statistician:

- participant-level bootstrap intervals for effect and paired performance differences;
- permutation tests where assumptions and computational design make them suitable;
- adjusted regression estimates with clearly stated covariates;
- calibration/residual diagnostics appropriate to continuous outcomes;
- sensitivity to influential observations and model assumptions.

The exact bootstrap design must respect the validation structure. Resampling after model tuning cannot leak information across training/test partitions.

## 6. Multiplicity and confirmatory/exploratory separation

The analysis plan must define families of tests before outcome inspection.

- Use Holm or another approved family-wise error procedure for the confirmatory hypothesis family, as specified in BZI-RP-001.
- Use false discovery rate control for clearly labelled exploratory feature searches.
- Report unadjusted estimates and uncertainty alongside adjusted inference as appropriate.
- Do not report only statistically significant features.
- New hypotheses developed from results must be marked exploratory and tested in independent data.

The mapping of individual symbols/features to Big Five traits is not allowed to be invented after results are visible. Theory-led mappings require source-based justification, independent traditional-systems and psychometric review, and a frozen registry.

## 7. Missing data and exclusions

A complete missing-data plan is a preregistration prerequisite.

- Report missingness patterns and counts for every variable.
- Do not replace unknown birth times with noon or a convenient default.
- Do not choose a birth-time variant because it produces better model fit.
- If a time range crosses a shichen boundary, record ambiguity and follow the predeclared sensitivity rule.
- Distinguish a feature that is structurally unavailable from an engine failure and from participant non-disclosure.
- Any imputation of demographic covariates must be justified, pre-specified, and performed inside training folds for prediction analysis.
- Do not impute chart features by inventing a chart.
- The current participant flow requires all 50 responses; if the research version changes this, a missing-item scoring rule must be approved and the instrument version incremented.
- Exclusions and duplicate-handling rules must be stated before data collection, applied without reference to whether a participant "fits" a theory, and reported transparently.

## 8. RQ5 sensitivity analysis

Predeclare sensitivity runs for:

- birth-time confidence/source groups;
- exact versus uncertain time ranges;
- times within the current five-minute boundary-warning threshold and broader interval cases if specified;
- primary versus alternative supported BaZi conventions;
- primary versus alternative supported Zi Wei conventions;
- timezone history and place/longitude correction only if those paths are implemented and audited;
- full chart feature sets versus features not dependent on hour, if a reviewer-approved feature split exists.

Do not run an open-ended grid of variants and select the most favorable one. Every variant needs a reason, a version, and a place in the report, including variants that weaken or remove an effect.

## 9. Sample size, SESOI, and power

The protocol currently gives 1,500–2,000 as an operational planning range for the confirmatory sample, not as a completed power calculation. It must not be represented as statistically sufficient until justified.

Before preregistration, the statistician must:

1. determine the final number of candidate predictor parameters after categorical expansion;
2. choose plausible outcome variance and anticipated model R-squared values using relevant evidence or conservative scenarios;
3. specify the SESOI for each primary incremental comparison;
4. account for reliability, correlated predictors, missing/ambiguous birth data, multiplicity, and internal/holdout/replication needs;
5. run analytic or simulation-based sample-size calculations;
6. specify recruitment inflation for unusable/incomplete records;
7. record code, assumptions, and decision rationale.

Rules of thumb such as a fixed number of participants per variable are not a substitute for a context-specific calculation. Methods developed for continuous-outcome prediction models may inform the calculation, but their assumptions must be assessed for this non-clinical outcome and feature domain.

## 10. Interpretation rules

- Cross-sectional association is not causation.
- Better prediction is limited to the specified sampled population, instrument version, feature definitions, and conventions.
- A significant p-value alone does not establish practical value; compare with SESOI and uncertainty.
- A non-significant result is not automatically evidence of no effect; consider intervals and equivalence only against pre-specified bounds.
- A model with high apparent fit but poor held-out performance is not successful.
- A small apparent performance gain that is unstable across resampling/conventions is not robust evidence.
- Null, negative, or inconclusive results are valid results and must be reported.
- No individual participant decision may be based on chart model outputs.

## 11. Required report outputs

For each RQ/trait combination, produce:

- outcome and predictor definitions/versions;
- analysis sample count and missingness;
- model formula and covariates;
- feature registry and convention versions;
- performance metrics for relevant models;
- paired incremental performance differences and intervals;
- inferential and multiplicity-adjusted results as specified;
- stability/sensitivity outcomes;
- deviations and exclusions;
- reproducibility manifest (dataset hash, code commit, dependency environment, seed where relevant);
- limitation and interpretation paragraph.

## 12. Implementation acceptance tests

Use synthetic datasets with known structure:

1. null chart-block signal: M2/M3/M4 should not show a systematic benefit beyond sampling noise;
2. BaZi-only synthetic signal: M2 should recover the predeclared effect while M3 does not gain that signal;
3. Zi Wei-only synthetic signal: M3 should recover the predeclared effect;
4. combined-block signal: M4 should recover both or additive signals under the specified data-generating process;
5. calendar-confounding simulation: M5 should reveal when apparent chart value is explained by simple calendar predictors;
6. data-leakage test: deliberately applying preprocessing on full data must be rejected by the test design;
7. holdout-lock test: model tuning and feature selection cannot read holdout outcomes;
8. multiplicity test: synthetic p-value fixtures reproduce the approved correction.

These tests assess software/statistical-pipeline behavior. They do not validate the substantive BaZi/Zi Wei hypotheses.

## 13. Method references

- Riley et al. (2018), sample size for multivariable prediction models with continuous outcomes: https://doi.org/10.1002/sim.7993
- Riley et al. (2020), calculating sample size for prediction model development: https://www.bmj.com/content/368/bmj.m441
- Scikit-learn, common pitfalls and data leakage guidance: https://scikit-learn.org/stable/common_pitfalls.html
- STROBE cross-sectional reporting checklist: https://www.strobe-statement.org/checklists/
- TRIPOD+AI scope may be consulted as a reporting reference for prediction-model transparency, but it is not automatically a mandatory guideline for this non-clinical personality study: https://www.tripod-statement.org/scope/
