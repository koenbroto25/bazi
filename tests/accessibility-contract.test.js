import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [home, privacy, css, app] = await Promise.all([
  readFile(new URL("../public/index.html", import.meta.url), "utf8"),
  readFile(new URL("../public/privacy.html", import.meta.url), "utf8"),
  readFile(new URL("../public/assets/app.css", import.meta.url), "utf8"),
  readFile(new URL("../public/assets/app.js", import.meta.url), "utf8")
]);

function idsIn(html) {
  return [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
}

function assertUniqueIds(html, label) {
  const ids = idsIn(html);
  assert.equal(new Set(ids).size, ids.length, `${label} must not contain duplicate IDs`);
  for (const match of html.matchAll(/\bhref=["']#([^"']+)["']/g)) {
    assert.ok(ids.includes(match[1]), `${label} fragment target #${match[1]} must exist`);
  }
}

test("public pages declare Indonesian language, a main landmark and a working skip link", () => {
  for (const [label, html] of [["home", home], ["privacy", privacy]]) {
    assert.match(html, /<html\s+lang=["']id["']/i, `${label} language`);
    assert.match(html, /<main\b[^>]*id=["']main["']/i, `${label} main landmark`);
    assert.match(html, /<a\b[^>]*class=["'][^"']*skip-link[^"']*["'][^>]*href=["']#main["']/i, `${label} skip link`);
    assertUniqueIds(html, label);
  }
});

test("static form controls are nested in accessible labels", () => {
  const labelBlocks = [...home.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)].map((match) => match[0]);
  const controls = [...home.matchAll(/<(input|select|textarea)\b[^>]*\bid=["']([^"']+)["'][^>]*>/gi)];
  assert.ok(controls.length >= 10, "expected participant form controls to be present");
  for (const [, tag, id] of controls) {
    assert.ok(labelBlocks.some((block) => block.includes(`id="${id}"`)), `${tag}#${id} must be associated with a label`);
  }
});

test("progress, validation and asynchronous status messages expose accessible semantics", () => {
  assert.match(home, /role=["']progressbar["'][^>]*aria-label=/i);
  assert.match(home, /aria-valuemin=["']0["'][^>]*aria-valuemax=["']50["'][^>]*aria-valuenow=/i);
  assert.match(home, /role=["']status["'][^>]*aria-live=["']polite["']/i);
  assert.match(home, /role=["']alert["'][^>]*aria-live=["']assertive["']/i);
  assert.match(app, /document\.createElement\("fieldset"\)/);
  assert.match(app, /document\.createElement\("legend"\)/);
  assert.match(app, /heading\.focus\(\{ preventScroll: true \}\)/);
});

test("keyboard focus and reduced-motion preferences are respected", () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(app, /prefers-reduced-motion:\s*reduce/);
});

test("draft recovery stores only a tab-scoped resume token, never raw answers in browser storage", () => {
  assert.match(app, /sessionStorage\.setItem\("bzi-draft-resume", state\.draftToken\)/);
  assert.match(app, /sessionStorage\.removeItem\("bzi-draft-resume"\)/);
  assert.doesNotMatch(app, /localStorage\s*\./);
  assert.doesNotMatch(app, /sessionStorage\.setItem\([^,]+,\s*JSON\.stringify\(state\.answers/);
  assert.match(home, /Simpan draft sementara[\s\S]{0,220}opsional/i);
  assert.match(app, /async function removeDraft\(\{ strict = false \} = \{\}\)/);
  assert.match(app, /if \(!response\.ok\) throw new Error\(data\.error/);
  assert.match(app, /if \(strict\) throw error/);
  assert.match(app, /removeDraft\(\{ strict: true \}\)/);
  assert.match(app, /if \(!draftRemoved\) toast\(/);
});
