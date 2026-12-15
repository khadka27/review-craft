# Amazon

- **Platform ID:** `amazon`
- **Category:** E-Commerce
- **Existing Route:** `/platform/amazon`
- **Reference URL:** https://www.amazon.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Amazon Product Review 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

Amazon verified product review card with orange stars, product variation line, and helpful count.

## Typography Tokens

- **Font Family:** `Arial, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- **Heading Size:** 14px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.43
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#131921`
- **Text:** `#0f1111`
- **Secondary Text:** `#565959`
- **Border:** `#d5d9d9`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 34px
- **Icon Size:** 16px
- **Header Height:** 44px
- **Radius:** card=8px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
