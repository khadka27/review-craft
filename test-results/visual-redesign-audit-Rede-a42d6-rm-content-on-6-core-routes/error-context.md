# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/redesign-audit.spec.ts >> Redesigned Editor Multi-Viewport Screenshot & UX Audit >> verifies redesigned below-generator 21st.dev platform content on 6 core routes
- Location: tests/visual/redesign-audit.spec.ts:153:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#seo-overview-heading')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('#seo-overview-heading') with timeout 10000ms
  - waiting for locator('#seo-overview-heading')

```

```yaml
- text: Internal Server Error
```

# Test source

```ts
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
  87  |     await expect(page.getByRole("navigation", { name: "Article table of contents" })).toBeVisible();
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
> 165 |       await expect(page.locator("#seo-overview-heading")).toBeVisible();
      |                                                           ^ Error: expect(locator).toBeVisible() failed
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
  188 |       if (route === "/platform/shopify") {
  189 |         // Verify Desktop device mode renders crisp, readable review card without giant empty height
  190 |         await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
  191 |         await page.getByRole("button", { name: "Desktop", exact: true }).click();
  192 |         await page.screenshot({
  193 |           path: path.join(SCREENSHOT_DIR, "shopify-desktop-mode.png"),
  194 |           fullPage: false,
  195 |         });
  196 |       }
  197 |     }
  198 | 
  199 |     // Verify Daraz Desktop mode (matches user feedback screenshot)
  200 |     await page.goto("/platform/daraz", { waitUntil: "domcontentloaded" });
  201 |     await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
  202 |     await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
  203 |     await page.getByRole("button", { name: "Desktop", exact: true }).click();
  204 |     await page.screenshot({
  205 |       path: path.join(SCREENSHOT_DIR, "daraz-desktop-fixed.png"),
  206 |       fullPage: false,
  207 |     });
  208 | 
  209 |     // Mobile content verification on Amazon at 390px
  210 |     await page.setViewportSize({ width: 390, height: 844 });
  211 |     await page.goto("/platform/amazon", { waitUntil: "domcontentloaded" });
  212 |     await expect(page.locator("#platform-anatomy-heading")).toBeVisible();
  213 |     await page.locator("#platform-anatomy-heading").scrollIntoViewIfNeeded();
  214 |     const mobOverflow = await page.evaluate(
  215 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  216 |     );
  217 |     expect(mobOverflow).toBeFalsy();
  218 |     await page.screenshot({
  219 |       path: path.join(SCREENSHOT_DIR, "amazon-content-mobile.png"),
  220 |       fullPage: false,
  221 |     });
  222 |   });
  223 | 
  224 |   test("verifies global 21st.dev dark mega footer on desktop (1440px) and mobile (390px)", async ({
  225 |     page,
  226 |   }) => {
  227 |     await page.setViewportSize({ width: 1440, height: 900 });
  228 |     await page.goto("/about", { waitUntil: "domcontentloaded" });
  229 |     const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  230 |     await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
  231 |     if (await acceptCookies.isVisible().catch(() => false)) {
  232 |       await acceptCookies.click();
  233 |     }
  234 | 
  235 |     const footer = page.locator("footer").last();
  236 |     await footer.scrollIntoViewIfNeeded();
  237 | 
  238 |     // Confirm zero internal scrollbars in navigation columns
  239 |     const hasInternalScrollbars = await page.evaluate(() => {
  240 |       const lists = Array.from(document.querySelectorAll("footer ul"));
  241 |       return lists.some((ul) => ul.scrollHeight > ul.clientHeight + 2 && getComputedStyle(ul).overflowY === "auto");
  242 |     });
  243 |     expect(hasInternalScrollbars).toBeFalsy();
  244 | 
  245 |     await expect(footer.getByText("Your next design starts here.")).toBeVisible();
  246 |     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  247 |     await page.screenshot({
  248 |       path: path.join(SCREENSHOT_DIR, "footer-desktop.png"),
  249 |       fullPage: false,
  250 |     });
  251 | 
  252 |     // Expandable platform directory & overflow check
  253 |     await footer.getByRole("button", { name: /Explore all platforms/i }).click();
  254 |     await expect(footer.getByText("Business reviews")).toBeVisible();
  255 | 
  256 |     const desktopOverflow = await page.evaluate(
  257 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  258 |     );
  259 |     expect(desktopOverflow).toBeFalsy();
  260 | 
  261 |     // Mobile 390px footer accordion & wordmark scaling
  262 |     await page.setViewportSize({ width: 390, height: 844 });
  263 |     await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  264 |     const reviewAccordion = footer.getByRole("button", { name: "Review tools" });
  265 |     await expect(reviewAccordion).toBeVisible();
```