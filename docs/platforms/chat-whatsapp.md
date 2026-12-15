# WhatsApp Chat

- **Platform ID:** `chat-whatsapp`
- **Category:** Messaging
- **Existing Route:** `/chat/whatsapp`
- **Reference URL:** https://www.whatsapp.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** WhatsApp 2026 iOS/Android
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

WhatsApp mobile & web chat layout with wallpaper pattern, double-check ticks, reply quotes, and composer.

## Typography Tokens

- **Font Family:** `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 15px
- **Caption Size:** 11px
- **Line Height:** 1.35
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#efeae2`
- **Surface:** `#f0f2f5`
- **Primary:** `#008069`
- **Text:** `#111b21`
- **Secondary Text:** `#667781`
- **Border:** `#d1d7db`

### Dark Theme Colors
- **Background:** `#0b141a`
- **Surface:** `#202c33`
- **Text:** `#e9edef`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 36px
- **Icon Size:** 20px
- **Header Height:** 56px
- **Radius:** card=16px, bubble=10px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
