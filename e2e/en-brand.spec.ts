import { expect, test } from "@playwright/test";

test("EN home has English copy, one h1 and lang=en", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Videos that look like a tip from a friend",
  );
  await expect(
    page.getByRole("heading", { level: 2, name: "Working together" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: /^Copy/ }).first(),
  ).toBeVisible();
  // Records stay separate in English too.
  const text = await page.locator("main").innerText();
  expect(text).not.toMatch(/540\s*kg (powerlifting )?total (as|in)/i);
  expect(text).toContain("170 / 140 / 230");
});

test("EN: filters, player and aria-live speak English", async ({ page }) => {
  await page.goto("/en/");
  await page.getByRole("button", { name: "Running", exact: true }).click();
  await expect(page).toHaveURL(/nisza=running/);
  await page.getByRole("button", { name: /^Play: Placeholder 03/ }).click();
  const live = page.getByRole("dialog").locator("[aria-live=polite]");
  await expect(live).toContainText("Video 1 of 1: Placeholder 03");
  await page.keyboard.press("Escape");
});

test("EN anchors point at existing sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "anchors live in the mobile menu");
  await page.goto("/en/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const id of ["filmy", "dlaczego-ja", "wspolpraca", "kontakt"]) {
    await expect(nav.locator(`a[href="#${id}"]`)).toBeVisible();
  }
  await expect(
    nav.getByRole("link", { name: "Working together" }),
  ).toBeVisible();
});

test("brand page (PL): greeting, ideas, noindex, niche leads the filters", async ({
  page,
}) => {
  await page.goto("/dla/przykladowa-marka/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Cześć, Przykładowa Marka. Ta strona jest dla Was.",
  );
  await expect(
    page.getByRole("heading", { level: 2, name: /2 pomysły na film o/ }),
  ).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  const firstNiche = page
    .getByRole("group", { name: "Nisza" })
    .getByRole("button")
    .nth(1);
  await expect(firstNiche).toHaveText("Bieganie");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
});

test("brand page (EN) is its own page and switches to the PL sibling", async ({
  page,
}) => {
  await page.goto("/en/for/przykladowa-marka/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Hi Przykładowa Marka. This page is for you.",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.getByRole("link", { name: "PL, wersja polska" }).click();
  await expect(page).toHaveURL(/\/dla\/przykladowa-marka\/$/);
  await page.getByRole("link", { name: "EN, English version" }).click();
  await expect(page).toHaveURL(/\/en\/for\/przykladowa-marka\/$/);
});

test("every analytics event on a brand page carries the brand slug", async ({
  page,
}) => {
  await page.addInitScript(() => {
    (window as unknown as { __ev: unknown[] }).__ev = [];
    window.addEventListener("ugc:track", (e) =>
      (window as unknown as { __ev: unknown[] }).__ev.push(
        (e as CustomEvent).detail,
      ),
    );
  });
  await page.goto("/dla/przykladowa-marka/");
  await page.getByRole("button", { name: /^Odtwórz: Placeholder 01/ }).click();
  await page.keyboard.press("Escape");
  const events = await page.evaluate(
    () =>
      (
        window as unknown as {
          __ev: { event: string; props: Record<string, unknown> }[];
        }
      ).__ev,
  );
  const names = events.map((e) => e.event);
  expect(names).toContain("brand_page_view");
  expect(names).toContain("video_open");
  for (const e of events) expect(e.props.brand).toBe("przykladowa-marka");
});

test("plain home page events carry no brand", async ({ page }) => {
  await page.addInitScript(() => {
    (window as unknown as { __ev: unknown[] }).__ev = [];
    window.addEventListener("ugc:track", (e) =>
      (window as unknown as { __ev: unknown[] }).__ev.push(
        (e as CustomEvent).detail,
      ),
    );
  });
  await page.goto("/");
  await page.getByRole("button", { name: /^Odtwórz: Placeholder 02/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const events = await page.evaluate(
    () =>
      (
        window as unknown as {
          __ev: { event: string; props: Record<string, unknown> }[];
        }
      ).__ev,
  );
  expect(events.map((e) => e.event)).toContain("video_open");
  expect(events.map((e) => e.event)).not.toContain("brand_page_view");
  for (const e of events) expect(e.props.brand).toBeUndefined();
});

test("brand pages are not linked from the home page", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href*="/dla/"], a[href*="/for/"]')).toHaveCount(
    0,
  );
});
