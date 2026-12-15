# Steam

- **Platform ID:** `steam`
- **Category:** Apps & Entertainment
- **Existing Route:** `/platform/steam`
- **Reference URL:** https://store.steampowered.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Steam Store Review 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** dark
- **Default Logical Device:** `iphone-13`

## Overview

Steam Recommended/Not Recommended review card with playtime and helpful counters.

## Typography Tokens

- **Font Family:** `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.4
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#1b2838`
- **Surface:** `#16202d`
- **Primary:** `#66c0f4`
- **Text:** `#acb2b8`
- **Secondary Text:** `#8091a2`
- **Border:** `#2a475e`

### Dark Theme Colors
- **Background:** `#171a21`
- **Surface:** `#1b2838`
- **Text:** `#c7d5e0`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 34px
- **Icon Size:** 18px
- **Header Height:** 44px
- **Radius:** card=4px, avatar=2px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
