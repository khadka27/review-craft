# Google Australia

- **Platform ID:** `google-au`
- **Category:** Business Reviews
- **Existing Route:** `/platform/google-au`
- **Reference URL:** https://maps.google.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Google Maps AU Material 3 (2026)
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

Shared Google Maps review renderer localized with Australian spelling and suburb formats.

## Typography Tokens

- **Font Family:** `Roboto, "Noto Sans", Arial, sans-serif`
- **Heading Size:** 14px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.43
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#1a73e8`
- **Text:** `#202124`
- **Secondary Text:** `#5f6368`
- **Border:** `#dadce0`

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
