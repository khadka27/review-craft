# Discord

- **Platform ID:** `discord`
- **Category:** Social Media
- **Existing Route:** `/platform/discord`
- **Reference URL:** https://discord.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Discord Dark Slate 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** dark, light
- **Default Logical Device:** `iphone-13`

## Overview

Discord channel message group with role badge, emoji reactions, and dark slate surface.

## Typography Tokens

- **Font Family:** `"gg sans", "Noto Sans", "Helvetica Neue", Helvetica, Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 16px
- **Caption Size:** 12px
- **Line Height:** 1.375
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#313338`
- **Surface:** `#313338`
- **Primary:** `#5865f2`
- **Text:** `#dbdee1`
- **Secondary Text:** `#949ba4`
- **Border:** `#3f4147`

### Dark Theme Colors
- **Background:** `#000000`
- **Surface:** `#0a0a0a`
- **Text:** `#e7e9ea`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 40px
- **Icon Size:** 18px
- **Header Height:** 48px
- **Radius:** card=8px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
