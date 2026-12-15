# Telegram Chat

- **Platform ID:** `chat-telegram`
- **Category:** Messaging
- **Existing Route:** `/chat/telegram`
- **Reference URL:** https://telegram.org/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Telegram 2026 Client
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

Telegram cloud messenger thread with crisp adaptive bubbles, reply preview bars, and voice-note wave.

## Typography Tokens

- **Font Family:** `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 15px
- **Caption Size:** 11px
- **Line Height:** 1.35
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#d7e4ef`
- **Surface:** `#ffffff`
- **Primary:** `#3390ec`
- **Text:** `#000000`
- **Secondary Text:** `#707579`
- **Border:** `#dfe1e5`

### Dark Theme Colors
- **Background:** `#0f1621`
- **Surface:** `#17212b`
- **Text:** `#f5f5f5`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 38px
- **Icon Size:** 20px
- **Header Height:** 54px
- **Radius:** card=14px, bubble=14px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
