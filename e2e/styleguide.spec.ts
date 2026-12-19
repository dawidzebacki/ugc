import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("styleguide swatches match the hex values printed next to them", async ({
  page,
}) => {
  await page.goto("/styleguide/");
  const swatches = page.locator("[data-swatch]");
  const count = await swatches.count();
  expect(count).toBeGreaterThan(10);
  for (let i = 0; i < count; i++) {
    const { hex, rgb } = await swatches.nth(i).evaluate((el) => ({
      hex: (el as HTMLElement).dataset.hex!,
      rgb: getComputedStyle(el).backgroundColor,
    }));
    const [r, g, b] = [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
    expect(rgb).toBe(`rgb(${r}, ${g}, ${b})`);
  }
});

test("axe: /styleguide/ has no WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/styleguide/");
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished)),
  );
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target.join(" ")),
    })),
  ).toEqual([]);
});

test("styleguide respects prefers-reduced-motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/styleguide/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
