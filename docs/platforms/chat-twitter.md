# X DM Chat

- **Platform ID:** `chat-twitter`
- **Category:** Messaging
- **Existing Route:** `/chat/twitter`
- **Reference URL:** https://x.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** X Direct Messages 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

X direct message conversation UI with clean monochrome header and rounded pill composer.

## Typography Tokens

- **Font Family:** `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 15px
- **Caption Size:** 11px
- **Line Height:** 1.35
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#1d9bf0`
- **Text:** `#0f1419`
- **Secondary Text:** `#536471`
- **Border:** `#eff3f4`

### Dark Theme Colors
- **Background:** `#000000`
- **Surface:** `#000000`
- **Text:** `#e7e9ea`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 36px
- **Icon Size:** 18px
- **Header Height:** 52px
- **Radius:** card=16px, bubble=20px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
