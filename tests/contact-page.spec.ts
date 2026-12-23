import { expect, test } from "@playwright/test";

test("the meeting calendar supports date, time, format and timezone selection", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/contact-us");
  await expect(page).toHaveTitle("Contact Us | Decofice");
  const calendar = page.getByRole("group", { name: /^Choose a date in/ });
  const previousMonth = page.getByRole("button", { name: "Previous month" });
  await expect(previousMonth).toBeDisabled();

  const originalMonth = await calendar.getAttribute("aria-label");
  await page.getByRole("button", { name: "Next month" }).click();
  await expect(calendar).not.toHaveAttribute("aria-label", originalMonth!);
  await expect(previousMonth).toBeEnabled();

  const firstDay = calendar.getByRole("button").first();
  await firstDay.press("Enter");
  await expect(firstDay).toHaveAttribute("aria-pressed", "true");
  const times = page.getByRole("group", { name: "Choose a meeting time", exact: true });
  await times.getByRole("button", { name: "10:00am", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Selected:");
  await expect(page.getByRole("status")).toContainText("10:00am · Asia/Kolkata");

  await page.getByRole("button", { name: "24h", exact: true }).click();
  await expect(times.getByRole("button", { name: "10:00", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByLabel("Meeting timezone").selectOption("UTC");
  await expect(page.getByRole("status")).toContainText("10:00 · UTC");

  await calendar.getByRole("button").nth(1).click();
  await expect(page.getByRole("status")).toHaveCount(0);
  await expect(times.locator('[aria-pressed="true"]')).toHaveCount(0);
  await previousMonth.click();
  await expect(previousMonth).toBeDisabled();
  await expect(calendar).toHaveAttribute("aria-label", originalMonth!);
  expect(errors).toEqual([]);
});

test("the calendar fits every month, including six-week layouts", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/contact-us");
  await page.evaluate(() => document.fonts.ready);
  const calendar = page.getByRole("group", { name: /^Choose a date in/ });

  for (let month = 0; month < 12; month++) {
    await page.getByRole("button", { name: "Next month" }).click();
    const { lastDayBottom, panelBottom } = await calendar.evaluate((element) => ({
      lastDayBottom: element.querySelector("button:last-child")!.getBoundingClientRect().bottom,
      panelBottom: element.parentElement!.getBoundingClientRect().bottom,
    }));
    expect(lastDayBottom).toBeLessThanOrEqual(panelBottom);
    await expect(calendar.getByRole("button").last()).toBeEnabled();
  }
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
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Start Your Project" })
    .click();
  await expect(page).toHaveURL(/\/contact-us#meeting$/);
  await expect(page.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  const times = page.getByRole("group", { name: "Choose a meeting time", exact: true });
  await times.getByRole("button", { name: "10:30am", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("10:30am");
  expect(errors).toEqual([]);
});
