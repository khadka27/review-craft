# Xiaohongshu (Little Red Book)

- **Platform ID:** `xiaohongshu`
- **Category:** Social Media
- **Existing Route:** `/platform/xiaohongshu`
- **Reference URL:** https://www.xiaohongshu.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 Feed UI
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

Xiaohongshu social lifestyle note card with media gallery and tag chips.

## Typography Tokens

- **Font Family:** `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Heading Size:** 15px
- **Body Size:** 15px
- **Caption Size:** 13px
- **Line Height:** 1.4
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#0f1419`
- **Text:** `#0f1419`
- **Secondary Text:** `#536471`
- **Border:** `#eff3f4`

### Dark Theme Colors
- **Background:** `#000000`
- **Surface:** `#0a0a0a`
- **Text:** `#e7e9ea`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 40px
- **Icon Size:** 18px
- **Header Height:** 52px
- **Radius:** card=12px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
