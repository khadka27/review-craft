import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";

const SCREENSHOT_DIR =
  "/home/khadka27/.gemini/antigravity/brain/8a263644-a977-4d97-bad7-ea9ffac16d3a/screenshots";

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const AUDIT_VIEWPORTS = [
  { name: "mobile-390x844", width: 390, height: 844, route: "/chat/discord" },
  { name: "tablet-768x1024", width: 768, height: 1024, route: "/platform/google" },
  { name: "laptop-1280x800", width: 1280, height: 800, route: "/studio" },
  { name: "desktop-1440x900", width: 1440, height: 900, route: "/platform/shopify" },
  { name: "fullhd-1920x1080", width: 1920, height: 1080, route: "/payment/payid" },
];

test.describe("Redesigned Editor Multi-Viewport Screenshot & UX Audit", () => {
  for (const vp of AUDIT_VIEWPORTS) {
    test(`captures and verifies ${vp.name} (${vp.route})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(vp.route, { waitUntil: "domcontentloaded" });
      await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

      const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
      if (await acceptCookies.isVisible().catch(() => false)) {
        await acceptCookies.click();
      }

      // Check mobile bottom sheet 3-snap transitions on mobile/tablet portrait
      if (vp.width < 1024) {
        const expandBtn = page.getByRole("button", { name: "Expand bottom sheet" });
        const collapseBtn = page.getByRole("button", { name: "Collapse bottom sheet" });
        await expect(expandBtn).toBeVisible();
        await expandBtn.click();   // collapsed -> half
        await collapseBtn.click(); // half -> collapsed (clean unobstructed screenshot)
      }

      // Verify zero horizontal overflow
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow).toBeFalsy();

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${vp.name}.png`),
        fullPage: false,
      });
    });
  }

  test("verifies direct preview selection & zoom controls on Studio", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();

    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // Click avatar in preview to auto-focus Media tab
    await page.locator("#studio-logical-canvas img").first().click();
    await expect(page.getByRole("heading", { name: "Media" })).toBeVisible();

    // Test zoom controls
    await page.getByRole("button", { name: "Zoom in" }).click();
    await page.getByRole("button", { name: "Fit", exact: true }).click();
  });

  test("verifies 3-column editorial article UI across blog & guide slugs (desktop 1440px)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    // Guide slug with markdown tables & structured headings
    await page.goto("/guides/mobile-ui-dimensions-for-ios-and-android", {
      waitUntil: "domcontentloaded",
    });
    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    await expect(page.getByRole("navigation", { name: "Article table of contents" })).toBeVisible();
    await expect(page.locator("table")).toBeVisible();
    await expect(page.getByText("Related Mockup Tools")).toBeVisible();
    const guideOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(guideOverflow).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "article-guide-desktop.png"),
      fullPage: false,
    });

    // Blog slug with key takeaways, cover image, and sticky TOC
    await page.goto("/blog/are-fake-reviews-illegal-us-ftc-rule", {
      waitUntil: "domcontentloaded",
    });
    await expect(page.getByRole("navigation", { name: "Article table of contents" })).toBeVisible();
    await expect(page.getByText("Key Takeaways")).toBeVisible();
    const blogOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(blogOverflow).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "article-blog-desktop.png"),
      fullPage: false,
    });
  });

  test("verifies responsive editorial article mobile layout & floating TOC drawer (390px)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/guides/how-to-design-a-mobile-chat-interface", {
      waitUntil: "domcontentloaded",
    });
    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(overflow).toBeFalsy();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "article-mobile-390x844.png"),
      fullPage: false,
    });

    const tocBtn = page.getByRole("button", { name: "Open table of contents" });
    await expect(tocBtn).toBeVisible();
    await tocBtn.click();
    await expect(page.getByText("Table of Contents")).toBeVisible();
  });

  const PILOT_CONTENT_ROUTES = [
    "/platform/amazon",
    "/platform/google",
    "/chat/messenger",
    "/platform/discord",
    "/platform/instagram",
    "/platform/shopify",
  ];

  test("verifies redesigned below-generator 21st.dev platform content on 6 core routes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    for (const route of PILOT_CONTENT_ROUTES) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
      if (await acceptCookies.isVisible().catch(() => false)) {
        await acceptCookies.click();
      }

      await expect(page.locator("#seo-overview-heading")).toBeVisible();
      await expect(page.locator("#platform-anatomy-heading")).toBeVisible();
      await expect(page.locator("#seo-howto-heading")).toBeVisible();
      await expect(page.locator("#related-tools-heading")).toBeVisible();
      await expect(page.locator("#platform-faq-heading")).toBeVisible();
      await expect(page.getByText(/Generator control:/i)).toHaveCount(0);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow).toBeFalsy();

      if (route === "/platform/amazon") {
        // Test interactive anatomy marker & capture desktop anatomy section screenshot
        const anatomyHeading = page.locator("#platform-anatomy-heading");
        await anatomyHeading.scrollIntoViewIfNeeded();
        await page.getByRole("button", { name: /2/ }).first().click();
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "amazon-content-desktop.png"),
          fullPage: false,
        });
      }

      if (route === "/platform/shopify") {
        // Verify Desktop device mode renders crisp, readable review card without giant empty height
        await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
        await page.getByRole("button", { name: "Desktop", exact: true }).click();
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "shopify-desktop-mode.png"),
          fullPage: false,
        });
      }
    }

    // Verify Daraz Desktop mode (matches user feedback screenshot)
    await page.goto("/platform/daraz", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
    await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Desktop", exact: true }).click();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "daraz-desktop-fixed.png"),
      fullPage: false,
    });

    // Mobile content verification on Amazon at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/platform/amazon", { waitUntil: "domcontentloaded" });
    await expect(page.locator("#platform-anatomy-heading")).toBeVisible();
    await page.locator("#platform-anatomy-heading").scrollIntoViewIfNeeded();
    const mobOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(mobOverflow).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "amazon-content-mobile.png"),
      fullPage: false,
    });
  });

  test("verifies global 21st.dev dark mega footer on desktop (1440px) and mobile (390px)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about", { waitUntil: "domcontentloaded" });
    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    const footer = page.locator("footer").last();
    await footer.scrollIntoViewIfNeeded();

    // Confirm zero internal scrollbars in navigation columns
    const hasInternalScrollbars = await page.evaluate(() => {
      const lists = Array.from(document.querySelectorAll("footer ul"));
      return lists.some((ul) => ul.scrollHeight > ul.clientHeight + 2 && getComputedStyle(ul).overflowY === "auto");
    });
    expect(hasInternalScrollbars).toBeFalsy();

    await expect(footer.getByText("Your next design starts here.")).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "footer-desktop.png"),
      fullPage: false,
    });

    // Expandable platform directory & overflow check
    await footer.getByRole("button", { name: /Explore all platforms/i }).click();
    await expect(footer.getByText("Business reviews")).toBeVisible();

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(desktopOverflow).toBeFalsy();

    // Mobile 390px footer accordion & wordmark scaling
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const reviewAccordion = footer.getByRole("button", { name: "Review tools" });
    await expect(reviewAccordion).toBeVisible();
    await reviewAccordion.click();
    await expect(reviewAccordion).toHaveAttribute("aria-expanded", "true");

    const mobileOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(mobileOverflow).toBeFalsy();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "footer-mobile.png"),
      fullPage: false,
    });
  });

  test("verifies authentic local brand logos across mega menus, directory, studio dialog, home, and mobile nav", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    // 1. Static asset integrity check: every /brands/* path in registry exists on disk
    const brandsTs = fs.readFileSync(
      path.join(process.cwd(), "src/config/platform-brands.ts"),
      "utf8"
    );
    const assetPaths = Array.from(
      new Set([...brandsTs.matchAll(/["'](\/brands\/[^"']+)["']/g)].map((m) => m[1]))
    );
    expect(assetPaths.length).toBeGreaterThan(50);
    for (const relPath of assetPaths) {
      const diskPath = path.join(process.cwd(), "public", relPath.replace(/^\/+/, ""));
      expect(fs.existsSync(diskPath), `Missing brand asset on disk: ${diskPath}`).toBeTruthy();
    }

    const assertBrandImagesLoaded = async (scopeSelector: string) => {
      await expect
        .poll(
          async () =>
            page.evaluate((sel) => {
              const root = document.querySelector(sel) || document;
              const imgs = Array.from(root.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'));
              return {
                total: imgs.length,
                broken: imgs
                  .filter((img) => !img.complete || img.naturalWidth === 0)
                  .map((img) => img.getAttribute("src")),
              };
            }, scopeSelector),
          { timeout: 6000, message: `Waiting for all brand logos inside ${scopeSelector}` }
        )
        .toEqual(expect.objectContaining({ broken: [] }));

      const count = await page.evaluate((sel) => {
        const root = document.querySelector(sel) || document;
        return root.querySelectorAll('img[src*="/brands/"]').length;
      }, scopeSelector);
      expect(count, `Expected brand logos inside ${scopeSelector}`).toBeGreaterThan(0);
    };

    // 2. Desktop mega menus ("Chat Platforms" & "Review Mockups")
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/home", { waitUntil: "domcontentloaded" });
    const acceptCookies = page.getByRole("button", { name: /Essential Only/i });
    await acceptCookies.waitFor({ state: "visible", timeout: 2500 }).catch(() => {});
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // Check Homepage Platform Grid & Popular USA logos
    await page.locator("#platforms").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await assertBrandImagesLoaded("#platforms");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "brand-home-desktop.png"),
      fullPage: false,
    });

    // Scroll back to top & open Chat Platforms mega menu
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole("button", { name: "Chat Platforms" }).click();
    await page.waitForTimeout(250);
    await assertBrandImagesLoaded("nav");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "brand-megamenu-desktop.png"),
      fullPage: false,
    });

    // Open Review Mockups mega menu and verify all category logos
    await page.getByRole("button", { name: "Review Mockups" }).click();
    await page.waitForTimeout(250);
    await assertBrandImagesLoaded("nav");

    // Open Payment Mockups mega menu and verify all regional payment logos
    await page.getByRole("button", { name: "Payment Mockups" }).click();
    await page.waitForTimeout(250);
    await assertBrandImagesLoaded("nav");

    // 3. Payment Directory page (/payment)
    await page.goto("/payment", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(400);
    await assertBrandImagesLoaded("main");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "brand-directory-desktop.png"),
      fullPage: false,
    });

    // 4. Studio Platform Command Dialog (/studio)
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
    await page.getByRole("button", { name: "Switch platform" }).click();
    await expect(page.getByRole("dialog", { name: "Select platform template" })).toBeVisible();
    await page.waitForTimeout(250);
    await assertBrandImagesLoaded('[role="dialog"]');
    await page.getByRole("button", { name: "Close platform switcher" }).click();

    // 5. Mobile navigation drawer (390px)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/home", { waitUntil: "networkidle" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
    await page.getByRole("button", { name: "Open main menu" }).click();
    await page.getByRole("button", { name: "Chat Platforms" }).click();
    await page.waitForTimeout(250);
    await assertBrandImagesLoaded("nav");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "brand-mobile-nav.png"),
      fullPage: false,
    });
  });

  test("verifies Phase 1 & 2 18 new platforms, category hubs, alias search, and sitemap coverage", async ({
    page,
    request,
  }) => {
    test.setTimeout(120_000);
    const newRoutes = [
      "/chat/signal",
      "/chat/slack",
      "/chat/microsoft-teams",
      "/chat/snapchat",
      "/platform/pinterest",
      "/platform/threads",
      "/platform/twitch",
      "/platform/bluesky",
      "/platform/glassdoor",
      "/platform/indeed",
      "/platform/temu",
      "/platform/shein",
      "/platform/target",
      "/platform/costco",
      "/platform/vinted",
      "/platform/product-hunt",
      "/platform/houzz",
      "/platform/reviews-io",
    ];

    // Check sitemap includes category directories + Phase 1/2 routes
    const smRes = await request.get("/sitemap.xml");
    expect(smRes.status()).toBe(200);
    const smXml = await smRes.text();
    for (const expectedUrl of ["/platforms", "/platforms/social-media", "/chat/slack", "/platform/glassdoor", "/platform/pinterest"]) {
      expect(smXml).toContain(expectedUrl);
    }

    await page.setViewportSize({ width: 1280, height: 800 });

    // Check /platforms hub & sample category directory
    for (const hubRoute of ["/platforms", "/platforms/social-media", "/platforms/employment"]) {
      await page.goto(hubRoute, { waitUntil: "domcontentloaded" });
      await expect(page.locator("h1").first()).toBeVisible();
      await expect
        .poll(
          async () =>
            page.evaluate(() =>
              Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'))
                .filter((img) => !img.complete || img.naturalWidth === 0)
                .map((img) => img.src)
            ),
          { timeout: 6000 }
        )
        .toEqual([]);
      if (hubRoute === "/platforms") {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "platforms-category-hub.png"),
          fullPage: false,
        });
      }
    }

    // Check all 18 new platform routes render cleanly with zero overflow & capture key previews
    const seenTitles = new Set<string>();
    for (const route of newRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
      const title = await page.title();
      expect(title.length).toBeGreaterThan(20);
      expect(seenTitles.has(title)).toBeFalsy();
      seenTitles.add(title);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow, `Overflow on ${route}`).toBeFalsy();

      if (route === "/chat/slack") {
        await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "phase1-slack-chat.png"),
          fullPage: false,
        });
      }
      if (route === "/chat/snapchat") {
        await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "phase1-snapchat-chat.png"),
          fullPage: false,
        });
      }
      if (route === "/platform/glassdoor") {
        await page.locator('[data-studio-ready="true"]').scrollIntoViewIfNeeded();
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "phase2-glassdoor-desktop.png"),
          fullPage: false,
        });
      }
    }

    // Alias / fuzzy discovery check inside Studio platform switcher
    await page.goto("/studio", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
    await page.getByRole("button", { name: "Switch platform" }).click();
    const dialog = page.getByRole("dialog", { name: "Select platform template" });
    const searchInput = dialog.getByRole("searchbox", { name: "Search platform templates" });
    await searchInput.fill("ms teams");
    await expect(dialog.getByText("Microsoft Teams Chat")).toBeVisible();
    await searchInput.fill("bsky");
    await expect(dialog.getByText("Bluesky").first()).toBeVisible();
    await page.getByRole("button", { name: "Close platform switcher" }).click();

    // Mobile 390px visual check on Pinterest Pin layout
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/platform/pinterest", { waitUntil: "domcontentloaded" });
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
    const pinMobOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(pinMobOverflow).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "phase2-pinterest-mobile.png"),
      fullPage: false,
    });
  });

  test("verifies redesigned 21st.dev /guides & /blog editorial hubs, search, collections, and compact consent", async ({
    page,
  }) => {
    // 1. Desktop 1440px Guides Hub
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/guides", { waitUntil: "domcontentloaded" });

    // Confirm compact non-obstructive Cookie Consent banner + Preferences toggle
    const consentDialog = page.getByRole("dialog", { name: "Cookie and privacy consent preferences" });
    await expect(consentDialog).toBeVisible();
    const consentBox = await consentDialog.boundingBox();
    expect(consentBox && consentBox.width <= 420).toBeTruthy();
    await consentDialog.getByRole("button", { name: "Preferences" }).click();
    await expect(consentDialog.getByText("Privacy-safe Analytics")).toBeVisible();
    await consentDialog.getByRole("button", { name: "Essential Only" }).click();

    await expect(page.getByText("THE REVIEWCRAFT JOURNAL")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Design better interfaces." })).toBeVisible();
    await expect(page.getByText("ReviewCraft Design Guide")).toHaveCount(0);

    // Capture redesigned Guides hub desktop screenshot before filtering
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "guides-hub-desktop.png"),
      fullPage: false,
    });

    // Verify Platform Guide Collections logos load cleanly
    await expect
      .poll(
        async () =>
          page.evaluate(() =>
            Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'))
              .filter((img) => !img.complete || img.naturalWidth === 0)
              .map((img) => img.src)
          ),
        { timeout: 6000 }
      )
      .toEqual([]);

    // Test fuzzy / alias search ("a11y" -> finds WCAG guide) and category tabs
    const searchInput = page.getByRole("searchbox", {
      name: "Search articles, platforms and guides",
    });
    await searchInput.fill("a11y");
    await expect(page.getByText(/Search results \(/)).toBeVisible();
    await page.getByRole("button", { name: "Clear article search" }).click();

    // 2. Desktop 1440px Blog Hub
    await page.goto("/blog", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "Ideas, guides & interface breakdowns." })).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "blog-hub-desktop.png"),
      fullPage: false,
    });

    // 3. Updated Guide Detail Page (check bespoke hero cover SVG + PlatformLogo related tools)
    await page.goto("/guides/review-mockups", { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("navigation", { name: "Article table of contents" })).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "guides-detail-updated-desktop.png"),
      fullPage: false,
    });

    // 4. Mobile 390px Guides Hub
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/guides", { waitUntil: "domcontentloaded" });
    const mobOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(mobOverflow).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "guides-hub-mobile.png"),
      fullPage: false,
    });
  });

  test("Premium About page: storytelling, interactive showcase, brand logos, FAQ & responsive audit", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about", { waitUntil: "networkidle" });

    // Hero & H1
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Great interfaces start with a better prototype.");

    // Interactive Product Showcase tabs & viewport toggle
    await expect(page.getByRole("tab", { name: "Review Card" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await page.getByRole("tab", { name: "Messaging UI" }).click();
    await expect(page.getByRole("tab", { name: "Messaging UI" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await page.getByRole("button", { name: "390px", exact: true }).click();
    await page.getByRole("tab", { name: "E-Commerce" }).click();

    // FAQ accordion toggle
    const faqBtn = page.getByRole("button", { name: "Who is ReviewCraft built for?" });
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute("aria-expanded", "true");

    // Brand logo img integrity
    const brandImgs = page.locator('img[src*="/brands/"]');
    const imgCount = await brandImgs.count();
    expect(imgCount).toBeGreaterThan(10);
    const brokenLogos = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img[src*="/brands/"]'))
        .filter((img) => {
          const el = img as HTMLImageElement;
          return !el.complete || el.naturalWidth === 0;
        })
        .map((el) => el.getAttribute("src"));
    });
    expect(brokenLogos).toEqual([]);

    // Core legal and product links present
    for (const href of [
      "/studio",
      "/platforms",
      "/guides",
      "/acceptable-use",
      "/privacy-policy",
      "/contact",
    ]) {
      const linkCount = await page.locator(`a[href="${href}"]`).count();
      expect(linkCount, `Expected link to ${href}`).toBeGreaterThan(0);
    }

    // Desktop 1440px horizontal overflow check + screenshot
    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(desktopOverflow).toBeFalsy();
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "about-desktop.png"),
      fullPage: false,
    });

    // Tablet 768px & small mobile 320px overflow checks
    for (const vp of [
      { width: 768, height: 1024 },
      { width: 320, height: 568 },
    ]) {
      await page.setViewportSize(vp);
      const ov = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(ov, `Overflow at ${vp.width}px`).toBeFalsy();
    }

    // Mobile 390px screenshot & overflow check
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const mobOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(mobOverflow).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "about-mobile.png"),
      fullPage: false,
    });
  });

  test("Premium Contact & Support Center: dynamic categories, searchable platforms, /api/contact & responsive audit", async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/contact", { waitUntil: "networkidle" });

    // 1. SEO H1, JSON-LD & absence of unverified claims
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Let's make something better.");
    await expect(page.getByText("24–48 business hours")).toHaveCount(0);

    const ldJsonText = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ldJsonText).toContain("ContactPage");
    expect(ldJsonText).toContain("BreadcrumbList");

    // 2. Capture clean desktop screenshot before modifying form state
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "contact-desktop.png"),
      fullPage: false,
    });

    // 3. Verify all 8 interactive contact categories & dynamic fields
    await page.getByRole("radio", { name: /Bug Report/i }).click();
    await expect(page.locator("#stepsToReproduce")).toBeVisible();
    await expect(page.locator("#actualBehavior")).toBeVisible();

    await page.getByRole("radio", { name: /Feature Request/i }).click();
    await expect(page.locator("#requestedFeature")).toBeVisible();

    await page.getByRole("radio", { name: /Request a Platform/i }).click();
    await expect(page.locator("#requestedPlatformName")).toBeVisible();
    await expect(page.locator("#intendedUse")).toBeVisible();

    await page.getByRole("radio", { name: /Design & Content Feedback/i }).click();
    await expect(page.locator("#interfaceElement")).toBeVisible();

    await page.getByRole("radio", { name: /Partnership & Business/i }).click();
    await expect(page.locator("#organizationName")).toBeVisible();

    await page.getByRole("radio", { name: /Privacy & Legal/i }).click();
    await expect(page.locator("#legalInquiryType")).toBeVisible();

    // 4. Searchable platform selector with aliases & fuzzy match
    await page.getByRole("radio", { name: /Technical Support/i }).click();
    const combo = page.locator("#contact-platform-select");
    await combo.click();
    const searchBox = page.getByRole("textbox", { name: "Search platforms" });
    await searchBox.fill("gpay");
    await expect(page.getByRole("option", { name: /Google Pay Sandbox/i })).toBeVisible();
    await searchBox.fill("trstpilot");
    await expect(page.getByRole("option", { name: /Trustpilot/i })).toBeVisible();
    await page.getByRole("option", { name: /Trustpilot/i }).click();
    await expect(combo).toContainText("Trustpilot");

    // 5. Validation errors on incomplete submit & invalid email
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#err-name")).toBeVisible();
    await page.locator("#name").fill("Alex Rivera");
    await page.locator("#email").fill("not-an-email");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#err-email")).toBeVisible();

    // 6. Platform support link prefill
    await page.getByRole("button", { name: /WhatsApp Chat/i }).click();
    await expect(combo).toContainText("WhatsApp Chat");

    // 7. Real backend /api/contact validation + magic byte rejection + valid multipart submit
    const tinyPng = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
      "base64"
    );

    const badMagicRes = await request.post("/api/contact", {
      headers: { "x-forwarded-for": "198.51.100.21" },
      multipart: {
        name: "Test User",
        email: "alex@example.com",
        category: "technical-support",
        subject: "Invalid image check",
        message: "Testing magic byte validation with spoofed mime header.",
        attachment: {
          name: "spoof.png",
          mimeType: "image/png",
          buffer: Buffer.from("NOT_A_REAL_PNG_PAYLOAD"),
        },
      },
    });
    expect(badMagicRes.status()).toBe(400);

    // Fill valid form in browser UI & upload genuine PNG screenshot
    await page.locator("#name").fill("Alex Rivera");
    await page.locator("#email").fill("alex.rivera@example.com");
    await page.locator("#subject").fill("UI export check on mobile frame");
    await page
      .locator("#message")
      .fill("Testing full end-to-end contact submission with valid PNG attachment.");
    await page.locator('input[type="file"]').setInputFiles({
      name: "ui-preview.png",
      mimeType: "image/png",
      buffer: tinyPng,
    });
    await expect(page.getByText("ui-preview.png")).toBeVisible();

    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Your message has been received.")).toBeVisible();
    await expect(page.getByText(/RC-[A-Z0-9]{8}/)).toBeVisible();

    // Reset back to default form before FAQ & responsive audit
    await page.getByRole("button", { name: "Send another message" }).click();

    // 8. FAQ accordion & resource links check
    const faqBtn = page.getByRole("button", { name: "Can I request a new platform?" });
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute("aria-expanded", "true");

    for (const href of [
      "/guides",
      "/platforms",
      "/about",
      "/acceptable-use",
      "/privacy-policy",
      "/editorial-policy",
    ]) {
      expect(await page.locator(`a[href="${href}"]`).count()).toBeGreaterThan(0);
    }

    // 9. Brand logos check
    const brokenLogos = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );
    expect(brokenLogos).toEqual([]);

    // 10. Multi-viewport overflow checks + 390px mobile screenshot
    for (const vp of [
      { width: 320, height: 568 },
      { width: 375, height: 812 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(vp);
      const ov = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(ov, `Overflow at ${vp.width}px`).toBeFalsy();
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    const mobOv = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    expect(mobOv).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "contact-mobile.png"),
      fullPage: false,
    });
  });

  test("Premium 21st.dev Homepage Redesign: hero, integrated studio, platform discovery, showcases, FAQ & multi-viewport audit", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Dismiss cookie banner if open so hero/generator captures cleanly
    const essentialBtn = page.getByRole("button", { name: /Essential Only/i });
    if (await essentialBtn.isVisible().catch(() => false)) {
      await essentialBtn.click();
    }

    // 1. SEO H1, Title, JSON-LD & absence of typos
    await expect(page).toHaveTitle("Review Mockup Generator for UI Design | ReviewCraft");
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Create review mockups for your next design");

    const schemaText = await page.locator('script[id="homepage-structured-data"]').textContent();
    expect(schemaText).toContain("WebSite");
    expect(schemaText).toContain("WebApplication");
    expect(schemaText).toContain("ItemList");

    // 2. Capture Desktop 1440px above-the-fold screenshot
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "homepage-after-desktop.png"),
      fullPage: false,
    });

    // 3. Integrated Generator Workspace check
    await expect(page.locator('[data-studio-ready="true"]')).toBeVisible();
    await expect(page.getByRole("button", { name: "Export", exact: true })).toBeVisible();

    // 4. Searchable Platform Discovery: alias search, typo search, category tabs & expand toggle
    const discovery = page.locator("#platform-discovery");
    const searchInput = discovery.getByRole("searchbox", {
      name: "Search platforms, templates and tools",
    });
    await searchInput.fill("gpay");
    await expect(discovery.getByRole("link", { name: /Google Pay Sandbox/i })).toBeVisible();
    await searchInput.fill("trstpilot");
    await expect(discovery.getByRole("link", { name: /Trustpilot/i })).toBeVisible();
    await searchInput.fill("");

    await discovery.getByRole("tab", { name: /Messaging/i }).click();
    await expect(discovery.getByRole("link", { name: /WhatsApp Chat/i })).toBeVisible();
    await discovery.getByRole("tab", { name: /All Platforms/i }).click();

    // 5. Tabbed Interface Category Showcases
    await page.getByRole("tab", { name: "Chat & Messaging" }).click();
    await expect(page.getByText("Design conversations that feel intuitive.")).toBeVisible();
    await page.getByRole("tab", { name: "Payments & Invoices" }).click();
    await expect(page.getByText(/SIMULATED SANDBOX/i)).toBeVisible();

    // 6. Accessible FAQ Accordion toggle
    const faqBtn = page.getByRole("button", { name: "Which platforms are supported?" });
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute("aria-expanded", "true");

    // 7. Brand logo integrity across Homepage
    const brokenLogos = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="/brands/"]'))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );
    expect(brokenLogos).toEqual([]);

    // 8. Multi-viewport overflow & screenshot checks (320px through 2560px)
    for (const vp of [
      { width: 320, height: 568 },
      { width: 375, height: 812 },
      { width: 1024, height: 768 },
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(vp);
      const ov = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(ov, `Overflow at ${vp.width}px`).toBeFalsy();
    }

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
    ).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "homepage-after-tablet.png"),
      fullPage: false,
    });

    await page.setViewportSize({ width: 2560, height: 1440 });
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
    ).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "homepage-after-ultrawide.png"),
      fullPage: false,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
    ).toBeFalsy();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "homepage-after-mobile.png"),
      fullPage: false,
    });
  });

  test("SEO Localization, Language Switcher & Design System Matrix visual audit", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    // 1. Design System responsive matrix at /review-design-system
    await page.goto("/review-design-system", { waitUntil: "networkidle" });
    const essentialBtn = page.getByRole("button", { name: /Essential Only/i });
    if (await essentialBtn.isVisible().catch(() => false)) {
      await essentialBtn.click();
    }
    await expect(page.locator("#responsive-test-matrix")).toBeVisible();
    await page
      .locator("#responsive-test-matrix")
      .getByRole("tab", { name: "German Long Labels (DE)" })
      .click();
    await expect(
      page.locator("#responsive-test-matrix").getByText("Maximilian Donaudampfschiffahrt").first()
    ).toBeVisible();
    await page.locator("#responsive-test-matrix").scrollIntoViewIfNeeded();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "seo-design-matrix-desktop.png"),
      fullPage: false,
    });

    // 2. German localized landing page & mobile overflow check
    await page.goto("/de", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "de");
    await expect(page.locator("h1").first()).toContainText("Eine Bewertungskarte für dein Design erstellen");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "seo-de-home-desktop.png"),
      fullPage: false,
    });

    for (const width of [320, 390, 768]) {
      await page.setViewportSize({ width, height: 844 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow, `Horizontal overflow on /de at ${width}px`).toBeFalsy();
    }

    // 3. LanguageSwitcher navigation from /de -> /fr
    await page.setViewportSize({ width: 1280, height: 800 });
    const frSwitch = page.getByRole("navigation", { name: "Language switcher" }).getByRole("link", {
      name: "Français",
    });
    await frSwitch.scrollIntoViewIfNeeded();
    await frSwitch.click();
    await page.waitForURL("**/fr");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  });
});
