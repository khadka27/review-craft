import { getIntentPageMetadata, IntentLandingPage } from "@/components/seo/IntentLandingPage";

export const metadata = getIntentPageMetadata("testimonial-card-generator");

export default function TestimonialCardGeneratorPage() {
  return <IntentLandingPage slug="testimonial-card-generator" />;
}
