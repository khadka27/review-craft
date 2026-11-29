import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("twitter");

export default function TwitterPage() {
  return renderPlatformPage("twitter");
}
