# Optional Local Developer Smoke Test

**This is not a production acceptance gate.** BaZi production runs on Vercel serverless functions and Neon PostgreSQL. There is no requirement to run an always-on backend on the owner's laptop.

Use this only to reproduce a defect locally. Production verification is defined in VERCEL_NEON_PRODUCTION_VERIFICATION.md.

## Safety

- Stay on the single GitHub main branch.
- Use synthetic data only.
- Never commit or share .env, Neon credentials, encryption keys, deletion secrets or participant data.
- Do not point local development at Neon Production.
- Do not run migrations, INSERT, UPDATE, DELETE or cleanup against Neon without separate explicit approval.

## Optional local smoke test

~~~powershell
git status --short --branch
git branch --show-current
node --version
npm ci
npm test
~~~

Expected branch: main; Node: 22.x; test suite: all passing.

To run the local development harness without Neon:

~~~powershell
$env:ALLOW_IN_MEMORY_DEV = "true"
$env:NODE_ENV = "development"
npm run dev
~~~

Then check http://127.0.0.1:3000/api/health and static routes. Health should report persistence=memory. This confirms only the local harness; it does not prove Vercel or Neon Production readiness.

## Production verification

Use the Vercel dashboard and the Vercel + Neon Production Verification runbook. Local execution is optional when Vercel and Neon are the intended production runtime.
