import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("yelp");

export default function YelpPage() {
  return renderPlatformPage("yelp");
}
