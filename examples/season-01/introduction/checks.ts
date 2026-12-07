import { expect, test } from "@playwright/test";

test("conflicting booleans have an implicit winner while variant has one choice", async ({
  page,
}) => {
  await page.goto("/");
  const example = page.getByRole("region", { name: /EP001/ });
  await expect(
    example.getByText(
      "primary=true, secondary=true. Selected variant: primary.",
    ),
  ).toBeVisible();
  const buttons = example.getByRole("button", { name: "Save", exact: true });
  await expect(buttons).toHaveCount(2);
  await expect(buttons.nth(0)).toHaveAttribute("data-variant", "primary");
  await expect(buttons.nth(1)).toHaveAttribute("data-variant", "secondary");
  await expect(buttons.nth(1)).toHaveAttribute("type", "button");
});

for (const name of [
  "Native HTML",
  "Thin React wrapper",
  "Variant and children",
]) {
  test(`${name} preserves named button and keyboard form submission`, async ({
    page,
  }) => {
    await page.goto("/");
    const form = page.getByRole("form", { name, exact: true });
    const button = form.getByRole("button", { name: "Save", exact: true });
    const count = form.getByLabel("Submit count");
    await expect(button).toHaveJSProperty("tagName", "BUTTON");
    await expect(button).toHaveAttribute("type", "submit");
    await button.focus();
    await expect(button).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(count).toHaveText("1");
    await page.keyboard.press("Space");
    await expect(count).toHaveText("2");
  });
}
