import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://app.cal.com/embed/embed.js", (route) => route.abort());
});

test("the meeting section requests a light calendar and provides a fallback link", async ({
  page,
}) => {
  const embedRequest = page.waitForRequest("https://app.cal.com/embed/embed.js");
  await page.goto("/contact-us");
  await embedRequest;
  await expect(page).toHaveTitle("Contact Us | Decofice");
  await expect(
    page.locator("#meeting").getByRole("link", { name: "Open booking calendar on Cal.com" }),
  ).toHaveAttribute("href", "https://cal.com/decofice-consult/30min");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const { Cal } = window as Window & {
          Cal?: { ns: Record<string, { q: ArrayLike<unknown>[] }> };
        };
        return Cal?.ns["decofice-consultation"]?.q.map((command) => Array.from(command));
      }),
    )
    .toEqual(
      expect.arrayContaining([
        [
          "inline",
          expect.objectContaining({ config: expect.objectContaining({ theme: "light" }) }),
        ],
        [
          "ui",
          expect.objectContaining({
            theme: "light",
            cssVarsPerTheme: expect.objectContaining({
              light: expect.objectContaining({ "cal-bg": "#ffffff" }),
            }),
          }),
        ],
      ]),
    );
});

test("direct contact cards use the supplied email, phone and WhatsApp details", async ({
  page,
}) => {
  await page.goto("/contact-us");
  const direct = page.locator("#direct-contact");
  await expect(direct.getByRole("article")).toHaveCount(6);

  for (const email of [
    "project@decofice.com",
    "admin@decofice.com",
    "partner@decofice.com",
    "support@decofice.com",
    "career@decofice.com",
  ]) {
    await expect(direct.getByRole("link", { name: email, exact: true })).toHaveAttribute(
      "href",
      `mailto:${email}`,
    );
  }
  await expect(direct.getByRole("link", { name: "+91 94038 91066" })).toHaveAttribute(
    "href",
    "tel:+919403891066",
  );
  await expect(direct.getByRole("link", { name: "+91 81786 94942" })).toHaveAttribute(
    "href",
    "https://wa.me/918178694942",
  );
});

test("contact sections fit desktop, tablet and mobile with a working mobile menu", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [1440, 1024, 768, 600, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/contact-us");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Every Great Space Begins");
    await expect(page.locator("#office-visits article")).toHaveCount(3);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  const officeImage = page.locator("#office-visits img");
  await officeImage.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      officeImage.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0),
    )
    .toBe(true);
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Contact Us", exact: true })
    .click();
  await expect(page).toHaveURL(/\/contact-us#meeting$/);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.locator("header").getByRole("link", { name: "Contact Us", exact: true }).click();
  await expect(page).toHaveURL(/\/contact-us#meeting$/);
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  expect(errors).toEqual([]);
});
