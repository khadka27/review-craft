# iMessage Chat

- **Platform ID:** `chat-imessage`
- **Category:** Messaging
- **Existing Route:** `/chat/imessage`
- **Reference URL:** https://support.apple.com/messages
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** iOS Messages 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-14-pro`

## Overview

Apple Messages iOS conversation screen with SF Pro proportions, dynamic tail bubbles, and composer bar.

## Typography Tokens

- **Font Family:** `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Heading Size:** 13px
- **Body Size:** 16px
- **Caption Size:** 11px
- **Line Height:** 1.3
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#f2f2f7`
- **Primary:** `#007aff`
- **Text:** `#000000`
- **Secondary Text:** `#8e8e93`
- **Border:** `#d1d1d6`

### Dark Theme Colors
- **Background:** `#000000`
- **Surface:** `#1c1c1e`
- **Text:** `#ffffff`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 34px
- **Icon Size:** 20px
- **Header Height:** 62px
- **Radius:** card=18px, bubble=18px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
