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
  { width: 1280, height: 650 },
  { width: 390, height: 844 },
]) {
  test(`hero parallax pans, zooms slightly and releases at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const track = page.locator(".hero-scroll-track");
    const hero = page.locator(".hero-section");
    const background = hero.locator(".hero-background");
    const content = hero.locator(".hero-content");
    const heading = hero.getByRole("heading", { level: 1 });
    const matrix = async (layer: typeof background) => {
      return layer.evaluate((element) => {
        const transform = new DOMMatrix(getComputedStyle(element).transform);
        return { y: transform.m42, scale: transform.a };
      });
    };
    const scrollTo = (top: number) =>
      page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);

    await expect(hero).toHaveCSS("position", "sticky");
    await expect(heading).toBeInViewport();
    await expect(hero.getByRole("link", { name: "Submit Your Enquiry" })).toBeInViewport();
    expect((await matrix(background)).scale).toBe(1);
    const distance = viewport.height * (viewport.width >= 768 ? 1.44 : 0.93);

    await scrollTo(distance * 0.4);
    await expect.poll(async () => (await matrix(background)).y).toBeLessThan(-40);
    await expect
      .poll(async () => (await matrix(content)).y - (await matrix(background)).y)
      .toBeLessThan(-25);
    const contentHeight = await content.evaluate(
      (element) => element.getBoundingClientRect().height,
    );
    await expect.poll(async () => (await matrix(content)).y).toBeLessThan(-contentHeight * 0.47);
    await expect.poll(async () => (await matrix(background)).scale).toBeGreaterThan(1.002);
    const copyGap = await hero.evaluate((element) => {
      const heading = element.querySelector("h1")!.getBoundingClientRect();
      const description = element.querySelector(".hero-description")!.getBoundingClientRect();
      return description.top - heading.bottom;
    });
    expect(copyGap).toBeGreaterThan(0);

    await scrollTo(distance * 0.99);
    const minTravel = viewport.height * (viewport.width >= 768 ? 0.48 : 0.34);
    await expect.poll(async () => (await matrix(background)).y).toBeLessThan(1 - minTravel);
    await expect.poll(async () => (await matrix(background)).scale).toBeCloseTo(1.02, 3);
    const heroBox = (await hero.boundingBox())!;
    const scene = (await background.boundingBox())!;
    const { skyWidth, poolWidth, poolOffset } = await hero.evaluate((element) => {
      const sky = element.querySelector(".hero-sky")!.getBoundingClientRect();
      const pool = element.querySelector(".hero-pool")!.getBoundingClientRect();
      return {
        skyWidth: sky.width,
        poolWidth: pool.width,
        poolOffset: (pool.y - sky.y) / sky.height,
      };
    });
    expect(heroBox.y).toBe(0);
    expect(scene.y).toBeLessThanOrEqual(heroBox.y);
    expect(scene.y + scene.height).toBeGreaterThanOrEqual(heroBox.height - 1);
    expect(skyWidth).toBeCloseTo(poolWidth);
    expect(poolOffset).toBeCloseTo(480 / 920, 3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );

    await scrollTo(distance + 24);
    await expect.poll(async () => (await hero.boundingBox())!.y).toBeLessThan(-20);
    await expect.poll(async () => (await matrix(background)).scale).toBe(1.02);
    await expect(page.locator("#about")).toBeInViewport();

    await scrollTo(0);
    await expect.poll(async () => (await matrix(content)).y).toBe(0);
    await expect.poll(async () => (await matrix(background)).scale).toBe(1);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(hero).toHaveCSS("position", "relative");
    await expect(background).toHaveCSS("transform", "none");
    await expect(content).toHaveCSS("transform", "none");
    expect(await track.evaluate((element) => element.clientHeight)).toBe(
      await hero.evaluate((element) => element.clientHeight),
    );
  });

  test(`quote text rises early while the background follows hero timing at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const section = page.getByRole("region", { name: "Our approach to design" });
    const track = section.locator(".philosophy-quote-track");
    const panel = track.locator(".philosophy-quote-panel");
    const background = panel.locator(".philosophy-background");
    const content = panel.locator(".philosophy-quote-content");
    const quote = panel.locator("blockquote");
    const getQuoteTop = () =>
      quote.evaluate((element) => {
        const panel = element.closest(".philosophy-quote-panel")!;
        return element.getBoundingClientRect().top - panel.getBoundingClientRect().top;
      });
    const getTransform = (layer: typeof background) =>
      layer.evaluate((element) => {
        const matrix = new DOMMatrix(getComputedStyle(element).transform);
        return { y: matrix.m42, scale: matrix.a };
      });
    const scrollTo = (offset: number) =>
      track.evaluate((element, offset) => {
        const start = window.scrollY + element.getBoundingClientRect().top;
        window.scrollTo({ top: start + offset, behavior: "instant" });
      }, offset);

    await expect(panel).toHaveCSS("position", "sticky");
    const distance = await track.evaluate(
      (element) =>
        element.getBoundingClientRect().height -
        element.firstElementChild!.getBoundingClientRect().height,
    );
    expect(distance).toBeCloseTo(viewport.height * (viewport.width >= 768 ? 1.44 : 0.93), 1);
    await scrollTo(0);
    await expect(quote).toBeInViewport({ ratio: 1 });
    await expect.poll(async () => (await getTransform(background)).y).toBeCloseTo(0, 2);
    expect((await getTransform(background)).scale).toBe(1);
    const minimumQuoteTop = viewport.width >= 768 ? viewport.height * 0.3 : viewport.height * 0.18;
    await expect.poll(getQuoteTop).toBeGreaterThan(minimumQuoteTop);

    const contentHeight = await content.evaluate(
      (element) => element.getBoundingClientRect().height,
    );
    await scrollTo(distance * 0.16);
    await expect
      .poll(async () => (await getTransform(content)).y)
      .toBeLessThan(-contentHeight * 0.15);

    await scrollTo(distance * 0.4);
    await expect.poll(async () => (await getTransform(background)).y).toBeLessThan(-40);
    await expect.poll(async () => (await getTransform(background)).scale).toBeGreaterThan(1.002);
    await expect
      .poll(async () => (await getTransform(content)).y)
      .toBeLessThan(-contentHeight * 0.7);

    await scrollTo(distance * 0.99);
    await expect.poll(async () => (await getTransform(background)).scale).toBeCloseTo(1.02, 3);
    const minTravel = viewport.height * (viewport.width >= 768 ? 0.48 : 0.34);
    await expect.poll(async () => (await getTransform(background)).y).toBeLessThan(1 - minTravel);
    const panelBox = (await panel.boundingBox())!;
    const imageBox = (await background.boundingBox())!;
    expect(panelBox.y).toBe(0);
    expect(imageBox.y).toBeLessThanOrEqual(panelBox.y);
    expect(imageBox.y + imageBox.height).toBeGreaterThanOrEqual(panelBox.height - 1);

    await scrollTo(distance + viewport.height * 0.2);
    await expect.poll(async () => (await panel.boundingBox())!.y).toBeLessThan(-100);
    await expect.poll(async () => (await getTransform(background)).scale).toBeCloseTo(1.02, 3);

    await scrollTo(0);
    await expect.poll(async () => (await getTransform(background)).y).toBeCloseTo(0, 2);
    await expect.poll(async () => (await getTransform(content)).y).toBeCloseTo(0, 2);
    expect((await getTransform(background)).scale).toBe(1);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(panel).toHaveCSS("position", "relative");
    await expect(background).toHaveCSS("transform", "none");
    await expect(content).toHaveCSS("transform", "none");
    expect(await track.evaluate((element) => element.getBoundingClientRect().height)).toBe(
      await panel.evaluate((element) => element.getBoundingClientRect().height),
    );
  });
}

test("the about panel reproduces the 500 ms click transition", async ({ page }) => {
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
});

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 390, height: 844 },
]) {
  test(`services hold the full Architecture reveal before releasing at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const track = page.locator(".services-scroll-track");
    const panel = track.getByRole("region", { name: "Services" });
    const architecture = panel.locator(".service-words--on-background .word-architecture");
    const photo = panel.locator(".services-photo");
    const scrollTo = (phase: number) =>
      track.evaluate((element, phase) => {
        const bounds = element.getBoundingClientRect();
        const panelHeight = element.firstElementChild!.getBoundingClientRect().height;
        window.scrollTo({
          top: window.scrollY + bounds.top + phase * panelHeight,
          behavior: "instant",
        });
      }, phase);

    await scrollTo(0.6);
    await expect
      .poll(() =>
        photo.evaluate((element) => parseFloat(getComputedStyle(element).clipPath.slice(6))),
      )
      .toBeCloseTo(7, 1);
    await expect(architecture).toHaveCSS("clip-path", /^inset\(0px [1-9][\d.]*% 0px 0px\)$/);

    for (const phase of [1.24, 1.4]) {
      await scrollTo(phase);
      await expect(architecture).toHaveCSS("clip-path", "inset(0px 0% 0px 0px)");
      await expect(architecture).toBeInViewport({ ratio: 1 });
      await expect(photo).toHaveCSS("clip-path", "inset(14% 12% round 4px)");
      expect((await panel.boundingBox())!.y).toBe(0);
    }

    await scrollTo(1.55);
    expect((await panel.boundingBox())!.y).toBeLessThan(0);
    await expect(page.getByRole("region", { name: "Specialist consultations" })).toBeInViewport();
  });
}

test("design style names have compact, even spacing", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const styles = page.getByRole("region", { name: "Every style, designed with intent." });
  const buttons = styles.getByRole("button");
  await expect(buttons).toHaveCount(9);

  for (const { width, gap } of [
    { width: 1440, gap: 25 },
    { width: 390, gap: 17 },
  ]) {
    await page.setViewportSize({ width, height: 844 });
    const gaps = await buttons.evaluateAll((elements) => {
      const bounds = elements.map((element) => element.getBoundingClientRect());
      return bounds.slice(1).flatMap((current, index) => {
        const previous = bounds[index];
        return current.top === previous.top ? [current.left - previous.right] : [];
      });
    });
    expect(gaps.length).toBeGreaterThan(0);
    for (const measuredGap of gaps) {
      expect(measuredGap).toBeCloseTo(gap, 1);
    }
  }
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
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const track = page.locator("#disciplines");
    const panel = track.locator(".discipline-section");
    const activeLine = panel.locator(".active-progress");
    const names = [
      "Residential",
      "Commercial",
      "Resorts & Hotels",
      "Weekend Homes",
      "For NRIs & Indians Abroad",
      "Global Design Consultation",
    ];
    await expect(panel).toHaveCount(1);
    await expect(track.locator(".panel-trigger")).toHaveCount(0);
    const scrollToPhase = async (phase: number) => {
      await track.evaluate((element, offset) => {
        const start = element.getBoundingClientRect().top + window.scrollY;
        const panelHeight = element.querySelector(".discipline-section")!.clientHeight;
        window.scrollTo({ top: start + offset * panelHeight, behavior: "instant" });
      }, phase);
    };
    const getLinePosition = () =>
      activeLine.evaluate((element) => {
        const line = element.getBoundingClientRect();
        const track = element.parentElement!.getBoundingClientRect();
        return (line.left - track.left) / track.width;
      });

    await scrollToPhase(0.25);
    await expect(track).toHaveAttribute("aria-label", "The disciplines — What we do");
    await scrollToPhase(1);
    await expect
      .poll(() =>
        panel
          .locator(".discipline-intro-title")
          .evaluate((element) => Number(getComputedStyle(element).opacity)),
      )
      .toBeCloseTo(0.5, 1);

    const images = panel.locator(".discipline-image");
    const copy = panel.locator(".discipline-copy-grid");
    await expect(images).toHaveCount(names.length);
    const lineWidth = await activeLine.evaluate(
      (element) => element.getBoundingClientRect().width / element.parentElement!.clientWidth,
    );
    expect(lineWidth).toBeCloseTo(1 / names.length, 3);

    for (const [index, name] of names.entries()) {
      if (index > 0) {
        await scrollToPhase(index + 0.9);
        await expect(images.nth(index)).toBeHidden();
        await expect(copy.nth(index)).toBeHidden();
        await scrollToPhase(index + 1);
        await expect.poll(getLinePosition).toBeCloseTo((index - 0.5) / names.length, 2);
        await scrollToPhase(index + 1.1);
        await expect(images.nth(index - 1)).toBeHidden();
        await expect(copy.nth(index - 1)).toBeHidden();
        await expect(images.nth(index)).toBeVisible();
        await expect(images.nth(index)).toHaveCSS("opacity", "1");
        await expect(copy.nth(index)).toBeVisible();
        await expect(copy.nth(index)).toHaveCSS("opacity", "1");
      }
      await scrollToPhase(index + 1.25);
      await expect(track).toHaveAttribute("aria-label", name);
      await expect
        .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
        .toBe(0);
      await expect(images.nth(index)).toBeVisible();
      await expect(panel.getByRole("link")).toBeInViewport({ ratio: 1 });
      if (index >= 4) {
        const heading = panel.getByRole("heading", { name });
        await page.evaluate(() => document.fonts.ready);
        await expect(heading).toBeInViewport({ ratio: 1 });
        expect(
          await heading.evaluate((element) => {
            const text = document.createRange();
            text.selectNodeContents(element);
            return (
              text.getClientRects().length === 1 &&
              text.getBoundingClientRect().right <=
                element.parentElement!.getBoundingClientRect().right
            );
          }),
        ).toBe(true);
      }
      await expect.poll(getLinePosition).toBeCloseTo(index / names.length, 3);
      await scrollToPhase(index + 1.65);
      await expect.poll(getLinePosition).toBeCloseTo(index / names.length, 3);
    }

    await scrollToPhase(names.length + 0.9);
    await expect(track).toHaveAttribute("aria-label", names[names.length - 1]);
    await expect
      .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
      .toBe(0);
    await scrollToPhase(names.length + 1.5);
    await expect
      .poll(() => panel.evaluate((element) => element.getBoundingClientRect().top))
      .toBeLessThan(0);
    await expect(page.locator("#projects-title")).toBeInViewport();

    await scrollToPhase(2);
    await expect.poll(getLinePosition).toBeCloseTo(0.5 / names.length, 2);
    await scrollToPhase(1.25);
    await expect(track).toHaveAttribute("aria-label", "Residential");
    await expect(images.nth(1)).toBeHidden();
    await expect.poll(getLinePosition).toBeCloseTo(0, 3);
    await expect
      .poll(() => panel.evaluate((element) => Math.round(element.getBoundingClientRect().top)))
      .toBe(0);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await scrollToPhase(2.1);
    await expect(images.nth(1)).toBeVisible();
    await expect.poll(getLinePosition).toBeCloseTo(1 / names.length, 3);
    await scrollToPhase(1.9);
    await expect(images.nth(1)).toBeHidden();
    await expect.poll(getLinePosition).toBeCloseTo(0, 3);
  });
}

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 1280, height: 650 },
  { width: 1180, height: 540 },
  { width: 390, height: 844 },
]) {
  test(`process cards start at pinning and roll through the exit at ${viewport.width}×${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const track = page.getByRole("region", { name: /The process\s+From Idea to Reality/ });
    const panel = track.locator(":scope > div");
    const wheel = panel.locator(':scope > [aria-hidden="true"]');
    const activeStage = track.getByRole("listitem");
    const activeStep = activeStage.getByRole("heading", { level: 3 });
    const getTurn = () =>
      wheel.evaluate((element) => parseFloat(element.style.getPropertyValue("--turn")));
    const getPanelTop = () =>
      panel.evaluate((element) => Math.round(element.getBoundingClientRect().top));
    const scrollToProgress = (progress: number) =>
      panel.evaluate((element, progress) => {
        const track = element.parentElement!.getBoundingClientRect();
        const distance = track.height - element.getBoundingClientRect().height;
        window.scrollTo({
          top: window.scrollY + track.top + progress * distance,
          behavior: "instant",
        });
      }, progress);

    await expect(track.locator("ol > li")).toHaveCount(5);
    await expect(activeStage).toHaveCount(1);
    await page.evaluate(() => document.fonts.ready);
    await expect.poll(getTurn).toBe(0);
    for (const progress of [-0.18, -0.06]) {
      await scrollToProgress(progress);
      await expect(panel).toBeInViewport();
      await expect.poll(getPanelTop).toBeGreaterThan(0);
      await expect.poll(getTurn).toBe(0);
    }

    await scrollToProgress(0);
    await expect.poll(getPanelTop).toBe(0);
    await expect.poll(getTurn).toBeCloseTo(0, 1);
    await expect(activeStage).toHaveCSS("opacity", "1");

    await scrollToProgress(0.22);
    await expect(activeStep).toHaveText("Design");
    await expect.poll(getPanelTop).toBe(0);
    await expect
      .poll(() => activeStage.evaluate((element) => parseFloat(getComputedStyle(element).opacity)))
      .toBeCloseTo(0.64, 1);
    const enteringTop = (await activeStage.boundingBox())!.y;

    await scrollToProgress(0.27);
    await expect(activeStage).toHaveCSS("opacity", "1");
    const settledTop = (await activeStage.boundingBox())!.y;
    expect(enteringTop).toBeGreaterThan(settledTop + 10);

    await scrollToProgress(0.32);
    expect((await activeStage.boundingBox())!.y).toBe(settledTop);

    for (const [index, title] of [
      "Discover",
      "Design",
      "Approvals",
      "Build",
      "Handover",
    ].entries()) {
      const progress = (index + 0.5) / 5;
      await scrollToProgress(progress);
      await expect.poll(getPanelTop).toBe(0);
      await expect(activeStage).toHaveCount(1);
      await expect(activeStep).toHaveText(title);
      await expect(activeStage).toBeInViewport({ ratio: 1 });
      await expect.poll(getTurn).toBeGreaterThan(0);
    }

    for (const progress of [1.06, 1.16, 1.1]) {
      await scrollToProgress(progress);
      await expect.poll(getPanelTop).toBeLessThan(0);
      await expect(panel).toBeInViewport();
      await expect.poll(getTurn).toBeCloseTo(progress * 240, 0);
      await expect(activeStep).toHaveText("Handover");
    }

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(getTurn).toBe(240);
    await expect(activeStage).toHaveCSS("translate", "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect.poll(getTurn).toBeCloseTo(264, 0);

    const offscreenTurn = await panel.evaluate((element) => {
      const trackHeight = element.parentElement!.getBoundingClientRect().height;
      return (240 * trackHeight) / (trackHeight - element.getBoundingClientRect().height);
    });
    for (const progress of [1.4, 1.5]) {
      await scrollToProgress(progress);
      await expect(panel).not.toBeInViewport();
      await expect.poll(getTurn).toBeCloseTo(offscreenTurn, 1);
    }

    await scrollToProgress(0.3);
    await expect(activeStage).toHaveCount(1);
    await expect(activeStep).toHaveText("Design");
    await scrollToProgress(-0.06);
    await expect.poll(getPanelTop).toBeGreaterThan(0);
    await expect.poll(getTurn).toBe(0);
    await expect(activeStep).toHaveText("Discover");
  });
}

test("consultation hover raises a solid green fill with white text", async ({ page }) => {
  await page.goto("/");
  const row = page.getByRole("link", { name: "Vastu Consultation", exact: true });
  const fillOffset = () =>
    row.evaluate((element) => new DOMMatrix(getComputedStyle(element, "::before").transform).m42);

  expect(
    await row.evaluate((element) => {
      const fill = getComputedStyle(element, "::before");
      return {
        color: fill.backgroundColor,
        image: fill.backgroundImage,
        duration: fill.transitionDuration,
      };
    }),
  ).toEqual({ color: "rgb(37, 151, 91)", image: "none", duration: "0.72s" });
  expect(await fillOffset()).toBeGreaterThan(0);
  await row.hover();
  expect(await row.evaluate((element) => getComputedStyle(element).color)).toBe(
    "rgb(255, 255, 255)",
  );
  await expect.poll(fillOffset).toBe(0);
  await expect(row.locator("span")).toHaveCSS("font-size", "42px");
  await expect(row.locator("img")).toHaveCSS("opacity", "0");
  expect(await row.evaluate((element) => getComputedStyle(element, "::before").clipPath)).toBe(
    "none",
  );

  await page.mouse.move(0, 0);
  await expect.poll(fillOffset).toBeGreaterThan(0);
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
