# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/redesign-audit.spec.ts >> Redesigned Editor Multi-Viewport Screenshot & UX Audit >> verifies authentic local brand logos across mega menus, directory, studio dialog, home, and mobile nav
- Location: tests/visual/redesign-audit.spec.ts:280:3

# Error details

```
Test timeout of 45000ms exceeded.
```

```
Error: locator.scrollIntoViewIfNeeded: Test timeout of 45000ms exceeded.
Call log:
  - waiting for locator('#platforms')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]: Internal Server Error
```

# Test source

```ts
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
> 322 |     await page.locator("#platforms").scrollIntoViewIfNeeded();
      |                                      ^ Error: locator.scrollIntoViewIfNeeded: Test timeout of 45000ms exceeded.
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
  337 |     await page.getByRole("button", { name: "Review Mockups" }).click();
  338 |     await page.waitForTimeout(250);
  339 |     await assertBrandImagesLoaded("nav");
  340 | 
  341 |     // Open Payment Mockups mega menu and verify all regional payment logos
  342 |     await page.getByRole("button", { name: "Payment Mockups" }).click();
  343 |     await page.waitForTimeout(250);
  344 |     await assertBrandImagesLoaded("nav");
  345 | 
  346 |     // 3. Payment Directory page (/payment)
  347 |     await page.goto("/payment", { waitUntil: "domcontentloaded" });
  348 |     await page.waitForTimeout(400);
  349 |     await assertBrandImagesLoaded("main");
  350 |     await page.screenshot({
  351 |       path: path.join(SCREENSHOT_DIR, "brand-directory-desktop.png"),
  352 |       fullPage: false,
  353 |     });
  354 | 
  355 |     // 4. Studio Platform Command Dialog (/studio)
  356 |     await page.goto("/studio", { waitUntil: "domcontentloaded" });
  357 |     await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
  358 |     await page.getByRole("button", { name: "Switch platform" }).click();
  359 |     await expect(page.getByRole("dialog", { name: "Select platform template" })).toBeVisible();
  360 |     await page.waitForTimeout(250);
  361 |     await assertBrandImagesLoaded('[role="dialog"]');
  362 |     await page.getByRole("button", { name: "Close platform switcher" }).click();
  363 | 
  364 |     // 5. Mobile navigation drawer (390px)
  365 |     await page.setViewportSize({ width: 390, height: 844 });
  366 |     await page.goto("/home", { waitUntil: "domcontentloaded" });
  367 |     await page.getByRole("button", { name: "Open main menu" }).click();
  368 |     await page.getByRole("button", { name: "Chat Platforms" }).click();
  369 |     await page.waitForTimeout(250);
  370 |     await assertBrandImagesLoaded("nav");
  371 |     await page.screenshot({
  372 |       path: path.join(SCREENSHOT_DIR, "brand-mobile-nav.png"),
  373 |       fullPage: false,
  374 |     });
  375 |   });
  376 | });
  377 | 
```