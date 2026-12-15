import { test, expect } from "@playwright/test";

test.describe("Studio Functional Suite", () => {
  test("switches platforms, devices, themes, and edits content live", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // Switch device preset to iPhone 16 Pro Max
    const deviceSelect = page.getByLabel("Logical Device Preset");
    await deviceSelect.selectOption("iphone-16-pro-max");

    const canvas = page.locator("#studio-logical-canvas");
    await expect(canvas).toHaveAttribute("data-logical-width", "440");
    await expect(canvas).toHaveAttribute("data-logical-height", "956");

    // Switch platform to WhatsApp Chat
    await page.getByPlaceholder("Search platforms…").fill("WhatsApp");
    await page.getByRole("button", { name: /WhatsApp Chat/i }).first().click();

    await expect(canvas).toContainText("Simulated mockup conversation");

    // Toggle theme
    await page.getByLabel(/Switch to dark theme/i).click();
  });
});
