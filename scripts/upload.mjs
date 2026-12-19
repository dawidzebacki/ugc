// Usage: node --env-file=.env.local scripts/upload.mjs <slug>
// Uploads public/media-dev/<slug>/* to Bunny Storage.
// Docs (read 2026-12-19): https://bunny.net/docs/storage/http.md
//   PUT https://{host}/{zone}/{path}/{file}, header `AccessKey: <storage zone password>`,
//   success = 201. Host: storage.bunnycdn.com (default region) or a regional prefix, e.g. uk.storage.bunnycdn.com.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { MEDIA_DEV } from "./lib/media.mjs";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node --env-file=.env.local scripts/upload.mjs <slug>");
  process.exit(1);
}
const {
  BUNNY_STORAGE_ZONE: zone,
  BUNNY_STORAGE_HOST: host,
  BUNNY_STORAGE_KEY: key,
} = process.env;
const missing = Object.entries({
  BUNNY_STORAGE_ZONE: zone,
  BUNNY_STORAGE_HOST: host,
  BUNNY_STORAGE_KEY: key,
})
  .filter(([, v]) => !v)
  .map(([k]) => k);
if (missing.length) {
  console.error(`Missing in .env.local: ${missing.join(", ")}`);
  process.exit(1);
}
const dir = join(MEDIA_DEV, slug);
if (!existsSync(dir)) {
  console.error(
    `No files for "${slug}" in ${dir}. Run scripts/encode.mjs first.`,
  );
  process.exit(1);
}

const types = {
  ".mp4": "video/mp4",
  ".avif": "image/avif",
  ".webp": "image/webp",
};
let failed = 0;
for (const file of readdirSync(dir)) {
  const body = readFileSync(join(dir, file));
  const res = await fetch(`https://${host}/${zone}/${slug}/${file}`, {
    method: "PUT",
    headers: {
      AccessKey: key,
      "Content-Type": types[extname(file)] ?? "application/octet-stream",
      Checksum: createHash("sha256").update(body).digest("hex").toUpperCase(),
    },
    body,
  });
  if (res.status === 201)
    console.log(`ok   ${slug}/${file} (${(body.length / 1024).toFixed(0)} KB)`);
  else {
    failed++;
    console.error(
      `FAIL ${slug}/${file}: HTTP ${res.status} ${await res.text()}`,
    );
  }
}
process.exit(failed ? 1 : 0);
