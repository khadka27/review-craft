import { getIntentPageMetadata, IntentLandingPage } from "@/components/seo/IntentLandingPage";

export const metadata = getIntentPageMetadata("review-ui-testing");

export default function ReviewUITestingPage() {
  return <IntentLandingPage slug="review-ui-testing" />;
}
