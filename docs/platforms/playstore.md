# Google Play Store

- **Platform ID:** `playstore`
- **Category:** Apps & Entertainment
- **Existing Route:** `/platform/playstore`
- **Reference URL:** https://play.google.com/store
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 Store & Media UI
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

Google Play Android app review layout with Material emerald helpful prompt.

## Typography Tokens

- **Font Family:** `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.4
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#f2f2f7`
- **Primary:** `#007aff`
- **Text:** `#1c1c1e`
- **Secondary Text:** `#6c6c70`
- **Border:** `#d1d1d6`

### Dark Theme Colors
- **Background:** `#171a21`
- **Surface:** `#1b2838`
- **Text:** `#c7d5e0`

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
