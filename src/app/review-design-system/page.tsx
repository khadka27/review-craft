import { getIntentPageMetadata, IntentLandingPage } from "@/components/seo/IntentLandingPage";

export const metadata = getIntentPageMetadata("review-design-system");

export default function ReviewDesignSystemPage() {
  return <IntentLandingPage slug="review-design-system" />;
}
