import { expect, test } from "@playwright/test";

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 1280, height: 650 },
  { width: 390, height: 844 },
]) {
  test(`NRI overview highlights the entire statement in scroll order at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/nri");
    await page.evaluate(() => document.fonts.ready);

    const overview = page.getByRole("region", { name: "Building in India from abroad" });
    const words = overview.locator("[data-highlighted]");
    const highlightedWords = overview.locator('[data-highlighted="true"]');
    await expect(words.first()).toHaveText("Decofice");
    await expect(words.first()).toHaveCSS("color", "rgb(214, 214, 214)");
    await expect(highlightedWords).toHaveCount(0);

    const wordCount = await words.count();
    const { start, distance } = await overview.evaluate((element) => ({
      start: element.getBoundingClientRect().top + window.scrollY,
      distance: element.clientHeight - element.firstElementChild!.clientHeight,
    }));
    expect(distance).toBeGreaterThan(0);

    for (const count of [1, Math.floor(wordCount / 2), 1, wordCount]) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        start + (distance * (count + 0.5)) / (wordCount + 1),
      );
      await expect(highlightedWords).toHaveCount(count);
      await expect(words.nth(count - 1)).toHaveCSS("color", "rgb(15, 15, 15)");
      if (count < wordCount) {
        await expect(words.nth(count)).toHaveCSS("color", "rgb(214, 214, 214)");
      }
    }
  });
}

test("NRI overview shows all text immediately with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/nri");

  const overview = page.getByRole("region", { name: "Building in India from abroad" });
  await expect(overview.locator(":scope > div")).toHaveCSS("position", "static");
  for (const word of await overview.locator("[data-highlighted]").all()) {
    await expect(word).toHaveCSS("color", "rgb(15, 15, 15)");
  }
});
