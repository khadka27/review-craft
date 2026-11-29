import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("amazon");

export default function AmazonPage() {
  return renderPlatformPage("amazon");
}
