import { expect, test } from "@playwright/test";

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 1280, height: 650 },
  { width: 390, height: 844 },
]) {
  test(`career statement stays sticky and reveals words in both scroll directions at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/career");
    await page.evaluate(() => document.fonts.ready);

    const track = page.locator("#career-team");
    const panel = track.locator(":scope > div");
    const words = track.locator("[data-highlighted]");
    const highlightedWords = track.locator('[data-highlighted="true"]');
    const { start, distance } = await track.evaluate((element) => ({
      start: element.getBoundingClientRect().top + window.scrollY,
      distance: element.clientHeight - element.firstElementChild!.clientHeight,
    }));
    expect(distance).toBeGreaterThan(0);

    let previousCount = 0;
    for (const progress of [0.1, 0.45, 0.8]) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        start + distance * progress,
      );
      await expect.poll(() => highlightedWords.count()).toBeGreaterThan(previousCount);
      await expect
        .poll(() => panel.evaluate((element) => Math.abs(element.getBoundingClientRect().top)))
        .toBeLessThan(1);
      previousCount = await highlightedWords.count();
    }

    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      start + distance * 0.35,
    );
    await expect.poll(() => highlightedWords.count()).toBeLessThan(previousCount);

    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      start + distance + 2,
    );
    await expect(highlightedWords).toHaveCount(await words.count());
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      start + distance + 100,
    );
    await expect
      .poll(() => panel.evaluate((element) => element.getBoundingClientRect().top))
      .toBeLessThan(-90);
  });
}

test("reduced motion shows the full statement without a sticky scroll track", async ({ page }) => {
  await page.goto("/career");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const track = page.locator("#career-team");
  const panel = track.locator(":scope > div");
  await expect(panel).toHaveCSS("position", "static");
  expect(await track.evaluate((element) => element.clientHeight)).toBe(
    await panel.evaluate((element) => element.clientHeight),
  );
  for (const word of await track.locator("[data-highlighted]").all()) {
    await expect(word).toHaveCSS("color", "rgb(15, 15, 15)");
  }
});

test("the careers email can be copied and includes the application subject", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/career");
  const application = page.locator("#contact");
  await application.getByRole("button", { name: "Copy email address" }).click();
  await expect(application.getByRole("status")).toHaveText("Email address copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("career@decofice.com");

  const href = await application.getByRole("link", { name: "Write An Email" }).getAttribute("href");
  const email = new URL(href!);
  expect(email.protocol).toBe("mailto:");
  expect(email.pathname).toBe("career@decofice.com");
  expect(email.searchParams.get("subject")).toBe("Job Application - [Your Role] - [Your Name]");
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "Career", exact: true }),
  ).toHaveAttribute("href", "/career");
});

test("clipboard failure gives a useful fallback", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async () => Promise.reject(new Error("Clipboard unavailable")) },
    });
  });
  await page.goto("/career");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.locator("#contact").getByRole("status")).toHaveText(
    "Couldn’t copy. Select the email address to copy it.",
  );
});

test("all five career sections and footer fit desktop, tablet and mobile", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const width of [1440, 986, 768, 600, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/career");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("main > section")).toHaveCount(5);
    await expect(page.locator("#career-values li")).toHaveCount(4);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }

  for (const image of await page.locator("#career-values img, #contact img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0),
      )
      .toBe(true);
  }

  expect(errors).toEqual([]);
});
