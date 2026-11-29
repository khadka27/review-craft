import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("testimonial");

export default function TestimonialPage() {
  return renderPlatformPage("testimonial");
}
