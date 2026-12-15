# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: seo/seo-content.spec.ts >> Technical SEO & Content Verification Suite >> verifies unique metadata, canonical, JSON-LD, and mobile layout on /bill-generator/amazon
- Location: tests/seo/seo-content.spec.ts:53:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /Sample E-Commerce Invoice Layout Guide & PDF Tool/i
Received string:  ""
Timeout: 10000ms

Call log:
  - Expect "toHaveTitle" with timeout 10000ms
    23 × locator resolved to <html>…</html>
       - unexpected value ""

```

```yaml
- text: Internal Server Error
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | const SEO_AUDIT_ROUTES = [
  4  |   {
  5  |     route: "/chat/discord",
  6  |     expectedTitle: /Discord Chat Mockup Tool for UI Design/i,
  7  |     expectedSection: /Discord Chat Mockup Tool Overview & Scope/i,
  8  |   },
  9  |   {
  10 |     route: "/chat/messenger",
  11 |     expectedTitle: /Messenger Chat Mockup & UI Preview Tool/i,
  12 |     expectedSection: /Messenger Chat Mockup & UI Preview Tool Overview & Scope/i,
  13 |   },
  14 |   {
  15 |     route: "/chat/instagram",
  16 |     expectedTitle: /Instagram DM Mockup for UI Prototyping/i,
  17 |     expectedSection: /Instagram DM Mockup for UI Prototyping Overview & Scope/i,
  18 |   },
  19 |   {
  20 |     route: "/platform/google",
  21 |     expectedTitle: /Google Review UI Mockup & Rating Design Tool/i,
  22 |     expectedSection: /Frequently Asked Questions/i,
  23 |   },
  24 |   {
  25 |     route: "/platform/shopify",
  26 |     expectedTitle: /Shopify Product Review & Testimonial UI Design/i,
  27 |     expectedSection: /OS 2\.0 Storefront Theme Prototyping/i,
  28 |   },
  29 |   {
  30 |     route: "/payment/phonepe",
  31 |     expectedTitle: /PhonePe UPI Verification & Fraud Prevention Guide/i,
  32 |     expectedSection: /How to Verify Authentic PhonePe UPI Settlements Safely/i,
  33 |   },
  34 |   {
  35 |     route: "/payment/cashapp",
  36 |     expectedTitle: /Cash App Payment Verification & Fraud Awareness Guide/i,
  37 |     expectedSection: /How to Verify Authentic Cash App Settlements Safely/i,
  38 |   },
  39 |   {
  40 |     route: "/bill-generator/amazon",
  41 |     expectedTitle: /Sample E-Commerce Invoice Layout Guide & PDF Tool/i,
  42 |     expectedSection: /Designing Accessible, Print-Safe E-Commerce Invoices/i,
  43 |   },
  44 |   {
  45 |     route: "/guides/how-to-design-a-mobile-chat-interface",
  46 |     expectedTitle: /How to Design a Mobile Chat Interface/i,
  47 |     expectedSection: /Consecutive Message Grouping/i,
  48 |   },
  49 | ];
  50 | 
  51 | test.describe("Technical SEO & Content Verification Suite", () => {
  52 |   for (const item of SEO_AUDIT_ROUTES) {
  53 |     test(`verifies unique metadata, canonical, JSON-LD, and mobile layout on ${item.route}`, async ({
  54 |       page,
  55 |     }) => {
  56 |       await page.setViewportSize({ width: 390, height: 844 });
  57 |       await page.goto(item.route, { waitUntil: "domcontentloaded" });
  58 | 
> 59 |       await expect(page).toHaveTitle(item.expectedTitle);
     |                          ^ Error: expect(page).toHaveTitle(expected) failed
  60 | 
  61 |       const metaDesc = await page.locator('meta[name="description"]').getAttribute("content");
  62 |       expect(metaDesc && metaDesc.length > 60).toBeTruthy();
  63 | 
  64 |       const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  65 |       expect(canonical).toContain(item.route);
  66 | 
  67 |       // Verify JSON-LD structured data is valid and contains zero fabricated AggregateRating
  68 |       const jsonLdScripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  69 |       expect(jsonLdScripts.length).toBeGreaterThan(0);
  70 |       for (const raw of jsonLdScripts) {
  71 |         expect(raw).not.toContain('"AggregateRating"');
  72 |         JSON.parse(raw);
  73 |       }
  74 | 
  75 |       // Verify /SEO body section rendered in DOM
  76 |       await expect(page.getByText(item.expectedSection).first()).toBeVisible();
  77 | 
  78 |       // Confirm zero horizontal overflow on mobile
  79 |       const overflow = await page.evaluate(
  80 |         () => document.documentElement.scrollWidth > window.innerWidth + 2
  81 |       );
  82 |       expect(overflow).toBeFalsy();
  83 |     });
  84 |   }
  85 | 
  86 |   test("verifies /sitemap.xml includes new supporting guides and studio route", async ({
  87 |     request,
  88 |   }) => {
  89 |     const res = await request.get("/sitemap.xml");
  90 |     expect(res.status()).toBe(200);
  91 |     const body = await res.text();
  92 |     expect(body).toContain("/studio");
  93 |     expect(body).toContain("/chat/discord");
  94 |     expect(body).toContain("/guides/how-to-design-a-mobile-chat-interface");
  95 |     expect(body).toContain("/platform/generic-5-star");
  96 |   });
  97 | });
  98 | 
```