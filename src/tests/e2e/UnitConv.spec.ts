import { test, expect } from "@playwright/test";

test("should correctly convert and display 5", async ({ page }) => {
  await page.goto("/");

  const valueEl = page.locator("[data-value]");

  await valueEl.fill("5");

  const form = page.locator("[data-form]");

  await form.evaluate((form) => (form as HTMLFormElement).requestSubmit());

  const lengthEl = page.locator("[data-length]");
  const volumeEl = page.locator("[data-volume]");
  const massEl = page.locator("[data-mass]");

  await expect(lengthEl).toHaveText(
    "5 meters = 16.41 feet | 5 feet = 1.52 meters",
  );
  await expect(volumeEl).toHaveText(
    "5 liters = 1.32 gallons | 5 gallons = 18.94 liters",
  );
  await expect(massEl).toHaveText(
    "5 kilos = 11.02 pounds | 5 pounds = 2.27 kilos",
  );
});
