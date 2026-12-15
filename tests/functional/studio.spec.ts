import { test, expect } from "@playwright/test";

test.describe("Studio Functional Suite", () => {
  test("switches platforms via Command Dialog, switches devices, edits content, undo/redo, and toggles panel", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // Open Device tab in vertical Navigation Rail and switch preset to iPhone 16 Pro Max
    await page.getByRole("navigation", { name: "Editor sections" }).getByRole("button", { name: "Device" }).click();
    await page.getByRole("button", { name: /iPhone 16 Pro Max/i }).click();

    const canvas = page.locator("#studio-logical-canvas");
    await expect(canvas).toHaveAttribute("data-logical-width", "440");
    await expect(canvas).toHaveAttribute("data-logical-height", "956");

    // Collapse & Re-expand Editing Panel
    await page.getByRole("button", { name: "Collapse panel" }).click();
    await page.getByRole("button", { name: "Expand editing panel" }).click();

    // Open Command Menu and switch to WhatsApp Chat
    await page.getByRole("button", { name: "Switch platform" }).click();
    await page.getByLabel("Search platform templates").fill("WhatsApp");
    await page.getByRole("button", { name: /WhatsApp Chat/i }).first().click();

    await expect(canvas).toContainText("Simulated mockup conversation");

    // Edit Message via MessageListEditor & verify Undo/Redo
    await page.getByRole("button", { name: /Add message/i }).click();
    await expect(canvas).toContainText("New sample message");

    await page.getByRole("button", { name: "Undo" }).click();
    await expect(canvas).not.toContainText("New sample message");

    await page.getByRole("button", { name: "Redo" }).click();
    await expect(canvas).toContainText("New sample message");

    // Toggle theme in floating preview bar
    await page.getByLabel(/Switch preview to dark mode/i).click();
  });
});
