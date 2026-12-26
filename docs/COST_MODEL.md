# Cost and Hosting Model — GitHub Pages Frontend Preference; Backend Unresolved

**Document ID:** BZI-COST-001  
**Version:** 0.1  
**Date:** 27 December 2026  
**Scope:** Application development, internal QA, and a small adult usability beta  
**Policy:** No paid API, no paid AI provider, no automatic plan upgrades, no unapproved expenditure. GitHub Pages is the preferred static frontend host; the protected Node backend provider is not selected. A zero-cost full-stack deployment has not been demonstrated.

---

## 1. Cost target

The planned MVP is designed to run with **USD 0 in recurring platform fees**, as long as usage remains within current free-tier allowances and the application stays within the intended non-commercial, small-beta use case.

This is a cost-minimization plan, not a promise of unlimited capacity or permanently unchanged provider terms. Free allowances and eligibility may change. Before any wider public release, re-check each provider's current terms and limits.

## 2. Components and direct cost

| Component | Selected technology | License / plan | Expected direct platform fee |
|---|---|---|---:|
| Participant frontend | HTML, CSS, browser JavaScript | Open web standards | $0 |
| API/backend | Node.js 22 handlers; backend host not selected | Protected server-side compute required | Unknown; GitHub Pages does not execute these handlers |
| Database | Neon PostgreSQL | Neon Free | $0 within Free allowance |
| BaZi calculation | `@openfate/bazi-engine@2.2.0` | MIT engine code | $0 license fee |
| Zi Wei calculation | `iztro@2.7.1` | MIT | $0 license fee |
| Database client | `@neondatabase/serverless@1.2.2` | MIT | $0 license fee |
| Personality items | IPIP-BFM-50 | IPIP items/scales public domain; credit translation source | $0 license fee |
| AI/LLM | None in MVP | No external model/API | $0 |
| Analytics / advertising | None | Not installed | $0 |
| Email/SMS provider | None | Not required in MVP | $0 |
| Custom domain | None | Use provider's assigned subdomain | $0 |

Open-source licensing does not remove hosting, compute, data-transfer, or operational limits. Maintain the license and dependency record.

Earlier planning pinned Vercel Functions to Singapore (`sin1`). That Vercel-specific setting is inactive because GitHub Pages is now the preferred static frontend host. GitHub Pages does not run server functions; the eventual backend must be selected and region-aligned with Neon as a separate architecture decision.

## 3. Neon Free allowance

Official Neon plan documentation currently describes the Free plan as $0/month with the following relevant allowances:

- 100 CU-hours per project per month.
- 1 GB PostgreSQL storage per project, with a 20 GB total account allowance.
- 5 GB public network transfer per project per month.
- Up to 10 branches per project.
- Compute scales to zero after 5 minutes of inactivity.
- Free-plan compute autoscaling up to 2 CU.

Official reference: https://neon.com/docs/introduction/plans

### Current project

- Project: `bazi-intelligence-beta`
- Region: `aws-ap-southeast-1`
- Database: `neondb`
- PostgreSQL: 17
- Only/default branch: `main`

The application uses one branch only. Do not create preview branches or use another application's database.

## 4. Previous Vercel Hobby estimate (inactive; not the current hosting decision)

The following Vercel details are preserved as historical cost research only. Vercel is not the selected deployment target. Do not create or deploy a Vercel project on the basis of this section. The preferred frontend host is GitHub Pages; full backend hosting is unresolved.

Earlier official Vercel documentation described Hobby as a free plan. The previously reviewed included resources were:

- 1,000,000 Function invocations per month.
- 100 GB Fast Data Transfer per month.
- 4 Active CPU-hours.
- 360 GB-hours Provisioned Memory.
- Basic hosting, CDN, and HTTPS.

**Eligibility restriction:** Vercel's Terms of Service say the Hobby plan is only for personal or non-commercial use. This project may use Hobby for internal, non-commercial research/prototype testing only if that accurately describes the use. If the application is operated as a commercial product, paid service, or business offering, Hobby is not an eligible zero-cost assumption; do not deploy there on that basis. Reassess an eligible commercial host or obtain approval for a paid plan.

Official references:
- https://vercel.com/docs/plans/hobby
- https://vercel.com/legal/terms

When the allowance is exhausted, some Hobby features may be paused until the next reset window. Do not assume the free plan will scale indefinitely.

### Scheduled cleanup

The current repository contains a protected cleanup endpoint. Its earlier Vercel Cron configuration is not active under the GitHub Pages hosting preference. Any future backend must provide a protected scheduled cleanup mechanism and an independently tested retention workflow; the previous Vercel cron assumptions must not be carried over automatically.

References:
- https://vercel.com/docs/schedules/cron-jobs
- https://vercel.com/changelog/cron-jobs-now-support-100-per-project-on-every-plan

Cron delivery can be missed or duplicated, and the endpoint must be safe to run more than once. Participants also receive an immediate deletion token; scheduled expiry is not the only deletion path.

## 5. Cost-control guardrails

1. Do not add paid LLM, astrology, geocoding, email, SMS, analytics, image, or monitoring APIs to the MVP.
2. Do not add paid database features, extra Neon branches, read replicas, or larger compute unless explicitly approved.
3. Do not attach a paid custom domain for the initial beta.
4. Do not upgrade Neon or any hosting provider automatically.
5. If a free quota is reached, pause new beta submissions, reduce usage, or wait for allowance reset. Do not silently switch to a paid tier.
6. Keep beta cohort small and the data payload minimal.
7. Do not store raw birth details or questionnaire responses in operational logs.
8. Use synthetic records in development and CI; only adult volunteer beta participants after product and privacy gates are approved.
9. Check plan and quota changes before each release.

## 6. Cost scenarios

| Scenario | Cost approach | Decision |
|---|---|---|
| Local development | Node.js, test runner, in-memory mode, synthetic profiles | $0 |
| Database schema / integration | Dedicated Neon Free project, one main branch | $0 within allowance |
| CI | GitHub Actions for a small public repository, subject to current included limits | No paid runner configured |
| Volunteer beta | GitHub Pages frontend + separately hosted protected API + Neon Free | End-to-end cost is unknown until a backend is selected and reviewed |
| Wider public launch | Re-check plan eligibility, quotas, privacy, and operational support | Not approved by this roadmap |

## 7. Previous Vercel eligibility note (historical)

The prior hosting analysis noted that Vercel Hobby is limited to personal/non-commercial use. This is retained as historical provider research, not as a recommendation or deployment instruction. The current backend provider remains unselected; eligibility, intended-use terms, and costs must be reviewed for whichever provider is chosen.

The Neon Free plan is positioned for prototypes, side projects, and small teams, with current limits of 100 CU-hours/project/month, 1 GB Postgres storage/project (20 GB account total), 5 GB egress/project/month, 10 branches/project, and scale-to-zero after five minutes.

Official references:
- https://vercel.com/legal/terms
- https://vercel.com/docs/plans/hobby
- https://neon.com/docs/introduction/plans

## 8. Runtime and region considerations (provider-neutral)

- The application and CI are pinned to Node.js `22.x` for reproducible local and CI execution.
- The final backend should be located in a region with appropriate latency and data-governance characteristics relative to the dedicated Neon `aws-ap-southeast-1` project.
- The backend must securely run the assessment/chart API, encryption, deletion, and scheduled retention. GitHub Pages alone cannot provide these functions.
- Any scheduled cleanup mechanism must be authenticated, idempotent, logged, and tested before accepting participant data.

## 9. Explicit no-spend rule

The repository and deployment process must not initiate a paid subscription, upgrade, paid API, custom domain purchase, or usage-based service without a separate explicit approval.

If zero-cost operation becomes impractical, stop or reduce beta usage and present the trade-off. Do not incur charges to keep the application online.

---

**Status:** The earlier Vercel cost estimate is historical. GitHub Pages is the preferred static frontend option but is not configured. A protected backend has not been selected, so the total end-to-end cost remains unknown. Re-verify provider eligibility, terms, limits, and costs before any release.


## 10. Current GitHub Pages decision and full-stack cost gap

### Current decision

- Preferred static frontend host: GitHub Pages.
- Current repository: static HTML/CSS/JavaScript plus Node API handlers.
- GitHub Pages can publish static assets but cannot execute Node API handlers, run BaZi/Zi Wei packages on the server, access Neon with protected credentials, perform server-side AES-256-GCM encryption, process deletion-token requests, or execute a scheduled cleanup endpoint.
- A GitHub Pages-only demonstration must use synthetic data and must not claim that real submissions are persisted.
- The full application requires a protected backend/compute service. No provider has been selected and no total-cost estimate is approved.

### Cost assessment still required

Before a full application release, evaluate:

1. monthly included requests/compute and overage behavior;
2. regional availability and proximity to Neon Singapore;
3. Node.js runtime support and package compatibility;
4. secret/environment variable protection;
5. secure request handling, rate limits, and abuse controls;
6. scheduled cleanup support and logs;
7. backup, restore, and incident response capability;
8. service terms, commercial/non-commercial eligibility, and account eligibility;
9. total cost under a small pilot and a confirmatory study, including storage, egress, compute, and export.

No backend subscription, paid service, provider project, or deployment may be initiated without separate approval.
