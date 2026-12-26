import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

test("local Node server serves participant app, items, privacy page and API health", async (t) => {
  const child = spawn(process.execPath, ["server.js"], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: "0", ALLOW_IN_MEMORY_DEV: "true" },
    stdio: ["ignore", "pipe", "pipe"]
  });
  let stderr = "";
  child.stderr.on("data", (chunk) => { stderr += chunk.toString(); });
  t.after(() => {
    if (!child.killed) child.kill("SIGTERM");
  });

  const port = await new Promise((resolve, reject) => {
    let output = "";
    const timeout = setTimeout(() => {
      child.kill("SIGTERM");
      reject(new Error(`Local server did not start. stderr: ${stderr}`));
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
      reject(new Error(`Local server exited early with code ${code}. stderr: ${stderr}`));
    });
  });

  const base = `http://127.0.0.1:${port}`;
  const [home, items, privacy, health] = await Promise.all([
    fetch(base),
    fetch(`${base}/items.json`),
    fetch(`${base}/privacy.html`),
    fetch(`${base}/api/health`)
  ]);

  assert.equal(home.status, 200);
  assert.match(await home.text(), /IPIP-BFM-50/);
  assert.equal(items.status, 200);
  assert.equal((await items.json()).length, 50);
  assert.equal(privacy.status, 200);
  assert.match(await privacy.text(), /Data yang diproses/);
  assert.equal(health.status, 200);
  const healthData = await health.json();
  assert.equal(healthData.status, "ok");
  assert.equal(healthData.persistence, "memory");
});
