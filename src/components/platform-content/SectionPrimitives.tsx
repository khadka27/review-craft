import React from "react";

interface SectionContainerProps {
  id?: string;
  surface?: "white" | "muted";
  children: React.ReactNode;
  className?: string;
  ariaLabelledBy?: string;
}

export const SectionContainer: React.FC<SectionContainerProps> = ({
  id,
  surface = "white",
  children,
  className = "",
  ariaLabelledBy,
}) => {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`border-t border-[#E4E4E7] ${
        surface === "muted" ? "bg-[#FAFAFA]" : "bg-[#FFFFFF]"
      } text-[#18181B] py-12 sm:py-16 lg:py-20 ${className}`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
};

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  headingId?: string;
  description?: string;
  align?: "left" | "center";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  heading,
  headingId,
  description,
  align = "left",
}) => {
  return (
    <div className={align === "center" ? "max-w-2xl mx-auto text-center" : "max-w-3xl"}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7C3AED] mb-2.5">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="text-[24px] sm:text-[32px] lg:text-[34px] font-bold tracking-[-0.02em] text-[#18181B] leading-[1.2]"
      >
        {heading}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] sm:text-[17px] text-[#52525B] leading-[1.7]">
          {description}
        </p>
      )}
    </div>
  );
};
