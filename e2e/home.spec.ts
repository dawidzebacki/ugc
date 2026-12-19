import { expect, test } from "@playwright/test";

test("hero: featured film is inside the first screen on a phone (375 x 700)", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto("/");
  const frame = page
    .locator("#hero-h")
    .locator("xpath=ancestor::section")
    .locator("picture")
    .first();
  const box = await frame.boundingBox();
  expect(box).not.toBeNull();
  // At least the top half of the 9:16 frame must be visible without scrolling.
  expect(box!.y + box!.height / 2).toBeLessThan(700);
});

test("hero: e-mail is plain text next to a copy button", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("section[aria-labelledby=hero-h]");
  await expect(hero.getByText("Dawid.zebacki.media@gmail.com")).toBeVisible();
  await expect(hero.getByRole("button", { name: /^Kopiuj/ })).toBeVisible();
});

test("filters narrow the grid, set aria-pressed and write the URL without a reload", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator("#filmy li");
  await expect(cards).toHaveCount(6);

  const running = page.getByRole("button", { name: "Bieganie", exact: true });
  await expect(running).toHaveAttribute("aria-pressed", "false");
  await running.click();
  await expect(running).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/\?nisza=running/);
  await expect(page.locator("#filmy li")).toHaveCount(1);

  await page.getByRole("button", { name: "Wszystkie" }).first().click();
  await expect(page.locator("#filmy li")).toHaveCount(6);
  expect(page.url()).not.toContain("nisza");
});

test("filter state is restored from the URL", async ({ page }) => {
  await page.goto("/?nisza=tech&format=app-demo");
  await expect(page.locator("#filmy li")).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: "Tech i aplikacje", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("video cards are buttons named 'Odtwórz: <title>'", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: /^Odtwórz: Placeholder 01/ }),
  ).toBeVisible();
});

test("the hidden testimonials section is absent while the list is empty", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#opinie")).toHaveCount(0);
});

test("all anchors in the header point at existing sections", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Główna" });
  for (const id of ["filmy", "dlaczego-ja", "wspolpraca", "kontakt"]) {
    await expect(nav.locator(`a[href="#${id}"]`)).toBeVisible();
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("mobile menu opens with the keyboard and closes with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto("/");
  const btn = page.locator("button[aria-controls]");
  await btn.focus();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(btn).toHaveAccessibleName("Zamknij menu");
  await expect(page.getByRole("link", { name: "Współpraca" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(btn).toHaveAccessibleName("Menu");
});

test("km counter is decorative and grows while scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const km = page.locator(".km");
  await expect(km).toHaveAttribute("aria-hidden", "true");
  await expect(km).toHaveText("0,0 KM");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(km).toHaveText("5,0 KM");
});

test("reduced motion: no entrance animation and no autoplaying preview", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  const paused = await page.evaluate(
    () => document.querySelector("video")!.paused,
  );
  expect(paused).toBe(true);
});

test("records are never merged into one total", async ({ page }) => {
  await page.goto("/");
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/540\s*kg w trójboju/i);
  expect(text).toContain("170 / 140 / 230");
});
