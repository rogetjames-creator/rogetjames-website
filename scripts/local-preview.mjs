// Local preview of the BUILT site (dist/) with real photos, for James to check
// on localhost before anything is published. Never deployed.
//
//   node scripts/local-preview.mjs [port]      (default 4322)
//
// What the live host does that a plain file server can't, done here:
//  - /perth -> perth.html, /screens/uro -> screens/uro.html (clean addresses)
//  - /.netlify/images?url=/images/x.jpg and /img/w800/x.jpg -> the photo file
//    itself (Netlify's resizing service only exists online)
//  - /api/* -> fetched from the live site, so uploaded photos appear too
import { createServer } from "http";
import { readFileSync, existsSync, statSync } from "fs";
import { resolve, join, extname, dirname } from "path";
import { fileURLToPath } from "url";

const DIST = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const PORT = Number(process.argv[2]) || 4322;
const LIVE = "https://rogetjames.com";
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".mjs": "application/javascript",
  ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif",
  ".ico": "image/x-icon", ".txt": "text/plain", ".xml": "application/xml", ".pdf": "application/pdf",
  ".mp4": "video/mp4", ".webm": "video/webm", ".woff": "font/woff", ".woff2": "font/woff2",
};

function fileFor(path) {
  const tries = [path, path + ".html", join(path, "index.html")];
  for (const t of tries) {
    const f = join(DIST, t);
    if (f.startsWith(DIST) && existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  let path = decodeURIComponent(url.pathname);

  if (path.startsWith("/api/") || path.startsWith("/.netlify/functions/")) {
    try {
      const r = await fetch(LIVE + req.url, { method: req.method === "GET" ? "GET" : "GET" });
      res.writeHead(r.status, { "Content-Type": r.headers.get("content-type") || "application/json" });
      res.end(Buffer.from(await r.arrayBuffer()));
    } catch { res.writeHead(502); res.end(); }
    return;
  }
  if (path === "/.netlify/images") path = url.searchParams.get("url") || "/";
  const m = path.match(/^\/img\/w\d+(\/.*)$/);
  if (m) path = "/images" + m[1];
  if (path === "/") path = "/index.html";

  const f = fileFor(path);
  if (!f) { res.writeHead(404); res.end("Not found"); return; }
  res.writeHead(200, { "Content-Type": TYPES[extname(f).toLowerCase()] || "application/octet-stream" });
  res.end(readFileSync(f));
}).listen(PORT, () => console.log(`Local preview: http://localhost:${PORT}/`));
