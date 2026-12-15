import { test, expect } from "@playwright/test";

const SAMPLE_PLATFORM_ROUTES = [
  { name: "Homepage", route: "/" },
  { name: "Studio Workspace", route: "/studio" },
  { name: "Google Reviews", route: "/platform/google" },
  { name: "Google AU", route: "/platform/google-au" },
  { name: "Trustpilot", route: "/platform/trustpilot" },
  { name: "Amazon", route: "/platform/amazon" },
  { name: "Yelp", route: "/platform/yelp" },
  { name: "Airbnb", route: "/platform/airbnb" },
  { name: "TripAdvisor", route: "/platform/tripadvisor" },
  { name: "Steam", route: "/platform/steam" },
  { name: "WhatsApp Chat", route: "/chat/whatsapp" },
  { name: "iMessage Chat", route: "/chat/imessage" },
  { name: "Messenger Chat", route: "/chat/messenger" },
  { name: "PayID Sandbox", route: "/payment/payid" },
  { name: "PhonePe Sandbox", route: "/payment/phonepay" },
  { name: "Bill Generator", route: "/bill-generator" },
];

test.describe("Platform Visual & SEO Preservation Suite", () => {
  for (const item of SAMPLE_PLATFORM_ROUTES) {
    test(`renders ${item.name} (${item.route}) with no horizontal overflow or runtime error`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      page.on("pageerror", (err) => consoleErrors.push(err.message));

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(item.route, { waitUntil: "domcontentloaded" });

      await expect(page.locator("h1, h2").first()).toBeVisible();

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 2;
      });
      expect(overflow).toBeFalsy();
      expect(consoleErrors).toEqual([]);
    });
  }
});
