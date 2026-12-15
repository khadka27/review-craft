import { getIntentPageMetadata, IntentLandingPage } from "@/components/seo/IntentLandingPage";

export const metadata = getIntentPageMetadata("star-rating-component-generator");

export default function StarRatingComponentGeneratorPage() {
  return <IntentLandingPage slug="star-rating-component-generator" />;
}
