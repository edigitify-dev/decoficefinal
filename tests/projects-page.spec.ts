import { expect, test } from "@playwright/test";

test("project library renders without overflow or browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));

  for (const width of [1440, 740, 640, 390, 320]) {
    await page.setViewportSize({ width, height: 982 });
    await page.goto("/projects");
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveTitle("Projects | Decofice");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Spaces That Inspire");
    await expect(page.getByRole("article")).toHaveCount(12);
    expect(
      (await page.getByRole("article").getByRole("heading").allTextContents()).slice(0, 4),
    ).toEqual(["Orchard House", "House on the Hills", "Magnolias", "Courtyard House"]);
    await expect(page.getByRole("status")).toHaveText("Showing 12 of 159");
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

test("category and type filters combine, reset and recover from empty results", async ({
  page,
}) => {
  await page.goto("/projects");
  const categories = page.getByRole("group", { name: "Filter projects by category" });
  const type = page.getByRole("combobox", { name: "Filter by project type" });
  await categories.getByRole("button", { name: "Residential 109", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(7);
  await expect(page.getByRole("status")).toHaveText("Showing 7 of 109");
  await type.selectOption("Villa");
  await expect(page.getByRole("article")).toHaveCount(3);
  for (const article of await page.getByRole("article").all()) {
    await expect(article.getByRole("heading")).toHaveText("House on the Hills");
  }

  await categories.getByRole("button", { name: "Residential Interiors 37" }).click();
  await expect(type).toHaveValue("All Types");
  await expect(page.getByRole("article")).toHaveCount(3);
  await categories.getByRole("button", { name: "Commercial 8" }).click();
  await expect(
    page.getByRole("heading", { name: "No projects match these filters" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "View all projects" }).click();
  await expect(page.getByRole("article")).toHaveCount(12);
  await expect(categories.getByRole("button", { name: "All 159" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  const residential = categories.getByRole("button", { name: "Residential 109", exact: true });
  await residential.focus();
  await page.keyboard.press("Space");
  await expect(residential).toHaveAttribute("aria-pressed", "true");
  await type.selectOption("Bungalow");
  await expect(type).toHaveValue("Bungalow");
  await expect(page.getByRole("article")).toHaveCount(3);
  await type.selectOption("Farmhouse");
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("article").getByRole("heading")).toHaveText("Courtyard House");
});

test("Projects links connect the homepage, About page and mobile menu", async ({ page }) => {
  await page.goto("/");
  await page.locator("header").getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(
    page.locator("header").getByRole("link", { name: "Projects", exact: true }),
  ).toHaveAttribute("aria-current", "page");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About Us" })
    .click();
  await expect(page).toHaveURL(/\/about-us$/);
  await page.getByRole("contentinfo").getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});
