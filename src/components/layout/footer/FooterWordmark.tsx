import React from "react";

export const FooterWordmark: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden select-none pt-6 pb-2 flex justify-center"
    >
      <span
        className="font-bold tracking-[-0.045em] leading-[0.88] text-[#27272F] whitespace-nowrap block text-center"
        style={{
          fontSize: "clamp(48px, 11vw, 180px)",
        }}
      >
        ReviewCraft
      </span>
    </div>
  );
};
