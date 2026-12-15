import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";

const SCREENSHOT_DIR =
  "/home/khadka27/.gemini/antigravity/brain/8a263644-a977-4d97-bad7-ea9ffac16d3a/screenshots";

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const AUDIT_VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844, route: "/chat/discord" },
  { name: "tablet-768x1024", width: 768, height: 1024, route: "/platform/google" },
  { name: "laptop-1280x800", width: 1280, height: 800, route: "/studio" },
  { name: "desktop-1440x900", width: 1440, height: 900, route: "/platform/shopify" },
  { name: "fullhd-1920x1080", width: 1920, height: 1080, route: "/payment/payid" },
];

test.describe("Redesigned Editor Multi-Viewport Screenshot & UX Audit", () => {
  for (const vp of AUDIT_VIEWPORTS) {
    test(`captures and verifies ${vp.name} (${vp.route})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(vp.route, { waitUntil: "domcontentloaded" });
      await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

      const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
      if (await acceptCookies.isVisible().catch(() => false)) {
        await acceptCookies.click();
      }

      // Check mobile bottom sheet 3-snap transitions on mobile/tablet portrait
      if (vp.width < 1024) {
        const expandBtn = page.getByRole("button", { name: "Expand bottom sheet" });
        const collapseBtn = page.getByRole("button", { name: "Collapse bottom sheet" });
        await expect(expandBtn).toBeVisible();
        await expandBtn.click();   // collapsed -> half
        await collapseBtn.click(); // half -> collapsed (clean unobstructed screenshot)
      }

      // Verify zero horizontal overflow
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow).toBeFalsy();

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${vp.name}.png`),
        fullPage: false,
      });
    });
  }

  test("verifies direct preview selection & zoom controls on Studio", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // Click avatar in preview to auto-focus Media tab
    await page.locator("#studio-logical-canvas img").first().click();
    await expect(page.getByRole("heading", { name: "Media" })).toBeVisible();

    // Test zoom controls
    await page.getByRole("button", { name: "Zoom in" }).click();
    await page.getByRole("button", { name: "Fit", exact: true }).click();
  });
});
