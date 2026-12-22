const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const rd = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("agent card is served from the api and names the real settlement", () => {
  const card = JSON.parse(rd("api/agent-card.json"));
  assert.equal(rd(".well-known/agent-card.json"), rd("api/agent-card.json"));
  assert.equal(card.settlement, "https://lvlltd.com/api/pay");
  assert.equal(card.x402_on_this_host, "stub");
  assert.match(card.note, /0x8E51309870394f79574452A52A3c916622f0c4d1/);
  assert.match(card.note, /Never pay 0xa008/);
  assert.match(card.music_download, /https:\/\/music\.lvlltd\.com\/api\/pay\?track=/);
  assert.match(card.music_download, /0x8E51309870394f79574452A52A3c916622f0c4d1/);
  assert.doesNotMatch(card.music_download, /Do not pay https:\/\/music\.lvlltd\.com\/api\/pay/);
  assert.doesNotMatch(card.music_download, /retired receiver 0xa008/);
  const vercel = JSON.parse(rd("vercel.json"));
  const sources = vercel.rewrites.map((r) => r.source);
  assert.ok(sources.includes("/.well-known/agent-card.json"));
  assert.ok(sources.includes("/agent-card.json"));
  assert.match(rd("api/index.js"), /isAgentCardPath/);
});

test("storefront UI labels the demo market and links real x402 settlement", () => {
  for (const rel of ["index.html", "public/index.html"]) {
    const html = rd(rel);
    assert.doesNotMatch(html, /Live API · fee 3\.3%/);
    assert.match(html, /Storefront demo/);
    assert.match(html, /href="https:\/\/lvlltd\.com"/);
    assert.match(html, /x402 Base USDC settles on/);
    assert.match(html, /agentic\.lvlltd\.com · v1\.8 · Humans: \$0\.99 by card · Agents: \$0\.099 USDC on Base/);
    assert.match(html, /Humans: \$0\.99 by card/);
    assert.match(html, /Agents: \$0\.099 USDC on Base/);
    assert.match(html, /5-minute unpaid test/);
    assert.doesNotMatch(html, /v1\.7 ·/);
    assert.doesNotMatch(html, /v1\.8 · Buy \$0\.99/);
    assert.match(html, /id="bal"[^>]*>Demo balance: — USDC</);
    assert.equal(html.match(/Buy \$0\.99 with card/g).length, 2);
    assert.equal(html.match(/Or pay \$0\.099 USDC on Base \(agents \/ wallets\)/g).length, 2);
    assert.doesNotMatch(html, /Or pay with a wallet \(USDC on Base\)/);
  }
  assert.equal(rd("index.html"), rd("public/index.html"));
  for (const rel of ["app.bundle.js", "public/app.bundle.js"]) {
    const js = rd(rel);
    assert.doesNotMatch(js, /Live API · fee 3\.3%/);
    assert.match(js, /https:\/\/lvlltd\.com/);
    assert.match(js, /Storefront demo/);
    assert.match(js, /i\("bal"\)\.textContent="Demo balance: "\+o\(S\.balance\)\+" USDC"/);
    assert.match(js, /Demo balance <span>\$\{o\(S\.balance\)\}<\/span> USDC/);
    assert.doesNotMatch(js, /class="ok">\$\{o\(S\.balance\)\}/);
  }
  const app = rd("public/app.js");
  assert.doesNotMatch(app, /Live API · fee 3\.3%/);
  assert.match(app, /https:\/\/lvlltd\.com/);
  assert.match(app, /Storefront demo/);
  assert.match(app, /\$\("bal"\)\.textContent = "Demo balance: " \+ money\(/);
});
