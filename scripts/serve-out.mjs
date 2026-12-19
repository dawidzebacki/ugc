// Minimal static server for the `out/` export (used by Playwright and Lighthouse CI).
// Usage: node scripts/serve-out.mjs [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve("out");
const port = Number(process.argv[2] ?? 3100);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

async function resolveFile(pathname) {
  const clean = normalize(decodeURIComponent(pathname)).replace(
    /^(\.\.[/\\])+/,
    "",
  );
  const target = join(root, clean);
  if (!target.startsWith(root)) return null;
  const candidates = [target, join(target, "index.html"), `${target}.html`];
  for (const file of candidates) {
    const info = await stat(file).catch(() => null);
    if (info?.isFile()) return file;
  }
  return null;
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? "/", "http://localhost");
  const file = await resolveFile(pathname);
  const status = file ? 200 : 404;
  const body = await readFile(file ?? join(root, "404.html")).catch(() => null);
  if (!body) {
    res.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }
  const type = types[extname(file ?? "404.html")] ?? "application/octet-stream";
  res.writeHead(status, { "content-type": type }).end(body);
}).listen(port, () =>
  console.log(`Serving out/ on http://localhost:${port} (Ready)`),
);
