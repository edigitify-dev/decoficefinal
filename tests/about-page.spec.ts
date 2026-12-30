import { expect, test } from "@playwright/test";

test("About sections and the homepage CTA fit desktop, tablet and mobile screens", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const width of [1440, 986, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/about-us");
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveTitle("About Us | Decofice");
    await expect(page.locator("main > section")).toHaveCount(8);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Rooted In India.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (element: HTMLImageElement) => element.complete && element.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
  }

  expect(errors).toEqual([]);
});

test("promises open one panel at a time with mouse and keyboard", async ({ page }) => {
  await page.goto("/about-us");
  const section = page.locator("#our-promise");
  const buttons = section.getByRole("button");
  await expect(buttons).toHaveCount(4);
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "true");

  for (let index = 1; index < 4; index++) {
    await buttons.nth(index).click();
    await expect(buttons.nth(index - 1)).toHaveAttribute("aria-expanded", "false");
    await expect(buttons.nth(index)).toHaveAttribute("aria-expanded", "true");
    await expect(section.getByRole("region")).toHaveCount(1);
  }

  await buttons.nth(3).press("Enter");
  await expect(buttons.nth(3)).toHaveAttribute("aria-expanded", "false");
  await expect(section.getByRole("region")).toHaveCount(0);
  await buttons.nth(0).press("Space");
  await expect(buttons.nth(0)).toHaveAttribute("aria-expanded", "true");
  await expect(section.getByRole("region")).toHaveCount(1);
});

test("About navigation and story link work on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about-us");
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  const aboutLink = page
    .locator("header")
    .getByRole("navigation")
    .getByRole("link", { name: "About Us" });
  await expect(aboutLink).toHaveAttribute("aria-current", "page");
  await aboutLink.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("link", { name: "Our Story", exact: true }).click();
  await expect(page).toHaveURL(/\/about-us#our-story$/);
  await expect(
    page.locator("header").getByRole("link", { name: "Contact Us", exact: true }),
  ).toHaveAttribute("href", "/contact-us");
});

test("promise panels animate their height and respect reduced motion", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/about-us");
    await page.evaluate(() => document.fonts.ready);
    const panel = page.locator("#promise-panel-1");
    await page.locator("#promise-trigger-1").click();

    const { heights, fullHeight } = await panel.evaluate(async (element) => {
      const heights: number[] = [];
      const finish = performance.now() + 600;
      while (performance.now() < finish) {
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        heights.push(element.getBoundingClientRect().height);
      }
      return { heights, fullHeight: element.getBoundingClientRect().height };
    });

    expect(fullHeight).toBeGreaterThan(0);
    expect(heights.some((height) => height > 1 && height < fullHeight - 1)).toBe(true);
    await expect(page.locator("#promise-panel-0")).toHaveAttribute("aria-hidden", "true");
    await expect
      .poll(() =>
        page
          .locator("#promise-panel-0")
          .evaluate((element) => element.getBoundingClientRect().height),
      )
      .toBe(0);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator("#promise-trigger-0").click();
    await expect(panel).toHaveAttribute("aria-hidden", "true");
    await expect
      .poll(() => panel.evaluate((element) => element.getBoundingClientRect().height))
      .toBe(0);
    const durations = await panel.evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    );
    expect(durations.split(",").every((duration) => parseFloat(duration) <= 0.001)).toBe(true);
  }
});

test("homepage CTA and footer are connected on the About page", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/about-us");
    const contact = page.locator("#contact");
    await expect(contact).toHaveText(/Have A Space\s*In Mind\?/);
    const enquiry = contact.getByRole("button", { name: "Submit Your Enquiry" });
    await enquiry.click();
    const dialog = page.getByRole("dialog", { name: "Tell us about your space." });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();

    const footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute(
      "href",
      "/projects",
    );
    await expect(footer.getByRole("link", { name: "Contact Us", exact: true })).toHaveAttribute(
      "href",
      "#contact",
    );
    await expect(footer.getByRole("link", { name: "Decofice home" })).toHaveAttribute("href", "/");
  }
});
