const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const rd = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("unpaid-test inline code and pre blocks can wrap on a narrow viewport", () => {
  for (const rel of ["agentic.css", "public/agentic.css"]) {
    const css = rd(rel);
    assert.match(css, /\.unpaid-test code\s*\{[^}]*overflow-wrap:\s*anywhere;/s);
    assert.match(css, /\.unpaid-test code\s*\{[^}]*word-break:\s*break-word;/s);
    assert.match(css, /\.unpaid-test pre\s*\{[^}]*overflow-x:\s*auto;/s);
    assert.match(css, /\.unpaid-test pre\s*\{[^}]*max-width:\s*100%;/s);
    assert.match(css, /\.composer input\s*\{[^}]*min-width:\s*0;/s);
  }
  assert.equal(rd("agentic.css"), rd("public/agentic.css"));
  for (const rel of ["index.html", "public/index.html"]) {
    const html = rd(rel);
    assert.match(html, /<code>unsigned_payment_signature\.payload\.authorization<\/code>/);
    assert.match(html, /agentic\.lvlltd\.com · v1\.8 ·/);
  }
});
