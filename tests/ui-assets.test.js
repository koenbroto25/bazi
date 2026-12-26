import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Vercel public output contains all participant page assets", async () => {
  const [html, css, js, items, privacy, vercel] = await Promise.all([
    read("../public/index.html"),
    read("../public/assets/app.css"),
    read("../public/assets/app.js"),
    read("../public/items.json"),
    read("../public/privacy.html"),
    read("../vercel.json")
  ]);
  const itemData = JSON.parse(items);
  const deploy = JSON.parse(vercel);
  assert.equal(deploy.outputDirectory, "public");
  assert.equal(itemData.length, 50);
  assert.ok(html.includes('href="/assets/app.css"'));
  assert.ok(html.includes('src="/assets/app.js"'));
  assert.ok(html.includes('href="/favicon.svg"'));
  assert.ok(html.includes('href="/privacy.html"'));
  assert.ok(js.includes('fetch("/items.json"'));
  assert.ok(css.includes(".panel"));
  assert.ok(privacy.includes("bukan penelitian formal"));
});

test("participant page discloses optional chart data and adult eligibility", async () => {
  const html = await read("../public/index.html");
  assert.ok(html.includes("berusia 18 tahun atau lebih"));
  assert.ok(html.includes("data kelahiran"));
  assert.ok(html.includes("tanpa mengirim data kelahiran"));
  assert.ok(html.includes("uji coba produk, bukan penelitian formal"));
});
