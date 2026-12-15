import type { Metadata } from "next";
import { EditorWorkspace } from "@/components/editor/EditorWorkspace";

export const metadata: Metadata = {
  title: "ReviewCraft Studio - Multi-Device Mockup & UI Prototyping Workspace",
  description:
    "Interactive 3-panel UI mockup workspace with 13 logical device viewports, scoped platform design tokens, and high-DPI PNG/JPEG/WebP/PDF export.",
  alternates: {
    canonical: "https://fakereviewgenerator.com/studio",
  },
};

export default function StudioPage() {
  return <EditorWorkspace initialPlatformId="google" />;
}
