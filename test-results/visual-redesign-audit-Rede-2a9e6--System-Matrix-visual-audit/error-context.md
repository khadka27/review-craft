# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual/redesign-audit.spec.ts >> Redesigned Editor Multi-Viewport Screenshot & UX Audit >> SEO Localization, Language Switcher & Design System Matrix visual audit
- Location: tests/visual/redesign-audit.spec.ts:959:3

# Error details

```
Error: expect(locator).toHaveAttribute(expected) failed

Locator:  locator('html')
Expected: "fr"
Received: "de"
Timeout:  10000ms

Call log:
  - Expect "toHaveAttribute" locator('html') with timeout 10000ms
  - waiting for locator('html')
    17 × locator resolved to <html class="" lang="de">…</html>
       - unexpected value "de"

```

```yaml
- document:
  - navigation
  - region "Créez une maquette d’avis client pour votre interface"
  - main
  - heading "Outils dédiés au prototypage d’avis" [level=2]
  - paragraph: Chaque éditeur propose un jeu de données fictif distinct pour valider vos composants sans Lorem ipsum.
  - link "Prototypage de composant Concevoir une carte d’avis pour web ou mobile Personnalisez un exemple détaillé d’avis produit pour vérifier le cadrage des avatars, des étoiles et des paragraphes sur écran étroit. Ouvrir le modèle":
    - /url: /fr/review-card-generator
  - link "Interface carte locale Prévisualiser une carte d’avis style Google Configurez un avis fictif d’établissement local avec badge Local Guide, cinq étoiles et texte court pour vos démonstrations UX. Ouvrir le modèle":
    - /url: /fr/google-review-mockup
  - link "Maquettes SaaS & Agence Concevoir une carte témoignage pour landing page Assemblez une citation courte avec nom, fonction et entreprise afin d’équilibrer vos grilles de preuve sociale avant l’intégration finale. Ouvrir le modèle":
    - /url: /fr/testimonial-card-generator
  - heading "Trois étapes de la maquette à l’export" [level=2]
  - text: "01"
  - heading "Choisir un gabarit" [level=3]
  - paragraph: Démarrez avec une carte neutre, un format carte locale ou un témoignage SaaS.
  - text: "02"
  - heading "Adapter le texte accentué" [level=3]
  - paragraph: Vérifiez la lisibilité des guillemets français et libellés longs sur mobile et bureau.
  - text: "03"
  - heading "Exporter votre visuel" [level=3]
  - paragraph: Téléchargez une image nette en PNG, JPEG ou WebP pour vos présentations.
  - contentinfo
  - alert: Créer une maquette d’avis client | ReviewCraft
```

# Test source

```ts
  909  |         .map((img) => img.getAttribute("src"))
  910  |     );
  911  |     expect(brokenLogos).toEqual([]);
  912  | 
  913  |     // 8. Multi-viewport overflow & screenshot checks (320px through 2560px)
  914  |     for (const vp of [
  915  |       { width: 320, height: 568 },
  916  |       { width: 375, height: 812 },
  917  |       { width: 1024, height: 768 },
  918  |       { width: 1280, height: 800 },
  919  |       { width: 1920, height: 1080 },
  920  |     ]) {
  921  |       await page.setViewportSize(vp);
  922  |       const ov = await page.evaluate(
  923  |         () => document.documentElement.scrollWidth > window.innerWidth + 2
  924  |       );
  925  |       expect(ov, `Overflow at ${vp.width}px`).toBeFalsy();
  926  |     }
  927  | 
  928  |     await page.setViewportSize({ width: 768, height: 1024 });
  929  |     await page.evaluate(() => window.scrollTo(0, 0));
  930  |     expect(
  931  |       await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
  932  |     ).toBeFalsy();
  933  |     await page.screenshot({
  934  |       path: path.join(SCREENSHOT_DIR, "homepage-after-tablet.png"),
  935  |       fullPage: false,
  936  |     });
  937  | 
  938  |     await page.setViewportSize({ width: 2560, height: 1440 });
  939  |     await page.evaluate(() => window.scrollTo(0, 0));
  940  |     expect(
  941  |       await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
  942  |     ).toBeFalsy();
  943  |     await page.screenshot({
  944  |       path: path.join(SCREENSHOT_DIR, "homepage-after-ultrawide.png"),
  945  |       fullPage: false,
  946  |     });
  947  | 
  948  |     await page.setViewportSize({ width: 390, height: 844 });
  949  |     await page.evaluate(() => window.scrollTo(0, 0));
  950  |     expect(
  951  |       await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2)
  952  |     ).toBeFalsy();
  953  |     await page.screenshot({
  954  |       path: path.join(SCREENSHOT_DIR, "homepage-after-mobile.png"),
  955  |       fullPage: false,
  956  |     });
  957  |   });
  958  | 
  959  |   test("SEO Localization, Language Switcher & Design System Matrix visual audit", async ({
  960  |     page,
  961  |   }) => {
  962  |     await page.setViewportSize({ width: 1440, height: 900 });
  963  | 
  964  |     // 1. Design System responsive matrix at /review-design-system
  965  |     await page.goto("/review-design-system", { waitUntil: "networkidle" });
  966  |     const essentialBtn = page.getByRole("button", { name: /Essential Only/i });
  967  |     if (await essentialBtn.isVisible().catch(() => false)) {
  968  |       await essentialBtn.click();
  969  |     }
  970  |     await expect(page.locator("#responsive-test-matrix")).toBeVisible();
  971  |     await page
  972  |       .locator("#responsive-test-matrix")
  973  |       .getByRole("tab", { name: "German Long Labels (DE)" })
  974  |       .click();
  975  |     await expect(
  976  |       page.locator("#responsive-test-matrix").getByText("Maximilian Donaudampfschiffahrt").first()
  977  |     ).toBeVisible();
  978  |     await page.locator("#responsive-test-matrix").scrollIntoViewIfNeeded();
  979  |     await page.screenshot({
  980  |       path: path.join(SCREENSHOT_DIR, "seo-design-matrix-desktop.png"),
  981  |       fullPage: false,
  982  |     });
  983  | 
  984  |     // 2. German localized landing page & mobile overflow check
  985  |     await page.goto("/de", { waitUntil: "networkidle" });
  986  |     await expect(page.locator("html")).toHaveAttribute("lang", "de");
  987  |     await expect(page.locator("h1").first()).toContainText("Eine Bewertungskarte für dein Design erstellen");
  988  |     await page.screenshot({
  989  |       path: path.join(SCREENSHOT_DIR, "seo-de-home-desktop.png"),
  990  |       fullPage: false,
  991  |     });
  992  | 
  993  |     for (const width of [320, 390, 768]) {
  994  |       await page.setViewportSize({ width, height: 844 });
  995  |       const overflow = await page.evaluate(
  996  |         () => document.documentElement.scrollWidth > window.innerWidth + 2
  997  |       );
  998  |       expect(overflow, `Horizontal overflow on /de at ${width}px`).toBeFalsy();
  999  |     }
  1000 | 
  1001 |     // 3. LanguageSwitcher navigation from /de -> /fr
  1002 |     await page.setViewportSize({ width: 1280, height: 800 });
  1003 |     const frSwitch = page.getByRole("navigation", { name: "Language switcher" }).getByRole("link", {
  1004 |       name: "Français",
  1005 |     });
  1006 |     await frSwitch.scrollIntoViewIfNeeded();
  1007 |     await frSwitch.click();
  1008 |     await page.waitForURL("**/fr");
> 1009 |     await expect(page.locator("html")).toHaveAttribute("lang", "fr");
       |                                        ^ Error: expect(locator).toHaveAttribute(expected) failed
  1010 |   });
  1011 | });
  1012 | 
```