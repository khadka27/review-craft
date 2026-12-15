import { test, expect } from "@playwright/test";

const SEO_AUDIT_ROUTES = [
  {
    route: "/chat/discord",
    expectedTitle: /Discord Chat Mockup Tool for UI Design/i,
    expectedSection: /Discord Chat Mockup Tool Overview & Scope/i,
  },
  {
    route: "/chat/messenger",
    expectedTitle: /Messenger Chat Mockup & UI Preview Tool/i,
    expectedSection: /Messenger Chat Mockup & UI Preview Tool Overview & Scope/i,
  },
  {
    route: "/chat/instagram",
    expectedTitle: /Instagram DM Mockup for UI Prototyping/i,
    expectedSection: /Instagram DM Mockup for UI Prototyping Overview & Scope/i,
  },
  {
    route: "/platform/google",
    expectedTitle: /Google Review UI Mockup & Rating Design Tool/i,
    expectedSection: /Frequently Asked Questions/i,
  },
  {
    route: "/platform/shopify",
    expectedTitle: /Shopify Product Review & Testimonial UI Design/i,
    expectedSection: /OS 2\.0 Storefront Theme Prototyping/i,
  },
  {
    route: "/payment/phonepe",
    expectedTitle: /PhonePe UPI Verification & Fraud Prevention Guide/i,
    expectedSection: /How to Verify Authentic PhonePe Settlements Safely/i,
  },
  {
    route: "/payment/cashapp",
    expectedTitle: /Cash App Payment Verification & Fraud Awareness Guide/i,
    expectedSection: /How to Verify Authentic Cash App Settlements Safely/i,
  },
  {
    route: "/bill-generator/amazon",
    expectedTitle: /Sample E-Commerce Invoice Layout Guide & PDF Tool/i,
    expectedSection: /Designing Accessible, Print-Safe E-Commerce Invoices/i,
  },
  {
    route: "/guides/how-to-design-a-mobile-chat-interface",
    expectedTitle: /How to Design a Mobile Chat Interface/i,
    expectedSection: /Consecutive Message Grouping/i,
  },
];

test.describe("Technical SEO & Content Verification Suite", () => {
  for (const item of SEO_AUDIT_ROUTES) {
    test(`verifies unique metadata, canonical, JSON-LD, and mobile layout on ${item.route}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(item.route, { waitUntil: "domcontentloaded" });

      await expect(page).toHaveTitle(item.expectedTitle);

      const metaDesc = await page.locator('meta[name="description"]').getAttribute("content");
      expect(metaDesc && metaDesc.length > 60).toBeTruthy();

      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toContain(item.route);

      // Verify JSON-LD structured data is valid and contains zero fabricated AggregateRating
      const jsonLdScripts = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLdScripts.length).toBeGreaterThan(0);
      for (const raw of jsonLdScripts) {
        expect(raw).not.toContain('"AggregateRating"');
        JSON.parse(raw);
      }

      // Verify educational/SEO body section rendered in DOM
      await expect(page.getByText(item.expectedSection).first()).toBeVisible();

      // Confirm zero horizontal overflow on mobile
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      expect(overflow).toBeFalsy();
    });
  }

  test("verifies /sitemap.xml includes new supporting guides and studio route", async ({
    request,
  }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain("/studio");
    expect(body).toContain("/chat/discord");
    expect(body).toContain("/guides/how-to-design-a-mobile-chat-interface");
    expect(body).toContain("/platform/generic-5-star");
  });
});
