import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

function startApplication(t, { production = false } = {}) {
  const env = {
    ...process.env,
    PORT: "0",
    ALLOW_IN_MEMORY_DEV: production ? "false" : "true",
    NODE_ENV: production ? "production" : "test"
  };
  delete env.DATABASE_URL;
  delete env.DATA_ENCRYPTION_KEY_HEX;
  delete env.DELETE_TOKEN_HMAC_SECRET;

  const child = spawn(process.execPath, ["server.js"], {
    cwd: process.cwd(),
    env,
    stdio: ["ignore", "pipe", "pipe"]
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => { stderr += chunk.toString(); });
  t.after(() => {
    if (child.exitCode === null && child.signalCode === null) child.kill("SIGTERM");
  });

  return new Promise((resolve, reject) => {
    let output = "";
    const timeout = setTimeout(() => {
      child.kill("SIGTERM");
      reject(new Error("Application did not start. " + stderr));
    }, 8000);
    child.stdout.on("data", (chunk) => {
      output += chunk.toString();
      const match = output.match(/127\.0\.0\.1:(\d+)/);
      if (match) {
        clearTimeout(timeout);
        resolve("http://127.0.0.1:" + match[1]);
      }
    });
    child.once("error", (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    child.once("exit", (code) => {
      clearTimeout(timeout);
      reject(new Error("Application exited with code " + code + ". " + stderr));
    });
  });
}

function makePayload({ chartConsent = false } = {}) {
  return {
    adultConfirmed: true,
    personalityConsent: true,
    birthChartConsent: chartConsent,
    instrumentVersion: "IPIP-BFM-50-ID-v1",
    answers: Object.fromEntries(Array.from({ length: 50 }, (_, index) => [String(index + 1), 3])),
    birthData: chartConsent ? {
      date: "1991-10-18",
      location: "Bandung, Indonesia",
      time: "08:30",
      timezone: "Asia/Jakarta",
      gender: "female",
      timeConfidence: "exact_record"
    } : null
  };
}

async function postJson(url, origin, body) {
  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: origin
    },
    body: JSON.stringify(body)
  });
}

test("HTTP end-to-end: Big Five-only and chart-consented flows return results and support deletion", async (t) => {
  const base = await startApplication(t);
  const health = await fetch(base + "/api/health");
  assert.equal(health.status, 200);
  const ready = await health.json();
  assert.equal(ready.readiness, "ready");
  assert.equal(ready.persistence, "memory");

  const bigFiveResponse = await postJson(base + "/api/assessment", base, makePayload());
  assert.equal(bigFiveResponse.status, 201);
  const bigFive = await bigFiveResponse.json();
  assert.equal(bigFive.chartStatus, "not_requested");
  assert.equal(bigFive.chartResults, null);
  assert.equal(bigFive.personality.scores.extraversion.rawScore, 30);
  assert.equal("birthData" in bigFive, false);
  assert.equal("answers" in bigFive, false);

  const chartResponse = await postJson(base + "/api/assessment", base, makePayload({ chartConsent: true }));
  assert.equal(chartResponse.status, 201);
  const chart = await chartResponse.json();
  assert.equal(chart.chartStatus, "calculated");
  assert.equal(chart.chartEngineStatus.bazi, "calculated");
  assert.equal(chart.chartEngineStatus.ziwei, "calculated");
  assert.ok(chart.chartResults.bazi.pillars.year.ganZhi);
  assert.equal(chart.chartResults.ziwei.palaces.length, 12);
  assert.ok(chart.chartResults.engineVersions.bazi);
  assert.ok(chart.chartResults.conventionProfiles.ziwei);
  assert.equal("birthData" in chart, false);
  assert.equal("answers" in chart, false);

  const deleteBigFive = await postJson(base + "/api/delete", base, { token: bigFive.deletionToken });
  assert.equal(deleteBigFive.status, 200);
  assert.equal((await deleteBigFive.json()).deleted, true);

  const deleteChart = await postJson(base + "/api/delete", base, { token: chart.deletionToken });
  assert.equal(deleteChart.status, 200);
  assert.equal((await deleteChart.json()).deleted, true);

  const repeatDelete = await postJson(base + "/api/delete", base, { token: chart.deletionToken });
  assert.equal(repeatDelete.status, 200);
  assert.equal((await repeatDelete.json()).deleted, false);
});

test("HTTP security: rejects a cross-origin assessment request", async (t) => {
  const base = await startApplication(t);
  const response = await postJson(
    base + "/api/assessment",
    "https://untrusted.example",
    makePayload()
  );
  assert.equal(response.status, 403);
  assert.match((await response.json()).error, /Origin/);
});

test("HTTP readiness: production mode without Neon storage returns service unavailable", async (t) => {
  const base = await startApplication(t, { production: true });
  const healthResponse = await fetch(base + "/api/health");
  assert.equal(healthResponse.status, 200);
  const health = await healthResponse.json();
  assert.equal(health.readiness, "not_ready");
  assert.equal(health.persistence, "unavailable");

  const submitResponse = await postJson(base + "/api/assessment", base, makePayload());
  assert.equal(submitResponse.status, 503);
  assert.match((await submitResponse.json()).error, /Penyimpanan belum dikonfigurasi/);

  const deleteResponse = await postJson(base + "/api/delete", base, { token: "x".repeat(32) });
  assert.equal(deleteResponse.status, 503);
});
