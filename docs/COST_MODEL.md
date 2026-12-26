# Cost Model — Zero-Paid-Cost MVP

**Document ID:** BZI-COST-001  
**Version:** 0.1  
**Date:** 27 December 2026  
**Scope:** Application development, internal QA, and a small adult usability beta  
**Policy:** No paid API, no paid AI provider, no automatic plan upgrades, no unapproved expenditure.

---

## 1. Cost target

The planned MVP is designed to run with **USD 0 in recurring platform fees**, as long as usage remains within current free-tier allowances and the application stays within the intended non-commercial, small-beta use case.

This is a cost-minimization plan, not a promise of unlimited capacity or permanently unchanged provider terms. Free allowances and eligibility may change. Before any wider public release, re-check each provider's current terms and limits.

## 2. Components and direct cost

| Component | Selected technology | License / plan | Expected direct platform fee |
|---|---|---|---:|
| Participant frontend | HTML, CSS, browser JavaScript | Open web standards | $0 |
| API/backend | Node.js 22, Vercel Functions | Vercel Hobby only for personal/non-commercial use | $0 only if eligible and within Hobby allowance |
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

The application pins Vercel Functions to Singapore (`sin1`) to keep backend execution close to the Neon database region `aws-ap-southeast-1`. Hobby permits one function region; do not add additional regions without re-checking the plan.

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

## 4. Vercel Hobby allowance

Official Vercel documentation currently describes Hobby as a free plan. Relevant included resources include:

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

The current repository contains a daily cleanup endpoint for expired beta records. Vercel's legacy Cron feature supports at most one run per day on Hobby; Vercel has announced Cron as a legacy feature and recommends Schedules for new scheduled work. The current expression `0 17 * * *` is a single daily run at 17:00 UTC; Hobby timing is only guaranteed within the scheduled UTC hour, not at an exact minute. This is acceptable for 30-day beta retention, with participant-initiated deletion still available. Before deployment, verify the current scheduling product and configure the required `CRON_SECRET` environment variable.

References:
- https://vercel.com/docs/schedules/cron-jobs
- https://vercel.com/changelog/cron-jobs-now-support-100-per-project-on-every-plan

Cron delivery can be missed or duplicated, and the endpoint must be safe to run more than once. Participants also receive an immediate deletion token; scheduled expiry is not the only deletion path.

## 5. Cost-control guardrails

1. Do not add paid LLM, astrology, geocoding, email, SMS, analytics, image, or monitoring APIs to the MVP.
2. Do not add paid database features, extra Neon branches, read replicas, or larger compute unless explicitly approved.
3. Do not attach a paid custom domain for the initial beta.
4. Do not upgrade Neon or Vercel automatically.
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
| Volunteer beta | Vercel Hobby + Neon Free, a small adult cohort and one daily cleanup | $0 within included quotas |
| Wider public launch | Re-check plan eligibility, quotas, privacy, and operational support | Not approved by this roadmap |

## 7. Deployment eligibility gate

Before any Vercel deployment, the owner must confirm and document that the intended deployment is personal/non-commercial and therefore eligible for Hobby. A public-facing service can still be commercial even if participants are not charged directly, for example where it promotes or supports a paid business. Do not infer eligibility from the fact that Vercel's Hobby plan costs $0.

The Neon Free plan is positioned for prototypes, side projects, and small teams, with current limits of 100 CU-hours/project/month, 1 GB Postgres storage/project (20 GB account total), 5 GB egress/project/month, 10 branches/project, and scale-to-zero after five minutes.

Official references:
- https://vercel.com/legal/terms
- https://vercel.com/docs/plans/hobby
- https://neon.com/docs/introduction/plans

## 8. Vercel runtime pin and function region

- The application and CI are pinned to Node.js `22.x`, avoiding an automatic jump to a newer Vercel default runtime before that runtime is validated by the project CI.
- Vercel Functions are pinned to `sin1` (Singapore), near the dedicated Neon `aws-ap-southeast-1` project.
- The single daily cleanup invocation remains compatible with Hobby frequency limits. It must be tested after the first controlled deployment before any participant data is accepted.

## 9. Explicit no-spend rule

The repository and deployment process must not initiate a paid subscription, upgrade, paid API, custom domain purchase, or usage-based service without a separate explicit approval.

If zero-cost operation becomes impractical, stop or reduce beta usage and present the trade-off. Do not incur charges to keep the application online.

---

**Status:** Cost model for the MVP and small beta only. Runtime and region configuration are pinned in `package.json` and `vercel.json`. Vercel Hobby eligibility is a deployment gate, not an assumption. Provider rates, limits, and terms are subject to change. Re-verify before deployment and before increasing participant volume.
