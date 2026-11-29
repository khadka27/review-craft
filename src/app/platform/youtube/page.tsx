import { getPlatformMetadata, renderPlatformPage } from "../platformPageFactory";

export const metadata = getPlatformMetadata("youtube");

export default function YoutubePage() {
  return renderPlatformPage("youtube");
}
