import React from "react";

export type CoverArchetype =
  | "chat"
  | "accessibility"
  | "ecommerce"
  | "social"
  | "compliance"
  | "engineering"
  | "reviews";

interface ArticleCoverProps {
  slug: string;
  title: string;
  category: string;
  /** Optional raster cover path when provided cleanly */
  coverImage?: string;
  priority?: boolean;
  className?: string;
}

function detectArchetype(slug: string, category: string, title: string): CoverArchetype {
  const hay = `${slug} ${category} ${title}`.toLowerCase();
  if (/(chat|messaging|signal|slack|teams|snapchat|whatsapp|discord|imessage)/.test(hay)) {
    return "chat";
  }
  if (/(wcag|aoda|contrast|accessib|star-rating)/.test(hay)) {
    return "accessibility";
  }
  if (/(ecommerce|e-commerce|temu|shein|target|costco|vinted|amazon|shopify|fit|product)/.test(hay)) {
    return "ecommerce";
  }
  if (/(pinterest|threads|bluesky|social|instagram|tiktok|twitch)/.test(hay)) {
    return "social";
  }
  if (/(ftc|ethic|legal|fake-review|compliance|scam|trust|safety|glassdoor|indeed|workplace)/.test(hay)) {
    return "compliance";
  }
  if (/(dimension|dpr|responsive|mobile-ui|engineering|system|testing|qa|product-hunt|houzz)/.test(hay)) {
    return "engineering";
  }
  return "reviews";
}

function getAccentHex(archetype: CoverArchetype, slug: string): string {
  // Deterministic subtle tint variation across articles in the same topic
  const hash = slug.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const palettes: Record<CoverArchetype, string[]> = {
    chat: ["#7C3AED", "#2563EB", "#0EA5E9"],
    accessibility: ["#059669", "#7C3AED", "#0D9488"],
    ecommerce: ["#EA580C", "#7C3AED", "#0F766E"],
    social: ["#7C3AED", "#E11D48", "#0284C7"],
    compliance: ["#4F46E5", "#D97706", "#059669"],
    engineering: ["#7C3AED", "#2563EB", "#4F46E5"],
    reviews: ["#7C3AED", "#6366F1", "#4F46E5"],
  };
  const list = palettes[archetype];
  return list[hash % list.length];
}

export const ArticleCover: React.FC<ArticleCoverProps> = ({
  slug,
  title,
  category,
  className = "",
}) => {
  const archetype = detectArchetype(slug, category, title);
  const accent = getAccentHex(archetype, slug);

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] select-none ${className}`}
      aria-hidden="true"
    >
      {/* Subtle 21st.dev dot-grid canvas */}
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage: "radial-gradient(#D4D4D8 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Soft top-right ambient radial accent */}
      <div
        className="absolute -top-12 -right-12 w-44 h-44 rounded-full blur-2xl opacity-15 pointer-events-none"
        style={{ backgroundColor: accent }}
      />

      {/* Editorial UI Diagram Vector */}
      <div className="relative h-full w-full p-4 sm:p-5 flex items-center justify-center">
        {archetype === "chat" && (
          <svg viewBox="0 0 320 180" className="w-full h-full max-h-full" fill="none">
            <rect x="24" y="10" width="272" height="160" rx="14" fill="#FFFFFF" stroke="#E4E4E7" />
            <rect x="24" y="10" width="272" height="32" rx="14" fill="#F4F4F5" />
            <circle cx="46" cy="26" r="8" fill={accent} fillOpacity="0.2" />
            <circle cx="46" cy="26" r="4" fill={accent} />
            <rect x="62" y="22" width="72" height="8" rx="4" fill="#18181B" fillOpacity="0.82" />
            {/* Incoming */}
            <rect x="40" y="56" width="152" height="24" rx="10" fill="#F4F4F5" />
            <rect x="52" y="65" width="110" height="6" rx="3" fill="#71717A" fillOpacity="0.55" />
            {/* Grouped Incoming */}
            <rect x="40" y="84" width="120" height="20" rx="8" fill="#F4F4F5" />
            <rect x="52" y="91" width="84" height="6" rx="3" fill="#71717A" fillOpacity="0.45" />
            {/* Outgoing */}
            <rect x="132" y="114" width="148" height="26" rx="10" fill={accent} />
            <rect x="146" y="124" width="114" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.9" />
            {/* Composer */}
            <rect x="38" y="148" width="244" height="14" rx="7" fill="#FAFAFA" stroke="#E4E4E7" />
          </svg>
        )}

        {archetype === "accessibility" && (
          <svg viewBox="0 0 320 180" className="w-full h-full max-h-full" fill="none">
            <rect x="22" y="14" width="276" height="152" rx="14" fill="#FFFFFF" stroke="#E4E4E7" />
            {/* Star Row with Focus Ring */}
            <rect x="40" y="34" width="142" height="30" rx="8" fill="#F5F3FF" stroke={accent} strokeWidth="1.5" />
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={58 + i * 24} cy="49" r="7" fill={i < 4 ? accent : "#D4D4D8"} />
            ))}
            <rect x="196" y="36" width="82" height="26" rx="13" fill="#ECFDF5" stroke="#A7F3D0" />
            <text x="237" y="53" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700" fontFamily="monospace">
              4.5:1 AA
            </text>
            {/* ARIA & Typography Scale Rows */}
            <rect x="40" y="82" width="238" height="28" rx="8" fill="#FAFAFA" stroke="#E4E4E7" />
            <rect x="52" y="92" width="68" height="8" rx="4" fill="#18181B" fillOpacity="0.75" />
            <rect x="132" y="92" width="130" height="8" rx="4" fill="#A1A1AA" fillOpacity="0.5" />
            <rect x="40" y="120" width="238" height="28" rx="8" fill="#FAFAFA" stroke="#E4E4E7" />
            <rect x="52" y="130" width="96" height="8" rx="4" fill={accent} fillOpacity="0.6" />
          </svg>
        )}

        {archetype === "ecommerce" && (
          <svg viewBox="0 0 320 180" className="w-full h-full max-h-full" fill="none">
            <rect x="24" y="12" width="272" height="156" rx="14" fill="#FFFFFF" stroke="#E4E4E7" />
            {/* Header + Stars */}
            <circle cx="48" cy="38" r="11" fill="#F4F4F5" stroke="#E4E4E7" />
            <rect x="68" y="30" width="84" height="7" rx="3.5" fill="#18181B" fillOpacity="0.82" />
            <rect x="68" y="42" width="52" height="5" rx="2.5" fill="#71717A" fillOpacity="0.45" />
            <rect x="210" y="30" width="68" height="18" rx="9" fill="#ECFDF5" />
            <rect x="222" y="37" width="44" height="4" rx="2" fill="#059669" />
            {/* Overall Fit Track */}
            <rect x="40" y="64" width="240" height="26" rx="8" fill="#FAFAFA" stroke="#E4E4E7" />
            <rect x="52" y="74" width="60" height="6" rx="3" fill="#52525B" />
            <rect x="128" y="75" width="136" height="4" rx="2" fill="#E4E4E7" />
            <circle cx="196" cy="77" r="6" fill={accent} />
            {/* Photo Gallery Thumbnails */}
            <rect x="40" y="102" width="52" height="48" rx="8" fill="#F4F4F5" stroke="#E4E4E7" />
            <rect x="100" y="102" width="52" height="48" rx="8" fill="#F4F4F5" stroke="#E4E4E7" />
            <rect x="164" y="106" width="114" height="7" rx="3.5" fill="#18181B" fillOpacity="0.7" />
            <rect x="164" y="120" width="94" height="6" rx="3" fill="#71717A" fillOpacity="0.45" />
            <rect x="164" y="133" width="64" height="6" rx="3" fill={accent} fillOpacity="0.65" />
          </svg>
        )}

        {archetype === "social" && (
          <svg viewBox="0 0 320 180" className="w-full h-full max-h-full" fill="none">
            <rect x="28" y="12" width="136" height="156" rx="14" fill="#FFFFFF" stroke="#E4E4E7" />
            <rect x="38" y="22" width="116" height="84" rx="10" fill={accent} fillOpacity="0.14" />
            <rect x="112" y="28" width="34" height="16" rx="8" fill={accent} />
            <rect x="38" y="116" width="98" height="7" rx="3.5" fill="#18181B" fillOpacity="0.8" />
            <rect x="38" y="130" width="76" height="6" rx="3" fill="#71717A" fillOpacity="0.45" />
            {/* Thread Card Right */}
            <rect x="176" y="12" width="116" height="156" rx="14" fill="#FFFFFF" stroke="#E4E4E7" />
            <circle cx="196" cy="34" r="10" fill={accent} fillOpacity="0.22" />
            <rect x="195" y="48" width="2" height="58" rx="1" fill="#E4E4E7" />
            <rect x="214" y="28" width="62" height="7" rx="3.5" fill="#18181B" fillOpacity="0.8" />
            <rect x="214" y="42" width="66" height="6" rx="3" fill="#71717A" fillOpacity="0.5" />
            <rect x="214" y="54" width="54" height="6" rx="3" fill="#71717A" fillOpacity="0.4" />
            <circle cx="196" cy="118" r="8" fill="#F4F4F5" stroke="#E4E4E7" />
            <rect x="214" y="115" width="48" height="6" rx="3" fill={accent} fillOpacity="0.7" />
          </svg>
        )}

        {archetype === "compliance" && (
          <svg viewBox="0 0 320 180" className="w-full h-full max-h-full" fill="none">
            <rect x="22" y="18" width="130" height="144" rx="12" fill="#FFFFFF" stroke="#E4E4E7" />
            <rect x="36" y="34" width="68" height="18" rx="9" fill="#ECFDF5" />
            <text x="70" y="46" textAnchor="middle" fill="#047857" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
              PROTOTYPE UI
            </text>
            <rect x="36" y="66" width="102" height="8" rx="4" fill="#18181B" fillOpacity="0.75" />
            <rect x="36" y="82" width="88" height="6" rx="3" fill="#71717A" fillOpacity="0.5" />
            <rect x="36" y="96" width="96" height="6" rx="3" fill="#71717A" fillOpacity="0.4" />
            <rect x="36" y="126" width="76" height="20" rx="6" fill={accent} fillOpacity="0.14" />

            <rect x="168" y="18" width="130" height="144" rx="12" fill="#FFFFFF" stroke="#E4E4E7" />
            <rect x="182" y="34" width="76" height="18" rx="9" fill="#FEF3C7" />
            <text x="220" y="46" textAnchor="middle" fill="#92400E" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
              DISCLOSURE
            </text>
            <rect x="182" y="66" width="102" height="8" rx="4" fill="#18181B" fillOpacity="0.75" />
            <rect x="182" y="82" width="94" height="6" rx="3" fill="#71717A" fillOpacity="0.5" />
            <rect x="182" y="96" width="80" height="6" rx="3" fill="#71717A" fillOpacity="0.4" />
            <rect x="182" y="126" width="96" height="20" rx="6" fill="#F4F4F5" />
          </svg>
        )}

        {(archetype === "engineering" || archetype === "reviews") && (
          <svg viewBox="0 0 320 180" className="w-full h-full max-h-full" fill="none">
            {/* Desktop + Mobile Responsive Composition */}
            <rect x="20" y="14" width="198" height="148" rx="12" fill="#FFFFFF" stroke="#E4E4E7" />
            <rect x="20" y="14" width="198" height="24" rx="12" fill="#F4F4F5" />
            <circle cx="35" cy="26" r="3" fill="#D4D4D8" />
            <circle cx="45" cy="26" r="3" fill="#D4D4D8" />
            <circle cx="55" cy="26" r="3" fill="#D4D4D8" />
            <circle cx="44" cy="60" r="12" fill={accent} fillOpacity="0.2" />
            <rect x="64" y="53" width="92" height="7" rx="3.5" fill="#18181B" fillOpacity="0.82" />
            <rect x="64" y="65" width="56" height="5" rx="2.5" fill={accent} />
            <rect x="34" y="86" width="168" height="7" rx="3.5" fill="#71717A" fillOpacity="0.45" />
            <rect x="34" y="100" width="150" height="7" rx="3.5" fill="#71717A" fillOpacity="0.35" />
            <rect x="34" y="122" width="76" height="22" rx="6" fill="#F5F3FF" stroke={accent} strokeOpacity="0.4" />
            {/* Mobile Frame Right */}
            <rect x="232" y="28" width="68" height="134" rx="12" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
            <rect x="254" y="34" width="24" height="4" rx="2" fill="#E4E4E7" />
            <rect x="242" y="48" width="48" height="28" rx="6" fill={accent} fillOpacity="0.16" />
            <rect x="242" y="84" width="48" height="6" rx="3" fill="#18181B" fillOpacity="0.7" />
            <rect x="242" y="96" width="38" height="5" rx="2.5" fill="#71717A" fillOpacity="0.45" />
            <rect x="242" y="132" width="48" height="16" rx="5" fill={accent} />
          </svg>
        )}
      </div>

      {/* Subtle Corner Chip identifying Category Diagram */}
      <div className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded bg-white/90 border border-[#E4E4E7] text-[10px] font-medium text-[#52525B] tracking-tight">
        {category}
      </div>
    </div>
  );
};
