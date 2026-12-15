import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const ROOT = process.cwd();

function loadTsModule(relPath, extraMocks = {}) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, "utf8");
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;

  const moduleObj = { exports: {} };
  const customRequire = (id) => {
    if (id.startsWith("@/config/platforms")) return loadTsModule("src/config/platforms.ts");
    if (id.startsWith("@/config/devices")) return loadTsModule("src/config/devices.ts");
    if (id.startsWith("@/types/")) return {};
    if (extraMocks[id]) return extraMocks[id];
    return require(id);
  };

  vm.runInNewContext(transpiled, {
    module: moduleObj,
    exports: moduleObj.exports,
    require: customRequire,
    Object,
    Array,
    Number,
    String,
    Boolean,
    console,
  });
  return moduleObj.exports;
}

const { DEVICE_REGISTRY } = loadTsModule("src/config/devices.ts");
const { PLATFORM_REGISTRY, CATEGORY_LABELS } = loadTsModule("src/config/platforms.ts");
const { PLATFORM_TOKENS } = loadTsModule("src/design-tokens/platforms.ts");

function ensureDir(dir) {
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
}

ensureDir("docs/platforms");
ensureDir("docs/design-system");
ensureDir("docs/device-configurations");
ensureDir("docs/visual-testing");

// 1. Device Configuration Documentation
const deviceDocLines = [
  "# Device Configuration Registry",
  "",
  `Total logical viewport presets: **${DEVICE_REGISTRY.length}**`,
  "",
  "| Device ID | Display Name | OS | Category | Width × Height | DPR | Safe Area (T/B) | Nav Style | Notes |",
  "|---|---|---|---|---|---|---|---|---|",
  ...DEVICE_REGISTRY.map(
    (d) =>
      `| \`${d.id}\` | ${d.displayName} | ${d.os} | ${d.category} | ${d.logicalWidth}×${d.logicalHeight} | ${d.devicePixelRatio}x${d.dprConfigurable ? " (configurable)" : ""} | ${d.safeArea.top}px / ${d.safeArea.bottom}px | ${d.navigationStyle} | ${d.notes || "-"} |`
  ),
  "",
  "All views render at the selected logical viewport width and height, with uniform scaling via `CanvasScaler`.",
];
fs.writeFileSync(
  path.join(ROOT, "docs/device-configurations/viewports.md"),
  deviceDocLines.join("\n")
);

// 2. Design System Token Documentation
const designDocLines = [
  "# Scoped Platform Design Token System",
  "",
  `Generated from \`src/design-tokens/platforms.ts\` for **${PLATFORM_REGISTRY.length}** registered platforms.`,
  "",
  "| Platform | Category | Inspection Date | Measurement Source | Font Stack | Body Size | Avatar | Primary Color |",
  "|---|---|---|---|---|---|---|---|",
  ...PLATFORM_REGISTRY.map((p) => {
    const t = PLATFORM_TOKENS[p.id];
    return `| [${p.name}](../platforms/${p.slug}.md) | ${CATEGORY_LABELS[p.category]} | ${t.inspectionDate} | \`${t.measurementSource}\` | \`${t.typography.fontFamily.replace(/\|/g, "")}\` | ${t.typography.bodySize}px | ${t.dimensions.avatar}px | \`${t.colors.primary}\` |`;
  }),
  "",
  "- `measured-doc`: Values derived from inspected reference documentation or verified platform typography scales.",
  "- `estimated-ui`: Baseline tokens inferred from category conventions pending dedicated per-screen pixel measurement.",
];
fs.writeFileSync(
  path.join(ROOT, "docs/design-system/tokens.md"),
  designDocLines.join("\n")
);

// 3. Individual Platform Documentation Files
for (const entry of PLATFORM_REGISTRY) {
  const t = PLATFORM_TOKENS[entry.id];
  const md = `# ${entry.name}

- **Platform ID:** \`${entry.id}\`
- **Category:** ${CATEGORY_LABELS[entry.category]}
- **Existing Route:** \`${entry.route}\`
- **Reference URL:** ${entry.referenceUrl}
- **Reference Inspection Date:** ${entry.inspectionDate}
- **Interface Version:** ${t.interfaceVersion}
- **Measurement Provenance:** \`${t.measurementSource}\`
- **Supported Themes:** ${entry.supportedThemes.join(", ")}
- **Default Logical Device:** \`${entry.defaultDeviceId}\`

## Overview

${entry.summary}

## Typography Tokens

- **Font Family:** \`${t.typography.fontFamily}\`
- **Heading Size:** ${t.typography.headingSize}px
- **Body Size:** ${t.typography.bodySize}px
- **Caption Size:** ${t.typography.captionSize}px
- **Line Height:** ${t.typography.lineHeight}
- **Font Weights:** regular ${t.typography.fontWeights.regular}, medium ${t.typography.fontWeights.medium}, semibold ${t.typography.fontWeights.semibold}, bold ${t.typography.fontWeights.bold}

## Color Tokens

- **Background:** \`${t.colors.background}\`
- **Surface:** \`${t.colors.surface}\`
- **Primary:** \`${t.colors.primary}\`
- **Text:** \`${t.colors.text}\`
- **Secondary Text:** \`${t.colors.secondaryText}\`
- **Border:** \`${t.colors.border}\`
${t.darkColors ? `\n### Dark Theme Colors\n- **Background:** \`${t.darkColors.background}\`\n- **Surface:** \`${t.darkColors.surface}\`\n- **Text:** \`${t.darkColors.text}\`\n` : ""}
## Spacing & Component Dimensions

- **Spacing Scale:** xs=${t.spacing.xs}px, sm=${t.spacing.sm}px, md=${t.spacing.md}px, lg=${t.spacing.lg}px, xl=${t.spacing.xl}px
- **Avatar Size:** ${t.dimensions.avatar}px
- **Icon Size:** ${t.dimensions.icon}px
- **Header Height:** ${t.dimensions.header}px
- **Radius:** card=${t.radius.card}px${t.radius.bubble ? `, bubble=${t.radius.bubble}px` : ""}, avatar=${t.radius.avatar}px

## Export & Responsive Configuration

- Renders cleanly inside \`ViewportContainer\` and \`CanvasScaler\` across all 13 presets (\`360px\` mobile up to \`1920px\` Full HD).
- Exports at \`1x\`, \`2x\`, \`3x\`, or \`4x\` DPR via \`exportCanvasToFile\` after \`document.fonts.ready\` and \`img.decode()\`.
${entry.isFinancialSandbox ? "- **Financial Sandbox Safeguard:** Retains clear educational/prototype labeling on exports so financial layouts are never mistaken for transaction records.\n" : ""}
## Limitations & Notes

- Native proprietary system fonts (SF Pro / Google Sans) fall back gracefully to local OS equivalents when rendered outside their native OS.
`;
  fs.writeFileSync(path.join(ROOT, `docs/platforms/${entry.slug}.md`), md);
}

console.log(
  `Generated documentation for ${PLATFORM_REGISTRY.length} platforms and ${DEVICE_REGISTRY.length} device presets.`
);
