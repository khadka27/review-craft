# Capterra

- **Platform ID:** `capterra`
- **Category:** Software & B2B
- **Existing Route:** `/platform/capterra`
- **Reference URL:** https://www.capterra.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 SaaS Review UI
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

Capterra software evaluation card with Ease of Use / Customer Service sub-ratings.

## Typography Tokens

- **Font Family:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Heading Size:** 17px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.5
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#ff492c`
- **Text:** `#1e293b`
- **Secondary Text:** `#64748b`
- **Border:** `#e2e8f0`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=24px
- **Avatar Size:** 38px
- **Icon Size:** 16px
- **Header Height:** 52px
- **Radius:** card=10px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
