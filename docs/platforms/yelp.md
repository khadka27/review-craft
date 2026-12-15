# Yelp

- **Platform ID:** `yelp`
- **Category:** Business Reviews
- **Existing Route:** `/platform/yelp`
- **Reference URL:** https://www.yelp.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Yelp Consumer Review 2026
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

Yelp consumer review card with red star badges, reviewer city/stat counts, and photo strip.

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
- **Primary:** `#ff1a1a`
- **Text:** `#2d2e2f`
- **Secondary Text:** `#6e7072`
- **Border:** `#ebebeb`

### Dark Theme Colors
- **Background:** `#18191c`
- **Surface:** `#202124`
- **Text:** `#e8eaed`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 40px
- **Icon Size:** 16px
- **Header Height:** 48px
- **Radius:** card=8px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
