# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/redesign-audit.spec.ts >> Redesigned Editor Multi-Viewport Screenshot & UX Audit >> verifies global 21st.dev dark mega footer on desktop (1440px) and mobile (390px)
- Location: tests/visual/redesign-audit.spec.ts:224:3

# Error details

```
Test timeout of 45000ms exceeded.
```

```
Error: locator.scrollIntoViewIfNeeded: Test timeout of 45000ms exceeded.
Call log:
  - waiting for locator('footer').last()

```

# Page snapshot

```yaml
- generic [active] [ref=e1]: Internal Server Error
```

# Test source

```ts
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
> 236 |     await footer.scrollIntoViewIfNeeded();
      |                  ^ Error: locator.scrollIntoViewIfNeeded: Test timeout of 45000ms exceeded.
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
  266 |     await reviewAccordion.click();
  267 |     await expect(reviewAccordion).toHaveAttribute("aria-expanded", "true");
  268 | 
  269 |     const mobileOverflow = await page.evaluate(
  270 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  271 |     );
  272 |     expect(mobileOverflow).toBeFalsy();
  273 | 
  274 |     await page.screenshot({
  275 |       path: path.join(SCREENSHOT_DIR, "footer-mobile.png"),
  276 |       fullPage: false,
  277 |     });
  278 |   });
  279 | 
  280 |   test("verifies authentic local brand logos across mega menus, directory, studio dialog, home, and mobile nav", async ({
  281 |     page,
  282 |   }) => {
  283 |     // 1. Static asset integrity check: every /brands/* path in registry exists on disk
  284 |     const brandsTs = fs.readFileSync(
  285 |       path.join(process.cwd(), "src/config/platform-brands.ts"),
  286 |       "utf8"
  287 |     );
  288 |     const assetPaths = Array.from(
  289 |       new Set([...brandsTs.matchAll(/["'](\/brands\/[^"']+)["']/g)].map((m) => m[1]))
  290 |     );
  291 |     expect(assetPaths.length).toBeGreaterThan(50);
  292 |     for (const relPath of assetPaths) {
  293 |       const diskPath = path.join(process.cwd(), "public", relPath.replace(/^\/+/, ""));
  294 |       expect(fs.existsSync(diskPath), `Missing brand asset on disk: ${diskPath}`).toBeTruthy();
  295 |     }
  296 | 
  297 |     const assertBrandImagesLoaded = async (scopeSelector: string) => {
  298 |       const stats = await page.evaluate((sel) => {
  299 |         const root = document.querySelector(sel) || document;
  300 |         const imgs = Array.from(root.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'));
  301 |         return {
  302 |           total: imgs.length,
  303 |           broken: imgs
  304 |             .filter((img) => !img.complete || img.naturalWidth === 0)
  305 |             .map((img) => img.getAttribute("src")),
  306 |         };
  307 |       }, scopeSelector);
  308 |       expect(stats.total, `Expected brand logos inside ${scopeSelector}`).toBeGreaterThan(0);
  309 |       expect(stats.broken, `Broken brand logos inside ${scopeSelector}`).toEqual([]);
  310 |     };
  311 | 
  312 |     // 2. Desktop mega menus ("Chat Platforms" & "Review Mockups")
  313 |     await page.setViewportSize({ width: 1440, height: 900 });
  314 |     await page.goto("/home", { waitUntil: "domcontentloaded" });
  315 |     const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
  316 |     await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
  317 |     if (await acceptCookies.isVisible().catch(() => false)) {
  318 |       await acceptCookies.click();
  319 |     }
  320 | 
  321 |     // Check Homepage Platform Grid & Popular USA logos
  322 |     await page.locator("#platforms").scrollIntoViewIfNeeded();
  323 |     await page.waitForTimeout(300);
  324 |     await assertBrandImagesLoaded("#platforms");
  325 | 
  326 |     // Scroll back to top & open Chat Platforms mega menu
  327 |     await page.evaluate(() => window.scrollTo(0, 0));
  328 |     await page.getByRole("button", { name: "Chat Platforms" }).click();
  329 |     await page.waitForTimeout(250);
  330 |     await assertBrandImagesLoaded("nav");
  331 |     await page.screenshot({
  332 |       path: path.join(SCREENSHOT_DIR, "brand-megamenu-desktop.png"),
  333 |       fullPage: false,
  334 |     });
  335 | 
  336 |     // Open Review Mockups mega menu and verify all category logos
```