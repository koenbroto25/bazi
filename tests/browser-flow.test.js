import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

let child;
let browser;
let baseUrl;
let serverOutput = "";

before(async () => {
  child = spawn(process.execPath, ["server.js"], {
    cwd: process.cwd(),
    env: {
      ...process.env,
      PORT: "0",
      NODE_ENV: "test",
      DATABASE_URL: "",
      ALLOW_IN_MEMORY_DEV: "true"
    },
    stdio: ["ignore", "pipe", "pipe"]
  });
  child.stdout.setEncoding("utf8");
  child.stderr.setEncoding("utf8");
  child.stdout.on("data", (chunk) => { serverOutput += chunk; });
  child.stderr.on("data", (chunk) => { serverOutput += chunk; });

  const deadline = Date.now() + 10000;
  while (!baseUrl && Date.now() < deadline) {
    const match = serverOutput.match(/http:\/\/127\.0\.0\.1:(\d+)/);
    if (match) {
      baseUrl = match[0];
      break;
    }
    if (child.exitCode !== null) throw new Error(`Remote CI app server exited early: ${serverOutput}`);
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.ok(baseUrl, `Remote CI app server did not start: ${serverOutput}`);
  browser = await chromium.launch({ headless: true });
});

after(async () => {
  if (browser) await browser.close();
  if (child && child.exitCode === null) child.kill("SIGTERM");
});

test("headless browser verifies keyboard entry and responsive viewport widths", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement.classList.contains("skip-link")), true);

  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(overflow, false, `page must not overflow horizontally at ${width}px`);
  }
  await page.close();
});

test("headless browser completes the Big Five-only participant journey", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => pageErrors.push(request.url() + ": " + request.failure()?.errorText));
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(await page.locator("#start-button").isDisabled(), true);
  await page.locator("#adult-confirm").check();
  await page.locator("#personality-consent").check();
  try {
    await page.waitForFunction(() => !document.querySelector("#start-button").disabled, null, { timeout: 5000 });
  } catch {
    const diagnostics = await page.evaluate(() => ({
      adultConfirmed: document.querySelector("#adult-confirm").checked,
      personalityConsent: document.querySelector("#personality-consent").checked,
      buttonDisabled: document.querySelector("#start-button").disabled,
      buttonText: document.querySelector("#start-button").textContent,
      toast: document.querySelector("#toast").textContent,
      scriptResources: performance.getEntriesByType("resource").filter((entry) => entry.name.includes("app.js") || entry.name.includes("items.json")).map((entry) => entry.name)
    }));
    throw new Error("Consent/start readiness failed: " + JSON.stringify({ diagnostics, pageErrors }));
  }
  await page.locator("#start-button").click();
  await page.locator("#question-panel").waitFor({ state: "visible" });

  for (let id = 1; id <= 50; id += 1) {
    await page.locator(`#question-list input[name="q-${id}"][value="3"]`).check();
    if (id % 5 === 0 && id < 50) await page.locator("#next-button").click();
  }

  await page.locator("#next-button").click();
  await page.locator("#review-panel").waitFor({ state: "visible" });
  assert.equal((await page.locator("#review-count").textContent()).trim(), "50 / 50");
  await page.locator("#review-submit").click();
  await page.locator("#result-panel").waitFor({ state: "visible", timeout: 15000 });
  assert.equal(await page.locator("#scores-container .score-card").count(), 5);
  assert.match(await page.locator("#chart-status").textContent(), /tidak diminta|tidak diproses|Big Five/i);
  assert.ok((await page.locator("#deletion-token").textContent()).trim().length >= 20);
  await page.close();
});

test("headless browser recovers an opted-in draft and deletes it with server confirmation", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => pageErrors.push(request.url() + ": " + request.failure()?.errorText));
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.locator("#adult-confirm").check();
  await page.locator("#personality-consent").check();
  await page.locator("#draft-consent").check();
  try {
    await page.waitForFunction(() => !document.querySelector("#start-button").disabled, null, { timeout: 5000 });
  } catch {
    const diagnostics = await page.evaluate(() => ({
      adultConfirmed: document.querySelector("#adult-confirm").checked,
      personalityConsent: document.querySelector("#personality-consent").checked,
      buttonDisabled: document.querySelector("#start-button").disabled,
      buttonText: document.querySelector("#start-button").textContent,
      toast: document.querySelector("#toast").textContent,
      scriptResources: performance.getEntriesByType("resource").filter((entry) => entry.name.includes("app.js") || entry.name.includes("items.json")).map((entry) => entry.name)
    }));
    throw new Error("Draft consent/start readiness failed: " + JSON.stringify({ diagnostics, pageErrors }));
  }
  await page.locator("#start-button").click();
  await page.locator("#question-panel").waitFor({ state: "visible" });
  await page.locator("#draft-code").waitFor();
  await page.waitForFunction(() => document.querySelector("#draft-code").value.length >= 32);

  await page.locator('#question-list input[name="q-1"][value="4"]').check();
  await page.waitForFunction(() => document.querySelector("#draft-status").textContent.includes("Draft terakhir disimpan"));

  await page.reload({ waitUntil: "networkidle" });
  assert.ok((await page.locator("#resume-code").inputValue()).length >= 32);
  await page.locator("#resume-button").click();
  await page.locator("#question-panel").waitFor({ state: "visible" });
  assert.equal(await page.locator('#question-list input[name="q-1"][value="4"]').isChecked(), true);

  await page.locator("#delete-draft").click();
  await page.waitForFunction(() => document.querySelector("#draft-status").textContent.includes("Server telah mengonfirmasi"));
  assert.equal(await page.evaluate(() => sessionStorage.getItem("bzi-draft-resume")), null);
  await page.close();
});


test("headless browser completes the separately consented BaZi and Zi Wei chart journey", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => pageErrors.push(request.url() + ": " + request.failure()?.errorText));
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.locator("#adult-confirm").check();
  await page.locator("#personality-consent").check();
  await page.locator("#chart-consent").check();
  await page.waitForFunction(() => !document.querySelector("#start-button").disabled);
  await page.locator("#start-button").click();
  await page.locator("#question-panel").waitFor({ state: "visible" });

  for (let id = 1; id <= 50; id += 1) {
    await page.locator(`#question-list input[name="q-${id}"][value="3"]`).check();
    if (id % 5 === 0 && id < 50) await page.locator("#next-button").click();
  }

  await page.locator("#next-button").click();
  await page.locator("#review-panel").waitFor({ state: "visible" });
  await page.locator("#review-submit").click();
  await page.locator("#birth-panel").waitFor({ state: "visible" });

  await page.locator("#birth-date").fill("1991-10-18");
  await page.locator("#birth-time").fill("08:30");
  await page.locator("#birth-location").fill("Jakarta, Indonesia");
  await page.locator("#birth-timezone").fill("Asia/Jakarta");
  await page.locator("#birth-gender").selectOption("female");
  await page.locator("#time-confidence").selectOption("exact_record");
  await page.locator("#submit-with-chart").click();

  await page.locator("#result-panel").waitFor({ state: "visible", timeout: 20000 });
  await page.locator("#chart-results").waitFor({ state: "visible" });
  await page.locator("#bazi-result").waitFor({ state: "visible" });
  await page.locator("#ziwei-result").waitFor({ state: "visible" });
  assert.match(await page.locator("#chart-status").textContent(), /BaZi.*Zi Wei|BaZi|Zi Wei/i);
  assert.match(await page.locator("#chart-provenance-content").textContent(), /@openfate\/bazi-engine|iztro/i);
  assert.ok((await page.locator("#deletion-token").textContent()).trim().length >= 20);
  assert.deepEqual(pageErrors, []);
  await page.close();
});
