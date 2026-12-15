# AliExpress

- **Platform ID:** `aliexpress`
- **Category:** E-Commerce
- **Existing Route:** `/platform/aliexpress`
- **Reference URL:** https://www.aliexpress.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 Marketplace Review UI
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

AliExpress marketplace product review with SKU color/size line and buyer gallery.

## Typography Tokens

- **Font Family:** `Roboto, "Noto Sans", Arial, sans-serif`
- **Heading Size:** 15px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.43
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#ff9900`
- **Text:** `#0f1111`
- **Secondary Text:** `#565959`
- **Border:** `#d5d9d9`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 34px
- **Icon Size:** 16px
- **Header Height:** 48px
- **Radius:** card=8px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
