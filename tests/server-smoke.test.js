import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

test("GitHub Actions runtime serves participant pages, assets, health and rejects unknown routes", async (t) => {
  const child = spawn(process.execPath, ["server.js"], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      PORT: "0",
      NODE_ENV: "test",
      ALLOW_IN_MEMORY_DEV: "true"
    },
    stdio: ["ignore", "pipe", "pipe"]
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => { stderr += chunk.toString(); });
  t.after(() => {
    if (child.exitCode === null) child.kill("SIGTERM");
  });

  const port = await new Promise((resolve, reject) => {
    let output = "";
    const timeout = setTimeout(() => {
      child.kill("SIGTERM");
      reject(new Error(`Application server did not start in the GitHub Actions runner. stderr: ${stderr}`));
    }, 8000);
    child.stdout.on("data", (chunk) => {
      output += chunk.toString();
      const match = output.match(/127\.0\.0\.1:(\d+)/);
      if (match) {
        clearTimeout(timeout);
        resolve(Number(match[1]));
      }
    });
    child.once("error", (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    child.once("exit", (code) => {
      clearTimeout(timeout);
      reject(new Error(`Application server exited early with code ${code}. stderr: ${stderr}`));
    });
  });

  const base = `http://127.0.0.1:${port}`;
  const paths = ["/", "/items.json", "/privacy.html", "/assets/app.js", "/assets/app.css"];
  const responses = await Promise.all(paths.map((path) => fetch(`${base}${path}`)));
  const [home, items, privacy, appJs, appCss] = responses;

  for (const [path, response] of paths.map((path, index) => [path, responses[index]])) {
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
    assert.equal(response.headers.get("x-frame-options"), "DENY", path);
    assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin", path);
    assert.ok(response.headers.get("content-security-policy"), path);
  }

  assert.equal(home.headers.get("content-security-policy"), "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'");
  assert.match(await home.text(), /IPIP-BFM-50/);
  assert.equal(items.headers.get("cache-control"), "no-store");
  const instrument = await items.json();
  assert.equal(instrument.length, 50);
  assert.equal(new Set(instrument.map((item) => item.id)).size, 50);
  assert.match(await privacy.text(), /Data yang diproses/);
  assert.ok((await appJs.text()).length > 0);
  assert.ok((await appCss.text()).length > 0);

  const health = await fetch(`${base}/api/health`);
  assert.equal(health.status, 200);
  assert.equal(health.headers.get("content-security-policy"), "default-src 'none'; frame-ancestors 'none'; base-uri 'none'");
  assert.equal(health.headers.get("cache-control"), "no-store");
  const healthData = await health.json();
  assert.equal(healthData.status, "ok");
  assert.equal(healthData.readiness, "ready");
  assert.equal(healthData.persistence, "memory");

  const [assessmentMethod, missing, admin, support] = await Promise.all([
    fetch(`${base}/api/assessment`),
    fetch(`${base}/not-a-real-page`),
    fetch(`${base}/admin.html`),
    fetch(`${base}/support.html`)
  ]);
  assert.equal(assessmentMethod.status, 405);
  assert.equal(assessmentMethod.headers.get("cache-control"), "no-store");
  assert.equal(missing.status, 404);
  assert.equal(admin.status, 404);
  assert.equal(support.status, 404);

  const originHeaders = { "Content-Type": "application/json", Origin: base };
  const post = (path, body) => fetch(`${base}${path}`, {
    method: "POST",
    headers: originHeaders,
    body: JSON.stringify(body)
  });

  const answers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 3]));
  const assessment = await post("/api/assessment", {
    adultConfirmed: true,
    personalityConsent: true,
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers,
    birthChartConsent: false
  });
  assert.equal(assessment.status, 201, "synthetic Big Five assessment should persist in isolated memory");
  const assessmentData = await assessment.json();
  assert.equal(assessmentData.chartStatus, "not_requested");
  assert.equal(assessmentData.chartResults, null);
  assert.equal(assessmentData.personality.instrumentVersion, "IPIP-BFM-50-ID-v1");
  assert.equal(Object.hasOwn(assessmentData, "answers"), false, "raw answers must not be echoed");
  assert.equal(typeof assessmentData.accessToken, "string");
  assert.equal(typeof assessmentData.deletionToken, "string");

  const exported = await post("/api/participant", {
    action: "export",
    accessToken: assessmentData.accessToken
  });
  assert.equal(exported.status, 200);
  const exportData = await exported.json();
  assert.equal(exportData.format, "BZI-PARTICIPANT-EXPORT-V1");
  assert.deepEqual(exportData.record.answers, answers);
  assert.equal(exportData.record.birthData, null);
  assert.equal(Object.hasOwn(exportData, "payload_ciphertext"), false);

  const correctedAnswers = Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 4]));
  const correction = await post("/api/participant", {
    action: "correct",
    accessToken: assessmentData.accessToken,
    correction: { answers: correctedAnswers }
  });
  assert.equal(correction.status, 200);
  assert.equal((await correction.json()).correctionVersion, 1);

  const correctedExport = await post("/api/participant", {
    action: "access",
    accessToken: assessmentData.accessToken
  });
  assert.equal(correctedExport.status, 200);
  assert.deepEqual((await correctedExport.json()).record.answers, correctedAnswers);

  const deleted = await post("/api/delete", { token: assessmentData.deletionToken });
  assert.equal(deleted.status, 200);
  assert.equal((await deleted.json()).deleted, true);
  const afterDelete = await post("/api/participant", {
    action: "export",
    accessToken: assessmentData.accessToken
  });
  assert.equal(afterDelete.status, 404, "deleted participant record must no longer be accessible");

  const draftCreate = await post("/api/draft", {
    action: "create",
    draftConsent: true,
    adultConfirmed: true,
    personalityConsent: true,
    answers: { "1": 2, "2": 4 },
    page: 1,
    chartConsent: false
  });
  assert.equal(draftCreate.status, 201);
  const firstResumeToken = (await draftCreate.json()).resumeToken;
  assert.equal(typeof firstResumeToken, "string");

  const draftSave = await post("/api/draft", {
    action: "save",
    resumeToken: firstResumeToken,
    answers: { "1": 2, "2": 4, "3": 5 },
    page: 2,
    chartConsent: false
  });
  assert.equal(draftSave.status, 200);

  const draftRecovery = await post("/api/draft", {
    action: "recover",
    resumeToken: firstResumeToken
  });
  assert.equal(draftRecovery.status, 200);
  const recovered = await draftRecovery.json();
  assert.deepEqual(recovered.draft.answers, { "1": 2, "2": 4, "3": 5 });
  assert.equal(recovered.draft.page, 2);
  assert.notEqual(recovered.resumeToken, firstResumeToken, "recovery must rotate the resume token");

  const staleRecovery = await post("/api/draft", {
    action: "recover",
    resumeToken: firstResumeToken
  });
  assert.equal(staleRecovery.status, 404, "rotated resume token must be single-use");

  const draftDelete = await post("/api/draft", {
    action: "delete",
    resumeToken: recovered.resumeToken
  });
  assert.equal(draftDelete.status, 200);
  assert.equal((await draftDelete.json()).deleted, true);

  const crossOrigin = await fetch(`${base}/api/draft`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://attacker.example" },
    body: JSON.stringify({ action: "create", draftConsent: true, adultConfirmed: true, personalityConsent: true, answers: {} })
  });
  assert.equal(crossOrigin.status, 403, "cross-origin state changes must be rejected");

  const missingConsent = await post("/api/draft", {
    action: "create",
    draftConsent: false,
    adultConfirmed: true,
    personalityConsent: true,
    answers: {}
  });
  assert.equal(missingConsent.status, 400, "draft storage requires separate explicit consent");
});
