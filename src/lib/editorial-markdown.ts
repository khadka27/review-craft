export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface EditorialAccentTheme {
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accentBar: string;
  dotColor: string;
}

export function getEditorialAccent(category: string): EditorialAccentTheme {
  const lower = category.toLowerCase();
  if (lower.includes("chat") || lower.includes("messaging") || lower.includes("mobile")) {
    return {
      badgeBg: "bg-sky-50",
      badgeText: "text-sky-700",
      badgeBorder: "border-sky-200",
      accentBar: "bg-sky-500",
      dotColor: "#0ea5e9",
    };
  }
  if (lower.includes("compliance") || lower.includes("ethics") || lower.includes("safety") || lower.includes("fraud")) {
    return {
      badgeBg: "bg-amber-50",
      badgeText: "text-amber-800",
      badgeBorder: "border-amber-200",
      accentBar: "bg-amber-500",
      dotColor: "#d97706",
    };
  }
  if (lower.includes("social") || lower.includes("marketing") || lower.includes("ux") || lower.includes("prototyping")) {
    return {
      badgeBg: "bg-violet-50",
      badgeText: "text-violet-700",
      badgeBorder: "border-violet-200",
      accentBar: "bg-violet-500",
      dotColor: "#8b5cf6",
    };
  }
  return {
    badgeBg: "bg-[#ECFDF5]",
    badgeText: "text-[#047857]",
    badgeBorder: "border-[#A7F3D0]",
    accentBar: "bg-[#059669]",
    dotColor: "#059669",
  };
}

function toAnchorSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}

/**
 * Extracts H2 and H3 headings in exact render order with unique deterministic IDs
 * so FloatingNotionToc and RichMarkdownRenderer always share identical anchor targets.
 */
export function extractTocHeadings(markdown: string, articleTitle?: string): TocHeading[] {
  const lines = markdown.split("\n");
  const seen = new Map<string, number>();
  const headings: TocHeading[] = [];
  let inCodeBlock = false;
  let skippedFirstH1 = false;

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (trimmed.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    if (!skippedFirstH1 && trimmed.startsWith("# ")) {
      skippedFirstH1 = true;
      const h1Text = trimmed.slice(2).trim();
      if (!articleTitle || h1Text.toLowerCase() === articleTitle.toLowerCase()) {
        continue;
      }
    }

    if (trimmed.startsWith("## ") || trimmed.startsWith("### ")) {
      const level: 2 | 3 = trimmed.startsWith("### ") ? 3 : 2;
      const text = trimmed.slice(level === 3 ? 4 : 3).trim();
      if (!text) continue;
      const base = toAnchorSlug(text) || "section";
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;
      headings.push({ id, text, level });
    }
  }

  return headings;
}
