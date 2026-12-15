# Custom Product Sample Bill

- **Platform ID:** `bill-supplement`
- **Category:** Invoice Demos
- **Existing Route:** `/bill-generator`
- **Reference URL:** https://fakereviewgenerator.com/bill-generator
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 Sample Document
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light
- **Default Logical Device:** `desktop`

## Overview

Customizable educational billing sheet template with clear sample watermark labeling.

## Typography Tokens

- **Font Family:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Heading Size:** 18px
- **Body Size:** 13px
- **Caption Size:** 11px
- **Line Height:** 1.45
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#ffffff`
- **Surface:** `#ffffff`
- **Primary:** `#111827`
- **Text:** `#111827`
- **Secondary Text:** `#4b5563`
- **Border:** `#d1d5db`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=24px
- **Avatar Size:** 32px
- **Icon Size:** 16px
- **Header Height:** 56px
- **Radius:** card=8px, avatar=8px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
