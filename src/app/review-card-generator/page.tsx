import { getIntentPageMetadata, IntentLandingPage } from "@/components/seo/IntentLandingPage";

export const metadata = getIntentPageMetadata("review-card-generator");

export default function ReviewCardGeneratorPage() {
  return <IntentLandingPage slug="review-card-generator" />;
}
