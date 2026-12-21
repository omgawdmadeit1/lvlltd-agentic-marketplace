"use strict";

/**
 * Agent-facing documents for agentic.lvlltd.com.
 * This host sells two packs by card at $0.99. It does not settle x402 and it
 * has no payment ledger. USDC proof and payment live on lvlltd.com.
 */

const market = require("../api/market");

const HOST = "https://agentic.lvlltd.com";
const PAY = "https://lvlltd.com/api/pay";
const PROOF = "https://lvlltd.com/api/proof";
const X402_DISCOVERY = "https://lvlltd.com/.well-known/x402";
const BAZAAR = "https://lvlltd.com/api/bazaar";
const PAY_TO = "0x8E51309870394f79574452A52A3c916622f0c4d1";
const BAZAAR_MERCHANT =
  "https://api.cdp.coinbase.com/platform/v2/x402/discovery/merchant?payTo=" + PAY_TO;

const ROBOTS_TXT = `# agentic.lvlltd.com — lvl X, Inc. / LVL LTD
# Card checkout for two digital packs at $0.99. This host does not settle x402.
# USDC payment: ${PAY}
# USDC proof: ${PROOF}

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Allow: /buy
Allow: /llms.txt
Allow: /sitemap.xml
Allow: /openapi.json
Allow: /api/
Allow: /.well-known/

# AI crawlers: same access as everyone else
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-User
User-agent: Claude-SearchBot
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
Allow: /

Sitemap: ${HOST}/sitemap.xml
Agentmap: ${HOST}/.well-known/ai-catalog.json
`;

const LLMS_TXT = `# LVL agentic storefront

> ${HOST} is the human card checkout for two digital skill packs at $0.99 each (x402 Merchant OS and Cold-Start Catalog Bootstrapper). This host does not settle x402. The same packs are $0.099 USDC on Base at lvlltd.com.

Site: ${HOST}
Company: lvl X, Inc. / LVL LTD
Card buy: ${HOST}/buy
USDC pay: ${PAY}
USDC proof: ${PROOF}
OpenAPI: ${HOST}/api/openapi.json
Also: ${HOST}/openapi.json
Health: ${HOST}/api/health
API catalog: ${HOST}/.well-known/api-catalog
x402 on this host: ${HOST}/.well-known/x402
Canonical x402 discovery: ${X402_DISCOVERY}
Bazaar: ${BAZAAR}

## Pages
- [Home](${HOST}/index.md): chat storefront, card-first $0.99 packs
- [Buy](${HOST}/buy.md): the two $0.99 packs with card and wallet options

## API (this host)
- [Agent entry](${HOST}/api/agent): JSON description and next actions
- [OpenAPI](${HOST}/api/openapi.json): OpenAPI 3.1 for /api/*
- [Health](${HOST}/api/health)
- Note: the auctions/listings/balance on this API are an in-memory demo. The x402 rail here is a stub; POST /api/payments/x402/confirm does not settle.

## Real settlement and agent services (lvlltd.com)
- [x402 pay](${PAY})
- [x402 discovery](${X402_DISCOVERY})
- [Bazaar](${BAZAAR})
- [MCP server card](https://lvlltd.com/.well-known/mcp/server-card.json)
- [Skill market](https://lvlltd.com/)

## Honesty

Auctions, listings, balances and orders on this host's /api are an in-memory demo. They are not sales. POST /api/payments/x402/confirm returns HTTP 402 and does not settle or unlock. This host does not publish GMV. The payment ledger for USDC is ${PROOF}.
`;

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${HOST}/</loc></url>
  <url><loc>${HOST}/buy</loc></url>
</urlset>
`;

const API_CATALOG = {
  linkset: [
    {
      anchor: `${HOST}/api/`,
      "service-desc": [
        {
          href: `${HOST}/api/openapi.json`,
          type: "application/openapi+json",
        },
      ],
      "service-doc": [
        {
          href: `${HOST}/llms.txt`,
          type: "text/plain",
        },
      ],
      status: [
        {
          href: `${HOST}/api/health`,
          type: "application/json",
        },
      ],
    },
  ],
};

const X402_POINTER = {
  version: 1,
  x402Version: 2,
  site: HOST,
  settles_x402: false,
  resources: [],
  note:
    "This host does not speak x402. resources is empty on purpose: there is no payable x402 resource here. POST /api/payments/x402/confirm returns HTTP 402 not_a_settlement and does not unlock. Agents pay at https://lvlltd.com/api/pay. Canonical x402 discovery is https://lvlltd.com/.well-known/x402. Live Bazaar listings for payTo 0x8E51309870394f79574452A52A3c916622f0c4d1 are at https://lvlltd.com/api/bazaar. Humans buy the same two packs with a card for $0.99 at https://agentic.lvlltd.com/buy. Never pay 0xa00876513baa433ce2b58a5341fd06d2b6f9a6ed.",
  pay: PAY,
  x402_discovery: X402_DISCOVERY,
  bazaar: BAZAAR,
  bazaar_merchant: BAZAAR_MERCHANT,
  proof: PROOF,
  human: {
    url: `${HOST}/buy`,
    rail: "card",
    amount_usd: "0.99",
    items: ["x402 Merchant OS", "Cold-Start Catalog Bootstrapper"],
  },
  agent_usdc_on_lvlltd: {
    url: PAY,
    network: "eip155:8453",
    amount_usd: "0.099",
    payTo: PAY_TO,
    asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    items: [
      "https://lvlltd.com/api/pay/x402-merchant-operating-system",
      "https://lvlltd.com/api/pay/cold-start-catalog-bootstrapper",
    ],
  },
};

// Pointer only. This app has no settlement ledger to summarize.
const PROOF_POINTER = {
  ok: true,
  schema: "agentic-lvlltd-proof-pointer-v1",
  host: HOST,
  ledger: "none_on_this_host",
  note:
    "This host does not keep a public payment ledger and does not report GMV or sales. A $0.99 card order is confirmed only on /buy/success for that Stripe Checkout session, and only after Stripe reports it paid. x402 and USDC proof for the same packs is the lvlltd.com ledger.",
  proof: PROOF,
  pay: PAY,
  card_buy: `${HOST}/buy`,
};

function jsonBody(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

const DOCUMENTS = Object.freeze({
  "/robots.txt": Object.freeze({
    contentType: "text/plain; charset=utf-8",
    body: ROBOTS_TXT,
    cacheControl: "public, max-age=300",
  }),
  "/llms.txt": Object.freeze({
    contentType: "text/plain; charset=utf-8",
    body: LLMS_TXT,
    cacheControl: "public, max-age=300",
  }),
  "/sitemap.xml": Object.freeze({
    contentType: "application/xml; charset=utf-8",
    body: SITEMAP_XML,
    cacheControl: "public, max-age=300",
  }),
  "/.well-known/api-catalog": Object.freeze({
    contentType: "application/linkset+json",
    body: jsonBody(API_CATALOG),
    cacheControl: "public, max-age=300",
  }),
  "/.well-known/x402": Object.freeze({
    contentType: "application/json; charset=utf-8",
    body: jsonBody(X402_POINTER),
    cacheControl: "public, max-age=300",
  }),
  "/api/proof": Object.freeze({
    contentType: "application/json; charset=utf-8",
    body: jsonBody(PROOF_POINTER),
    cacheControl: "public, max-age=120",
  }),
});

function documentFor(pathname) {
  return DOCUMENTS[pathname] || null;
}

function applyCommonHeaders(res, contentType, cacheControl) {
  res.setHeader("Content-Type", contentType);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", cacheControl);
  res.setHeader("X-Content-Type-Options", "nosniff");
}

function sendOptions(res) {
  res.statusCode = 204;
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type");
  res.end();
}

function sendMethodNotAllowed(res) {
  res.statusCode = 405;
  res.setHeader("Allow", "GET, HEAD, OPTIONS");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.end(JSON.stringify({ ok: false, error: "method_not_allowed" }));
}

function sendDocument(req, res, doc) {
  const method = String(req.method || "GET").toUpperCase();
  if (method === "OPTIONS") {
    sendOptions(res);
    return;
  }
  if (method !== "GET" && method !== "HEAD") {
    sendMethodNotAllowed(res);
    return;
  }
  res.statusCode = 200;
  applyCommonHeaders(res, doc.contentType, doc.cacheControl);
  if (method === "HEAD") {
    res.end();
    return;
  }
  res.end(doc.body);
}

async function serveOpenApi(req, res) {
  const method = String(req.method || "GET").toUpperCase();
  if (method === "OPTIONS") {
    sendOptions(res);
    return;
  }
  if (method !== "GET" && method !== "HEAD") {
    sendMethodNotAllowed(res);
    return;
  }
  let status = 500;
  let body = "";
  const capture = {
    statusCode: 500,
    setHeader() {},
    end(payload) {
      status = this.statusCode;
      body = payload == null ? "" : String(payload);
    },
  };
  await market(
    {
      method: "GET",
      url: "/api/openapi.json",
      headers: Object.assign({ host: "agentic.lvlltd.com" }, req.headers || {}),
      on() {},
    },
    capture
  );
  res.statusCode = status;
  applyCommonHeaders(res, "application/json; charset=utf-8", "public, max-age=300");
  if (method === "HEAD") {
    res.end();
    return;
  }
  res.end(body);
}

/**
 * @returns {boolean} true when this module handled the request
 */
async function handleDiscovery(req, res, pathname) {
  if (pathname === "/openapi.json") {
    await serveOpenApi(req, res);
    return true;
  }
  const doc = documentFor(pathname);
  if (!doc) return false;
  sendDocument(req, res, doc);
  return true;
}

module.exports = {
  HOST,
  PAY,
  PROOF,
  BAZAAR,
  X402_DISCOVERY,
  DOCUMENTS,
  documentFor,
  handleDiscovery,
  serveOpenApi,
};
