# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/redesign-audit.spec.ts >> Redesigned Editor Multi-Viewport Screenshot & UX Audit >> verifies 3-column editorial article UI across blog & guide slugs (desktop 1440px)
- Location: tests/visual/redesign-audit.spec.ts:72:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('navigation', { name: 'Article table of contents' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('navigation', { name: 'Article table of contents' }) with timeout 10000ms
  - waiting for getByRole('navigation', { name: 'Article table of contents' })

```

```yaml
- text: Internal Server Error
```

# Test source

```ts
  1   | import fs from "node:fs";
  2   | import path from "node:path";
  3   | import { test, expect } from "@playwright/test";
  4   | 
  5   | const SCREENSHOT_DIR =
  6   |   "/home/khadka27/.gemini/antigravity/brain/8a263644-a977-4d97-bad7-ea9ffac16d3a/screenshots";
  7   | 
  8   | fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  9   | 
  10  | const AUDIT_VIEWPORTS = [
  11  |   { name: "mobile-390x844", width: 390, height: 844, route: "/chat/discord" },
  12  |   { name: "tablet-768x1024", width: 768, height: 1024, route: "/platform/google" },
  13  |   { name: "laptop-1280x800", width: 1280, height: 800, route: "/studio" },
  14  |   { name: "desktop-1440x900", width: 1440, height: 900, route: "/platform/shopify" },
  15  |   { name: "fullhd-1920x1080", width: 1920, height: 1080, route: "/payment/payid" },
  16  | ];
  17  | 
  18  | test.describe("Redesigned Editor Multi-Viewport Screenshot & UX Audit", () => {
  19  |   for (const vp of AUDIT_VIEWPORTS) {
  20  |     test(`captures and verifies ${vp.name} (${vp.route})`, async ({ page }) => {
  21  |       await page.setViewportSize({ width: vp.width, height: vp.height });
  22  |       await page.goto(vp.route, { waitUntil: "domcontentloaded" });
  23  |       await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
  24  | 
  25  |       const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  26  |       if (await acceptCookies.isVisible().catch(() => false)) {
  27  |         await acceptCookies.click();
  28  |       }
  29  | 
  30  |       // Check mobile bottom sheet 3-snap transitions on mobile/tablet portrait
  31  |       if (vp.width < 1024) {
  32  |         const expandBtn = page.getByRole("button", { name: "Expand bottom sheet" });
  33  |         const collapseBtn = page.getByRole("button", { name: "Collapse bottom sheet" });
  34  |         await expect(expandBtn).toBeVisible();
  35  |         await expandBtn.click();   // collapsed -> half
  36  |         await collapseBtn.click(); // half -> collapsed (clean unobstructed screenshot)
  37  |       }
  38  | 
  39  |       // Verify zero horizontal overflow
  40  |       const overflow = await page.evaluate(
  41  |         () => document.documentElement.scrollWidth > window.innerWidth + 2
  42  |       );
  43  |       expect(overflow).toBeFalsy();
  44  | 
  45  |       await page.screenshot({
  46  |         path: path.join(SCREENSHOT_DIR, `${vp.name}.png`),
  47  |         fullPage: false,
  48  |       });
  49  |     });
  50  |   }
  51  | 
  52  |   test("verifies direct preview selection & zoom controls on Studio", async ({ page }) => {
  53  |     await page.setViewportSize({ width: 1280, height: 800 });
  54  |     await page.goto("/studio", { waitUntil: "domcontentloaded" });
  55  |     await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
  56  | 
  57  |     const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  58  |     await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
  59  |     if (await acceptCookies.isVisible().catch(() => false)) {
  60  |       await acceptCookies.click();
  61  |     }
  62  | 
  63  |     // Click avatar in preview to auto-focus Media tab
  64  |     await page.locator("#studio-logical-canvas img").first().click();
  65  |     await expect(page.getByRole("heading", { name: "Media" })).toBeVisible();
  66  | 
  67  |     // Test zoom controls
  68  |     await page.getByRole("button", { name: "Zoom in" }).click();
  69  |     await page.getByRole("button", { name: "Fit", exact: true }).click();
  70  |   });
  71  | 
  72  |   test("verifies 3-column editorial article UI across blog & guide slugs (desktop 1440px)", async ({
  73  |     page,
  74  |   }) => {
  75  |     await page.setViewportSize({ width: 1440, height: 900 });
  76  | 
  77  |     // Guide slug with markdown tables & structured headings
  78  |     await page.goto("/guides/mobile-ui-dimensions-for-ios-and-android", {
  79  |       waitUntil: "domcontentloaded",
  80  |     });
  81  |     const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  82  |     await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
  83  |     if (await acceptCookies.isVisible().catch(() => false)) {
  84  |       await acceptCookies.click();
  85  |     }
  86  | 
> 87  |     await expect(page.getByRole("navigation", { name: "Article table of contents" })).toBeVisible();
      |                                                                                       ^ Error: expect(locator).toBeVisible() failed
  88  |     await expect(page.locator("table")).toBeVisible();
  89  |     await expect(page.getByText("Related Mockup Tools")).toBeVisible();
  90  |     const guideOverflow = await page.evaluate(
  91  |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  92  |     );
  93  |     expect(guideOverflow).toBeFalsy();
  94  |     await page.screenshot({
  95  |       path: path.join(SCREENSHOT_DIR, "article-guide-desktop.png"),
  96  |       fullPage: false,
  97  |     });
  98  | 
  99  |     // Blog slug with key takeaways, cover image, and sticky TOC
  100 |     await page.goto("/blog/are-fake-reviews-illegal-us-ftc-rule", {
  101 |       waitUntil: "domcontentloaded",
  102 |     });
  103 |     await expect(page.getByRole("navigation", { name: "Article table of contents" })).toBeVisible();
  104 |     await expect(page.getByText("Key Takeaways")).toBeVisible();
  105 |     const blogOverflow = await page.evaluate(
  106 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  107 |     );
  108 |     expect(blogOverflow).toBeFalsy();
  109 |     await page.screenshot({
  110 |       path: path.join(SCREENSHOT_DIR, "article-blog-desktop.png"),
  111 |       fullPage: false,
  112 |     });
  113 |   });
  114 | 
  115 |   test("verifies responsive editorial article mobile layout & floating TOC drawer (390px)", async ({
  116 |     page,
  117 |   }) => {
  118 |     await page.setViewportSize({ width: 390, height: 844 });
  119 |     await page.goto("/guides/how-to-design-a-mobile-chat-interface", {
  120 |       waitUntil: "domcontentloaded",
  121 |     });
  122 |     const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  123 |     await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
  124 |     if (await acceptCookies.isVisible().catch(() => false)) {
  125 |       await acceptCookies.click();
  126 |     }
  127 | 
  128 |     const overflow = await page.evaluate(
  129 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  130 |     );
  131 |     expect(overflow).toBeFalsy();
  132 | 
  133 |     await page.screenshot({
  134 |       path: path.join(SCREENSHOT_DIR, "article-mobile-390x844.png"),
  135 |       fullPage: false,
  136 |     });
  137 | 
  138 |     const tocBtn = page.getByRole("button", { name: "Open table of contents" });
  139 |     await expect(tocBtn).toBeVisible();
  140 |     await tocBtn.click();
  141 |     await expect(page.getByText("Table of Contents")).toBeVisible();
  142 |   });
  143 | 
  144 |   const PILOT_CONTENT_ROUTES = [
  145 |     "/platform/amazon",
  146 |     "/platform/google",
  147 |     "/chat/messenger",
  148 |     "/platform/discord",
  149 |     "/platform/instagram",
  150 |     "/platform/shopify",
  151 |   ];
  152 | 
  153 |   test("verifies redesigned below-generator 21st.dev platform content on 6 core routes", async ({
  154 |     page,
  155 |   }) => {
  156 |     await page.setViewportSize({ width: 1280, height: 800 });
  157 | 
  158 |     for (const route of PILOT_CONTENT_ROUTES) {
  159 |       await page.goto(route, { waitUntil: "domcontentloaded" });
  160 |       const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  161 |       if (await acceptCookies.isVisible().catch(() => false)) {
  162 |         await acceptCookies.click();
  163 |       }
  164 | 
  165 |       await expect(page.locator("#seo-overview-heading")).toBeVisible();
  166 |       await expect(page.locator("#platform-anatomy-heading")).toBeVisible();
  167 |       await expect(page.locator("#seo-howto-heading")).toBeVisible();
  168 |       await expect(page.locator("#related-tools-heading")).toBeVisible();
  169 |       await expect(page.locator("#platform-faq-heading")).toBeVisible();
  170 |       await expect(page.getByText(/Generator control:/i)).toHaveCount(0);
  171 | 
  172 |       const overflow = await page.evaluate(
  173 |         () => document.documentElement.scrollWidth > window.innerWidth + 2
  174 |       );
  175 |       expect(overflow).toBeFalsy();
  176 | 
  177 |       if (route === "/platform/amazon") {
  178 |         // Test interactive anatomy marker & capture desktop anatomy section screenshot
  179 |         const anatomyHeading = page.locator("#platform-anatomy-heading");
  180 |         await anatomyHeading.scrollIntoViewIfNeeded();
  181 |         await page.getByRole("button", { name: /2/ }).first().click();
  182 |         await page.screenshot({
  183 |           path: path.join(SCREENSHOT_DIR, "amazon-content-desktop.png"),
  184 |           fullPage: false,
  185 |         });
  186 |       }
  187 | 
```