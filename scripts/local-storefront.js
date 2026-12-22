"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const handler = require("../api/index");

const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const PORT = Number(process.env.PORT || 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".md": "text/markdown; charset=utf-8",
};

// Same paths the production rewrites send to the API, so local curl matches Content-Type.
const DISCOVERY = new Set([
  "/robots.txt",
  "/llms.txt",
  "/sitemap.xml",
  "/openapi.json",
  "/.well-known/api-catalog",
  "/.well-known/x402",
  "/.well-known/agent-card.json",
  "/agent-card.json",
]);

function sendFile(res, filePath) {
  const ext = path.extname(filePath);
  res.statusCode = 200;
  res.setHeader("content-type", TYPES[ext] || "application/octet-stream");
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
  if (
    url.pathname === "/api" ||
    url.pathname.startsWith("/api/") ||
    url.pathname === "/buy/success" ||
    DISCOVERY.has(url.pathname)
  ) {
    handler(req, res);
    return;
  }
  let pathname = url.pathname === "/" ? "/index.html" : url.pathname;
  if (pathname === "/buy") pathname = "/buy.html";
  const candidates = [path.join(PUBLIC, pathname), path.join(ROOT, pathname)];
  const filePath = candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
  if (!filePath) {
    res.statusCode = 404;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.end("not found");
    return;
  }
  sendFile(res, filePath);
});

server.listen(PORT, "0.0.0.0", () => {
  process.stdout.write(`local storefront http://127.0.0.1:${PORT}  (Stripe live buy at /buy)\n`);
});
