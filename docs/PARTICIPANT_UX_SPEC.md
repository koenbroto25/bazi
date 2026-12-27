# Participant UX Specification — BaZi Intelligence

**Document ID:** BZI-PARTICIPANT-UX-001  
**Version:** 1.1  
**Date:** 27 December 2026  
**Repository:** https://github.com/koenbroto25/bazi  
**Canonical branch:** main

## 1. UX direction

The participant experience uses a contemporary editorial visual language: forest-green foundations, warm neutral surfaces, a restrained lime accent, clear sans-serif typography, compact information cards, rounded controls, and a visible progress system. The tone remains formal, calm, inclusive, and non-judgmental. No external font, paid UI package, analytics script, or third-party hosted asset is required.

The design should feel current without imitating a social-media interface or turning a psychological questionnaire into a game. Motion is restrained and respects the operating system's reduced-motion preference.

## 2. Participant journey

1. **Landing and orientation:** a concise value statement, 50-item and time estimates, adult eligibility, and a clear explanation of what the assessment does.
2. **Consent:** the age confirmation and Big Five processing consent are required. Birth-chart processing is a separate, optional choice. Declining chart consent does not block the Big Five assessment.
3. **Questionnaire:** five items per page, ten pages total. Each item uses a five-point native radio group styled as large touch targets. The page displays the current section, question range, total answered count, progress bar, and scale anchors.
4. **Validation:** a participant cannot advance from a page with unanswered items. The first missing response receives focus and a concise message explains what remains.
5. **Review:** the participant can inspect every selected answer grouped by section and return directly to any section to make edits. No submission occurs before the explicit send action.
6. **Optional birth data:** shown only after chart consent. The form retains a city/area and country, the explicitly selected timezone, and time-confidence metadata. Location is stored as encrypted context; the current calculation convention uses civil time and the selected timezone, without geocoding or true-solar-time correction. Participants who cannot provide a credible birth time can return and continue without chart processing.
7. **Processing and results:** the interface distinguishes successful Big Five scoring from each optional chart-engine status. When chart consent is given, the participant receives the available structured BaZi fields (four pillars, Day Master, element/Ten Gods counts and Da Yun metadata) and Zi Wei fields (basic chart metadata, twelve palaces, stars and birth transformations). These are engine outputs, not personalized fortune narratives, psychological explanations, or chart-to-personality match scores. The result also makes the feature schema, engine versions, convention profiles and time-boundary quality metadata inspectable. The chart consent names the birth fields collected and explains the 30-day encrypted retention and manual timezone limitation.
8. **Privacy controls:** the deletion token is presented after submission with a copy action and a separate delete workflow.

## 3. Interaction and privacy decisions

- Raw questionnaire answers remain in page memory during an active session and are never written to localStorage or sessionStorage. If the participant separately opts into encrypted draft recovery, only the rotating resume credential is stored in sessionStorage for the current tab; draft answers and optional birth data are sent to the server and encrypted at rest. The draft expires after 24 hours. The resume credential is a bearer secret and must be cleared on draft deletion or successful final submission.
- Answers are sent to the assessment API only after the review step and the participant's explicit submission action.
- Required consents are not preselected. Optional chart consent is visually and semantically separate.
- Birth-date validation prevents future dates and enforces the existing 18+ chart eligibility rule before submission; server validation remains authoritative.
- Network or API errors return the participant to the relevant step without silently clearing the in-memory answers.
- The token is shown only on the result page. Participants are instructed to save it because it is not recoverable from the interface later.

## 4. Accessibility and responsive requirements

- Indonesian document language, semantic headings, fieldsets and legends, native radio inputs, explicit labels, and skip-to-content navigation.
- Keyboard-visible focus states for buttons, consent controls, response options, and form fields.
- Accessible progressbar value and polite status announcements for answered counts and page completion.
- Minimum touch-friendly response and action controls; mobile layout avoids tiny five-column text labels by separating numeric choices from the full scale legend.
- Layout reflows at tablet and phone widths without horizontal scrolling.
- Reduced-motion preference disables nonessential transitions and animation.
- Errors are announced through alert/status regions and the participant is directed to the relevant field.

## 5. Acceptance checklist

- [ ] Landing page clearly explains the assessment, beta purpose, 18+ audience, retention, and separate birth-chart consent.
- [ ] Participants can complete all 50 items in ten five-item sections.
- [ ] Progress count reflects answers actually selected, not only the current page.
- [ ] Unanswered items block advancement and are focused for correction.
- [ ] Review displays the selected response for all 50 items and provides section-level editing.
- [ ] Big Five-only completion never sends birth data.
- [ ] Birth-chart data, including city/area (not a street address), is collected only after optional chart consent and server validation remains in force.
- [ ] Location remains inside the encrypted payload and is not echoed in the participant API response.
- [ ] API failures preserve in-memory answers and show a recoverable message.
- [ ] API validation errors are distinguished from server, encryption, and persistence failures; infrastructure failures are not misreported as participant input errors.
- [ ] Big Five results display five dimension scores with non-diagnostic explanations.
- [ ] With chart consent, the result view displays available structured BaZi and Zi Wei features independently, including partial-engine success without hiding the successful chart.
- [ ] Chart output is labelled as engine-generated technical data and is not presented as a validated psychological interpretation or fortune prediction.
- [ ] The participant can inspect feature-schema version, engine versions, calculation conventions and relevant time-quality metadata.
- [ ] Result, deletion-token copy, and deletion-request controls work on desktop and mobile.
- [ ] Automated unit/static checks pass; manual keyboard, screen-reader, and real-device checks are still required before public beta.

## 6.1 Additional participant controls implemented during product finalization

- The result page provides a JSON summary download containing the participant-visible Big Five scores and available chart outputs. It excludes raw questionnaire answers, entered birth details, participant identifiers and deletion credentials. It is not a full-record export.
- After the server confirms deletion, the page clears locally rendered scores, chart results, provenance and the deletion credential. This does not erase copies previously downloaded or captured by the participant.
- The privacy notice uses the active consent version and explicitly states that full access, correction and withdrawal are not yet available as self-service workflows.
- These changes have regression assertions in `tests/participant-ux.test.js`; the final candidate still requires CI and comprehensive browser/privacy/accessibility acceptance.

## 7. Release boundary

This specification covers participant UX and frontend interaction. It does not activate formal research recruitment, establish psychometric norms, validate predictive claims about BaZi or Zi Wei Dou Shu, or authorize deployment. Product-owner acceptance, local Neon verification, browser/device QA, privacy/security checks, and deployment eligibility remain separate release gates.