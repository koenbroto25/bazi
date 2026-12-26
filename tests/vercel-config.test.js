import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Vercel uses the CI-tested Node major and Singapore function region", async () => {
  const [pkgText, lockText, vercelText, workflow] = await Promise.all([
    read("../package.json"),
    read("../package-lock.json"),
    read("../vercel.json"),
    read("../.github/workflows/ci.yml")
  ]);
  const pkg = JSON.parse(pkgText);
  const lock = JSON.parse(lockText);
  const config = JSON.parse(vercelText);

  assert.equal(pkg.engines.node, "22.x");
  assert.equal(lock.packages[""].engines.node, "22.x");
  assert.match(workflow, /node-version:\s*22/);
  assert.deepEqual(config.regions, ["sin1"]);
  assert.equal(config.outputDirectory, "public");
  assert.equal(config.crons.length, 1);
  assert.equal(config.crons[0].path, "/api/cleanup");
  assert.equal(config.crons[0].schedule, "0 17 * * *");
});

test("privacy page uses current hero layout and communicates pre-deployment cleanup status", async () => {
  const html = await read("../public/privacy.html");
  const css = await read("../public/assets/app.css");

  assert.match(html, /class="hero-main"/);
  assert.match(html, /class="hero-visual"/);
  assert.match(html, /Pembersihan otomatis belum aktif sebelum aplikasi di-hosting/);
  assert.match(html, /AES-256-GCM/);
  assert.match(css, /\.privacy-grid/);
  assert.match(css, /@media \(max-width: 620px\)/);
});
