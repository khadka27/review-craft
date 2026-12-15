# TripAdvisor

- **Platform ID:** `tripadvisor`
- **Category:** Travel & Hospitality
- **Existing Route:** `/platform/tripadvisor`
- **Reference URL:** https://www.tripadvisor.com/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** TripAdvisor Bubble Rating 2026
- **Measurement Provenance:** `measured-doc`
- **Supported Themes:** light
- **Default Logical Device:** `iphone-13`

## Overview

TripAdvisor hospitality review card with signature emerald rating circles.

## Typography Tokens

- **Font Family:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.45
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#00aa6c`
- **Text:** `#000000`
- **Secondary Text:** `#545454`
- **Border:** `#e0e0e0`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=24px
- **Avatar Size:** 40px
- **Icon Size:** 16px
- **Header Height:** 48px
- **Radius:** card=12px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
