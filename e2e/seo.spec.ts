import { expect, test } from "@playwright/test";

test("home pages have title, description, canonical, hreflang, OG and Twitter tags", async ({
  page,
}) => {
  for (const [path, lang, og] of [
    ["/", "pl", "/og-pl.jpg"],
    ["/en/", "en", "/og-en.jpg"],
  ] as const) {
    await page.goto(path);
    await expect(page).toHaveTitle(/Dawid Zębacki/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /.{40,}/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new RegExp(`${path}$`),
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="pl"]'),
    ).toHaveAttribute("href", /\/$/);
    await expect(
      page.locator('link[rel="alternate"][hreflang="en"]'),
    ).toHaveAttribute("href", /\/en\/$/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new RegExp(`${og}$`),
    );
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      "content",
      lang === "pl" ? "pl_PL" : "en_US",
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0); // indexable
  }
});

test("Open Graph images are 1200 x 630 and reachable", async ({ request }) => {
  for (const lang of ["pl", "en"]) {
    const res = await request.get(`/og-${lang}.jpg`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/jpeg");
    const buf = await res.body();
    // JPEG SOF0/SOF2 marker holds height then width.
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) break;
      const marker = buf[i + 1];
      if (marker === 0xc0 || marker === 0xc2) {
        expect(buf.readUInt16BE(i + 5)).toBe(630);
        expect(buf.readUInt16BE(i + 7)).toBe(1200);
        return;
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
    throw new Error("no SOF marker");
  }
});

test("JSON-LD Person on home pages, none on brand pages", async ({ page }) => {
  await page.goto("/");
  const raw = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  const data = JSON.parse(raw!);
  expect(data["@type"]).toBe("Person");
  expect(data.name).toBe("Dawid Zębacki");
  expect(data.sameAs).toContain("https://zebacki.pl");
  await page.goto("/dla/przykladowa-marka/");
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(
    0,
  );
});

test("sitemap lists the two home pages only; robots points to it", async ({
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://ugc.zebacki.pl/</loc>");
  expect(sitemap).toContain("<loc>https://ugc.zebacki.pl/en/</loc>");
  expect(sitemap).not.toMatch(/\/dla\/|\/for\/|styleguide/);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://ugc.zebacki.pl/sitemap.xml");
});

test("brand pages are noindex and not in the sitemap", async ({ page }) => {
  for (const path of [
    "/dla/przykladowa-marka/",
    "/en/for/przykladowa-marka/",
  ]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  }
});
