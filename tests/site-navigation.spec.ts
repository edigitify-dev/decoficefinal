import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/nri",
  "/farmhouse",
  "/international",
  "/projects",
  "/projects/orchard-house",
  "/about-us",
  "/career",
  "/contact-us",
];

const links = [
  ["Residential", "https://www.decofice.com/residential", "Luxury villas, kothis and farmhouses"],
  ["Resorts & Hotels", "https://resort.decofice.com", "Resorts and boutique hotels"],
  ["For NRIs", "/nri", "Build in India from abroad"],
  ["Commercial", "https://commercial.decofice.com", "Offices and retail, design and build"],
  ["Weekend Homes", "/farmhouse", "Homes in the hills and countryside"],
  ["International", "/international", "Design consultation worldwide"],
  ["Projects", "/projects"],
  ["About Us", "/about-us"],
  ["Career", "/career"],
];

for (const width of [1440, 390]) {
  test(`the NRI navigation is available on every page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });

    for (const route of routes) {
      await test.step(route, async () => {
        await page.goto(route);
        const nav = page.getByRole("navigation", { name: "Main navigation" });
        const toggle = page.getByRole("button", { name: "Open navigation" });

        if (width === 390) {
          await expect(nav).toBeHidden();
          await toggle.press("Enter");
        } else {
          await expect(toggle).toBeHidden();
        }

        await expect(nav).toBeVisible();
        await nav.getByRole("button", { name: "What We Do" }).press("Enter");
        const navLinks = nav.getByRole("link");
        await expect(navLinks).toHaveCount(links.length);
        for (const [index, [label, href, description]] of links.entries()) {
          const link = navLinks.nth(index);
          await expect(link).toHaveAccessibleName(label);
          await expect(link).toHaveAttribute("href", href);
          if (description) await expect(link).toHaveAccessibleDescription(description);
        }
        await expect(
          page.locator("header").getByRole("link", { name: "Contact Us", exact: true }),
        ).toHaveAttribute("href", route === "/contact-us" ? "#meeting" : "/contact-us");
      });
    }

    const nav = page.getByRole("navigation", { name: "Main navigation" });
    await nav.getByRole("link", { name: "For NRIs", exact: true }).click();
    await expect(page).toHaveURL(/\/nri$/);
    await expect(nav.getByRole("link", { name: "For NRIs", exact: true })).toBeHidden();
  });

  test(`the navbar returns on upward scroll beyond the hero at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");

    const header = page.getByRole("banner");
    const hero = page.locator(".hero-scroll-track[data-parallax]");
    await expect(hero).toBeVisible();
    await expect(header).toBeInViewport({ ratio: 1 });

    const pastHero = await hero.evaluate((track) => {
      return scrollY + track.getBoundingClientRect().bottom + innerHeight * 0.75;
    });
    const scrollTo = (top: number) =>
      page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);

    await scrollTo(pastHero);
    await expect(header).not.toBeInViewport();

    await scrollTo(pastHero - 120);
    await expect(header).toBeInViewport({ ratio: 1 });
    await expect(header).toHaveCSS("position", "fixed");
    await expect(header).toHaveCSS("background-color", "rgb(234, 234, 234)");

    if (width === 390) {
      await header.getByRole("button", { name: "Open navigation" }).click();
      await expect(header.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
      await header.getByRole("button", { name: "Close navigation" }).click();
    }

    await scrollTo(pastHero);
    await expect(header).not.toBeInViewport();

    await scrollTo(0);
    await expect(header).toBeInViewport({ ratio: 1 });
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  });
}

test("the desktop dropdown opens on hover and stays open while moving to a link", async ({
  page,
}) => {
  await page.goto("/nri");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const trigger = nav.getByRole("button", { name: "What We Do" });
  const link = nav.getByRole("link", { name: "Residential", exact: true });
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const panel = nav.locator("#what-we-do-navigation > ul");
  await expect(panel).toHaveCSS("backdrop-filter", "blur(12px)");
  const layout = await panel.evaluate((element) => {
    const { left, right } = element.getBoundingClientRect();
    const rows = Array.from(element.children, (item) => item.getBoundingClientRect().top);
    return { left, rightGutter: innerWidth - right, rows: [...new Set(rows)] };
  });
  expect(layout.left).toBeCloseTo(layout.rightGutter, 0);
  expect(layout.rows).toHaveLength(2);
  await link.hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await nav.getByRole("link", { name: "Projects", exact: true }).hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  await trigger.hover();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  await trigger.press("Enter");
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test.describe("touch navigation", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("the dropdown toggles on tap", async ({ page }) => {
    await page.goto("/nri");
    await page.getByRole("button", { name: "Open navigation" }).tap();
    const trigger = page.getByRole("button", { name: "What We Do" });
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    const link = nav.getByRole("link", { name: "For NRIs", exact: true });
    await trigger.tap();
    await expect(link).toBeVisible();
    await trigger.tap();
    await expect(link).toBeHidden();
  });
});
