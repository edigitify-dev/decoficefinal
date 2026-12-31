import { expect, test } from "@playwright/test";

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 1280, height: 650 },
  { width: 1180, height: 540 },
  { width: 390, height: 844 },
]) {
  test(`NRI overview stays centered while the statement highlights at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/nri");
    await page.evaluate(() => document.fonts.ready);

    const overview = page.getByRole("region", { name: "Building in India from abroad" });
    const panel = overview.locator(":scope > div");
    const letters = overview.locator("[data-highlighted]");
    const highlightedLetters = overview.locator('[data-highlighted="true"]');
    await expect(letters.first()).toHaveText("D");
    await expect(letters.first()).toHaveCSS("color", "rgb(214, 214, 214)");
    await expect(highlightedLetters).toHaveCount(0);

    const letterCount = await letters.count();
    const { start, distance } = await overview.evaluate((element) => ({
      start: element.getBoundingClientRect().top + window.scrollY,
      distance: element.clientHeight - element.firstElementChild!.clientHeight,
    }));
    expect(distance).toBeGreaterThan(0);

    for (const count of [1, Math.floor(letterCount / 2), 1, letterCount]) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        start + (distance * (count + 0.5)) / (letterCount + 1),
      );
      await expect(highlightedLetters).toHaveCount(count);
      const { panelTop, centerOffset } = await panel.evaluate((element) => {
        const servicesTop = element.querySelector("ul")!.getBoundingClientRect().top;
        const metricsBottom = element.querySelector("dl")!.getBoundingClientRect().bottom;
        return {
          panelTop: element.getBoundingClientRect().top,
          centerOffset: (servicesTop + metricsBottom - window.innerHeight) / 2,
        };
      });
      expect(panelTop).toBeCloseTo(0, 0);
      expect(centerOffset).toBeCloseTo(0, 0);
      await expect(letters.nth(count - 1)).toHaveCSS("color", "rgb(15, 15, 15)");
      if (count < letterCount) {
        await expect(letters.nth(count)).toHaveCSS("color", "rgb(214, 214, 214)");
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

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 390, height: 844 },
]) {
  test(`One Roof uses the homepage Services reveal and hold at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/nri");
    const panel = page.getByRole("region", { name: "Farmhouse services" });
    const architecture = panel.locator(".service-words--on-background .word-architecture");
    const photo = panel.locator(".services-photo");
    const scrollTo = (phase: number) =>
      panel.evaluate((element, phase) => {
        const trackTop = element.parentElement!.getBoundingClientRect().top;
        const panelHeight = element.getBoundingClientRect().height;
        window.scrollTo({
          top: window.scrollY + trackTop + phase * panelHeight,
          behavior: "instant",
        });
      }, phase);

    await scrollTo(0);
    await expect(panel.getByRole("heading", { name: "Every Discipline Under One Roof" })).toHaveCSS(
      "opacity",
      "1",
    );

    await scrollTo(0.6);
    await expect
      .poll(() =>
        photo.evaluate((element) => parseFloat(getComputedStyle(element).clipPath.slice(6))),
      )
      .toBeCloseTo(7, 1);

    await scrollTo(1.4);
    await expect(architecture).toHaveCSS("clip-path", "inset(0px 0% 0px 0px)");
    await expect(architecture).toBeInViewport({ ratio: 1 });
    await expect(photo).toHaveCSS("clip-path", "inset(14% 12% round 4px)");
    expect((await panel.boundingBox())!.y).toBe(0);

    await scrollTo(1.55);
    expect((await panel.boundingBox())!.y).toBeLessThan(0);
    await expect(
      page.getByRole("list", { name: "Farmhouse design and construction services" }),
    ).toBeInViewport();
  });
}
