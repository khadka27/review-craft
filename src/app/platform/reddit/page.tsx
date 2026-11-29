import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("reddit");

export default function RedditPage() {
  return renderPlatformPage("reddit");
}
