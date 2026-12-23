import { expect, test } from "@playwright/test";

test("library cards open their corresponding project detail pages", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("link", { name: "View Orchard House project", exact: true }).first().click();
  await expect(page).toHaveURL(/\/projects\/orchard-house$/);
  await expect(page).toHaveTitle("Orchard House | Decofice");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Orchard House");
  const details = page.getByRole("complementary", { name: "Project Details" });
  await expect(details.getByText("10,000 sq.ft.", { exact: true })).toBeVisible();
  await expect(details.getByText("Vastu Consultation", { exact: true })).toBeVisible();

  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await page.getByRole("link", { name: "View Magnolias project", exact: true }).first().click();
  await expect(page).toHaveURL(/\/projects\/magnolias$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Magnolias");
  await expect(page.getByText("Vastu Consultation")).toHaveCount(0);
});

test("gallery supports arrows, thumbnails, keyboard navigation and bounds", async ({ page }) => {
  await page.goto("/projects/orchard-house");
  const gallery = page.getByRole("region", { name: "Orchard House photo gallery" });
  const counter = gallery.getByRole("status");
  const previous = gallery.getByRole("button", { name: "Previous photo" });
  const next = gallery.getByRole("button", { name: "Next photo" });
  await expect(counter).toHaveText("01 / 07");
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(counter).toHaveText("02 / 07");
  const thumbnail = gallery.getByRole("button", { name: "Show photo 5 of 7" });
  await thumbnail.click();
  await expect(counter).toHaveText("05 / 07");
  await expect(thumbnail).toHaveAttribute("aria-pressed", "true");
  await thumbnail.press("ArrowLeft");
  await expect(counter).toHaveText("04 / 07");
  await thumbnail.press("End");
  await expect(counter).toHaveText("07 / 07");
  await expect(next).toBeDisabled();
  await thumbnail.press("Home");
  await expect(counter).toHaveText("01 / 07");
  await expect(previous).toBeDisabled();
});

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
