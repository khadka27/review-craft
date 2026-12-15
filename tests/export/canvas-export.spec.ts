import { test, expect } from "@playwright/test";

test.describe("Logical Canvas Export Suite", () => {
  test("opens export dialog, verifies computed DPR dimensions, and keeps financial disclosure enforced", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

    // Dismiss cookie banner if present so no overlay intercepts clicks
    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // Verify 2x PNG export modal shows 780 x 1688 for iPhone 13 (390x844)
    await page.getByRole("button", { name: /^Export$/i }).click();
    await expect(page.getByText(/780 × 1688px/i)).toBeVisible();

    await page.getByRole("button", { name: "3x" }).click();
    await expect(page.getByText(/1170 × 2532px/i)).toBeVisible();
    await page.getByRole("button", { name: "Cancel" }).click();

    // Verify financial sandbox safeguard
    await page.getByPlaceholder("Search platforms…").fill("PayID");
    await page.getByRole("button", { name: /PayID Australia Sandbox/i }).first().click();
    await page.getByRole("button", { name: /^Export$/i }).click();
    await expect(
      page.getByText(/Financial sandbox exports always retain a visible educational sample footer/i)
    ).toBeVisible();
  });
});
