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
      const match = output.match(/127\\.0\\.0\\.1:(\\d+)/);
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
});
