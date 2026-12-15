# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/redesign-audit.spec.ts >> Redesigned Editor Multi-Viewport Screenshot & UX Audit >> Premium About page: storytelling, interactive showcase, brand logos, FAQ & responsive audit
- Location: tests/visual/redesign-audit.spec.ts:590:3

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('h1').first()
Expected substring: "Great interfaces start with a better prototype."
Received string:    "ERR"
Timeout: 10000ms

Call log:
  - Expect "toContainText" locator('h1').first() with timeout 10000ms
  - waiting for locator('h1').first()
    23 × locator resolved to <h1 class="text-[10rem] md:text-[14rem] font-black text-transparent bg-clip-text bg-gradient-to-br from-red-600 via-orange-600 to-amber-600 leading-none opacity-20 select-none">ERR</h1>
       - unexpected value "ERR"

```

```yaml
- heading "ERR" [level=1]
```

# Test source

```ts
  499 | 
  500 |     // Mobile 390px visual check on Pinterest Pin layout
  501 |     await page.setViewportSize({ width: 390, height: 844 });
  502 |     await page.goto("/platform/pinterest", { waitUntil: "domcontentloaded" });
  503 |     await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
  504 |     const pinMobOverflow = await page.evaluate(
  505 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  506 |     );
  507 |     expect(pinMobOverflow).toBeFalsy();
  508 |     await page.screenshot({
  509 |       path: path.join(SCREENSHOT_DIR, "phase2-pinterest-mobile.png"),
  510 |       fullPage: false,
  511 |     });
  512 |   });
  513 | 
  514 |   test("verifies redesigned 21st.dev /guides & /blog editorial hubs, search, collections, and compact consent", async ({
  515 |     page,
  516 |   }) => {
  517 |     // 1. Desktop 1440px Guides Hub
  518 |     await page.setViewportSize({ width: 1440, height: 900 });
  519 |     await page.goto("/guides", { waitUntil: "domcontentloaded" });
  520 | 
  521 |     // Confirm compact non-obstructive Cookie Consent banner + Preferences toggle
  522 |     const consentDialog = page.getByRole("dialog", { name: "Cookie and privacy consent preferences" });
  523 |     await expect(consentDialog).toBeVisible();
  524 |     const consentBox = await consentDialog.boundingBox();
  525 |     expect(consentBox && consentBox.width <= 420).toBeTruthy();
  526 |     await consentDialog.getByRole("button", { name: "Preferences" }).click();
  527 |     await expect(consentDialog.getByText("Privacy-safe Analytics")).toBeVisible();
  528 |     await consentDialog.getByRole("button", { name: "Essential Only" }).click();
  529 | 
  530 |     await expect(page.getByText("THE REVIEWCRAFT JOURNAL")).toBeVisible();
  531 |     await expect(page.getByRole("heading", { name: "Design better interfaces." })).toBeVisible();
  532 |     await expect(page.getByText("ReviewCraft Design Guide")).toHaveCount(0);
  533 | 
  534 |     // Capture redesigned Guides hub desktop screenshot before filtering
  535 |     await page.screenshot({
  536 |       path: path.join(SCREENSHOT_DIR, "guides-hub-desktop.png"),
  537 |       fullPage: false,
  538 |     });
  539 | 
  540 |     // Verify Platform Guide Collections logos load cleanly
  541 |     await expect
  542 |       .poll(
  543 |         async () =>
  544 |           page.evaluate(() =>
  545 |             Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'))
  546 |               .filter((img) => !img.complete || img.naturalWidth === 0)
  547 |               .map((img) => img.src)
  548 |           ),
  549 |         { timeout: 6000 }
  550 |       )
  551 |       .toEqual([]);
  552 | 
  553 |     // Test fuzzy / alias search ("a11y" -> finds WCAG guide) and category tabs
  554 |     const searchInput = page.getByRole("searchbox", {
  555 |       name: "Search articles, platforms and guides",
  556 |     });
  557 |     await searchInput.fill("a11y");
  558 |     await expect(page.getByText(/Search results \(/)).toBeVisible();
  559 |     await page.getByRole("button", { name: "Clear article search" }).click();
  560 | 
  561 |     // 2. Desktop 1440px Blog Hub
  562 |     await page.goto("/blog", { waitUntil: "domcontentloaded" });
  563 |     await expect(page.getByRole("heading", { name: "Ideas, guides & interface breakdowns." })).toBeVisible();
  564 |     await page.screenshot({
  565 |       path: path.join(SCREENSHOT_DIR, "blog-hub-desktop.png"),
  566 |       fullPage: false,
  567 |     });
  568 | 
  569 |     // 3. Updated Guide Detail Page (check bespoke hero cover SVG + PlatformLogo related tools)
  570 |     await page.goto("/guides/review-mockups", { waitUntil: "domcontentloaded" });
  571 |     await expect(page.getByRole("navigation", { name: "Article table of contents" })).toBeVisible();
  572 |     await page.screenshot({
  573 |       path: path.join(SCREENSHOT_DIR, "guides-detail-updated-desktop.png"),
  574 |       fullPage: false,
  575 |     });
  576 | 
  577 |     // 4. Mobile 390px Guides Hub
  578 |     await page.setViewportSize({ width: 390, height: 844 });
  579 |     await page.goto("/guides", { waitUntil: "domcontentloaded" });
  580 |     const mobOverflow = await page.evaluate(
  581 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  582 |     );
  583 |     expect(mobOverflow).toBeFalsy();
  584 |     await page.screenshot({
  585 |       path: path.join(SCREENSHOT_DIR, "guides-hub-mobile.png"),
  586 |       fullPage: false,
  587 |     });
  588 |   });
  589 | 
  590 |   test("Premium About page: storytelling, interactive showcase, brand logos, FAQ & responsive audit", async ({
  591 |     page,
  592 |   }) => {
  593 |     await page.setViewportSize({ width: 1440, height: 900 });
  594 |     await page.goto("/about", { waitUntil: "networkidle" });
  595 | 
  596 |     // Hero & H1
  597 |     const h1 = page.locator("h1").first();
  598 |     await expect(h1).toBeVisible();
> 599 |     await expect(h1).toContainText("Great interfaces start with a better prototype.");
      |                      ^ Error: expect(locator).toContainText(expected) failed
  600 | 
  601 |     // Interactive Product Showcase tabs & viewport toggle
  602 |     await expect(page.getByRole("tab", { name: "Review Card" })).toHaveAttribute(
  603 |       "aria-selected",
  604 |       "true"
  605 |     );
  606 |     await page.getByRole("tab", { name: "Messaging UI" }).click();
  607 |     await expect(page.getByRole("tab", { name: "Messaging UI" })).toHaveAttribute(
  608 |       "aria-selected",
  609 |       "true"
  610 |     );
  611 |     await page.getByRole("button", { name: "390px", exact: true }).click();
  612 |     await page.getByRole("tab", { name: "E-Commerce" }).click();
  613 | 
  614 |     // FAQ accordion toggle
  615 |     const faqBtn = page.getByRole("button", { name: "Who is ReviewCraft built for?" });
  616 |     await faqBtn.click();
  617 |     await expect(faqBtn).toHaveAttribute("aria-expanded", "true");
  618 | 
  619 |     // Brand logo img integrity
  620 |     const brandImgs = page.locator('img[src*="/brands/"]');
  621 |     const imgCount = await brandImgs.count();
  622 |     expect(imgCount).toBeGreaterThan(10);
  623 |     const brokenLogos = await page.evaluate(() => {
  624 |       return Array.from(document.querySelectorAll('img[src*="/brands/"]'))
  625 |         .filter((img) => {
  626 |           const el = img as HTMLImageElement;
  627 |           return !el.complete || el.naturalWidth === 0;
  628 |         })
  629 |         .map((el) => el.getAttribute("src"));
  630 |     });
  631 |     expect(brokenLogos).toEqual([]);
  632 | 
  633 |     // Core legal and product links present
  634 |     for (const href of [
  635 |       "/studio",
  636 |       "/platforms",
  637 |       "/guides",
  638 |       "/acceptable-use",
  639 |       "/privacy-policy",
  640 |       "/contact",
  641 |     ]) {
  642 |       const linkCount = await page.locator(`a[href="${href}"]`).count();
  643 |       expect(linkCount, `Expected link to ${href}`).toBeGreaterThan(0);
  644 |     }
  645 | 
  646 |     // Desktop 1440px horizontal overflow check + screenshot
  647 |     const desktopOverflow = await page.evaluate(
  648 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  649 |     );
  650 |     expect(desktopOverflow).toBeFalsy();
  651 |     await page.setViewportSize({ width: 1440, height: 900 });
  652 |     await page.evaluate(() => window.scrollTo(0, 0));
  653 |     await page.screenshot({
  654 |       path: path.join(SCREENSHOT_DIR, "about-desktop.png"),
  655 |       fullPage: false,
  656 |     });
  657 | 
  658 |     // Tablet 768px & small mobile 320px overflow checks
  659 |     for (const vp of [
  660 |       { width: 768, height: 1024 },
  661 |       { width: 320, height: 568 },
  662 |     ]) {
  663 |       await page.setViewportSize(vp);
  664 |       const ov = await page.evaluate(
  665 |         () => document.documentElement.scrollWidth > window.innerWidth + 2
  666 |       );
  667 |       expect(ov, `Overflow at ${vp.width}px`).toBeFalsy();
  668 |     }
  669 | 
  670 |     // Mobile 390px screenshot & overflow check
  671 |     await page.setViewportSize({ width: 390, height: 844 });
  672 |     await page.evaluate(() => window.scrollTo(0, 0));
  673 |     const mobOverflow = await page.evaluate(
  674 |       () => document.documentElement.scrollWidth > window.innerWidth + 2
  675 |     );
  676 |     expect(mobOverflow).toBeFalsy();
  677 |     await page.screenshot({
  678 |       path: path.join(SCREENSHOT_DIR, "about-mobile.png"),
  679 |       fullPage: false,
  680 |     });
  681 |   });
  682 | });
  683 | 
```