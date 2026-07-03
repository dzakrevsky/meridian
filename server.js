/* Meridian — backend
   Zero-dependency Node.js server:
     • serves the static landing page
     • POST /api/leads — accepts audit requests and appends them to data/leads.ndjson

   Run: node server.js   (PORT env var overrides the default 4173) */

"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4173;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.ndjson");
const MAX_BODY = 64 * 1024; // 64 KB is plenty for a lead form

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8"
};

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body)
  });
  res.end(body);
}

function clean(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/[\r\n\t]+/g, " ").slice(0, maxLen);
}

function handleLead(req, res) {
  let size = 0;
  const chunks = [];

  req.on("data", (chunk) => {
    size += chunk.length;
    if (size > MAX_BODY) {
      sendJson(res, 413, { ok: false, error: "payload_too_large" });
      req.destroy();
      return;
    }
    chunks.push(chunk);
  });

  req.on("end", () => {
    if (res.writableEnded) return;

    let data;
    try {
      // Strip a UTF-8 BOM if a client sends one before parsing
      data = JSON.parse(Buffer.concat(chunks).toString("utf8").replace(/^\uFEFF/, ""));
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: "invalid_json" });
    }

    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      name: clean(data.name, 200),
      company: clean(data.company, 200),
      email: clean(data.email, 254),
      phone: clean(data.phone, 100),
      website: clean(data.website, 300),
      challenge: typeof data.challenge === "string" ? data.challenge.trim().slice(0, 4000) : "",
      lang: data.lang === "en" ? "en" : "ru",
      createdAt: new Date().toISOString()
    };

    if (!lead.name || !lead.company || !lead.email || !lead.challenge) {
      return sendJson(res, 422, { ok: false, error: "missing_required_fields" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
      return sendJson(res, 422, { ok: false, error: "invalid_email" });
    }

    fs.mkdir(DATA_DIR, { recursive: true }, (mkdirErr) => {
      if (mkdirErr) {
        console.error("Failed to create data dir:", mkdirErr);
        return sendJson(res, 500, { ok: false, error: "storage_error" });
      }
      fs.appendFile(LEADS_FILE, JSON.stringify(lead) + "\n", (writeErr) => {
        if (writeErr) {
          console.error("Failed to store lead:", writeErr);
          return sendJson(res, 500, { ok: false, error: "storage_error" });
        }
        console.log(`[lead] ${lead.createdAt} — ${lead.name} (${lead.company}) <${lead.email}>`);
        sendJson(res, 201, { ok: true, id: lead.id });
      });
    });
  });

  req.on("error", () => {
    if (!res.writableEnded) sendJson(res, 400, { ok: false, error: "request_error" });
  });
}

function serveStatic(req, res) {
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch (e) {
    return sendJson(res, 400, { ok: false, error: "bad_request" });
  }

  if (urlPath === "/") urlPath = "/index.html";

  let filePath = path.join(ROOT, urlPath);
  // Clean URLs: /services/crm/ and /services/crm both resolve to .../index.html
  if (urlPath.endsWith("/")) {
    filePath = path.join(filePath, "index.html");
  } else if (!path.extname(filePath)) {
    filePath = path.join(filePath, "index.html");
  }
  // Path-traversal guard + keep the data directory private
  if (!filePath.startsWith(ROOT) || filePath.startsWith(DATA_DIR)) {
    return sendJson(res, 404, { ok: false, error: "not_found" });
  }

  const ext = path.extname(filePath).toLowerCase();
  fs.readFile(filePath, (err, content) => {
    if (err) return sendJson(res, 404, { ok: false, error: "not_found" });
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  if (req.url.split("?")[0] === "/api/leads") {
    if (req.method === "POST") return handleLead(req, res);
    return sendJson(res, 405, { ok: false, error: "method_not_allowed" });
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(res, 405, { ok: false, error: "method_not_allowed" });
  }

  serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`Meridian is running: http://localhost:${PORT}`);
  console.log(`Leads are stored in: ${LEADS_FILE}`);
});
