// Renders the Open Graph images (1200 x 630) with the site's own fonts and Dawid's photo.
// Output: public/og-pl.jpg and public/og-en.jpg (committed; re-run after changing copy or photo).
// Usage: node scripts/make-og.mjs   (PW_CHANNEL=msedge reuses the installed Edge)
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { ROOT } from "./lib/media.mjs";

const fonts = join(ROOT, "node_modules", "@fontsource-variable");
const url = (...p) => pathToFileURL(join(...p)).href;
const photo = url(ROOT, "public", "images", "dawid-kira-960.webp");

const pages = {
  // DRAFT copy: same wording as the hero headline.
  pl: {
    top: "Sport, outdoor, tech.",
    sub: "Filmy, które wyglądają jak polecenie od kumpla.",
  },
  en: {
    top: "Sport, outdoor, tech.",
    sub: "Videos that look like a tip from a friend.",
  },
};

const html = ({ top, sub }) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:A;font-weight:100 900;font-stretch:62% 125%;src:url(${url(fonts, "archivo", "files", "archivo-latin-standard-normal.woff2")});unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC}
@font-face{font-family:A;font-weight:100 900;font-stretch:62% 125%;src:url(${url(fonts, "archivo", "files", "archivo-latin-ext-standard-normal.woff2")});unicode-range:U+0100-02BA,U+1E00-1EFF}
@font-face{font-family:M;font-weight:100 900;src:url(${url(fonts, "geist-mono", "files", "geist-mono-latin-wght-normal.woff2")})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0c0d0c;color:#f1f0ea;display:flex;font-family:A}
.l{flex:1;padding:56px 48px 56px 64px;display:flex;flex-direction:column;justify-content:space-between}
.tag{font:500 22px M;letter-spacing:.08em;text-transform:uppercase;color:#a6a9a1}
h1{font-stretch:75%;font-weight:800;text-transform:uppercase;font-size:104px;line-height:.92}
p{font-size:34px;line-height:1.25;color:#a6a9a1;margin-top:24px;font-weight:500}
.chip{display:inline-block;font:600 22px M;letter-spacing:.08em;color:#0c0d0c;background:#d4ff3d;padding:10px 16px}
.r{width:520px;height:630px;position:relative;padding:36px 36px 36px 0}
.r img{width:484px;height:558px;object-fit:cover;object-position:50% 20%;display:block}
.c{position:absolute;width:44px;height:44px;border:0 solid #d4ff3d}
</style><body>
<div class="l"><div class="tag">Dawid Zębacki</div><div><h1>${top}</h1><p>${sub}</p></div><div><span class="chip">UGC · SPORT · OUTDOOR · TECH</span></div></div>
<div class="r"><img src="${photo}"><span class="c" style="left:-8px;top:28px;border-top-width:4px;border-left-width:4px"></span><span class="c" style="right:28px;top:28px;border-top-width:4px;border-right-width:4px"></span><span class="c" style="left:-8px;bottom:28px;border-bottom-width:4px;border-left-width:4px"></span><span class="c" style="right:28px;bottom:28px;border-bottom-width:4px;border-right-width:4px"></span></div>
</body>`;

const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL || undefined,
});
for (const [lang, copy] of Object.entries(pages)) {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  // Load from a file:// page so the font and photo files (file://) are allowed.
  const file = join(mkdtempSync(join(tmpdir(), "ugc-og-")), `${lang}.html`);
  writeFileSync(file, html(copy));
  await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const out = join(ROOT, "public", `og-${lang}.jpg`);
  await page.screenshot({ path: out, type: "jpeg", quality: 86 });
  console.log(`wrote ${out}`);
}
await browser.close();
