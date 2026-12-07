import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const fixtures = [
  {
    heading: "Beyond UI reference",
    url: "http://127.0.0.1:4173/",
  },
  {
    heading: "Foundation smoke",
    url: "http://127.0.0.1:6006/iframe.html?id=foundation-smoke--default&viewMode=story",
  },
];

for (const { heading, url } of fixtures) {
  test(`${heading} renders its styled fixture with no errors or axe violations`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto(url);
    await expect(
      page.getByRole("heading", { name: heading, level: 1 }),
    ).toBeVisible();
    await expect(page.getByText("Beyond UI foundation is ready.")).toHaveCSS(
      "outline-style",
      "solid",
    );
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("reference app link is keyboard reachable and the fixture inherits RTL", async ({
  page,
}) => {
  await page.goto(fixtures[0].url);
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Foundation status" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#foundation$/);

  const status = page.getByText("Beyond UI foundation is ready.");
  await expect(status).toHaveCSS("direction", "ltr");
  await page
    .locator("html")
    .evaluate((html) => html.setAttribute("dir", "rtl"));
  await expect(status).toHaveCSS("direction", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
