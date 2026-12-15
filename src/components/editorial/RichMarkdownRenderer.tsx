import React from "react";
import Link from "next/link";
import { Hash, CheckSquare, Square } from "lucide-react";
import { extractTocHeadings } from "@/lib/editorial-markdown";
import { CodeBlockCard } from "./CodeBlockCard";

interface RichMarkdownRendererProps {
  content: string;
  articleTitle?: string;
}

function renderInline(text: string): React.ReactNode[] {
  // Split inline markdown tokens: links [label](href), code `...`, bold **...**, italic *...*
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("[") && part.includes("](") && part.endsWith(")")) {
      const splitIdx = part.indexOf("](");
      const label = part.slice(1, splitIdx);
      const href = part.slice(splitIdx + 2, -1).trim();
      const isInternal = href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={idx}
            href={href}
            className="text-[#059669] font-medium underline decoration-[#059669]/35 underline-offset-4 hover:decoration-[#059669] hover:text-[#047857] transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#059669] font-medium underline decoration-[#059669]/35 underline-offset-4 hover:decoration-[#059669] hover:text-[#047857] transition-colors"
        >
          {label}
        </a>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] font-mono text-[0.875em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={idx} className="font-semibold text-[#111827]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={idx} className="italic text-[#475569]">
          {part.slice(1, -1)}
        </em>
      );
    }

    return part;
  });
}

function isTableSeparator(line: string): boolean {
  return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(line.trim());
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export const RichMarkdownRenderer: React.FC<RichMarkdownRendererProps> = ({
  content,
  articleTitle,
}) => {
  const tocHeadings = extractTocHeadings(content, articleTitle);
  let headingCursor = 0;

  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let skippedFirstH1 = false;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (line === "") {
      i++;
      continue;
    }

    // Fenced Code Block
    if (line.startsWith("```")) {
      const language = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // Skip closing fence
      blocks.push(
        <CodeBlockCard key={`code-${i}`} code={codeLines.join("\n")} language={language} />
      );
      continue;
    }

    // Horizontal Divider
    if (line === "---" || line === "***") {
      blocks.push(<hr key={`hr-${i}`} className="my-10 border-t border-[#E2E8F0]" />);
      i++;
      continue;
    }

    // Skip duplicate H1 at top of article markdown when it matches the hero H1
    if (!skippedFirstH1 && line.startsWith("# ")) {
      skippedFirstH1 = true;
      const h1Text = line.slice(2).trim();
      if (!articleTitle || h1Text.toLowerCase() === articleTitle.toLowerCase()) {
        i++;
        continue;
      }
    }

    // H2 Heading (synced with extractTocHeadings)
    if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      const tocEntry = tocHeadings[headingCursor];
      headingCursor++;
      const id = tocEntry?.id ?? `section-${i}`;

      blocks.push(
        <h2
          key={`h2-${i}`}
          id={id}
          className="group scroll-mt-24 text-[24px] sm:text-[28px] font-bold text-[#111827] tracking-tight leading-snug mt-12 mb-4 pt-4 border-t border-[#E2E8F0] first:mt-0 first:pt-0 first:border-t-0 flex items-center gap-2"
        >
          <span>{text}</span>
          <a
            href={`#${id}`}
            aria-label={`Link to ${text}`}
            className="opacity-0 group-hover:opacity-100 text-[#94A3B8] hover:text-[#059669] transition-opacity"
          >
            <Hash className="w-4 h-4" />
          </a>
        </h2>
      );
      i++;
      continue;
    }

    // H3 Heading (synced with extractTocHeadings)
    if (line.startsWith("### ")) {
      const text = line.slice(4).trim();
      const tocEntry = tocHeadings[headingCursor];
      headingCursor++;
      const id = tocEntry?.id ?? `heading-${i}`;

      blocks.push(
        <h3
          key={`h3-${i}`}
          id={id}
          className="group scroll-mt-24 text-[20px] sm:text-[22px] font-semibold text-[#111827] tracking-tight leading-snug mt-9 mb-3 flex items-center gap-2"
        >
          <span>{text}</span>
          <a
            href={`#${id}`}
            aria-label={`Link to ${text}`}
            className="opacity-0 group-hover:opacity-100 text-[#94A3B8] hover:text-[#059669] transition-opacity"
          >
            <Hash className="w-3.5 h-3.5" />
          </a>
        </h3>
      );
      i++;
      continue;
    }

    // H4 Heading
    if (line.startsWith("#### ")) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className="text-[17px] sm:text-[18px] font-semibold text-[#111827] mt-7 mb-2"
        >
          {line.slice(5).trim()}
        </h4>
      );
      i++;
      continue;
    }

    // Markdown Table
    if (line.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headerCells = parseTableRow(lines[i]);
      i += 2; // skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|") && !lines[i].trim().startsWith("```")) {
        rows.push(parseTableRow(lines[i]));
        i++;
      }
      blocks.push(
        <div
          key={`table-${i}`}
          className="my-7 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white shadow-2xs"
        >
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                {headerCells.map((cell, cIdx) => (
                  <th
                    key={cIdx}
                    className="px-4 py-3 font-semibold text-[#111827] whitespace-nowrap"
                  >
                    {renderInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#F8FAFC]/70 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-[#334155] leading-relaxed">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={`quote-${i}`}
          className="my-6 border-l-2 border-[#059669] bg-[#ECFDF5]/45 px-5 py-4 rounded-r-xl text-[15px] sm:text-base text-[#1E293B] leading-relaxed"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Unordered or Checklist
    if (line.startsWith("- ")) {
      const items: { text: string; checked: boolean | null }[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        const itemRaw = lines[i].trim().slice(2);
        if (itemRaw.startsWith("[ ] ")) {
          items.push({ text: itemRaw.slice(4), checked: false });
        } else if (itemRaw.startsWith("[x] ") || itemRaw.startsWith("[X] ")) {
          items.push({ text: itemRaw.slice(4), checked: true });
        } else {
          items.push({ text: itemRaw, checked: null });
        }
        i++;
      }

      blocks.push(
        <ul key={`ul-${i}`} className="my-5 space-y-2.5">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-[16px] sm:text-[17px] text-[#334155] leading-[1.75]"
            >
              {item.checked !== null ? (
                item.checked ? (
                  <CheckSquare className="w-4 h-4 text-[#059669] shrink-0 mt-1.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#94A3B8] shrink-0 mt-1.5" />
                )
              ) : (
                <span
                  aria-hidden="true"
                  className="shrink-0 mt-[11px] w-1.5 h-1.5 rounded-full bg-[#059669]"
                />
              )}
              <span>{renderInline(item.text)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered List
    if (/^\d+\.\s/.test(line)) {
      const items: { text: string; subItems: string[] }[] = [];
      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (/^\d+\.\s/.test(curTrim)) {
          items.push({ text: curTrim.replace(/^\d+\.\s*/, ""), subItems: [] });
          i++;
          // Capture indented sub-bullets inside numbered steps
          while (i < lines.length && /^\s{2,}-\s+/.test(lines[i])) {
            items[items.length - 1].subItems.push(lines[i].trim().slice(2));
            i++;
          }
        } else {
          break;
        }
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-5 space-y-3.5">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3.5 text-[16px] sm:text-[17px] text-[#334155] leading-[1.75]"
            >
              <span className="shrink-0 mt-1 flex items-center justify-center w-6 h-6 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-semibold text-xs tabular-nums">
                {idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <div>{renderInline(item.text)}</div>
                {item.subItems.length > 0 && (
                  <ul className="mt-2 space-y-1.5 pl-1">
                    {item.subItems.map((sub, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2 text-[15px] text-[#475569]">
                        <span className="shrink-0 mt-2.5 w-1 h-1 rounded-full bg-[#94A3B8]" />
                        <span>{renderInline(sub)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Editorial Paragraph
    blocks.push(
      <p
        key={`p-${i}`}
        className="my-5 text-[16px] sm:text-[17px] text-[#334155] leading-[1.8]"
      >
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return <div className="editorial-prose">{blocks}</div>;
};
