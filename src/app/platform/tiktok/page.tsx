import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("tiktok");

export default function TiktokPage() {
  return renderPlatformPage("tiktok");
}
