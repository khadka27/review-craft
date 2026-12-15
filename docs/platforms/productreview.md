# ProductReview.com.au

- **Platform ID:** `productreview`
- **Category:** Business Reviews
- **Existing Route:** `/platform/productreview`
- **Reference URL:** https://www.productreview.com.au/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 Web & Mobile UI
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

Australian consumer review card featuring emerald star ratings, pros/cons highlights, and location.

## Typography Tokens

- **Font Family:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.45
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#1a73e8`
- **Text:** `#1f2937`
- **Secondary Text:** `#5f6368`
- **Border:** `#e5e7eb`

### Dark Theme Colors
- **Background:** `#18191c`
- **Surface:** `#202124`
- **Text:** `#e8eaed`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 36px
- **Icon Size:** 16px
- **Header Height:** 48px
- **Radius:** card=12px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
