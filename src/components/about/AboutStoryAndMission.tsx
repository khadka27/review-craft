import React from "react";

export const AboutStoryAndMission: React.FC = () => {
  return (
    <>
      {/* Section: Our Story (Split Editorial + Visual Progression) */}
      <section
        id="our-story"
        aria-labelledby="our-story-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              OUR STORY
            </p>
            <h2
              id="our-story-heading"
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-[#18181B]"
            >
              Less time recreating. More time designing.
            </h2>
            <div className="space-y-4 text-base text-[#52525B] leading-[1.7] max-w-xl">
              <p>
                Designing digital interfaces often means rebuilding familiar patterns by hand—re-drawing star ratings, alignment grids, verified badges, and message threads in Figma or HTML just to test a layout direction.
              </p>
              <p>
                ReviewCraft brings those workflows into a unified browser workspace so teams can focus on hierarchy, copy wrapping, contrast, and user flows before writing production UI code or gathering live feedback.
              </p>
            </div>
          </div>

          {/* Right: Wireframe -> Customization -> Polished UI Visual Progression */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-5 sm:p-7">
              <div className="grid grid-cols-3 gap-3 items-stretch">
                {/* Stage 1: Wireframe */}
                <div className="rounded-xl border border-dashed border-[#D4D4D8] bg-white p-3.5 flex flex-col justify-between space-y-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
                    01 · Wireframe
                  </span>
                  <div className="space-y-2">
                    <div className="w-7 h-7 rounded-full border border-dashed border-[#A1A1AA]" />
                    <div className="h-2.5 w-4/5 rounded bg-[#E4E4E7]" />
                    <div className="h-2 w-full rounded bg-[#F4F4F5]" />
                    <div className="h-2 w-2/3 rounded bg-[#F4F4F5]" />
                  </div>
                </div>

                {/* Stage 2: Customize */}
                <div className="rounded-xl border border-[#DDD6FE] bg-[#F5F3FF]/50 p-3.5 flex flex-col justify-between space-y-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7C3AED]">
                    02 · Customize
                  </span>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-medium text-[#52525B]">
                      <span>Rating</span>
                      <span className="text-[#7C3AED]">5 / 5</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#DDD6FE]">
                      <div className="h-full w-4/5 rounded-full bg-[#7C3AED]" />
                    </div>
                    <div className="h-5 rounded border border-[#DDD6FE] bg-white px-2 flex items-center text-[10px] text-[#52525B]">
                      390px · Light
                    </div>
                  </div>
                </div>

                {/* Stage 3: Polished UI */}
                <div className="rounded-xl border border-[#E4E4E7] bg-white p-3.5 shadow-xs flex flex-col justify-between space-y-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                    03 · Export
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-[#7C3AED]/15 inline-block" />
                      <span className="text-[10px] font-bold text-[#18181B]">Verified UI</span>
                    </div>
                    <div className="text-[10px] text-amber-500">★★★★★</div>
                    <div className="text-[9.5px] text-[#52525B] leading-snug">
                      Sharp PNG ready for specs.
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-[#71717A] text-center">
                Visual progression from structural wireframe to customizable, exportable demonstration
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Open Editorial Mission */}
      <section
        aria-labelledby="our-mission-heading"
        className="border-y border-[#E4E4E7] bg-[#FAFAFA]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 py-14 sm:py-20">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7C3AED]">
              OUR MISSION
            </p>
            <h2
              id="our-mission-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.12] text-[#18181B]"
            >
              Making interface design more accessible.
            </h2>
            <p className="text-base sm:text-lg text-[#52525B] leading-[1.7]">
              Good design should be straightforward to experiment with, communicate, and refine. ReviewCraft pairs customizable UI components with educational design breakdowns so anyone—from a solo developer testing responsive states to a design educator teaching interface anatomy—can prototype responsibly without friction.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
