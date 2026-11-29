import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/guides-data";
import { BookOpen, Clock, ArrowRight, ShieldCheck, Sparkles, Layout, Code2, Users, Eye } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "UI Design Guides — Review Mockups & Social Proof Frameworks",
  description:
    "Comprehensive design guides on review card visual hierarchy, star rating component anatomy, WCAG accessibility, and ethical social proof prototyping.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "UI Design Guides — Review Mockups & Social Proof Frameworks | ReviewCraft",
    description:
      "Comprehensive design guides on review card visual hierarchy, star rating component anatomy, WCAG accessibility, and ethical social proof prototyping.",
    url: "/guides",
    type: "website",
  },
};

export default function GuidesHubPage() {
  const categoryIcons: Record<string, React.ReactNode> = {
    "UI/UX Prototyping": <Layout className="w-4 h-4 text-indigo-600" />,
    "Design Strategy": <Eye className="w-4 h-4 text-emerald-600" />,
    "UI/UX Design": <Code2 className="w-4 h-4 text-purple-600" />,
    "Product Management": <Users className="w-4 h-4 text-amber-600" />,
    "Ethics & Compliance": <ShieldCheck className="w-4 h-4 text-blue-600" />,
    "Accessibility": <Sparkles className="w-4 h-4 text-teal-600" />,
  };

  const categoryBannerGradients: Record<string, string> = {
    "UI/UX Prototyping": "from-indigo-600 to-blue-600",
    "Design Strategy": "from-emerald-600 to-teal-600",
    "UI/UX Design": "from-purple-600 to-indigo-600",
    "Product Management": "from-amber-600 to-orange-600",
    "Ethics & Compliance": "from-blue-700 to-slate-800",
    "Accessibility": "from-teal-600 to-cyan-600",
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Hero */}
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3 border border-indigo-200">
            <BookOpen size={14} /> Design Knowledge Hub
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            UI/UX Prototyping & Review Design Guides
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            In-depth technical guides, component anatomy breakdowns, accessibility standards, and ethical design guidelines for building realistic social proof interfaces.
          </p>
        </div>

        {/* Adsterra 468x60 Banner */}
        <AdUnit variant="banner" />

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between group overflow-hidden"
            >
              {/* Visual Cover Banner */}
              <div className={`h-28 bg-gradient-to-r ${categoryBannerGradients[guide.category] || "from-indigo-600 to-slate-800"} p-5 flex flex-col justify-between text-white relative`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/95 text-slate-800 text-xs font-semibold shadow-xs">
                    {categoryIcons[guide.category] || <BookOpen className="w-4 h-4 text-slate-600" />}
                    {guide.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/95 bg-black/25 px-2.5 py-1 rounded-full font-medium">
                    <Clock size={12} />
                    {guide.readTime}
                  </span>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white/85">
                  ReviewCraft Design Guide
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-950 group-hover:text-indigo-600 transition-colors leading-snug mb-3">
                    <Link href={`/guides/${guide.slug}`}>
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                    {guide.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">{guide.author.name}</span>
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-indigo-600 group-hover:translate-x-0.5 transition-transform"
                  >
                    Read Guide <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Adsterra 4:1 Native Banner */}
        <AdUnit variant="native" className="mt-12" />

        {/* Prototyping Disclaimer Box */}
        <div className="mt-16 bg-white rounded-2xl border border-indigo-100 p-6 sm:p-8 shadow-sm text-center max-w-3xl mx-auto">
          <h3 className="text-lg font-bold text-slate-900 mb-2">
            Responsible Prototyping Pledge
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            All educational resources published on ReviewCraft advocate for transparent visual design and responsible UI/UX testing. Generated visual components should be used for wireframes, internal demos, and educational research, and must never be published to misrepresent genuine customer feedback.
          </p>
        </div>
      </div>
    </div>
  );
}
