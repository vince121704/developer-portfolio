import { test, expect } from "@playwright/test";
test("requested activities and navigation branding are present", async ({
  page,
  request,
  baseURL,
}) => {
  await page.goto("");
  await expect(page).toHaveTitle("My Developer Portfolio");
  expect(
    await page.evaluate(
      async () => (await document.fonts.load("16px Genshin")).length,
    ),
  ).toBeGreaterThan(0);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("link", { name: "vxnce home" })).toBeVisible();
  await expect(page.locator(".project-row")).toHaveCount(6);
  await expect(page.locator("details")).toHaveCount(0);
  await expect(
    page.locator(".project-row").filter({ hasText: "GeoMaster" }),
  ).toHaveCount(0);
  await expect(
    page.locator(".project-row").filter({ hasText: "Supabase" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "vrlacuesta@student.apc.edu.ph" }),
  ).toHaveAttribute("href", "mailto:vrlacuesta@student.apc.edu.ph");
  await expect(
    page.getByRole("link", { name: "LinkedIn", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/vince-andrew-lacuesta-15b032250/",
  );
  await expect(
    page.getByRole("button", { name: "All", exact: true }),
  ).toHaveCount(0);
  for (let activity = 1; activity <= 5; activity++) {
    const response = await request.get(
      new URL(`activities/activity-${activity}/index.html`, baseURL).href,
    );
    expect(response.ok()).toBe(true);
    expect(await response.text()).toMatch(/<html[\s>]/i);
  }
});
test("search and persistent theme work", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("");
  await expect(
    page.getByRole("heading", { name: "hello, my name is vince!" }),
  ).toBeVisible();
  await expect(page.locator(".project-row")).toHaveCount(6);
  await page.getByRole("searchbox").fill("Bootstrap");
  await expect(page.locator(".project-row")).toHaveCount(1);
  await expect(
    page.getByRole("heading", { name: /Give & Take.*Bootstrap/ }),
  ).toBeVisible();
  await page.getByRole("searchbox").fill("");
  await page.getByRole("searchbox").fill("not-a-project");
  await expect(
    page.getByRole("heading", { name: "No projects found." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  const original = await page.locator("html").getAttribute("data-theme");
  await page.getByRole("button", { name: /Switch to .* mode/ }).click();
  const changed = original === "light" ? "dark" : "light";
  await expect(page.locator("html")).toHaveAttribute("data-theme", changed);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", changed);
  expect(errors).toEqual([]);
});
for (const width of [375, 768, 1440]) {
  test(`layout at ${width}px has no overflow and navigation works`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("");
    await page.addStyleTag({
      content: "html { scroll-behavior: auto !important; }",
    });
    await page.evaluate(() => document.fonts.ready);
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveJSProperty("complete", true);
      expect(await image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(
        0,
      );
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (width < 600) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "About", exact: true })
        .click();
      await expect(
        page.getByRole("button", { name: "Open menu" }),
      ).toHaveAttribute("aria-expanded", "false");
    }
    await page.evaluate(() => {
      document.activeElement.blur();
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
    });
    await page.screenshot({
      path: `../../work/portfolio-${width}.png`,
      fullPage: true,
      animations: "disabled",
    });
    await page.getByRole("button", { name: /Switch to .* mode/ }).click();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `../../work/portfolio-${width}-alternate.png`,
      fullPage: true,
      animations: "disabled",
    });
  });
}
