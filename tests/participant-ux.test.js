import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("participant questionnaire uses accessible five-item steps and a full answer review", async () => {
  const [html, js] = await Promise.all([
    read("../public/index.html"),
    read("../public/assets/app.js")
  ]);

  assert.match(html, /id="question-panel"/);
  assert.match(html, /id="review-panel"/);
  assert.match(html, /id="review-sections"/);
  assert.match(html, /id="birth-location"/);
  assert.match(html, /id="chart-results"/);
  assert.match(html, /id="bazi-result-content"/);
  assert.match(html, /id="ziwei-result-content"/);
  assert.match(html, /id="chart-provenance-content"/);
  assert.match(html, /id="overall-progress"[^>]*role="progressbar"/);
  assert.match(html, /id="answered-total"/);
  assert.match(html, /id="page-feedback"[^>]*aria-live="polite"/);
  assert.match(html, /Semua jawaban baru dikirim setelah Anda meninjau dan menekan tombol kirim/);
  assert.match(js, /const PAGE_SIZE = 5/);
  assert.match(js, /function renderReview\(\)/);
  assert.match(js, /initialized: false/);
  assert.match(js, /!state\.initialized/);
  assert.match(js, /function pageComplete\(\)/);
  assert.match(js, /aria-label", value \+ " · " \+ labels\[value - 1\]/);
});

test("participant experience preserves consent boundaries and clear data controls", async () => {
  const [html, js] = await Promise.all([
    read("../public/index.html"),
    read("../public/assets/app.js")
  ]);

  assert.match(html, /berusia 18 tahun atau lebih/);
  assert.match(html, /tes psikologi tanpa mengirim data kelahiran/);
  assert.match(html, /chart-consent/);
  assert.match(html, /id="deletion-token"/);
  assert.match(html, /id="delete-button"/);
  assert.match(js, /birthChartConsent: Boolean\(birthData\)/);
  assert.match(js, /function isAtLeast18\(dateString\)/);
});

test("root compatibility assets are byte-for-byte aligned with deployed public assets", async () => {
  const [rootHtml, publicHtml, rootCss, publicCss, rootJs, publicJs] = await Promise.all([
    read("../index.html"),
    read("../public/index.html"),
    read("../assets/app.css"),
    read("../public/assets/app.css"),
    read("../assets/app.js"),
    read("../public/assets/app.js")
  ]);

  assert.equal(rootHtml, publicHtml);
  assert.equal(rootCss, publicCss);
  assert.equal(rootJs, publicJs);
});

test("participant styles support mobile layout, focus visibility, and reduced motion", async () => {
  const css = await read("../public/assets/app.css");
  assert.match(css, /@media \(max-width: 620px\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /\.response-option:focus-within/);
});

test("participant result view renders factual BaZi and Zi Wei engine outputs separately", async () => {
  const [html, js, css] = await Promise.all([
    read("../public/index.html"),
    read("../public/assets/app.js"),
    read("../public/assets/app.css")
  ]);
  assert.match(html, /Data perhitungan BaZi dan Zi Wei Dou Shu/);
  assert.match(js, /function renderBaziFeatures\(features\)/);
  assert.match(js, /function renderZiweiFeatures\(features\)/);
  assert.match(js, /function renderChartResults\(chartResults\)/);
  assert.match(js, /renderChartResults\(data\.chartResults/);
  assert.match(js, /chartResults\.engineVersions/);
  assert.match(html, /Versi engine dan konvensi kalkulasi/);
  assert.match(css, /\.chart-palace-grid/);
  assert.match(css, /\.chart-pillar-grid/);
  assert.match(html, /bukan diagnosis, ramalan, tafsir psikologis/);
});


test("participant can export a result summary without raw answers, birth data, or deletion token", async () => {
  const [html, js] = await Promise.all([
    read("../public/index.html"),
    read("../public/assets/app.js")
  ]);
  assert.match(html, /id="export-result"/);
  assert.match(html, /Jawaban mentah, data kelahiran, dan token penghapusan tidak disertakan/);
  assert.match(js, /function downloadResultSummary\(\)/);
  assert.match(js, /Explicit allowlist: never export raw answers, birth details, participant IDs, or deletion credentials/);
  assert.match(js, /personality: data\.personality/);
  assert.match(js, /chartResults: data\.chartResults \|\| null/);
  assert.doesNotMatch(js.slice(js.indexOf("function downloadResultSummary"), js.indexOf("function isAtLeast18")), /answers:|birthData:|deletionToken:|participantId:/);
});


test("privacy notice matches active consent version and accurately states self-service rights", async () => {
  const privacy = await read("../public/privacy.html");
  assert.match(privacy, /BZI-BETA-2026-12-27-v3/);
  assert.match(privacy, /Halaman hasil menampilkan kode akses peserta/);
  assert.match(privacy, /ekspor lengkap catatan tersimpan/);
  assert.match(privacy, /kanal bantuan privat/);
  assert.match(privacy, /Jangan mengirim token akses\/penghapusan, kata sandi, jawaban mentah atau data kelahiran ke pesan bantuan/);
});


test("successful participant deletion clears locally rendered sensitive results", async () => {
  const js = await read("../public/assets/app.js");
  assert.match(js, /function clearLocalResultsAfterDeletion\(\)/);
  assert.match(js, /state\.result = null/);
  assert.match(js, /scores-container.*replaceChildren/s);
  assert.match(js, /chart-results.*classList\.add\("hidden"\)/s);
  assert.match(js, /participant-record.*classList\.add\("hidden"\)/s);
  assert.match(js, /state\.answers = \{\}/);
  assert.match(js, /state\.chartConsent = false/);
  assert.match(js, /if \(data\.deleted\) clearLocalResultsAfterDeletion\(\)/);
});


test("participant UI exposes separately consented draft recovery, full rights, and private support", async () => {
  const [html, privacy, support, admin] = await Promise.all([
    read("../public/index.html"),
    read("../public/privacy.html"),
    read("../public/support.html"),
    read("../public/admin.html")
  ]);
  assert.match(html, /id="draft-consent"/);
  assert.match(html, /id="resume-code"/);
  assert.match(html, /id="participant-access-token"/);
  assert.match(html, /id="full-export-button"/);
  assert.match(html, /id="apply-correction-button"/);
  assert.match(html, /id="withdraw-button"/);
  assert.match(privacy, /[Dd]aftar kota Indonesia yang terkurasi/);
  assert.match(privacy, /Offset historis zona waktu dihitung/);
  assert.match(support, /KANAL BANTUAN PRIVAT/);
  assert.match(admin, /Token admin/);
});
