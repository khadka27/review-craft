# Custom Testimonial Card

- **Platform ID:** `testimonial`
- **Category:** Generic Templates
- **Existing Route:** `/platform/testimonial`
- **Reference URL:** https://fakereviewgenerator.com/platform/testimonial
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 Design System
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

Editorial SaaS customer quote card for landing page and deck mockups.

## Typography Tokens

- **Font Family:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Heading Size:** 16px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.5
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#6366f1`
- **Text:** `#0f172a`
- **Secondary Text:** `#64748b`
- **Border:** `#e2e8f0`

### Dark Theme Colors
- **Background:** `#0f172a`
- **Surface:** `#1e293b`
- **Text:** `#f8fafc`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=20px
- **Avatar Size:** 40px
- **Icon Size:** 16px
- **Header Height:** 48px
- **Radius:** card=12px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
