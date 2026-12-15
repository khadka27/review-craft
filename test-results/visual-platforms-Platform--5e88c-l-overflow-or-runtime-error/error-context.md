# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/platforms.spec.ts >> Platform Visual & SEO Preservation Suite >> renders TripAdvisor (/platform/tripadvisor) with no horizontal overflow or runtime error
- Location: tests/visual/platforms.spec.ts:24:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('h1, h2').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('h1, h2').first() with timeout 10000ms
  - waiting for locator('h1, h2').first()

```

```yaml
- text: Internal Server Error
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | const SAMPLE_PLATFORM_ROUTES = [
  4  |   { name: "Homepage", route: "/" },
  5  |   { name: "Studio Workspace", route: "/studio" },
  6  |   { name: "Google Reviews", route: "/platform/google" },
  7  |   { name: "Google AU", route: "/platform/google-au" },
  8  |   { name: "Trustpilot", route: "/platform/trustpilot" },
  9  |   { name: "Amazon", route: "/platform/amazon" },
  10 |   { name: "Yelp", route: "/platform/yelp" },
  11 |   { name: "Airbnb", route: "/platform/airbnb" },
  12 |   { name: "TripAdvisor", route: "/platform/tripadvisor" },
  13 |   { name: "Steam", route: "/platform/steam" },
  14 |   { name: "WhatsApp Chat", route: "/chat/whatsapp" },
  15 |   { name: "iMessage Chat", route: "/chat/imessage" },
  16 |   { name: "Messenger Chat", route: "/chat/messenger" },
  17 |   { name: "PayID Sandbox", route: "/payment/payid" },
  18 |   { name: "PhonePe Sandbox", route: "/payment/phonepay" },
  19 |   { name: "Bill Generator", route: "/bill-generator" },
  20 | ];
  21 | 
  22 | test.describe("Platform Visual & SEO Preservation Suite", () => {
  23 |   for (const item of SAMPLE_PLATFORM_ROUTES) {
  24 |     test(`renders ${item.name} (${item.route}) with no horizontal overflow or runtime error`, async ({
  25 |       page,
  26 |     }) => {
  27 |       const consoleErrors: string[] = [];
  28 |       page.on("pageerror", (err) => consoleErrors.push(err.message));
  29 | 
  30 |       await page.setViewportSize({ width: 390, height: 844 });
  31 |       await page.goto(item.route, { waitUntil: "domcontentloaded" });
  32 | 
> 33 |       await expect(page.locator("h1, h2").first()).toBeVisible();
     |                                                    ^ Error: expect(locator).toBeVisible() failed
  34 | 
  35 |       const overflow = await page.evaluate(() => {
  36 |         return document.documentElement.scrollWidth > window.innerWidth + 2;
  37 |       });
  38 |       expect(overflow).toBeFalsy();
  39 |       expect(consoleErrors).toEqual([]);
  40 |     });
  41 |   }
  42 | });
  43 | 
```