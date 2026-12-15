import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FooterSocialLinks } from "./FooterSocialLinks";

export const FooterBrand: React.FC = () => {
  return (
    <div className="space-y-4">
      <Link
        href="/"
        className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
      >
        <Image
          src="/logo/logo.png"
          alt="ReviewCraft"
          width={120}
          height={40}
          unoptimized
          className="h-8 w-auto brightness-0 invert"
        />
      </Link>

      <p className="text-xs font-medium text-[#FAFAFA] tracking-tight">
        Design. Prototype. Create.
      </p>

      <p className="text-[13.5px] text-[#A1A1AA] leading-relaxed max-w-xs">
        ReviewCraft is an independent visual prototyping platform for designers, developers, educators and creative professionals.
      </p>

      <FooterSocialLinks />
    </div>
  );
};
