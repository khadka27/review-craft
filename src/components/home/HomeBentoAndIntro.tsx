import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Download, Monitor, Smartphone, Sliders } from "lucide-react";
import { PlatformLogo } from "@/components/shared/PlatformLogo";
import { PLATFORM_REGISTRY } from "@/config/platforms";

const BENTO_LOGOS = [
  "google",
  "amazon",
  "trustpilot",
  "chat-whatsapp",
  "instagram",
  "chat-discord",
  "shopify",
  "airbnb",
  "youtube",
  "twitter",
  "linkedin",
  "appstore",
];

export const HomeBentoGrid: React.FC = () => {
  return (
    <section
      aria-labelledby="home-bento-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
            WORKSPACE CAPABILITIES
          </p>
          <h2
            id="home-bento-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
          >
            Everything you need to bring an interface to life.
          </h2>
          <p className="text-[15.5px] leading-relaxed text-zinc-600">
            Structured controls, multi-platform tokens, responsive device frames, and crisp local
            exports designed into one unified workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Tile 1: Interactive Customization (Large 7-col) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 items-center rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-4 mb-6">
              <div className="sm:col-span-5 space-y-2.5 rounded-lg border border-zinc-200 bg-white p-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-700">
                  <span className="inline-flex items-center gap-1">
                    <Sliders className="h-3 w-3 text-violet-700" aria-hidden="true" />
                    Properties
                  </span>
                  <span className="rounded bg-violet-50 px-1.5 py-0.5 text-[10px] text-violet-700">
                    Live
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-medium text-zinc-500">Star Rating</div>
                  <div className="flex gap-1 text-xs text-amber-500" aria-hidden="true">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-medium text-zinc-500">Viewport</div>
                  <div className="grid grid-cols-2 gap-1 rounded bg-zinc-100 p-0.5 text-[10px] font-medium text-center">
                    <span className="rounded bg-white py-0.5 text-zinc-900 shadow-2xs">390px</span>
                    <span className="py-0.5 text-zinc-500">Desktop</span>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 rounded-lg border border-zinc-200 bg-white p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PlatformLogo platform="google" size={20} decorative />
                    <div>
                      <div className="text-xs font-semibold text-zinc-900">Jordan Blake</div>
                      <div className="text-[10px] text-zinc-500">Sample Review Layout</div>
                    </div>
                  </div>
                  <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-zinc-600">
                    Simulated
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-zinc-600">
                  &ldquo;Clean typography hierarchy and readable contrast across narrow mobile
                  layouts.&rdquo;
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-zinc-950">Interactive customization</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                Adjust supported content, typography, colors, images and interface properties
                through an intuitive visual workspace with live undo and redo history.
              </p>
            </div>
          </div>

          {/* Tile 2: Multi-platform design (5-col) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7">
            <div className="grid grid-cols-4 gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 mb-6">
              {BENTO_LOGOS.map((id) => (
                <div
                  key={id}
                  className="flex h-11 items-center justify-center rounded-lg border border-zinc-200/80 bg-white"
                >
                  <PlatformLogo platform={id} size={22} decorative />
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-lg font-bold text-zinc-950">Multi-platform design</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                Explore interface patterns from a growing collection of {PLATFORM_REGISTRY.length}{" "}
                supported review, messaging, social, e-commerce and travel platforms.
              </p>
            </div>
          </div>

          {/* Tile 3: Responsive previews (4-col) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6">
            <div className="mb-5 flex items-end justify-center gap-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-4 pt-5 pb-3">
              <div className="w-20 rounded-t-xl border border-b-0 border-zinc-300 bg-white p-2 space-y-1.5">
                <div className="flex items-center gap-1 text-[9px] font-semibold text-zinc-600">
                  <Smartphone className="h-2.5 w-2.5 text-violet-700" aria-hidden="true" />
                  390px
                </div>
                <div className="h-2 w-12 rounded bg-zinc-200" />
                <div className="h-2 w-14 rounded bg-zinc-100" />
                <div className="h-2 w-10 rounded bg-zinc-100" />
              </div>
              <div className="flex-1 rounded-t-xl border border-b-0 border-zinc-300 bg-white p-2.5 space-y-1.5">
                <div className="flex items-center gap-1 text-[9px] font-semibold text-zinc-600">
                  <Monitor className="h-2.5 w-2.5 text-violet-700" aria-hidden="true" />
                  Desktop 1440px
                </div>
                <div className="h-2 w-24 rounded bg-zinc-200" />
                <div className="h-2 w-full rounded bg-zinc-100" />
                <div className="h-2 w-4/5 rounded bg-zinc-100" />
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-zinc-950">Responsive previews</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Evaluate line wrapping, header spacing, and device bezels across mobile, tablet, and
                desktop frames.
              </p>
            </div>
          </div>

          {/* Tile 4: High-quality exports (4-col) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6">
            <div className="mb-5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs">
                <span className="font-semibold text-zinc-900">Export Image</span>
                <Download className="h-3.5 w-3.5 text-violet-700" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
                <div className="rounded-lg border border-violet-300 bg-violet-50 py-1.5 text-violet-800">
                  PNG
                </div>
                <div className="rounded-lg border border-zinc-200 bg-white py-1.5 text-zinc-700">
                  JPEG
                </div>
                <div className="rounded-lg border border-zinc-200 bg-white py-1.5 text-zinc-700">
                  WEBP
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-zinc-950">High-quality exports</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Save clearly labeled visual demonstrations in PNG, JPEG, or WebP for Figma slides,
                documentation, and classroom decks.
              </p>
            </div>
          </div>

          {/* Tile 5: Theme customization (4-col) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6">
            <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3">
              <div className="rounded-lg border border-zinc-200 bg-white p-2.5 space-y-1.5">
                <span className="inline-block rounded bg-zinc-100 px-1.5 py-0.5 text-[9px] font-semibold text-zinc-700">
                  Light
                </span>
                <div className="h-2 w-14 rounded bg-zinc-800" />
                <div className="h-2 w-full rounded bg-zinc-200" />
              </div>
              <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 space-y-1.5">
                <span className="inline-block rounded bg-zinc-800 px-1.5 py-0.5 text-[9px] font-semibold text-zinc-200">
                  Dark
                </span>
                <div className="h-2 w-14 rounded bg-zinc-200" />
                <div className="h-2 w-full rounded bg-zinc-800" />
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-zinc-950">Theme customization</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Switch between light and dark preview themes to check contrast compliance across
                platform design systems.
              </p>
            </div>
          </div>

          {/* Tile 6: Browser-based workspace (Wide 12-col band) */}
          <div className="lg:col-span-12 flex flex-col gap-5 rounded-2xl border border-zinc-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-base font-bold text-zinc-950 sm:text-lg">
                Browser-based workspace — zero installation required
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600">
                Open any template directly in your web browser, save drafts locally via browser
                storage, and export graphics client-side without installing plugins or creating an
                account.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {["No Sign-Up", "Client-Side Export", "Local Drafts"].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700"
                >
                  <Check className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomeProductIntro: React.FC = () => {
  return (
    <section
      aria-labelledby="home-intro-heading"
      className="border-b border-zinc-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
              WHAT IS REVIEWCRAFT?
            </p>
            <h2
              id="home-intro-heading"
              className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
            >
              A better way to explore digital interfaces.
            </h2>
            <div className="space-y-4 text-[15.5px] leading-[1.7] text-zinc-600">
              <p>
                ReviewCraft is an independent, browser-based visual prototyping platform that brings
                customizable interface templates, interactive previews and educational resources into
                one creative workspace.
              </p>
              <p>
                Explore review layouts, messaging interfaces, social media compositions, marketplace
                components and other digital interface patterns without rebuilding every component
                from scratch.
              </p>
              <p>
                Whether you&apos;re designing a new product, testing responsive layouts or preparing
                an educational demonstration, ReviewCraft provides a practical starting point for
                visual experimentation.
              </p>
            </div>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:border-violet-300 hover:bg-violet-50/40"
              >
                Learn About ReviewCraft
                <ArrowRight className="h-4 w-4 text-violet-700" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Structured Interface Anatomy Diagram */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
                <span>Interface Anatomy · Layered Components</span>
                <span className="rounded bg-white border border-zinc-200 px-2 py-0.5 text-[11px] text-zinc-700">
                  Real-shaped copy vs Lorem Ipsum
                </span>
              </div>

              <div className="rounded-xl border border-zinc-200 bg-white p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                      AL
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-zinc-900">Alex Lin · Prototype</div>
                      <div className="text-xs text-zinc-500">Profile &amp; Metadata Slot</div>
                    </div>
                  </div>
                  <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-800">
                    1 · Header
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2">
                  <div className="flex items-center gap-1 text-amber-500 text-sm" aria-hidden="true">
                    ★★★★★ <span className="ml-1 text-xs font-medium text-zinc-600">5.0</span>
                  </div>
                  <span className="text-[10px] font-semibold text-zinc-500">2 · Rating Scale</span>
                </div>

                <div className="rounded-lg border border-zinc-100 bg-zinc-50 p-3 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-zinc-500">
                    <span>3 · Line-Length &amp; Wrapping Test</span>
                    <span>420ch</span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-700">
                    Test how realistic customer feedback wraps across compact 390px viewports and
                    desktop testimonial grids.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] text-zinc-500">
                  <span>SIMULATED MOCKUP — NOT A REAL REVIEW</span>
                  <span className="font-semibold text-violet-700">4 · Clear Attribution</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomeWorkflow: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "Choose a platform",
      description: "Browse available interface categories and select a starting template.",
      visual: (
        <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-2.5">
          <PlatformLogo platform="google" size={20} decorative />
          <PlatformLogo platform="amazon" size={20} decorative />
          <PlatformLogo platform="chat-whatsapp" size={20} decorative />
          <span className="ml-auto text-[10px] font-semibold text-violet-700">+114 more</span>
        </div>
      ),
    },
    {
      step: "02",
      title: "Make it yours",
      description: "Customize supported content, appearance and layout settings.",
      visual: (
        <div className="space-y-1.5 rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-[10px]">
          <div className="rounded border border-zinc-200 bg-white px-2 py-1 text-zinc-700">
            Name: Maya Patel
          </div>
          <div className="flex items-center justify-between text-zinc-500">
            <span>Theme: Light / Dark</span>
            <span className="text-amber-500">★★★★★</span>
          </div>
        </div>
      ),
    },
    {
      step: "03",
      title: "Preview your design",
      description: "Evaluate the interface across available preview settings and device sizes.",
      visual: (
        <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-[10px] font-medium">
          <span className="rounded bg-white border border-zinc-200 px-2 py-1 text-zinc-900">
            Mobile 390px
          </span>
          <span className="text-zinc-400">↔</span>
          <span className="rounded bg-violet-50 border border-violet-200 px-2 py-1 text-violet-800">
            Desktop
          </span>
        </div>
      ),
    },
    {
      step: "04",
      title: "Export your work",
      description:
        "Save a clearly identified visual prototype for legitimate creative and educational projects.",
      visual: (
        <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 text-[10px] font-semibold">
          <span className="text-zinc-700">mockup-demo.png</span>
          <span className="rounded bg-violet-600 px-2 py-1 text-white">Download</span>
        </div>
      ),
    },
  ];

  return (
    <section
      aria-labelledby="home-workflow-heading"
      className="border-b border-zinc-200/80 bg-zinc-50/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl space-y-2.5 mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-700">
            HOW IT WORKS
          </p>
          <h2
            id="home-workflow-heading"
            className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-4xl"
          >
            From idea to interface in four steps.
          </h2>
          <p className="text-[15.5px] leading-relaxed text-zinc-600">
            Move from template selection to responsive verification and crisp image export in
            minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 space-y-5"
            >
              <div className="space-y-3">
                <span className="inline-flex rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 font-mono text-xs font-semibold text-violet-700">
                  STEP {item.step}
                </span>
                <h3 className="text-base font-bold text-zinc-950">{item.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-600">{item.description}</p>
              </div>
              {item.visual}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
