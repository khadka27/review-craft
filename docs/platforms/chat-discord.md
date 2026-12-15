# Discord DM Chat

- **Platform ID:** `chat-discord`
- **Category:** Messaging
- **Existing Route:** `/chat/discord`
- **Reference URL:** https://discord.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** Discord DM 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

Discord direct message thread with flat grouped messages, dark slate chrome, and emoji pills.

## Typography Tokens

- **Font Family:** `"gg sans", "Noto Sans", "Helvetica Neue", Helvetica, Arial, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 15px
- **Caption Size:** 12px
- **Line Height:** 1.375
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#f2f3f5`
- **Primary:** `#5865f2`
- **Text:** `#060607`
- **Secondary Text:** `#4e5058`
- **Border:** `#e3e5e8`

### Dark Theme Colors
- **Background:** `#313338`
- **Surface:** `#2b2d31`
- **Text:** `#dbdee1`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 38px
- **Icon Size:** 20px
- **Header Height:** 52px
- **Radius:** card=8px, bubble=8px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
