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
    await expect(page.locator("main > section")).toHaveCount(9);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Rooted In India.");
    const teamHeading = await page.locator("#meet-the-team-title").boundingBox();
    const principlesHeading = await page.locator("#principles-title").boundingBox();
    expect(teamHeading!.x).toBeCloseTo(principlesHeading!.x, 1);
    const headingSize = await page
      .locator("#teams-title")
      .evaluate((heading) => getComputedStyle(heading).fontSize);
    const paragraphSize = await page
      .locator("#our-teams p")
      .first()
      .evaluate((paragraph) => getComputedStyle(paragraph).fontSize);
    await expect(page.locator("#meet-the-team-title")).toHaveCSS("font-size", headingSize);
    const teamLineHeight = await page
      .locator("#meet-the-team-title")
      .evaluate((heading) => parseFloat(getComputedStyle(heading).lineHeight));
    expect(teamHeading!.height / teamLineHeight).toBeCloseTo(2, 1);
    await expect(page.locator("#meet-the-team p").first()).toHaveCSS("font-size", paragraphSize);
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

test("the floor plan draws on scroll below the growth section", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/about-us");
  await page.evaluate(() => document.fonts.ready);
  const team = page.locator("#our-growth + #meet-the-team");
  await expect(team.getByRole("heading")).toHaveText("Meet Us in the Margins");
  await expect(team.getByText("The team", { exact: true })).toHaveCount(0);
  await expect(team).toHaveCSS("background-color", "rgb(234, 234, 234)");
  const globalFont = await page
    .locator("body")
    .evaluate((body) => getComputedStyle(body).fontFamily);
  await expect(team.locator("svg text").nth(1)).toHaveCSS("font-family", globalFont);

  const panel = team.locator(":scope > div");
  const planLine = team.locator('svg [pathLength="1"]').first();
  const getDashOffset = () =>
    planLine.evaluate((line) =>
      parseFloat(getComputedStyle(line).strokeDashoffset.replace("calc(", "")),
    );
  const clientNote = team.locator("svg g").filter({ hasText: "THE CLIENT" }).first();
  const lastNote = team.locator("svg g").filter({ hasText: "STRUCTURAL CONSULTANT" }).first();
  const meetingLink = team.getByRole("link", { name: "Meet the team in person" });
  const brandColor = await page
    .getByRole("link", { name: "Our Story", exact: true })
    .evaluate((link) => getComputedStyle(link).backgroundColor);
  await expect(meetingLink).toHaveCSS("background-color", brandColor);
  await expect(team.getByText("the Margins", { exact: true })).toHaveCSS("color", brandColor);
  const scrollTo = (progress: number) =>
    team.evaluate((element, progress) => {
      const bounds = element.getBoundingClientRect();
      const distance = bounds.height - element.firstElementChild!.getBoundingClientRect().height;
      window.scrollTo({
        top: window.scrollY + bounds.top + distance * progress,
        behavior: "instant",
      });
    }, progress);

  await expect(panel).toHaveCSS("position", "sticky");
  await expect(panel).toHaveCSS("min-height", "792px");
  const pinDistance = await team.evaluate(
    (element) => element.clientHeight - element.firstElementChild!.clientHeight,
  );
  expect(pinDistance).toBe(1260);
  await scrollTo(0);
  await expect.poll(getDashOffset).toBeCloseTo(1, 2);
  await scrollTo(0.25);
  await expect.poll(getDashOffset).toBeCloseTo(0.4, 1);
  await scrollTo(0.5);
  await expect.poll(getDashOffset).toBe(0);
  await expect(clientNote).toHaveCSS("opacity", "1");
  await expect(lastNote).toHaveCSS("opacity", "0");
  await scrollTo(0.97);
  await expect(lastNote).toHaveCSS("opacity", "1");
  expect(
    await team.locator("svg text").evaluateAll((notes: SVGGraphicsElement[]) =>
      notes.every((note) => {
        const { x, width } = note.getBBox();
        return x + width <= (x < 230 ? 230 : 800);
      }),
    ),
  ).toBe(true);
  await expect(meetingLink).toHaveAttribute("href", "/contact-us?from=meet-the-team#meeting");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(panel).toHaveCSS("position", "static");
  await expect.poll(getDashOffset).toBe(0);
  await expect(lastNote).toHaveCSS("opacity", "1");

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileNotes = team
    .getByRole("list", { name: "Notes on the drawing" })
    .getByRole("listitem");
  await expect(mobileNotes).toHaveCount(6);
  await expect(team.locator("svg g").filter({ hasText: "THE CLIENT" }).first()).toBeHidden();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await mobileNotes.last().scrollIntoViewIfNeeded();
  await expect(mobileNotes.last()).toHaveAttribute("data-entered", "");
  await expect(mobileNotes.last()).toHaveCSS("opacity", "1");
});

test("the original principles cards are visible below Three Teams", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/about-us#our-principles");
    const section = page.locator("#our-teams + #our-principles");
    const heading = section.getByRole("heading", {
      name: /Three Things We Never\s*Compromise On/,
    });
    await expect(heading).toBeInViewport({ ratio: 1 });
    await expect(section.getByRole("article")).toHaveCount(3);
    await expect(section.getByRole("img")).toHaveCount(3);
    await expect(page.getByText("Our values", { exact: true })).toHaveCount(0);
  }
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
