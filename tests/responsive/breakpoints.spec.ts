import { test, expect } from "@playwright/test";

const VIEWPORT_WIDTHS = [320, 375, 390, 393, 402, 430, 440, 768, 1024, 1280, 1440, 1920, 2560];

test.describe("Responsive Breakpoint Coverage (320px - 2560px)", () => {
  for (const width of VIEWPORT_WIDTHS) {
    test(`Studio workspace fits cleanly without horizontal overflow at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/studio", { waitUntil: "domcontentloaded" });

      await expect(page.locator("#studio-logical-canvas")).toBeVisible();

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 2;
      });
      expect(hasOverflow).toBeFalsy();
    });
  }
});
