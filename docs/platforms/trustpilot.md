# Trustpilot

- **Platform ID:** `trustpilot`
- **Category:** Business Reviews
- **Existing Route:** `/platform/trustpilot`
- **Reference URL:** https://www.trustpilot.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Trustpilot Web Card 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

Trustpilot emerald star-tile review card with verified order context and company response block.

## Typography Tokens

- **Font Family:** `"Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.45
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#fcfbf3`
- **Surface:** `#ffffff`
- **Primary:** `#00b67a`
- **Text:** `#191b22`
- **Secondary Text:** `#696a6a`
- **Border:** `#e5e5dd`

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
