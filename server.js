import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import {
  handleAssessment,
  handleCleanup,
  handleDelete,
  handleHealth
} from "./lib/http-handlers.js";
import { handleDraft, handleParticipantRights, handleSupport, handleAdmin } from "./lib/participant-handlers.js";

const port = Number(process.env.PORT || 3000);
const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'"
};
const assets = new Map([
  ["/", ["./public/index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["./public/index.html", "text/html; charset=utf-8"]],
  ["/assets/app.css", ["./public/assets/app.css", "text/css; charset=utf-8"]],
  ["/assets/app.js", ["./public/assets/app.js", "text/javascript; charset=utf-8"]],
  ["/items.json", ["./public/items.json", "application/json; charset=utf-8"]],
  ["/favicon.svg", ["./public/favicon.svg", "image/svg+xml"]],
  ["/privacy.html", ["./public/privacy.html", "text/html; charset=utf-8"]],
  ["/support.html", ["./public/support.html", "text/html; charset=utf-8"]],
  ["/admin.html", ["./public/admin.html", "text/html; charset=utf-8"]],
  ["/assets/support.js", ["./public/assets/support.js", "text/javascript; charset=utf-8"]],
  ["/assets/admin.js", ["./public/assets/admin.js", "text/javascript; charset=utf-8"]]
]);

async function readJsonBody(req, res) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 96 * 1024) {
      res.writeHead(413, { ...SECURITY_HEADERS, "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Request terlalu besar." }));
      return null;
    }
    chunks.push(chunk);
  }
  if (size === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    res.writeHead(400, { ...SECURITY_HEADERS, "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "JSON tidak valid." }));
    return null;
  }
}

const server = createServer(async (req, res) => {
  const parsedUrl = new URL(req.url || "/", "http://127.0.0.1");
  const pathname = parsedUrl.pathname;
  req.query = Object.fromEntries(parsedUrl.searchParams.entries());
  const apiHandlers = {
    "/api/health": handleHealth,
    "/api/assessment": handleAssessment,
    "/api/delete": handleDelete,
    "/api/cleanup": handleCleanup,
    "/api/draft": handleDraft,
    "/api/participant": handleParticipantRights,
    "/api/support": handleSupport,
    "/api/admin": handleAdmin
  };

  if (apiHandlers[pathname]) {
    if (req.method !== "GET") {
      const contentType = String(req.headers["content-type"] || "");
      if (!contentType.toLowerCase().includes("application/json")) {
        res.writeHead(415, { ...SECURITY_HEADERS, "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Content-Type harus application/json." }));
        return;
      }
      req.body = await readJsonBody(req, res);
      if (req.body === null) return;
    }
    await apiHandlers[pathname](req, res);
    return;
  }

  const asset = assets.get(pathname);
  if (!asset || (req.method !== "GET" && req.method !== "HEAD")) {
    res.writeHead(404, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  try {
    const content = await readFile(asset[0]);
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "Content-Type": asset[1],
      "Cache-Control": pathname.endsWith(".json") ? "no-store" : "public, max-age=300"
    });
    if (req.method === "HEAD") res.end();
    else res.end(content);
  } catch {
    res.writeHead(500, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
    res.end("Application asset unavailable");
  }
});

server.listen(port, "127.0.0.1", () => {
  const address = server.address();
  const actualPort = address && typeof address === "object" ? address.port : port;
  process.stdout.write(`Bazi Intelligence local preview: http://127.0.0.1:${actualPort}\n`);
});
