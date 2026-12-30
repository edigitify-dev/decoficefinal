import { expect, test } from "@playwright/test";

test("homepage renders original assets without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("We Shape Spaces.");
  const images = page.locator("main img");
  for (const image of await images.all()) {
    if (!(await image.isVisible())) continue;
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0),
      )
      .toBe(true);
  }
  expect(errors).toEqual([]);
  const temporaryAssets = await page
    .locator("img")
    .evaluateAll(
      (images) => images.filter((image) => image.getAttribute("src")?.includes("figma.com")).length,
    );
  expect(temporaryAssets).toBe(0);
  await page.locator(".hero-section").screenshot({ path: "/tmp/decofice-hero-implementation.png" });
  await page.screenshot({ path: "/tmp/decofice-desktop.png", fullPage: true });
});

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 390, height: 844 },
]) {
  test(`hero parallax preserves readability and respects reduced motion at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const hero = page.locator(".hero-section");
    const background = page.locator(".hero-background");
    const content = page.locator(".hero-content");
    const heading = page.locator("#hero-title");
    const offset = (selector: string) =>
      page.locator(selector).evaluate((element) => {
        const transform = getComputedStyle(element).transform;
        return transform === "none" ? 0 : new DOMMatrix(transform).m42;
      });
    const scale = (selector: string) =>
      page.locator(selector).evaluate((element) => {
        const transform = getComputedStyle(element).transform;
        return transform === "none" ? 1 : new DOMMatrix(transform).a;
      });

    const initialScale = await scale(".hero-background");
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
    await expect.poll(() => offset(".hero-content")).toBeLessThan(-50);
    await expect.poll(() => offset(".hero-background")).toBeGreaterThan(0);
    const headingBox = await heading.boundingBox();
    const descriptionBox = await page.locator(".hero-description").boundingBox();
    expect(headingBox).not.toBeNull();
    expect(descriptionBox!.y).toBeGreaterThan(headingBox!.y + headingBox!.height);
    expect(
      await background.evaluate((element) => element.getBoundingClientRect().top),
    ).toBeLessThanOrEqual(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );

    const heroHeight = await hero.evaluate((element) => element.getBoundingClientRect().height);
    const stickyStart = Math.max(0, heroHeight - viewport.height);
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      stickyStart + viewport.height * 0.35,
    );
    await expect.poll(() => scale(".hero-background")).toBeGreaterThan(initialScale + 0.03);
    const heroBottom = await hero.evaluate((element) =>
      Math.round(element.getBoundingClientRect().bottom),
    );
    expect(heroBottom).toBe(viewport.height);

    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      stickyStart + viewport.height * 0.65,
    );
    const { aboutTop, currentHeroBottom } = await page.evaluate(() => ({
      aboutTop: document.querySelector(".about-scroll-track")!.getBoundingClientRect().top,
      currentHeroBottom: document.querySelector(".hero-section")!.getBoundingClientRect().bottom,
    }));
    expect(aboutTop).toBeGreaterThanOrEqual(Math.floor(currentHeroBottom));

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(background).toHaveCSS("transform", "none");
    await expect(content).toHaveCSS("transform", "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect.poll(() => offset(".hero-content")).toBeLessThan(-50);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect.poll(() => offset(".hero-content")).toBe(0);
    await expect.poll(() => offset(".hero-background")).toBe(0);
  });
}

test("about and service panels reproduce the 500 ms click transitions", async ({ page }) => {
  await page.goto("/");
  const about = page.locator("#about");
  const aboutTrigger = about.getByRole("button");
  await expect(aboutTrigger).toHaveAttribute("aria-expanded", "false");
  await aboutTrigger.click({ position: { x: 40, y: 40 } });
  await expect(aboutTrigger).toHaveAttribute("aria-expanded", "true");
  await expect
    .poll(() =>
      about.locator(".about-visual").evaluate((element) => getComputedStyle(element).left),
    )
    .toBe("0px");
  expect(
    await about
      .locator(".about-visual")
      .evaluate((element) => getComputedStyle(element).transitionDuration),
  ).toBe("0.5s");
  await aboutTrigger.press("Space");
  await expect(aboutTrigger).toHaveAttribute("aria-expanded", "false");
  const services = page.locator("#services");
  await services.getByRole("button").click({ position: { x: 40, y: 40 } });
  await expect(services.getByRole("button")).toHaveAttribute("aria-expanded", "true");
  await expect
    .poll(() =>
      services
        .locator(".services-photo")
        .evaluate((element) => Math.round(element.getBoundingClientRect().width)),
    )
    .toBe(1098);
});

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 1280, height: 650 },
  { width: 390, height: 844 },
]) {
  test(`disciplines stay pinned through the scroll sequence at ${viewport.width}×${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const track = page.locator("#disciplines");
    const panel = track.locator(".discipline-section");
    await expect(panel).toHaveCount(1);
    await expect(track.locator(".panel-trigger")).toHaveCount(0);
    const start = await track.evaluate(
      (element) => element.getBoundingClientRect().top + window.scrollY,
    );
    const panelHeight = await panel.evaluate((element) => element.getBoundingClientRect().height);
    const scrollToPhase = async (phase: number) => {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        start + phase * panelHeight,
      );
    };

    await scrollToPhase(0.25);
    await expect(track).toHaveAttribute("aria-label", "The disciplines — What we do");
    for (const [index, name] of ["Residential", "Resorts & Hotels", "Commercial"].entries()) {
      await scrollToPhase(index + 1.25);
      await expect(track).toHaveAttribute("aria-label", name);
      await expect
        .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
        .toBe(0);
      await expect(panel.locator(".discipline-image.is-active")).toHaveCSS("opacity", "1");
      await expect(panel.getByRole("link")).toBeInViewport({ ratio: 1 });
    }

    await scrollToPhase(3.9);
    await expect(track).toHaveAttribute("aria-label", "Commercial");
    await expect
      .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
      .toBe(0);
    await scrollToPhase(4.5);
    await expect
      .poll(() => panel.evaluate((element) => element.getBoundingClientRect().top))
      .toBeLessThan(0);
    await expect(page.locator("#projects-title")).toBeInViewport();

    await scrollToPhase(1.25);
    await expect(track).toHaveAttribute("aria-label", "Residential");
    await expect
      .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
      .toBe(0);
  });
}

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 1280, height: 650 },
  { width: 390, height: 844 },
]) {
  test(`process highlights fixed visible steps while pinned at ${viewport.width}×${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const track = page.locator("#process");
    const panel = track.locator(".process-section");
    const rail = track.locator(".process-timeline");
    await expect(panel).toHaveCount(1);
    await expect(track.locator(".process-step")).toHaveCount(5);
    const start = await track.evaluate(
      (element) => element.getBoundingClientRect().top + window.scrollY,
    );
    const panelHeight = await panel.evaluate((element) => element.getBoundingClientRect().height);
    const scrollToPhase = async (phase: number) => {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        start + phase * panelHeight,
      );
    };

    await page.evaluate(() => document.fonts.ready);
    await scrollToPhase(0.25);
    const getPositions = () =>
      panel.evaluate((element) => {
        const panelBox = element.getBoundingClientRect();
        return Array.from(element.querySelectorAll(".process-step")).map((step) => {
          const box = step.getBoundingClientRect();
          return { x: Math.round(box.left - panelBox.left), y: Math.round(box.top - panelBox.top) };
        });
      });
    const initialPositions = await getPositions();

    for (const [index, title] of [
      "Discover",
      "Design",
      "Approvals",
      "Build",
      "Handover",
    ].entries()) {
      await scrollToPhase(index + 0.25);
      const current = track.locator('.process-step[aria-current="step"]');
      await expect(current).toHaveCount(1);
      await expect(current.getByRole("heading")).toHaveText(title);
      await expect
        .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
        .toBe(0);
      await expect(rail).toHaveCSS("transform", "none");
      await expect.poll(getPositions).toEqual(initialPositions);
      for (const heading of await track.getByRole("heading", { level: 3 }).all()) {
        await expect(heading).toBeInViewport({ ratio: 1 });
      }
      await expect(current).toHaveCSS("opacity", "1");
      await expect(current.locator(".process-step-copy")).toBeInViewport({ ratio: 1 });
    }

    await scrollToPhase(4.9);
    await expect(track.locator('[aria-current="step"] h3')).toHaveText("Handover");
    await expect
      .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
      .toBe(0);
    await scrollToPhase(5.5);
    await expect
      .poll(() => panel.evaluate((element) => element.getBoundingClientRect().top))
      .toBeLessThan(0);
    await expect(
      page.locator(".philosophy-section").getByRole("heading", { name: "Design-led thinking" }),
    ).toBeInViewport();

    await scrollToPhase(1.25);
    await expect(track.locator('[aria-current="step"] h3')).toHaveText("Design");
    await expect(rail).toHaveCSS("transform", "none");
    await expect.poll(getPositions).toEqual(initialPositions);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}

test("consultation hover matches 300 ms type and color transition", async ({ page }) => {
  await page.goto("/");
  const row = page.getByRole("link", { name: "Vastu Consultation", exact: true });
  await row.hover();
  await expect
    .poll(() => row.locator("span").evaluate((element) => getComputedStyle(element).fontSize))
    .toBe("48px");
  expect(await row.evaluate((element) => getComputedStyle(element).backgroundColor)).toBe(
    "rgb(37, 151, 91)",
  );
  expect(
    await row.locator("span").evaluate((element) => getComputedStyle(element).transitionDuration),
  ).toBe("0.3s, 0.3s");
});

test("FAQ and enquiry form support keyboard interaction and delivery feedback", async ({
  page,
}) => {
  await page.goto("/");
  const faq = page.getByRole("button", { name: "How long does an office or retail fit-out take?" });
  await expect(faq).toHaveAttribute("aria-expanded", "true");
  await faq.focus();
  await faq.press("Enter");
  await expect(faq).toHaveAttribute("aria-expanded", "false");
  await page.locator("#contact").getByRole("button", { name: "Submit Your Enquiry" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Name", { exact: true }).fill("Test Client");
  await dialog.getByLabel("Email", { exact: true }).fill("test@example.com");
  await dialog.getByLabel("Project type").selectOption("Residential");
  await dialog.getByLabel("What do you have in mind?").fill("A considered family home in Delhi.");
  await page.route("**/api/enquiries", async (route) => {
    expect(route.request().postDataJSON()).toMatchObject({
      name: "Test Client",
      projectType: "Residential",
    });
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await dialog.getByRole("button", { name: "Send Enquiry" }).click();
  await expect(dialog.getByRole("status")).toContainText("Your enquiry has been sent");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("enquiry API rejects malformed submissions before delivery", async ({ request }) => {
  const response = await request.post("/api/enquiries", { data: { name: "Test" } });
  expect(response.status()).toBe(400);
});

test("mobile navigation works and the page has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  const toggle = page.locator('button[aria-controls="main-navigation"]');
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About Us" })
    .click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  const durations = await page
    .locator(".about-visual")
    .first()
    .evaluate((element) => getComputedStyle(element).transitionDuration.split(",").map(parseFloat));
  expect(durations.every((duration) => duration <= 0.00001)).toBe(true);
  await page.screenshot({ path: "/tmp/decofice-mobile.png", fullPage: true });
});
