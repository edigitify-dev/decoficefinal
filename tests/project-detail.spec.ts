import { expect, test } from "@playwright/test";

test("library cards open their corresponding project detail pages", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "View Orchard House project", exact: true }).first().click();
  await expect(page).toHaveURL(/\/projects\/orchard-house$/);
  await expect(page).toHaveTitle("Orchard House | Decofice");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Orchard House");
  const details = page.getByRole("complementary", { name: "Project Details" });
  await expect(details.getByText("10,000 sq.ft.", { exact: true })).toBeVisible();
  await expect(details.getByText("Design + Execution", { exact: true })).toBeVisible();
  await expect(details.getByText("DADA Partners", { exact: true })).toBeVisible();

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await page.getByRole("link", { name: "View Magnolias project", exact: true }).first().click();
  await expect(page).toHaveURL(/\/projects\/magnolias$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Magnolias");
  await expect(page.getByText("Rohit Kapoor", { exact: true })).toBeVisible();
});

test("gallery supports arrows, thumbnails, keyboard navigation and bounds", async ({ page }) => {
  await page.goto("/projects/orchard-house");
  const gallery = page.getByRole("region", { name: "Orchard House photo gallery" });
  const counter = gallery.getByRole("status");
  const previous = gallery.getByRole("button", { name: "Previous photo" });
  const next = gallery.getByRole("button", { name: "Next photo" });
  await expect(counter).toHaveText("01 / 25");
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(counter).toHaveText("02 / 25");
  const thumbnail = gallery.getByRole("button", { name: "Show photo 5 of 25" });
  await thumbnail.click();
  await expect(counter).toHaveText("05 / 25");
  await expect(thumbnail).toHaveAttribute("aria-pressed", "true");
  await thumbnail.press("ArrowLeft");
  await expect(counter).toHaveText("04 / 25");
  await thumbnail.press("End");
  await expect(counter).toHaveText("25 / 25");
  await expect(next).toBeDisabled();
  await thumbnail.press("Home");
  await expect(counter).toHaveText("01 / 25");
  await expect(previous).toBeDisabled();
});

for (const project of [
  { slug: "orchard-house", title: "Orchard House", count: 25, architect: "DADA Partners" },
  { slug: "house-on-the-hills", title: "House on the Hills", count: 16, architect: "Arun Nalapat" },
  { slug: "magnolias", title: "Magnolias", count: 17, architect: "Rohit Kapoor" },
  { slug: "courtyard-house", title: "Courtyard House", count: 21, architect: "Rushi & Tattva" },
]) {
  test(`${project.title} serves its complete downloaded gallery locally`, async ({
    page,
    baseURL,
  }) => {
    test.setTimeout(120_000);
    const externalImages: string[] = [];
    page.on("request", (request) => {
      if (
        request.resourceType() === "image" &&
        new URL(request.url()).origin !== new URL(baseURL!).origin
      ) {
        externalImages.push(request.url());
      }
    });
    await page.goto(`/projects/${project.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(project.title);
    await expect(page.getByText(project.architect, { exact: true })).toBeVisible();
    const gallery = page.getByRole("region", { name: `${project.title} photo gallery` });
    await expect(gallery.locator('[aria-roledescription="slide"]')).toHaveCount(project.count);

    for (let index = 0; index < project.count; index++) {
      if (index > 0) await gallery.getByRole("button", { name: "Next photo" }).click();
      const photo = gallery
        .getByRole("group", { name: `${index + 1} of ${project.count}`, exact: true })
        .getByRole("img");
      await expect
        .poll(() =>
          photo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0),
        )
        .toBe(true);
      const src = await photo.getAttribute("src");
      const url = new URL(src!, baseURL);
      expect(url.searchParams.get("url")).toMatch(
        new RegExp(`^/projects/${project.slug}/\\d{2}\\.webp$`),
      );
    }
    expect(externalImages).toEqual([]);
  });
}

test("project details and meeting CTA work on desktop and mobile", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const width of [1440, 648, 390, 320]) {
    await page.setViewportSize({ width, height: 870 });
    await page.goto("/projects/orchard-house");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.getByRole("button", { name: "Schedule A Meeting" }).click();
    const dialog = page.getByRole("dialog", { name: "Tell us about your space." });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  }

  expect(errors).toEqual([]);
});

test("unknown projects return a 404", async ({ page }) => {
  const response = await page.goto("/projects/not-a-real-project");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
});
