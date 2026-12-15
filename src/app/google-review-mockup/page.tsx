import { getIntentPageMetadata, IntentLandingPage } from "@/components/seo/IntentLandingPage";

export const metadata = getIntentPageMetadata("google-review-mockup");

export default function GoogleReviewMockupPage() {
  return <IntentLandingPage slug="google-review-mockup" />;
}
