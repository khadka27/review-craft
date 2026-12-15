# Interac e-Transfer Sandbox

- **Platform ID:** `payment-interac`
- **Category:** Financial Sandboxes
- **Existing Route:** `/payment/interac`
- **Reference URL:** https://www.interac.ca/
- **Reference Inspection Date:** 2026-12-15
- **Interface Version:** 2026 Sandbox Prototype
- **Measurement Provenance:** `estimated-ui`
- **Supported Themes:** light, dark
- **Default Logical Device:** `iphone-13`

## Overview

Fictional UI sandbox demonstrating Interac e-Transfer screen structure with simulated sample labels.

## Typography Tokens

- **Font Family:** `Roboto, "Noto Sans", Arial, sans-serif`
- **Heading Size:** 18px
- **Body Size:** 14px
- **Caption Size:** 12px
- **Line Height:** 1.4
- **Font Weights:** regular 400, medium 500, semibold 600, bold 700

## Color Tokens

- **Background:** `#f8fafc`
- **Surface:** `#ffffff`
- **Primary:** `#4f46e5`
- **Text:** `#0f172a`
- **Secondary Text:** `#475569`
- **Border:** `#e2e8f0`

### Dark Theme Colors
- **Background:** `#0b1120`
- **Surface:** `#111827`
- **Text:** `#f8fafc`

## Spacing & Component Dimensions

- **Spacing Scale:** xs=4px, sm=8px, md=12px, lg=16px, xl=24px
- **Avatar Size:** 40px
- **Icon Size:** 20px
- **Header Height:** 56px
- **Radius:** card=16px, avatar=9999px

## Export & Responsive Configuration

- Renders cleanly inside `ViewportContainer` and `CanvasScaler` across all 13 presets (`360px` mobile up to `1920px` Full HD).
- Exports at `1x`, `2x`, `3x`, or `4x` DPR via `exportCanvasToFile` after `document.fonts.ready` and `img.decode()`.
- **Financial Sandbox Safeguard:** Retains clear educational/prototype labeling on exports so financial layouts are never mistaken for transaction records.

## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
