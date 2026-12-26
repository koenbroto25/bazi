# Chart Feature Dictionary — BaZi and Zi Wei Dou Shu

**Document ID:** BZI-CF-001  
**Version:** 0.1 — candidate operational dictionary  
**Date:** 27 December 2026  
**Governing protocol:** [BZI-RP-001](RESEARCH_PROTOCOL_BAZI_ZIWEI_BIG_FIVE.md)  
**Status:** Engineering inventory, not a frozen confirmatory feature set. Requires independent traditional-systems and statistical review.

## 1. Purpose and rules

This document separates four different things:

1. **Engine facts:** structured output from the selected software package.
2. **Derived features:** explicitly specified transformations of engine facts.
3. **Traditional interpretation:** a rule-based reading that requires a cited lineage/source and expert review.
4. **Empirical predictor:** a feature admitted to a preregistered statistical model.

An engine field does not become a research predictor automatically. Every confirmatory feature must have a stable key, definition, derivation, allowed values, missingness rule, source/lineage, version, and review approval. Do not create trait mappings after looking at Big Five outcomes.

## 2. Current engine and schema provenance

| System | Current package | Current profile ID | Output schema |
|---|---|---|---|
| BaZi | @openfate/bazi-engine@2.2.0 | BAZI_CIVIL_ZI23_V1 | CHART_FEATURES_V1 |
| Zi Wei Dou Shu | iztro@2.7.1 | ZIWEI_IZTRO_DEFAULT_CIVIL_FORWARD_V1 | CHART_FEATURES_V1 |

Implementation: lib/engines.js. These versions and profiles describe the current initial implementation; expert review and conformance testing remain open.

## 3. BaZi feature inventory

### 3.1 Current extracted facts

| Feature key / path | Current representation | Candidate analytical role | Current disposition |
|---|---|---|---|
| bazi.pillars.year | Stem, branch, GanZhi, stem/branch elements, polarity, stem Ten God, hidden stems, Na Yin, growth stage | Categorical/cyclic birth-chart structure | Extracted; analysis encoding not approved |
| bazi.pillars.month | Same fields as year pillar | Seasonal/month pillar structure | Extracted; analysis encoding not approved |
| bazi.pillars.day | Same fields as year pillar | Day pillar / Day Master relationship | Extracted; analysis encoding not approved |
| bazi.pillars.hour | Same fields as year pillar, nullable when engine input/output permits | Birth-hour-dependent feature block | Extracted; time quality and missingness require refinement |
| bazi.dayMaster | Stem, element, polarity | Categorical Day Master feature | Extracted; allowed grouping requires expert definition |
| bazi.visibleElementCounts | Counts by wood, fire, earth, metal, water from visible pillar stem elements | Simple count features | Extracted; not a classical strength score |
| bazi.hiddenElementCounts | Counts by five elements in hidden stems | Hidden-stem distribution | Extracted; do not merge with visible counts without a predeclared formula |
| bazi.tenGodCounts | Counts by the ten Ten Gods, including stem and hidden-stem appearances | Ten-God distribution | Extracted; denominator/weighting must be specified |
| bazi.branchInteractions | Interaction id/type, branches, pillar positions, transformation status | Predeclared relation indicators | Extracted; source rules and operational categories need review |
| bazi.daYun.cycles | Index, GanZhi, stem/branch, start/end year and age, Ten Gods | Time-cycle metadata | Extracted; not a primary predictor for cross-sectional natal personality |
| bazi.daYun metadata | Direction, start year/age/date, timing metadata | Reproducibility / temporal study metadata | Extracted; temporal outcome study deferred |
| bazi.calendar | Engine calendar metadata | Conformance/provenance | Extracted; not an outcome predictor by itself |
| bazi.solarTimeInfo | Engine solar-time metadata | Conformance/provenance | Extracted; current profile disables true solar-time correction |
| bazi.metadata | Package-provided calculation metadata | Provenance | Extracted; retain with version |

### 3.2 Candidate features in BZI-RP-001

The protocol's candidate BaZi set includes:

- Four Pillars / Eight Characters.
- Day Master category.
- Heavenly Stems and Earthly Branches.
- Hidden Stems.
- Ten Gods.
- Five-phase distribution or strength only when the weighting formula is documented.
- Predefined stem/branch combinations, clashes, harms, punishments, or other relation types.
- Other patterns only when a selected lineage/source gives an operational definition before outcome analysis.

**Important distinction:** the current implementation exposes visible/hidden counts, but it does not establish a validated or school-independent "element strength" metric. Do not label these counts as strength. If an element-strength feature is proposed, document its season, root, support, weighting, and sensitivity formula separately and obtain reviewer approval.

### 3.3 Required BaZi feature specification fields

For each candidate feature, complete:

| Metadata | Required content |
|---|---|
| feature_id | Stable key, e.g. BZ-DM-ELEMENT |
| traditional_term | Original term and approved transliteration |
| plain_definition | What is counted or classified |
| lineage/source | Specific text/edition or well-documented rule source |
| engine_path | Exact package field(s) or deterministic derivation |
| algorithm | Pseudocode/formula, including denominator and weights |
| allowed_values | Categories/ranges and reference coding |
| missingness | Conditions under which feature is unknown/not computed |
| time_dependency | Whether year/month/day/hour and time precision matter |
| profile_id | Exact convention profile |
| feature_version | Immutable schema/derivation version |
| review_state | Draft / reviewed / frozen / rejected |
| confirmatory_status | Candidate / primary / secondary / exploratory / excluded |

### 3.4 Current limitations

- True Solar Time is disabled in the current profile.
- The current implementation uses the engine's solar-term year/month behavior and Zi-hour-23 day boundary.
- Place longitude is not requested or used.
- Historical timezone offset correctness has not yet been independently established for all birth years.
- Da Yun is retained as structured metadata, but the protocol excludes it from the main cross-sectional personality predictor block.

## 4. Zi Wei Dou Shu feature inventory

### 4.1 Current extracted facts

| Feature key / path | Current representation | Candidate analytical role | Current disposition |
|---|---|---|---|
| ziwei.solarDate / lunarDate | Date representations returned by engine | Calendar provenance | Extracted; not predictor |
| ziwei.time / timeRange | Engine time and time range | Time-convention provenance | Extracted; validate mapping |
| ziwei.mingGongBranch | Earthly branch of Ming Gong | Palace-position feature | Extracted; coding not approved |
| ziwei.shenGongBranch | Earthly branch of Shen Gong | Body Palace-position feature | Extracted; coding not approved |
| ziwei.soulStar / bodyStar | Star names returned by engine | Traditional derived descriptors | Extracted; source/definition review |
| ziwei.fiveElementsBureau | Five Elements Bureau/class | Categorical feature | Extracted; coding not approved |
| ziwei.palaces[].index | Palace index | Palace position | Extracted |
| ziwei.palaces[].name | Palace name | Palace category | Extracted |
| ziwei.palaces[].isBodyPalace | Boolean | Shen Gong location indicator | Extracted |
| ziwei.palaces[].earthlyBranch/heavenlyStem | Branch/stem assigned to palace | Palace structure | Extracted |
| ziwei.palaces[].decadal | Da Xian range/metadata as provided | Temporal metadata | Extracted; not main cross-sectional personality predictor |
| ziwei.palaces[].majorStars | Star name/type/brightness/mutagen | Primary star-placement block | Extracted; 14-main-star audit and coding required |
| ziwei.palaces[].minorStars | Star name/type/brightness/mutagen | Supporting-star block | Extracted; candidate shortlist required |
| ziwei.palaces[].adjectiveStars | Star name/type/brightness/mutagen | Supporting descriptor block | Extracted; candidate shortlist required |
| ziwei.birthTransformations | Palace, star, transformation, star type for stars with mutagen | Four Transformations candidate block | Extracted; transformation rules and duplicates must be validated |

### 4.2 Candidate features in BZI-RP-001

The protocol's candidate Zi Wei set includes:

- Ming Gong and Shen Gong.
- Position/placement of the 14 major stars.
- A predeclared subset of supporting stars.
- Four Transformations for birth year.
- San Fang Si Zheng (Three Directions and Four Correct) or related palace configurations only after an explicit operational definition.
- Other palace-related features only when the selected school/lineage, source, and calculation rules are documented.

### 4.3 Required Zi Wei feature specification fields

Apply the same feature metadata fields in Section 3.3, plus:

- palace position and palace naming convention;
- star family/type and canonical name mapping;
- brightness scale and direction;
- transformation type and source stem/year rule;
- whether the feature is a natal placement or a time-cycle feature;
- palace relation definition (including which opposite/triangular positions are included);
- handling of duplicate names, combined stars, or engine-specific aliases.

### 4.4 Current limitations

- The engine adapter extracts 12 palaces and star arrays but does not yet implement an independently reviewed San Fang Si Zheng feature registry.
- The exact 14 major-star inventory and palace-placement conformance need golden fixtures and reviewer sign-off.
- Current Zi Wei profile uses the library's default algorithm and explicit calendar/age/day options. These options are not a proof that all schools or lineages agree.
- The profile does not perform location-based solar-time correction.
- Da Xian/decadal information is preserved as time metadata; it is not a primary predictor for cross-sectional natal personality.

## 5. Feature admission workflow

A candidate must pass all steps before it enters confirmatory models:

1. **Source review:** cite the traditional source, edition/lineage, and relevant rule.
2. **Operationalization:** define the feature without reference to participant outcome data.
3. **Implementation review:** identify exact engine paths or an independently tested deterministic derivation.
4. **Golden tests:** include normal, boundary, and exception fixtures.
5. **Reviewer sign-off:** traditional-systems reviewer and statistician review category definitions, coding, and redundancy.
6. **Registry freeze:** assign feature version and classify primary/secondary/exploratory/excluded.
7. **Analysis lock:** include only frozen features in the preregistered feature matrix.
8. **Change control:** any later revision is logged; outcome-informed revisions become new exploratory hypotheses for independent data.

## 6. Avoiding feature inflation and circular validation

- Do not include every raw star, stem, branch, interaction, and cycle blindly in a small dataset.
- Count model parameters, not only column names; categorical expansion can create many parameters.
- Predefine rare-category aggregation rules before outcome access.
- Check predictor correlation and structural redundancy.
- Keep a short, theory-led confirmatory set; place wider feature searches in an exploratory regularized pipeline.
- Do not choose element weights, star groupings, school variants, or interaction rules by maximizing fit to Big Five scores.
- No LLM may choose features or map symbols to traits in the primary analysis.

## 7. Research interpretation boundary

The feature dictionary defines what the software computes. It does not define the meaning of a person's life, health, family, finances, career, or future. Any narrative explanation is separate from the research feature matrix and cannot be treated as evidence of predictive validity.

## 8. Sources to be completed during expert review

- The engine package documentation and versioned API source for each current output field.
- The selected BaZi classical/source lineage for each candidate feature.
- The selected Zi Wei Dou Shu classical/source lineage for palace, star, brightness, transformation, and San Fang Si Zheng definitions.
- The approved convention profile and independent comparison fixtures.
- BZI-RP-001 Sections 6, 10, 11, and 15.
