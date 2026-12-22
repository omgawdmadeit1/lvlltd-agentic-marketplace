const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const rd = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("signature tokens follow the alignment blueprint", () => {
  const css = rd("public/brand/lvlx-tokens.css");
  const json = JSON.parse(rd("public/brand/lvlx-tokens.json"));
  assert.match(css, /--bg:\s+#17191D;/);
  assert.match(css, /--bg-raised:\s+#292D34;/);
  assert.match(css, /--btn-primary-bg:\s+#B52B37;/);
  assert.match(css, /--btn-primary-bg-hover:\s+#9A2430;/);
  assert.match(css, /--font-display:\s+"Space Grotesk"/);
  assert.match(css, /--font-body:\s+"Inter"/);
  assert.match(css, /--font-mono:\s+"IBM Plex Mono"/);
  assert.match(css, /--radius-sm:\s+8px;/);
  assert.match(css, /--radius:\s+12px;/);
  assert.match(css, /--radius-lg:\s+16px;/);
  assert.match(css, /--success:\s+#7FD8A6;/);
  assert.doesNotMatch(css, /Rajdhani/);
  assert.equal(json.signature.bg, "#17191D");
  assert.equal(json.signature.bgRaised, "#292D34");
  assert.equal(json.signature.buttonPrimaryBg, "#B52B37");
  assert.equal(json.signature.buttonPrimaryBgHover, "#9A2430");
  assert.equal(json.typography.display.value, "Space Grotesk");
  assert.equal(json.shape.radiusSm, "8px");
  assert.equal(json.shape.radius, "12px");
  assert.equal(json.shape.radiusLg, "16px");
});

test("unpaid test panel uses real challenge fields and does not invent a payment", () => {
  for (const rel of ["index.html", "public/index.html"]) {
    const html = rd(rel);
    assert.match(html, /5-minute unpaid test/);
    assert.match(html, /GET https:\/\/lvlltd\.com\/api\/pay\/x402-merchant-operating-system/);
    assert.match(html, /"error": "payment_required"/);
    assert.match(html, /"error": "not_a_settlement"/);
    assert.match(html, /"payTo": "0x8E51309870394f79574452A52A3c916622f0c4d1"/);
    assert.match(html, /"amount": "99000"/);
    assert.match(html, /"asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"/);
    assert.match(html, /"proof_url": "https:\/\/lvlltd\.com\/api\/proof"/);
    assert.match(html, /PAYMENT-SIGNATURE/);
    assert.doesNotMatch(html, /PAYMENT-SIGNATURE:\s*[A-Za-z0-9+/=]{20,}/);
    assert.match(html, /agentic\.css\?v=20261222b/);
    assert.match(html, /app\.bundle\.js\?v=20261222b/);
    assert.match(html, /Space\+Grotesk/);
    assert.doesNotMatch(html, /Rajdhani/);
  }
});
