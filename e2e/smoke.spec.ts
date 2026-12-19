import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", lang: "pl" },
  { path: "/en/", lang: "en" },
  { path: "/dla/przykladowa-marka/", lang: "pl" },
  { path: "/en/for/przykladowa-marka/", lang: "en" },
  { path: "/styleguide/", lang: "pl" },
];

for (const { path, lang } of routes) {
  test(`${path} loads with one h1, lang=${lang} and no console errors`, async ({
    page,
  }) => {
    const problems: string[] = [];
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() === "error") problems.push(`console: ${m.text()}`);
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    expect(problems).toEqual([]);
  });
}

test("unknown route shows the bilingual 404 with status 404", async ({
  page,
}) => {
  const response = await page.goto("/nie-ma-takiej-strony/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("skip link is the first tab stop and jumps to main", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Przejdź do treści" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("language switcher links PL and EN", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "EN, English version" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "PL, wersja polska" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pl");
});

test("pages declare canonical and hreflang alternates", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/en\/$/,
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="pl"]'),
  ).toHaveAttribute("href", /\/$/);
});
