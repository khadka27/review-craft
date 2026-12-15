import { test, expect } from "@playwright/test";

test.describe("Logical Canvas Export Suite", () => {
  test("verifies default 2x PNG export modal, advanced settings, and financial sandbox safeguard", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // Hardware frame + notch/cutout remain displayed in the live editor preview
    await expect(page.locator('#studio-logical-canvas [data-editor-only="true"]').first()).toBeVisible();

    // Primary Export button opens SimpleExportModal for tight card screenshot (not full 844px tall empty phone frame)
    await page.getByRole("button", { name: /^Export$/i }).click();
    await expect(page.getByText(/Output size: \d+ × \d+px \(PNG @ 2x\)/i)).toBeVisible();
    const sizeText = await page.getByText(/Output size: \d+ × \d+px \(PNG @ 2x\)/i).textContent();
    const heightMatch = sizeText?.match(/Output size: \d+ × (\d+)px/i);
    expect(Number(heightMatch?.[1] || 0)).toBeGreaterThan(200);
    expect(Number(heightMatch?.[1] || 9999)).toBeLessThan(1100);
    await page.getByRole("button", { name: "Close export modal" }).click();

    // Switch to PayID sandbox via Command Dialog and verify full-screen mobile dimensions (780x1688 @ 2x, 1170x2532 @ 3x) & safeguard
    await page.getByRole("button", { name: "Switch platform" }).click();
    await page.getByLabel("Search platform templates").fill("PayID");
    await page.getByRole("button", { name: /PayID Australia Sandbox/i }).first().click();

    await page.getByRole("button", { name: /^Export$/i }).click();
    await expect(page.getByText(/780 × 1688px \(PNG @ 2x\)/i)).toBeVisible();

    await page.getByRole("button", { name: "3x" }).click();
    await expect(page.getByText(/1170 × 2532px \(PNG @ 3x\)/i)).toBeVisible();
    await expect(
      page.getByText(/Financial sandbox exports keep a demonstration notice/i)
    ).toBeVisible();
  });
});
