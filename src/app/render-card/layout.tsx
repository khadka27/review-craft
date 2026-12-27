import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Card Renderer",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RenderCardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
