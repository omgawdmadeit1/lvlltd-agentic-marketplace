"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const handler = require("../api/index");
const { DOCUMENTS } = require("../lib/agent-discovery");
const { publicCatalog } = require("../lib/stripe-test-catalog");

const root = path.join(__dirname, "..");

function mockRes() {
  return {
    statusCode: 0,
    headers: {},
    body: "",
    setHeader(key, value) {
      this.headers[key.toLowerCase()] = value;
    },
    end(payload) {
      this.body = payload == null ? "" : Buffer.isBuffer(payload) ? payload.toString("utf8") : String(payload);
    },
  };
}

function get(url, method) {
  const req = {
    method: method || "GET",
    url,
    headers: { host: "agentic.lvlltd.com" },
    on() {},
  };
  const res = mockRes();
  return handler(req, res).then(() => res);
}

const FILES = {
  "/robots.txt": "public/robots.txt",
  "/llms.txt": "public/llms.txt",
  "/sitemap.xml": "public/sitemap.xml",
  "/.well-known/api-catalog": "public/.well-known/api-catalog",
  "/.well-known/x402": "public/.well-known/x402",
};

test("discovery routes are not the SPA and match the public files", async () => {
  for (const [route, rel] of Object.entries(FILES)) {
    const res = await get(route);
    const doc = DOCUMENTS[route];
    assert.equal(res.statusCode, 200, route);
    assert.equal(res.headers["content-type"], doc.contentType, route);
    assert.equal(res.body, doc.body, route);
    assert.equal(fs.readFileSync(path.join(root, rel), "utf8"), doc.body, rel);
    assert.doesNotMatch(res.body, /<!DOCTYPE/i, `${route} must not be the app HTML`);
    assert.doesNotMatch(res.body, /<html/i, `${route} must not be the app HTML`);
    assert.doesNotMatch(res.headers["content-type"], /text\/html/);
  }
  const head = await get("/llms.txt", "HEAD");
  assert.equal(head.statusCode, 200);
  assert.equal(head.body, "");
  assert.equal(head.headers["content-type"], "text/plain; charset=utf-8");
});

test("robots.txt carries Content-Signal and does not hide /buy", async () => {
  const res = await get("/robots.txt");
  assert.match(res.body, /Content-Signal: search=yes, ai-input=yes, ai-train=no/);
  assert.match(res.body, /Sitemap: https:\/\/agentic\.lvlltd\.com\/sitemap\.xml/);
  assert.doesNotMatch(res.body, /^\s*Disallow:\s*\/buy\b/im);
  const sitemap = await get("/sitemap.xml");
  assert.match(sitemap.body, /<loc>https:\/\/agentic\.lvlltd\.com\/buy<\/loc>/);
  assert.equal(sitemap.headers["content-type"], "application/xml; charset=utf-8");
});

test("api catalog and openapi alias describe the real API", async () => {
  const catalog = JSON.parse((await get("/.well-known/api-catalog")).body);
  const link = catalog.linkset[0];
  assert.equal(link["service-desc"][0].href, "https://agentic.lvlltd.com/api/openapi.json");
  assert.equal(link["service-desc"][0].type, "application/openapi+json");
  assert.equal(link.status[0].href, "https://agentic.lvlltd.com/api/health");
  assert.equal(link["service-doc"][0].href, "https://agentic.lvlltd.com/llms.txt");

  const spec = JSON.parse((await get("/openapi.json")).body);
  assert.equal(spec.openapi, "3.1.0");
  assert.ok(spec.paths["/api/health"]);
  assert.ok(spec.paths["/api/agent"]);
  const direct = JSON.parse((await get("/api/openapi.json")).body);
  assert.equal(direct.openapi, "3.1.0");
  assert.deepEqual(Object.keys(spec.paths), Object.keys(direct.paths));
});

test("x402 document points at lvlltd.com and does not invent a resource", async () => {
  const res = await get("/.well-known/x402");
  const doc = JSON.parse(res.body);
  assert.equal(doc.settles_x402, false);
  assert.deepEqual(doc.resources, []);
  assert.equal(doc.pay, "https://lvlltd.com/api/pay");
  assert.equal(doc.x402_discovery, "https://lvlltd.com/.well-known/x402");
  assert.equal(doc.bazaar, "https://lvlltd.com/api/bazaar");
  assert.equal(
    doc.bazaar_merchant,
    "https://api.cdp.coinbase.com/platform/v2/x402/discovery/merchant?payTo=0x8E51309870394f79574452A52A3c916622f0c4d1"
  );
  assert.equal(doc.human.url, "https://agentic.lvlltd.com/buy");
  assert.equal(doc.human.amount_usd, "0.99");
  assert.equal(doc.agent_usdc_on_lvlltd.amount_usd, "0.099");
  assert.equal(doc.agent_usdc_on_lvlltd.payTo, "0x8E51309870394f79574452A52A3c916622f0c4d1");
  assert.equal(res.body.includes('"accepts"'), false);
  assert.match(doc.note, /not_a_settlement/);
  assert.match(doc.note, /does not speak x402/);
  assert.doesNotMatch(JSON.stringify(doc.resources), /agentic\.lvlltd\.com\/api\/pay/);
});

test("/api/proof is a pointer and not a fabricated ledger", async () => {
  const res = await get("/api/proof");
  assert.equal(res.statusCode, 200);
  assert.equal(res.headers["content-type"], "application/json; charset=utf-8");
  const body = JSON.parse(res.body);
  assert.equal(body.ledger, "none_on_this_host");
  assert.equal(body.proof, "https://lvlltd.com/api/proof");
  assert.equal(body.pay, "https://lvlltd.com/api/pay");
  for (const key of ["gmv", "sales", "volume_usdc", "payments", "recent_unlocks", "by_skill"]) {
    assert.equal(Object.prototype.hasOwnProperty.call(body, key), false, key);
  }
  assert.doesNotMatch(res.body, /<!DOCTYPE/i);
});

test("buy page keeps the $0.99 card links and states the $0.099 USDC price", () => {
  const buy = fs.readFileSync(path.join(root, "buy.html"), "utf8");
  const pub = fs.readFileSync(path.join(root, "public/buy.html"), "utf8");
  assert.equal(buy, pub);
  assert.match(buy, /\$0\.99/);
  assert.match(buy, /The same packs are \$0\.099 USDC on Base/);
  assert.equal(buy.match(/Buy \$0\.99 with card/g).length, 2);
  assert.equal(buy.match(/Or pay \$0\.099 USDC on Base \(agents \/ wallets\)/g).length, 2);
  assert.doesNotMatch(buy, /Or pay with a wallet \(USDC on Base\)/);
  for (const rel of ["public/buy.md", "public/index.md"]) {
    const md = fs.readFileSync(path.join(root, rel), "utf8");
    assert.equal(md.match(/Buy \$0\.99 with card/g).length, 2, rel);
    assert.equal(md.match(/Or pay \$0\.099 USDC on Base \(agents \/ wallets\)/g).length, 2, rel);
    assert.match(md, /https:\/\/buy\.stripe\.com\/cNi9ATgaZ5UW4CD6mtgUM0b/, rel);
    assert.match(md, /https:\/\/buy\.stripe\.com\/eVq7sL2k9fvw8ST8uBgUM0c/, rel);
  }
  assert.match(buy, /https:\/\/buy\.stripe\.com\/cNi9ATgaZ5UW4CD6mtgUM0b/);
  assert.match(buy, /https:\/\/buy\.stripe\.com\/eVq7sL2k9fvw8ST8uBgUM0c/);
  assert.match(buy, /src="\/stripe-buy\.js"/);
  assert.doesNotMatch(buy, /src="\/stripe-test-buy\.js"/);
  assert.equal(
    fs.readFileSync(path.join(root, "public/stripe-buy.js"), "utf8"),
    fs.readFileSync(path.join(root, "public/stripe-test-buy.js"), "utf8")
  );
  assert.equal(
    fs.readFileSync(path.join(root, "stripe-buy.js"), "utf8"),
    fs.readFileSync(path.join(root, "public/stripe-buy.js"), "utf8")
  );
  const catalog = publicCatalog();
  assert.equal(catalog.listings.length, 2);
  for (const listing of catalog.listings) {
    assert.equal(listing.amount_usd, "0.99");
    assert.equal(listing.amount_label, "$0.99");
  }
});

test("vercel.json links the catalog and forces discovery content types", () => {
  const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
  const sources = vercel.rewrites.map((item) => item.source);
  for (const source of [
    "/robots.txt",
    "/llms.txt",
    "/sitemap.xml",
    "/openapi.json",
    "/.well-known/api-catalog",
    "/.well-known/x402",
  ]) {
    assert.ok(sources.includes(source), source);
  }
  const home = vercel.headers.find((item) => item.source === "/");
  const link = home.headers.find((item) => item.key === "Link").value;
  assert.match(link, /rel="api-catalog"/);
  assert.match(link, /rel="service-desc"/);
  assert.match(link, /rel="sitemap"/);
  const catalog = vercel.headers.find((item) => item.source === "/.well-known/api-catalog");
  assert.equal(
    catalog.headers.find((item) => item.key === "Content-Type").value,
    "application/linkset+json"
  );
});
