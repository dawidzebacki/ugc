import { expect, test } from "@playwright/test";

async function showDetails(
  page: import("@playwright/test").Page,
  isMobile: boolean,
) {
  if (isMobile) await page.getByRole("button", { name: "Szczegóły" }).click();
}

const card = (page: import("@playwright/test").Page, n: string) =>
  page.getByRole("button", { name: new RegExp(`^Odtwórz: Placeholder ${n}`) });

test("card opens the player; Esc closes it and focus returns to the card", async ({
  page,
}) => {
  await page.goto("/");
  const first = card(page, "03");
  await first.scrollIntoViewIfNeeded();
  await first.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/\?film=placeholder-03/);
  await expect(dialog).toHaveAccessibleName(/Placeholder 03/);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page).not.toHaveURL(/film=/);
  await expect(card(page, "03")).toBeFocused();
});

test("arrow keys change the film and the change is announced politely", async ({
  page,
}) => {
  await page.goto("/");
  await card(page, "01").click();
  const dialog = page.getByRole("dialog");
  const live = dialog.locator("[aria-live=polite]");
  await expect(live).toContainText("Film 1 z 6");
  await page.keyboard.press("ArrowRight");
  await expect(live).toContainText("Film 2 z 6: Placeholder 02");
  await expect(page).toHaveURL(/film=placeholder-02/);
  await page.keyboard.press("ArrowLeft");
  await expect(live).toContainText("Film 1 z 6");
  await page.keyboard.press("Escape");
  await expect(card(page, "01")).toBeFocused();
});

test("navigation follows the current filter", async ({ page }) => {
  await page.goto("/?nisza=tech");
  await card(page, "05").click();
  const live = page.getByRole("dialog").locator("[aria-live=polite]");
  await expect(live).toContainText("Film 1 z 2");
  await page.keyboard.press("ArrowRight");
  await expect(live).toContainText("Film 2 z 2: Placeholder 06");
});

test("deep link ?film= opens the player on load", async ({ page }) => {
  await page.goto("/?film=placeholder-04");
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveAccessibleName(/Placeholder 04/);
});

test("focus stays trapped inside the dialog", async ({ page }) => {
  await page.goto("/");
  await card(page, "01").click();
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(
      () => !!document.activeElement?.closest("dialog"),
    );
    expect(inside).toBe(true);
  }
});

test("hook variants switch between films of the same group", async ({
  page,
  isMobile,
}) => {
  await page.goto("/?film=placeholder-01");
  await showDetails(page, isMobile);
  const group = page.getByRole("group", { name: "Warianty hooka" });
  await expect(group.getByRole("button", { name: /A,/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await group.getByRole("button", { name: /B,/ }).click();
  await expect(page.getByRole("dialog")).toHaveAccessibleName(/Placeholder 02/);
});

test("the browser Back button closes the player", async ({ page }) => {
  await page.goto("/");
  await card(page, "02").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("'similar film' is a mailto with the title in the subject", async ({
  page,
  isMobile,
}) => {
  await page.goto("/?film=placeholder-03");
  await showDetails(page, isMobile);
  await expect(
    page.getByRole("link", { name: "Chcę podobny film" }),
  ).toHaveAttribute(
    "href",
    /^mailto:.+\?subject=UGC%3A%20podobny%20do%20Placeholder%2003/,
  );
});

test("reduced motion: card previews never start", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await card(page, "03").hover();
  await page.waitForTimeout(800);
  const started = await page.evaluate(
    () =>
      [...document.querySelectorAll("#filmy video")].filter((v) =>
        v.getAttribute("src"),
      ).length,
  );
  expect(started).toBe(0);
});

test("desktop: hovering a card plays one preview", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "hover is a desktop behaviour");
  await page.goto("/");
  await card(page, "03").hover();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          [...document.querySelectorAll("#filmy video")].filter(
            (v) => !(v as HTMLVideoElement).paused,
          ).length,
      ),
    )
    .toBe(1);
});

test("phone: at most 2 previews play at once", async ({ page, isMobile }) => {
  test.skip(!isMobile, "viewport preview is a touch behaviour");
  await page.goto("/");
  await page.locator("#filmy").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(1500);
  const playing = await page.evaluate(
    () =>
      [...document.querySelectorAll("#filmy video")].filter(
        (v) => !(v as HTMLVideoElement).paused,
      ).length,
  );
  expect(playing).toBeGreaterThanOrEqual(1);
  expect(playing).toBeLessThanOrEqual(2);
});

test("phone: swipe up goes to the next film", async ({ page, isMobile }) => {
  test.skip(!isMobile, "swipe is a touch behaviour");
  await page.goto("/?film=placeholder-01");
  const live = page.getByRole("dialog").locator("[aria-live=polite]");
  await expect(live).toContainText("Film 1 z 6");
  const cdp = await page.context().newCDPSession(page);
  const x = 180;
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y: 500 }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x, y: 380 }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(live).toContainText("Film 2 z 6");
});

test("grid loads without layout shift (grid CLS = 0, page CLS < 0.1)", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const w = window as unknown as { __grid: number; __page: number };
    w.__grid = 0;
    w.__page = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as unknown as {
        value: number;
        hadRecentInput: boolean;
        sources?: { node?: Node }[];
      }[]) {
        if (e.hadRecentInput) continue;
        w.__page += e.value;
        const inGrid = e.sources?.some(
          (s) => s.node && document.querySelector("#filmy")?.contains(s.node),
        );
        if (inGrid) w.__grid += e.value;
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/");
  await page.locator("#filmy").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const { g, p } = await page.evaluate(() => {
    const w = window as unknown as { __grid: number; __page: number };
    return { g: w.__grid, p: w.__page };
  });
  expect(g).toBe(0);
  // The remaining page-level shift is the web-font swap in the header and hero text.
  expect(p).toBeLessThan(0.1);
});
